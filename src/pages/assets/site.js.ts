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

  // The bar stays at the top: it floats once the page moves and, past the head of a post, it takes its title.
  var opening = document.querySelector(".opening");
  if (document.querySelector("header.bar")) {
    var past = function () {
      var line = opening ? opening.offsetHeight - 68 : 8;
      document.documentElement.classList.toggle("scrolled", scrollY > 8);
      document.documentElement.classList.toggle("reading", scrollY > line);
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
      li.setAttribute("data-category", x.g);
      a.className = "row";
      var meta = document.createElement("span");
      meta.className = "meta";
      [x.w, x.c, x.m + " min"].forEach(function (s) { if (!s) return; var part = document.createElement("span"); part.textContent = s; meta.appendChild(part); });
      var title = marked(x.t, words); title.className = "title";
      var desc = marked(x.d, words); desc.className = "desc";
      a.appendChild(title); a.appendChild(meta); a.appendChild(desc);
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

  // The categories of the blog open from a button, and close as a menu does.
  var picker = document.querySelector("[data-picker]");
  if (picker) {
    document.addEventListener("pointerdown", function (e) { if (!picker.contains(e.target)) picker.open = false; });
    picker.addEventListener("keydown", function (e) { if (e.key === "Escape" && picker.open) { picker.open = false; picker.querySelector("summary").focus(); } });
    picker.addEventListener("focusout", function (e) { if (e.relatedTarget && !picker.contains(e.relatedTarget)) picker.open = false; });
  }

  // The contents at hand while a post is read on a phone or a tablet: a small piece at the foot of the
  // window with the section being read, that opens into all of them. Returns what to do on scroll.
  function guideOf(nav, entries) {
    var title = nav.getAttribute("aria-label");
    var prose = document.querySelector("[data-prose]");
    var root = document.createElement("div");
    root.className = "guide";
    root.innerHTML = '<button type="button" aria-expanded="false" aria-controls="guide-list"><span class="now"></span><span class="count"></span><svg class="turn" viewBox="0 0 12 12" aria-hidden="true"><path d="m2 8 4-4 4 4"/></svg></button><ol id="guide-list"></ol>';
    var button = root.querySelector("button"), now = root.querySelector(".now"), count = root.querySelector(".count"), list = root.querySelector("ol");
    var links = entries.map(function (e) {
      var li = document.createElement("li"), a = e.a.cloneNode(true);
      li.appendChild(a);
      list.appendChild(li);
      return a;
    });
    nav.appendChild(root);
    var at = -2, open = false, going = -1, settle = 0;
    var calm = matchMedia("(prefers-reduced-motion: reduce)");
    var write = function () {
      var text = open || at < 0 ? title : links[at].textContent;
      if (now.textContent !== text) {
        now.textContent = text;
        if (now.animate && !calm.matches) now.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 200, easing: "ease-out" });
      }
      count.textContent = Math.max(at + 1, 1) + "/" + links.length;
    };
    var go = function (i) {
      if (i === at) return;
      if (links[at]) links[at].removeAttribute("aria-current");
      if (links[i]) links[i].setAttribute("aria-current", "location");
      at = i;
      write();
    };
    var set = function (value) {
      if (value === open) return;
      open = value;
      root.classList.toggle("open", open);
      button.setAttribute("aria-expanded", String(open));
      if (open && links[at]) list.scrollTop = links[at].offsetTop - list.clientHeight / 2;
      write();
    };
    // Above the notice of the cookies while it is there.
    var lift = function () {
      var notice = document.querySelector(".notice");
      root.style.setProperty("--lift", notice ? notice.offsetHeight + 12 + "px" : "0px");
    };
    new MutationObserver(lift).observe(document.body, { childList: true });
    addEventListener("resize", lift);
    lift();
    var arrived = function () { clearTimeout(settle); going = -1; tick(); };
    var tick = function () {
      var i = -1, line = innerHeight * 0.3;
      entries.forEach(function (e, n) { if (e.h.getBoundingClientRect().top < line) i = n; });
      var box = prose.getBoundingClientRect();
      var here = box.top < line && box.bottom > innerHeight * 0.6;
      root.classList.toggle("here", here || going > -1);
      if (!here && going < 0) set(false);
      go(going > -1 ? going : i);
    };
    button.addEventListener("click", function () { set(!open); });
    links.forEach(function (a, i) {
      a.addEventListener("click", function (e) {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.button) return;
        e.preventDefault();
        var h = entries[i].h;
        going = i;
        go(i);
        set(false);
        history.replaceState(null, "", a.hash);
        h.tabIndex = -1;
        h.focus({ preventScroll: true });
        h.scrollIntoView({ behavior: calm.matches ? "auto" : "smooth", block: "start" });
        clearTimeout(settle);
        settle = setTimeout(arrived, 1500);
      });
    });
    addEventListener("scrollend", function () { if (going > -1) arrived(); });
    document.addEventListener("pointerdown", function (e) { if (open && !root.contains(e.target)) set(false); });
    root.addEventListener("keydown", function (e) { if (e.key === "Escape" && open) { set(false); button.focus(); } });
    root.addEventListener("focusout", function (e) { if (e.relatedTarget && !root.contains(e.relatedTarget)) set(false); });
    return tick;
  }

  // A jump inside the page glides to its place, and going back returns to where it was.
  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest('a[href^="#"]');
    if (!a || a.hash.length < 2 || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.button) return;
    var to = document.getElementById(decodeURIComponent(a.hash.slice(1)));
    if (!to) return;
    e.preventDefault();
    if (a.hash !== location.hash) history.pushState(null, "", a.hash);
    if (!to.hasAttribute("tabindex")) to.tabIndex = -1;
    to.focus({ preventScroll: true });
    to.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" });
  });

  // The contents of a post: open in the margin of a wide screen, closed in its card on a narrow one,
  // with the section being read marked.
  var contents = document.querySelector("[data-contents]");
  if (contents) {
    var box2 = contents.querySelector("details");
    var wide = matchMedia("(min-width: 76rem)");
    var fit = function () { box2.open = wide.matches; };
    fit();
    wide.addEventListener("change", fit);
    var entries = Array.prototype.slice.call(contents.querySelectorAll("a")).map(function (a) {
      return { a: a, h: document.getElementById(decodeURIComponent(a.hash.slice(1))) };
    }).filter(function (e) { return e.h; });
    var frame = 0, marked2 = null;
    var guide = entries.length ? guideOf(contents, entries) : null;
    var mark = function () {
      frame = 0;
      if (guide && !wide.matches) { guide(); return; }
      var current = null;
      entries.forEach(function (e) { if (e.h.getBoundingClientRect().top < innerHeight * 0.3) current = e.a; });
      if (current === marked2) return;
      if (marked2) marked2.removeAttribute("aria-current");
      if (current) current.setAttribute("aria-current", "location");
      marked2 = current;
    };
    mark();
    wide.addEventListener("change", mark);
    addEventListener("scroll", function () { if (!frame) frame = requestAnimationFrame(mark); }, { passive: true });
  }

  // The call to the app comes alive near the screen; its script waits until then. With reduced motion
  // or a visitor saving data, the drawing stays still.
  var calls = document.querySelectorAll(".call");
  if (calls.length && "IntersectionObserver" in window && !matchMedia("(prefers-reduced-motion: reduce)").matches && !(navigator.connection && navigator.connection.saveData)) {
    var close = new IntersectionObserver(function (list) {
      if (!list.some(function (e) { return e.isIntersecting; })) return;
      close.disconnect();
      var alive = document.createElement("script");
      alive.src = "/assets/call.js";
      document.head.appendChild(alive);
    }, { rootMargin: "600px" });
    calls.forEach(function (c) { close.observe(c); });
  }

  var consent = get("consent");
  if (consent === "granted") loadTagManager();
  if (GTM && consent !== "granted" && consent !== "denied") cookieNotice();
  else languageNotice();
})();
`;
  return new Response(script, { headers: { "Content-Type": "text/javascript; charset=utf-8" } });
};
