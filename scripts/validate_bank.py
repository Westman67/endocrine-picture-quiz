#!/usr/bin/env python3
"""Validate a medical picture-quiz manifest and question bank (structural, fail closed).

Supports standalone banks, multi-section --all --data directories, clinical cases
(including previous_question_counts and contiguous ordering), table/text tracks,
schema-v2 rationales, format_type/reasoning_order/study_skill enums, real PNG/WebP
magic-byte verification, --published asset checks, and --orphan-report inventories.
Question-quality checks live in lint_questions.py.

Usage:
  validate_bank.py MANIFEST.json QUESTION_BANK.json
  validate_bank.py --all --data path/to/app/data [--published] [--orphan-report out.csv]
"""

from __future__ import annotations

import argparse
import csv
import json
import re
from pathlib import Path
from typing import Any


ACTIVE_STATUS = "USABLE"
BLOCKED_STATUSES = {"NEEDS_REVIEW", "REFERENCE_ONLY", "DUPLICATE", "AGGREGATE_DUPLICATE", "BROKEN", "EXCLUDED"}
STUDY_SKILLS = {"morphology", "interpretation", "stain", "mechanism", "management"}
VALID_FORMATS = {"vignette", "except", "two_statement", "incorrect_statement", "matching", "comparison"}
CLINICAL_FORMAT_PREFIX = "clinical-visual"  # clinical cases (clinical-visual-v1) use five options
IMAGE_FIELDS = ("image", "zoom_image", "original_image")
ASSET = re.compile(r"assets/(?:originals|display|zoom)/[a-z0-9]+(?:-[a-z0-9-]+)?\.(?:png|webp)")
MAX_PUBLISHED_IMAGE_BYTES = 1024 * 1024


def records(payload: Any, common_keys: tuple[str, ...]) -> list[dict[str, Any]]:
    if isinstance(payload, list):
        return payload
    if isinstance(payload, dict):
        for key in common_keys:
            value = payload.get(key)
            if isinstance(value, list):
                return value
    raise ValueError(f"expected a list or one of keys {common_keys}")


def load(path: Path) -> Any:
    return json.loads(path.read_text(encoding="utf-8"))


def is_source_review(question: dict[str, Any]) -> bool:
    return question.get("format_version") == "source-review-v1"


def option_count(question: dict[str, Any]) -> int:
    if is_source_review(question):
        choices = question.get("options")
        if isinstance(choices, list) and 3 <= len(choices) <= 6:
            return len(choices)
    return 5 if str(question.get("format_version", "")).startswith(CLINICAL_FORMAT_PREFIX) else 4


def find_app_root(path: Path) -> Path | None:
    for parent in path.resolve().parents:
        if (parent / "assets").is_dir():
            return parent
    return None


def asset_references(paths: list[Path]) -> set[str]:
    return {ref for path in paths if path.is_file() for ref in ASSET.findall(path.read_text(encoding="utf-8"))}


def check_image_file(app_root: Path | None, label: str, field: str, value: Any, errors: list[str]) -> None:
    if not isinstance(value, str) or not value:
        errors.append(f"{label}: missing {field}")
        return
    if not ASSET.fullmatch(value):
        errors.append(f"{label}: {field} path does not match allowed asset pattern: {value}")
        return
    if app_root is None:
        return
    target = app_root / value
    if not target.is_file():
        errors.append(f"{label}: {field} file not found: {value}")
        return
    with target.open("rb") as handle:
        header = handle.read(12)
    if value.endswith(".png"):
        valid = header[:4] == b"\x89PNG"
    elif value.endswith(".webp"):
        valid = header[:4] == b"RIFF" and header[8:12] == b"WEBP"
    else:
        valid = False
    if not valid:
        errors.append(f"{label}: {field} is not a valid PNG or WEBP file: {value}")


def report_orphans(root: Path, data: Path, destination: Path) -> None:
    refs = asset_references(list(data.rglob("*.json")))
    orphans = sorted(
        path for path in (root / "assets").rglob("*")
        if path.is_file()
        and ASSET.fullmatch(path.relative_to(root).as_posix())
        and path.relative_to(root).as_posix() not in refs
    )
    destination.parent.mkdir(parents=True, exist_ok=True)
    with destination.open("w", encoding="utf-8", newline="") as handle:
        writer = csv.writer(handle)
        writer.writerow(["asset", "bytes"])
        writer.writerows((path.relative_to(root).as_posix(), path.stat().st_size) for path in orphans)
    print(f"Orphan inventory: {len(orphans)} files, {sum(path.stat().st_size for path in orphans):,} bytes ({destination})")


def validate_published(root: Path, data: Path) -> list[str]:
    errors: list[str] = []
    refs = asset_references(list(data.rglob("*.json")))
    for ref in sorted(refs):
        check_image_file(root, "published asset", "image", ref, errors)
    for asset in (root / "assets").rglob("*"):
        if not asset.is_file():
            continue
        relative = asset.relative_to(root).as_posix()
        if asset.suffix != ".webp" or relative.startswith("assets/originals/"):
            errors.append(f"uncompressed image in published assets: {relative}")
        if asset.stat().st_size > MAX_PUBLISHED_IMAGE_BYTES:
            errors.append(f"published image exceeds 1 MiB: {relative}")
    return errors


def validate_table(question: dict[str, Any], label: str, errors: list[str]) -> None:
    table = question.get("context_table")
    if not isinstance(table, dict) or table.get("placement") != "primary":
        errors.append(f"{label}: table question requires a primary context_table")
        return
    columns, rows = table.get("columns"), table.get("rows")
    if not isinstance(columns, list) or not columns or not isinstance(rows, list) or not rows:
        errors.append(f"{label}: context_table requires columns and rows")
        return
    if any(not isinstance(row, list) or len(row) != len(columns) for row in rows):
        errors.append(f"{label}: table row width differs from its column count")
    hidden = table.get("hidden_cells", [])
    if not isinstance(hidden, list):
        errors.append(f"{label}: hidden_cells must be a list")
        hidden = []
    for cell in hidden:
        if (not isinstance(cell, list) or len(cell) != 2 or any(type(i) is not int for i in cell)
                or not (0 <= cell[0] < len(rows) and 0 < cell[1] < len(columns))):
            errors.append(f"{label}: invalid masked table cell {cell!r}")
    citations = question.get("citations")
    if not isinstance(citations, list) or table.get("source") not in citations:
        errors.append(f"{label}: table source missing from question citations")
    if any(question.get(f) for f in ("source_id", "asset_id", "variant_id", "image", "zoom_image", "original_image")):
        errors.append(f"{label}: table question has image lineage")


def validate_cases_and_retired(
    payload: dict[str, Any],
    questions: list[dict[str, Any]],
    active_ids: set[str],
    errors: list[str],
) -> None:
    by_id = {q.get("question_id"): q for q in questions}
    order_index = {q.get("question_id"): idx for idx, q in enumerate(questions)}
    case_ids: set[str] = set()
    for index, case in enumerate(payload.get("cases") or []):
        case_id = case.get("case_id")
        label = f"case {case_id or index}"
        if not case_id:
            errors.append(f"{label}: missing case_id")
        elif case_id in case_ids:
            errors.append(f"{label}: duplicate case_id")
        case_ids.add(case_id)
        question_ids = case.get("question_ids")
        if not isinstance(question_ids, list) or len(question_ids) < 2:
            errors.append(f"{label}: question_ids must list at least 2 questions")
        else:
            positions = []
            for qid in question_ids:
                if qid not in active_ids:
                    errors.append(f"{label}: unknown question id {qid}")
                    continue
                positions.append(order_index[qid])
                q = by_id[qid]
                if q.get("case_id") != case_id:
                    errors.append(f"{label}: question {qid} case_id={q.get('case_id')!r} disagrees with case")
                if not q.get("scenario") or not q.get("lead_in"):
                    errors.append(f"{label}: question {qid} missing scenario or lead_in")
            if len(positions) == len(question_ids) and positions != list(range(positions[0], positions[0] + len(positions))):
                errors.append(f"{label}: case questions are not contiguous in question_ids order")
        previous = case.get("previous_question_counts", [])
        if not isinstance(previous, list) or any(type(c) is not int or c < 1 for c in previous):
            errors.append(f"{label}: previous_question_counts must be a list of positive integers")
    for retired in payload.get("retired_questions") or []:
        question_id = retired.get("question_id")
        if question_id in active_ids:
            errors.append(f"retired question {question_id} overlaps an active question")
        count = retired.get("option_count")
        if type(count) is not int or count < 2:
            errors.append(f"retired question {question_id} needs its original option_count for saved sessions")


def validate(manifest_path: Path, bank_path: Path) -> list[str]:
    errors: list[str] = []
    app_root = find_app_root(bank_path)
    sources = records(load(manifest_path), ("sources", "records", "items"))
    bank_payload = load(bank_path)
    questions = records(bank_payload, ("questions", "items"))
    schema_version = 1
    if isinstance(bank_payload, dict):
        raw_version = bank_payload.get("schema_version", 1)
        try:
            schema_version = int(raw_version)
        except (TypeError, ValueError):
            errors.append(f"invalid schema_version: {raw_version!r}")

    source_by_id: dict[str, dict[str, Any]] = {}
    for index, source in enumerate(sources):
        source_id = source.get("source_id")
        if not source_id:
            errors.append(f"manifest[{index}] has no source_id")
            continue
        if source_id in source_by_id:
            errors.append(f"duplicate source_id: {source_id}")
        source_by_id[source_id] = source

    seen_questions: set[str] = set()
    for index, question in enumerate(questions):
        label = question.get("question_id") or f"question[{index}]"
        if label in seen_questions:
            errors.append(f"duplicate question_id: {label}")
        seen_questions.add(label)

        is_table = question.get("visual_kind") == "table"
        is_text = question.get("visual_kind") == "text"
        citations = question.get("citations")
        if not isinstance(citations, list) or not citations:
            errors.append(f"{label}: citations must be a non-empty list")
        else:
            for citation in citations:
                document = citation.get("document") if isinstance(citation, dict) else citation
                if not isinstance(document, str) or not document.strip():
                    errors.append(f"{label}: each citation needs a non-empty source")
                if isinstance(citation, dict) and citation.get("page") is not None:
                    if type(citation["page"]) is not int or citation["page"] < 1:
                        errors.append(f"{label}: citation page must be a positive integer")

        clues = question.get("visual_clues")
        if clues is not None:
            if not isinstance(clues, list) or any(not isinstance(clue, str) or not clue.strip() for clue in clues):
                errors.append(f"{label}: visual_clues must be a list of non-empty strings")
            elif len(clues) > 2 and all(len(clue) == 1 for clue in clues):
                errors.append(f"{label}: visual_clues contains individual characters instead of phrases")

        if is_text:
            if any(question.get(f) for f in ("source_id", "asset_id", "variant_id", "image", "zoom_image", "original_image")):
                errors.append(f"{label}: text question has image lineage")
        elif is_table:
            validate_table(question, label, errors)
        else:
            source_id = question.get("source_id")
            source = source_by_id.get(source_id)
            if source is None:
                errors.append(f"{label}: unknown source_id {source_id!r}")
            else:
                status = source.get("status")
                if status in BLOCKED_STATUSES or status != ACTIVE_STATUS:
                    errors.append(f"{label}: source {source_id} is not USABLE (status={status!r})")
                variants = source.get("variants")
                if variants is not None and question.get("variant_id") not in {
                    v.get("variant_id") for v in variants if isinstance(v, dict)
                }:
                    errors.append(f"{label}: variant_id {question.get('variant_id')!r} not found in source {source_id}")
            for field in IMAGE_FIELDS:
                if question.get(field) is not None or app_root is not None:
                    check_image_file(app_root, label, field, question.get(field), errors)

        n = option_count(question)
        options = question.get("options")
        if not isinstance(options, list) or len(options) != n:
            errors.append(f"{label}: options must contain exactly {n} entries")
        elif any(not isinstance(option, str) or not option.strip() for option in options):
            errors.append(f"{label}: every option must be a non-empty string")
        elif len({" ".join(option.casefold().split()) for option in options}) != n:
            key = question.get("correct_index")
            # A facsimile import may repeat unmarked choices if the marked answer is distinct.
            if not (is_source_review(question) and type(key) is int and 0 <= key < n
                    and sum(option.casefold().split() == options[key].casefold().split()
                            for option in options) == 1):
                errors.append(f"{label}: options must be unique")

        if is_source_review(question):
            item = question.get("source_review")
            if (
                not isinstance(item, dict)
                or type(item.get("number")) is not int
                or item["number"] < 1
                or not re.fullmatch(r"[0-9a-f]{64}", str(item.get("source_document_sha256", "")))
                or type(item.get("handout_page")) is not int
                or item["handout_page"] < 1
                or type(item.get("handout_panel")) is not int
                or item["handout_panel"] < 1
                or type(question.get("correct_index")) is not int
                or not 0 <= question["correct_index"] < n
                or item.get("answer_letter") != "ABCDEF"[question["correct_index"]]
            ):
                errors.append(f"{label}: source review needs original question, page, panel, PDF hash and marked answer")

        correct_index = question.get("correct_index")
        if not isinstance(correct_index, int) or isinstance(correct_index, bool) or not 0 <= correct_index < n:
            errors.append(f"{label}: correct_index must be an integer from 0 through {n - 1}")

        if schema_version >= 2 and (not is_source_review(question) or "choice_rationales" in question):
            rationales = question.get("choice_rationales")
            if not isinstance(rationales, list) or len(rationales) != n:
                errors.append(f"{label}: choice_rationales must contain exactly {n} entries")
            elif any(not isinstance(rationale, str) or not rationale.strip() for rationale in rationales):
                errors.append(f"{label}: every choice_rationale must be a non-empty string")
            elif len({" ".join(rationale.casefold().split()) for rationale in rationales}) != n:
                errors.append(f"{label}: choice_rationales must be distinct")
            elif (
                type(correct_index) is int
                and 0 <= correct_index < n
                and isinstance(question.get("explanation"), str)
                and " ".join(rationales[correct_index].casefold().split())
                == " ".join(question["explanation"].casefold().split())
            ):
                errors.append(f"{label}: explanation must add teaching beyond choice_rationales[correct_index]")

        choice_images = question.get("choice_images")
        if choice_images is not None and (not isinstance(choice_images, list) or len(choice_images) != n):
            errors.append(f"{label}: choice_images must be a list of {n} entries (null allowed per option)")

        skill = question.get("study_skill")
        if skill and skill not in STUDY_SKILLS:
            errors.append(f"{label}: unknown study_skill {skill!r}")

        fmt = question.get("format_type")
        if fmt is not None and fmt not in VALID_FORMATS:
            errors.append(f"{label}: invalid format_type {fmt!r}")

        order = question.get("reasoning_order")
        if order is not None and (isinstance(order, bool) or order not in (1, 2, 3)):
            errors.append(f"{label}: invalid reasoning_order {order!r}")

        required = ("question_type", "tested_concept", "stem", "explanation")
        if is_text:
            fields = required
        elif is_table:
            fields = required + ("visual_clues",)
        else:
            fields = ("variant_id",) + required + ("visual_clues",)
        for field in fields:
            if not question.get(field):
                errors.append(f"{label}: missing {field}")

    if isinstance(bank_payload, dict):
        validate_cases_and_retired(bank_payload, questions, seen_questions, errors)

    coverage_path = bank_path.parent / "coverage.json"
    if coverage_path.is_file():
        cov_payload = load(coverage_path)
        cov_lecs = set((cov_payload.get("lectures") or {}).keys()) if isinstance(cov_payload, dict) else set()
        bank_lecs = {
            str(q.get("collection")).strip()
            for q in questions
            if q.get("collection") and q.get("source_origin") != "third_party"
        }
        missing_cov = sorted(bank_lecs - cov_lecs)
        if missing_cov:
            errors.append(f"coverage.json missing lecture entries for: {', '.join(missing_cov)}")

    return errors


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument("manifest", type=Path, nargs="?")
    parser.add_argument("question_bank", type=Path, nargs="?")
    parser.add_argument("--all", action="store_true", help="validate the root bank and every data/<bank>/ folder")
    parser.add_argument("--data", type=Path, default=Path("data"), help="app data folder for --all (default ./data)")
    parser.add_argument("--orphan-report", type=Path, help="write a CSV of assets unreferenced by any data JSON")
    parser.add_argument("--published", action="store_true", help="check published WebP assets and the 1 MiB image cap")
    args = parser.parse_args()

    if args.all:
        if not args.data.is_dir():
            parser.error(f"data directory does not exist: {args.data}")
        pairs = []
        if (args.data / "question-bank.json").is_file():
            pairs.append((args.data / "source-manifest.json", args.data / "question-bank.json"))
        pairs += [
            (folder / "source-manifest.json", folder / "question-bank.json")
            for folder in sorted(p for p in args.data.iterdir() if p.is_dir())
            if (folder / "question-bank.json").is_file()
        ]
        if not pairs:
            raise SystemExit(f"ERROR: no question-bank.json files found under {args.data}")
    elif args.manifest and args.question_bank:
        pairs = [(args.manifest, args.question_bank)]
    else:
        parser.error("give a manifest and question bank, or use --all")

    root = find_app_root(pairs[0][1])
    if args.orphan_report:
        if root is None:
            parser.error("no assets folder found for orphan inventory")
        report_orphans(root, args.data, args.orphan_report)

    failed = False
    section_ids: set[str] = set()
    for manifest, bank in pairs:
        label = bank.parent.name if bank.parent != args.data else "root"
        errors = validate(manifest, bank)
        if args.all and bank.parent != args.data:
            ids = {q.get("question_id") for q in records(load(bank), ("questions", "items"))}
            errors += [f"question_id appears in multiple sections: {d}" for d in sorted(section_ids & ids)]
            section_ids |= ids
        if errors:
            failed = True
            for error in errors[:50]:
                print(f"ERROR [{label}]: {error}")
            if len(errors) > 50:
                print(f"ERROR [{label}]: ... {len(errors) - 50} more")
        else:
            print(f"OK [{label}]: manifest and question bank passed validation")

    if args.published:
        if root is None:
            parser.error("no published assets folder found")
        pub_errors = validate_published(root, args.data)
        for error in pub_errors[:50]:
            print(f"ERROR [published]: {error}")
        failed = failed or bool(pub_errors)
        if not pub_errors:
            print("OK [published]: every image reference resolves; no raw originals or files over 1 MiB")

    if failed:
        raise SystemExit(1)


if __name__ == "__main__":
    main()
