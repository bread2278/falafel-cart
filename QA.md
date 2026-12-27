# QA

What testing found on the Fala-feelin' Good site, and the commit that fixed it. Each line is **what was wrong** → the fix (`commit`).

Unless a line says otherwise, testing was in Chrome on a computer, with phone sizes simulated.

## Usability test

- One tester, on a PC, requested catering and checked how far away the cart was, with no help.

## Responsive and phone testing

- **The Full Menu's logo, the way home on phones, was only 38px tall to tap** → at least 48px (`7378b9c`)
- **Scrolling the Full Menu on a phone left no way back to the homepage** → the logo stays pinned above the category bar (`0082b70`)
- **The main links were hidden on phones** → they get their own row under the logo (`025a72f`)
- **"Find the cart tonight" needed a scroll to reach on phones** → the phone map is 48px shorter (`4344c44`)
- **With the phone keyboard open, the catering form's Send button could be out of reach** → space is kept below the field being filled in (`9f4ea45`)
- **On a real iPhone, date and time text sat at the top of its field** → centered (`d543016`)
- **"Monday & Tuesday" sat 3px from "Off" in the hours table on phones** → clear space between them (`8c2c501`)
- **The homepage logo on phones was smaller to tap than on the other pages** → a full 48px, at the same height as the others (`a39100e`)
- **On tablets, Full Menu items were squeezed into overlapping slivers** → two items a row (`935e58e`)
- **Map place names showed at 8.6px on phones, and other small text at 12px and 13px** → nothing under 14px (`1f6eda6`)

## Interface states

- **The live map had no loading or error state** → both added, with a Try again button (`876c9f1`)
- **The logo, skip link and buttons without arrows had no hover state** → added (`04e82c1`)
- **The catering form had no answer for a fully booked date** → it says so and offers the next open date or a phone number (`727125a`, shortened in `eb532b3`)
- **"Try again" seemed to do nothing while an earlier request was stuck** → it shows "Trying…" and waits for the answer (`10f0729`)
- **The current page and menu category were marked by color alone** → marked with a bar too (`42eb441`)
- **With a live feed, the page could say "open now" and "Packed up" at once, and keep the last spot up overnight** → always packed up, with no location, outside opening hours (`d0b6846`)
- **The closed message always said "Back Wed"** → it names the real next open day (`5e1ed00`)
- **The "on the move" rings pinged forever, with no way to pause them** → they stop after three (`5db28e1`)

## QA test runs

### Every page, as a customer (Dec 21)

Clicked every link and button, filled in the form, and tried every cart state, offline and with a failing feed. 522 checks passed after the first round of fixes, and 570 after the second.

- **Every page asked for a tab icon that didn't exist** → added one (`048597d`)
- **A year like 12027 was called "passed"** → the form says to check the year (`5a6b76e`)
- **Emails like `bob@-.com` were accepted** → refused (`e0b70b6`)
- **With JavaScript off, the Full Menu showed two logos on top of each other on phones** → one logo (`86a15b5`)
- **A broken address crashed the preview server** → it returns an error page (`9b14a2b`)
- **The preview server sent photos as the wrong file type** → sent as photos (`999b7d7`)
- **The "Now" label touched the note above the night strip** → it has its own space (`ed8f808`)
- **The "Now" label was cut off by the edge of a phone screen** → always whole, and hidden outside 8pm to 4am (`db4e660`)
- **Left as is:** offline, opening another page shows the browser's own offline screen
- **Left as is:** with JavaScript off, the main links disappear and the homepage still says "open now" above an empty map

### Polish pass (Dec 23)

616 checks passed after the first four fixes.

- **The cart card cut a "Usual stop" map label in half** → the label moves to the other side, or hides if there's no room (`f3414f6`)
- **Hour labels on the night strip sat slightly off their true times** → lined up (`7f957a2`)
- **Single words were left alone on a last line, and photo licenses split across lines** → both stay together (`94ba9a4`)
- **A comma in the hours heading touched the word below it** → removed (`61ada3f`)
- **The live status used 24-hour time while the hours used 12-hour** → 12-hour everywhere (`64dfa61`)

### Stress test with messy content (Dec 23)

- **A very long word in an item name pushed the price off the screen** → the word breaks (`ae3a8da`)
- **A long price split over two lines** → always on one line (`0aaa679`)
- **Wrapped names in Sides and Drinks were cramped** → more room between lines (`e262eda`)
- **A long street name was cut off, or made phones scroll sideways** → the headline shrinks to fit (`7b11179`)
- **The map stretched when the cart card grew** → it redraws (`a101f36`)
- **Long street names on the map ran into each other** → shortened with "…" (`5f00681`)
- **Left as is:** a very long landmark and next stop together still push "Find the cart tonight" below the first screen

### After the Austin update (Dec 26)

- **"Find the cart tonight" opened Google Maps on an unrelated listing in Philadelphia** → a real corner in downtown Austin, by name (`428fe67`)

### Vercel build (Dec 27)

- **129 of 129 checks passed**, comparing Vercel's build output with the local server; no fixes needed after setup (`500e9cb`)

### Live site on Vercel

- **Lighthouse scored 98 overall**, tested after deploying
- **securityheaders.com gave an A+**, tested after deploying

## Keyboard

- **Links could take focus while hidden behind the phone's bottom bar** → they scroll clear of it (`ef28318`)
- **The cart packing up dropped focus from "Find the cart tonight"** → it stays focusable while it's off (`acc123c`)
- **Focus was lost when "Try again" disappeared** → it moves to the cart's spot (`a67d79e`)
- **The focus ring in the category bar showed only its sides** → the whole ring shows (`d851e70`)
- **The cart's spot didn't show its full focus ring after "Try again"** → it does (`5d6ad55`)
- **Pressing Send mid-scroll carried the page past "Request sent"** → the message stays on screen (`0afc7f4`)
- **A pinned bar could hide while one of its links had focus** → focus moves to the same link on screen (`9fd2214`)
- **After sending, the catering skip link pointed to a form that was gone** → it goes to the confirmation (`a2f27bf`)
- **Left as is:** at desktop size, a guest-count button on Catering can sit about 9px off the bottom of the screen when tabbed to

## Contrast

Measured against WCAG AA: 4.5 for text, 3 for interface parts.

- **Map place names were 3.06** → 4.53 (`1b1ccbd`)
- **The "Catering" link dropped to 2.58 when a street name slid under it on wide screens** → about 9.6 (`a480afb`)
- **Left as is:** the night strip's Serving, Warming up and Last call patterns are 1.20 to 1.43; the times are also written beside them
- **Left as is:** map place names dip to 3.83 where they cross a park's dots, and 4.04 over a usual stop

## Zoom

- **Zoomed to 200% or more, or with a phone on its side, the pinned bars left little room to read** → nothing is pinned on short screens (`a185c51`)

## Screen reader

Found by an AI code review in a separate session, which checked headings, landmarks, labels and live announcements. Findings 1–7 were fixed, listed below. No real screen reader, like NVDA or Narrator, was used.

- **The status line redraws every second, so it could talk over everything** → each real change is announced once (`bf526ea`)
- **Status changes didn't say where the cart was or what to do** → they do (`6d68b9b`)
- **The usual stops were only on the map, which screen readers skip** → also listed in words (`8bda3fc`)
- **Pressing Send read out every error at once** → it says how many things to fix (`a536f4b`)
- **Nothing said a catering request was sending, or offered a way on from a full date** → both are announced (`d90a9c1`)
- **"Find the cart tonight" didn't say it opens a new tab** → it does (`31e5881`)
- **The cart section's name kept changing, and the catering form shared its section's name** → each has a steady name of its own (`990bf0a`)

## Performance

Middle of three loads on a simulated phone with slow 4G (Dec 23).

- **The street name wasn't fully readable until 2.6 seconds** → 1.1 seconds (`a067f29`)
- **Sharp-screened (3x) phones downloaded 513 KB of menu photos** → 156 KB, or 314 KB on larger phones (`c4c780a`)
- **The homepage made about 56 page changes a second and kept running in a hidden tab** → 1 a second, and none while hidden (`7e2991f`)
- **Left as is:** the homepage photos could be 10–20% smaller as WebP, and the time and price font starts loading late

## Security headers

- **The site sent no security headers** → five on every page: Content-Security-Policy, X-Frame-Options, X-Content-Type-Options, Referrer-Policy and Permissions-Policy (`1217199`)
- **The policy would block the Full Menu's inline script after any edit to it** → moved, unchanged, to `js/menu.js` (`1217199`)
- **No policy errors on any page**, with the map, form, photos and "How far am I?" all working
- **An injected script, an outside image and another site framing the page were all blocked**

## Not tested

- Safari and Firefox, or a real phone beyond the iPhone date and time fix
- A real screen reader, like NVDA or Narrator
- A real cart feed or a real catering inbox
