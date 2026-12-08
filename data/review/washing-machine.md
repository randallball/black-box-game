# Washing machine (Whirlpool WTW5057LW) review, 2026-12-04

## Checked
- Energy flow: cycle average 220 W. Integrating the day trace's 47-minute cycle gives 172 Wh, 219 W. Consistent. Blind check put the machine-only figure at 130 W from the label's 290 kWh/yr (electric water heater) and a 10-15% machine share; 220 W x 47 min = 0.17 kWh, 18% of the 0.93 kWh per label load. Kept 220 W because the trace is built from owner meter readings and the energy flow must match it.
- EnergyGuide label (Lowe's PDF): WTW5057L*, 4.7 cu ft, 290 kWh/yr, $20/yr with gas water heater, six loads a week. Matches the notes.
- Weight: P.C. Richard 120 lb product weight (150 lb shipping) = weight_lb 120.
- Price: regular retail $899 to $998 (P.C. Richard $932.97 regular; Greentoe MSRP $998.12). $899 is fair for 2026.
- Patent US 966,677: Alva J. Fisher, assigned to Hurley Machine Co., "Drive mechanism for washing-machines", filed 1909 (division of 1908 application), issued Aug 9 1910. Fig. 1 is "an elevation of the washing machine and wringer and of the improved driving mechanism". Viewed the drawing sheet.

## Changed
- Sound out: 1 W -> 0.0001 W (estimate). 1 W is about 120 dB of sound power; washers run about 50-75 dB(A). Heat 94 -> 95 W.
- Patent figure (figures/washing-machine.svg) redrawn. The old drawing, built from the text alone, showed a side view of a tub on legs with a wringer on top. The real Fig. 1 is an end view: two splayed riveted legs and brace, a large four-spoked wheel (30) at the top, a large toothed gear ring (91) below it, a small motor (50) at the lower right belted (51) to a big spoked pulley (52) at the lower left, a second belt (56) up to the top wheel, and a slanted shifting rod (60) ending in a ball-knob handle. No wringer is visible. drawing_description, aria-label and clue note 6 rewritten.
- Clue note 3: "about the weight of a large child" -> "a small adult" (120 lb).
- Price sources: dead standardtvandappliance.com page (404) replaced with P.C. Richard and Greentoe; notes added.

## Judged and left
- Fun fact says 85-90% of washer energy goes to heating water (Penn State EGEE 102). With this trace the machine is about 18% of the label energy, so water is about 82%. Close enough given the label mixes warm and cold cycles; flag if you want them to agree exactly.
- Standby 1 W is an estimate; plausible for an electronic-control washer.
- First built 1908 Thor: widely cited; earlier electric washers were advertised from about 1904, so "first" is contested. The entry does not claim "first".

## Firm-up 2026-12-07
- energy input 220 W -> 325 W, motion 125 -> 185, heat 95 -> 140: label 290 kWh/yr (electric heater $34, gas heater $20, six loads a week, $0.12/kWh, $1.09/therm) split with the DOE method (gas heater 0.75 efficiency, 3,412 Btu/kWh) gives machine 80 kWh/yr, water heating 210 kWh/yr; 80 / 312 loads = 0.256 kWh a load; over 47 min = 325 W. https://pdf.lowes.com/productdocuments/52eb81ac-c4cd-4af9-ac51-693225cf8083/44123723.pdf and https://www.law.cornell.edu/cfr/text/10/appendix-J2_to_subpart_B_of_part_430
- day phase powers 12/250/350/12/250/90/500/300 W -> 18/370/520/18/370/130/740/440 W so the trace integrates to 254 Wh (0.256 kWh target); peak_watts 500 -> 740. Phase lengths and the shape of the cycle are unchanged and unsourced.
- fun fact "85-90% of the energy goes to heating the water" -> "the machine itself uses only about 80 of the 290 kWh a year; the other 210 kWh heats the water" (72% water). The trace and the fun fact now agree, both from the label. Penn State's 85-90% (https://courses.ems.psu.edu/egee102/node/2404) is named in the energy notes as a broader figure.
- price $899 -> $933 (P.C. Richard regular price $932.97, read 2026-12-07), https://www.pcrichard.com/whirlpool-27.75-in-4.8-cu-ft-top-load-washer-with-2-in-1-removable-agitator-white/WTW5057LW.html
- weight 120 lb confirmed on the same page (120 lbs).
- DOE test method counts 295 cycles a year (Appendix J2), noted; the label uses 312.
CANNOT SOURCE: washing-machine: motor and drive efficiency 57% (motion 185 W), phase lengths and shape of the 47-minute cycle, 1 W standby, sound 0.0001 W, materials split; why: no per-phase power or bill of materials found for this model; proposed swap: a washer with a published bill of materials and per-cycle power trace, for example a European washer covered by the EU Ecodesign preparatory study for household washing machines, or keep this unit and cite a lab power-vs-time log of a top-loader.
