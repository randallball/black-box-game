# Nuclear reactor review (2026-12-04)

Checked: 3,565 MWt (NRC, Wikipedia); net 1,190 MWe (Ameren fact sheet via search; WNA lists 1,215 net / 1,275 gross); efficiency 33%; flat baseload trace with produces true; $3 billion as-built cost (Ameren fact sheet, AP 2008; Wikipedia's $5.919 billion is the same cost in 2007 dollars); CPI 1984 = 103.9; patent US 3,114,414 (Judd, Babcock and Wilcox, filed 1958-02-14, granted 1963-12-17, "Nuclear vapor generating apparatus"; Fig. 1 is a schematic flow diagram: reactor 12, hot/cold legs 13A/13B, boiler 14, drum 15, pumps 18/19, check valves 20/21, gate valves 22/22A, pressurizer 23, heaters 35); SVG; CP-1 facts (0.5 W first run, under Stagg Field stands).

Changed:
- Price: converted to 2024 (313.689) -> 2025 (about 322). $9.06 B -> $9.3 B.
- price.what notes the figure is the nominal as-built cost.

Judged and left:
- 1,190 vs 1,215 MWe net: sources disagree; 1,190 is Ameren's own figure. data/verify used 1,215 and split out 60 MW house load; difference under 3%.
- Materials from the ORNL 1,000 MWe model plant applied to Callaway (marked estimate). Weight 230,000 t fits that model.
- SVG matches the Fig. 1 description. Heater rods (35) belong to the pressurizer, drawn correctly.

## Firm-up 2026-12-07
- Materials split Concrete 84 / Steel 15 / Other 1 -> 82 / 17 / 1, from ORNL-TM-4515 Appendix B (concrete 179,661 t; steel 36,069 t; other 1,842 t; total 217,572 t), https://www.osti.gov/biblio/4284838 . Steel total agrees with UC Berkeley Table 1 (36,069 t), https://fhr.nuc.berkeley.edu/wp-content/uploads/2014/10/05-001-A_Material_input.pdf
- weight_lb 507,000,000 -> 480,000,000 (217,572 t x 2,204.62); total_weight "about 230,000 metric tons" -> "about 218,000 metric tons for a published 1,000 MWe reference plant".
- Day trace anchored: online 83.8% of hours, mean load factor 83.3%, 2015-2024; 2023 output 9,196 GWh integrates to 25.2 GWh/day against 28.6 GWh for a full day, https://world-nuclear.org/nuclear-reactor-database/details/CALLAWAY-1 ; net 1,190 MW, $3 billion, refueling every 18 months confirmed on the Ameren fact sheet (read), https://www.ameren.com/-/media/missouri-site/files/callaway/callaway-fact-sheet.pdf
- Price CPI note: 2025 base stated as 322.0; 3.0e9 x 322.0 / 103.9 = 9.30e9 (value unchanged).
- CANNOT SOURCE: nuclear-reactor: materials weight and split for Callaway itself; ORNL gives a 1,000 MWe river-cooled reference plant, while Callaway is 1,190 MWe net with a cooling tower (40,000 cu yd concrete per Ameren). Wood and paint are in board feet and gallons, not mass. Proposed swap: describe the unit as the ORNL 1,000 MWe reference PWR plant, or find a Callaway construction quantities report. Flag kept on materials.
