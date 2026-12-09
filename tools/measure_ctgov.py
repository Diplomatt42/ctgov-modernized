#!/usr/bin/env python3
"""Measure the live ClinicalTrials.gov (API v2) baseline used on the "What changed" page.

Writes data/ctgov-baseline.js. Run from the repository root:  python3 tools/measure_ctgov.py
This is offline tooling: the website itself never makes network requests.
"""
import json, statistics, urllib.parse, urllib.request, datetime, collections, pathlib

B = 'https://clinicaltrials.gov/api/v2'
OPEN = 'RECRUITING|NOT_YET_RECRUITING'

def get(path, params):
    return json.load(urllib.request.urlopen(f'{B}{path}?{urllib.parse.urlencode(params)}', timeout=90))

def count(params):
    p = dict(params, countTotal='true', pageSize='1', fields='NCTId')
    return get('/studies', p)['totalCount']

def ids(params):
    p = dict(params, countTotal='true', pageSize='1000', fields='NCTId'); out = set()
    while True:
        d = get('/studies', p)
        out |= {s['protocolSection']['identificationModule']['nctId'] for s in d.get('studies', [])}
        if not d.get('nextPageToken'): return out
        p['pageToken'] = d['nextPageToken']

today = datetime.date.today()
version = get('/version', {})
COND_TERMS = ['tongue cancer', 'cancer of the tongue', 'oral tongue squamous cell carcinoma', 'mouth cancer', 'oral cancer',
              'oral cavity squamous cell carcinoma', 'HNSCC', 'head and neck squamous cell carcinoma', 'advanced solid tumor']
sets = {t: ids({'query.cond': t, 'filter.overallStatus': OPEN}) for t in COND_TERMS}
tongue = sets['tongue cancer']
DRUGS = [('pembrolizumab', ['pembrolizumab', 'MK-3475', 'Keytruda']), ('nivolumab', ['nivolumab', 'BMS-936558', 'ONO-4538'])]
drugs = [{'generic': g, 'terms': [{'term': t, 'count': count({'query.intr': t, 'filter.overallStatus': OPEN})} for t in terms]} for g, terms in DRUGS]

def months_back(n):
    y, m = today.year, today.month - n
    while m <= 0: y, m = y - 1, m + 12
    return f'{y:04d}-{m:02d}'
recruiting = count({'filter.overallStatus': 'RECRUITING'})
stale12 = count({'filter.overallStatus': 'RECRUITING', 'filter.advanced': f'AREA[StatusVerifiedDate]RANGE[MIN,{months_back(13)}]'})
stale24 = count({'filter.overallStatus': 'RECRUITING', 'filter.advanced': f'AREA[StatusVerifiedDate]RANGE[MIN,{months_back(25)}]'})
unknown = count({'filter.overallStatus': 'UNKNOWN'})

sample = get('/studies', {'query.cond': 'head and neck squamous cell carcinoma', 'filter.overallStatus': 'RECRUITING', 'pageSize': '100',
                          'fields': 'NCTId,EligibilityModule,ContactsLocationsModule'})['studies']
lens = [len(s['protocolSection']['eligibilityModule'].get('eligibilityCriteria', '')) for s in sample]
locs = [l for s in sample for l in s['protocolSection'].get('contactsLocationsModule', {}).get('locations', [])]

out = {
    'measured_on': today.isoformat(), 'api_version': version.get('apiVersion'), 'data_timestamp': version.get('dataTimestamp'),
    'open_filter': 'Recruiting or Not yet recruiting',
    'conditions': [{'term': t, 'count': len(sets[t])} for t in COND_TERMS],
    'hnscc_missed_by_tongue': {'missed': len(sets['head and neck squamous cell carcinoma'] - tongue), 'of': len(sets['head and neck squamous cell carcinoma'])},
    'solid_missed_by_tongue': {'missed': len(sets['advanced solid tumor'] - tongue), 'of': len(sets['advanced solid tumor'])},
    'tongue_vs_mouth': {'only_tongue': len(tongue - sets['mouth cancer']), 'only_mouth': len(sets['mouth cancer'] - tongue), 'both': len(tongue & sets['mouth cancer'])},
    'drugs': drugs,
    'freshness': {'recruiting': recruiting, 'verified_over_12_months': stale12, 'verified_over_24_months': stale24,
                  'cutoff_12': months_back(13), 'cutoff_24': months_back(25), 'unknown_status_total': unknown},
    'record_sample': {'query': 'head and neck squamous cell carcinoma, recruiting', 'studies': len(sample),
                      'criteria_chars_median': int(statistics.median(lens)), 'criteria_chars_max': max(lens),
                      'locations': len(locs), 'locations_with_status': sum(1 for l in locs if l.get('status')),
                      'locations_with_contact': sum(1 for l in locs if l.get('contacts')),
                      'fields_per_location': sorted(collections.Counter(k for l in locs for k in l))},
}

# ---- V2 measurements: site names, site contacts, internal consistency ----
def pages(params, max_studies):
    p = dict(params, pageSize='1000'); got = []
    while len(got) < max_studies:
        d = get('/studies', p); got += d.get('studies', [])
        if not d.get('nextPageToken'): break
        p['pageToken'] = d['nextPageToken']
    return got[:max_studies]

# (a) one hospital, many spellings: facility strings used for one large cancer center in open studies
fac = pages({'query.locn': 'MD Anderson', 'filter.overallStatus': OPEN, 'fields': 'NCTId,LocationFacility,LocationCity'}, 4000)
spell = collections.Counter()
for st in fac:
    for l in st['protocolSection'].get('contactsLocationsModule', {}).get('locations', []):
        f = (l.get('facility') or '').strip()
        if l.get('city') == 'Houston' and 'anderson' in f.lower(): spell[f] += 1
# (b, c) a sample of recruiting studies: sites without contacts, and "recruiting" studies with no recruiting site
samp = pages({'filter.overallStatus': 'RECRUITING', 'sort': 'StudyFirstPostDate:desc', 'fields': 'NCTId,OverallStatus,ContactsLocationsModule'}, 3000)
n_with_loc = 0; n_no_recruiting_site = 0; n_no_site_contact = 0; rec_sites = 0; rec_sites_no_contact = 0; n_no_locations = 0
for st in samp:
    locs = st['protocolSection'].get('contactsLocationsModule', {}).get('locations', [])
    if not locs: n_no_locations += 1; continue
    n_with_loc += 1
    rs = [l for l in locs if l.get('status') == 'RECRUITING']
    if not rs: n_no_recruiting_site += 1
    if not any(l.get('contacts') for l in locs): n_no_site_contact += 1
    rec_sites += len(rs); rec_sites_no_contact += sum(1 for l in rs if not l.get('contacts'))
out['v2'] = {
    'facility_spellings': {'institution': 'The University of Texas MD Anderson Cancer Center', 'city': 'Houston', 'open_studies': len(fac),
                           'distinct_spellings': len(spell), 'top': spell.most_common(8)},
    'recruiting_sample': {'description': 'most recently first-posted studies with overall status Recruiting', 'studies': len(samp),
                          'with_locations': n_with_loc, 'no_locations_listed': n_no_locations,
                          'no_recruiting_site': n_no_recruiting_site, 'no_site_level_contact': n_no_site_contact,
                          'recruiting_sites': rec_sites, 'recruiting_sites_without_contact': rec_sites_no_contact},
}

body = json.dumps(out, indent=2)
pathlib.Path('data/ctgov-baseline.js').write_text(
    '// Generated by tools/measure_ctgov.py from the public ClinicalTrials.gov API v2. Do not edit by hand.\n'
    '// Counts are of studies whose overall status is Recruiting or Not yet recruiting unless noted.\n'
    f'export const ctgovBaseline = {body};\n')
print(body)
