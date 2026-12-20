(function () {
  'use strict';
  var cfg = window.TAZAFASAL || {};
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var num = function (v) { var n = parseFloat(v); return isFinite(n) ? n : NaN; };
  var rs = function (n) { return 'Rs ' + Math.round(n).toLocaleString('en-PK'); };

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
    ['home', 'how', 'calc', 'partners', 'pilot'].forEach(function (id) { var el = document.getElementById(id); if (el) io.observe(el); });
  }

  // Storage cost calculator
  var calc = $('#calcForm'), out = $('#calcOut');
  function runCalc() {
    var f = calc.elements;
    var crates = num(f.crates.value), days = num(f.days.value), rate = num(f.rate.value);
    var now = num(f.now.value), later = num(f.later.value);
    if (!(crates > 0) || !(days > 0) || !(rate >= 0) || isNaN(rate)) { out.textContent = 'Fill in crates, days and storage rent to see the cost.'; return; }
    var cost = crates * days * rate;
    var html = 'Storage cost: <strong>' + rs(cost) + '</strong> for ' + crates + ' crates × ' + days + ' days.';
    if (now >= 0 && later >= 0 && !isNaN(now) && !isNaN(later)) {
      var extra = (later - now) * crates, net = extra - cost;
      html += '<br>Extra from the higher price: ' + rs(extra) + '.';
      html += '<br>' + (net > 0
        ? 'You keep <strong>' + rs(net) + ' more</strong> by waiting.'
        : 'Waiting does not pay at these prices: you would be ' + rs(-net) + ' worse off. Sell now.');
    }
    out.innerHTML = html;
  }
  calc.addEventListener('input', runCalc);
  calc.addEventListener('submit', function (e) { e.preventDefault(); });

  // Booking form
  var form = $('#bookForm'), msg = $('#bookMsg');
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var f = form.elements;
    var missing = [];
    if (!f.name.value.trim()) missing.push('name');
    var phone = f.phone.value.replace(/[^\d+]/g, '');
    if (phone.replace(/\D/g, '').length < 10) missing.push('phone number');
    if (!f.crop.value) missing.push('crop');
    if (!(num(f.crates.value) > 0)) missing.push('number of crates');
    if (!f.days.value) missing.push('days');
    if (!f.consent.checked) missing.push('agreement to be contacted');
    if (missing.length) {
      msg.className = 'msg err';
      msg.textContent = 'Please add your ' + missing.join(', ') + '.';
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
    var url = waUrl(text);
    msg.className = 'msg ok';
    if (url) {
      msg.textContent = 'Opening WhatsApp. Press send there to finish your booking.';
      window.open(url, '_blank', 'noopener');
    } else {
      msg.innerHTML = 'Booking ready. Our WhatsApp number is not set up on this site yet, so copy this and send it to the TazaFasal team:';
      var pre = document.createElement('pre'); pre.textContent = text; msg.appendChild(pre);
    }
  });

  // Partner button
  var pb = $('#partnerBtn');
  pb.addEventListener('click', function (e) {
    var url = waUrl('Assalam o Alaikum. I own a cold store and have spare space to list with TazaFasal.\nCold store name:\nLocation:\nFree space (crates):\nRate per crate per day:');
    if (url) { pb.href = url; pb.target = '_blank'; pb.rel = 'noopener'; }
    else { e.preventDefault(); pb.textContent = 'WhatsApp number coming soon'; }
  });

  // Voice input (Chrome and Edge)
  var SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  var mic = $('#mic'), micLabel = $('#micLabel'), micHint = $('#micHint');
  if (!SR) {
    micHint.textContent = 'Voice input works in Chrome or Edge. You can still type below.';
    mic.disabled = true; mic.style.opacity = .5;
  } else {
    var rec = null, live = false;
    mic.addEventListener('click', function () {
      if (live) { rec.stop(); return; }
      rec = new SR();
      rec.lang = 'ur-PK';
      rec.interimResults = true;
      rec.continuous = true;
      var base = form.elements.notes.value ? form.elements.notes.value + ' ' : '';
      rec.onresult = function (ev) {
        var t = '';
        for (var i = 0; i < ev.results.length; i++) t += ev.results[i][0].transcript + ' ';
        form.elements.notes.value = base + t.trim();
      };
      rec.onstart = function () { live = true; mic.classList.add('live'); micLabel.textContent = 'Listening… tap to stop'; };
      rec.onend = function () { live = false; mic.classList.remove('live'); micLabel.textContent = 'Speak your booking'; micHint.textContent = 'Got it. Check the notes, then fill in the starred fields.'; };
      rec.onerror = function (ev) { micHint.textContent = ev.error === 'not-allowed' ? 'Microphone permission was blocked. Allow it in the browser, or type below.' : 'Could not hear that. Try again or type below.'; };
      rec.start();
    });
  }
})();
