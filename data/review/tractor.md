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

## Firm-up 2026-12-07
- Day on_watts 66,820 -> 76,843 (2.3 gal/hr, Nebraska maximum belt fuel rate, same as energy flow), https://www.tractordata.com/farm-tractors/000/2/9/290-farmall-h-tests.html
- Day off_watts 16,705 -> 31,073 (0.93 gal/hr near-zero-load Nebraska rate, read in a search excerpt of the forum copy; forum page itself returned 403), https://forums.yesterdaystractors.com/threads/h-nebraska-tractor-test.1000743/
- Warm-up segment 16,705 -> 31,073; drive-home segment 40,092 -> 31,073 (road travel is not a published test point; shown at the lowest published rate)
- Cycle 12 on / 1 off -> 17 on / 3 off (85% field efficiency, moldboard plow; Arizona extension table and Iowa State, both read in search excerpts), https://ag.arizona.edu/crop/equipment/agmgttable3.pdf , https://store.extension.iastate.edu/Product/Estimating-Field-Capacity-of-Farm-Machines-pdf
- Day integrates to about 20.5 gal (17.3 + 1.2 in cycles, 1.9 in segments). Dropped the unsourced 17.5 gal tank claim.
- Sound out 0.1 W (estimate) removed; heat 57,305.9 -> 57,306 W. Outs now 19,537 + 57,306 = 76,843 W. No published sound power exists.
- CPI note: 2025 base stated as 322.0; $962 x 322.0 / 14.0 = $22,126 -> $22,100 (unchanged).
- Clue note 2 reworded to match the new trace.
- CANNOT SOURCE: tractor: day clock hours (06:45 start, lunch, 17:45 end) and material split; no published hours-per-day for one plowing day or breakdown of a Farmall H; proposed swap: keep the unit and anchor hours to the CARB 19RD002 final report, which logged engine hours on 208 farm tractors (https://ww2.arb.ca.gov/sites/default/files/2025-09/Research%20Contract%2019RD002%20Final%20Report.pdf, seen in a search result only). Flags kept on day and materials.
