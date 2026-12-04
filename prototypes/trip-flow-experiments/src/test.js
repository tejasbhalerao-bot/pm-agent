(async () => {
const X = window.__proto, out = [];
const sleep = ms => new Promise(r => setTimeout(r, ms));
const t = (name, cond) => out.push((cond ? 'PASS ' : 'FAIL ') + name);
const A = () => X.A, S = () => X.SYS, Ph = () => X.P, M = X.MSG;
const txt = () => document.querySelector('#screen').innerText;
const toastText = () => (document.querySelector('#frame > .tm-toast') || {}).innerText;
const failToast = m => toastText() === m && !document.querySelector('#screen .tm-notice');
const click = sel => { const e = document.querySelector(sel); if (!e) throw new Error('no element ' + sel); e.click(); };
const slide = async k => { const r = X.onSlide(k); await sleep(r ? 1000 : 60); return r; };
const card = id => [...document.querySelectorAll('#screen .cx-card')].filter(c => c.getAttribute('aria-label') === 'Order #' + id)[0];
t('8 each splash lasts 2.5 seconds, to start with', X.CFG.SPLASH_MS === 2500); X.CFG.SPLASH_MS = 1;      // the other checks do not wait for a splash
const openCam = id => { X.openOrder(id); if (A().screen === 'recipient') { X.sheetPick('Customer'); X.sheetGo(); } };      // the card, the sheet, a pill, Continue (PRD v46)
const secs = () => [...document.querySelectorAll('#screen .tm-section-title')].map(h => h.innerText.trim());
const openSec = name => { const tg = document.querySelector('#screen .sec-toggle[data-v="' + name + '"]'); if (tg && tg.getAttribute('aria-expanded') === 'false') tg.click(); };
const inSec = (id, name) => { openSec(name); const h = [...document.querySelectorAll('#screen .sect')].filter(s => s.querySelector('.tm-section-title').innerText.trim().startsWith(name))[0]; return !!h && [...h.querySelectorAll('.cx-card')].some(c => c.getAttribute('aria-label') === 'Order #' + id); };
let id, ids;
try {
// ---- 1.1 the card
X.setup('assign'); X.ACT.assign(); ids = A().v.trip.orderIds; id = ids[0];
t('1.1 the trip opens on the trip screen, five cards, two sections: Assigned (4), then Pending (1)', A().screen === 'trip' && document.querySelectorAll('#screen .cx-card').length === 5 && secs().join() === 'Assigned (4),Pending (1)');
t('1.1 the Assigned cards are the shorter card, no button, no overlay; the bottom is Scan orders, not the slider; the pickup is Pending', [...document.querySelectorAll('#screen .sect:first-child .cx-card')].every(c => c.classList.contains('cx-card--done') && c.querySelectorAll('button').length === 0) && !!document.querySelector('#bar [data-act="scanopen"]') && !document.querySelector('.tm-swipe') && A().v.orders[ids[1]].type === 'Pickup' && A().v.orders[ids[1]].status === 'Pending');
X.setup('open'); ids = A().v.trip.orderIds; id = ids[0];       // the full card is checked on a started trip, where every order is Pending
const c0 = card(id);
t('card 1: ID, amount, address', c0.querySelector('.cx-title').innerText === 'Order #' + id && c0.querySelector('.cx-amt').innerText.includes('₹1,240') && c0.querySelector('.cx-addr__text').innerText.includes('Indiranagar'));
t('card 1: the line under the order is "Drop • Cold • COD" (text, no tags)', c0.querySelector('.rc__sub').innerText === 'Drop • Cold • COD' && !c0.querySelector('.cx-tags, .tm-tag'));
t('card 1: a pin with a down arrow, a snowflake badge on a cold order', !!c0.querySelector('.rc__pin--drop .rc__body') && c0.querySelector('.rc__pin').getAttribute('aria-label') === 'Drop, keep cold' && !!c0.querySelector('.rc__pin .rc__arrow') && !!c0.querySelector('.rc__pin .rc__cold [data-icon="snowflake"]'));
t('card 3 (Drop, Prepaid, not cold): the line "Drop • Prepaid", no snowflake badge', card(ids[1]).querySelector('.rc__sub').innerText === 'Drop • Prepaid' && !card(ids[1]).querySelector('.rc__cold'));
t('card: Navigate icon, the address button and the call icon are in the address box; the call has no text', !!c0.querySelector('.rc__route [data-act="nav"]') && c0.querySelector('[data-act="nav"]').innerText.trim() === '' && c0.querySelector('[data-act="copy"]').innerText.includes('Indiranagar') && !!c0.querySelector('.rc__route [data-act="call"]') && c0.querySelector('[data-act="call"]').innerText.trim() === '' && !!c0.querySelector('[data-act="call"] [data-icon="phone-call"]') && c0.querySelector('[data-act="call"]').getAttribute('aria-label') === 'Call the Customer');
{ const nv = c0.querySelector('[data-act="nav"]').getBoundingClientRect(), cp = c0.querySelector('.cx-copy-inline').getBoundingClientRect(), cl = c0.querySelector('[data-act="call"]').getBoundingClientRect(), cr = c0.getBoundingClientRect(), ad = c0.querySelector('.rc__route').getBoundingClientRect(), tx = c0.querySelector('.cx-addr__text').getBoundingClientRect();
  t('card: the copy icon is in the address text, after the last word, on the same line; Navigate stands alone at the right', !!c0.querySelector('.cx-addrbtn .cx-addr__text .cx-nw .cx-copy-inline') && c0.querySelector('.cx-nw').innerText.trim() === '560038' && Math.abs((cp.top + cp.bottom) / 2 - (c0.querySelector('.cx-nw').getBoundingClientRect().top + c0.querySelector('.cx-nw').getBoundingClientRect().bottom) / 2) <= 12 && cp.right <= tx.right + 1 && nv.left >= tx.right - 1 && c0.querySelectorAll('.rc__row [data-act]').length === 3 && parseFloat(getComputedStyle(c0.querySelector('[data-act="nav"]')).borderRadius) >= 20);
  t('card: the address sits in a grey box under the label "Address"', getComputedStyle(c0.querySelector('.rc__route')).backgroundColor !== 'rgba(0, 0, 0, 0)' && c0.querySelector('.rc__label').innerText === 'Address' && c0.querySelector('.rc__label').getBoundingClientRect().bottom <= tx.top + 1 && ad.top <= c0.querySelector('.rc__label').getBoundingClientRect().top);
  t('card: the copy icon is 16 px and the address button is at least 48 px tall', cp.width <= 16.5 && c0.querySelector('.cx-addrbtn').getBoundingClientRect().height >= 47.5);
  { const dv = c0.querySelector('.cx-acts [data-act="open"]'), dr = dv.getBoundingClientRect();
  t('card: the call icon is a round button of at least 48 px inside the grey box, right of Navigate', cl.top >= ad.top && cl.bottom <= ad.bottom && cl.right <= ad.right && cl.left >= nv.right - 1 && cl.width >= 47.5 && cl.height >= 47.5 && parseFloat(getComputedStyle(c0.querySelector('[data-act="call"]')).borderRadius) >= 20);
  t('card: "Deliver" is the primary button at the bottom right, where Call Customer was; the left half of its row is empty; there is no Call Customer', dv.innerText.trim() === 'Deliver' && dv.classList.contains('tm-btn--primary') && dr.top >= ad.bottom && dr.left >= cr.left + cr.width / 2 - 2 && dr.right <= cr.right && dr.height >= 47.5 && !txt().includes('Call Customer')); }
  t('card: the chevron shows on a card that opens, and on no other', document.querySelectorAll('#screen .cx-card .rc__chev [data-icon="chevron-right"]').length === document.querySelectorAll('#screen .cx-card[data-open]').length && document.querySelectorAll('#screen .cx-card[data-open]').length > 0 && !document.querySelector('#screen .tm-item__chev')); }
t('card: no order page, no Order Delivered slider, no back arrow, the one header row with the trip', !document.querySelector('.ord__rows') && !txt().includes('Order Delivered') && !document.querySelector('#screen [data-act="back"]') && !!document.querySelector('#screen .home-head--trip .trip-id') && !document.querySelector('#screen .tm-title-row'));
t('card: the whole card opens the camera (an overlay button, one tab stop)', c0.querySelectorAll('.cx-open').length === 1 && c0.querySelector('.cx-open').getBoundingClientRect().height >= c0.getBoundingClientRect().height - 2);
t('card: every button is at least 48 px tall', [...document.querySelectorAll('#screen .cx-card .tm-btn')].every(b => b.getBoundingClientRect().height >= 47.5));
t('card: nothing runs out of its card', [...document.querySelectorAll('#screen .cx-card')].every(c => [...c.querySelectorAll('.tm-btn')].every(b => b.getBoundingClientRect().right <= c.getBoundingClientRect().right + 0.5)));
X.ACT.reopen(); t('1.1 reopen lands on trip', A().screen === 'trip');

// ---- 2.6 before the start
X.setup('earlycard'); id = A().v.trip.orderIds[0]; openCam(id);
t('2.6 card tap before the start: toast, no camera', A().screen === 'trip' && toastText() === 'Start trip first' && !document.querySelector('#screen .tm-notice'));
t('2.6 before the start a card has no Navigate, no call icon, no copy and no Deliver: the address is text in its box', !document.querySelector('#screen .cx-card [data-act="nav"], #screen .cx-card [data-act="copy"], #screen .cx-card [data-act="call"], #screen .cx-card .cx-acts') && document.querySelectorAll('#screen .cx-card .rc__route > .cx-addr__text').length === document.querySelectorAll('#screen .cx-card').length && !document.querySelector('#screen .cx-copy-inline'));
t('2.6 before the start the slider Start Trip is in a footer bar like the one of Go On Duty: a bar with a background and a shadow, in the flow, not floating', (() => { const bar = document.querySelector('#bar'), cs = getComputedStyle(bar); return !!bar.querySelector('.tm-swipe') && cs.position === 'sticky' && cs.backgroundColor !== 'rgba(0, 0, 0, 0)' && cs.boxShadow !== 'none' && !document.querySelector('#screen .scr--float') && bar.getBoundingClientRect().top >= document.querySelector('#screen .scr__body').getBoundingClientRect().bottom - 1; })());
X.setup('start'); await slide('start'); t('2.1 started: the footer bar is gone (orders are Pending, so no End Trip), the cards work', A().v.trip.started && !txt().includes('Start Trip') && !txt().includes('End Trip') && !document.querySelector('#bar'));

// ---- 3.1 to 3.4 the buttons
X.setup('open'); id = A().v.trip.orderIds[0];
click('#screen [data-act="nav"]'); t('3.1 Navigate opens the map stand-in for that order', A().ext === 'maps' && A().orderId === id); click('[data-act="extclose"]');
click('#screen [data-act="call"]'); t('3.1 the call icon: stand-in, no number', A().ext === 'call' && !/\d{10}/.test(txt())); click('[data-act="extclose"]');
document.querySelector('#screen .cx-card[aria-label="Order #' + A().v.trip.orderIds[1] + '"] [data-act="copy"]').click();
t('3.1 copy icon: a tick on that card only, no toast', A().copied === A().v.trip.orderIds[1] && card(A().v.trip.orderIds[1]).querySelector('[data-act="copy"]').getAttribute('aria-label') === 'Address copied' && card(id).querySelector('[data-act="copy"]').getAttribute('aria-label') === 'Copy the address' && !toastText());
await sleep(2300); t('3.1 the tick is gone after 2 seconds', A().copied === false && !document.querySelector('#screen .cx-copied'));
X.ACT.addpick(); const pk = A().v.trip.orderIds[A().v.trip.orderIds.length - 1]; const pc = card(pk);
t('3.1 Pickup card: a green pin with an up arrow, the line "Pickup • Prepaid", Navigate, copy and call, no Deliver, no camera, no chevron', !!pc.querySelector('.rc__pin--pick .rc__body') && pc.querySelector('.rc__sub').innerText === 'Pickup • Prepaid' && !pc.querySelector('.rc__chev') && !pc.querySelector('.cx-open') && !pc.querySelector('.cx-acts') && !pc.innerText.includes('Deliver') && !!pc.querySelector('[data-act="nav"]') && !!pc.querySelector('[data-act="copy"]') && !!pc.querySelector('[data-act="call"]'));
openCam(pk); t('3.1 selecting a Pickup card does nothing', A().screen === 'trip' && !A().os);
X.setup('broken'); X.ACT.mapsfail(); click('#screen [data-act="nav"]'); t('3.2 map message', failToast(M.mapFail));
X.ACT.copyfail(); click('#screen [data-act="copy"]'); t('3.2 copy message, no tick', failToast(M.copyFail) && !document.querySelector('#screen .cx-copied')); X.ACT.callfail(); click('#screen [data-act="call"]'); t('3.2 call message', failToast(M.callFail));
X.setup('custchange'); X.ACT.custchange(); t('3.3 the card shows the new address at once', card(A().v.trip.orderIds[0]).innerText.includes('Sunrise Enclave') && A().screen === 'trip' && !toastText());
X.setup('geo'); ids = A().v.trip.orderIds; click('#screen .cx-card[aria-label="Order #' + ids[0] + '"] [data-act="nav"]');
t('3.4 a held location is the destination', document.getElementById('mapsDest').innerText === X.fmtPos(S().orders[ids[0]].loc)); click('[data-act="extclose"]');
X.ACT.geofail(); X.ACT.add(); X.ACT.scanall(); const nid = A().v.trip.orderIds[A().v.trip.orderIds.length - 1]; click('#screen .cx-card[aria-label="Order #' + nid + '"] [data-act="nav"]');
t('3.4 no location from Google: the address text is the destination', document.getElementById('mapsDest').innerText === A().v.orders[nid].addr); click('[data-act="extclose"]');

// ---- 4.1 to 4.9 delivery
X.setup('deliver'); id = A().v.trip.orderIds[0]; X.openOrder(id);
t('4.1 the card opens the recipient sheet at once', A().screen === 'recipient' && A().orderId === id && !!document.querySelector('.tm-sheet'));
X.sheetPick('Customer'); X.sheetGo();
t('4.1 Continue opens the camera screen', A().screen === 'camera' && A().orderId === id);
{ const s = document.querySelector('#screen'); const hb = s.querySelector('.cam__head [data-act="camclose"]');
  t('4.1 camera header: a back arrow, the title and the order ID under it', !!hb && hb.querySelector('[data-icon="chevron-left"]') && s.querySelector('.cam__title').innerText === M.camTitle && s.querySelector('.cam__sub').innerText === 'Order #' + id + ' \u00b7 Customer' && !s.querySelector('[data-icon="x"]'));
  t('4.1 camera: a frame of four corners, the line, the stand-in label and a round button', s.querySelectorAll('.cam__frame i').length === 4 && s.querySelector('.cam__line').innerText === M.camLine && s.querySelector('.cam__stand').innerText === 'Camera preview' && !!s.querySelector('.shutter'));
  t('4.1 camera: the frame sits above the line, the line above the button', s.querySelector('.cam__frame').getBoundingClientRect().bottom <= s.querySelector('.cam__line').getBoundingClientRect().top && s.querySelector('.cam__line').getBoundingClientRect().bottom <= s.querySelector('.shutter').getBoundingClientRect().top);
  const sh = s.querySelector('.shutter'), sr = sh.getBoundingClientRect(), fr = document.getElementById('frame').getBoundingClientRect();
  t('4.1 camera: the round button is centred and at least 48 px', Math.abs((sr.left + sr.right) / 2 - (fr.left + fr.right) / 2) <= 2 && sr.width >= 48); }
X.shutter(); t('4.1 review screen: the same header with "Proof of delivery", Confirm and Retake', A().screen === 'review' && document.querySelector('#screen .cam__title').innerText === M.reviewTitle && document.querySelector('#screen .cam__sub').innerText === 'Order #' + id && txt().includes('Confirm') && txt().includes('Retake'));
click('[data-act="retake"]'); t('4.2 retake returns to the camera, nothing sent', A().screen === 'camera' && !S().orders[id].proof);
X.shutter(); X.confirm(); await sleep(1000);
t('4.1 delivered: trip screen, the card is in the open section Delivered (1), no toast', A().screen === 'trip' && secs().join() === 'Pending (4),Delivered (1)' && !!card(id) && inSec(id, 'Delivered') && !toastText() && S().orders[id].status === 'Delivered' && !!S().orders[id].proof);
const dc = card(id); t('4.1 the delivered card is read-only: no buttons, no chevron, no overlay', dc.querySelectorAll('button').length === 0 && !dc.querySelector('[data-icon="chevron-right"]') && !dc.querySelector('.rc__chev') && dc.classList.contains('cx-card--done'));
X.setup('leave'); id = A().v.trip.orderIds[0]; openCam(id); X.shutter(); click('[data-act="camclose"]');
t('4.3 close drops the photo, back on the trip screen', A().screen === 'trip' && !A().photo && S().orders[id].status === 'Pending' && !S().orders[id].proof);
openCam(id); X.ACT.back(); t('4.3 back action from the camera: the trip screen', A().screen === 'trip');
openCam(id); X.ACT.reopen(); t('4.3 reopen lands on the trip screen', A().screen === 'trip');
X.setup('camera'); id = A().v.trip.orderIds[0]; openCam(id);
t('4.4 prompt with the reason, over the sheet, no message', A().os && A().os.kind === 'cam' && A().screen === 'recipient' && document.querySelector('.os-dialog').innerText.includes(M.camWhy) && !toastText());
X.osChoose('cam-no'); t('4.4 not allowed: the camera screen opens in the state Camera is off, no toast, the order stays Pending', !A().os && A().screen === 'camera' && A().camOff && !toastText() && !!document.querySelector('.off') && document.querySelector('.off').innerText.includes('Camera is off') && document.querySelector('.off').innerText.includes(M.camOffLine) && !!document.querySelector('.off [data-act="gallery"]') && !!document.querySelector('.off [data-act="camon"]') && !document.querySelector('.shutter') && A().v.orders[id].status === 'Pending');
click('[data-act="camon"]'); t('4.4 Turn on camera asks the phone again', A().os && A().os.kind === 'cam'); X.osChoose('cam-yes'); t('4.4 allowed: the screen shows the camera', A().screen === 'camera' && !A().camOff && !!document.querySelector('.shutter'));
click('[data-act="camclose"]'); t('4.4 the back arrow leaves for the trip screen, the order stays Pending', A().screen === 'trip' && A().v.orders[id].status === 'Pending'); X.ACT.takecam(); X.ACT.nocamprompt(); openCam(id); t('4.4 no prompt: the state Camera is off at once, no prompt, no toast', A().screen === 'camera' && A().camOff && !A().os && !toastText());
click('[data-act="camon"]'); t('4.4 no prompt: Turn on camera opens the phone settings for the app', A().ext === 'settings'); Ph().cam.granted = true; click('[data-act="extclose"]'); t('4.4 back in the app with the camera allowed: the screen shows the camera', A().screen === 'camera' && !A().camOff);
click('[data-act="camclose"]'); X.ACT.camfault(); openCam(id); t('4.4 the camera does not open: the state Camera is off, no toast', A().screen === 'camera' && A().camOff && !toastText()); click('[data-act="camclose"]'); X.ACT.camfix && X.ACT.camfix();
X.setup('delnet'); id = A().v.trip.orderIds[0]; X.ACT.netoff(); openCam(id); t('4.5 no internet on the card: toast, the sheet does not open', failToast(M.delNoNet) && A().screen === 'trip' && !document.querySelector('.tm-sheet'));
X.ACT.neton(); openCam(id); X.shutter(); X.ACT.netoff(); X.confirm(); t('4.5 confirm offline: the review stays with the photograph', A().screen === 'review' && failToast(M.delNoNet) && !!A().photo);
X.ACT.neton(); X.confirm(); await sleep(1000); t('4.5 confirm again delivers', A().screen === 'trip' && S().orders[id].status === 'Delivered');
X.setup('nopos'); id = A().v.trip.orderIds[0]; openCam(id); X.shutter(); X.ACT.readfail(); X.confirm(); t('4.6 position cannot be read: review stays, toast', A().screen === 'review' && failToast(M.delTry) && !S().orders[id].proof);
X.setup('delsilent'); id = A().v.trip.orderIds[0]; openCam(id); X.ACT.silenton(); X.shutter(); X.confirm(); S().off += 10000; await sleep(600);
t('4.7 System silent: the card is under Delivered as if saved, no toast, the System still Pending', A().screen === 'trip' && inSec(id, 'Delivered') && !toastText() && S().orders[id].status === 'Pending' && A().kept.length === 1);
X.ACT.movedelivered(); X.ACT.silentoff(); await sleep(1500); t('4.7 the System refuses the kept delivery: the card is gone, a toast', !A().v.trip.orderIds.includes(id) && toastText() === M.moved1(id));
X.setup('gonephoto'); id = A().v.trip.orderIds[0]; openCam(id); X.shutter(); X.ACT.movehere(); t('4.8 moved in the review: the trip screen without the card, toast', A().screen === 'trip' && !A().photo && toastText() === M.moved1(id) && !card(id));
id = A().v.trip.orderIds[0]; openCam(id); X.ACT.cancelhere(); t('4.8 cancelled in the camera: the trip screen, the card under Cancelled, toast', A().screen === 'trip' && inSec(id, 'Cancelled') && toastText() === M.cancelled(id) && !S().orders[id].proof);
X.setup('already'); id = A().v.trip.orderIds[0]; openCam(id); X.shutter(); X.ACT.deliveredsilent(); X.confirm(); await sleep(1000); t('4.9 already delivered: a toast, no success toast', A().screen === 'trip' && toastText() === M.delAlready);

// ---- 1.2 to 1.7 the trip changes
X.setup('add'); id = A().v.trip.orderIds[0]; openCam(id); X.ACT.add(); t('1.2 added while in the camera: the driver stays, a toast', A().screen === 'camera' && toastText() === M.added('10248186') && !document.querySelector('#screen .tm-notice'));
click('[data-act="camclose"]'); t('1.2 the new card is at the bottom of Assigned and does not open; no End Trip slider and no footer bar; the heading has Scan orders', A().v.trip.orderIds.length === 6 && inSec('10248186', 'Assigned') && !card('10248186').querySelector('.cx-open') && A().v.trip.started && !txt().includes('End Trip') && !document.querySelector('#bar') && !!document.querySelector('#screen .sect__head [data-act="scanopen"]') && !document.querySelector('#bar [data-act="scanopen"]'));
X.setup('moved'); openCam(A().v.trip.orderIds[0]); X.ACT.moveone(); t('1.3 another order moved: the driver stays in the camera, a toast', A().screen === 'camera' && toastText().includes('was moved'));
X.setup('stalecard'); id = A().v.trip.orderIds[0]; X.ACT.movesilent(); t('1.5 the phone is not told', A().v.trip.orderIds.includes(id));
openCam(id); t('1.5 the card is refused: the trip screen without it, a toast', A().screen === 'trip' && toastText() === M.moved1(id) && !A().v.trip.orderIds.includes(id) && !card(id));
X.setup('staleconfirm'); id = A().v.trip.orderIds[0]; openCam(id); X.shutter(); X.ACT.movesilent(); X.confirm(); await sleep(1000); t('1.5 the confirmation is refused: nothing saved, a toast', A().screen === 'trip' && toastText() === M.moved1(id) && !S().orders[id].proof);
X.setup('last'); openCam(A().v.trip.orderIds[0]); X.ACT.moveall(); t('1.6 every order moved: the home screen, a toast', A().screen === 'home' && toastText() === M.tripMoved && !S().trip);
X.setup('end'); openSec('Rescheduled'); openSec('Cancelled'); { const rid = A().v.trip.orderIds.filter(i => A().v.orders[i].status === 'Rescheduled')[0], rc = rid && card(rid), cc = card(A().v.trip.orderIds.filter(i => A().v.orders[i].status === 'Cancelled')[0]);
  t('1 a rescheduled card is read-only like a cancelled one: no button, no overlay, the shorter card, the same structure', !!rc && rc.querySelectorAll('button').length === 0 && !rc.querySelector('.cx-open, .cx-acts, .cx-copy-inline') && rc.classList.contains('cx-card--done') && rc.className === cc.className && rc.children.length === cc.children.length);
  rc.click(); t('1 selecting a rescheduled card opens nothing', A().screen === 'trip' && !A().os); }
X.setup('cancel'); X.ACT.cancelother(); id = '10248163'; t('1.7 a cancelled card moves to Cancelled and is read-only', inSec(id, 'Cancelled') && toastText() === M.cancelled(id) && card(id).querySelectorAll('button').length === 0 && !card(id).querySelector('.cx-open'));
openCam(id); t('1.7 selecting it does nothing', A().screen === 'trip' && !A().os);
openCam(A().v.trip.orderIds[1]); X.shutter(); X.ACT.cancelhere(); t('1.7 cancelled in the review: the trip screen, a toast, nothing saved', A().screen === 'trip' && !A().photo && toastText().includes('was cancelled') && !Object.values(S().orders).some(o => o.proof));

// ---- the tags: the same form for Drop and Pickup, for COD and Prepaid
{ X.setup('open'); X.ACT.addpick(); const subs = [...document.querySelectorAll('#screen .rc__sub')].map(e => e.innerText);
  t('the line under an order: the type, Cold when it is cold, then the payment mode, separated by " • "', subs.every(s => /^(Drop|Pickup)( • Cold)? • (COD|Prepaid)$/.test(s)) && subs.some(s => s.startsWith('Pickup')) && subs.some(s => s.includes('Cold')));
  t('no tag on the card: the type, the payment mode and Cold are text', !document.querySelector('#screen .cx-card .tm-tag')); }

// ---- 7 the trip history: the order card
X.setup('hist'); click('[data-act="hist"]'); await sleep(1000); click('[data-act="histtrip"][data-id="12340"]'); await sleep(1000);
{ const hc = [...document.querySelectorAll('#screen .cx-card')]; const tg = c => c.querySelector('.rc__sub').innerText;
  t('7 history: one card for each order, with the trip screen\'s structure', hc.length === 3 && hc[0].querySelector('.cx-title').innerText === 'Order #10247901' && !!hc[0].querySelector('.rc__pin svg') && /₹/.test(hc[0].querySelector('.cx-amt').innerText) && hc[0].querySelector('.cx-addr__text').innerText.length > 20);
  t('7 history: the status first, then type, Cold and payment mode', tg(hc[0]) === 'Delivered • Drop • Prepaid' && tg(hc[1]) === 'Delivered • Drop • Cold • COD' && tg(hc[2]) === 'Rescheduled • Pickup • Prepaid');
  t('7 history: the pickup has a green pin; the cards have no button, no chevron, no overlay', !!hc[2].querySelector('.rc__pin--pick') && hc.every(c => c.querySelectorAll('button').length === 0 && !c.querySelector('[data-icon="chevron-right"]') && !c.querySelector('.cx-open')));
  t('7 history: the cards do not open', (hc[0].click(), A().screen === 'histtrip')); }
X.setup('end'); await slide('end'); { const h = S().history[S().history.length - 1];
  t('7 history: the System keeps the amount and the address with the trip', h.orders.length === 4 && h.orders.every(o => o.amt > 0 && o.addr && o.addr.length > 10));
  const before = JSON.stringify(h.orders.map(o => [o.amt, o.addr])); S().orders[h.orders[0].id].addr = 'Somewhere else'; S().orders[h.orders[0].id].amt = 1;
  t('7 history: the amount and the address do not change when the order changes later', JSON.stringify(S().history[S().history.length - 1].orders.map(o => [o.amt, o.addr])) === before); }

// ---- the solid pin: a filled shape with a hole, in the tile's colour, centred
{ X.setup('open'); const c = card(A().v.trip.orderIds[0]), pin = c.querySelector('.rc__pin'), body = pin.querySelector('.rc__body'), arrow = pin.querySelector('.rc__arrow');
  const probe = v => { const s = document.createElement('span'); s.style.color = 'var(' + v + ')'; document.body.appendChild(s); const col = getComputedStyle(s).color; s.remove(); return col; };
  t('the pin is filled with the red of the design system, with a white arrow', getComputedStyle(body).fill === probe('--tm-surface-error-strong') && getComputedStyle(arrow).stroke === probe('--tm-content-inverse') && getComputedStyle(arrow).fill === 'none');
  t('the pin is at least 40 px wide', pin.getBoundingClientRect().width >= 40);
  X.ACT.addpick(); const pk = card(A().v.trip.orderIds[A().v.trip.orderIds.length - 1]); t('a pickup pin is green', getComputedStyle(pk.querySelector('.rc__body')).fill === probe('--tm-surface-success-strong')); }

// ---- 5 GPS
X.setup('gpson'); t('5.1 GPS on: nothing about GPS on the trip screen', !txt().includes('GPS'));
X.setup('gpsoff'); X.ACT.assign(); t('5.2 GPS screen with the prompt and its reason', A().screen === 'gps' && txt().includes(M.gpsHead) && txt().includes(M.gpsBtn) && A().os.kind === 'loc' && document.querySelector('.os-dialog').innerText.includes(M.locWhy));
X.osChoose('loc-yes'); X.osChoose('sw-yes'); t('5.2 allowed: the trip screen', A().screen === 'trip');
X.setup('gpson'); openCam(A().v.trip.orderIds[0]); X.shutter(); X.ACT.locoff(); X.render(); t('5.2 GPS lost in the review: the GPS screen', A().screen === 'gps' && A().gpsFrom === 'review');
X.osChoose('sw-yes'); t('5.2 GPS back: the trip screen, the photograph dropped', A().screen === 'trip' && !A().photo);
X.setup('gpsdeny'); X.ACT.assign(); X.osChoose('loc-no'); t('5.3 not allowed: the GPS screen stays, no message', A().screen === 'gps' && !toastText());
X.setup('gpsnoprompt'); X.ACT.noloc(); X.ACT.assign(); t('5.4 no prompt: Open Settings', A().screen === 'gps' && txt().includes(M.gpsBtnSet));
X.setup('gpsbg'); X.ACT.bg(); X.render(); t('5.5 notification while the trip is started', txt().includes(M.notifTrip('12345'))); X.ACT.locoff(); X.render(); t('5.5 notification on GPS off', txt().includes(M.notifGps));

// ---- 2 the sliders still work
X.setup('cannotstart'); X.ACT.netoff(); await slide('start'); t('2.4 no internet at the start', failToast(M.startNoNet) && !S().trip.started);
X.setup('endpending');
t('2.7 an order is Pending: the slider End Trip is not shown, and there is no footer bar; the trip stays started', !document.querySelector('.tm-swipe') && !document.querySelector('#bar') && !txt().includes('End Trip') && !!S().trip && S().trip.started);
X.ACT.deliverall(); t('2.7 no order Assigned or Pending: the footer bar comes, with the slider End Trip', !!document.querySelector('#bar .tm-swipe[data-slider="end"]') && txt().includes('End Trip'));
X.setup('end'); await slide('end'); t('2.2 end the trip: the home screen', !S().trip && A().screen === 'home');

// ---- the trip screen keeps its place
X.setup('deliver'); id = A().v.trip.orderIds[2]; const body = document.querySelector('#screen .scr__body'); body.scrollTop = 260; const before = body.scrollTop;
openCam(id); X.shutter(); click('[data-act="camclose"]'); const after = document.querySelector('#screen .scr__body').scrollTop;
t('the trip screen keeps its place after the camera closes (' + before + ' to ' + after + ')', before > 100 && Math.abs(after - before) <= 2);

// ---- the copy icon follows the last word, whatever the address
{ X.setup('deliver'); const ids2 = A().v.trip.orderIds; const addrs = ['A-304, Mantri Residency, Bellandur, Bengaluru 560103', 'Flat 402, Shree Krishna Apartments, 15th Cross, Indiranagar, Bengaluru 560038', 'Wework Vaishnavi Signature, WeWork, Varthur Hobli, Bengaluru, Karnataka 560087, India', 'Plot 56'];
  let okLast = true, okBlock = true, okAlone = true; for (const a of addrs) { A().v.orders[ids2[0]].addr = a; X.render(); const c = card(ids2[0]), cp = c.querySelector('.cx-copy-inline').getBoundingClientRect(), nw = c.querySelector('.cx-nw'), nr = nw.getBoundingClientRect(), ad = c.querySelector('.rc__route').getBoundingClientRect(), tx = c.querySelector('.cx-addr__text').getBoundingClientRect();
    okLast = okLast && nw.innerText.trim() === a.split(' ').pop() && cp.left >= nr.left - 1 && cp.right <= nr.right + 1 && ad.height < 170;
    okBlock = okBlock && ad.height <= Math.max(tx.height + 8, 56) + c.querySelector('.rc__label').getBoundingClientRect().height + 44;
    okAlone = okAlone && nr.height < 24 && cp.top >= nr.top - 4; }
  t('the copy icon stays with the last word, never alone on a line, for 4 addresses (one word too)', okLast && okAlone);
  t('the address box is the label, the text and its padding, no more', okBlock); }

// ---- the guide
let bad = [];
for (const c of X.CASES) { try { X.setup(c.id); const acts = (c.steps || []).filter(s => typeof s === 'object').map(s => s.act); acts.forEach(a => { if (!X.ACT[a]) bad.push(c.id + ':' + a); }); } catch (e) { bad.push(c.id + ' ' + e.message); } }
t('every case sets itself up and every step button has an action (' + X.CASES.length + ' cases)', bad.length === 0);
if (bad.length) out.push('  ' + bad.join(', '));
const stale = X.CASES.filter(c => /slide Order Delivered|Order Delivered slider|order.s page|order page/i.test((c.steps || []).map(s => typeof s === 'string' ? s : s.label).join(' ') + ' ' + (c.see || []).join(' ')) && !/PRD v30|no order page|there is no order page|has no slider|what the order page held/i.test((c.see || []).join(' ')));
t('no case still sends the driver to an order page or a slider', stale.length === 0);
if (stale.length) out.push('  ' + stale.map(c => c.id).join(', '));

// PRD v39: the System records the driver's position at the start, at each confirmation and at the end, each with its time (Use Cases 2.1, 2.2, 2.7, 4.1, 6.1)
const same = (a, b) => !!a && !!b && a.lat === b.lat && a.lng === b.lng;
X.setup('assign'); X.ACT.assign(); X.ACT.scanall(); await slide('start');
t('6.1 the start: the System holds the time and the position, and the position is the first of the trip', !!S().trip.startedAt && !!S().trip.startPos && S().track.n === 1 && same(S().track.last, S().trip.startPos));
X.setup('add'); S().track.nextAt = Infinity; { const n0 = S().track.n, pid = A().v.trip.orderIds.filter(i => A().v.orders[i].status === 'Pending' && A().v.orders[i].type === 'Drop')[0];
  openCam(pid); X.shutter(); X.confirm(); await sleep(1000);
  t('4.1 / 6.1 a confirmation: the proof holds the position and the time, and it is also a position of the trip (one more, the latest)', S().orders[pid].status === 'Delivered' && !!S().orders[pid].proof.pos && !!S().orders[pid].proof.time && S().track.n === n0 + 1 && same(S().track.last, S().orders[pid].proof.pos));
  t('6.1 the System calculates no distance: it keeps no distance at all', S().track.dist === undefined && !('dist' in S().track)); }
X.setup('endpos'); S().track.nextAt = Infinity; { const n0 = S().track.n; await slide('end'); const h = S().history[S().history.length - 1];
  t('2.2 the end: the System holds the time and the position of the end, and it is the last position of the trip', !S().trip && !!h.endedAt && !!h.endPos && S().track.n === n0 + 1 && same(S().track.last, h.endPos)); }
X.setup('endpos'); X.ACT.readfail(); S().track.nextAt = Infinity; { const n0 = S().track.n, h0 = S().history.length; await slide('end');
  t('2.7 the position cannot be read: a toast, the trip stays started, nothing is sent', failToast(M.endPos) && !!S().trip && S().trip.started && S().history.length === h0 && S().track.n === n0 && !A().busy && !A().wait);
  X.ACT.readok(); await slide('end'); t('2.7 slide again once the phone can read its position: the trip ends', !S().trip && S().history.length === h0 + 1); }
t('2.7 the message is as the PRD says', M.endPos === "Trip Not Ended. Can't read your location. Try again.");

// PRD v40: a Pickup in case 1.1; scan sequence on the trip screen; delivery order in the history; no distance (Use Cases 1, 1.1, 6, 7)
X.setup('assign'); X.ACT.assign(); { const ids = A().v.trip.orderIds, pc = card(ids[1]);
  t('1.1 the five orders: four drops and, second, a Pickup', ids.length === 5 && S().orders[ids[1]].type === 'Pickup' && ids.filter(i => S().orders[i].type === 'Drop').length === 4);
  t('1.1 the Pickup card: green pin, the line starts with Pickup, no button and no Deliver before the start, nothing opens', !!pc.querySelector('.rc__pin--pick') && pc.querySelector('.rc__sub').innerText.startsWith('Pickup') && pc.querySelectorAll('[data-act="nav"], [data-act="copy"], [data-act="call"]').length === 0 && !pc.querySelector('.cx-open')); }
X.setup('historder'); S().track.nextAt = Infinity; { const ids = A().v.trip.orderIds.slice(), order = () => { openSec('Delivered'); return [...document.querySelectorAll('#screen .cx-card')].map(c => c.getAttribute('aria-label').replace('Order #', '')); };
  for (const k of [2, 0, 1]) { openCam(ids[k]); X.shutter(); X.confirm(); await sleep(1100); }
  t('1 the trip screen shows the delivered cards in scan sequence, not in the order they were delivered', order().join() === ids.join());
  await slide('end'); t('2.2 the trip ended', !S().trip && A().screen === 'home');
  click('[data-act="hist"]'); await sleep(1000); click('[data-act="histtrip"]'); await sleep(1000);
  t('7.1 the trip history shows the orders in the order they were delivered: third, first, second', order().join() === [ids[2], ids[0], ids[1]].join());
  t('7.1 the trip history shows no distance and no globe in the trip itself', !txt().includes('Distance') && !/\d+\.\d km/.test(txt()));
  click('[data-act="histtripback"]'); click('[data-act="histback"]'); }

// PRD v41: the splash screens (Use Case 8)
{ X.CFG.SPLASH_MS = 400;
  const sp = () => document.querySelector('#frame > .sp'), spText = () => sp() ? sp().innerText.replace(/\s+/g, ' ').trim() : '';
  const until = async (f, ms = 3000) => { const t0 = Date.now(); while (Date.now() - t0 < ms) { if (f()) return true; await sleep(20); } return false; };
  X.setup('splash'); X.ACT.assign();
  t('8.1 trip assigned: a light blue splash, a bike, "New Trip" and "5 orders", over the trip screen', !!sp() && sp().classList.contains('sp--assign') && spText() === 'New Trip 5 orders' && !!sp().querySelector('.art-bike') && A().screen === 'trip' && sp().style.getPropertyValue('--len') === '400ms');
  t('8.1 it goes by itself after its length, and the trip screen is there', await until(() => !sp(), 1500) && A().screen === 'trip' && secs().join() === 'Assigned (4),Pending (1)');
  X.ACT.reopen(); t('8.3 a phone that has shown the trip shows no splash again', !sp());
  X.setup('deliver'); { const pid = A().v.trip.orderIds.filter(i => A().v.orders[i].status === 'Pending' && A().v.orders[i].type === 'Drop')[0];
    openCam(pid); X.shutter(); X.confirm();
    t('8.1 order delivered: a light green splash, a check, "Order delivered" and the order number, no toast', await until(() => sp()) && sp().classList.contains('sp--deliver') && spText() === 'Order delivered Order #' + pid && !!sp().querySelector('.sp__disc') && !toastText() && inSec(pid, 'Delivered'));
    await until(() => !sp(), 1500); await sleep(300); t('8.1 after the splash the trip screen shows and still no toast', !sp() && A().screen === 'trip' && !toastText()); }
  X.setup('endpos'); await slide('end');
  t('8.1 trip ended: a white splash, a flag, "Trip ended" and nothing else, over the home screen', await until(() => sp()) && sp().classList.contains('sp--end') && spText() === 'Trip ended' && !!sp().querySelector('.art-flag') && A().screen === 'home');
  await until(() => !sp(), 1500);
  X.CFG.SPLASH_MS = 5000; X.setup('splashtap'); X.ACT.assign(); { const was = !!sp(); sp().click();
    t('8.2 a tap ends the splash at once and selects nothing', was && !sp() && A().screen === 'trip' && !A().os); }
  X.CFG.SPLASH_MS = 400;
  X.setup('splashclosed'); t('8.3 assigned while the app was closed: the phone knows nothing yet', !sp() && !A().v.trip);
  X.ACT.reopen(); t('8.3 the first opening: the app gets the trip and shows the splash, then the trip screen', !!sp() && sp().classList.contains('sp--assign') && A().screen === 'trip' && !!A().v.trip);
  await until(() => !sp(), 1500); X.ACT.reopen(); t('8.3 the second opening: no splash', !sp() && A().screen === 'trip');
  X.CFG.SPLASH_MS = 600; X.setup('splashwait'); X.ACT.assign(); X.ACT.add();
  t('8.4 a toast due while a splash shows waits: the new card is under the splash, no toast yet', !!sp() && !toastText() && document.querySelectorAll('#screen .cx-card').length === 6);
  t('8.4 when the splash ends the toast shows', await until(() => toastText(), 2000) && !sp() && toastText().includes('was added to your trip.'));
  X.CFG.SPLASH_MS = 300; X.setup('splashwait'); X.startSplash('deliver', { id: '10248163' }); X.startSplash('end');
  t('8.4 only one splash shows at a time: the second waits', document.querySelectorAll('#frame > .sp').length === 1 && sp().classList.contains('sp--deliver'));
  t('8.4 and it shows when the first has ended', await until(() => sp() && sp().classList.contains('sp--end'), 1500) && document.querySelectorAll('#frame > .sp').length === 1);
  await until(() => !sp(), 1500);
  X.CFG.SPLASH_MS = 400; X.setup('moved'); X.ACT.moveall();
  t('1.6 every order moved: the toast and no splash', !sp() && toastText() === M.tripMoved && A().screen === 'home');
  X.setup('add'); X.ACT.add(); t('1.2 an order added: a toast and no splash', !sp() && !!toastText());
  X.CFG.SPLASH_MS = 2500; }

// PRD v42: the home screen (Use Case 7, 7.1, 7.3, 7.6, 7.7)
{ X.CFG.SPLASH_MS = 1; const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'], fd = ts => { const d = new Date(ts); return d.getDate() + ' ' + MON[d.getMonth()] + ' ' + d.getFullYear(); };
  const latest = () => S().history.filter(h => h.started).sort((a, b) => b.startedAt - a.startedAt)[0], card = () => document.querySelector('[data-act="hist"]'), sub = () => card().querySelector('.tm-item__sub');
  X.setup('homeduty');
  t('7 home: the card has a clock in a brand tile, the title "Trip History", a chevron and the date of the last trip', !!card().querySelector('.tile--brand [data-icon="history"]') && card().querySelector('.tm-item__title').innerText === 'Trip History' && !!card().querySelector('.tm-item__chev') && !!sub() && sub().innerText === 'Last trip: ' + fd(latest().startedAt));
  t('7 home: the title "Welcome Rider" sits under the header, in the title row of the other screens (no back arrow), above the card', (() => { const tr = document.querySelector('#screen .tm-title-row'), h = tr && tr.querySelector('h1'), hd = document.querySelector('#screen .home-head'); return !!h && h.innerText.trim() === 'Welcome Rider' && !tr.querySelector('button') && tr.getBoundingClientRect().top >= hd.getBoundingClientRect().bottom - 1 && tr.getBoundingClientRect().bottom <= card().getBoundingClientRect().top + 1; })());
  t('7 home, on duty: the bike and "No trip right now" and "Your next trip opens here by itself."', !!document.querySelector('.ft--wait .art-bike') && document.querySelector('.ft--wait').innerText.replace(/\s+/g, ' ').trim() === 'No trip right now Your next trip opens here by itself.' && document.querySelectorAll('.ft--wait button, .ft--wait a').length === 0);
  X.onSlide('duty'); t('7.7 off duty: the two lines change at once, the bike stays', document.querySelector('.ft--wait').innerText.replace(/\s+/g, ' ').trim() === "You're off duty Go on duty to get trips." && !!document.querySelector('.ft--wait .art-bike') && txt().includes('Go On Duty'));
  X.onSlide('duty'); t('7.7 on duty again: they change back', document.querySelector('.ft--wait').innerText.replace(/\s+/g, ' ').trim() === 'No trip right now Your next trip opens here by itself.');
  X.setup('splash'); t('7.3 no trip taken: the card says "No trips yet" under its title', !!sub() && sub().innerText === 'No trips yet');
  X.setup('homeunread'); X.ACT.netoff(); X.ACT.reopen();
  t('7.6 the last trip cannot be read: the title only, no toast, the bike and the lines as usual, the card still there', !sub() && !toastText() && !!card() && !!document.querySelector('.ft--wait .art-bike') && card().querySelector('.tm-item__title').innerText === 'Trip History');
  X.ACT.neton(); X.ACT.reopen(); t('7.6 the connection is back: the line is back the next time the home screen shows', !!sub() && sub().innerText === 'Last trip: ' + fd(latest().startedAt));
  X.setup('endpos'); await slide('end'); t('7 after a trip ends the date is the date of that trip', A().screen === 'home' && !!sub() && sub().innerText === 'Last trip: ' + fd(latest().startedAt) && S().history.length === 1);
  X.CFG.SPLASH_MS = 2500; }

// the review screen's header can be read, and the phone's prompt is an overlay (a style fix, no PRD change)
{ X.CFG.SPLASH_MS = 1; X.setup('deliver'); { const pid = A().v.trip.orderIds.filter(i => A().v.orders[i].status === 'Pending' && A().v.orders[i].type === 'Drop')[0]; openCam(pid); X.shutter();
    const col = e => getComputedStyle(e).color, bg = getComputedStyle(document.querySelector('.cam--review')).backgroundColor;
    t('4.1 the review screen: its title and back arrow are not the colour of its background', col(document.querySelector('.cam--review .cam__title')) !== bg && col(document.querySelector('.cam--review .tm-btn--on-dark')) !== bg && document.querySelector('.cam--review .cam__title').innerText === 'Proof of delivery'); }
  X.setup('camera'); openCam(A().v.trip.orderIds[0]);
  t('4.4 the phone\'s own prompt is an overlay over the screen, with a scrim', !!document.querySelector('.os-scrim') && getComputedStyle(document.querySelector('.os-scrim')).position === 'absolute' && getComputedStyle(document.querySelector('.os-scrim')).backgroundColor !== 'rgba(0, 0, 0, 0)');
  X.CFG.SPLASH_MS = 2500; }

// PRD v45: the gallery (Use Cases 4, 4.4, 4.10)
{ X.CFG.SPLASH_MS = 1; const until = async (f, ms = 3000) => { const t0 = Date.now(); while (Date.now() - t0 < ms) { if (f()) return true; await sleep(20); } return false; };
  X.setup('gallery'); { const gid = A().v.trip.orderIds.filter(i => A().v.orders[i].status === 'Pending' && A().v.orders[i].type === 'Drop')[0]; openCam(gid);
    const gal = document.querySelector('.cam__bar [data-act="gallery"]'), sh = document.querySelector('.cam__bar .shutter');
    t('4.10 the camera screen has a Gallery button with a photo icon and its word, left of the round button', !!gal && !!sh && gal.querySelector('svg') && gal.innerText.trim() === 'Gallery' && gal.getBoundingClientRect().right <= sh.getBoundingClientRect().left);
    click('[data-act="gallery"]'); t('4.10 the phone\'s own picker opens, asking for no permission', A().ext === 'picker' && !A().os && document.querySelectorAll('[data-act="pick"]').length === 6);
    click('[data-act="extclose"]'); t('4.10 closing the picker returns to the camera screen with no message', A().ext === null && A().screen === 'camera' && !A().photo && !toastText() && !document.querySelector('.os-full'));
    click('[data-act="gallery"]'); click('[data-act="pick"][data-n="2"]');
    t('4.10 a chosen photo shows on the review screen with the tag "From gallery", Confirm and Retake', A().screen === 'review' && A().photo.src === 'gallery' && !!document.querySelector('.rev__tag') && document.querySelector('.rev__tag').innerText.trim() === 'From gallery' && !!document.querySelector('[data-act="confirm"]') && !!document.querySelector('[data-act="retake"]') && !S().orders[gid].proof);
    click('[data-act="retake"]'); t('4.2 Retake from a gallery photo returns to the camera screen, both sources offered', A().screen === 'camera' && !A().camOff && !!document.querySelector('.shutter') && !!document.querySelector('[data-act="gallery"]') && !S().orders[gid].proof);
    click('[data-act="shutter"]'); t('4.1 a photo from the camera has no tag', A().screen === 'review' && A().photo.src === 'camera' && !document.querySelector('.rev__tag'));
    click('[data-act="retake"]'); click('[data-act="gallery"]'); click('[data-act="pick"][data-n="3"]'); X.confirm();
    t('4.10 Confirm delivers the order as for a camera photo: the proof holds the position and the time', await until(() => S().orders[gid].status === 'Delivered', 3000) && !!S().orders[gid].proof.pos && !!S().orders[gid].proof.time && !toastText() && !document.querySelector('.rev__tag')); }
  X.setup('camera'); { const cid = A().v.trip.orderIds[0]; openCam(cid); X.osChoose('cam-no');
    click('[data-act="gallery"]'); click('[data-act="pick"][data-n="1"]');
    t('4.4 Choose from gallery in the state Camera is off: the review screen with the tag', A().screen === 'review' && !!document.querySelector('.rev__tag') && A().photo.src === 'gallery');
    click('[data-act="retake"]'); t('4.4 Retake returns to the state Camera is off, the order still Pending', A().screen === 'camera' && A().camOff && A().v.orders[cid].status === 'Pending');
    click('[data-act="camclose"]'); t('4.3 the back arrow leaves the state: the trip screen, the order Pending, nothing sent', A().screen === 'trip' && A().v.orders[cid].status === 'Pending' && !S().orders[cid].proof); }
  X.CFG.SPLASH_MS = 2500; }

// PRD v46: the recipient sheet (Use Cases 4, 4.1, 4.3, 4.4)
{ X.CFG.SPLASH_MS = 1; const until = async (f, ms = 3000) => { const t0 = Date.now(); while (Date.now() - t0 < ms) { if (f()) return true; await sleep(20); } return false; };
  const pressed = () => [...document.querySelectorAll('.tm-sheet .tm-chip')].filter(p => p.getAttribute('aria-pressed') === 'true').map(p => p.innerText.trim());
  X.setup('sheet'); { const sid = A().v.trip.orderIds.filter(i => A().v.orders[i].status === 'Pending' && A().v.orders[i].type === 'Drop')[0]; X.openOrder(sid);
    const sh = document.querySelector('.tm-sheet'), ttl = sh.querySelector('.tm-sheet__title'), pills = [...sh.querySelectorAll('.tm-chip')];
    t('4.1 the sheet: the title on one line, a close icon, no order number, the page dimmed behind it', ttl.innerText === 'Who is receiving the order?' && Math.round(ttl.getBoundingClientRect().height / parseFloat(getComputedStyle(ttl).lineHeight)) === 1 && !!sh.querySelector('.tm-sheet__close [data-icon="x"]') && !sh.innerText.includes('#') && !!document.querySelector('.tm-overlay'));
    t('4.1 six pills in order, none chosen', pills.map(p => p.innerText.trim()).join() === 'Customer,Family,Security,Neighbour,Left at door,Other' && pills.every(p => p.getAttribute('aria-pressed') === 'false'));
    const ta = sh.querySelector('#rcpNote');
    t('4.1 one note of two lines, empty, optional, at most 60 characters, larger than a line', !!ta && ta.rows === 2 && ta.value === '' && ta.maxLength === 60 && sh.querySelector('.tm-field__label').innerText === 'Note (optional)' && sh.querySelector('.tm-field__control').getBoundingClientRect().height > 48);
    const go = () => document.querySelector('[data-act="sheetgo"]');
    t('4.1 Continue is disabled until a pill is chosen', go().disabled === true);
    click('[data-act="pill"][data-v="Security"]'); t('4.1 one pill at a time; Continue is enabled', go().disabled === false && pressed().join() === 'Security');
    document.querySelector('#rcpNote').value = 'Ramesh, gate 2'; document.querySelector('#rcpNote').dispatchEvent(new Event('input', { bubbles: true })); click('[data-act="pill"][data-v="Left at door"]');
    t('4.1 the note stays when the pill changes, and is the same for every pill', document.querySelector('#rcpNote').value === 'Ramesh, gate 2' && pressed().join() === 'Left at door');
    click('[data-act="pill"][data-v="Security"]'); click('[data-act="sheetgo"]');
    t('4.1 Continue opens the camera screen with the recipient under the title; the sheet is gone', A().screen === 'camera' && !document.querySelector('.tm-sheet') && document.querySelector('.cam__sub').innerText === 'Order #' + sid + ' · Security');
    X.shutter(); t('4.1 the review screen is as before: the order only under the title, Confirm and Retake', document.querySelector('.cam--review .cam__sub').innerText === 'Order #' + sid && !!document.querySelector('[data-act="confirm"]') && !!document.querySelector('[data-act="retake"]'));
    click('[data-act="retake"]'); t('4.2 Retake keeps the recipient under the title', document.querySelector('.cam__sub').innerText.endsWith('Security'));
    X.shutter(); X.confirm(); await until(() => S().orders[sid].status === 'Delivered');
    t('4.1 Confirm saves the recipient and its note with the proof', S().orders[sid].status === 'Delivered' && S().orders[sid].proof.who === 'Security' && S().orders[sid].proof.note === 'Ramesh, gate 2' && !!S().orders[sid].proof.pos);
    t('4.1 the System view shows the recipient and its note', document.querySelector('#dock').textContent.includes('Security (Ramesh, gate 2)')); }
  X.setup('sheet'); { const cid = A().v.trip.orderIds.filter(i => A().v.orders[i].status === 'Pending' && A().v.orders[i].type === 'Drop')[0]; const closed = () => A().screen === 'trip' && !document.querySelector('.tm-sheet') && !A().sheet && !A().recipient && A().v.orders[cid].status === 'Pending' && !S().orders[cid].proof;
    X.openOrder(cid); document.querySelector('.tm-sheet__close').click(); t('4.3 the close icon closes the sheet: the trip screen, the order Pending, nothing kept', closed());
    X.openOrder(cid); document.querySelector('.tm-overlay').click(); t('4.3 a tap outside the sheet closes it', closed());
    X.openOrder(cid); X.ACT.back(); t('4.3 the phone\'s back action closes it', closed());
    X.openOrder(cid); { const h = document.querySelector('.tm-sheet__header'); h.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true, clientY: 300 })); document.dispatchEvent(new PointerEvent('pointerup', { bubbles: true, clientY: 400 })); } t('4.3 a swipe down closes it', closed());
    X.openOrder(cid); X.sheetPick('Neighbour'); X.sheetGo(); click('[data-act="camclose"]'); t('4.3 the back arrow on the camera drops the recipient too', closed());
    X.openOrder(cid); X.ACT.reopen(); t('4.3 closing the app on the sheet: the trip screen on reopening', closed());
    X.openOrder(cid); X.ACT.movehere(); t('4.8 the order moves while the sheet is open: the sheet closes, the trip screen, the toast', A().screen === 'trip' && !document.querySelector('.tm-sheet') && toastText() === M.moved1(cid));
  }
  X.setup('sheet'); { const cid = A().v.trip.orderIds[0]; X.openOrder(cid); X.ACT.cancelhere(); t('4.8 the order is cancelled while the sheet is open: the trip screen, the card under Cancelled, the toast', A().screen === 'trip' && !document.querySelector('.tm-sheet') && inSec(cid, 'Cancelled') && toastText() === M.cancelled(cid)); }
  X.setup('sheet'); { const cid = A().v.trip.orderIds[0]; X.openOrder(cid); X.ACT.add();
    const tt = document.querySelector('#frame > .tm-toast'), sh = document.querySelector('.tm-sheet');
    t('1.2 a toast while the sheet is open shows above it, and the sheet stays', A().screen === 'recipient' && !!tt && !!sh && tt.getBoundingClientRect().bottom <= sh.getBoundingClientRect().top + 1); }
  X.setup('sheet'); X.openOrder(A().v.trip.orderIds[0]); X.ACT.locoff(); X.render(); t('5.2 GPS lost on the sheet: the GPS screen', A().screen === 'gps' && A().gpsFrom === 'recipient');
  X.osChoose('sw-yes'); t('5.2 GPS back: the trip screen, the sheet dropped', A().screen === 'trip' && !A().sheet && !A().recipient);
  X.setup('sheet'); { const nid = A().v.trip.orderIds[0]; X.ACT.silenton(); X.openOrder(nid); X.sheetPick('Family'); X.sheetGo(); X.shutter(); X.confirm(); S().off += 10000; await sleep(600);
    t('4.7 System silent: the kept delivery holds the recipient', A().kept.length === 1 && A().kept[0].who === 'Family'); X.ACT.silentoff(); }
  X.CFG.SPLASH_MS = 2500; }
} catch (e) { out.push('ERROR ' + e.message + ' @ ' + (e.stack || '').split('\n').slice(0, 3).join(' | ')); }
const fails = out.filter(l => l.startsWith('FAIL') || l.startsWith('ERROR') || l.startsWith('  '));
return out.filter(l => !l.startsWith('PASS')).concat(['', out.filter(l => l.startsWith('PASS') || l.startsWith('FAIL')).length + ' checks, ' + out.filter(l => l.startsWith('PASS')).length + ' passed']).join('\n');
})()
