# Fala-feelin' Good

The website for Fala-feelin' Good, a late-night falafel cart in Austin, TX. It answers one question fast, on a phone, at night: where is the cart right now?

**This is a demo.** The cart's position, menu, prices, hours and phone number are samples, and the catering form isn't connected to an inbox.

## What's here

- **Home:** the cart's live spot and status, a map, walking directions, an opt-in "How far am I?", a menu preview and hours
- **Full Menu** (`/menu`): every item, with prices and allergy notes
- **Catering** (`/catering`): a request form
- **Style guide** (`/style-guide`): the design system, for working on the site

It is plain HTML, CSS and JavaScript, with nothing to install or build.

## Run it

You need [Node.js](https://nodejs.org). From the project folder:

```
node .claude/serve.js
```

Then open http://localhost:8737. Add `?demo` to the end of the homepage address to switch the cart between its states, like on the move or packed up.

## Privacy

- The map shows where the cart is now, never where it has been, and shows no position once it's packed up for the night.
- "How far am I?" asks for a visitor's location only when they press it. The page works out the walk in the browser and never sends, stores or logs the location.

## Deploy

The site is ready for [Vercel](https://vercel.com) as it is: import this repository and deploy, with no build command or settings to fill in.

- [`vercel.json`](vercel.json) gives the pages the same addresses as the local server: `/menu`, `/catering` and `/style-guide`.
- `vercel.json` also sets the security headers, and the local server sends the same ones. Pages can only load scripts, styles, photos and data from the site itself, so put new scripts in a file under `js/`, not in the page.
- [`404.html`](404.html) is shown for any address that doesn't exist.
- [`.vercelignore`](.vercelignore) keeps working files, like these docs, off the live site.

## Going live

The tracker runs on a demo feed until `FEED_URL` is set in [`js/tracker.js`](js/tracker.js); the format is described at the top of that file. If the feed, or the address that receives catering requests, is on another domain, add that domain to the Content-Security-Policy in `vercel.json` as `connect-src 'self' https://…`, or the browser will block it. The sample map, menu, prices, hours and phone number need replacing too. Host it over https, or browsers won't share a visitor's location.

## Working on it

- [AGENTS.md](AGENTS.md): the rules for making changes
- [PRODUCT.md](PRODUCT.md): who it's for and what it must do
- [PLAN.md](PLAN.md): pages and visitor flows
- [DESIGN.md](DESIGN.md): the design system

## Credits

Photos and fonts belong to their authors, under the licenses listed in [CREDITS.md](CREDITS.md).
