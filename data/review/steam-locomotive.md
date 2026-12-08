# Steam locomotive review (2026-12-04)

Checked
- Energy flow (level track, just changed): 22.4 MW coal in, 1.12 MW (1,500 dhp) motion, 5% overall. Agrees with the blind check exactly. Coal rate 5,900 lb/h at 3.9 lb/dhp-h is period-typical. 1,500 dhp at ~32 mph is ~17,600 lbf drawbar pull, enough for a 3,000-4,000 ton train on level track. Sums.
- Day trace vs energy flow: inconsistent. The trace's level running and sidings were one 6 MW level, a quarter of the 22.4 MW level-track flow, with grades at 25.5 MW.
- Wikipedia: engine 292,000 lb, tender 185,400 lb, tractive effort 54,724 lbf, tender coal 16 tonnes (17.6 short tons), water 10,000 gal. Matches weight_lb 477,400.
- Price: read the Aster Hobby sheet; it says the light Mikados "originally cost $53,600". CPI 1919 17.3 -> 2025 322.1 gives $998K. OK. Secondary source; stays estimate.
- Fun fact: ASME landmark page confirms B&O 4500 by Baldwin, first USRA locomotive, built in 20 days, "a record for any locomotive of similar capacity".
- Patent US 2,759, Baldwin, Aug 25 1842: Fig. 1 is a side view; M cylinder, N piston rod, O slide, K connecting rod to the hind wheel, L L rods to the two fore wheels, A pivot, C vibrating bar. SVG labels match. Six-wheel engine, three drivers a side, matches the SVG.

Changed
- day: rebuilt as explicit segments (no cycles). Level running 22.4 MW (matches energy flow), two 30-minute grades at 25.5 MW, sidings and a water stop at 1.9 MW (500 lb/h), drifting in at 1.9 MW. About 5 of 8 road hours moving, in line with slow period freight. Road coal about 30,000 lb (15 short tons), inside 17.6 short tons. Peak unchanged at 25.5 MW.
- how_it_works: "one part in sixteen" (6%) -> "one part in twenty" (5%), to match the flow and clue note.
- price.notes: now quotes the source sentence.

Left
- The SVG draws the hind driver larger than the two fore drivers. The patent text does not give wheel sizes and I could not view the drawing sheet; worth a look at the image on Google Patents.
- Tender coal 16 tonnes on Wikipedia; some USRA references say 16 short tons. Either way the day's burn fits.

## Firm-up 2026-12-07
- CPI note: 2025 base stated as 322.0; 53,600 x 322.0 / 17.3 = 997,600 -> 998,000 (value unchanged).
- Coal heating value 13,000 Btu/lb is stated in https://patents.google.com/patent/US4425763A/en (read). Wikipedia lists 2,991 hp output, 67 sq ft grate, 200 psi, https://en.wikipedia.org/wiki/USRA_Light_Mikado
- CANNOT SOURCE: steam-locomotive: energy flow 1,500 drawbar hp, 5% overall efficiency, coal 5,900 lb/h, 20 kW sound; and every day-trace level and duration (fire-up, siding, grade burn rates). The patent page I read gives no efficiency figure, the trains.com forum page returned 403, and no published drawbar-hp or coal-rate test for the USRA Light Mikado was found. Proposed swap: Pennsylvania Railroad K4s 4-6-2, which was tested on the Altoona locomotive testing plant with published coal and drawbar-hp results (not yet read by me; confirm before use). Flags kept. Materials split and price (Aster Hobby secondary source) also stay estimates.
