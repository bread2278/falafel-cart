---
version: 1
slug: "index-html"
primary_target: "index.html"
related_targets: []
---

# Homepage (index.html)

Scope: the single homepage. Mode: Persuade. Audience: late-night crowd on a phone, outdoors, after a night out. Job: see where the cart is right now and whether it's serving, see the menu and prices, start walking. Proof: the live drop (position, freshness, status) and prices up front. Constraints: no ordering/payment; all menu, prices, hours, area and location data are labeled samples; the tracker runs on a labeled demo feed with a one-constant swap to a real JSON feed; stale or missing location is shown honestly. User wants to avoid: cheap/greasy, nightclub flyer, corporate, car-meet cosplay.

## Direction contract

THESIS: The homepage is tonight's location drop, the story slide a car meet posts with the spot and the time, except this one updates itself. It refuses the food-truck default of a food-photo hero, a "Find us" button and a card grid with an embedded map.

OWN-WORLD: Flat asphalt blue-black ground with no grain or texture, street-grid map in two steps of slate, reflective-tape white for all display type (Big Shoulders Display, condensed, very large), Archivo for reading, Red Hat Mono only for timestamps, coordinates and prices. One flat deep-violet chip (#7b4dff, white label) exists only on the Find the cart tonight action; its only echo is a 2px violet-to-peach-gold (#f4c59a) trim on the top edge of the one card, the drop slide on wide screens. Status runs on shape and words (solid dot for parked, ringed dot for on the move, hollow dashed outline for signal lost, hollow grey square for packed up), never colour. 1px chrome-silver (#c9ccd4) rules, 4px radii, no glow. The map shows only where the cart is now: no route, trail or past stops, and no pin at all once it is packed up.

STORY: The visitor sees the cart's cross-street at billboard size, the live pin on the map, how fresh the fix is and which phase of the night it is (warming up, serving, last call, packed up), taps Find the cart tonight to get walking directions, then scrolls for the sample menu with prices, the night strip and weekly hours, how the tracker works (with a "Preview a state" demo select), and the usual stretch.

FIRST VIEWPORT: Phone: top line wordmark + drop number; the log line (status shape, clock, state, "updated Ns ago"); the cross-street in condensed caps, clamp(3.6rem, 17vw, 5.25rem); landmark and phase line; the night map in flow, clamp(232px, 62vw, 420px) tall and edge to edge, framed on the cart's current position with street names set along the streets; full-width 64px violet action; price range and hours meta. Desktop: the map fills the viewport and the drop slide sits on columns 1-6 of the 12-column grid (1-5 from 1280px) as the one trimmed card, action inside the slide. Signature interaction: the drop posts on load (pin drops, street name wipes in), then the pin really moves while the cart is on the move, with a heading mark but no trail, and the freshness clock ticks.

FORM: Grounded candidate 4 of 7, "The location drop" (car-meet location drops). seed:f4dfd381a20a41b3. Raises: scale-only hierarchy (variable-font-specimen), states printed as timestamped log lines (phosphor terminal), named phases never colour alone (cyclorama), footnote-to-billboard scale jumps on one strict axis (Greiman collage), street labels set along the streets (Versailles vistas).

FINISH: "unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance"

## Open decisions

GPS feed provider and hosting; city and service area; real menu, prices, hours; map tiles for the real city.
