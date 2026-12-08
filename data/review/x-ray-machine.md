# X-ray machine (fixed DR room) review, 2026-12-04

## Checked
- Energy flow: 80 kVp x 400 mA = 32 kW tube, 34 kW from the wall at 94% generator efficiency (unsourced assumption), 0.6% X-ray yield (Wikibooks, under 1%). Matches the blind check exactly. Heat bands merge into one wasted Heat band. Useful form Light.
- Day trace: idle 1.2 kW day, 0.9 kW night; exposure spikes to 34 kW match the energy flow.
- Patent US 1,203,495: William D. Coolidge, General Electric, "Vacuum-tube", filed May 9 1913, issued Oct 31 1916. Fig. 1 is "a sectional view of a complete tube equipped with one type of focusing device". Viewed the sheet.
- Fun fact (Anna Bertha Roentgen's hand) matches Wikipedia.

## Changed
- Price: was $175,000 labeled 2024 dollars with no conversion to 2025. Block Imaging (updated April 2025) gives $160,000-$300,000 for a new factory DR room, in 2025 dollars; set year 2025, $175,000, no conversion, notes added.
- Clue note 2: "spikes every few minutes" -> "every quarter hour by day and every hour at night" (cycles are 1 on, 14 off by day; 1 on, 59 off at night).
- Figure: the anode plate is now slanted, as on the sheet (the angled target is the point of an X-ray tube); the high-voltage source 22 is now a small box at the lower right, as drawn, instead of an AC-symbol circle at the lower left. drawing_description and aria-label updated.
- Day notes: added the integration result below.

## Needs a decision
- The trace as drawn integrates to about 62 kWh a day; NREL's 9,500 kWh/yr is 26 kWh a day. The idle levels alone give 26 kWh, so the excess is the one-minute spikes: a real 50 ms exposure at 34 kW uses about 0.5 Wh, the drawn minute uses 570 Wh. Hover shows 34,000 W for a full minute. Fixing it needs a code change (support sub-minute pulses, or a hover note that the spike lasts a fraction of a second), not a data change. Data left as is.

## Judged and left
- Materials have no source and are marked estimate; 3,000 lb for table, ceiling mount, wall stand and generator is plausible.
- first_built "Roentgen's gas-filled discharge tube": the tube was a Hittorf-Crookes type Roentgen used, not one he built; year 1895 is right for the first X-ray machine.

## Firm-up 2026-12-07
- price $175,000 -> $230,000: midpoint of Block Imaging's "native digital X-ray (new) $160,000 - $300,000" (page updated April 30, 2025), https://www.blockimaging.com/bid/72486/3-price-points-for-digital-x-ray-equipment-options . The "2026 guide $90,000-$190,000" line is dropped because I did not read it.
- Seen but not applied: Siemens Healthineers gives about 2 MWh a year for an X-ray system (own measurements and assumptions), https://marketing.webassets.siemens-healthineers.com/dba4d98aa6c229a5/e594d39ed3ef/siemens-healthineers-insights-series-55-radiology-energy-saving.pdf ; the trace follows NREL's 9,500 kWh/yr. The two published figures differ 4x. NREL's PDF could not be fetched this pass.
- Wikipedia says about 1% of the beam energy becomes X-rays and Wikibooks says under 1%; the 0.6% yield is not a published number.
CANNOT SOURCE: x-ray-machine: energy flow 80 kVp, 400 mA, 50 ms, 94% generator efficiency, 0.6% yield (light 190 W); why: the Spellman HFe page lists output power only (no efficiency, kV, mA, or minimum time), and no source gives a routine exposure for this room; proposed swap: a room from a vendor spec sheet that lists generator input power, efficiency and a standard exposure, for example a Shimadzu RADspeed Pro or Fujifilm FDR room (spec pages exist; the search listed a 50 kW generator at 240 kg for Shimadzu).
CANNOT SOURCE: x-ray-machine: exam rate (4 an hour by day, 1 an hour at night) and idle levels (1.2 kW day, 0.9 kW night); why: NREL's PDF was unreachable and the Siemens figure conflicts with it; proposed swap: a hospital radiology department log or a COCIR mode-power table for a named room.
CANNOT SOURCE: x-ray-machine: materials split and weight 3,000 lb, why: no bill of materials or room weight found (only a Shimadzu 50 kW generator cabinet at 240 kg, and no table or ceiling-mount weight); proposed swap: a named single-system unit with a published installation weight, such as a Shimadzu RADspeed Pro with generator, table and ceiling support weights from its installation manual.
