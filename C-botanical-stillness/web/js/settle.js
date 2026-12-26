/*!
 * Settle · standalone web prototype — small progressive behaviour.
 * Everything here is optional: the pages are complete static renders without it.
 *  - Appearance panel (Settings / Direction pages): theme preset, text size and reduce motion,
 *    applied through CSS variables (data-theme / data-size on the root) and remembered in localStorage.
 *  - Chips, switches and radio groups toggle their aria-pressed / aria-checked state.
 *  - Optional per-screen state graphs (js/<screen>-states.js) for Breathe, Companion, etc.
 */
(function () {
  'use strict';
  var CFG = {
  "presetSel": "button.pv3",
  "presetAttr": "aria-pressed",
  "sizes": [
    {
      "label": "Default",
      "v": "Default"
    },
    {
      "label": "Larger",
      "v": "Larger"
    },
    {
      "label": "Largest",
      "v": "Largest"
    },
    {
      "label": "Extra large",
      "v": "Extra large"
    }
  ],
  "defSize": "Default",
  "bigClass": null,
  "rmAttr": true,
  "letter": "C",
  "root": "rt",
  "themes": [
    "Moss & Clay",
    "Indigo Ink",
    "Charcoal Garden"
  ]
};
  var root = document.querySelector('.' + CFG.root);
  if (!root) return;
  var KEY = 'settle.web.' + CFG.letter;

  /* ---------- helpers ---------- */
  function txt(el) { return (el.textContent || '').replace(/\s+/g, ' ').trim(); }
  function all(sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); }
  function load() { try { return Object.assign({ theme: CFG.themes[0], size: CFG.defSize, rm: false }, JSON.parse(localStorage.getItem(KEY) || '{}')); } catch (e) { return { theme: CFG.themes[0], size: CFG.defSize, rm: false }; } }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) {} }
  var st = load();

  /* ---------- appearance panel ---------- */
  function presetBtns() {
    return all(CFG.presetSel).filter(function (b) { return CFG.themes.some(function (t) { return txt(b).indexOf(t) === 0; }); });
  }
  function sizeBtns() {
    return all('button').filter(function (b) {
      var t = txt(b), ok = CFG.sizes.some(function (s) { return s.label === t; });
      if (!ok || !b.parentNode) return false;
      var sib = all('button', b.parentNode).filter(function (x) { return CFG.sizes.some(function (s) { return s.label === txt(x); }); });
      return sib.length >= 3;
    });
  }
  function rmBtns() { return all('[role=switch][aria-label="Reduce motion"]'); }
  function apply() {
    root.setAttribute('data-theme', st.theme);
    root.setAttribute('data-size', st.size);
    if (CFG.rmAttr) root.setAttribute('data-rm', st.rm ? 'true' : 'false'); else root.classList.toggle('rm', !!st.rm);
    if (CFG.bigClass) root.classList.toggle(CFG.bigClass, st.size === CFG.sizes[3].v);
    presetBtns().forEach(function (b) {
      var on = txt(b).indexOf(st.theme) === 0;
      b.setAttribute(CFG.presetAttr, on ? 'true' : 'false');
    });
    sizeBtns().forEach(function (b) {
      var s = CFG.sizes.filter(function (z) { return z.label === txt(b); })[0];
      b.setAttribute('aria-pressed', s && s.v === st.size ? 'true' : 'false');
    });
    rmBtns().forEach(function (b) { b.setAttribute('aria-checked', st.rm ? 'true' : 'false'); });
  }
  function panelClick(e) {
    var b = e.target.closest && e.target.closest('button');
    if (!b) return false;
    var p = presetBtns().filter(function (x) { return x === b; })[0];
    if (p) { st.theme = CFG.themes.filter(function (t) { return txt(b).indexOf(t) === 0; })[0]; save(); apply(); return true; }
    var s = sizeBtns().filter(function (x) { return x === b; })[0];
    if (s) { st.size = CFG.sizes.filter(function (z) { return z.label === txt(b); })[0].v; save(); apply(); return true; }
    if (rmBtns().indexOf(b) > -1) { st.rm = !st.rm; save(); apply(); return true; }
    return false;
  }

  /* ---------- generic chips / switches / radios ---------- */
  function genericClick(e) {
    var t = e.target.closest && e.target.closest('button[aria-pressed],button[role=switch],button[role=radio],[role=tab]');
    if (!t || t.getAttribute('aria-disabled') === 'true') return;
    if (t.getAttribute('role') === 'switch') {
      t.setAttribute('aria-checked', t.getAttribute('aria-checked') === 'true' ? 'false' : 'true');
      return;
    }
    if (t.getAttribute('role') === 'tab') {
      var tabs = all('[role=tab]', t.parentNode);
      tabs.forEach(function (x) { x.setAttribute('aria-selected', x === t ? 'true' : 'false'); x.setAttribute('tabindex', x === t ? '0' : '-1'); });
      return;
    }
    var attr = t.hasAttribute('aria-checked') ? 'aria-checked' : 'aria-pressed';
    var sibs = all('button[' + attr + ']', t.parentNode).filter(function (x) { return x.parentNode === t.parentNode; });
    if (sibs.length >= 2) { sibs.forEach(function (x) { x.setAttribute(attr, x === t ? 'true' : 'false'); }); }
    else { t.setAttribute(attr, t.getAttribute(attr) === 'true' ? 'false' : 'true'); }
  }

  /* ---------- optional per-screen state graph (js/<screen>-states.js sets window.SETTLE_SCREEN) ---------- */
  var SS = window.SETTLE_SCREEN, cur = SS && SS.initial, remain = 0, iv = null, mins = 5;
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
  function pressedMins() {
    var b = all('button[aria-pressed=true]', root).filter(function (x) { return /^\d+ min$/.test(txt(x)); })[0];
    return b ? parseInt(txt(b), 10) : mins;
  }
  function prep(html) {
    if (!SS.minutes) return html;
    var d = SS.minutes;   // { base: 5 }
    return html.replace(new RegExp('\\b' + d.base + ' min\\b', 'g'), mins + ' min')
               .replace(new RegExp('\\b' + d.base + ' minutes\\b', 'g'), mins + ' minutes')
               .replace(new RegExp('\\bpa' + d.base + '\\b', 'g'), 'pa' + mins);
  }
  function setTimerText() {
    if (!SS.timer) return;
    var re = new RegExp(SS.timer.re), w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null), n;
    while ((n = w.nextNode())) {
      if (re.test(n.nodeValue)) {
        n.nodeValue = n.nodeValue.replace(re, Math.floor(remain / 60) + ':' + ('0' + (remain % 60)).slice(-2));
        break;
      }
    }
  }
  function render(name) {
    var prev = cur;
    if (SS.minutes && prev === SS.minutes.from) mins = pressedMins();
    cur = name;
    root.innerHTML = prep(SS.states[name]);
    if (SS.timer) {
      var T = SS.timer;
      if (T.tick.indexOf(name) > -1) {
        if (T.keep.indexOf(prev) < 0) remain = mins * 60;
        setTimerText();
        if (name === T.tick[0] || T.tick.indexOf(name) > -1) startTick();
      } else { stopTick(); }
      if (T.paused && T.paused.indexOf(name) > -1) stopTick();
    }
    if (SS.chat && name === SS.chat.base) { var lg = root.querySelector(SS.chat.log); if (lg) lg.innerHTML = ''; }
    var m = root.querySelector('main,[role=main]'); if (m && m.scrollTo) m.scrollTo(0, 0);
    document.dispatchEvent(new CustomEvent('settle:render', { detail: name }));
    apply();
  }
  function startTick() {
    stopTick();
    iv = setInterval(function () {
      remain -= 1;
      if (remain <= 0) { stopTick(); render(SS.timer.end); return; }
      setTimerText();
    }, 1000);
  }
  function stopTick() { if (iv) { clearInterval(iv); iv = null; } }
  function statesHandle(e) {
    if (!SS) return false;
    var t = e.target.closest && e.target.closest('button,a');
    if (!t) return false;
    var label = txt(t);
    if (SS.chat && chatHandle(e, t, label)) return true;
    var edges = SS.edges[cur] || {}, next = edges[label] || (SS.edges['*'] || {})[label];
    if (!next) return false;
    if (t.tagName === 'A' && t.getAttribute('href') && t.getAttribute('href').charAt(0) !== '#') return false;
    e.preventDefault();
    render(next);
    return true;
  }

  /* ---------- sample chat (Companion) ---------- */
  var busy = false;
  function sampleReply(text) {
    var C = SS.chat, t = text.toLowerCase();
    for (var i = 0; i < C.replies.length; i++) {
      var r = C.replies[i];
      if (new RegExp(r[0], 'i').test(t) && !(r[3] && new RegExp(r[3], 'i').test(t))) return { t: r[1], f: r[2] || '' };
    }
    var q = text.replace(/\s+/g, ' ').trim(); if (q.length > 70) q = q.slice(0, 67) + '...';
    return { t: C.fallback[0].replace('{q}', function () { return q; }), f: C.fallback[1] || '' };
  }
  function say(text) {
    var C = SS.chat; text = (text || '').trim();
    if (!text || busy) return;
    if (C.base && cur !== C.base) render(C.base);
    var log = root.querySelector(C.log); if (!log) return;
    log.insertAdjacentHTML('beforeend', C.user.replace('{t}', function () { return esc(text); }));
    var inp = root.querySelector(C.input); if (inp) inp.value = '';
    busy = true;
    setTimeout(function () {
      var r = sampleReply(text), extra = (r.f.split(',').filter(Boolean).map(function (k) { return C.extras[k] || ''; })).join('');
      log.insertAdjacentHTML('beforeend', C.bot.replace('{t}', function () { return esc(r.t); }).replace('{extra}', function () { return extra; }));
      busy = false;
      var m = root.querySelector('main,[role=main]'); if (m) m.scrollTop = m.scrollHeight;
    }, 1100);
  }
  function chatHandle(e, t, label) {
    var C = SS.chat;
    if (C.starters.indexOf(label) > -1 && t.tagName === 'BUTTON') { e.preventDefault(); say(label); return true; }
    if (t.matches(C.sendBtn)) { e.preventDefault(); var i = root.querySelector(C.input); say(i ? i.value : ''); return true; }
    return false;
  }
  document.addEventListener('keydown', function (e) {
    if (!SS || !SS.chat || e.key !== 'Enter' || e.shiftKey) return;
    var i = e.target; if (i && i.matches && i.matches(SS.chat.input)) { e.preventDefault(); say(i.value); }
  });
  window.SettleStates = { handle: statesHandle };

  document.addEventListener('click', function (e) {
    if (window.SettleStates && window.SettleStates.handle(e)) return;
    if (panelClick(e)) return;
    genericClick(e);
  });
  apply();
  document.documentElement.classList.add('js');
  window.Settle = { root: root, cfg: CFG, txt: txt, all: all, apply: apply, state: st };
  /* per-screen behaviour added by js/<screen>-states.js, loaded after this file */
  document.dispatchEvent(new Event('settle:ready'));
}());
