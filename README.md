# Cross Creek Circle

Broell's vision board: Bryan and Joell's dream of a home base in Sedona, inspired by [350 Cross Creek Circle](https://www.bestsedonahomesearch.com/property/7105054/), a 2008 contemporary by Eric Brandt in Cross Creek Ranch.

The page is personal, not a sales site. Facts and photographs come from that listing (MLS 7105054). The live site is [btzona.github.io/sedonavision](https://btzona.github.io/sedonavision/).

## Files

- `index.html` — the page
- `styles.css` — layout and type
- `script.js` — photograph lightbox, map/satellite toggle, mobile menu
- `images/` — the listing photographs, grouped in the gallery by room
- `.nojekyll` — tells GitHub Pages to publish the files as-is

## Preview locally

From this directory:

```bash
python3 -m http.server 4173
```

Then open `http://127.0.0.1:4173/`.

## Publish on GitHub Pages

After this is on `main`:

1. In the repository, open **Settings → Pages**.
2. Under **Build and deployment**, choose **Deploy from a branch**.
3. Branch: **main**. Folder: **/ (root)**. Save.

No build step. The site is the files at the root. Relative paths are used so it works as a project site (`https://btzona.github.io/sedonavision/`) or on a custom domain.

## Photographs

Select any photograph to open it large. Arrow keys or the on-screen arrows move through the full set. Escape, Close, or a click on the dark surround dismisses the view. On a phone, a horizontal swipe does the same.

The Location section embeds a keyless Google Map centered on the address, with a Map / Satellite toggle and a link that opens Google Maps.
