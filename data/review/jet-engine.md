# Jet engine review (P&W JT8D-9 on a 737-200)

Checked
- Cruise flow matches the blind check exactly: 3,500 lbf at TSFC 0.80, 0.353 kg/s, 15.25 MW in; thrust power 3.43 MW (22.5%); outs sum to 15.25 MW. Thrust per engine fits a 737-200 at cruise (about 100,000 lb, L/D about 14, drag about 7,000 lbf).
- Takeoff segment 46.57 MW = 1.078 kg/s, consistent with 14,500 lbf at about 0.59 TSFC; peak_watts matches.
- Price $350,000 (1968, estimate); CPI 34.8 -> 322.1 = $3.24 M. Correct arithmetic.
- Patent US 2,404,334 (Whittle, filed Feb 19 1941, granted Jul 16 1946, "Aircraft propulsion system and power unit"): Fig. 1 is an external perspective with parts broken away; impeller 1, casing 2 with intake eyes 2A/2B, air trunks 3, combustion chambers 5, turbine disc 12, jet pipe. The text does not give the chamber count; the SVG draws five tubes in side view, which is fine. aria-label does not name the machine.
- PPRuNe thread: the only JT8D-9-relevant figure is one pilot's estimate of about 2,550 kg/hr for both engines; 3,200 kg/hr was for a -7.
- Flightglobal: 500 million hours, first commercial engine to reach it; "60% of all flights on existing commercial jet aircraft" refers to its 400 million flight cycles.

Changed
- Day trace cruise 16.8 MW -> 15.25 MW in all six legs, so the trace matches the energy flow at cruise. Day notes rewritten (cruise 1,270 kg/hr per engine; block burn about 1,800 kg per engine). The old notes misquoted PPRuNe as a 2,550-3,200 range for the -9.
- Energy notes: 43 MJ/kg -> 43.2 MJ/kg (0.353 kg/s) to match the arithmetic.
- how_it_works: "A large fan" -> "A fan". The JT8D is low-bypass with a small fan.
- Fun fact trimmed to the 500-million-hour claim; the 60% clause did not match the source's wording (share of flight cycles, not of flights on the fleet).

Left
- First built 1937 (Power Jets WU, first run April 1937). Von Ohain's HeS 1 ran later that year. Fine.
- Materials split is an estimate (no public breakdown).
- Engine price is an estimate from airliner price share; no list price found.

## Firm-up 2026-12-07
- CPI note: 2025 base stated as 322.0; 350,000 x 322.0 / 34.8 = 3,238,500 -> 3,240,000 (value unchanged).
- Read: Scholz table has a JT8D-15A row (cruise thrust 4,920 lb at M0.80, 30,000 ft, TSFC 0.779) but no JT8D-9 row, https://www.fzt.haw-hamburg.de/pers/Scholz/links/Data_for_some_Civil_Gas_Turbine_Engines.html . Wikipedia gives -9 air flow 144.7 kg/s, weight 3,205-3,402 lb, https://en.wikipedia.org/wiki/Pratt_%26_Whitney_JT8D
- CANNOT SOURCE: jet-engine: cruise thrust 3,500 lbf and TSFC 0.80 for the -9, the 0.39 thermal efficiency waste split, idle, climb, descent and approach fuel flows, material split, and engine price. No JT8D-9 cruise table, price, or material breakdown found; the ICAO emissions databank row for the JT8D-9 holds measured idle, approach, climb and takeoff fuel flows but I could not open the spreadsheet. Proposed swap: keep the unit and replace the day-trace fuel flows with the ICAO databank JT8D-9 row (https://www.easa.europa.eu/en/easa-and-you/environment/icao-aircraft-engine-emissions-databank, row not read). For a price, swap to an engine with a published sale price (none verified). Flags kept.
