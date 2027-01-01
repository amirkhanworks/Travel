# Where I've been, 2021–2026

An interactive map of my trips: 31 cities abroad and 10 countries, by plane, train, coach and car.

**Live site:** https://amirkhanworks.github.io/Travel/

## What it does

- Draws every trip between cities, one at a time or all together
- Filters by year, and zooms to a trip when you pick it
- Has light and dark themes, following the visitor's device until they pick one
- Lists cities by country, and distance by year and type of transport

## How it's built

Plain HTML, CSS and JavaScript. No frameworks, no build step, no trackers and no outside requests.

| File | What it holds |
|---|---|
| `index.html` | The page |
| `assets/app.js` | Map, trip list and charts |
| `assets/data.js` | Cities, trips and yearly distances |
| `assets/world.js` | Map outlines |
| `assets/style.css` | Styles |

To run it on your computer, open `index.html` in a browser.

## Adding a trip

Add an entry to `trips` in `assets/data.js`, and add any new city to `cities`:

```json
{"y": 2026, "m": [8], "t": "Lonavala", "k": 1, "n": 0, "km": 140, "l": [["Mumbai", "Lonavala", "car"]]}
```

`y` year, `m` months, `t` title, `k` number of visits, `n` nights (-1 if not known), `km` rounded distance, `l` legs as from, to and transport (`flight`, `train`, `coach`, `car` or `road` for car and bus). After any change to a file in `assets`, change its `?v=` value in `index.html` so browsers load the new version. The headline trip, flight and distance totals (`trips_n`, `flights`, `km`) are separate values in the same file.

## Privacy

This site holds city centres, months and rounded distances only. It has no raw location history, exact dates, addresses, booking references or names of other people. Please keep it that way when adding trips.

## Credits

Map outlines: [Natural Earth](https://www.naturalearthdata.com/), public domain. Typeface: [Overpass](https://github.com/RedHatOfficial/Overpass), SIL Open Font License (`assets/FONT-LICENSE.txt`).
