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
