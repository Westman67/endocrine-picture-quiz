#!/usr/bin/env python3
"""Endocrine Picture Quiz gate & rollout auditor.

Checks in one pass:
1. Exam-scope & per-lecture counts across all 5 stored sections
2. Lecture-source slide_image parity
3. Histology completeness ledger across E1..E31+
4. Dr. C. Andrew Powers drug-gate ledger across E6, E15, E19, E29
"""
from __future__ import annotations
import hashlib, json, pathlib, re, sys

APP = pathlib.Path(__file__).resolve().parent.parent
PQ = APP.parent

SECTIONS = ["physiology", "pathology", "pharmacology", "clinical-cases", "lecture-supplied"]

def load_all():
    all_qs = []
    used_shas = set()
    for sec in SECTIONS:
        qb = json.loads((APP / f"data/{sec}/question-bank.json").read_text(encoding="utf-8"))
        for q in qb.get("questions", []):
            all_qs.append((sec, q))
        sm = json.loads((APP / f"data/{sec}/source-manifest.json").read_text(encoding="utf-8"))
        for s in sm.get("sources", []):
            if s.get("sha256"):
                used_shas.add(s["sha256"])
    return all_qs, used_shas

def main() -> int:
    all_qs, used_shas = load_all()
    print(f"Total scored questions: {len(all_qs)}")

    # 1. Scope summary
    by_scope = {}
    for sec, q in all_qs:
        eb = q.get("exam_block", "unknown")
        by_scope.setdefault(eb, {}).setdefault(sec, 0)
        by_scope[eb][sec] += 1
    print("\n[1] Exam-scope distribution:")
    for eb in ["quiz1", "quiz2", "postquiz"]:
        d = by_scope.get(eb, {})
        print(f"  {eb:8s}: total={sum(d.values()):3d} -> {d}")

    # 2. Lecture-source slide_image parity
    missing_slide = [
        (sec, q.get("collection"), q["question_id"])
        for sec, q in all_qs
        if q.get("visual_kind") == "image"
        and q.get("source_origin") == "lecture"
        and q.get("collection") != "Q1"
        and not q.get("slide_image")
    ]
    print(f"\n[2] Lecture-source visual items missing slide_image: {len(missing_slide)}")
    for row in missing_slide:
        print("  MISSING:", row)

    # 3. Histology completeness ledger
    used_orig_blobs = {}
    for _, q in all_qs:
        if q.get("visual_kind") == "image":
            col = q.get("collection", "")
            used_orig_blobs.setdefault(col, []).append((q.get("original_filename") or "").lower())

    total_h, cov_h = 0, 0
    uncov_h = []
    print("\n[3] Histology completeness ledger:")
    for folder in sorted(PQ.iterdir(), key=lambda p: (0, int(p.name[1:])) if re.match(r"^E\d+$", p.name) else (1, p.name)):
        if not folder.is_dir() or not re.match(r"^E\d+$", folder.name):
            continue
        lec = folder.name
        # Only audit lectures already loaded in the quiz
        if not any(q.get("collection") == lec for _, q in all_qs):
            continue
        hist = sorted(
            f for f in folder.glob("*.png")
            if re.search(r"-\s*(Histology|Cytology|Micrograph|Electron|IHC|Smear)\.png$", f.name, re.I)
            and "full slide" not in f.name.lower()
            and "with caption" not in f.name.lower()
        )
        if not hist:
            continue
        blobs = used_orig_blobs.get(lec, [])
        c = 0
        for f in hist:
            sha = hashlib.sha256(f.read_bytes()).hexdigest()
            fn_l = f.name.lower()
            if sha in used_shas or any(fn_l in b for b in blobs):
                c += 1
            else:
                uncov_h.append((lec, f.name))
        total_h += len(hist)
        cov_h += c
        print(f"  {lec:4s}: {c:2d}/{len(hist):2d} covered")
    print(f"  TOTAL: {cov_h}/{total_h} histology photos covered ({len(uncov_h)} uncovered)")

    # 4. Powers drug-gate check
    POWERS_DRUGS = {
        "E6": [
            "vasopressin", "desmopressin", "felypressin", "conivaptan", "tolvaptan", "oxytocin",
            "somatropin", "somatrem", "mecasermin", "pegvisomant", "octreotide", "lanreotide",
            "corticotropin", "cosyntropin", "hmg", "urofollitropin", "follitropin", "lutropin",
            "hcg", "choriogonadotropin", "gonadorelin", "leuprolide", "goserelin", "nafarelin",
            "histrelin", "triptorelin", "ganirelix", "cetrorelix", "abarelix", "degarelix",
            "abiraterone", "bicalutamide", "nilutamide", "enzalutamide", "cabergoline",
            "bromocriptine", "haloperidol", "risperidone",
        ],
        "E15": [
            "levothyroxine", "liothyronine", "liotrix", "resmetirom", "methimazole",
            "propylthiouracil", "carbimazole", "potassium iodide", "lugol", "ipodate",
            "amiodarone", "radioactive iodine", "propranolol", "diltiazem", "verapamil",
            "lithium", "carbamazepine", "phenytoin", "rifampin", "aluminum", "cholestyramine",
            "sucralfate", "iron", "calcium", "acetaminophen", "nsaid", "hydrocortisone",
            "dexamethasone", "teprotumumab", "estrogens", "androgens", "furosemide", "salicylate",
        ],
        "E19": [
            "etidronate", "alendronate", "risedronate", "ibandronate", "zoledronate",
            "pamidronate", "tiludronate", "denosumab", "estrogen", "raloxifene", "tamoxifen",
            "calcitonin", "teriparatide", "abaloparatide", "romosozumab", "sirolimus",
            "glucocorticoid", "vitamin d",
        ],
        "E29": [
            "teplizumab", "lispro", "aspart", "glulisine", "regular", "nph", "npl", "npa",
            "detemir", "glargine", "degludec", "glucagon", "baqsimi", "diuretics",
            "pramlintide", "metformin", "sodium bicarbonate", "glibenclamide", "gliquidone",
            "gliclazide", "vildagliptin", "exenatide", "bydureon", "semaglutide",
            "tirzepatide", "liraglutide", "albiglutide", "dulaglutide", "lixisenatide",
            "sitagliptin", "saxagliptin", "linagliptin", "alogliptin", "glyburide",
            "glipizide", "glimepiride", "tolbutamide", "octreotide", "repaglinide",
            "nateglinide", "pioglitazone", "rosiglitazone", "troglitazone", "gemfibrozil",
            "rifampin", "canagliflozin", "dapagliflozin", "empagliflozin", "ertugliflozin",
            "bexagliflozin", "acarbose", "miglitol", "colesevelam", "bromocriptine",
            "cabergoline",
        ],
    }
    print("\n[4] Dr. C. Andrew Powers drug-gate ledger:")
    uncov_d = []
    for lec, drugs in POWERS_DRUGS.items():
        lec_qs = [q for _, q in all_qs if q.get("collection") == lec]
        hits = 0
        for drug in drugs:
            matched = [
                q["question_id"] for q in lec_qs
                if drug in (q.get("tested_concept", "") + " " + q.get("stem", "") + " " + q["options"][q["correct_index"]]).lower()
            ]
            if matched:
                hits += 1
            else:
                uncov_d.append((lec, drug))
        print(f"  {lec:4s}: {hits:2d}/{len(drugs):2d} drugs directly tested")
    print(f"  UNCOVERED POWERS DRUGS: {len(uncov_d)} {uncov_d}")

    # 5. Emphasized Practice Question Topic Inventory audit (local Systems Vault)
    notes_dir = pathlib.Path("/Users/chriselwell/Desktop/Systems Vault/Systems Vault/Endo/Lecture")
    if notes_dir.exists():
        stop = {
            "the", "and", "for", "with", "that", "from", "this", "are", "was", "were", "has", "have",
            "not", "but", "into", "over", "than", "when", "what", "which", "who", "how", "why",
            "can", "may", "also", "more", "most", "less", "very", "only", "both", "each", "all",
            "one", "two", "three", "four", "high", "low", "causes", "cause", "caused", "shows",
            "show", "does", "use", "used", "using", "main", "major", "primary", "key", "normal",
            "level", "levels", "cells", "cell", "gland", "hormone", "hormones", "disease", "syndrome",
            "patient", "patients", "clinical", "lecture", "slide", "emphasized", "standard", "versus",
        }
        all_blob = " ".join(
            " ".join([
                q.get("tested_concept", ""), q.get("stem", ""), q.get("explanation", ""),
                " ".join(q.get("options", [])), " ".join(q.get("choice_rationales", [])),
            ]).lower()
            for _, q in all_qs
        )
        tot_e, hit_e = 0, 0
        for f in sorted(notes_dir.glob("E*.md")):
            if not re.match(r"^E[1-9]\d*\b", f.name):
                continue
            txt = f.read_text(encoding="utf-8", errors="ignore")
            idx = txt.find("## Practice Question Topic Inventory")
            if idx == -1:
                continue
            inv = txt[idx:]
            end = inv.find("\n## ", 10)
            if end != -1:
                inv = inv[:end]
            for l in inv.splitlines():
                if "**Emphasized**" not in l:
                    continue
                tot_e += 1
                item = re.sub(r"^.*?\*\*Emphasized\*\*\s*", "", l).strip()
                toks = [w.lower() for w in re.findall(r"[A-Za-z0-9αβγμ₁₂₃₄]+", item) if len(w) >= 4 and w.lower() not in stop]
                if not toks or (sum(1 for t in toks if t in all_blob) / len(toks)) >= 0.45:
                    hit_e += 1
        print(f"\n[5] Emphasized Practice Question Topic Inventory (E1–E31): {hit_e}/{tot_e} ({(100*hit_e/tot_e) if tot_e else 100:.1f}%) matched across bank")

    # 6. Scholar Rx Bricks practice problem completeness gate (EX.1..EX.12)
    BRICK_TARGETS = {
        "EX.1": 10, "EX.2": 5, "EX.3": 12, "EX.4": 11, "EX.5": 9,
        "EX.6": 17, "EX.7": 12, "EX.8": 10, "EX.9": 14, "EX.10": 7,
        "EX.11": 11, "EX.12": 14,
    }
    print("\n[6] Scholar Rx Bricks practice problem ledger (EX.1–EX.12):")
    missing_bricks = []
    tot_rq = 0
    for ex_id, expected in BRICK_TARGETS.items():
        actual = sum(1 for _, q in all_qs if q.get("collection") == ex_id and "-rq-" in q["question_id"])
        tot_rq += actual
        if actual < expected:
            missing_bricks.append((ex_id, actual, expected))
        print(f"  {ex_id:5s}: {actual:2d}/{expected:2d} practice problems")
    print(f"  TOTAL RX BRICKS PRACTICE PROBLEMS: {tot_rq}/{sum(BRICK_TARGETS.values())} (missing={len(missing_bricks)})")

    return 1 if (missing_slide or uncov_h or uncov_d or missing_bricks) else 0

if __name__ == "__main__":
    raise SystemExit(main())
