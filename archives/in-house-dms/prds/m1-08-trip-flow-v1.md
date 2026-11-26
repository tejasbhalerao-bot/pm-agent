---
**Document:** Trip Flow
**Type:** Executable PRD
**Version:** v1
**Date:** 2026-11-26
**Status:** Under Review
**Author:** Tejas Bhalerao

| Version | Date | Changes |
|---|---|---|
| v1 | 2026-11-26 | Initial draft |
---

# [PRD] Trip Flow

**Systems:** Rider app (new, no Context) · Allocation (the order given to the driver; Context holds courier allocation only) · Tracking (the order's status and the driver's position) · Address (the delivery address and location; no Context) · Payments (the payment mode shown; no Context) · **Verticals:** Hyperlocal Forward

**Contents**

- [1. Objective](#1-objective)
- [2. Why Now](#2-why-now)
- [3. Use Cases](#3-use-cases)
  - [Use Case 1: See the orders on the trip screen](#use-case-1-see-the-orders-on-the-trip-screen)
  - [Use Case 2: Start the trip](#use-case-2-start-the-trip)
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

Every order allocated to a Last mile or Both driver reaches the driver's rider app and is delivered there with proof, and the System knows where the driver is and how far the driver has travelled during the trip.

## 2. Why Now

Shipsy handles Truemeds' rider creation, rider allocation, the rider's flow in the app, and tracking and reporting today. Leadership has decided to build the rider app in house and end the dependency on Shipsy.

The in-house rider app has login and duty (Driver Login, Duty Start & End PRD) but no order. An ops user can allocate an order to a driver in the portal, but the driver sees nothing, cannot deliver it, and the System does not know where the driver is. How long a delivery takes in the app, how many deliveries carry a proof, and how far a driver travels in a trip are not measured today.

Every later part of the delivery journey stands on this: a rescheduled or failed delivery, cash, returns and payout all start from an order the driver holds. Serving locations grow from 39 to 150 in the next 15 months, and the share of orders on Shipsy is projected to rise from 30% to above 50%. The first cutover location cannot cut over until its drivers can deliver orders in the in-house app.

## 3. Use Cases

This PRD adds the trip screen to the rider app: how a driver sees the orders allocated to them (Use Case 1), starts the trip (Use Case 2), opens an order (Use Case 3), delivers it with proof (Use Case 4), keeps the GPS on (Use Case 5) and is tracked (Use Case 6). It applies to every driver of type Last mile or Both, in Hyperlocal Forward. Not in this PRD: what happens when a delivery cannot be made now (a failed delivery, a reschedule, a return to origin), collecting payment on a COD order, return pickups, and the portal. Allocating an order to a driver is in System Assisted Driver Allocation. Login and duty are in the Driver Login, Duty Start & End PRD.

**Terms**

- An order is the shipment the System creates for an order placed on Truemeds. It carries one AWB (Order Intake, AWB Generation & Print PRD).
- An ops user is a user of the Hyperlocal Fleet Management Portal who allocates orders to drivers.
- A trip is all the orders currently allocated to one driver. The trip screen shows it. A trip is not started or started. It belongs to the driver, as the duty status does: closing the app, logging out and logging in on another phone do not change it. When a trip ends is an Open point.
- A proof is an image the driver captures with the phone's camera. A proof of attempt comes first, then a proof of delivery. The System saves each against the order.
- A position is the phone's latitude and longitude. GPS is on when the app has the location permission and the phone's location service is on. If either is missing, GPS is off.
- The System records every time in this PRD from its own clock, when it receives the action.
- Every action in this PRD needs a connection. The System saves a trip start, a proof or a delivery only when it receives it. Use with no connection is an Open point.

**Messages and limits**

- A message in quotes is shown on the screen. A message on the trip screen or on an order's page shows in a notice under the header. There is one notice at a time: a new message replaces the one showing.
- The interval at which the phone sends the driver's position is a fixed value. It is not yet set.

### Use Case 1: See the orders on the trip screen

Who: a logged-in driver of type Last mile or Both. Precondition: an ops user has allocated the order to the driver in the portal.

The trip screen opens from the home screen with the button "My Trip". It has the title "My Trip" and a back arrow to the home screen. It shows one card for each order, in the order they were allocated, the earliest first.

| On the card | Shows |
|---|---|
| Order ID | The order's ID |
| Payment Mode | "COD" or "Prepaid" |
| Cold Chain tag | The tag "Cold Chain", only on an order the System flags as needing cold-chain protection |
| Status tag | The order's status, from the table below |
| Chevron | Opens the order's page (Use Case 3). It can be selected only when the trip is started |

| Status | The order has it when | Set by |
|---|---|---|
| Pending | An ops user has allocated it and the driver has not delivered it | System Assisted Driver Allocation |
| Delivered | The driver has marked it delivered (Use Case 4) | This PRD |
| Rescheduled | Its delivery was moved to another day | Delivery Reschedule Flow |
| Cancelled | The Customer cancelled it (Order Intake PRD, Use Case 2.9) | Order Intake |

A status that another initiative sets shows the same way. Whether the screen shows other statuses, and how long an order with each stays on it, is not yet decided.

#### Use Case 1.1: Happy Case — the driver sees the orders allocated to them

**Step 1:** An ops user allocates an order to the driver in the portal.

**Step 2:** System shows the order on the driver's trip screen as soon as the phone can be told: at once when the app is open and connected, otherwise the next time the app is opened and reaches the System.

**Step 3:** Driver selects "My Trip" on the home screen.

**Step 4:** System shows the trip screen: one card for each order allocated to the driver, delivered ones included, and, when the trip is not started, the button "Start Trip" at the bottom (Use Case 2).

**Step 5:** Each card shows the fields in the first table above. A new order has the status "Pending".

Result: the driver sees every order allocated to them, with its payment mode, cold-chain tag and status.

#### Use Case 1.2: Edge Case — the driver has no order

**Step 1:** Driver selects "My Trip" and no order is allocated to the driver.

**Step 2:** System shows the trip screen with the line "You have no orders yet." and no "Start Trip" button.

#### Use Case 1.3: Edge Case — an order is allocated while the trip screen is open or the trip is started

**Step 1:** An ops user allocates another order to the driver.

**Step 2:** System shows the order as a new card as in Use Case 1.1, Step 2. It does not start the trip again. When the trip is started, the new card's chevron can be selected at once. When it is not, the chevron cannot.

#### Use Case 1.4: Edge Case — an order leaves the driver

**Step 1:** An order leaves the driver's trip: an ops user gives it to another driver, or the Customer cancels it.

**Step 2.A:** The order was given to another driver. System removes its card from the trip screen as soon as the phone can be told (Use Case 1.1, Step 2).

**Step 2.B:** The Customer cancelled the order. System keeps the card with the tag "Cancelled". The order's page has no button. What the driver does with the parcel is in Delivery Failed & RTO Management.

**Step 3:** A driver who is on the order's page or in the camera when this happens is not stopped. The next selection that would save a proof or a delivery saves nothing. System shows the trip screen with the notice "This order is no longer on your trip." for Step 2.A, or "This order was cancelled." for Step 2.B.

**Step 4:** A proof or a delivery the driver submitted before the order left stays recorded against the order.

### Use Case 2: Start the trip

Who: a logged-in driver whose trip is not started and who has at least one order.

Until the trip is started, no order's page can be opened.

#### Use Case 2.1: Happy Case — the driver starts the trip

**Step 1:** Driver is on the trip screen. The trip is not started: the line "Start your trip to open the orders." shows under the header, the chevrons cannot be selected, and the button "Start Trip" is at the bottom.

**Step 2:** Driver selects "Start Trip".

**Step 3:** System sets the trip to started and records the time and the driver's position as the start. It starts tracking the driver (Use Case 6).

**Step 4:** System removes the line and the button from the trip screen. The chevrons can be selected.

Result: the trip is started. A trip stays started until it ends.

#### Use Case 2.2: Edge Case — the trip cannot be started

**Step 1:** Driver selects "Start Trip" and the trip cannot be started.

**Step 2:** The trip stays not started. The notice shows:

| When | Message |
|---|---|
| The phone cannot reach the System, or the System cannot record it | "We couldn't start your trip. Check your internet and try again." |
| The phone cannot read its position though GPS is on | "We couldn't get your location. Try again." |

**Step 3:** Driver selects "Start Trip" again.

#### Use Case 2.3: Edge Case — the screen is out of date

**Step 1:** Driver selects "Start Trip" but the System already holds the trip as started: an earlier selection reached the System after the screen showed not started, or the driver selected twice.

**Step 2:** System changes nothing, keeps the first start and shows "Your trip is already started." The screen then shows the started trip (Use Case 2.1, Step 4).

### Use Case 3: Open an order

Who: a logged-in driver on a started trip.

The order's page has the title "Order Details" and a back arrow to the trip screen.

| On the page | Shows |
|---|---|
| Order ID | The order's ID |
| Payment Mode | "COD" or "Prepaid" |
| Cold Chain tag | The tag "Cold Chain", only on an order the System flags as needing cold-chain protection |
| Status tag | The order's status (Use Case 1) |
| Delivery address | The address the System holds for the order, with a navigation icon beside it |
| Call Customer | The button "Call Customer" |
| The next step | The button of Use Case 4, on a "Pending" order only |

#### Use Case 3.1: Happy Case — the driver opens an order, navigates and calls

**Step 1:** Driver selects the chevron on a card.

**Step 2:** System shows the order's page.

**Step 3:** Driver selects the navigation icon. System opens Google Maps with the delivery address as the destination.

**Step 4:** Driver selects "Call Customer". System calls the Customer's phone number through the app. The driver does not see the number.

**Step 5:** Driver selects the back arrow. System shows the trip screen.

#### Use Case 3.2: Edge Case — the map or the call does not start

**Step 1:** Driver selects the navigation icon or "Call Customer", and it cannot be done.

**Step 2:** System shows the notice, and nothing else changes:

| When | Message |
|---|---|
| Google Maps does not open | "We couldn't open the map. Try again." |
| The call cannot be placed | "We couldn't place the call. Try again." |

**Step 3:** Driver selects the icon or the button again.

#### Use Case 3.3: Edge Case — the address or the phone number changes after the allocation

**Step 1:** The Customer's address or phone number changes after the order was allocated (Order Intake PRD, Use Cases 2.2 and 2.7).

**Step 2:** The page shows the address the System holds when the page opens, and the navigation icon and "Call Customer" use it. An open page shows the new address as soon as the phone can be told. The System's values govern.

### Use Case 4: Deliver an order with proof

Who: a logged-in driver on a started trip, on the page of an order with the status "Pending". It applies to COD and prepaid orders alike. Collecting payment is not in this PRD.

The driver delivers in three steps, in this order: a proof of attempt, a proof of delivery, then "Mark Delivered". The page has one button at the bottom. Its label says the next step.

| The order has | Button | What the driver does | What the System saves |
|---|---|---|---|
| Nothing captured | "Capture Proof of Attempt" | Captures an image | The image, the position where it was captured and the time |
| A proof of attempt | "Capture Proof of Delivery" | Captures an image | The image and the time |
| Both proofs | "Mark Delivered" | Selects the button | The status "Delivered", the position and the time |
| The status "Delivered" | None | None | None |

#### Use Case 4.1: Happy Case — the driver delivers an order

**Step 1:** Driver is on the page of a "Pending" order with nothing captured. The button reads "Capture Proof of Attempt".

**Step 2:** Driver selects "Capture Proof of Attempt". System opens the phone's camera.

**Step 3:** Driver captures the image.

**Step 4:** System saves the image as the order's proof of attempt, with the position where it was captured and the time. It shows the order's page with the button "Capture Proof of Delivery".

**Step 5:** Driver selects "Capture Proof of Delivery". System opens the phone's camera.

**Step 6:** Driver captures the image.

**Step 7:** System saves the image as the order's proof of delivery, with the time. It shows the order's page with the button "Mark Delivered".

**Step 8:** Driver selects "Mark Delivered".

**Step 9:** System checks that the order is still on the driver's trip (Use Case 1.4) and sets its status to "Delivered". It records the driver's position and the time as the delivery.

**Step 10:** System shows the trip screen. The order's card has the tag "Delivered".

Result: the order is delivered, with a proof of attempt (image, position, time), a proof of delivery (image, time) and a delivery position and time.

#### Use Case 4.2: Edge Case — the driver leaves before finishing

**Step 1:** Driver selects the back arrow, or closes the app, after capturing a proof and before "Mark Delivered".

**Step 2:** System keeps every proof it saved. The next time the driver opens the order, the button is the next step in the table above.

**Step 3:** A camera opened and closed with no image captured saves nothing, and the button stays as it was.

#### Use Case 4.3: Edge Case — the proof or the delivery cannot be saved

**Step 1:** Driver selects "Capture Proof of Attempt", "Capture Proof of Delivery" or "Mark Delivered", and it cannot be done.

**Step 2:** System saves nothing from that selection, keeps the order's page and shows the notice:

| When | Message |
|---|---|
| The camera does not open, or the image cannot be captured | "We couldn't capture the photo. Try again." |
| The phone cannot read its position though GPS is on | "We couldn't get your location. Try again." |
| The phone cannot reach the System, or the System cannot save it | "We couldn't save this. Check your internet and try again." |

**Step 3:** Driver selects the button again. The order stays "Pending".

#### Use Case 4.4: Edge Case — the order is already delivered

**Step 1:** Driver selects "Mark Delivered" but the System already holds the order as "Delivered": the driver selected twice, or an earlier selection reached the System after the screen showed the button.

**Step 2:** System changes nothing, keeps the first delivery position and time, and shows the trip screen with the notice "This order is already delivered."

### Use Case 5: Keep the GPS on

Who: a logged-in driver. Only the trip screen and the order pages need GPS. The home screen, going on and off duty, and logging out work as in the Driver Login, Duty Start & End PRD.

#### Use Case 5.1: Happy Case — GPS is on

**Step 1:** Driver opens the trip screen or an order's page with GPS on.

**Step 2:** System shows the screen. Nothing about GPS shows.

#### Use Case 5.2: Edge Case — GPS is off

**Step 1:** GPS is off when the driver opens the trip screen or an order's page, or the driver turns it off while on one of them.

**Step 2:** System replaces the screen with the GPS screen: the heading "GPS is off", the line "Turn on GPS to see your trip and orders.", the button "Turn On GPS" and a back arrow to the home screen. The trip screen and the order pages cannot be opened.

**Step 3:** Driver selects "Turn On GPS". System opens the phone's location settings.

**Step 4:** When GPS is on again, System shows the screen the driver was on. A proof the System already saved stays. A camera that was open, with no image captured, is closed and saves nothing.

#### Use Case 5.3: Edge Case — GPS goes off while the app is not on screen

**Step 1:** The driver turns GPS off while the app is closed or in the background.

**Step 2:** The phone sends no position while GPS is off (Use Case 6.2). Nobody is told in this release.

**Step 3:** When the driver next opens the trip screen or an order's page, Use Case 5.2 applies.

### Use Case 6: Track the driver

Who: System. Applies from "Start Trip" (Use Case 2).

#### Use Case 6.1: Happy Case — the System follows the driver

**Step 1:** Driver selects "Start Trip" (Use Case 2.1). The position System records there is the first.

**Step 2:** While the trip is started, the driver is logged in and GPS is on, the phone sends the driver's position to the System at the fixed interval. It does so when the app is on screen and when it is not.

**Step 3:** System records each position with the time it receives it. It holds the latest position as the driver's current position.

**Step 4:** System holds the distance travelled in the trip, in kilometres: the sum of the straight-line distances from each position to the one before it, from the start.

Result: for a started trip, the System holds the driver's current position and the distance travelled. The portal does not show them in this PRD (Side effects).

#### Use Case 6.2: Edge Case — positions are missing

**Step 1:** The phone sends no position: GPS is off, the phone cannot reach the System, or the driver is logged out.

**Step 2:** System records no position for that time and estimates none. The trip stays started.

**Step 3:** When the next position arrives, System adds the straight-line distance from the last position it received to the new one.

### Side effects

- The System records the driver's current position and distance travelled. Showing them to a user in the portal is not in this PRD.
- Collecting payment on a COD order is not in this PRD. "Mark Delivered" does not ask for payment. Dynamic QR and COD Reconciliation add it.
- A delivery that cannot be made now is not in this PRD. Delivery Reschedule Flow and Delivery Failed & RTO Management set the statuses "Rescheduled" and the others, and decide what the driver does with the parcel.
- The position recorded at "Mark Delivered" is the delivery location that Address Quality Interventions stores against the address. Checking that the driver is at the address (Geofencing) and the signal for the Control Tower when a delivery is marked far from it (Order Intake PRD, Use Case 2.6) are not in this PRD.
- Return pickups are not in this PRD. This PRD applies to Hyperlocal Forward only.
- This PRD does not check that the driver collected the parcels: "Start Trip" and the proofs do not depend on a handover scan (Handover Validation).
- Each delivery stores two images. How long they are kept is not decided.
- When a driver ends duty with a started trip or a "Pending" order is an Open point.

### Open points

| Question | Decides |
|---|---|
| When does a trip end, so that tracking stops: when no order on it is "Pending", when the driver ends duty, or by something the driver does? What does the trip screen show after it, and how does a driver start the next one? | Tejas |
| May a driver go off duty while the trip is started or an order is "Pending"? | Tejas |
| Do the trip screen and the order actions work with no connection? Order Intake (Use Case 2.6) assumes a delivery made offline is recorded at the time the driver acted and synced later. This PRD needs a connection for every action. | Tejas |
| Must an order have been handed to the driver by scan (Handover Validation) before the driver can capture its proof of attempt? | Tejas |
| Can the driver retake or replace a proof after capturing it, and does the driver see the image before it is saved? This PRD saves each image as soon as it is captured, with no retake. | Tejas |

## 4. Metrics

| Metric Type | Metric | Definition |
|---|---|---|
| Success | Delivery completion | Orders marked "Delivered" ÷ orders shown on a trip screen, cancelled orders excluded |
| Success | Tracked trip time | Started-trip minutes in which the System received at least one position from the driver ÷ started-trip minutes |
| Lead | Time to start the trip | Median time from the first order showing on a driver's trip screen to the driver selecting "Start Trip", for trips started |
| Lead | Time to deliver an order | Median time from "Capture Proof of Attempt" first selected on an order to "Mark Delivered", for orders delivered |
| Lead | Captures that fail | Selections of "Capture Proof of Attempt" or "Capture Proof of Delivery" that end in a message of Use Case 4.3 ÷ all such selections |
| Check | Deliveries outside the rules | Count of orders marked "Delivered" without a proof of attempt, a proof of delivery or a delivery position, on a trip that was not started, or more than once |
| Check | Actions on an order that is not the driver's | Count of proofs and deliveries recorded for an order that was not allocated to that driver at that time |
| Check | Actions with GPS off | Count of proofs of attempt, deliveries and trip starts saved with no position |

## 5. Rollout & Stage Gates

| Stage | Intent | Rollout Description | Scale Criteria | Kill Criteria |
|---|---|---|---|---|
| 1 | Prove the trip flow with a few drivers | A few Last mile drivers of the first cutover location, logged in and on duty, get test orders allocated by an ops user in the portal. They start the trip, open each order, capture the proofs and mark it delivered. How many drivers is not yet decided. Shipsy still handles real orders. | Delivery completion: target to be set from baseline. Tracked trip time: target to be set from baseline. | Deliveries outside the rules: any. Actions on an order that is not the driver's: any. Actions with GPS off: any. |
| 2 | Every driver of the first cutover location | The location's Last mile and Both drivers deliver its real orders in the rider app. | Same as Stage 1. | Same as Stage 1. |
| 3 | Every cutover location | Each location's drivers deliver in the rider app from the location's cutover. | Same as Stage 1. | Same as Stage 1. |

## 6. Decisions

| # | Decision | Where in this PRD |
|---|---|---|
| 1 | The trip screen holds every order currently allocated to the driver, delivered ones included, one card for each, in the order they were allocated. | Use Case 1 |
| 2 | A card shows the order ID, the payment mode, the cold-chain tag and the status tag, and a chevron to the order's page. The address and the call are on the page. | Use Cases 1, 3 |
| 3 | The driver starts the trip explicitly with "Start Trip". Until then the cards show and the chevrons cannot be selected. The trip belongs to the driver. | Terms, Use Case 2 |
| 4 | A delivery takes three steps in this order: a proof of attempt (image and position), a proof of delivery (image), "Mark Delivered" (position). The button's label says the next step. | Use Case 4 |
| 5 | Every action needs a connection in this release. The System saves a proof or a delivery only when it receives it. | Terms, Use Cases 2.2, 4.3 |
| 6 | GPS must be on. With GPS off, the trip screen and the order pages cannot be opened. The home screen, duty and log out still work. | Use Case 5 |
| 7 | The System tracks the driver from "Start Trip": a position at a fixed interval, the latest as the current position, and the distance as the sum of straight-line distances between positions. A gap is not estimated. | Use Case 6 |
| 8 | "Call Customer" calls through the app, and the driver does not see the Customer's number. | Use Case 3 |
| 9 | Not in this PRD: a delivery that cannot be made now, payment on a COD order, return pickups, the portal view of the driver's position, Geofencing and the Handover Validation check. | Use Cases intro, Side effects |
