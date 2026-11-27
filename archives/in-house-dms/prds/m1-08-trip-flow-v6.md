---
**Document:** Trip Flow
**Type:** Executable PRD
**Version:** v6
**Date:** 2026-11-27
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
---

# [PRD] Trip Flow

**Systems:** Rider app (new, no Context) · Allocation (the trip and the orders given to the driver; Context holds courier allocation only) · Tracking (the order's status and the driver's position) · Address (the address and its location; no Context) · Payments (the payment mode shown; no Context) · **Verticals:** Hyperlocal Forward

**Contents**

- [1. Objective](#1-objective)
- [2. Why Now](#2-why-now)
- [3. Use Cases](#3-use-cases)
  - [Use Case 1: See the trip and its orders](#use-case-1-see-the-trip-and-its-orders)
  - [Use Case 2: Start and end the trip](#use-case-2-start-and-end-the-trip)
  - [Use Case 3: Open an order](#use-case-3-open-an-order)
  - [Use Case 4: Deliver an order with proof](#use-case-4-deliver-an-order-with-proof)
  - [Use Case 5: Keep the GPS on](#use-case-5-keep-the-gps-on)
  - [Use Case 6: Track the driver](#use-case-6-track-the-driver)
  - [Side effects](#side-effects)
  - [Open points](#open-points)
- [4. Metrics](#4-metrics)
- [5. Rollout & Stage Gates](#5-rollout--stage-gates)
- [6. Decisions](#6-decisions)

## 1. Objective

Every order assigned to a Last mile or Both driver reaches the driver's rider app and is delivered there with proof, and the System knows where the driver is and how far the driver has travelled during the trip.

## 2. Why Now

Shipsy handles Truemeds' rider creation, rider allocation, the rider's flow in the app, and tracking and reporting today. Leadership has decided to build the rider app in house and end the dependency on Shipsy.

The in-house rider app has login and duty (Driver Login, Duty Start & End PRD) but no order. An ops user can assign orders to a driver in the portal, but the driver sees nothing, cannot deliver them, and the System does not know where the driver is. How long a delivery takes in the app, how many deliveries carry a proof, and how far a driver travels in a trip are not measured today.

Every later part of the delivery journey stands on this: a rescheduled or failed delivery, cash, returns and payout all start from an order the driver holds. Serving locations grow from 39 to 150 in the next 15 months, and the share of orders on Shipsy is projected to rise from 30% to above 50%. The first cutover location cannot cut over until its drivers can deliver orders in the in-house app.

## 3. Use Cases

This PRD adds the trip screen to the rider app: how a driver gets a trip and sees its orders (Use Case 1), starts and ends the trip (Use Case 2), opens an order (Use Case 3), delivers it with proof (Use Case 4), keeps the GPS on (Use Case 5) and is tracked (Use Case 6). It applies to every driver of type Last mile or Both, in Hyperlocal Forward. Not in this PRD: what happens when a delivery cannot be made now (a failed delivery, a reschedule, a return to origin), collecting payment on a COD order, return pickups, and the portal. Scanning the orders and assigning them to a driver are in System Assisted Driver Allocation. Moving an order to another driver is in Manual Trip Replanning. Login and duty are in the Driver Login, Duty Start & End PRD.

**Terms**

- An order is the shipment the System creates for an order placed on Truemeds. It carries one AWB (Order Intake, AWB Generation & Print PRD).
- An ops user is a user of the Hyperlocal Fleet Management Portal who scans orders and assigns them to drivers.
- A trip is the group of orders assigned to one driver. The ops user scans the orders one by one in the portal, then selects "Assign Driver", and the System creates the trip and gives it an ID, the Trip ID. The Order Intake PRD calls this group a batch. A driver has one trip at a time: orders assigned later to a driver who has a trip join that trip (Use Case 1.2).
- A trip has two states only: not started and started. A new trip is not started. The driver starts it with a slider (Use Case 2).
- A trip belongs to the driver, as the duty status does: closing the app or logging in on another phone does not change it. A trip ends in two ways: the driver ends it with the slider "End Trip" (Use Case 2.2), or an ops user moves every order off it (Use Case 1.6). It is then no longer the driver's trip, and the driver's app opens on the home screen.
- An order has a type. A "Drop" is a regular order: the driver delivers a box to the Customer. A "Pickup" is an order where the driver picks up returned items from the Customer. The steps of a drop are in Use Case 4. The steps of a pickup come with return pickups, which are not in this PRD.
- A proof is an image the driver captures with the phone's camera. A proof of attempt comes first, then a proof of delivery. The driver captures the first after sliding "Arrived at Location" and the second after sliding "Order Delivered" (Use Case 4). The System saves each against the order and the trip.
- A position is the phone's latitude and longitude. GPS is on when the app has the location permission and the phone's location service is on. If either is missing, GPS is off. GPS access is mandatory: with GPS off the driver cannot open the trip screen or an order's page (Use Case 5).
- A slider is the swipe control of the Driver Login, Duty Start & End PRD (Use Case 2): the driver swipes it from its start to its end to act. A slide that stops before its end does nothing (Use Case 2.3).
- The System records the time it receives each action, from its own clock. For an action the app kept on the phone (the Term on the System not responding, below), it records the time the driver took the action, from the phone's clock, as the time of the action, and the time it received it as well.
- A connection is an internet connection, mobile data or Wi-Fi, through which the app reaches the System. Every action in this PRD needs one: with no connection the action is blocked and a message says so.
- The rider app shows what an ops user does in the portal as soon as the ops user does it. An app with no connection shows it once it is connected again.
- The System does not respond when the app has a connection and sends an action, and the System gives no answer within the time in Messages and limits, or answers with an error. A refusal is an answer (Use Cases 1.5, 2.7). The driver is not blocked when the System does not respond, except when ending the trip: "End Trip" is not kept, and the trip is not ended until the System answers (Use Case 2.7). The app takes the action on the phone, with the time and the position it read, shows the next screen as if the System had saved it, and keeps sending it until the System answers. It sends the kept actions in the order the driver took them. If the System then refuses a kept action, the app drops it and shows what the System holds. The app shows nothing about a kept action in this release, and a kept action stays on the phone when the app is closed.

**Messages and limits**

- A message in quotes is shown on the screen. A word in braces in a message, such as {Order ID}, is filled in by the System. A message on the trip screen or on an order's page shows in a notice under the header. There is one notice at a time: a new message replaces the one showing.
- While a trip is started, the phone sends the driver's position to the System every 5 seconds.
- The app treats the System as not responding when it gives no answer within 10 seconds, to start with.

### Use Case 1: See the trip and its orders

Who: a logged-in driver of type Last mile or Both, on duty. Precondition: an ops user has scanned the orders and selected "Assign Driver" for the driver in the portal (System Assisted Driver Allocation).

The driver does not open the trip screen: the app opens it when the trip is assigned. While the driver has a trip, the driver stays on the trip screen and the pages of its orders. The trip screen has no back arrow and the phone's back action does nothing on it, so the driver cannot reach the home screen. The home screen, going off duty and logging out come after the trip ends (Use Case 2.2).

The trip screen has the title "Trip #" and the Trip ID, for example "Trip #12345". It shows one card for each order, grouped in sections by status, so that the driver finds the next order to deliver at the top. The sections run in this order: "Pending", "Rescheduled", "Cancelled", "Delivered". A status that another initiative adds later, such as a failed delivery or a return to origin, has its own section after "Cancelled" and before "Delivered". Each section has a heading with the status and the number of orders in it, for example "Pending (7)". A section with no order does not show. In a section the cards are in the order they joined it, the earliest first. The orders of a new trip join "Pending" in the order the ops user scanned them.

| On the card | Shows |
|---|---|
| Order ID | The order's ID |
| Payment Mode | "COD" or "Prepaid" |
| Cold Chain tag | The tag "Cold Chain", only on an order the System flags as needing cold-chain protection |
| Chevron | A sign that there is more behind the card. It does nothing by itself: the driver selects anywhere on the card to open the order's page (Use Case 3). Before the trip is started the page does not open (Use Case 2.6) |

The status is the heading of the section the card is in, with these meanings:

| Status | The order has it when | Set by |
|---|---|---|
| Pending | An ops user has assigned it and the driver has not delivered it | System Assisted Driver Allocation |
| Rescheduled | Its delivery was moved to another day | Delivery Reschedule Flow |
| Cancelled | The Customer cancelled it (Order Intake PRD, Use Case 2.9) | Order Intake |
| Delivered | The driver has marked it delivered (Use Case 4) | This PRD |

Every order stays on the trip screen, in the section of its status, until the trip ends, except an order that moves to another driver (Use Case 1.3). An order that changes status moves to the section of its new status. The order's page shows the status as a tag (Use Case 3).

#### Use Case 1.1: Happy Case — the trip opens on the driver's app when an ops user assigns it

**Step 1:** An ops user scans the orders one by one in the portal. When all are scanned, the ops user selects "Assign Driver" for the driver.

**Step 2:** System creates the trip with all the scanned orders and gives it a Trip ID. It sets each order's status to "Pending". The trip is not started.

**Step 3:** System updates the driver's app as soon as the ops user selects "Assign Driver". The app opens the trip screen, whichever screen the driver was on.

**Step 4:** The trip screen shows the title "Trip #{Trip ID}", one card for each order as in the first table above, all in the section "Pending", the line "Start your trip to open the orders." under the header, and the slider "Start Trip" at the bottom (Use Case 2).

**Step 5:** Until the trip ends, whenever the driver opens the app or logs in, on any phone, the app opens on the trip screen.

Result: the driver is on the trip screen with every order of the trip, and stays there.

#### Use Case 1.2: Edge Case — an order is added to the trip

**Step 1:** An ops user adds an order to the driver's trip: by scanning it and selecting "Assign Driver" for the driver, or by moving it from another driver (Manual Trip Replanning).

**Step 2:** System adds the order to the driver's trip. The trip keeps its Trip ID, and stays started or not started. The order keeps its status; a new order is "Pending".

**Step 3:** System updates the driver's app as soon as the ops user acts. The order shows as a new card at the bottom of the section of its status, and the notice shows "Order {Order ID} was added to your trip." The trip is not started again. On a started trip the new card can be opened at once. On a trip that is not started it cannot (Use Case 2.6).

**Step 4:** A driver who is on an order's page stays on that page. The notice shows under its header.

**Step 5:** A driver who has no trip gets a new trip, as in Use Case 1.1.

#### Use Case 1.3: Edge Case — an order moves to another driver

**Step 1:** An ops user moves one or more orders from the driver's trip to another driver (Manual Trip Replanning). Only an order that is not "Delivered" or "Cancelled" can be moved.

**Step 2:** System updates the driver's app as soon as the ops user acts. It removes the card of each moved order from the trip screen. The page of a moved order cannot be opened.

**Step 3:** The notice shows:

| When | Message |
|---|---|
| One order moved | "Order {Order ID} was moved to another driver." |
| More than one order moved | "{Number} orders were moved to another driver." |

**Step 4:** A driver who is on the page of another order stays on that page. The notice shows under its header, and the moved cards are gone when the driver goes back to the trip screen.

**Step 5:** The trip keeps its Trip ID and stays started or not started. The orders left on it do not change. On a started trip, tracking goes on (Use Case 6).

**Step 6:** A proof the driver saved for a moved order stays recorded against the order and the driver's trip. It does not count for the driver the order moves to: that driver starts from scratch, at "Arrived at Location", and captures both proofs (Use Case 4).

**Step 7:** The driver the order moves to gets it as in Use Case 1.2.

Result: the order is on one driver's trip only.

#### Use Case 1.4: Edge Case — the driver is on the moved order's page or in its camera

**Step 1:** An ops user moves an order to another driver while the driver is on that order's page, or in its camera (Use Case 4).

**Step 2:** System updates the driver's app as soon as the ops user acts. The app closes the camera, if it is open, and the order's page, and shows the trip screen with the notice of Use Case 1.3, Step 3. The card is gone.

**Step 3:** Whatever the driver was doing on the order and the System has not saved is dropped: an image captured in the camera, for example. A proof the System saved before the move stays recorded against the order and the driver's trip.

**Step 4:** The driver the order moves to, the new driver, gets the order as in Use Case 1.2. The new driver starts the order from scratch, whatever the first driver had done: "Arrived at Location", then "Order Delivered" (Use Case 4.1). A proof the first driver saved does not count for the new driver.

Result: the driver is on the trip screen without the order, and the new driver delivers it from the first step.

#### Use Case 1.5: Edge Case — the driver acts on an order that has already moved

**Step 1:** The card of a moved order is still on the driver's screen because the app has not received the move yet: the ops user and the driver acted at the same moment, or the app had no connection when the ops user acted. Driver selects the card, or slides "Arrived at Location" or "Order Delivered" on its page.

**Step 2:** System refuses the selection when it receives it. It saves nothing, so a proof or a delivery is not recorded for an order that is not on the driver's trip.

**Step 3:** System removes the card and shows the trip screen with the notice "Order {Order ID} was moved to another driver."

**Step 4:** When the driver's "Order Delivered" reached the System before the move, the order is "Delivered" and stays on the trip (Use Case 4.1). Whichever reaches the System first stands.

#### Use Case 1.6: Edge Case — the last order moves off the trip

**Step 1:** An ops user moves orders to another driver (Manual Trip Replanning), and no order is left on the driver's trip. Moving the whole trip is this case. It cannot happen when an order on the trip is "Delivered" or "Cancelled", because those orders stay on the trip.

**Step 2:** System ends the trip as soon as the ops user acts: it is no longer the driver's trip. When the trip was started, tracking stops (Use Case 6) and the distance travelled so far stays recorded.

**Step 3:** System updates the driver's app as soon as the ops user acts. Whichever screen the driver is on, the trip screen, an order's page, its camera or the GPS screen, the app closes it and opens the home screen with the notice "Your trip was moved to another driver." Whatever the System has not saved is dropped, as in Use Case 1.4.

**Step 4:** The driver can go off duty or log out from the home screen. When an ops user assigns the driver a new trip, the app opens it as in Use Case 1.1.

**Step 5:** The driver the orders move to gets them as in Use Case 1.2.

Result: the trip has ended, the driver is on the home screen, and every order is on the new driver's trip.

#### Use Case 1.7: Edge Case — the Customer cancels an order on the trip

**Step 1:** The Customer cancels an order on the driver's trip (Order Intake PRD, Use Case 2.9, row I2). The order stays on the trip with the driver.

**Step 2:** System updates the driver's app as soon as the cancellation is recorded. The card moves to the section "Cancelled". The notice shows "Order {Order ID} was cancelled."

**Step 3:** The order's page shows the tag "Cancelled" and has no button. A driver who is on the page, or in its camera, sees the page change, the camera closes, and nothing in progress is saved. A proof the System already saved stays recorded against the order.

**Step 4:** A selection on the order that reaches the System after the cancellation saves nothing. System shows the order's page with the tag "Cancelled" and the notice "Order {Order ID} was cancelled."

**Step 5:** What the driver does with the parcel is in Delivery Failed & RTO Management.

### Use Case 2: Start and end the trip

Who: a logged-in driver with a trip.

The trip screen has a slider at the bottom. It reads "Start Trip" while the trip is not started, and "End Trip" once it is started. Until the trip is started no order's page opens (Use Case 2.6).

#### Use Case 2.1: Happy Case — the driver starts the trip

**Step 1:** Driver is on the trip screen. The trip is not started: the line "Start your trip to open the orders." shows under the header, and the slider "Start Trip" is at the bottom.

**Step 2:** Driver slides "Start Trip" to its end.

**Step 3:** System sets the trip to started and records the time and the driver's position as the start. It starts tracking the driver (Use Case 6).

**Step 4:** System removes the line from the trip screen. A card can now be selected to open its order. The slider stays at the bottom and now reads "End Trip".

Result: the trip is started. It stays started until it ends (Use Cases 2.2 and 1.6).

#### Use Case 2.2: Happy Case — the driver ends the trip

**Step 1:** Driver is on the trip screen of a started trip. No order on it is "Pending": the section "Pending" does not show. The slider reads "End Trip".

**Step 2:** Driver slides "End Trip" to its end.

**Step 3:** System ends the trip and records the time as the end. It is no longer the driver's trip. Tracking stops and the distance travelled stays recorded (Use Case 6).

**Step 4:** System shows the home screen.

Result: the trip has ended. The driver can go off duty or log out, and gets the next trip when an ops user assigns one (Use Case 1.1).

#### Use Case 2.3: Edge Case — the slide does not reach its end

**Step 1:** Driver slides a slider of this PRD, "Start Trip", "End Trip", "Arrived at Location" or "Order Delivered", and the slide stops before its end.

**Step 2:** The slider returns to its start. Nothing is recorded and no message shows.

#### Use Case 2.4: Edge Case — the trip cannot be started

**Step 1:** Driver slides "Start Trip" to its end, and the trip cannot be started.

**Step 2:** The slider returns to its start, the trip stays not started, and the notice shows:

| When | Message |
|---|---|
| The app has no internet connection | "Trip Not Started. Check internet connection & try again." |
| GPS is off | "Trip Not Started. Enable GPS location access." |
| The phone cannot read its position though GPS is on | "Trip Not Started. Can't read your location. Try again." |

**Step 3:** Driver slides "Start Trip" again.

#### Use Case 2.5: Edge Case — the System does not respond to the start

**Step 1:** Driver slides "Start Trip" to its end. The app has a connection and has read the position, but the System does not respond (Terms).

**Step 2:** The app starts the trip on the phone. It sets the trip to started, takes the time and the position as the start, and shows the started trip as in Use Case 2.1, Step 4. No message shows, and nothing blocks the driver: the driver opens orders and slides "Arrived at Location" and "Order Delivered" as on any started trip.

**Step 3:** The app sends the start, then each action the driver takes after it, in that order, and tries again until the System answers (Terms).

**Step 4:** When the System answers, it sets the trip to started and records the start with the time and the position the app took.

**Step 5:** A position the phone cannot send while the System does not respond is missing (Use Case 6.2).

Result: the driver starts the trip and works it while the System does not respond. "End Trip" is the one action that waits for the System (Use Case 2.7).

#### Use Case 2.6: Edge Case — the driver selects an order's card before the trip is started

**Step 1:** The trip is not started. Driver selects an order's card, anywhere on it.

**Step 2:** The order's page does not open. The notice shows "Trip Not Started. Slide to start your trip."

#### Use Case 2.7: Edge Case — the trip cannot be ended

**Step 1:** Driver slides "End Trip" to its end, and the trip cannot be ended.

**Step 2:** The slider returns to its start, the trip stays started, and the notice shows:

| When | Message |
|---|---|
| An order on the trip is "Pending" | "Trip Not Ended. Complete the pending orders first." |
| The app has no internet connection | "Trip Not Ended. Check internet connection & try again." |
| The System does not respond | "Trip Not Ended. Try again." |

**Step 3:** The app checks "Pending" against the cards on its screen. The System checks again when it receives the end, and refuses it when it holds a "Pending" order the screen did not show, for example one an ops user added at the same moment (Use Case 1.2). The app then shows the trip screen with the new card and the same notice.

**Step 4:** Before it sends the end, the app sends the actions it kept (Terms). The trip ends only when the System has answered the end: "End Trip" is never kept on the phone.

**Step 5:** The driver delivers the pending orders (Use Case 4), or an ops user moves them (Use Case 1.3). The driver then slides "End Trip" again.

**Note:** If the driver does not end the trip, what happens to the open orders, if any, and to the trip is defined in System Assisted Driver Allocation.

#### Use Case 2.8: Edge Case — the screen is out of date

**Step 1:** Driver slides "Start Trip" but the System already holds the trip as started: an earlier start reached the System after the screen showed not started, or the driver slid twice.

**Step 2:** System changes nothing, keeps the first start and shows "Trip Already Started." The screen then shows the started trip (Use Case 2.1, Step 4).

### Use Case 3: Open an order

Who: a logged-in driver on a started trip.

The driver opens the order's page by selecting anywhere on the order's card. The page has the title "Order Details" and a back arrow to the trip screen.

| On the page | Shows |
|---|---|
| Order ID | The order's ID |
| Type tag | The tag "Drop" or "Pickup" (Terms) |
| Payment Mode | "COD" or "Prepaid" |
| Cold Chain tag | The tag "Cold Chain", only on an order the System flags as needing cold-chain protection |
| Status tag | The order's status (Use Case 1) |
| Address | The address text the System holds for the order, with a navigation icon and a copy icon beside it. It is the address to deliver to on a drop and the address to pick up from on a pickup |
| Call Customer | The button "Call Customer" |
| The next step | The slider of Use Case 4, on a "Pending" drop order only |

#### Use Case 3.1: Happy Case — the driver opens an order, navigates and calls

**Step 1:** Driver selects a card.

**Step 2:** System shows the order's page.

**Step 3:** Driver selects the navigation icon. System opens Google Maps with the address as the destination.

**Step 4:** Driver selects the copy icon. System copies the whole address text to the phone's clipboard and shows the notice "Address copied." The driver can paste it in Google Maps, or any other app, to navigate.

**Step 5:** Driver selects "Call Customer". System calls the Customer's phone number through the app. The driver does not see the number.

**Step 6:** Driver selects the back arrow. System shows the trip screen.

#### Use Case 3.2: Edge Case — the map, the copy or the call does not work

**Step 1:** Driver selects the navigation icon, the copy icon or "Call Customer", and it cannot be done.

**Step 2:** System shows the notice, and nothing else changes:

| When | Message |
|---|---|
| Google Maps does not open | "We couldn't open the map. Try again." |
| The address cannot be copied | "We couldn't copy the address. Try again." |
| The call cannot be placed | "We couldn't place the call. Try again." |

**Step 3:** Driver selects the icon or the button again.

#### Use Case 3.3: Edge Case — the Customer's address or phone number changes after the order is assigned

**Step 1:** The Customer's address or phone number changes after the order is assigned to the driver.

**Step 2:** System updates the driver's app as soon as the change is recorded, wherever the driver is in the app. The app shows the Customer's current details for that order: an open page shows them at once, and a page opened later shows them too. The navigation icon, the copy icon and "Call Customer" use them.

### Use Case 4: Deliver an order with proof

Who: a logged-in driver on a started trip, on the page of a "Drop" order with the status "Pending". It applies to COD and prepaid orders alike. Collecting payment is not in this PRD.

An order that is not "Pending" has no proof of attempt, no proof of delivery and no way to be marked delivered. Its page has no slider. This holds for a "Rescheduled", a "Cancelled" and a "Delivered" order, and for any status another initiative adds.

The driver delivers in two steps, with two sliders, one at a time at the bottom of the page. "Arrived at Location" saves the proof of attempt. "Order Delivered" saves the proof of delivery and sets the order to "Delivered". The slider's label says the next step.

| The order has | Slider | What the driver does | What the System saves |
|---|---|---|---|
| Nothing captured | "Arrived at Location" | Slides it to its end, then captures an image | The image, the position where it was captured and the time, as the proof of attempt |
| A proof of attempt | "Order Delivered" | Slides it to its end, then captures an image | The image, the position where it was captured and the time, as the proof of delivery, and the status "Delivered". The position and the time are the delivery position and time |
| A status other than "Pending" | None | None | None |

A proof counts for an order only on the trip it was captured on. An order that moves to another driver starts from scratch on the new trip, at "Arrived at Location" (Use Case 1.3, Step 6).

#### Use Case 4.1: Happy Case — the driver delivers an order

**Step 1:** Driver is on the page of a "Pending" order with nothing captured. The slider reads "Arrived at Location".

**Step 2:** Driver slides "Arrived at Location" to its end. System opens the phone's camera.

**Step 3:** Driver captures the image.

**Step 4:** System saves the image as the order's proof of attempt, with the position where it was captured and the time. It shows the order's page with the slider "Order Delivered".

**Step 5:** Driver slides "Order Delivered" to its end. System opens the phone's camera.

**Step 6:** Driver captures the image.

**Step 7:** System checks that the order is still on the driver's trip and is not cancelled (Use Cases 1.5 and 1.7). It saves the image as the order's proof of delivery, with the position where it was captured and the time, and sets the order's status to "Delivered". That position and time are the delivery position and time.

**Step 8:** System shows the trip screen. The order's card has moved to the section "Delivered".

Result: the order is delivered, with a proof of attempt (image, position, time) and a proof of delivery (image, position, time) that is also the delivery position and time.

#### Use Case 4.2: Edge Case — the driver leaves before finishing

**Step 1:** Driver selects the back arrow, or closes the app, after "Arrived at Location" has saved the proof of attempt and before "Order Delivered".

**Step 2:** System keeps the proof it saved. The next time the driver opens the order, the slider is the next step in the table above.

**Step 3:** A camera opened and closed with no image captured saves nothing, and the slider returns to its start.

#### Use Case 4.3: Edge Case — the proof or the delivery cannot be saved

**Step 1:** Driver slides "Arrived at Location" or "Order Delivered" to its end, and it cannot be done.

**Step 2:** The slider returns to its start. System saves nothing from that slide, keeps the order's page and shows the notice:

| When | Message |
|---|---|
| The camera does not open, or the image cannot be captured | "We couldn't capture the photo. Try again." |
| The phone cannot read its position though GPS is on | "We couldn't get your location. Try again." |
| The app has no internet connection | "We couldn't save this. Check your internet and try again." |

When the app has a connection and the System does not respond, none of these shows: the app keeps the action on the phone and shows the next screen (Terms).

**Step 3:** Driver slides the slider again. The order stays "Pending".

#### Use Case 4.4: Edge Case — the order is already delivered

**Step 1:** Driver slides "Order Delivered" to its end but the System already holds the order as "Delivered": the driver slid twice, or an earlier slide reached the System after the screen showed the slider.

**Step 2:** System changes nothing, keeps the first delivery position and time, and shows the trip screen with the notice "This order is already delivered."

### Use Case 5: Keep the GPS on

Who: a logged-in driver with a trip. GPS access is mandatory: without it the driver cannot open the trip screen or an order's page. The home screen does not need GPS.

#### Use Case 5.1: Happy Case — GPS is on

**Step 1:** The app opens the trip screen (Use Case 1.1), or the driver opens an order's page, with GPS on.

**Step 2:** System shows the screen. Nothing about GPS shows.

#### Use Case 5.2: Edge Case — GPS is off

**Step 1:** GPS is off when the app opens the trip screen or the driver opens an order's page, or the driver turns it off while on one of them.

**Step 2:** System replaces the screen with the GPS screen: the heading "GPS is off", the line "Turn on GPS to see your trip and orders." and the button "Turn On GPS". It has no back arrow, and the phone's back action does nothing on it. The trip screen and the order pages cannot be opened.

**Step 3:** Driver selects "Turn On GPS". System opens the phone's location settings.

**Step 4:** When GPS is on again, System shows the screen the driver was on, or the trip screen when that order has moved to another driver (Use Case 1.3). A proof the System already saved stays. A camera that was open, with no image captured, is closed and saves nothing.

#### Use Case 5.3: Edge Case — GPS goes off while the app is not on screen

**Step 1:** The driver turns GPS off while the app is closed or in the background.

**Step 2:** The phone sends no position while GPS is off (Use Case 6.2). Nobody is told in this release.

**Step 3:** When the driver next opens the app, it opens on the trip screen and Use Case 5.2 applies.

### Use Case 6: Track the driver

Who: System. Applies from the start of the trip (Use Case 2) until it ends.

#### Use Case 6.1: Happy Case — the System follows the driver

**Step 1:** Driver starts the trip (Use Case 2.1). The position the System records there is the first.

**Step 2:** While the trip is started, the driver is logged in and GPS is on, the phone sends the driver's position to the System every 5 seconds. It does so when the app is on screen and when it is not.

**Step 3:** System records each position with the time it receives it. It holds the latest position as the driver's current position.

**Step 4:** System holds the distance travelled in the trip, in kilometres: the sum of the straight-line distances from each position to the one before it, from the start.

Result: for a started trip, the System holds the driver's current position and the distance travelled. The portal does not show them in this PRD (Side effects).

#### Use Case 6.2: Edge Case — positions are missing

**Step 1:** The phone sends no position: GPS is off, the app cannot reach the System, or the driver is logged out, for example by logging in on another phone.

**Step 2:** System records no position for that time and estimates none. The trip stays started.

**Step 3:** When the next position arrives, System adds the straight-line distance from the last position it received to the new one.

### Side effects

- The System records the driver's current position and distance travelled. Showing them to a user in the portal is not in this PRD.
- While a driver has a trip, the driver cannot reach the home screen, so cannot go off duty or log out from it. The driver reaches it by ending the trip (Use Case 2.2), which needs no order in "Pending", or when an ops user moves every order off the trip (Use Case 1.6). Until then the driver delivers a "Pending" order (Use Case 4), or an ops user moves it (Use Case 1.3). The home screen of the Driver Login, Duty Start & End PRD is what the driver sees when there is no trip.
- Collecting payment on a COD order is not in this PRD. "Order Delivered" does not ask for payment. Dynamic QR and COD Reconciliation add it.
- A delivery that cannot be made now is not in this PRD. Delivery Reschedule Flow and Delivery Failed & RTO Management set the statuses "Rescheduled" and the others, and decide what the driver does with the parcel.
- The position recorded at "Order Delivered" is the delivery location that Address Quality Interventions stores against the address. Checking that the driver is at the address (Geofencing) and the signal for the Control Tower when a delivery is marked far from it (Order Intake PRD, Use Case 2.6) are not in this PRD.
- Return pickups are not in this PRD. The order's page shows the type "Pickup", but the steps a driver takes on a pickup order are not defined here. This PRD applies to Hyperlocal Forward only.
- This PRD does not check in the app that the driver collected the parcels: the start of the trip and the proofs do not depend on a handover scan (Handover Validation).
- Each delivery stores two images.
- An action the app kept on the phone reaches the System late, so the portal and the metrics see it late, with the time the driver took it (Terms).

### Open points

| Question | Decides |
|---|---|
| Must a driver hand back or report the parcel of a "Rescheduled" or "Cancelled" order before the trip can end? This PRD lets the driver end the trip as soon as no order on it is "Pending". Delivery Reschedule Flow and Delivery Failed & RTO Management decide what the driver does with these parcels. | Tejas |
| Do the trip screen and the order actions work with no internet connection? This PRD blocks every action with no connection (Use Cases 2.4, 2.7, 4.3) and keeps an action on the phone only when the System does not respond, and never "End Trip". Order Intake (Use Case 2.6, F14) assumes a delivery made offline is recorded at the time the driver acted and synced later. | Tejas |
| Is the scan an ops user makes before "Assign Driver" the handover scan of Handover Validation (Order Intake PRD, Use Case 2.5, E5), or a separate scan? | Tejas |
| Can the driver retake or replace a proof after capturing it, and does the driver see the image before it is saved? This PRD saves each image as soon as it is captured, with no retake. | Tejas |
| How long are the two images of a delivery kept? | Tejas |
| How many drivers take part in Stage 1, and what are the targets for Delivery completion and Tracked trip time? | Tejas |

## 4. Metrics

| Metric Type | Metric | Definition |
|---|---|---|
| Success | Delivery completion | Orders marked "Delivered" ÷ orders on trips, with cancelled orders excluded and an order that moved to another driver counted once, on the trip it is on |
| Success | Tracked trip time | Started-trip minutes in which the System received at least one position from the driver ÷ started-trip minutes |
| Lead | Time to start the trip | Median time from the ops user selecting "Assign Driver" to the driver sliding "Start Trip" to its end, for trips started |
| Lead | Time to deliver an order | Median time from "Arrived at Location" first slid on an order to "Order Delivered", for orders delivered |
| Lead | Captures that fail | Slides of "Arrived at Location" or "Order Delivered" that end in a message of Use Case 4.3 ÷ all such slides |
| Check | Deliveries outside the rules | Count of orders marked "Delivered" without a proof of attempt or a proof of delivery, on an order that was not "Pending", on a trip that was not started, or more than once |
| Check | Actions on an order that is not the driver's | Count of proofs and deliveries recorded for an order that was not on that driver's trip at that time |
| Check | Actions kept on the phone | Actions the System received after the app kept them on the phone ÷ all actions the System received |
| Check | Actions with GPS off | Count of proofs of attempt, deliveries and trip starts saved with no position |

## 5. Rollout & Stage Gates

| Stage | Intent | Rollout Description | Scale Criteria | Kill Criteria |
|---|---|---|---|---|
| 1 | Prove the trip flow with a few drivers | A few Last mile drivers of the first cutover location, logged in and on duty, get trips of test orders: an ops user scans the test orders in the portal and selects "Assign Driver". They start the trip, open each order, slide "Arrived at Location" and "Order Delivered" with a proof each, and end the trip. Shipsy still handles real orders. | Delivery completion: target to be set from baseline. Tracked trip time: target to be set from baseline. | Deliveries outside the rules: any. Actions on an order that is not the driver's: any. Actions with GPS off: any. |
| 2 | Every driver of the first cutover location | The location's Last mile and Both drivers deliver its real orders in the rider app. | Same as Stage 1. | Same as Stage 1. |
| 3 | Every cutover location | Each location's drivers deliver in the rider app from the location's cutover. | Same as Stage 1. | Same as Stage 1. |

## 6. Decisions

| # | Decision | Where in this PRD |
|---|---|---|
| 1 | A trip is the group of orders an ops user scans and assigns to one driver with "Assign Driver". It has a Trip ID. A driver has one trip at a time. | Terms, Use Case 1 |
| 2 | A trip has two states only: not started and started. It ends when the driver ends it with "End Trip", or when an ops user moves every order off it. | Terms, Use Case 2 |
| 3 | The trip screen opens by itself when the trip is assigned. It has no button to open it and no way back to the home screen, so the driver focuses on the trip. Its title is "Trip #" and the Trip ID. | Use Case 1 |
| 4 | The trip screen holds every order of the trip, delivered and cancelled ones included, one card for each, grouped in sections by status: "Pending", "Rescheduled", "Cancelled", "Delivered". The next order to deliver is at the top. Within a section the cards are in the order they joined it. | Use Case 1 |
| 5 | A card shows the order ID, the payment mode, the cold-chain tag and a chevron. The whole card opens the order's page, and the chevron is a sign only. The status is the heading of its section, and the tag on the order's page. The address and the call are on the page. | Use Cases 1, 3 |
| 6 | The driver starts the trip with a slider, "Start Trip", as for duty. Until then the cards show, a card does not open, and a message says so. The slider then reads "End Trip", and the driver ends the trip with it only when no order on it is "Pending". | Use Case 2 |
| 7 | An order leaves a trip only when an ops user moves it to another driver. A Customer's cancellation keeps the order on the trip, in the section "Cancelled". | Use Cases 1.3, 1.7 |
| 8 | The app is updated as soon as the ops user acts. A selection on an order that has moved or been cancelled saves nothing. A proof stays recorded against the order. It counts only on the trip it was captured on, so the driver an order moves to starts from scratch: "Arrived at Location", then "Order Delivered". | Use Cases 1.3 to 1.7, 4 |
| 9 | A delivery takes two slides in this order: "Arrived at Location" (the proof of attempt: image, position, time), then "Order Delivered" (the proof of delivery: image, position, time, and the order is "Delivered"). The slider's label says the next step. An order that is not "Pending" has no proof of attempt, no proof of delivery and no way to be marked delivered. | Use Case 4 |
| 10 | A connection is an internet connection. With none, an action is blocked and a message says so. With one, an action the System does not respond to is kept on the phone and sent later, so the driver is not blocked. "End Trip" is not kept: it waits for the System. The System does not respond when it gives no answer within 10 seconds, to start with. | Terms, Use Cases 2.4, 2.5, 2.7, 4.3 |
| 11 | GPS access is mandatory. With GPS off, the trip screen and the order pages cannot be opened, and the GPS screen has no way back. | Use Case 5 |
| 12 | The System tracks the driver from the start of the trip to its end: a position every 5 seconds to start with, the latest as the current position, and the distance as the sum of straight-line distances between positions. A gap is not estimated. | Use Case 6 |
| 13 | "Call Customer" calls through the app, and the driver does not see the Customer's number. | Use Case 3 |
| 14 | Not in this PRD: a delivery that cannot be made now, payment on a COD order, return pickups, the portal view of the driver's position, Geofencing and the Handover Validation check. | Use Cases intro, Side effects |
| 15 | An order has a type, "Drop" or "Pickup", shown as a tag on the order's page. The field is "Address", for both. A copy icon beside it copies the whole address text. | Terms, Use Cases 3, 3.1 |
| 16 | The Customer's current address and phone number are the only ones the app shows for an order. A change shows at once, wherever the driver is in the app. | Use Case 3.3 |
