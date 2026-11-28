(function () {
  "use strict";

  var SITE = window.SITE || {};
  var ALUMNI = (window.ALUMNI || []).slice();
  var SECTORS = ["Industry", "Academia", "Government & Research Labs"];

  var state = { sector: "All", query: "" };

  // Ph.D. graduates first, then master's. An entry can set "level" directly.
  var LEVELS = [
    { key: "phd", label: "Ph.D. Graduates" },
    { key: "masters", label: "Master’s Graduates" },
    { key: "other", label: "Alumni" }
  ];
  function level(p) {
    if (p.level) return p.level;
    var d = (p.degree || "").replace(/\./g, "").toLowerCase();
    if (d === "phd") return "phd";
    if (/^(ms|ma|mba|meng|mph|mpp|mfa|mcs|llm)\b/.test(d)) return "masters";
    return "other";
  }

  // Site text
  document.querySelectorAll("[data-site]").forEach(function (el) {
    var v = SITE[el.getAttribute("data-site")];
    if (v) el.textContent = v;
  });
  if (SITE.name) document.title = SITE.name + " | Alumni Directory";
  document.getElementById("year").textContent = new Date().getFullYear();

  // Seniority: earliest graduation year first; unknown years last; then by name.
  function sortKey(p) {
    return [p.year == null ? 9999 : p.year, p.name.replace(/^Dr\.?\s+/i, "").toLowerCase()];
  }
  ALUMNI.sort(function (a, b) {
    var ka = sortKey(a), kb = sortKey(b);
    return ka[0] - kb[0] || (ka[1] < kb[1] ? -1 : ka[1] > kb[1] ? 1 : 0);
  });

  function el(tag, attrs, children) {
    var n = document.createElement(tag);
    Object.keys(attrs || {}).forEach(function (k) {
      if (k === "text") n.textContent = attrs[k];
      else n.setAttribute(k, attrs[k]);
    });
    (children || []).forEach(function (c) { if (c) n.appendChild(c); });
    return n;
  }

  function extIcon() {
    var ns = "http://www.w3.org/2000/svg";
    var svg = document.createElementNS(ns, "svg");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("class", "ext");
    svg.setAttribute("aria-hidden", "true");
    var p = document.createElementNS(ns, "path");
    p.setAttribute("d", "M14 4h6v6M20 4l-9 9M18 14v6H4V6h6");
    svg.appendChild(p);
    return svg;
  }

  function initials(name) {
    return name.replace(/^Dr\.?\s+/i, "").replace(/,.*$/, "").split(/\s+/)
      .filter(Boolean).map(function (w) { return w[0]; }).join("").slice(0, 2).toUpperCase();
  }

  function shortYear(y) { return "’" + String(y).slice(-2); }

  function card(p) {
    var nameText = p.name + (p.year && !p.year_approx ? " " + shortYear(p.year) : "");
    var nameNode = p.profile_url
      ? el("a", { href: p.profile_url, target: "_blank", rel: "noopener" }, [document.createTextNode(nameText), extIcon()])
      : el("span", { class: "no-link", text: nameText });

    var degreeBits = [p.degree, p.field].filter(Boolean).join(", ");
    var degree = degreeBits
      ? [el("p", { class: "card-degree-label", text: (p.extra_degrees && p.extra_degrees.length) ? "USC Degrees" : "USC Degree" }),
         el("ul", { class: "card-degree" }, [el("li", { text: degreeBits + (p.year && !p.year_approx ? " (" + p.year + ")" : "") })]
           .concat((p.extra_degrees || []).map(function (t) { return el("li", { text: t }); })))]
      : [];

    return el("article", { class: "card" }, [
      el("div", { class: "card-photo" }, [
        p.photo
          ? el("img", { src: p.photo, alt: "Photo of " + p.name, loading: "lazy", width: "360", height: "450" })
          : el("div", { class: "photo-initials", "aria-hidden": "true", text: initials(p.name) })
      ]),
      el("div", { class: "card-body" }, [
        el("h3", { class: "card-name" }, [nameNode]),
        p.title ? el("p", { class: "card-title", text: p.title + (p.organization ? "," : "") }) : null,
        p.organization ? el("p", { class: "card-org", text: p.organization }) : null,
        p.location ? el("p", { class: "card-location", text: p.location }) : null
      ].concat(degree))
    ]);
  }

  function matches(p) {
    if (state.sector !== "All" && p.sector !== state.sector) return false;
    if (!state.query) return true;
    var hay = [p.name, p.title, p.organization, p.location, p.field, p.degree, p.year, p.sector].join(" ").toLowerCase();
    return state.query.split(/\s+/).every(function (w) { return hay.indexOf(w) !== -1; });
  }

  function renderSectors() {
    var ul = document.getElementById("sectors");
    ul.innerHTML = "";
    ["All"].concat(SECTORS).forEach(function (s) {
      var count = s === "All" ? ALUMNI.length : ALUMNI.filter(function (p) { return p.sector === s; }).length;
      if (!count) return;
      var b = el("button", { type: "button", "aria-pressed": String(state.sector === s), text: (s === "All" ? "All Alumni" : s) + " (" + count + ")" });
      b.addEventListener("click", function () { state.sector = s; renderSectors(); render(); });
      ul.appendChild(el("li", {}, [b]));
    });
  }

  function render() {
    var root = document.getElementById("alumni");
    root.innerHTML = "";
    var list = ALUMNI.filter(matches);

    document.getElementById("result-count").textContent =
      (state.query || state.sector !== "All") ? list.length + " of " + ALUMNI.length + " alumni" : "";

    if (!list.length) {
      root.appendChild(el("p", { class: "empty", text: "No alumni match your search." }));
      return;
    }

    LEVELS.forEach(function (lvl) {
      var people = list.filter(function (p) { return level(p) === lvl.key; });
      if (!people.length) return;

      root.appendChild(el("section", { class: "level-section", id: lvl.key }, [
        el("h2", { class: "level-heading" }, [
          document.createTextNode(lvl.label),
          el("span", { class: "level-count", text: people.length + (people.length === 1 ? " alumnus" : " alumni") })
        ]),
        el("div", { class: "cards" }, people.map(card))
      ]));
    });
  }

  var search = document.getElementById("search");
  search.addEventListener("input", function () {
    state.query = search.value.trim().toLowerCase();
    render();
  });

  renderSectors();
  render();
})();
