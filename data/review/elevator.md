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
