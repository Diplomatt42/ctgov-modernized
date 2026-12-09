#!/usr/bin/env python3
"""Check invented names against the live ClinicalTrials.gov registry so the demo does not reuse real ones.
Usage: python3 tools/check_names.py intr|spons|locn < names.txt   (one name per line; prints names with hits)"""
import json, sys, urllib.parse, urllib.request, concurrent.futures as cf
kind = sys.argv[1]
names = [l.strip() for l in sys.stdin if l.strip()]
def hits(name):
    p = {f'query.{kind}': f'"{name}"', 'countTotal': 'true', 'pageSize': '1', 'fields': 'NCTId'}
    try:
        return name, json.load(urllib.request.urlopen('https://clinicaltrials.gov/api/v2/studies?' + urllib.parse.urlencode(p), timeout=60)).get('totalCount', 0)
    except Exception as e:
        return name, f'error {e}'
with cf.ThreadPoolExecutor(6) as ex:
    for name, n in ex.map(hits, names):
        if n: print(f'{n}\t{name}')
print('checked', len(names))
