(function () {
  'use strict';
  var cfg = window.TAZAFASAL || {};
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var num = function (v) { var n = parseFloat(v); return isFinite(n) ? n : 0; };
  var rs = function (n) { return 'Rs ' + Math.round(num(n)).toLocaleString('en-PK'); };
  var ck = function (s) { return String(s || '').trim().toLowerCase(); };
  var today = function () { var d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
  var when = function (t) { return t ? new Date(t).toLocaleString('en-PK', { day: 'numeric', month: 'short', hour: 'numeric', minute: '2-digit' }) : ''; };
  var STATUSES = ['booked', 'waiting', 'stored', 'collected', 'cancelled'];

  function show(id) { ['setup', 'login', 'denied', 'app'].forEach(function (x) { $('#' + x).hidden = x !== id; }); }

  if (!cfg.supabaseUrl || !cfg.supabaseAnonKey || !window.supabase) { show('setup'); return; }
  var sb = window.supabase.createClient(cfg.supabaseUrl, cfg.supabaseAnonKey);

  var S = { rooms: [], bookings: [], prices: [], leads: [], channel: null };

  // ── Auth ──────────────────────────────────────────────
  $('#loginForm').addEventListener('submit', function (e) {
    e.preventDefault();
    var f = e.target.elements, m = $('#loginMsg'), b = e.target.querySelector('button');
    m.className = 'msg'; m.textContent = ''; b.disabled = true;
    sb.auth.signInWithPassword({ email: f.email.value.trim(), password: f.password.value })
      .then(function (r) {
        if (r.error) { m.className = 'msg err'; m.textContent = 'Wrong email or password.'; }
      })
      .finally(function () { b.disabled = false; });
  });
  $('#logout').addEventListener('click', function () { sb.auth.signOut(); });

  sb.auth.onAuthStateChange(function (_evt, session) { route(session); });
  sb.auth.getSession().then(function (r) { route(r.data.session); });

  var routed; // undefined until the first auth check, so "signed out" (null) still renders
  function route(session) {
    var uid = session && session.user ? session.user.id : null;
    if (uid === routed) return; routed = uid;
    if (!uid) { stopLive(); $('#who').hidden = true; show('login'); return; }
    $('#who').hidden = false; $('#whoEmail').textContent = session.user.email || '';
    sb.rpc('is_team').then(function (r) {
      if (r.error || !r.data) { show('denied'); return; }
      show('app'); loadAll(); startLive();
    });
  }

  // ── Data ──────────────────────────────────────────────
  function loadAll() {
    return Promise.all([
      sb.from('cold_rooms').select('*').order('created_at'),
      sb.from('bookings').select('*').order('created_at', { ascending: false }).limit(2000),
      sb.from('prices').select('*').order('price_date', { ascending: false }).order('created_at', { ascending: false }).limit(1000),
      sb.from('partner_leads').select('*').order('created_at', { ascending: false }).limit(500)
    ]).then(function (res) {
      var err = res.filter(function (r) { return r.error; })[0];
      if (err) { toast('Could not load data: ' + err.error.message); }
      S.rooms = res[0].data || []; S.bookings = res[1].data || []; S.prices = res[2].data || []; S.leads = res[3].data || [];
      render();
    });
  }

  var reloadTimer = null;
  function startLive() {
    stopLive();
    S.channel = sb.channel('team-live');
    ['bookings', 'cold_rooms', 'prices', 'partner_leads'].forEach(function (t) {
      S.channel.on('postgres_changes', { event: '*', schema: 'public', table: t }, function () {
        clearTimeout(reloadTimer); reloadTimer = setTimeout(loadAll, 400);
      });
    });
    S.channel.subscribe();
    // Safety net in case realtime isn't enabled for these tables.
    S.poll = setInterval(loadAll, 60000);
  }
  function stopLive() { if (S.channel) { sb.removeChannel(S.channel); S.channel = null; } clearInterval(S.poll); }

  // ── Logic ─────────────────────────────────────────────
  function used(roomId) {
    return S.bookings.filter(function (b) { return b.room_id === roomId && (b.status === 'booked' || b.status === 'stored'); })
      .reduce(function (a, b) { return a + num(b.crates); }, 0);
  }
  function roomOf(id) { return S.rooms.filter(function (r) { return r.id === id; })[0]; }
  function cropPrices(c) { return S.prices.filter(function (p) { return ck(p.crop) === ck(c); }); }
  function advice(b) {
    if (b.status !== 'booked' && b.status !== 'stored') return null;
    var lp = cropPrices(b.crop)[0];
    if (!lp) return { kind: 'none', label: 'Add today\'s ' + b.crop + ' price' };
    var p = num(lp.price_per_crate), drop = num(b.drop_price);
    var days = Math.max(0, Math.floor((Date.now() - new Date(b.created_at).getTime()) / 864e5));
    var room = roomOf(b.room_id), rate = room ? num(room.rate_per_crate_day) : 0;
    var over = days >= num(b.days);
    if (over) return { kind: 'sell', label: 'Sell now: booked days are over', p: p, gain: drop ? p - drop : null };
    if (!drop) return { kind: 'none', label: 'No drop-off price · today ' + rs(p) };
    var gain = p - drop, net = gain - rate * days;
    if (net >= 0.1 * drop) return { kind: 'sell', label: 'Sell now: up ' + rs(gain) + ' a crate', p: p, gain: gain };
    return { kind: 'wait', label: 'Wait: ' + rs(p) + ' today (' + (gain >= 0 ? '+' : '') + Math.round(gain) + ')', p: p, gain: gain };
  }
  function adviceText(b, a) {
    if (a.kind === 'sell') return b.name + ' صاحب، آج ' + b.crop + ' کی قیمت ' + Math.round(a.p) + ' روپے فی کریٹ ہے' + (a.gain > 0 ? '، جو رکھتے وقت سے ' + Math.round(a.gain) + ' روپے زیادہ ہے' : '') + '۔ ہمارا مشورہ: اب بیچ دیں۔ بکنگ نمبر ' + b.ref + '۔ تازہ فصل';
    return b.name + ' صاحب، آج ' + b.crop + ' کی قیمت ' + Math.round(a.p) + ' روپے فی کریٹ ہے۔ ہمارا مشورہ: ابھی انتظار کریں، ہم کل پھر بتائیں گے۔ تازہ فصل';
  }
  var wa = function (phone, text) { return 'https://wa.me/' + String(phone).replace(/\D/g, '') + '?text=' + encodeURIComponent(text); };

  // ── Render ────────────────────────────────────────────
  function render() { renderKpis(); renderBookings(); renderRooms(); renderPrices(); renderLeads(); }

  function renderKpis() {
    var active = S.bookings.filter(function (b) { return b.status === 'booked' || b.status === 'stored'; });
    var crates = active.reduce(function (a, b) { return a + num(b.crates); }, 0);
    var cap = S.rooms.filter(function (r) { return r.active; }).reduce(function (a, r) { return a + num(r.capacity); }, 0);
    var rent = active.reduce(function (a, b) { var r = roomOf(b.room_id); return a + (r ? num(r.rate_per_crate_day) * num(b.crates) * num(b.days) : 0); }, 0);
    var waiting = S.bookings.filter(function (b) { return b.status === 'waiting'; }).length;
    var k = [
      ['Farmers booked', new Set(S.bookings.map(function (b) { return b.phone; })).size],
      ['Crates in storage', crates.toLocaleString('en-PK')],
      ['Space used', cap ? Math.round(crates / cap * 100) + '%' : '–'],
      ['Expected rent', rs(rent)],
      ['On waiting list', waiting]
    ];
    $('#kpis').innerHTML = k.map(function (x, i) { return '<div class="kpi' + (i === 3 ? ' hi' : '') + '"><b>' + esc(x[1]) + '</b><span>' + esc(x[0]) + '</span></div>'; }).join('');
  }

  function filtered() {
    var q = ck($('#q').value), st = $('#fStatus').value;
    return S.bookings.filter(function (b) {
      if (st && b.status !== st) return false;
      if (!q) return true;
      return [b.ref, b.name, b.phone, b.crop, b.village, b.district, b.mandi].some(function (v) { return ck(v).indexOf(q) >= 0; });
    });
  }

  function renderBookings() {
    var rows = filtered();
    if (!rows.length) { $('#bookings').innerHTML = '<tr><td colspan="7" class="empty">' + (S.bookings.length ? 'No bookings match.' : 'No bookings yet. They appear here the moment a farmer books on the website.') + '</td></tr>'; return; }
    $('#bookings').innerHTML = rows.map(function (b) {
      var room = roomOf(b.room_id), a = advice(b), adv = '—';
      if (a) {
        adv = '<span class="pill ' + a.kind + '">' + esc(a.label) + '</span>';
        if (a.kind !== 'none') adv += '<a href="' + esc(wa(b.phone, adviceText(b, a))) + '" target="_blank" rel="noopener">Send on WhatsApp</a>';
      }
      return '<tr>' +
        '<td><b>' + esc(b.ref) + '</b><span class="sub">' + esc(when(b.created_at)) + '</span></td>' +
        '<td>' + esc(b.name) + '<span class="sub"><a href="tel:+' + esc(b.phone) + '">+' + esc(b.phone) + '</a> · ' + esc([b.village, b.district].filter(Boolean).join(', ') || '—') + '</span>' + (b.notes ? '<span class="sub">' + esc(b.notes) + '</span>' : '') + '</td>' +
        '<td>' + esc(b.crop) + (b.drop_price ? '<span class="sub">Drop-off ' + esc(rs(b.drop_price)) + '</span>' : '') + '</td>' +
        '<td>' + esc(b.crates) + ' × ' + esc(b.days_label) + '</td>' +
        '<td>' + (room ? esc(room.name) + '<span class="sub">' + esc(room.mandi) + '</span>' : '<span class="sub">Not allotted</span>') + '</td>' +
        '<td><select data-id="' + esc(b.id) + '" aria-label="Status for ' + esc(b.ref) + '">' + STATUSES.map(function (s) { return '<option' + (s === b.status ? ' selected' : '') + '>' + s + '</option>'; }).join('') + '</select></td>' +
        '<td class="adv">' + adv + '</td></tr>';
    }).join('');
  }

  $('#bookings').addEventListener('change', function (e) {
    var sel = e.target; if (sel.tagName !== 'SELECT') return;
    var id = sel.getAttribute('data-id'), status = sel.value, b = S.bookings.filter(function (x) { return x.id === id; })[0];
    var patch = { status: status };
    // A waiting booking that becomes "booked" or "stored" needs a room with space.
    if ((status === 'booked' || status === 'stored') && b && !b.room_id) {
      var free = S.rooms.filter(function (r) { return r.active && num(r.capacity) - used(r.id) >= num(b.crates); })
        .sort(function (x, y) { return (ck(y.district) === ck(b.district)) - (ck(x.district) === ck(b.district)) || (num(y.capacity) - used(y.id)) - (num(x.capacity) - used(x.id)); })[0];
      if (!free) { toast('No room has space for ' + b.crates + ' crates. Add a room first.'); sel.value = b.status; return; }
      patch.room_id = free.id;
    }
    sel.disabled = true;
    sb.from('bookings').update(patch).eq('id', id).then(function (r) {
      sel.disabled = false;
      if (r.error) { toast('Could not update: ' + r.error.message); sel.value = b ? b.status : sel.value; return; }
      if (b) { b.status = status; if (patch.room_id) b.room_id = patch.room_id; }
      render();
    });
  });
  $('#q').addEventListener('input', renderBookings);
  $('#fStatus').addEventListener('change', renderBookings);

  $('#csv').addEventListener('click', function () {
    var head = ['ref', 'created_at', 'name', 'phone', 'village', 'district', 'crop', 'crates', 'days_label', 'mandi', 'room', 'status', 'drop_price', 'notes'];
    var lines = [head.join(',')].concat(filtered().map(function (b) {
      var room = roomOf(b.room_id);
      return head.map(function (h) {
        var v = h === 'room' ? (room ? room.name : '') : b[h];
        v = String(v == null ? '' : v);
        if (/^[=+\-@]/.test(v)) v = "'" + v; // stop spreadsheet formula injection
        return '"' + v.replace(/"/g, '""') + '"';
      }).join(',');
    }));
    var blob = new Blob(['﻿' + lines.join('\r\n')], { type: 'text/csv;charset=utf-8' });
    var a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'tazafasal-bookings-' + today() + '.csv';
    document.body.appendChild(a); a.click(); a.remove();
  });

  function renderRooms() {
    if (!S.rooms.length) { $('#rooms').innerHTML = '<p class="empty">No cold rooms yet. Add the cold store space you have rented, and bookings will be allotted to it.</p>'; return; }
    $('#rooms').innerHTML = S.rooms.map(function (r) {
      var u = used(r.id), pct = Math.min(100, Math.round(u / Math.max(1, num(r.capacity)) * 100));
      return '<div class="room"><div class="room-top"><b>' + esc(r.name) + (r.active ? '' : ' (paused)') + '</b><small>' + esc(u) + ' / ' + esc(r.capacity) + ' crates</small></div>' +
        '<small>' + (r.kind === 'solar' ? 'Own solar room' : 'Partner cold store') + ' · ' + esc(r.mandi) + ', ' + esc(r.district) + ' · ' + esc(rs(r.rate_per_crate_day)) + ' per crate per day</small>' +
        '<div class="bar"><i style="width:' + pct + '%"></i></div>' +
        '<button type="button" data-room="' + esc(r.id) + '" data-active="' + (r.active ? '1' : '0') + '">' + (r.active ? 'Pause new bookings' : 'Resume bookings') + '</button></div>';
    }).join('');
  }
  $('#rooms').addEventListener('click', function (e) {
    var id = e.target.getAttribute && e.target.getAttribute('data-room'); if (!id) return;
    var active = e.target.getAttribute('data-active') !== '1';
    sb.from('cold_rooms').update({ active: active }).eq('id', id).then(function (r) { if (r.error) toast(r.error.message); else loadAll(); });
  });
  $('#roomForm').addEventListener('submit', function (e) {
    e.preventDefault();
    var f = e.target.elements, m = $('#roomMsg');
    var row = { name: f.name.value.trim(), kind: f.kind.value, mandi: f.mandi.value.trim(), district: f.district.value.trim(), capacity: Math.round(num(f.capacity.value)), rate_per_crate_day: num(f.rate.value) };
    if (row.name.length < 2 || row.mandi.length < 2 || row.district.length < 2 || row.capacity < 1 || f.rate.value === '') { m.className = 'msg err'; m.textContent = 'Fill in every field.'; return; }
    sb.from('cold_rooms').insert(row).then(function (r) {
      if (r.error) { m.className = 'msg err'; m.textContent = r.error.message; return; }
      m.className = 'msg ok'; m.textContent = 'Room added.'; e.target.reset(); loadAll();
    });
  });

  function renderPrices() {
    var crops = []; S.prices.forEach(function (p) { if (crops.indexOf(ck(p.crop)) < 0) crops.push(ck(p.crop)); });
    if (!crops.length) { $('#prices').innerHTML = '<p class="empty">No prices yet. Add today\'s price for each stored crop.</p>'; return; }
    $('#prices').innerHTML = crops.map(function (c) {
      var l = cropPrices(c), a = l[0], b = l[1], d = b ? num(a.price_per_crate) - num(b.price_per_crate) : null;
      return '<div class="price-row"><span><b>' + esc(a.crop) + '</b><br><small class="sub">' + esc(a.mandi || '') + ' · ' + esc(a.price_date) + '</small></span><span><b>' + esc(rs(a.price_per_crate)) + '</b> a crate' + (d === null ? '' : ' <span class="' + (d >= 0 ? 'up' : 'down') + '">' + (d >= 0 ? '+' : '') + Math.round(d) + '</span>') + '</span></div>';
    }).join('');
  }
  $('#priceForm').date.value = today();
  $('#priceForm').addEventListener('submit', function (e) {
    e.preventDefault();
    var f = e.target.elements, m = $('#priceMsg');
    var row = { crop: f.crop.value.trim(), price_per_crate: num(f.price.value), mandi: f.mandi.value.trim() || null, price_date: f.date.value || today() };
    if (row.crop.length < 2 || row.price_per_crate <= 0) { m.className = 'msg err'; m.textContent = 'Fill in the crop and its price.'; return; }
    sb.from('prices').insert(row).then(function (r) {
      if (r.error) { m.className = 'msg err'; m.textContent = r.error.message; return; }
      m.className = 'msg ok'; m.textContent = 'Price saved. Advice in the bookings list is updated.'; f.price.value = ''; loadAll();
    });
  });

  function renderLeads() {
    if (!S.leads.length) { $('#leads').innerHTML = '<tr><td colspan="6" class="empty">No cold-store owners have written in yet.</td></tr>'; return; }
    $('#leads').innerHTML = S.leads.map(function (l) {
      return '<tr><td><b>' + esc(l.store_name) + '</b></td><td>' + esc(l.owner_name) + '<span class="sub"><a href="tel:+' + esc(l.phone) + '">+' + esc(l.phone) + '</a></span></td><td>' + esc(l.location) + '</td><td>' + esc(l.free_crates || '—') + '</td><td>' + (l.rate != null ? esc(rs(l.rate)) : '—') + '</td><td>' + esc(when(l.created_at)) + '</td></tr>';
    }).join('');
  }

  // ── Tabs and messages ─────────────────────────────────
  $$('.atabs button').forEach(function (b) {
    b.addEventListener('click', function () {
      $$('.atabs button').forEach(function (x) { x.classList.toggle('on', x === b); });
      $$('.apanel').forEach(function (p) { p.hidden = p.getAttribute('data-panel') !== b.getAttribute('data-tab'); });
    });
  });
  function toast(t) { window.alert(t); }
})();
