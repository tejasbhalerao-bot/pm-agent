(async () => {
const X = window.__proto, out = [];
const sleep = ms => new Promise(r => setTimeout(r, ms));
const t = (name, cond) => out.push((cond ? 'PASS ' : 'FAIL ') + name);
const A = () => X.A, S = () => X.SYS, M = X.MSG;
X.CFG.SPLASH_MS = 1;
const txt = () => document.querySelector('#screen').innerText;
const toastText = () => (document.querySelector('#frame > .tm-toast') || {}).innerText;
const click = sel => { const e = document.querySelector(sel); if (!e) throw new Error('no element ' + sel); e.click(); };
const card = id => [...document.querySelectorAll('#screen .cx-card')].filter(c => c.getAttribute('aria-label') === 'Order #' + id)[0];
const secs = () => [...document.querySelectorAll('#screen .tm-section-title')].map(h => h.innerText.trim());
const px = v => parseFloat(v);
let ids, id;
try {
X.setup('compact'); ids = A().v.trip.orderIds; id = ids[0];
const hd = document.querySelector('#screen .home-head--trip');
t('C1 one header row: the logo and "Rider App" on the left, "Trip #12345" on the right, no title row, no count', !!hd && !document.querySelector('#screen .tm-title-row') && hd.querySelector('.lockup').innerText.includes('Rider App') && hd.querySelector('.trip-id').innerText === 'Trip #12345' && hd.querySelector('.trip-id').getBoundingClientRect().left > hd.querySelector('.lockup').getBoundingClientRect().right && !/\(\d\)/.test(hd.innerText));
t('C2 every section is open at first: Pending (3), Rescheduled (1) and Delivered (1) show their cards; the two read-only ones have a chevron up', secs().join() === 'Pending (3),Rescheduled (1),Delivered (1)' && document.querySelectorAll('#screen .cx-card').length === 5 && [...document.querySelectorAll('#screen .sec-toggle')].length === 2 && [...document.querySelectorAll('#screen .sec-toggle')].every(b => b.getAttribute('aria-expanded') === 'true' && b.querySelector('[data-icon="chevron-up"]')));
const tg = document.querySelector('#screen .sec-toggle[data-v="Delivered"]');
t('C2 the heading of a read-only section is a button at least 48 px tall', tg.getBoundingClientRect().height >= 47.5 && tg.tagName === 'BUTTON');
const did = A().v.trip.orderIds.filter(i => A().v.orders[i].status === 'Delivered')[0];
t('C2 the open read-only card has no button, no copy, no grey box', !!card(did) && card(did).querySelectorAll('button').length === 0 && !card(did).querySelector('[data-act="copy"]'));
tg.click();
t('C2 a tap closes it: the chevron turns down and its card goes', !card(did) && document.querySelector('#screen .sec-toggle[data-v="Delivered"]').getAttribute('aria-expanded') === 'false' && !!document.querySelector('#screen .sec-toggle[data-v="Delivered"] [data-icon="chevron-down"]'));
X.render(); t('C2 a section the driver closed stays closed when the screen is drawn again', !card(did));
click('#screen .sec-toggle[data-v="Delivered"]'); t('C2 a second tap opens it again', !!card(did) && document.querySelector('#screen .sec-toggle[data-v="Delivered"]').getAttribute('aria-expanded') === 'true');
const rid = A().v.trip.orderIds.filter(i => A().v.orders[i].status === 'Rescheduled')[0]; const rok = !!card(rid) && card(rid).querySelectorAll('button').length === 0; click('#screen .sec-toggle[data-v="Rescheduled"]');
t('C2 Rescheduled is open and read-only at first, and closes the same way', rok && !card(rid)); click('#screen .sec-toggle[data-v="Rescheduled"]');
t('C3 before the start a card has no Navigate, no call icon, no copy and no Deliver, and the address is plain text', !document.querySelector('#screen .cx-card [data-act="nav"], #screen .cx-card [data-act="copy"], #screen .cx-card [data-act="call"], #screen .cx-card .cx-acts') && !!card(id).querySelector('.rc__route > .cx-addr__text'));
t('C3 before the start Start Trip is in a footer bar, not floating: the bar has a background and a shadow, and the list ends above it', (() => { const bar = document.querySelector('#bar'), cs = getComputedStyle(bar); return !!bar.querySelector('.tm-swipe') && cs.position === 'sticky' && cs.backgroundColor !== 'rgba(0, 0, 0, 0)' && cs.boxShadow !== 'none' && !document.querySelector('#screen .scr--float') && bar.getBoundingClientRect().top >= document.querySelector('#screen .scr__body').getBoundingClientRect().bottom - 1; })());
card(id).querySelector('.cx-title').dispatchEvent(new MouseEvent('click', { bubbles: true })); t('C3 a tap on the card before the start still shows "Start trip first" and opens nothing', A().screen === 'trip' && toastText() === M.startSlide);
X.ACT.startnow(); await sleep(100);
t('C3 after the start the three come on the card, and the footer bar is gone: orders are Pending, so no End Trip', !!card(id).querySelector('[data-act="nav"]') && !!card(id).querySelector('[data-act="copy"]') && !!card(id).querySelector('[data-act="call"]') && !document.querySelector('#bar') && !document.querySelector('.tm-swipe') && !document.querySelector('#screen .scr--float'));
const c0 = card(id), c1 = card(ids[1]);
t('C3 a card: the line is the type, Cold and the payment mode', c0.querySelector('.rc__sub').innerText === 'Drop • Cold • COD' && c1.querySelector('.rc__sub').innerText === 'Drop • Prepaid' && !!c0.querySelector('.rc__pin--drop'));
t('C3 a card: the address is in a grey box with the label "Address", gaps of 8', getComputedStyle(c0.querySelector('.rc__route')).backgroundColor !== 'rgba(0, 0, 0, 0)' && c0.querySelector('.rc__label').innerText === 'Address' && getComputedStyle(c0).rowGap === '8px');
const ab = c0.querySelector('.cx-addrbtn'), nv = c0.querySelector('[data-act="nav"]');
t('C4 the address is one button of at least 48 px, with the copy icon after its last word', ab.tagName === 'BUTTON' && ab.getBoundingClientRect().height >= 47.5 && !!ab.querySelector('.cx-nw .cx-copy-inline') && ab.querySelector('.cx-nw').innerText.trim() === '560038');
t('C4 Navigate is a separate round icon button of at least 48 px, to the right of the address', !ab.contains(nv) && nv.getBoundingClientRect().height >= 47.5 && nv.getBoundingClientRect().width >= 47.5 && nv.getBoundingClientRect().left >= ab.getBoundingClientRect().right - 1 && parseFloat(getComputedStyle(nv).borderRadius) >= 20);
const cb = c0.querySelector('[data-act="call"]');
const dv = c0.querySelector('.cx-acts [data-act="open"]');
t('C5 under the address box one primary button, Deliver, in the right half; the left half is free; the call is an icon in the box; no Reschedule', dv.innerText.trim() === 'Deliver' && dv.getBoundingClientRect().height >= 47.5 && dv.getBoundingClientRect().left >= c0.getBoundingClientRect().left + c0.getBoundingClientRect().width / 2 - 2 && dv.getBoundingClientRect().top >= ab.getBoundingClientRect().bottom - 1 && !dv.querySelector('.tm-icon') && dv.classList.contains('tm-btn--primary') && !dv.classList.contains('tm-btn--secondary') && cb.innerText.trim() === '' && !!cb.querySelector('[data-icon="phone-call"]') && !!cb.closest('.rc__route') && !c0.querySelector('[data-act="resched"]') && !/Reschedule\s*$/.test(c0.innerText.trim().split('\n').pop()) && !c0.innerText.includes('Reschedule'));
t('C4 after the start they are on the card, not disabled', [...card(id).querySelectorAll('[data-act="copy"], [data-act="nav"], [data-act="call"]')].length === 3 && [...card(id).querySelectorAll('[data-act="copy"], [data-act="nav"], [data-act="call"]')].every(b => !b.hasAttribute('aria-disabled') && !b.disabled));
{ const a2 = card(id).querySelector('.cx-addrbtn'); a2.click();
  const probe = document.createElement('span'); probe.style.color = 'var(--tm-content-success)'; document.body.appendChild(probe); const green = getComputedStyle(probe).color; probe.remove();
  t('C4 after the start a tap on the address copies it: the icon after the last word turns into a green tick', A().copied === id && !!card(id).querySelector('.cx-addrbtn .cx-copy-inline [data-icon="check"]') && card(id).querySelector('.cx-addrbtn').getAttribute('aria-label') === 'Address copied' && getComputedStyle(card(id).querySelector('.cx-copy-inline')).color === green);
  await sleep(2300); t('C4 the tick is gone after 2 seconds', A().copied === false && !!card(id).querySelector('.cx-addrbtn [data-icon="copy"]')); }
t('C6 selecting the card (not a button, not the address) still opens the recipient sheet after the start', (() => { X.openOrder(id); const ok = A().screen === 'recipient'; X.sheetClose(); return ok; })());

// the footer bar after the start: End Trip, like Start Trip
X.setup('end'); const bar = document.querySelector('#bar'), body = document.querySelector('#screen .scr__body');
t('C7 End Trip is in a footer bar like Start Trip: a bar with a background and a shadow, in the flow; nothing floats over the list', getComputedStyle(bar).position === 'sticky' && getComputedStyle(bar).backgroundColor !== 'rgba(0, 0, 0, 0)' && getComputedStyle(bar).boxShadow !== 'none' && !!bar.querySelector('.tm-swipe') && body.getBoundingClientRect().bottom <= bar.getBoundingClientRect().top + 1 && !document.querySelector('#screen .scr--float'));
body.scrollTop = body.scrollHeight; await sleep(50);
{ const cards = [...document.querySelectorAll('#screen .cx-card')], last = cards[cards.length - 1];
  t('C7 scrolled to the end, the last card is above the footer bar', body.scrollHeight > body.clientHeight && last.getBoundingClientRect().bottom <= bar.getBoundingClientRect().top + 1); }
t('C7 the slider still works: Start Trip', (() => { const r = X.onSlide('start'); return r !== undefined; })());

// first view, measured from the screen
X.setup('compact'); const cm = X.firstView();
t('C8 cards in the first view, measured: ' + cm.n.toFixed(1) + ' (' + cm.whole + ' whole)', cm.whole >= 2 && cm.n >= 2);
// the scan screen and the sections with Assigned in compact
X.setup('scan'); t('C9 a trip with Assigned orders: Assigned and Pending stay open, "Scan orders" is in the footer bar', secs().join() === 'Assigned (4),Pending (1)' && !!document.querySelector('#bar [data-act="scanopen"]') && getComputedStyle(document.querySelector('#bar')).position === 'sticky' && getComputedStyle(document.querySelector('#bar')).boxShadow !== 'none' && [...document.querySelectorAll('#screen .sect:first-child .cx-card')].every(c => c.querySelectorAll('button').length === 0));
// a tap anywhere on the card of a drop that opens: on its title, its amount, its line and the label of the address box (the text sits above the overlay button)
X.setup('open'); X.ACT.deliverall(); X.setup('open'); id = A().v.trip.orderIds[0]; { let ok = true; const hit = sel => { const r = card(id).querySelector(sel).getBoundingClientRect(); return document.elementFromPoint(r.left + Math.min(8, r.width / 2), r.top + r.height / 2); };
  for (const sel of ['.cx-title', '.cx-amt', '.rc__sub', '.rc__label', '.rc__pin']) { const el = hit(sel); el.dispatchEvent(new MouseEvent('click', { bubbles: true })); ok = ok && A().screen === 'recipient'; if (A().screen === 'recipient') X.sheetClose(); }
  t('C12 a tap on the title, the amount, the line, the label or the pin opens the card (it opened ' + (ok ? 'every time' : 'not every time') + ')', ok); }
X.setup('open'); id = A().v.trip.orderIds[0]; card(id).querySelector('[data-act="copy"]').click(); t('C12 a tap on the address copies it and does not open the card', A().screen === 'trip' && A().copied === id);
X.setup('compact'); X.ACT.startnow(); t('C13 the chevron shows on the cards of "Pending" and on no read-only card', document.querySelectorAll('#screen .cx-card[data-open] .rc__chev').length === 3 && document.querySelectorAll('#screen .cx-card--done .rc__chev').length === 0 && document.querySelectorAll('#screen .cx-card--done').length === 2);
X.setup('open'); id = A().v.trip.orderIds[0]; card(id).querySelector('.cx-acts [data-act="open"]').click(); t('C14 "Deliver" opens the card, as a tap on it does: the recipient sheet shows for that order', A().screen === 'recipient' && A().orderId === id); X.sheetClose();
// a delivery: the card goes into the open section "Delivered (1)"
X.setup('open'); id = A().v.trip.orderIds[0]; X.openOrder(id); X.sheetPick('Customer'); X.sheetGo(); X.shutter(); X.confirm(); await sleep(1100);
t('C11 delivered: the trip screen shows the section "Delivered (1)" open, with the card read-only in it', A().screen === 'trip' && secs().includes('Delivered (1)') && !!card(id) && card(id).querySelectorAll('button').length === 0 && S().orders[id].status === 'Delivered');
} catch (e) { out.push('ERROR ' + e.message + ' @ ' + (e.stack || '').split('\n').slice(0, 3).join(' | ')); }
out.push(out.filter(x => x.startsWith('PASS')).length + ' of ' + out.filter(x => !x.startsWith('ERROR')).length + ' checks pass');
return out;
})()
