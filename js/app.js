(function () {
  'use strict';
  var cfg = window.TAZAFASAL || {};
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var num = function (v) { var n = parseFloat(v); return isFinite(n) ? n : NaN; };
  var TF = window.TF;
  var t = TF.t, rs = TF.rs;

  function waUrl(text) {
    var n = String(cfg.whatsappNumber || '').replace(/\D/g, '');
    return n ? 'https://wa.me/' + n + '?text=' + encodeURIComponent(text) : '';
  }

  // Mobile menu
  var menu = $('.menu'), pills = $('.pills');
  menu.addEventListener('click', function () {
    var open = pills.classList.toggle('open');
    menu.setAttribute('aria-expanded', String(open));
  });
  pills.addEventListener('click', function (e) {
    if (e.target.tagName === 'A') { pills.classList.remove('open'); menu.setAttribute('aria-expanded', 'false'); }
  });

  // Highlight the nav pill for the section in view
  var links = Array.prototype.slice.call(pills.querySelectorAll('a'));
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        links.forEach(function (a) { a.classList.toggle('on', a.getAttribute('href') === '#' + en.target.id); });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    ['home', 'about', 'how', 'calc', 'partners'].forEach(function (id) { var el = document.getElementById(id); if (el) io.observe(el); });
  }

  // Storage cost calculator
  var calc = $('#calcForm'), out = $('#calcOut');
  function runCalc() {
    var f = calc.elements;
    var crates = num(f.crates.value), days = num(f.days.value), rate = num(f.rate.value);
    var now = num(f.now.value), later = num(f.later.value);
    if (!calcTouched) return;
    if (!(crates > 0) || !(days > 0) || !(rate >= 0) || isNaN(rate)) { out.textContent = t('calcNeed'); return; }
    var cost = crates * days * rate;
    var html = t('calcCost', { cost: rs(cost), crates: crates, days: days });
    if (now >= 0 && later >= 0 && !isNaN(now) && !isNaN(later)) {
      var extra = (later - now) * crates, net = extra - cost;
      html += '<br>' + t('calcExtra', { extra: rs(extra) });
      html += '<br>' + (net > 0 ? t('calcGain', { net: rs(net) }) : t('calcLoss', { loss: rs(-net) }));
    }
    out.innerHTML = html;
  }
  var calcTouched = false;
  calc.addEventListener('input', function () { calcTouched = true; out.removeAttribute('data-i18n'); runCalc(); });
  document.addEventListener('tf:lang', function () { runCalc(); refreshMic(); });
  calc.addEventListener('submit', function (e) { e.preventDefault(); });

  // Booking form
  var form = $('#bookForm'), msg = $('#bookMsg');
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var f = form.elements;
    var missing = [];
    if (!f.name.value.trim()) missing.push(t('mName'));
    var phone = f.phone.value.replace(/[^\d+]/g, '');
    if (phone.replace(/\D/g, '').length < 10) missing.push(t('mPhone'));
    if (!f.crop.value) missing.push(t('mCrop'));
    if (!(num(f.crates.value) > 0)) missing.push(t('mCrates'));
    if (!f.days.value) missing.push(t('mDays'));
    if (!f.consent.checked) missing.push(t('mConsent'));
    if (missing.length) {
      msg.className = 'msg err';
      msg.textContent = t('missing', { list: TF.list(missing) });
      return;
    }
    var text = [
      'New TazaFasal booking',
      'Name: ' + f.name.value.trim(),
      'Phone: ' + phone,
      'Village: ' + (f.village.value.trim() || '-'),
      'District: ' + (f.district.value.trim() || '-'),
      'Crop: ' + f.crop.value,
      'Crates: ' + num(f.crates.value),
      'Days: ' + f.days.value,
      'Nearest mandi: ' + (f.mandi.value.trim() || '-'),
      'Notes: ' + (f.notes.value.trim() || '-')
    ].join('\n');

    // Bots fill the hidden "website" field; real people never see it.
    if (f.website && f.website.value) { msg.className = 'msg ok'; msg.textContent = t('thanks'); form.reset(); return; }

    function fallback(reason) {
      var url = waUrl(text);
      msg.className = 'msg ' + (reason ? 'err' : 'ok');
      msg.textContent = (reason ? reason + ' ' : '') + (url ? t('waInstead') : t('copyText'));
      if (url) {
        var a = document.createElement('a'); a.href = url; a.target = '_blank'; a.rel = 'noopener';
        a.className = 'btn lime'; a.style.marginTop = '10px'; a.textContent = t('sendWa');
        msg.appendChild(document.createElement('br')); msg.appendChild(a);
      } else {
        var pre = document.createElement('pre'); pre.textContent = text; msg.appendChild(pre);
      }
    }

    var api = window.TazaApi;
    if (!api || !api.configured()) { fallback(''); return; }

    var btn = form.querySelector('button[type="submit"]');
    btn.disabled = true; btn.textContent = t('booking');
    msg.className = 'msg'; msg.textContent = '';
    api.rpc('create_booking', {
      p_name: f.name.value.trim(),
      p_phone: phone,
      p_crop: f.crop.value,
      p_crates: Math.round(num(f.crates.value)),
      p_days_label: f.days.value,
      p_village: f.village.value.trim() || null,
      p_district: f.district.value.trim() || null,
      p_mandi: f.mandi.value.trim() || null,
      p_notes: f.notes.value.trim() || null
    }).then(function (r) {
      msg.className = 'msg ok';
      msg.textContent = '';
      var box = document.createElement('div'); box.className = 'receipt';
      var line = function (s) { var p = document.createElement('div'); p.textContent = s; box.appendChild(p); };
      var ref = document.createElement('b'); ref.textContent = r.ref; box.appendChild(ref);
      var cropSel = f.crop.options[f.crop.selectedIndex], daySel = f.days.options[f.days.selectedIndex];
      line(t('rDetails', { name: f.name.value.trim(), crop: cropSel ? cropSel.text : f.crop.value, crates: Math.round(num(f.crates.value)), days: daySel ? daySel.text : f.days.value }));
      if (r.status === 'booked') {
        line(t('rBooked', { room: r.room + (r.mandi ? (TF.lang() === 'en' ? ', ' : '، ') + r.mandi : '') }));
        if (r.rate != null) line(t('rRent', { rate: rs(r.rate), cost: rs(r.estimated_cost), days: r.days }));
        line(t('rCall'));
      } else {
        line(t('rSaved'));
        line(t('rSoon'));
      }
      var wa = waUrl('Assalam o Alaikum. My TazaFasal booking number is ' + r.ref + '.');
      if (wa) { var a = document.createElement('a'); a.href = wa; a.target = '_blank'; a.rel = 'noopener'; a.textContent = t('msgUs'); box.appendChild(a); }
      msg.appendChild(box);
      form.reset();
    }).catch(function (err) {
      fallback(err && err.message ? TF.tServer(err.message) : t('saveFail'));
    }).then(function () {
      btn.disabled = false; btn.textContent = t('bookBtn');
    });
  });

  // Cold-store owner form
  var pf = $('#partnerForm'), pmsg = $('#partnerMsg');
  pf.addEventListener('submit', function (e) {
    e.preventDefault();
    var f = pf.elements;
    if (f.website && f.website.value) { pmsg.className = 'msg ok full'; pmsg.textContent = t('thanks'); pf.reset(); return; }
    var missing = [];
    if (!f.store.value.trim()) missing.push(t('mStore'));
    if (!f.owner.value.trim()) missing.push(t('mName'));
    if (f.phone.value.replace(/\D/g, '').length < 10) missing.push(t('mPhone'));
    if (!f.location.value.trim()) missing.push(t('mLoc'));
    if (missing.length) { pmsg.className = 'msg err full'; pmsg.textContent = t('missing', { list: TF.list(missing) }); return; }
    var text = 'Assalam o Alaikum. I own a cold store and have spare space to list with TazaFasal.\nCold store: ' + f.store.value.trim() +
      '\nName: ' + f.owner.value.trim() + '\nPhone: ' + f.phone.value.trim() + '\nLocation: ' + f.location.value.trim() +
      '\nFree space (crates): ' + (f.free.value || '-') + '\nRate per crate per day: ' + (f.rate.value || '-');
    var api = window.TazaApi;
    function viaWhatsApp(reason) {
      var url = waUrl(text);
      pmsg.className = 'msg ' + (reason ? 'err' : 'ok') + ' full';
      pmsg.textContent = (reason ? reason + ' ' : '') + (url ? t('leadWa') : t('leadSoon'));
      if (url) window.open(url, '_blank', 'noopener');
    }
    if (!api || !api.configured()) { viaWhatsApp(''); return; }
    var btn = pf.querySelector('button[type="submit"]'); btn.disabled = true;
    api.rpc('create_partner_lead', {
      p_store_name: f.store.value.trim(), p_owner_name: f.owner.value.trim(), p_phone: f.phone.value.trim(),
      p_location: f.location.value.trim(),
      p_free_crates: num(f.free.value) > 0 ? Math.round(num(f.free.value)) : null,
      p_rate: num(f.rate.value) >= 0 ? num(f.rate.value) : null
    }).then(function () {
      pmsg.className = 'msg ok full'; pmsg.textContent = t('leadOk'); pf.reset();
    }).catch(function (err) { viaWhatsApp(TF.tServer(err.message)); })
      .then(function () { btn.disabled = false; });
  });

  // Voice input (Chrome and Edge)
  var SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  var mic = $('#mic'), micLabel = $('#micLabel'), micHint = $('#micHint');
  var micState = 'idle';
  function refreshMic() {
    micLabel.textContent = t(micState === 'live' ? 'listening' : 'micLabel');
    var k = { idle: 'micHint', none: 'noVoice', done: 'gotIt', blocked: 'micBlocked', fail: 'micFail', live: 'micHint' }[micState];
    micHint.textContent = t(k);
  }
  if (!SR) {
    micState = 'none'; refreshMic();
    mic.disabled = true; mic.style.opacity = .5;
  } else {
    refreshMic();
    var rec = null, live = false;
    mic.addEventListener('click', function () {
      if (live) { rec.stop(); return; }
      rec = new SR();
      rec.lang = TF.lang() === 'en' ? 'en-PK' : 'ur-PK';
      rec.interimResults = true;
      rec.continuous = true;
      var base = form.elements.notes.value ? form.elements.notes.value + ' ' : '';
      rec.onresult = function (ev) {
        var t = '';
        for (var i = 0; i < ev.results.length; i++) t += ev.results[i][0].transcript + ' ';
        form.elements.notes.value = base + t.trim();
      };
      var failed = false;
      rec.onstart = function () { live = true; failed = false; mic.classList.add('live'); micState = 'live'; refreshMic(); };
      rec.onend = function () { live = false; mic.classList.remove('live'); if (!failed) micState = 'done'; refreshMic(); };
      rec.onerror = function (ev) { failed = true; micState = ev.error === 'not-allowed' ? 'blocked' : 'fail'; refreshMic(); };
      rec.start();
    });
  }
})();
