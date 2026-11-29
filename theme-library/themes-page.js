/* Theme Library page: renders into a container. Built only from kit elements and theme tokens.
   CKThemesPage(container) -> [{id, label}] (sections, for the menu) */
(function () {
  "use strict";
  var h = CK.h;
  var COLOUR = [
    ["Text", [["--ink", "Main text"], ["--ink-muted", "Quiet text, captions, meta"], ["--ink-faint", "Placeholders and empty ticks only"], ["--ink-accent", "Links and info"], ["--ink-ok", "Money in, done"], ["--ink-warn", "Check this"], ["--ink-danger", "Money out, delete, late"], ["--ink-star", "Starred"]]],
    ["Your two colours", [["--a", "Colour A: main actions, gradient start"], ["--b", "Colour B: gradient end, badges, focus"], ["--gradient", "Main buttons, chosen chips, ticks"], ["--tint-a", "Soft A: number tiles, chosen rows"], ["--tint-b", "Soft B: number tiles, focus halo"]]],
    ["Surfaces", [["--surface", "Cards and lists"], ["--surface-soft", "Things inside a card"], ["--surface-field", "Text boxes"], ["--surface-strong", "Hover, row badges"], ["--surface-pop", "Menus, toasts, drawer"], ["--surface-sheet", "Sheets and dialogs"], ["--surface-bar", "Header once you scroll"], ["--surface-dock", "Compass's bottom dock"]]],
    ["Lines and status", [["--line", "Card edges"], ["--line-strong", "Dashed add rows"], ["--sep", "Dividers between rows"], ["--track", "Switch and meter tracks"], ["--edge-info", "Info border accent"], ["--edge-ok", "Done border accent"], ["--edge-warn", "Warning border accent"], ["--edge-danger", "Danger border accent"], ["--scrim", "Grey backing behind must-act pop-ups"]]]
  ];
  var TEXT_PAIRS = [["--ink", "Main text"], ["--ink-muted", "Quiet text"], ["--ink-accent", "Links"], ["--ink-ok", "Money in"], ["--ink-warn", "Warning"], ["--ink-danger", "Money out"], ["--ink-star", "Star (non-text, 3:1)"]];

  function cssVar(n) { return getComputedStyle(document.documentElement).getPropertyValue(n).trim(); }
  /* resolve any CSS colour to [r,g,b,a] by letting the browser compute it */
  var probe = null;
  function rgba(c) { if (!probe) { probe = h("i", { style: "position:absolute;width:0;height:0;visibility:hidden" }); document.body.append(probe); }
    probe.style.color = ""; probe.style.color = c; var m = getComputedStyle(probe).color.match(/[\d.]+/g) || [0, 0, 0];
    if (/color\(srgb/.test(getComputedStyle(probe).color)) return [m[0] * 255, m[1] * 255, m[2] * 255, m[3] != null ? +m[3] : 1];
    return [+m[0], +m[1], +m[2], m[3] != null ? +m[3] : 1]; }
  function over(top, base) { var a = top[3]; return [top[0] * a + base[0] * (1 - a), top[1] * a + base[1] * (1 - a), top[2] * a + base[2] * (1 - a), 1]; }
  function L(c) { return [0, 1, 2].map(function (i) { var v = c[i] / 255; return v <= .03928 ? v / 12.92 : Math.pow((v + .055) / 1.055, 2.4); }).reduce(function (s, v, i) { return s + v * [.2126, .7152, .0722][i]; }, 0); }
  function ratio(fg, bg) { var a = L(fg), b = L(bg); return (Math.max(a, b) + .05) / (Math.min(a, b) + .05); }

  function swatch(name, about) {
    var chip = h("i", { class: "tl-sw", style: "background:var(" + name + ")" });
    return h("div", { class: "ck-row" }, h("span", { class: "ck-row-lead", "aria-hidden": "true" }, chip), h("span", { class: "ck-row-main" }, h("span", { class: "ck-row-t", text: about }), h("code", { class: "ck-row-m tl-code", text: name })));
  }

  window.CKThemesPage = function (root) {
    var T = window.CKTheme, secs = [];
    function section(sid, title, intro, kids) { secs.push({ id: sid, label: title }); return h("section", { class: "ck-section", id: sid }, h("div", { class: "ck-section-head" }, h("h2", { class: "ck-h2", text: title }), intro ? CK.text({ text: intro, kind: "muted" }) : null), kids); }

    var themeCards = CK.grid({ items: T.manifest.themes.map(function (t) {
      return CK.card({ title: t.name, meta: t.about, action: CK.tag({ label: t.ready ? "Ready" : "Coming soon", tone: t.ready ? "ok" : "warn" }),
        content: t.ready ? h("div", { class: "ck-swatches" }, t.presets.map(function (p) { return h("div", { class: "ck-swatch", style: "cursor:default" }, h("i", { style: "--sw:linear-gradient(135deg," + p.a + "," + p.b + ")" }), h("span", { class: "ck-row-main" }, h("b", { text: p.name }), h("span", { class: "ck-row-m", text: p.about }))); }))
          : CK.text({ text: "Being drawn up next. It will use the same tokens, so every artifact gets it for free.", kind: "muted" }) }); }) });

    var contrastBody = h("div", { class: "ck-stack is-tight" });
    function paintContrast() {
      var page = rgba(cssVar("--page")), rows = [];
      [["--surface", "On a card"], ["--surface-soft", "Inside a card"], ["--surface-sheet", "On a sheet"]].forEach(function (s) {
        var bg = over(rgba(cssVar(s[0])), page);
        rows.push(h("p", { class: "ck-label", text: s[1] }));
        rows.push(CK.list({ items: TEXT_PAIRS.map(function (p) {
          var r = ratio(over(rgba(cssVar(p[0])), bg), bg), need = /star/i.test(p[1]) ? 3 : 4.5;
          return CK.row({ title: p[1], meta: p[0], end: h("span", { class: "ck-cluster" }, h("b", { class: "ck-num", text: r.toFixed(1) + ":1" }), CK.tag({ label: r >= need ? "Pass" : "Fails", tone: r >= need ? "ok" : "danger" })) });
        }) }));
      });
      contrastBody.replaceChildren.apply(contrastBody, rows);
    }

    var tokenGroups = h("div", { class: "ck-grid" }, COLOUR.map(function (g) { return h("div", { class: "ck-stack is-tight" }, h("h3", { class: "ck-label", text: g[0] }), CK.list({ items: g[1].map(function (t) { return swatch(t[0], t[1]); }) })); }));

    var type = CK.card({ content: [["display", "Display", "--fs-display"], ["h1", "Heading 1", "--fs-h1"], ["h2", "Heading 2", "--fs-h2"], ["h3", "Heading 3", "--fs-h3"], ["body", "Body text, the default for everything", "--fs-body"], ["small", "Small text for meta and notes", "--fs-small"], ["label", "Label for sections and fields", "--fs-label"]].map(function (t) {
      return h("div", { class: "tl-type" }, CK.text({ kind: t[0], text: t[1], tag: "p" }), h("code", { class: "ck-small ck-muted tl-code", text: t[2] })); }) });

    var spaces = CK.card({ content: ["--space-1", "--space-2", "--space-3", "--space-4", "--space-5", "--space-6", "--space-7", "--space-8"].map(function (s) { return h("div", { class: "tl-space" }, h("code", { class: "ck-small tl-code", text: s }), h("i", { style: "width:var(" + s + ")" }), h("span", { class: "ck-small ck-muted ck-num", text: cssVar(s) })); }) });
    var shapes = CK.grid({ items: [["--radius-sm", "Small: chips inside, ticks"], ["--radius-md", "Medium: fields, tiles, notes"], ["--radius-lg", "Large: cards, lists, sheets"], ["--radius-pill", "Pill: buttons, chips, tabs"]].map(function (r) { return h("div", { class: "tl-shape", style: "border-radius:var(" + r[0] + ")" }, h("b", { class: "ck-small", text: r[1] }), h("code", { class: "ck-small ck-muted tl-code", text: r[0] })); }) });
    var depth = CK.grid({ items: [["--shadow", "Raised cards"], ["--shadow-pop", "Pop-ups"], ["--glow", "Main buttons, chosen things"]].map(function (s) { return h("div", { class: "tl-shape", style: "box-shadow:var(" + s[0] + ")" }, h("b", { class: "ck-small", text: s[1] }), h("code", { class: "ck-small ck-muted tl-code", text: s[0] })); }) });

    var how = CK.card({ title: "How an artifact uses the Theme Library", content: [
      CK.text({ text: "Copy theme.css and theme.js from the Theme Library artifact when you publish (Artifact files: {artifact, path}), then load them first:", kind: "small" }),
      h("pre", { class: "ck-code", text: '<link rel="stylesheet" href="theme.css">\n<script src="theme.js"></script>\n<link rel="stylesheet" href="kit.css">\n<script src="kit.js"></script>\n<script>CK.init();</script>' }),
      CK.text({ text: "Never type a colour, shadow, radius or font. Use the tokens: color: var(--ink); background: var(--surface).", kind: "small" }),
      CK.text({ text: "An app that keeps its settings in its own database calls CKTheme.set({theme, preset, mode, size}, {save:false}) and listens with CKTheme.onChange(fn).", kind: "small" }),
      CK.text({ text: "Compass's weather sky replaces --page-bg with its own scene; everything else stays the same.", kind: "small" })] });

    root.append(
      section("tl-pick", "Choose a look", "This is the picker every non-game artifact gets. Try it: the whole page follows.", CK.card({ narrow: true, content: CK.themePicker() })),
      section("tl-themes", "Themes", "Glass is Compass's current look. Metallic is brushed metal with a slow glint. Plastic comes next.", themeCards),
      section("tl-colours", "Colour tokens", "Every colour an artifact may use. They change with the theme, your colours and light or dark.", tokenGroups),
      section("tl-contrast", "Contrast check", "Worked out live for the look you've picked (at least 4.5:1 for text, 3:1 for the star). Text on the open sky is checked by screenshot in Design's tests.", CK.card({ content: contrastBody })),
      section("tl-type", "Type", "Plus Jakarta Sans. Text size in the picker scales all of it.", type),
      section("tl-space", "Spacing", "Gaps between cards, chips and buttons always use these; nothing touches.", spaces),
      section("tl-shape", "Shape and depth", null, h("div", { class: "ck-stack" }, shapes, depth)),
      section("tl-how", "How to use it", null, how)
    );
    paintContrast(); T.onChange(function () { requestAnimationFrame(paintContrast); });
    return secs;
  };
})();
