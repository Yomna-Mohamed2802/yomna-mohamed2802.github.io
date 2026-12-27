/* Shared site-wide anonymous presence. No names, location, emails or page names are sent.
   "Active now" = distinct browser IDs with a heartbeat within the last 90 seconds. */
(function () {
  'use strict';
  var script = document.currentScript;
  if (!script || window.__studyPresence) return;
  window.__studyPresence = true;
  var card = document.getElementById('livePresence');
  var countEl = document.getElementById('livePresenceCount');
  var statusEl = document.getElementById('livePresenceStatus');
  var KEY = 'study:presence:v1';
  var HEARTBEAT = 30000, MAX_AGE = 90000, RETRY = 20000;
  var config, id, timer, busy = false, lastGood = 0, lastStart = 0;
  // Server-side authorization: only the enrolled browser ever receives the count.
  var owner = false, activationCode = '';
  var enrollment = /^#presence-owner=([A-Za-z0-9_-]{43})$/.exec(location.hash);
  if (enrollment && card) {
    activationCode = enrollment[1];
    history.replaceState(history.state, '', location.pathname + location.search);
  }
  function hideCard() {
    owner = false; lastGood = 0;
    if (card) { card.hidden = true; countEl.textContent = '—'; }
  }
  function uuid() {
    if (crypto.randomUUID) return crypto.randomUUID();
    var bytes = crypto.getRandomValues(new Uint8Array(16));
    bytes[6] = bytes[6] & 15 | 64; bytes[8] = bytes[8] & 63 | 128;
    var h = Array.from(bytes, function (b) { return b.toString(16).padStart(2, '0'); }).join('');
    return h.slice(0,8)+'-'+h.slice(8,12)+'-'+h.slice(12,16)+'-'+h.slice(16,20)+'-'+h.slice(20);
  }
  function clientId() {
    var valid = /^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/i;
    try {
      var value = localStorage.getItem(KEY);
      if (valid.test(value || '')) return value;
      value = uuid(); localStorage.setItem(KEY, value);
      return localStorage.getItem(KEY) || value;
    } catch (_) { return uuid(); }
  }
  function paint(state, count) {
    if (!card || !owner) return;
    card.hidden = false;
    card.dataset.state = state;
    if (state === 'live') {
      countEl.textContent = Number(count).toLocaleString('ar-EG');
      statusEl.textContent = 'متصفحات نشطة خلال آخر ٩٠ ثانية';
    } else {
      if (!lastGood || Date.now() - lastGood >= MAX_AGE) countEl.textContent = '—';
      statusEl.textContent = state === 'loading' ? 'جاري تحديث العدد…' :
        state === 'stale' ? 'آخر تحديث، جارٍ إعادة الاتصال…' : 'العدد غير متاح مؤقتًا';
    }
  }
  function schedule(ms) {
    clearTimeout(timer);
    if (!document.hidden) timer = setTimeout(ping, ms);
  }
  async function ping() {
    if (!config || busy || document.hidden) return;
    if (Date.now() - lastStart < 4000) { schedule(4000); return; }
    busy = true; lastStart = Date.now();
    var ctl = new AbortController(), timeout = setTimeout(function () { ctl.abort(); }, 12000);
    try {
      var headers = {'Content-Type':'application/json', 'apikey':config.key};
      // Legacy anon JWT keys may also be used as a bearer token. Modern publishable keys
      // are sent as apikey, not as a fabricated JWT.
      if (config.key.startsWith('eyJ')) headers.Authorization = 'Bearer ' + config.key;
      if (activationCode) {
        // Never consume an enrollment code when the browser cannot persist its ID.
        if (localStorage.getItem(KEY) !== id) throw new Error('Browser storage must be enabled');
        var claim = await fetch(config.url + '/rest/v1/rpc/study_presence_claim', {
          method:'POST', headers:headers, body:JSON.stringify({p_client_id:id,p_activation_code:activationCode}), signal:ctl.signal,
          cache:'no-store', credentials:'omit', referrerPolicy:'no-referrer'
        });
        if (!claim.ok) throw new Error('Activation service unavailable');
        await claim.json();
        activationCode = '';
      }
      var response = await fetch(config.url + '/rest/v1/rpc/study_presence_ping', {
        method:'POST', headers:headers, body:JSON.stringify({p_client_id:id}), signal:ctl.signal,
        cache:'no-store', credentials:'omit', referrerPolicy:'no-referrer'
      });
      if (!response.ok) throw new Error('Presence service unavailable');
      var count = await response.json();
      if (count === null) { hideCard(); schedule(HEARTBEAT); return; }
      if (!Number.isSafeInteger(count) || count < 0) throw new Error('Invalid presence response');
      owner = true; lastGood = Date.now(); paint('live', count); schedule(HEARTBEAT);
    } catch (_) {
      paint(lastGood && Date.now() - lastGood < MAX_AGE ? 'stale' : 'offline');
      schedule(RETRY);
    } finally { clearTimeout(timeout); busy = false; }
  }
  async function init() {
    paint('loading');
    try {
      var r = await fetch(new URL('presence-config.json', script.src), {cache:'no-store',credentials:'same-origin'});
      if (!r.ok) throw new Error('Missing presence configuration');
      var c = await r.json();
      var url = new URL(c.url);
      if (url.protocol !== 'https:' || url.username || url.password || url.pathname !== '/' || url.search || url.hash) throw new Error('Invalid endpoint');
      if (typeof c.key !== 'string' || !/^(sb_publishable_|eyJ)/.test(c.key)) throw new Error('Missing public API key');
      config = {url:url.origin,key:c.key};
      id = clientId();
      ping();
    } catch (_) { paint('offline'); }
  }
  document.addEventListener('visibilitychange', function () {
    if (document.hidden) clearTimeout(timer);
    else if (config) ping();
  });
  window.addEventListener('pageshow', function () { if (config && !document.hidden) ping(); });
  window.addEventListener('online', function () { if (config && !document.hidden) ping(); });
  window.addEventListener('offline', function () { paint(lastGood && Date.now() - lastGood < MAX_AGE ? 'stale' : 'offline'); });
  init();
})();
