#!/usr/bin/env python3
"""Recompute headline and category counts from the released case-level data. No network/inference."""
import csv, json, collections, statistics, math
from pathlib import Path
P=Path(__file__).resolve().parent/'data'
def read(n):return list(csv.DictReader((P/n).open()))
rows=read('case_results.csv'); metrics=read('metrics.csv'); cats=read('category_results.csv'); pairs=read('paired_results.csv'); prog=read('progression.csv'); assert len(rows)==5382
assert len({(r['test'],r['case_id'],r['system']) for r in rows})==5382
S={'standard':'COMPLETE_USABLE','commercial':'FULLY_FULFILLED_ON_FACE'}
for r in rows:
 assert int(r['success'])==(r['verdict']==S[r['suite']])
 assert int(r['verified_success'])==int(int(r['success']) and int(r['verified_requirements'])>0 and int(r['verified_requirements'])+int(r['not_applicable_requirements'])==int(r['requirements']))
lookup={(r['test'],r['suite'],r['system']):r for r in metrics}; by=collections.defaultdict(list)
for r in rows:by[r['test'],r['suite'],r['system']].append(r)
for key,rr in by.items():
 m=lookup[key];n=len(rr);s=sum(int(r['success']) for r in rr);assert n==int(m['n'])==({'standard':253,'commercial':46}[key[1]]);assert s==int(m['success']);assert abs(s/n*100-float(m['success_pct']))<1e-8
 for col in ('verified_success','complete_delivery','requirements','usable_requirements','verified_requirements','unverified_requirements','incorrect_requirements','contradicted_requirements'):assert sum(int(r[col]) for r in rr)==int(m[col])
 lat=[float(r['latency_ms'])/1000 for r in rr if r['latency_ms']];cost=[float(r['recorded_cost']) for r in rr if r['recorded_cost']];assert len(cost)==int(m['cost_records']);assert abs(sum(cost)-float(m['recorded_cost_total']))<1e-7;assert abs(statistics.median(lat)-float(m['median_s']))<1e-8;assert abs(sorted(lat)[math.ceil(.95*len(lat))-1]-float(m['p95_s']))<1e-8
 assert sum(r['policy_verdict']=='CORRECT' for r in rr)==int(m['policy_correct']);assert sum(r['policy_verdict']!='NOT_APPLICABLE' for r in rr)==int(m['policy_applicable'])
 print(*key, f'{s}/{n}',f'verified={m["verified_success"]}')
for c in cats:
 rr=[r for r in by[c['test'],c['suite'],c['system']] if r[c['dimension']]==c['category']];assert len(rr)==int(c['n']);assert sum(int(r['success']) for r in rr)==int(c['success']);assert sum(int(r['verified_success']) for r in rr)==int(c['verified_success'])
for p in pairs:
 a={r['case_id']:int(r['success']) for r in by[p['test'],p['suite'],'TELEGRAPH']};b={r['case_id']:int(r['success']) for r in by[p['test'],p['suite'],p['comparator']]};assert a.keys()==b.keys();cc=collections.Counter((a[k],b[k]) for k in a);assert all(cc[x]==int(p[y]) for x,y in [((1,0),'telegraph_only'),((0,1),'comparator_only'),((1,1),'both_success'),((0,0),'neither_success')])
for p in prog:
 a={r['case_id']:r for r in by[p['before'],p['suite'],'TELEGRAPH']};b={r['case_id']:r for r in by[p['after'],p['suite'],'TELEGRAPH']};ids=[k for k in a if p['cohort']=='all' or (a[k]['requirement_sha256']==b[k]['requirement_sha256'])==(p['cohort']=='identical')];cc=collections.Counter((int(a[k]['success']),int(b[k]['success'])) for k in ids);assert len(ids)==int(p['n']);assert cc[1,0]==int(p['losses']) and cc[0,1]==int(p['gains']);assert cc[1,1]+cc[1,0]==int(p['before_success']) and cc[1,1]+cc[0,1]==int(p['after_success'])
print('PASS: 5,382 rows; all aggregate, category, paired and progression checks. Descriptive intervals are supplied separately; this script does not independently regrade factual content.')
