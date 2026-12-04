/* EvoD Trader — renders the catalogue in indicators.js. No dependencies. */
(function () {
  "use strict";

  var grid = document.getElementById("grid");
  var filterBar = document.getElementById("filters");
  var intro = document.getElementById("intro");
  var year = document.getElementById("year");

  if (year) year.textContent = String(new Date().getFullYear());
  if (intro && typeof INTRO === "string") intro.textContent = INTRO;

  if (!grid || typeof INDICATORS === "undefined") return;

  var repo = (typeof REPO_URL === "string" ? REPO_URL : "").replace(/\/+$/, "");
  var active = "All";

  var STATUS_LABEL = {
    published: "Published",
    private: "Not yet published",
    wip: "In progress"
  };

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }

  function chip(cls, text) {
    return el("span", "chip " + cls, text);
  }

  function card(ind) {
    var c = el("article", "card");

    var chips = el("div", "card-chips");
    if (ind.platform) chips.appendChild(chip("platform", ind.platform));
    if (ind.version) chips.appendChild(chip("version", ind.version));
    var status = ind.status || "private";
    chips.appendChild(chip("status-" + status, STATUS_LABEL[status] || status));
    c.appendChild(chips);

    c.appendChild(el("h3", null, ind.name));
    if (ind.tagline) c.appendChild(el("p", "tagline", ind.tagline));
    if (ind.blurb) c.appendChild(el("p", "blurb", ind.blurb));

    if (ind.points && ind.points.length) {
      var ul = el("ul");
      ind.points.forEach(function (p) { ul.appendChild(el("li", null, p)); });
      c.appendChild(ul);
    }

    var actions = el("div", "card-actions");
    if (ind.tradingview) {
      var tv = el("a", "btn primary", "View on TradingView");
      tv.href = ind.tradingview;
      tv.rel = "noopener";
      actions.appendChild(tv);
    }
    if (ind.source && repo) {
      var src = el("a", "btn", "Source");
      src.href = repo + "/blob/main/" + ind.source;
      src.rel = "noopener";
      actions.appendChild(src);
    }
    if (actions.childNodes.length) c.appendChild(actions);

    return c;
  }

  function platforms() {
    var seen = [];
    INDICATORS.forEach(function (i) {
      if (i.platform && seen.indexOf(i.platform) === -1) seen.push(i.platform);
    });
    return ["All"].concat(seen);
  }

  function render() {
    grid.textContent = "";
    var shown = INDICATORS.filter(function (i) {
      return active === "All" || i.platform === active;
    });

    if (!shown.length) {
      grid.appendChild(el("p", "empty", "Nothing listed for " + active + " yet."));
      return;
    }
    shown.forEach(function (i) { grid.appendChild(card(i)); });
  }

  function buildFilters() {
    if (!filterBar) return;
    platforms().forEach(function (name) {
      var b = el("button", "filter", name);
      b.type = "button";
      b.setAttribute("aria-pressed", String(name === active));
      b.addEventListener("click", function () {
        active = name;
        Array.prototype.forEach.call(filterBar.children, function (other) {
          other.setAttribute("aria-pressed", String(other === b));
        });
        render();
      });
      filterBar.appendChild(b);
    });
  }

  buildFilters();
  render();
})();
