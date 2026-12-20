// Small client for the TazaFasal Supabase backend (no SDK needed on the public site).
(function () {
  'use strict';
  var cfg = window.TAZAFASAL || {};
  var base = String(cfg.supabaseUrl || '').replace(/\/+$/, '');
  var key = String(cfg.supabaseAnonKey || '');

  function configured() { return !!(base && key); }

  // New Supabase keys (sb_publishable_…) are not JWTs: send them only as "apikey".
  // Legacy anon keys (JWTs) are also sent as the Bearer token.
  function headers() {
    var h = { 'Content-Type': 'application/json', apikey: key };
    if (key.indexOf('sb_') !== 0) h.Authorization = 'Bearer ' + key;
    return h;
  }

  function friendly(body, status) {
    var m = body && (body.message || body.msg || body.error_description || body.error);
    // Our database functions raise plain-language messages with code P0001.
    if (body && body.code === 'P0001' && m) return m;
    if (status === 0) return 'No internet connection. Please try again.';
    if (status >= 500) return 'Our server had a problem. Please try again in a minute.';
    return 'Something went wrong. Please check your details and try again.';
  }

  function rpc(fn, args, timeoutMs) {
    if (!configured()) return Promise.reject(new Error('NOT_CONFIGURED'));
    var ctrl = 'AbortController' in window ? new AbortController() : null;
    var timer = setTimeout(function () { if (ctrl) ctrl.abort(); }, timeoutMs || 15000);
    return fetch(base + '/rest/v1/rpc/' + fn, {
      method: 'POST',
      headers: headers(),
      body: JSON.stringify(args),
      signal: ctrl ? ctrl.signal : undefined
    }).then(function (res) {
      clearTimeout(timer);
      return res.text().then(function (t) {
        var body = null; try { body = t ? JSON.parse(t) : null; } catch (e) { body = null; }
        if (!res.ok) throw new Error(friendly(body, res.status));
        return body;
      });
    }, function (err) {
      clearTimeout(timer);
      throw new Error(err && err.name === 'AbortError' ? 'The server took too long to answer. Please try again.' : friendly(null, 0));
    });
  }

  window.TazaApi = { configured: configured, rpc: rpc };
})();
