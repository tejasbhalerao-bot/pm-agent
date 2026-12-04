(async () => {
const X = window.__proto, out = [];
const sleep = ms => new Promise(r => setTimeout(r, ms));
const t = (name, cond) => out.push((cond ? 'PASS ' : 'FAIL ') + name);
const A = () => X.A, S = () => X.SYS, Ph = () => X.P, M = X.MSG;
X.CFG.SPLASH_MS = 1;
const txt = () => document.querySelector('#screen').innerText;
const toastText = () => (document.querySelector('#frame > .tm-toast') || {}).innerText;
const click = sel => { const e = document.querySelector(sel); if (!e) throw new Error('no element ' + sel); e.click(); };
const slide = async k => { const r = X.onSlide(k); await sleep(r ? 1000 : 60); return r; };
const scan = async id => { X.scanCode(id); await sleep(950); };
const secs = () => [...document.querySelectorAll('#screen .tm-section-title')].map(h => h.innerText.trim());
const rows = () => [...document.querySelectorAll('#screen .scan__row .scan__id')].map(e => e.innerText.replace('Order #', ''));
const counter = () => (document.querySelector('#screen .scan__count') || {}).innerText;
const card = id => [...document.querySelectorAll('#screen .cx-card')].filter(c => c.getAttribute('aria-label') === 'Order #' + id)[0];
const status = id => S().orders[id].status;
const drops = () => A().v.trip.orderIds.filter(i => A().v.orders[i].type === 'Drop');
let ids;
try {
// ---- 9.1 the happy case
X.setup('scan'); ids = A().v.trip.orderIds; const dr = drops();
t('9 the status is "Pending": no section, card or message says "Pending for delivery"', !/Pending for delivery/.test(txt()));
t('9.1 a trip just assigned: Assigned (4) over Pending (1), the pickup is not scanned', secs().join() === 'Assigned (4),Pending (1)' && A().v.orders[ids[1]].type === 'Pickup' && status(ids[1]) === 'Pending' && dr.every(i => status(i) === 'Assigned'));
t('9.1 the bottom is one primary button, "Scan orders", in place of the slider', document.querySelectorAll('#bar .tm-btn--primary').length === 1 && document.querySelector('#bar .tm-btn--primary').innerText.trim() === 'Scan orders' && !document.querySelector('.tm-swipe') && !document.querySelector('#screen .sect__head'));
t('9.1 an Assigned card is the shorter card: no button, does not open', dr.every(i => card(i).classList.contains('cx-card--done') && card(i).querySelectorAll('button').length === 0));
click('#bar [data-act="scanopen"]');
t('9.1 the scan screen opens: back arrow, title, the trip under it, a frame of four corners, the line', A().screen === 'scan' && !!document.querySelector('#screen [data-act="scanclose"] [data-icon="chevron-left"]') && document.querySelector('#screen .cam__title').innerText === 'Scan orders' && document.querySelector('#screen .cam__sub').innerText === 'Trip #12345' && document.querySelectorAll('#screen .scan__frame i').length === 4 && document.querySelector('#screen .scan__line').innerText === M.scanLine);
t('9.1 the counter "0 of 4 scanned" and the list "Left to scan" with the four drops, the pickup not in it', counter() === '0 of 4 scanned' && document.querySelector('#screen .scan__head').innerText === 'Left to scan' && rows().join() === dr.join());
t('9.1 a row of the list is the order number only: no tag, no snowflake, even for a cold order', A().v.trip.orderIds.some(i => A().v.orders[i].cold && A().v.orders[i].status === 'Assigned') && [...document.querySelectorAll('#screen .scan__row')].every(r => r.children.length === 1 && !r.querySelector('.tm-tag, [data-icon="snowflake"]')));
t('9.1 no button on the scan screen, and no marker in a row', !document.querySelector('#screen .tm-actionbar') && !document.querySelector('#screen .tm-btn--primary') && [...document.querySelectorAll('#screen .scan__row')].every(r => r.children.length <= 2 && !r.querySelector('.scan__mark, [data-icon="circle-check"]')));
await scan(dr[0]);
t('9.1 a scan: the System sets the order to Pending, with the time and the position of the scan', status(dr[0]) === 'Pending' && !!S().orders[dr[0]].scan.time && !!S().orders[dr[0]].scan.pos);
t('9.1 a scan: its row leaves the list, the counter moves, no toast, no splash', rows().join() === dr.slice(1).join() && counter() === '1 of 4 scanned' && !toastText() && !document.querySelector('.sp'));
await scan(dr[1]); await scan(dr[2]);
t('9.1 before the last scan the scan screen stays', A().screen === 'scan' && rows().length === 1 && counter() === '3 of 4 scanned');
await scan(dr[3]);
t('9.1 after the last scan the scan screen closes by itself: the trip screen, no Assigned, Pending (5), the slider Start Trip, no toast, no splash', A().screen === 'trip' && secs().join() === 'Pending (5)' && document.querySelector('#bar .tm-swipe') && txt().includes('Start Trip') && !document.querySelector('#bar [data-act="scanopen"]') && !toastText() && !document.querySelector('.sp'));
await slide('start'); t('9.1 the driver can start the trip: the footer bar with Start Trip is gone, and End Trip is not there yet (orders are Pending)', A().v.trip.started && !txt().includes('Start Trip') && !txt().includes('End Trip') && !document.querySelector('#bar'));

// ---- 9.1 at volume
X.setup('scanbig'); click('#bar [data-act="scanopen"]'); X.ACT.scan37(); await sleep(150);
t('9.1 at 50 orders: "37 of 50 scanned", only the 13 left on the list, and it scrolls', counter() === '37 of 50 scanned' && rows().length === 13 && (() => { const l = document.querySelector('#screen .scan__list'); return l.scrollHeight > l.clientHeight + 1; })());
X.ACT.scanall(); await sleep(150); t('9.1 at 50 orders: the last scans close the scan screen and the slider is back', A().screen === 'trip' && secs().join() === 'Pending (50)' && txt().includes('Start Trip'));

// ---- 9.2 a scan that does not count
X.setup('scanbad'); ids = A().v.trip.orderIds; const d2 = drops(); click('#bar [data-act="scanopen"]');
X.scanCode('10248199'); t('9.2 not on the trip: a toast, nothing changes, the code goes to the System as an event', toastText() === M.scanNot('10248199') && rows().length === 4 && S().events.length === 1 && S().events[0].code === '10248199' && !!S().events[0].time && !!S().events[0].pos);
X.scanCode(A().v.orders[d2[0]].awb); t('9.2 the AWB barcode: "Scan the order barcode", nothing changes, no event', toastText() === M.scanAwb && rows().length === 4 && S().events.length === 1 && status(d2[0]) === 'Assigned');
await scan(d2[0]); X.scanCode(d2[0]); t('9.2 an order already scanned: "already scanned", nothing changes', toastText() === M.scanAlready(d2[0]) && rows().length === 3 && S().events.length === 1);
X.ACT.cancelassigned(); const gone = S().orders[d2[1]].removed === 'cancelled' ? d2[1] : Object.keys(S().orders).filter(i => S().orders[i].removed === 'cancelled')[0];
t('9.2 an Assigned order the Customer cancels leaves the trip: its row goes, a toast, not under Cancelled', toastText() === M.cancelled(gone) && !rows().includes(gone) && !A().v.trip.orderIds.includes(gone) && !secs().some(s => s.startsWith('Cancelled')));
X.scanCode(gone); t('9.2 a scan of it says it is not on the trip: no toast of its own for a cancelled order', toastText() === M.scanNot(gone) && S().events.length === 2);

// ---- 9.3 the camera cannot be used
X.setup('scancam'); click('#bar [data-act="scanopen"]');
t('9.3 the phone asks for the camera permission, with the reason, over the trip screen', !!A().os && A().os.kind === 'cam' && A().screen === 'trip' && document.querySelector('.os-dialog').innerText.includes(M.scanWhy) && !toastText());
X.osChoose('cam-no');
t('9.3 not allowed: the scan screen in the state "Camera is off", the line, the button, no gallery, no toast, the list still shown', A().screen === 'scan' && A().scanOff && !!document.querySelector('#screen .off') && document.querySelector('#screen .off').innerText.includes('Camera is off') && document.querySelector('#screen .off').innerText.includes(M.scanOffLine) && !!document.querySelector('#screen [data-act="camon"]') && !document.querySelector('#screen [data-act="gallery"]') && rows().length === 4 && !toastText());
click('#screen [data-act="camon"]'); t('9.3 Turn on camera asks the phone again', !!A().os && A().os.scan === true); X.osChoose('cam-yes');
t('9.3 allowed: the screen shows the camera', A().screen === 'scan' && !A().scanOff && !!document.querySelector('#screen .scan__frame'));
click('#screen [data-act="scanclose"]'); X.ACT.takecam(); X.ACT.nocamprompt(); click('#bar [data-act="scanopen"]');
t('9.3 no prompt: the scan screen opens in the state "Camera is off" at once', A().screen === 'scan' && A().scanOff && !A().os);
click('#screen [data-act="camon"]'); t('9.3 no prompt: Turn on camera opens the phone settings for the app', A().ext === 'settings'); Ph().cam.granted = true; click('[data-act="extclose"]');
t('9.3 back in the app with the camera allowed: the screen shows the camera', A().screen === 'scan' && !A().scanOff && !!document.querySelector('#screen .scan__frame'));
X.ACT.camfault(); click('#screen [data-act="scanclose"]'); click('#bar [data-act="scanopen"]'); t('9.3 the camera does not open: the state "Camera is off"', A().scanOff && !toastText());
t('9.3 the orders stay Assigned', drops().every(i => status(i) === 'Assigned'));

// ---- 9.4 the driver leaves the scan screen
X.setup('scanleave'); const d4 = drops(); click('#bar [data-act="scanopen"]'); await scan(d4[0]); await scan(d4[1]); click('#screen [data-act="scanclose"]');
t('9.4 the back arrow: the trip screen, Assigned (2) over Pending (3), Scan orders where it was, nothing lost', A().screen === 'trip' && secs().join() === 'Assigned (2),Pending (3)' && !!document.querySelector('#bar [data-act="scanopen"]') && status(d4[0]) === 'Pending');
X.ACT.reopen(); click('#bar [data-act="scanopen"]'); t('9.4 after the app is closed and opened, the scan screen lists only the two left', A().screen === 'scan' && rows().join() === d4.slice(2).join() && counter() === '2 of 4 scanned');
X.ACT.back(); t('9.4 the phone back action leaves the scan screen', A().screen === 'trip');

// ---- 9.5 no connection, or the System does not respond
X.setup('scansilent'); const d5 = drops(); click('#bar [data-act="scanopen"]'); X.ACT.netoff(); X.scanCode(d5[0]);
t('9.5 no connection: the toast, the camera stays on, the order stays on the list', toastText() === M.scanNoNet && A().screen === 'scan' && rows().length === 4 && status(d5[0]) === 'Assigned' && !document.querySelector('#screen .tm-notice'));
X.ACT.neton(); X.ACT.silenton(); X.scanCode(d5[0]); S().off += 10000; await sleep(600);
t('9.5 no answer: the order moves on the phone, its row leaves, the System still holds it Assigned', rows().length === 3 && A().kept.length === 1 && A().kept[0].type === 'scan' && status(d5[0]) === 'Assigned' && toastText() !== M.moved1(d5[0]));
X.scanCode(d5[1]); await sleep(150); t('9.5 the next scan is kept behind it, in order', A().kept.length === 2 && rows().length === 2);
X.ACT.silentoff(); await sleep(2200); t('9.5 the System responds: both scans are recorded, the kept ones are sent in order', A().kept.length === 0 && status(d5[0]) === 'Pending' && status(d5[1]) === 'Pending' && S().orders[d5[0]].scan.time <= S().orders[d5[1]].scan.time);
X.setup('scansilent'); const d5b = drops(); click('#bar [data-act="scanopen"]'); X.ACT.silenton(); X.scanCode(d5b[0]); S().off += 10000; await sleep(600); X.ACT.moveone(); X.ACT.silentoff(); await sleep(2200);
t('9.5 the System refuses a kept scan: the app drops it and shows what the System holds', A().kept.length === 0 && (status(d5b[0]) === 'Assigned' || !A().v.trip.orderIds.includes(d5b[0]) || status(d5b[0]) === 'Pending'));
X.setup('scansilent'); const d5c = drops(); click('#bar [data-act="scanopen"]'); X.ACT.readfail(); await scan(d5c[0]);
t('9.1 a phone that cannot read its position does not stop the scan: saved with no position', status(d5c[0]) === 'Pending' && S().orders[d5c[0]].scan.pos === null && !toastText());

// ---- 9.6 the orders change while the driver scans
X.setup('scanchange'); click('#bar [data-act="scanopen"]'); X.ACT.add();
t('9.6 an added drop: a toast, its row joins the list, the total grows', toastText() === M.added(A().v.trip.orderIds[A().v.trip.orderIds.length - 1]) && rows().length === 5 && counter() === '0 of 5 scanned' && A().screen === 'scan');
X.ACT.moveone(); t('9.6 a moved order: a toast, its row leaves, the total shrinks', toastText().includes('was moved') && rows().length === 4 && counter() === '0 of 4 scanned');
X.ACT.cancelassigned(); t('9.6 a cancelled Assigned order: a toast, its row leaves', toastText().includes('was cancelled') && rows().length === 3);
X.ACT.scanall(); await sleep(200); t('9.6 when no order is Assigned the scan screen closes and the trip screen shows', A().screen === 'trip' && !secs().includes('Assigned (0)') && !secs().some(s => s.startsWith('Assigned')));

// ---- 9.7 a parcel is not in hand
X.setup('scanmissing'); click('#bar [data-act="scanopen"]'); X.ACT.scanallbutone(); await sleep(200); click('#screen [data-act="scanclose"]');
t('9.7 one order stays Assigned: Scan orders at the bottom, no slider, the others Pending', secs().join() === 'Assigned (1),Pending (4)' && !!document.querySelector('#bar [data-act="scanopen"]') && !document.querySelector('.tm-swipe'));
X.ACT.moveassigned(); t('9.7 the ops user moves the missing order: nothing is Assigned, the slider Start Trip shows', secs().join() === 'Pending (4)' && !!document.querySelector('.tm-swipe') && txt().includes('Start Trip'));

// ---- 9.8 an order added to a started trip
X.setup('scanlate'); ids = A().v.trip.orderIds; X.ACT.add(); const nid = A().v.trip.orderIds[A().v.trip.orderIds.length - 1];
t('9.8 the card is Assigned, at the top; the heading has a smaller button "Scan orders"; there is no End Trip slider and no footer bar; the scan screen is not opened by itself', secs()[0] === 'Assigned (1)' && A().screen === 'trip' && !!document.querySelector('#screen .sect__head .tm-btn--secondary[data-act="scanopen"]') && document.querySelector('#screen .sect__head [data-act="scanopen"]').innerText.trim() === 'Scan orders' && !txt().includes('End Trip') && !document.querySelector('#bar') && toastText() === M.added(nid));
card(nid).click(); t('9.8 the new card does nothing; another card still opens the sheet', A().screen === 'trip' && !A().os); X.openOrder(ids[0]); t('9.8 another card opens the recipient sheet', A().screen === 'recipient'); X.sheetClose();
t('9.8 End Trip is not shown while the new order is Assigned: no slider, no footer bar; the trip stays started', !document.querySelector('.tm-swipe') && !document.querySelector('#bar') && A().v.trip.started);
click('#screen .sect__head [data-act="scanopen"]'); t('9.8 the heading button opens the scan screen with the one order', A().screen === 'scan' && rows().join() === nid && counter() === '5 of 6 scanned');
await scan(nid); t('9.8 after the scan the screen closes, the heading is gone, the order is Pending', A().screen === 'trip' && !secs().some(s => s.startsWith('Assigned')) && status(nid) === 'Pending' && !txt().includes('End Trip'));
X.ACT.deliverall(); t('9.8 once every order is delivered the footer bar comes, with End Trip', !!document.querySelector('#bar .tm-swipe[data-slider="end"]') && txt().includes('End Trip'));

// ---- 1.7 an Assigned order the Customer cancels
X.setup('scan'); const o1 = drops(); X.ACT.cancelassigned();
t('1.7 an Assigned order cancelled: its card is gone, a toast, not under Cancelled, not on the trip', toastText() === M.cancelled(o1[0]) && !card(o1[0]) && !secs().some(s => s.startsWith('Cancelled')) && !S().trip.orderIds.includes(o1[0]));
X.setup('scan'); X.ACT.moveone(); /* the pickup is not Assigned: a drop moves */ X.setup('scan'); { let n = 0; while (S().trip && n++ < 9) { const id = S().trip.orderIds.filter(i => S().orders[i].status === 'Assigned')[0]; if (!id) break; X.ACT.cancelassigned(); } }
t('1.7 the last Assigned order cancelled with only a pickup left: the trip stays', !!S().trip && S().trip.orderIds.length === 1 && A().screen === 'trip');
X.setup('scanbig'); X.setup('scan'); S().trip.orderIds.filter(i => S().orders[i].type === 'Pickup').forEach(i => { S().trip.orderIds.splice(S().trip.orderIds.indexOf(i), 1); }); A().v = A().v; { for (let k = 0; k < 6 && S().trip; k++) X.ACT.cancelassigned(); }
t('1.7 every order cancelled before the scan: the trip ends, the home screen, the toast "All orders of your trip were cancelled."', !S().trip && A().screen === 'home' && toastText() === M.tripCancelled && S().history.length === 1 && S().history[0].how === 'every order was cancelled');

// ---- 2.4 and 2.7 with an Assigned order
X.setup('scan'); X.ACT.scanall(); X.ACT.addsilent(); await slide('start');
t('2.4 a stale screen: the System refuses the start, the trip screen shows the new card, the toast', toastText() === M.startAssigned && !A().v.trip.started && secs()[0] === 'Assigned (1)' && !!document.querySelector('#bar [data-act="scanopen"]'));
X.setup('scanlate'); X.ACT.add(); X.ACT.deliverall(); t('2.7 an Assigned order and no Pending one: still no End Trip slider and no footer bar', secs()[0] === 'Assigned (1)' && !document.querySelector('.tm-swipe') && !document.querySelector('#bar') && A().v.trip.started);
X.setup('scanlate'); X.ACT.deliverall(); X.ACT.addsilent(); await slide('end'); t('2.7 a stale screen: the System refuses the end for an Assigned order the screen did not show', toastText() === M.endAssigned && A().v.trip.started && secs()[0] === 'Assigned (1)');
X.setup('endpending'); X.ACT.deliverall(); X.ACT.addsilent(); await slide('end'); t('2.7 the same, in the case of the guide', toastText() === M.endAssigned);
} catch (e) { out.push('ERROR ' + e.message + ' @ ' + (e.stack || '').split('\n').slice(0, 3).join(' | ')); }
out.push(out.filter(x => x.startsWith('PASS')).length + ' of ' + out.filter(x => !x.startsWith('ERROR')).length + ' checks pass');
return out;
})()
