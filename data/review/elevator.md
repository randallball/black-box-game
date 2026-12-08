# Elevator review (3,500 lb, 350 ft/min gearless traction, 10-story office)

Checked
- Energy flow: 873 kg unbalanced x 9.81 x 1.78 m/s = 15.2 kW; 78% overall gives 19.5 kW. Blind check (VA design criteria, 40% counterweight, 90% gearless mechanical) gets 20.5 kW and 81%. Agree. Day trace peak 19.5 kW matches.
- Materials: read the KONE MonoSpace 700 EPD (kone.nl PDF): 1,600 kg, 1.0 m/s, 5 stops, 12 m travel; total 6,953 kg; ferrous 72.11%; inorganic (concrete, glass) 24.62%; "a counterweight made of concrete"; non-ferrous 1.10%; plastics and rubbers 1.00%; electronics 0.76%. Annual energy 1,184 kWh (ISO 25745-2, usage category 3).
- Patent US 31,128 (E. G. Otis, Jan 15 1861, "Improvement in hoisting apparatus"): base A, uprights B, racks C with upward hook teeth, platform D, pawls f, springs g, rope G, drum H, counterweight R on rope Q, belt shipper ropes T/U. The SVG matches. aria-label does not name the machine.
- Setting Office; detail does not name it. Price $200,000 installed is a midpoint of contractor guides (estimate, marked).

Changed
- Removed the 50 W sound band (50 W of sound is about 137 dB sound power; real machine noise is far under 0.01 W). Heat 4,250 -> 4,300 W so outs still sum to 19.5 kW. Added blind-check note.
- Materials: Steel 52 / Iron 20 / Plastic 3 / Copper 1 / Rubber 1 / Other 23 -> Steel 64 / Iron 8 / Concrete 23 / Plastic 1 / Other 4, from the EPD table (counterweight filler is concrete, which belongs in Concrete, not Other). Source swapped to the working kone.nl EPD URL; the old kone.com link returns a 404 page. Removed "I did not open the PDF".
- Clue note 3 now mentions the concrete counterweight.

Needs a decision / left
- Day trace integrates to about 42 kWh per weekday, roughly 11,000 kWh/yr. The EPD unit uses 1,184 kWh/yr; scaling for 3x travel and about 2.5x trips gives roughly 5,000 kWh/yr. The trace runs about 2x high, mostly from 600 W daytime idle, 250 W overnight standby, and one-minute steps at full power for runs that last 20-30 s. Shape is right; levels are generous. I left it because the fix is a different guess, not a sourced number. Lowering idle to about 300 W and night standby to about 150 W would close most of the gap.
- First built 1880 (Siemens electric elevator) fits the electric unit, but the patent and fun fact are Otis (1850s-1861), and Otis's first passenger elevator ran in 1857. A player guessing "1850s" is reasonable. Decide whether the game's elevator means "electric" (1880) or "passenger safety elevator" (1857).
- Energy flow is at full rated load going up; that is the rated working point, not typical average use. Acceptable under the brief's "rated working load" example.

## Firm-up 2026-12-07
- energy notes, counterweight 45% of rated load -> kept, now cited as the midpoint of "40 to 50% of rated load", https://tkelevator.com/us-en/tools/classroom-on-demand/counterweights.html
- day trips per day ~209 -> 300 (ISO 25745-2 Table 1, usage category 3), https://cdn.standards.iteh.ai/samples/60951/f69235b87f6b4511855b47f503f23cc7/ISO-25745-2-2015.pdf
- day trip length pulse_seconds 20 -> 7.4 (ISO Table 2: 49% average travel for more than 3 stops; 12 m / 4 intervals = 3.0 m a floor from the KONE EPD, 9 x 3.0 = 27 m, 13.2 m average trip / 1.78 m/s), https://www.kone.nl/Images/KONE_MonoSpace_700_EPD_22012714_tcm30-94408.pdf
- day idle off_watts 300 -> 208 (by day), 200 -> 120 (evening), base 150 -> 82 W overnight: measured idle 208 W, standby 120.1 W (5 min) and 81.7 W (30 min) on a six-floor commercial office lift, https://www.mdpi.com/2071-1050/14/8/4779/htm
- day total about 16 kWh/day (about 6,000 kWh/yr) -> 8.9 kWh/day (about 3,300 kWh/yr). Arithmetic is in the day notes. Comparison: KONE MonoSpace 700, usage category 3, 1,184 kWh/yr (EPD p. 8); same MDPI paper six-floor office lift, usage category 4, 6,423 kWh/yr.
- materials Steel 64 / Iron 8 / Concrete 23 / Plastic 1 / Other 4 -> Steel 72 / Concrete 24 / Plastic 1 / Other 3, from the EPD summary page in kg (steel 5,014, concrete 1,683, plastics 69, electronics 53, aluminium 39, copper 37, plywood 20, calcium carbonate 17, glass 11, others 9 of 6,953 kg). The EPD does not split cast iron out, so Iron is dropped; estimate flag removed. Clue note 3 and clue note 2 reworded.
CANNOT SOURCE: elevator: overall efficiency 78% (energy flow, input 19.5 kW), why: no readable published efficiency for a gearless machine plus drive and hoistway at this load (a page giving 80-95% for gearless systems returned 403); proposed swap: use the KONE MonoSpace 700 EPD unit (1,600 kg, 1.0 m/s, 5 stops, UC 3), whose EPD publishes 1,184 kWh/yr and mass, so input power can be set from a published annual figure.
CANNOT SOURCE: elevator: power level of each trip in the day trace (4 to 19.5 kW), why: ISO 25745-2 Table 3 (average car load) is not in the free preview; proposed swap: same KONE MonoSpace 700 unit or any unit with a published ISO 25745-1 reference-cycle energy.
CANNOT SOURCE: elevator: price $200,000, why: the one cited guide returns 403 and other guides disagree (per-landing and 4-stop figures differ by 3x); proposed swap: a public bid tabulation or contract award for a named traction elevator in a city or university project, which states an installed price.
