/* Refresh in the home-screen app only (iOS/Android without browser bar). Does nothing in a normal browser.
   1. Coming back after at least 30 s, the page quietly checks (HEAD, ETag/Last-Modified of its own URL)
      whether a newer version exists and reloads if so.
   2. Pulling down from the very top reloads, like a native app. Own gestures (sliders, inputs, sideways
      scrolling tables, inner scroll areas) take priority.
   No tracking: requests go to this site only. */
(function (root) {
  "use strict";

  var SCHWELLE = 80;      // px of pull needed (after damping)
  var DAEMPFUNG = 0.55;   // finger distance -> pull distance
  var MAXZUG = SCHWELLE * 1.4;
  var WEG_MS = 30000;

  function istApp(nav, mm) {
    return !!(nav && nav.standalone === true) ||
      !!(mm && mm("(display-mode: standalone)").matches);
  }
  function zugWeite(dy) { return dy > 0 ? dy * DAEMPFUNG : 0; }
  function istBereit(px) { return px >= SCHWELLE; }
  function fortschritt(px) { return Math.max(0, Math.min(100, Math.round(px / SCHWELLE * 100))); }
  function istNeu(alt, neu) { return !!(alt && neu && alt !== neu); }
  function nachWeg(weg, jetzt) { return !!weg && jetzt - weg >= WEG_MS; }

  var api = { istApp: istApp, zugWeite: zugWeite, istBereit: istBereit, fortschritt: fortschritt,
              istNeu: istNeu, nachWeg: nachWeg, SCHWELLE: SCHWELLE };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  if (!root || !root.document) return;

  var doc = root.document;
  if (!istApp(root.navigator, root.matchMedia && root.matchMedia.bind(root))) return;

  var de = (doc.documentElement.lang || "en").indexOf("de") === 0;
  var stand = null, weg = 0;

  function kennung() {
    return root.fetch(root.location.pathname, { method: "HEAD", cache: "no-store" }).then(function (r) {
      return r.ok ? (r.headers.get("etag") || r.headers.get("last-modified") || "") : null;
    }).catch(function () { return null; });
  }
  kennung().then(function (k) { stand = k; });

  doc.addEventListener("visibilitychange", function () {
    if (doc.hidden) { weg = Date.now(); return; }
    if (!nachWeg(weg, Date.now())) return;
    kennung().then(function (k) {
      if (istNeu(stand, k)) root.location.reload();
      else if (k) stand = k;
    });
  });

  /* Pull down */
  var css = doc.createElement("link");
  css.rel = "stylesheet"; css.href = "/frisch.css";
  doc.head.appendChild(css);

  var kreis = doc.createElement("div");
  kreis.className = "frisch";
  kreis.setAttribute("role", "status");
  kreis.setAttribute("aria-live", "polite");
  kreis.innerHTML = '<span class="frisch-ring" aria-hidden="true"></span><span class="frisch-text"></span>';
  var text = kreis.querySelector(".frisch-text");
  doc.body.appendChild(kreis);

  var y0 = null, x0 = 0, zug = 0, entschieden = false;

  function zeigen(px) {
    kreis.style.setProperty("--zug", Math.min(px, MAXZUG) + "px");
    kreis.style.setProperty("--p", fortschritt(px));
    kreis.classList.toggle("bereit", istBereit(px));
    text.textContent = istBereit(px) ? (de ? "Loslassen zum Aktualisieren" : "Release to refresh")
                                     : (de ? "Zum Aktualisieren ziehen" : "Pull to refresh");
  }
  function verstecken() { kreis.classList.remove("sichtbar", "bereit"); }

  /* Own gestures win: form controls, sliders, opt-out, and scroll areas that are scrolled or scroll sideways. */
  function sperrig(el) {
    if (!el || !el.closest) return false;
    if (el.closest("input, textarea, select, [role='slider'], [data-no-pull]")) return true;
    for (var n = el; n && n !== doc.body && n.nodeType === 1; n = n.parentElement) {
      if (n.scrollTop > 0 || n.scrollLeft > 0) return true;
      var s = root.getComputedStyle(n);
      if (/(auto|scroll)/.test(s.overflowX) && n.scrollWidth > n.clientWidth) return true;
    }
    return false;
  }
  function oben() { return (root.scrollY || doc.documentElement.scrollTop || 0) <= 0; }

  doc.addEventListener("touchstart", function (e) {
    y0 = null;
    if (!oben() || e.touches.length !== 1 || sperrig(e.target)) return;
    y0 = e.touches[0].clientY; x0 = e.touches[0].clientX; zug = 0; entschieden = false;
  }, { passive: true });

  doc.addEventListener("touchmove", function (e) {
    if (y0 === null) return;
    if (e.touches.length !== 1 || !oben()) { y0 = null; verstecken(); return; }
    var dy = e.touches[0].clientY - y0, dx = e.touches[0].clientX - x0;
    if (!entschieden && (Math.abs(dx) > 8 || Math.abs(dy) > 8)) {
      entschieden = true;
      if (dy <= 0 || Math.abs(dx) > Math.abs(dy)) { y0 = null; return; } // upward or sideways: not ours
    }
    zug = zugWeite(dy);
    if (zug <= 4) { verstecken(); return; }
    kreis.classList.add("sichtbar");
    zeigen(zug);
  }, { passive: true });

  doc.addEventListener("touchcancel", function () { y0 = null; zug = 0; verstecken(); }, { passive: true });

  doc.addEventListener("touchend", function () {
    if (y0 === null) return;
    y0 = null;
    if (istBereit(zug)) {
      kreis.classList.add("laedt");
      text.textContent = de ? "Wird aktualisiert …" : "Refreshing …";
      root.location.reload();
    } else {
      verstecken();
    }
    zug = 0;
  }, { passive: true });
})(typeof window !== "undefined" ? window : null);
