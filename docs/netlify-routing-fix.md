# Netlify route fallback

## What changed

Added `public/_redirects` so Netlify serves the React app for client-side routes, including `/events`, rather than returning a 404 when a route is opened directly or refreshed.

## Line-by-line

- `# Route requests to the React app so client-side pages do not return Netlify 404s.` — Explains the purpose of the redirect rule. Netlify treats lines beginning with `#` as comments.
- `/* /index.html 200` — Sends any requested path to the React app's entry document and returns HTTP 200. React then renders the page for routes it supports.

## Validation and deployment

- `npm run build` succeeds, and the build output includes `build/_redirects`.
- The React test suite passes (4 suites, 13 tests).
- This fallback is for Netlify hosting; it does not change how the local React development server handles routes.
- To publish the change, commit and push it to the `dev` branch that Netlify deploys.
