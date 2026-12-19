# AGENTS.md

Guidance for agents working on the Fala-feelin' Good site.

## Rule

Follow the design system. Reuse the shared styles and components instead of making one-off styles.

## Where the design system lives

- **Shared styles:** [`css/site.css`](css/site.css). The `:root` block at the top holds every design token: colours, fonts, the 8px spacing scale (`--s-8` to `--s-96`), the 12-column grid (`--pad`, `--gutter`, `--edge`, `--maxw`), lines and radii (`--rule`, `--r-xs`, `--r-sm`, `--r-md`), shadows (`--lift-chip`, `--lift-slide`) and motion (`--ease-out`, `--ping`, `--fix-travel`). Use the token, never its raw value.
- **Shared components:** the classes in `css/site.css`, used by the markup in [`index.html`](index.html). They include the layout grid (`.wrap`, `.subgrid`, `.sec-head`), the Find action (`.find`, with its disabled, footer and dock variants), status marks (`.status-mark[data-status]`), the log line, next stop (`.next`), sample tag, menu rows (`.item`, `.menu-small`), menu photos (`.menu-photo`, paired side by side in `.menu-photos` on the Full Menu, credited in `CREDITS.md`), night strip, hours table, form fields (`.form`, `.field`, `.field-input`, `.stepper`, `.choice`, `.field-error`, `.recap`, used on [`catering.html`](catering.html)), map marks (`#m-cart`, `#m-hot` in the map's `<defs>`), demo select, top bar and dock. The main nav links are one list in [`js/nav.js`](js/nav.js), filled into each page's `<nav data-nav="…">`: change them there, never in a page. Copy the existing markup for a component rather than rebuilding it.
- **Style guide:** [`/style-guide`](style-guide/index.html) shows every token and component, built live from `css/site.css` and `index.html`. Run the preview server (`node .claude/serve.js`, port 8737) and open `http://localhost:8737/style-guide` to see the current system. When you add a component, add a row for it to `style-guide/index.html`; new `:root` tokens appear there on their own.
- **Site plan:** [`PLAN.md`](PLAN.md) has the goal, audience, primary action, sitemap, user flows and homepage heading outline. Check new pages, links and headings against it.
- **Rules and reasoning:** [`DESIGN.md`](DESIGN.md) has the design rules (one violet chip, status by shape not colour, the Column Rule, the spacing scale, Lucide-only icons), and [`PRODUCT.md`](PRODUCT.md) has who the site is for and what it must do.

## Building pages and components

- **Mobile-first:** write base styles for phones, then add styles at wider breakpoints (`min-width`).
- **Breakpoints:** add one where the content breaks, not for a specific device.
- **Hover and disabled:** every button, link and form control needs both states.
- **Loading and errors:** anything that loads data needs a loading state and a helpful error state.
- **Empty:** lists, search results and the like need a useful empty state.
- **Motion:** every animation must respect `prefers-reduced-motion`.
