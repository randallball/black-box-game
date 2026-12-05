# Engineer review brief

Black Box is a daily game: name a machine from six clues revealed one at a time. Read `data/research/BRIEF.md` first for the data schema and rules. Each puzzle's source of truth is `data/research/<slug>.json`; `python build.py` (run from the project root, `C:/Users/16ran/Developer/Projects/black-box`) validates it and writes `js/puzzles.js`. `js/app.js` draws the clues.

## What the player sees, in order
1. Energy flow: a Sankey diagram. Each band shows only its energy form, useful or wasted, and watts. Labels and the `mode` text are NOT shown. Bands of the same form and same useful/wasted status are merged. Caption: "Energy in on the left, out on the right, in watts. Band widths are to scale; striped outputs are wasted. Shown while running."
2. Power draw over a typical day: a minute-by-minute step chart built from `day` (base_watts, cycles, segments; segments overwrite cycles only if `replaces_cycles` is set, otherwise the build errors). Producers are drawn below zero. Dashed reference lines (familiar appliances) are added for scale. Hover shows exact watts.
3. What it's made of: share of weight by material (bar).
4. Price: "About $X" in today's dollars plus the `price.what` note.
5. Where you'd find it: one of seven places (Home, Office, Factory, Farm, Carried, Hospital or lab, Infrastructure) plus `setting_detail`. Every category is a place; vehicles go where they are kept or work.
6. Patent drawing: `figures/<slug>.svg`, a simplified redraw of the patent's Fig. 1.
After the game: name, unit, how it works, first built year and what, patent number/year/inventor, fun fact, the six clue_notes ("What each clue told you"), sources.
Guesses are scored on weight band (from `materials.weight_lb`) and first-built year.

## Your job: review as a skeptical engineer
For each machine you are given, check every clue for errors and inconsistency. Work from primary or reputable web sources. Specifically:
- Energy flow: typical use at a normal setting (not an edge case); right energy forms in and out (useful output must be the form of the machine's job); magnitudes and efficiency plausible and sourced; outs sum to ins; consistent with the day trace (the energy-flow input should match the trace's level while running).
- Day trace: realistic schedule and levels for that unit; peaks match nameplate or measured draw; if an annual energy figure exists (ENERGY STAR, EIA, capacity factor), integrate the trace and compare; sign right for producers; nothing physically odd (e.g. a gap where it should run, a standby level higher than running).
- Materials: plausible split for that unit; `weight_lb` agrees with `total_weight` and with sources.
- Price: list price and year sourced; recompute the CPI-U conversion to 2025 dollars (CPI-U annual averages; 2025 about 322); the price is for the same unit.
- Setting and detail: right place under the rule; detail does not name or give away the machine.
- Patent: number, year, inventor and title match the real patent and it covers this kind of machine; read the patent page text; compare `figures/<slug>.svg` (read the SVG source) with the patent's Fig. 1 description and flag anything misleading. aria-label must not name the machine.
- First built: year and description correct and sourced; consistent with how the game defines this machine.
- Text: how_it_works accurate; each clue_note agrees with the numbers actually shown now; fun fact true and sourced; no em dashes; no hype words.
- Leaks: anything shown before the answer (setting_detail, price.what, energy forms, materials, patent drawing aria-label) that names or all but names the machine, or gives the year.

## What to do with problems
- Fix clear errors directly in your machines' `data/research/<slug>.json` (and `figures/<slug>.svg` if the drawing is wrong or misleading). Keep the schema. Add or correct sources. Mark estimates `"estimate": true` with reasoning in notes. Keep the same `unit` unless it is wrong; if you think the unit itself should change, do not change it, just report.
- Run `python build.py` after your edits; it must print "built 20 puzzles". Other reviewers are editing other machines at the same time; only touch your own machines' files. Never edit build.py, js/app.js, js/machines.js, css or index.html; report needed code changes instead.
- Write `data/review/<slug>.md` for each machine: a short list of what you checked, what you changed (old -> new, with source), and anything you judged but left (with why). Be concrete.
- Don't download files. Reading web pages is fine. Never invent a source.

Reply with one short paragraph per machine: the changes you made and anything that needs a decision.
