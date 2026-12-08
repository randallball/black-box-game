# Black Box

A daily puzzle: name the machine from six clues. These are energy flow, power over a day, materials, price, where you'd find it, and a patent drawing.

Static site with no build step at runtime. Open `index.html` through any web server.

## Layout
- `index.html`, `css/style.css`, `js/app.js`: the game.
- `js/machines.js`: every machine a player can guess, with the scoring fields.
- `js/puzzles.js`: generated. Don't edit by hand.
- `data/research/<slug>.json`: sourced data for each puzzle (schema in `data/research/BRIEF.md`).
- `figures/<slug>.svg`: patent-style drawing for each puzzle.
- `build.py`: checks the research files and writes `js/puzzles.js`.

## Change a puzzle
Edit its research JSON or figure, then run `python build.py`. The build stops on bad data: flows that don't balance, material shares that don't sum to 100, unknown categories, or a year leaking into an early clue.

## Analytics
GoatCounter (free, no cookies), site code `blackboxgame`. Claim it at https://www.goatcounter.com/signup with that code, or no counts are recorded. The game also sends a "Solved" or "Out of guesses" event per puzzle.

## Daily order
Puzzle 1 is Dec 7, 2026; one per day after that, cycling through the 20 in `build.py`'s `ORDER`. Any puzzle can be opened from the Puzzles menu or with `#N` in the URL.
