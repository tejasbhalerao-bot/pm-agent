/* ---------- Cases dock (same pattern as the Rider App Prototype and the portal prototypes) ---------- */
var D = { open: true, mode: 'list', sc: null, done: {}, note: '', sysOpen: false, svOpen: true };
var PRD_URL = 'https://claude.ai/artifact/2VfPpJ9L9bKNN1cB29Bwuj';
var GROUPS = [
  { k: '1', t: 'Use Case 1 · See the trip and its orders' },
  { k: '2', t: 'Use Case 2 · Start and end the trip' },
  { k: '3', t: 'Use Case 3 · Act on an order from its card' },
  { k: '4', t: 'Use Case 4 · Deliver an order with proof' },
  { k: '5', t: 'Use Case 5 · Keep the GPS on' },
  { k: '6', t: 'Use Case 6 · Track the driver' },
  { k: '7', t: 'Use Case 7 · See the trip history' },
  { k: '8', t: 'Use Case 8 · See a splash at a change of screen' },
  { k: '9', t: 'Use Case 9 · Scan the orders before the trip starts' }
];
var CASES = [
  /* ---- Use Case 1 ---- */
  { id: 'assign', g: '1', no: '1.1', title: 'The trip opens when an ops user assigns it', brief: 'An ops user scans five orders, one of them a Pickup, and selects Assign Driver. The driver is on the home screen.',
    steps: [{ label: 'Ops user scans 5 orders and selects Assign Driver', act: 'assign' }, 'Look at the trip screen.', 'Look at the Pickup card, under "Pending". Select it.', { label: 'Close the app and open it again', act: 'reopen' }, { label: 'Log the driver out', act: 'relogin' }, 'Select Log in (a stand-in for the login of the Driver Login PRD).'],
    see: ['The app opens the trip screen by itself, whichever screen the driver was on.', 'A light blue splash shows first for 2.5 seconds: a bike drives in from the left, pauses at the centre under "New Trip" and "5 orders", and drives off to the right.', 'The title is "Trip #12345". The four drops sit in "Assigned (4)" at the top, and the Pickup, which is not scanned, in "Pending (1)". An "Assigned" card is the shorter card: the pin, the order ID with its line, the amount and the address box, with no button and no chevron. A "Pending" card is the card of the Rider Orders artifact: a pin with an arrow (red, pointing down, for a drop; green, pointing up, for a pickup; a snowflake badge on a cold order), "Order #{Order ID}" with the line "Drop • Cold • COD" under it, the amount and a chevron at the right (on a card that opens), and a grey box with the label "Address" and the address. Before the trip is started the box holds the address as text: no Navigate, no call icon, no copy and no "Deliver". After the start it also holds a small copy icon right after the last word of the address, a round Navigate button and a round call button (a phone, no text), and the primary button "Deliver" is at the bottom right of a card that opens. The space on its left is empty on purpose. A tap anywhere on the card, but on a button, opens it, and so does "Deliver".', 'The Pickup card: a green pin with an up arrow and the line "Pickup • Prepaid". After the start its address box has Navigate, copy and the call icon, and no "Deliver". It has no chevron, and selecting it does nothing: a pickup has no camera in this PRD.', 'The button "Scan orders" is at the bottom, in place of the slider "Start Trip" (case 9.1). There is no line of text under the header, no back arrow and no button to the home screen.', 'After the app is closed and opened, or the driver logs in again, it opens on the trip screen.'] },
  { id: 'add', g: '1', no: '1.2', title: 'An order is added to the trip', brief: 'An ops user adds an order to a trip that is already started.',
    steps: ['Select the first card, choose a pill and select Continue: the camera opens.', { label: 'Ops user adds an order', act: 'add' }, 'Select the close icon at the top left.', 'Select the new card.'],
    see: ['A toast reads "Order 10248186 was added to your trip." on the screen the driver is on, here the camera, and goes by itself after 4 seconds. The driver stays in the camera.', 'On the trip screen the new card is at the bottom of "Assigned", at the top of the screen. The trip is not started again: the slider still reads "End Trip", and the heading "Assigned (1)" has the button "Scan orders" (case 9.8).', 'The new card is "Assigned": selecting it does nothing. No splash shows.'] },
  { id: 'moved', g: '1', no: '1.3', title: 'An order moves to another driver', brief: 'An ops user moves orders away from the driver.',
    steps: [{ label: 'Ops user moves one order', act: 'moveone' }, { label: 'Ops user moves two orders', act: 'movetwo' }, 'Select a card, choose a pill and select Continue: the camera opens.', { label: 'Ops user moves an order the driver is not on', act: 'moveone' }, 'Select the close icon.'],
    see: ['The card of each moved order is gone as soon as the ops user acts. A toast reads "Order 10248163 was moved to another driver." for one order and "2 orders were moved to another driver." for more.', 'A driver in another order’s camera stays in it. The toast shows there, and the moved cards are gone when the driver goes back.', 'The trip keeps "Trip #12345" and stays started (the slider reads "End Trip"). Tracking goes on: the System view keeps adding positions.'] },
  { id: 'movedhere', g: '1', no: '1.4', title: 'The driver is on the order that moves', brief: 'The order moves while the driver is in its camera or on its review screen.',
    steps: ['Select the first card, choose a pill and select Continue, and take the photograph, so the review screen shows.', { label: 'Ops user moves the order the driver is on', act: 'movehere' }, 'Try it again from the camera, with the next order.'],
    see: ['The review screen (or the camera) closes at once. The trip screen shows without that card.', 'A toast reads "Order 10248163 was moved to another driver." The photograph is dropped: the System view shows no proof for the order.'] },
  { id: 'stalecard', g: '1', no: '1.5', title: 'The driver selects an order that has already moved', brief: 'The card is still on the screen because the app has not been told yet.',
    steps: [{ label: 'Ops user moves the first order; the phone is not told yet', act: 'movesilent' }, 'Select the first card, then choose a pill and select Continue.'],
    see: ['The camera does not open. The System refuses the selection.', 'The trip screen shows without the card and a toast reads "Order 10248163 was moved to another driver."'] },
  { id: 'staleconfirm', g: '1', no: '1.5', title: 'The driver confirms a photograph for an order that has already moved', brief: 'The same, one step later: the driver is on the review screen.',
    steps: ['Select the first card, choose a pill and select Continue, and take the photograph.', { label: 'Ops user moves that order; the phone is not told yet', act: 'movesilent' }, 'Select Confirm.'],
    see: ['The System refuses the confirmation and saves nothing. The review screen closes and the trip screen shows without the card.', 'A toast reads "Order 10248163 was moved to another driver." The System view shows no proof for the order.'] },
  { id: 'last', g: '1', no: '1.6', title: 'The last order moves off the trip', brief: 'An ops user moves every order to another driver.',
    steps: ['Select a card, choose a pill and select Continue: the camera opens.', { label: 'Ops user moves every order to another driver', act: 'moveall' }, { label: 'Ops user assigns a new trip', act: 'assign' }],
    see: ['Whatever screen the driver was on closes. The home screen shows with a toast, "Your trip was moved to another driver."', 'No splash shows. The System view says the trip ended because every order moved, and tracking stopped.', 'The home screen has Log out, the title "Welcome Rider" under the header, the card "Trip History" and the slider Go Off Duty. It shows no "You are on duty." or "You are off duty." text. A new assignment opens the trip screen again, as in case 1.1.'] },
  { id: 'cancel', g: '1', no: '1.7', title: 'The Customer cancels an order on the trip', brief: 'The order stays on the trip, in its own section.',
    steps: [{ label: 'The Customer cancels an order the driver is not on', act: 'cancelother' }, 'Look at the cancelled card, and select it.', { label: 'Ops user adds an order', act: 'add' }, { label: 'The Customer cancels that Assigned order', act: 'cancelassigned' }, 'Select a Pending card, choose a pill and select Continue, and take the photograph.', { label: 'The Customer cancels the order the driver is on', act: 'cancelhere' }],
    see: ['The card moves to the section "Cancelled (1)" and a toast reads "Order 10248163 was cancelled."', 'The cancelled card is shorter and read-only: no buttons, and nothing opens.', 'When the order the driver is on is cancelled, the review screen closes, the photograph is dropped, nothing is saved, and the trip screen shows the card under "Cancelled" with the toast.', 'An order that is "Assigned" when the Customer cancels it leaves the trip: its card is gone and the toast reads "Order … was cancelled." It is not under "Cancelled", and it will not show in the trip history. If it was the last order, the home screen shows with the toast "All orders of your trip were cancelled."'] },

  /* ---- Use Case 2 ---- */
  { id: 'start', g: '2', no: '2.1', title: 'The driver starts the trip', brief: 'A trip that is assigned, scanned and not started.',
    steps: ['Slide Start Trip to its end.'],
    see: ['The footer bar with the slider Start Trip is gone. While an order is Pending there is no slider End Trip.', 'A card now opens the recipient sheet, and its buttons and its address are enabled.', 'The System view shows the trip started, with the time and the position of the start, and a position every 5 seconds after it. A delivery adds the position of its confirmation, and the end adds the position of the end.'] },
  { id: 'end', g: '2', no: '2.2', title: 'The driver ends the trip', brief: 'No order on the trip is Pending: two are Delivered, one is Rescheduled, one is Cancelled.',
    steps: ['Slide End Trip to its end.'],
    see: ['The section "Pending" does not show. The slider reads "End Trip". The cards of the Rescheduled, Cancelled and Delivered orders are the shorter card: no button, and nothing opens.', 'A white splash with a chequered flag and "Trip ended" shows for 2.5 seconds, and then the home screen. The trip is no longer the driver’s: the System view says it ended, with the time and the position of the end, and tracking stopped.', 'The home screen has Log out, the title "Welcome Rider" under the header, the card "Trip History" and the slider Go Off Duty. The driver can go off duty, log out or open the trip history, and gets the next trip when an ops user assigns one.'] },
  { id: 'short', g: '2', no: '2.3', title: 'The slide does not reach its end', brief: 'Start Trip or End Trip (the delivery has no slider in the concept).',
    steps: ['Slide Start Trip part of the way and let go.', 'Start the trip, then do the same with End Trip.'],
    see: ['The slider returns to its start. Nothing is recorded and no message shows.'] },
  { id: 'cannotstart', g: '2', no: '2.4', title: 'The trip cannot be started', brief: 'No connection, no position, or GPS off at the moment of the slide.',
    steps: [{ label: 'Turn the phone’s internet off', act: 'netoff' }, 'Slide Start Trip.', { label: 'Turn the internet back on', act: 'neton' }, { label: 'The phone cannot read its position', act: 'readfail' }, 'Slide Start Trip.', { label: 'The phone can read its position again', act: 'readok' }, { label: 'GPS goes off just as the driver slides', act: 'gpsrace' }, 'Slide Start Trip within 8 seconds.'],
    see: ['A toast reads "Trip Not Started. Check internet connection & try again." above the slider and goes by itself after 4 seconds.', 'A toast reads "Trip Not Started. Can\'t read your location. Try again."', 'A toast reads "Trip Not Started. Enable GPS location access." The GPS screen normally replaces the trip screen first, so this toast shows only when GPS goes off during the slide. The GPS screen follows after a few seconds.', 'Each time the slider returns to its start, the trip stays not started and no other message shows. Sliding again, with everything working, starts it.'] },
  { id: 'silentstart', g: '2', no: '2.5', title: 'The System does not respond to the start', brief: 'The app has a connection and has read the position, but the System gives no answer.',
    steps: [{ label: 'The System stops responding', act: 'silenton' }, 'Slide Start Trip.', { label: 'Skip the wait: move the clock on 10 seconds', act: 't10' }, 'Open an order and deliver it.', { label: 'The System responds again', act: 'silentoff' }],
    see: ['After 10 seconds the trip shows as started (the slider Start Trip is gone). No message shows and nothing blocks the driver.', 'The System view still says "not started" and lists what is kept on the phone: the start, then the delivery.', 'When the System responds again, it records the start with the time and position the app took, then the delivery. A position the phone could not send in between is missing and is not estimated.'] },
  { id: 'earlycard', g: '2', no: '2.6', title: 'The driver selects a card before the trip is started', brief: 'A card does not open before the start, and has no Navigate, no call icon, no copy and no Deliver until then.',
    steps: ['Look at a card, and select it, anywhere on it.', { label: 'Start the trip', act: 'startnow' }, 'Look at the card again.'],
    see: ['The sheet does not open. A toast reads "Start trip first" above the slider and goes by itself after 4 seconds.', 'Before the start the card has no Navigate, no call icon, no copy and no Deliver: the address is text. They appear when the trip starts (the card gets taller).'] },
  { id: 'endpending', g: '2', no: '2.7', title: 'The trip cannot be ended: pending orders', brief: 'A started trip with orders still Pending.',
    steps: ['Look at the bottom of the screen: there is no slider.', { label: 'Deliver every pending order (shortcut)', act: 'deliverall' }, 'Look at the bottom of the screen again.', { label: 'Ops user adds an order; the phone is not told yet', act: 'addsilent' }, 'Slide End Trip.'],
    see: ['While an order is Assigned or Pending the slider End Trip is not shown, and nor is the footer bar: the list runs to the bottom of the screen.', 'After the shortcut no card is Assigned or Pending: the footer bar comes, with the slider "End Trip".', 'The System holds an "Assigned" order the screen did not show, so it refuses the slide: the trip screen shows the new card with the toast "Trip Not Ended. Scan the assigned orders first." The footer bar goes again.'] },
  { id: 'endconn', g: '2', no: '2.7', title: 'The trip cannot be ended: no connection, no answer', brief: 'No order is Pending.',
    steps: [{ label: 'Turn the phone’s internet off', act: 'netoff' }, 'Slide End Trip.', { label: 'Turn the internet back on', act: 'neton' }, { label: 'The System stops responding', act: 'silenton' }, 'Slide End Trip.', { label: 'Skip the wait: move the clock on 10 seconds', act: 't10' }, { label: 'The System responds again', act: 'silentoff' }],
    see: ['A toast reads "Trip Not Ended. Check internet connection & try again."', 'A toast reads "Trip Not Ended. Try again." after 10 seconds without an answer.', 'The slider returns to its start. "End Trip" is never kept on the phone: the trip stays started until the System answers.'] },
  { id: 'endpos', g: '2', no: '2.7', title: 'The trip cannot be ended: the position cannot be read', brief: 'No order is Pending. GPS is on.',
    steps: [{ label: 'The phone cannot read its position', act: 'readfail' }, 'Slide End Trip.', { label: 'The phone can read its position again', act: 'readok' }, 'Slide End Trip again.'],
    see: ['A toast reads "Trip Not Ended. Can\'t read your location. Try again." The slider returns to its start, the trip stays started and nothing is sent.', 'After the second slide the trip ends and the System view shows the time and the position of the end.'] },
  { id: 'outofdate', g: '2', no: '2.8', title: 'The screen is out of date', brief: 'The System already holds the trip as started.',
    steps: [{ label: 'The System already holds the trip as started; the phone is not told', act: 'startedsilent' }, 'Slide Start Trip.'],
    see: ['A toast reads "Trip Already Started." and the screen changes to the started trip (the slider Start Trip is gone).', 'The System keeps the first start: the System view shows the earlier time.'] },

  /* ---- Use Case 3 ---- */
  { id: 'open', g: '3', no: '3.1', title: 'The driver navigates, copies the address and calls, from the card', brief: 'The buttons on the card.',
    steps: ['Select the Navigate icon on a card, then Back to Rider App.', 'Select the copy icon after the address.', 'Select the call icon in the address box, then End call.', { label: 'Ops user adds a Pickup order', act: 'addpick' }, 'Look at the Pickup card, and select it.'],
    see: ['Navigate opens Google Maps with the order’s latitude and longitude as the destination.', 'The copy icon turns into a tick for 2 seconds. No toast shows.', 'The call icon calls through the app. The number is not shown.', 'A Pickup card has the same three controls (Navigate, copy, call), a green pin with an up arrow and the line "Pickup • Prepaid". It has no "Deliver", no chevron and does not open the camera.'] },
  { id: 'broken', g: '3', no: '3.2', title: 'The map, the copy or the call does not work', brief: 'One toast each; nothing else changes.',
    steps: [{ label: 'Google Maps does not open', act: 'mapsfail' }, 'Select the Navigate icon on a card.', { label: 'The address cannot be copied', act: 'copyfail' }, 'Select the copy icon.', { label: 'The call cannot be placed', act: 'callfail' }, 'Select the call icon.'],
    see: ['A toast reads "We couldn\'t open the map. Try again."', 'A toast reads "We couldn\'t copy the address. Try again." The copy icon does not turn into a tick.', 'A toast reads "We couldn\'t place the call. Try again."', 'The card does not change. Selecting the button again tries again.'] },
  { id: 'custchange', g: '3', no: '3.3', title: 'The Customer’s address or phone number changes', brief: 'The change reaches the app wherever the driver is.',
    steps: [{ label: 'The Customer changes the address and phone number', act: 'custchange' }, 'Look at the first card.', 'Select the copy icon or the Navigate icon.'],
    see: ['The card shows the new address at once, with no toast and no change of screen.', 'Navigate, the copy icon and the call icon use the new details.'] },

  { id: 'geo', g: '3', no: '3.4', title: 'The order has no latitude and longitude', brief: 'Some orders arrive with no latitude and longitude. The System asks Google for them.',
    steps: ['Look at What the System holds, the column Location: two orders show "Address system" and two show "Google".', 'On order 10248163’s card, select Navigate, then Back to Rider App. Do the same with order 10248164.', { label: 'Google finds no location for an address', act: 'geofail' }, { label: 'Ops user adds an order', act: 'add' }, 'On the new card, select Navigate.', { label: 'Google finds locations again', act: 'geook' }, { label: 'The Customer changes the address and phone number', act: 'custchange' }, 'Select Navigate.'],
    see: ['The destination is a latitude and longitude for every order that has a location, whether the System held it or got it from Google. The System calls Google only for an order it holds none for.', 'When Google finds no location, the order has no location and Navigate opens Google Maps with the address text.', 'A changed address gets a new lookup: the destination changes to a new latitude and longitude.'] },

  /* ---- Use Case 4 ---- */
  { id: 'deliver', g: '4', no: '4.1', title: 'The driver delivers an order', brief: 'Select the card, say who is receiving the order, photograph, confirm.',
    steps: ['Select a Pending card, choose a pill and select Continue.', 'In the sheet, choose a pill, type a note if you like, and select Continue.', 'Select the round button to take the photograph.', 'Select Confirm.'],
    see: ['The recipient sheet opens at once over the trip screen: "Who is receiving the order?", six pills (Customer, Family, Security, Neighbour, Left at door, Other), none chosen, an optional note of two lines, and Continue, which is disabled until a pill is chosen. The sheet shows no order number.', 'Continue opens the camera screen. Its header has a back arrow, the title "Capture proof of delivery" and, under it, the order ID and the recipient, for example "Order #10248163 · Security". Its header has a back arrow, the title "Capture proof of delivery" and the order ID under it. Under it are a frame of four corners, the line "Keep the package and delivery spot in the frame", the words "Camera preview" (a stand-in for the camera\u2019s view), a round button and, to its left, a button Gallery.', 'The review screen has the same header, with the title "Proof of delivery", the photograph, and the buttons "Confirm" and "Retake".', 'After Confirm the trip screen shows where the driver left it, and the order’s card has moved to "Delivered" as a read-only card. A light green splash with a check, "Order delivered" and "Order #10248163" shows for 2.5 seconds first, and then the trip screen. No toast shows.', 'The System view shows the proof of delivery: the recipient and its note, the position and the time read at Confirm, and the status Delivered.'] },
  { id: 'sheet', g: '4', no: '4.1', title: 'The recipient sheet', brief: 'The card opens a bottom sheet: who is receiving the order.',
    steps: ['Select a Pending card.', 'Look at the sheet: Continue is disabled.', 'Choose Security. Type a note, then choose Left at door: the note stays.', 'Select Continue, then Retake: the recipient stays under the title.', 'Select Confirm.'],
    see: ['The sheet shows the title "Who is receiving the order?" on one line and a close icon, six pills, a note of two lines ("Note (optional)", at most 60 characters) and Continue. Nothing is chosen, so Continue is disabled. The page behind is dimmed, and the sheet shows no order number.', 'One pill is chosen at a time. Continue is enabled once one is chosen. The note is the same for every pill.', 'Continue opens the camera screen, with "Order #… · Security" under its title. Retake and the gallery keep the recipient and the note.', 'After Confirm the System view shows the proof with the recipient and its note.'] },
  { id: 'retake', g: '4', no: '4.2', title: 'The driver retakes the photograph', brief: 'Retake as often as needed, until Confirm.',
    steps: ['Select a Pending card, choose a pill and select Continue, then take the photograph.', 'Select Retake.', 'Take another photograph, then select Confirm.'],
    see: ['The camera screen opens again, with the round button and the button Gallery, and the recipient under the title. Nothing is sent: the System view shows no proof until Confirm.', 'The driver can retake as often as needed. After Confirm the photograph cannot be retaken.'] },
  { id: 'leave', g: '4', no: '4.3', title: 'The driver leaves without confirming', brief: 'Close, phone back action, or closing the app.',
    steps: ['Select a Pending card, then select the close icon of the sheet.', 'Select the card again, then tap outside the sheet.', 'Select the card again, choose a pill, select Continue and take the photograph. Select the back arrow.', 'Select the card again, then use the phone’s back action.', { label: 'Phone back action', act: 'back' }, 'Select the card again, then close the app.', { label: 'Close the app and open it again', act: 'reopen' }],
    see: ['The sheet closes, or the recipient and the photograph are dropped. Nothing is sent or saved and the order stays Pending.', 'The trip screen shows, where the driver left it. After the app is closed and opened, it opens on the trip screen.'] },
  { id: 'camera', g: '4', no: '4.4', title: 'The camera cannot be used', brief: 'The app does not have the camera permission yet.',
    steps: ['Select a Pending card, choose a pill and select Continue.', 'In the phone’s prompt, select Don’t allow.', 'Select Turn on camera: the prompt returns. Select While using the app.', { label: 'Take the camera permission back', act: 'takecam' }, { label: 'The phone no longer shows its camera prompt', act: 'nocamprompt' }, 'Select the back arrow, then the card, a pill and Continue.', 'Select Turn on camera.', 'Switch on Rider App: camera, then Back to Rider App.', { label: 'The camera does not open', act: 'camfault' }, 'Select the back arrow, then the card, a pill and Continue.'],
    see: ['The phone’s prompt shows the reason "To take the photograph that proves the delivery." No message shows.', 'After Don’t allow, the camera screen opens in the state "Camera is off": the words "Camera is off", the line "Choose a photo from your gallery, or turn on the camera to take one.", the primary button "Choose from gallery" and the secondary button "Turn on camera". No toast shows and the order stays Pending.', 'When the phone does not show its prompt, the screen opens in the same state at once. "Turn on camera" then opens the phone’s settings for the app, and back in the app with the camera allowed, the screen shows the camera.', 'When the app has the permission but the camera does not open, the screen opens in the same state.', 'The back arrow leaves for the trip screen.'] },
  { id: 'delnet', g: '4', no: '4.5', title: 'There is no internet connection', brief: 'On the card, and after the photograph was taken.',
    steps: [{ label: 'Turn the phone’s internet off', act: 'netoff' }, 'Select a Pending card.', { label: 'Turn the internet back on', act: 'neton' }, 'Select the card again, choose a pill, select Continue and take the photograph.', { label: 'Turn the internet off', act: 'netoff' }, 'Select Confirm.', { label: 'Turn the internet back on', act: 'neton' }, 'Select Confirm again.'],
    see: ['A toast reads "Order Not Delivered. Check internet connection & try again." The recipient sheet does not open.', 'After Confirm without a connection, the review screen stays with the photograph and the same toast shows.', 'Confirm again delivers the order. The photograph is not taken again.'] },
  { id: 'nopos', g: '4', no: '4.6', title: 'The position cannot be read', brief: 'At Confirm, with GPS on.',
    steps: ['Select a Pending card, choose a pill and select Continue, and take the photograph.', { label: 'The phone cannot read its position', act: 'readfail' }, 'Select Confirm.', { label: 'The phone can read its position again', act: 'readok' }, 'Select Confirm again.'],
    see: ['Nothing is sent. The review screen stays with the photograph and a toast reads "Order Not Delivered. Try again."', 'Confirm again delivers the order. With GPS off, the GPS screen shows instead (case 5.2).'] },
  { id: 'delsilent', g: '4', no: '4.7', title: 'The System does not respond to the confirmation', brief: 'The action is kept on the phone and sent later.',
    steps: [{ label: 'The System stops responding', act: 'silenton' }, 'Select a Pending card, take the photograph and select Confirm.', { label: 'Skip the wait: move the clock on 10 seconds', act: 't10' }, 'Then either let the System respond:', { label: 'The System responds again', act: 'silentoff' }, 'or, before it does, move the order:', { label: 'Ops user moves the order the driver just delivered', act: 'movedelivered' }],
    see: ['After 10 seconds the light green splash "Order delivered" shows, and then the trip screen with the card in "Delivered", as if the System had saved it. No other message shows.', 'The System view lists the delivery as kept on the phone, and the order still Pending in the System.', 'When the System responds, it saves the proof with the position and time the app took.', 'If it refuses (the order moved), the app drops the action and shows what the System holds: the card is gone and a toast reads "Order 10248163 was moved to another driver."'] },
  { id: 'gonephoto', g: '4', no: '4.8', title: 'The order moves or is cancelled while the driver takes the photograph', brief: 'The app receives the move or the cancellation.',
    steps: ['Select a Pending card, choose a pill and select Continue, and take the photograph.', { label: 'Ops user moves the order the driver is on', act: 'movehere' }, 'Select another card and open the camera.', { label: 'The Customer cancels the order the driver is on', act: 'cancelhere' }],
    see: ['Moved: the camera or the review screen closes at once, the photograph is dropped, and the trip screen shows without the card and a toast reads "Order 10248163 was moved to another driver."', 'Cancelled: the camera closes, the trip screen shows the card under "Cancelled", and a toast reads "Order 10248164 was cancelled."', 'When the app has not been told yet, cases 1.5 and 1.7 apply.'] },
  { id: 'already', g: '4', no: '4.9', title: 'The order is already delivered', brief: 'An earlier confirmation reached the System after the screen showed the slider.',
    steps: ['Select a Pending card, choose a pill and select Continue, and take the photograph.', { label: 'The System already holds this order as delivered; the phone is not told', act: 'deliveredsilent' }, 'Select Confirm.'],
    see: ['The System changes nothing and keeps the first proof, delivery position and time.', 'The trip screen shows with a toast, "This order is already delivered."'] },

  /* ---- Use Case 5 ---- */
  { id: 'gallery', g: '4', no: '4.10', title: 'The driver chooses a photograph from the gallery', brief: 'The camera works. The driver chooses the proof from the phone’s gallery.',
    steps: ['Select a Pending card, choose a pill and select Continue.', 'Select Gallery, left of the round button.', 'Select Cancel in the phone’s picker.', 'Select Gallery again and choose a photo.', 'Select Retake, then Gallery, and choose another photo.', 'Select Confirm.'],
    see: ['The camera screen has a button Gallery with a photo icon, left of the round button.', 'The phone’s own picker opens (a stand-in) and asks for no permission. Cancel returns to the camera screen with no message.', 'A chosen photo shows on the review screen with the tag "From gallery" above it and the buttons Confirm and Retake. Retake returns to the camera screen, where the camera and the gallery are both offered.', 'Confirm delivers the order as for a photo from the camera: the splash, then the trip screen. The System view shows the proof with the position and the time read at Confirm.'] },
  { id: 'gpson', g: '5', no: '5.1', title: 'GPS is on', brief: 'The app already has the location permission, and the phone’s location is on.',
    steps: ['Look at the trip screen, then select a card.'],
    see: ['Nothing about GPS shows on the trip screen or in the camera.'] },
  { id: 'gpsoff', g: '5', no: '5.2', title: 'GPS is off, and the driver turns it on', brief: 'A new app has no location permission, so the first trip screen shows the GPS screen.',
    steps: [{ label: 'Ops user assigns a trip', act: 'assign' }, 'In the phone’s prompt, select While using the app.', 'In the next prompt, select Turn on.', 'Slide Start Trip and select a card.', { label: 'Turn the phone’s location off', act: 'locoff' }, 'In the prompt, select Turn on.', 'Select a card, choose a pill and select Continue, take the photograph, then turn the location off again.'],
    see: ['The GPS screen shows: heading "GPS is off", the line "Turn on GPS to see your trip and orders." and the button "Turn On GPS". It has no back arrow, and the phone’s back action does nothing on it.', 'The phone asks for the location permission first, with the reason "To follow your trip and the delivery of its orders.", then asks to turn its location on. No message shows.', 'When nothing is missing, the screen the driver was on comes back. When it was the camera or the review screen, the trip screen shows (there is no order page) and the photograph that was not confirmed is dropped.'] },
  { id: 'gpsdeny', g: '5', no: '5.3', title: 'The driver does not allow it', brief: 'The phone’s prompt is refused.',
    steps: [{ label: 'Ops user assigns a trip', act: 'assign' }, 'In the phone’s prompt, select Don’t allow.', 'Select Turn On GPS.', { label: 'Phone back action', act: 'back' }],
    see: ['The GPS screen stays and no message shows.', 'Each Turn On GPS asks again, and so does every return to the GPS screen, until the driver allows it.', 'The trip screen cannot be opened until then.'] },
  { id: 'gpsnoprompt', g: '5', no: '5.4', title: 'The phone does not show the prompt', brief: 'The driver chose not to be asked again, or turned the permission off in the settings.',
    steps: [{ label: 'The phone no longer shows its location prompt', act: 'noloc' }, { label: 'Ops user assigns a trip', act: 'assign' }, 'Select Open Settings.', 'Switch on Rider App: location, then Back to Rider App.'],
    see: ['No prompt shows. The line on the GPS screen is "Turn on GPS in your phone’s settings." and the button is "Open Settings".', 'Open Settings opens the phone’s settings. After the driver turns it on and returns, GPS is on and the trip screen shows.'] },
  { id: 'gpsbg', g: '5', no: '5.5', title: 'The driver turns GPS off while the app is in the background', brief: 'A started trip, and the app is kept active by its notification.',
    steps: [{ label: 'Switch to another app', act: 'bg' }, { label: 'Turn the phone’s location off from its quick settings', act: 'locoff' }, 'Select the notification.', 'In the phone’s prompt, select Turn on.'],
    see: ['While the trip is started the phone shows the notification "Trip #12345 in progress."', 'When GPS goes off, the notification changes to "GPS is off. Turn on GPS to continue your trip."', 'Selecting it opens the app on the trip screen, with the GPS screen. After the driver turns GPS on, the trip screen shows.', 'The System view shows no positions while GPS was off.'] },

  /* ---- Use Case 6 ---- */
  { id: 'track', g: '6', no: '6.1', title: 'The System follows the driver', brief: 'A started trip. Watch What the System holds.',
    steps: ['Watch the positions: one arrives every 5 seconds.', { label: 'Move the clock on 60 seconds', act: 't60' }, { label: 'Switch to another app', act: 'bg' }, { label: 'Move the clock on 60 seconds', act: 't60' }, { label: 'Open Rider App', act: 'fg' }, { label: 'Close the app and open it again', act: 'reopen' }],
    see: ['A position every 5 seconds from the start of the trip. The latest is the driver’s current position.', 'The System calculates no distance: it only keeps the positions.', 'Positions keep arriving when the app is in the background or closed.'] },
  { id: 'gap', g: '6', no: '6.2', title: 'Positions are missing', brief: 'No connection, or the System does not respond.',
    steps: [{ label: 'Turn the phone’s internet off', act: 'netoff' }, { label: 'Move the clock on 60 seconds', act: 't60' }, { label: 'Turn the internet back on', act: 'neton' }, { label: 'The System stops responding', act: 'silenton' }, { label: 'Move the clock on 60 seconds', act: 't60' }, { label: 'The System responds again', act: 'silentoff' }],
    see: ['No position is recorded for the time with no connection, or while the System does not respond (GPS off is case 5.5). The trip stays started and nothing is estimated.'] },

  /* ---- Use Case 7 ---- */
  { id: 'hist', g: '7', no: '7.1', title: 'The driver opens the trip history and a trip', brief: 'The home screen, with four trips behind it. The driver has no trip.',
    steps: ['Look at the home screen.', 'Select the card Trip History.', 'Select a trip, anywhere on its card.', 'Select the back arrow twice.'],
    see: ['The home screen shows the title "Welcome Rider" under the header, then the card "Trip History" with a clock in a light blue disc, the line "Last trip: {date}" under the title and a chevron. Under it, in grey, a bike with "No trip right now" and "Your next trip opens here by itself." The label of the slider, "Go Off Duty", tells the status.', 'The trip history has the title "Trip History", a back arrow, and one card for each trip the driver started and ended, the latest first. Each card shows a globe icon, "Trip #{Trip ID}", the date the driver started it, and a chevron. A fifth trip, assigned and moved away before it was started, does not show.', 'A trip shows one card for each order, in the order they were delivered (the ones not delivered after them), the read-only card of the trip screen: the pin, "Order #{Order ID}" with its line (the status, Delivered, Rescheduled or Cancelled, first, then Drop or Pickup, Cold and COD or Prepaid), the amount, and the address in its box. The cards have no button and do not open.', 'The back arrow returns to the trip history, then to the home screen.'] },
  { id: 'historder', g: '7', no: '7.1', title: 'The order of the orders: the trip screen and the trip history', brief: 'Three orders on a started trip, delivered out of scan sequence: the third, then the first, then the second.',
    steps: ['Select the third card, take the photograph and select Confirm.', 'Select the first card, choose a pill and select Continue, take the photograph and select Confirm.', 'Select the second card, take the photograph and select Confirm.', 'Look at the section "Delivered".', 'Slide End Trip, then select the card Trip History and the top trip.'],
    see: ['On the trip screen the three cards in "Delivered" are in scan sequence: the first, the second, the third, whatever order they were delivered in.', 'In the trip history the same three cards are in the order they were delivered: the third, the first, the second.'] },
  { id: 'splash', g: '8', no: '8.1', title: 'The three splash screens', brief: 'A trip is assigned, an order is delivered, the trip is ended. Each splash lasts 2.5 seconds.',
    steps: [{ label: 'Ops user assigns a trip', act: 'assign' }, 'Wait for the splash to end.', { label: 'Scan every order (shortcut)', act: 'scanall' }, 'Slide Start Trip.', 'Select the first card, choose a pill and select Continue, take the photograph and select Confirm.', { label: 'Deliver every pending order (shortcut)', act: 'deliverall' }, 'Slide End Trip.'],
    see: ['A light blue splash: the bike drives in from the left, pauses at the centre under "New Trip" and "5 orders", and drives off to the right. After 2.5 seconds the trip screen shows.', 'After Confirm, a light green splash: a check in a green circle, "Order delivered" and "Order #10248163". No toast shows. After 2.5 seconds the trip screen shows with the card under "Delivered".', 'After End Trip, a white splash: a chequered flag drops in and "Trip ended" shows, with nothing else. After 2.5 seconds the home screen shows.'] },
  { id: 'splashtap', g: '8', no: '8.2', title: 'The driver taps a splash', brief: 'A trip is assigned and its splash shows.',
    steps: [{ label: 'Ops user assigns a trip', act: 'assign' }, 'Tap the splash.'],
    see: ['The splash ends at once and the trip screen shows. The tap selects nothing on it.'] },
  { id: 'splashclosed', g: '8', no: '8.3', title: 'The trip was assigned while the app was closed', brief: 'An ops user has assigned a trip. The phone has not been told.',
    steps: [{ label: 'Close and open the app', act: 'reopen' }, { label: 'Close and open the app again', act: 'reopen' }],
    see: ['The first time, the app gets the trip, shows the splash "Trip assigned" and then the trip screen.', 'The second time, the trip screen shows at once, with no splash.'] },
  { id: 'splashwait', g: '8', no: '8.4', title: 'A toast is due while a splash shows', brief: 'A trip is assigned, and an order is added while its splash shows.',
    steps: [{ label: 'Ops user assigns a trip', act: 'assign' }, { label: 'Ops user adds an order', act: 'add' }],
    see: ['The new card is on the trip screen under the splash at once, but no toast shows while the splash does.', 'When the splash ends, the toast "Order … was added to your trip." shows for 4 seconds.'] },
  { id: 'histleft', g: '7', no: '7.2', title: 'A trip every order left', brief: 'A started trip whose orders all move to another driver still shows, with a note.',
    steps: [{ label: 'Move the clock on 60 seconds', act: 't60' }, { label: 'Ops user moves every order to another driver', act: 'moveall' }, 'Select the card Trip History, then the top trip.', { label: 'Ops user assigns a new trip', act: 'assign' }, { label: 'Ops user moves every order to another driver', act: 'moveall' }, 'Open Trip History again.'],
    see: ['The first trip shows in the list like any other, with its date. Opened, it shows the title, a back arrow and a note, "All orders of this trip were moved to another driver." No order shows.', 'The second trip was moved away before the driver started it. It has no date, and it does not show.'] },
  { id: 'histnone', g: '7', no: '7.3', title: 'The driver has not taken a trip', brief: 'A driver who has not started a trip yet.',
    steps: ['Select the card Trip History.'],
    see: ['The card on the home screen shows "No trips yet" under its title.', 'The trip history shows the title "Trip History", a back arrow and the line "No trips yet." in place of the cards.'] },
  { id: 'homeunread', g: '7', no: '7.6', title: 'The last trip cannot be read', brief: 'The home screen cannot read the driver\u2019s last trip.',
    steps: [{ label: 'The phone has no internet connection', act: 'netoff' }, { label: 'Close and open the app', act: 'reopen' }, { label: 'The phone has its internet connection back', act: 'neton' }, { label: 'Close and open the app', act: 'reopen' }],
    see: ['With no connection the card shows its title only: no second line, no toast and no other message. The bike and the two lines show as usual, and the card can still be selected.', 'With the connection back, the next time the home screen shows, the line "Last trip: {date}" is back.'] },
  { id: 'homeduty', g: '7', no: '7.7', title: 'The duty status changes', brief: 'The driver is on the home screen, on duty.',
    steps: ['Slide Go Off Duty.', 'Slide Go On Duty.'],
    see: ['Off duty, the two lines under the card change at once to "You\u2019re off duty" and "Go on duty to get trips." The bike stays.', 'On duty again, they change at once to "No trip right now" and "Your next trip opens here by itself."'] },
  { id: 'histfail', g: '7', no: '7.4', title: 'The trip history cannot be opened', brief: 'No connection, or the System does not respond. The selection is not kept on the phone.',
    steps: [{ label: 'Turn the phone’s internet off', act: 'netoff' }, 'Select the card Trip History.', { label: 'Turn the internet back on', act: 'neton' }, { label: 'The System stops responding', act: 'silenton' }, 'Select the card Trip History.', { label: 'Skip the wait: move the clock on 10 seconds', act: 't10' }, { label: 'The System responds again', act: 'silentoff' }, 'Select the card, then a trip.', { label: 'Turn the phone’s internet off', act: 'netoff' }, 'Select another trip.'],
    see: ['A toast reads "Trip History Not Opened. Check internet connection & try again." on the screen the driver is on: the home screen, or the trip history after a trip was selected.', 'A toast reads "Trip History Not Opened. Try again." after 10 seconds without an answer.', 'The screen does not change, and nothing is kept on the phone: the System view shows nothing kept. Selecting again, with everything working, opens it.'] },
  { id: 'histassign', g: '7', no: '7.5', title: 'An ops user assigns a trip while the driver is in the trip history', brief: 'The trip screen replaces whichever screen the driver is on.',
    steps: ['Select the card Trip History, then a trip.', { label: 'Ops user assigns a trip', act: 'assign' }, 'Slide Start Trip.', { label: 'Deliver every pending order (shortcut)', act: 'deliverall' }, 'Slide End Trip, then open Trip History.'],
    see: ['The trip screen opens at once and the trip history closes, as in case 1.1. The driver cannot reach the trip history again until the trip ends.', 'After the trip ends, "Trip #12345" is at the top of the trip history, with today’s date.'] },

  /* ---- Use Case 9 ---- */
  { id: 'scan', g: '9', no: '9.1', title: 'The driver scans the orders', brief: 'A trip of five orders is assigned and not started: four drops and a Pickup.',
    steps: ['Look at the trip screen.', 'Select Scan orders.', 'Under the frame, select a parcel: it stands for holding that parcel up to the camera. Do it for each order.', { label: 'Or hold up the next parcel for me (shortcut)', act: 'scannext' }, 'After the last scan, look at the trip screen.', 'Slide Start Trip.'],
    see: ['The trip screen shows "Assigned (4)" at the top, the Pickup under "Pending (1)", and the button "Scan orders" at the bottom in place of the slider. The Pickup is not scanned.', 'The scan screen has a back arrow, the title "Scan orders" with "Trip #12345" under it, the camera with its frame, the line "Point the camera at the order barcode on the AWB", the counter "0 of 4 scanned" and the list "Left to scan". It has no button, and no row has a marker.', 'Each scan moves that order to "Pending" at once: its row leaves the list and the counter moves ("1 of 4 scanned"). The System view shows the order with the time and the position of its scan.', 'After the last scan the scan screen closes by itself. No splash and no toast shows. The trip screen has no section "Assigned", the section "Pending (5)" and the slider "Start Trip".'] },
  { id: 'scanbig', g: '9', no: '9.1', title: 'At 50 orders', brief: 'A trip of 50 drops, assigned and not started.',
    steps: ['Select Scan orders.', { label: 'Scan 37 orders (shortcut)', act: 'scan37' }, 'Look at the counter and the list. Scroll the list.', { label: 'Scan the rest (shortcut)', act: 'scanall' }],
    see: ['The counter reads "37 of 50 scanned" and the list "Left to scan" shows only the 13 orders still to scan, each a row with the order number only. The 37 that are done do not show. The list scrolls.', 'When the rest are scanned the scan screen closes and the trip screen shows the slider "Start Trip".'] },
  { id: 'scanbad', g: '9', no: '9.2', title: 'A scan that does not count', brief: 'Codes the app does not accept. A toast shows, and nothing is saved.',
    steps: ['Select Scan orders.', 'Select "Another trip #10248199".', 'Select "AWB of #…": the AWB barcode of the first order.', 'Scan one order, then select "Scanned #…".', { label: 'The Customer cancels an order that is Assigned', act: 'cancelassigned' }, 'Select "Left the trip #…".'],
    see: ['A toast reads "Order 10248199 is not on your trip." The code goes to the System as an event, with the time and the position: the System view counts it under Tracking. The list does not change.', 'A toast reads "This is the AWB barcode. Scan the order barcode."', 'A toast reads "Order … is already scanned."', 'The cancelled order leaves the trip: its row goes and a toast reads "Order … was cancelled." A scan of it says "Order … is not on your trip." A cancelled order has no toast of its own on a scan.'] },
  { id: 'scancam', g: '9', no: '9.3', title: 'The camera cannot be used', brief: 'The app does not have the camera permission yet.',
    steps: ['Select Scan orders.', 'In the phone’s prompt, select Don’t allow.', 'Select Turn on camera: the prompt returns. Select While using the app.', { label: 'Take the camera permission back', act: 'takecam' }, { label: 'The phone no longer shows its camera prompt', act: 'nocamprompt' }, 'Select the back arrow, then Scan orders again.', 'Select Turn on camera.'],
    see: ['The phone’s prompt shows the reason "To scan the order barcodes." No message shows.', 'After Don’t allow, the scan screen opens in the state "Camera is off": the words "Camera is off", the line "Turn on the camera to scan the orders." and the button "Turn on camera". It has no gallery. The list "Left to scan" still shows.', 'After While using the app, the screen shows the camera.', 'With no prompt the screen opens in the same state at once. Turn on camera opens the phone’s settings for the app, and when the driver comes back with the camera allowed the screen shows the camera. The back arrow leaves, and the orders stay "Assigned".'] },
  { id: 'scanleave', g: '9', no: '9.4', title: 'The driver leaves the scan screen', brief: 'Two of the four drops are scanned, and the driver goes back.',
    steps: ['Select Scan orders.', { label: 'Hold up the next parcel (shortcut)', act: 'scannext' }, { label: 'Hold up the next parcel (shortcut)', act: 'scannext' }, 'Select the back arrow.', 'Look at the trip screen.', { label: 'Close the app and open it again', act: 'reopen' }],
    see: ['The trip screen shows "Assigned (2)" over "Pending (3)", and the button "Scan orders" at the bottom. The two scanned orders are already "Pending" in the System view.', 'Nothing is lost: after the app is closed and opened again the trip screen is the same, and Scan orders lists only the two orders left.'] },
  { id: 'scansilent', g: '9', no: '9.5', title: 'No connection, or the System does not respond', brief: 'A scan needs a connection. A System that does not answer keeps the scan on the phone.',
    steps: ['Select Scan orders.', { label: 'Turn the phone’s internet off', act: 'netoff' }, 'Select a parcel under the frame.', { label: 'Turn the internet back on', act: 'neton' }, { label: 'The System stops responding', act: 'silenton' }, 'Select a parcel.', { label: 'Skip the wait: move the clock on 10 seconds', act: 't10' }, 'Select another parcel.', { label: 'The System responds again', act: 'silentoff' }],
    see: ['With no connection a toast reads "Order Not Scanned. Check internet connection & try again." The camera stays on and the order stays on the list.', 'After 10 seconds without an answer the order moves to "Pending" on the phone and its row leaves the list, as if the System had saved it. The System view lists the scan as kept on the phone and still shows the order "Assigned".', 'The next scan is kept behind it, in order. When the System responds it records each scan with the time the app took.'] },
  { id: 'scanchange', g: '9', no: '9.6', title: 'The orders change while the driver scans', brief: 'The driver is on the scan screen.',
    steps: ['Select Scan orders.', { label: 'Ops user adds an order', act: 'add' }, { label: 'Ops user moves one order', act: 'moveone' }, { label: 'The Customer cancels an order that is Assigned', act: 'cancelassigned' }, { label: 'Scan every order (shortcut)', act: 'scanall' }],
    see: ['An added drop: a toast reads "Order … was added to your trip.", its row joins the list and the total in the counter grows.', 'A moved order: a toast reads "Order … was moved to another driver.", its row leaves and the total shrinks.', 'A cancelled "Assigned" order: a toast reads "Order … was cancelled." and its row leaves.', 'When no order is "Assigned" any more the scan screen closes and the trip screen shows.'] },
  { id: 'scanmissing', g: '9', no: '9.7', title: 'A parcel is not in hand', brief: 'The driver cannot find the parcel of one order.',
    steps: ['Select Scan orders.', { label: 'Scan every order but one (shortcut)', act: 'scanallbutone' }, 'Select the back arrow, and look at the bottom of the trip screen.', { label: 'Ops user moves the missing order off the trip', act: 'moveassigned' }],
    see: ['One order stays under "Assigned". The bottom shows "Scan orders", not "Start Trip": the trip cannot be started. The orders already scanned stay "Pending".', 'After the ops user moves the missing order nothing is "Assigned", and the slider "Start Trip" shows. No button reports a missing parcel.'] },
  { id: 'scanlate', g: '9', no: '9.8', title: 'An order is added to a started trip', brief: 'A started trip. The driver is delivering.',
    steps: [{ label: 'Ops user adds an order', act: 'add' }, 'Look at the trip screen. Select the new card.', 'Select another card: it still opens the recipient sheet.', 'Look at the bottom of the screen: there is no slider End Trip.', 'Select Scan orders, on the heading "Assigned (1)".', 'Select the parcel, then look at the trip screen.'],
    see: ['A toast reads "Order … was added to your trip." The new card is under "Assigned (1)", at the top, and the heading has the button "Scan orders". The app does not open the scan screen by itself.', 'The new card does nothing when selected. Every other card works as before.', 'There is no slider End Trip and no footer bar until the new order is scanned and every order is delivered.', 'The scan screen lists the one order. After the scan it closes, the heading "Assigned" is gone, and the order is "Pending".'] },

  /* ---- Design proposal ---- */
  { id: 'compact', g: '1', no: '1', title: 'The trip screen: header, sections, address and slider', brief: 'Three pending orders, one delivered and one rescheduled, on a trip not started.',
    steps: ['Look at the trip screen.', 'Select "Delivered (1)" and "Rescheduled (1)": each closes, and opens again.', 'Look at a card before the start: it has no Navigate, no call icon, no copy and no Deliver. Look at the bottom of the screen: the slider Start Trip is in a footer.', { label: 'Start the trip', act: 'startnow' }, 'Look at a card again, and select the address, anywhere on its text.', 'Look at the bottom of the screen: no footer, and no End Trip.', { label: 'Deliver every pending order (shortcut)', act: 'deliverall' }, 'Look at the bottom of the screen again.'],
    see: ['One header row: the logo and "Rider App" on the left, "Trip #12345" on the right, and no title row. No count in the header.', '"Pending (3)" is open. "Delivered (1)" and "Rescheduled (1)" are open too, each a heading with a chevron: a tap closes it, and a tap opens it again. A section the driver closed stays closed until the trip ends. Their cards are read-only: no button and no copy.', 'The card is the one of the Rider Orders artifact, on the tokens of the design system: a pin with an arrow, the order and its line (the type, Cold, the payment mode), the amount and a chevron; a grey box with the label "Address", the address, a round Navigate button and a round call button (a phone icon, no text). The address is one button of at least 48 px: a tap anywhere on its text copies it, and the copy icon after the last word turns into a green tick for 2 seconds. A tap on the title, the amount, the line or the label opens the card. Under the address box, on a card that opens, the primary button "Deliver" is in the right half, where Call Customer was; the left half stays free. "Deliver" opens the camera, as a tap on the card does. A Pickup card has no "Deliver".', 'Before the start a card has no Navigate, no call icon, no copy and no Deliver: the address is text. They appear when the trip starts. "Deliver" is the primary button of the card; the call is an icon, not a button with text.', 'The slider "Start Trip" (or the button "Scan orders") are in a footer bar, the same bar as Go On Duty and Go Off Duty have: a bar with a background and a shadow, in the flow. Nothing floats over the list. After the start there is no footer while an order is Assigned or Pending; when none is, the footer comes back with the slider "End Trip".'] }
];
function caseOf(id) { for (var i = 0; i < CASES.length; i++) if (CASES[i].id === id) return CASES[i]; return null; }

/* ---------- Toggles, and the actions behind the step buttons ---------- */
var TOG = {
  netoff:      { l: 'The phone has no internet connection', get: function () { return P.netOff; }, set: function (v) { P.netOff = v; if (!v && A.stale) syncView(false); } },
  silent:      { l: 'The System does not respond (no answer, or an error)', get: function () { return SYS.silent; }, set: function (v) { SYS.silent = v; } },
  locoff:      { l: 'The phone’s location is off', get: function () { return !P.loc.on; }, set: function (v) { P.loc.on = !v; } },
  readfail:    { l: 'The phone cannot read its position', get: function () { return P.readFail; }, set: function (v) { P.readFail = v; } },
  camfault:    { l: 'The camera does not open', get: function () { return P.cam.fault; }, set: function (v) { P.cam.fault = v; } },
  mapsfail:    { l: 'Google Maps does not open', get: function () { return P.mapsFail; }, set: function (v) { P.mapsFail = v; } },
  copyfail:    { l: 'The address cannot be copied', get: function () { return P.copyFail; }, set: function (v) { P.copyFail = v; } },
  callfail:    { l: 'The call cannot be placed', get: function () { return P.callFail; }, set: function (v) { P.callFail = v; } },
  nocamprompt: { l: 'The phone no longer shows its camera prompt', get: function () { return !P.cam.canPrompt; }, set: function (v) { P.cam.canPrompt = !v; } },
  noloc:       { l: 'The phone no longer shows its location prompt', get: function () { return !P.loc.canPrompt; }, set: function (v) { P.loc.canPrompt = !v; } },
  geofail:     { l: 'Google finds no location for an address', get: function () { return SYS.geoFail; }, set: function (v) { SYS.geoFail = v; } },
  noswprompt:  { l: 'The phone cannot show the prompt to turn its location on', get: function () { return !P.loc.switchPrompt; }, set: function (v) { P.loc.switchPrompt = !v; } }
};
function setTog(k, v, note) { TOG[k].set(v); return note; }
function target(excludeOpen) {                        // the order the driver is on, or the first order that can move
  if (!excludeOpen && inWork(A.screen === 'gps' ? A.gpsFrom : A.screen) && orderOnTrip(A.orderId) && movable().indexOf(A.orderId) >= 0) return A.orderId;
  var m = movable(excludeOpen && inWork(A.screen) ? A.orderId : null); return m.length ? m[0] : null;
}
function assignedIds() { return SYS.trip ? SYS.trip.orderIds.filter(function (id) { return SYS.orders[id].status === 'Assigned'; }) : []; }
function sysScan(ids) { ids.forEach(function (id) { srv({ type: 'scan', orderId: id, time: now(), pos: truthPos() }); }); pushView(false); }   // a shortcut: the System holds the scans, then tells the phone
function lastOrderId() { return SYS.trip ? SYS.trip.orderIds[SYS.trip.orderIds.length - 1] : ''; }
var ACT = {
  assign: function () {
    if (A.duty !== 'on') return 'The driver is off duty, so an ops user cannot assign a trip. Slide Go On Duty first.';
    var had = !!SYS.trip; opsAssign();
    return had ? 'The driver already has a trip, so the scan joined it.' : 'An ops user scanned 5 orders and selected Assign Driver. The System created Trip #' + CFG.TRIP_ID + '.';
  },
  add: function () { opsAdd(false); return 'An ops user added order ' + lastOrderId() + ' to the driver’s trip.'; },
  addsilent: function () { opsAdd(false, true); return 'An ops user added order ' + lastOrderId() + '. The phone has not been told yet.'; },
  addpick: function () { opsAdd(true); return 'An ops user added the Pickup order ' + lastOrderId() + '.'; },
  moveone: function () { var id = target(true); if (!id) return 'No order can move.'; opsMove([id]); return 'An ops user moved order ' + id + ' to another driver.'; },
  movetwo: function () { var m = movable(inWork(A.screen) ? A.orderId : null).slice(0, 2); if (m.length < 2) return 'Fewer than two orders can move.'; opsMove(m); return 'An ops user moved orders ' + m.join(' and ') + ' to another driver.'; },
  movehere: function () { var id = target(false); if (!id) return 'No order can move.'; opsMove([id]); return 'An ops user moved order ' + id + ' to another driver.'; },
  movesilent: function () { var id = target(false); if (!id) return 'No order can move.'; opsMove([id], true); return 'An ops user moved order ' + id + ' to another driver. The phone has not been told yet.'; },
  moveall: function () {
    var m = movable(); if (!m.length) return 'No order can move.'; opsMove(m);
    return SYS.trip ? 'An ops user moved every order that can move. Delivered and Cancelled orders cannot move, so the trip stays.' : 'An ops user moved every order to another driver.';
  },
  cancelhere: function () { var id = (inWork(A.screen) && A.orderId) || movable()[0]; if (!id || !opsCancel(id)) return 'No order can be cancelled.'; return 'The Customer cancelled order ' + id + '.'; },
  cancelother: function () { var m = movable(inWork(A.screen) ? A.orderId : null); if (!m.length || !opsCancel(m[0])) return 'No order can be cancelled.'; return 'The Customer cancelled order ' + m[0] + '.'; },
  custchange: function () { var id = A.orderId || (SYS.trip && SYS.trip.orderIds[0]); if (!custChange(id)) return 'No order.'; return 'The Customer changed the address and phone number of order ' + id + '.'; },
  startedsilent: function () { srv({ type: 'start', time: now(), pos: truthPos() }); return 'The System now holds the trip as started. The phone has not been told.'; },
  deliveredsilent: function () {
    var o = SYS.orders[A.orderId]; if (!o) return 'Open an order first.';
    o.status = 'Delivered'; o.seq = ++SYS.seq; o.proof = { pos: truthPos(), time: now() }; return 'The System now holds order ' + o.id + ' as delivered. The phone has not been told.';
  },
  movedelivered: function () {
    var k = A.kept.filter(function (x) { return x.type === 'deliver'; })[0]; if (!k) return 'Deliver an order while the System does not respond first.';
    opsMove([k.orderId], true); return 'An ops user moved order ' + k.orderId + ', which the System still holds as Pending.';
  },
  deliverall: function () {
    if (!SYS.trip) return 'No trip.';
    SYS.trip.orderIds.forEach(function (id) { var o = SYS.orders[id]; if (o.status === 'Pending') { o.status = 'Delivered'; o.seq = ++SYS.seq; o.proof = { pos: truthPos(), time: now() }; } });
    pushView(false); return 'Every pending order was delivered.';
  },
  netoff: function () { return setTog('netoff', true, 'The phone has no internet connection.'); },
  neton: function () { var r = setTog('netoff', false, 'The phone has its internet connection back.'); return r; },
  silenton: function () { return setTog('silent', true, 'The System has stopped responding.'); },
  silentoff: function () { return setTog('silent', false, 'The System responds again.'); },
  locoff: function () { return setTog('locoff', true, 'The phone’s location is off.'); },
  readfail: function () { return setTog('readfail', true, 'The phone cannot read its position.'); },
  readok: function () { return setTog('readfail', false, 'The phone can read its position.'); },
  camfault: function () { return setTog('camfault', true, 'The camera does not open now.'); },
  mapsfail: function () { return setTog('mapsfail', true, 'Google Maps will not open now.'); },
  copyfail: function () { return setTog('copyfail', true, 'The address cannot be copied now.'); },
  callfail: function () { return setTog('callfail', true, 'The call cannot be placed now.'); },
  nocamprompt: function () { return setTog('nocamprompt', true, 'The phone no longer shows its camera prompt.'); },
  noloc: function () { return setTog('noloc', true, 'The phone no longer shows its location prompt.'); },
  geofail: function () { return setTog('geofail', true, 'Google now finds no location for an address.'); },
  geook: function () { return setTog('geofail', false, 'Google finds locations again.'); },
  takecam: function () { P.cam.granted = false; return 'The phone took the camera permission back.'; },
  takeloc: function () { P.loc.granted = false; return 'The phone took the location permission back.'; },
  gpsrace: function () { P.loc.on = false; A.gpsHold = Date.now() + 8000; return 'The phone’s location went off. The GPS screen waits 8 seconds, so slide Start Trip now.'; },
  bg: function () { P.bg = true; return 'The driver switched to another app. Rider App stays active in the background.'; },
  fg: function () { openApp(); return 'The driver opened Rider App.'; },
  reopen: function () { reopenApp(); return 'The app was closed and opened again.'; },
  relogin: function () { A.loggedIn = false; A.photo = null; A.os = null; A.ext = null; P.bg = false; return 'The driver logged out. Select Log in on the phone.'; },
  back: function () { phoneBack(); return 'The driver used the phone’s back action.'; },
  settings: function () { A.ext = 'settings'; return 'The phone’s settings are open.'; },
  scannext: function () {
    if (!A.v.trip || !leftToScan().length) return 'No order is left to scan.';
    if (A.screen !== 'scan') { openScan(); if (A.screen !== 'scan') return 'Answer the phone’s prompt first.'; }
    if (A.busy) return 'A scan is still on its way. Try again in a moment.';
    var id = leftToScan()[0]; scanCode(id); return 'The driver held up the parcel of order ' + id + '.';
  },
  scanall: function () { var ids = assignedIds(); if (!ids.length) return 'No order is Assigned.'; sysScan(ids); return 'Every Assigned order was scanned.'; },
  scan37: function () { var ids = assignedIds().slice(0, 37); if (!ids.length) return 'No order is Assigned.'; sysScan(ids); return ids.length + ' orders were scanned.'; },
  scanallbutone: function () { var ids = assignedIds(); if (ids.length < 2) return 'Fewer than two orders are Assigned.'; sysScan(ids.slice(0, ids.length - 1)); return 'Every Assigned order but ' + ids[ids.length - 1] + ' was scanned.'; },
  cancelassigned: function () { var ids = assignedIds(); if (!ids.length || !opsCancel(ids[0])) return 'No order is Assigned.'; return 'The Customer cancelled order ' + ids[0] + ', which was Assigned.'; },
  moveassigned: function () { var ids = assignedIds(); if (!ids.length) return 'No order is Assigned.'; opsMove([ids[ids.length - 1]]); return 'An ops user moved order ' + ids[ids.length - 1] + ' to another driver.'; },
  startnow: function () { if (!SYS.trip || SYS.trip.started) return 'The trip is already started.'; srv({ type: 'start', time: now(), pos: truthPos() }); pushView(false); syncView(true); return 'The trip is started.'; },
  t10: function () { SYS.off += 10000; return 'The clock moved on by 10 seconds.'; },
  t60: function () { SYS.off += 60000; return 'The clock moved on by 60 seconds.'; }
};
function sysAct(k) { D.note = ACT[k](); render(); }

/* ---------- The dock: controls, the System’s view, the list and the guide ---------- */
function ctlBtn(k, label) { return '<button type="button" class="tm-btn tm-btn--secondary tm-btn--xs" data-sys="' + k + '">' + esc(label) + '</button>'; }
function sysHTML() {
  var tg = Object.keys(TOG).map(function (k) {
    return '<label class="tm-check"><input type="checkbox" class="tm-toggle" data-tg="' + k + '"' + (TOG[k].get() ? ' checked' : '') + '> ' + esc(TOG[k].l) + '</label>';
  }).join('');
  return '<details class="dock__details"' + (D.sysOpen ? ' open' : '') + ' data-k="sys"><summary>System controls' + icon('chevron-down') + '</summary><div class="dock__sys">' +
    '<div><h3 class="tm-text-body-sm-strong tm-muted">Clock</h3><p class="tm-text-body-md" id="clockNow">' + hms(now()) + '</p><div class="btn-row" style="margin-top:var(--tm-space-sm)">' + ctlBtn('t10', '+10 seconds') + ctlBtn('t60', '+60 seconds') + '</div></div>' +
    '<div class="ctl"><h3 class="tm-text-body-sm-strong tm-muted">What goes wrong</h3>' + tg + '</div>' +
    '<div><h3 class="tm-text-body-sm-strong tm-muted">The phone</h3><div class="btn-row">' + ctlBtn('back', 'Back action') + ctlBtn('bg', 'Switch to another app') + ctlBtn('fg', 'Open Rider App') + ctlBtn('reopen', 'Close and open the app') + ctlBtn('settings', 'Open the phone’s settings') + ctlBtn('takecam', 'Take back the camera permission') + ctlBtn('takeloc', 'Take back the location permission') + '</div></div>' +
    '<div><h3 class="tm-text-body-sm-strong tm-muted">Ops user and Customer</h3><div class="btn-row">' + ctlBtn('assign', 'Assign Driver') + ctlBtn('add', 'Add an order') + ctlBtn('addpick', 'Add a Pickup order') + ctlBtn('moveone', 'Move one order') + ctlBtn('moveall', 'Move every order') + ctlBtn('cancelother', 'Customer cancels an order') + ctlBtn('custchange', 'Customer changes the address') + '</div></div>' +
    '</div></details>';
}
function svInner() {
  var T = SYS.trip, tr = SYS.track, h = SYS.history[SYS.history.length - 1];
  var trip = T ? 'Trip #' + T.id + ': ' + (T.started ? 'started at ' + hms(T.startedAt) + ', position ' + fmtPos(T.startPos) : 'not started')
    : (h ? 'No trip. Trip #' + h.id + ' ended (' + h.how + ')' + (h.endedAt ? ' at ' + hms(h.endedAt) + ', position ' + fmtPos(h.endPos) : '') + '.' : 'No trip.');
  var ids = Object.keys(SYS.orders);
  var rows = ids.length ? ids.map(function (id) {
    var o = SYS.orders[id], held = o.driver === 'A' && orderOnTrip(id);
    var proof = o.proof ? 'Proof saved: ' + fmtPos(o.proof.pos) + ' at ' + hms(o.proof.time) + (o.proof.who ? ' · ' + o.proof.who + (o.proof.note ? ' (' + o.proof.note + ')' : '') : '') : '–';
    return '<tr><td class="tm-num">' + id + '</td><td>' + (held ? o.status + (o.scan ? ' (scanned ' + hms(o.scan.time) + (o.scan.pos ? ', ' + fmtPos(o.scan.pos) : ', no position') + ')' : '') : (o.removed === 'cancelled' ? 'Cancelled before the scan, left the trip' : 'Moved to another driver')) + '</td><td>' + (o.locSource || '') + '</td><td>' + proof + '</td></tr>';
  }).join('') : '<tr><td colspan="4">No orders.</td></tr>';
  var hs = SYS.history.slice().sort(function (a, b) { return (b.startedAt || 0) - (a.startedAt || 0); });
  var hrows = hs.length ? hs.map(function (h) {
    return '<tr><td class="tm-num">#' + h.id + '</td><td>' + (h.started ? fmtDate(h.startedAt) : 'Not started') + '</td><td>' + (h.started ? h.orders.length + ' orders' : 'Does not show') + '</td></tr>';
  }).join('') : '<tr><td colspan="3">No trips.</td></tr>';
  var kept = A.kept.length ? A.kept.map(function (k) { return k.type === 'start' ? 'the start' : k.type === 'scan' ? 'the scan of ' + k.orderId : 'the delivery of ' + k.orderId; }).join(', then ') : 'nothing';
  var started = T && T.started;
  return '<div><h3 class="tm-text-body-sm-strong tm-muted">Trip</h3><p class="tm-text-body-md">' + esc(trip) + '</p></div>' +
    '<div><h3 class="tm-text-body-sm-strong tm-muted">Orders</h3><table class="sys-table tm-text-body-md"><thead><tr><th>Order</th><th>Status</th><th>Location</th><th>Proof</th></tr></thead><tbody>' + rows + '</tbody></table><p class="tm-text-body-sm tm-muted" style="margin-top:var(--tm-space-xs)">Calls to Google\u2019s Geocoding API: ' + SYS.geoCalls + '.</p></div>' +
    '<div><h3 class="tm-text-body-sm-strong tm-muted">Tracking</h3><p class="tm-text-body-md">' + (started || tr.n ? tr.n + ' positions received. ' : 'No positions. ') +
      (tr.last ? 'Current position ' + fmtPos(tr.last) + ' at ' + hms(tr.lastAt) + '. ' : '') + 'No distance is calculated. Scans of codes not on the trip, kept as events: ' + SYS.events.length + '.' + '</p></div>' +
    '<div><h3 class="tm-text-body-sm-strong tm-muted">Trips that have ended</h3><table class="sys-table tm-text-body-md"><thead><tr><th>Trip</th><th>Started</th><th>Orders kept</th></tr></thead><tbody>' + hrows + '</tbody></table></div>' +
    '<div><h3 class="tm-text-body-sm-strong tm-muted">On the phone</h3><p class="tm-text-body-md">Kept and not yet sent: ' + esc(kept) + '. Camera permission: ' + (P.cam.granted ? 'allowed' : 'not allowed') + '. Location permission: ' + (P.loc.granted ? 'allowed' : 'not allowed') + '. Phone’s location: ' + (P.loc.on ? 'on' : 'off') + '.</p></div>';
}
function svHTML() {
  return '<details class="dock__details"' + (D.svOpen ? ' open' : '') + ' data-k="sv"><summary>What the System holds' + icon('chevron-down') + '</summary><div class="sv" id="sv">' + svInner() + '</div></details>';
}
function refreshLive() {
  var sv = $('#sv'); if (sv) sv.innerHTML = svInner();
  var c = $('#clockNow'); if (c) c.textContent = hms(now());
}
function listHTML() {
  var close = '<button type="button" class="tm-btn tm-btn--quiet tm-btn--icon" data-d="close" aria-label="Close the panel">' + icon('x') + '</button>';
  var groups = GROUPS.map(function (g) {
    var items = CASES.filter(function (c) { return c.g === g.k; }).map(function (c) {
      return '<button type="button" class="tm-option" data-d="start" data-id="' + c.id + '"><span class="tm-option__title">' + esc(c.no) + ' · ' + esc(c.title) + '</span><span class="tm-option__desc">' + esc(c.brief) + '</span></button>';
    }).join('');
    return '<div class="dock__grp"><div class="tm-text-body-sm-strong tm-muted">' + esc(g.t) + '</div>' + items + '</div>';
  }).join('');
  return '<div class="dock__head"><div><div class="tm-text-body-lg-strong">Cases to try</div><div class="tm-text-body-sm tm-muted">One for each case in the PRD. Pick one: the prototype sets itself up, then tells you what to try and what you should see.</div></div>' + close + '</div>' +
    '<div class="dock__body"><div class="tm-notice tm-notice--neutral">' + icon('info-circle') + '<span>A fork of the Trip Flow Prototype (Version 41, PRD v52) for experiments: nothing changed here is in the PRD. The order cards are the cards of the Rider Orders artifact. Unless a case says otherwise, the phone already allows the camera and the location.</span></div>' + groups + svHTML() + sysHTML() +
    '<div><div class="tm-text-body-sm-strong tm-muted">Design system</div><ul class="proposed tm-text-body-md tm-muted" style="margin:var(--tm-space-sm) 0 0;padding-left:20px">' +
    '<li>[PROPOSED, pending Apurva] Added to the design system for this prototype: the outline tag, tags with an icon, the snowflake icon, the icon tile, the item card, the title row, the state screen, the brand spinner, the quiet scroll area and the swipe control. This prototype uses the design system with those additions, so the two stay the same</li>' +
    '<li>[PROPOSED, pending Apurva] The order card: a tinted address block inside the card (no border, no shadow; the rule says no card inside a card), a location-pin tile in red and green (colour means type here, not state), the glyphs navigation and the solid location pin, which the icon set lacks, and the tag icons: Drop uses home, Prepaid uses circle-check (for the design team to confirm). The call is a round icon button in the address box, like Navigate, and "Deliver" is the primary button of a card that opens. The camera screen follows the sample: a back arrow, a title, a frame, a line and a round button, in the design system\u2019s dark surface</li>' +
    '<li>[PROPOSED, pending Apurva] The scan screen (PRD v47): a camera surface with a wide frame, the same four corner marks as the camera screen, a light panel with the counter and the list, and a section heading with a button on its right ("Assigned" on a started trip). The row of parcels under the frame is a stand-in for holding a parcel up to the camera, not design system; the phone’s vibration at each scan is not simulated</li>' +
    '<li>Tags: filled and with an icon only for what changes what the driver does at the door (Pickup, Cold, COD); the usual case (Drop, Prepaid) is an outline tag. The exceptions come first. The glyphs for Pickup, COD and Drop are for the design team to confirm</li>' +
    '<li>Not design system: the logo with "Rider App" (a lockup lives in its project), the camera and the review screen (the phone draws its own; here a stand-in with a round shutter and a plain block for the photograph), the phone’s prompts, the other app, Google Maps, the call and the phone’s settings, and this pane</li>' +
    '<li>Every message is a toast, a dark message of two lines at most above the slider that goes by itself after 4 seconds, one at a time. It says an action did not go through ("Not Started", "Not Ended", "Not Delivered", "Not Opened", map, copy, call), confirms a delivery, or tells the driver that an order or the trip changed under them</li>' +
    '<li>Copy not in PRD v33: the stand-ins’ text, "Camera preview", "Confirming…", "Photograph", "Open Rider App", "Log in"</li>' +
    '<li>The 10-second wait of the PRD is kept; use "+10 seconds" to skip it</li></ul></div></div>' +
    '<div class="dock__foot"><button type="button" class="tm-btn tm-btn--quiet tm-btn--xs" data-d="reset">Start from scratch</button><a class="tm-text-body-sm" href="' + PRD_URL + '" target="_blank" rel="noopener">PRD</a></div>';
}
function guideHTML() {
  var c = caseOf(D.sc), close = '<button type="button" class="tm-btn tm-btn--quiet tm-btn--icon" data-d="close" aria-label="Close the panel">' + icon('x') + '</button>';
  var steps = c.steps.map(function (st, i) {
    if (typeof st === 'string') return '<li>' + esc(st) + '</li>';
    return '<li><button type="button" class="tm-btn tm-btn--secondary tm-btn--xs" data-d="act" data-i="' + i + '">' + esc(st.label) + '</button>' + (D.done[i] ? '<span class="dock__done">' + icon('circle-check') + '</span>' : '') + '</li>';
  }).join('');
  return '<div class="dock__head"><div><button type="button" class="tm-btn tm-btn--quiet tm-btn--xs" data-d="list">' + icon('chevron-left') + 'All cases</button>' +
    '<div class="tm-text-body-lg-strong" style="margin-top:var(--tm-space-xs)">' + esc(c.no) + ' · ' + esc(c.title) + '</div></div>' + close + '</div>' +
    '<div class="dock__body"><div class="tm-text-body-md">' + esc(c.brief) + '</div>' +
    '<div><div class="tm-text-body-sm-strong tm-muted">Try this</div><ol class="dock__steps">' + steps + '</ol></div>' +
    (D.note ? '<div class="tm-notice tm-notice--neutral">' + icon('info-circle') + '<span>' + esc(D.note) + '</span></div>' : '') +
    '<div><div class="tm-text-body-sm-strong tm-muted">You should see</div><ul class="dock__see">' + c.see.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul></div>' +
    svHTML() + sysHTML() + '</div>' +
    '<div class="dock__foot"><button type="button" class="tm-btn tm-btn--secondary tm-btn--xs" data-d="restart">Start this case again</button></div>';
}
function renderDock() {
  var el = $('#dock'), btn = $('#dockOpen'), app = $('#app');
  if (!el) return;
  btn.hidden = D.open; el.hidden = !D.open;
  app.classList.toggle('has-dock', D.open);
  if (!D.open) { el.innerHTML = ''; return; }
  var old = el.querySelector('.dock__body'), top = (old && D.keepScroll) ? old.scrollTop : 0;
  el.innerHTML = D.mode === 'list' ? listHTML() : guideHTML();
  TMIcons.render(el);
  var nb = el.querySelector('.dock__body'); if (nb) nb.scrollTop = top;
  D.keepScroll = true;
}
function dockAct(k, d) {
  if (k === 'open') { D.open = true; renderDock(); return; }
  if (k === 'close') { D.open = false; renderDock(); return; }
  if (k === 'list') { D.mode = 'list'; D.sc = null; D.note = ''; D.keepScroll = false; renderDock(); return; }
  if (k === 'start') { setup(d.id); return; }
  if (k === 'restart') { setup(D.sc); return; }
  if (k === 'reset') { fullReset(); D.mode = 'list'; D.sc = null; D.done = {}; D.note = ''; D.keepScroll = false; startState(); render(); return; }
  if (k === 'act') { var c = caseOf(D.sc), st = c.steps[Number(d.i)]; D.done[d.i] = true; sysAct(st.act); }
}

/* ---------- Setups for the guide ---------- */
function seedHistory() {                                   // four started and ended trips, and one that was moved away before it was started
  var day = 86400000, t = now();
  var O = function (id, type, pay, cold, st) { var p = POOL[parseInt(id.slice(-2), 10) % (POOL.length - 1)]; return { id: id, type: type, pay: pay, cold: cold, status: st, amt: p.amt, addr: p.addr }; };
  SYS.history = [
    { id: '12331', how: 'ended by the driver', started: true, startedAt: t - 9 * day - 7200000, n: 0, orders: [O('10247811', 'Drop', 'COD', false, 'Delivered'), O('10247815', 'Drop', 'Prepaid', true, 'Delivered'), O('10247822', 'Drop', 'Prepaid', false, 'Delivered'), O('10247819', 'Drop', 'COD', false, 'Rescheduled'), O('10247826', 'Drop', 'COD', false, 'Cancelled')] },
    { id: '12336', how: 'every order moved to another driver', started: true, startedAt: t - 6 * day - 3600000, n: 0, orders: [] },
    { id: '12338', how: 'every order moved to another driver', started: false, startedAt: null, n: 0, orders: [] },
    { id: '12340', how: 'ended by the driver', started: true, startedAt: t - 3 * day - 10800000, n: 0, orders: [O('10247901', 'Drop', 'Prepaid', false, 'Delivered'), O('10247905', 'Drop', 'COD', true, 'Delivered'), O('10247908', 'Pickup', 'Prepaid', false, 'Rescheduled')] },
    { id: '12343', how: 'ended by the driver', started: true, startedAt: t - day - 5400000, n: 0, orders: [O('10248011', 'Drop', 'COD', true, 'Delivered'), O('10248014', 'Drop', 'Prepaid', false, 'Delivered'), O('10248017', 'Drop', 'COD', false, 'Delivered'), O('10248021', 'Drop', 'Prepaid', false, 'Cancelled')] }
  ];
}
function startState() { P.loc.granted = true; P.cam.granted = true; A.screen = 'home'; }
function newApp() { fullReset(); P.loc.granted = false; P.cam.granted = true; A.screen = 'home'; }
function tripSetup(o) {
  o = o || {}; fullReset(); P.loc.granted = true; P.cam.granted = o.cam !== false;
  createTrip(o.statuses || ['Pending', 'Pending', 'Pending', 'Pending', 'Pending']);
  P.splashSeen[SYS.trip.id] = true;                        // a case that starts in the middle of a trip has shown its first splash
  if (o.started) { var t = now(); SYS.trip.started = true; SYS.trip.startedAt = t; SYS.trip.startPos = truthPos(); recordPos(truthPos(), t); SYS.track.nextAt = t + CFG.POS_MS; }
  A.v = snapshot(); A.screen = 'trip';
}
function scanSetup(o) {                                     // a trip just assigned and not started: every drop Assigned, a pickup (not scanned) second when the trip has five orders
  o = o || {}; fullReset(); P.loc.granted = true; P.cam.granted = o.cam !== false;
  var sts = []; for (var i = 0; i < (o.n || 5); i++) sts.push('Assigned');
  createTrip(sts, o.n ? undefined : 1);
  P.splashSeen[SYS.trip.id] = true; A.v = snapshot(); A.screen = 'trip';
}
var SETUP = {
  compact: function () { tripSetup({ started: false, statuses: ['Pending', 'Pending', 'Pending', 'Delivered', 'Rescheduled'] }); },
  scan: function () { scanSetup(); },
  scanbig: function () { scanSetup({ n: 50 }); },
  scanbad: function () { scanSetup(); },
  scancam: function () { scanSetup({ cam: false }); },
  scanleave: function () { scanSetup(); },
  scansilent: function () { scanSetup(); },
  scanchange: function () { scanSetup(); },
  scanmissing: function () { scanSetup(); },
  scanlate: function () { tripSetup({ started: true }); },
  assign: function () { fullReset(); startState(); },
  add: function () { tripSetup({ started: true }); },
  moved: function () { tripSetup({ started: true }); },
  movedhere: function () { tripSetup({ started: true }); },
  stalecard: function () { tripSetup({ started: true }); },
  staleconfirm: function () { tripSetup({ started: true }); },
  last: function () { tripSetup({ started: true }); },
  cancel: function () { tripSetup({ started: true }); },
  start: function () { tripSetup({ started: false }); },
  end: function () { tripSetup({ started: true, statuses: ['Delivered', 'Delivered', 'Rescheduled', 'Cancelled'] }); },
  short: function () { tripSetup({ started: false }); },
  cannotstart: function () { tripSetup({ started: false }); },
  silentstart: function () { tripSetup({ started: false }); },
  earlycard: function () { tripSetup({ started: false }); },
  endpending: function () { tripSetup({ started: true, statuses: ['Pending', 'Pending', 'Delivered'] }); },
  endconn: function () { tripSetup({ started: true, statuses: ['Delivered', 'Delivered'] }); },
  historder: function () { tripSetup({ started: true, statuses: ['Pending', 'Pending', 'Pending'] }); },
  endpos: function () { tripSetup({ started: true, statuses: ['Delivered', 'Delivered'] }); },
  outofdate: function () { tripSetup({ started: false }); },
  open: function () { tripSetup({ started: true }); },
  broken: function () { tripSetup({ started: true }); },
  custchange: function () { tripSetup({ started: true }); },
  geo: function () { tripSetup({ started: true }); },
  deliver: function () { tripSetup({ started: true }); },
  gallery: function () { tripSetup({ started: true }); },
  sheet: function () { tripSetup({ started: true }); },
  retake: function () { tripSetup({ started: true }); },
  leave: function () { tripSetup({ started: true }); },
  camera: function () { tripSetup({ started: true, cam: false }); },
  delnet: function () { tripSetup({ started: true }); },
  nopos: function () { tripSetup({ started: true }); },
  delsilent: function () { tripSetup({ started: true }); },
  gonephoto: function () { tripSetup({ started: true }); },
  already: function () { tripSetup({ started: true }); },
  gpson: function () { tripSetup({ started: true }); },
  gpsoff: function () { newApp(); },
  gpsdeny: function () { newApp(); },
  gpsnoprompt: function () { newApp(); },
  gpsbg: function () { tripSetup({ started: true }); },
  track: function () { tripSetup({ started: true }); },
  gap: function () { tripSetup({ started: true }); },
  hist: function () { fullReset(); startState(); seedHistory(); },
  histleft: function () { tripSetup({ started: true }); },
  histnone: function () { fullReset(); startState(); },
  histfail: function () { fullReset(); startState(); seedHistory(); },
  splash: function () { fullReset(); startState(); },
  splashtap: function () { fullReset(); startState(); },
  splashwait: function () { fullReset(); startState(); },
  splashclosed: function () { fullReset(); startState(); createTrip(['Assigned', 'Assigned', 'Assigned', 'Assigned', 'Assigned'], 1); },   // assigned while the app was closed: the phone is not told
  homeunread: function () { fullReset(); startState(); seedHistory(); },
  homeduty: function () { fullReset(); startState(); seedHistory(); },
  histassign: function () { fullReset(); startState(); seedHistory(); }
};
function setup(id) {
  D.mode = 'guide'; D.sc = id; D.done = {}; D.note = ''; D.keepScroll = false; D.open = true;
  SETUP[id](); render();
}

/* ---------- Events ---------- */
function onAct(a, t) {
  if (a === 'logout') { A.loggedIn = false; render(); }
  else if (a === 'login') { A.loggedIn = true; A.screen = A.v.trip ? 'trip' : 'home'; render(); }
  else if (a === 'open') openOrder(t.getAttribute('data-id'));
  else if (a === 'nav') doNav(t.getAttribute('data-id'));
  else if (a === 'copy') doCopy(t.getAttribute('data-id'));
  else if (a === 'call') doCall(t.getAttribute('data-id'));
  else if (a === 'sectoggle') toggleSec(t.getAttribute('data-v'));
  else if (a === 'shutter') shutter();
  else if (a === 'camclose') camClose();
  else if (a === 'confirm') onConfirm();
  else if (a === 'retake') retake();
  else if (a === 'gpson') { askLocation(); render(); }
  else if (a === 'settings') { A.ext = 'settings'; render(); }
  else if (a === 'extclose') { A.ext = null; if (A.screen === 'camera' && A.camOff && P.cam.granted && !P.cam.fault) A.camOff = false; if (A.screen === 'scan' && A.scanOff && P.cam.granted && !P.cam.fault) A.scanOff = false; render(); }   // back in the app with the camera allowed, the screen shows the camera
  else if (a === 'scanopen') openScan();
  else if (a === 'scanclose') scanClose();
  else if (a === 'scancode') scanCode(t.getAttribute('data-v'));
  else if (a === 'pill') pickPill(t.getAttribute('data-v'));
  else if (a === 'sheetgo') sheetGo();
  else if (a === 'sheetclose') sheetClose();
  else if (a === 'gallery') { A.ext = 'picker'; render(); }
  else if (a === 'pick') pickPhoto();
  else if (a === 'camon') turnOnCamera();
  else if (a === 'os') osChoose(t.getAttribute('data-v'));
  else if (a === 'notif' || a === 'openapp') openApp();
  else if (a === 'hist') readHist('list');
  else if (a === 'histtrip') readHist('trip', t.getAttribute('data-id'));
  else if (a === 'histback') histBack();
  else if (a === 'histtripback') histTripBack();
}
function bind() {
  document.addEventListener('input', function (e) { if (e.target && e.target.id === 'rcpNote' && A.sheet) A.sheet.note = e.target.value.slice(0, 60); });     // the note, kept when the pills redraw the sheet
  var sy = null;                                         // a swipe down on the sheet closes it (Use Case 4.3)
  document.addEventListener('pointerdown', function (e) { var sh = e.target.closest && e.target.closest('.tm-sheet__header'); sy = sh && A.screen === 'recipient' ? e.clientY : null; });
  document.addEventListener('pointerup', function (e) { if (sy !== null && e.clientY - sy > 60 && A.screen === 'recipient') sheetClose(); sy = null; });
  document.addEventListener('click', function (e) {
    var t = e.target.closest('[data-act],[data-d],[data-sys]');
    if (!t) { var oc = e.target.closest && e.target.closest('[data-open]'); if (oc) openOrder(oc.getAttribute('data-open')); return; }   // a tap anywhere on the card of a Pending drop opens it (the title, the amount and the address text sit above the overlay button)
    if (t.hasAttribute('data-d')) { dockAct(t.getAttribute('data-d'), { id: t.getAttribute('data-id'), i: t.getAttribute('data-i') }); return; }
    if (t.hasAttribute('data-sys')) { sysAct(t.getAttribute('data-sys')); return; }
    onAct(t.getAttribute('data-act'), t);
  });
  document.addEventListener('change', function (e) {
    var tg = e.target.getAttribute && e.target.getAttribute('data-tg');
    if (tg) { TOG[tg].set(e.target.checked); render(); return; }
    var st = e.target.getAttribute && e.target.getAttribute('data-set');
    if (st) { if (st === 'camera') P.cam.granted = e.target.checked; else if (st === 'loc') P.loc.granted = e.target.checked; else if (st === 'sw') P.loc.on = e.target.checked; render(); }
  });
  document.addEventListener('toggle', function (e) {
    var el = e.target; if (!el.classList || !el.classList.contains('dock__details')) return;
    if (el.getAttribute('data-k') === 'sys') D.sysOpen = el.open; else if (el.getAttribute('data-k') === 'sv') D.svOpen = el.open;
  }, true);
}

/* ---------- Boot ---------- */
fullReset(); startState();
bind();
render();
var tickN = 0;
setInterval(function () {
  tickWait(); tickFlush(); tickTrack();
  var before = A.screen; checkGps(); if (A.screen !== before) render();
  if (++tickN % 4 === 0) refreshLive();
}, 250);
window.__proto = { get A() { return A; }, get SYS() { return SYS; }, get P() { return P; }, get D() { return D; }, CASES: CASES, MSG: MSG, CFG: CFG, ACT: ACT, TOG: TOG, sheetPick: function (v) { pickPill(v); }, sheetGo: function () { sheetGo(); }, sheetClose: function () { sheetClose(); }, startSplash: function (kind, d) { startSplash(kind, d); }, endSplash: function () { endSplash(); }, get SPLASH() { return SPLASH; },
  setup: setup, fmtPos: fmtPos, onSlide: onSlide, render: render, now: now, tick: function () { tickWait(); tickFlush(); tickTrack(); checkGps(); },
  confirm: onConfirm, shutter: shutter, openOrder: openOrder, osChoose: osChoose, askLocation: askLocation, gpsOn: gpsOn, firstView: firstView, scanCode: scanCode, openScan: openScan, scanClose: scanClose, leftToScan: leftToScan };
