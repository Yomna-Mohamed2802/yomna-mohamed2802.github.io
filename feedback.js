/* Feedback notification for "ملخص أم سميحة".
 * Pops up at a random moment after the visitor opens any page (once per page load),
 * collects a 1-5 star rating + written feedback + ideas, and emails it via FormSubmit.
 * Once the visitor sends feedback it never shows again; if they just dismiss it,
 * it comes back on their next page load / visit.
 * Self-contained: injects its own CSS and dialog, no other dependency. */
(function () {
  'use strict';
  if (window.__omSamihaFeedback) return;
  window.__omSamihaFeedback = {};

  var EMAIL = 'yomna2008.mm@gmail.com';
  var ENDPOINT = 'https://formsubmit.co/ajax/' + EMAIL;
  var KEY_DONE = 'osfb:done'; // set once the user sends feedback: the prompt then never shows again
  var KEY_DRAFT = 'osfb:draft';
  var KEY_PENDING = 'osfb:pending'; // payload waiting for FormSubmit's slow reply, so it can be retried on a later visit
  // FormSubmit takes ~50-70 s to answer though it does send the email. Show the thank-you
  // screen quickly, keep the request running in the background, and only report an error
  // if it actually fails.
  var WAIT_BEFORE_DONE = 1000;
  var REQUEST_TIMEOUT = 120000;
  var PENDING_RETRY_AFTER = 100000;
  var MAX_SEND_ATTEMPTS = 2; // one automatic retry for a transient FormSubmit error
  var RETRY_DELAY = 4000;
  // Popup appears after a random delay (ms) on each page load, so it is not tied to any fixed time.
  var DELAY_MIN = 5000;
  var DELAY_MAX = 16000;
  var RATING_TEXT = [
    'لسه مقيّمتش',
    'مش حلو',
    'محتاج تحسين',
    'حلو',
    'حلو جدًا',
    'تحفة!'
  ];

  function get(key) { try { return localStorage.getItem(key) || ''; } catch (e) { return ''; } }
  function set(key, val) { try { localStorage.setItem(key, val); return true; } catch (e) { return false; } }
  function del(key) { try { localStorage.removeItem(key); } catch (e) {} }
  // Glossy "3D" SVG icons used instead of emojis in the notification.
  function svgMoon3d(size) {
    return '<svg class="osfb-ico3d" width="' + size + '" height="' + size + '" viewBox="0 0 32 32" aria-hidden="true" focusable="false">' +
      '<defs><linearGradient id="osfbGMoon" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fffce6"/><stop offset=".45" stop-color="#ffe066"/><stop offset="1" stop-color="#eda100"/></linearGradient>' +
      '<clipPath id="osfbClipMoon"><path d="M16 4a8 8 0 0 0 12 12 12 12 0 1 1-12-12Z"/></clipPath></defs>' +
      '<path d="M16 4a8 8 0 0 0 12 12 12 12 0 1 1-12-12Z" fill="#23305c" opacity=".45" transform="translate(.8 1.4)"/>' +
      '<path d="M16 4a8 8 0 0 0 12 12 12 12 0 1 1-12-12Z" fill="url(#osfbGMoon)" stroke="#b97800" stroke-width=".6" stroke-linejoin="round"/>' +
      '<ellipse cx="13.2" cy="10.4" rx="6.4" ry="2.7" fill="#fff" opacity=".55" transform="rotate(-38 13.2 10.4)" clip-path="url(#osfbClipMoon)"/>' +
      '<circle cx="25.2" cy="7" r="1.5" fill="#fff3b0"/><circle cx="27.7" cy="11" r=".9" fill="#fff3b0" opacity=".9"/>' +
      '</svg>';
  }
  function svgCheck3d(id, size) {
    return '<svg class="osfb-ico3d" width="' + size + '" height="' + size + '" viewBox="0 0 32 32" aria-hidden="true" focusable="false">' +
      '<defs><radialGradient id="' + id + '" cx="34%" cy="26%" r="82%"><stop offset="0" stop-color="#c9ffdb"/><stop offset=".3" stop-color="#5be08a"/><stop offset=".66" stop-color="#1fae52"/><stop offset="1" stop-color="#0b6a33"/></radialGradient></defs>' +
      '<ellipse cx="16" cy="29" rx="9.2" ry="2.1" fill="#062d15" opacity=".28"/>' +
      '<circle cx="16" cy="15.2" r="12.2" fill="url(#' + id + ')"/>' +
      '<circle cx="16" cy="15.2" r="12.2" fill="none" stroke="#0a5c2c" stroke-opacity=".35" stroke-width=".8"/>' +
      '<ellipse cx="16" cy="22.2" rx="7.6" ry="3.2" fill="#8dffb5" opacity=".2"/>' +
      '<ellipse cx="11.4" cy="9" rx="5.1" ry="2.7" fill="#fff" opacity=".5" transform="rotate(-27 11.4 9)"/>' +
      '<path d="M10.6 16.3l3.8 3.8 7.4-7.9" fill="none" stroke="#0a5c2c" stroke-opacity=".35" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" transform="translate(0 .8)"/>' +
      '<path d="M10.4 15.6l3.8 3.8 7.4-7.9" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>' +
      '</svg>';
  }
  function svgCross3d(id, size) {
    return '<svg class="osfb-ico3d" width="' + size + '" height="' + size + '" viewBox="0 0 32 32" aria-hidden="true" focusable="false">' +
      '<defs><radialGradient id="' + id + '" cx="34%" cy="26%" r="82%"><stop offset="0" stop-color="#ffe1da"/><stop offset=".3" stop-color="#ff8b82"/><stop offset=".66" stop-color="#e23d48"/><stop offset="1" stop-color="#8c1621"/></radialGradient></defs>' +
      '<ellipse cx="16" cy="29" rx="9.2" ry="2.1" fill="#3a060a" opacity=".28"/>' +
      '<circle cx="16" cy="15.2" r="12.2" fill="url(#' + id + ')"/>' +
      '<circle cx="16" cy="15.2" r="12.2" fill="none" stroke="#6e0f18" stroke-opacity=".4" stroke-width=".8"/>' +
      '<ellipse cx="16" cy="22.2" rx="7.6" ry="3.2" fill="#ffb0a8" opacity=".2"/>' +
      '<ellipse cx="11.4" cy="9" rx="5.1" ry="2.7" fill="#fff" opacity=".5" transform="rotate(-27 11.4 9)"/>' +
      '<path d="M11.6 11.6l8.8 8.8M20.4 11.6l-8.8 8.8" fill="none" stroke="#6e0f18" stroke-opacity=".35" stroke-width="3.2" stroke-linecap="round" transform="translate(0 .8)"/>' +
      '<path d="M11.4 11.4l9.2 9.2M20.6 11.4l-9.2 9.2" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/>' +
      '</svg>';
  }
  function svgSparkle3d(size) {
    return '<svg class="osfb-ico3d" width="' + size + '" height="' + size + '" viewBox="0 0 32 32" aria-hidden="true" focusable="false">' +
      '<defs><linearGradient id="osfbGSpark" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff9cf"/><stop offset=".45" stop-color="#ffd24a"/><stop offset="1" stop-color="#e08a00"/></linearGradient></defs>' +
      '<ellipse cx="16" cy="29.2" rx="8" ry="1.8" fill="#000" opacity=".28"/>' +
      '<path d="M16 2.6c1.7 7.7 5.5 11.5 13.2 13.2-7.7 1.7-11.5 5.5-13.2 13.2C14.3 21.3 10.5 17.5 2.8 15.8 10.5 14.1 14.3 10.3 16 2.6Z" fill="url(#osfbGSpark)" stroke="#a86200" stroke-width=".7" stroke-linejoin="round"/>' +
      '<path d="M16 7.4c.8 4.2 2.7 6.2 7 7-4.3.8-6.2 2.8-7 7-.8-4.2-2.7-6.2-7-7 4.3-.8 6.2-2.8 7-7Z" fill="#fff" opacity=".28"/>' +
      '<ellipse cx="12.4" cy="11.2" rx="3.4" ry="1.5" fill="#fff" opacity=".55" transform="rotate(-42 12.4 11.2)"/>' +
      '<path d="M25.6 4.2c.5 2.2 1.5 3.2 3.7 3.7-2.2.5-3.2 1.5-3.7 3.7-.5-2.2-1.5-3.2-3.7-3.7 2.2-.5 3.2-1.5 3.7-3.7Z" fill="#ffe27a" stroke="#c27a00" stroke-width=".4" stroke-linejoin="round"/>' +
      '</svg>';
  }

  var CSS = `
.osfb-layer{position:fixed;inset:0;z-index:120;display:flex;align-items:flex-start;justify-content:center;padding:calc(14px + env(safe-area-inset-top,0px)) 12px 14px;pointer-events:none;visibility:hidden;transition:visibility 0s linear .28s}
.osfb-layer.is-open{pointer-events:auto;visibility:visible;transition:visibility 0s}
.osfb-scrim{position:absolute;inset:0;background:rgba(9,10,16,.52);-webkit-backdrop-filter:blur(2px);backdrop-filter:blur(2px);opacity:0;transition:opacity .26s ease}
.osfb-layer.is-open .osfb-scrim{opacity:1}
.osfb-card{position:relative;width:min(440px,100%);max-height:calc(100dvh - 28px - env(safe-area-inset-top,0px));display:flex;flex-direction:column;background:var(--panel,#fff);color:var(--fg,#1d1f21);border:1px solid var(--line,#e3e4e2);border-radius:20px;box-shadow:0 24px 70px rgba(0,0,0,.4),0 6px 18px rgba(0,0,0,.18);overflow:hidden;opacity:0;transform:translateY(-18px) scale(.96);transform-origin:top center;transition:opacity .24s ease,transform .3s cubic-bezier(.2,.85,.25,1.12);font-family:var(--f-body,"Plus Jakarta Sans","Tajawal",system-ui,sans-serif);direction:rtl;text-align:right}
.osfb-layer.is-open .osfb-card{opacity:1;transform:none}
.osfb-card:focus{outline:none}
.osfb-card::before{content:"";position:absolute;inset:0 0 auto 0;height:4px;background:linear-gradient(90deg,var(--g1,#364b63),var(--g3,#5a3f78));z-index:3}
.osfb-head{flex:0 0 auto;display:flex;align-items:center;gap:11px;padding:18px 16px 12px;border-bottom:1px solid var(--line,#e3e4e2);background:linear-gradient(180deg,color-mix(in srgb,var(--g3,#5a3f78) 9%,var(--panel,#fff)),var(--panel,#fff))}
.osfb-ico{flex:0 0 auto;width:42px;height:42px;border-radius:13px;display:grid;place-items:center;color:#fff;background:linear-gradient(135deg,var(--g1,#364b63),var(--g3,#5a3f78));box-shadow:0 6px 16px color-mix(in srgb,var(--g3,#5a3f78) 38%,transparent)}
.osfb-ico svg{display:block}
.osfb-ico3d{display:block;flex:none}
.osfb-head-txt{display:flex;flex-direction:column;gap:1px;min-width:0;flex:1}
.osfb-head-txt b{font:700 1.02rem/1.3 var(--f-body,"Plus Jakarta Sans","Tajawal",system-ui,sans-serif);color:var(--fg)}
.osfb-head-txt small{display:flex;align-items:center;gap:7px;font:600 .76rem/1.5 var(--f-body,"Plus Jakarta Sans","Tajawal",system-ui,sans-serif);color:var(--muted,#6b7280)}
.osfb-live{display:inline-flex;align-items:center;gap:5px;color:var(--fg,#1d1f21);font-weight:700}
.osfb-live::before{content:"";width:7px;height:7px;border-radius:50%;background:#2fb344;box-shadow:0 0 0 3px color-mix(in srgb,#2fb344 25%,transparent)}
.osfb-x{flex:0 0 auto;appearance:none;-webkit-appearance:none;box-sizing:border-box;width:34px;height:34px;margin:0;padding:0;border-radius:50%;display:grid;place-items:center;cursor:pointer;color:var(--muted,#6b7280);border:1px solid var(--line,#e3e4e2);background:var(--panel,#fff);font:700 .9rem/1 system-ui,sans-serif;transition:color .15s,border-color .15s,background .15s}
.osfb-x:hover{color:var(--fg);border-color:var(--g3,#5a3f78)}
.osfb-body{flex:1 1 auto;min-height:0;overflow-y:auto;overscroll-behavior:contain;-webkit-overflow-scrolling:touch;padding:14px 16px 16px}
.osfb-lead{margin:0 0 12px;font:600 .9rem/1.75 var(--f-body,"Plus Jakarta Sans","Tajawal",system-ui,sans-serif);color:var(--fg)}
.osfb-lead b{font-weight:800}
.osfb-lead span{color:var(--muted,#6b7280);font-weight:500}
.osfb-form{margin:0}
.osfb-card :focus-visible{outline:2px solid var(--g3,#5a3f78);outline-offset:2px}
.osfb-stars-f,.osfb-next-f{border:0;margin:0 0 12px;padding:0;min-width:0}
.osfb-stars-f legend,.osfb-next-f legend,.osfb-lbl{padding:0;margin:0 0 6px;font:700 .84rem/1.4 var(--f-body,"Plus Jakarta Sans","Tajawal",system-ui,sans-serif);color:var(--fg)}
.osfb-lbl{display:flex;justify-content:flex-start;align-items:baseline;gap:7px;margin:11px 0 6px}
.osfb-lbl span{font-weight:500;font-size:.75rem;color:var(--muted,#6b7280)}
.osfb-next{display:flex;gap:8px;flex-wrap:wrap}
.osfb-pill{flex:1 1 130px;min-height:42px;box-sizing:border-box;display:inline-flex;align-items:center;justify-content:center;gap:8px;padding:9px 12px;border:1.5px solid var(--line,#e3e4e2);border-radius:12px;background:color-mix(in srgb,var(--panel,#fff) 90%,var(--bg,#f7f7f6));color:var(--fg,#1d1f21);font:700 .86rem/1.35 var(--f-body,"Plus Jakarta Sans","Tajawal",system-ui,sans-serif);cursor:pointer;transition:border-color .15s ease,background .15s ease,box-shadow .15s ease,transform .15s ease}
.osfb-pill:hover{border-color:var(--g3,#5a3f78)}
.osfb-pill:active{transform:scale(.98)}
.osfb-pill[aria-checked="true"]{border-color:transparent;color:#fff;background:linear-gradient(135deg,var(--g1,#364b63),var(--g3,#5a3f78));box-shadow:0 8px 18px color-mix(in srgb,var(--g3,#5a3f78) 28%,transparent)}
.osfb-stars{display:flex;flex-direction:row;gap:2px;margin:0 -4px;width:max-content;max-width:100%}
.osfb-star{appearance:none;-webkit-appearance:none;margin:0;padding:2px 4px;border:0;border-radius:9px;background:none;cursor:pointer;font-family:"Segoe UI Symbol","Apple Symbols","Noto Sans Symbols 2","Noto Sans Symbols",system-ui,sans-serif;font-size:2.3rem;line-height:1.1;color:color-mix(in srgb,var(--muted,#6b7280) 42%,transparent);transition:transform .15s ease,color .15s ease}
.osfb-star.is-on{color:#f5b301;text-shadow:0 2px 9px rgba(245,179,1,.35)}
.osfb-star.is-hot{color:#f7c948}
.osfb-star:hover{transform:scale(1.13)}
.osfb-star:active{transform:scale(.96)}
.osfb-rate-lbl{min-height:1.5em;margin-top:2px;font:700 .8rem/1.5 var(--f-body,"Plus Jakarta Sans","Tajawal",system-ui,sans-serif);color:var(--muted,#6b7280)}
.osfb-rate-lbl.has-rating{color:var(--fg)}
.osfb-ta{display:block;box-sizing:border-box;width:100%;min-height:70px;max-height:42vh;resize:vertical;padding:10px 12px;border:1.5px solid var(--line,#e3e4e2);border-radius:12px;background:color-mix(in srgb,var(--panel,#fff) 90%,var(--bg,#f7f7f6));color:var(--fg,#1d1f21);font:500 .92rem/1.65 var(--f-body,"Plus Jakarta Sans","Tajawal",system-ui,sans-serif);transition:border-color .15s ease,box-shadow .15s ease}
.osfb-ta::placeholder{color:color-mix(in srgb,var(--muted,#6b7280) 72%,transparent);opacity:1}
.osfb-ta:focus{outline:none;border-color:var(--g3,#5a3f78);box-shadow:0 0 0 3px color-mix(in srgb,var(--g3,#5a3f78) 18%,transparent)}
.osfb-err{margin:10px 0 0;padding:8px 11px;border-radius:10px;background:color-mix(in srgb,#d9455f 11%,var(--panel,#fff));border:1px solid color-mix(in srgb,#d9455f 35%,var(--line,#e3e4e2));font:600 .8rem/1.65 var(--f-body,"Plus Jakarta Sans","Tajawal",system-ui,sans-serif);color:var(--fg,#1d1f21)}
.osfb-err a{color:inherit;font-weight:800;text-decoration:underline;text-underline-offset:3px}
.osfb-send{display:flex;align-items:center;justify-content:center;gap:8px;box-sizing:border-box;width:100%;min-height:46px;margin:12px 0 0;padding:11px 16px;border:0;border-radius:999px;cursor:pointer;color:#fff;background:linear-gradient(135deg,var(--g1,#364b63),var(--g3,#5a3f78));font:700 .97rem/1.25 var(--f-body,"Plus Jakarta Sans","Tajawal",system-ui,sans-serif);box-shadow:0 10px 22px color-mix(in srgb,var(--g3,#5a3f78) 30%,transparent);transition:transform .15s ease,filter .15s ease,opacity .15s ease}
.osfb-send:hover{filter:brightness(1.08);transform:translateY(-1px)}
.osfb-send:active{transform:translateY(0)}
.osfb-send[disabled]{opacity:.65;cursor:wait;transform:none;filter:none}
.osfb-note{margin:9px 2px 0;text-align:center;font:500 .73rem/1.6 var(--f-body,"Plus Jakarta Sans","Tajawal",system-ui,sans-serif);color:var(--muted,#6b7280)}
.osfb-done{display:flex;flex-direction:column;align-items:center;gap:4px;padding:10px 4px 4px;text-align:center}
.osfb-done-ico{display:grid;place-items:center;margin-bottom:2px}
.osfb-done h3{margin:0;font:700 1.08rem/1.5 var(--f-body,"Plus Jakarta Sans","Tajawal",system-ui,sans-serif);color:var(--fg)}
.osfb-done-stars{display:block;margin:2px 0 4px;font:400 1.3rem/1.4 "Segoe UI Symbol","Apple Symbols","Noto Sans Symbols 2",system-ui,sans-serif;color:#f5b301;letter-spacing:2px}
.osfb-done p{margin:0;font:500 .87rem/1.75 var(--f-body,"Plus Jakarta Sans","Tajawal",system-ui,sans-serif);color:var(--muted,#6b7280)}
.osfb-done .osfb-send{margin-top:14px}
html.osfb-lock{overflow:hidden!important}
@keyframes osfb-shake{10%,90%{transform:translateX(-1px)}20%,80%{transform:translateX(2px)}30%,50%,70%{transform:translateX(-4px)}40%,60%{transform:translateX(4px)}}
.osfb-stars.osfb-shake{animation:osfb-shake .4s ease}
@media (max-width:420px){
  .osfb-layer{padding:calc(10px + env(safe-area-inset-top,0px)) 8px 10px}
  .osfb-card{border-radius:18px;max-height:calc(100dvh - 20px - env(safe-area-inset-top,0px))}
  .osfb-head{padding:16px 13px 11px;gap:9px}
  .osfb-ico{width:38px;height:38px;border-radius:12px}
  .osfb-body{padding:12px 13px 14px}
  .osfb-star{font-size:2.1rem}
}
@media (prefers-reduced-motion:reduce){
  .osfb-layer,.osfb-card,.osfb-scrim,.osfb-star,.osfb-send{transition:none!important}
  .osfb-stars.osfb-shake{animation:none!important}
}
@media print{.osfb-layer{display:none!important}}
`;

  var HTML = `
<div class="osfb-layer" id="osfbLayer" aria-hidden="true" hidden>
  <div class="osfb-scrim" data-osfb-close></div>
  <section class="osfb-card" id="osfbCard" role="dialog" aria-modal="true" aria-labelledby="osfbTitle" aria-describedby="osfbLead" tabindex="-1">
    <header class="osfb-head">
      <span class="osfb-ico">${svgMoon3d(26)}</span>
      <div class="osfb-head-txt">
        <b id="osfbTitle">فيدباك سريع</b>
        <small><span class="osfb-live" id="osfbTime">دلوقتي</span></small>
      </div>
      <button class="osfb-x" id="osfbClose" type="button" aria-label="إغلاق الإشعار" data-osfb-close>✕</button>
    </header>
    <div class="osfb-body">
      <form class="osfb-form" id="osfbForm" novalidate>
        <p class="osfb-lead" id="osfbLead"><b>رأيك في ملخص أم سميحة يفرق!</b><br><span>قيّميه بالنجوم واكتبي رأيك، والفيدباك هيتبعت لـ Yomna على الإيميل.</span></p>
        <fieldset class="osfb-stars-f">
          <legend>تقييمك لملخص أم سميحة</legend>
          <div class="osfb-stars" id="osfbStars" role="radiogroup" aria-label="التقييم بالنجوم من 1 إلى 5" aria-required="true">
            <button type="button" class="osfb-star" role="radio" aria-checked="false" aria-label="نجمة واحدة — مش حلو" data-v="1" tabindex="0">★</button>
            <button type="button" class="osfb-star" role="radio" aria-checked="false" aria-label="نجمتين — محتاج تحسين" data-v="2" tabindex="-1">★</button>
            <button type="button" class="osfb-star" role="radio" aria-checked="false" aria-label="3 نجوم — حلو" data-v="3" tabindex="-1">★</button>
            <button type="button" class="osfb-star" role="radio" aria-checked="false" aria-label="4 نجوم — حلو جدًا" data-v="4" tabindex="-1">★</button>
            <button type="button" class="osfb-star" role="radio" aria-checked="false" aria-label="5 نجوم — تحفة" data-v="5" tabindex="-1">★</button>
          </div>
          <div class="osfb-rate-lbl" id="osfbRateLbl" aria-live="polite">لسه مقيّمتش</div>
        </fieldset>
        <fieldset class="osfb-next-f">
          <legend>نفسك أم سميحة تكمّل الترم الجاي؟</legend>
          <div class="osfb-next" id="osfbNext" role="radiogroup" aria-label="نفسك أم سميحة تكمّل الترم الجاي؟" aria-required="true">
            <button type="button" class="osfb-pill" role="radio" aria-checked="false" data-next="yes" tabindex="0"><span>أيوه، تكمّل</span>${svgCheck3d('osfbGYes', 22)}</button>
            <button type="button" class="osfb-pill" role="radio" aria-checked="false" data-next="no" tabindex="-1"><span>لأ، خلاص</span>${svgCross3d('osfbGNo', 22)}</button>
          </div>
        </fieldset>
        <label class="osfb-lbl" for="osfbText">رأيك في الملخص</label>
        <textarea class="osfb-ta" id="osfbText" name="feedback" rows="3" maxlength="1200" placeholder="إيه اللي عجبك؟ وإيه اللي ممكن يتحسّن؟" required></textarea>
        <label class="osfb-lbl" for="osfbIdeas">حاجات نفسك تتضاف للموقع؟ <span>اختياري</span></label>
        <textarea class="osfb-ta" id="osfbIdeas" name="ideas" rows="2" maxlength="800" placeholder="مواد، أسئلة، ميزات… أي حاجة تخطر على بالك"></textarea>
        <p class="osfb-err" id="osfbErr" role="alert" hidden></p>
        <button class="osfb-send" id="osfbSend" type="submit"><span id="osfbSendLbl">ابعتي الفيدباك</span>${svgSparkle3d(20)}</button>
        <p class="osfb-note">الفيدباك هيوصل على إيميل Yomna · من غير أي بيانات شخصية.</p>
      </form>
      <div class="osfb-done" id="osfbDone" hidden>
        <span class="osfb-done-ico" aria-hidden="true">${svgCheck3d('osfbGDone', 64)}</span>
        <h3>وصلنا! شكرًا على رأيك</h3>
        <span class="osfb-done-stars" id="osfbDoneStars" aria-hidden="true"></span>
        <p id="osfbDoneMsg"></p>
        <button class="osfb-send" id="osfbOk" type="button">تمام</button>
      </div>
    </div>
  </section>
</div>`;

  function init() {
    var style = document.createElement('style');
    style.id = 'osfbStyles';
    style.textContent = CSS;
    document.head.appendChild(style);
    document.body.insertAdjacentHTML('beforeend', HTML);

    var layer = document.getElementById('osfbLayer');
    var card = document.getElementById('osfbCard');
    var form = document.getElementById('osfbForm');
    var starsBox = document.getElementById('osfbStars');
    var starBtns = [].slice.call(starsBox.querySelectorAll('.osfb-star'));
    var rateLbl = document.getElementById('osfbRateLbl');
    var nextBox = document.getElementById('osfbNext');
    var nextBtns = [].slice.call(nextBox.querySelectorAll('.osfb-pill'));
    var ta = document.getElementById('osfbText');
    var ideas = document.getElementById('osfbIdeas');
    var err = document.getElementById('osfbErr');
    var sendBtn = document.getElementById('osfbSend');
    var sendLbl = document.getElementById('osfbSendLbl');
    var done = document.getElementById('osfbDone');
    var doneStars = document.getElementById('osfbDoneStars');
    var doneMsg = document.getElementById('osfbDoneMsg');
    var okBtn = document.getElementById('osfbOk');
    var timeEl = document.getElementById('osfbTime');

    var open = false, sending = false, state = 'form';
    var rating = 0, hover = 0, next = '', lastFocus = null, hideTimer = null, showTimer = null;
    var sendTimer = null, pendingTimer = null, unloading = false;
    // Per-page-load state: the prompt appears at most once per page load. If dismissed without
    // sending, the next page load / navigation schedules it again (random delay) until the user
    // actually sends feedback once (KEY_DONE).
    var attempted = false, dismissed = false, pendingShow = false;

    function hideError() { err.hidden = true; err.textContent = ''; }
    function showError(msg, href) {
      err.textContent = msg;
      if (href) {
        err.appendChild(document.createTextNode(' '));
        var a = document.createElement('a');
        a.href = href;
        a.textContent = 'افتحي الإيميل';
        err.appendChild(a);
      }
      err.hidden = false;
    }

    function paintStars() {
      starBtns.forEach(function (b, i) {
        b.classList.toggle('is-on', i < rating);
        b.setAttribute('aria-checked', i === rating - 1 ? 'true' : 'false');
        b.tabIndex = (rating ? i === rating - 1 : i === 0) ? 0 : -1;
      });
      rateLbl.textContent = rating ? RATING_TEXT[rating] + ' · ' + rating + '/5' : RATING_TEXT[0];
      rateLbl.classList.toggle('has-rating', rating > 0);
    }
    function paintHover() {
      starBtns.forEach(function (b, i) {
        b.classList.toggle('is-hot', hover > 0 && i < hover && !b.classList.contains('is-on'));
      });
    }
    function choose(n, focusIt) {
      rating = n;
      hover = 0;
      paintStars();
      paintHover();
      hideError();
      saveDraft();
      if (focusIt) starBtns[n - 1].focus();
    }
    function paintNext() {
      nextBtns.forEach(function (b) {
        var on = b.dataset.next === next;
        b.classList.toggle('is-on', on);
        b.setAttribute('aria-checked', on ? 'true' : 'false');
        b.tabIndex = (next ? on : b === nextBtns[0]) ? 0 : -1;
      });
    }
    function chooseNext(v, focusIt) {
      next = v === 'yes' || v === 'no' ? v : '';
      paintNext();
      hideError();
      saveDraft();
      if (focusIt && next) {
        var btn = nextBtns.filter(function (b) { return b.dataset.next === next; })[0];
        if (btn) btn.focus();
      }
    }
    function readDraft() {
      try {
        var d = JSON.parse(get(KEY_DRAFT) || '{}');
        return d && typeof d === 'object' ? d : {};
      } catch (e) { return {}; }
    }
    function saveDraft() {
      if (state !== 'form') return;
      if (!rating && !next && !ta.value.trim() && !ideas.value.trim()) { del(KEY_DRAFT); return; }
      set(KEY_DRAFT, JSON.stringify({ r: rating, n: next, t: ta.value, i: ideas.value }));
    }
    function applyDraft() {
      var d = readDraft();
      rating = typeof d.r === 'number' && d.r >= 1 && d.r <= 5 ? Math.round(d.r) : 0;
      next = d.n === 'yes' || d.n === 'no' ? d.n : '';
      ta.value = typeof d.t === 'string' ? d.t : '';
      ideas.value = typeof d.i === 'string' ? d.i : '';
      paintStars();
      paintNext();
    }
    function resetToForm() {
      state = 'form';
      rating = 0;
      hover = 0;
      next = '';
      ta.value = '';
      ideas.value = '';
      paintStars();
      paintHover();
      paintNext();
      hideError();
      sendBtn.disabled = false;
      sendLbl.textContent = 'ابعتي الفيدباك';
      form.hidden = false;
      done.hidden = true;
      doneMsg.textContent = '';
      doneStars.textContent = '';
    }

    function starList() {
      return ['★', '★', '★', '★', '★'].map(function (s, i) { return i < rating ? '★' : '☆'; }).join('');
    }
    function nextLabel() {
      return next === 'yes' ? 'أيوه — تكمّل الترم الجاي' : next === 'no' ? 'لأ — خلاص كفاية' : '—';
    }
    function mailtoLink() {
      var body = 'التقييم: ' + rating + '/5\nتكمّل الترم الجاي؟ ' + nextLabel() +
        '\nرأيي في الملخص: ' + ta.value.trim() +
        '\nاقتراحات للإضافة: ' + (ideas.value.trim() || '—') + '\nالصفحة: ' + location.href;
      return 'mailto:' + EMAIL + '?subject=' + encodeURIComponent('فيدباك على ملخص أم سميحة') +
        '&body=' + encodeURIComponent(body);
    }
    function payload() {
      var stars = starList();
      return {
        _subject: 'فيدباك على ملخص أم سميحة — ' + rating + '/5 · ' + (next === 'yes' ? 'تكمّل الترم' : 'مش هتكمّل'),
        _template: 'table',
        _captcha: 'false',
        'التقييم': stars + ' (' + rating + ' من 5) — ' + RATING_TEXT[rating],
        'نفسك أم سميحة تكمّل الترم الجاي؟': nextLabel(),
        'رأي المستخدم في الملخص': ta.value.trim(),
        'اقتراحات للإضافة للموقع': ideas.value.trim() || '(مفيش اقتراحات)',
        'الصفحة': location.pathname + location.hash,
        'وقت الإرسال': new Date().toLocaleString('ar-EG')
      };
    }

    function postPayload(p) {
      var ctrl = null;
      var opts = {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify(p),
        keepalive: true // let the request finish even if the visitor closes the tab
      };
      if (typeof AbortController === 'function') {
        ctrl = new AbortController();
        opts.signal = ctrl.signal;
      }
      var timeoutId = setTimeout(function () { if (ctrl) ctrl.abort(); }, REQUEST_TIMEOUT);
      function clear() { clearTimeout(timeoutId); }
      return fetch(ENDPOINT, opts).then(function (res) {
        return res.text().then(function (txt) {
          var body = null;
          try { body = JSON.parse(txt); } catch (err) {}
          if (!res.ok) throw new Error((body && (body.message || body.error)) || ('HTTP ' + res.status));
          if (body && (body.success === false || body.success === 'false')) {
            var msg = String(body.message || '');
            if (/activat/i.test(msg)) {
              var actErr = new Error(msg);
              actErr.code = 'ACTIVATION';
              throw actErr;
            }
            throw new Error(msg || 'send failed');
          }
          return body || {};
        });
      }).then(function (body) { clear(); return body; }, function (err) { clear(); throw err; });
    }

    function paintDone() {
      state = 'done';
      form.hidden = true;
      done.hidden = false;
      var stars = starList();
      doneStars.textContent = stars;
      doneMsg.textContent = 'تقييمك ' + stars + ' (' + rating + '/5) والفيدباك اتبعت على إيميل Yomna.';
      try { okBtn.focus({ preventScroll: true }); } catch (e) { okBtn.focus(); }
    }

    function failSend(error) {
      // The page is closing/reloading: keep pending + done so the next visit retries the send.
      if (unloading) return;
      sending = false;
      clearTimeout(sendTimer);
      sendBtn.disabled = false;
      sendLbl.textContent = 'ابعتي الفيدباك';
      del(KEY_PENDING);
      del(KEY_DONE); // delivery failed: let the prompt come back later (draft is still saved)
      if (state === 'done') {
        // the thank-you screen was already shown optimistically — bring the form back, data intact
        state = 'form';
        form.hidden = false;
        done.hidden = true;
        saveDraft();
      }
      if (!open) show(); // reopening calls hideError(), so show the error afterwards
      if (error && error.code === 'ACTIVATION') {
        showError('الفورم محتاج يتفعّل من إيميل Yomna الأول — جرّبي تاني بعد التفعيل، أو ابعتي على الإيميل مباشرةً:', mailtoLink());
      } else {
        showError('الإرسال مظبطش دلوقتي — اطمني على النت وجرّبي تاني، أو ابعتي على الإيميل مباشرةً:', mailtoLink());
      }
    }

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (sending) return;
      hideError();
      if (!rating) {
        starsBox.classList.remove('osfb-shake');
        void starsBox.offsetWidth;
        starsBox.classList.add('osfb-shake');
        showError('اختاري تقييمك بالنجوم الأول');
        starBtns[0].focus();
        return;
      }
      if (!next) {
        showError('جاوبي على سؤال الترم الجاي الأول');
        (nextBtns.filter(function (b) { return b.tabIndex === 0; })[0] || nextBtns[0]).focus();
        return;
      }
      if (ta.value.trim().length < 2) {
        showError('اكتبي رأيك في الملخص الأول');
        ta.focus();
        return;
      }
      sending = true;
      sendBtn.disabled = true;
      sendLbl.textContent = 'بتبعت…';
      var p = payload();
      // Remember the answer right away (so the prompt never comes back) and keep the payload
      // until FormSubmit confirms, so a closed tab / reload can retry it later.
      set(KEY_DONE, '1');
      set(KEY_PENDING, JSON.stringify({ ts: Date.now(), p: p }));
      sendTimer = setTimeout(function () {
        if (sending) paintDone();
      }, WAIT_BEFORE_DONE);
      var attempts = 0;
      function attemptSend() {
        if (unloading) return;
        attempts++;
        postPayload(p).then(function () {
          if (unloading) return;
          sending = false;
          clearTimeout(sendTimer);
          del(KEY_PENDING);
          del(KEY_DRAFT);
          sendBtn.disabled = false;
          sendLbl.textContent = 'ابعتي الفيدباك';
          if (state !== 'done') paintDone();
        }, function (error) {
          if (unloading) return;
          if (!(error && error.code === 'ACTIVATION') && attempts < MAX_SEND_ATTEMPTS) {
            setTimeout(attemptSend, RETRY_DELAY); // FormSubmit hiccup: try once more quietly
            return;
          }
          failSend(error);
        });
      }
      attemptSend();
    });

    // Stars: mouse + keyboard.
    starBtns.forEach(function (b, i) {
      b.addEventListener('mouseenter', function () {
        if (!rating) { hover = i + 1; paintHover(); }
      });
      b.addEventListener('click', function () { choose(i + 1, true); });
    });
    starsBox.addEventListener('mouseleave', function () { hover = 0; paintHover(); });
    starsBox.addEventListener('keydown', function (e) {
      var k = e.key, val = null;
      if (k === 'ArrowLeft' || k === 'ArrowUp') val = rating ? Math.min(5, rating + 1) : 1;
      else if (k === 'ArrowRight' || k === 'ArrowDown') val = rating ? Math.max(1, rating - 1) : 1;
      else if (k === 'Home') val = 1;
      else if (k === 'End') val = 5;
      else return;
      e.preventDefault();
      choose(val, true);
    });
    // Next-semester question: mouse + keyboard.
    nextBtns.forEach(function (b) {
      b.addEventListener('click', function () { chooseNext(b.dataset.next, true); });
    });
    nextBox.addEventListener('keydown', function (e) {
      var k = e.key;
      if (k === 'ArrowLeft' || k === 'ArrowRight' || k === 'ArrowUp' || k === 'ArrowDown' || k === 'Home' || k === 'End') {
        e.preventDefault();
        var val = (k === 'Home' || k === 'ArrowRight' || k === 'ArrowUp') ? 'yes' : 'no';
        chooseNext(val, true);
      }
    });
    function onType() { hideError(); saveDraft(); }
    ta.addEventListener('input', onType);
    ideas.addEventListener('input', onType);

    function focusables() {
      return [].slice.call(card.querySelectorAll('button:not([disabled]), textarea:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])'))
        .filter(function (el) { return el.offsetParent !== null; });
    }
    document.addEventListener('keydown', function (e) {
      if (!open) return;
      if (e.key === 'Escape' || e.key === 'Esc') { e.preventDefault(); close(); return; }
      if (e.key !== 'Tab') return;
      var f = focusables();
      if (!f.length) { e.preventDefault(); return; }
      var first = f[0], last = f[f.length - 1], act = document.activeElement;
      if (e.shiftKey) {
        if (act === first || act === card || !card.contains(act)) { e.preventDefault(); last.focus(); }
      } else if (act === last || act === card || !card.contains(act)) {
        e.preventDefault(); first.focus();
      }
    });

    function show() {
      if (open) return;
      if (state === 'done') resetToForm();
      open = true;
      hideError();
      lastFocus = document.activeElement;
      layer.hidden = false;
      layer.inert = false;
      layer.removeAttribute('aria-hidden');
      void layer.offsetWidth;
      layer.classList.add('is-open');
      document.documentElement.classList.add('osfb-lock');
      try {
        timeEl.textContent = 'دلوقتي · ' + new Date().toLocaleTimeString('ar-EG', { hour: 'numeric', minute: '2-digit' });
      } catch (e) {}
      setTimeout(function () {
        try { card.focus({ preventScroll: true }); } catch (e) { card.focus(); }
      }, 60);
    }
    function close() {
      if (!open) return;
      open = false;
      if (state !== 'done') dismissed = true;
      layer.classList.remove('is-open');
      document.documentElement.classList.remove('osfb-lock');
      if (lastFocus && lastFocus.focus) {
        try { lastFocus.focus({ preventScroll: true }); } catch (e) {}
      }
      layer.setAttribute('aria-hidden', 'true');
      if (hideTimer) clearTimeout(hideTimer);
      hideTimer = setTimeout(function () {
        if (!open) { layer.hidden = true; layer.inert = true; }
      }, 300);
    }
    [].slice.call(layer.querySelectorAll('[data-osfb-close]')).forEach(function (el) {
      el.addEventListener('click', close);
    });
    okBtn.addEventListener('click', close);

    function clearShowTimer() {
      if (showTimer) { clearTimeout(showTimer); showTimer = null; }
    }
    function randomDelay() {
      return Math.round(DELAY_MIN + Math.random() * (DELAY_MAX - DELAY_MIN));
    }
    function maybeShow() {
      if (get(KEY_DONE) || get(KEY_PENDING) || open || dismissed || attempted) return;
      if (document.hidden) { pendingShow = true; return; } // wait until the tab is visible again
      pendingShow = false;
      attempted = true;
      show();
    }
    // Schedule the one random appearance for this page load.
    function scheduleShow() {
      clearShowTimer();
      if (get(KEY_DONE) || get(KEY_PENDING) || open || dismissed || attempted) return;
      showTimer = setTimeout(function () {
        showTimer = null;
        maybeShow();
      }, randomDelay());
    }
    // A previous visit pressed send but the tab closed before FormSubmit answered:
    // finish (or retry) that delivery quietly in the background.
    function flushPending() {
      var raw = get(KEY_PENDING);
      if (!raw) return;
      var rec = null;
      try { rec = JSON.parse(raw); } catch (e) {}
      if (!rec || !rec.p) { del(KEY_PENDING); return; }
      var age = Date.now() - (typeof rec.ts === 'number' ? rec.ts : 0);
      if (age < PENDING_RETRY_AFTER) {
        // FormSubmit can take ~1 minute; give the original request time before resending.
        if (pendingTimer) clearTimeout(pendingTimer);
        pendingTimer = setTimeout(flushPending, PENDING_RETRY_AFTER - age + 500);
        return;
      }
      set(KEY_DONE, '1');
      var tries = 0;
      function retryPending() {
        if (unloading) return;
        tries++;
        postPayload(rec.p).then(function () {
          if (unloading) return;
          del(KEY_PENDING);
          del(KEY_DRAFT);
        }, function () {
          if (unloading) return;
          if (tries < MAX_SEND_ATTEMPTS) {
            pendingTimer = setTimeout(retryPending, RETRY_DELAY);
            return;
          }
          del(KEY_PENDING);
          del(KEY_DONE); // let the prompt come back later; the draft is still saved
        });
      }
      retryPending();
    }

    // Do not stay locked/inert in browsers that restore pages from the bfcache.
    addEventListener('pagehide', function () { unloading = true; });
    addEventListener('pageshow', function (e) {
      unloading = false;
      if (e.persisted) { flushPending(); scheduleShow(); }
    });
    document.addEventListener('visibilitychange', function () {
      if (!document.hidden && pendingShow) maybeShow();
    });
    // Another tab sent the feedback: cancel any pending popup and close this one too.
    addEventListener('storage', function (e) {
      if (e.key === KEY_DONE && e.newValue) {
        clearShowTimer();
        pendingShow = false;
        if (open) close();
      }
    });

    layer.inert = true;
    applyDraft();
    // Warm up the site fonts so the popup renders in the same face as the page.
    try {
      if (document.fonts && document.fonts.load) {
        ['500 1em "Tajawal"', '700 1em "Tajawal"', '600 1em "Plus Jakarta Sans"', '800 1em "Plus Jakarta Sans"']
          .forEach(function (f) { document.fonts.load(f, 'ملخص أم سميحة 0123456789'); });
      }
    } catch (e) {}
    scheduleShow();
    flushPending();

    window.__omSamihaFeedback = { open: show, close: close, schedule: scheduleShow };
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
