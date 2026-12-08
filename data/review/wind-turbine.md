# Wind turbine (Vestas V47-660) review, 2026-12-04

## Checked
- NREL turbine-models data (Vestas 2000 brochure, Tripod power test): rated 660 kW at 15 m/s, cut-in 4, cut-out 25, rotor 47 m. thewindpower.net spec sheet: swept area 1,734.9 m2, gear ratio 53, hub heights 40-55 m, nacelle 20.4 t, rotor+hub 7.2 t, tower 66.4 t, total 94 t (rated speed listed there as 14 m/s).
- Weight 207,000 lb = 94 t. Matches.
- Patent US 4,353,681: Glidden S. Doman, United Technologies, "Wind turbine with yaw trimming", filed May 19 1980, issued Oct 12 1982. Fig. 1 "is a front elevation view". Viewed the sheet: two-blade rotor on a tall thin tower, blades drawn tilted.
- Fun fact (Smith-Putnam, 1.25 MW, Vermont, 1941, blade lost 1945): matches Wikipedia.
- how_it_works: gearbox about 50x matches the 53:1 ratio.

## Changed
- Energy flow: rated output at 15 m/s (3.59 MW wind in, 660 kW out, 18%) -> ordinary wind of about 9 m/s: 779.8 kW wind in, 362.5 kW electricity, 31.5 kW drivetrain heat (estimate, 92% drivetrain), 385.8 kW air passing through. Source: NREL power curve, 362.48 kW at 9.02 m/s, Cp 0.464. Rated wind is where the blades pitch to spill power, the opposite of normal use. Mode text updated.
- Day trace: 14:00-18:00 segment 300 kW -> 362.5 kW so the trace contains the energy-flow operating point. Day average now about 290 kW (44%, a windy day as the scenario says).
- Price: $495,000 was LBNL-5119E's $750/kW low for 2000-2002, but that report states prices in 2010 dollars (Figure ES-1 axis "2010 $/kW"). Old conversion treated it as 2001 dollars and used the 2024 index: $877,000. New: 495,000 x 322.1 / 218.056 = $731,000, year 2010. Clue note 4 now "about three quarters of a million".
- Clue note 1: "most of the wind passing through unused" -> "about half" (49% at 9 m/s).
- Figure: blades now tilted about 25 degrees, upper left to lower right, as on the patent sheet; label positions moved; aria-label updated.

## Judged and left
- Tower weight 66.4 t is the database's single figure and may be the tallest tower; noted in materials notes. Unit says about 50 m hub height (within 40-55 m).
- The patent shows a two-blade machine; the unit has three. The figure is a fair patent for the kind of machine.
- setting_detail "On a windy ridge, one of many": "windy" is a hint but the energy flow already shows moving air in.

## Firm-up 2026-12-07
- Price: cpi_note -> $495,000 (2010 $) x 322.0 / 218.056 = $731,000, https://eta-publications.lbl.gov/sites/default/files/lbnl-5119e.pdf
- Kept as published: 362.5 kW at 9.02 m/s, Cp 0.464, https://nrel.github.io/turbine-models/VestasV47_660kW_47.html
- CANNOT SOURCE: wind-turbine: drivetrain loss (92% assumed, 31.5 kW), no efficiency published for the V47 gearbox and generator; proposed swap: the NREL 5 MW reference turbine, which publishes drivetrain efficiencies (NREL/TP-500-38060).
- CANNOT SOURCE: wind-turbine: day trace hourly levels, no published hourly output for one V47; proposed swap: anchor to a published hourly wind profile such as the NREL Wind Toolkit at a named site.
- CANNOT SOURCE: wind-turbine: materials split, only component weights are published; proposed swap: a Vestas life cycle assessment with a material mass table.
