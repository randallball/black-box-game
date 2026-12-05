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
