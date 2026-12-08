# Microwave oven review (2026-12-04)

Checked: Panasonic spec page (1,480 W in, 1,200 W cooking power, 11.5 kg / 25.5 lb); Panasonic shop price $244.95; DOE water-load efficiency 55-62% (FR 2010-07-22); DOE average 166 kWh/yr per microwave (mwo-ecs-rfi-faq); standby limits (FR 2023-06-20); patent US 2,495,429 (Spencer, filed 1945-10-08, granted 1950-01-24, "Method of treating foodstuffs", Raytheon; single figure: magnetrons 10/11, vanes 13, cathode 14, transformer 18, waveguide 23, conveyor 28); SVG against that text; APS fun-fact page.

Changed:
- Energy notes rewritten: they still described the old 1,200 W split ("remaining 280 W") after the useful output moved to 890 W.
- Lamp light: 7 W useful -> 4 W wasted (a lamp is not the job; matches data/verify). Electronics heat 558 -> 561 W so outs sum to 1,480.
- Day notes: added the annual check. Trace integrates to about 178 kWh/yr vs DOE 166 kWh/yr. Standby note: 1 W is the limit for ovens built before June 2026; 0.6 W after.
- Weight text: 11.6 kg -> 11.5 kg (Panasonic).
- Fun fact: "over five feet tall, about 750 pounds" -> "nearly six feet tall, more than 750 pounds" (APS News 2015-10).

Judged and left:
- Useful output form kept as Light (microwaves). The game's category list puts microwaves under Light; data/verify used Heat (heat in the food). Either is defensible; Light is the more telling clue.
- First built 1947 (history.com). APS says the Radarange reached market in 1946. Left 1947; a decision if you want 1946.
- SVG matches the patent text: secondary ends to the magnetron envelopes, center tap to the cathodes, coax loops into one waveguide aimed at the conveyor. Labels 11 and 28 have no leader lines; minor.
- Price is a 2026 shop price, so no CPI conversion.

## Firm-up 2026-12-07
- energy outs: Heat 561 + fan Motion 25 + lamp Light 4 -> one Heat 590 W (1,480 - 890). No published fan or lamp wattage exists for this model, and both end as room heat. Useful 890 W stays (60% x 1,480 W, DOE 55-62% cooking efficiency), https://www.govinfo.gov/content/pkg/FR-2010-07-22/html/2010-17773.htm. Estimate flag removed.
- day use: about 20 min a day -> 12 min a day at full power; DOE average 71 operating hours a year = 11.7 min a day, https://www1.eere.energy.gov/buildings/appliance_standards/pdfs/mwo_snopr_ch7_energyuse.pdf
- day defrost segment 500 W for 8 min -> removed (no published level).
- standby base 1 W -> 0.7 W: DOE tested standby for countertop ovens, 1 W (15%), 0.8 W (45%), 0.6 W (29%), 0.4 W (11%), weighted 0.73 W, https://www.govinfo.gov/content/pkg/FR-2023-06-20/html/2023-12958.htm
- The "DOE average 166 kWh/yr" check is dropped: the cited FAQ is a PDF I could not read. New check: 12 min x 1,480 W x 365 = 108 kWh/yr cooking plus about 6 kWh standby.
CANNOT SOURCE: microwave-oven: materials split (steel 55, plastic 15, glass 10, aluminum 6, copper 4, other 10), why: no bill of materials found for NN-SN686S; proposed swap: a microwave with a published teardown or LCA material list (designlife-cycle.com/microwave-oven is already cited but gives no unit-specific split), or keep the unit and cite its disassembly mass table.
CANNOT SOURCE: microwave-oven: run times inside the day (07:30, 12:15, 18:40, 21:00 and their 2/3/4/3 min lengths), why: only the daily total (11.7 min) is published; the split into events is illustrative; proposed swap: RECS or a time-use survey that lists microwave events per day.
