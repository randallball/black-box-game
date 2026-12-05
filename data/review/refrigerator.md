# Refrigerator review (2026-12-04)

Checked
- ENERGY STAR data (data.energystar.gov): GE GTE18GTN****, top freezer, auto defrost, no ice maker, 17.5 cu ft, 359 kWh/yr (record 2344549). The file cited record 2344566, which is the ice-maker variant at 443 kWh/yr.
- Energy flow: 90 W running, 140 W heat lifted (COP ~1.55), all 230 W out as heat. Blind check: 100 W, COP 1.3. Both estimates; within tolerance. Outs sum to ins. Useful form Heat is right.
- Day trace integration: old trace gave 1.17 kWh/day = 427 kWh/yr, 19% above the 359 rating, because the 450 W defrost heater was added without trimming the duty cycle.
- Price: GE page lists $1,049 list (sale $944); page notes the model is discontinued. OK.
- Weight 173 lb is for sibling GTE18GTHBB per earlier research; GE's GTE18GTHBB page no longer shows a weight, and retailer listings for sibling GTE18DTNRWW give 159 lb. Same weight band either way; left 173 and noted both.
- Patent US 10,221, Twining, Nov 8 1853, "Manufacturing Ice": Fig. 1 is "a section of the apparatus"; parts a (pump cylinder), c (exterior water vessel), d (exhaust vessel/cistern), e/g (induction/eduction pipes), j (restorer), t (cock) all match the spec text and the SVG labels. I could only read OCR text, not the drawing image, so layout positions are unverified.
- First built 1835 Hague to Perkins's patent: ASME landmark page confirms.
- Fun fact: the cited energy.gov URL now returns 404. DOE's wording (a quarter of the 1973 energy, 20% more storage, half the cost) is confirmed elsewhere on DOE pages; the link needs replacing.

Changed
- energy.sources and day.sources: ENERGY STAR record 2344566 (ice maker, 443 kWh) -> 2344549 (no ice maker, 359 kWh).
- day.cycles: 24/36 and 26/34 -> 19/41 and 20/40. Trace now integrates to 1.00 kWh/day = 366 kWh/yr, within 2% of 359.
- Notes updated to say so; materials notes record the 159 lb sibling figure.

Left, needs decision
- fun_fact_source is a dead link (https://www.energy.gov/cmei/buildings/articles/refrigerator-standards-save-consumers-billions). I did not find the live DOE page within this pass; a replacement URL is needed.
