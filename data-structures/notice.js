/* Broadcast notice for the Data Structures page ("ملخص أم سميحة").
 * Polls notice.json (every 20 s + when the tab becomes visible) and shows a one-time popup
 * for each new notice id. Closing it marks that id as seen in localStorage, so every visitor
 * sees the announcement once; publishing a new id (or flipping active) reaches open tabs too.
 * Self-contained: injects its own CSS and dialog, styled like the feedback popup. */
(function () {
  'use strict';
  if (window.__omSamihaNotice) return;

  var SEEN_KEY = 'osn:seen:data-structures';
  var POLL_MS = 20000;
  var layer, card, titleEl, kickerEl, bodyEl, ctaLbl, ctaBtn, closeBtn;
  var notice = null, open = false, lastFocus = null, hideTimer = null, showTimer = null, fbWatch = null;

  function get(key) { try { return localStorage.getItem(key) || ''; } catch (e) { return ''; } }
  function set(key, val) { try { localStorage.setItem(key, val); return true; } catch (e) { return false; } }

  function svgExam3d() {
    return '<svg width="26" height="26" viewBox="0 0 32 32" aria-hidden="true" focusable="false">' +
      '<defs><linearGradient id="osnGExam" x1="0" y1="0" x2="1" y2="1">' +
      '<stop offset="0" stop-color="#fffdf2"/><stop offset=".55" stop-color="#ffe38a"/><stop offset="1" stop-color="#f2a900"/>' +
      '</linearGradient></defs>' +
      '<rect x="8" y="5" width="18" height="24" rx="4" fill="#000" opacity=".22"/>' +
      '<rect x="7" y="4" width="18" height="24" rx="4" fill="url(#osnGExam)" stroke="#b36a00" stroke-width=".7"/>' +
      '<rect x="11" y="2.6" width="10" height="4" rx="2" fill="#fff7d6" stroke="#b36a00" stroke-width=".6"/>' +
      '<path d="M11 12h9M11 16h6" stroke="#8a5200" stroke-width="1.5" stroke-linecap="round" opacity=".75"/>' +
      '<path d="M11 21.5l2.6 2.6 4.8-5.2" fill="none" stroke="#197a52" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<ellipse cx="12.8" cy="8.6" rx="2.4" ry="1" fill="#fff" opacity=".55"/>' +
      '</svg>';
  }
  function svgSpark3d() {
    return '<svg width="19" height="19" viewBox="0 0 32 32" aria-hidden="true" focusable="false">' +
      '<defs><linearGradient id="osnGSpark" x1="0" y1="0" x2="1" y2="1">' +
      '<stop offset="0" stop-color="#fff9cf"/><stop offset=".45" stop-color="#ffd24a"/><stop offset="1" stop-color="#e08a00"/>' +
      '</linearGradient></defs>' +
      '<path d="M16 2.6c1.7 7.7 5.5 11.5 13.2 13.2-7.7 1.7-11.5 5.5-13.2 13.2C14.3 21.3 10.5 17.5 2.8 15.8 10.5 14.1 14.3 10.3 16 2.6Z" fill="url(#osnGSpark)" stroke="#a86200" stroke-width=".7" stroke-linejoin="round"/>' +
      '<ellipse cx="12.4" cy="11.2" rx="3.4" ry="1.5" fill="#fff" opacity=".55" transform="rotate(-42 12.4 11.2)"/>' +
      '</svg>';
  }

  var CSS = `
.osn-layer{position:fixed;inset:0;z-index:119;display:flex;align-items:flex-start;justify-content:center;padding:calc(14px + env(safe-area-inset-top,0px)) 12px 14px;pointer-events:none;visibility:hidden;transition:visibility 0s linear .28s}
.osn-layer.is-open{pointer-events:auto;visibility:visible;transition:visibility 0s}
.osn-scrim{position:absolute;inset:0;background:rgba(9,10,16,.52);-webkit-backdrop-filter:blur(2px);backdrop-filter:blur(2px);opacity:0;transition:opacity .26s ease}
.osn-layer.is-open .osn-scrim{opacity:1}
.osn-card{position:relative;width:min(430px,100%);max-height:calc(100dvh - 28px - env(safe-area-inset-top,0px));display:flex;flex-direction:column;background:var(--panel,#fff);color:var(--fg,#1d1f21);border:1px solid var(--line,#e3e4e2);border-radius:20px;box-shadow:0 24px 70px rgba(0,0,0,.4),0 6px 18px rgba(0,0,0,.18);overflow:hidden;opacity:0;transform:translateY(-18px) scale(.96);transform-origin:top center;transition:opacity .24s ease,transform .3s cubic-bezier(.2,.85,.25,1.12);font-family:var(--f-body,"Plus Jakarta Sans","Tajawal",system-ui,sans-serif);direction:rtl;text-align:right}
.osn-layer.is-open .osn-card{opacity:1;transform:none}
.osn-card:focus{outline:none}
.osn-card::before{content:"";position:absolute;inset:0 0 auto 0;height:4px;background:linear-gradient(90deg,var(--g1,#364b63),var(--g3,#5a3f78));z-index:3}
.osn-head{flex:0 0 auto;display:flex;align-items:center;gap:11px;padding:18px 16px 12px;border-bottom:1px solid var(--line,#e3e4e2);background:linear-gradient(180deg,color-mix(in srgb,var(--g3,#5a3f78) 9%,var(--panel,#fff)),var(--panel,#fff))}
.osn-ico{flex:0 0 auto;width:42px;height:42px;border-radius:13px;display:grid;place-items:center;color:#fff;background:linear-gradient(135deg,var(--g1,#364b63),var(--g3,#5a3f78));box-shadow:0 6px 16px color-mix(in srgb,var(--g3,#5a3f78) 38%,transparent)}
.osn-ico svg{display:block}
.osn-head-txt{display:flex;flex-direction:column;gap:2px;min-width:0;flex:1}
.osn-head-txt b{font:700 1rem/1.35 var(--f-body,"Plus Jakarta Sans","Tajawal",system-ui,sans-serif);color:var(--fg)}
.osn-head-txt small{display:flex;align-items:center;gap:7px;flex-wrap:wrap;font:600 .74rem/1.5 var(--f-body,"Plus Jakarta Sans","Tajawal",system-ui,sans-serif);color:var(--muted,#6b7280)}
.osn-new{display:inline-flex;align-items:center;gap:5px;padding:1px 8px;border-radius:999px;font:700 .7rem/1.6 var(--f-body,"Plus Jakarta Sans","Tajawal",system-ui,sans-serif);color:#fff;background:linear-gradient(135deg,var(--g1,#364b63),var(--g3,#5a3f78));box-shadow:0 3px 8px color-mix(in srgb,var(--g3,#5a3f78) 30%,transparent)}
.osn-x{flex:0 0 auto;appearance:none;-webkit-appearance:none;box-sizing:border-box;width:34px;height:34px;margin:0;padding:0;border-radius:50%;display:grid;place-items:center;cursor:pointer;color:var(--muted,#6b7280);border:1px solid var(--line,#e3e4e2);background:var(--panel,#fff);font:700 .9rem/1 system-ui,sans-serif;transition:color .15s,border-color .15s,background .15s}
.osn-x:hover{color:var(--fg);border-color:var(--g3,#5a3f78)}
.osn-body{flex:1 1 auto;min-height:0;overflow-y:auto;overscroll-behavior:contain;-webkit-overflow-scrolling:touch;padding:15px 16px 16px}
.osn-card :focus-visible{outline:2px solid var(--g3,#5a3f78);outline-offset:2px}
.osn-chips{display:flex;flex-wrap:wrap;gap:6px;margin:0 0 12px;padding:0;list-style:none}
.osn-chips li{font:700 .77rem/1.4 var(--f-body,"Plus Jakarta Sans","Tajawal",system-ui,sans-serif);padding:5px 10px;border-radius:999px;border:1px solid color-mix(in srgb,var(--g3,#5a3f78) 30%,var(--line,#e3e4e2));background:color-mix(in srgb,var(--g3,#5a3f78) 7%,var(--panel,#fff));color:var(--fg)}
.osn-lead{margin:0 0 14px;white-space:pre-line;font:500 .93rem/1.85 var(--f-body,"Plus Jakarta Sans","Tajawal",system-ui,sans-serif);color:var(--fg)}
.osn-lead b{font-weight:800;color:color-mix(in srgb,var(--g3,#5a3f78) 55%,var(--fg))}
.osn-cta{display:flex;align-items:center;justify-content:center;gap:8px;box-sizing:border-box;width:100%;min-height:46px;margin:0;padding:11px 16px;border:0;border-radius:999px;cursor:pointer;color:#fff;background:linear-gradient(135deg,var(--g1,#364b63),var(--g3,#5a3f78));font:700 .97rem/1.25 var(--f-body,"Plus Jakarta Sans","Tajawal",system-ui,sans-serif);box-shadow:0 10px 22px color-mix(in srgb,var(--g3,#5a3f78) 30%,transparent);transition:transform .15s ease,filter .15s ease}
.osn-cta:hover{filter:brightness(1.08);transform:translateY(-1px)}
.osn-cta:active{transform:translateY(0)}
.osn-note{margin:9px 2px 0;text-align:center;font:500 .72rem/1.6 var(--f-body,"Plus Jakarta Sans","Tajawal",system-ui,sans-serif);color:var(--muted,#6b7280)}
html.osn-lock{overflow:hidden!important}
@media (max-width:420px){
  .osn-layer{padding:calc(10px + env(safe-area-inset-top,0px)) 8px 10px}
  .osn-card{border-radius:18px;max-height:calc(100dvh - 20px - env(safe-area-inset-top,0px))}
  .osn-head{padding:16px 13px 11px;gap:9px}
  .osn-ico{width:38px;height:38px;border-radius:12px}
  .osn-body{padding:13px 13px 14px}
  .osn-lead{font-size:.9rem}
}
@media (prefers-reduced-motion:reduce){.osn-layer,.osn-card,.osn-scrim,.osn-cta{transition:none!important}}
@media print{.osn-layer{display:none!important}}
`;

  var HTML = `
<div class="osn-layer" id="osnLayer" aria-hidden="true" hidden>
  <div class="osn-scrim" data-osn-close></div>
  <section class="osn-card" id="osnCard" role="dialog" aria-modal="true" aria-labelledby="osnTitle" aria-describedby="osnBody" tabindex="-1">
    <header class="osn-head">
      <span class="osn-ico">${svgExam3d()}</span>
      <div class="osn-head-txt">
        <b id="osnTitle"></b>
        <small><span class="osn-new">جديد</span><span id="osnKicker">صفحة الداتا ستراكشرز</span></small>
      </div>
      <button class="osn-x" id="osnClose" type="button" aria-label="إغلاق الإشعار" data-osn-close>✕</button>
    </header>
    <div class="osn-body">
      <ul class="osn-chips" aria-hidden="true">
        <li>5 × True / False</li>
        <li>1 × Code · NetBeans</li>
        <li>تصحيح الصح والغلط + نموذج للكود</li>
      </ul>
      <p class="osn-lead" id="osnBody"></p>
      <button class="osn-cta" id="osnCta" type="button"><span id="osnCtaLbl"></span>${svgSpark3d()}</button>
      <p class="osn-note">الإشعار ده بيظهر مرة واحدة — المحاكاة هتفضل موجودة دايمًا في تابة محاكاة امتحان العملي.</p>
    </div>
  </section>
</div>`;

  function onKey(e) {
    if (!open) return;
    // The feedback popup has its own dialog + keyboard handling; never fight it.
    if (document.querySelector('.osfb-layer.is-open')) return;
    if (e.key === 'Escape' || e.key === 'Esc') { e.preventDefault(); close(); return; }
    if (e.key !== 'Tab') return;
    var f = [].slice.call(card.querySelectorAll('button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])'))
      .filter(function (el) { return el.offsetParent !== null; });
    if (!f.length) { e.preventDefault(); card.focus(); return; }
    var first = f[0], last = f[f.length - 1], act = document.activeElement;
    if (e.shiftKey) {
      if (act === first || act === card || !card.contains(act)) { e.preventDefault(); last.focus(); }
    } else if (act === last || act === card || !card.contains(act)) {
      e.preventDefault(); first.focus();
    }
  }

  // The feedback popup (feedback.js, z-index 120, shared by every page) has priority.
  // If it opens while this notice is on screen, step aside without marking the notice
  // as seen and come back once the feedback popup is closed.
  function suspendForFeedback() {
    if (!open) return;
    open = false;
    if (fbWatch) { clearInterval(fbWatch); fbWatch = null; }
    layer.classList.remove('is-open');
    document.documentElement.classList.remove('osn-lock');
    layer.setAttribute('aria-hidden', 'true');
    if (hideTimer) clearTimeout(hideTimer);
    hideTimer = setTimeout(function () { if (!open) { layer.hidden = true; layer.inert = true; } }, 300);
    scheduleShow(1200);
  }

  function show() {
    if (open || !notice) return;
    if (get(SEEN_KEY) === String(notice.id)) return;
    open = true;
    if (!fbWatch) {
      fbWatch = setInterval(function () {
        if (open && document.querySelector('.osfb-layer.is-open')) suspendForFeedback();
      }, 200);
    }
    titleEl.textContent = notice.title || 'إشعار جديد';
    bodyEl.replaceChildren();
    String(notice.body || '').split(/(<b>[\s\S]*?<\/b>)/gi).forEach(function (part) {
      if (/^<b>[\s\S]*<\/b>$/i.test(part)) {
        var strong = document.createElement('b');
        strong.textContent = part.slice(3, -4);
        bodyEl.appendChild(strong);
      } else if (part) bodyEl.appendChild(document.createTextNode(part));
    });
    if (notice.kicker) kickerEl.textContent = notice.kicker;
    ctaLbl.textContent = notice.cta || 'افتحي';
    lastFocus = document.activeElement;
    layer.hidden = false;
    layer.inert = false;
    layer.removeAttribute('aria-hidden');
    void layer.offsetWidth;
    layer.classList.add('is-open');
    document.documentElement.classList.add('osn-lock');
    setTimeout(function () {
      if (!open) return;
      try { card.focus({ preventScroll: true }); } catch (e) { try { card.focus(); } catch (e2) {} }
    }, 60);
  }

  function close(markSeen) {
    if (!open) return;
    open = false;
    if (fbWatch) { clearInterval(fbWatch); fbWatch = null; }
    if (markSeen !== false && notice && notice.id) set(SEEN_KEY, String(notice.id));
    layer.classList.remove('is-open');
    document.documentElement.classList.remove('osn-lock');
    if (lastFocus && lastFocus.focus) { try { lastFocus.focus({ preventScroll: true }); } catch (e) {} }
    layer.setAttribute('aria-hidden', 'true');
    if (hideTimer) clearTimeout(hideTimer);
    hideTimer = setTimeout(function () { if (!open) { layer.hidden = true; layer.inert = true; } }, 300);
  }

  function goToCTA() {
    var view = (notice && notice.ctaView) || 'practical';
    if (!/^[a-z0-9-]+$/.test(view)) view = 'practical';
    if (notice && notice.id) set(SEEN_KEY, String(notice.id));
    close();
    var tab = document.querySelector('nav.tabs button[data-v="' + view + '"]');
    if (tab) {
      tab.click();
      try { tab.focus({ preventScroll: true }); } catch (e) {}
    } else {
      try { location.hash = '#' + view; } catch (e) {}
    }
  }

  function scheduleShow(delay) {
    if (showTimer) { clearTimeout(showTimer); showTimer = null; }
    showTimer = setTimeout(function () {
      showTimer = null;
      if (!notice) return;
      if (document.hidden) { scheduleShow(3000); return; }
      if (document.querySelector('.osfb-layer.is-open')) { scheduleShow(2500); return; } // let the feedback popup finish first
      show();
    }, delay == null ? 650 : delay);
  }

  function check() {
    if (open || document.hidden || typeof fetch !== 'function') return Promise.resolve();
    return fetch('notice.json?t=' + Date.now(), { cache: 'no-store' })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (data) {
        if (!data || data.active !== true || !data.id) {
          if (showTimer) { clearTimeout(showTimer); showTimer = null; }
          notice = null;
          return;
        }
        data.id = String(data.id);
        if (get(SEEN_KEY) === data.id) return;
        if (notice && notice.id === data.id && (open || showTimer || layer.classList.contains('is-open'))) return;
        notice = data;
        scheduleShow();
      })
      .catch(function () {});
  }

  function init() {
    var style = document.createElement('style');
    style.id = 'osnStyles';
    style.textContent = CSS;
    document.head.appendChild(style);
    document.body.insertAdjacentHTML('beforeend', HTML);
    layer = document.getElementById('osnLayer');
    card = document.getElementById('osnCard');
    titleEl = document.getElementById('osnTitle');
    kickerEl = document.getElementById('osnKicker');
    bodyEl = document.getElementById('osnBody');
    ctaBtn = document.getElementById('osnCta');
    ctaLbl = document.getElementById('osnCtaLbl');
    closeBtn = document.getElementById('osnClose');
    if (!layer || !card) return;
    layer.inert = true;

    [].slice.call(layer.querySelectorAll('[data-osn-close]')).forEach(function (el) {
      el.addEventListener('click', close);
    });
    ctaBtn.addEventListener('click', goToCTA);
    document.addEventListener('keydown', onKey);
    document.addEventListener('visibilitychange', function () { if (!document.hidden) check(); });
    window.addEventListener('online', check);
    window.addEventListener('storage', function (e) {
      if (e.key !== SEEN_KEY || !notice || e.newValue !== String(notice.id)) return;
      if (showTimer) { clearTimeout(showTimer); showTimer = null; }
      if (open) close(false);
    });
    window.addEventListener('focus', function () {
      if (Date.now() - (window.__lastNoticeCheck || 0) > 5000) { window.__lastNoticeCheck = Date.now(); check(); }
    });
    window.__omSamihaNotice = { check: check, show: show, close: close };
    window.__lastNoticeCheck = Date.now();
    check();
    setInterval(check, POLL_MS);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
