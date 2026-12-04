---
**Document:** Trip Flow
**Type:** Executable PRD
**Version:** v53
**Date:** 2026-12-04
**Status:** Under Review
**Author:** Tejas Bhalerao

| Version | Date | Changes |
|---|---|---|
| v1 | 2026-11-26 | Initial draft |
| v2 | 2026-11-26 | Review comments, round 1. A trip is created when an ops user scans the orders and selects "Assign Driver", has a Trip ID and has two states only, not started and started (Terms). The trip screen opens by itself, has no button and no back to the home screen, and is titled "Trip #" and the Trip ID (Use Case 1). Use Case 1.2 (no orders) is removed. An order leaves a trip only when it moves to another driver, and the app is updated as soon as the ops user acts (Use Cases 1.3 to 1.6). A Customer's cancellation keeps the card with the tag "Cancelled" (Use Case 1.7). GPS is mandatory (Terms, Use Case 5). A connection is defined (Terms). The position interval is 5 seconds (Messages and limits). Every open question is in Open points only, and the status display question is added. |
| v3 | 2026-11-26 | Review comments, round 2. The trip screen groups the cards in sections by status, in the order "Pending", "Rescheduled", "Cancelled", "Delivered", each with a heading and its number of orders. The card no longer carries the status tag; the order's page keeps it (Use Cases 1, 1.1, 1.2, 1.7, 4.1). The question on tags or sections is answered and removed from Open points. |
| v4 | 2026-11-26 | Review comments, round 3. Use Case 1.4: the driver an order moves to starts the order from scratch, with a proof of attempt, a proof of delivery and "Mark Delivered" (also Use Cases 1.3, 4 and Decision 8). Use Case 1.5 and the Terms say "app", not "phone", where the app receives an update or reaches the System. Use Case 1.6 is rewritten as five steps: the last order moves, the trip ends, the app goes to the home screen, what the driver does next, and the driver the orders move to. |
| v5 | 2026-11-27 | Review comments, round 4, on Use Case 2. "Start Trip" is a slider, like the duty swipe, and after the start it becomes the slider "End Trip", which works only when no order on the trip is "Pending". A card opens the order's page when the driver selects it anywhere; the chevron is a sign only, and before the start the card does not open. The start messages are shortened. When the System does not respond, the driver is not blocked: the app starts the trip on the phone and sends the action later (Terms, Use Case 2.5), and the same applies to the actions after it. Use Case 2 is now "Start and end the trip" in eight sub-cases. The Open point on when a trip ends is answered and replaced (Open points). |
| v6 | 2026-11-27 | Review comments, round 5, on Use Cases 2 to 4. "End Trip" is not kept on the phone: it waits for the System, and a note says where the case of a driver who does not end the trip is defined (Terms, Use Cases 2.5, 2.7). The order's page shows the order's type, "Drop" or "Pickup", the field "Delivery address" is renamed "Address", and a copy icon beside it copies the whole address (Terms, Use Cases 3, 3.1, 3.2). The Customer's current address and phone number show at once wherever the driver is in the app, and the Order Intake reference is removed (Use Case 3.3). An order that is not "Pending" has no proof and no way to be marked delivered (Use Case 4). A delivery is two sliders, "Arrived at Location" and "Order Delivered", in place of three buttons (Use Case 4, with the changes it forces in Use Cases 1.3 to 1.5, Metrics, Rollout and Decisions). |
| v7 | 2026-11-28 | Review comments, round 6, on Use Cases 3 and 4. The order's page is titled "Order #{Order ID}" and the trip screen "Trip #{Trip ID}" (Use Cases 1, 3). The copy icon turns into a tick for 2 seconds in place of a notice (Use Case 3.1). Use Case 4 is rewritten around one capture flow: the driver slides "Order Delivered", the camera opens, the driver takes a photograph and confirms or retakes it, and the app reads the position and sends the proof (Use Case 4.1), with eight edge cases (Use Cases 4.2 to 4.9). A proof of attempt is no longer captured with the proof of delivery: it is captured the same way when an order is rescheduled, which is not in this PRD. The slider "Arrived at Location" is removed from this PRD, with the changes that forces in Use Cases 1.3 to 1.7, 2.3, 2.5 and 5.2, Side effects, Open points, Metrics, Rollout and Decisions. |
| v8 | 2026-11-28 | Review comment, round 7, on Use Case 4.4. A missing camera permission shows no error message. The app asks the phone for the permission at every slide of "Order Delivered" until the driver allows it. When the driver does not allow it, the order's page shows with the slider at its start and no message. A notice shows only when the phone no longer shows its prompt (Use Case 4.4). Three stale references fixed: the Open point and Decision 10 on the connection, and the metric "Actions with GPS off". |
| v9 | 2026-11-28 | Review comment, round 8, on Use Case 4.6. The notice when the phone cannot read its position at "Confirm" is the short "Order Not Delivered. Try again." (Use Case 4.6). |
| v10 | 2026-11-28 | Review comments, round 9, on Use Case 5. The app does not have the location permission at first, so it asks for it, and for the phone's location to be turned on, through the phone's own prompts, as it asks for the camera: again each time, with no message (Use Case 5.2). "Turn On GPS" no longer opens the phone's settings, except when the phone no longer shows its prompt. While a trip is started the app stays active in the background, with a notification (Terms), and Use Case 5.3 is rewritten around it. New Open point on phones that stop background apps. |
| v11 | 2026-11-28 | Review comment, round 10. The Terms are shorter and easier to read: one table of terms, one table of rules for every use case, and one short list for the System not responding. No rule is changed or dropped. |
| v12 | 2026-11-28 | Review comment, round 11, on Use Case 5.2. The use case is rewritten in plain steps and split in four: GPS is off and the driver allows it (5.2), the driver does not allow it (5.3), the phone does not show the prompt (5.4), and the driver turns GPS off while the app is in the background (5.5, was 5.3). No rule is changed or dropped. |
| v13 | 2026-11-28 | Review comment, round 12, on Open points. Five of the six open points are closed and removed, and one is left (phones that stop background apps). The hand-back of a parcel before the trip ends is set by Delivery Failed & RTO Management, and the scan before "Assign Driver" by System Assisted Driver Allocation (Side effects). The image of a delivery is kept forever (Side effects, Decision 9). Nothing else changes. |
| v14 | 2026-11-28 | Review comment, round 13. The Decisions section is removed. Every rule it listed is already in the Terms, the use cases, the Side effects or Rollout. No rule is changed. |
| v15 | 2026-11-28 | Review comment, round 14. The driver can look back at the trips taken. The home screen gets the card "Trip History". It opens the list of the trips the driver has started and ended, each with its start date, and a trip opens to its distance travelled and its orders, each with the status it had when the trip ended. An order moved to another driver does not show, and a trip every order left shows with its distance only. New Use Case 7 in five sub-cases, with the matching changes in the intro, Terms, Use Cases 1, 1.6 and 2.2, and Side effects. The "You are on duty." and "You are off duty." text of the home screen is removed (Use Case 7). |
| v16 | 2026-11-28 | Correction to round 14. The removal of the home screen's "You are on duty." and "You are off duty." text is written in this PRD only (Use Case 7, first paragraph, and Side effects). The Driver Login, Duty Start & End PRD is not changed. |
| v17 | 2026-11-29 | Review comment on the order cards, from the design review. A card on the trip screen shows "Order #{Order ID}" and, together under it, three tags: the type ("Drop" or "Pickup"), the payment mode ("COD" or "Prepaid") and "Cold Chain". The type is new on the card, and the payment mode is now a tag (Use Case 1). The order's page and the order cards of the trip history follow (Use Cases 3 and 7). |
| v18 | 2026-11-29 | Review comment, from the design review, on Use Case 2.6. The message when the driver selects a card before the trip is started is a toast, "Start trip first", in place of the notice "Trip Not Started. Slide to start your trip." (Use Case 2.6). Messages and limits say what a toast is. |
| v19 | 2026-11-29 | Review comment, from the design review. The line "Start your trip to open the orders." under the header of a trip that is not started is removed (Use Cases 1.1 and 2.1). The slider "Start Trip" and the toast of Use Case 2.6 tell the driver to start. |
| v20 | 2026-11-29 | Review comment, from the design review of the order page. The type, the payment mode and Cold Chain are details, one to a line, in place of tags; the status stays a tag. The navigation icon becomes the button "Navigate", placed with "Call Customer" under the address; the copy icon stays beside the address (Use Cases 3, 3.1, 3.2 and 3.3). |
| v21 | 2026-11-29 | Review comments on the order page. "Navigate" and "Call Customer" sit side by side (Use Case 3). The page shows the order's value, in the details and on this page only (Use Case 3). "Navigate" opens Google Maps at the order's latitude and longitude. The System gives the app the latitude and longitude it holds as they are; when it holds none, it gets them from Google's Geocoding API, and when Google finds none, "Navigate" uses the address text (Terms, Use Cases 3, 3.1, 3.3, new 3.4, Side effects). |
| v22 | 2026-11-29 | Review comment on the order page. "Order Value" is renamed "Amount" and moves to the line under Payment Mode, above Cold Chain (Use Case 3). |
| v23 | 2026-11-29 | Review comment on the camera. The line on the camera is "Capture proof of delivery." in place of "Take a photo of the delivered order." (Use Case 4.1). |
| v24 | 2026-11-29 | Review comment on Use Case 2.7. The message when an order on the trip is still "Pending" is a toast in place of a notice. The messages for no connection and no answer stay notices (Use Case 2.7, Messages and limits). |
| v25 | 2026-11-29 | Review comment on Use Case 4. A toast, "Order #{Order ID} successfully delivered", shows when an order is marked delivered, so the driver sees at a glance that it is done (Use Cases 4.1 and 4.7, Messages and limits). |
| v26 | 2026-11-29 | Review comment, from the design review. Every message that says an action did not go through is a toast, in place of a notice: "Trip Not Started", "Trip Not Ended", "Order Not Delivered", the map, copy and call messages, and "Trip History Not Opened" (Use Cases 2.4, 2.7, 3.2, 4.4, 4.5, 4.6 and 7.4, Messages and limits). A notice stays for a change the driver did not make. Only one toast shows at a time, in two lines at most. |
| v27 | 2026-11-29 | Review comment, from the design review, on Use Case 1.2. Every message is a toast, in place of a notice, so the notice is gone from this PRD: an order added, moved or cancelled, a trip moved to another driver, "Trip Already Started." and "This order is already delivered." are toasts too (Use Cases 1.2 to 1.7, 2.8, 4.8 and 4.9, Messages and limits). |
| v28 | 2026-11-29 | Review comment: the PRD and the designs changed many times, so the Metrics are rebuilt from the PRD as it stands now. There are 2 Success, 5 Lead and 7 Check metrics (were 2, 6 and 4). "Captures that fail" and "Camera permission denials" are one metric, "Retakes" is dropped, "Time for an order to reach the app", "Kept actions refused", "Geocoding lookups" and "Orders with no latitude and longitude" are new, and "Actions with GPS off" is renamed "Actions saved with no position". The definitions of "Delivery completion", "Time to start the trip" and "Deliveries outside the rules" are tighter. Kill Criteria now names every Check (Metrics, Rollout). No use case is changed. |
| v29 | 2026-11-29 | Review comment, from the design review. The trip screen has no title: "Trip #{Trip ID}" is removed from it (Use Cases 1 and 1.1). The trip history keeps "Trip #{Trip ID}" on its cards and on a trip's page (Use Case 7), and the notification keeps it (Terms). |
| v30 | 2026-11-30 | Review comment, from the design review. v29 is reverted: the trip screen has the title "Trip #{Trip ID}" again, as in v28 (Use Cases 1 and 1.1). No other use case is changed. |
| v31 | 2026-11-30 | Review comments, on the concept of the order card, after a design review. The order's page and the slider "Order Delivered" are removed: what the page held moves onto the order's card on the trip screen, and selecting a "Pending" drop's card opens the camera (Use Cases 1, 3, 4). The card shows the order ID, the amount, an icon for the type (a red down arrow for a drop, a green up arrow for a pickup) with a snowflake for Cold Chain, only the tags "Pickup", "Cold Chain" and "COD", the address with "Navigate" and, under it, the copy icon, and "Call Customer" at the bottom right, with the space on its left kept free for later initiatives. The card has no chevron. The camera screen has a back arrow, the title "Capture proof of delivery", the order ID, a frame, the line "Keep the package and delivery spot in the frame" and a round button (Use Case 4). Use Cases 1.2 to 1.7, 2.3, 2.6, 4.1 to 4.5, 4.8, 4.9 and 5 follow, and so do the metrics "Time to deliver an order" and "Captures that fail". Use Cases 6 and 7 are not changed. |
| v32 | 2026-11-30 | Review comments, on the order card, after a design review. The icon on the card is a location pin (red on a drop, green on a pickup) in place of the arrows, with nothing on it: the snowflake is removed, and Cold Chain shows only as its tag (Use Case 1). The tags "Drop" and "Prepaid" are back, in the same form as "Pickup" and "COD": every order shows a type tag and a payment mode tag, each with an icon (Use Case 1). The cards of the orders in a trip in the trip history have the structure of the trip screen's shorter card: order ID, amount, icon, tags with the status first, and address, with no button (Use Case 7). The System keeps the amount and the address of each order with the trip, as it keeps the status (Side effects). The place of the copy icon is not changed in this version: a concept of other places goes to the PM first. |
| v33 | 2026-11-30 | Review comment, from the design review of the order card. The copy icon is a small icon right after the last word of the address, in the address text, in place of the icon under "Navigate": it takes no room of its own, and "Navigate" stands alone beside the address (Use Cases 1 and 3). No other use case is changed. |
| v34 | 2026-11-30 | Review comment, on Messages and limits. The sentence that listed what a toast says, with its list of use cases, is removed. Each use case already gives its own message. No use case is changed. |
| v35 | 2026-11-30 | Review comment, on the readability of Use Case 1. The text of Use Case 1 before Use Case 1.1 that was not in a table is in bullets, in short groups with a label, in place of paragraphs. The rules are the same; the sentence "The cards of these two keep the buttons" now names the two cards. No use case is changed. |
| v36 | 2026-11-30 | Review comment, on the readability of the text under "3. Use Cases", before the Terms. The paragraph is in bullets, in groups with a label, in place of one paragraph. The rules are the same; two words are changed so that a bullet stands alone: "it" is "an order" (Use Case 4) and "It applies" is "This PRD applies". No use case is changed. |
| v37 | 2026-11-30 | Review comment, from the design review. The tag "Cold Chain" is named "Cold" on the app, on the trip screen and in the trip history (Use Cases 1 and 7). The System's flag is as before: the tag shows only on an order the System flags as needing cold-chain protection. No other use case is changed. |
| v38 | 2026-11-30 | Review comment, from the design review. The card of a "Rescheduled" order has no button, like the cards of a "Cancelled" and a "Delivered" order: it is the shorter card and does not open. Only the card of a "Pending" order has the buttons (Use Cases 1 and 3). No other use case is changed. |
| v39 | 2026-12-01 | Review comment, on the driver's position. The System records the driver's position at the start of the trip, at its end and each time the driver confirms an order's photograph, each with its time. The start and the confirmation already did (Use Cases 2.1 and 4.1); the end did not, and now does (Use Case 2.2). The trip cannot be ended when the phone cannot read its position, as for the start and the confirmation (Use Case 2.7). Use Case 6.1 lists the three moments, and they count in the distance. The Check metric counts trip ends too. |
| v40 | 2026-12-01 | Review comments, from the design review. (1) The text before Use Case 4.1 and before Use Case 7.1 is in bullets, tables as they were. (4) The System records the position every 5 seconds and does not calculate a distance: Use Case 6.1, Step 5 and Use Case 6.2, Step 3 are removed, and the trip history shows the orders only, no distance (Use Cases 1.6, 2.2, 6, 7, Objective, Why Now, Side effects). (5) A globe icon on each trip in the trip history (Use Case 7). (6) The trip screen shows the orders in scan sequence, the trip history in the order they were delivered (Terms, Use Cases 1 and 7). (7) A trip every order was moved off shows the note "All orders of this trip were moved to another driver." (Use Cases 7.2, Messages and limits). (8) Side effects are three tables in place of thirteen long bullets. |
| v41 | 2026-12-01 | Review comment, after the splash mockups. The app shows three splash screens, each for 2.5 seconds: when a trip is assigned, when an order is delivered and when the trip is ended. New Use Case 8 holds them; Use Cases 1.1, 2.2, 4.1 and 4.7 show them in the flow. The toast "Order #{Order ID} successfully delivered" is replaced by the splash "Order delivered" (Use Cases 4.1, 4.7). Terms and Messages and limits say what a splash is and that a toast waits for it. |
| v42 | 2026-12-01 | Review comment, after the home screen concepts. The card "Trip History" on the home screen has a clock in a light blue disc and the line "Last trip: {date}" under its title. Under the card, the home screen shows the scooter in grey and two lines that follow the duty status: "No trip right now" and "Your next trip opens here by itself." on duty, "You're off duty" and "Go on duty to get trips." off duty (Use Case 7, 7.1, 7.3, 7.6, 7.7). The rest of the home screen stays in the Driver Login, Duty Start & End PRD, which is not changed here (Side effects). |
| v43 | 2026-12-01 | Review comment, on the picture. The picture on the splash "Trip assigned" and on the home screen is a bike, in place of a scooter (Use Cases 7, 7.6, 7.7 and 8, Side effects). Nothing else is changed. |
| v44 | 2026-12-02 | Review comment, after the one-pager on the gallery. The driver can choose the photograph from the phone's gallery as well as take it with the camera (Terms, Use Case 4). The camera screen has a button "Gallery" beside the round button. When the camera cannot be used the screen opens in the state "Camera is off" in place of a toast or silence, so a refused camera permission no longer stops the delivery (Use Case 4.4). The review screen tags a gallery photograph "From gallery". The app refuses a gallery photograph taken before the trip started (Use Cases 4.10, 4.11). The proof is saved with its source and the time the photograph was taken (Use Case 4, What the System keeps). Two Check metrics and one Open point are added. The prototype is not changed yet. |
| v45 | 2026-12-02 | Review comments, on the gallery. The rule that refused a gallery photograph taken before the trip started is removed, and Use Case 4.11 with it: the phone cannot be relied on to give the time. The proof no longer carries a source or a taken-time: the app reads the position and sends the photograph (Use Case 4.1, Steps 7 and 8), and what depended on the source is removed (Terms, the table of Use Case 4, Side effects, two Check metrics, one Open point). Step 8 no longer repeats Step 7. Use Case 4.10 keeps the closing of the picker. The tag "From gallery" stays. |
| v46 | 2026-12-02 | Review comments, after the one-pager on who receives the order. When the driver selects the card of a "Pending" drop, a bottom sheet "Who is receiving the order?" opens at once, with six pills ("Customer", "Family", "Security", "Neighbour", "Left at door", "Other") and an optional note. "Continue" opens the camera. The proof is saved with the recipient and its note (Terms, Use Cases 4, 4.1, 4.4, 4.7, 8.1). Use Case 4.1 has two steps more, so its old Steps 4 to 9 are Steps 6 to 11, and three references follow (Use Cases 4.2, 4.4, 4.10). The places that named the camera and the review screen name "an order screen" (Terms; Use Cases 1, 1.2, 1.3, 1.4, 1.6, 1.7, 2.6, 4.3, 4.5, 4.8, 5.2). Closing the sheet is in Use Case 4.3. One Check metric, one change to a Lead metric, and three Open points are added. |
| v47 | 2026-12-02 | Review comments, after the one-pager and mockups on scanning the orders. Before the trip starts the driver scans the order barcode on each parcel's AWB. A "Drop" is "Assigned" when an ops user assigns it, and a scan moves it to "Pending for delivery" at once: there is no Accept button, and the trip cannot be started while an order is "Assigned" (new Use Case 9, with 9.1 to 9.8; Terms, Use Cases 1, 1.1, 1.2, 1.7, 2). "Pending" is renamed "Pending for delivery" everywhere. The scan screen lists only the orders left to scan, and is built so that a later release can list every order (Use Case 9, Side effects). On a trip not started, "Scan orders" takes the place of the slider "Start Trip"; on a started trip the slider "End Trip" stays and the heading "Assigned" has the button (Use Cases 1, 2, 9.8). An "Assigned" order the Customer cancels leaves the trip (Use Case 1.7). A "Pickup" is not scanned. Two Lead metrics and four Open points are added; Side effects, Rollout and the places that name the order screens follow. |
| v48 | 2026-12-02 | Correction of the order of the use cases. Use Cases 7.6 and 7.7 stood after Use Case 8 since v42. They now follow Use Case 7.5, in Use Case 7. No rule or word of them is changed. |
| v49 | 2026-12-02 | Review comments, on Use Case 8. The text between the heading of Use Case 8 and Use Case 8.1 is removed (what a splash is, the table of the three splashes, how a splash behaves): the Terms define a splash and the use cases say when each shows and what it does. The words of a splash stay in Use Case 8.1, with the rule for "1 order". The surface, picture and movement of each splash are no longer in this PRD. Use Case 8.3 (the phone reduces motion) is removed, so 8.4 and 8.5 are 8.3 and 8.4. |
| v50 | 2026-12-02 | Review comments, after the compact trip screen. The header is one row: the logo and "Rider App" on the left and "Trip #{Trip ID}" on the right, in place of the title (Use Cases 1, 1.1). "Rescheduled", "Cancelled" and "Delivered" are closed at first, a row with a chevron that a tap opens (Use Case 1). The address text is one button, at least 48 px tall: a tap anywhere on it copies it, and the icon after its last word turns into the tick (Use Cases 1, 3, 3.1, 3.2). The slider and the button "Scan orders" float over the list, with no bar behind them (Use Cases 1, 2). The card keeps its tags, "Drop" included. No Reschedule button is added: the space on the left of "Call Customer" stays free. |
| v51 | 2026-12-02 | Review comments, after the prototype changes. Before the trip is started, "Navigate", "Call Customer" and the address text are shown disabled (grey), and each still shows the toast "Start trip first" (Use Cases 1, 2, 2.1, 2.6, 3). The slider "End Trip" is shown disabled while an order is "Assigned" or "Pending for delivery": a slide or a tap on it ends nothing and shows the toast of Use Case 2.7 (Use Cases 1, 2, 2.2, 2.7, 9.8). "Call Customer" is a primary button (Use Cases 1, 3). No message is removed. |
| v52 | 2026-12-03 | Review comments, after the experiments on the trip screen. (1) The order card is new: a location pin with an arrow (red, pointing down, on a "Drop"; green, pointing up, on a "Pickup"; a snowflake on a "Cold" order), "Order #{Order ID}" with one line under it, "Drop • Cold • COD", in place of the tags, a grey box "Address" with the address text and a round "Navigate" button, "Call Customer" in the right half, and a chevron on the card that opens (Use Cases 1, 3, 4, 7). The trip history uses the same card, with the status first in its line (Use Case 7). (2) Before the trip is started a card has no "Navigate", no "Call Customer" and no copy: the address is text, and a selection on a card shows "Start trip first". This replaces the disabled look of v51 (Use Cases 1, 2, 2.1, 2.6, 3). (3) "Start Trip", "Scan orders" and "End Trip" are in a footer bar, as "Go On Duty" and "Go Off Duty" are, in place of floating over the list (Use Cases 1, 2, 2.1, 9). (4) The slider "End Trip" does not show while an order is "Assigned" or "Pending": the footer bar comes when none is, in place of the disabled slider of v51. A slide on a stale screen is still refused, with the same toasts (Use Cases 1, 2, 2.2, 2.7, 9.8). (5) The status "Pending for delivery" is "Pending" again, as it was before v47 (everywhere). (6) Every section is open at first, and the driver may close "Rescheduled", "Cancelled" and "Delivered" (Use Case 1). (7) The list "Left to scan" shows the order number only, with no tag (Use Case 9). No message is removed. |
| v53 | 2026-12-04 | Review comments, after the experiments on the card and the home screen. (1) "Call Customer", the primary button with text, is gone. The call is a round button with a phone icon and no text, inside the grey address box, at the right of "Navigate" (Use Cases 1, 2.1, 2.6, 3). (2) The primary button "Deliver" takes its place at the bottom of the card, in its right half, on the card of a "Pending" drop only. It does what a selection on the card does: it starts the delivery (Use Cases 1, 4). A card of a "Pickup" has no "Deliver", because it does not open. (3) The home screen has the title "Welcome Rider" under the header, above the card "Trip History" (Use Case 7, Side effects). Before the trip is started no card has the call button or "Deliver", as with "Navigate" and the copy button. No message is added or removed. |
---

# [PRD] Trip Flow

**Systems:** Rider app (new, no Context) · Allocation (the trip and the orders given to the driver; Context holds courier allocation only) · Tracking (the order's status and the driver's position) · Address (the address and its location; no Context) · Payments (the payment mode shown; no Context) · Google (the Geocoding API for an order whose address has no latitude and longitude, and Maps for "Navigate") · **Verticals:** Hyperlocal Forward

**Contents**

- [1. Objective](#1-objective)
- [2. Why Now](#2-why-now)
- [3. Use Cases](#3-use-cases)
  - [Use Case 1: See the trip and its orders](#use-case-1-see-the-trip-and-its-orders)
  - [Use Case 2: Start and end the trip](#use-case-2-start-and-end-the-trip)
  - [Use Case 3: Act on an order from its card](#use-case-3-act-on-an-order-from-its-card)
  - [Use Case 4: Deliver an order with proof](#use-case-4-deliver-an-order-with-proof)
  - [Use Case 5: Keep the GPS on](#use-case-5-keep-the-gps-on)
  - [Use Case 6: Track the driver](#use-case-6-track-the-driver)
  - [Use Case 7: See the trip history](#use-case-7-see-the-trip-history)
  - [Use Case 8: See a splash at a change of screen](#use-case-8-see-a-splash-at-a-change-of-screen)
  - [Use Case 9: Scan the orders before the trip starts](#use-case-9-scan-the-orders-before-the-trip-starts)
  - [Side effects](#side-effects)
  - [Open points](#open-points)
- [4. Metrics](#4-metrics)
- [5. Rollout & Stage Gates](#5-rollout--stage-gates)

## 1. Objective

Every order assigned to a Last mile or Both driver reaches the driver's rider app and is delivered there with proof, and the System knows where the driver is during the trip.

## 2. Why Now

Shipsy handles Truemeds' rider creation, rider allocation, the rider's flow in the app, and tracking and reporting today. Leadership has decided to build the rider app in house and end the dependency on Shipsy.

The in-house rider app has login and duty (Driver Login, Duty Start & End PRD) but no order. An ops user can assign orders to a driver in the portal, but the driver sees nothing, cannot deliver them, and the System does not know where the driver is. How long a delivery takes in the app and how many deliveries carry a proof are not measured today.

Every later part of the delivery journey stands on this: a rescheduled or failed delivery, cash, returns and payout all start from an order the driver holds. Serving locations grow from 39 to 150 in the next 15 months, and the share of orders on Shipsy is projected to rise from 30% to above 50%. The first cutover location cannot cut over until its drivers can deliver orders in the in-house app.

## 3. Use Cases

**What this PRD covers**

This PRD adds the trip screen to the rider app:

- How a driver gets a trip and sees its orders (Use Case 1).
- How a driver starts and ends the trip (Use Case 2).
- How a driver acts on an order from its card (Use Case 3).
- How a driver delivers an order with a photograph from the camera or the gallery (Use Case 4).
- How a driver keeps the GPS on (Use Case 5).
- How a driver is tracked (Use Case 6).
- How a driver sees the trips taken, and what the home screen shows before them (Use Case 7).
- How the app marks a change of screen with a splash (Use Case 8).
- How a driver scans the orders before the trip starts (Use Case 9).

**Who it applies to**

- This PRD applies to every driver of type Last mile or Both, in Hyperlocal Forward.

**Not in this PRD**

- What happens when a delivery cannot be made now (a failed delivery, a reschedule, a return to origin).
- Collecting payment on a COD order.
- Return pickups.
- The portal.

**Covered in other PRDs**

- Scanning the orders and assigning them to a driver are in System Assisted Driver Allocation.
- Moving an order to another driver is in Manual Trip Replanning.
- Login and duty are in the Driver Login, Duty Start & End PRD.

**Terms**

| Term | Meaning |
|---|---|
| Order | The shipment the System creates for an order placed on Truemeds. It carries one AWB (Order Intake, AWB Generation & Print PRD). |
| Ops user | A user of the Hyperlocal Fleet Management Portal who scans orders and assigns them to drivers. |
| Trip | The orders assigned to one driver. The ops user scans the orders in the portal and selects "Assign Driver", and the System creates the trip with a Trip ID. The Order Intake PRD calls it a batch. A driver has one trip at a time: orders assigned later join it (Use Case 1.2). |
| Trip state | Not started or started. A new trip is not started. The driver starts it with a slider (Use Case 2). |
| Trip owner | The driver, as for the duty status: closing the app or logging in on another phone does not change it. |
| End of a trip | The driver slides "End Trip" (Use Case 2.2), or an ops user moves every order off the trip (Use Case 1.6). The trip is then no longer the driver's, and the app opens on the home screen. |
| Splash | A full-screen message of 2.5 seconds, to start with, that marks a change of screen: a trip assigned, an order delivered, a trip ended (Use Case 8). |
| Recipient | Who the driver says is receiving the order: "Customer", "Family", "Security", "Neighbour", "Left at door" or "Other", with a note the driver may type (Use Case 4). |
| Order screens | The recipient sheet, the camera screen and the review screen of an order (Use Case 4). |
| Assigned | The status of a "Drop" an ops user has assigned and the driver has not scanned. The trip cannot be started while an order has it (Use Case 9). |
| Scan screen | The screen where the driver scans the orders before the trip starts (Use Case 9). |
| Scan sequence | The order in which the orders joined the trip: for a new trip, the order the ops user scanned them; an order added later comes after the orders already on it (Use Case 1.2). An order keeps its place when its status changes. |
| Drop, Pickup | The two types of an order. A "Drop" is a regular order: the driver delivers a box to the Customer (Use Case 4). A "Pickup" is an order where the driver picks up returned items from the Customer. Its steps come with return pickups, not in this PRD. It is not scanned before the trip (Use Case 9). |
| Proof | A photograph the driver takes with the phone's camera, or chooses from the phone's gallery, and confirms. The System saves it against the order and the trip. A proof of delivery is captured when an order is delivered (Use Case 4). A proof of attempt is captured the same way when the order is rescheduled, with the slider and rules of Delivery Reschedule Flow. |
| Position | The phone's latitude and longitude. |
| Order location | The latitude and longitude of an order's address. The System gives it to the app with the order. It gives the one it holds as it is. When it holds none, it gets one from Google's Geocoding API, which turns the address text into a latitude and longitude (Use Case 3.4) |
| GPS | On when the app has the location permission and the phone's location is on, off otherwise. It is mandatory: with GPS off the driver cannot open the trip screen (Use Case 5). The app has no permission at first, and asks for it, and for the location, in the phone's own prompts (Use Cases 5.2 to 5.4). |
| Slider | The swipe control of the Driver Login, Duty Start & End PRD (Use Case 2): the driver swipes it from its start to its end to act. A slide that stops short does nothing (Use Case 2.3). |
| Connection | Internet, mobile data or Wi-Fi, through which the app reaches the System. |

**Rules for every use case**

| Rule | What happens |
|---|---|
| Connection | Every action needs one. With none the action is blocked and a message says so. |
| Portal changes | The rider app shows what an ops user does in the portal as soon as the ops user does it. An app with no connection shows it once it is connected again. |
| Background | While a trip is started the app stays active in the background. It keeps sending the driver's position when the driver switches app, locks the phone or closes the app (Use Case 6.1). The phone shows the notification "Trip #{Trip ID} in progress." for as long: the phone requires it, and the driver cannot remove it. The app stops when the trip ends (Use Cases 1.6, 2.2). |
| Time of an action | The System records the time it receives each action, from its own clock. For a kept action (below) it also records the time the driver took it, from the phone's clock, as the time of the action. |

**When the System does not respond**

The System does not respond when the app has a connection and sends an action, and the System gives no answer within the time in Messages and limits, or answers with an error. A refusal is an answer (Use Cases 1.5, 2.7). The driver is not blocked, except when ending the trip. Then:

- The app takes the action on the phone, with the time and the position it read, and shows the next screen as if the System had saved it. This is a kept action.
- The app sends a kept action until the System answers, in the order the driver took them. A kept action stays on the phone when the app is closed.
- When the System refuses a kept action, the app drops it and shows what the System holds. It shows nothing else about a kept action in this release.
- "End Trip" is not kept: the trip is not ended until the System answers (Use Case 2.7). Opening the trip history is not kept either: it changes nothing (Use Case 7.4).

**Messages and limits**

- A message in quotes is shown on the screen. A word in braces in a message, such as {Order ID}, is filled in by the System. Every message is a toast, except what stands in place of an empty list: the line of Use Case 7.3 and the note of Use Case 7.2.
- A toast is a short message at the bottom of the screen, above the footer bar when the screen has one. It is two lines at most. It shows for 4 seconds, to start with, and then goes by itself. There is one toast at a time: a new toast replaces the one showing. A toast that is due while a splash shows waits until the splash ends (Use Case 8.4).
- While a trip is started, the phone sends the driver's position to the System every 5 seconds.
- The app treats the System as not responding when it gives no answer within 10 seconds, to start with.

### Use Case 1: See the trip and its orders

Who: a logged-in driver of type Last mile or Both, on duty. Precondition: an ops user has scanned the orders and selected "Assign Driver" for the driver in the portal (System Assisted Driver Allocation).

**Reaching the trip screen**

- The driver does not open the trip screen: the app opens it when the trip is assigned.
- While the driver has a trip, the driver stays on the trip screen, on the scan screen (Use Case 9) and, for an order, on its order screens (Terms).
- The trip screen has no back arrow and the phone's back action does nothing on it, so the driver cannot reach the home screen.
- The home screen, going off duty, logging out and the trip history come after the trip ends (Use Case 2.2).

**The trip screen**

- The header is one row: the logo and "Rider App" on the left, and "Trip #{Trip ID}" on the right, for example "Trip #12345". The trip screen has no title row, and the header carries no count.
- It shows one card for each order, grouped in sections by status, so that the driver finds the next order to deliver at the top.
- The sections run in this order: "Assigned", "Pending", "Rescheduled", "Cancelled", "Delivered". A status that another initiative adds later, such as a failed delivery or a return to origin, has its own section after "Cancelled" and before "Delivered".
- Each section has a heading with the status and the number of orders in it, for example "Pending (7)". A section with no order does not show.
- Every section is open at first. The headings "Rescheduled", "Cancelled" and "Delivered" are a row with a chevron, at least 48 px tall: a tap closes the section, hiding its cards, and a tap opens it again. A section the driver closed stays closed until the trip ends.
- In a section the cards are in scan sequence (Terms): the order the ops user scanned the orders, the earliest first. An order added later is last.
- The bottom of the screen is a footer bar, the same bar as "Go On Duty" and "Go Off Duty" have (Driver Login, Duty Start & End PRD): it has its own background and a shadow, and the list ends above it. Nothing floats over the list.
- On a trip not started the footer bar has the slider "Start Trip", or, while an order is "Assigned", the button "Scan orders" in its place (Use Case 9).
- On a started trip the footer bar shows only when no order is "Assigned" or "Pending", and has the slider "End Trip" (Use Case 2.2). While one is, there is no footer bar and no slider (Use Case 2.7), and the list runs to the bottom of the screen. The heading "Assigned" has the button "Scan orders" (Use Case 9).

| On the card | Shows |
|---|---|
| Pin | At the left, a location pin with an arrow in it: red with the arrow pointing down on a "Drop", green with the arrow pointing up on a "Pickup" (Terms). On an order the System flags as needing cold-chain protection, a small snowflake sits on the pin |
| Order ID | The text "Order #{Order ID}", for example "Order #10248163", so that the driver can match the card to the box in hand |
| Line | Under the order ID, one line of text: the type, "Cold" and the payment mode, each after a bullet "•", for example "Drop • Cold • COD" or "Pickup • Prepaid". "Cold" shows only on an order the System flags as needing cold-chain protection. The type is "Drop" or "Pickup" (Terms), and the payment mode "COD" or "Prepaid" |
| Amount | The order's value in rupees, for example "₹1,240", at the top right. It is the same on a COD and a prepaid order |
| Chevron | After the amount, on the card that opens only (What a card does) |
| Address | A grey box with the label "Address" and the address text the System holds for the order, whole. It is the address to deliver to on a drop and the address to pick up from on a pickup |
| Copy | After the trip is started, the address text is one button, at least 48 px tall: a tap anywhere on it copies the address text (Use Case 3.1). A small icon right after the last word of the address shows it, and turns into a tick for 2 seconds. The icon stays with the last word, so it is never alone on a line |
| Navigate | After the trip is started, a round button with a direction arrow, inside the address box, at the right of the address text. It opens Google Maps at the order location (Terms), or at the address text when the order has no location (Use Case 3.4) |
| Call | After the trip is started, a round button with a phone icon and no text, inside the address box, at the right of "Navigate". It calls the Customer's phone number through the app (Use Case 3.1). The driver does not see the number |
| Deliver | After the trip is started, on the card of a "Pending" drop only, the primary button "Deliver", at the bottom of the card, in its right half. It starts the delivery, as a selection on the card does (Use Case 4). The left half is kept free for later initiatives |

**What a card does**

- A card is as tall as what it shows, and the address is shown whole, over as many lines as it needs.
- The driver selects anywhere on the card of a "Pending" drop, except on a button, or selects "Deliver" on it, to start its delivery (Use Case 4). That card has the chevron and "Deliver", and is the only one that opens.
- A card of a "Pickup" does not open and has no chevron and no "Deliver", because the steps for a pickup come with return pickups (Side effects). It keeps "Navigate", the call button and the copy button.
- The card of an "Assigned", a "Rescheduled", a "Cancelled" or a "Delivered" order is shorter: it shows the pin, the order ID, the line, the amount and the address as text, has no button, and does not open. The steps for a "Rescheduled" order are in Delivery Reschedule Flow.
- Before the trip is started no card has "Navigate", the call button, the copy button or "Deliver": the address is text. They show when the trip is started (Use Case 2.1). A selection on the card of a "Pending" order shows the toast of Use Case 2.6. A card in "Assigned" does nothing.
- When an order screen or the scan screen closes, the trip screen shows at the place in its list where the driver left it.

The status is the heading of the section the card is in, with these meanings:

| Status | The order has it when | Set by |
|---|---|---|
| Assigned | An ops user has assigned a "Drop" to the driver and the driver has not scanned it (Use Case 9) | System Assisted Driver Allocation |
| Pending | The driver has scanned it, or it is a "Pickup" an ops user has assigned, and the driver has not delivered it | Use Case 9, and System Assisted Driver Allocation for a "Pickup" |
| Rescheduled | Its delivery was moved to another day | Delivery Reschedule Flow |
| Cancelled | The Customer cancelled it (Order Intake PRD, Use Case 2.9) | Order Intake |
| Delivered | The driver has marked it delivered (Use Case 4) | This PRD |

**Where an order stays**

- Every order stays on the trip screen, in the section of its status, until the trip ends, except an order that moves to another driver (Use Case 1.3) and an "Assigned" order the Customer cancels (Use Case 1.7).
- An order that changes status moves to the section of its new status, at its place in the scan sequence. A closed section stays closed: its count changes, and its cards show when the driver opens it.

#### Use Case 1.1: Happy Case — the trip opens on the driver's app when an ops user assigns it

**Step 1:** An ops user scans the orders one by one in the portal. When all are scanned, the ops user selects "Assign Driver" for the driver.

**Step 2:** System creates the trip with all the scanned orders and gives it a Trip ID. It sets the status of each "Drop" to "Assigned" and of each "Pickup" to "Pending". The trip is not started.

**Step 3:** System updates the driver's app as soon as the ops user selects "Assign Driver". The app shows the splash "Trip assigned" (Use Case 8) and then the trip screen, whichever screen the driver was on.

**Step 4:** The trip screen shows "Trip #{Trip ID}" in the header, one card for each order as in the first table above, the drops in the section "Assigned" and the pickups, if any, in "Pending". The footer bar has the button "Scan orders" while a drop is "Assigned", and the slider "Start Trip" otherwise (Use Cases 2 and 9).

**Step 5:** Until the trip ends, whenever the driver opens the app or logs in, on any phone, the app opens on the trip screen. It shows no splash, except the first time a phone shows the trip (Use Case 8.3).

Result: the driver is on the trip screen with every order of the trip, and stays there.

#### Use Case 1.2: Edge Case — an order is added to the trip

**Step 1:** An ops user adds an order to the driver's trip: by scanning it and selecting "Assign Driver" for the driver, or by moving it from another driver (Manual Trip Replanning).

**Step 2:** System adds the order to the driver's trip. The trip keeps its Trip ID, and stays started or not started. The order keeps its status, except that a "Drop" that is new, or moved from another driver while "Assigned" or "Pending", is "Assigned": the driver has to scan it (Use Case 9). A new "Pickup" is "Pending".

**Step 3:** System updates the driver's app as soon as the ops user acts. The order shows as a new card at the bottom of the section of its status, and a toast shows "Order {Order ID} was added to your trip." The trip is not started again. A card in "Assigned" cannot be opened until the driver scans it (Use Case 9.8). A card in "Pending" can be opened on a started trip, and not before (Use Case 2.6).

**Step 4:** A driver who is on an order screen or on the scan screen stays there. The toast shows there.

**Step 5:** A driver who has no trip gets a new trip, as in Use Case 1.1.

#### Use Case 1.3: Edge Case — an order moves to another driver

**Step 1:** An ops user moves one or more orders from the driver's trip to another driver (Manual Trip Replanning). Only an order that is not "Delivered" or "Cancelled" can be moved.

**Step 2:** System updates the driver's app as soon as the ops user acts. It removes the card of each moved order from the trip screen.

**Step 3:** A toast shows:

| When | Message |
|---|---|
| One order moved | "Order {Order ID} was moved to another driver." |
| More than one order moved | "{Number} orders were moved to another driver." |

**Step 4:** A driver who is on an order screen of another order stays there. The toast shows there, and the moved cards are gone when the driver goes back to the trip screen. A driver who is on the scan screen stays there, and the rows of the moved orders leave its list (Use Case 9.6).

**Step 5:** The trip keeps its Trip ID and stays started or not started. The orders left on it do not change. On a started trip, tracking goes on (Use Case 6).

**Step 6:** A proof the driver saved for a moved order stays recorded against the order and the driver's trip. It does not count for the driver the order moves to: that driver starts from scratch, with a proof of delivery of their own (Use Case 4).

**Step 7:** The driver the order moves to gets it as in Use Case 1.2.

Result: the order is on one driver's trip only.

#### Use Case 1.4: Edge Case — the driver is on a moved order's screen

**Step 1:** An ops user moves an order to another driver while the driver is on an order screen of that order (Use Case 4).

**Step 2:** System updates the driver's app as soon as the ops user acts. The app closes the order screen and shows the trip screen with the toast of Use Case 1.3, Step 3. The card is gone.

**Step 3:** Whatever the driver was doing on the order and the System has not saved is dropped: a photograph taken and not yet confirmed, for example. A proof the System saved before the move stays recorded against the order and the driver's trip.

**Step 4:** The driver the order moves to, the new driver, gets the order as in Use Case 1.2. The new driver starts the order from scratch, whatever the first driver had done: the new driver selects the card, takes a photograph and confirms it (Use Case 4.1). A proof the first driver saved does not count for the new driver.

Result: the driver is on the trip screen without the order, and the new driver delivers it from the first step.

#### Use Case 1.5: Edge Case — the driver acts on an order that has already moved

**Step 1:** The card of a moved order is still on the driver's screen because the app has not received the move yet: the ops user and the driver acted at the same moment, or the app had no connection when the ops user acted. Driver selects the card, or selects "Confirm" on its review screen.

**Step 2:** System refuses the selection when it receives it. It saves nothing, so a proof or a delivery is not recorded for an order that is not on the driver's trip.

**Step 3:** System removes the card and shows the trip screen with the toast "Order {Order ID} was moved to another driver."

**Step 4:** When the driver's confirmation of the proof of delivery reached the System before the move, the order is "Delivered" and stays on the trip (Use Case 4.1). Whichever reaches the System first stands.

#### Use Case 1.6: Edge Case — the last order moves off the trip

**Step 1:** An ops user moves orders to another driver (Manual Trip Replanning), and no order is left on the driver's trip. Moving the whole trip is this case. It cannot happen when an order on the trip is "Delivered" or "Cancelled", because those orders stay on the trip.

**Step 2:** System ends the trip as soon as the ops user acts: it is no longer the driver's trip. When the trip was started, tracking stops (Use Case 6).

**Step 3:** System updates the driver's app as soon as the ops user acts. Whichever screen the driver is on, the trip screen, the scan screen, an order screen or the GPS screen, the app closes it and opens the home screen with the toast "Your trip was moved to another driver." Whatever the System has not saved is dropped, as in Use Case 1.4.

**Step 4:** The driver can go off duty, log out or open the trip history from the home screen. When an ops user assigns the driver a new trip, the app opens it as in Use Case 1.1.

**Step 5:** The driver the orders move to gets them as in Use Case 1.2.

Result: the trip has ended, the driver is on the home screen, and every order is on the new driver's trip.

#### Use Case 1.7: Edge Case — the Customer cancels an order on the trip

**Step 1:** The Customer cancels an order on the driver's trip (Order Intake PRD, Use Case 2.9, row I2). An order that is "Assigned" leaves the trip (Steps 6 and 7). Steps 2 to 5 are for any other order, which stays on the trip with the driver.

**Step 2:** System updates the driver's app as soon as the cancellation is recorded. The card moves to the section "Cancelled". A toast shows "Order {Order ID} was cancelled."

**Step 3:** The card of a cancelled order is shorter and does not open (Use Case 1). A driver who is on an order screen of that order sees it close and the trip screen show, with the card in the section "Cancelled". The recipient and the photograph are dropped, and nothing in progress is saved. A proof the System already saved stays recorded against the order.

**Step 4:** A selection on the order that reaches the System after the cancellation saves nothing. System shows the trip screen, with the card in the section "Cancelled", and the toast "Order {Order ID} was cancelled."

**Step 5:** What the driver does with the parcel is in Delivery Failed & RTO Management.

**Step 6:** An order that is "Assigned" leaves the trip. System updates the driver's app as soon as the cancellation is recorded: the card goes, and a toast shows "Order {Order ID} was cancelled." It does not move to the section "Cancelled", and it does not show in the trip history (Use Case 7). A scan of it says that it is not on the trip (Use Case 9.2), and a driver on the scan screen sees its row leave the list (Use Case 9.6).

**Step 7:** When it was the last order on the trip, the trip ends as in Use Case 1.6, Steps 2 and 4. Whichever screen the driver is on, the app opens the home screen with the toast "All orders of your trip were cancelled."

### Use Case 2: Start and end the trip

Who: a logged-in driver with a trip.

The footer bar of the trip screen has the slider (Use Case 1). It reads "Start Trip" while the trip is not started, and "End Trip" once it is started and no order is "Assigned" or "Pending": until then a started trip has no slider (Use Case 2.7). While an order is "Assigned" on a trip that is not started, the button "Scan orders" takes the place of "Start Trip" (Use Case 9). Until the trip is started no card opens, and no card has "Navigate", the call button, the copy button or "Deliver" (Use Case 2.6).

#### Use Case 2.1: Happy Case — the driver starts the trip

**Step 1:** Driver is on the trip screen. The trip is not started, no order on it is "Assigned", and the slider "Start Trip" is in the footer bar.

**Step 2:** Driver slides "Start Trip" to its end.

**Step 3:** System sets the trip to started and records the time and the driver's position as the start. It starts tracking the driver (Use Case 6).

**Step 4:** The card of a "Pending" drop can now be selected to start its delivery (Use Case 4), and the cards of "Pending" orders show "Navigate", the call button and the address as the copy button, and the cards of "Pending" drops show "Deliver". The footer bar goes: every order is "Pending", and the slider "End Trip" comes when none is (Use Case 2.2).

Result: the trip is started. It stays started until it ends (Use Cases 2.2 and 1.6).

#### Use Case 2.2: Happy Case — the driver ends the trip

**Step 1:** Driver is on the trip screen of a started trip. No order on it is "Assigned" or "Pending": neither section shows. The footer bar has the slider "End Trip".

**Step 2:** Driver slides "End Trip" to its end.

**Step 3:** System ends the trip and records the time and the driver's position as the end. It is no longer the driver's trip. Tracking stops (Use Case 6).

**Step 4:** System shows the splash "Trip ended" (Use Case 8) and then the home screen.

Result: the trip has ended. The driver can go off duty, log out or open the trip history, and gets the next trip when an ops user assigns one (Use Case 1.1).

#### Use Case 2.3: Edge Case — the slide does not reach its end

**Step 1:** Driver slides "Start Trip" or "End Trip", and the slide stops before its end.

**Step 2:** The slider returns to its start. Nothing is recorded and no message shows.

#### Use Case 2.4: Edge Case — the trip cannot be started

**Step 1:** Driver slides "Start Trip" to its end, and the trip cannot be started.

**Step 2:** The slider returns to its start, the trip stays not started, and a toast shows:

| When | Message |
|---|---|
| The app has no internet connection | "Trip Not Started. Check internet connection & try again." |
| GPS is off | "Trip Not Started. Enable GPS location access." |
| The phone cannot read its position though GPS is on | "Trip Not Started. Can't read your location. Try again." |
| An order on the trip is "Assigned", and the screen did not show it | "Trip Not Started. Scan the assigned orders first." |

**Step 3:** Driver slides "Start Trip" again.

#### Use Case 2.5: Edge Case — the System does not respond to the start

**Step 1:** Driver slides "Start Trip" to its end. The app has a connection and has read the position, but the System does not respond (Terms).

**Step 2:** The app starts the trip on the phone. It sets the trip to started, takes the time and the position as the start, and shows the started trip as in Use Case 2.1, Step 4. No message shows, and nothing blocks the driver: the driver opens orders and delivers them as on any started trip.

**Step 3:** The app sends the start, then each action the driver takes after it, in that order, and tries again until the System answers (Terms).

**Step 4:** When the System answers, it sets the trip to started and records the start with the time and the position the app took.

**Step 5:** A position the phone cannot send while the System does not respond is missing (Use Case 6.2).

Result: the driver starts the trip and works it while the System does not respond. "End Trip" is the one action that waits for the System (Use Case 2.7).

#### Use Case 2.6: Edge Case — the driver selects an order's card before the trip is started

**Step 1:** The trip is not started, and no card has "Navigate", the call button, the copy button or "Deliver". Driver selects the card of a "Pending" order, anywhere on it.

**Step 2:** The recipient sheet does not open. A toast shows "Start trip first".

#### Use Case 2.7: Edge Case — the trip cannot be ended

**Step 1:** Driver slides "End Trip" to its end, and the trip cannot be ended.

**Step 2:** The slider returns to its start, the trip stays started, and a toast shows:

| When | Message |
|---|---|
| An order on the trip is "Assigned", and the screen did not show it | "Trip Not Ended. Scan the assigned orders first." |
| An order on the trip is "Pending", and the screen did not show it | "Trip Not Ended. Complete the pending orders first." |
| The app has no internet connection | "Trip Not Ended. Check internet connection & try again." |
| The phone cannot read its position though GPS is on | "Trip Not Ended. Can't read your location. Try again." |
| The System does not respond | "Trip Not Ended. Try again." |

**Step 3:** While the screen shows an "Assigned" or "Pending" order there is no slider "End Trip", so the driver cannot slide it. The System checks again when it receives the end, and refuses it when it holds an "Assigned" or "Pending" order the screen did not show, for example one an ops user added at the same moment (Use Case 1.2). The app then shows the trip screen with the new card, without the footer bar, and the toast.

**Step 4:** Before it sends the end, the app sends the actions it kept (Terms). The end goes with the time and the position the app read when the driver slid. The trip ends only when the System has answered the end: "End Trip" is never kept on the phone.

**Step 5:** The driver scans the assigned orders (Use Case 9) and delivers the pending ones (Use Case 4), or an ops user moves them (Use Case 1.3). The slider "End Trip" then shows, and the driver slides it.

**Note:** If the driver does not end the trip, what happens to the open orders, if any, and to the trip is defined in System Assisted Driver Allocation.

#### Use Case 2.8: Edge Case — the screen is out of date

**Step 1:** Driver slides "Start Trip" but the System already holds the trip as started: an earlier start reached the System after the screen showed not started, or the driver slid twice.

**Step 2:** System changes nothing, keeps the first start and shows the toast "Trip Already Started." The screen then shows the started trip (Use Case 2.1, Step 4).

### Use Case 3: Act on an order from its card

Who: a logged-in driver on a started trip.

There is no order page. The buttons of an order are on its card (Use Case 1), on the trip screen. After the trip is started, a card of a "Pending" order has them. A card of an "Assigned", of a "Rescheduled", of a "Cancelled" or of a "Delivered" order has none, and before the trip is started no card has them.

| Button | Where on the card | What it does |
|---|---|---|
| Navigate | A round button inside the address box, at the right of the address text | Opens Google Maps at the order location (Terms), or at the address text when the order has no location (Use Case 3.4) |
| Copy | The address text, anywhere on it | Copies the whole address text to the phone's clipboard. The icon after the last word turns into a tick for 2 seconds |
| Call | A round button with a phone icon and no text, inside the address box, at the right of "Navigate" | Calls the Customer's phone number through the app. The driver does not see the number |

Before the trip is started the three do not show (Use Case 2.6). The primary button "Deliver" is not one of them: it starts the delivery (Use Case 4).

#### Use Case 3.1: Happy Case — the driver navigates, copies the address and calls

**Step 1:** Driver is on the trip screen of a started trip and selects "Navigate" on a card. The app opens Google Maps with the order location as the destination. When the order has none, Use Case 3.4 applies.

**Step 2:** Driver selects the address text on a card. System copies the whole address text to the phone's clipboard, and the icon after its last word turns into a tick for 2 seconds. No toast shows. The driver can paste the address in Google Maps, or any other app, to navigate.

**Step 3:** Driver selects the call button on a card. System calls the Customer's phone number through the app. The driver does not see the number.

Result: the driver is on the trip screen, as before. Nothing opens the recipient sheet: only a selection on the card outside the buttons, or "Deliver", does (Use Case 4).

#### Use Case 3.2: Edge Case — the map, the copy or the call does not work

**Step 1:** Driver selects "Navigate", the address text or the call button, and it cannot be done.

**Step 2:** System shows a toast, and nothing else changes:

| When | Message |
|---|---|
| Google Maps does not open | "We couldn't open the map. Try again." |
| The address cannot be copied | "We couldn't copy the address. Try again." |
| The call cannot be placed | "We couldn't place the call. Try again." |

**Step 3:** Driver selects "Navigate", the address text or the call button again.

#### Use Case 3.3: Edge Case — the Customer's address or phone number changes after the order is assigned

**Step 1:** The Customer's address or phone number changes after the order is assigned to the driver.

**Step 2:** System updates the driver's app as soon as the change is recorded, wherever the driver is in the app. The app shows the Customer's current details for that order: the card shows them at once. "Navigate", the address text and the call button use them. When the address changed, the System gets the order location of the new address as in Use Case 3.4, and the app opens Google Maps at that one.

#### Use Case 3.4: Edge Case — the order has no latitude and longitude

When the System holds a latitude and longitude for an order's address, it gives them to the app with the order as they are, and does not call Google. This case is for an address with none.

**Step 1:** An order joins the driver's trip (Use Case 1.1 or 1.2), and the System holds no latitude and longitude for its address.

**Step 2:** System sends the address text to Google's Geocoding API.

**Step 3:** When Google returns a location, System uses the latitude and longitude of the first result, whatever its accuracy, and gives them to the app with the order. The app treats them as it treats a latitude and longitude the System held.

**Step 4:** When Google returns no location, or does not answer, System gives the app no latitude and longitude. The order has no location. "Navigate" then opens Google Maps with the address text as the destination.

### Use Case 4: Deliver an order with proof

Who: a logged-in driver on the trip screen of a started trip, on the card of a "Drop" order with the status "Pending". It applies to COD and prepaid orders alike. Collecting payment is not in this PRD.

**Which orders can be delivered**

- An order that is not "Pending" has no proof of attempt, no proof of delivery and no way to be marked delivered. Its card does not open the recipient sheet.
- This holds for a "Rescheduled", a "Cancelled" and a "Delivered" order, and for any status another initiative adds.
- A "Pickup" order's card does not open the recipient sheet either (Use Case 1).

**How the driver delivers**

- The driver selects anywhere on the card of a "Pending" drop, except on a button, or selects "Deliver" on it. The recipient sheet opens.
- The driver chooses who is receiving the order, may type a note, and selects "Continue". The camera screen opens.
- The driver takes a photograph with the camera, or chooses one from the phone's gallery (The gallery, below), and confirms it. That photograph is the proof of delivery.
- When the driver confirms, the order is "Delivered": there is no other step.
- A delivery that cannot be made is not here: the proof of attempt is captured in the same way when the order is rescheduled (Delivery Reschedule Flow).

| The order has | The card | What the driver does | What the System saves |
|---|---|---|---|
| The status "Pending" and the type "Drop" | Opens the recipient sheet when selected | Selects the card, says who is receiving the order, takes or chooses a photograph, confirms it | The photograph, the recipient and its note, the driver's position and the time, as the proof of delivery, and the status "Delivered". The position and the time are the delivery position and time |
| A status other than "Pending", or the type "Pickup" | Does not open the recipient sheet | None | None |

**The recipient sheet**

- The recipient sheet is a bottom sheet over the trip screen, with the page dimmed behind it. It opens as soon as the driver selects the card of a "Pending" drop, or "Deliver" on it (Use Case 4.5 applies first).
- It has the title "Who is receiving the order?" and a close icon.
- It has six pills, one chosen at a time: "Customer", "Family", "Security", "Neighbour", "Left at door" and "Other". None is chosen when it opens.
- Under the pills is a text field of two lines, "Note (optional)", with the hint "Name, or where you left it". It is empty when the sheet opens, is optional, takes at most 60 characters, and is the same for every pill.
- The button "Continue" is at the bottom, and is disabled until a pill is chosen. It opens the camera screen.
- The driver closes the sheet with the close icon, by tapping outside it, or by swiping it down (Use Case 4.3).
- The recipient is what the driver says. The app does not check it.
- "Retake" and the gallery keep the recipient and the note.
- A proof of attempt (Delivery Reschedule Flow) has no recipient.

**The camera screen and the review screen**

- The camera screen has a header with a back arrow, the title "Capture proof of delivery" and "Order #{Order ID} · {Recipient}" under it, for example "Order #10248163 · Security".
- Under the header is the camera's view, with a frame of four corners in it and the line "Keep the package and delivery spot in the frame" under the frame.
- A round button at the bottom takes the photograph. To its left is a button with a photo icon and the word "Gallery" under it, which opens the phone's gallery (Use Case 4.10).
- When the camera cannot be used, the camera's view is replaced by the state "Camera is off": the words "Camera is off", the line "Choose a photo from your gallery, or turn on the camera to take one.", the primary button "Choose from gallery" and the secondary button "Turn on camera" (Use Case 4.4). The header stays.
- The review screen has the same header, with the title "Proof of delivery", then the photograph and the buttons "Confirm" and "Retake". A gallery photograph has the tag "From gallery" above it.
- "Retake" returns to the camera screen, where the camera and the gallery are both offered.

**The gallery**

- The gallery is the phone's own photo picker. It needs no permission from the driver, and the driver chooses one photograph at a time.
- A gallery photograph is a proof like one taken with the camera: the same review screen, the same "Confirm", and the position and the time read at "Confirm". They are not the position and the time of the photograph.

**A proof and its trip**

- A proof counts for an order only on the trip it was captured on.
- An order that moves to another driver starts from scratch on the new trip (Use Case 1.3, Step 6).
- The System keeps nothing from a photograph the driver does not confirm.

#### Use Case 4.1: Happy Case — the driver delivers an order

**Step 1:** Driver is on the trip screen of a started trip, with the card of a "Pending" drop.

**Step 2:** Driver selects "Deliver" on the card, or the card anywhere on it except a button.

**Step 3:** System opens the recipient sheet over the trip screen.

**Step 4:** Driver chooses who is receiving the order, may type a note, and selects "Continue".

**Step 5:** System opens the camera screen. When the app does not have the camera permission, Use Case 4.4 applies first.

**Step 6:** Driver takes the photograph. Or the driver selects "Gallery" and chooses a photograph (Use Case 4.10).

**Step 7:** System shows the photograph with the buttons "Confirm" and "Retake". This is the review screen.

**Step 8:** Driver selects "Confirm".

**Step 9:** The app reads the driver's position and sends the photograph, the recipient and its note to the System.

**Step 10:** System checks that the order is still on the driver's trip and is not cancelled (Use Cases 1.5 and 1.7). It saves the photograph, the recipient and its note as the order's proof of delivery and sets the order's status to "Delivered". The position and the time are the delivery position and time. System also records the position, with the time, as a position of the trip (Use Case 6.1).

**Step 11:** System shows the splash "Order delivered" with "Order #{Order ID}" (Use Case 8) and then the trip screen, at the place in its list where the driver left it. The order's card has moved to the section "Delivered". No toast shows.

Result: the order is delivered, with one proof of delivery (photograph, recipient, position, time) that is also the delivery position and time.

#### Use Case 4.2: Edge Case — the driver retakes the photograph

**Step 1:** Driver is on the review screen and selects "Retake".

**Step 2:** System drops the photograph and opens the camera screen again. Nothing is sent.

**Step 3:** Driver takes another photograph, or chooses another from the gallery (Use Case 4.10), and the flow goes on from Use Case 4.1, Step 7. The driver can retake as often as needed. After "Confirm" the photograph cannot be retaken.

#### Use Case 4.3: Edge Case — the driver leaves without confirming

**Step 1:** Driver is on an order screen and leaves it before selecting "Confirm". On the sheet the driver selects the close icon, taps outside it or swipes it down; on the camera or the review screen the driver selects the back arrow; anywhere the driver uses the phone's back action or closes the app.

**Step 2:** System drops the recipient and the photograph. Nothing is sent or saved, and the order stays "Pending".

**Step 3:** System shows the trip screen, at the place in its list where the driver left it. When the driver closed the app, the app opens on the trip screen the next time (Use Case 1.1, Step 5).

#### Use Case 4.4: Edge Case — the camera cannot be used

**Step 1:** Driver selects "Continue" on the recipient sheet of a "Pending" drop, and the app does not have the camera permission.

**Step 2:** The app asks the phone for the camera permission. The phone shows its own prompt, and the app gives it the reason "To take the photograph that proves the delivery." to show.

**Step 3:** When the driver allows it, the flow goes on from Use Case 4.1, Step 5: the camera opens.

**Step 4:** When the driver does not allow it, the camera screen opens in the state "Camera is off" (The camera screen and the review screen, above). The order stays "Pending".

**Step 5:** The screen opens in the same state, without the prompt, when the phone does not show its prompt (the driver chose not to be asked again, or turned the camera off in the phone's settings), and when the app has the permission but the camera does not open or cannot take the photograph.

**Step 6:** In the state "Camera is off" the driver selects "Choose from gallery", and the flow goes on from Use Case 4.10. Or the driver selects "Turn on camera": the app asks the phone for the permission again (Step 2), and when the phone does not show its prompt, the app opens the phone's settings for the app. When the driver comes back with the camera allowed, the screen shows the camera.

**Step 7:** A driver who has no photograph to give selects the back arrow. The trip screen shows and the order stays "Pending" (Use Case 4.3).

#### Use Case 4.5: Edge Case — there is no internet connection

**Step 1:** The app has no internet connection when the driver selects the card of a "Pending" drop, or "Deliver" on it.

**Step 2:** The recipient sheet does not open, the order stays "Pending", and a toast shows "Order Not Delivered. Check internet connection & try again."

**Step 3:** The connection can be lost after the driver took the photograph. Driver selects "Confirm", and the app cannot send. The review screen stays with the photograph, and the same toast shows. Driver selects "Confirm" again when the app has a connection. The photograph is not taken again.

#### Use Case 4.6: Edge Case — the position cannot be read

**Step 1:** Driver selects "Confirm", and the phone cannot read its position though GPS is on.

**Step 2:** Nothing is sent. The review screen stays with the photograph, and a toast shows "Order Not Delivered. Try again."

**Step 3:** Driver selects "Confirm" again. When GPS is off, Use Case 5 applies instead.

#### Use Case 4.7: Edge Case — the System does not respond

**Step 1:** Driver selects "Confirm". The app has a connection and has read the position, but the System does not respond (Terms).

**Step 2:** The app keeps the photograph, the recipient and its note, the position and the time on the phone, and shows the splash "Order delivered" and then the trip screen with the order's card in the section "Delivered", as if the System had saved it. The splash of Use Case 4.1 shows, and no other message.

**Step 3:** The app sends them to the System, in order with the driver's other actions, until the System answers (Terms). The System then saves the proof of delivery and sets the order to "Delivered", with the position and the time the app took.

**Step 4:** When the System refuses it, because the order moved or was cancelled in the meantime, the app drops it and shows what the System holds (Use Cases 1.5 and 1.7).

#### Use Case 4.8: Edge Case — the order moves or is cancelled while the driver is on an order screen

**Step 1:** An ops user moves the order, or the Customer cancels it, while the driver is on an order screen of it, and the app receives it.

**Step 2:** The order screen closes at once, the recipient and the photograph are dropped, and nothing is saved. When the order moved, the driver sees the trip screen without the card and the toast of Use Case 1.3. When it was cancelled, the driver sees the trip screen, with the card in the section "Cancelled", and the toast of Use Case 1.7.

**Step 3:** When the app has not received the move or the cancellation, Use Cases 1.5 and 1.7 apply: the System refuses the confirmation when it receives it.

#### Use Case 4.9: Edge Case — the order is already delivered

**Step 1:** Driver selects "Confirm" but the System already holds the order as "Delivered": an earlier confirmation reached the System after the screen showed the order as "Pending".

**Step 2:** System changes nothing, keeps the first proof of delivery, delivery position and time, and shows the trip screen with the toast "This order is already delivered."

#### Use Case 4.10: Edge Case — the driver chooses a photograph from the gallery

**Step 1:** Driver is on the camera screen and selects "Gallery", or is in the state "Camera is off" and selects "Choose from gallery" (Use Case 4.4).

**Step 2:** The app opens the phone's own photo picker. It asks the driver for no permission. The driver chooses one photograph.

**Step 3:** The app shows the photograph on the review screen, with the tag "From gallery" above it and the buttons "Confirm" and "Retake".

**Step 4:** The flow goes on from Use Case 4.1, Step 8.

**Step 5:** When the driver closes the picker without choosing a photograph, the app returns to the camera screen. No message shows.

Result: the order is delivered with a proof from the gallery.

### Use Case 5: Keep the GPS on

Who: a logged-in driver with a trip. GPS access is mandatory: without it the driver cannot open the trip screen. The home screen does not need GPS. GPS is on only when the app has the location permission and the phone's location is on (Terms). A new app does not have the permission, so the first time the app opens the trip screen, Use Case 5.2 applies.

#### Use Case 5.1: Happy Case — GPS is on

**Step 1:** The app opens the trip screen (Use Case 1.1), with GPS on.

**Step 2:** System shows the screen. Nothing about GPS shows.

#### Use Case 5.2: Edge Case — GPS is off, and the driver turns it on

Two things can be missing. The app asks the phone for each one, and the driver answers in the phone's own prompt, not in the phone's settings.

| What is missing | What the phone's prompt asks the driver |
|---|---|
| The location permission. A new app does not have it, so this comes first | To allow the app to use the location. The app gives the reason "To follow your trip and the delivery of its orders." |
| The phone's location is off | To turn the phone's location on |

**Step 1:** Driver opens the trip screen, and GPS is off. The same happens when GPS goes off while the driver is on the trip screen, the scan screen or an order screen.

**Step 2:** System shows the GPS screen in place of the screen. It has the heading "GPS is off", the line "Turn on GPS to see your trip and orders." and the button "Turn On GPS". It has no back arrow, and the phone's back action does nothing on it. The driver cannot open the trip screen.

**Step 3:** At once, the app asks the phone for what is missing, as in the table. The phone shows its prompt. No message shows.

**Step 4:** Driver allows it in the prompt. When something else is missing, the app asks for it the same way (Step 3).

**Step 5:** When nothing is missing, GPS is on. System shows the screen the driver was on. When that was an order screen, it shows the trip screen, and a recipient or a photograph the driver had chosen or taken and not confirmed is dropped, with nothing saved. A proof the System already saved stays. When the order moved to another driver meanwhile, System shows the trip screen (Use Case 1.3).

#### Use Case 5.3: Edge Case — the driver does not allow it

**Step 1:** The phone shows its prompt (Use Case 5.2, Step 3), and the driver does not allow it.

**Step 2:** The GPS screen stays. No message shows.

**Step 3:** Driver selects "Turn On GPS". The app asks the phone again for what is still missing.

**Step 4:** The app asks every time the GPS screen shows and every time the driver selects "Turn On GPS", until the driver allows it. The driver cannot open the trip screen until then.

#### Use Case 5.4: Edge Case — the phone does not show the prompt

**Step 1:** The app asks, and the phone shows no prompt. This happens when the driver chose not to be asked again for the permission, when the driver turned the permission off in the phone's settings, and when the phone cannot show the prompt to turn its location on. Asking again changes nothing.

**Step 2:** The GPS screen changes: the line is "Turn on GPS in your phone's settings." and the button is "Open Settings".

**Step 3:** Driver selects "Open Settings". System opens the phone's settings for what is missing.

**Step 4:** Driver turns it on and returns to the app. When nothing is missing, GPS is on, and the flow goes on from Use Case 5.2, Step 5.

#### Use Case 5.5: Edge Case — the driver turns GPS off while the app is in the background

**Step 1:** The driver turns the phone's location off, or takes the location permission back, while the app is in the background. The driver can do this from the phone at any time, and the app cannot prevent it.

**Step 2:** The app is active (Terms), so it sees this at once. The phone sends no position while GPS is off (Use Case 6.2). The notification changes to "GPS is off. Turn on GPS to continue your trip."

**Step 3:** Driver selects the notification, or opens the app. The app opens on the trip screen and Use Case 5.2 applies.

### Use Case 6: Track the driver

Who: System. Applies from the start of the trip (Use Case 2) until it ends.

#### Use Case 6.1: Happy Case — the System follows the driver

**Step 1:** Driver starts the trip (Use Case 2.1). The position the System records there is the first.

**Step 2:** While the trip is started, the driver is logged in and GPS is on, the phone sends the driver's position to the System every 5 seconds. It does so when the app is on screen and when it is not, because the app stays active (Terms).

**Step 3:** System records each of these positions with the time it receives it. It holds the latest position as the driver's current position.

**Step 4:** System also records the driver's position, with the time the app took it, at three moments: when the trip starts (Use Case 2.1), each time the driver confirms an order's photograph and the System saves the proof (Use Case 4.1), and when the trip ends (Use Case 2.2). These are positions of the trip like the others.

Result: for a started trip, the System holds the positions the app sent, one every 5 seconds, and the driver's current position. It does not calculate a distance from them. The portal does not show them in this PRD (Side effects).

#### Use Case 6.2: Edge Case — positions are missing

**Step 1:** The phone sends no position: GPS is off, the app cannot reach the System, or the driver is logged out, for example by logging in on another phone.

**Step 2:** System records no position for that time and estimates none. The trip stays started.

### Use Case 7: See the trip history

Who: a logged-in driver of type Last mile or Both, on the home screen, on duty or off duty. The driver has no trip then: while a driver has a trip, the driver cannot reach the home screen (Use Case 1), so the trip history cannot be opened during a trip. The trip history belongs to the driver, so any phone the driver logs in on shows the same trips.

**The home screen**

- The title "Welcome Rider" sits under the header, above the card "Trip History", in the title row the other screens use. It has no back arrow, and it is not a button.
- The card "Trip History" has a clock icon in a light blue disc, the title "Trip History", a chevron and, under the title, the line "Last trip: {date}".
- The date is the date the driver started the last trip that has ended, for example "30 Nov 2026". It is the date of the top trip of the trip history. A driver with no trip behind the card sees "No trips yet" in its place.
- The home screen reads the last trip each time it shows, so after a trip ends the date is the date of that trip. When the read fails, the line is left out and no message shows (Use Case 7.6).
- Under the card, in the empty space above the duty slider, the home screen shows the bike in grey and two lines that follow the duty status. On duty: "No trip right now" and "Your next trip opens here by itself." Off duty: "You're off duty" and "Go on duty to get trips."
- The two lines change as soon as the duty status changes (Use Case 7.7). They and the bike are not buttons.

**Opening the trip history**

- The home screen has a card "Trip History" with a chevron.
- With the card on it, the home screen no longer shows the text "You are on duty." or "You are off duty.", which was a placeholder: the label of the swipe control, "Go Off Duty" or "Go On Duty", tells the driver the duty status.
- Selecting the card opens the trip history: the trips the driver has taken, the latest first.
- Selecting a trip opens it: the orders that were on it. It shows no distance.
- Nothing in the trip history can be changed.

| Screen | Title | Shows |
|---|---|---|
| Home screen | "Welcome Rider" (the header and the duty slider are in the Driver Login, Duty Start & End PRD) | The card "Trip History", with the line "Last trip: {date}" and a chevron, and under it the bike and the two lines for the duty status (The home screen, above) |
| Trip history | "Trip History", with a back arrow to the home screen | One card for each trip, with a globe icon at the left and a chevron: "Trip #{Trip ID}", and under it the date the driver started the trip, for example "28 Nov 2026". The whole card opens the trip |
| A trip | "Trip #{Trip ID}", with a back arrow to the trip history | One card for each order on the trip, or the note "All orders of this trip were moved to another driver." when every order was moved (Use Case 7.2) |

**An order's card in a trip**

- It is the shorter card of Use Case 1, with the status added, and read-only.
- It has no button and no chevron and does not open.

| On an order's card in a trip | Shows |
|---|---|
| Order ID | The text "Order #{Order ID}" |
| Amount | The order's value in rupees, at the top right |
| Pin | The pin with the arrow, as on the trip screen (Use Case 1), with the snowflake on a "Cold" order |
| Line | Under the order ID: the status, then the type, "Cold" and the payment mode, each after a bullet, as on the trip screen (Use Case 1), for example "Delivered • Drop • COD". The status is the one the order had when the trip ended: "Delivered", "Rescheduled" or "Cancelled", or a status another initiative adds later |
| Address | The address text the order had when the trip ended, in the grey box with the label "Address" |

| What | Rule |
|---|---|
| Which trips show | Every trip the driver has started and that has ended: the driver ended it with "End Trip" (Use Case 2.2), or an ops user moved every order off it (Use Case 1.6). A trip that ends in another way (Use Case 2.7, Note) shows the same way. A trip that was never started has no start date, and does not show |
| The date | The date of the time recorded as the start of the trip (Use Case 2.1) |
| Which orders show | The orders that were on the trip when it ended. An order an ops user moved to another driver (Use Case 1.3) does not show, wherever it was moved and whatever its status was |
| The order of the orders | In the order they were delivered, the earliest first. An order that was not delivered ("Rescheduled", "Cancelled", or a status another initiative adds) comes after the delivered ones, in scan sequence (Terms). The trip screen is different: it shows the orders in scan sequence (Use Case 1) |
| The order's status | The status the order had when the trip ended. It does not change afterwards: an order rescheduled on this trip and delivered later on another trip still shows "Rescheduled" here |
| The order's amount and address | The amount and the address the order had when the trip ended. They do not change afterwards: an address the Customer changes later (Use Case 3.3) still shows the old one here |
| The order of the trips | The trip started last is at the top |
| A trip every order left | Shows in the trip history like any other trip, with its date. Opened, it shows the note "All orders of this trip were moved to another driver." in place of the orders (Use Case 7.2) |

#### Use Case 7.1: Happy Case — the driver opens the trip history and a trip

**Step 1:** Driver is on the home screen. The title "Welcome Rider" shows under the header, and then the card "Trip History", with the line "Last trip: {date}" and a chevron, and under it the bike and the two lines for the duty status.

**Step 2:** Driver selects the card.

**Step 3:** The app asks the System for the driver's trips.

**Step 4:** System shows the trip history: the title "Trip History", a back arrow, and one card for each trip the driver has started and ended, the latest first. Each card shows "Trip #{Trip ID}", the date the driver started the trip and a chevron.

**Step 5:** Driver selects a trip, anywhere on its card.

**Step 6:** The app asks the System for the trip. System shows it: the title "Trip #{Trip ID}", a back arrow, and one card for each order that was on the trip when it ended, in the order they were delivered (the table above). The order cards do not open.

**Step 7:** Driver selects the back arrow. System shows the trip history. The back arrow there shows the home screen.

Result: the driver has seen the date and the orders of a trip taken. Nothing was changed.

#### Use Case 7.2: Edge Case — a trip every order left

**Step 1:** An ops user moved every order off a trip the driver had started, to another driver (Use Case 1.6). The trip ended.

**Step 2:** The trip shows in the trip history like any other: "Trip #{Trip ID}", the date the driver started it and a chevron.

**Step 3:** Driver selects it. System shows the title "Trip #{Trip ID}", a back arrow, and, in place of the orders, the note "All orders of this trip were moved to another driver." No order shows.

**Step 4:** A trip every order left before the driver started it was never started. It has no date, and it does not show (table above).

#### Use Case 7.3: Edge Case — the driver has not taken a trip

**Step 1:** The driver has not started a trip yet, so the System holds no started and ended trip for the driver. The card "Trip History" shows "No trips yet" under its title. Driver selects the card.

**Step 2:** System shows the trip history with the title "Trip History", a back arrow and the line "No trips yet." in place of the cards.

#### Use Case 7.4: Edge Case — the trip history cannot be opened

**Step 1:** Driver selects the card "Trip History", or a trip in the trip history, and the app cannot open it.

**Step 2:** The app stays on the screen the driver was on, the home screen or the trip history, and a toast shows:

| When | Message |
|---|---|
| The app has no internet connection | "Trip History Not Opened. Check internet connection & try again." |
| The System does not respond (Terms) | "Trip History Not Opened. Try again." |

**Step 3:** The app does not keep the selection on the phone, as it does for a delivery (Terms): opening the trip history changes nothing, so there is nothing to send later. Driver selects the card or the trip again.

#### Use Case 7.5: Edge Case — an ops user assigns a trip while the driver is in the trip history

**Step 1:** Driver is on the trip history, or on a trip in it, and an ops user selects "Assign Driver" for the driver (Use Case 1.1).

**Step 2:** System updates the driver's app as soon as the ops user acts. The app opens the trip screen, whichever screen the driver was on, as in Use Case 1.1, Step 3. The trip history closes.

**Step 3:** The driver cannot open the trip history again until the trip ends (Use Case 1). The trip then shows in it, with its date, when the driver has started it.

#### Use Case 7.6: Edge Case — the last trip cannot be read

**Step 1:** The home screen shows, and the app cannot read the driver's last trip: the app has no internet connection, or the System does not respond (Terms).

**Step 2:** The card shows its title and no second line. No toast and no other message shows. The bike and the two lines show as usual.

**Step 3:** The driver can still select the card. Use Case 7.4 applies when the trip history cannot be opened. The app reads the last trip again the next time the home screen shows.

#### Use Case 7.7: Edge Case — the duty status changes

**Step 1:** The driver is on the home screen, on duty, and slides "Go Off Duty" (Driver Login, Duty Start & End PRD).

**Step 2:** The two lines under the card change at once to "You're off duty" and "Go on duty to get trips." The bike stays.

**Step 3:** The driver slides "Go On Duty". The two lines change at once to "No trip right now" and "Your next trip opens here by itself."

### Use Case 8: See a splash at a change of screen

Who: a logged-in driver.

#### Use Case 8.1: Happy Case — the driver sees the three splashes through a trip

**Step 1:** An ops user selects "Assign Driver" for the driver (Use Case 1.1). The app shows the splash "Trip assigned": "New Trip" and the number of orders on the trip, for example "5 orders" ("1 order" for one). After 2.5 seconds the trip screen shows.

**Step 2:** The driver scans the orders (Use Case 9), starts the trip, selects the card of a "Pending" drop, says who is receiving the order, takes the photograph and confirms it (Use Case 4.1). The app shows the splash "Order delivered" with the order's number, and after 2.5 seconds the trip screen with the card in the section "Delivered". No toast shows.

**Step 3:** The driver delivers the other orders the same way and slides "End Trip" (Use Case 2.2). The System ends the trip. The app shows the splash "Trip ended", and after 2.5 seconds the home screen.

Result: the driver has seen one splash for each change of screen: the trip assigned, each order delivered and the trip ended.

#### Use Case 8.2: Edge Case — the driver taps a splash

**Step 1:** A splash shows.

**Step 2:** Driver taps anywhere on it. The splash ends at once and the screen it leads to shows. The tap does nothing else: it selects nothing on that screen.

#### Use Case 8.3: Edge Case — the trip was assigned while the app was closed

**Step 1:** An ops user assigns a trip while the app is closed, the driver is logged out or the phone has no connection.

**Step 2:** The driver opens the app or logs in, and the app gets the trip (Use Case 1.1, Step 5). The app shows the splash "Trip assigned" and then the trip screen, because this phone has not shown the trip before.

**Step 3:** The next time the driver opens the app or logs in on this phone, the app opens on the trip screen with no splash. A phone the driver logs in on later, which has not shown the trip, shows the splash once.

#### Use Case 8.4: Edge Case — a toast or a splash is due while a splash shows

**Step 1:** A splash shows, and a toast is due: for example an ops user adds an order to the trip while the splash "Trip assigned" shows (Use Case 1.2).

**Step 2:** The app updates the screen under the splash at once. The toast waits and shows when the splash ends, for 4 seconds as always. When more than one toast is due, only the last shows (Messages and limits).

**Step 3:** A splash that is due while another shows waits as well, and shows when the first has ended.

### Use Case 9: Scan the orders before the trip starts

Who: a logged-in driver with a trip, on the trip screen. Precondition: an order on the trip is "Assigned".

**The idea**

- Before the trip starts, the driver scans the order barcode on each parcel's AWB, so that the bag holds the parcels of the trip: none missing and none extra.
- The order barcode is the second barcode on the AWB label. It holds the Order ID (Order Intake, AWB Generation & Print PRD, Use Case 3).
- A scan moves its order from "Assigned" to "Pending" at once. No button accepts the orders.
- The trip cannot be started while an order is "Assigned".
- It applies to a "Drop". A "Pickup" has no parcel at the hub, so it is not scanned: it is "Pending" when it is assigned (Side effects).

**The scan screen**

- It has a back arrow, the title "Scan orders" with "Trip #{Trip ID}" under it, the camera with a frame, and the line "Point the camera at the order barcode on the AWB."
- Under the camera it has the counter "{Scanned} of {Total} scanned", for example "37 of 50 scanned", and the list "Left to scan". {Total} is the orders scanned and the orders left.
- The list has one row for each order that is "Assigned": "Order #{Order ID}" and nothing else: no tag, "Cold" included. It scrolls. A scanned order leaves it.
- A row has no marker: every row is in the same state. The screen is built so that a later release can list every order, with a check on a scanned one (Side effects).
- It has no button. After the last scan it closes and the trip screen shows.
- Each scan gives a short vibration.
- The app never opens the scan screen by itself.

**Where the driver opens it**

| The trip | "Scan orders" is |
|---|---|
| Not started | The button in the footer bar, in place of the slider "Start Trip", while an order is "Assigned" |
| Started | A smaller button on the heading "Assigned (n)". The footer bar has no slider "End Trip" while an order is "Assigned" |

#### Use Case 9.1: Happy Case — the driver scans the orders

**Step 1:** Driver is on the trip screen. "Assigned (50)" shows at the top, the trip is not started, and the button "Scan orders" is in the footer bar.

**Step 2:** Driver selects "Scan orders". The scan screen opens with "0 of 50 scanned" and the 50 orders under "Left to scan". Use Case 9.3 applies first when the camera cannot be used.

**Step 3:** Driver points the camera at the order barcode on a parcel's AWB.

**Step 4:** The app finds the order among the "Assigned" orders of the trip, reads the driver's position and sends the scan to the System. A phone that cannot read its position does not stop the scan.

**Step 5:** System sets the order to "Pending" and records the time of the scan, and the driver's position when the app sent one.

**Step 6:** The order's row leaves the list, the counter shows "1 of 50 scanned", and the phone vibrates briefly.

**Step 7:** Driver scans the rest, one after the other. After the last scan the scan screen closes and the trip screen shows: no section "Assigned", the section "Pending (50)", and the slider "Start Trip". No splash and no toast shows.

Result: every drop is "Pending", and the driver can start the trip (Use Case 2.1).

#### Use Case 9.2: Edge Case — a scan that does not count

**Step 1:** Driver scans a barcode, and the order is not an "Assigned" order of the trip.

**Step 2:** Nothing is saved, the camera stays on, and a toast shows:

| When | Message |
|---|---|
| The code is the Order ID of no order on the trip: an order of another trip, or one that left the trip, a cancelled "Assigned" order included | "Order {Order ID} is not on your trip." |
| The code is the Order ID of an order the driver already scanned | "Order {Order ID} is already scanned." |
| The code is the AWB number of an order on the trip | "This is the AWB barcode. Scan the order barcode." |

**Step 3:** The app is given the AWB number of each order of the trip, to tell the two barcodes apart. A code that is the Order ID of no order on the trip also goes to the System as an event, with the code, the time and the position. It changes nothing (Metrics).

#### Use Case 9.3: Edge Case — the camera cannot be used

**Step 1:** Driver selects "Scan orders", and the app does not have the camera permission.

**Step 2:** The app asks the phone for the camera permission. The phone shows its own prompt, and the app gives it the reason "To scan the order barcodes." to show.

**Step 3:** When the driver allows it, the scan screen opens with the camera.

**Step 4:** When the driver does not allow it, the scan screen opens in the state "Camera is off": the icon, the line "Camera is off", the line "Turn on the camera to scan the orders." and the button "Turn on camera". It opens in the same state, without the prompt, when the phone does not show its prompt, and when the app has the permission but the camera does not open.

**Step 5:** Driver selects "Turn on camera": the app asks for the permission again (Step 2), and when the phone does not show its prompt, it opens the phone's settings for the app. When the driver comes back with the camera allowed, the screen shows the camera.

**Step 6:** The scan screen has no gallery: it reads a live barcode. A driver who cannot turn the camera on selects the back arrow, and the orders stay "Assigned".

#### Use Case 9.4: Edge Case — the driver leaves the scan screen

**Step 1:** Driver selects the back arrow, or the phone's back action.

**Step 2:** The trip screen shows. The orders the driver scanned are in "Pending" and the others in "Assigned", and "Scan orders" is where it was (Where the driver opens it). Nothing is lost: each scan was saved when it was made, so closing the app or logging in on another phone changes nothing.

#### Use Case 9.5: Edge Case — there is no internet connection, or the System does not respond

**Step 1:** The app has no internet connection when the driver scans an "Assigned" order.

**Step 2:** The scan is not sent, the camera stays on, and a toast shows "Order Not Scanned. Check internet connection & try again." The driver scans the parcel again when the app has a connection.

**Step 3:** The app has a connection, but the System does not respond (Terms). The app keeps the scan on the phone, moves the order to "Pending" on the phone, and goes on as in Use Case 9.1, Step 6. It sends the scan, in order with the driver's other actions, until the System answers (Terms).

**Step 4:** When the System refuses a kept scan, because the order moved or was cancelled meanwhile, the app drops it and shows what the System holds (Use Cases 1.3 and 1.7).

#### Use Case 9.6: Edge Case — the orders change while the driver scans

**Step 1:** An ops user adds an order to the trip or moves one off it (Use Cases 1.2 and 1.3), or the Customer cancels an "Assigned" order (Use Case 1.7), while the driver is on the scan screen.

**Step 2:** An added "Drop": its row joins the list, {Total} grows, and the toast of Use Case 1.2 shows. A moved or cancelled order: its row leaves the list, {Total} shrinks, and the toast of Use Case 1.3 or 1.7 shows.

**Step 3:** When no order is "Assigned" any more, the scan screen closes and the trip screen shows, as after the last scan.

#### Use Case 9.7: Edge Case — a parcel is not in hand

**Step 1:** The driver cannot find a parcel of the trip, so its order stays "Assigned".

**Step 2:** The trip cannot be started: the slider "Start Trip" does not show.

**Step 3:** An ops user moves the order off the trip (Use Case 1.3). The orders the driver scanned stay "Pending".

**Step 4:** When no order is "Assigned", the slider "Start Trip" shows. No button reports a missing parcel in this release (Open points).

#### Use Case 9.8: Edge Case — an order is added to a started trip

**Step 1:** An ops user adds a "Drop" to a started trip (Use Case 1.2). Its card shows at the bottom of "Assigned", at the top of the screen, with the toast "Order {Order ID} was added to your trip."

**Step 2:** The footer bar goes, if it showed the slider "End Trip", and the heading "Assigned (1)" has the button "Scan orders". Every other card works as before, and the new card cannot be opened.

**Step 3:** When the parcel is in hand, the driver selects "Scan orders" and scans it (Use Case 9.1, Steps 3 to 6). After the last scan the scan screen closes and the heading goes.

**Step 4:** Until then there is no slider "End Trip" (Use Case 2.7). A stale screen that still has it gets the toast "Trip Not Ended. Scan the assigned orders first."

### Side effects

**Not in this PRD**

| What | Where it is, and what stands in the meantime |
|---|---|
| Collecting payment on a COD order | Dynamic QR and COD Reconciliation add it. Until then, confirming a delivery asks for no payment. The card shows the order's value only |
| A delivery that cannot be made now | Delivery Reschedule Flow and Delivery Failed & RTO Management set "Rescheduled" and the other statuses, and decide what the driver does with the parcel (hand it back or report it) before the trip can end. Until then the driver ends the trip once no order is "Assigned" or "Pending" (Use Case 2.2). A rescheduled order gets a proof of attempt, captured like a proof of delivery (Use Case 4) |
| The rest of the home screen | Driver Login, Duty Start & End PRD. This PRD adds the title "Welcome Rider", the card "Trip History" and the bike with its two lines (Use Case 7). That PRD is not changed here |
| Telling the customer who received the order | A later initiative, using the recipient this PRD saves. Handling a dispute is not in this PRD either |
| Return pickups | The card shows "Pickup". The steps on a pickup order are not defined. A pickup has no parcel at the hub, so it is not scanned (Use Case 9): it is "Pending" when it is assigned. Hyperlocal Forward only |
| The handover check | Handover Validation. The driver's scan (Use Case 9) is the driver's acceptance of the orders. Whether it is also the handover of Handover Validation, and whether the ops user's scan before "Assign Driver" stays, are decided in Handover Validation and System Assisted Driver Allocation |
| Listing every order on the scan screen | Later. Use Case 9 is built for it: the app is given every order of the trip with its status, and the System keeps the time of each scan, so a later release can list every order, a scanned one marked with a check, with no change to the System |
| The status names in other PRDs | System Assisted Driver Allocation sets "Pending" at "Assign Driver", and Order Intake (Use Case 2.9) says a cancelled order stays on the trip with the driver. This PRD sets "Assigned" for a drop at "Assign Driver" and "Pending" at the scan, and removes an "Assigned" order the Customer cancels. Those PRDs are not changed here |
| The driver at the address | Geofencing, and the Control Tower signal for a delivery marked far from the address (Order Intake PRD, Use Case 2.6). The position at the delivery is the delivery location that Address Quality Interventions stores against the address |
| Positions in the portal | Recorded (Use Case 6), not shown. No distance is calculated |

**A driver who is held**

| What holds the driver | What the driver sees | It ends when |
|---|---|---|
| An order in "Assigned" or "Pending" | No home screen: no going off duty, logging out or trip history | The driver scans it (Use Case 9) and delivers it (Use Case 4), or an ops user moves it (Use Case 1.3), and the driver ends the trip (Use Case 2.2). Or an ops user moves every order off the trip (Use Case 1.6) |
| The location, or the phone's location, is not allowed | The trip screen cannot be opened. The GPS screen shows and the app asks each time (Use Cases 5.2, 5.3). The trip stays with the driver | The driver allows it, or an ops user moves every order off the trip (Use Case 1.6) |

**What the System keeps and spends**

| What | Rule |
|---|---|
| The proof of delivery | One image for each delivery, kept forever, with the recipient and its note. A photograph the driver does not confirm, or retakes, is not stored. The app does not check what a photograph shows |
| The orders of a trip | Those on it when it ended, with the status, amount, address and, for a delivered order, the delivery time they had then, so the trip history never changes (Use Case 7). No limit and no paging: every trip the driver has taken shows |
| Each scan | The time of the scan, and the driver's position when the app sent one, kept with the order. A code that is the Order ID of no order on the trip is kept as an event with the code, the time and the position (Metrics) |
| An action kept on the phone | Reaches the System late, with the time the driver took it. The portal and the metrics see it late (Terms) |
| Google's Geocoding API | One call for each order that joins a trip with no latitude and longitude, and for each changed address. The cost is not known |

### Open points

| Question | Decides |
|---|---|
| A cash on delivery order handed to "Security" or "Neighbour", or left at the door, has no cash collected, and collecting payment is not in this PRD. Should a "COD" order offer fewer pills, such as only "Customer" and "Family"? | Tejas |
| Should a "Cold" order not offer "Left at door"? | Tejas |
| A medicine order handed to "Security" or "Neighbour": must the customer agree in advance? | Tejas |
| A parcel the driver cannot find: no button reports it, so the driver tells an ops user, who moves the order (Use Case 9.7). Should the row have a button "Not with me" that tells ops by itself? | Tejas |
| A barcode that does not scan, such as a damaged label, stops the driver at the hub. Should an ops user reprint the label (Order Intake), or may the driver type the Order ID? Typing removes the check that the parcel is in hand | Tejas |
| A scan needs a connection, like every action. If a hub has poor signal, should a scan with no connection be kept on the phone as a kept action? | Tejas |
| "Assigned" sits above "Pending", also on a started trip. If an ops user adds many orders mid-trip, the cards to deliver are pushed down. Keep the fixed order? | Tejas |
| Which phones and settings keep the app active in the background? Some phones stop background apps to save battery, and the choice "Only this time" in the location prompt is taken back after a while. Either stops the positions of a started trip. Does the app ask the driver to exempt it from battery saving, and to choose "While using the app" or "Allow all the time"? | Tejas |

## 4. Metrics

| Metric Type | Metric | Definition |
|---|---|---|
| Success | Delivery completion | Orders "Delivered" ÷ orders on trips that have ended, with cancelled orders excluded and an order that moved to another driver counted once, on the trip it is on |
| Success | Tracked trip time | Started-trip minutes in which the System received at least one position from the driver ÷ started-trip minutes |
| Lead | Time for an order to reach the app | Median time from the System adding an order to a trip to the order showing on the driver's app, for orders shown |
| Lead | Time to start the trip | Median time from the System creating a trip to the driver starting it, for trips started |
| Lead | Time to scan the orders | Median time from a trip's first scan to its last, for trips where every "Drop" was scanned |
| Lead | Scans of orders not on the trip | Scans of a code that is the Order ID of no order on the trip ÷ all scans. It counts the extra parcels a driver picks up |
| Lead | Time to deliver an order | Median time from the driver first selecting an order's card on a started trip to the order being "Delivered", for orders delivered |
| Lead | Captures that fail | Selections of "Continue" on the recipient sheet, on a started trip, after which the screen opens in the state "Camera is off" ÷ all such selections |
| Lead | Location prompts not allowed | Times the driver does not allow the location permission or the phone's location ÷ times the app asks the phone for either |
| Check | Deliveries outside the rules | Count of deliveries recorded without a proof of delivery, for an order that was not "Pending", on a trip that was not started, or for an order already "Delivered" |
| Check | Actions on an order that is not the driver's | Count of proofs and deliveries recorded for an order that was not on that driver's trip at that time |
| Check | Actions saved with no position | Count of trip starts, deliveries and trip ends saved with no position |
| Check | Actions kept on the phone | Actions the System received after the app kept them on the phone ÷ all actions the System received |
| Check | Kept actions refused | Kept actions the System refused ÷ kept actions the System received |
| Check | Deliveries by recipient | Orders "Delivered" with each recipient ÷ orders "Delivered" |
| Check | Geocoding lookups | Calls to Google's Geocoding API ÷ orders that joined a trip |
| Check | Orders with no latitude and longitude | Orders that joined a trip and still have no latitude and longitude after Google's lookup ÷ orders that joined a trip |

## 5. Rollout & Stage Gates

| Stage | Intent | Rollout Description | Scale Criteria | Kill Criteria |
|---|---|---|---|---|
| 1 | Prove the trip flow with a few drivers | A few Last mile drivers of the first cutover location, logged in and on duty, get trips of test orders: an ops user scans the test orders in the portal and selects "Assign Driver". They scan the orders, start the trip, select each order's card, say who is receiving the order, take or choose, and confirm, the photograph, and end the trip. Shipsy still handles real orders. | Delivery completion: target to be set from baseline. Tracked trip time: target to be set from baseline. Time to scan the orders: target to be set from baseline. | Deliveries outside the rules: any. Actions on an order that is not the driver's: any. Actions saved with no position: any. Actions kept on the phone, Kept actions refused, Geocoding lookups and Orders with no latitude and longitude: threshold to be set from baseline. |
| 2 | Every driver of the first cutover location | The location's Last mile and Both drivers deliver its real orders in the rider app. | Same as Stage 1. | Same as Stage 1. |
| 3 | Every cutover location | Each location's drivers deliver in the rider app from the location's cutover. | Same as Stage 1. | Same as Stage 1. |
