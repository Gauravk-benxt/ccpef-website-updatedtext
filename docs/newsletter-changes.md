# Newsletter updates

## What changed

- The newsletter page fetches published `newsletter` documents from Sanity, ordered by `date` descending.
- The newest newsletter is featured in a horizontal card: title and date at the top, the full image on the left, and description with a **View Newsletter** PDF link on the right.
- Older newsletters appear below in compact cards. Each card shows its own image when available and falls back to the CCPEF logo when no image is set.
- Compact cards show a two-line description and a **View More** link to that newsletter's PDF.
- The featured card stacks its image and content on narrow screens; compact cards also stack their logo/image and content on mobile.

## Sanity fields

The page reads `title`, `date`, `description`, `image`, and `pdf` from each newsletter document. `image` and `pdf` are Sanity asset fields; the frontend resolves their asset URLs for display and links.

## Files updated

- `src/components/Newsletter.js` — Sanity query and featured/archive rendering.
- `src/components/Newsletter.css` — card styling and responsive layouts.
- `src/components/Newsletter.test.js` — featured and compact card coverage, including the image fallback.
- `src/App.test.js` — newsletter page PDF link coverage.

## Verification

- `npm test -- --watchAll=false --runInBand src/components/Newsletter.test.js src/App.test.js`
- `npm run build`
