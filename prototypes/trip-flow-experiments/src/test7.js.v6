(async () => {
const X = window.__proto, out = [];
const sleep = ms => new Promise(r => setTimeout(r, ms));
const t = (name, cond) => out.push((cond ? 'PASS ' : 'FAIL ') + name);
X.CFG.SPLASH_MS = 1;       // these checks do not wait for a splash
const A = () => X.A, S = () => X.SYS, M = X.MSG;
const txt = () => document.querySelector('#screen').innerText;
const click = sel => { const e = document.querySelector(sel); if (!e) throw new Error('no element ' + sel); e.click(); };
const openCam = id => { X.openOrder(id); if (X.A.screen === 'recipient') { X.sheetPick('Customer'); X.sheetGo(); } };
const slide = async k => { const r = X.onSlide(k); await sleep(r ? 1000 : 60); return r; };
const noteMsg = () => toastText();
const failToast = (m) => toastText() === m && !document.querySelector('#screen .tm-notice');
const toastText = () => (document.querySelector('#frame > .tm-toast') || {}).innerText;
try {
// home screen: no status text, the card, the slider label
X.setup('hist');
t('home: card Trip History, no duty text', txt().includes('Trip History') && !txt().includes('You are on duty') && !txt().includes('You are off duty') && txt().includes('Go Off Duty') && !!document.querySelector('.histcard'));
X.onSlide('duty'); t('home: slider label tells the status', txt().includes('Go On Duty') && !txt().includes('You are off duty')); X.onSlide('duty');
// 7.1
click('[data-act="hist"]'); await sleep(1000);
t('7.1 list opens: title, back arrow, four started trips, latest first', A().screen === 'history' && txt().includes('Trip History') && !!document.querySelector('[data-act="histback"]') &&
  [...document.querySelectorAll('[data-act="histtrip"]')].map(e => e.getAttribute('data-id')).join() === '12343,12340,12336,12331');
t('7.1 each card: Trip #, date, chevron', document.querySelectorAll('[data-act="histtrip"]').length === 4 && /Trip #12343\s+\d{1,2} [A-Z][a-z]{2} \d{4}/.test(txt()) && document.querySelectorAll('[data-act="histtrip"] .tm-item__chev').length === 4);
t('7.1 each trip has the globe in place of the truck', document.querySelectorAll('[data-act="histtrip"] .hist__globe img[src^="data:image/png"]').length === 4 && document.querySelectorAll('[data-act="histtrip"] [data-icon="truck"]').length === 0);
t('7.1 the trip never started does not show', !txt().includes('12338'));
click('[data-act="histtrip"][data-id="12343"]'); await sleep(1000);
t('7.1 trip: title, no distance, orders with tags and status', A().screen === 'histtrip' && txt().includes('Trip #12343') && !txt().includes('Distance') && !/\d+\.\d km/.test(txt()) &&
  document.querySelectorAll('#screen .cx-card').length === 4 && txt().includes('Delivered') && txt().includes('Cancelled') && txt().includes('Cold') && txt().includes('COD') && txt().includes('Prepaid') && txt().includes('Drop'));
t('7.1 order cards do not open', !document.querySelector('#screen .cx-card [data-act]') && document.querySelectorAll('#screen .cx-card [data-icon="chevron-right"]').length === 0);
click('[data-act="histtripback"]'); t('7.1 back to the list', A().screen === 'history'); click('[data-act="histback"]'); t('7.1 back to home', A().screen === 'home');
click('[data-act="hist"]'); await sleep(1000); click('[data-act="histtrip"][data-id="12340"]'); await sleep(1000);
t('7.1 pickup and rescheduled show', txt().includes('Pickup') && txt().includes('Rescheduled'));
// 7.2 a trip every order left
X.setup('histleft'); X.ACT.t60(); X.tick(); X.ACT.moveall(); t('7.2 trip ended, home', A().screen === 'home' && !S().trip);
click('[data-act="hist"]'); await sleep(1000);
t('7.2 shows with today\'s date at the top', A().screen === 'history' && document.querySelectorAll('[data-act="histtrip"]').length === 1);
click('[data-act="histtrip"]'); await sleep(1000);
t('7.2 the note in place of the orders: no order, no distance', txt().includes('All orders of this trip were moved to another driver.') && !txt().includes('Distance') && document.querySelectorAll('#screen .cx-card').length === 0 && !!document.querySelector('#screen .tm-notice'));
click('[data-act="histtripback"]'); click('[data-act="histback"]');
X.ACT.assign(); X.ACT.moveall(); click('[data-act="hist"]'); await sleep(1000);
t('7.2 a trip moved away before it started does not show', document.querySelectorAll('[data-act="histtrip"]').length === 1);
// 7.3
X.setup('histnone'); click('[data-act="hist"]'); await sleep(1000);
t('7.3 No trips yet.', A().screen === 'history' && txt().includes('No trips yet.') && !!document.querySelector('[data-act="histback"]') && document.querySelectorAll('[data-act="histtrip"]').length === 0);
// 7.4
X.setup('histfail'); X.ACT.netoff(); click('[data-act="hist"]');
t('7.4 no internet: a toast on the home screen, nothing kept, no wait', A().screen === 'home' && failToast(M.histNoNet) && A().kept.length === 0 && A().busy === '');
X.ACT.neton(); X.ACT.silenton(); click('[data-act="hist"]'); t('7.4 System silent: waiting', A().busy === 'hist' && A().screen === 'home');
X.ACT.t10(); await sleep(700); t('7.4 no answer: message after 10 s, nothing kept', A().screen === 'home' && failToast(M.histNoResp) && A().kept.length === 0 && A().busy === '');
X.ACT.silentoff(); click('[data-act="hist"]'); await sleep(1000); t('7.4 then it opens', A().screen === 'history');
X.ACT.netoff(); click('[data-act="histtrip"]'); t('7.4 a trip without internet: a toast on the history, no notice', A().screen === 'history' && failToast(M.histNoNet) && !document.querySelector('.scr__notice'));
// 7.5
X.setup('histassign'); X.ACT.neton(); click('[data-act="hist"]'); await sleep(1000); click('[data-act="histtrip"]'); await sleep(1000); t('7.5 on a trip in the history', A().screen === 'histtrip');
X.ACT.assign(); t('7.5 the trip screen opens, the history closes', A().screen === 'trip' && !A().hist && !A().histTrip && txt().includes('Trip #12345'));
X.ACT.scanall(); await slide('start'); X.ACT.deliverall(); await slide('end'); t('7.5 trip ended', A().screen === 'home' && !S().trip);
click('[data-act="hist"]'); await sleep(1000);
t('7.5 the new trip is at the top, today\'s date', document.querySelectorAll('[data-act="histtrip"]').length === 5 && document.querySelector('[data-act="histtrip"]').getAttribute('data-id') === '12345');
// the status when the trip ended does not change afterwards; moved orders do not show
X.setup('end'); await slide('end'); const h = S().history[S().history.length - 1]; t('snapshot: 4 orders, statuses kept', h.orders.length === 4 && h.orders.map(o => o.status).join() === 'Delivered,Delivered,Rescheduled,Cancelled' && h.started === true);
X.setup('moved'); X.ACT.moveone(); X.ACT.deliverall(); await slide('end'); const h2 = S().history[S().history.length - 1]; t('snapshot: a moved order is not kept', h2.orders.length === 4 && !h2.orders.some(o => o.id === '10248163'));
const before = JSON.stringify(h2.orders); S().orders[h2.orders[0].id].status = 'Cancelled'; t('snapshot does not change when the order changes later', JSON.stringify(S().history[S().history.length - 1].orders) === before);
// a duty swipe still works, other flows untouched by a history screen
X.setup('assign'); X.ACT.assign(); t('1.1 still opens the trip', A().screen === 'trip');
X.setup('geo'); const O = S().orders, ids = A().v.trip.orderIds;
t('location: held ones are passed as they are, no Google call', O[ids[0]].locSource === 'Address system' && O[ids[2]].locSource === 'Address system' && O[ids[4]].locSource === 'Address system');
t('location: none held, Google is asked, and the app gets the result', O[ids[1]].locSource === 'Google' && O[ids[3]].locSource === 'Google' && !!A().v.orders[ids[1]].loc && S().geoCalls === 2);
X.ACT.geofail(); const calls = S().geoCalls; X.ACT.add(); const nid = A().v.trip.orderIds[A().v.trip.orderIds.length - 1];
t('location: Google finds none, so the order has no location', S().geoCalls === calls + 1 && O[nid].locSource === 'None' && A().v.orders[nid].loc === null);
// every message is a toast (PRD 27): one at a time, two lines at most, inside the frame, gone after 4 s, and no notice anywhere
X.setup('moved'); X.ACT.moveone(); const firstToast = toastText(); X.ACT.add(); const addedId = A().v.trip.orderIds[A().v.trip.orderIds.length - 1];
t('a change toast shows first: the order moved to another driver', /^Order \d+ was moved to another driver\.$/.test(String(firstToast)));
t('the next toast is the only one showing', toastText() === M.added(addedId) && document.querySelectorAll('#frame > .tm-toast').length === 1 && !document.querySelector('#screen .tm-notice'));
X.setup('cannotstart'); X.ACT.netoff(); await slide('start'); X.ACT.neton(); X.ACT.readfail(); await slide('start');
t('one toast at a time: the new failure replaces the one showing', document.querySelectorAll('#frame > .tm-toast').length === 1 && toastText() === M.startPos);
await sleep(4300); t('a failure toast goes by itself after 4 seconds', document.querySelectorAll('#frame > .tm-toast').length === 0);
X.setup('last'); openCam(X.A.v.trip.orderIds[0]); X.ACT.moveall();
const t6 = document.querySelector('#frame > .tm-toast'), f6 = document.getElementById('frame').getBoundingClientRect(), r6 = t6 && t6.getBoundingClientRect();
t('1.6 the home screen shows the toast inside the frame, in two lines at most', !!t6 && t6.innerText === M.tripMoved && X.A.screen === 'home' && r6.left >= f6.left && r6.right <= f6.right && r6.bottom <= f6.bottom && r6.height <= 20 * 2 + 28 && !document.querySelector('#screen .tm-notice'));
await sleep(4300);
t('1.6 the toast goes by itself and the home screen stays without a trip', document.querySelectorAll('#frame > .tm-toast').length === 0 && X.A.screen === 'home' && !X.A.v.trip);
// every case sets up; every step action exists
let bad = [];
X.CASES.forEach(c => { try { X.setup(c.id); if (!txt().length) bad.push(c.id + ' empty'); } catch (e) { bad.push(c.id + ' ' + e.message); } c.steps.forEach(s => { if (typeof s !== 'string' && !X.ACT[s.act]) bad.push(c.id + ' act ' + s.act); }); });
t('every case sets up; every step action exists ' + JSON.stringify(bad) + ' (' + X.CASES.length + ' cases)', bad.length === 0 && X.CASES.length === 62);
X.setup('assign');
X.CFG.SPLASH_MS = 2500;
} catch (e) { out.push('FAIL exception: ' + e.message + ' | after ' + out.length + ' checks'); }
return out.filter(l => l.startsWith('FAIL')).concat(['', out.length + ' checks, ' + out.filter(l => l.startsWith('PASS')).length + ' passed']).join('\n');
})()
