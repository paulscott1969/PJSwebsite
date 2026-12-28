/* PJS cookie notice + Google Consent Mode v2.
 * The page head sets every Google consent type to "denied" before the GA4 config runs
 * (and re-grants straight away if this visitor already said yes). This file shows a small
 * Accept / Reject notice until the visitor chooses, remembers the choice in localStorage
 * (pjs_consent = granted | denied) and tells Google. Any element with data-cookie-settings
 * re-opens the notice so people can change their mind. Runs on the static pages and the
 * React app alike (it sits outside #root). */
(function () {
  var KEY = 'pjs_consent';
  var GRANTED = { ad_storage: 'granted', ad_user_data: 'granted', ad_personalization: 'granted', analytics_storage: 'granted' };
  var DENIED = { ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied', analytics_storage: 'denied' };

  function stored() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function choose(v) {
    try { localStorage.setItem(KEY, v); } catch (e) {}
    try { if (window.gtag) window.gtag('consent', 'update', v === 'granted' ? GRANTED : DENIED); } catch (e) {}
    var b = document.getElementById('pjs-cookie');
    if (b) b.parentNode.removeChild(b);
  }

  function show() {
    if (document.getElementById('pjs-cookie')) return;
    if (!document.getElementById('pjs-cookie-css')) {
      var s = document.createElement('style');
      s.id = 'pjs-cookie-css';
      s.textContent =
        '#pjs-cookie{position:fixed;left:12px;right:12px;bottom:12px;z-index:2147482000;max-width:560px;margin:0 auto;background:#fff;color:#0b1220;' +
        'border:1px solid #e2e8f0;border-radius:16px;box-shadow:0 12px 40px rgba(11,18,32,.22);padding:16px 18px;' +
        'font-family:ui-sans-serif,system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;font-size:14px;line-height:1.5}' +
        '#pjs-cookie p{margin:0}#pjs-cookie a{color:#1d4ed8;text-decoration:underline}' +
        '#pjs-cookie .pjs-cookie-row{display:flex;gap:10px;margin-top:12px}' +
        '#pjs-cookie button{flex:1;min-height:44px;border-radius:999px;font-size:15px;font-weight:700;cursor:pointer;border:2px solid #1d4ed8}' +
        '#pjs-cookie .pjs-accept{background:#1d4ed8;color:#fff}#pjs-cookie .pjs-reject{background:#fff;color:#1d4ed8}' +
        /* Phones: smaller, and sits above the call button so people can always ring Paul */
        '@media (max-width:639px){#pjs-cookie{bottom:calc(92px + env(safe-area-inset-bottom));padding:12px 14px;font-size:13px;line-height:1.4}#pjs-cookie .pjs-cookie-row{margin-top:8px}}';
      document.head.appendChild(s);
    }
    var d = document.createElement('div');
    d.id = 'pjs-cookie';
    d.setAttribute('role', 'region');
    d.setAttribute('aria-label', 'Cookie notice');
    d.innerHTML =
      '<p>Can we use Google Analytics cookies to see how people use this website? They only go on if you say yes. ' +
      '<a href="/privacy-policy">Privacy policy</a></p>' +
      '<div class="pjs-cookie-row"><button type="button" class="pjs-reject">Reject</button><button type="button" class="pjs-accept">Accept</button></div>';
    document.body.appendChild(d);
    d.querySelector('.pjs-accept').addEventListener('click', function () { choose('granted'); });
    d.querySelector('.pjs-reject').addEventListener('click', function () { choose('denied'); });
  }

  document.addEventListener('click', function (e) {
    var t = e.target && e.target.closest ? e.target.closest('[data-cookie-settings]') : null;
    if (!t) return;
    e.preventDefault();
    show();
  });

  if (!stored()) {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', show);
    else show();
  }
})();
