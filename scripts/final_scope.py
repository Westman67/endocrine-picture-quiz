#!/usr/bin/env python3
"""Tag every question with final_topic (6 Final-exam buckets) and final_focus (professor high-yield deck).
Idempotent. Usage: final_scope.py [--write] [--report]"""
import json, glob, re, sys, collections, os
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DM, CA, PIT, THY, EN, EMB = 'diabetes_adrenal', 'calcium_bone', 'pituitary', 'thyroid', 'energy_obesity', 'embryo_signaling'
COLL = {'E1': EMB, 'E2': EMB, 'E3': EMB, 'E4': PIT, 'E5': PIT, 'E6': PIT, 'E7': PIT, 'E8': PIT, 'E9': PIT, 'E11': PIT,
        'E10': THY, 'E12': THY, 'E15': THY, 'E18': THY,
        'E14': CA, 'E16': CA, 'E17': CA, 'E19': CA, 'E23': CA,
        'E20': EN, 'E21': EN, 'E22': EN,
        'E24': DM, 'E25': DM, 'E27': DM, 'E28': DM, 'E29': DM, 'E30': DM, 'E31': DM, 'E32': DM, 'E35': DM}
KW = [  # keyword -> bucket, for mixed collections (EX.*, E13, E34, E36, EL, Q1)
 (DM, r'diabet|insulin|glucagon|DKA|HHS|ketoacid|ketone|hypoglyc|glucose|HbA1c|A1c|GLP-1|SGLT|metformin|sulfonylurea|pioglitazone|DPP|islet|beta cell|β cell|pancrea|adrenal|cortisol|cushing|addison|ACTH|aldosterone|CAH|21-hydroxylase|11β|hydroxylase|pheochromocytoma|corticosteroid|prednisone|glucocorticoid|hydrocortisone|spironolactone|MEN ?[12]|RET|menin|insulinoma|carcinoid|neuroblastoma|mineralocorticoid|dexamethasone|fludrocortisone|ketoconazole|metyrapone|mifepristone'),
 (CA, r'calcium|PTH|parathyroid|vitamin D|hypercalc|hypocalc|FHH|CaSR|osteopor|bisphosph|denosumab|teriparatide|bone|rickets|osteomalacia|Paget|phosph|FGF23|calcitonin|1α'),
 (THY, r'thyroid|TSH|Graves|Hashimoto|goiter|T₃|T₄|levothyroxine|methimazole|PTU|thyroglossal|amiodarone|RAIU|thyroiditis'),
 (EN, r'leptin|ghrelin|obesity|weight|orlistat|phentermine|semaglutide|tirzepatide|appetite|hypothalamic nuclei|adiponectin|AMPK|Prader|energy|setmelanotide|MC4R|POMC|BMI'),
 (PIT, r'pituitary|prolactin|GH |growth hormone|acromegal|ADH|vasopressin|desmopressin|SIADH|oxytocin|cabergoline|octreotide|Sheehan|hypothalam|diabetes insipidus|gonadotrop|lactotrop|dopamine'),
]
FOCUS = re.compile(r'insulin resist|leptin resist|PTH resist|pseudohypopara|DKA|ketoacid|HHS|hyperglycemic emerg|IV fluids|K channel|KATP|depolari|C-peptide|glucagon|glycogenolysis|hypoglyc|microvascular|macrovascular|retinopathy|nephropathy|neuropathy|Addison|primary adrenal insuff|secondary adrenal|adrenal suppression|Cushing|CAH|21-hydroxylase|11β|11-hydroxylase|MSH|renin|stress dos|diabetogenic|muscle wasting|corticosteroid|glucocorticoid|prednisone|MEN ?[12]|RET|menin|Congo red|Orphan Annie|metformin|sulfonylurea|GLP-1|SGLT|DPP-4|thiazolidinedione|pioglitazone|semaglutide|tirzepatide|orlistat|phentermine|obesity medic|bisphosph|denosumab|teriparatide|romosozumab|raloxifene|osteopor|energy balance|postprandial', re.I)
def text(q): return ' '.join(str(q.get(k) or '') for k in ('tested_concept','condition_name','stem','question_type'))
def bucket(q):
    c = q.get('collection')
    if c in COLL: return COLL[c]
    t = text(q)
    for b, rx in KW:
        if re.search(rx, t, re.I): return b
    return PIT if c in ('E34','EL','Q1','E13') else EMB
def focus(q):
    if q.get('collection') in ('E13', 'E20') or '-final-' in (q.get('question_id') or ''): return True
    return bool(FOCUS.search(' '.join(str(q.get(k) or '') for k in ('tested_concept','condition_name')))) if bucket(q) in (DM, CA, EN) else False
def main():
    write = '--write' in sys.argv
    cnt = collections.Counter(); fc = collections.Counter(); files = glob.glob(os.path.join(ROOT, 'data/**/question-bank.json'), recursive=True)
    for f in sorted(files):
        d = json.load(open(f)); ch = False
        for q in d['questions']:
            b, fo = bucket(q), focus(q); cnt[b] += 1; fc[b] += fo
            if q.get('final_topic') != b or q.get('final_focus') != fo:
                q['final_topic'], q['final_focus'] = b, fo; ch = True
        if write and ch: json.dump(d, open(f, 'w'), ensure_ascii=False, indent=2); open(f, 'a').write('\n')
    tot = sum(cnt.values())
    for b, n in cnt.most_common(): print(f'{b:18s} {n:4d} {n/tot:6.1%}  focus={fc[b]}')
    print('total', tot)
main()
