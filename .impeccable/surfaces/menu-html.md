---
version: 1
slug: "menu-html"
primary_target: "menu.html"
related_targets: []
---

# Full menu (menu.html)

Scope: the full menu page, linked from the homepage menu ("The full menu, with allergy notes") and the Menu nav link's current page. Mode: Read. Audience: the same late-night crowd, on a phone, deciding what to order and checking allergens before they walk over. Job: see every item in Wraps, Plates, Sides and Drinks with its name, description and price, and the allergy note for each category. Constraints: all items, prices and allergy notes are labeled samples; ordering happens at the cart; inherits the homepage's visual world unchanged (One Chip Rule, Column Rule, 8px scale, Lucide-only icons).

## Direction contract

THESIS: The full menu is the cart's board, read top to bottom: four category heads at billboard scale, each followed at once by what it contains and what's in it. It refuses the restaurant-site default of photo cards, tabs that hide categories, and allergen icons that need a legend.

OWN-WORLD: The homepage world, inherited: asphalt ground, reflective-tape display caps in Big Shoulders, Archivo for descriptions, Red Hat Mono prices, 1px chrome rules, no hue beyond the single violet Find action in the footer. New pieces stay in that vocabulary: a sticky category jump in display caps between chrome rules, and an allergy note in Tape Worn with its "Allergens (sample):" label in Tape.

STORY: The visitor lands on "The full menu" and the sample note, taps a category in the jump bar (or scrolls), reads the category's allergy note, scans ruled rows of name, price and description, then uses Find the cart tonight in the footer to get back to the live drop.

FIRST VIEWPORT: Top bar in flow (Menu marked current on wide screens); the page title at headline scale on columns 1-8 with the sample note on 9-12; the category jump pinned under it; the Wraps head, its allergy note and the first rows. On phones the jump bar stays pinned at the top while the menu scrolls, and a jump lands the heading 26px under it. Signature interaction: the pinned jump bar.

FORM: seed: none (pinned) "Each category has a header, with smaller text underneath giving allergy info for that category, then every item in that category listed below it with its name, description, and price."

FINISH: "unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance"

## Open decisions

Real menu, prices and allergen data (the allergy notes are derived from the sample ingredients and must be checked by the cart before launch).
