# Black Box: research brief

Black Box is a daily guessing game. The player names a machine from six clues, revealed one at a time:

1. Energy flow: energy forms going in and coming out, in watts, with useful vs. wasted outputs.
2. Power over a typical day: a minute-by-minute trace of power taken in (or produced).
3. Materials: share of the machine's weight by material.
4. Price: what one cost new, converted to today's US dollars.
5. Where you'd find it: one of eight settings, plus a short detail.
6. Patent drawing: a patent-style line drawing, redrawn from a real patent's figure.

The answer is revealed after, with a short "how it works" and the sources.

Your job: research real, sourced numbers for each machine you're given. Use web search and read primary or reputable sources (manufacturer specs, DOE/EIA/NREL/EPA, LCA studies, museum and patent records, engineering handbooks, period catalogs and ads). Where no direct measurement exists, give a reasoned estimate and mark it `"estimate": true` with the reasoning. Never invent a source.

## Which unit to describe

Pick one representative unit and name it (`unit`).
- Still-mainstream machines (refrigerator, microwave, washer, solar panel, etc.): a typical current US unit.
- Obsolete or mostly-historic machines: a specific popular model from its 20th-century heyday (e.g., Sony Walkman TPS-L2, Western Electric Model 500 telephone, IBM Selectric II, Farmall H).
All clues must describe that same unit.

## Fixed category lists (use these exact strings)

Energy forms: Electricity, Chemical, Heat, Light, Motion, Potential, Sound, Nuclear.
(Light includes radio waves, microwaves and X-rays. Chemical includes fuel, food and batteries. Potential includes height, springs and pressure. Motion is kinetic energy, including moving air or water.)

Materials: Steel, Iron, Aluminum, Copper, Lead, Plastic, Rubber, Glass, Wood, Concrete, Silicon, Foam, Other.
(Steel includes stainless. Iron is cast or wrought iron. Plastic includes Bakelite and other resins. Put anything under ~1% or unlisted in Other.)

Settings: Home, Office, Factory, Farm, Carried, Hospital or lab, Infrastructure.
(Office includes shops, schools and commercial buildings. Every category is a place: vehicles go where they are kept or work (car: Home, tractor: Farm, train or airliner: Infrastructure). Carried means pocket, bag or worn. Infrastructure means power, public transport and city systems.)

## Output

Write one JSON file per machine to
`C:/Users/16ran/Developer/Projects/black-box/data/research/<slug>.json`
(slug = lowercase, hyphens, e.g. `steam-locomotive.json`). Schema:

```json
{
  "name": "Steam locomotive",
  "unit": "USRA Light Mikado 2-8-2 (1918-1930s)",
  "first_built": {"year": 1804, "what": "Trevithick's Penydarren locomotive", "source": "url"},
  "setting": "Infrastructure",
  "setting_detail": "Pulling a freight train",          // short, lowercase-able, no year, no name
  "energy": {
    "mode": "At full power, climbing a grade",          // the operating point the numbers describe
    "ins":  [{"form": "Chemical", "watts": 15000000, "label": "coal"}],
    "outs": [{"form": "Motion", "watts": 1000000, "useful": true, "label": "pulling the train"},
             {"form": "Heat", "watts": 14000000, "useful": false, "label": "smoke and exhaust steam"}],
    "sources": ["url", "url"], "notes": "how you got the numbers; efficiency used"
  },
  "day": {
    "scenario": "A freight run: fire-up, 6 hours of running, idle at a yard",
    "measure": "Fuel power going in",                     // what the trace shows: power from the wall / fuel burned / produced to the grid / rider's pedal power
    "base_watts": 0,
    "segments": [{"start": "05:00", "end": "06:30", "watts": 2000000, "label": "firing up"}],
    "cycles":   [{"start": "07:00", "end": "13:00", "on_min": 20, "off_min": 10, "on_watts": 15000000, "off_watts": 3000000}],
    "produces": false,                                    // true if it generates power (draw below the line)
    "sources": ["url"], "notes": "assumptions"
  },
  "peak_watts": 15000000,                                 // peak power in
  "materials": {"split": [["Steel", 60], ["Iron", 30], ["Copper", 3], ["Other", 7]],  // integers summing to 100
                "total_weight": "about 290,000 lb with tender", "sources": ["url"], "notes": "", "estimate": false},
  "price": {"year": 1920, "nominal_usd": 60000, "today_usd": 950000, "cpi_note": "BLS CPI-U, 1920 -> 2025 annual",
            "what": "one new locomotive", "sources": ["url"]},
  "patent": {"number": "US 1,234,567", "year": 1880, "inventor": "Name", "title": "Official title",
             "figure": "Fig. 1",
             "drawing_description": "Detailed description of the figure's composition so an illustrator can redraw it as simple line art: overall shape and proportions, each labeled part, where it sits, what it looks like (circles, coils, rectangles, hatching), and the reference numerals that point to the 4-6 most important parts with what each is.",
             "url": "https://patents.google.com/patent/US..."},
  "how_it_works": "Three or four plain sentences for a curious adult. No jargon without explanation.",
  "clue_notes": ["One sentence per clue, 6 total, saying what that clue should have told the player. Plain, specific, no hype."],
  "fun_fact": "One surprising, true, sourced fact.",
  "fun_fact_source": "url"
}
```

Rules:
- Energy flow scenario: show the machine doing its main job in ordinary use, at a normal setting (a bike on a flat road, a fridge holding temperature, a bulb switched on, an engine at its rated working load). Never pick a dramatic edge case such as a steep hill. The useful output must be the energy form of the machine's job (motion for a vehicle, light for a lamp, sound for a speaker).
- Efficiency (useful out / in) must come from a cited test, handbook or government figure where one exists; say which in notes.
- Numbers must be internally consistent: energy outs sum to the ins (within 2%); peak_watts matches the day trace's peak and the energy flow's input.
- Prefer a patent that actually covers this kind of machine and has a clear Fig. 1 (an early landmark patent is ideal). Read the patent page to describe the figure accurately.
- Day traces: a realistic 24-hour pattern for that unit in its typical setting, with real duty cycles or usage studies when available.
- Price: use the BLS CPI-U to convert to current dollars; state the years used. Use a list price from a catalog, ad or reliable history source.
- Writing style: plain, short sentences, no em dashes, no hype words (amazing, revolutionary, iconic, seamless). No years or inventor names in setting_detail or clue_notes 1-5 (they would give the date away).
- Don't download files. Reading web pages is fine.

When done, reply with one line per machine: the file path and any figure you could not source (marked estimate).
