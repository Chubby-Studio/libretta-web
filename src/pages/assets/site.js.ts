// The script of every page: the cookie notice for Google Analytics, the language menu, and a notice
// offering the visitor's language when the page exists in it. Nothing redirects on its own, and
// Tag Manager loads only after the visitor accepts.
import type { APIRoute } from "astro";
import { LANGUAGES, texts } from "../../lib/i18n";
import { GTM_ID } from "../../lib/analytics";

export const GET: APIRoute = () => {
  const strings = Object.fromEntries(
    LANGUAGES.map((l) => {
      const t = texts(l.code);
      return [l.code, [l.hreflang, l.direction, t.notice_link, t.notice_close, t.cookie_text, t.cookie_accept, t.cookie_reject]];
    }),
  );
  const script = `(function () {
  var S = ${JSON.stringify(strings)};
  var GTM = ${JSON.stringify(GTM_ID)};
  var here = document.documentElement.getAttribute("data-code");
  function get(key) { try { return localStorage.getItem(key); } catch (e) { return null; } }
  function set(key, value) { try { localStorage.setItem(key, value); } catch (e) {} }
  function alternate(code) {
    var link = document.querySelector('link[rel="alternate"][hreflang="' + S[code][0] + '"]');
    return link ? new URL(link.href).pathname : null;
  }
  function box(code, extra) {
    var el = document.createElement("div");
    el.className = "notice" + (extra ? " " + extra : "");
    el.lang = S[code][0];
    el.dir = S[code][1];
    return el;
  }
  function button(label, onClick, className) {
    var b = document.createElement("button");
    b.type = "button";
    if (className) b.className = className;
    b.textContent = label;
    b.addEventListener("click", onClick);
    return b;
  }

  window.librettaPick = function (code) {
    set("lang", code);
    location.href = alternate(code) || (code === "en" ? "/" : "/" + code + "/");
  };

  function match(tag) {
    tag = tag.toLowerCase();
    if (tag.indexOf("yue") === 0 || /^zh(-hant)?-(hk|mo)/.test(tag)) return "zh-hk";
    if (tag.indexOf("zh") === 0) return /hant|-tw/.test(tag) ? "zh-hant" : "zh-hans";
    if (tag.indexOf("pt") === 0) return tag === "pt-br" || tag === "pt" ? "pt-br" : "pt-pt";
    var primary = tag.split("-")[0];
    if (primary === "nb" || primary === "nn") primary = "no";
    return S[primary] ? primary : null;
  }
  function languageNotice() {
    var want = get("lang");
    if (!want || !S[want]) {
      want = null;
      var tags = navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || "en"];
      for (var i = 0; i < tags.length && !want; i++) want = match(tags[i]);
    }
    if (!want || want === here) return;
    var href = alternate(want);
    if (!href) return;
    var el = box(want);
    var link = document.createElement("a");
    link.href = href + location.hash;
    link.textContent = S[want][2];
    link.addEventListener("click", function () { set("lang", want); });
    var close = button("\\u00D7", function () { set("lang", here); el.remove(); });
    close.setAttribute("aria-label", S[want][3]);
    el.appendChild(link);
    el.appendChild(close);
    document.body.appendChild(el);
  }

  function loadTagManager() {
    if (!GTM || window.librettaTagManager) return;
    window.librettaTagManager = true;
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({ "gtm.start": Date.now(), event: "gtm.js" });
    var s = document.createElement("script");
    s.async = true;
    s.src = "https://www.googletagmanager.com/gtm.js?id=" + GTM;
    document.head.appendChild(s);
  }
  function clearAnalyticsCookies() {
    document.cookie.split(";").forEach(function (c) {
      var name = c.split("=")[0].trim();
      if (name.indexOf("_ga") === 0 || name.indexOf("_gid") === 0) {
        ["", "; domain=" + location.hostname, "; domain=." + location.hostname].forEach(function (d) {
          document.cookie = name + "=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/" + d;
        });
      }
    });
  }
  function cookieNotice() {
    var old = document.querySelector(".notice");
    if (old) old.remove();
    var el = box(here, "consent");
    var text = document.createElement("p");
    text.textContent = S[here][4];
    var actions = document.createElement("div");
    actions.appendChild(button(S[here][6], function () {
      var was = get("consent");
      set("consent", "denied");
      el.remove();
      if (was === "granted") { clearAnalyticsCookies(); location.reload(); return; }
      languageNotice();
    }));
    actions.appendChild(button(S[here][5], function () {
      set("consent", "granted");
      el.remove();
      loadTagManager();
      languageNotice();
    }, "primary"));
    el.appendChild(text);
    el.appendChild(actions);
    document.body.appendChild(el);
  }
  window.librettaCookies = cookieNotice;

  // The launch list: the form posts to Loops without leaving the page and says how it went.
  document.addEventListener("submit", function (event) {
    var form = event.target;
    if (!form.classList || !form.classList.contains("signup")) return;
    event.preventDefault();
    var status = form.querySelector("[role=status]");
    var button = form.querySelector("button");
    button.disabled = true;
    fetch(form.action, { method: "POST", headers: { "Content-Type": "application/x-www-form-urlencoded" }, body: new URLSearchParams(new FormData(form)).toString() })
      .then(function (r) { if (!r.ok) throw new Error(); form.classList.add("done"); status.textContent = form.getAttribute("data-done"); })
      .catch(function () { button.disabled = false; status.textContent = form.getAttribute("data-error"); });
  });

  // The bar of the blog stays at the top: over the head it takes the head's colours, past it the page's.
  var opening = document.querySelector(".opening");
  if (document.querySelector("[data-page=post] header.bar, [data-page=blog] header.bar")) {
    var past = function () {
      var line = opening ? opening.offsetHeight - 68 : 8;
      document.documentElement.classList.toggle("scrolled", scrollY > line);
    };
    addEventListener("scroll", past, { passive: true });
    past();
  }

  // The search of the blog: it fetches the posts of the language once, when the visitor starts to
  // type, keeps the posts whose words hold every word typed, title first, and lists them in place
  // of the page with the words found underlined. The query stays in the address, to share it.
  var search = document.querySelector("[data-search]");
  if (search) {
    var field = search.querySelector("input");
    var found = document.querySelector(".found");
    var list = found.querySelector("ol");
    var none = found.querySelector(".none");
    var data = null, loading = null, timer = 0;
    var fold = function (s) { return s.normalize("NFKD").replace(/[\u0300-\u036f]/g, "").toLowerCase(); };
    var load = function () {
      return loading || (loading = fetch(search.getAttribute("data-search")).then(function (r) { return r.json(); }).then(function (d) {
        data = d.map(function (x) { x.ft = fold(x.t); x.f = fold(x.t + " " + x.d + " " + x.k + " " + x.c); return x; });
      }));
    };
    var marked = function (text, words) {
      var span = document.createElement("span");
      var low = fold(text);
      if (low.length !== text.length) { span.textContent = text; return span; }
      var hits = [];
      words.forEach(function (w) { var i = low.indexOf(w); while (i > -1) { hits.push([i, i + w.length]); i = low.indexOf(w, i + w.length); } });
      hits.sort(function (a, b) { return a[0] - b[0]; });
      var at = 0;
      hits.forEach(function (h) {
        if (h[0] < at) return;
        span.appendChild(document.createTextNode(text.slice(at, h[0])));
        var m = document.createElement("mark");
        m.textContent = text.slice(h[0], h[1]);
        span.appendChild(m);
        at = h[1];
      });
      span.appendChild(document.createTextNode(text.slice(at)));
      return span;
    };
    var row = function (x, words) {
      var li = document.createElement("li");
      var a = document.createElement("a");
      a.href = x.p;
      var meta = document.createElement("span");
      meta.className = "meta";
      var glyph = found.querySelector('template[data-glyph="' + x.g + '"]');
      if (glyph) meta.appendChild(glyph.content.cloneNode(true));
      if (x.c) { var c = document.createElement("span"); c.className = "category"; c.textContent = x.c; meta.appendChild(c); }
      var w = document.createElement("time"); w.textContent = x.w; meta.appendChild(w);
      var title = marked(x.t, words); title.className = "title";
      var desc = marked(x.d, words); desc.className = "desc";
      a.appendChild(meta); a.appendChild(title); a.appendChild(desc);
      li.appendChild(a);
      return li;
    };
    var show = function () {
      var q = field.value.trim();
      var url = new URL(location.href);
      if (q) url.searchParams.set("q", q); else url.searchParams.delete("q");
      history.replaceState(null, "", url);
      document.documentElement.classList.toggle("searching", !!q);
      if (!q) { found.hidden = true; return; }
      load().then(function () {
        if (field.value.trim() !== q) return;
        var words = fold(q).split(/\s+/).filter(Boolean);
        var hits = data.filter(function (x) { return words.every(function (w) { return x.f.indexOf(w) > -1; }); });
        hits.sort(function (a, b) { return words.filter(function (w) { return b.ft.indexOf(w) > -1; }).length - words.filter(function (w) { return a.ft.indexOf(w) > -1; }).length; });
        list.textContent = "";
        hits.slice(0, 24).forEach(function (x) { list.appendChild(row(x, words)); });
        none.hidden = hits.length > 0;
        found.hidden = false;
      });
    };
    field.addEventListener("focus", load, { once: true });
    field.addEventListener("input", function () { clearTimeout(timer); timer = setTimeout(show, 60); });
    field.addEventListener("keydown", function (e) { if (e.key === "Escape") { field.value = ""; show(); } });
    search.addEventListener("submit", function (e) {
      e.preventDefault();
      var first = list.querySelector("a");
      if (first && !found.hidden) location.href = first.href;
    });
    var asked = new URLSearchParams(location.search).get("q");
    if (asked) { field.value = asked; show(); }
  }

  // The dial of a post: the needle follows the reading, the stations move to where their sections
  // really start, the one being read is marked, and where the reader stopped is kept for next time.
  var dial = document.querySelector("[data-dial]");
  var prose = document.querySelector("[data-prose]");
  if (dial && prose) {
    var slot = dial.parentNode;
    var stations = Array.prototype.slice.call(dial.querySelectorAll("li")).map(function (li) {
      var a = li.querySelector("a");
      return { li: li, a: a, h: document.getElementById(decodeURIComponent(a.hash.slice(1))) };
    }).filter(function (s) { return s.h; });
    var bars = Array.prototype.slice.call(dial.querySelectorAll(".bars i"));
    var now = dial.querySelector(".now");
    var left = dial.querySelector(".left");
    var key = "read:" + location.pathname;
    var top = 0, height = 1, last = -1;
    var pct = function (n) { return (Math.max(0, Math.min(1, n)) * 100).toFixed(2) + "%"; };
    var measure = function () {
      top = prose.getBoundingClientRect().top + scrollY;
      height = Math.max(1, prose.offsetHeight);
      stations.forEach(function (s, i) {
        s.at = (s.h.getBoundingClientRect().top + scrollY - top) / height;
        s.li.style.setProperty("--at", pct(s.at));
      });
      stations.forEach(function (s, i) {
        s.li.classList.remove("near-end");
        s.li.style.setProperty("--to", pct((i + 1 < stations.length ? stations[i + 1].at : 1) - s.at));
      });
      // A last section too close to the end for its name: the name ends at the end of the scale.
      // Measured on the slot, which keeps the width of the scale while the dial is docked.
      var width = slot.offsetWidth;
      var end = stations[stations.length - 1];
      var need = end ? Math.min(end.a.textContent.length * 7, 224) + 16 : 0;
      if (end && (1 - end.at) * width < need) {
        end.li.classList.add("near-end");
        var before = stations[stations.length - 2];
        if (before) before.li.style.setProperty("--to", pct(1 - need / width - before.at));
      }
      // A name with no room left keeps its mark and says itself only when it is the one being read.
      stations.forEach(function (s) { s.li.classList.toggle("squeezed", s.li.offsetWidth < 56 && !s.li.classList.contains("near-end")); });
    };
    // Docking is one gesture with the bar taking the title. On a phone or tablet the dial comes out
    // from under the bar and the wave draws itself in, left to right, as a voice does; it goes back
    // under the bar, quicker, when the body ends. On a wide screen it fades in down the margin.
    var narrow = matchMedia("(max-width: 75.99rem)");
    var still = matchMedia("(prefers-reduced-motion: reduce)");
    var rtl = document.documentElement.dir === "rtl";
    var wave = dial.querySelector(".bars");
    var docked = false, moves = [];
    var stop = function () { moves.forEach(function (m) { m.cancel(); }); moves = []; };
    var dock = function (on) {
      if (on === docked) return;
      docked = on;
      stop();
      if (on) dial.classList.add("docked");
      if (!dial.animate) { if (!on) dial.classList.remove("docked"); return; }
      var away = still.matches ? { opacity: 0 }
        : narrow.matches ? { transform: "translateY(-100%)" }
        : { opacity: 0, transform: "translateX(" + (rtl ? "" : "-") + "0.75rem)" };
      var here = { opacity: 1, transform: "none" };
      if (on) {
        moves.push(dial.animate([away, here], { duration: narrow.matches ? 420 : 320, easing: "cubic-bezier(0.32, 0.72, 0, 1)" }));
        if (wave && narrow.matches && !still.matches) {
          moves.push(wave.animate([
            { clipPath: rtl ? "inset(0 0 0 100%)" : "inset(0 100% 0 0)", transform: "scaleY(0.3)" },
            { clipPath: "inset(0 0 0 0)", transform: "none" },
          ], { duration: 640, delay: 140, easing: "cubic-bezier(0.23, 1, 0.32, 1)", fill: "backwards" }));
        }
      } else {
        var out = dial.animate([here, away], { duration: 200, easing: "cubic-bezier(0.23, 1, 0.32, 1)", fill: "forwards" });
        out.onfinish = function () { dial.classList.remove("docked"); out.cancel(); };
        moves.push(out);
      }
    };
    var saved = parseFloat(get(key));
    if (saved > 0.05 && saved < 0.95) { left.hidden = false; left.style.setProperty("--left", pct(saved)); }
    var reading = function () {
      var read = Math.max(0, Math.min(1, (scrollY + innerHeight * 0.3 - top) / height));
      dial.style.setProperty("--read", pct(read));
      // Docked only while the body of the post is being read: at the top on a phone, down the left
      // margin on a wide screen.
      var body = prose.getBoundingClientRect();
      // On a wide screen the dial stands in the margin beside the cover, so it waits for the cover to
      // have gone under the bar.
      var from = narrow.matches ? innerHeight * 0.25 : 80;
      dock(slot.getBoundingClientRect().bottom < 0 && body.top < from && body.bottom > innerHeight * 0.3);
      var current = null;
      stations.forEach(function (s) { if (s.at <= read + 0.001) current = s; s.li.removeAttribute("aria-current"); });
      if (current) current.li.setAttribute("aria-current", "location");
      if (now) now.textContent = current ? current.a.textContent : (stations[0] ? stations[0].a.textContent : "");
      var lit = Math.round(read * bars.length);
      if (lit !== last) { bars.forEach(function (b, i) { b.classList.toggle("read", i < lit); }); last = lit; }
      if (read > 0.02) set(key, read.toFixed(3));
    };
    var frame = 0;
    var schedule = function () { if (!frame) frame = requestAnimationFrame(function () { frame = 0; reading(); }); };
    measure();
    reading();
    addEventListener("scroll", schedule, { passive: true });
    addEventListener("resize", function () { measure(); schedule(); });
    addEventListener("load", function () { measure(); schedule(); });
  }

  var consent = get("consent");
  if (consent === "granted") loadTagManager();
  if (GTM && consent !== "granted" && consent !== "denied") cookieNotice();
  else languageNotice();
})();
`;
  return new Response(script, { headers: { "Content-Type": "text/javascript; charset=utf-8" } });
};
