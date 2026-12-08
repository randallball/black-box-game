# Telephone review (2026-12-04)

Checked
- Energy flow: 0.3 W DC into the set (about 40 mA at 7.5 V), a few mW signal out, receiver sound tens of microwatts, rest heat. Blind check got 0.32 W with the same structure. Useful Electricity is the job form. Sums.
- Day trace: zero on hook (ringer capacitor blocks DC), four calls at 0.3 W, two ringing minutes at 0.16 W average. Peak matches flow input. No annual figure exists.
- Materials: Wikipedia confirms molded plastic housing over a steel chassis, nylon dial parts. Weight 5 lb from collectors; no official figure. Estimate stays.
- Price: Bell leased sets until divestiture (Wikipedia confirms). 1987 AT&T catalog $45; 45 x 322 / 113.6 = $128. OK. Did not open the catalog file (download).
- Patent US 174,465, Bell, 1876, "Improvement in Telegraphy": Fig. 7 is the cone, membrane, armature and two electromagnets; SVG labels A, a, c, b, f, h, L match. Aria-label does not name the machine.
- First built 1876; fun fact: telephonecollectors.org confirms "more than 165 million basic 500 sets" and a "renewable design life of 30 years".
- Setting Home, side table in the front hall: fine, no leak.

Changed
- clue_notes[3]: "near a hundred of today's dollars" -> "about a hundred and thirty", since the clue shows about $128.

Left
- The unit says 1950-1984; Wikipedia gives 1950 service start (announced 1949). Fine.

## Firm-up 2026-12-07
Second pass (PDFs now read). Changes:
- Input 0.3 W -> 0.16 W (32.5 mA x 5 V; mid-range of PABX spec 25-40 mA, 4-6 V DC), heat 0.29796 -> 0.15796 W, call level 0.3 -> 0.16 W. Source https://computer.rip/2023-05-07-electrical-characteristics-of-telephone-lines.pdf (read). It also says 20 mA was the lower bound for the 500 and 3-5 V off-hook is typical.
- Ringing minute 0.16 -> 0.39 W: 90^2 / 7000 ohm = 1.16 W x 2 s / 6 s. Sources https://en.wikipedia.org/wiki/Ringtone (90 V, 20 Hz, 2 s on, 4 s off), https://en.wikipedia.org/wiki/Ringer_equivalence_number (7000 ohm at 20 Hz).
- peak_watts 0.3 -> 0.39 (the ringing minute). Input 0.16 is 0.41 x peak. Energy section stays estimate true.
- Bell System Practices AB22.066.1 read: the 500 weighs about half a pound more than its predecessor, hand set 12 oz. No absolute set weight, so 5 lb stays unsourced.
Still unsourced (see list below): signal 2 mW, earpiece 0.05 mW, voice 10 uW, number and timing of calls, materials split, 5 lb weight, price inference.
Earlier note:
- Confirmed by reading: one REN is a ringer of 7000 ohm at 20 Hz in ANSI/TIA-968-B (https://en.wikipedia.org/wiki/Ringer_equivalence_number); ring signal is 60-105 V RMS at 20 Hz (https://en.wikipedia.org/wiki/Ringing_(telephony)). The 90 V figure sits in that range but is not itself sourced, and the ring cadence (2 s on, 4 s off) appears in no page read.
- CANNOT SOURCE: telephone: loop current 40 mA and set voltage 7.5 V (0.3 W), signal out 2 mW, earpiece 0.05 mW, voice in 10 uW, ring cadence, call schedule, materials split, 5 lb weight, price (inference from catalog part number). The cited PDFs (computer.rip, Bell System Practices AB22-066) are compressed and unreadable here; Wikipedia's Model 500 page gives no weight or current. Proposed swap: keep the Model 500 but source from Bell System Practices 500-set description (https://www.telephonecollectors.info/index.php/browse/document-repository/bsp-bell-system-practices-by-doc/bsp-categories-by-early-letter-code-by-doc/14877-ab22-066-1-i1-may52-500-set-description/file), read with a PDF text tool; this document exists and has "General Features" and ringer sections but I could not read its text.
