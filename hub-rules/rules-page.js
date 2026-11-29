/* Hub Rules: the rules for Matt's chats in plain reading form.
   Content comes from rules.json, a copy of hub/rules-page/rules.json in the private pattmalmer/claude repo
   (Hub keeps it in step with CLAUDE.md). Built only from the Compass Kit (CK) and Theme Library. */
(function () {
  "use strict";
  var h = CK.h, main = document.getElementById("main");
  CK.init();

  function slug(s) { return "t-" + s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""); }
  function fmtDate(iso) { var d = new Date(iso + "T12:00:00"); return isNaN(d) ? iso : d.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" }); }
  function go(id) { var el = document.getElementById(id); if (el) el.scrollIntoView({ behavior: "smooth", block: "start" }); }

  main.append(CK.skeleton({ lines: 5 }));

  fetch("rules.json", { cache: "no-cache" }).then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); }).then(build).catch(function () {
    main.replaceChildren(CK.callout({ tone: "danger", title: "Couldn't load the rules", text: "Check your connection and reload the page." }));
    main.removeAttribute("aria-busy");
  });

  function build(d) {
    var byId = {}, groupEl = {}, neededBy = {}, topicGrid;
    d.rules.forEach(function (r) { byId[r.id] = r; });
    d.rules.forEach(function (r) { r.deps.forEach(function (x) { (neededBy[x] = neededBy[x] || []).push(r.id); }); });
    var topics = d.topics.filter(function (t) { return d.rules.some(function (r) { return r.topic === t; }); });

    /* jump to a rule: clear any search, open its fold, bring it into view */
    function show(id) {
      if (search.control.value) { search.control.value = ""; filter(""); }
      var g = groupEl[id]; if (!g) return;
      g.open(true);
      setTimeout(function () { g.scrollIntoView({ behavior: "smooth", block: "start" }); }, 60);
    }

    function links(label, ids) {
      if (!ids || !ids.length) return null;
      return CK.stack({ gap: "tight", items: [CK.text({ text: label, kind: "label" }),
        h("div", { class: "ck-chiprow is-wrap", role: "group", "aria-label": label }, ids.map(function (x) {
          return CK.chip({ label: byId[x].title, icon: "open", toggle: false, onClick: function () { show(x); } });
        }))] });
    }
    function body(r) {
      return CK.stack({ items: [CK.text({ text: r.text }), links("Builds on", r.deps), links("Needed by", neededBy[r.id]),
        CK.text({ text: "From CLAUDE.md section " + r.src, kind: "muted" })] });
    }

    /* top: what this is, numbers, search */
    var results = h("section", { class: "ck-section", id: "results", hidden: true });
    var search = CK.search({ placeholder: "Search the rules", label: "Search the rules", onInput: function (q) { filter(q); } });
    var intro = h("section", { class: "ck-section", id: "about" },
      CK.card({ title: "How Matt's chats work", icon: "info", content: CK.stack({ items: [
        CK.text({ text: "A plain-English copy of the rules every chat follows. The full rules live in CLAUDE.md in the setup repo; this page is refreshed whenever they change." }),
        CK.tiles({ items: [{ label: "Rules", value: d.rules.length }, { label: "Topics", value: topics.length }] }),
        CK.text({ text: "Last synced with the rules " + fmtDate(d.synced) + ".", kind: "muted" })
      ] }) }),
      search);

    var sections = topics.map(function (t) {
      var rules = d.rules.filter(function (r) { return r.topic === t; });
      var groups = rules.map(function (r) {
        var g = CK.group({ title: r.title, content: function () { return body(r); } });
        g.id = "r-" + r.id; g.style.scrollMarginTop = "calc(var(--pinned-h, 88px) + var(--space-3))";
        groupEl[r.id] = g; return g;
      });
      return h("section", { class: "ck-section", id: slug(t) },
        h("div", { class: "ck-section-head" }, CK.text({ text: t, kind: "h2" }), CK.text({ text: rules.length + (rules.length === 1 ? " rule" : " rules"), kind: "muted" })),
        CK.groups({ items: groups }));
    });

    function filter(q) {
      q = q.trim().toLowerCase();
      topicGrid.hidden = !!q;
      results.hidden = !q;
      if (!q) { results.replaceChildren(); return; }
      var words = q.split(/\s+/), hits = d.rules.filter(function (r) { var s = (r.title + " " + r.text + " " + r.topic).toLowerCase(); return words.every(function (w) { return s.indexOf(w) > -1; }); });
      results.replaceChildren(
        h("div", { class: "ck-section-head" }, CK.text({ text: "Search results", kind: "h2" }), CK.text({ text: hits.length + (hits.length === 1 ? " rule matches" : " rules match"), kind: "muted" })),
        hits.length ? CK.stack({ items: hits.map(function (r) { return CK.card({ title: r.title, meta: r.topic, content: body(r) }); }) })
          : CK.empty({ emoji: "🔎", text: "No rule mentions that. Try a shorter word." }));
    }

    main.replaceChildren(intro, results, topicGrid = CK.grid({ items: sections }));
    main.removeAttribute("aria-busy");

    var news = (d.news || []).map(function (n) { return { icon: "🆕", title: n.title, text: fmtDate(n.date) + ": " + n.text, onOpen: function () { show(n.rule); } }; });
    document.body.prepend(CK.appBar({ title: "Hub Rules", current: "about",
      menu: [{ id: "about", label: "About", onSelect: function () { go("about"); } }].concat(topics.map(function (t) { return { id: slug(t), label: t, onSelect: function () { if (search.control.value) { search.control.value = ""; filter(""); } go(slug(t)); } }; }))
        .concat([{ label: "Look and text size", icon: "palette", onSelect: function () { CK.sheet({ title: "Look", content: CK.themePicker(), cancelLabel: "Done" }); } }]),
      bell: { title: "What's new", items: news, empty: "No rule changes yet." } }));

    if (location.hash.indexOf("#r-") === 0) show(location.hash.slice(3));
  }
})();
