"""Rewrite every line a player sees before the answer so none names or gives away the machine."""
import json
P = {
 'bicycle': ('Climbing a steady hill', 'Power put in by a person', ['pushed by a person'], ['climbing the hill', 'pushing air aside', 'rolling friction', 'friction in moving parts'], 'Out on the road during the commute', 'One new, from a mail-order catalog'),
 'crt-television': ('Switched on', 'Power from the wall', ['wall outlet'], ['light you look at', 'sound you listen to', 'internal losses'], 'On a kitchen counter or bedroom dresser', 'One new portable model'),
 'elevator': ('Fully loaded, at full speed', 'Power from the wall', ['building power supply'], ['raising a heavy load', 'motor and friction losses', 'noise'], 'Inside a mid-rise office building', 'One new unit, installed'),
 'incandescent-light-bulb': ('Switched on', 'Power from the wall', ['wall outlet'], ['visible light', 'infrared, felt as warmth', 'heat carried off through its body'], 'In the living room, on in the evening', 'One, sold in a four-pack'),
 'jet-engine': ('At full power', 'Fuel power going in', ['fuel burned'], ['forward push', 'fast air left behind', 'hot exhaust', 'roar'], 'On a short-haul passenger flight', 'One new unit'),
 'microwave-oven': ('Running at full power', 'Power from the wall', ['wall outlet'], ['radio waves absorbed by what\'s inside', 'electronics losses', 'cooling fan', 'a small lamp'], 'In the kitchen', 'One new unit, store price'),
 'nuclear-reactor': ('At full power', 'Electricity produced', ['fuel'], ['sent to the grid', 'warm vapor and cooling water'], 'Beside a river, feeding the regional grid', 'Cost to build one, finished and running'),
 'phonograph': ('Running at living-room volume', 'Power from the wall', ['wall outlet'], ['music', 'a spinning part', 'internal losses'], 'In the living room after dinner', 'One new portable model'),
 'photocopier': ('Running a job', 'Power from the wall', ['wall outlet'], ['heat the process needs', 'light the process needs', 'moving parts', 'warm air'], 'In the corner of a busy office', 'One bought outright, though most were leased'),
 'portable-cassette-player': ('Running at normal volume', 'Battery power drawn', ['two AA batteries'], ['a small, steady motor', 'sound for one listener', 'electronics and motor losses'], 'Clipped to a belt on the walk to work', 'One new unit'),
 'radar': ('Normal operation, around the clock', 'Power from the grid', ['grid power'], ['radio waves sent out (average)', 'turning a large part', 'electronics and cooling'], 'On a tower near an airport runway', 'One complete system, bought by an air cargo company'),
 'refrigerator': ('Running', 'Power from the wall', ['wall outlet', 'heat drawn out of a cold space'], ['released through coils on the back', 'motor work, also released into the room'], 'In the kitchen, on around the clock', 'One new unit, list price'),
 'solar-panel': ('Midday, clear sky', 'Power produced', ['sunlight on 1.96 square meters'], ['power sent to the house', 'reflected', 'it warms up'], 'On a south-facing roof', 'One unit at the US average wholesale price'),
 'steam-locomotive': ('Working hard up a grade', 'Fuel power going in', ['fuel burned'], ['pulling a heavy load', 'smoke, exhaust and friction'], 'On a mainline freight run', 'One new unit, built to a standard government design'),
 'telephone': ('In use, during a conversation', 'Power drawn (minute averages)', ['DC from a central 48 V battery', 'a voice'], ['signal sent out', 'sound for the user', 'internal resistance'], 'On a side table in the front hall', 'One new unit, from a mail-order catalog'),
 'tractor': ('Full load, in a standard engine test', 'Fuel power going in', ['gasoline burned'], ['power delivered', 'radiator and exhaust', 'engine noise'], 'In the fields, plowing and cultivating', 'One new unit on rubber tires, list price'),
 'typewriter': ('Switched on, in steady use', 'Power from the wall', ['wall outlet'], ['moving the mechanism', 'clatter', 'motor and friction'], 'On a secretary\'s desk', 'One new unit'),
 'washing-machine': ('At its highest-power stage, fully loaded', 'Power from the wall', ['wall outlet'], ['spinning a heavy load', 'pumping water out', 'motor and gearbox losses', 'noise'], 'In the basement or a utility room', 'One new unit, retail'),
 'wind-turbine': ('At full rated output', 'Power produced', ['moving air passing through'], ['power sent to the grid', 'gearbox and generator losses', 'air passing through unused'], 'On a windy ridge, one of many', 'One unit at the US average price, not counting foundation or grid hookup'),
 'x-ray-machine': ('During a split-second pulse at full rating', 'Power from the wall', ['three-phase wall power'], ['a narrow beam', 'heat in a metal target', 'power supply losses'], 'In a shielded room at a hospital', 'One new fixed installation, before room shielding work'),
}
for slug, (mode, measure, inl, outl, sd, pw) in P.items():
    f = f'data/research/{slug}.json'; r = json.load(open(f, encoding='utf-8'))
    e = r['energy']; assert len(inl) == len(e['ins']) and len(outl) == len(e['outs']), slug
    e['mode'] = mode; r['day']['measure'] = measure; r['setting_detail'] = sd; r['price']['what'] = pw
    for x, l in zip(e['ins'], inl): x['label'] = l
    for x, l in zip(e['outs'], outl): x['label'] = l
    if slug == 'refrigerator':   # put back the nightly defrost heater: a real, distinctive spike
        segs = r['day'].setdefault('segments', [])
        if not any(s.get('label') == 'defrost heater' for s in segs):
            segs.append({'start': '02:10', 'end': '02:35', 'watts': 450, 'label': 'defrost heater'})
            r['day']['notes'] = r['day'].get('notes', '') + ' Defrost heater added back: about 450 W for 25 minutes once a day (typical for frost-free top-freezer units).'
        r['peak_watts'] = 450
    json.dump(r, open(f, 'w', encoding='utf-8'), indent=2, ensure_ascii=False)
print('ok')
