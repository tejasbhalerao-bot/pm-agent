# Trip Flow Experiments

A fork of the Trip Flow Prototype (artifact Version 40, built on PRD v51), made 2026-12-02 for experiments. Nothing changed here is in the PRD, and the main prototype is not touched.

- Sources: `src/` (core.js, cases.js, the CSS files, build.py, the browser checks test*.js). `*.compact` files are the sources before the card swap.
- Build: `python3 src/build.py index.html`. It writes one self-contained page.
- Checks: serve the folder with `python3 -m http.server`, open `index.html`, and run each `src/test*.js` in the browser with `fetch('/src/test.js').then(r => r.text()).then(eval)`. `test.js` takes about 40 to 60 seconds: start it without awaiting and read the result later. Set the browser to 1280 by 900 first, so the phone is 450 by 800.

## Experiments so far

1. **The order card is the card of the "Rider Orders" artifact** (https://claude.ai/artifact/C1vhBviU26NieR6PuAPM1s, a replica of a third-party screen), ported onto the design system's tokens: a pin with an arrow (red down for a drop, green up for a pickup, a snowflake badge on a cold order), "Order #id" with the line "Drop • Cold • COD", the amount, a chevron on a card that opens; a grey box with the label "Address", the address (a tap copies it) and a round Navigate button; "Call Customer" in the right half. It is also the card in the trip history, with the status first in its line.
   Left out on purpose: the customer's name and phone number (the PRD says the driver does not see the number), the date line, the artifact's raw colours, fonts and gradients.
2. **A tap anywhere on the card of a drop that opens it** (a fix: the title, the amount and the address text sat above the overlay button, so a real tap on them did nothing; only the padding opened the card). The main prototype still has this defect.
3. **The Cold tag is gone from the rows of the "Left to scan" list** (the rows are the order number only).
4. **Before Start Trip a card has no Navigate, no Call Customer and no copy** (the address is text); they appear when the trip starts. Replaces the disabled look. A tap on the card still shows "Start trip first".
5. **Start Trip is in a footer bar,** the same bar as Go On Duty and Go Off Duty have (a bar with a background and a shadow, in the flow), not a floating slider. The button "Scan orders" that takes its place is in the same footer, and so is End Trip, once it shows (see 7): nothing floats over the list any more.
6. **The status "Pending for delivery" is called "Pending"** (the section, the tag, the messages and the System view).
7. **End Trip is not shown until no order is Assigned or Pending.** There is no disabled slider and no footer bar on a started trip while one is open: the list runs to the bottom of the screen. When the last order moves out (delivered, rescheduled or cancelled), the footer bar comes with the slider "End Trip". The System still refuses an end for an order the screen did not show (a stale screen), with the same toasts as before.
