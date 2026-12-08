"""Build js/puzzles.js from data/research/*.json and figures/*.svg.

Run: python build.py
Fails loudly on any data problem so a bad puzzle never ships.
"""
import json, re, sys
from pathlib import Path

ROOT = Path(__file__).parent
ORDER = [  # puzzle number = position + 1
    'refrigerator', 'steam-locomotive', 'telephone', 'microwave-oven', 'tractor',
    'typewriter', 'incandescent-light-bulb', 'jet-engine', 'phonograph', 'x-ray-machine',
    'bicycle', 'crt-television', 'wind-turbine', 'washing-machine', 'elevator',
    'portable-cassette-player', 'nuclear-reactor', 'photocopier', 'solar-panel', 'radar',
]
FORMS = {'Electricity', 'Chemical', 'Heat', 'Light', 'Motion', 'Potential', 'Sound', 'Nuclear'}
MATS = {'Steel', 'Iron', 'Aluminum', 'Copper', 'Lead', 'Plastic', 'Rubber', 'Glass', 'Wood', 'Concrete', 'Silicon', 'Foam', 'Other'}
SETTINGS = {'Home', 'Office', 'Factory', 'Farm', 'Carried', 'Hospital or lab', 'Infrastructure'}
# The energy form of each machine's job. Its useful outputs must include this form.
JOB = {
    'bicycle': 'Motion', 'crt-television': 'Light', 'elevator': 'Potential', 'incandescent-light-bulb': 'Light',
    'jet-engine': 'Motion', 'microwave-oven': 'Light', 'nuclear-reactor': 'Electricity', 'phonograph': 'Sound',
    'photocopier': 'Heat', 'portable-cassette-player': 'Sound', 'radar': 'Light', 'refrigerator': 'Heat',
    'solar-panel': 'Electricity', 'steam-locomotive': 'Motion', 'telephone': 'Electricity', 'tractor': 'Motion',
    'typewriter': 'Motion', 'washing-machine': 'Motion', 'wind-turbine': 'Electricity', 'x-ray-machine': 'Light',
}
BANNED = ['—', 'revolutionary', 'iconic', 'seamless', 'game-changing', 'game changer', 'amazing', 'incredible', 'delve', 'testament to']

errors, warns = [], []
def err(slug, m): errors.append(f'{slug}: {m}')
def warn(slug, m): warns.append(f'{slug}: {m}')

def mins(t):
    h, m = t.split(':')
    return int(h) * 60 + int(m)

def runs_from_day(slug, day):
    d = [float(day.get('base_watts', 0))] * 1440
    for c in day.get('cycles', []):
        s, e = mins(c['start']), mins(c['end'])
        on, off = int(c['on_min']), int(c['off_min'])
        if on <= 0 or off < 0:
            err(slug, 'bad cycle'); continue
        t = s
        while t < e:
            for m in range(t, min(t + on, e, 1440)): d[m] = float(c['on_watts'])
            for m in range(t + on, min(t + on + off, e, 1440)): d[m] = float(c.get('off_watts', day.get('base_watts', 0)))
            t += on + off
    peaks = {m for m in range(1440) if any(c['start'] <= f'{m // 60:02d}:{m % 60:02d}' < c['end'] for c in day.get('cycles', [])) and d[m] == max(float(c['on_watts']) for c in day.get('cycles', []))}
    for sg in day.get('segments', []):
        s, e = mins(sg['start']), mins(sg['end'])
        if not sg.get('replaces_cycles') and any(s <= m < e for m in peaks):
            err(slug, f'segment {sg["start"]}-{sg["end"]} hides cycle peaks; trim it or set replaces_cycles')
        if e <= s: err(slug, f'segment {sg} ends before it starts'); continue
        for m in range(s, min(e, 1440)): d[m] = float(sg['watts'])
    if day.get('produces'):
        d = [-abs(v) for v in d]
    runs, s = [], 0
    for m in range(1, 1441):
        if m == 1440 or d[m] != d[s]:
            runs.append([s, m, round(d[s], 4)]); s = m
    return runs, max(abs(v) for v in d)

def merge(rows):
    """Join flows that share a form (and useful/wasted status): the clue shows no labels, so twin bands look like a mistake."""
    out = {}
    for r in rows:
        k = (r[0], r[2] if len(r) == 4 else None)
        if k in out: out[k][1] = round(out[k][1] + r[1], 6); out[k][-1] = ''
        else: out[k] = list(r)
    return list(out.values())

def clean(s):
    return re.sub(r'\s+', ' ', str(s)).strip().rstrip('.')

def sentence(s):
    s = clean(s)
    return s if s[-1:] in '.!?"”)' or s.endswith('."') else s + '.'

def check_text(slug, label, s):
    low = s.lower()
    for b in BANNED:
        if b in low: err(slug, f'{label} contains "{b}"')

CHECK = sys.argv[1:2] == ['--check']  # python build.py --check slug [slug...]: validate only, write nothing
SLUGS = sys.argv[2:] if CHECK else ORDER
out = []
for i, slug in enumerate(SLUGS):
    f = ROOT / 'data' / 'research' / f'{slug}.json'
    if not f.exists():
        err(slug, 'missing research file'); continue
    r = json.loads(f.read_text(encoding='utf-8'))
    e = r['energy']
    ins = [[x['form'], float(x['watts']), x.get('label', '')] for x in e['ins']]
    outs = [[x['form'], float(x['watts']), bool(x['useful']), x.get('label', '')] for x in e['outs']]
    for x in ins + outs:
        if x[0] not in FORMS: err(slug, f'unknown energy form {x[0]}')
        if x[1] <= 0: err(slug, f'non-positive energy flow {x}')
    ti, to = sum(x[1] for x in ins), sum(x[1] for x in outs)
    if abs(ti - to) > 0.03 * ti: err(slug, f'energy in {ti:g} W != out {to:g} W')
    if not any(x[2] for x in outs): err(slug, 'no useful output')
    job = JOB.get(slug) or r.get('job_form')
    if job not in FORMS: err(slug, 'set job_form (energy form of its job) in the research file')
    elif not any(x[2] and x[0] == job for x in outs): err(slug, f'no useful {job} output')

    runs, trace_peak = runs_from_day(slug, r['day'])
    peak = float(r['peak_watts'])
    if not (0.5 <= trace_peak / peak <= 2): warn(slug, f'trace peak {trace_peak:g} vs peak_watts {peak:g}')
    if not r['day'].get('produces') and not (0.25 * peak <= ti <= 1.05 * peak):
        err(slug, f'energy-flow input {ti:g} W does not fit the day trace peak {peak:g} W')

    mats = [[m, int(p)] for m, p in r['materials']['split'] if int(p) > 0]
    for m, _ in mats:
        if m not in MATS: err(slug, f'unknown material {m}')
    if sum(p for _, p in mats) != 100: err(slug, f'materials sum {sum(p for _, p in mats)}')

    if r['setting'] not in SETTINGS: err(slug, f'unknown setting {r["setting"]}')
    svgf = ROOT / 'figures' / f'{slug}.svg'
    if not svgf.exists():
        err(slug, 'missing figure'); svg = ''
    else:
        svg = svgf.read_text(encoding='utf-8').strip()
        if not svg.startswith('<svg'): err(slug, 'figure must start with <svg')
        if 'class="patent"' not in svg: err(slug, 'figure needs class="patent"')
        if 'role="img"' not in svg or 'aria-label' not in svg: err(slug, 'figure needs role and aria-label')

    told = [sentence(t) for t in r['clue_notes']]
    if len(told) != 6: err(slug, f'{len(told)} clue notes, need 6')
    p = r['patent']
    pz = {
        'id': slug, 'name': r['name'], 'unit': clean(r['unit']),
        'year': int(r['first_built']['year']), 'yearWhat': clean(r['first_built']['what']),
        'setting': r['setting'], 'settingDetail': clean(r['setting_detail']),
        'energy': {'mode': clean(e['mode']), 'ins': merge(ins), 'outs': merge(outs)},
        'day': {'produces': bool(r['day'].get('produces')), 'runs': runs,
                'pulses': sorted({(float(c['on_watts']), float(c['pulse_seconds'])) for c in r['day'].get('cycles', []) if c.get('pulse_seconds')})},
        'peak': peak,
        'weightLb': float(r['materials']['weight_lb']),
        'materials': mats,
        'price': {'today': float(r['price']['today_usd']), 'what': clean(r['price']['what']) + '.'},
        'patent': {'number': p['number'], 'year': int(p['year']), 'inventor': p['inventor'], 'url': p['url'], 'svg': svg},
        'how': sentence(r['how_it_works']),
        'told': told,
        'fact': sentence(r['fun_fact']) if r.get('fun_fact') else '',
        'sources': {
            'Energy flow': e.get('sources', []),
            'Power over a day': r['day'].get('sources', []),
            'Materials': r['materials'].get('sources', []),
            'Price': r['price'].get('sources', []),
            'First built': [r['first_built']['source']] if r['first_built'].get('source') else [],
            'Patent': [p['url']],
            'One more thing': [r['fun_fact_source']] if r.get('fun_fact_source') else [],
        },
    }
    for k in ('settingDetail', 'how', 'fact', 'unit'):
        check_text(slug, k, pz[k])
    for t in told: check_text(slug, 'clue note', t)
    check_text(slug, 'price note', pz['price']['what'])
    if re.search(r'\b1[6-9]\d\d\b|\b20[0-2]\d\b', pz['settingDetail'] + pz['price']['what']):
        err(slug, 'a clue shown before the answer names a year')
    if re.search(r'\b1[6-9]\d\d\b', ' '.join(told[:5])):
        warn(slug, 'a clue note names a year (fine, it is shown after)')
    out.append(pz)

for w in warns: print('warn ', w)
if errors:
    for x in errors: print('ERROR', x)
    sys.exit(1)
if CHECK:
    print(f'checked {len(out)} puzzles, OK'); sys.exit(0)
(ROOT / 'js' / 'puzzles.js').write_text('/* generated by build.py; do not edit */\nwindow.PUZZLES = ' + json.dumps(out, ensure_ascii=False, separators=(',', ':')) + ';\n', encoding='utf-8')
print(f'built {len(out)} puzzles')
