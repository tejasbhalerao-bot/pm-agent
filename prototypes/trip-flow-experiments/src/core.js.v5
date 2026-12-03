var LOGO = "__LOGO__";
var GLOBE = "__GLOBE__";
var SVG_BIKE = __BIKE__;                                   // [PROPOSED] the bike and the flag of the splash screens, drawn for this prototype
var SVG_FLAG = __FLAG__;
var RCP = ['Customer', 'Family', 'Security', 'Neighbour', 'Left at door', 'Other'];      // PRD v46: the six pills of the recipient sheet
var SVG_PHOTO = '<span class="tm-icon" aria-hidden="true"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 8h.01"/><path d="M3 6a3 3 0 0 1 3 -3h12a3 3 0 0 1 3 3v12a3 3 0 0 1 -3 3h-12a3 3 0 0 1 -3 -3v-12z"/><path d="M3 16l5 -5c.928 -.893 2.072 -.893 3 0l5 5"/><path d="M14 14l1 -1c.928 -.893 2.072 -.893 3 0l3 3"/></svg></span>';   // [PROPOSED] a photo icon: the icon set has none                                  // [PROPOSED] the globe of the trip history (the PM's reference picture): not in the icon set

/* ---------- Values and copy: all from PRD v14 (Trip Flow) ---------- */
var CFG = { LATENCY: 700, NOANSWER_MS: 10000, POS_MS: 5000, COPY_MS: 2000, TOAST_MS: 4000, SPLASH_MS: 2500, TRIP_ID: '12345' };
var MSG = {
  startNoNet:  'Trip Not Started. Check internet connection & try again.',
  startGps:    'Trip Not Started. Enable GPS location access.',
  startPos:    "Trip Not Started. Can't read your location. Try again.",
  startSlide:  'Start trip first',
  startedAlready: 'Trip Already Started.',
  endPending:  'Trip Not Ended. Complete the pending orders first.',
  endNoNet:    'Trip Not Ended. Check internet connection & try again.',
  endPos:      "Trip Not Ended. Can't read your location. Try again.",
  endNoResp:   'Trip Not Ended. Try again.',
  mapFail:     "We couldn't open the map. Try again.",
  copyFail:    "We couldn't copy the address. Try again.",
  callFail:    "We couldn't place the call. Try again.",
  delNoNet:    'Order Not Delivered. Check internet connection & try again.',
  rcpTitle:    'Who is receiving the order?',
  camOffTitle: 'Camera is off',
  camOffLine:  'Choose a photo from your gallery, or turn on the camera to take one.',
  delTry:      'Order Not Delivered. Try again.',
  delAlready:  'This order is already delivered.',
  tripMoved:   'Your trip was moved to another driver.',
  camTitle:    'Capture proof of delivery',
  camLine:     'Keep the package and delivery spot in the frame',
  reviewTitle: 'Proof of delivery',
  histNoNet:   'Trip History Not Opened. Check internet connection & try again.',
  histNoResp:  'Trip History Not Opened. Try again.',
  histEmpty:   'No trips yet.',
  histMoved:   'All orders of this trip were moved to another driver.',
  gpsHead:     'GPS is off',
  gpsLine:     'Turn on GPS to see your trip and orders.',
  gpsBtn:      'Turn On GPS',
  gpsLineSet:  "Turn on GPS in your phone's settings.",
  gpsBtnSet:   'Open Settings',
  locWhy:      'To follow your trip and the delivery of its orders.',
  camWhy:      'To take the photograph that proves the delivery.',
  notifTrip:   function (id) { return 'Trip #' + id + ' in progress.'; },
  notifGps:    'GPS is off. Turn on GPS to continue your trip.',
  added:       function (id) { return 'Order ' + id + ' was added to your trip.'; },
  moved1:      function (id) { return 'Order ' + id + ' was moved to another driver.'; },
  movedN:      function (n) { return n + ' orders were moved to another driver.'; },
  cancelled:   function (id) { return 'Order ' + id + ' was cancelled.'; },
  endAssigned: 'Trip Not Ended. Scan the assigned orders first.',                     // PRD v47, Use Case 2.7
  startAssigned: 'Trip Not Started. Scan the assigned orders first.',                 // Use Case 2.4 (a stale screen)
  scanNoNet:   'Order Not Scanned. Check internet connection & try again.',           // Use Case 9.5
  scanNot:     function (id) { return 'Order ' + id + ' is not on your trip.'; },     // Use Case 9.2
  scanAlready: function (id) { return 'Order ' + id + ' is already scanned.'; },
  scanAwb:     'This is the AWB barcode. Scan the order barcode.',
  tripCancelled: 'All orders of your trip were cancelled.',                           // Use Case 1.7 Step 7
  scanWhy:     'To scan the order barcodes.',                                         // Use Case 9.3
  scanOffLine: 'Turn on the camera to scan the orders.',
  scanLine:    'Point the camera at the order barcode on the AWB'
};
var SECTIONS = ['Assigned', 'Pending for delivery', 'Rescheduled', 'Cancelled', 'Delivered'];
var BASE = { lat: 12.9716, lng: 77.5946 };
var POOL = [                                           // loc: what the Address system holds (a latitude and longitude), or null
  { id: '10248163', type: 'Drop',   pay: 'COD',     cold: true,  amt: 1240, loc: { lat: 12.97841, lng: 77.64080 }, addr: 'Flat 402, Shree Krishna Apartments, 15th Cross, Indiranagar, Bengaluru 560038' },
  { id: '10248164', type: 'Drop',   pay: 'Prepaid', cold: false, amt: 2850, loc: null, addr: '27, 4th Main, HSR Layout Sector 2, Bengaluru 560102' },
  { id: '10248171', type: 'Drop',   pay: 'COD',     cold: false, amt: 560,  loc: { lat: 12.96980, lng: 77.71600 }, addr: 'B-12, Green Park Residency, Kundalahalli Gate, Bengaluru 560037' },
  { id: '10248175', type: 'Drop',   pay: 'Prepaid', cold: true,  amt: 3199, loc: null, addr: 'No. 8, Lotus Villa, 2nd Cross, Koramangala 5th Block, Bengaluru 560095' },
  { id: '10248180', type: 'Drop',   pay: 'COD',     cold: false, amt: 749,  loc: { lat: 12.96980, lng: 77.74990 }, addr: 'Flat 1105, Prestige Shantiniketan, Whitefield, Bengaluru 560048' },
  { id: '10248186', type: 'Drop',   pay: 'Prepaid', cold: false, amt: 1520, loc: null, addr: '12/3, Nandi Layout, Jayanagar 4th Block, Bengaluru 560011' },
  { id: '10248190', type: 'Drop',   pay: 'COD',     cold: false, amt: 408,  loc: null, addr: 'Plot 56, Sai Krupa Nilaya, BTM 2nd Stage, Bengaluru 560076' },
  { id: '10248194', type: 'Pickup', pay: 'Prepaid', cold: false, amt: 899,  loc: { lat: 12.93040, lng: 77.67840 }, addr: 'A-304, Mantri Residency, Bellandur, Bengaluru 560103' }
];
var MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
var NEW_ADDR = 'Flat 9, Sunrise Enclave, 1st Main, Domlur, Bengaluru 560071';

/* ---------- State ---------- */
var SYS, P, A;        // the System, the phone's own state, the app on the phone
var uid = 0;

function freshSys() {
  var t0 = Date.now();
  return { events: [], off: 0, t0: t0, silent: false, trip: null, orders: {}, nextPool: 0, pickN: 0, seq: 0, geoFail: false, geoCalls: 0, history: [], moved: [],
           track: { truth: { lat: BASE.lat, lng: BASE.lng }, last: null, n: 0, lastAt: 0, nextAt: 0, stopped: false } };
}
function freshPhone() {
  return { netOff: false, bg: false,
           loc: { granted: false, on: true, canPrompt: true, switchPrompt: true },
           cam: { granted: false, canPrompt: true, fault: false },
           readFail: false, mapsFail: false, copyFail: false, callFail: false, splashSeen: {} };
}
function freshApp() {
  return { loggedIn: true, duty: 'on', screen: 'home', v: { trip: null, orders: {} }, stale: false, orderId: null, photo: null, photoN: 0,
           hist: null, histTrip: null, homeFresh: false, homeLine: null, camOff: false, sheet: null, recipient: null, scanOff: false, secShut: {}, busy: '', kept: [], wait: null, flushing: null, os: null, ext: null, gpsFrom: null, gpsNoPrompt: false, gpsHold: 0, copied: false };
}
var TRIP_TOP = 0, LAST_SCR = '';
function fullReset() { resetSplash(); TRIP_TOP = 0; LAST_SCR = ''; SYS = freshSys(); P = freshPhone(); A = freshApp(); var old = document.querySelector('#frame > .tm-toast'); if (old) old.remove(); }

function now() { return Date.now() + SYS.off; }
function pad(n) { return n < 10 ? '0' + n : '' + n; }
function hms(ts) { var d = new Date(ts); return pad(d.getHours()) + ':' + pad(d.getMinutes()) + ':' + pad(d.getSeconds()); }
function $(s) { return document.querySelector(s); }
function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
function icon(n) { return '<span class="tm-icon" data-icon="' + n + '"></span>'; }
function say(msg) { var l = $('#live'); if (l) l.textContent = msg; }
function fmtPos(p) { return p ? p.lat.toFixed(5) + ', ' + p.lng.toFixed(5) : '–'; }

/* ---------- The System (stand-in) ---------- */
function geocode(addr) {                                 // Google's Geocoding API (stand-in): the address text to a latitude and longitude, or nothing
  SYS.geoCalls++;
  if (SYS.geoFail) return null;
  var h = 0; for (var i = 0; i < addr.length; i++) h = (h * 31 + addr.charCodeAt(i)) % 100000;
  return { lat: 12.90 + (h % 1000) / 10000, lng: 77.55 + (Math.floor(h / 10) % 1500) / 10000 };
}
function locate(o) {                                     // Use Case 3.4: the System's own latitude and longitude as they are; none held: ask Google; none found: no location
  if (o.loc0) { o.loc = { lat: o.loc0.lat, lng: o.loc0.lng }; o.locSource = 'Address system'; return; }
  o.loc = geocode(o.addr); o.locSource = o.loc ? 'Google' : 'None';
}
function mkOrder(p, status) {
  var o = { id: p.id, type: p.type, pay: p.pay, cold: p.cold, amt: p.amt, addr: p.addr, loc0: p.loc, loc: null, locSource: '', status: status || (p.type === 'Pickup' ? 'Pending for delivery' : 'Assigned'), seq: ++SYS.seq, proof: null, driver: 'A', awb: '77' + String(p.id).slice(-5), scan: null, removed: '' };   // PRD v47: a drop is Assigned until the driver scans it; a pickup is not scanned
  locate(o); return o;
}
function takePool(wantPickup) {                          // the first seven drops are the pool; later ones reuse it with new IDs
  if (wantPickup) { var pp = POOL[POOL.length - 1], k = SYS.pickN++; return { id: String(parseInt(pp.id, 10) + k * 100), type: 'Pickup', pay: pp.pay, cold: false, amt: pp.amt, loc: pp.loc, addr: pp.addr }; }
  var n = SYS.nextPool++, drops = POOL.length - 1, b = POOL[n % drops], r = Math.floor(n / drops);
  return { id: String(parseInt(b.id, 10) + r * 100), type: b.type, pay: b.pay, cold: b.cold, amt: b.amt, loc: b.loc, addr: b.addr };
}
function createTrip(statuses, pickupAt) {                // pickupAt: the place in the scan sequence of one Pickup order (case 1.1 shows one)
  SYS.trip = { id: CFG.TRIP_ID, started: false, startedAt: null, startPos: null, orderIds: [] };
  statuses.forEach(function (st, i) {
    var pk = (i === pickupAt), o = mkOrder(takePool(pk), pk && st === 'Assigned' ? 'Pending for delivery' : st);      // a pickup is not scanned (Use Case 9)
    if (st === 'Delivered') o.proof = { pos: { lat: BASE.lat + 0.001, lng: BASE.lng + 0.001 }, time: now() };
    SYS.orders[o.id] = o; SYS.trip.orderIds.push(o.id);
  });
}
function orderOnTrip(id) { return !!(SYS.trip && SYS.trip.orderIds.indexOf(id) >= 0); }

function truthPos() { return { lat: SYS.track.truth.lat, lng: SYS.track.truth.lng }; }
function stepTruth() { var t = SYS.track.truth; t.lat += (Math.random() - 0.3) * 0.0004; t.lng += (Math.random() - 0.3) * 0.0004; }
function recordPos(p, t) {
  var T = SYS.track;
  T.last = { lat: p.lat, lng: p.lng }; T.lastAt = t; T.n++;
}
function canSendPos() { return A.loggedIn && !P.netOff && !SYS.silent && gpsOn(); }
function tickTrack() {                                   // Use Case 6: a position every 5 seconds while the trip is started
  var T = SYS.track;
  if (!SYS.trip || !SYS.trip.started) return;
  var guard = 0;
  while (T.nextAt <= now() && guard++ < 400) {
    stepTruth();
    if (canSendPos()) recordPos(truthPos(), T.nextAt);
    T.nextAt += CFG.POS_MS;
  }
}

// One entry point for every action the app sends. Returns { ok: true } or { err: code }.
function srv(act) {
  if (act.type === 'start') {
    if (!SYS.trip) return { err: 'notrip' };
    if (SYS.trip.started) return { err: 'already' };
    if (SYS.trip.orderIds.some(function (id) { return SYS.orders[id].status === 'Assigned'; })) return { err: 'assigned' };   // Use Case 2.4: a drop is still Assigned
    var t = act.time || now(), p = act.pos || truthPos();
    SYS.trip.started = true; SYS.trip.startedAt = t; SYS.trip.startPos = p;
    SYS.track.last = null; SYS.track.n = 0;
    recordPos(p, t);                                     // Use Case 6.1 Step 1: the start position is the first
    SYS.track.nextAt = t + CFG.POS_MS;
    return { ok: true };
  }
  if (act.type === 'deliver') {
    var o = SYS.orders[act.orderId];
    if (!o || !orderOnTrip(act.orderId)) return { err: 'moved' };
    if (o.status === 'Cancelled') return { err: 'cancelled' };
    if (o.status === 'Delivered') return { err: 'delivered' };
    o.status = 'Delivered'; o.seq = ++SYS.seq; o.proof = { pos: act.pos, time: act.time || now(), who: act.who || null, note: act.note || '' };
    if (SYS.trip && SYS.trip.started && act.pos) recordPos(act.pos, o.proof.time);   // Use Case 4.1 Step 8, 6.1 Step 4: the position of the confirmation is a position of the trip
    return { ok: true };
  }
  if (act.type === 'scan') {                             // Use Case 9.1 Steps 4 and 5
    var so = SYS.orders[act.orderId];
    if (!so || !orderOnTrip(act.orderId)) return { err: so && so.removed === 'cancelled' ? 'cancelled' : 'moved' };
    if (so.status !== 'Assigned') return { err: 'scanned' };
    so.status = 'Pending for delivery'; so.scan = { time: act.time || now(), pos: act.pos || null };
    return { ok: true };
  }
  if (act.type === 'end') {
    if (!SYS.trip) return { err: 'notrip' };
    var sts = SYS.trip.orderIds.map(function (id) { return SYS.orders[id].status; });
    if (sts.indexOf('Assigned') >= 0) return { err: 'assigned' };                // Use Case 2.7: scan the assigned orders first
    if (sts.indexOf('Pending for delivery') >= 0) return { err: 'pending' };
    if (act.pos) recordPos(act.pos, act.time || now());   // Use Case 2.2 Step 3, 6.1 Step 4: the end position is the last position of the trip
    endSysTrip('ended by the driver', { time: act.time || now(), pos: act.pos || null }); return { ok: true };
  }
  return { err: 'unknown' };
}
function historyOrder(T) {                               // Use Case 7: the delivered orders in the order they were delivered, then the others in scan sequence
  var scan = function (id) { return T.orderIds.indexOf(id); }, o = function (id) { return SYS.orders[id]; };
  var del = T.orderIds.filter(function (id) { return o(id).status === 'Delivered'; }).sort(function (a, b) { return (o(a).proof ? o(a).proof.time : 0) - (o(b).proof ? o(b).proof.time : 0) || scan(a) - scan(b); });
  return del.concat(T.orderIds.filter(function (id) { return o(id).status !== 'Delivered'; }));
}
function endSysTrip(how, end) {
  var T = SYS.trip;
  SYS.history.push({ id: T.id, how: how, started: T.started, startedAt: T.startedAt, endedAt: end ? end.time : null, endPos: end ? end.pos : null, n: SYS.track.n,
    orders: historyOrder(T).map(function (id) { var o = SYS.orders[id]; return { id: o.id, type: o.type, pay: o.pay, cold: o.cold, status: o.status, amt: o.amt, addr: o.addr }; }) });
  SYS.trip = null;                                       // tracking stops
}

/* ---------- Ops user and Customer (act on the System, then tell the phone) ---------- */
function pushView(silent) {
  if (silent) return;
  if (P.netOff) { A.stale = true; return; }
  syncView(false);
}
function opsAssign() {
  if (SYS.trip) { return opsAdd(false); }
  createTrip(['Assigned', 'Assigned', 'Assigned', 'Assigned', 'Assigned'], 1);   // four drops (Assigned) and, second in the scan sequence, a pickup (Pending for delivery)
  pushView(false);
}
function opsAdd(pickup, silent) {
  if (!SYS.trip) { createTrip([pickup ? 'Pending for delivery' : 'Assigned']); pushView(false); return; }
  var o = mkOrder(takePool(pickup)); SYS.orders[o.id] = o; SYS.trip.orderIds.push(o.id);
  pushView(silent);
}
function movable(excludeId) {
  if (!SYS.trip) return [];
  return SYS.trip.orderIds.filter(function (id) { var s = SYS.orders[id].status; return id !== excludeId && s !== 'Delivered' && s !== 'Cancelled'; });
}
function opsMove(ids, silent) {
  if (!SYS.trip || !ids.length) return false;
  ids.forEach(function (id) {
    SYS.trip.orderIds.splice(SYS.trip.orderIds.indexOf(id), 1);
    SYS.orders[id].driver = 'B'; SYS.orders[id].removed = 'moved'; SYS.moved.push(id);
  });
  if (!SYS.trip.orderIds.length) endSysTrip('every order moved to another driver');   // Use Case 1.6
  pushView(silent);
  return true;
}
function opsCancel(id) {
  var o = SYS.orders[id]; if (!o || o.status === 'Delivered' || o.status === 'Cancelled') return false;
  if (o.status === 'Assigned' && orderOnTrip(id)) {                          // Use Case 1.7 Steps 6 and 7: an Assigned order leaves the trip; it does not move to Cancelled
    SYS.trip.orderIds.splice(SYS.trip.orderIds.indexOf(id), 1); o.removed = 'cancelled'; o.driver = 'X';
    if (!SYS.trip.orderIds.length) endSysTrip('every order was cancelled');
    pushView(false); return true;
  }
  o.status = 'Cancelled'; o.seq = ++SYS.seq; pushView(false); return true;
}
function custChange(id) {
  var o = SYS.orders[id]; if (!o) return false; o.addr = NEW_ADDR; o.loc0 = null; locate(o); pushView(false); return true;
}

/* ---------- Phone A: what the app holds, and how it is told ---------- */
function snapshot() {
  var tr = SYS.trip ? { id: SYS.trip.id, started: SYS.trip.started, orderIds: SYS.trip.orderIds.slice() } : null;
  var os = {};
  if (tr) tr.orderIds.forEach(function (id) { var o = SYS.orders[id]; os[id] = { awb: o.awb, id: o.id, type: o.type, pay: o.pay, cold: o.cold, amt: o.amt, addr: o.addr, loc: o.loc ? { lat: o.loc.lat, lng: o.loc.lng } : null, status: o.status, seq: o.seq }; });
  return { trip: tr, orders: os };
}
function applyKept(nv) {                                 // actions the app took and kept on the phone still show as taken
  if (!nv.trip) return;
  A.kept.forEach(function (k) {
    if (k.type === 'start') nv.trip.started = true;
    if (k.type === 'deliver' && nv.orders[k.orderId] && nv.orders[k.orderId].status === 'Pending for delivery') nv.orders[k.orderId].status = 'Delivered';
    if (k.type === 'scan' && nv.orders[k.orderId] && nv.orders[k.orderId].status === 'Assigned') nv.orders[k.orderId].status = 'Pending for delivery';
  });
}
function notIn(list) { return function (x) { return list.indexOf(x) < 0; }; }
function inWork(s) { return s === 'recipient' || s === 'camera' || s === 'review'; }   // the order screens (Terms)                        // CONCEPT: no order page
function setScreen(s) { if (A.screen === 'gps') A.gpsFrom = s; else A.screen = s; }
function dropWork() { A.photo = null; A.sheet = null; A.recipient = null; A.busy = ''; A.wait = null; A.os = null; A.ext = null; A.hist = null; A.histTrip = null; }

// quiet = take what the System holds without messages or screen changes
function syncView(quiet) {
  var old = A.v, nv = snapshot();
  applyKept(nv);
  A.v = nv; A.stale = false;
  if (quiet || !A.loggedIn) { render(); return; }
  var oT = old.trip, nT = nv.trip;
  if (!oT && nT) {                                       // Use Case 1.1 Step 3: the trip opens whichever screen the driver was on
    TRIP_TOP = 0; dropWork(); A.secShut = {}; A.gpsFrom = null; A.screen = 'trip'; render(); return;
  }
  if (oT && !nT) {                                       // Use Case 1.6 Step 3: the trip is gone, the home screen with a toast
    var hh = SYS.history[SYS.history.length - 1];
    dropWork(); A.secShut = {}; A.gpsFrom = null; A.screen = 'home'; render(); toast(hh && hh.how === 'every order was cancelled' ? MSG.tripCancelled : MSG.tripMoved); return;
  }
  if (!oT && !nT) { render(); return; }
  var removed = oT.orderIds.filter(notIn(nT.orderIds)), added = nT.orderIds.filter(notIn(oT.orderIds));
  var gone = removed.filter(function (id) { return SYS.orders[id] && SYS.orders[id].removed === 'cancelled'; });      // Use Case 1.7 Step 6: an Assigned order the Customer cancelled left the trip
  removed = removed.filter(function (id) { return gone.indexOf(id) < 0; });
  var cancelled = nT.orderIds.filter(function (id) { return old.orders[id] && old.orders[id].status !== 'Cancelled' && nv.orders[id].status === 'Cancelled'; });
  var msg = null;
  if (added.length) msg = MSG.added(added[0]);
  if (cancelled.length) msg = MSG.cancelled(cancelled[0]);
  if (gone.length) msg = MSG.cancelled(gone[0]);
  if (removed.length) msg = removed.length === 1 ? MSG.moved1(removed[0]) : MSG.movedN(removed.length);
  var cur = A.screen === 'gps' ? A.gpsFrom : A.screen;
  if (inWork(cur)) {
    if (removed.indexOf(A.orderId) >= 0) { A.photo = null; A.sheet = null; A.recipient = null; A.os = null; A.ext = null; setScreen('trip'); }            // Use Case 1.4
    else if (cancelled.indexOf(A.orderId) >= 0) { A.photo = null; A.sheet = null; A.recipient = null; A.os = null; setScreen('trip'); }                    // Use Cases 1.7 Step 3, 4.8: the trip screen; the card is under "Cancelled"
  }
  if (cur === 'scan' && !leftToScanIn(nv).length) setScreen('trip');                  // Use Case 9.6 Step 3: nothing left to scan, the trip screen
  render();
  if (msg) toast(msg);                                   // Use Cases 1.2, 1.3, 1.7: a toast
}

/* ---------- Phone: GPS, permissions, prompts ---------- */
function gpsOn() { return P.loc.granted && P.loc.on; }
function gated(s) { return s === 'trip' || s === 'scan' || s === 'recipient' || s === 'camera' || s === 'review'; }
function askLocation() {                                 // Use Case 5.2 Step 3: the permission first, then the phone's location
  if (!P.loc.granted) { if (P.loc.canPrompt) { A.os = { kind: 'loc' }; A.gpsNoPrompt = false; } else { A.os = null; A.gpsNoPrompt = true; } }
  else if (!P.loc.on) { if (P.loc.switchPrompt) { A.os = { kind: 'switch' }; A.gpsNoPrompt = false; } else { A.os = null; A.gpsNoPrompt = true; } }
}
function checkGps() {
  if (!A.loggedIn || P.bg) return;
  if (A.screen === 'gps') {
    if (gpsOn()) {                                       // Use Case 5.2 Step 5
      var f = A.gpsFrom || 'trip'; A.gpsFrom = null; A.os = null; A.gpsNoPrompt = false;
      if (f === 'recipient' || f === 'camera' || f === 'review') { A.photo = null; A.sheet = null; A.recipient = null; f = 'trip'; }               // Use Case 5.2 Step 5: the trip screen, the photograph dropped
      A.screen = A.v.trip ? f : 'home';
    }
    return;
  }
  if (gated(A.screen) && !gpsOn() && Date.now() >= A.gpsHold) {   // Use Case 5.2 Steps 1 and 2
    A.gpsFrom = A.screen; A.screen = 'gps'; A.gpsNoPrompt = false; A.busy = ''; A.wait = null; A.ext = null;
    askLocation();
  }
}
function openApp() {                                     // Use Case 5.5 Step 3: from the notification or the app icon
  P.bg = false;
  if (A.loggedIn && A.v.trip && !gpsOn()) { A.screen = 'trip'; A.gpsFrom = null; A.photo = null; A.os = null; }
  render();
}

/* ---------- Slider actions (the driver slides one to its end) ---------- */
function fail(msg) { render(); toast(msg); return false; }          // every message is a toast (Messages and limits)
function onSlide(kind) {
  if (A.busy) return false;
  if (kind === 'duty') { A.duty = A.duty === 'on' ? 'off' : 'on'; render(); return false; }
  if (kind === 'start') return slideStart();
  if (kind === 'end') return slideEnd();
  return false;
}
function openOnScreen() {                                // Use Case 2.7 Step 3: 'assigned', 'pending' or nothing, against the cards on the screen
  var T = A.v.trip; if (!T) return '';
  var s = T.orderIds.map(function (id) { return A.v.orders[id].status; });
  return s.indexOf('Assigned') >= 0 ? 'assigned' : s.indexOf('Pending for delivery') >= 0 ? 'pending' : '';
}
function pendingOnScreen() { return !!openOnScreen(); }
function slideStart() {                                  // Use Cases 2.1, 2.4, 2.5
  if (P.netOff) return fail(MSG.startNoNet);
  if (!gpsOn()) { A.gpsHold = Date.now() + 3000; return fail(MSG.startGps); }
  if (P.readFail) return fail(MSG.startPos);
  return send({ type: 'start', time: now(), pos: truthPos() });
}
function slideEnd() {                                    // Use Cases 2.2, 2.7
  var op = openOnScreen(); if (op) { render(); toast(op === 'assigned' ? MSG.endAssigned : MSG.endPending); return false; }          // Use Cases 2, 2.7: the slider is shown disabled; a slide shows a toast and nothing is sent
  if (P.netOff) return fail(MSG.endNoNet);
  if (P.readFail) return fail(MSG.endPos);                // Use Case 2.7: the phone cannot read its position
  A.endAct = { type: 'end', time: now(), pos: truthPos() };   // the end goes with the time and the position read at the slide
  A.busy = 'end';
  A.wait = { act: A.kept.length ? A.kept[0] : A.endAct, t0: Date.now(), s0: now(), endFlow: true };
  render(); return true;
}
function tryDeliver() {                                  // Use Cases 4.1, 4.5: selecting a Pending for delivery drop's card opens the recipient sheet at once
  if (P.netOff) return fail(MSG.delNoNet);
  A.photo = null; A.camOff = false; A.recipient = null; A.sheet = { pill: null, note: '' }; A.screen = 'recipient'; render(); return false;
}
function pickPill(v) { if (A.sheet && RCP.indexOf(v) >= 0) { A.sheet.pill = v; render(); } }
function sheetGo() {                                     // Use Case 4.1 Steps 4 and 5: "Continue" opens the camera
  if (!A.sheet || !A.sheet.pill) return;
  A.recipient = { who: A.sheet.pill, note: A.sheet.note.trim() };
  if (!P.cam.granted) {
    if (P.cam.canPrompt) { A.os = { kind: 'cam' }; render(); return; }                // Use Case 4.4 Step 2: the phone's prompt
    return void openCamScreen(true);                                                  // Step 5: no prompt, the state "Camera is off" at once
  }
  openCamScreen(!!P.cam.fault);                                                       // Step 5: the camera does not open: the state "Camera is off"
}
function sheetClose() { A.sheet = null; A.recipient = null; A.photo = null; A.screen = 'trip'; render(); }   // Use Case 4.3: the close icon, a tap outside, a swipe down
function openCamScreen(off) { A.photo = null; A.sheet = null; A.camOff = off; A.screen = 'camera'; render(); return false; }
function turnOnCamera() {                                // Use Case 4.4 Step 6: "Turn on camera"
  if (A.screen === 'scan') {                             // Use Case 9.3 Step 5
    if (!P.cam.granted) { if (P.cam.canPrompt) { A.os = { kind: 'cam', scan: true }; render(); return; } A.ext = 'settings'; render(); return; }
    A.scanOff = !!P.cam.fault; render(); return;
  }
  if (!P.cam.granted) {
    if (P.cam.canPrompt) { A.os = { kind: 'cam' }; render(); return; }
    A.ext = 'settings'; render(); return;                // the phone shows no prompt: the phone's settings for the app
  }
  A.camOff = !!P.cam.fault; render();
}
function pickPhoto() { A.ext = null; A.photo = { n: ++A.photoN, t: now(), src: 'gallery' }; A.screen = 'review'; render(); }   // Use Case 4.10 Steps 2 and 3
function shutter() { A.photo = { n: ++A.photoN, t: now(), src: 'camera' }; A.screen = 'review'; render(); }
function onConfirm() {                                   // Use Cases 4.1 Steps 6 to 8, 4.5 Step 3, 4.6, 4.7
  if (A.busy) return;
  if (P.netOff) return void fail(MSG.delNoNet);
  if (P.readFail) return void fail(MSG.delTry);
  send({ type: 'deliver', orderId: A.orderId, time: now(), pos: truthPos(), who: A.recipient ? A.recipient.who : null, note: A.recipient ? A.recipient.note : '' });   // Use Case 4.1 Step 9
}

/* ---------- Sending, keeping, sending again ---------- */
function send(act) {
  if (A.kept.length) { keep(act); return false; }        // behind an action that is still on the phone: in order, shown as taken
  A.busy = act.type; A.wait = { act: act, t0: Date.now(), s0: now() };
  render(); return true;
}
function keep(act) {                                     // Terms, "When the System does not respond": a kept action
  if (act.type === 'start' && A.v.trip) A.v.trip.started = true;
  if (act.type === 'deliver') {
    var o = A.v.orders[act.orderId]; if (o) { o.status = 'Delivered'; o.seq = ++SYS.seq; }
    A.screen = 'trip'; A.photo = null; A.recipient = null;
  }
  if (act.type === 'scan') { var so = A.v.orders[act.orderId]; if (so) so.status = 'Pending for delivery'; if (A.screen === 'scan' && !leftToScan().length) A.screen = 'trip'; }   // Use Case 9.5 Step 3: the order moves on the phone
  A.kept.push(act); render();
  if (act.type === 'deliver') startSplash('deliver', { id: act.orderId });             // Use Case 4.7: the same splash as in 4.1
}
function noAnswer(act) {
  if (act.type === 'end') return void fail(MSG.endNoResp);          // Use Case 2.7: "End Trip" is never kept
  keep(act);
}
function answer(act, res) {
  if (res.err) return void refused(act, res.err, false);
  if (act.type === 'start') { syncView(true); }
  else if (act.type === 'deliver') { A.photo = null; A.recipient = null; A.screen = 'trip'; syncView(true); startSplash('deliver', { id: act.orderId }); }   // Use Case 4.1 Step 9: the splash, no toast
  else if (act.type === 'scan') { syncView(true); if (A.screen === 'scan' && !leftToScan().length) { A.screen = 'trip'; render(); } }   // Use Case 9.1 Steps 5 to 7: the row leaves; after the last scan the trip screen
  else if (act.type === 'end') { dropWork(); A.secShut = {}; A.screen = 'home'; syncView(true); startSplash('end'); }   // Use Case 2.2 Step 4
}
function refused(act, err, wasKept) {
  if (wasKept) {                                         // a kept action the System refuses is dropped; the app shows what the System holds
    A.kept = A.kept.filter(function (k) { return k !== act; });
    if (err === 'already') { syncView(true); return; }
    if (err === 'delivered') { syncView(true); toast(MSG.delAlready); return; }
    syncView(false); return;
  }
  if (act.type === 'scan') {                             // Use Cases 9.5 Step 4, 1.3, 1.7: the System refuses a scan
    syncView(true); if (A.screen === 'scan' && !leftToScan().length) A.screen = 'trip'; render();
    toast(err === 'cancelled' ? MSG.cancelled(act.orderId) : err === 'scanned' ? MSG.scanAlready(act.orderId) : MSG.moved1(act.orderId)); return;
  }
  if (err === 'already') { syncView(true); toast(MSG.startedAlready); return; }          // Use Case 2.8
  if (err === 'assigned') { A.screen = 'trip'; syncView(true); toast(act.type === 'end' ? MSG.endAssigned : MSG.startAssigned); return; }   // Use Cases 2.4, 2.7
  if (err === 'delivered') { A.photo = null; A.screen = 'trip'; syncView(true); toast(MSG.delAlready); return; }   // Use Case 4.9
  if (err === 'moved') { A.photo = null; A.os = null; A.screen = 'trip'; syncView(true); toast(MSG.moved1(act.orderId)); return; }          // Use Case 1.5
  if (err === 'cancelled') { A.photo = null; A.screen = 'trip'; A.orderId = act.orderId; syncView(true); toast(MSG.cancelled(act.orderId)); return; }   // Use Case 1.7 Step 4: the trip screen, the card under "Cancelled"
  if (err === 'pending') { A.screen = 'trip'; syncView(true); toast(MSG.endPending); return; }       // Use Case 2.7 Step 3: the same toast
  syncView(true);
}
function tickWait() {
  var w = A.wait; if (!w) return;
  if (SYS.silent) {
    if (now() - w.s0 >= CFG.NOANSWER_MS) { A.wait = null; A.busy = ''; if (w.act.type === 'hist') { fail(MSG.histNoResp); } else if (w.endFlow) { fail(MSG.endNoResp); } else noAnswer(w.act); }
  } else if (Date.now() - w.t0 >= CFG.LATENCY) {
    A.wait = null;
    if (w.act.type === 'hist') { A.busy = ''; finishHist(w.act); return; }
    var res = srv(w.act);
    if (w.endFlow && w.act.type !== 'end') {             // Use Case 2.7 Step 4: the kept actions go first, then the end
      A.kept = A.kept.filter(function (k) { return k !== w.act; });
      if (res.err) { refused(w.act, res.err, false); syncView(true); }
      var nx = A.kept[0] || A.endAct || { type: 'end', time: now(), pos: truthPos() };
      A.wait = { act: nx, t0: Date.now(), s0: now(), endFlow: true };
      render(); return;
    }
    A.busy = '';
    answer(w.act, res);
  }
}
function tickFlush() {
  if (A.wait) return;
  var f = A.flushing;
  if (!f) { if (A.kept.length && !P.netOff && !SYS.silent) A.flushing = { act: A.kept[0], t0: Date.now() }; return; }
  if (P.netOff || SYS.silent) { A.flushing = null; return; }
  if (Date.now() - f.t0 >= CFG.LATENCY) {
    A.flushing = null;
    var res = srv(f.act);
    if (res.err) refused(f.act, res.err, true);
    else { A.kept = A.kept.filter(function (k) { return k !== f.act; }); if (!A.kept.length) syncView(true); else render(); }
  }
}

/* ---------- Screens ---------- */
function swipeHTML(kind) {
  var map = { duty: A.duty === 'on' ? ['Go Off Duty', 'off'] : ['Go On Duty', 'go'], start: ['Start Trip', 'go'], end: ['End Trip', 'off'], deliver: ['Order Delivered', 'go'] };
  var label = map[kind][0], style = map[kind][1], busy = A.busy === kind && (kind === 'start' || kind === 'end');
  var dis = kind === 'end' && !busy && !!openOnScreen();   // PRD v51, Use Case 2: End Trip is disabled while an order is Assigned or Pending for delivery
  return '<div class="tm-swipe tm-swipe--' + style + (dis ? ' tm-swipe--disabled' : '') + '" data-slider="' + kind + '"' + (dis ? ' data-disabled="1"' : '') + '>' +
    '<div class="tm-swipe__track" id="swTrack"><div class="tm-swipe__fill" id="swFill"></div>' +
      '<span class="tm-swipe__label" id="swLabel">' + label + '</span>' +
      (busy ? '' : '<span class="tm-swipe__hint" id="swHint" aria-hidden="true"><span class="tm-icon h1" data-icon="chevron-right"></span><span class="tm-icon h2" data-icon="chevron-right"></span><span class="tm-icon" data-icon="chevron-right"></span></span>') +
      '<button type="button" class="tm-swipe__thumb" id="swThumb" aria-label="' + label + (dis ? ', disabled. Swipe right, or press Enter, to see why.' : '. Swipe right to confirm, or press Enter.') + '"' + (busy ? ' aria-busy="true" disabled' : '') + (dis ? ' aria-disabled="true"' : '') + '>' +
        (busy ? '<span class="tm-spinner"></span>' : icon('arrow-right')) + '</button>' +
    '</div></div>';
}
function lockup() { return '<div class="lockup"><img src="' + LOGO + '" width="130" height="31" alt="Truemeds"><span class="lockup__sep" aria-hidden="true"></span><span class="lockup__name">Rider App</span></div>'; }
function homeHTML() {
  var b = A.busy === 'hist', on = A.duty === 'on';
  return '<section class="scr scr--grey" aria-label="Home"><header class="home-head">' + lockup() + '<button type="button" class="tm-btn tm-btn--quiet" data-act="logout">Log out</button></header>' +
    '<div class="scr__body scr__body--home"><button type="button" class="tm-card tm-item histcard" data-act="hist"' + (b ? ' disabled aria-busy="true"' : '') + '>' + tileBrand('history') +
    '<span class="tm-item__main"><span class="tm-item__title">Trip History</span>' + (A.homeLine ? '<span class="tm-item__sub">' + esc(A.homeLine) + '</span>' : '') + '</span>' + (b ? '<span class="tm-spinner--brand" aria-hidden="true"></span>' : chev()) + '</button>' +
    '<div class="ft--wait" id="homeWait"><span class="ft__art">' + SVG_BIKE + '</span><p class="tm-text-body-lg-strong">' + (on ? 'No trip right now' : 'You\'re off duty') + '</p><p class="tm-text-body-md ft__sub">' + (on ? 'Your next trip opens here by itself.' : 'Go on duty to get trips.') + '</p></div></div>' +
    '<div class="tm-actionbar" id="bar">' + swipeHTML('duty') + '</div></section>';
}
function loggedOutHTML() {
  return '<section class="scr" aria-label="Logged out"><div class="welcome__logo"><div class="lockup lockup--lg"><img src="' + LOGO + '" width="130" height="31" alt="Truemeds"><span class="lockup__sep" aria-hidden="true"></span><span class="lockup__name lockup__name--lg">Rider App</span></div></div>' +
    '<div class="welcome__foot"><button type="button" class="tm-btn tm-btn--primary tm-btn--lg tm-btn--block" data-act="login">Log in</button></div></section>';
}
function fmtDate(ts) { var d = new Date(ts); return d.getDate() + ' ' + MONTHS[d.getMonth()] + ' ' + d.getFullYear(); }
function appHeader() { return '<header class="home-head">' + lockup() + '</header>'; }     // the home screen's header, without Log out
function titleRow(title, act, label) {                   // the screen's title, below the header (not part of it), with a back arrow where there is a screen to go back to
  return '<div class="tm-title-row">' + (act ? '<button type="button" class="tm-btn tm-btn--quiet tm-btn--icon" data-act="' + act + '" aria-label="' + label + '"' + (A.busy ? ' disabled' : '') + '>' + icon('arrow-left') + '</button>' : '') +
    '<h1 class="tm-title-row__title">' + esc(title) + '</h1></div>';
}
function histHeader(title, act, label) { return appHeader() + titleRow(title, act, label); }
function tileBrand(name) { return '<span class="tm-tile tile--brand" aria-hidden="true">' + icon(name) + '</span>'; }   // [PROPOSED] a brand tile
function readHome() {                                    // Use Cases 7, 7.6: the home screen reads the last trip each time it shows
  if (P.netOff || SYS.silent) { A.homeLine = null; return; }                       // the read fails: the line is left out, no message
  var shown = SYS.history.filter(function (h) { return h.started; }).sort(function (a, b) { return b.startedAt - a.startedAt; });
  A.homeLine = shown.length ? 'Last trip: ' + fmtDate(shown[0].startedAt) : 'No trips yet';
}
function tile(name) { return '<span class="tm-tile" aria-hidden="true">' + icon(name) + '</span>'; }
function globeTile() { return '<span class="hist__globe" aria-hidden="true"><img src="' + GLOBE + '" alt="" width="40" height="40"></span>'; }
function chev() { return '<span class="tm-icon tm-item__chev" data-icon="chevron-right" aria-hidden="true"></span>'; }
function histHTML() {
  var list = A.hist || [];
  var rows = list.map(function (h) {
    return '<button type="button" class="tm-card tm-item" data-act="histtrip" data-id="' + h.id + '"' + (A.busy ? ' disabled' : '') + '>' + globeTile() +
      '<span class="tm-item__main"><span class="tm-item__title">Trip #' + h.id + '</span><span class="tm-item__sub">' + fmtDate(h.startedAt) + '</span></span>' + chev() + '</button>';
  }).join('');
  return '<section class="scr scr--grey" aria-label="Trip History">' + histHeader('Trip History', 'histback', 'Back to the home screen') +
    '<div class="scr__body scr__body--list">' + (list.length ? '<div class="tm-card-list">' + rows + '</div>' : '<p class="hist__empty tm-text-body-lg tm-muted">' + MSG.histEmpty + '</p>') + '</div></section>';
}
function histOrderHTML(o) { return roCardHTML(o); }
function histTripHTML() {
  var h = A.histTrip;
  var body = h.orders.length ? '<div class="tm-card-list">' + h.orders.map(histOrderHTML).join('') + '</div>'
    : '<div class="tm-notice tm-notice--neutral" role="note">' + icon('info-circle') + '<span>' + MSG.histMoved + '</span></div>';   // Use Case 7.2: no order, so say why
  return '<section class="scr scr--grey" aria-label="Trip">' + histHeader('Trip #' + h.id, 'histtripback', 'Back to the trip history') +
    '<div class="scr__body scr__body--list">' + body + '</div></section>';
}
function byscan(a, b) { var ids = A.v.trip.orderIds; return ids.indexOf(a) - ids.indexOf(b); }   // Use Case 1: scan sequence, fixed when the order joins the trip
function tg(label, tone, ico) { return '<span class="tm-tag tm-tag--md' + (tone ? ' tm-tag--' + tone : ' tm-tag--outline') + '">' + (ico ? icon(ico) : '') + label + '</span>'; }
function orderTags(o, status) {                          // all the tags of an order together under its ID. Filled, with an icon: what changes what the driver does at the door
  var ex = '', usual = '';                               // (Pickup, Cold, COD). Outline, no icon: the usual case (Drop, Prepaid). The exceptions come first.
  if (o.type === 'Pickup') ex += tg('Pickup', 'dark', 'download'); else usual += tg('Drop');
  if (o.cold) ex += tg('Cold', 'info', 'snowflake');
  if (o.pay === 'COD') ex += tg('COD', 'warning', 'currency-rupee'); else usual += tg('Prepaid');
  return (status ? statusTag(status) : '') + ex + usual;
}
/* ---------- The order card (CONCEPT). [PROPOSED] glyphs, tinted address block and direction tiles: see the proposal. ---------- */
var GLYPH = {
  'navigation': '<path d="M3 11l18 -8l-8 18l-2 -8l-8 -2"/>'
};
function gi(n) { return '<span class="tm-icon" aria-hidden="true"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' + GLYPH[n] + '</svg></span>'; }
function pillsOf(o) {                                    // PRD v32: every order has a type tag and a payment mode tag, filled, with an icon; Cold only when flagged
  return (o.type === 'Pickup' ? tg('Pickup', 'dark', 'download') : tg('Drop', 'dark', 'home')) +
    (o.pay === 'COD' ? tg('COD', 'warning', 'currency-rupee') : tg('Prepaid', 'warning', 'circle-check')) +
    (o.cold ? tg('Cold', 'info', 'snowflake') : '');
}
/* [PROPOSED] a solid location pin: a round head with a hole and a point, drawn on the 24 grid. The icon set is outline only and has none. */
function gp() { return '<span class="tm-icon" data-glyph="pin" aria-hidden="true"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" stroke="none" aria-hidden="true"><path fill-rule="evenodd" d="M12 20.9L6.67 14.64A7 7 0 1 1 17.33 14.64Z M12 7.2a2.9 2.9 0 1 0 0 5.8a2.9 2.9 0 1 0 0 -5.8Z"/></svg></span>'; }
function dirTile(o) {                                    // a circle with a solid location pin, red on a drop and green on a pickup; nothing else on it
  var pick = o.type === 'Pickup';
  return '<span class="cx-dir ' + (pick ? 'cx-dir--pick' : 'cx-dir--drop') + '" role="img" aria-label="' + (pick ? 'Pickup' : 'Drop') + '">' + gp() + '</span>';
}
/* The order card of the "Rider Orders" artifact: PRD-free experiment. The pin with an arrow (red drop, green pickup, a snowflake badge when cold), "Order #id" with a line "Drop \u2022 Cold \u2022 Prepaid", the amount and, on a card that opens, a chevron; a grey box with the label "Address", the address and a round navigate button; "Call Customer" in the right half. */
function pinSVG(pick) {
  return '<svg viewBox="0 0 96 92" aria-hidden="true"><ellipse class="rc__shadow" cx="48" cy="84" rx="26" ry="2.5"/><path class="rc__body" d="M48 80C46 77 18 58 18 36a30 30 0 0 1 60 0C78 58 50 77 48 80z"/>' +
    '<path class="rc__arrow" d="' + (pick ? 'M48 50V28M38 36l10-10 10 10' : 'M48 26v22M38 40l10 10 10-10') + '" fill="none" stroke-width="6.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';
}
function refPin(o) {
  var pick = o.type === 'Pickup';
  return '<span class="rc__pin ' + (pick ? 'rc__pin--pick' : 'rc__pin--drop') + '" role="img" aria-label="' + (pick ? 'Pickup' : 'Drop') + (o.cold ? ', keep cold' : '') + '">' + pinSVG(pick) + (o.cold ? '<span class="rc__cold">' + icon('snowflake') + '</span>' : '') + '</span>';
}
var SUBSEP = ' \u2022 ';                                  // the separator of the line under the order: a bullet, "Drop \u2022 Cold \u2022 COD"
function refSub(o, status) { var p = status ? [status] : []; p.push(o.type); if (o.cold) p.push('Cold'); p.push(o.pay === 'COD' ? 'COD' : 'Prepaid'); return p.join(SUBSEP); }
function cardHTML(id) {
  var o = A.v.orders[id], st = o.status;
  var done = st === 'Assigned' || st === 'Delivered' || st === 'Cancelled' || st === 'Rescheduled';
  var canOpen = st === 'Pending for delivery' && o.type === 'Drop';
  var copied = A.copied === id, route, acts = '', started = !!(A.v.trip && A.v.trip.started);
  if (done || !started) route = '<p class="cx-addr__text">' + esc(o.addr) + '</p>';      // before the start the card has no Navigate, no Call Customer and no copy: the address is text (they come with the start)
  else {
    var i = o.addr.lastIndexOf(' '), tx = '<p class="cx-addr__text">' + esc(i < 0 ? '' : o.addr.slice(0, i) + ' ') + '<span class="cx-nw">' + esc(o.addr.slice(i + 1)) + '<span class="cx-copy-inline' + (copied ? ' cx-copied' : '') + '" aria-hidden="true">' + icon(copied ? 'check' : 'copy') + '</span></span></p>';
    route = '<div class="rc__row"><button type="button" class="cx-addrbtn' + (copied ? ' cx-copied' : '') + '" data-act="copy" data-id="' + id + '" aria-label="' + (copied ? 'Address copied' : 'Copy the address') + '">' + tx + '</button>' +
      '<button type="button" class="tm-btn tm-btn--icon rc__nav" data-act="nav" data-id="' + id + '" aria-label="Navigate to the address">' + gi('navigation') + '</button></div>';
    acts = '<div class="cx-acts"><button type="button" class="tm-btn tm-btn--primary cx-act" data-act="call" data-id="' + id + '">' + icon('phone-call') + 'Call Customer</button></div>';   // the left half stays free for later initiatives
  }
  return '<article class="tm-card cx-card rc' + (done ? ' cx-card--done' : '') + '" aria-label="Order #' + id + '"' + (canOpen ? ' data-open="' + id + '"' : '') + '>' +
    (canOpen ? '<button type="button" class="cx-open" data-act="open" data-id="' + id + '" aria-label="Order #' + id + '. Deliver it: opens the camera"></button>' : '') +
    '<div class="rc__head">' + refPin(o) + '<div class="rc__main"><p class="cx-title">Order #' + id + '</p><p class="rc__sub">' + esc(refSub(o)) + '</p></div>' +
      '<div class="cx-amt"><span>' + fmtRs(o.amt) + '</span></div>' + (canOpen ? '<span class="rc__chev" aria-hidden="true">' + icon('chevron-right') + '</span>' : '') + '</div>' +
    '<div class="rc__route"><p class="rc__label">Address</p>' + route + '</div>' + acts + '</article>';
}
function secIsOpen(st) { return !A.secShut[st]; }       // Use Case 1: every section is open; the driver may close "Rescheduled", "Cancelled" and "Delivered", and it stays closed until the trip ends
function toggleSec(st) { A.secShut[st] = secIsOpen(st); render(); }
function firstView() {                                    // the cards in the first view of the trip screen, measured from the DOM at the top of the list: whole cards and the sum of what shows
  var s = $('#screen'), body = s && s.querySelector('.scr__body'), bar = s && s.querySelector('#bar');
  if (!body || A.screen !== 'trip' || !A.v.trip) return null;
  var br = body.getBoundingClientRect(), lim = (bar ? Math.min(br.bottom, bar.getBoundingClientRect().top) : br.bottom) - br.top, st = body.scrollTop, sum = 0, whole = 0;
  [].forEach.call(body.querySelectorAll('.cx-card'), function (c) {
    var r = c.getBoundingClientRect(), top = r.top - br.top + st, vis = Math.max(0, Math.min(top + r.height, lim) - Math.max(top, 0)) / r.height;
    sum += vis; if (vis > 0.999) whole++;
  });
  return { n: Math.round(sum * 10) / 10, whole: whole };
}
function roCardHTML(o) {                                 // Use Case 7: an order's card in a trip, in the same card: the status first in its line; no button, no chevron, nothing opens
  return '<article class="tm-card cx-card rc cx-card--done" aria-label="Order #' + o.id + '">' +
    '<div class="rc__head">' + refPin(o) + '<div class="rc__main"><p class="cx-title">Order #' + o.id + '</p><p class="rc__sub">' + esc(refSub(o, o.status)) + '</p></div><div class="cx-amt"><span>' + fmtRs(o.amt) + '</span></div></div>' +
    '<div class="rc__route"><p class="rc__label">Address</p><p class="cx-addr__text">' + esc(o.addr) + '</p></div></article>';
}
function tripHTML() {
  var T = A.v.trip;
  var secs = SECTIONS.map(function (st) {
    var ids = T.orderIds.filter(function (id) { return A.v.orders[id].status === st; }).sort(byscan);
    if (!ids.length) return '';
    var head = (st === 'Assigned' && T.started)          // Use Cases 1, 9.8: on a started trip the heading "Assigned" has the button "Scan orders"
      ? '<div class="sect__head"><h2 class="tm-section-title">' + st + ' (' + ids.length + ')</h2><button type="button" class="tm-btn tm-btn--secondary tm-btn--sm" data-act="scanopen">Scan orders</button></div>'
      : '<h2 class="tm-section-title">' + st + ' (' + ids.length + ')</h2>';
    if (!(st === 'Assigned' || st === 'Pending for delivery')) {   // a heading that folds, with a chevron
      var op = secIsOpen(st);
      return '<section class="sect sect--fold"><h2 class="tm-section-title sec-h"><button type="button" class="sec-toggle" data-act="sectoggle" data-v="' + st + '" aria-expanded="' + op + '"><span class="t">' + st + ' (' + ids.length + ')</span>' + icon(op ? 'chevron-up' : 'chevron-down') + '</button></h2>' +
        (op ? '<div class="tm-card-list">' + ids.map(cardHTML).join('') + '</div>' : '') + '</section>';
    }
    return '<section class="sect">' + head + '<div class="tm-card-list">' + ids.map(cardHTML).join('') + '</div></section>';
  }).join('');
  var top = '<header class="home-head home-head--trip">' + lockup() + '<div class="trip-id">Trip #' + T.id + '</div></header>';      // PRD v50, Use Case 1: one header row
  return '<section class="scr scr--grey' + (T.started ? ' scr--float' : '') + '" aria-label="Trip">' + top +      // End Trip floats over the list; Start Trip (and Scan orders) are in a footer bar, as Go On Duty is

    '<div class="scr__body scr__body--list">' + secs + '</div>' +
    '<div class="tm-actionbar" id="bar">' + (!T.started && leftToScan().length ? '<button type="button" class="tm-btn tm-btn--primary tm-btn--lg" data-act="scanopen">Scan orders</button>' : swipeHTML(T.started ? 'end' : 'start')) + '</div></section>';
}
function statusTag(s) {
  var k = s === 'Pending for delivery' ? 'warning' : s === 'Delivered' ? 'success' : s === 'Cancelled' ? 'critical' : 'info';
  return '<span class="tm-tag tm-tag--md tm-tag--' + k + '">' + s + '</span>';
}
function fmtRs(n) { return '\u20b9' + n.toLocaleString('en-IN'); }
function camHeader(title, withWho) {                              // PRD v31, Use Case 4: a back arrow, the title and the order ID under it
  return '<div class="cam__head"><button type="button" class="tm-btn tm-btn--on-dark tm-btn--icon" data-act="camclose" aria-label="Back, without confirming">' + icon('chevron-left') + '</button>' +
    '<div class="cam__titles"><div class="cam__title">' + esc(title) + '</div><div class="cam__sub">Order #' + A.orderId + (withWho && A.recipient ? ' \u00b7 ' + esc(A.recipient.who) : '') + '</div></div></div>';
}
function sheetHTML() {                                   // PRD v46, Use Case 4: the recipient sheet (the design system's bottom sheet, six pills, one optional note)
  var S = A.sheet || { pill: null, note: '' };
  var pills = RCP.map(function (p) { return '<button type="button" class="tm-chip tm-chip--lg" data-act="pill" data-v="' + p + '" aria-pressed="' + (S.pill === p) + '">' + p + '</button>'; }).join('');
  return '<div class="tm-overlay" data-act="sheetclose"></div><div class="tm-sheet" role="dialog" aria-modal="true" aria-labelledby="rcpT">' +
    '<div class="tm-sheet__header"><h3 class="tm-sheet__title" id="rcpT">' + MSG.rcpTitle + '</h3><button type="button" class="tm-btn tm-btn--quiet tm-btn--icon tm-sheet__close" data-act="sheetclose" aria-label="Close">' + icon('x') + '</button></div>' +
    '<div class="tm-sheet__body"><div class="tm-chip-group" role="group" aria-label="' + MSG.rcpTitle + '">' + pills + '</div>' +
    '<div class="tm-field"><label class="tm-field__label" for="rcpNote">Note (optional)</label><div class="tm-field__control"><textarea id="rcpNote" rows="2" maxlength="60" placeholder="Name, or where you left it">' + esc(S.note) + '</textarea></div></div></div>' +
    '<div class="tm-sheet__actions"><button type="button" class="tm-btn tm-btn--primary tm-btn--lg" data-act="sheetgo"' + (S.pill ? '' : ' disabled') + '>Continue</button></div></div>';
}
function cameraHTML() {
  var body = A.camOff
    ? '<div class="off" role="group" aria-label="' + MSG.camOffTitle + '"><span class="tm-icon" data-icon="info-circle" aria-hidden="true"></span><p class="tm-text-body-lg-strong">' + MSG.camOffTitle + '</p><p class="off__line tm-text-body-md">' + MSG.camOffLine + '</p>' +
      '<div class="off__btns"><button type="button" class="tm-btn tm-btn--primary tm-btn--lg" data-act="gallery">' + SVG_PHOTO + 'Choose from gallery</button><button type="button" class="tm-btn tm-btn--secondary tm-btn--lg" data-act="camon">Turn on camera</button></div></div>'
    : '<div class="cam__view"><div class="cam__frame" aria-hidden="true"><i></i><i></i><i></i><i></i></div><p class="cam__line">' + MSG.camLine + '</p><p class="cam__stand">Camera preview</p></div>' +
      '<div class="cam__bar cam__bar--3"><button type="button" class="gal" data-act="gallery" aria-label="Gallery"><span class="gal__disc">' + SVG_PHOTO + '</span><span class="tm-text-body-sm">Gallery</span></button><button type="button" class="shutter" data-act="shutter" aria-label="Take photo"></button><span class="gal__spacer" aria-hidden="true"></span></div>';
  return '<section class="scr cam" aria-label="Camera">' + camHeader(MSG.camTitle, true) + body + '</section>';
}
/* ---------- The scan screen (PRD v47, Use Case 9) ---------- */
function leftToScanIn(v) { return v.trip ? v.trip.orderIds.filter(function (id) { return v.orders[id].status === 'Assigned'; }) : []; }
function leftToScan() { return leftToScanIn(A.v); }
function dropsOnTrip() { var T = A.v.trip; return T ? T.orderIds.filter(function (id) { return A.v.orders[id].type === 'Drop'; }) : []; }
function scanHTML() {
  var T = A.v.trip, left = leftToScan(), all = dropsOnTrip(), b = !!A.busy;
  var head = '<div class="cam__head"><button type="button" class="tm-btn tm-btn--on-dark tm-btn--icon" data-act="scanclose" aria-label="Back to the trip screen">' + icon('chevron-left') + '</button>' +
    '<div class="cam__titles"><div class="cam__title">Scan orders</div><div class="cam__sub">Trip #' + T.id + '</div></div></div>';
  var rows = left.map(function (id) { var o = A.v.orders[id]; return '<li class="scan__row"><span class="scan__id">Order #' + id + '</span></li>'; }).join('');
  var view;
  if (A.scanOff) view = '<div class="off" role="group" aria-label="' + MSG.camOffTitle + '"><span class="tm-icon" data-icon="info-circle" aria-hidden="true"></span><p class="tm-text-body-lg-strong">' + MSG.camOffTitle + '</p><p class="off__line tm-text-body-md">' + MSG.scanOffLine + '</p>' +
    '<div class="off__btns"><button type="button" class="tm-btn tm-btn--secondary tm-btn--lg" data-act="camon">Turn on camera</button></div></div>';
  else {
    var chips = left.slice(0, 3).map(function (id) { return [id, '#' + id]; });                                   // [stand-in] the parcels in the driver's bag, and the wrong ones
    if (left.length) chips.push([A.v.orders[left[0]].awb, 'AWB of #' + left[0]]);
    var done = T.orderIds.filter(function (id) { return A.v.orders[id].type === 'Drop' && A.v.orders[id].status !== 'Assigned'; })[0]; if (done) chips.push([done, 'Scanned #' + done]);
    var gone = Object.keys(SYS.orders).filter(function (id) { return SYS.orders[id].removed; })[0]; if (gone) chips.push([gone, 'Left the trip #' + gone]);
    chips.push(['10248199', 'Another trip #10248199']);
    view = '<div class="scan__view"><div class="scan__frame" aria-hidden="true"><i></i><i></i><i></i><i></i><b></b></div><p class="scan__line">' + MSG.scanLine + '</p>' +
      '<div class="scan__bag"><p class="scan__stand">Hold a parcel up to the camera (stand-in)</p><div class="tm-chip-group">' +
      chips.map(function (c) { return '<button type="button" class="tm-chip" data-act="scancode" data-v="' + c[0] + '"' + (b ? ' disabled' : '') + '>' + esc(c[1]) + '</button>'; }).join('') + '</div></div></div>';
  }
  return '<section class="scr scan" aria-label="Scan orders">' + head + view +
    '<div class="scan__panel"><p class="scan__count tm-text-body-lg-strong">' + (all.length - left.length) + ' of ' + all.length + ' scanned</p><p class="scan__head tm-text-body-sm-strong">Left to scan</p><ul class="scan__list">' + rows + '</ul></div></section>';
}
function openScan() {                                    // Use Cases 9.1 Step 2, 9.3: "Scan orders"
  if (!A.v.trip || !leftToScan().length) return;
  A.scanOff = false;
  if (!P.cam.granted) { if (P.cam.canPrompt) { A.os = { kind: 'cam', scan: true }; render(); return; } A.scanOff = true; }    // 9.3 Step 2: the phone's prompt; Step 4: no prompt, "Camera is off"
  else if (P.cam.fault) A.scanOff = true;
  A.screen = 'scan'; render();
}
function scanClose() { A.screen = 'trip'; render(); }    // Use Case 9.4: nothing is lost, each scan was saved when it was made
function scanCode(code) {                                // Use Cases 9.1 Steps 3 and 4, 9.2, 9.5
  if (A.busy || A.screen !== 'scan' || A.scanOff) return;
  var T = A.v.trip; if (!T) return;
  var hit = null, awb = null;
  T.orderIds.forEach(function (id) { var o = A.v.orders[id]; if (o.id === code) hit = o; if (o.awb === code) awb = o; });
  if (awb && !hit) { toast(MSG.scanAwb); return; }
  if (!hit) {                                            // 9.2 Step 3: the code goes to the System as an event, with the time and the position; it changes nothing
    toast(MSG.scanNot(code)); if (!P.netOff && !SYS.silent) SYS.events.push({ code: code, time: now(), pos: P.readFail ? null : truthPos() }); return;
  }
  if (hit.status !== 'Assigned') { toast(MSG.scanAlready(code)); return; }
  if (P.netOff) { toast(MSG.scanNoNet); return; }        // 9.5 Step 2
  send({ type: 'scan', orderId: code, time: now(), pos: P.readFail ? null : truthPos() });     // 9.1 Step 4: a phone that cannot read its position does not stop the scan
}
function reviewHTML() {
  var b = A.busy === 'deliver';
  return '<section class="scr cam cam--review" aria-label="Review the photograph">' + camHeader(MSG.reviewTitle) +
    (A.photo.src === 'gallery' ? '<div class="rev__tag"><span class="tm-tag tm-tag--md tm-tag--info">' + SVG_PHOTO + 'From gallery</span></div>' : '') +
    '<div class="photo" role="img" aria-label="The photograph (stand-in)">' + icon('package') + '<span class="tm-text-body-lg-strong">Photograph</span><span class="tm-text-body-sm">Taken ' + hms(A.photo.t) + ' (stand-in)</span></div>' +
    '<div class="tm-actionbar" id="bar"><button type="button" class="tm-btn tm-btn--primary tm-btn--lg' + (b ? ' tm-btn--busy' : '') + '" data-act="confirm"' + (b ? ' disabled aria-busy="true"><span class="tm-spinner"></span>Confirming…' : '>Confirm') + '</button>' +
    '<button type="button" class="tm-btn tm-btn--secondary tm-btn--lg" data-act="retake"' + (b ? ' disabled' : '') + '>Retake</button></div></section>';
}
function gpsHTML() {
  var set = A.gpsNoPrompt;
  return '<section class="scr" aria-label="GPS"><div class="tm-state"><span class="tm-tile tm-tile--lg tm-tile--warning">' + icon('map-pin') + '</span><h1 class="tm-state__title tm-text-title-lg">' + MSG.gpsHead + '</h1>' +
    '<p class="tm-state__text tm-text-body-lg tm-muted">' + (set ? MSG.gpsLineSet : MSG.gpsLine) + '</p></div>' +
    '<div class="tm-actionbar" id="bar"><button type="button" class="tm-btn tm-btn--primary tm-btn--lg" data-act="' + (set ? 'settings' : 'gpson') + '">' + (set ? MSG.gpsBtnSet : MSG.gpsBtn) + '</button></div></section>';
}
function bgHTML() {
  var T = A.v.trip, started = T && T.started;
  var card = started ? '<button type="button" class="os-card os-card--tap" data-act="notif"><span class="os-card__head">' + icon('bell') + '<span class="tm-text-body-sm">Rider App</span></span><span class="os-card__text">' + esc(gpsOn() ? MSG.notifTrip(T.id) : MSG.notifGps) + '</span></button>'
    : '<p class="tm-text-body-md tm-muted" style="margin:0">No notifications.</p>';
  return '<section class="os-full" style="position:static;flex:1" aria-label="Another app"><div class="os-full__bar"><span class="tm-text-body-sm-strong">Another app (stand-in)</span><button type="button" class="tm-btn tm-btn--secondary tm-btn--xs" data-act="openapp">Open Rider App</button></div>' +
    '<div class="os-full__body"><div class="tm-text-body-sm-strong tm-muted">Notifications</div>' + card + '</div></section>';
}
function osDialogHTML() {
  var o = A.os; if (!o) return '';
  var t, why = '', btns;
  if (o.kind === 'loc') { t = "Allow Rider App to access this device's location?"; why = MSG.locWhy; btns = [['While using the app', 'loc-yes'], ['Only this time', 'loc-once'], ["Don't allow", 'loc-no']]; }
  else if (o.kind === 'cam') { t = 'Allow Rider App to take pictures?'; why = o.scan ? MSG.scanWhy : MSG.camWhy; btns = [['While using the app', 'cam-yes'], ['Only this time', 'cam-yes'], ["Don't allow", 'cam-no']]; }
  else { t = "Turn on the phone's location?"; why = 'Rider App needs the location to be on.'; btns = [['Turn on', 'sw-yes'], ['No thanks', 'sw-no']]; }
  return '<div class="os-scrim" role="dialog" aria-modal="true" aria-labelledby="osT"><div class="os-dialog"><span class="os-dialog__tag tm-text-body-sm">The phone’s own prompt (stand-in)</span><h2 class="os-dialog__title" id="osT">' + esc(t) + '</h2>' +
    '<p class="os-dialog__why tm-text-body-md">' + esc(why) + '</p><div class="os-dialog__acts">' +
    btns.map(function (b, i) { return '<button type="button" class="tm-btn ' + (i === btns.length - 1 ? 'tm-btn--quiet' : 'tm-btn--secondary') + '" data-act="os" data-v="' + b[1] + '">' + esc(b[0]) + '</button>'; }).join('') + '</div></div></div>';
}
function extHTML() {
  var x = A.ext; if (!x) return '';
  var o = A.v.orders[A.orderId];
  if (x === 'maps') return '<div class="os-full"><div class="os-full__bar"><span class="tm-text-body-sm-strong">Google Maps (stand-in)</span></div><div class="os-full__center"><div class="tm-text-body-sm tm-muted">Destination</div><div class="tm-text-body-lg-strong" id="mapsDest">' + esc(o && o.loc ? fmtPos(o.loc) : (o ? o.addr : '')) + '</div><div class="tm-text-body-sm tm-muted">' + (o && o.loc ? 'The order location' : 'The address text: the order has no location') + '</div></div><div class="os-full__foot"><button type="button" class="tm-btn tm-btn--secondary tm-btn--lg tm-btn--block" data-act="extclose">Back to Rider App</button></div></div>';
  if (x === 'picker') return '<div class="os-full"><div class="os-full__bar"><span class="tm-text-body-sm-strong">The phone\u2019s photo picker (stand-in)</span></div><div class="os-full__body"><p class="tm-text-body-md tm-muted">Choose one photo. The app asks for no permission.</p><div class="pick">' + [1, 2, 3, 4, 5, 6].map(function (n) { return '<button type="button" class="pick__tile" data-act="pick" data-n="' + n + '" aria-label="Photo ' + n + '">' + SVG_PHOTO + '<span class="tm-text-body-sm">Photo ' + n + '</span></button>'; }).join('') + '</div></div><div class="os-full__foot"><button type="button" class="tm-btn tm-btn--secondary tm-btn--lg tm-btn--block" data-act="extclose">Cancel</button></div></div>';
  if (x === 'call') return '<div class="os-full"><div class="os-full__bar"><span class="tm-text-body-sm-strong">Call (stand-in)</span></div><div class="os-full__center"><div class="tm-text-body-lg-strong">Calling the Customer…</div><div class="tm-text-body-sm tm-muted">The call goes through the app. The number is not shown.</div></div><div class="os-full__foot"><button type="button" class="tm-btn tm-btn--call-end tm-btn--lg tm-btn--block" data-act="extclose">End call</button></div></div>';
  return '<div class="os-full"><div class="os-full__bar"><span class="tm-text-body-sm-strong">Phone settings (stand-in)</span></div><div class="os-full__body"><div class="os-set">' +
    '<label class="tm-check"><input type="checkbox" class="tm-toggle" data-set="camera"' + (P.cam.granted ? ' checked' : '') + '> Rider App: camera</label>' +
    '<label class="tm-check"><input type="checkbox" class="tm-toggle" data-set="loc"' + (P.loc.granted ? ' checked' : '') + '> Rider App: location</label>' +
    '<label class="tm-check"><input type="checkbox" class="tm-toggle" data-set="sw"' + (P.loc.on ? ' checked' : '') + '> The phone’s location</label></div></div>' +
    '<div class="os-full__foot"><button type="button" class="tm-btn tm-btn--secondary tm-btn--lg tm-btn--block" data-act="extclose">Back to Rider App</button></div></div>';
}
function screenHTML() {
  if (P.bg) return bgHTML();
  if (!A.loggedIn) return loggedOutHTML();
  switch (A.screen) {
    case 'trip': return A.v.trip ? tripHTML() : homeHTML();
    case 'recipient': return A.v.trip ? tripHTML() + sheetHTML() : homeHTML();
    case 'scan': return A.v.trip ? scanHTML() : homeHTML();
    case 'camera': return cameraHTML();
    case 'review': return A.photo ? reviewHTML() : cameraHTML();
    case 'gps': return gpsHTML();
    case 'history': return A.hist ? histHTML() : homeHTML();
    case 'histtrip': return A.histTrip ? histTripHTML() : homeHTML();
    default: return homeHTML();
  }
}
function render() {
  checkGps();
  if (A.screen === 'home' && A.loggedIn) { if (!A.homeFresh) { readHome(); A.homeFresh = true; } } else A.homeFresh = false;
  var s = $('#screen'); if (!s) return;
  var b0 = s.querySelector('.scr__body'); if (b0 && LAST_SCR === 'trip') TRIP_TOP = b0.scrollTop;     // CONCEPT: the trip screen keeps its place when the camera closes
  s.innerHTML = screenHTML() + (P.bg ? '' : osDialogHTML() + extHTML());
  s.querySelectorAll('.scr__body, .os-full__body').forEach(function (e) { e.classList.add('tm-scroll-quiet'); });
  var shown = (!P.bg && A.loggedIn && A.screen === 'trip' && A.v.trip) ? 'trip' : A.screen;
  var b1 = s.querySelector('.scr__body'); if (b1 && shown === 'trip') b1.scrollTop = TRIP_TOP;
  LAST_SCR = shown;
  TMIcons.render(s);
  bindSwipe();
  renderDock();
  if (!P.bg && A.loggedIn && A.screen === 'trip' && A.v.trip && !P.splashSeen[A.v.trip.id]) {      // Use Cases 1.1, 8.4: the first time this phone shows the trip
    P.splashSeen[A.v.trip.id] = true; startSplash('assign', { n: A.v.trip.orderIds.length });
  }
}

/* ---------- [PROPOSED] Swipe control behaviour (same as the Rider App Prototype) ---------- */
function bindSwipe() {
  var th = $('#swThumb'), tr = $('#swTrack'), fill = $('#swFill'), lab = $('#swLabel'), hint = $('#swHint'), root = $('.tm-swipe');
  if (!th || !root) return;
  var kind = root.getAttribute('data-slider');
  if (th.disabled) { var mx = tr.clientWidth - th.offsetWidth - 8; th.style.transform = 'translateX(' + mx + 'px)'; fill.style.width = (mx + th.offsetWidth + 8) + 'px'; lab.style.opacity = 0; return; }
  var startX = 0, dx = 0, dragging = false, max = 0, DONE = 0.85;
  function set(x) { dx = Math.max(0, Math.min(max, x)); th.style.transform = 'translateX(' + dx + 'px)'; fill.style.width = (dx + th.offsetWidth + 8) + 'px'; var o = String(Math.max(0, 1 - (dx / max) * 1.4)); lab.style.opacity = o; if (hint) hint.style.opacity = o; }
  function reset() { th.classList.remove('is-dragging'); th.style.transform = ''; fill.style.width = '0'; lab.style.opacity = ''; if (hint) hint.style.opacity = ''; }
  th.addEventListener('pointerdown', function (e) { dx = 0; max = tr.clientWidth - th.offsetWidth - 8; startX = e.clientX; dragging = true; th.classList.add('is-dragging'); try { th.setPointerCapture(e.pointerId); } catch (x) {} });
  th.addEventListener('pointermove', function (e) { if (dragging) set(e.clientX - startX); });
  function end() { if (!dragging) return; dragging = false; if (dx >= max * DONE) { set(max); th.classList.remove('is-dragging'); if (!onSlide(kind)) reset(); } else { if (dx < 6 && root.getAttribute('data-disabled')) { var op = openOnScreen(); toast(op === 'assigned' ? MSG.endAssigned : MSG.endPending); } reset(); } }   // a tap on the disabled slider shows the same toast
  th.addEventListener('pointerup', end); th.addEventListener('pointercancel', function () { dragging = false; reset(); });
  th.addEventListener('keydown', function (e) {
    if (e.key === 'Enter' || e.key === ' ' || e.key === 'ArrowRight') { e.preventDefault(); max = tr.clientWidth - th.offsetWidth - 8; set(max); if (!onSlide(kind)) reset(); }
  });
}

/* ---------- The app's other actions ---------- */
function openOrder(id) {                                 // Use Cases 2.6, 1.5, 4.1: selecting a card (CONCEPT: a Pending for delivery drop's card opens the camera)
  if (!A.v.trip.started) { render(); toast(MSG.startSlide); return; }                // Use Case 2.6: a toast
  if (!P.netOff && !SYS.silent && !orderOnTrip(id)) {    // the System refuses a selection on an order that has moved
    syncView(true); A.screen = 'trip'; render(); toast(MSG.moved1(id)); return;
  }
  var o = A.v.orders[id]; if (!o || o.status !== 'Pending for delivery' || o.type !== 'Drop') return;
  A.orderId = id; tryDeliver();
}
function readHist(kind, tripId) {                        // Use Cases 7.1, 7.4: a read, never kept on the phone
  if (A.busy) return;
  if (P.netOff) return void fail(MSG.histNoNet);
  A.busy = 'hist'; A.wait = { act: { type: 'hist', kind: kind, tripId: tripId }, t0: Date.now(), s0: now() };
  render();
}
function finishHist(act) {
  var shown = SYS.history.filter(function (h) { return h.started; }).sort(function (a, b) { return b.startedAt - a.startedAt; });   // only started trips, the latest first
  if (act.kind === 'list') { A.hist = shown.map(function (h) { return { id: h.id, startedAt: h.startedAt }; }); A.screen = 'history'; }
  else { var h = shown.filter(function (x) { return x.id === act.tripId; })[0]; if (!h) return void fail(MSG.histNoResp); A.histTrip = h; A.screen = 'histtrip'; }
  render();
}
function histBack() { A.screen = 'home'; A.hist = null; render(); }
function histTripBack() { A.screen = 'history'; A.histTrip = null; render(); }
function toast(msg) {                                   // a short message above the slider (two lines at most); one at a time; goes by itself (Messages and limits)
  if (SPLASH) { PENDING_TOAST = msg; return; }          // Use Case 8.4: a toast that is due while a splash shows waits for it
  var old = $('#frame > .tm-toast'); if (old) old.remove();
  var el = document.createElement('span'); el.className = 'tm-toast'; el.setAttribute('role', 'status'); el.textContent = msg;
  var sh = $('.tm-sheet'), bar = $('#bar') || $('.cam__bar'); el.style.bottom = ((sh ? sh.offsetHeight : (bar ? bar.offsetHeight : 0)) + 16) + 'px';   // above the sheet when it is open
  $('#frame').appendChild(el); say(msg);
  setTimeout(function () { if (el.parentNode) el.remove(); }, CFG.TOAST_MS);
}
/* ---------- Splash screens (PRD v41, Use Case 8) ---------- */
var SPLASH = null, SPLASH_Q = [], PENDING_TOAST = null;
function splashWords(kind, d) {
  if (kind === 'assign') return { title: 'New Trip', sub: d.n + (d.n === 1 ? ' order' : ' orders') };
  if (kind === 'deliver') return { title: 'Order delivered', sub: 'Order #' + d.id };
  return { title: 'Trip ended', sub: '' };
}
function startSplash(kind, d) {
  if (SPLASH) { SPLASH_Q.push([kind, d]); return; }                              // Use Case 8.4: one at a time; the next one waits
  var w = splashWords(kind, d || {}), el = document.createElement('div'), said = w.title + (w.sub ? '. ' + w.sub : '');
  el.className = 'sp sp--' + kind;
  el.style.setProperty('--len', CFG.SPLASH_MS + 'ms');
  el.setAttribute('role', 'status'); el.setAttribute('aria-label', said);
  var art = kind === 'assign' ? '<span class="sp__art sp__art--bike">' + SVG_BIKE + '</span>'
    : kind === 'end' ? '<span class="sp__art sp__art--flag">' + SVG_FLAG + '</span>'
    : '<span class="sp__disc">' + icon('check') + '</span>';
  el.innerHTML = art + '<div class="sp__text"><h4 class="tm-text-h1">' + esc(w.title) + '</h4>' + (w.sub ? '<p class="tm-text-body-lg">' + esc(w.sub) + '</p>' : '') + '</div>';
  el.addEventListener('click', endSplash);                                       // Use Case 8.2: a tap anywhere ends it at once
  $('#frame').appendChild(el); TMIcons.render(el); say(said);
  SPLASH = { kind: kind, el: el, timer: setTimeout(endSplash, CFG.SPLASH_MS) };
}
function endSplash() {
  if (!SPLASH) return;
  clearTimeout(SPLASH.timer); if (SPLASH.el.parentNode) SPLASH.el.remove(); SPLASH = null;
  var nx = SPLASH_Q.shift();
  if (nx) return void startSplash(nx[0], nx[1]);
  if (PENDING_TOAST !== null) { var m = PENDING_TOAST; PENDING_TOAST = null; toast(m); }   // Use Case 8.4: the toast that waited
}
function resetSplash() { if (SPLASH) { clearTimeout(SPLASH.timer); if (SPLASH.el.parentNode) SPLASH.el.remove(); } SPLASH = null; SPLASH_Q = []; PENDING_TOAST = null; }
function backToTrip() { A.screen = 'trip'; render(); }
function cardGuard(id) {                                 // CONCEPT: the buttons on a card follow the card: nothing before the trip is started (Use Case 2.6)
  if (!A.v.trip || !A.v.trip.started) { render(); toast(MSG.startSlide); return false; }
  A.orderId = id; return true;
}
function doNav(id) { if (!cardGuard(id)) return; if (P.mapsFail) return void fail(MSG.mapFail); A.ext = 'maps'; render(); }
function doCopy(id) {
  if (!cardGuard(id)) return;
  if (P.copyFail) return void fail(MSG.copyFail);
  var o = A.v.orders[id];
  try { if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(o.addr).catch(function () {}); } catch (e) {}
  A.copied = id; var u = ++uid; A.copyId = u; render();
  setTimeout(function () { if (A.copyId === u) { A.copied = false; render(); } }, CFG.COPY_MS);   // Use Case 3.1 Step 4: a tick for 2 seconds, no toast
}
function doCall(id) { if (!cardGuard(id)) return; if (P.callFail) return void fail(MSG.callFail); A.ext = 'call'; render(); }
function camClose() { A.photo = null; A.sheet = null; A.recipient = null; A.screen = 'trip'; render(); }        // Use Case 4.3: the trip screen
function retake() { A.photo = null; A.screen = 'camera'; render(); }        // Use Case 4.2
function phoneBack() {
  if (P.bg) return;
  if (A.os) { return; }
  if (A.ext) { A.ext = null; render(); return; }
  if (A.screen === 'histtrip') { histTripBack(); return; }
  if (A.screen === 'history') { histBack(); return; }
  if (A.screen === 'scan') { scanClose(); return; }
  if (A.screen === 'recipient') { sheetClose(); return; }
  if (A.screen === 'camera' || A.screen === 'review') { camClose(); return; }
  /* trip screen and GPS screen: the back action does nothing (Use Cases 1, 5.2 Step 2) */
}
function reopenApp() {                                   // the app is closed and opened again: Use Case 1.1 Step 5, 4.3 Step 3
  A.photo = null; A.sheet = null; A.recipient = null; A.os = null; A.ext = null; A.busy = ''; A.wait = null; A.gpsFrom = null; A.gpsNoPrompt = false; A.hist = null; A.histTrip = null; P.bg = false; A.homeFresh = false;
  if (!P.netOff && !SYS.silent) { var nv = snapshot(); applyKept(nv); A.v = nv; A.stale = false; }   // Use Case 1.1 Step 5: the app gets the trip when it opens
  A.screen = (A.loggedIn && A.v.trip) ? 'trip' : 'home';
  render();
}
function osChoose(v) {
  var o = A.os; A.os = null;
  if (v === 'loc-yes' || v === 'loc-once') { P.loc.granted = true; P.loc.once = (v === 'loc-once'); if (!gpsOn()) askLocation(); }
  else if (v === 'loc-no') { /* the GPS screen stays, no message (Use Case 5.3) */ }
  else if (v === 'sw-yes') { P.loc.on = true; }
  else if (v === 'sw-no') { /* same */ }
  else if (v === 'cam-yes') {
    P.cam.granted = true;
    if (o && o.scan) { A.scanOff = !!P.cam.fault; A.screen = 'scan'; }                  // Use Case 9.3 Step 3: the scan screen with the camera
    else if (o && o.kind === 'cam') { if (A.screen === 'recipient') { A.photo = null; A.sheet = null; A.camOff = !!P.cam.fault; A.screen = 'camera'; } else if (A.screen === 'camera') A.camOff = !!P.cam.fault; }    // Use Case 4.4 Step 3: the camera opens; a camera that does not open: the state "Camera is off"
  }
  else if (v === 'cam-no') { if (o && o.scan) { A.scanOff = true; A.screen = 'scan'; }                                  // Use Case 9.3 Step 4: "Camera is off"
    else if (o && o.kind === 'cam' && A.screen === 'recipient') { A.photo = null; A.sheet = null; A.camOff = true; A.screen = 'camera'; } }      // Use Case 4.4 Step 4: the state "Camera is off", no message
  render();
}
