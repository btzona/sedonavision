# Cross Creek Circle

A private, single-page lookbook for Bryan and Joell: [350 Cross Creek Circle, Sedona, AZ 86336](https://www.bestsedonahomesearch.com/property/7105054/), a 2008 contemporary by Eric Brandt in Cross Creek Ranch.

The page is a vision board for a home a few years out. Facts and photographs come from that listing (MLS 7105054). It is not a sales site.

## Files

- `index.html` — the page
- `styles.css` — layout and type
- `script.js` — photograph lightbox, map/satellite toggle, mobile menu
- `images/` — the thirteen listing photographs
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

Select any photograph to open it large. Arrow keys or the on-screen arrows move between the thirteen images. Escape, Close, or a click on the dark surround dismisses the view. On a phone, a horizontal swipe does the same.

The Location section embeds a keyless Google Map centered on the address, with a Map / Satellite toggle and a link that opens Google Maps.
