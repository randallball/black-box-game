# Solar panel review (2026-12-04)

Checked
- Specs (Greentech Renewables): 400 W, 20.4%, 1879 x 1045 mm, 48.5 lb, -0.34 %/K, PTC 300.1 W. Weight and area match the file.
- Energy flow: 1,964 W light at 1,000 W/m2, 360 W electricity (400 W derated to ~45 C cell), 80 W reflected, 1,524 W heat. Sums. Blind check used NMOT (800 W/m2, 300 W); both are normal clear-sky operating points. Kept 1,000 W/m2 because a south roof at noon in May is near that.
- Day trace: produces, peak 360 W at solar noon (~1 pm MDT), 2.74 kWh/day = 6.8 kWh/kW, plausible for a clear May day in Colorado. Sign right. Could not run PVWatts from this machine (network refused). The trace runs 6:30 to 7:30 pm; actual May sunrise/sunset in Denver is about 5:45 / 8:05 pm, but a south-facing panel sees the sun behind its plane at those hours, so the narrow ends cost little energy.
- Price: DOE Quarterly Solar Industry Update (Fall 2025) states US module prices "around $0.27/Wdc in Q3 2025". 400 W x 0.27 = $108. OK.
- Patent US 2,780,765, Chapin, Fuller, Pearson, 1957, "Solar energy converting apparatus": correct; Fig. 1 cell cross section with numerals 11-20 matches the SVG labels.
- First built 1883 Fritts selenium cells; fun fact (Vanguard 1 oldest satellite in orbit) is true.
- Clue notes match the numbers (18% is "about a fifth"). No leaks.

Changed
- materials.estimate false -> true. The split is an industry-average module breakdown, not a Qcells bill of materials, as the notes already say.

Left
- Output is labeled "power sent to the house" but 360 W is DC at the panel; an inverter would lose 3-4%. Too small to matter on the chart.

## Firm-up 2026-12-07
- Electricity out: 360 W -> 368 W (400 W x (1 - 0.0034 x (48.75 - 25)), NMOT 43 C), https://cdn.myced.com/images/Products/ZZ0000/ZZ3048/00000/ZZ304800090_DS.pdf and https://pvpmc.sandia.gov/modeling-guide/2-dc-module-iv/cell-temperature/noct-cell-temperature/
- Heat out: 1,524 W -> 1,516 W (remainder of 1,964 W).
- peak_watts 359.9 -> 368; trace rescaled to a 368 W peak.
- Weight 48.5 lb: sourced to the Qcells data sheet.
- Price kept: $0.27/W x 400 W = $108, https://www.energy.gov/eere/solar/quarterly-solar-industry-update
- CANNOT SOURCE: solar-panel: reflected light 80 W (4.1%); only an uncoated-glass figure of about 4% exists (https://www.arxiv.org/pdf/2101.05446); proposed swap: a test report giving reflectance of this module's coated glass.
- CANNOT SOURCE: solar-panel: day trace shape and kWh; proposed approach: run NREL PVWatts (https://pvwatts.nrel.gov/) for 0.4 kW in Boulder in May and use its hourly output.
- CANNOT SOURCE: solar-panel: materials split, industry averages with no Qcells bill of materials; proposed swap: a module with a published LCA or EPD listing mass shares.
