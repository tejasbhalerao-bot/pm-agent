# Trip Flow Experiments

A fork of the Trip Flow Prototype (made 2026-12-02 for experiments from Version 40, PRD v51; the fork's design was baked into the main prototype as Version 41, PRD v52, on 2026-12-03, and the experiments below 8 to 10 came after). Nothing changed here is in the PRD, and the main prototype is not touched.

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
8. **The call is an icon inside the address box.** "Call Customer" (the primary button with text) is gone. A round phone button, the same size and tint as Navigate and with no text, sits at the right of the address, after Navigate. It is on every started card, a Pickup included. Before the start it is not there, as before.
9. **"Deliver" is the primary button of a card that opens,** at the bottom right, where Call Customer was (the left half stays free). It opens the card, as a tap on the card does (the recipient sheet, then the camera). A Pickup card has no "Deliver": it does not open. Before the start no card has it; a tap on the card shows "Start trip first".
10. **The home screen has the title "Welcome Rider"** under the header (the title row the other screens use), above the card "Trip History".

Checks after 8 to 10: 308 pass (test.js 180, test7.js 39, test9.js 58, test10.js 31). Not in the PRD.
