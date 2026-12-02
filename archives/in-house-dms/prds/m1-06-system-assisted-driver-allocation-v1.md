---
**Document:** System Assisted Driver Allocation
**Type:** Executable PRD
**Version:** v1
**Date:** 2026-12-02
**Status:** Draft
**Author:** Tejas Bhalerao

| Version | Date | Changes |
|---|---|---|
| v1 | 2026-12-02 | Initial draft: the trip dashboard, creating a trip and assigning it. More use cases are added as the scope is clarified. |
---

# [PRD] System Assisted Driver Allocation

**Systems:** Allocation (the trip and the orders given to the driver; Context holds courier and warehouse allocation only) · Tracking (the order's place and status) · User Management · Driver Management · Rider app (new, no Context) · **Verticals:** Hyperlocal Forward

**Contents**

- [1. Objective](#1-objective)
- [2. Why Now](#2-why-now)
- [3. Use Cases](#3-use-cases)
  - [Use Case 1: See and find trips](#use-case-1-see-and-find-trips)
  - [Use Case 2: Create a trip](#use-case-2-create-a-trip)
  - [Use Case 3: Assign a trip](#use-case-3-assign-a-trip)
  - [Side effects](#side-effects)
  - [Open points](#open-points)
- [4. Metrics](#4-metrics)
- [5. Rollout & Stage Gates](#5-rollout--stage-gates)
- [6. Decisions](#6-decisions)

## 1. Objective

Every trip a user creates in the portal is assigned to a driver who can take it, with every order on it scanned.

## 2. Why Now

Shipsy handles Truemeds' rider allocation today: a Dispatcher or DC Executive creates a batch by hand in the CRM portal and gives it to the driver in front of them. Leadership has decided to build the rider app in house and end the dependency on Shipsy.

The in-house portal can create users and drivers (User Management and Driver Management PRDs), and the rider app has login, duty and a trip screen (Driver Login, Duty Start & End and Trip Flow PRDs). Nothing joins them. A user cannot put orders on a trip or give it to a driver, so no order reaches a driver's app. How long it takes to assign a trip, and how often a trip is given to a driver who cannot serve its orders, are not measured today.

Every later part of the delivery journey starts from an order on a driver's trip. Serving locations grow from 39 to 150 in the next 15 months, and the share of orders on Shipsy is projected to rise from 30% to above 50%. The first cutover location cannot cut over until a user can give its orders to its drivers in the portal.

## 3. Use Cases

**What this PRD covers**

This PRD adds one module to the Hyperlocal Fleet Management Portal, Trip management:

- How a user sees and finds trips (Use Case 1).
- How a user creates a trip: chooses the trip leg, the hub and the driver, scans the orders and creates the trip (Use Case 2).
- How a user assigns a trip to its driver, and what happens when something changes first (Use Case 3).

**Who it applies to**

- Every user whose role holds Trip management, in Hyperlocal Forward.

**Not in this PRD**

- Return pickups. A pickup has no parcel at the hub to scan.
- Hyperlocal Reverse.
- Changing the driver or the orders of a Created trip. A user cancels the trip and creates a new one (Use Case 3.5).

**Covered in other PRDs**

- Moving an order to another driver or taking it off a trip: Manual Trip Replanning.
- The System grouping orders into trips, sequencing the stops and choosing the driver: Batch Creation, Route Optimisation and Automated Driver Allocation (Milestone 2).
- What the driver sees and does on the trip: Trip Flow. Login and duty: Driver Login, Duty Start & End.
- The handover scans between people: Handover Validation.

**Terms**

| Term | Meaning |
|---|---|
| User | A person who signs in to the portal and whose role holds Trip management. |
| Hub | A serving location: a warehouse or a DC (User Management PRD). |
| Own list | The hubs set for the user's email in User Management. A user with "All locations" has every hub on their own list. |
| Serving location dropdown | The dropdown in the top bar of the portal. It narrows a screen to one hub, or to all of the user's hubs when "All serving locations" is selected (User Management PRD, Use Case 5). |
| Order | The shipment the System creates for an order placed on Truemeds. It carries one AWB (Order Intake, AWB Generation & Print PRD). |
| Order barcode, AWB barcode | The two barcodes on an AWB label. The order barcode is the second one and holds the Order ID. The AWB barcode holds the AWB number. The user scans the order barcode. |
| Gun scanner | A barcode scanner connected to the user's computer. It enters the code it reads into the scan field. |
| Scan | The user reading an order barcode with the gun scanner on page 2 of Create trip (Handover Validation). |
| Path | How an order moves, which the System resolves from its delivery pincode: direct from the warehouse to the Customer, via one DC, or via two DCs (Order Intake PRD). A DC after the hub is a DC that comes later on the order's path than the trip's hub. |
| Driver type | Last mile, Mid mile or Both (Driver Management PRD). Only a Last mile or Both driver can use the rider app. |
| Rider app | The app drivers use (Driver Login, Duty Start & End PRD). |
| On duty | The duty status a Last mile or Both driver sets in the rider app. A Mid mile driver has no duty status (Driver Login, Duty Start & End PRD). |
| Pincode served | A Last mile or Both driver serves at least one and at most 100 pincodes, set in Driver Management. A Mid mile driver serves none. |
| Trip | The orders one driver takes from one hub for one trip leg. The Order Intake PRD calls it a batch. |
| Trip ID | The number the System gives a trip when the user creates it. It shows as "Trip #{Trip ID}". |
| Trip leg | Mid mile or Last mile. A Mid mile trip takes orders from the hub to the next DC on their path. A Last mile trip takes orders from the hub to the Customer. |
| Mid-Mile Driver | The driver of a Mid mile trip, whether the driver's type is Mid mile or Both. |
| Trip status | Created, Assigned, Started, Ended or Cancelled (table below). |
| Open trip | A trip from the moment it is created until it Ends or is Cancelled. |
| Ready to go on a trip | An order the System holds at the trip's hub, with no open trip having it: handed over at a warehouse, scanned in at a DC, or back at the hub after a failed delivery. |
| Order status "Assigned" | The status an order has on the driver's trip until the driver scans it in the rider app (Trip Flow PRD). |
| Page 1, page 2 | The two pages of Create trip: page 1, Trip details, and page 2, Scan orders (Use Case 2.1). |
| Chevron | The arrow at the end of a row of a list. Selecting it opens the row. |
| Sheet | A box that opens over the page and asks the user to choose before anything happens (Use Case 3.5). |

| Trip status | The trip has it when | Set by |
|---|---|---|
| Created | A user created it and has not assigned it. Its orders are on it. No driver sees it | Use Case 2 |
| Assigned | A user assigned it. A Last mile driver has not started it | Use Case 3 |
| Started | The Last mile driver started it | Trip Flow |
| Ended | The Last mile driver ended it, or every order moved off it | Trip Flow |
| Cancelled | A user cancelled it, or every order left it, while it was Created | Use Cases 3.5, 3.6 |

**Rules for every use case**

| Rule | What happens |
|---|---|
| Who can act | Trip management is held at launch by Admin, Central Logistics Ops, Control Tower, Regional Manager and Executive, and not by Finance (User Management PRD, Use Case 6). Every user whose role holds it can do everything in it for the hubs on their own list. |
| Hubs | The Hub field offers only the hubs on the user's own list. The trip dashboard shows only the hubs the serving location dropdown covers. A trip of another hub shows "You don't have access to this location." (Use Case 1.5). |
| Checks | The System rejects a scan, a driver or an action that does not fit, says why and records nothing. No user can override it. |
| One trip for an order | An order is on one open trip at a time. |
| Time of a scan | The System records the time it receives each scan, from its own clock. |
| The driver's app | The rider app shows what a user does here as soon as the user does it (Trip Flow PRD). |

**Messages and limits**

- A message in quotes is shown on the screen. A word in braces, such as {Order ID}, is filled in by the System.
- A message about a field shows under the field.
- A toast is a short message at the bottom of the screen that clears after about 4 seconds. A message that confirms or refuses an action shows as a toast.
- A message about a scan shows in a notice above the scan field with the button "OK". The scan field takes no scan until the user selects "OK" (Handover Validation).
- While a button waits for the System, its label changes and it cannot be selected again: "Creating trip…" for "Create trip", "Assigning…" for "Assign trip" and "Cancelling…" for "Cancel trip" in its sheet.
- The limits are fixed values: 10, 20, 50 or 100 trips to a page. A trip has no limit on its orders.

### Use Case 1: See and find trips

Who: any user whose role holds Trip management and who has at least one hub on their own list.

#### Use Case 1.1: Happy Case — a user opens the trip dashboard

**Step 1:** User selects "Trip management" in the menu.

**Step 2:** System shows the trip dashboard: one row per trip of the hubs on the user's own list that the serving location dropdown covers.

**Step 3:** Each row shows: Trip ID, Trip leg, Hub, Driver, Orders (the number of orders on the trip), Status and Created (date and time), and a chevron.

**Step 4:** The list shows the newest trips first. Above it are four filters, Trip ID, Driver name, Trip leg and Status, a choice of trips to a page (10, 20, 50 or 100, starting on 20), and the button "Create trip".

#### Use Case 1.2: Happy Case — a user filters the list

**Step 1:** User types in the Trip ID or Driver name filter, or chooses a Trip leg or a Status. Trip ID and Driver name start empty. Trip leg and Status start on "All".

**Step 2:** System shows the trips that match every filter that has a value, together:

| Filter | Matches |
|---|---|
| Trip ID | Trips whose Trip ID contains the text |
| Driver name | Trips whose driver's name contains the text, ignoring letter case and spaces |
| Trip leg | Trips of that trip leg |
| Status | Trips with that status: Created, Assigned, Started, Ended or Cancelled |

**Step 3:** User clears a filter, or sets Trip leg or Status back to "All". System widens the list again.

#### Use Case 1.3: Edge Case — no trip to show

**Step 1:** The hubs the dropdown covers have no trip at all. System shows only "No trips yet." and the button "Create trip", with no filters or page size.

**Step 2:** A filter matches no trip. System shows "No trips found." and keeps the filters.

#### Use Case 1.4: Happy Case — a user opens a trip

**Step 1:** User selects the chevron on a row of the trip dashboard.

**Step 2:** System shows the trip page. At the top are the title "Trip #{Trip ID}" and a "Back" button.

**Step 3:** System shows the details, then the orders:

| Part | Shows |
|---|---|
| Details | Trip ID, Trip leg, Hub, Driver (name and driver ID), Status, Created (date and time) |
| Orders | One row per order on the trip, with Order ID, Pincode and Scanned at (the time of the scan) |

**Step 4:** On a trip with the status Created, the page also has the buttons "Assign trip" and "Cancel trip". On any other status it has neither.

**Step 5:** User selects "Back" to return to the trip dashboard.

#### Use Case 1.5: Edge Case — the user opens a trip of a hub that is not on their list

**Step 1:** User opens a trip's page, for example from a saved link, and the trip's hub is not on the user's own list.

**Step 2:** System shows no data about the trip and shows: "You don't have access to this location."

### Use Case 2: Create a trip

Who: any user whose role holds Trip management and who has at least one hub on their own list. Precondition: the user holds the parcels of the trip and a gun scanner is connected to their computer.

#### Use Case 2.1: Happy Case — a user creates a Last mile trip

**Step 1:** User selects "Trip management" in the menu. System shows the trip dashboard (Use Case 1.1).

**Step 2:** User selects "Create trip".

**Step 3:** System shows page 1, Trip details, with these fields: Trip leg, a list of "Mid mile" and "Last mile"; Hub, a list of the hubs on the user's own list; Driver, a list that is empty until a trip leg and a hub are chosen. It shows the buttons "Start scanning" and "Cancel".

**Step 4:** User chooses "Last mile" and a hub. System fills the Driver list with the drivers of that hub whose type is Last mile or Both and who are on duty. Each entry shows the driver's name and driver ID. When the user changes the trip leg or the hub, System clears the Driver.

**Step 5:** User chooses a driver and selects "Start scanning".

**Step 6:** System checks the three fields (Use Case 2.3). All checks pass.

**Step 7:** System shows page 2, Scan orders, with: the title "Scan orders"; under it the line "{Trip leg} · {Hub name} · {Driver name}"; the field "Order ID", with the cursor in it; the counter "Orders scanned: 0"; a table with the columns "#", "Order ID", "Pincode" and "Scanned at"; and the buttons "Create trip" and "Cancel". "Create trip" cannot be selected until one order is scanned.

**Step 8:** User scans the order barcode on a parcel with the gun scanner.

**Step 9:** System checks the scan (Use Case 2.4). All checks pass.

**Step 10:** System adds the order to the top of the table with its Order ID, its delivery pincode and the time of the scan. It adds one to the counter and keeps the cursor in the field. Each row has the button "Remove" (Use Case 2.6).

**Step 11:** User scans every other parcel of the trip, one by one. For each scan System does Steps 9 and 10.

**Step 12:** User selects "Create trip".

**Step 13:** System checks the driver and every order again (Use Case 2.7). All checks pass.

**Step 14:** System creates the trip with a new Trip ID and the status Created, puts every scanned order on it, opens the trip page (Use Case 1.4) and shows "Trip #{Trip ID} created."

**Step 15:** User goes on to assign the trip (Use Case 3.1).

Result: a trip with the status Created and its orders on it. No driver sees it yet. Its orders cannot go on another trip.

#### Use Case 2.2: Happy Case — a user creates a Mid mile trip

**Step 1:** User selects "Trip management" in the menu. System shows the trip dashboard (Use Case 1.1).

**Step 2:** User selects "Create trip".

**Step 3:** System shows page 1, Trip details, as in Use Case 2.1, Step 3.

**Step 4:** User chooses "Mid mile" and a hub. System fills the Driver list with the drivers of that hub whose type is Mid mile or Both. It does not ask for duty: a Mid mile driver has no duty status. Each entry shows the driver's name and driver ID. When the user changes the trip leg or the hub, System clears the Driver.

**Step 5:** User chooses a driver and selects "Start scanning".

**Step 6:** System checks the three fields (Use Case 2.3). All checks pass.

**Step 7:** System shows page 2, Scan orders, as in Use Case 2.1, Step 7, with "Mid mile" in the line under the title.

**Step 8:** User scans the order barcode on a parcel with the gun scanner.

**Step 9:** System checks the scan (Use Case 2.4). All checks pass.

**Step 10:** System adds the order to the top of the table with its Order ID, its delivery pincode and the time of the scan. It adds one to the counter and keeps the cursor in the field.

**Step 11:** User scans every other parcel of the trip, one by one. For each scan System does Steps 9 and 10.

**Step 12:** User selects "Create trip".

**Step 13:** System checks the driver and every order again (Use Case 2.7). All checks pass.

**Step 14:** System creates the trip with a new Trip ID and the status Created, puts every scanned order on it, opens the trip page (Use Case 1.4) and shows "Trip #{Trip ID} created."

**Step 15:** User goes on to assign the trip (Use Case 3.2).

Result: a trip with the status Created and its orders on it. Its orders cannot go on another trip.

#### Use Case 2.3: Edge Case — the trip details fail a check

**Step 1:** User chooses a trip leg and a hub, or selects "Start scanning" on page 1.

**Step 2:** System finds that a check fails.

**Step 3:** System stays on page 1, keeps what the user entered, and shows the message for each failed check under its field:

| Check that fails | Message |
|---|---|
| No trip leg is chosen | "Choose a trip leg." |
| No hub is chosen | "Choose a hub." |
| No driver is chosen | "Choose a driver." |
| The Driver list is empty for Last mile | "No Last mile driver is on duty at this hub." |
| The Driver list is empty for Mid mile | "No Mid mile driver at this hub. Ask a user who has Driver management to create one." |
| The driver chosen no longer fits: the driver's type, duty or hub changed after the list was filled | "This driver can no longer take this trip. Choose another." |

**Step 4:** User corrects the page and selects "Start scanning" again. The user cannot go on until every check passes. For an empty Last mile list, the user asks a Last mile or Both driver of the hub to go on duty in the rider app (Driver Login, Duty Start & End PRD), then chooses the hub again.

#### Use Case 2.4: Edge Case — a scan does not fit

**Step 1:** User scans a barcode on page 2.

**Step 2:** System checks it against the table below, in order, for the trip leg. The first check that fails stops the checks.

**Step 3:** System adds nothing, shows the message in a notice above the scan field with the button "OK", and takes no scan until the user selects "OK".

**Step 4:** User selects "OK" and sets the parcel aside: it does not go on this trip. The cursor returns to the scan field and the user scans the next parcel.

| # | The check that fails | Trip leg | Message |
|---|---|---|---|
| 1 | The code is the AWB number of an order | Both | "This is the AWB barcode. Scan the order barcode." |
| 2 | The code is the Order ID of no order | Both | "No order found for this barcode." |
| 3 | The order is already in the table of page 2 | Both | "Order {Order ID} is already scanned." |
| 4 | The order is cancelled | Both | "Order {Order ID} was cancelled." |
| 5 | The order is on an open trip | Both | "Order {Order ID} is already on Trip #{Trip ID}." |
| 6 | The order is not ready to go on a trip at the trip's hub | Both | "Order {Order ID} cannot go on this trip. The System shows it {place}." |
| 7 | The order's path has no DC after the trip's hub, or the order has no resolved path | Mid mile | "Order {Order ID} has no DC to go to after {Hub name}." |
| 8 | The order's path has a DC after the trip's hub | Last mile | "Order {Order ID} goes to {DC name} first. Put it on a Mid mile trip." |
| 9 | The order's delivery pincode is not one the driver serves | Last mile | "Order {Order ID} is for pincode {Pincode}. {Driver name} does not serve it." |

{place} is the System's record of where the order is, in words, for example "at Pune DC", "with a driver", "on hold" or "delivered".

#### Use Case 2.5: Edge Case — a scan cannot be checked

**Step 1:** User scans a barcode on page 2.

**Step 2:** The System cannot answer, or fails to check the scan.

**Step 3:** System adds nothing and shows in the notice, with the button "OK": "Scanning failed due to a technical error. Please try again." The scan field takes no scan until the user selects "OK".

**Step 4:** User selects "OK" and scans the same parcel again.

#### Use Case 2.6: Edge Case — the user removes an order, cancels or leaves

**Step 1:** User selects "Remove" on a row of page 2. System removes the row and takes one off the counter. The order can be scanned again. It asks nothing first.

**Step 2:** User selects "Cancel" on page 1 or page 2. System returns to the trip dashboard and creates nothing. What the user scanned is dropped.

**Step 3:** User closes the tab, refreshes the page, signs out, or is signed out by the System. Everything entered and scanned is lost.

**Step 4:** Nothing is saved until "Create trip" passes every check. If "Create trip" is selected twice, System creates one trip: the button reads "Creating trip…" and cannot be selected again, and a second request finds every order on that trip (Use Case 2.4, check 5).

#### Use Case 2.7: Edge Case — something changes before "Create trip"

**Step 1:** User selects "Create trip" some time after the first scan.

**Step 2:** System checks the driver and every order again. It finds that the driver no longer fits, or that an order no longer passes checks 4 to 9 of Use Case 2.4.

**Step 3:** System creates nothing and keeps page 2.

**Step 3.A:** For the driver, System shows the message below. The user selects "Cancel" and starts again (Use Case 2.1).

**Step 3.B:** For orders, System marks each row that fails with the message of its check (Use Case 2.4) and shows above the table: "{n} orders can no longer go on this trip. Remove them to go on." "Create trip" cannot be selected while a row is marked. User selects "Remove" on each marked row and selects "Create trip" again.

| What fails | Message |
|---|---|
| The driver's type no longer fits the trip leg, or for Last mile the driver is off duty | "{Driver name} can no longer take this trip." |
| For Last mile, the driver no longer serves the pincode of an order | "{Driver name} no longer serves the pincode of Order {Order ID}." |

### Use Case 3: Assign a trip

Who: any user whose role holds Trip management and who has the trip's hub on their own list. Precondition: the trip has the status Created.

#### Use Case 3.1: Happy Case — a user assigns a Last mile trip

**Step 1:** User opens the Created trip: right after creating it (Use Case 2.1, Step 14), or from the trip dashboard (Use Case 1.4). The page has the buttons "Assign trip" and "Cancel trip".

**Step 2:** User selects "Assign trip".

**Step 3:** System checks the driver and every order again (Use Case 3.3). All checks pass.

**Step 4:** System sets the trip to Assigned and sets the status of each order to "Assigned" on the driver's trip (Trip Flow PRD).

**Step 5:** System updates the driver's app as soon as the user selects "Assign trip". The app shows the splash "Trip assigned" and then the trip screen, whichever screen the driver was on (Trip Flow PRD, Use Case 1.1).

**Step 6:** System opens the trip page with the status Assigned and shows "Trip #{Trip ID} assigned to {Driver name}." The page has no "Assign trip" and no "Cancel trip".

Result: the driver holds the trip, and every order is "Assigned" on it. The driver scans the orders in the rider app and starts the trip (Trip Flow PRD, Use Cases 9 and 2).

#### Use Case 3.2: Happy Case — a user assigns a Mid mile trip

**Step 1:** User opens the Created trip: right after creating it (Use Case 2.2, Step 14), or from the trip dashboard (Use Case 1.4). The page has the buttons "Assign trip" and "Cancel trip".

**Step 2:** User selects "Assign trip".

**Step 3:** System checks the driver and every order again (Use Case 3.3). All checks pass.

**Step 4:** System sets the trip to Assigned. System knows each order is with the Mid-Mile Driver and on its way to the DC (Order Intake PRD, Use Case 2.4, row D1).

**Step 5:** System shows the trip in no rider app. A Mid mile trip never shows in the rider app, whatever the driver's type.

**Step 6:** System opens the trip page with the status Assigned and shows "Trip #{Trip ID} assigned to {Driver name}." The page has no "Assign trip" and no "Cancel trip".

Result: the trip is with the driver, and its orders are on their way to the DC.

#### Use Case 3.3: Edge Case — something changes before "Assign trip"

**Step 1:** User selects "Assign trip" some time after creating the trip.

**Step 2:** System checks the driver (Use Case 2.7) and the orders on the trip.

**Step 3:** System finds that the driver no longer fits, or that the orders on the trip are not the orders the page showed because an order left the trip (Use Case 3.6).

**Step 4:** System assigns nothing.

**Step 4.A:** For the driver, System keeps the page and shows the message of Use Case 2.7. User selects "Cancel trip" (Use Case 3.5) and creates a new trip (Use Case 2.1 or 2.2).

**Step 4.B:** For the orders, System updates the page and shows: "The orders of this trip have changed. Check the trip and select "Assign trip" again." User checks the orders and selects "Assign trip" again.

**Step 4.C:** For a trip that is no longer Created, because another user assigned or cancelled it, System updates the page to the trip's status and shows "This trip is no longer Created." The same message shows when the user selects "Cancel trip" on such a page (Use Case 3.5).

#### Use Case 3.4: Edge Case — the driver already has a trip that has not ended

**Step 1:** User selects "Assign trip" for a Last mile trip, and the driver already has a Last mile trip that is Assigned or Started.

**Step 2:** System checks the driver and the orders (Use Case 3.3). All checks pass.

**Step 3:** System adds the orders to the driver's trip. That trip keeps its Trip ID and its status. The driver's app shows each order as a new card in "Assigned" with the toast "Order {Order ID} was added to your trip." (Trip Flow PRD, Use Case 1.2).

**Step 4:** The trip created here takes the status of the driver's trip, now and each time it changes. Its page shows "Added to Trip #{Trip ID}." and its orders.

**Step 5:** System shows "Trip #{Trip ID} assigned to {Driver name}."

#### Use Case 3.5: Edge Case — a user cancels a Created trip

**Step 1:** User opens a Created trip and selects "Cancel trip".

**Step 2:** System asks first. A sheet opens with the title "Cancel trip?", the line "Its {n} orders can then go on another trip.", the button "Cancel trip" and the button "Keep trip".

**Step 3:** User selects "Cancel trip". System sets the trip to Cancelled, frees its orders to go on a trip again, returns to the trip dashboard and shows "Trip #{Trip ID} cancelled."

**Step 4:** A user who selects "Keep trip", the close icon or the space outside the sheet does not cancel it. The sheet closes and nothing else changes.

#### Use Case 3.6: Edge Case — the Customer cancels an order on a Created trip

**Step 1:** The Customer cancels an order that is on a Created trip (Order Intake PRD, Use Case 2.9).

**Step 2:** System takes the order off the trip. When no order is left, System sets the trip to Cancelled.

**Step 3:** A user who has the trip page open sees the change on their next action: the row is gone, the Orders count is one less, and a notice shows "Order {Order ID} was cancelled and removed from this trip." A Cancelled trip shows no "Assign trip".

**Step 4:** The user who holds the cancelled parcel sends it back (Order Intake PRD, Use Case 2.9, row I1).

#### Use Case 3.7: Edge Case — the user does not assign the trip

**Step 1:** User creates a trip and does not assign it.

**Step 2:** The trip stays Created. Its orders stay on it and cannot go on another trip. System does nothing by itself and nobody is told.

**Step 3:** Any user who has the trip's hub on their own list finds the trip on the trip dashboard with the Status filter "Created", opens it, and assigns it (Use Case 3.1) or cancels it (Use Case 3.5).

### Side effects

- A Created trip holds its orders until it is assigned or cancelled. A parcel handed to the driver without a scan is not on the trip: the driver's scan in the app finds it is not on the trip (Trip Flow PRD, Use Case 9.2).
- A Last mile trip needs an on-duty driver, as the Driver Login, Duty Start & End PRD says allocation will. A Mid mile driver has no duty status.
- A later change of the driver's type, hub or pincodes does not change a trip that is Assigned, Started or Ended.
- When suspension and exit ship in Driver Management, a suspended or exited driver must not be in the Driver list. That is not in this PRD.
- The Trip Flow PRD says the System creates the trip when the user scans the orders and selects "Assign Driver". Here the System creates it at "Create trip" and gives it to the driver at "Assign trip", where the status "Assigned" is set. The Trip Flow PRD is not changed here.
- The Order Intake PRD (Decision 18, rows D1 to D9) says the System records no Mid-Mile Driver. This PRD records the Mid-Mile Driver on a Mid mile trip. The Order Intake PRD is not changed here.

### Open points

| Question | Decides |
|---|---|
| What ends a Mid mile trip, and does it have a destination DC? Without one, a Mid mile trip can hold orders for different DCs. | Tejas |
| A driver with a Last mile trip that has not ended is assigned a second trip: do its orders join the first trip (Use Case 3.4), as in the Trip Flow PRD, or is a second trip refused? May a Both driver hold a Mid mile and a Last mile trip at once? | Tejas |
| Is the scan on page 2 also the handover scan of Handover Validation, from the user to the driver? If it is, that PRD builds no second scan at the bin. | Tejas |
| A barcode that does not scan, such as a damaged label: may the user type the Order ID? Typing removes the check that the parcel is in hand. | Tejas |

## 4. Metrics

| Metric Type | Metric | Definition |
|---|---|---|
| Success | Trips assigned | Trips that were assigned ÷ trips created and not cancelled |
| Success | Time to assign a trip | Median time from a user selecting "Start scanning" to the System assigning the trip, for trips assigned |
| Lead | Scans accepted | Scans accepted ÷ scans received on page 2 |
| Lead | Scans rejected for a pincode | Scans rejected because the driver does not serve the order's pincode ÷ scans received on page 2 of a Last mile trip |
| Lead | Orders removed after a scan | Orders removed with "Remove" ÷ orders accepted on page 2 |
| Check | Orders on more than one open trip | Count of orders that are on more than one open trip |
| Check | Orders whose pincode the driver does not serve | Orders on an Assigned, Started or Ended Last mile trip whose delivery pincode was not one the driver served when the trip was assigned ÷ orders on such trips |
| Check | Trips given to a driver the trip leg does not allow | Count of Assigned trips whose driver's type did not fit the trip leg, or, for Last mile, who was off duty, when the trip was assigned |
| Check | Trips left Created | Trips still Created at the end of the day they were created ÷ trips created |
| Check | Changes outside the user's hubs | Count of trips created, assigned or cancelled by a user whose own list does not include the trip's hub |

## 5. Rollout & Stage Gates

| Stage | Intent | Rollout Description | Scale Criteria | Kill Criteria |
|---|---|---|---|---|
| 1 | Prove creating and assigning trips with a few drivers | Users of the first cutover location create and assign trips of test orders for a few Last mile drivers, who are logged in and on duty and see them in the rider app (Trip Flow PRD), and for a Mid mile driver. Shipsy still handles real orders. | Trips assigned: target to be set from baseline. Time to assign a trip: target to be set from baseline. | Orders on more than one open trip: any. Orders whose pincode the driver does not serve: any. Trips given to a driver the trip leg does not allow: any. Trips left Created: threshold not yet set. Changes outside the user's hubs: threshold not yet set. |
| 2 | Every driver of the first cutover location | Users give the location's real orders to its drivers through trips. | Same as Stage 1. | Same as Stage 1. |
| 3 | Every cutover location | Each location's users give its real orders to its drivers through trips from the location's cutover. | Same as Stage 1. | Same as Stage 1. |

## 6. Decisions

| # | Decision | Where in this PRD |
|---|---|---|
| 1 | A trip is made in two steps. "Create trip" saves the scanned orders on a trip with the status Created. "Assign trip" gives it to the driver. | Use Cases 2, 3 |
| 2 | A trip has a trip leg, Mid mile or Last mile, and the Driver list follows it: Last mile or Both drivers who are on duty for Last mile, Mid mile or Both drivers for Mid mile. Drivers are those of the trip's hub. | Use Cases 2.1, 2.2, 2.3 |
| 3 | The user scans the order barcode, not the AWB barcode. A message about a scan stays until the user selects "OK", and no scan is taken until then. | Use Cases 2.1, 2.4 |
| 4 | The System rejects every scan that does not fit, and no user can override it. | Use Case 2.4 |
| 5 | An order is on one open trip at a time. | Terms, Use Case 2.4 |
| 6 | An order on a Last mile trip must be for a pincode the driver serves. An order whose path has a DC after the hub goes on a Mid mile trip first. | Use Case 2.4 |
| 7 | A Created trip can only be assigned or cancelled. A user cancels it and creates a new one to change its driver or its orders. | Use Cases 3.3, 3.5 |
| 8 | A Last mile trip given to a driver who has a trip that has not ended joins that trip. | Use Case 3.4 |
| 9 | A Mid mile trip never shows in the rider app. | Use Case 3.2 |
| 10 | Trip management is held at launch by Admin, Central Logistics Ops, Control Tower, Regional Manager and Executive, and not by Finance. | Terms |
