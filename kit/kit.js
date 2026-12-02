/* Compass Kit Library: kit.js
   Plain DOM, no framework. Every CK.x(options) returns an HTMLElement (some add methods to it, listed per element).
   Needs theme.css + theme.js (Theme Library) and kit.css. Call CK.init() once (adds body.ck). */
(function () {
  "use strict";
  var CK = { version: "1.0.0" };

  /* ---------- helpers ---------- */
  function h(tag, attrs) {
    var e = document.createElement(tag);
    if (attrs) Object.keys(attrs).forEach(function (k) {
      var v = attrs[k]; if (v == null || v === false) return;
      if (k === "class") e.className = v; else if (k === "text") e.textContent = v;
      else if (k === "html") e.innerHTML = v; else if (k.slice(0, 2) === "on" && typeof v === "function") e.addEventListener(k.slice(2), v);
      else e.setAttribute(k, v === true ? "" : v);
    });
    for (var i = 2; i < arguments.length; i++) add(e, arguments[i]);
    return e;
  }
  function add(e, c) { if (c == null || c === false) return; if (Array.isArray(c)) c.forEach(function (x) { add(e, x); }); else e.append(c instanceof Node ? c : String(c)); }
  function content(c) { return typeof c === "function" ? c() : c; }
  var uid = 0; function id(p) { return (p || "ck") + "-" + (++uid); }
  CK.h = h;
  /* scroll a sideways row so the chosen item shows, without moving the page */
  function reveal(box, item, smooth) { if (box.scrollWidth <= box.clientWidth) return; var pad = 24, l = item.offsetLeft - pad, r = item.offsetLeft + item.offsetWidth + pad;
    var to = l < box.scrollLeft ? l : r > box.scrollLeft + box.clientWidth ? r - box.clientWidth : null; if (to != null) box.scrollTo({ left: Math.max(0, to), behavior: smooth ? "smooth" : "auto" }); }

  /* ---------- icons (line, 24px grid) ---------- */
  var I = {
    home: '<path d="M4 11l8-6.5 8 6.5"/><path d="M6 9.5V19h12V9.5"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 3v2M12 19v2M4.2 4.2l1.4 1.4M18.4 18.4l1.4 1.4M3 12h2M19 12h2M4.2 19.8l1.4-1.4M18.4 5.6l1.4-1.4"/>',
    moon: '<path d="M19 14.5A7.5 7.5 0 0 1 9.5 5a7.5 7.5 0 1 0 9.5 9.5z"/>',
    todos: '<rect x="3.5" y="3.5" width="17" height="17" rx="5"/><path d="M8 12.5l2.6 2.6L16 9.5"/>',
    projects: '<path d="M3.5 7.5a2 2 0 0 1 2-2h4l2 2.5h7a2 2 0 0 1 2 2v7.5a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2z"/>',
    money: '<rect x="3" y="6" width="18" height="13" rx="3.5"/><path d="M3 10h18M15.5 14.5h2"/>',
    feed: '<path d="M4 5h16v11H9l-5 4z"/><path d="M8 9h8M8 12h5"/>',
    settings: '<path d="M4 7h10M18 7h2M4 17h4M12 17h8"/><circle cx="16" cy="7" r="2.2"/><circle cx="10" cy="17" r="2.2"/>',
    spark: '<path d="M12 3.5l1.8 5.2 5.2 1.8-5.2 1.8L12 17.5l-1.8-5.2L5 10.5l5.2-1.8z"/><path d="M18.5 15.5l.7 1.8 1.8.7-1.8.7-.7 1.8-.7-1.8-1.8-.7 1.8-.7z"/>',
    send: '<path d="M5 12h13M13 6l6 6-6 6"/>',
    mic: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21"/>',
    plus: '<path d="M12 5v14M5 12h14"/>', minus: '<path d="M5 12h14"/>',
    close: '<path d="M6 6l12 12M18 6L6 18"/>', check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
    back: '<path d="M15 5l-7 7 7 7"/>', left: '<path d="M15 6l-6 6 6 6"/>', right: '<path d="M9 6l6 6-6 6"/>',
    down: '<path d="M6 9l6 6 6-6"/>', up: '<path d="M6 15l6-6 6 6"/>',
    menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
    bell: '<path d="M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15z"/><path d="M10 20.5a2 2 0 0 0 4 0"/>',
    search: '<circle cx="11" cy="11" r="6.5"/><path d="M16 16l4 4"/>',
    star: '<path d="M12 4l2.4 5 5.4.7-4 3.8 1 5.4L12 16.3 7.2 18.9l1-5.4-4-3.8 5.4-.7z"/>',
    more: '<circle cx="6" cy="12" r="1.3"/><circle cx="12" cy="12" r="1.3"/><circle cx="18" cy="12" r="1.3"/>',
    trash: '<path d="M5 7h14M10 7V5h4v2M7 7l1 12h8l1-12"/>', edit: '<path d="M5 19l1-4 10-10 3 3-10 10z"/><path d="M14 7l3 3"/>',
    open: '<path d="M14 5h5v5M19 5l-8 8"/><path d="M17 14v5H5V7h5"/>', calendar: '<rect x="4" y="5.5" width="16" height="14" rx="3"/><path d="M4 10h16M9 3.5v4M15 3.5v4"/>',
    undo: '<path d="M9 7L4.5 11.5 9 16"/><path d="M5 11.5h9a5 5 0 0 1 0 10h-2"/>', palette: '<path d="M12 4a8 8 0 1 0 0 16c1.2 0 1.6-1 1-2s0-2.2 1.3-2.2H17a3 3 0 0 0 3-3A8.2 8.2 0 0 0 12 4z"/><circle cx="8" cy="11" r="1"/><circle cx="12" cy="8" r="1"/><circle cx="16" cy="11" r="1"/>',
    info: '<circle cx="12" cy="12" r="8.5"/><path d="M12 11v5M12 8v.01"/>'
  };
  CK.icons = Object.keys(I);
  CK.icon = function (name, label) {
    var s = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    s.setAttribute("viewBox", "0 0 24 24"); s.setAttribute("class", "ck-icon");
    if (label) { s.setAttribute("role", "img"); s.setAttribute("aria-label", label); } else s.setAttribute("aria-hidden", "true");
    s.innerHTML = I[name] || ""; return s;
  };
  function glyph(x) { if (x == null || x === "") return null; if (x instanceof Node) return x; return I[x] ? CK.icon(x) : h("span", { class: "ck-emoji", "aria-hidden": "true", text: x }); }

  /* ---------- page lock (nothing behind a pop-up scrolls) ---------- */
  var locks = 0, lockY = 0;
  function lock() { if (locks++ === 0) { lockY = window.scrollY; document.body.classList.add("ck-locked"); document.body.style.position = "fixed"; document.body.style.top = -lockY + "px"; document.body.style.left = "0"; document.body.style.right = "0"; } }
  function unlock() { if (locks > 0 && --locks === 0) { document.body.classList.remove("ck-locked"); document.body.style.position = ""; document.body.style.top = ""; document.body.style.left = ""; document.body.style.right = ""; window.scrollTo(0, lockY); } }

  /* is the on-screen keyboard showing? The visible area shrinks well below its tallest when it is. */
  var vvMax = 0;
  CK.keyboardUp = function () { var vv = window.visualViewport; if (!vv) return true; vvMax = Math.max(vvMax, vv.height); return vv.height < vvMax - 120; };
  if (window.visualViewport) { visualViewport.addEventListener("resize", function () { CK.keyboardUp(); }); window.addEventListener("orientationchange", function () { vvMax = 0; }); }
  CK.init = function (o) {
    o = o || {};
    document.body.classList.add("ck");
    /* the theme's moving background (candy in Glass, spun metal in Metallic, toys in Plastic, crystals in Mineral).
       It sits behind everything and never takes a tap. CK.init({ background: false }) leaves it out (an app with its own scene). */
    if (o.background !== false && !document.querySelector(".ck-bg")) {
      var bg = document.createElement("div"); bg.className = "ck-bg"; bg.setAttribute("aria-hidden", "true");
      for (var i = 0; i < 12; i++) bg.appendChild(document.createElement("i"));
      document.body.prepend(bg);
    }
    /* flares and sparkles (themes that have them set --flare-every "min max" in seconds): every main button, selected chip
       and tab gets its own random wait, then plays its light once (a random spot, angle and speed), then waits a new random time. */
    var FL = ".ck-btn--primary,.ck-iconbtn--primary,.ck-chip[aria-pressed='true'],.ck-chip[aria-checked='true'],.ck-seg-ind,.ck-dock-b[aria-current='page'],.ck-fab,.ck-switchrow[aria-checked='true'] .ck-switch";
    var cfg = null, rnd = function (a, b) { return a + Math.random() * (b - a); };
    var readCfg = function () { var cs = getComputedStyle(document.documentElement), ev = (cs.getPropertyValue("--flare-every") || "0").trim().split(/\s+/).map(Number);
      var du = (cs.getPropertyValue("--flare-dur") || "1").trim().split(/\s+/).map(Number);
      cfg = ev[0] > 0 ? { min: ev[0] * 1000, max: (ev[1] || ev[0]) * 1000, dmin: du[0] * 1000, dmax: (du[1] || du[0]) * 1000 } : null; };
    var tws = [].slice.call(document.querySelectorAll(".ck-bg i")).slice(6, 11); tws.forEach(function (t) { t.classList.add("ck-tw"); });
    var cands = [].slice.call(document.querySelectorAll(".ck-bg i")).slice(0, 8);
    var tick = function () {
      if (!cfg || document.hidden || (window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches)) return;
      var now = Date.now();
      [].forEach.call(document.querySelectorAll(FL), function (el) {
        if (!el.__fn) { el.__fn = now + rnd(0, cfg.max); return; }
        if (now < el.__fn) return;
        if (el.__fo) { el.classList.remove("is-flare"); el.__fo = false; el.__fn = now + rnd(cfg.min, cfg.max); }
        else { var d = Math.round(rnd(cfg.dmin, cfg.dmax)); el.style.setProperty("--fx", Math.round(rnd(10, 90)) + "%"); el.style.setProperty("--fy", Math.round(rnd(15, 85)) + "%");
          el.style.setProperty("--fa", Math.round(rnd(0, 360)) + "deg"); el.style.setProperty("--fdur", d + "ms"); el.classList.add("is-flare"); el.__fo = true; el.__fn = now + d + 60; }
      });
      /* Glass candy: fade out, move while invisible, fade back in elsewhere */
      if (document.documentElement.getAttribute("data-ck-theme") === "glass") cands.forEach(function (c) {
        if (!c.__fn) { c.__fn = now + rnd(4000, 18000); return; } if (now < c.__fn) return;
        if (!c.__out) { c.classList.add("is-gone"); c.__out = true; c.__fn = now + 2800; }
        else { c.style.setProperty("--x", Math.round(rnd(-8, 78)) + "vw"); c.style.setProperty("--y", Math.round(rnd(-4, 78)) + "vh"); c.classList.remove("is-gone"); c.__out = false; c.__fn = now + rnd(12000, 26000); }
      });
      if (document.documentElement.getAttribute("data-ck-theme") === "mineral") tws.forEach(function (t) {
        if (!t.__fn) { t.__fn = now + rnd(0, 4000); return; } if (now < t.__fn) return;
        if (t.__fo) { t.classList.remove("is-on"); t.__fo = false; t.__fn = now + rnd(1500, 7000); }
        else { t.style.setProperty("--x", Math.round(rnd(4, 92)) + "vw"); t.style.setProperty("--y", Math.round(rnd(6, 90)) + "vh"); t.classList.add("is-on"); t.__fo = true; t.__fn = now + rnd(500, 1100); }
      });
    };
    readCfg(); if (window.CKTheme) CKTheme.onChange(function () { setTimeout(readCfg, 0); });
    setInterval(tick, 200);
    if (!document.getElementById("ck-defs")) {
      var d = document.createElementNS("http://www.w3.org/2000/svg", "svg"); d.id = "ck-defs"; d.setAttribute("aria-hidden", "true");
      d.setAttribute("style", "position:absolute;width:0;height:0;overflow:hidden");
      d.innerHTML = '<defs><linearGradient id="ck-grad" x1="0" y1="0" x2="1" y2="1"><stop offset="0" style="stop-color:var(--a)"/><stop offset="1" style="stop-color:var(--b)"/></linearGradient></defs>';
      document.body.prepend(d);
    }
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") { var top = stack[stack.length - 1]; if (top) { e.preventDefault(); top.esc(); } } });
    /* a tap outside an optional pop-up only closes it: it doesn't press, focus or open what's underneath, even another
       pop-up's button (Matt, 29 Nov 2026; style guide rule 21). Pressing the pop-up's own button again closes it. */
    var swallow = false, block = false;
    document.addEventListener("pointerdown", function (e) { swallow = false; block = false;
      pops.slice().forEach(function (p) { if (!p.el.contains(e.target) && !(p.anchor && p.anchor.contains(e.target))) { p.close(); swallow = block = true; e.preventDefault(); } }); }, true);
    document.addEventListener("mousedown", function (e) { if (block) e.preventDefault(); }, true);
    document.addEventListener("focusin", function (e) { if (block && e.target.matches && e.target.matches("input,textarea,select,[contenteditable]")) e.target.blur(); }, true);
    document.addEventListener("click", function (e) { if (swallow) { swallow = false; e.preventDefault(); e.stopPropagation(); } setTimeout(function () { block = false; }, 0); }, true);
    document.addEventListener("keydown", function () { block = false; swallow = false; }, true);
    document.addEventListener("pointercancel", function () { swallow = false; }, true);
    /* on a touch screen, a text box with the keyboard up counts as a pop-up too: a tap (not a scroll) anywhere outside it
       and its own controls (send, clear, the -/+ beside a number) only hides the keyboard. Tapping another text box moves the
       cursor there. Only while the on-screen keyboard is really showing (CK.keyboardUp). */
    var TYPING = "input:not([type=button]):not([type=submit]):not([type=checkbox]):not([type=radio]):not([type=range]):not([type=hidden]),textarea,[contenteditable]";
    var GROUP = ".ck-composer,.ck-addrow-form,.ck-search,.ck-field-row,[data-ck-typing]";
    var kb = null, kbAt = 0;
    document.addEventListener("pointerdown", function (e) { kb = null;
      if (e.pointerType === "mouse" || swallow) return;
      var a = document.activeElement; if (!a || !a.matches || !a.matches(TYPING) || !CK.keyboardUp()) return;
      var t = e.target; if (!t.closest || a.contains(t) || t.closest(TYPING)) return;
      var g = a.closest(GROUP); if (g && g.contains(t)) return;
      kb = a; kbAt = Date.now();
    }, true);
    document.addEventListener("pointercancel", function () { kb = null; }, true);
    document.addEventListener("keydown", function () { kb = null; }, true);
    window.addEventListener("scroll", function () { kb = null; swallow = false; }, { capture: true, passive: true });
    document.addEventListener("mousedown", function (e) { if (kb) e.preventDefault(); }, true);
    document.addEventListener("click", function (e) { if (!kb) return; var a = kb; kb = null; if (Date.now() - kbAt > 1500) return; e.preventDefault(); e.stopPropagation(); a.blur(); }, true);
    return CK;
  };

  /* ---------- text ---------- */
  CK.text = function (o) { o = typeof o === "string" ? { text: o } : o; var cls = { display: "ck-display", h1: "ck-h1", h2: "ck-h2", h3: "ck-h3", body: "ck-text", small: "ck-small", label: "ck-label", muted: "ck-small ck-muted" }[o.kind || "body"];
    var tag = { display: "h1", h1: "h1", h2: "h2", h3: "h3", label: "p" }[o.kind] || "p"; return h(o.tag || tag, { class: cls, text: o.text }); };
  CK.bullets = function (o) { return h("ul", { class: "ck-bullets ck-small" }, (o.items || []).map(function (t) { return h("li", { text: t }); })); };
  CK.stack = function (o) { return h("div", { class: "ck-stack" + (o.gap ? " is-" + o.gap : "") }, content(o.items)); };
  CK.grid = function (o) { return h("div", { class: "ck-grid" }, content(o.items)); };

  /* ---------- buttons ---------- */
  CK.button = function (o) {
    var b = h(o.href ? "a" : "button", { class: "ck-btn" + (o.kind && o.kind !== "secondary" ? " ck-btn--" + o.kind : "") + (o.small ? " ck-btn--small" : "") + (o.block ? " ck-btn--block" : ""),
      type: o.href ? null : (o.submit ? "submit" : "button"), href: o.href, target: o.href ? "_blank" : null, rel: o.href ? "noopener" : null, disabled: o.disabled, onclick: o.onClick },
      glyph(o.icon), h("span", { text: o.label }));
    return b;
  };
  CK.iconButton = function (o) {
    return h("button", { class: "ck-iconbtn" + (o.kind ? " ck-iconbtn--" + o.kind : "") + (o.small ? " ck-iconbtn--small" : ""), type: "button", "aria-label": o.label, title: o.label, onclick: o.onClick }, glyph(o.icon));
  };
  CK.buttonBar = function (o) { return h("div", { class: "ck-btnbar" + (o.align === "end" ? " is-end" : "") + (o.fill ? " is-fill" : "") }, (o.buttons || []).map(function (b) { return b instanceof Node ? b : CK.button(b); })); };

  /* ---------- chips, tags, badge ---------- */
  CK.tag = function (o) { o = typeof o === "string" ? { label: o } : o; return h("span", { class: "ck-tag" + (o.tone ? " ck-tag--" + o.tone : "") }, glyph(o.icon), o.label); };
  CK.badge = function (o) { var n = typeof o === "object" ? o.value : o; return h("span", { class: "ck-badge", "aria-label": n + " new", text: n > 99 ? "99+" : String(n) }); };
  CK.chip = function (o) {
    var b = h("button", { class: "ck-chip", type: "button", "aria-pressed": o.on ? "true" : "false" }, glyph(o.icon), o.label);
    b.addEventListener("click", function () { var on = b.getAttribute("aria-pressed") !== "true"; if (o.toggle !== false) b.setAttribute("aria-pressed", String(on)); if (o.onClick) o.onClick(on); });
    return b;
  };
  /* chipRow: single choice (always holds a value) or multi (o.multi). o.reselect: tapping the chosen chip fires onChange again (for navigation). el.value / el.setValue(v) */
  CK.chipRow = function (o) {
    var multi = !!o.multi, val = multi ? (o.value || []).slice() : (o.value != null ? o.value : (o.options[0] && o.options[0].value));
    var row = h("div", { class: "ck-chiprow" + (o.wrap ? " is-wrap" : ""), role: multi ? "group" : "radiogroup", "aria-label": o.label });
    function paint() { [].forEach.call(row.children, function (c) { var on = multi ? val.indexOf(c.dataset.v) > -1 : c.dataset.v === String(val); c.setAttribute(multi ? "aria-pressed" : "aria-checked", String(on)); }); }
    o.options.forEach(function (op) {
      var c = h("button", { class: "ck-chip", type: "button", role: multi ? null : "radio", "data-v": String(op.value) }, glyph(op.icon), op.label);
      c.addEventListener("click", function () {
        if (multi) { var i = val.indexOf(c.dataset.v); if (i > -1) val.splice(i, 1); else val.push(c.dataset.v); } else { if (String(val) === c.dataset.v) { if (o.reselect && o.onChange) o.onChange(val); return; } val = op.value; }
        paint(); reveal(row, c, true); if (o.onChange) o.onChange(multi ? val.slice() : val);
      });
      row.append(c);
    });
    paint();
    var wrap = h("div", { class: "ck-chiprow-wrap" }, row);
    Object.defineProperty(wrap, "value", { get: function () { return multi ? val.slice() : val; } });
    wrap.setValue = function (v) { if (!multi && String(v) === String(val)) return; val = multi ? (v || []).slice() : v; paint(); var c = !multi && row.querySelector('[aria-checked="true"]'); if (c) reveal(row, c, true); };
    return wrap;
  };

  /* ---------- segmented tabs. el.value, el.setValue(v) ---------- */
  CK.segmented = function (o) {
    var val = o.value != null ? o.value : o.options[0].value, seg = h("div", { class: "ck-seg" + (o.scroll ? " is-scroll" : ""), role: "tablist", "aria-label": o.label }), ind = h("i", { class: "ck-seg-ind", "aria-hidden": "true" });
    seg.append(ind);
    var btns = o.options.map(function (op) {
      var b = h("button", { class: "ck-seg-b", type: "button", role: "tab", "data-v": String(op.value) }, op.label);
      b.addEventListener("click", function () { set(op.value, true); });
      b.addEventListener("keydown", function (e) { var i = btns.indexOf(b), n = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0; if (!n) return; e.preventDefault(); var nb = btns[(i + n + btns.length) % btns.length]; nb.focus(); nb.click(); });
      seg.append(b); return b;
    });
    function place() { var b = btns.filter(function (x) { return x.dataset.v === String(val); })[0]; if (!b || !b.offsetWidth) return;
      if (!o.scroll) { seg.classList.remove("is-scroll"); if (seg.scrollWidth > seg.clientWidth + 1) seg.classList.add("is-scroll"); }
      ind.style.width = b.offsetWidth + "px"; ind.style.transform = "translateX(" + b.offsetLeft + "px)"; reveal(seg, b); }
    function set(v, user) { val = v; btns.forEach(function (b) { var on = b.dataset.v === String(v); b.setAttribute("aria-selected", String(on)); b.tabIndex = on ? 0 : -1; }); place(); if (user && o.onChange) o.onChange(v); }
    set(val);
    /* the first time it gets a size, the highlight appears in place instead of sliding in from the left */
    var placed = false; function first() { if (!placed && ind.isConnected && seg.offsetWidth) { placed = true; ind.style.transition = "none"; place(); void ind.offsetWidth; ind.style.transition = ""; } else place(); }
    if (window.ResizeObserver) new ResizeObserver(first).observe(seg); else setTimeout(first, 50);
    Object.defineProperty(seg, "value", { get: function () { return val; } }); seg.setValue = function (v) { set(v); };
    return seg;
  };

  /* ---------- cards ---------- */
  CK.card = function (o) {
    var head = (o.title || o.meta || o.action) ? h("div", { class: "ck-card-head" }, glyph(o.icon), h("div", { class: "ck-card-titles" }, o.title ? h("h3", { class: "ck-h3", text: o.title }) : null, o.meta ? h("span", { class: "ck-small ck-muted", text: o.meta }) : null), o.action || null) : null;
    var c = h(o.onClick ? "button" : "section", { class: "ck-card" + (o.onClick ? " is-tap" : "") + (o.narrow ? " is-narrow" : ""), type: o.onClick ? "button" : null, onclick: o.onClick }, head, content(o.content));
    return c;
  };
  CK.tile = function (o) { return h("div", { class: "ck-tile" }, h("span", { class: "ck-tile-l", text: o.label }), h("span", { class: "ck-tile-v" }, o.value instanceof Node ? o.value : String(o.value)), o.sub ? h("span", { class: "ck-tile-s", text: o.sub }) : null); };
  CK.tiles = function (o) { return h("div", { class: "ck-tiles" }, (o.items || []).map(CK.tile)); };
  CK.callout = function (o) { return h("div", { class: "ck-callout" + (o.tone && o.tone !== "info" ? " ck-callout--" + o.tone : ""), role: o.tone === "danger" ? "alert" : "status" }, glyph(o.icon), h("div", { class: "ck-callout-body" }, o.title ? h("b", { text: o.title }) : null, o.text ? h("p", { text: o.text }) : null), o.action || null); };

  /* ---------- rows ---------- */
  CK.row = function (o) {
    var tag = o.href ? "a" : o.onClick ? "button" : "div";
    return h(tag, { class: "ck-row", type: tag === "button" ? "button" : null, href: o.href, target: o.href ? "_blank" : null, rel: o.href ? "noopener" : null, onclick: o.onClick },
      o.lead ? h("span", { class: "ck-row-lead", "aria-hidden": "true" }, glyph(o.lead)) : null,
      h("span", { class: "ck-row-main" }, h("span", { class: "ck-row-t", text: o.title }), o.meta ? h("span", { class: "ck-row-m", text: o.meta }) : null),
      (o.end != null || o.href || o.onClick || o.badge) ? h("span", { class: "ck-row-end" }, o.badge ? CK.badge(o.badge) : null, o.end instanceof Node ? o.end : (o.end != null ? h("span", { text: o.end }) : null), o.href ? CK.icon("open") : o.onClick ? CK.icon("right") : null) : null);
  };
  CK.list = function (o) { return h("div", { class: "ck-list", role: "list" }, (o.items || []).map(function (r) { var e = r instanceof Node ? r : CK.row(r); e.setAttribute("role", "listitem"); return e; })); };
  CK.event = function (o) {
    var e = h(o.onClick ? "button" : "div", { class: "ck-event", type: o.onClick ? "button" : null, onclick: o.onClick },
      h("span", { class: "ck-event-time" }, o.time || "All day", o.end ? h("small", { text: o.end }) : null),
      h("span", { class: "ck-event-main" }, h("b", { text: o.title }), o.where ? h("span", { text: o.where }) : null));
    if (o.colour) e.style.setProperty("--ev", o.colour); return e;
  };

  /* ---------- to-do. el.setDone(bool) ---------- */
  CK.todo = function (o) {
    var done = !!o.done, star = !!o.star;
    var tick = h("button", { class: "ck-tick", type: "button", role: "checkbox", "aria-checked": String(done), "aria-label": "Done: " + o.title }, CK.icon("check"));
    var st = h("button", { class: "ck-star", type: "button", "aria-pressed": String(star), "aria-label": "Star" }, CK.icon("star"));
    var meta = [];
    if (o.due) meta.push(h("span", { class: o.late ? "is-late" : null, text: o.due }));
    if (o.steps) meta.push(h("span", { text: "☰ " + o.steps }));
    if (o.where) meta.push(h("span", { text: o.where }));
    var body = h("button", { class: "ck-todo-b", type: "button", onclick: o.onOpen }, h("span", { class: "ck-todo-t", text: o.title }), meta.length ? h("span", { class: "ck-todo-m" }, meta) : null);
    var row = h("div", { class: "ck-todo" + (done ? " is-done" : "") }, tick, body, o.noStar ? null : st);
    tick.addEventListener("click", function () { row.setDone(!done); if (o.onToggle) o.onToggle(done); });
    st.addEventListener("click", function () { star = !star; st.setAttribute("aria-pressed", String(star)); if (o.onStar) o.onStar(star); });
    row.setDone = function (d) { done = !!d; tick.setAttribute("aria-checked", String(done)); row.classList.toggle("is-done", done); };
    return row;
  };

  /* ---------- check list (multi-select that keeps its ticks). el.value ---------- */
  CK.checks = function (o) {
    var val = (o.value || []).slice(), box = h("div", { class: "ck-checks", role: "group", "aria-label": o.label });
    o.options.forEach(function (op) {
      var v = String(op.value), b = h("button", { class: "ck-check", type: "button", role: "checkbox", "aria-checked": String(val.indexOf(v) > -1) }, h("span", { class: "ck-check-box" }, CK.icon("check")), h("span", { text: op.label }));
      b.addEventListener("click", function () { var i = val.indexOf(v); if (i > -1) val.splice(i, 1); else val.push(v); b.setAttribute("aria-checked", String(i < 0)); if (o.onChange) o.onChange(val.slice()); });
      box.append(b);
    });
    Object.defineProperty(box, "value", { get: function () { return val.slice(); } });
    return box;
  };

  /* ---------- notes ---------- */
  CK.note = function (o) { return h("button", { class: "ck-note", type: "button", onclick: o.onOpen }, h("p", { text: o.text }), o.meta ? h("small", { text: o.meta }) : null); };
  CK.notes = function (o) { return h("div", { class: "ck-notes" }, (o.items || []).map(function (n) { return n instanceof Node ? n : CK.note(n); })); };

  /* ---------- fold-open groups (one open at a time inside CK.groups). el.open(bool) ---------- */
  CK.group = function (o) {
    var bid = id("grp"), filled = false;
    var hdr = h("button", { class: "ck-group-h", type: "button", "aria-expanded": "false", "aria-controls": bid },
      o.lead ? h("span", { class: "ck-row-lead", "aria-hidden": "true" }, glyph(o.lead)) : null,
      h("span", { class: "ck-row-main" }, h("span", { class: "ck-row-t", text: o.title }), o.meta ? h("span", { class: "ck-row-m", text: o.meta }) : null),
      o.count != null ? h("span", { class: "ck-group-count", text: String(o.count) }) : null, h("span", { class: "ck-group-chev" }, CK.icon("down")));
    var inner = h("div", { class: "ck-group-in" }), body = h("div", { class: "ck-group-b", id: bid }, h("div", { inert: true }, inner));
    var g = h("section", { class: "ck-group" }, hdr, body);
    g.open = function (on) { on = !!on; if (on && !filled) { add(inner, content(o.content)); filled = true; } g.classList.toggle("is-open", on); hdr.setAttribute("aria-expanded", String(on)); body.firstChild.inert = !on; if (on && g.__set) g.__set(g); };
    g.isOpen = function () { return g.classList.contains("is-open"); };
    hdr.addEventListener("click", function () { g.open(!g.isOpen()); if (o.onToggle) o.onToggle(g.isOpen()); });
    if (o.open) g.open(true);
    return g;
  };
  CK.groups = function (o) {
    var box = h("div", { class: "ck-stack" }), items = (o.items || []).map(function (x) { return x instanceof Node ? x : CK.group(x); });
    items.forEach(function (g) { g.__set = function (me) { items.forEach(function (x) { if (x !== me && x.isOpen()) x.open(false); }); }; box.append(g); });
    return box;
  };

  /* ---------- add row: a quiet "+ Add" that turns into a text box in place ---------- */
  CK.addRow = function (o) {
    var wrap = h("div", { class: "ck-addrow-wrap" });
    function idle() { var b = h("button", { class: "ck-addrow", type: "button" }, CK.icon("plus"), o.label || "Add"); b.addEventListener("click", edit); wrap.replaceChildren(b); }
    function edit() {
      var inp = h("input", { class: "ck-input", type: "text", placeholder: o.placeholder || o.label || "Add", "aria-label": o.label || "Add", enterkeyhint: "done" });
      var f = h("form", { class: "ck-addrow-form" }, inp, CK.iconButton({ icon: "check", label: "Add", kind: "primary" }), CK.iconButton({ icon: "close", label: "Cancel", kind: "quiet", onClick: idle }));
      f.querySelector(".ck-iconbtn--primary").type = "submit";
      f.addEventListener("submit", function (e) { e.preventDefault(); var v = inp.value.trim(); if (v && o.onAdd) o.onAdd(v); if (o.keepOpen && v) { inp.value = ""; inp.focus(); } else idle(); });
      inp.addEventListener("keydown", function (e) { if (e.key === "Escape") { e.stopPropagation(); idle(); } });
      wrap.replaceChildren(f); inp.focus();
    }
    idle(); return wrap;
  };

  /* ---------- fields: label always above ---------- */
  function field(o, control, extra) {
    var fid = control.id || (control.id = id("f")), lab = h("label", { class: "ck-label", for: fid, text: o.label });
    if (!o.label) lab = null;
    var hint = o.hint ? h("span", { class: "ck-field-hint", id: fid + "-h", text: o.hint }) : null;
    if (hint) control.setAttribute("aria-describedby", fid + "-h");
    var f = h("div", { class: "ck-field" }, lab, extra || control, hint);
    f.control = control;
    f.setError = function (msg) { f.classList.toggle("is-error", !!msg); if (hint) hint.textContent = msg || o.hint || ""; else if (msg) { hint = h("span", { class: "ck-field-hint", text: msg }); f.append(hint); } };
    return f;
  }
  CK.input = function (o) {
    var inp = h(o.multiline ? "textarea" : "input", { class: "ck-input", type: o.multiline ? null : (o.type || "text"), placeholder: o.placeholder, name: o.name, inputmode: o.inputmode, autocomplete: o.autocomplete || "off" });
    inp.value = o.value != null ? o.value : "";
    if (o.onInput) inp.addEventListener("input", function () { o.onInput(inp.value); });
    if (o.onChange) inp.addEventListener("change", function () { o.onChange(inp.value); });
    return field(o, inp);
  };
  /* select: single choice from a list that opens as a kit pop-up. It always holds a value, or a placeholder that can't be
     chosen or submitted. el.value, el.setValue(v); o.name adds a hidden input for forms */
  CK.select = function (o) {
    var val = o.value != null ? String(o.value) : (o.placeholder ? "" : String(o.options[0].value));
    var txt = h("span"), btn = h("button", { class: "ck-input ck-selbtn", type: "button", "aria-haspopup": "listbox", "aria-expanded": "false" }, txt, CK.icon("down"));
    var hid = o.name ? h("input", { type: "hidden", name: o.name }) : null;
    function paint() { var op = o.options.filter(function (x) { return String(x.value) === val; })[0]; txt.textContent = op ? op.label : (o.placeholder || "Choose"); txt.classList.toggle("is-placeholder", !op); if (hid) hid.value = val; }
    btn.addEventListener("click", function () { CK.menu({ anchor: btn, matchWidth: true, title: o.label, items: o.options.map(function (op) { return { label: op.label, checked: String(op.value) === val, onSelect: function () { set(String(op.value), true); } }; }) }); });
    function set(v, user) { val = v; paint(); if (user && o.onChange) o.onChange(v); }
    Object.defineProperty(btn, "value", { get: function () { return val; } });
    paint();
    var f = field(o, btn, hid ? h("span", { class: "ck-selectwrap" }, btn, hid) : btn);
    Object.defineProperty(f, "value", { get: function () { return val; } }); f.setValue = function (v) { set(String(v)); };
    return f;
  };
  /* time: a list of times every o.step minutes (default 15) */
  CK.time = function (o) { var st = o.step || 15, opts = []; for (var m = 0; m < 1440; m += st) { var t = ("0" + Math.floor(m / 60)).slice(-2) + ":" + ("0" + m % 60).slice(-2); opts.push({ value: t, label: t }); }
    return CK.select(Object.assign({ placeholder: "Time" }, o, { options: opts })); };
  CK.number = function (o) {
    var step = o.step || 1, inp = h("input", { class: "ck-input", type: "text", inputmode: "decimal", value: o.value != null ? String(o.value) : "" });
    function bump(n) { var v = parseFloat(inp.value) || 0; v = Math.round((v + n * step) * 100) / 100; if (o.min != null) v = Math.max(o.min, v); if (o.max != null) v = Math.min(o.max, v); inp.value = step < 1 ? v.toFixed(2) : String(v); if (o.onChange) o.onChange(v); }
    inp.addEventListener("change", function () { if (o.onChange) o.onChange(parseFloat(inp.value) || 0); });
    var box = o.prefix ? h("span", { class: "ck-prefix" }, h("span", { text: o.prefix, "aria-hidden": "true" }), inp) : inp;
    return field(o, inp, h("div", { class: "ck-field-row" }, CK.iconButton({ icon: "minus", label: "Less", onClick: function () { bump(-1); } }), box, CK.iconButton({ icon: "plus", label: "More", onClick: function () { bump(1); } })));
  };
  /* date: the kit's own calendar pop-up (Monday first). Choosing a day applies and closes it. Arrows either side step a day.
     o: label, value "YYYY-MM-DD", time:true adds a time list beside it (value "YYYY-MM-DDTHH:MM"), arrows:false, onChange(value). el.value */
  var DFMT = new Intl.DateTimeFormat("en-GB", { weekday: "short", day: "numeric", month: "short", year: "numeric" }), MFMT = new Intl.DateTimeFormat("en-GB", { month: "long", year: "numeric" });
  function ymd(d) { return d.getFullYear() + "-" + ("0" + (d.getMonth() + 1)).slice(-2) + "-" + ("0" + d.getDate()).slice(-2); }
  function parse(v) { var m = /^(\d{4})-(\d{2})-(\d{2})/.exec(v || ""); return m ? new Date(+m[1], +m[2] - 1, +m[3], 12) : null; }
  CK.date = function (o) {
    var day = (o.value || "").slice(0, 10), tm = o.time ? CK.time({ label: null, value: (o.value || "").slice(11, 16) || null, onChange: function () { changed(); } }) : null;
    var txt = h("span"), btn = h("button", { class: "ck-input ck-selbtn", type: "button", "aria-haspopup": "dialog", "aria-expanded": "false" }, txt, CK.icon("calendar"));
    function value() { return day + (tm && tm.value ? "T" + tm.value : ""); }
    function paint() { var d = parse(day); txt.textContent = d ? DFMT.format(d) : (o.placeholder || "Choose a date"); txt.classList.toggle("is-placeholder", !d); }
    function changed() { paint(); if (o.onChange) o.onChange(value()); }
    function shift(n) { var d = parse(day) || new Date(); d.setDate(d.getDate() + n); day = ymd(d); changed(); }
    btn.addEventListener("click", function () {
      var cur = parse(day) || new Date(), view = new Date(cur.getFullYear(), cur.getMonth(), 1, 12), today = ymd(new Date());
      var lab = h("b", { class: "ck-cal-m", "aria-live": "polite" }), grid = h("div", { class: "ck-cal-g", role: "grid" });
      function draw() { lab.textContent = MFMT.format(view); var kids = ["M", "T", "W", "T", "F", "S", "S"].map(function (w) { return h("span", { class: "ck-cal-w", "aria-hidden": "true", text: w }); });
        var first = (view.getDay() + 6) % 7, n = new Date(view.getFullYear(), view.getMonth() + 1, 0).getDate();
        for (var k = 0; k < first; k++) kids.push(h("span"));
        for (var dd = 1; dd <= n; dd++) (function (dd) { var d = new Date(view.getFullYear(), view.getMonth(), dd, 12), v = ymd(d);
          kids.push(h("button", { class: "ck-cal-d" + (v === today ? " is-today" : ""), type: "button", "aria-pressed": String(v === day), "aria-label": DFMT.format(d), text: String(dd), onclick: function () { day = v; pop.close(); changed(); } })); })(dd);
        grid.replaceChildren.apply(grid, kids); }
      draw();
      var pop = CK.popover({ anchor: btn, title: o.label, cls: "is-cal", focusEl: function () { return grid.querySelector('[aria-pressed="true"]') || grid.querySelector(".is-today"); }, content: [h("div", { class: "ck-cal-h" }, CK.iconButton({ icon: "left", label: "Previous month", kind: "quiet", onClick: function () { view.setMonth(view.getMonth() - 1); draw(); } }), lab, CK.iconButton({ icon: "right", label: "Next month", kind: "quiet", onClick: function () { view.setMonth(view.getMonth() + 1); draw(); } })), grid,
        CK.buttonBar({ buttons: [{ label: "Today", small: true, onClick: function () { day = today; pop.close(); changed(); } }] })] });
    });
    paint();
    var box = tm ? h("div", { class: "ck-field-row ck-date-time" }, btn, tm) : btn;
    var row = o.arrows === false ? box : h("div", { class: "ck-field-row" }, CK.iconButton({ icon: "left", label: "Day before", onClick: function () { shift(-1); } }), box, CK.iconButton({ icon: "right", label: "Day after", onClick: function () { shift(1); } }));
    var f = field(o, btn, row); Object.defineProperty(f, "value", { get: value }); return f;
  };
  CK.search = function (o) {
    var inp = h("input", { class: "ck-input", type: "search", placeholder: o.placeholder || "Search", "aria-label": o.label || o.placeholder || "Search", enterkeyhint: "search" });
    var x = CK.iconButton({ icon: "close", label: "Clear", kind: "quiet", small: true, onClick: function () { inp.value = ""; x.hidden = true; if (o.onInput) o.onInput(""); } }); x.hidden = true;
    inp.addEventListener("input", function () { x.hidden = !inp.value; if (o.onInput) o.onInput(inp.value); });
    var w = h("div", { class: "ck-search" }, CK.icon("search"), inp, x); w.control = inp; return w;
  };
  CK.switch = function (o) {
    var on = !!o.checked, b = h("button", { class: "ck-switchrow", type: "button", role: "switch", "aria-checked": String(on) }, h("span", {}, o.label, o.hint ? h("small", { text: o.hint }) : null), h("span", { class: "ck-switch", "aria-hidden": "true" }));
    b.addEventListener("click", function () { on = !on; b.setAttribute("aria-checked", String(on)); if (o.onChange) o.onChange(on); });
    Object.defineProperty(b, "checked", { get: function () { return on; } }); return b;
  };
  /* multi-select drop-down: ticks are kept however it closes (tick, tap elsewhere, Escape) */
  CK.multiSelect = function (o) {
    var val = (o.value || []).slice(), btn = h("button", { class: "ck-msel", type: "button", "aria-haspopup": "true", "aria-expanded": "false" }, h("span"), CK.icon("down"));
    function paint() { var s = btn.firstChild, names = o.options.filter(function (x) { return val.indexOf(String(x.value)) > -1; }).map(function (x) { return x.label; });
      s.textContent = names.length ? (names.length > 2 ? names.length + " chosen" : names.join(", ")) : (o.placeholder || "Choose"); s.classList.toggle("is-placeholder", !names.length); }
    btn.addEventListener("click", function () { CK.popover({ anchor: btn, title: o.label, content: CK.checks({ options: o.options, value: val, label: o.label, onChange: function (v) { val = v; paint(); if (o.onChange) o.onChange(v.slice()); } }) }); });
    paint();
    var f = field(o, btn); Object.defineProperty(f, "value", { get: function () { return val.slice(); } }); return f;
  };
  CK.form = function (o) { var f = h("form", { class: "ck-stack is-loose", novalidate: true }, content(o.fields)); f.addEventListener("submit", function (e) { e.preventDefault(); if (o.onSubmit) o.onSubmit(new FormData(f)); }); return f; };

  /* ---------- pop-ups ----------
     Rules: nothing behind a pop-up scrolls; a tap outside an optional pop-up only closes it (it never presses what's behind);
     no pop-up puts the cursor in a text box when it opens, so the keyboard only comes up when Matt taps a box. */
  var stack = [], pops = [];
  /* sheet: needs attention. Grey backing; the grey does nothing; closes only by its own buttons (Escape = Cancel).
     o: title, content, actions:[button opts; onClick may return false to stay open], cancelLabel, onCancel. el.close() */
  CK.sheet = function (o) {
    var back = document.activeElement, scrim = h("div", { class: "ck-scrim" + (o.dialog ? " is-dialog" : "") });
    var head = h("div", { class: "ck-sheet-head" }, h("h2", { class: "ck-h2", id: id("sh"), text: o.title }), o.dialog ? null : CK.iconButton({ icon: "close", label: o.cancelLabel || "Close", onClick: cancel }));
    var acts = (o.actions || []).map(function (a) { var b = CK.button(Object.assign({}, a, { onClick: function () { if (a.onClick && a.onClick(card) === false) return; close(); } })); return b; });
    if (o.dialog || acts.length) acts.unshift(CK.button({ label: o.cancelLabel || "Cancel", onClick: cancel }));
    var card = h("div", { class: "ck-sheet" + (o.dialog ? " ck-dialog" : ""), role: "dialog", "aria-modal": "true", "aria-labelledby": head.firstChild.id },
      head, h("div", { class: "ck-sheet-body" }, content(o.content)), acts.length ? h("div", { class: "ck-sheet-foot" }, CK.buttonBar({ buttons: acts, align: "end", fill: o.dialog })) : null);
    scrim.append(card);
    var entry = { esc: cancel };
    function cancel() { if (o.onCancel) o.onCancel(); close(); }
    function close() { if (!scrim.isConnected) return; stack = stack.filter(function (x) { return x !== entry; }); scrim.classList.remove("is-in"); setTimeout(function () { scrim.remove(); }, 260); unlock(); if (back && back.focus) back.focus({ preventScroll: true }); if (o.onClose) o.onClose(); }
    card.close = close;
    document.body.append(scrim); lock(); stack.push(entry);
    requestAnimationFrame(function () { scrim.classList.add("is-in"); var f = card.querySelector(".ck-sheet-body .ck-btn, .ck-sheet-foot .ck-btn, .ck-iconbtn"); if (f) f.focus({ preventScroll: true }); });
    trap(card);
    return card;
  };
  function trap(card) { card.addEventListener("keydown", function (e) { if (e.key !== "Tab") return; var f = [].filter.call(card.querySelectorAll("button,[href],input,select,textarea,[tabindex]:not([tabindex='-1'])"), function (x) { return !x.disabled && x.offsetParent; }); if (!f.length) return; var a = f[0], z = f[f.length - 1]; if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); } else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); } }); }
  /* confirm: only for big or irreversible deletes. Resolves true / false. */
  CK.confirm = function (o) {
    return new Promise(function (res) { var done = false;
      CK.sheet({ dialog: true, title: o.title || "Are you sure?", content: o.text ? CK.text({ text: o.text, kind: "muted" }) : null, cancelLabel: o.cancelLabel || "Cancel",
        actions: [{ label: o.confirmLabel || "Delete", kind: o.danger === false ? "primary" : "danger", onClick: function () { done = true; res(true); } }], onClose: function () { if (!done) res(false); } });
    });
  };
  /* popover: optional. No backing, opens by its button; a tap anywhere else only closes it; pressing the same button
     again closes it. el.close() */
  CK.popover = function (o) {
    var open = pops.filter(function (p) { return p.anchor === o.anchor; })[0];
    pops.slice().forEach(function (p) { p.close(); });
    if (open) return null;
    var el = h("div", { class: "ck-pop" + (o.cls ? " " + o.cls : ""), role: o.role || "dialog", "aria-label": o.title }, o.title ? h("p", { class: "ck-label ck-pop-title", text: o.title }) : null, content(o.content));
    var entry = { el: el, anchor: o.anchor, close: close, esc: close };
    function close() { if (!el.isConnected) return; pops = pops.filter(function (x) { return x !== entry; }); stack = stack.filter(function (x) { return x !== entry; }); el.remove(); unlock(); window.removeEventListener("resize", close); if (o.anchor) { o.anchor.setAttribute("aria-expanded", "false"); } if (o.onClose) o.onClose(); }
    el.close = close;
    document.body.append(el); lock(); pops.push(entry); stack.push(entry); window.addEventListener("resize", close);
    if (o.anchor && o.matchWidth) el.style.minWidth = Math.min(o.anchor.getBoundingClientRect().width, document.documentElement.clientWidth - 24) + "px";
    if (o.anchor) { o.anchor.setAttribute("aria-expanded", "true"); var r = o.anchor.getBoundingClientRect(), w = el.offsetWidth, ht = el.offsetHeight, vw = document.documentElement.clientWidth, vh = window.innerHeight, g = 12;
      var left = o.align === "end" ? r.right - w : r.left; left = Math.max(g, Math.min(left, vw - w - g));
      /* below the button if it fits, else above, else as much as fits on screen (its own content scrolls) */
      if (ht > vh - 2 * g) { el.style.maxHeight = (vh - 2 * g) + "px"; ht = vh - 2 * g; }
      var top = r.bottom + 6; if (top + ht > vh - g) top = r.top - ht - 6 > g ? r.top - ht - 6 : vh - ht - g;
      el.style.left = left + "px"; el.style.top = Math.max(g, top) + "px"; }
    requestAnimationFrame(function () { el.classList.add("is-in"); if (o.focus === false) return; var f = (o.focusEl && o.focusEl()) || el.querySelector("button"); if (f) { f.focus({ preventScroll: true }); if (f.scrollIntoView && el.scrollHeight > el.clientHeight) f.scrollIntoView({ block: "center" }); } });
    return el;
  };
  /* menu: a popover of big tappable rows. items: [{label, icon, danger, checked, onSelect} | "-"]. Choosing applies and closes. */
  CK.menu = function (o) {
    var el, list = h("div", { role: "menu" }, o.items.map(function (it) {
      if (it === "-") return h("div", { class: "ck-menu-sep", role: "separator" });
      return h("button", { class: "ck-menu-i" + (it.danger ? " is-danger" : ""), type: "button", role: it.checked != null ? "menuitemradio" : "menuitem", "aria-checked": it.checked != null ? String(!!it.checked) : null,
        onclick: function () { if (el) el.close(); if (it.onSelect) it.onSelect(); } }, glyph(it.icon), h("span", { text: it.label }), it.checked ? h("span", { style: "margin-left:auto" }, CK.icon("check")) : null);
    }));
    el = CK.popover({ anchor: o.anchor, title: o.title, content: list, role: "presentation", align: o.align, matchWidth: o.matchWidth, focusEl: function () { return list.querySelector('[aria-checked="true"]'); } });
    return el;
  };

  /* ---------- toast: Undo toasts stay 5 s, plain ones 2 s, at most 3 on screen ---------- */
  var toastBox = null;
  CK.toast = function (o) {
    o = typeof o === "string" ? { message: o } : o;
    if (!toastBox || !toastBox.isConnected) { toastBox = h("div", { class: "ck-toasts", role: "status", "aria-live": "polite" }); document.body.append(toastBox); }
    while (toastBox.children.length >= 3) toastBox.firstChild.remove();
    var t = h("div", { class: "ck-toast" }, h("span", { text: o.message }));
    if (o.action) t.append(CK.button({ label: o.action.label || "Undo", kind: "quiet", small: true, icon: o.action.icon || "undo", onClick: function () { o.action.onClick && o.action.onClick(); gone(); } }));
    toastBox.append(t); requestAnimationFrame(function () { t.classList.add("is-in"); });
    var timer = setTimeout(gone, o.ms || (o.action ? 5000 : 2000));
    function gone() { clearTimeout(timer); t.classList.remove("is-in"); setTimeout(function () { t.remove(); }, 260); }
    return t;
  };

  /* ---------- loading and empty ---------- */
  CK.skeleton = function (o) { o = o || {}; var n = o.lines || 3, s = h("div", { class: "ck-skel" + (o.tiles ? " is-tiles" : ""), "aria-busy": "true", "aria-label": "Loading" }); for (var i = 0; i < n; i++) s.append(h("i")); return s; };
  CK.empty = function (o) { return h("div", { class: "ck-empty" }, o.emoji ? h("span", { class: "ck-emoji", "aria-hidden": "true", text: o.emoji }) : null, h("p", { text: o.text }), o.actionLabel ? CK.button({ label: o.actionLabel, icon: "plus", kind: "primary", onClick: o.onAction }) : null); };

  /* ---------- meters and charts ---------- */
  CK.meter = function (o) { var pc = o.max ? Math.max(0, Math.min(100, o.value / o.max * 100)) : 0;
    return h("div", { class: "ck-meter" + (o.value > o.max ? " is-over" : "") }, (o.label || o.note) ? h("div", { class: "ck-meter-top" }, h("span", { text: o.label || "" }), h("span", { text: o.note || "" })) : null,
      h("div", { class: "ck-meter-bar", role: "progressbar", "aria-valuemin": "0", "aria-valuemax": String(o.max), "aria-valuenow": String(o.value), "aria-label": o.label }, h("i", { style: "width:" + pc + "%" }))); };
  /* split: two people side by side, in the primary and secondary colours */
  CK.split = function (o) { var tot = o.parts.reduce(function (s, p) { return s + p.value; }, 0) || 1;
    return h("div", { class: "ck-split" }, o.label ? h("span", { class: "ck-label", text: o.label }) : null, h("div", { class: "ck-split-bar", "aria-hidden": "true" }, o.parts.map(function (p) { return h("i", { style: "flex:" + (p.value / tot) }); })),
      h("div", { class: "ck-split-key" }, o.parts.map(function (p) { return h("span", {}, p.label + " ", h("b", {}, o.money ? CK.money(p.value, { plain: true }) : String(p.value))); }))); };
  CK.ring = function (o) { var r = 52, c = 2 * Math.PI * r, pc = o.max ? Math.max(0, Math.min(1, o.value / o.max)) : 0, sz = o.size || 120;
    var w = h("div", { class: "ck-ring", role: "img", "aria-label": (o.label || "") + " " + Math.round(pc * 100) + "%", style: "--ring:" + sz + "px" });
    w.innerHTML = '<svg viewBox="0 0 120 120"><circle class="ck-ring-track" cx="60" cy="60" r="' + r + '" stroke-width="12"/><circle class="ck-ring-val" cx="60" cy="60" r="' + r + '" stroke-width="12" stroke-dasharray="' + c + '" stroke-dashoffset="' + (c * (1 - pc)) + '"/></svg>';
    w.append(h("div", { class: "ck-ring-c", "aria-hidden": "true" }, h("b", { text: o.center != null ? o.center : Math.round(pc * 100) + "%" }), o.sub ? h("small", { text: o.sub }) : null)); return w; };
  CK.ringCard = function (o) { return CK.card({ content: h("div", { class: "ck-ringcard" }, CK.ring(o), h("div", {}, h("h3", { class: "ck-h3", text: o.title }), o.text ? CK.text({ text: o.text, kind: "muted" }) : null, o.extra || null)) }); };
  CK.steps = function (o) { return h("ol", { class: "ck-steps" }, o.items.map(function (s) { return h("li", { class: s.done ? "is-done" : s.now ? "is-now" : null }, h("b", { text: s.title }), s.meta ? h("span", { text: s.meta }) : null); })); };
  CK.period = function (o) { var lab = h("b", { text: o.label }), sub = h("small", { text: o.sub || "" });
    var w = h("div", { class: "ck-period" }, CK.iconButton({ icon: "left", label: "Previous", onClick: o.onPrev }), h("div", { class: "ck-period-l", "aria-live": "polite" }, lab, sub), CK.iconButton({ icon: "right", label: "Next", onClick: o.onNext }));
    w.setLabel = function (l, s) { lab.textContent = l; sub.textContent = s || ""; }; return w; };

  /* ---------- money: always pence, tabular; colour alone marks in (ok) and out (danger) ---------- */
  var GBP = new Intl.NumberFormat("en-GB", { style: "currency", currency: "GBP", minimumFractionDigits: 2, maximumFractionDigits: 2 });
  CK.formatMoney = function (v) { return GBP.format(Math.abs(Number(v) || 0)); };
  CK.money = function (v, o) { o = o || {}; var n = Number(v) || 0;
    return h("span", { class: "ck-money" + (o.plain || n === 0 ? "" : n < 0 ? " is-neg" : " is-pos"), "aria-label": (n < 0 && !o.plain ? "minus " : "") + CK.formatMoney(n), text: CK.formatMoney(n) }); };

  /* ---------- app bar with menu drawer and bell (every artifact except Compass) ----------
     One pinned band: the header plus any tab bars (o.bars, or el.setBars([nodes]) when the tab changes). It turns frosted or
     solid as soon as anything scrolls under it, and sets --pinned-h so sections and sticky bars line up below it.
     o: title, bars:[nodes], menu:[{label, icon, id, sub, onSelect}] (menu:false: no menu button, e.g. Compass, which has its dock) (sub: indented under the item above), current, bell:{title, items:[{title, text, icon, onOpen}], empty}, actions:[nodes]. el.setTitle(t), el.setBell(items) */
  CK.appBar = function (o) {
    var title = h("h1", { class: "ck-appbar-t", text: o.title }), bellItems = (o.bell && o.bell.items) || [];
    var menuBtn = o.menu === false ? null : CK.iconButton({ icon: "menu", label: "Menu" }), bellBtn = o.bell ? CK.iconButton({ icon: "bell", label: (o.bell.title || "Alerts") }) : null;
    var bars = h("div", { class: "ck-appbar-bars" }), bar = h("header", { class: "ck-appbar" }, h("div", { class: "ck-appbar-in" }, menuBtn, title, o.actions || null, bellBtn), bars);
    /* tabs and sub-tabs live inside the same pinned band as the header, so nothing shows through between them */
    bar.setBars = function (list) { var h0 = bar.offsetHeight, y0 = window.scrollY; bars.replaceChildren.apply(bars, (list || []).filter(Boolean)); bars.hidden = !bars.children.length; bar.classList.remove("is-tucked"); tucked = false;
      /* keep what you're reading still when the band grows or shrinks; skip if the browser already did (scroll anchoring) */
      var d = bar.offsetHeight - h0; if (d && y0 > 0 && Math.abs(window.scrollY - y0 - d) > 1) window.scrollTo(0, y0 + d); };
    bar.setBars(o.bars);
    if (window.ResizeObserver) new ResizeObserver(function () { document.documentElement.style.setProperty("--pinned-h", bar.offsetHeight + "px"); }).observe(bar);
    var drawer = null;
    if (menuBtn) { menuBtn.setAttribute("aria-expanded", "false"); menuBtn.setAttribute("aria-haspopup", "true"); } if (bellBtn) bellBtn.setAttribute("aria-haspopup", "true");
    var seen = 0;
    if (menuBtn) menuBtn.addEventListener("click", function () { if (drawer) return closeDrawer();
      var nav = h("nav", { "aria-label": "Menu" }, (o.menu || []).map(function (m) { return h("button", { class: "ck-menu-i" + (m.sub ? " is-sub" : ""), type: "button", "aria-current": m.id && m.id === o.current ? "page" : null, onclick: function () { if (m.id) o.current = m.id; closeDrawer(); if (m.onSelect) m.onSelect(); } }, glyph(m.icon), h("span", { text: m.label })); }));
      drawer = h("aside", { class: "ck-drawer", "aria-label": "Menu" }, h("div", { class: "ck-drawer-h" }, h("b", { text: o.title }), CK.iconButton({ icon: "close", label: "Close menu", kind: "quiet", onClick: closeDrawer })), nav);
      document.body.append(drawer); lock(); menuBtn.setAttribute("aria-expanded", "true");
      var entry = { el: drawer, anchor: menuBtn, close: closeDrawer, esc: closeDrawer }; drawer.__e = entry; pops.push(entry); stack.push(entry);
      requestAnimationFrame(function () { drawer.classList.add("is-in"); var f = nav.querySelector("[aria-current]") || nav.querySelector("button"); if (f) f.focus({ preventScroll: true }); });
    });
    function closeDrawer() { if (!drawer) return; var d = drawer; drawer = null; pops = pops.filter(function (x) { return x !== d.__e; }); stack = stack.filter(function (x) { return x !== d.__e; }); d.classList.remove("is-in"); setTimeout(function () { d.remove(); }, 260); unlock(); menuBtn.setAttribute("aria-expanded", "false"); }
    function paintBell() { if (!bellBtn) return; var b = bellBtn.querySelector(".ck-badge"); if (b) b.remove(); if (bellItems.length > seen) bellBtn.append(CK.badge(bellItems.length - seen)); }
    if (bellBtn) bellBtn.addEventListener("click", function () { seen = bellItems.length; paintBell(); CK.popover({ anchor: bellBtn, align: "end", title: o.bell.title || "Alerts", content: bellItems.length ? bellItems.map(function (n) { var t = n.text || n.detail; return n.onOpen ? h("button", { class: "ck-bell-i is-tap", type: "button", onclick: function () { var p = document.querySelector(".ck-pop"); if (p && p.close) p.close(); n.onOpen(); } }, h("b", {}, n.icon ? n.icon + " " : "", n.title), t ? h("span", { text: t }) : null) : h("div", { class: "ck-bell-i" }, h("b", {}, n.icon ? n.icon + " " : "", n.title), t ? h("span", { text: t }) : null); }) : h("p", { class: "ck-pop-empty", text: o.bell.empty || "Nothing needs you right now." }) }); });
    paintBell();
    /* the band fades between clear and frosted while you scroll by hand; when the page jumps (a screen swap, a tab change)
       it switches at once, so it never flashes half-way */
    var lastY = window.scrollY;
    var onScroll = function () { if (locks) return; var y = window.scrollY, st = y > 6, jump = Math.abs(y - lastY) > 120; lastY = y;
      if (st === bar.classList.contains("is-stuck")) return;
      if (jump) { bar.style.transition = "none"; bar.classList.toggle("is-stuck", st); void bar.offsetWidth; requestAnimationFrame(function () { bar.style.transition = ""; }); }
      else bar.classList.toggle("is-stuck", st); };
    window.addEventListener("scroll", onScroll, { passive: true }); onScroll();
    /* rows marked .ck-tuck in the band (e.g. an account switch above the tabs) tuck away while you scroll down and come back
       when you scroll up or reach the top, so the tabs stay in view. The page is held still when the band changes height. */
    var tuckY = window.scrollY, run = 0, tucked = false, quiet = false;
    function setTuck(on) { if (on === tucked || (on && !bars.querySelector(".ck-tuck"))) return; var h0 = bar.offsetHeight, y0 = window.scrollY;
      tucked = on; bar.classList.toggle("is-tucked", on); var d = bar.offsetHeight - h0;
      if (d && y0 > 0 && Math.abs(window.scrollY - y0 - d) > 1) { quiet = true; window.scrollTo(0, Math.max(0, y0 + d)); } tuckY = window.scrollY; run = 0; }
    bar.untuck = function () { setTuck(false); };
    window.addEventListener("scroll", function () { if (locks) return; var y = window.scrollY, dy = y - tuckY; tuckY = y;
      if (quiet) { quiet = false; return; } if (y < 80) { run = 0; setTuck(false); return; } if (Math.abs(dy) > 160) { run = 0; return; }
      run = (dy > 0) === (run > 0) ? run + dy : dy;
      if (run > 40) setTuck(true); else if (run < -40) setTuck(false); }, { passive: true });
    bar.setTitle = function (t) { title.textContent = t; }; bar.setBell = function (items) { bellItems = items || []; seen = Math.min(seen, bellItems.length); paintBell(); };
    return bar;
  };

  /* ---------- follow: keep tabs in step with the section being read ----------
     o: ids:[section ids], line: () => y in px (the edge sections cross, e.g. the bottom of the tab row), land: () => y where a
     section's top should land after goTo (default line), onChange(id).
     f.goTo(id) scrolls there and holds that tab until scrolling stops, so the highlight never flickers through the sections
     in between. f.current(). */
  CK.follow = function (o) {
    var cur = null, hold = null, idle = 0, q = 0;
    function at() { var y = o.line(), c = o.ids[0]; o.ids.forEach(function (id) { var el = document.getElementById(id); if (el && el.getBoundingClientRect().top <= y + 2) c = id; }); return c; }
    var tapped = null;
    function vis(id) { var el = document.getElementById(id), r = el && el.getBoundingClientRect(); return r && r.top < window.innerHeight - 40 && r.bottom > o.line(); }
    function tick() { if (hold) return; var c = at(), end = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
      /* at the very end of the page the last sections can't reach the band: keep a tapped one, else show the last one in view */
      if (end) { if (tapped && vis(tapped)) c = tapped; else for (var i = o.ids.length - 1; i >= 0; i--) { if (vis(o.ids[i])) { c = o.ids[i]; break; } } }
      if (c !== cur) { cur = c; o.onChange(c); } }
    ["wheel", "touchmove", "keydown"].forEach(function (t) { window.addEventListener(t, function () { tapped = null; }, { passive: true }); });
    window.addEventListener("scroll", function () { if (hold) { clearTimeout(idle); idle = setTimeout(function () { hold = null; tick(); }, 180); return; } if (!q) q = requestAnimationFrame(function () { q = 0; tick(); }); }, { passive: true });
    var f = { current: function () { return cur; },
      goTo: function (id) { var el = document.getElementById(id); if (!el) return; hold = id; cur = id; tapped = id; o.onChange(id);
        var y = el.getBoundingClientRect().top + window.scrollY - (o.land ? o.land() : o.line() - 16) - 8, target = Math.max(0, Math.min(y, document.documentElement.scrollHeight - window.innerHeight));
        if (Math.abs(target - window.scrollY) < 2) { hold = null; return; }
        window.scrollTo({ top: target, behavior: "smooth" }); clearTimeout(idle); idle = setTimeout(function () { hold = null; tick(); }, 1200); },
      refresh: tick };
    tick(); return f;
  };

  /* ---------- dock: Compass's bottom tabs plus the Claude button. el.setValue(id), el.setBadge(id, n) ---------- */
  CK.dock = function (o) {
    var val = o.value, btns = {};
    var tabs = h("nav", { class: "ck-dock-tabs", "aria-label": "Main" }, o.tabs.map(function (t) { var b = h("button", { class: "ck-dock-b", type: "button", "aria-label": t.label }, glyph(t.icon), h("span", { text: t.label, "aria-hidden": "true" })); b.addEventListener("click", function () { set(t.id); if (o.onChange) o.onChange(t.id); }); btns[t.id] = b; return b; }));
    var fab = o.fab ? h("button", { class: "ck-fab", type: "button", "aria-label": o.fab.label }, glyph(o.fab.icon || "spark")) : null;
    if (fab && o.fab.onClick) fab.addEventListener("click", o.fab.onClick);
    var d = h("div", { class: "ck-dock" + (o.inline ? " is-inline" : "") }, tabs, fab);
    function set(v) { val = v; Object.keys(btns).forEach(function (k) { if (k === v) btns[k].setAttribute("aria-current", "page"); else btns[k].removeAttribute("aria-current"); }); }
    set(val);
    d.setValue = set; d.setBadge = function (tid, n) { var b = btns[tid]; if (!b) return; var s = b.querySelector(".ck-badge"); if (s) s.remove(); if (n) b.append(CK.badge(n)); };
    d.fab = fab; return d;
  };

  /* ---------- sticky bar: stays under the header; gets a backing once things scroll under it ---------- */
  CK.sticky = function (o) { var s = h("div", { class: "ck-sticky" }, content(o.content));
    var onScroll = function () { var top = parseFloat(getComputedStyle(s).top) || 0; s.classList.toggle("is-stuck", s.getBoundingClientRect().top <= top + 1 && window.scrollY > 0); };
    window.addEventListener("scroll", onScroll, { passive: true }); return s; };

  /* ---------- composer: a text box that docks right above the keyboard so the page never jumps ----------
     Optional pop-up: no grey backing, a tap elsewhere or Escape closes it, the page behind stays still.
     o: title, placeholder, chips:{options,value} (one picked), chips2 (a second row, e.g. which list), anchor (the button that opened it), onSubmit(text, chip, chip2). Returns the composer; el.close() */
  CK.composer = function (o) {
    var old = document.querySelector(".ck-composer"); if (old && old.close) { var same = o.anchor && old.__anchor === o.anchor; old.close(); if (same) return null; }
    var ta = h("textarea", { class: "ck-input", rows: "1", placeholder: o.placeholder || "Type here", "aria-label": o.placeholder || "Type here", enterkeyhint: "send" });
    var chips = o.chips ? CK.chipRow(Object.assign({ label: "Choose" }, o.chips)) : null, chips2 = o.chips2 ? CK.chipRow(Object.assign({ label: "Choose" }, o.chips2)) : null;
    var send = CK.iconButton({ icon: "send", label: o.sendLabel || "Add", kind: "primary" }); send.type = "submit";
    var f = h("form", { class: "ck-composer", role: "dialog", "aria-label": o.title || o.placeholder },
      h("div", { class: "ck-composer-top" }, h("b", { class: "ck-small", text: o.title || "" }), CK.iconButton({ icon: "close", label: "Close", kind: "quiet", small: true, onClick: close })), chips, chips2, h("div", { class: "ck-composer-line" }, ta, send));
    function place() { var vv = window.visualViewport; if (!vv) return; var kb = Math.max(0, window.innerHeight - vv.height - vv.offsetTop); f.style.bottom = kb + "px"; if (f.__lift) f.__lift(); }
    function grow() { ta.style.height = "auto"; ta.style.height = Math.min(140, ta.scrollHeight) + "px"; }
    ta.addEventListener("input", grow);
    ta.addEventListener("keydown", function (e) { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); f.requestSubmit(); } });
    f.addEventListener("submit", function (e) { e.preventDefault(); var v = ta.value.trim(); if (!v) return; if (o.onSubmit) o.onSubmit(v, chips ? chips.value : null, chips2 ? chips2.value : null); if (o.keepOpen) { ta.value = ""; grow(); ta.focus(); } else close(); });
    var entry = { el: f, anchor: o.anchor || null, esc: close, close: close };
    function close() { if (!f.isConnected) return; document.documentElement.style.removeProperty("--toast-lift"); stack = stack.filter(function (x) { return x !== entry; }); pops = pops.filter(function (x) { return x !== entry; }); unlock(); f.classList.remove("is-in"); setTimeout(function () { f.remove(); }, 260); if (window.visualViewport) { visualViewport.removeEventListener("resize", place); visualViewport.removeEventListener("scroll", place); } }
    f.close = close; f.__anchor = o.anchor || null; document.body.append(f); lock();
    var lift = function () { if (f.isConnected) document.documentElement.style.setProperty("--toast-lift", (window.innerHeight - f.offsetTop + 8) + "px"); };
    f.__lift = lift; if (window.ResizeObserver) new ResizeObserver(lift).observe(f); lift(); stack.push(entry); pops.push(entry);
    if (window.visualViewport) { visualViewport.addEventListener("resize", place); visualViewport.addEventListener("scroll", place); }
    requestAnimationFrame(function () { f.classList.add("is-in"); place(); lift(); }); f.addEventListener("transitionend", lift);
    return f;
  };

  /* ---------- theme picker (the Theme Library's picker, in every non-game artifact) ----------
     o: compact (just colour + mode), onChange(state). Reads and writes CKTheme. */
  CK.themePicker = function (o) {
    o = o || {}; var T = window.CKTheme; if (!T) return CK.callout({ tone: "warn", title: "Theme Library not loaded", text: "Add theme.css and theme.js before kit.js." });
    var box = h("div", { class: "ck-themepick" });
    /* o.save === false: apply only (an app that keeps the choice in its own database saves it in o.onChange) */
    var opt = o.save === false ? { save: false } : undefined, set = function (x) { T.set(x, opt); };
    var themes = null, swatches = h("div", { class: "ck-swatches", role: "radiogroup", "aria-label": "Colours" }), shownTheme = null, mode = null, size = null;
    function fillSwatches(th) { shownTheme = th.id; swatches.replaceChildren.apply(swatches, th.presets.map(function (p) {
      var b = h("button", { class: "ck-swatch", type: "button", role: "radio", "data-v": p.id, title: p.about }, h("i", { style: "--sw:linear-gradient(135deg," + p.a + "," + p.b + ")" }), h("b", { text: p.name }));
      b.addEventListener("click", function () { set({ preset: p.id }); }); return b; })); }
    function build() {
      var s = T.get(), kids = [];
      if (!o.compact) { themes = h("div", { class: "ck-themes", role: "radiogroup", "aria-label": "Theme" }, T.manifest.themes.map(function (t) {
          var b = h("button", { class: "ck-theme-o", type: "button", role: "radio", "data-v": t.id, "aria-disabled": t.ready ? null : "true" }, h("b", { text: t.name }), h("small", { text: t.ready ? t.about : "Coming soon" }));
          if (t.ready) b.addEventListener("click", function () { set({ theme: t.id }); }); return b; }));
        kids.push(h("div", { class: "ck-field" }, h("span", { class: "ck-label", text: "Theme" }), themes)); }
      kids.push(h("div", { class: "ck-field" }, h("span", { class: "ck-label", text: "Colours" }), swatches));
      mode = CK.segmented({ label: "Light or dark", value: s.mode, options: [{ value: "auto", label: "Auto" }, { value: "light", label: "Light" }, { value: "dark", label: "Dark" }], onChange: function (v) { set({ mode: v }); } });
      kids.push(h("div", { class: "ck-field" }, h("span", { class: "ck-label", text: "Light or dark" }), mode));
      if (!o.compact) { size = CK.segmented({ label: "Text size", value: s.size, options: T.manifest.sizes.map(function (z) { return { value: z.id, label: z.id === "xl" ? "XL" : z.name }; }), onChange: function (v) { set({ size: v }); } });
        kids.push(h("div", { class: "ck-field" }, h("span", { class: "ck-label", text: "Text size" }), size)); }
      box.replaceChildren.apply(box, kids);
    }
    /* a change updates the picker in place (ticks and sliding highlights move; nothing is rebuilt), so nothing flashes or jumps.
       Only the colour list is redrawn, and only when the theme itself changes. */
    function sync() { var s = T.get(), th = T.manifest.themes.filter(function (t) { return t.id === s.theme; })[0];
      if (th && th.id !== shownTheme) fillSwatches(th);
      if (themes) [].forEach.call(themes.children, function (b) { b.setAttribute("aria-checked", String(b.dataset.v === s.theme)); });
      [].forEach.call(swatches.children, function (b) { b.setAttribute("aria-checked", String(b.dataset.v === s.preset)); });
      if (mode && mode.value !== s.mode) mode.setValue(s.mode); if (size && size.value !== s.size) size.setValue(s.size); }
    build(); sync();
    /* a picker that has been on the page and then removed (a screen repainted) stops listening */
    var seen = false, off = T.onChange(function (s) { if (box.isConnected) seen = true; else if (seen) { off(); return; } sync(); if (o.onChange) o.onChange(s); });
    return box;
  };

  window.CK = CK;
})();
