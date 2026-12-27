---
name: Fala-feelin' Good
description: Late-night falafel cart whose homepage is tonight's live location drop.
colors:
  asphalt: "#0d1115"
  asphalt-raised: "#121820"
  city-block: "#161d25"
  street-slate: "#222c36"
  night-slate: "#26313c"
  chrome-line: "#c9ccd4"
  reflective-tape: "#ecf0f2"
  tape-worn: "#b9c3cb"
  sodium-grey: "#8d98a2"
  dim-grey: "#808b96"
  chip-violet: "#7b4dff"
  chip-ink: "#ffffff"
  heat-straw: "#e2c07c"
  heat-bronze: "#b9773f"
  heat-plum: "#8a5a8f"
  heat-blue: "#4f7fbf"
  hot-spot-amber: "#f2a03d"
  next-teal: "#5ad1c4"
typography:
  display:
    fontFamily: "Big Shoulders Display, Arial Narrow, sans-serif"
    fontSize: "clamp(3.6rem, 17vw, 5.25rem)"
    fontWeight: 800
    lineHeight: 0.86
    letterSpacing: "-0.01em"
  headline:
    fontFamily: "Big Shoulders Display, Arial Narrow, sans-serif"
    fontSize: "clamp(2.8rem, 9vw, 5.5rem)"
    fontWeight: 800
    lineHeight: 0.9
    letterSpacing: "-0.005em"
  title:
    fontFamily: "Big Shoulders Display, Arial Narrow, sans-serif"
    fontSize: "26px"
    fontWeight: 700
    lineHeight: 1
    letterSpacing: "0.03em"
  item-name:
    fontFamily: "Big Shoulders Display, Arial Narrow, sans-serif"
    fontSize: "30px"
    fontWeight: 700
    lineHeight: 1
    letterSpacing: "0.01em"
  action:
    fontFamily: "Big Shoulders Display, Arial Narrow, sans-serif"
    fontSize: "25px"
    fontWeight: 800
    lineHeight: 1
    letterSpacing: "0.015em"
  body:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.55
    fontVariation: "'wdth' 96"
  body-small:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "14px"
    fontWeight: 400
    lineHeight: 1.55
    fontVariation: "'wdth' 96"
  label:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "14px"
    fontWeight: 400
    lineHeight: 1.55
    letterSpacing: "0.02em"
  mono:
    fontFamily: "Red Hat Mono, ui-monospace, monospace"
    fontSize: "14px"
    fontWeight: 400
    lineHeight: 1.55
    letterSpacing: "0em"
    fontFeature: "tnum"
rounded:
  xs: "2px"
  sm: "3px"
  md: "4px"
spacing:
  pad: "clamp(20px, 5vw, 56px)"
  gutter: "clamp(16px, 2.4vw, 32px)"
  maxw: "1128px"
  edge: "max(var(--pad), calc((100% - 1128px) / 2))"
  s-8: "8px"
  s-16: "16px"
  s-24: "24px"
  s-32: "32px"
  s-48: "48px"
  s-64: "64px"
  s-96: "96px"
  gap-sec: "96px"
components:
  find-action:
    backgroundColor: "{colors.chip-violet}"
    textColor: "{colors.chip-ink}"
    typography: "{typography.action}"
    rounded: "{rounded.md}"
    padding: "0 16px 0 24px"
    height: "64px"
  find-action-disabled:
    backgroundColor: "transparent"
    textColor: "{colors.tape-worn}"
    rounded: "{rounded.md}"
  demo-select:
    backgroundColor: "{colors.asphalt-raised}"
    textColor: "{colors.reflective-tape}"
    rounded: "{rounded.md}"
    padding: "0 48px 0 16px"
    height: "48px"
    width: "280px"
  sample-tag:
    textColor: "{colors.tape-worn}"
    typography: "{typography.label}"
    rounded: "{rounded.sm}"
    padding: "0 8px"
  drop-slide:
    backgroundColor: "{colors.asphalt}"
    rounded: "{rounded.md}"
    padding: "24px 32px 32px"
    width: "grid columns 1-6 (1-5 from 1280px)"
---

# Design System: Fala-feelin' Good

## Overview
**Creative North Star: "The Location Drop"**

The site is the story slide a car meet posts with the spot and the time, except it updates itself. Everything sits on flat asphalt: a blue-black ground, a street-grid map drawn in two steps of slate, chrome-silver trim lines, and type in reflective-tape white. Hierarchy comes from scale alone. The cross-street is billboard-sized condensed caps; timestamps, prices and coordinates drop to small monospace; reading copy sits in between in a slightly narrowed Archivo. The jump from footnote to billboard happens on one strict axis, with nothing decorative bridging it.

There is one bold colour that is not asphalt, chrome or tape: a flat deep-violet chip, and it belongs to the action that gets someone walking. Nothing else is violet. Around it runs a second, quieter accent: the heat tint of burnt titanium, straw gold to bronze to plum to blue, the colours a cart's steel takes on over a hot fryer. It appears only as thin lines (the card trim, a short temper mark under each section heading, the footer edge) and as a faint glow in two corners of the page, over a barely there brushed-metal grain. State is never coded by hue. A parked cart, a moving cart, a lost signal and a packed-up cart read through the shape of their mark and the words beside it, the way a log printout would. The map shows where the cart is now and nothing about where it has been. The world rejects the food-truck default (food-photo hero, a "Find us" button, card grid with an embedded map), nightclub-flyer glow, greasy cheapness, corporate polish and car-meet cosplay.

**Key Characteristics:**
- Flat blue-black asphalt ground; slate map; chrome-silver lines; tape-white type.
- One violet chip, used only on Find the cart tonight.
- A heat tint (straw, bronze, plum, blue) in thin accent lines only, plus a faint corner glow and brushed grain on the page ground.
- Status carried by shape and words, never colour.
- Condensed uppercase display at very large sizes; monospace only for times, coordinates and prices.
- 1px chrome rules, 4px radii, no glow on any object; only the page ground carries a faint ambient heat glow.
- The map shows the current position only; no history, no trail. The usual stops are amber hot spots, drawn the same every night.
- Motion is literal: the drop posts once, the pin really moves, the freshness clock ticks.

## Colors
A near-monochrome night palette of asphalt, chrome and reflective tape, broken by a single violet chip.

### Primary
- **Chip Violet** (#7b4dff): the fill of the Find the cart tonight action, in the drop slide, the footer and the phone dock. Its ink is Chip Ink white (#ffffff), 4.83:1.

### Secondary
- **Heat tint**: four stops from heated titanium, used together as one 90deg gradient (`--heat`) and never as a fill or for text: **Heat Straw** (#e2c07c), **Heat Bronze** (#b9773f, at 35%), **Heat Plum** (#8a5a8f, at 68%; a muted red-purple kept well apart from Chip Violet) and **Heat Blue** (#4f7fbf). It draws the 2px card trim, the 64px temper mark under each section heading and the 1px footer edge. Bronze and blue, at 6%, also tint the page glow.
- **Hot Spot Amber** (#f2a03d): the usual stops on the map: a flat disc at 16% with a 2px ring and a solid core, and the "Usual stop" label in display caps. 8:1 on City Block. It appears nowhere else.
- **Next Teal** (#5ad1c4): the one usual stop the cart moves to next, while it is serving or on the move: the same disc, ring and core in teal, and its label reads "Next location". 9:1 on City Block. It appears nowhere else.

### Neutral
- **Asphalt** (#0d1115): page ground, drop slide fill, map pin outlines, selection ink, theme colour.
- **Asphalt Raised** (#121820): the map well on phones and the demo select fill.
- **City Block** (#161d25): map block fill; the low stripe in the last-call pattern.
- **Street Slate** (#222c36): map streets, street-label halos, scrollbar thumb.
- **Night Slate** (#26313c): the solid serving segment and the high bar of the last-call pattern in the night strip.
- **Chrome Line** (#c9ccd4): every thin border and divider: section and menu group rules, menu and hours rows, the phase rule, tag, select, panel and slide outlines, the map's top and bottom edge on phones, the dock top, the disabled action outline, the packed-up segment outline.
- **Reflective Tape** (#ecf0f2): display type, primary text, status marks, the live pin, focus rings, the now marker.
- **Tape Worn** (#b9c3cb): secondary copy (landmark, descriptions, hours cells, nav), the select chevron, lost-state dashes.
- **Sodium Grey** (#8d98a2): notes and small labels (sec notes, find note, meta terms, ticks, rule numbers).
- **Dim Grey** (#808b96): the off state: packed-up marks, off-night rows, fine print, log separators.

Map-only fills, used inside the SVG drawing and nowhere in the interface, each a token (`--map-park`, `--map-park-dot`, `--map-water`, `--map-water-wave`, `--map-street-minor`, `--map-label`): park (#142019, dot pattern #2a3a33), water (#0f1922, wave pattern #1d2b38), minor streets (#1b232c), points of interest (#88939e). Street labels use Tape Worn on a Street Slate halo.

### Named Rules
**The One Chip Rule.** Chip Violet (#7b4dff) fills the Find the cart tonight action and nothing else: no hover tints, badges, links, map marks, status or trim. If violet fills anything that does not send someone walking, it is wrong.

**The Heat Line Rule.** The heat tint is only ever a thin line: the 2px top-edge trim on the one card (in place of its top border), a 64px by 2px temper mark 16px under each section heading, and the 1px top edge of the footer. It is also the 2px underline that grows in under a hovered text link. Rows, tags, inputs, text, icons, status and the map never take it, and it is never a fill, a wide band or a glow around an object. Its plum stop stays muted so no line reads as violet.

**The Shape Not Hue Rule.** Status is carried by the mark's shape and the words beside it, never by colour: solid tape dot for parked, a dot with an expanding ring for on the move, a hollow dashed outline for signal lost, a hollow grey square for packed up, a hollow ring that pings while the first live spot loads, a hollow diamond when it can't be loaded. Every mark sits next to its state word.

**The Hot Spot Rule.** Hot Spot Amber (#f2a03d) marks the cart's usual stops on the map and nothing else: never the cart, its status, the interface or decoration. Hot spots are static: the same stops every night, drawn whatever the cart is doing (packed up included), never joined by lines, never ordered by time, so they say nothing about where the cart has been. Whenever the card's Next line shows (parked or on the move during service), the usual stop it names turns Next Teal (#5ad1c4) and its label reads "Next location"; once the cart reaches it, or the signal is lost, or the cart is packed up, every stop is amber and reads "Usual stop".

## Typography
**Display Font:** Big Shoulders Display (fallback Arial Narrow, sans-serif), self-hosted variable 100 to 900, always uppercase. Condensed and loud; it carries the cross-street, section heads, menu item names, phase names and the action.
**Body Font:** Archivo (fallback system-ui), self-hosted variable, set at width axis 96 for a slightly narrowed reading voice.
**Label/Mono Font:** Red Hat Mono (fallback ui-monospace), tabular figures, used only for timestamps, clocks, coordinates, prices and the log line.

### Hierarchy
- **Display** (800, clamp(3.6rem, 17vw, 5.25rem), 5.75rem on wide screens, line-height 0.86, -0.01em): the cross-street in the drop, or "Closed for the night" when packed up. A street name with a word too wide for the card, or one that runs past four lines, steps down in tenths to half size at most. A status prefix ("Last seen", "On the move:") sits above it at 0.34em in Tape Worn.
- **Headline** (800, clamp(2.8rem, 9vw, 5.5rem), line-height 0.9): section heads; full menu category heads step down to clamp(2.4rem, 7vw, 4.25rem). Footer wordmark runs clamp(3rem, 12vw, 6rem).
- **Title** (700, 26px, 0.03em): menu group heads and the phase name in the drop ("Serving", "Packed up").
- **Item Name** (700, 30px): main menu items. Small menu items (sides, drinks) drop to Archivo 500 at 17px, sentence case.
- **Action** (800, 25px; 28px wide; 22px in the dock): the Find label.
- **Body** (400, 17px, line-height 1.55, measures 34 to 52ch): reading copy.
- **Body Secondary** (16px): landmark, meta values, hours rows; 15px for menu descriptions, allergy notes and the search line above the cross-street.
- **Button** (display 700, 20px, 0.03em, uppercase): the outline button ("Full menu") and the menu category jump links.
- **Body Small** (14px): notes, nav, legend. The select label runs 15px weight 500 in Tape.
- **Label** (14px): sample tag, meta terms, fine print, photo captions, the night strip's ticks and now label, and place names on the map. The same size as Body Small; grey and place set them apart.
- **Mono** (14px, tabular): times and coordinates elsewhere. The log line runs 16px and the dock status 15px; prices run 22px weight 500.

**The Night Read Rule.** The facts someone checks on a phone at night, walking, are never small or dimmed: the status line (state word 600, clock and "updated Ns ago" or "last fix" at 16px), the phase and "last call" (26px name, 17px detail), the next stop (18px), the dock status (15px) and menu prices (22px) are all full Reflective Tape (16.5:1 on Asphalt, 14.5:1 at the brightest point of the page glow). Only sample notes, labels and fine print stay small and grey, and nothing on the page is under 14px, map words included.

**The Type Size Rule.** Every font size is a `--t-` token. The fixed sizes are named for their pixels, 14 to 30 (`--t-14` to `--t-30`); 14 is the floor, and nothing goes under it; the headline sizes that grow with the screen are named for their job (`--t-category`, `--t-section`, `--t-footmark`, `--t-cross`, `--t-cross-wide`). A size that follows its parent stays in em: the status prefix over the cross-street and the hot spot labels.

**The Scale Only Rule.** Hierarchy is made by size jumps on one axis, not by colour, boxes or ornament. Nothing sits above a heading to introduce it.

## Layout
### The grid
Every part of the page sits on one 12-column grid: the nav, the drop slide, each section and the footer. The columns share one even gutter, clamp(16px, 2.4vw, 32px). The side margins are equal on the left and right: at least clamp(20px, 5vw, 56px), growing so the columns never exceed 1128px. That margin is one token, edge, max(pad, (100% - 1128px) / 2). It is applied as inline padding on `.wrap`, `.bar` and, on wide screens, `.drop`, so every left edge and every right edge on the page lands on the same two lines. Nested blocks that need columns (section heads, the menu and its sides-and-drinks block) use CSS subgrid, so their rows line up with the page columns, not with a grid of their own. Below 760px the grid is a single column and everything stacks at full width.

### The spacing scale
Every margin, padding and gap is a step on an 8px scale: 8, 16, 24, 32, 48, 64, 96 (or 0). They are tokens `--s-8` through `--s-96`. The grid's own measures (pad, gutter, edge) stay fluid and sit outside the scale.

- **8:** tight pairs: a line and its note, a mark and its word, a heading and its first line, label to field.
- **16:** row padding (menu items, sides and drinks, hours rows), steps inside the drop, the action's gap and its left/right padding.
- **24 to 32:** blocks within a section: the legend, the hours table, the demo, the slide's padding.
- **48:** the largest gap inside a section: between menu groups, before the menu and the night strip.
- **64:** the footer's top, the slide's bottom margin on wide screens.
- **96:** between sections.

**The Section Step Rule.** Space between sections (96) is always larger than any gap inside a section (48 at most), so the eye groups by distance before it reads a rule.

| Region | 760px and up | 1000px and up |
|---|---|---|
| Nav | wordmark cols 1–6, links end at col 12 | same |
| Drop slide | stacked, full width | cols 1–6; cols 1–5 from 1280px |
| Section head (Menu, Hours) | heading 1–8, sample note 9–12 | same |
| Menu | Wraps and Sides 1–6, Plates and Drinks 7–12 | same |
| Hours strip, legend and table | 1–12 | same |
| Footer | all 1–12, button 1–6 | name, line, fine print 1–7; button 9–12 |

Sections run menu then hours, separated by 96px of open ground, with 96px more before the footer.

**The Column Rule.** Nothing is placed by a fixed width or a fractional split. Every block starts and ends on a column line of the 12-column grid, gaps between blocks are whole gutters or whole empty columns, and the left and right margins match.

### The drop
On phones the drop stacks log line, the search heading, cross-street, landmark, next stop (when shown), phase, then the map in flow (clamp(232px, 62vw, 420px) tall, less 56px below 760px to make room for the links row; bleeding to both edges), then the action, its note (when there is one), How far am I? and meta, with the demo select last at `?demo`. Below 760px the nav links take a second row under the wordmark. From 1000px the drop becomes a 12-column grid itself: the map fills the viewport behind it (min 720px), and the slide sits on columns 1–6 (1–5 from 1280px) as a trimmed card. The camera frames the cart to the right of the slide, and a bottom fade returns the map to asphalt. A fixed dock, inset to the same side margins (pad), with status and the action slides up on phones once the drop scrolls away and hides again when the footer action is in view; it is hidden on wide screens.

The page's H1 is a quiet search line above the cross-street (Archivo 600 15px, Tape Worn): "Late-night falafel cart in Austin, open now", where "open now" turns to "closed now" when the cart packs up, and reads "opening at 9pm" while it warms up. Outside its hours for that night (`NIGHTS` in `js/tracker.js`) the page always reads as packed up, whatever the feed says or stops saying, so the hours and the live status never disagree and the last spot never stays up overnight. The cross-street itself is display text, not a heading. Section heads use the words a customer searches for: "Falafel menu and prices" (with "Falafel wraps", "Falafel plates", "Sides", "Drinks"), and "Hours: open late, Wednesday to Sunday". The city, Austin, is in the page title and meta description too.

Lists are ruled rows rather than cards: menu items, sides and drinks and hours rows, each with 16px vertical padding and separated by a 1px Chrome Line.

## Elevation & Depth
The world is flat and tonal: depth comes from the asphalt ground against the two slate steps of the map. The page ground carries one quiet layer of atmosphere, fixed behind everything (`body::before`): a radial heat glow at 6% in two opposite corners (Heat Bronze top right, Heat Blue bottom left), and a horizontal brushed-metal grain of white at 2.5% from an inline SVG noise filter. It sits under the map, the card and every row, never moves, and is measured into text contrast: at its brightest pixel Dim Grey still reads 4.8:1, Sodium Grey 5.7:1 and Tape Worn 9.3:1. Beyond it, the only patterns are the map's park dots and water waves and the night strip's hatching, and each of those carries meaning. Two soft ambient shadows exist, both dark and diffuse, never coloured.

**Shadow Vocabulary**
- **Chip lift** (`0 10px 28px -12px rgba(0, 0, 0, .7)`): the Find action only; removed when disabled.
- **Slide lift** (`0 30px 60px -30px rgba(0, 0, 0, .8)`): the drop slide floating over the full-bleed map on wide screens.

**The No Glow Rule.** No object emits light: no coloured shadows, outer glows or neon blooms, including on the violet chip, the heat lines, the cart and the hot spots. The faint corner glow belongs to the page ground alone, stays at 6% or less, and never sits behind one object to make it shine.

**The Meaningful Pattern Rule.** A pattern appears only where it says something: park, water, or a phase of the night. The one exception is the page ground's brushed-metal grain, which sets the burnt-metal atmosphere and stays at 2.5% or less. No other grain, noise or decorative fill on surfaces.

## Shapes
Square-cornered by default. 4px radius on the action, the drop slide, the demo select and nav targets; 3px on the sample tag and map blocks; 2px on focus rings, the pin tag and the packed-up square mark. Status dots and pin rings are circles. Borders are 1px Chrome Line; the disabled action uses 1.5px and status marks 1.5 to 2px. Cards replace their top border with the 2px trim stripe. Map streets use square line caps. The night strip uses hatch patterns (135deg stripes for warming up, 90deg bars for last call, dashed outline for packed up) so phases read without colour.

## Components

### Find the cart tonight (signature action)
The only loud object on the page. Full-width violet block, 64px tall (72px wide, 56px in the dock), white label in uppercase display at 25px, a Lucide arrow-right icon at the right. Hover nudges the arrow 4px right; active presses 1px down at 0.99 scale; focus draws a 2px tape outline at 4px offset. When the cart is packed up it becomes disabled: transparent fill, 1.5px Chrome Line border, Tape Worn label (the next open day, like "Back Wed at 9pm"), no arrow, no shadow, no pointer events. It stays a keyboard stop with the same focus outline, so turning off never drops focus. A small note in Sodium Grey sits under it to say what the link does. On the homepage, where it opens directions, visually hidden text after the label (`data-find-tab`) says it opens a new tab; it is dropped while the action is disabled.

### Cards
One only: the drop slide on wide screens (grid columns 1–6, 1–5 from 1280px; Asphalt fill, 1px Chrome Line sides and bottom, 4px radius, slide lift). It carries the 2px heat trim along the top edge in place of a top border. On phones the slide is not a card; its contents flow straight into the page.

### Next stop
One line under the landmark: "Next:" in Archivo 600 Tape, then the corner and a short landmark in Tape, 18px, for example "Next: Grand St & 5th Ave, across from the bars on Grand." It is shown only while the cart is parked or on the move during the Serving phase. The next stop is always one of the usual stops (hot spots), never the corner the cart is on; a feed value that is not a usual stop is dropped. Signal lost, warming up, last call and packed up hide it and empty its text, so nothing about tomorrow or tonight's plan stays in the page once the cart is packed up.

### How far am I?
An opt-in outline button under the Find action's note, with "Your location stays on your device." beside it (14px, Sodium Grey) and the answer on its own line below (Archivo 18px, Tape). It is the same outline button as Full menu and Try again, never violet: Find the cart tonight stays the one loud action, and this sits after it so the action keeps its place on a phone's first screen.

- **Asking:** the browser's permission question comes only from a press. While it waits, the button takes its dashed disabled look, keeps focus, and the line reads "Finding you…".
- **Answer:** short and rough: "About 6 min walk (0.3 miles)." Minutes round to 5 past 20. Over an hour's walk it gives miles instead. If the signal is lost it adds "to where it was last seen"; on the move, "to where it is right now"; with the demo feed, "to the sample spot".
- **No, or no location:** one friendly line that points back to the action: "No problem, we won't use your location. Find the cart tonight still gives you directions." There is no error colour or icon, since nothing is broken.
- **Privacy:** the location is read once per press, used in the browser and dropped. It is never sent, stored, logged or put in a link. The promises are in PRODUCT.md, under Visitor Location and Privacy.
- **Gone:** the whole block is hidden, its answer emptied, when the cart is packed up, loading or couldn't be loaded. If the button had focus, focus moves to the cross-street. An answer also clears once the cart is over 100m from the spot it was about.
- **Screen readers:** the answer line is a polite status message, and the privacy note is the button's description.

### Log line
A timestamped printout of state. Mono 16px in Tape: status mark, clock, state word at weight 600, a dim middle-dot separator, then "updated Ns ago" or "last fix Ns ago". On phones, and in the wide-screen card when the signal is lost or the cart is packed up, the separator is dropped and the freshness takes its own line, so the longer states never break on a dangling dot. It redraws every second, so it is not a live region: a visually hidden status message (`#cart-said`) says each real change once, with where the cart is and what to do ("The cart is parked at Grand St & 5th Ave."), then empties. On the move it speaks as the cart sets off, not at every street. The log line is the only record of the cart's status; no history is kept on the page.

### Status marks
12px marks that always sit beside their words. Parked: solid Tape dot. On the move: solid dot with a 1.5px ring that pings outward three times (1.6s each, under 5 seconds in all) as the cart sets off, then stays still around the dot. Signal lost: hollow, 2px dashed Tape Worn outline. Packed up: hollow 2px Dim Grey square. Loading: hollow 2px Tape ring with the moving ping around it. No live location: hollow 2px Tape diamond. The map cart follows the same grammar (heading while moving, with the same three pings as it sets off, dashed outline and dashed tag while lost); when packed up, or with no live spot yet, the pin is not drawn at all.

### Loading and error (live map)
Until the first live spot arrives, the drop reads "Finding the cart"; if it can't be had within 8 seconds it reads "Can't find the cart yet", says why in plain words (offline, or it didn't load), and offers **Try again**, an outline button under the message. It also keeps trying on its own every 10 seconds. Neither state shows a cart, a spot, a next stop or directions, or claims the cart is open: the map rests on its neutral point with the usual stops, a small outlined note in its corner says what is happening, the phase reads "going by its usual hours", and the Find action is disabled. Once a spot has loaded, failed updates let it age into Signal lost instead.

### Map drawing
An SVG street grid: City Block fills, Street Slate streets, parks and water as quiet patterns. Street labels are mono 600 uppercase, tracked 0.06em, in Tape Worn on a Street Slate halo (7.9:1, WCAG AA), held at 14px on phones and 16px on wide screens whatever the zoom; place names are italic Archivo, held at 14px on screen at any zoom, and take two lines when one would reach the next street. The "CART" tag is 20 map units on phones (about 14px on screen) and 17 on wide screens, where the map is drawn larger. The usual stops are hot spots in Hot Spot Amber, each with a "Usual stop" label in display caps in the block below-left (below-right, in place of the place name there, where the card or the screen edge would cut it), drawn under the street names and the cart. The cart is a Tape-white food-cart shape (scalloped awning, counter, two wheels, handle) cut out of the map by a 3px Asphalt outline, about 60 map units wide, with an uppercase "CART" tag; it is the loudest thing on the map, and the whole world pans to frame its current position only. Both shapes live in the map's `<defs>` (`#m-cart`, `#m-hot`). The map is hidden from screen readers, so the usual stops are also a visually hidden list (`#stops`) in the drop, built from the same data. When packed up the pin is hidden, the camera rests on a neutral point, and the drop heading reads "Closed for the night", so the page gives away nothing about where the cart was.

### Night strip
A 64px horizontal bar of the night from 8pm to 4am, each phase a segment with its own pattern (warming up: a Street Slate and City Block hatch; serving: solid Night Slate; last call: Night Slate and City Block bars), a 2px Tape now-marker with a "Now 11:41pm" label above it (in 24px of its own room, on top of the 48px gap under the section head; it always stays within the strip, and the marker hides from 4am to 8pm), hour ticks below and a worded legend with times beneath. The weekly hours table follows as ruled rows, off nights in Dim Grey.

### Menu rows
Ruled rows: item name in display caps at left, mono price at right on a shared baseline, description in Tape Worn under it at 15px and 46ch. Group heads sit over a Chrome Line rule. Sides and drinks switch to compact Archivo rows.

### Menu photos
On the homepage, two food photos, one at the head of each main menu group: a falafel wrap above Wraps (columns 1–6) and a falafel plate above Plates (columns 7–12); on phones each sits above its group. On the Full Menu page, each category heading (Wraps, Plates, Sides, Drinks) is followed directly by its allergy note, then two photos side by side in a `.menu-photos` pair, 32px below the note: two equal columns split by the gutter at every width, so each photo is half the grid on wide screens (columns 1–6 and 7–12) and half the screen on phones. Each is a `figure.menu-photo`: a fixed 3:2 frame (`object-fit: cover`, 4px radius, Asphalt Raised behind it while it loads), 24px above the group head, and a 14px Sodium Grey caption that marks it as a sample photo and credits it. The files are pre-cropped to 3:2 around the food so nothing is cut at any width, served at 480 and 960px wide (7 to 94 KB, lazy-loaded, with width and height set so nothing shifts), and listed with source and license in `CREDITS.md`. Photos stay in the menu; the drop never carries one.

### Preview a state (demo select)
A native select at the foot of the drop, under the meta, with a visible "Preview a state" label (Archivo 500 15px, Tape). Shown only when the address ends in `?demo`; the plain homepage runs the demo feed without it. 48px tall, up to 280px wide, Asphalt Raised fill, 1px Chrome Line border, 4px radius, Archivo 500 16px in Tape, a Lucide chevron-down icon in Tape Worn at the right. Hover raises the border to Tape; focus uses the global 2px tape outline. Options: Live demo, Parked, On the move, Signal lost, Loading, Location didn't load, Packed up. Never shown with a real feed.

### Forms
One column at every width (grid columns 1–7 on wide screens), fields 32px apart. Each field stacks its label (Archivo 600 17px, Tape), any hint (16px, Tape Worn), the field, then its problem message. Never put hint text inside a field: hints sit above it, where they stay readable while typing. Fields share the demo select's box (Asphalt Raised, 1px Chrome Line, 4px radius, Archivo 500 16px in Tape) at 56px tall and full width. Optional fields say so in words in the label. No text in a field is under 16px. A focused field keeps 128px of scroll room under it, so with a phone keyboard open its message, or Send under the last field, stays in view.

- **Stepper:** 56px minus and plus buttons either side of a mono 22px number that can also be typed. Up to 280px wide.
- **Choice:** a radio in a 56px outlined row; the whole row is the tap target. The chosen row fills with Street Slate.
- **Problem:** checked on leaving the field. Following the Shape Not Hue Rule, there is no error colour: the field's edge doubles to 2px Tape, and a circle-alert mark with the fix (Archivo 600 16px, Tape) appears right under it. The words say how to fix it, not just that it is wrong.
- **Fully booked:** the empty state for a date with no room left, shown as soon as it is picked. The date's problem message says only that we're already booked for catering that day, with no reason given, then two outline buttons: the next open date, which fills it in, and a number to call. Nothing else in the form is lost, and it can't be sent until the date changes.
- **Send:** the outline button (`.btn-line`), full width on phones. Never violet.
- **Recap:** the confirmation repeats the request as ruled rows, label over value (15px Tape Worn, 18px Tape).

### Sample tag
A 3px-radius 1px Chrome Line outline with 14px Tape Worn text ("Demo form"), on the catering form's confirmation so it is never mistaken for a sent request.

### Dock
Fixed to the bottom on phones after the drop scrolls away: asphalt at 94% opacity, Chrome Line top, a 15px mono status line in Tape with its mark, and the Find action at 56px. Slides up over 0.45s. The Menu page carries the same dock with the action alone (no status, since that page has no live feed), shown from the start and linking home to the live spot, so the next step is always on screen; it hides while the footer action is in view.

On screens 480px tall or less (zoomed in, or a phone on its side) nothing is pinned: the dock and the Menu page's wordmark row are not shown, and the category jump scrolls with the page, so the bars never crowd out the reading.

### Navigation
Wordmark in display caps 22px on the first column line; four plain text links, Find the cart, Menu, Hours and Catering (14px, Tape Worn, Tape with the heat underline on hover), their text ending on the last column line (the links' own 8px side padding hangs outside it). On phones the links take their own row under the wordmark at 15px, spread from edge to edge, each a tap target at least 48px wide and tall. The links are one list in `js/nav.js`, filled into every page. The footer repeats Menu and Hours and adds Catering under its line, on every screen size, beside the "Find the cart tonight" action.

### Selected
Where the visitor is, or what they picked, always shows as a shape, never by colour alone. The main nav's current page and the category bar's current category take a solid 2px bar 8px under the word, in Tape (hover's underline is the heat gradient, tight to the text). The category bar follows the page as it scrolls. A chosen radio row has its filled dot as well as the Street Slate fill.

### Hover
Every link and button answers the pointer. Text links, the wordmark included, grow a 2px heat underline (`--trim`) from left to right over 0.25s, and it shrinks back when the pointer leaves; under reduced motion it appears and goes at once. The current page or category keeps its solid bar instead. The Find action and outline buttons with an arrow nudge it 4px. Buttons without one (Try again, Start a new request, the stepper) fill with Street Slate, only on devices with a real pointer so the fill never sticks after a tap. Disabled buttons don't fill. The drop slide, the one card, is not a link, so it has no hover.

### Icons
Icons come from Lucide only (lucide.dev, ISC License), drawn at Lucide's default 2px stroke with round caps: arrow-right in the Find action, chevron-down in the demo select, circle-alert beside a form problem, minus and plus in the stepper. Every icon sits beside a visible text label (the stepper's two sit under its field label and carry their own accessible names) and is hidden from assistive tech (`aria-hidden`), so the label is its accessible name. Status marks, the map cart and hot spots are drawn shapes, not icons. The browser tab icon (`assets/icon.svg`) is the map cart in Tape on Asphalt.

## Tokens in code
All tokens live in the `:root` block at the top of `css/site.css`; there is no separate token file, so the page stays one stylesheet on a weak signal. Use the token, never its raw value. A value earns a token when it is used three or more times with the same intent, or when it is a named role in this document; one-off map fills and one-time timings stay inline.

**Style guide.** `/style-guide` (`style-guide/index.html`) shows every token and component. Its scripts read the `:root` block of `css/site.css`, clone the components from `index.html`, measure the type as it renders, and embed the live homepage at phone and desktop widths, so the page stays current without upkeep. Its own `guide.css` only lays out the page. A new `:root` token appears there automatically; a new component needs one row added to the page. The page is set to `noindex` and is not linked from the site.

| Token | Value | Use |
|---|---|---|
| `--ground`, `--ground-2`, `--block`, `--street`, `--night-slate` | Asphalt, Asphalt Raised, City Block, Street Slate, Night Slate | Grounds, map, night strip |
| `--ground-rgb` | `13 17 21` | Asphalt fades: `rgb(var(--ground-rgb) / .85)` for the wide-screen bar, `/ .94` held to 64px where that bar sits over the map, `/ 0` for the map fade, `/ .94` for the dock |
| `--line`, `--tape`, `--tape-2`, `--muted`, `--dim` | Chrome Line, Reflective Tape, Tape Worn, Sodium Grey, Dim Grey | Lines and text |
| `--chip`, `--chip-ink` | Chip Violet, white | The action only |
| `--heat-straw`, `--heat-bronze`, `--heat-plum`, `--heat-blue`, `--heat`, `--trim` | the four heat stops; the heat gradient; the card trim (`var(--heat)`) | Heat lines: card trim, temper marks, footer edge, text link hover underline; the page glow uses bronze and blue |
| `--map-park`, `--map-park-dot`, `--map-water`, `--map-water-wave`, `--map-street-minor`, `--map-label` | #142019, #2a3a33, #0f1922, #1d2b38, #1b232c, #88939e | Map drawing only: park and its dots, water and its waves, minor streets, points of interest |
| `--hot` | #f2a03d | Hot spots: the usual stops on the map only |
| `--next` | #5ad1c4 | The next location: one usual stop, while the cart is serving or on the move |
| `--rule` | `1px solid var(--line)` | Every thin border and divider |
| `--r-xs`, `--r-sm`, `--r-md` | 2px, 3px, 4px | Focus rings and the packed-up mark; the sample tag; the action, slide, select and nav targets |
| `--lift-chip`, `--lift-slide` | the two shadows | Chip lift on the action; slide lift on the drop slide |
| `--t-14` to `--t-18`, `--t-20`, `--t-22`, `--t-25`, `--t-26`, `--t-28`, `--t-30` | 14 to 18px, 20, 22, 25, 26, 28 and 30px | Every fixed font size: reading copy, labels, mono, menu items, buttons and the action |
| `--t-category`, `--t-section`, `--t-footmark`, `--t-cross`, `--t-cross-wide` | clamp(2.4rem, 7vw, 4.25rem); clamp(2.8rem, 9vw, 5.5rem); clamp(3rem, 12vw, 6rem); clamp(3.6rem, 17vw, 5.25rem); 5.75rem | Headlines: category heads, section heads, the footer name, the cross-street, and the cross-street on wide screens |
| `--s-8` to `--s-96`, `--gap-sec` | the 8px scale; 96px | Every margin, padding and gap; space between sections |
| `--pad`, `--gutter`, `--maxw`, `--edge` | fluid | The 12-column grid |
| `--ease-out`, `--ping`, `--fix-travel` | cubic-bezier(.16, 1, .3, 1); 1.6s; 2.9s | Default easing; the moving ring; the pin and map glide between fixes, just under the 3s demo tick |

## Do's and Don'ts

### Do:
- **Do** keep Chip Violet (#7b4dff) as the fill of the Find the cart tonight action only, with white (#ffffff) ink.
- **Do** give the one card (the drop slide on wide screens) the 2px heat trim in place of its top border, put the 64px temper mark under each section heading, and edge the footer with a 1px heat line.
- **Do** keep the page atmosphere at its set strength (6% corner glow, 2.5% grain) and re-check AA contrast for any text that sits on the open ground.
- **Do** pair every status mark with its state word, and distinguish states by shape (solid, ringed, dashed, square).
- **Do** set display type in Big Shoulders Display, uppercase, 700 to 800, and let size alone set rank.
- **Do** use Red Hat Mono with tabular figures for every time, clock, coordinate and price.
- **Do** separate rows and sections with 1px Chrome Line (#c9ccd4) rules and keep radii at 4px or less.
- **Do** say on the page that sample values are samples. On the homepage one footer note covers the cart location, menu, prices and hours; the drop itself carries no demo or sample labels. The drop's meta row (price range, tonight's hours, payment) sets every value at 16px in Tape, and wraps onto a second row on the narrowest phones.
- **Do** place every block on the 12-column grid, with one even gutter and equal left and right margins; stack to one column below 760px.
- **Do** take every margin, padding and gap from the 8px scale, keeping section gaps (96) larger than gaps within sections (48 at most).

### Don't:
- **Don't** use violet, the heat tint, or any hue for status, link text, hover fills, text, the cart or decoration beyond the action, the heat lines and page glow, the amber hot spots and the teal next location.
- **Don't** add glows, coloured shadows or neon to any object; the only shadows are the two dark ambient lifts, and the only glow is the page ground's faint corner tint.
- **Don't** add grain, noise or decorative texture beyond the page ground's brushed grain; patterns belong only to the map and the night strip.
- **Don't** introduce a food-photo hero, a card grid, or an embedded third-party map widget. Food photos belong only at the head of a menu group, captioned as samples until real photos of the cart exist.
- **Don't** use monospace for reading copy or headings.
- **Don't** set a label or kicker above a heading to introduce it.
- **Don't** show a stale position as current; a lost signal reads "last fix" with a dashed mark.
- **Don't** show where the cart has been: no trail, past stops or history log, and no position or next stop at all once it is packed up.
- **Don't** size or offset a block with a fixed width, a fractional split or a one-off gap; use whole columns and gutters.
- **Don't** write a raw font size; use a `--t-` token.
- **Don't** use a margin, padding or gap that is off the 8px scale (8, 16, 24, 32, 48, 64, 96), and never let a gap inside a section match or exceed the gap between sections.
