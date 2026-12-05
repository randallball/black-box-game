# Tractor (Farmall H) review, 2026-12-04

## Checked
- Energy flow: Nebraska test Oct 5-11 1939 (tractordata): 26.20 belt hp at 2.3 gal/h. 2.3 gal/h x 114,000 Btu/gal = 76.8 kW in, 19.5 kW out, 25%. Matches the blind check (78.3 kW with 116,090 Btu/gal). Useful form Motion. Outs sum to ins.
- Day trace: integrates to 623 kWh of fuel, about 18.7 gal, as the notes say (17.5 gal tank, refill at lunch). Plowing at 2.0 gal/h, idle dips 0.5 gal/h, a 40-minute full-load stretch reaches the energy-flow input.
- Weight: tractordata 3,875 lb = weight_lb. Production 391,227, 1939-1953 (tractordata) confirms the fun fact.
- Price: $962 (1940, on rubber) x 322.1 / 14.0 = $22,100. Correct. The price-list page is still not directly readable; not re-verified.
- Patent US 1,607,230: Benjamin, Raney and Johnson, International Harvester, "Cultivator attachment for tractors", filed 1922, issued Nov 16 1926. Fig. 1 is "a side view of a tractor with the cultivator attachment mounted thereon, the tractor being shown in broken lines". Viewed the drawing sheet.

## Changed
- Sound out: 50 W -> 0.1 W (estimate). 50 W of sound is about 137 dB of sound power; the blind check gives about 0.03 W. Heat 57,256 -> 57,305.9 W so outs still sum.
- Patent figure (figures/tractor.svg) redrawn. The old drawing faced the wrong way (tractor faces right on the sheet), left out the hand lever, toothed quadrant, long operating rod and lifting gear, and showed beams sloping back to two blades. The real figure has a horizontal cultivator bar under the front with three hanging shanks. drawing_description, aria-label and clue note 6 rewritten to match.
- setting_detail: "In the fields, plowing and cultivating" -> "Out in the fields from spring planting to harvest". "Plowing" all but named the machine.
- Clue note 2: "idle dips every few minutes" -> "every quarter hour or so" (cycles are 12 on, 1 off), and it now mentions the full-load stretch.

## Judged and left
- Energy flow is the maximum belt load (76.8 kW in); the trace spends most of the day at 66.8 kW (2.0 gal/h). The full-load stretch 15:00-15:40 ties them together. Rated working load fits the brief's rule for engines.
- Wikipedia's 2,845 lb weight conflicts with tractordata's 3,875 lb; kept tractordata (Nebraska test weights run higher still with ballast).
- First built 1892 Froelich: standard claim for the first practical gasoline tractor. Steam traction engines came earlier, but the game's machine is a gasoline tractor.
