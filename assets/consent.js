/* Умна ученическа кутия — банер за бисквитки + Meta Pixel (зарежда се САМО след „Приемам“).
   За да се включи: сложи числото от Events Manager в PIXEL_ID. Докато е празно, нищо не се показва и не се зарежда. */
(function () {
  var PIXEL_ID = ""; // напр. "123456789012345"
  var KEY = "uk_cookie_consent";

  function get() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function set(v) { try { localStorage.setItem(KEY, v); } catch (e) {} }

  var queue = [];
  function track(name, params) {
    if (window.fbq) window.fbq("track", name, params || {});
    else queue.push([name, params]);
  }
  // Извиква се от страниците след успешна поръчка / записване.
  window.ukTrack = function (name, params) { if (/^\d{10,20}$/.test(PIXEL_ID) && get() === "yes") track(name, params); };

  if (!/^\d{10,20}$/.test(PIXEL_ID)) { window.ukCookieSettings = function () {}; return; }

  function loadPixel() {
    if (window.fbq) return;
    !function (f, b, e, v, n, t, s) { if (f.fbq) return; n = f.fbq = function () { n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments) };
      if (!f._fbq) f._fbq = n; n.push = n; n.loaded = !0; n.version = "2.0"; n.queue = []; t = b.createElement(e); t.async = !0;
      t.src = v; s = b.getElementsByTagName(e)[0]; s.parentNode.insertBefore(t, s) }(window, document, "script", "https://connect.facebook.net/en_US/fbevents.js");
    window.fbq("init", PIXEL_ID);
    window.fbq("track", "PageView");
    queue.splice(0).forEach(function (q) { window.fbq("track", q[0], q[1] || {}); });
  }

  var css = "#uk-cc{position:fixed;left:12px;right:12px;bottom:12px;z-index:9999;max-width:560px;margin:0 auto;background:#fff;color:#1d1d1f;border-radius:16px;"
    + "box-shadow:0 8px 30px rgba(0,0,0,.18);padding:16px 18px;font:14.5px/1.5 Inter,-apple-system,'Segoe UI',Roboto,sans-serif}"
    + "#uk-cc a{color:#0f7a72}#uk-cc .b{display:flex;gap:8px;justify-content:flex-end;margin-top:12px}"
    + "#uk-cc button{border-radius:12px;padding:9px 16px;font:600 14px Inter,sans-serif;cursor:pointer}"
    + "#uk-cc .n{border:1px solid #d2d2d7;background:#fff;color:#1d1d1f}#uk-cc .y{border:0;background:#0f7a72;color:#fff}";

  function banner() {
    if (document.getElementById("uk-cc")) return;
    var st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);
    var d = document.createElement("div"); d.id = "uk-cc"; d.setAttribute("role", "dialog"); d.setAttribute("aria-label", "Бисквитки");
    d.innerHTML = 'Искаме да използваме бисквитки на Meta (Facebook), за да измерваме рекламите си. Зареждат се само ако ги приемете. '
      + '<a href="poveritelnost.html#biskvitki">Научете повече</a><div class="b"><button class="n" type="button">Отказвам</button><button class="y" type="button">Приемам</button></div>';
    document.body.appendChild(d);
    d.querySelector(".n").onclick = function () { set("no"); d.remove(); };
    d.querySelector(".y").onclick = function () { set("yes"); d.remove(); loadPixel(); };
  }

  window.ukCookieSettings = function () { try { localStorage.removeItem(KEY); } catch (e) {} banner(); };

  var c = get();
  if (c === "yes") loadPixel();
  else if (c !== "no") {
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", banner); else banner();
  }
})();
