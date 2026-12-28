# Sanity connection

## Project configuration

The website's Sanity client is configured in `src/sanity/client.js`:

- Project ID: `6yb0i9jf`
- Dataset: `production`
- API version: `2026-12-22`
- Reads use the published perspective and Sanity's CDN.
- No API token is configured. The site reads public, published content.

## Content used by the website

- Events are loaded from published documents with `_type == "event"` by `src/components/Events.js`.
- Newsletters are loaded from published documents with `_type == "newsletter"` by `src/components/Newsletter.js`.
- Other site content is currently maintained in `src/data/siteContent.js`; changing those values in Sanity will not update those sections.
- Events on the home page are filtered to upcoming items. The `/events` page shows all events.

Sanity documents should use the fields queried by the matching component. Event image and newsletter image/PDF fields should be Sanity asset fields so the queries can resolve their asset URLs.

## Browser access (CORS)

The Sanity project must allow each browser origin that loads the website. For local development, add this origin in the Sanity project's **API → CORS origins** settings:

```text
http://localhost:3000
```

Leave **Allow credentials** unchecked. This website does not send a Sanity user token or host a Studio. Add the deployed website's exact origin separately when deploying; do not use `*`.

The CORS allowlist is managed in Sanity, not in this repository. If the origin is missing, browser requests are blocked even though the same public Sanity queries may succeed outside the browser. The current Sanity integration did not have permission to verify or edit this project's CORS settings.

## Files changed for the connection

- `src/sanity/client.js` — switched the Sanity project ID from the previous project to `6yb0i9jf`; the dataset remains `production`.
