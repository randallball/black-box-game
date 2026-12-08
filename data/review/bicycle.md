# Bicycle review (Schwinn Varsity, 1973)

Checked
- Energy flow vs day trace and the blind check (data/verify/bicycle.json: 100 W in, 96%).
- Price: bikehistory.org lists the 1973 Varsity Sport at $102.95 without fenders; CPI-U 44.4 -> 322.1 gives $747. Correct.
- Weight: bikehistory.org gives 38-41 lb by frame size; weight_lb 40 agrees.
- Patent US 59,915 (Lallement, Nov 20 1866, "Improvement in velocipedes"): Fig. 1 is the side view; parts A-I in the SVG match the text (wheels A, B; bar C; handles D; cranks E; rocking treadles F; saddle H on spring I). The text does not say which wheel is larger; the SVG draws them nearly equal, which is not misleading. aria-label does not name the machine.
- Fun fact: sheldonbrown.com/varsity-shaddox.html says Varsity and Continental sales were "greater than those of all other U.S. derailer bikes combined." Matches.
- No em dashes; setting_detail does not name the machine.

Changed
- Energy input 118 W -> 110 W, useful 112 -> 105 W, heat 6 -> 5 W, so the flow matches the 110 W flat-road level in the day trace. Recomputed speed (about 5.8 m/s, 13 mph) and efficiency (95.5%) in notes; cited the blind check.

Left
- First built 1817 (Drais running machine, no pedals). Conventional answer for "bicycle"; a stricter definition (pedals) would give the 1860s. Left; the decision belongs to whoever defines the game's machines.
- "Ridden on the commute" in setting_detail is a strong hint but does not name it.
- Material split is an estimate; rim and brake materials not confirmed for 1973.

## Firm-up 2026-12-07
- Energy: 110 W in / 105 W useful / 5 W heat (estimate) -> 100 W in / 96 W motion / 4 W heat (derailleur loss 1-7%, midpoint 4%), https://en.wikipedia.org/wiki/Bicycle_performance
- Day trace: 110 W -> two 19-minute rides at 100 W (63 Wh/day), https://www.census.gov/newsroom/archives/2014-pr/cb14-86.html
- peak_watts 110 -> 100.
- Price: cpi_note -> $102.95 x 322.0 / 44.4 = $747, https://bikehistory.org/bikes/varsity/
- how_it_works and clue_notes[1] rewritten to match.
- CANNOT SOURCE: bicycle: materials split, no published bill of materials for the 1973 Varsity; proposed swap: a bicycle with a published life cycle inventory or manufacturer mass breakdown. Not applied.
- Clock times (07:40, 17:30) are placement only.
