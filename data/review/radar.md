# Radar review (2026-12-04)

Checked
- Energy flow: ASR-9 specs on Wikipedia (1.1 MW peak, 1.0 us pulse, ~1000 Hz PRF, 12.5 rpm, 50 kW standby generator). Average RF 1.1 kW is right. Outs sum to ins. Site input 30 kW is an estimate; the blind check estimated 12 kW (one channel, no shelter HVAC). Both are estimates bounded by the 50 kW generator; kept 30 kW because the day trace measures whole-site grid draw.
- Day trace: flat 30 kW, 24 h. Matches the energy-flow input. No annual figure exists to integrate against.
- Price: Aviation Week (Aug 1, 1995) confirms $5.4M, Airborne Express, Wilmington OH, first non-government ATC radar sale.
- Patent US 1,981,884: Taylor, Young, Hyland; filed 1933-06-13, issued 1934-11-27; "System for detecting objects by radio"; six figures. Fig. 1 is the no-airplane case; Fig. 2 adds the airplane reradiating the sky wave. Using Fig. 2 is the better clue. SVG labels (G, S, signal, time, FIG. 2) and aria-label match and do not name the machine.
- First built 1904 Huelsmeyer telemobiloscope: correct; it detected ships but did not measure range, which is fine for "detecting objects by radio waves".
- Setting, detail, how it works, fun fact: correct, no leaks, no banned words.

Changed
- price.today_usd 11,100,000 -> 11,400,000. Old figure used 2024 CPI (313.7); brief requires 2025 (about 322.1). 5.4M x 322.1 / 152.4 = 11.41M.
- clue_notes[0]: said the clue showed pulses with a peak a thousand times the average. The Sankey shows only watts per form, so no peak is visible. Rewritten to what is shown: 30 kW in, a few percent out as radio waves, some motion, the rest heat.

Left, needs judgment
- Motion 2 kW (antenna turning) is marked useful and is wider than the 1.1 kW radio band. At constant speed all drive power ends as friction and wind heat; one could fold it into heat. Kept because scanning is part of the job.
- Materials and 40,000 lb weight remain unsourced estimates; no published breakdown found.

## Firm-up 2026-12-07
- No numbers changed. Searched for the ASR-9 prime power or input power. Found only RF output (1.1 MW peak per Wikipedia; 1.3 MW and 1,336 kW average-power sentence in https://archive.org/stream/DTIC_ADA289261/DTIC_ADA289261_djvu.txt , which is a peak-power-times-duty figure that does not match this file's 1.1 kW average and was not used) and the 50 kW standby generator. The DTIC solid-state transmitter report logs line currents but gives no kW or kVA.
- CANNOT SOURCE: radar: 30 kW site input (and day-trace level, 2 kW antenna drive, 26.9 kW heat), and materials weight and split. No published ASR-9 primary power figure found; the 12 kW and 30 kW values both stay unsourced; proposed swap: NEXRAD WSR-88D, whose NOAA Radar Operations Center engineering pages (https://roc.noaa.gov/wsr88d/Engineering/NEXRADTechInfo.aspx) may list site power; I could not read a figure there, so confirm before swapping. Flags kept.
