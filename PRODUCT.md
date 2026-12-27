# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Static HTML/CSS, hostable anywhere. The live GPS tracker needs a small location feed (a lightweight backend or a third-party tracking service) that the static site reads; which one is undecided.

## Users

The late-night crowd: people out after dark, usually on a phone, often on the move, who want food now. Their job is to find out where the cart is right now, whether it's open, and what's on the menu, then walk over and order.

## Product Purpose

The website for **Fala-feelin' Good**, a mobile falafel cart. It exists to get hungry late-night people to the cart. Success means someone can open the site, see where the cart is and that it's open, and start walking, in seconds.

## Positioning

Three things together, not any one alone:

- **Mid-range price for better food:** priced a step above basic street food, and worth it. It is not the cheapest option, and the site should not present it as cheap.
- **Open late:** it serves the hours when most places are closed.
- **Live location tracker:** the cart reports its own position by GPS, so the site shows where it actually is right now, not a schedule that might be stale.

## Operating Context

- Visitors check the site on a phone, at night, outdoors, possibly in a group, possibly distracted.
- The cart moves; its position comes from a GPS device or phone on the cart, reported automatically.
- Ordering happens in person at the cart. The site informs; it does not take orders or payments. Catering is a request the cart replies to, not an order.

## Capabilities and Constraints

- **Live location:** automatic GPS position of the cart, shown on the site. The tracker must handle "cart is offline / closed / location unknown" honestly rather than showing a stale pin as current.
- **How far am I? (opt-in):** a button on the homepage tells a visitor roughly how long the walk to the cart is, like "About 6 min walk". See Visitor Location and Privacy.
- **Menu and prices:** shown on the site for walk-up ordering.
- **Hours / open status:** whether the cart is serving now.
- **Catering requests:** a short form (date, start time, guests, pickup or delivery, name, email or phone). It runs as a labelled demo until an address to receive requests is set.
- **No online ordering or payment.**
- **Undecided:** where catering requests are sent; GPS source and hosting for the location feed; city and usual service area; exact hours; menu items and prices.

## Visitor Location and Privacy

The visitor's own location is used for one thing: the "How far am I?" answer. These are promises, not defaults.

- **Only when they ask.** The browser's permission question appears after they press the button, never on page load. The button says beforehand that their location stays on their device.
- **Only on their device.** The distance and walking time are worked out in the browser. The site never sends, stores or logs the visitor's location, keeps no copy after working out the answer, and never puts it in a link. (To find a position, the visitor's own browser or phone may use its maker's location service, under the permission they gave it. The site has no part in that.)
- **Once per press.** It is a single reading, not tracking. Pressing again asks for a fresh one.
- **No is fine.** If they decline, or no location can be had, they get a friendly line and everything else works the same, including Find the cart tonight.
- **An estimate.** The straight-line distance plus 30% for streets, at an easy walking pace. It says "about", and says so when the device's location is too rough to tell.
- **Tied to a live cart.** The button and any answer go away when the cart is packed up or has no known spot, so a distance can't hint at where it was.
- **Needs https.** Browsers share a location only with secure pages, so the live site must be served over https.

## Brand Commitments

- Name: **Fala-feelin' Good** (a pun on "feeling good"; the name sets a playful register).
- No logo, colors, or other identity assets exist yet.

## Evidence on Hand

None yet. No menu, prices, hours, locations, photos, or logo. Use clearly marked placeholders; never invent prices, addresses, reviews, or hours and present them as real.

## Product Principles

1. **Where and is it open, first.** The cart's live location and open status are the product; everything else supports them.
2. **Built for a phone at night.** Fast to load on a weak signal, readable at a glance, usable one-handed.
3. **Honest live data.** Show how fresh the location is; never let an old position pass for current.
4. **Worth the step up.** The food costs a little more than typical street food, so the site should show why it's better. Show prices up front, and keep the path from finding the cart to walking there simple.

## Accessibility & Inclusion

No specific standard set. Given the outdoor, nighttime, on-the-move use, legibility and contrast in low light and glare matter, along with large tap targets.
