# Site plan

## Goal

Get people to understand what the cart offers and want to find it. Success means someone can open the site, see where the cart is and that it's open, and start walking, in seconds.

## Audience

The late-night crowd: people out after dark, usually on a phone, often on the move, who want food now. They need to know where the cart is right now, whether it's open, and what's on the menu.

## Primary action

**Find the cart tonight**: open walking directions to the cart's live spot.

## Sitemap

Three public pages. The homepage does most of the work.

| Page | Group | Main nav | Footer |
|---|---|---|---|
| **Home** `/`: live location, open status, menu preview, hours | Find the cart | wordmark, plus **Find the cart** (to the top) | **Find the cart tonight** action |
| **Hours**: a section on Home (`/#hours`), not its own page | Find the cart | **Hours** | **Hours** |
| **Menu** `/menu`: the full menu with prices | Food | **Menu** | **Menu** |
| **Catering** `/catering`: a short request form | Food | **Catering** | **Catering** |
| Style guide `/style-guide` | Internal | no | no (unlinked, `noindex`) |

- **Main nav:** Find the cart · Menu · Hours · Catering, on every public page and at every screen size. The list lives in one file, `js/nav.js`.
- **Footer:** Find the cart tonight (action) · Menu · Hours · Catering. Photo credits stay in each photo's caption.
- **Not needed:** About, Contact, Locations or FAQ pages. Each would put another click between a visitor and the cart. The footer line covers positioning.

## User flows

Every page has a next step, except the end of a flow.

**Fast path (most visitors), 2 steps**
1. **Home.** At a glance: where the cart is, that it's serving, how fresh the location is, and the next stop. Next step: **Find the cart tonight**.
2. **Walking directions** in the visitor's maps app. End of flow.

**"What's good?" path, 3 steps**
1. **Home**, scroll to the menu preview (photos, prices). Next step: **Full menu**, or **Find the cart tonight** in the phone dock.
2. **Menu.** Next step: **Find the cart tonight**. The Menu page has the same phone dock as Home, so the action is always on screen; it hides only while the footer's own action is in view, or on screens too short to read with it pinned (480px tall or less).
3. **Walking directions.** End of flow.

**Closed path**
1. **Home** shows "Closed for the night", and the action names the next open day, like **Back Wed at 9pm**. Next step: **Hours**.
2. **Hours** section. End of flow: come back when the cart is open.

**Catering path**
1. **Main nav or footer**, on any page. Next step: **Catering**.
2. **Catering.** Event date, start time, guests, pickup or delivery, name, and an email or phone number. Next step: **Send request**.
3. **Request sent**, repeating what was asked for. End of flow: the cart replies to confirm.

## Homepage heading outline

The live cross-street ("Elm St & 4th Ave") stays the big display line, but it is not a heading. **[City]** is a placeholder until the city is set; then it also goes in the page title and meta description.

- **H1:** Late-night falafel cart in [City], open now
- **H2:** Falafel menu and prices
  - **H3:** Falafel wraps
  - **H3:** Falafel plates
  - **H3:** Sides
  - **H3:** Drinks
- **H2:** Hours: open late, Wednesday to Sunday

Search words covered: falafel cart, late-night food, open now, falafel menu, falafel wrap, falafel plate, hours.
