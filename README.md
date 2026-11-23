# Alumni Directory

A static alumni directory: each person's photo, name, current job and USC degree,
listed by seniority (earliest USC graduates first). Layout modeled on classic
university "alumni partners" pages: framed photo on the left, details on the right,
sector filters and a search box.

No build step: open `index.html` in a browser, or host the folder on GitHub Pages.

## Editing

- **People:** edit `data/alumni.js`. Each entry documents its fields at the top of the file.
  Set `year` to the USC graduation year to place someone in the seniority order;
  people with `year: null` are listed last under "Graduation year to be confirmed".
- **Site name and intro text:** `window.SITE` at the top of `data/alumni.js`.
- **Photos:** put the original in `images/`, add a crop line for it in
  `tools/make_thumbs.py`, then run `python3 tools/make_thumbs.py` (needs Pillow)
  to produce the 360x450 card photo in `images/cards/`.
- **Colors and fonts:** CSS variables at the top of `css/style.css`.

## Graduation years

See `SOURCES.md` for where each year came from and how confident it is.
