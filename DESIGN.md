---
name: Fala-feelin' Good
description: Late-night falafel cart whose homepage is tonight's live location drop.
colors:
  asphalt: "#0d1115"
  asphalt-raised: "#121820"
  city-block: "#161d25"
  street-slate: "#222c36"
  hairline-slate: "#26313c"
  reflective-tape: "#ecf0f2"
  tape-worn: "#b9c3cb"
  sodium-grey: "#8d98a2"
  dim-grey: "#808b96"
  paint-chip: "#c8f53c"
  chip-ink: "#0d1115"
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
    fontSize: "13px"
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
  gap-sec: "clamp(88px, 12vw, 160px)"
components:
  find-action:
    backgroundColor: "{colors.paint-chip}"
    textColor: "{colors.chip-ink}"
    typography: "{typography.action}"
    rounded: "{rounded.md}"
    padding: "0 20px 0 22px"
    height: "64px"
  find-action-disabled:
    backgroundColor: "transparent"
    textColor: "{colors.tape-worn}"
    rounded: "{rounded.md}"
  demo-toggle:
    backgroundColor: "transparent"
    textColor: "{colors.tape-worn}"
    rounded: "{rounded.md}"
    padding: "0 14px"
    height: "44px"
  demo-toggle-pressed:
    backgroundColor: "{colors.reflective-tape}"
    textColor: "{colors.asphalt}"
  sample-tag:
    textColor: "{colors.tape-worn}"
    typography: "{typography.label}"
    rounded: "{rounded.sm}"
    padding: "2px 7px"
  drop-slide:
    backgroundColor: "{colors.asphalt}"
    rounded: "{rounded.md}"
    padding: "24px 28px 28px"
    width: "460px"
  rules-panel:
    rounded: "{rounded.md}"
    padding: "26px 24px 10px"
---

# Design System: Fala-feelin' Good

## Overview
**Creative North Star: "The Location Drop"**

The site is the story slide a car meet posts with the spot, the time and the house rules, except it updates itself. Everything sits on wet asphalt: a blue-black ground with a faint fractal grain, a street-grid map drawn in two steps of slate, and type in reflective-tape white. Hierarchy comes from scale alone. The cross-street is billboard-sized condensed caps; timestamps, prices and coordinates drop to small monospace; reading copy sits in between in a slightly narrowed Archivo. The jump from footnote to billboard happens on one strict axis, with nothing decorative bridging it.

There is exactly one colour that is not asphalt or tape: a flat lime paint chip, and it belongs only to the action that gets someone walking. State is never coded by hue. A parked cart, a moving cart, a lost signal and a packed-up cart read through the shape of their mark and the words beside it, the way a log printout would. The world rejects the food-truck default (food-photo hero, a "Find us" button, card grid with an embedded map), nightclub-flyer glow, greasy cheapness, corporate polish and car-meet cosplay.

**Key Characteristics:**
- Blue-black asphalt ground with a grain overlay; slate map and hairlines; tape-white type.
- One lime chip, used only on Find the cart tonight.
- Status carried by shape and words, never colour.
- Condensed uppercase display at very large sizes; monospace only for times, coordinates and prices.
- Hairline slate rules, 4px radii, no glow.
- Motion is literal: the drop posts once, the pin really moves, the freshness clock ticks.

## Colors
A near-monochrome night palette of asphalt and reflective tape, broken by a single paint chip.

### Primary
- **Paint Chip Lime** (#c8f53c): the fill of the Find the cart tonight action, in the drop slide, the footer and the phone dock. Nowhere else. Its ink is Asphalt (#0d1115).

### Neutral
- **Asphalt** (#0d1115): page ground, drop slide fill, chip ink, map pin outlines, theme colour.
- **Asphalt Raised** (#121820): the map well on phones.
- **City Block** (#161d25): map block fill; the low stripe in the last-call pattern.
- **Street Slate** (#222c36): map streets, street-label halos, scrollbar thumb.
- **Hairline Slate** (#26313c): every rule and outline (section dividers, table rows, tag and panel borders, toggle borders) and the solid serving segment of the night strip.
- **Reflective Tape** (#ecf0f2): display type, primary text, status marks, the live pin, focus rings, the pressed toggle, the now marker.
- **Tape Worn** (#b9c3cb): secondary copy (landmark, descriptions, log line, hours cells), on-route street labels, the trail and stops, lost-state dashes.
- **Sodium Grey** (#8d98a2): notes and small labels (sec notes, find note, meta terms, older log entries, ticks).
- **Dim Grey** (#808b96): the off state: packed-up marks and pins, off-night rows, fine print, log separators.

Map-only fills, used inside the SVG drawing and nowhere in the interface: park (#142019, dot pattern #2a3a33), water (#0f1922, wave pattern #1d2b38), minor streets (#1b232c).

### Named Rules
**The One Chip Rule.** Lime (#c8f53c) appears on the Find the cart tonight action and nowhere else: no hover tints, badges, links, map marks or status. If lime shows anywhere that does not send someone walking, it is wrong.

**The Shape Not Hue Rule.** Status is carried by the mark's shape and the words beside it, never by colour: solid tape dot for parked, a dot with an expanding ring for on the move, a hollow dashed outline for signal lost, a hollow grey square for packed up. Every mark sits next to its state word.

## Typography
**Display Font:** Big Shoulders Display (fallback Arial Narrow, sans-serif), self-hosted variable 100 to 900, always uppercase. Condensed and loud; it carries the cross-street, section heads, menu item names, phase names and the action.
**Body Font:** Archivo (fallback system-ui), self-hosted variable, set at width axis 96 for a slightly narrowed reading voice.
**Label/Mono Font:** Red Hat Mono (fallback ui-monospace), tabular figures, used only for timestamps, clocks, coordinates, prices, drop numbers and the log.

### Hierarchy
- **Display** (800, clamp(3.6rem, 17vw, 5.25rem), 5.75rem on wide screens, line-height 0.86, -0.01em): the cross-street in the drop. A status prefix ("Last seen", "On the move:") sits above it at 0.34em in Tape Worn.
- **Headline** (800, clamp(2.8rem, 9vw, 5.5rem), line-height 0.9): section heads; the tracker head steps down to clamp(2.4rem, 7vw, 4.25rem) at 14ch. Footer wordmark runs clamp(3rem, 12vw, 6rem).
- **Title** (700, 26px, 0.03em): menu group heads and the house rules head. Phase names and spot names use the same face at 20 to 22px.
- **Item Name** (700, 30px): main menu items. Small menu items (sides, drinks) drop to Archivo 500 at 17px, sentence case.
- **Action** (800, 25px; 28px wide; 22px in the dock): the Find label.
- **Body** (400, 17px, line-height 1.55, measures 34 to 52ch): reading copy; the where lede runs 19px.
- **Body Small** (14px): notes, nav, legend, demo prompt.
- **Label** (13px, 0.02em): slide head, meta terms, fine print.
- **Mono** (14px, tabular): the log line and tonight's log; prices at 19px weight 500.

**The Scale Only Rule.** Hierarchy is made by size jumps on one axis, not by colour, boxes or ornament. Nothing sits above a heading to introduce it.

## Layout
Single column on phones, with a 1240px max container and fluid side padding (clamp(20px, 5vw, 56px)). Sections are separated by clamp(88px, 12vw, 160px) of open ground; the tracker opens tighter at clamp(64px, 9vw, 120px).

The drop on phones stacks slide head, log line, cross-street, landmark, phase, then the map in flow (clamp(232px, 62vw, 420px) tall, bleeding to both edges), then the action, note and meta. Below 760px the nav hides and the drop number moves up beside the wordmark. From 760px the tracker, menu and where sections go to two columns (1.15fr/1fr, 1fr/1fr, 1.4fr/1fr) with 64 to 80px gutters. From 1000px the map fills the viewport (min 720px) and the drop slide docks over its left third at 460px wide; a bottom fade returns the map to asphalt. A fixed dock with status and the action slides up on phones once the drop scrolls away; it is hidden on wide screens.

Lists are ruled rows rather than cards: menu items (18px vertical padding), log entries (11px), hours rows (14px), spots and rules (12 to 14px), each separated by a hairline.

## Elevation & Depth
The world is flat and tonal: depth comes from the grain over asphalt and the two slate steps of the map. Two soft ambient shadows exist, both dark and diffuse, never coloured.

**Shadow Vocabulary**
- **Chip lift** (`0 10px 28px -12px rgba(0, 0, 0, .7)`): the Find action only; removed when disabled.
- **Slide lift** (`0 30px 60px -30px rgba(0, 0, 0, .8)`): the drop slide floating over the full-bleed map on wide screens.

**The No Glow Rule.** Nothing emits light: no coloured shadows, outer glows or neon blooms, including on the lime chip and the live pin.

## Shapes
Square-cornered by default. 4px radius on the action, the drop slide, demo toggles, nav targets and the house rules panel; 3px on the sample tag; 2px on focus rings and the packed-up square mark. Status dots and pin rings are circles. Borders are 1px Hairline Slate; the disabled action and status marks use 1.5 to 2px. Map streets use square line caps; the trail is a round-capped dotted line (2 on, 7 off). The night strip uses hatch patterns (135deg stripes for warming up, 90deg bars for last call, dashed outline for packed up) so phases read without colour.

## Components

### Find the cart tonight (signature action)
The only loud object on the page. Full-width lime block, 64px tall (72px wide, 56px in the dock), Asphalt label in uppercase display at 25px, a square-capped arrow at the right. Hover nudges the arrow 4px right; active presses 1px down at 0.99 scale; focus draws a 2px tape outline at 4px offset. When the cart is packed up it becomes disabled: transparent fill, 1.5px Hairline Slate border, Tape Worn label ("Next drop Wed 9pm"), no arrow, no shadow, no pointer events. A small note in Sodium Grey sits under it to say what the link does.

### Log line
A timestamped printout of state. Mono 14px in Tape Worn: status mark, clock, state word in Tape, a dim middle-dot separator, then "updated Ns ago" or "last fix Ns ago". It is a polite live region. Tonight's log below the tracker copy repeats the format as ruled rows, newest entry in Tape, older ones in Sodium Grey; new rows slide down 6px as they arrive.

### Status marks
12px marks that always sit beside their words. Parked: solid Tape dot. On the move: solid dot with a 1.5px ring pinging outward every 1.6s. Signal lost: hollow, 2px dashed Tape Worn outline. Packed up: hollow 2px Dim Grey square. The map pin follows the same grammar (ring and heading while moving, dashed dot and dashed tag while lost, grey dot and no tag when closed).

### Map drawing
An SVG street grid: City Block fills, Street Slate streets, parks and water as quiet patterns. Street labels are mono 11px uppercase, tracked 0.14em, haloed in Street Slate; labels on the route lift beside the line in Tape Worn 600. Points of interest are italic Archivo 12px. The trail is dotted Tape Worn, stops are asphalt dots ringed in Tape Worn, and the pin is a Tape dot with an uppercase "CART" tag. The whole world pans to follow the pin.

### Night strip
A 64px horizontal bar of the night from 8pm to 4am, each phase a segment with its own pattern, a 2px Tape now-marker with a "Now 23:41" label above it, hour ticks below and a worded legend with times beneath. The weekly hours table follows as ruled rows, off nights in Dim Grey.

### Menu rows
Ruled rows: item name in display caps at left, mono price at right on a shared baseline, description in Tape Worn under it at 46ch. Group heads sit over a Tape Worn rule. Sides and drinks switch to compact Archivo rows.

### Demo switcher
A row of outlined toggles (44px tall, 1px Hairline Slate, 4px radius, Archivo 500 15px in Tape Worn). Hover raises border and text to Tape Worn and Tape; the pressed toggle inverts to a Tape fill with Asphalt text. Used only to preview tracker states on the demo feed.

### Sample tag
A 3px-radius hairline outline with 12px Tape Worn text ("Demo feed"), placed in the slide head so sample data is never mistaken for live data.

### Dock
Fixed to the bottom on phones after the drop scrolls away: asphalt at 94% opacity, hairline top, a mono status line with its mark, and the Find action at 56px. Slides up over 0.45s.

### Navigation
Wordmark in display caps 22px at left; three plain text links (14px, Tape Worn, Tape with underline on hover) on wide screens only.

## Do's and Don'ts

### Do:
- **Do** keep Paint Chip Lime (#c8f53c) on the Find the cart tonight action only, with Asphalt (#0d1115) ink.
- **Do** pair every status mark with its state word, and distinguish states by shape (solid, ringed, dashed, square).
- **Do** set display type in Big Shoulders Display, uppercase, 700 to 800, and let size alone set rank.
- **Do** use Red Hat Mono with tabular figures for every time, clock, coordinate and price.
- **Do** separate rows and sections with 1px Hairline Slate (#26313c) rules and keep radii at 4px or less.
- **Do** label every sample value (menu, prices, hours, area, position) as a sample on the page.

### Don't:
- **Don't** use lime, or any hue, for status, links, hovers, map marks or decoration.
- **Don't** add glows, coloured shadows or neon; the only shadows are the two dark ambient lifts.
- **Don't** introduce a food-photo hero, a card grid, or an embedded third-party map widget.
- **Don't** use monospace for reading copy or headings.
- **Don't** set a label or kicker above a heading to introduce it.
- **Don't** show a stale position as current; a lost signal reads "last fix" with a dashed mark.
