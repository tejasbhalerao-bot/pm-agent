/* Generates one JSON per building block, in the format of the doctor-app kit's components/*.json.
 * Runs inside the kit page (headless Chrome, see gen_components.py). It reads the AUTHORED css of the prototype
 * (values keep their var(--tm-...) form) and the live DOM of each screen state. Nothing here is typed by hand
 * except the list of blocks, their parts (selectors) and the rules text. */
(function () {
  var SID = {
    'Home': 'home_on-duty', 'Home, with history': 'home_history', 'Trip History': 'history_list',
    'Trip, assigned': 'trip_assigned', 'Scan orders': 'scan_default', 'Trip, ready to start': 'trip_ready-to-start',
    'Trip, started': 'trip_started', 'Trip, sections': 'trip_sections', 'Trip, ready to end': 'trip_ready-to-end',
    'Recipient sheet': 'recipient_sheet', 'Camera': 'camera_default', 'Review photo': 'review_default',
    'New trip splash': 'splash_new-trip', 'Logged out': 'welcome_logged-out'
  };
  var T = {};
  var TXT = 'p,span,h1,h2,h3,button,label,div';

  var DEFS = [
    { block: 'logo-header', name: 'LogoHeader', web: '.home-head', layer: 'molecule', interactive: true,
      rules: ['The logo file is locked. The lockup is the logo, a divider and the product name as text; it lives in this project, not in the design system.', 'Log out is a quiet button on the right. It is only on the home screen; Trip History shows the header without it.'],
      variants: [{ state: 'default', screen: 'Home', root: '.home-head', parts: { container: '', lockup: '.lockup', logo: '.lockup img', divider: '.lockup__sep', name: '.lockup__name', action: '.tm-btn' } }] },
    { block: 'trip-header', name: 'TripHeader', web: '.home-head--trip', layer: 'molecule', interactive: false,
      rules: ['One row: the lockup on the left and "Trip #id" on the right. No count and no title row (PRD v50, Use Case 1).'],
      variants: [{ state: 'default', screen: 'Trip, started', root: '.home-head--trip', parts: { container: '', lockup: '.lockup', logo: '.lockup img', divider: '.lockup__sep', name: '.lockup__name', tripId: '.trip-id' } }] },
    { block: 'section-title', name: 'SectionTitle', web: '.tm-section-title', layer: 'atom', interactive: false,
      rules: ['"Pending (n)". The count is the number of orders in the section. Assigned and Pending never fold.'],
      variants: [{ state: 'default', screen: 'Trip, started', root: '.tm-section-title', parts: { container: '' } }] },
    { block: 'fold-heading', name: 'FoldHeading', web: '.sect--fold', layer: 'molecule', interactive: true,
      rules: ['A heading that folds the cards below it. Delivered, Rescheduled and Cancelled fold; the driver may close them, and they stay closed until the trip ends.'],
      variants: [{ state: 'default', screen: 'Trip, ready to end', root: '.sect--fold', parts: { container: '', heading: '.sec-h', toggle: '.sec-toggle', label: '.sec-toggle .t', chevron: '.sec-toggle .tm-icon', list: '.tm-card-list' } }] },
    { block: 'order-card', name: 'OrderCard', web: '.cx-card', layer: 'molecule', interactive: true,
      rules: ['A tap anywhere on a Pending drop opens delivery, and so does the primary button Deliver at the bottom right of that card. Navigate, copy and the call icon are their own buttons and do not open it.', 'Only a Pending drop has Deliver. A Pickup card has Navigate, copy and the call icon, and no Deliver, no chevron: it does not open.', 'Before the trip starts the address is text: no copy, no Navigate, no call icon, no Deliver. They come with the start.', 'The done state (Assigned, Delivered, Cancelled, Rescheduled) is read-only: no chevron, no buttons, nothing opens.', 'The location pin is the one place colour means type, not state: red drop, green pickup, a snowflake badge when cold. [PROPOSED, pending the design team]'],
      variants: [
        { state: 'default', screen: 'Trip, started', root: '.cx-card', parts: { container: '', head: '.rc__head', pin: '.rc__pin', coldBadge: '.rc__cold', title: '.cx-title', sub: '.rc__sub', amount: '.cx-amt', chevron: '.rc__chev', route: '.rc__route', label: '.rc__label', address: '.cx-addrbtn', copyIcon: '.cx-copy-inline', navigate: '.rc__nav', call: '.rc__call', actions: '.cx-acts', deliver: '.cx-act' } },
        { state: 'done', screen: 'Trip, ready to end', root: '.cx-card--done', parts: { container: '', head: '.rc__head', pin: '.rc__pin', title: '.cx-title', sub: '.rc__sub', amount: '.cx-amt', route: '.rc__route', label: '.rc__label', address: '.cx-addr__text' } }] },
    { block: 'address-block', name: 'AddressBlock', web: '.rc__route', layer: 'molecule', interactive: true,
      rules: ['A tinted block inside the card (no border, no shadow). [PROPOSED, pending the design team: the rule says no card inside a card.]', 'Tapping anywhere on the address copies it; the copy icon sits inline after the last word and turns into a tick for 2 seconds.', 'At the right of the address: two round icon buttons, Navigate and then the call button (a phone icon, no text). Both come with the start of the trip.'],
      variants: [{ state: 'default', screen: 'Trip, started', root: '.rc__route', parts: { container: '', label: '.rc__label', address: '.cx-addrbtn', copyIcon: '.cx-copy-inline', navigate: '.rc__nav', call: '.rc__call' } }] },
    { block: 'swipe', name: 'Swipe', web: '.tm-swipe', layer: 'molecule', interactive: true,
      rules: ['Go On Duty, Start Trip and End Trip. One per context, in the footer bar.', 'Busy while the action is sent: the hint goes and the thumb shows a spinner.'],
      variants: [
        { state: 'go', screen: 'Trip, ready to start', root: '.tm-swipe', parts: { container: '', track: '.tm-swipe__track', fill: '.tm-swipe__fill', label: '.tm-swipe__label', hint: '.tm-swipe__hint', thumb: '.tm-swipe__thumb' } },
        { state: 'off', screen: 'Trip, ready to end', root: '.tm-swipe', parts: { container: '', track: '.tm-swipe__track', fill: '.tm-swipe__fill', label: '.tm-swipe__label', hint: '.tm-swipe__hint', thumb: '.tm-swipe__thumb' } }] },
    { block: 'action-bar', name: 'ActionBar', web: '#bar', layer: 'molecule', interactive: false,
      rules: ['Holds one control: the swipe, or Scan orders. Nothing floats over the list.'],
      variants: [{ state: 'default', screen: 'Trip, ready to start', root: '#bar', parts: { container: '' } }] },
    { block: 'title-row', name: 'TitleRow', web: '.tm-title-row', layer: 'molecule', interactive: false,
      rules: ['The screen title, under the header. On the home screen it reads "Welcome Rider": fixed text, no back arrow, not a button.', 'Trip History and a trip in it use the same row with a back arrow before the title.'],
      variants: [{ state: 'default', screen: 'Home', root: '.tm-title-row', parts: { container: '', title: '.tm-title-row__title' } },
        { state: 'with back', screen: 'Trip History', root: '.tm-title-row', parts: { container: '', back: '.tm-btn', title: '.tm-title-row__title' } }] },
    { block: 'home-card', name: 'HomeCard', web: '.histcard', layer: 'molecule', interactive: true,
      rules: ['The Trip History entry on the home screen: a brand tile, the title, the last trip and a chevron. A spinner replaces the chevron while it loads.'],
      variants: [{ state: 'default', screen: 'Home, with history', root: '.histcard', parts: { container: '', tile: '.tm-tile', main: '.tm-item__main', title: '.tm-item__title', sub: '.tm-item__sub', chevron: '.tm-item__chev' } }] },
    { block: 'state-screen', name: 'StateScreen', web: '.ft--wait', layer: 'molecule', interactive: false,
      rules: ['The empty state under the home card: an illustration, a line and a hint. "No trip right now" on duty, "You\'re off duty" off duty.'],
      variants: [{ state: 'default', screen: 'Home', root: '.ft--wait', parts: { container: '', art: '.ft__art', title: '.tm-text-body-lg-strong', hint: '.ft__sub' } }] },
    { block: 'button', name: 'Button', web: '.tm-btn', layer: 'atom', interactive: true,
      rules: ['One primary button per context. Deliver is the primary button of every Pending drop\'s card, so a trip screen can show several. [flagged for the design team]', 'The call is an icon button with no text, drawn like Navigate (a tinted disc). Every tap target is at least 48 points.'],
      variants: [
        { state: 'primary · lg', screen: 'Trip, assigned', root: '.tm-btn--primary.tm-btn--lg', parts: { container: '' } },
        { state: 'primary · deliver', screen: 'Trip, started', root: '.cx-act', parts: { container: '' } },
        { state: 'quiet', screen: 'Home', root: '.tm-btn--quiet', parts: { container: '' } },
        { state: 'icon · navigate', screen: 'Trip, started', root: '.rc__nav', parts: { container: '' } },
        { state: 'icon · call', screen: 'Trip, started', root: '.rc__call', parts: { container: '' } }] },
    { block: 'chip', name: 'Chip', web: '.tm-chip', layer: 'atom', interactive: true,
      rules: ['The six recipient pills: Customer, Family, Security, Neighbour, Left at door, Other. Exactly one is selected.'],
      variants: [{ state: 'default', screen: 'Recipient sheet', root: '.tm-chip', parts: { container: '' } }] },
    { block: 'sheet', name: 'Sheet', web: '.tm-sheet', layer: 'molecule', interactive: true,
      rules: ['The recipient sheet: "Who is receiving the order?", six pills and one optional note. The close icon, a tap outside or a swipe down closes it without confirming.'],
      variants: [{ state: 'default', screen: 'Recipient sheet', root: '.tm-sheet', parts: { container: '', header: '.tm-sheet__header', title: '.tm-sheet__title', close: '.tm-sheet__close', body: '.tm-sheet__body', chips: '.tm-chip-group', field: '.tm-field', fieldLabel: '.tm-field__label', fieldControl: '.tm-field__control' } }] },
    { block: 'camera-header', name: 'CameraHeader', web: '.cam__head', layer: 'molecule', interactive: true,
      rules: ['A back arrow, the title "Capture proof of delivery" and the order id under it, on the design system\'s dark surface. [stand-in: the phone draws its own camera]'],
      variants: [{ state: 'default', screen: 'Camera', root: '.cam__head', parts: { container: '', back: '.tm-btn', titles: '.cam__titles', title: '.cam__title', sub: '.cam__sub' } }] }
  ];

  /* ---------- authored css ---------- */
  function stripBlocks(css) {          // remove @media, @keyframes, @font-face, @supports blocks (brace matching)
    var out = '', i = 0;
    while (i < css.length) {
      if (css[i] === '@') {
        var j = css.indexOf('{', i); if (j < 0) break;
        var d = 1, k = j + 1; while (k < css.length && d > 0) { if (css[k] === '{') d++; else if (css[k] === '}') d--; k++; }
        i = k; continue;
      }
      out += css[i++];
    }
    return out;
  }
  function splitTop(s, ch) {
    var out = [], d = 0, cur = '', q = '';
    for (var i = 0; i < s.length; i++) {
      var c = s[i];
      if (q) { cur += c; if (c === q) q = ''; continue; }
      if (c === '"' || c === "'") { q = c; cur += c; continue; }
      if (c === '(' || c === '[') d++; if (c === ')' || c === ']') d--;
      if (c === ch && d === 0) { out.push(cur); cur = ''; } else cur += c;
    }
    if (cur.trim()) out.push(cur); return out;
  }
  var RULES = (function () {
    var css = stripBlocks(CSS), re = /([^{}]+)\{([^{}]*)\}/g, m, order = 0, rules = [];
    while ((m = re.exec(css))) {
      var decls = splitTop(m[2], ';').map(function (d) {
        var k = d.indexOf(':'); if (k < 0) return null;
        return { prop: d.slice(0, k).trim(), value: d.slice(k + 1).replace(/!important/g, '').trim() };
      }).filter(function (d) { return d && d.prop && !/^--/.test(d.prop); });
      splitTop(m[1], ',').forEach(function (sel) { rules.push({ sel: sel.trim().replace(/\s+/g, ' '), decls: decls, order: order }); });
      order++;
    }
    return rules;
  })();
  function spec(sel) {
    var s = sel, a = (s.match(/#[\w-]+/g) || []).length; s = s.replace(/#[\w-]+/g, '');
    var re = /\.[\w-]+|\[[^\]]+\]|:(?!:)[\w-]+(\([^)]*\))?/g, b = (s.match(re) || []).length; s = s.replace(re, '');
    var c = (s.match(/[a-zA-Z][\w-]*/g) || []).length; return a * 10000 + b * 100 + c;
  }
  var PSEUDO = [[/:active/g, 'pressed'], [/:focus-visible|:focus/g, 'focus'], [/(?<!:not\()\:disabled|\[disabled\]/g, 'disabled'], [/\[aria-busy="?true"?\]/g, 'busy'], [/\[aria-pressed="?true"?\]/g, 'selected']];
  function classify(sel) {
    if (/::|:before|:after|:hover|:first-child|:last-child|:nth/.test(sel)) return null;
    var st = 'default', base = sel;
    PSEUDO.forEach(function (p) { if (p[0].test(base)) { st = p[1]; base = base.replace(p[0], ''); } p[0].lastIndex = 0; });
    return { state: st, base: base.trim() || '*' };
  }
  function matches(el, sel) { try { return el.matches(sel); } catch (e) { return false; } }
  function collect(el) {               // authored declarations that apply to el, per state
    var best = {};                     // state -> prop -> {spec, order, value, idx}
    RULES.forEach(function (r) {
      if (r.sel === '*') return;                      // the global reset is not part of any block
      var c = classify(r.sel); if (!c) return;
      if (!matches(el, c.base)) return;
      var sp = spec(r.sel);
      r.decls.forEach(function (d, i) {
        var o = best[c.state] = best[c.state] || {}, cur = o[d.prop];
        if (!cur || sp > cur.spec || (sp === cur.spec && r.order >= cur.order)) o[d.prop] = { spec: sp, order: r.order, i: i, prop: d.prop, value: d.value };
      });
    });
    var out = {};
    Object.keys(best).forEach(function (s) { out[s] = Object.keys(best[s]).map(function (k) { return best[s][k]; }).sort(function (a, b) { return a.order - b.order || a.i - b.i; }); });
    return out;
  }
  function tokVal(name) {
    var v = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
    if (!v) return null;
    if (/^-?\d+(\.\d+)?px$/.test(v)) { var n = parseFloat(v); return n; }
    if (/^\d+ms$/.test(v)) return parseInt(v, 10);
    if (/^-?\d+(\.\d+)?$/.test(v)) return parseFloat(v);
    if (name === '--tm-font-family-plus-jakarta-sans' || name === '--tm-font') return v.split(',')[0].trim().replace(/"/g, '');
    return v;
  }
  function entry(prop, value, extra) {
    var toks = [], seen = {}, re = /var\((--tm-(?!core)[a-z0-9-]+)/g, m;
    while ((m = re.exec(value))) {
      if (seen[m[1]]) continue; seen[m[1]] = 1;
      var tv = tokVal(m[1]); if (tv === null) continue;
      toks.push({ native: nativeName(m[1]), web: m[1], value: tv });
    }
    var e = { property: prop, value: value, tokens: toks };
    if (!toks.length) {
      if (/#[0-9a-fA-F]{3,8}\b|rgba?\(/.test(value)) e.exception = 'Raw colour, not a token. [PROPOSED] ' + (extra || 'Needs a token before it is built.');
      else e.layout = true;
    }
    return e;
  }
  function round1(n) { return Math.round(n * 10) / 10; }
  function sizeOf(el) { var r = el.getBoundingClientRect(); return round1(r.width) + '×' + round1(r.height); }
  function hasText(el) { return [].some.call(el.childNodes, function (n) { return n.nodeType === 3 && n.textContent.trim(); }); }
  function inheritedFont(el) {         // font-family comes from an ancestor
    for (var a = el.parentElement; a; a = a.parentElement) {
      var c = collect(a).default || [], f = c.filter(function (d) { return d.prop === 'font-family'; })[0];
      if (f) return entry('font-family', f.value);
    }
    return null;
  }

  async function loadScreen(title) {
    var s = SCREENS.filter(function (x) { return x.t === title; })[0], box = document.createElement('div');
    box.style.cssText = 'position:absolute;left:-9999px;top:0;width:360px;height:640px'; document.body.appendChild(box);
    var f = makeFrame(box, s.run, { title: title });
    await new Promise(function (res) { var t = 0; (function chk() { var w = f.contentWindow; if (w && w.__proto && w.document.querySelector('#screen *')) return res(); if (t++ > 80) return res(); setTimeout(chk, 100); })(); });
    await wait(900);
    return { frame: f, box: box, w: f.contentWindow, id: SID[title] };
  }

  window.genAll = async function () {
    buildTM();
    var titles = SCREENS.map(function (s) { return s.t; }), pres = {}, shots = {};
    // pass 1: for each screen, which roots exist
    for (var ti = 0; ti < titles.length; ti++) {
      var sc = await loadScreen(titles[ti]); shots[titles[ti]] = sc;
      DEFS.forEach(function (d) {
        var any = d.variants.some(function (v) { return sc.w.document.querySelector(v.root); });
        if (any) (pres[d.block] = pres[d.block] || []).push(sc.id);
      });
    }
    var result = {}, missing = [];
    DEFS.forEach(function (d) {
      var parts = {}, states = {}, spec = {}, specTok = {};
      d.variants.forEach(function (v) {
        var sc = shots[v.screen], root = sc.w.document.querySelector(v.root);
        if (!root) { missing.push(d.block + '/' + v.state); return; }
        Object.keys(v.parts).forEach(function (pn) {
          var sel = v.parts[pn], el = sel === '' ? root : root.querySelector(sel); if (!el) return;
          var c = collect(el), p = parts[pn] = parts[pn] || { states: {} };
          var st = (c.default || []).map(function (x) { return entry(x.prop, x.value); });
          if (hasText(el) && !st.some(function (x) { return x.property === 'font-family'; })) { var inh = inheritedFont(el); if (inh) { inh.inherited = true; st.push(inh); } }
          p.states[v.state] = { seenIn: sc.id, styles: st, size: sizeOf(el) };
          (states[v.state] = states[v.state] || []).indexOf(pn) < 0 && states[v.state].push(pn);
          st.forEach(function (x) { x.tokens.forEach(function (t) { (specTok[v.state] = specTok[v.state] || {})[t.native] = 1; }); });
          ['pressed', 'focus', 'disabled', 'busy', 'selected'].forEach(function (k) {
            if (!c[k]) return;
            var forced = { pressed: ':active', focus: ':focus-visible', disabled: ':disabled', busy: '[aria-busy]', selected: '[aria-pressed]' }[k];
            var name = v.state === 'default' ? k : v.state + ' · ' + k;
            p.states[name] = { seenIn: 'forced ' + forced + ' on ' + sc.id + ' (no approved picture)', styles: c[k].map(function (x) { return entry(x.prop, x.value); }), changesOnly: true };
            (states[name] = states[name] || []).indexOf(pn) < 0 && states[name].push(pn);
            c[k].forEach(function (x) { entry(x.prop, x.value).tokens.forEach(function (t) { (specTok[name] = specTok[name] || {})[t.native] = 1; }); });
          });
        });
      });
      var ss = {};
      Object.keys(specTok).forEach(function (k) {
        var base = k.indexOf(' · ') < 0 && ['pressed', 'focus', 'disabled', 'busy', 'selected'].indexOf(k) < 0;
        ss[k] = base ? { look: 'As the screens draw it: see the parts below.', tokens: Object.keys(specTok[k]).sort(), source: 'measured from the built screens' }
          : { look: 'Changes only what the styles list under this state.', tokens: Object.keys(specTok[k]).sort(), source: 'authored styles of the prototype' };
      });
      var sstate = {};
      ['default', 'pressed', 'focus', 'disabled'].forEach(function (k) { sstate[k] = ss[k] || 'no change'; });
      Object.keys(ss).forEach(function (k) { if (!(k in sstate)) sstate[k] = ss[k]; });
      sstate.note = d.interactive ? 'Tappable. Every tap target is at least 48 points.' : 'Not tappable itself. Any button, chip or option inside it is its own block, with its own states.';
      var o = {
        block: d.block, name: d.name, rn: '<' + d.name + ' />', web: d.web, parts: parts,
        rules: d.rules.map(function (t) { return { section: 'Kit', text: t }; }),
        pictures: [], usedIn: pres[d.block] || [], states: states, layer: d.layer, interactive: d.interactive, stateSpec: sstate
      };
      result[d.block] = o;
    });
    Object.keys(shots).forEach(function (k) { shots[k].box.remove(); });
    return { components: result, missing: missing };
  };
})();
