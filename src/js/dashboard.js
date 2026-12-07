/* ============================================================
   TravelMeta Content Studio — logika dashboard (vanilla JS)
   Data berupa contoh; perubahan konten disimpan di localStorage peramban.
   ============================================================ */
(function () {
    'use strict';

    /* ---------------------------------------------------------- util */
    var $ = function (s, r) { return (r || document).querySelector(s); };
    var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
    var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
    var store = {
        get: function (k, d) { try { var v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
        set: function (k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} },
        raw: function (k, v) { try { localStorage.setItem(k, v); } catch (e) {} },
        getRaw: function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
    };
    var nfCompact = new Intl.NumberFormat('en-US', { notation: 'compact', maximumFractionDigits: 1 });
    var usd = function (n) { return '$' + Math.round(n).toLocaleString('en-US'); };
    var usdC = function (n) { return '$' + nfCompact.format(n); };
    var num = function (n) { return Math.round(n).toLocaleString('id-ID'); };
    var pad = function (n) { return String(n).padStart(2, '0'); };
    var fmtDate = function (d) { return d.toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' }); };
    var fmtShort = function (d) { return d.toLocaleDateString('id-ID', { day: 'numeric', month: 'short' }); };
    var isoDate = function (d) { return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); };
    function rng(seed) { var a = seed >>> 0; return function () { a = (a + 0x6D2B79F5) >>> 0; var t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
    function uid() { return 'id' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6); }
    function hexToRgb(h) { h = h.replace('#', ''); if (h.length === 3) h = h.split('').map(function (c) { return c + c; }).join(''); var n = parseInt(h, 16); return [(n >> 16) & 255, (n >> 8) & 255, n & 255]; }
    var root = document.documentElement;
    var cssVar = function (n) { return getComputedStyle(root).getPropertyValue(n).trim(); };

    var SERVICES = [
        { key: 'flights', label: 'Penerbangan', icon: 'bi-airplane-fill', color: '#2563eb', w: 0.34 },
        { key: 'hotels', label: 'Hotel', icon: 'bi-building-fill', color: '#7c3aed', w: 0.24 },
        { key: 'tours', label: 'Tur & Atraksi', icon: 'bi-map-fill', color: '#059669', w: 0.17 },
        { key: 'cars', label: 'Mobil & Motor', icon: 'bi-car-front-fill', color: '#ea580c', w: 0.11 },
        { key: 'taxi', label: 'Taksi', icon: 'bi-taxi-front-fill', color: '#ca8a04', w: 0.08 },
        { key: 'visa', label: 'Visa', icon: 'bi-passport-fill', color: '#e11d48', w: 0.06 }
    ];
    var SVC = {}; SERVICES.forEach(function (s) { SVC[s.key] = s; });
    var tint = function (hex, a) { var c = hexToRgb(hex); return 'rgba(' + c.join(',') + ',' + a + ')'; };
    var STATUS = {
        confirmed: { label: 'Dikonfirmasi', cls: 'b-ok' }, pending: { label: 'Menunggu', cls: 'b-warn' },
        cancelled: { label: 'Dibatalkan', cls: 'b-bad' }, refunded: { label: 'Dikembalikan', cls: 'b-info' }
    };
    var badge = function (st) { var s = STATUS[st] || { label: st, cls: 'b-mute' }; return '<span class="badge-s ' + s.cls + '">' + esc(s.label) + '</span>'; };

    /* ---------------------------------------------------------- toast & konfirmasi */
    function toast(title, msg, type) {
        var box = $('#toastStack'); if (!box) return;
        var map = { ok: ['bi-check-circle-fill', 'var(--ok)', 'var(--ok-soft)'], bad: ['bi-x-circle-fill', 'var(--bad)', 'var(--bad-soft)'], info: ['bi-info-circle-fill', 'var(--primary)', 'var(--primary-soft)'] };
        var m = map[type || 'ok'] || map.ok;
        var el = document.createElement('div'); el.className = 'toast-x'; el.setAttribute('role', 'status');
        el.innerHTML = '<span class="ico" style="color:' + m[1] + ';background:' + m[2] + '"><i class="bi ' + m[0] + '"></i></span><div><b>' + esc(title) + '</b>' + (msg ? '<small>' + esc(msg) + '</small>' : '') + '</div>';
        box.appendChild(el);
        setTimeout(function () { el.classList.add('out'); setTimeout(function () { el.remove(); }, 320); }, 3200);
    }
    var confirmCb = null;
    function confirmDialog(title, text, okLabel, cb) {
        $('#confirmTitle').textContent = title; $('#confirmText').textContent = text; $('#confirmOk').textContent = okLabel || 'Hapus';
        confirmCb = cb; bootstrap.Modal.getOrCreateInstance($('#confirmModal')).show();
    }
    function modal(id) { return bootstrap.Modal.getOrCreateInstance($(id)); }
    function download(name, text, mime) {
        var blob = new Blob(['\uFEFF' + text], { type: mime || 'text/csv;charset=utf-8' });
        var a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name; document.body.appendChild(a); a.click();
        setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 500);
    }
    var csvCell = function (v) { v = String(v == null ? '' : v); return /[",\n]/.test(v) ? '"' + v.replace(/"/g, '""') + '"' : v; };
    function copyText(t) {
        if (navigator.clipboard && navigator.clipboard.writeText) return navigator.clipboard.writeText(t);
        return new Promise(function (res) { var ta = document.createElement('textarea'); ta.value = t; document.body.appendChild(ta); ta.select(); try { document.execCommand('copy'); } catch (e) {} ta.remove(); res(); });
    }

    /* ---------------------------------------------------------- tema & aksen */
    var charts = { main: null, donut: null };
    function setTheme(t) {
        root.setAttribute('data-theme', t); store.raw('tm_cms_theme', t);
        var ic = $('#btnTheme i'); if (ic) ic.className = 'bi ' + (t === 'dark' ? 'bi-sun-fill' : 'bi-moon-stars-fill');
        $$('#themePick button').forEach(function (b) { b.classList.toggle('active', b.dataset.themeSet === t); });
        if (!firstRender) renderCharts();
    }
    var ACCENTS = ['#2563eb', '#7c3aed', '#059669', '#e11d48', '#d97706', '#0891b2'];
    function setAccent(hex) {
        var c = hexToRgb(hex); root.style.setProperty('--primary', hex); root.style.setProperty('--primary-rgb', c.join(', '));
        store.raw('tm_cms_accent', hex);
        $$('#swatches .swatch').forEach(function (s) { s.classList.toggle('active', s.dataset.color === hex); });
        if (!firstRender) renderCharts();
    }
    var firstRender = true;

    /* ---------------------------------------------------------- data pemesanan */
    var NAMES = ['Rina Wijaya', 'Budi Santoso', 'Anita Putri', 'Dimas Pratama', 'Siti Rahma', 'Agus Hartono', 'Maya Lestari', 'Fajar Nugroho', 'Dewi Anggraini', 'Rizky Ramadhan', 'Putri Maharani', 'Hendra Gunawan', 'Laras Setiawan', 'Yoga Pranata', 'Nadia Salsabila', 'Eko Prasetyo', 'Citra Dewanti', 'Bagas Saputra'];
    var ITEMS = {
        flights: ['CGK → DPS', 'SUB → SIN', 'CGK → NRT', 'DPS → KUL', 'JKT → DXB', 'CGK → SYD', 'SUB → HKG'],
        hotels: ['Aurora Bali Resort · 2 malam', 'Marina Skyline Singapore · 3 malam', 'Sakura Garden Tokyo · 4 malam', 'Burj View Grand Dubai · 2 malam', 'Colosseo Grand Palace Roma · 3 malam'],
        tours: ['Ubud Temples & Rice Terraces', 'Mount Fuji & Hakone Day Trip', 'Santorini Sunset Catamaran', 'Desert Safari & BBQ Dinner', 'Ha Long Bay Overnight Cruise'],
        cars: ['Toyota Alphard · 3 hari', 'Honda Vario 160 · 5 hari', 'Innova Reborn · 2 hari', 'Yamaha NMAX · 4 hari'],
        taxi: ['Transfer Bandara CGK → Hotel', 'Antar Jemput Bandara DPS', 'Taksi Eksekutif · 4 jam'],
        visa: ['Visa Jepang (E-Visa)', 'Visa Korea Selatan', 'Visa Schengen · Prancis', 'Visa Australia']
    };
    var RANGE_AMT = { flights: [120, 950], hotels: [90, 1400], tours: [35, 420], cars: [60, 540], taxi: [18, 90], visa: [25, 210] };
    var PAY = ['Kartu Kredit', 'Transfer Bank', 'E-Wallet', 'Virtual Account'];
    var bookings = (function () {
        var r = rng(2026), list = [], now = new Date();
        for (var i = 0; i < 64; i++) {
            var sv = SERVICES[Math.floor(r() * SERVICES.length)].key, ra = RANGE_AMT[sv], it = ITEMS[sv];
            var d = new Date(now.getTime() - (r() * 45 * 86400000)); d.setHours(Math.floor(r() * 24), Math.floor(r() * 60));
            var p = r(), st = p < .62 ? 'confirmed' : p < .8 ? 'pending' : p < .92 ? 'cancelled' : 'refunded';
            var name = NAMES[Math.floor(r() * NAMES.length)];
            list.push({ id: 'TM-' + (24100 + i), customer: name, email: name.toLowerCase().replace(/[^a-z]+/g, '.') + '@mail.com', service: sv, item: it[Math.floor(r() * it.length)], date: d, amount: Math.round(ra[0] + r() * (ra[1] - ra[0])), status: st, pay: PAY[Math.floor(r() * PAY.length)] });
        }
        list.sort(function (a, b) { return b.date - a.date; });
        return list;
    })();
    var initials = function (n) { return n.split(' ').map(function (w) { return w[0]; }).slice(0, 2).join('').toUpperCase(); };

    /* ---------------------------------------------------------- dashboard */
    var range = 30, metric = 'rev';
    function genSeries(days, seed, scale) {
        var r = rng(seed), out = [], now = new Date();
        for (var i = 0; i < days; i++) {
            var season = 1 + 0.22 * Math.sin((i / 7) * Math.PI * 2) + i * 0.003;
            var base = 4300 * scale * season * (0.82 + r() * 0.36);
            var d = new Date(now.getTime() - (days - 1 - i) * 86400000);
            out.push({ date: d, rev: base, bk: Math.round(base / 118), vis: Math.round(base * 3.2 * (0.9 + r() * 0.2)) });
        }
        return out;
    }
    var dash = { cur: [], prev: [] };
    function computeDash() { dash.cur = genSeries(range, 100 + range, 1); dash.prev = genSeries(range, 900 + range, 0.93); }
    var sum = function (arr, k) { return arr.reduce(function (a, b) { return a + b[k]; }, 0); };
    var pct = function (c, p) { return p ? ((c - p) / p) * 100 : 0; };

    function spark(vals, color) {
        var w = 96, h = 34, p = 3, min = Math.min.apply(null, vals), max = Math.max.apply(null, vals), sx = (w - 2 * p) / ((vals.length - 1) || 1);
        var pts = vals.map(function (v, i) { return [p + i * sx, h - p - ((v - min) / ((max - min) || 1)) * (h - 2 * p)]; });
        var d = pts.map(function (q, i) { return (i ? 'L' : 'M') + q[0].toFixed(1) + ' ' + q[1].toFixed(1); }).join(' ');
        var last = pts[pts.length - 1];
        return '<svg class="spark" viewBox="0 0 ' + w + ' ' + h + '" aria-hidden="true"><path d="' + d + ' L' + last[0].toFixed(1) + ' ' + h + ' L' + pts[0][0].toFixed(1) + ' ' + h + 'Z" fill="' + color + '" opacity=".12"/><path d="' + d + '" fill="none" stroke="' + color + '" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
    }
    function renderKPIs() {
        var c = dash.cur, p = dash.prev;
        var rev = sum(c, 'rev'), bk = sum(c, 'bk'), vis = sum(c, 'vis'), conv = bk / vis * 100;
        var prevConv = sum(p, 'bk') / sum(p, 'vis') * 100;
        var last14 = function (k) { return c.slice(-14).map(function (x) { return x[k]; }); };
        var items = [
            { label: 'Total Pendapatan', value: usd(rev), d: pct(rev, sum(p, 'rev')), icon: 'bi-cash-stack', color: '#2563eb', spark: last14('rev') },
            { label: 'Total Pemesanan', value: num(bk), d: pct(bk, sum(p, 'bk')), icon: 'bi-receipt-cutoff', color: '#7c3aed', spark: last14('bk') },
            { label: 'Pengunjung Unik', value: num(vis), d: pct(vis, sum(p, 'vis')), icon: 'bi-people-fill', color: '#059669', spark: last14('vis') },
            { label: 'Tingkat Konversi', value: conv.toFixed(2) + '%', d: conv - prevConv, pp: true, icon: 'bi-bullseye', color: '#ea580c', spark: c.slice(-14).map(function (x) { return x.bk / x.vis; }) }
        ];
        $('#kpiRow').innerHTML = items.map(function (k) {
            var up = k.d >= 0;
            return '<div class="col-sm-6 col-xl-3"><div class="kpi"><div class="kpi-top"><span class="kpi-label">' + k.label + '</span><span class="kpi-ico" style="color:' + k.color + ';background:' + tint(k.color, .12) + '"><i class="bi ' + k.icon + '"></i></span></div>' +
                '<p class="kpi-value">' + k.value + '</p><div class="kpi-foot"><div><span class="delta ' + (up ? 'up' : 'down') + '"><i class="bi bi-arrow-' + (up ? 'up' : 'down') + '-right"></i>' + Math.abs(k.d).toFixed(1) + (k.pp ? ' pp' : '%') + '</span><span class="delta-note">vs periode lalu</span></div>' + spark(k.spark, k.color) + '</div></div></div>';
        }).join('');
    }

    function chartTheme() { return { text: cssVar('--muted'), grid: cssVar('--border'), primary: cssVar('--primary'), surface: cssVar('--surface') }; }
    function renderCharts() {
        var mainWrap = $('.chart-wrap'), donutWrap = $('.donut-wrap');
        if (typeof Chart === 'undefined') {
            if (mainWrap && !$('.chart-fallback', mainWrap)) mainWrap.innerHTML = '<div class="chart-fallback">Pustaka grafik (Chart.js) belum termuat. Periksa koneksi internet Anda.</div>';
            if (donutWrap && !$('.chart-fallback', donutWrap)) donutWrap.innerHTML = '<div class="chart-fallback">Grafik tidak tersedia.</div>';
            return;
        }
        var th = chartTheme(), c = dash.cur;
        Chart.defaults.font.family = "'Plus Jakarta Sans', system-ui, sans-serif"; Chart.defaults.color = th.text;
        if (charts.main) charts.main.destroy();
        var isRev = metric === 'rev', ctx = $('#chartMain').getContext('2d');
        var rgb = hexToRgb(th.primary);
        var grad = ctx.createLinearGradient(0, 0, 0, 320); grad.addColorStop(0, 'rgba(' + rgb.join(',') + ',.28)'); grad.addColorStop(1, 'rgba(' + rgb.join(',') + ',0)');
        charts.main = new Chart(ctx, {
            type: isRev ? 'line' : 'bar',
            data: { labels: c.map(function (x) { return fmtShort(x.date); }), datasets: [{ label: isRev ? 'Pendapatan' : 'Pemesanan', data: c.map(function (x) { return isRev ? Math.round(x.rev) : x.bk; }), borderColor: th.primary, backgroundColor: isRev ? grad : 'rgba(' + rgb.join(',') + ',.75)', fill: isRev, tension: .38, borderWidth: isRev ? 2.5 : 0, pointRadius: 0, pointHoverRadius: 5, pointHoverBackgroundColor: th.primary, borderRadius: 6, maxBarThickness: 22 }] },
            options: {
                responsive: true, maintainAspectRatio: false, interaction: { mode: 'index', intersect: false },
                plugins: { legend: { display: false }, tooltip: { padding: 12, cornerRadius: 10, displayColors: false, callbacks: { label: function (i) { return isRev ? ' ' + usd(i.parsed.y) : ' ' + i.parsed.y + ' pemesanan'; } } } },
                scales: { x: { grid: { display: false }, ticks: { maxTicksLimit: 8, maxRotation: 0 }, border: { display: false } }, y: { beginAtZero: true, grid: { color: th.grid }, border: { display: false }, ticks: { callback: function (v) { return isRev ? usdC(v) : v; }, maxTicksLimit: 6 } } }
            }
        });
        if (charts.donut) charts.donut.destroy();
        var total = sum(c, 'bk'), r = rng(range * 7), raw = SERVICES.map(function (s) { return s.w * (0.92 + r() * 0.16); }), rs = raw.reduce(function (a, b) { return a + b; }, 0);
        var counts = raw.map(function (v) { return Math.round(v / rs * total); });
        charts.donut = new Chart($('#chartDonut').getContext('2d'), {
            type: 'doughnut',
            data: { labels: SERVICES.map(function (s) { return s.label; }), datasets: [{ data: counts, backgroundColor: SERVICES.map(function (s) { return s.color; }), borderColor: th.surface, borderWidth: 3, hoverOffset: 6 }] },
            options: { responsive: true, maintainAspectRatio: false, cutout: '72%', plugins: { legend: { display: false }, tooltip: { padding: 10, cornerRadius: 10 } } }
        });
        $('#donutTotal').textContent = num(counts.reduce(function (a, b) { return a + b; }, 0));
        $('#donutSub').textContent = range + ' hari terakhir';
        $('#donutLegend').innerHTML = SERVICES.map(function (s, i) { return '<li><i style="background:' + s.color + '"></i>' + s.label + '<b>' + num(counts[i]) + '</b></li>'; }).join('');
    }
    function renderTopDest() {
        var base = [['Bali, Indonesia', 412], ['Tokyo, Jepang', 356], ['Paris, Prancis', 298], ['Dubai, UEA', 244], ['Singapura', 201], ['Istanbul, Turki', 176]], f = range / 30;
        var data = base.map(function (b) { return [b[0], Math.round(b[1] * f)]; }), max = data[0][1];
        $('#topDest').innerHTML = data.map(function (d, i) { return '<div class="dest"><span class="dest-rank">' + (i + 1) + '</span><div class="dest-main"><b>' + esc(d[0]) + '<span>' + num(d[1]) + '</span></b><div class="bar"><span style="width:' + (d[1] / max * 100).toFixed(0) + '%"></span></div></div></div>'; }).join('');
    }
    function renderTodo() {
        var pend = bookings.filter(function (b) { return b.status === 'pending'; }).length;
        var rv = reviews.filter(function (r) { return r.status === 'pending'; }).length;
        var soon = promos.filter(function (p) { var d = (new Date(p.until) - new Date()) / 86400000; return p.active && d >= 0 && d <= 7; }).length;
        var drafts = tours.filter(function (t) { return t.status === 'draft'; }).length;
        var items = [
            { n: pend, t: 'pemesanan menunggu konfirmasi', s: 'Segera tindak lanjuti agar pelanggan tidak menunggu', ic: 'bi-hourglass-split', c: '#d97706', go: 'bookings', btn: 'Tinjau' },
            { n: rv, t: 'ulasan menunggu moderasi', s: 'Setujui sebelum tampil di website', ic: 'bi-chat-heart-fill', c: '#e11d48', go: 'reviews', btn: 'Moderasi' },
            { n: soon, t: 'promo akan segera berakhir', s: 'Berakhir dalam 7 hari ke depan', ic: 'bi-tags-fill', c: '#7c3aed', go: 'promos', btn: 'Lihat' },
            { n: drafts, t: 'tur masih berstatus draf', s: 'Publikasikan agar bisa dipesan', ic: 'bi-map-fill', c: '#059669', go: 'tours', btn: 'Buka' }
        ];
        $('#todoList').innerHTML = items.map(function (i) {
            return '<div class="todo-item"><span class="ico" style="color:' + i.c + ';background:' + tint(i.c, .13) + '"><i class="bi ' + i.ic + '"></i></span><div><b>' + i.n + ' ' + i.t + '</b><small>' + i.s + '</small></div><a href="#' + i.go + '" class="btn btn-light btn-sm">' + i.btn + '</a></div>';
        }).join('');
    }
    var ACTIVITY = [
        ['bi-map-fill', '#059669', 'Tur "Ubud Temples & Rice Terraces" dipublikasikan', 'oleh Rina · 12 menit lalu'],
        ['bi-tags-fill', '#7c3aed', 'Promo FLY25 diaktifkan', 'oleh Admin Utama · 1 jam lalu'],
        ['bi-chat-heart-fill', '#e11d48', '3 ulasan baru menunggu moderasi', 'sistem · 2 jam lalu'],
        ['bi-person-plus-fill', '#2563eb', 'Pengguna baru diundang sebagai Editor', 'oleh Admin Utama · kemarin'],
        ['bi-cloud-check-fill', '#16a34a', 'Sinkronisasi harga penerbangan selesai', 'sistem · kemarin'],
        ['bi-shield-lock-fill', '#d97706', 'Kunci API diperbarui', 'oleh Admin Utama · 2 hari lalu']
    ];
    function renderFeed() { $('#activityFeed').innerHTML = ACTIVITY.map(function (a) { return '<li><span class="ico" style="color:' + a[1] + ';background:' + tint(a[1], .13) + '"><i class="bi ' + a[0] + '"></i></span><div><b>' + esc(a[2]) + '</b><small>' + esc(a[3]) + '</small></div></li>'; }).join(''); }

    function bookingRows(list, withActions) {
        if (!list.length) return '<tbody><tr><td colspan="5"><div class="empty"><i class="bi bi-inbox"></i>Tidak ada data yang cocok dengan filter.</div></td></tr></tbody>';
        return '<tbody>' + list.map(function (b) {
            var s = SVC[b.service];
            return '<tr data-id="' + b.id + '"><td><div class="t-main"><span class="svc-ico" style="color:' + s.color + ';background:' + tint(s.color, .13) + '"><i class="bi ' + s.icon + '"></i></span><div><b>' + esc(b.customer) + '</b><small>' + b.id + ' · ' + esc(b.item) + '</small></div></div></td>' +
                '<td>' + esc(s.label) + '</td><td>' + fmtDate(b.date) + '</td><td class="num">' + usd(b.amount) + '</td><td>' + badge(b.status) + '</td></tr>';
        }).join('') + '</tbody>';
    }
    var BK_HEAD = '<thead><tr><th>Pelanggan</th><th>Layanan</th><th>Tanggal</th><th>Jumlah</th><th>Status</th></tr></thead>';
    function renderRecent() { $('#tblRecent').innerHTML = BK_HEAD + bookingRows(bookings.slice(0, 5)); }

    function renderDashboard() {
        computeDash(); renderKPIs(); renderTopDest(); renderRecent(); renderTodo(); renderFeed(); renderCharts();
    }

    /* ---------------------------------------------------------- pemesanan (tabel penuh) */
    var bk = { q: '', status: '', service: '', page: 1, size: 8 };
    function filteredBookings() {
        var q = bk.q.trim().toLowerCase();
        return bookings.filter(function (b) {
            return (!bk.status || b.status === bk.status) && (!bk.service || b.service === bk.service) &&
                (!q || (b.id + ' ' + b.customer + ' ' + b.item + ' ' + SVC[b.service].label).toLowerCase().indexOf(q) > -1);
        });
    }
    function pager(el, total, page, size, onPage) {
        var pages = Math.max(1, Math.ceil(total / size)), from = total ? (page - 1) * size + 1 : 0, to = Math.min(total, page * size);
        var start = Math.max(1, Math.min(page - 2, pages - 4)), btns = '';
        btns += '<button data-p="' + (page - 1) + '"' + (page <= 1 ? ' disabled' : '') + ' aria-label="Sebelumnya"><i class="bi bi-chevron-left"></i></button>';
        for (var i = start; i <= Math.min(pages, start + 4); i++) btns += '<button data-p="' + i + '" class="' + (i === page ? 'active' : '') + '">' + i + '</button>';
        btns += '<button data-p="' + (page + 1) + '"' + (page >= pages ? ' disabled' : '') + ' aria-label="Berikutnya"><i class="bi bi-chevron-right"></i></button>';
        el.innerHTML = '<span>Menampilkan ' + from + '–' + to + ' dari ' + total + ' data</span><div class="pg">' + btns + '</div>';
        $$('button[data-p]', el).forEach(function (b) { b.onclick = function () { if (!b.disabled) onPage(parseInt(b.dataset.p, 10)); }; });
    }
    function renderBookings() {
        var list = filteredBookings(), pages = Math.max(1, Math.ceil(list.length / bk.size)); if (bk.page > pages) bk.page = pages;
        $('#tblBookings').innerHTML = BK_HEAD + bookingRows(list.slice((bk.page - 1) * bk.size, bk.page * bk.size));
        pager($('#bkPager'), list.length, bk.page, bk.size, function (p) { bk.page = p; renderBookings(); });
        var pend = bookings.filter(function (b) { return b.status === 'pending'; }).length, nb = $('#navBookingsBadge');
        nb.textContent = pend; nb.dataset.zero = pend ? '0' : '1';
    }
    function openBooking(id) {
        var b = bookings.filter(function (x) { return x.id === id; })[0]; if (!b) return;
        var s = SVC[b.service];
        $('#bookingCanvasTitle').textContent = b.id;
        var tl = ['<li><b>Pesanan dibuat</b><small>' + fmtDate(b.date) + ' · ' + pad(b.date.getHours()) + ':' + pad(b.date.getMinutes()) + '</small></li>'];
        if (b.status !== 'cancelled') tl.push('<li><b>Pembayaran via ' + esc(b.pay) + '</b><small>' + (b.status === 'pending' ? 'Menunggu verifikasi' : 'Berhasil diterima') + '</small></li>');
        if (b.status === 'confirmed') tl.push('<li><b>E-voucher dikirim</b><small>Ke ' + esc(b.email) + '</small></li>');
        if (b.status === 'cancelled') tl.push('<li><b>Pesanan dibatalkan</b><small>Dibatalkan oleh pelanggan</small></li>');
        if (b.status === 'refunded') tl.push('<li><b>Dana dikembalikan</b><small>Proses 3–5 hari kerja</small></li>');
        $('#bookingCanvasBody').innerHTML =
            '<div class="det-hero"><span class="svc-ico" style="width:46px;height:46px;color:' + s.color + ';background:' + tint(s.color, .13) + '"><i class="bi ' + s.icon + '"></i></span><div><b>' + esc(b.item) + '</b><div class="muted small">' + esc(s.label) + '</div></div></div>' +
            '<div class="det-grid"><div><small>Pelanggan</small><b>' + esc(b.customer) + '</b></div><div><small>Email</small><b>' + esc(b.email) + '</b></div><div><small>Tanggal</small><b>' + fmtDate(b.date) + '</b></div><div><small>Pembayaran</small><b>' + esc(b.pay) + '</b></div><div><small>Total</small><b>' + usd(b.amount) + '</b></div><div><small>Status</small>' + badge(b.status) + '</div></div>' +
            '<h6 class="fw-bold mb-3">Riwayat</h6><ul class="timeline">' + tl.join('') + '</ul>' +
            '<label class="form-label">Ubah status</label><select class="form-select mb-3" id="bkStatusSel">' + Object.keys(STATUS).map(function (k) { return '<option value="' + k + '"' + (k === b.status ? ' selected' : '') + '>' + STATUS[k].label + '</option>'; }).join('') + '</select>' +
            '<div class="d-flex gap-2"><button class="btn btn-primary flex-fill" id="bkSave"><i class="bi bi-check2-circle"></i> Simpan</button><button class="btn btn-light" id="bkResend"><i class="bi bi-envelope-paper"></i> Kirim ulang</button></div>';
        $('#bkSave').onclick = function () { b.status = $('#bkStatusSel').value; renderBookings(); renderRecent(); renderTodo(); bootstrap.Offcanvas.getOrCreateInstance($('#bookingCanvas')).hide(); toast('Status diperbarui', b.id + ' → ' + STATUS[b.status].label); };
        $('#bkResend').onclick = function () { toast('E-voucher dikirim ulang', 'Ke ' + b.email, 'info'); };
        bootstrap.Offcanvas.getOrCreateInstance($('#bookingCanvas')).show();
    }
    function exportBookings() {
        var rows = filteredBookings(), head = ['ID', 'Pelanggan', 'Email', 'Layanan', 'Item', 'Tanggal', 'Pembayaran', 'Jumlah (USD)', 'Status'];
        var csv = [head.join(',')].concat(rows.map(function (b) { return [b.id, b.customer, b.email, SVC[b.service].label, b.item, isoDate(b.date), b.pay, b.amount, STATUS[b.status].label].map(csvCell).join(','); })).join('\n');
        download('pemesanan-' + isoDate(new Date()).replace(/-/g, '') + '.csv', csv); toast('Ekspor selesai', rows.length + ' baris diunduh');
    }

    /* ---------------------------------------------------------- tur */
    var CATS = { 'Petualangan': ['bi-compass-fill', '#059669'], 'Budaya': ['bi-bank2', '#be123c'], 'Kota': ['bi-buildings-fill', '#2563eb'], 'Alam': ['bi-tree-fill', '#15803d'], 'Kuliner': ['bi-cup-hot-fill', '#d97706'], 'Satwa Liar': ['bi-binoculars-fill', '#c2410c'] };
    var tours = store.get('tm_cms_tours', null) || [
        { id: 't1', name: 'Ubud Temples & Rice Terraces', dest: 'Ubud, Indonesia', cat: 'Budaya', price: 45, dur: '8 Jam', status: 'published', featured: true, desc: 'Kunjungi pura bersejarah dan sawah terasering Ubud bersama pemandu lokal.' },
        { id: 't2', name: 'Mount Fuji & Hakone Day Trip', dest: 'Tokyo, Jepang', cat: 'Alam', price: 110, dur: '10 Jam', status: 'published', featured: true, desc: 'Perjalanan sehari ke kaki Gunung Fuji dengan pemandangan danau dan kereta gantung.' },
        { id: 't3', name: 'Santorini Sunset Catamaran Cruise', dest: 'Santorini, Yunani', cat: 'Petualangan', price: 95, dur: '5 Jam', status: 'published', featured: false, desc: 'Berlayar menikmati matahari terbenam di Laut Aegea lengkap dengan makan malam.' },
        { id: 't4', name: 'Desert Safari & BBQ Dinner', dest: 'Dubai, UEA', cat: 'Petualangan', price: 58, dur: '6 Jam', status: 'published', featured: false, desc: 'Dune bashing, naik unta, dan makan malam barbekyu di bawah bintang.' },
        { id: 't5', name: 'Bangkok Street Food Tuk-Tuk', dest: 'Bangkok, Thailand', cat: 'Kuliner', price: 36, dur: '3 Jam', status: 'published', featured: false, desc: 'Cicipi jajanan kaki lima terbaik Bangkok dengan tuk-tuk.' },
        { id: 't6', name: 'Serengeti Safari Game Drive', dest: 'Serengeti, Tanzania', cat: 'Satwa Liar', price: 150, dur: '8 Jam', status: 'draft', featured: false, desc: 'Melihat Big Five dari dekat bersama ranger berpengalaman.' },
        { id: 't7', name: 'Eiffel Tower Summit Access', dest: 'Paris, Prancis', cat: 'Kota', price: 58, dur: '2 Jam', status: 'published', featured: true, desc: 'Akses langsung ke puncak menara tanpa antre panjang.' },
        { id: 't8', name: 'Ha Long Bay Overnight Cruise', dest: 'Quang Ninh, Vietnam', cat: 'Alam', price: 160, dur: '2 Hari', status: 'draft', featured: false, desc: 'Menginap di atas kapal di antara ribuan pulau karst.' },
        { id: 't9', name: 'Colosseum & Roman Forum Skip-the-Line', dest: 'Roma, Italia', cat: 'Budaya', price: 52, dur: '3 Jam', status: 'published', featured: false, desc: 'Jelajahi jantung Roma kuno tanpa mengantre.' },
        { id: 't10', name: 'Northern Lights Hunt', dest: 'Reykjavik, Islandia', cat: 'Alam', price: 88, dur: '4 Jam', status: 'draft', featured: false, desc: 'Berburu aurora bersama pemandu dan cokelat panas.' }
    ];
    var tr = { q: '', f: '' };
    var saveTours = function () { store.set('tm_cms_tours', tours); };
    function renderTours() {
        var q = tr.q.trim().toLowerCase(), list = tours.filter(function (t) { return (!tr.f || t.status === tr.f) && (!q || (t.name + ' ' + t.dest).toLowerCase().indexOf(q) > -1); });
        var head = '<thead><tr><th>Tur</th><th>Kategori</th><th>Durasi</th><th>Harga</th><th>Status</th><th class="text-end">Aksi</th></tr></thead>';
        var body = list.length ? '<tbody>' + list.map(function (t) {
            var c = CATS[t.cat] || ['bi-map-fill', '#2563eb'];
            return '<tr data-id="' + t.id + '"><td><div class="t-main"><span class="thumb" style="background:linear-gradient(135deg,' + c[1] + ',' + tint(c[1], .65) + ')"><i class="bi ' + c[0] + '"></i></span><div><b>' + esc(t.name) + (t.featured ? ' <i class="bi bi-star-fill" style="color:#f59e0b;font-size:.75rem" title="Unggulan"></i>' : '') + '</b><small>' + esc(t.dest) + '</small></div></div></td>' +
                '<td>' + esc(t.cat) + '</td><td>' + esc(t.dur || '—') + '</td><td class="num">' + usd(t.price) + '</td>' +
                '<td>' + (t.status === 'published' ? '<span class="badge-s b-ok">Dipublikasi</span>' : '<span class="badge-s b-mute">Draf</span>') + '</td>' +
                '<td><div class="row-actions"><button class="icon-btn" data-act="edit" aria-label="Ubah"><i class="bi bi-pencil-fill"></i></button><button class="icon-btn danger" data-act="del" aria-label="Hapus"><i class="bi bi-trash3-fill"></i></button></div></td></tr>';
        }).join('') + '</tbody>' : '<tbody><tr><td colspan="6"><div class="empty"><i class="bi bi-map"></i>Belum ada tur yang cocok.</div></td></tr></tbody>';
        $('#tblTours').innerHTML = head + body;
        $('#trCount').innerHTML = '<span>' + list.length + ' dari ' + tours.length + ' tur ditampilkan</span>';
    }
    function openTour(t) {
        var f = $('#tourForm'); f.classList.remove('was-validated'); f.reset();
        $('#tourModalTitle').textContent = t ? 'Ubah Tur' : 'Tambah Tur';
        f.elements.id.value = t ? t.id : ''; f.elements.name.value = t ? t.name : ''; f.elements.dest.value = t ? t.dest : ''; f.elements.cat.value = t ? t.cat : 'Petualangan';
        f.elements.price.value = t ? t.price : ''; f.elements.dur.value = t ? t.dur : ''; f.elements.status.value = t ? t.status : 'published'; f.elements.desc.value = t ? t.desc : ''; f.elements.featured.checked = !!(t && t.featured);
        modal('#tourModal').show();
    }

    /* ---------------------------------------------------------- promo */
    var dayOff = function (n) { var d = new Date(); d.setDate(d.getDate() + n); return isoDate(d); };
    var promos = store.get('tm_cms_promos', null) || [
        { id: 'p1', title: 'Flash Sale Tiket Penerbangan', code: 'FLY25', pct: 25, service: 'flights', until: dayOff(5), used: 412, active: true },
        { id: 'p2', title: 'Diskon Hotel Akhir Pekan', code: 'STAY30', pct: 30, service: 'hotels', until: dayOff(20), used: 198, active: true },
        { id: 'p3', title: 'Petualangan Hemat', code: 'TOUR20', pct: 20, service: 'tours', until: dayOff(32), used: 143, active: true },
        { id: 'p4', title: 'Sewa Mobil Liburan', code: 'RIDE15', pct: 15, service: 'cars', until: dayOff(3), used: 87, active: true },
        { id: 'p5', title: 'Early Bird Visa', code: 'VISA10', pct: 10, service: 'visa', until: dayOff(45), used: 61, active: false },
        { id: 'p6', title: 'Promo Ramadan Lalu', code: 'RMDN20', pct: 20, service: 'flights', until: dayOff(-12), used: 530, active: false }
    ];
    var savePromos = function () { store.set('tm_cms_promos', promos); };
    function renderPromos() {
        var today = new Date(); today.setHours(0, 0, 0, 0);
        $('#promoGrid').innerHTML = promos.map(function (p) {
            var s = SVC[p.service] || SVC.flights, d = Math.round((new Date(p.until + 'T00:00:00') - today) / 86400000);
            var state = d < 0 ? '<span class="badge-s b-bad">Berakhir</span>' : (p.active && d <= 7 ? '<span class="badge-s b-warn">Segera berakhir</span>' : (p.active ? '<span class="badge-s b-ok">Aktif</span>' : '<span class="badge-s b-mute">Nonaktif</span>'));
            return '<div class="col-md-6 col-xl-4"><div class="promo ' + (p.active && d >= 0 ? '' : 'off') + '" data-id="' + p.id + '"><div class="d-flex justify-content-between align-items-start"><div class="promo-pct">' + p.pct + '<small>% off</small></div>' + state + '</div>' +
                '<h4>' + esc(p.title) + '</h4><button class="promo-code" data-copy="' + esc(p.code) + '" title="Salin kode"><i class="bi bi-clipboard"></i>' + esc(p.code) + '</button>' +
                '<div class="promo-meta"><span><i class="bi ' + s.icon + '" style="color:' + s.color + '"></i> ' + esc(s.label) + '</span><span>s/d ' + fmtDate(new Date(p.until + 'T00:00:00')) + '</span></div>' +
                '<div class="promo-foot"><span class="muted small">' + num(p.used) + ' kali dipakai</span><div class="d-flex align-items-center gap-2"><div class="form-check form-switch m-0"><input class="form-check-input" type="checkbox" role="switch" data-act="toggle" aria-label="Aktifkan promo"' + (p.active ? ' checked' : '') + '></div><button class="icon-btn danger" data-act="del" aria-label="Hapus" style="width:34px;height:34px"><i class="bi bi-trash3-fill"></i></button></div></div></div></div>';
        }).join('') || '<div class="col-12"><div class="card-x"><div class="empty tbl"><div class="empty"><i class="bi bi-tags"></i>Belum ada promo.</div></div></div></div>';
    }

    /* ---------------------------------------------------------- ulasan */
    var reviews = store.get('tm_cms_reviews', null) || [
        { id: 'r1', name: 'Rina Wijaya', svc: 'flights', rating: 5, title: 'Pemesanan sangat cepat', text: 'Harga tiket paling murah yang saya temukan dan proses pembayarannya mudah sekali. Pasti pesan lagi.', date: '2 jam lalu', status: 'pending' },
        { id: 'r2', name: 'Budi Santoso', svc: 'hotels', rating: 4, title: 'Hotel sesuai deskripsi', text: 'Kamar bersih dan lokasinya strategis. Sayang sarapan kurang bervariasi, tapi secara keseluruhan puas.', date: '5 jam lalu', status: 'pending' },
        { id: 'r3', name: 'Anita Putri', svc: 'tours', rating: 5, title: 'Pemandunya luar biasa', text: 'Tur Ubud sangat berkesan, pemandu ramah dan banyak cerita sejarah. Fotonya juga bagus-bagus.', date: 'kemarin', status: 'pending' },
        { id: 'r4', name: 'Dimas Pratama', svc: 'cars', rating: 5, title: 'Mobil bersih dan terawat', text: 'Proses ambil kunci cepat dan unitnya kondisi prima. Harga transparan tanpa biaya tambahan.', date: 'kemarin', status: 'approved' },
        { id: 'r5', name: 'Siti Rahma', svc: 'visa', rating: 4, title: 'Visa selesai tepat waktu', text: 'Dibantu cek dokumen dan akhirnya visa Jepang keluar sesuai estimasi. Terima kasih tim!', date: '2 hari lalu', status: 'approved' },
        { id: 'r6', name: 'Agus Hartono', svc: 'taxi', rating: 5, title: 'Jemput bandara tepat waktu', text: 'Supir menunggu di area kedatangan dengan papan nama. Perjalanan nyaman dan aman.', date: '3 hari lalu', status: 'approved' },
        { id: 'r7', name: 'Pengguna Anonim', svc: 'flights', rating: 1, title: 'Klik di sini untuk hadiah!!', text: 'Kunjungi tautan promosi pihak ketiga untuk mendapatkan hadiah gratis sekarang juga.', date: '4 hari lalu', status: 'rejected' }
    ];
    var rvFilter = 'pending';
    var saveReviews = function () { store.set('tm_cms_reviews', reviews); };
    function renderReviews() {
        ['pending', 'approved', 'rejected'].forEach(function (k) { $('#rvC' + k.charAt(0).toUpperCase() + k.slice(1)).textContent = reviews.filter(function (r) { return r.status === k; }).length; });
        var pend = reviews.filter(function (r) { return r.status === 'pending'; }).length, nb = $('#navReviewsBadge'); nb.textContent = pend; nb.dataset.zero = pend ? '0' : '1';
        var list = reviews.filter(function (r) { return r.status === rvFilter; });
        $('#reviewList').innerHTML = list.length ? list.map(function (r) {
            var s = SVC[r.svc] || SVC.flights, acts = '';
            if (r.status === 'pending') acts = '<button class="btn btn-primary btn-sm" data-act="approve"><i class="bi bi-check-lg"></i> Setujui</button><button class="btn btn-light btn-sm" data-act="reject"><i class="bi bi-x-lg"></i> Tolak</button>';
            else if (r.status === 'approved') acts = '<button class="btn btn-light btn-sm" data-act="reject"><i class="bi bi-eye-slash"></i> Sembunyikan</button>';
            else acts = '<button class="btn btn-light btn-sm" data-act="approve"><i class="bi bi-arrow-counterclockwise"></i> Setujui</button><button class="btn btn-light btn-sm text-danger" data-act="del"><i class="bi bi-trash3"></i></button>';
            return '<div class="review" data-id="' + r.id + '"><span class="avatar">' + esc(initials(r.name)) + '</span><div class="review-body"><div class="review-top"><b>' + esc(r.name) + '</b><span class="stars">' + '★'.repeat(r.rating) + '<span style="color:var(--border-strong)">' + '★'.repeat(5 - r.rating) + '</span></span><span class="badge-s b-mute" style="color:' + s.color + '"><i class="bi ' + s.icon + '"></i> ' + esc(s.label) + '</span><small class="muted">' + esc(r.date) + '</small></div><h4>' + esc(r.title) + '</h4><p>' + esc(r.text) + '</p></div><div class="review-act">' + acts + '</div></div>';
        }).join('') : '<div class="card-x"><div class="empty tbl"><div class="empty"><i class="bi bi-inbox"></i>Tidak ada ulasan pada kategori ini.</div></div></div>';
    }

    /* ---------------------------------------------------------- pengguna */
    var users = store.get('tm_cms_users', null) || [
        { id: 'u1', name: 'Admin Utama', email: 'admin@travelmeta.com', role: 'Admin', status: 'active', last: 'Sekarang' },
        { id: 'u2', name: 'Rina Wijaya', email: 'rina@travelmeta.com', role: 'Editor', status: 'active', last: '12 menit lalu' },
        { id: 'u3', name: 'Dimas Pratama', email: 'dimas@travelmeta.com', role: 'Editor', status: 'active', last: '3 jam lalu' },
        { id: 'u4', name: 'Siti Rahma', email: 'siti@travelmeta.com', role: 'Support', status: 'active', last: 'Kemarin' },
        { id: 'u5', name: 'Agus Hartono', email: 'agus@travelmeta.com', role: 'Support', status: 'suspended', last: '2 minggu lalu' },
        { id: 'u6', name: 'Maya Lestari', email: 'maya@travelmeta.com', role: 'Viewer', status: 'invited', last: 'Belum masuk' }
    ];
    var usQ = '';
    var saveUsers = function () { store.set('tm_cms_users', users); };
    var ROLE_COLORS = { Admin: 'b-bad', Editor: 'b-info', Support: 'b-warn', Viewer: 'b-mute' };
    function renderUsers() {
        var q = usQ.trim().toLowerCase(), list = users.filter(function (u) { return !q || (u.name + ' ' + u.email).toLowerCase().indexOf(q) > -1; });
        var st = { active: '<span class="badge-s b-ok">Aktif</span>', invited: '<span class="badge-s b-warn">Diundang</span>', suspended: '<span class="badge-s b-bad">Ditangguhkan</span>' };
        var head = '<thead><tr><th>Pengguna</th><th>Peran</th><th>Status</th><th>Terakhir aktif</th><th class="text-end">Aksi</th></tr></thead>';
        $('#tblUsers').innerHTML = head + (list.length ? '<tbody>' + list.map(function (u) {
            var me = u.id === 'u1';
            return '<tr data-id="' + u.id + '" style="cursor:default"><td><div class="t-main"><span class="avatar">' + esc(initials(u.name)) + '</span><div><b>' + esc(u.name) + (me ? ' <span class="badge-s b-mute" style="padding:1px 8px">Anda</span>' : '') + '</b><small>' + esc(u.email) + '</small></div></div></td>' +
                '<td><select class="form-select form-select-sm" style="width:130px" data-act="role"' + (me ? ' disabled' : '') + '>' + ['Admin', 'Editor', 'Support', 'Viewer'].map(function (r) { return '<option' + (r === u.role ? ' selected' : '') + '>' + r + '</option>'; }).join('') + '</select></td>' +
                '<td>' + st[u.status] + '</td><td class="muted">' + esc(u.last) + '</td>' +
                '<td><div class="row-actions">' + (me ? '' : '<button class="icon-btn" data-act="susp" aria-label="' + (u.status === 'suspended' ? 'Aktifkan' : 'Tangguhkan') + '" title="' + (u.status === 'suspended' ? 'Aktifkan' : 'Tangguhkan') + '"><i class="bi bi-' + (u.status === 'suspended' ? 'play-circle-fill' : 'pause-circle-fill') + '"></i></button><button class="icon-btn danger" data-act="del" aria-label="Hapus"><i class="bi bi-trash3-fill"></i></button>') + '</div></td></tr>';
        }).join('') + '</tbody>' : '<tbody><tr><td colspan="5"><div class="empty"><i class="bi bi-people"></i>Pengguna tidak ditemukan.</div></td></tr></tbody>');
    }

    /* ---------------------------------------------------------- notifikasi */
    var notifs = store.get('tm_cms_notifs', null) || [
        { ic: 'bi-receipt-cutoff', c: '#2563eb', t: 'Pemesanan baru TM-24163', s: 'Hotel Aurora Bali · $420', ago: '3 mnt', unread: true },
        { ic: 'bi-chat-heart-fill', c: '#e11d48', t: '3 ulasan menunggu moderasi', s: 'Periksa sebelum tayang', ago: '1 jam', unread: true },
        { ic: 'bi-exclamation-triangle-fill', c: '#d97706', t: 'Promo RIDE15 berakhir 3 hari lagi', s: 'Perpanjang atau nonaktifkan', ago: '3 jam', unread: true },
        { ic: 'bi-cloud-check-fill', c: '#16a34a', t: 'Sinkronisasi harga berhasil', s: 'Penerbangan & hotel diperbarui', ago: 'kemarin', unread: false }
    ];
    function renderNotifs() {
        $('#notifList').innerHTML = notifs.map(function (n) { return '<div class="dd-item ' + (n.unread ? 'unread' : '') + '"><span class="ico" style="color:' + n.c + ';background:' + tint(n.c, .13) + '"><i class="bi ' + n.ic + '"></i></span><div><b>' + esc(n.t) + '</b><small>' + esc(n.s) + ' · ' + esc(n.ago) + '</small></div></div>'; }).join('');
        $('#notifDot').hidden = !notifs.some(function (n) { return n.unread; });
    }

    /* ---------------------------------------------------------- pengaturan */
    var NOTIF_PREFS = [['Pemesanan baru', 'Kirim email setiap ada transaksi baru', true], ['Ulasan menunggu moderasi', 'Ingatkan saat ada ulasan baru', true], ['Promo hampir berakhir', 'Peringatan 3 hari sebelum promo selesai', true], ['Laporan mingguan', 'Ringkasan performa setiap Senin pagi', false], ['Peringatan keamanan', 'Login dari perangkat baru', true]];
    function renderSettings() {
        $('#swatches').innerHTML = ACCENTS.map(function (c) { return '<button type="button" class="swatch" data-color="' + c + '" style="background:' + c + '" aria-label="Warna ' + c + '"><i class="bi bi-check-lg"></i></button>'; }).join('');
        var saved = store.get('tm_cms_prefs', null) || NOTIF_PREFS.map(function (n) { return n[2]; });
        $('#notifPrefs').innerHTML = NOTIF_PREFS.map(function (n, i) { return '<div class="switch-row"><div><b>' + n[0] + '</b><small>' + n[1] + '</small></div><div class="form-check form-switch m-0"><input class="form-check-input" type="checkbox" role="switch" data-pref="' + i + '" aria-label="' + n[0] + '"' + (saved[i] ? ' checked' : '') + '></div></div>'; }).join('');
        var cur = store.getRaw('tm_cms_accent') || ACCENTS[0];
        $$('#swatches .swatch').forEach(function (s) { s.classList.toggle('active', s.dataset.color === cur); });
    }

    /* ---------------------------------------------------------- router */
    var current = 'dashboard';
    function go(name) {
        var sec = document.getElementById('view-' + name); if (!sec) { name = 'dashboard'; sec = document.getElementById('view-dashboard'); }
        $$('.view').forEach(function (v) { v.hidden = v !== sec; });
        $$('.sb-link').forEach(function (l) { l.classList.toggle('active', l.dataset.view === name); });
        $('#pageTitle').textContent = sec.dataset.title ? sec.dataset.title.replace(/&amp;/g, '&') : 'Dashboard';
        $('#pageCrumb').textContent = sec.dataset.crumb || '';
        document.title = $('#pageTitle').textContent + ' · TravelMeta CMS';
        current = name; document.getElementById('app').classList.remove('sidebar-open'); window.scrollTo(0, 0);
        if (name === 'dashboard') { if (charts.main) charts.main.resize(); if (charts.donut) charts.donut.resize(); renderTodo(); renderRecent(); }
        if (name === 'bookings') renderBookings();
    }
    function route() { go((location.hash || '#dashboard').replace('#', '')); }

    /* ---------------------------------------------------------- palet perintah */
    var COMMANDS = [
        { g: 'Halaman', t: 'Dashboard', ic: 'bi-grid-1x2-fill', run: function () { location.hash = '#dashboard'; } },
        { g: 'Halaman', t: 'Pemesanan', ic: 'bi-receipt-cutoff', run: function () { location.hash = '#bookings'; } },
        { g: 'Halaman', t: 'Tur & Atraksi', ic: 'bi-map-fill', run: function () { location.hash = '#tours'; } },
        { g: 'Halaman', t: 'Promo & Diskon', ic: 'bi-tags-fill', run: function () { location.hash = '#promos'; } },
        { g: 'Halaman', t: 'Ulasan', ic: 'bi-chat-heart-fill', run: function () { location.hash = '#reviews'; } },
        { g: 'Halaman', t: 'Pengguna', ic: 'bi-people-fill', run: function () { location.hash = '#users'; } },
        { g: 'Halaman', t: 'Pengaturan', ic: 'bi-gear-fill', run: function () { location.hash = '#settings'; } },
        { g: 'Aksi cepat', t: 'Tambah tur baru', ic: 'bi-plus-circle-fill', hint: 'Tur', run: function () { location.hash = '#tours'; setTimeout(function () { openTour(null); }, 120); } },
        { g: 'Aksi cepat', t: 'Buat promo baru', ic: 'bi-plus-circle-fill', hint: 'Promo', run: function () { location.hash = '#promos'; setTimeout(openPromo, 120); } },
        { g: 'Aksi cepat', t: 'Undang pengguna', ic: 'bi-person-plus-fill', hint: 'Pengguna', run: function () { location.hash = '#users'; setTimeout(function () { $('#userForm').reset(); $('#userForm').classList.remove('was-validated'); modal('#userModal').show(); }, 120); } },
        { g: 'Aksi cepat', t: 'Ekspor pemesanan (CSV)', ic: 'bi-filetype-csv', hint: 'Unduh', run: exportBookings },
        { g: 'Aksi cepat', t: 'Ganti tema terang/gelap', ic: 'bi-circle-half', hint: 'Tema', run: function () { setTheme(root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark'); } }
    ];
    var cmdSel = 0, cmdShown = [];
    function renderCmd() {
        var q = $('#cmdInput').value.trim().toLowerCase(); cmdShown = COMMANDS.filter(function (c) { return !q || c.t.toLowerCase().indexOf(q) > -1; });
        if (cmdSel >= cmdShown.length) cmdSel = Math.max(0, cmdShown.length - 1);
        var html = '', g = '';
        cmdShown.forEach(function (c, i) { if (c.g !== g) { g = c.g; html += '<li class="cmd-group">' + g + '</li>'; } html += '<li class="cmd-item ' + (i === cmdSel ? 'active' : '') + '" role="option" data-i="' + i + '"><i class="bi ' + c.ic + '"></i>' + esc(c.t) + (c.hint ? '<small>' + c.hint + '</small>' : '') + '</li>'; });
        $('#cmdList').innerHTML = html || '<li class="cmd-empty">Tidak ada hasil untuk "' + esc(q) + '"</li>';
        var act = $('.cmd-item.active', $('#cmdList')); if (act && act.scrollIntoView) act.scrollIntoView({ block: 'nearest' });
    }
    function runCmd(i) { var c = cmdShown[i]; if (!c) return; modal('#cmdModal').hide(); setTimeout(c.run, 160); }

    /* ---------------------------------------------------------- pengikatan event */
    function openPromo() {
        var f = $('#promoForm'); f.reset(); f.classList.remove('was-validated');
        f.elements.service.innerHTML = SERVICES.map(function (s) { return '<option value="' + s.key + '">' + s.label + '</option>'; }).join('');
        f.elements.until.value = dayOff(30); modal('#promoModal').show();
    }
    function bind() {
        // Navigasi & sidebar
        window.addEventListener('hashchange', route);
        $('#btnMenu').onclick = function () { $('#app').classList.toggle('sidebar-open'); };
        $('#sbBackdrop').onclick = function () { $('#app').classList.remove('sidebar-open'); };
        $('#btnCollapse').onclick = function () { var a = $('#app'); a.classList.toggle('collapsed'); store.raw('tm_cms_collapsed', a.classList.contains('collapsed') ? '1' : '0'); setTimeout(function () { if (charts.main) charts.main.resize(); if (charts.donut) charts.donut.resize(); }, 320); };
        $('#btnTheme').onclick = function () { setTheme(root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark'); };
        $('#btnLogout').onclick = function () { toast('Mode demo', 'Sesi tidak benar-benar keluar. Hubungkan ke sistem login Anda.', 'info'); };
        var site = $('#btnViewSite'); site.setAttribute('href', 'index.html'); site.setAttribute('target', '_blank'); site.setAttribute('rel', 'noopener');

        // Notifikasi
        $('#btnReadAll').onclick = function () { notifs.forEach(function (n) { n.unread = false; }); store.set('tm_cms_notifs', notifs); renderNotifs(); toast('Semua notifikasi ditandai dibaca', '', 'info'); };

        // Dashboard
        $$('#rangeSeg button').forEach(function (b) { b.onclick = function () { range = parseInt(b.dataset.range, 10); $$('#rangeSeg button').forEach(function (x) { x.classList.toggle('active', x === b); }); renderDashboard(); }; });
        $$('#metricSeg button').forEach(function (b) { b.onclick = function () { metric = b.dataset.metric; $$('#metricSeg button').forEach(function (x) { x.classList.toggle('active', x === b); }); renderCharts(); }; });
        $('#btnExportDash').onclick = function () {
            var csv = ['Tanggal,Pendapatan (USD),Pemesanan,Pengunjung'].concat(dash.cur.map(function (x) { return [isoDate(x.date), Math.round(x.rev), x.bk, x.vis].join(','); })).join('\n');
            download('performa-' + range + 'hari.csv', csv); toast('Ekspor selesai', range + ' hari data diunduh');
        };
        $('#tblRecent').addEventListener('click', function (e) { var tr_ = e.target.closest('tr[data-id]'); if (tr_) openBooking(tr_.dataset.id); });

        // Pemesanan
        var fill = $('#bkService'); SERVICES.forEach(function (s) { var o = document.createElement('option'); o.value = s.key; o.textContent = s.label; fill.appendChild(o); });
        $('#bkSearch').oninput = function () { bk.q = this.value; bk.page = 1; renderBookings(); };
        $('#bkStatus').onchange = function () { bk.status = this.value; bk.page = 1; renderBookings(); };
        $('#bkService').onchange = function () { bk.service = this.value; bk.page = 1; renderBookings(); };
        $('#btnExportCsv').onclick = exportBookings;
        $('#tblBookings').addEventListener('click', function (e) { var r = e.target.closest('tr[data-id]'); if (r) openBooking(r.dataset.id); });

        // Tur
        $('#btnAddTour').onclick = function () { openTour(null); };
        $('#trSearch').oninput = function () { tr.q = this.value; renderTours(); };
        $$('#trFilter button').forEach(function (b) { b.onclick = function () { tr.f = b.dataset.f; $$('#trFilter button').forEach(function (x) { x.classList.toggle('active', x === b); }); renderTours(); }; });
        $('#tblTours').addEventListener('click', function (e) {
            var btn = e.target.closest('button[data-act]'), row = e.target.closest('tr[data-id]'); if (!btn || !row) return;
            var t = tours.filter(function (x) { return x.id === row.dataset.id; })[0]; if (!t) return;
            if (btn.dataset.act === 'edit') openTour(t);
            else confirmDialog('Hapus tur ini?', '"' + t.name + '" akan dihapus dari daftar.', 'Hapus', function () { tours = tours.filter(function (x) { return x.id !== t.id; }); saveTours(); renderTours(); renderTodo(); toast('Tur dihapus', t.name, 'bad'); });
        });
        $('#tourForm').addEventListener('submit', function (e) {
            e.preventDefault(); var f = this; f.classList.add('was-validated'); if (!f.checkValidity()) return;
            var data = { name: f.elements.name.value.trim(), dest: f.elements.dest.value.trim(), cat: f.elements.cat.value, price: Math.max(1, parseFloat(f.elements.price.value) || 0), dur: f.elements.dur.value.trim(), status: f.elements.status.value, desc: f.elements.desc.value.trim(), featured: f.elements.featured.checked };
            if (f.elements.id.value) { tours = tours.map(function (t) { return t.id === f.elements.id.value ? Object.assign({}, t, data) : t; }); toast('Tur diperbarui', data.name); }
            else { data.id = uid(); tours.unshift(data); toast('Tur ditambahkan', data.name); }
            saveTours(); renderTours(); renderTodo(); modal('#tourModal').hide();
        });

        // Promo
        $('#btnAddPromo').onclick = openPromo;
        $('#promoGrid').addEventListener('click', function (e) {
            var card = e.target.closest('.promo'); if (!card) return; var p = promos.filter(function (x) { return x.id === card.dataset.id; })[0]; if (!p) return;
            var cp = e.target.closest('[data-copy]'); if (cp) { copyText(cp.dataset.copy).then(function () { toast('Kode disalin', cp.dataset.copy, 'info'); }); return; }
            var del = e.target.closest('button[data-act="del"]'); if (del) confirmDialog('Hapus promo?', 'Kode ' + p.code + ' akan dihapus permanen.', 'Hapus', function () { promos = promos.filter(function (x) { return x.id !== p.id; }); savePromos(); renderPromos(); renderTodo(); toast('Promo dihapus', p.code, 'bad'); });
        });
        $('#promoGrid').addEventListener('change', function (e) {
            var sw = e.target.closest('input[data-act="toggle"]'); if (!sw) return; var card = sw.closest('.promo'); var p = promos.filter(function (x) { return x.id === card.dataset.id; })[0]; if (!p) return;
            p.active = sw.checked; savePromos(); renderPromos(); renderTodo(); toast(p.active ? 'Promo diaktifkan' : 'Promo dinonaktifkan', p.code, p.active ? 'ok' : 'info');
        });
        $('#promoForm').addEventListener('submit', function (e) {
            e.preventDefault(); var f = this; f.classList.add('was-validated'); if (!f.checkValidity()) return;
            var code = f.elements.code.value.trim().toUpperCase().replace(/\s+/g, '');
            if (promos.some(function (p) { return p.code === code; })) { f.elements.code.setCustomValidity('Kode sudah dipakai'); f.elements.code.reportValidity(); f.elements.code.setCustomValidity(''); return; }
            promos.unshift({ id: uid(), title: f.elements.title.value.trim(), code: code, pct: Math.min(90, Math.max(1, parseInt(f.elements.pct.value, 10) || 1)), service: f.elements.service.value, until: f.elements.until.value, used: 0, active: true });
            savePromos(); renderPromos(); renderTodo(); modal('#promoModal').hide(); toast('Promo dibuat', code);
        });

        // Ulasan
        $$('#rvFilter button').forEach(function (b) { b.onclick = function () { rvFilter = b.dataset.f; $$('#rvFilter button').forEach(function (x) { x.classList.toggle('active', x === b); }); renderReviews(); }; });
        $('#reviewList').addEventListener('click', function (e) {
            var btn = e.target.closest('button[data-act]'), row = e.target.closest('.review'); if (!btn || !row) return; var r = reviews.filter(function (x) { return x.id === row.dataset.id; })[0]; if (!r) return;
            var a = btn.dataset.act;
            if (a === 'approve') { r.status = 'approved'; toast('Ulasan disetujui', 'Tampil di website', 'ok'); }
            else if (a === 'reject') { r.status = 'rejected'; toast('Ulasan ditolak', 'Tidak akan tampil di website', 'info'); }
            else if (a === 'del') { return confirmDialog('Hapus ulasan?', 'Ulasan dari ' + r.name + ' akan dihapus permanen.', 'Hapus', function () { reviews = reviews.filter(function (x) { return x.id !== r.id; }); saveReviews(); renderReviews(); renderTodo(); toast('Ulasan dihapus', '', 'bad'); }); }
            saveReviews(); renderReviews(); renderTodo();
        });

        // Pengguna
        $('#usSearch').oninput = function () { usQ = this.value; renderUsers(); };
        $('#btnAddUser').onclick = function () { $('#userForm').reset(); $('#userForm').classList.remove('was-validated'); modal('#userModal').show(); };
        $('#tblUsers').addEventListener('change', function (e) {
            var sel = e.target.closest('select[data-act="role"]'); if (!sel) return; var u = users.filter(function (x) { return x.id === sel.closest('tr').dataset.id; })[0]; if (!u) return;
            u.role = sel.value; saveUsers(); toast('Peran diperbarui', u.name + ' → ' + u.role);
        });
        $('#tblUsers').addEventListener('click', function (e) {
            var btn = e.target.closest('button[data-act]'); if (!btn) return; var u = users.filter(function (x) { return x.id === btn.closest('tr').dataset.id; })[0]; if (!u) return;
            if (btn.dataset.act === 'susp') { u.status = u.status === 'suspended' ? 'active' : 'suspended'; saveUsers(); renderUsers(); toast(u.status === 'suspended' ? 'Akun ditangguhkan' : 'Akun diaktifkan', u.name, u.status === 'suspended' ? 'info' : 'ok'); }
            else confirmDialog('Hapus pengguna?', u.name + ' tidak akan bisa masuk lagi.', 'Hapus', function () { users = users.filter(function (x) { return x.id !== u.id; }); saveUsers(); renderUsers(); toast('Pengguna dihapus', u.name, 'bad'); });
        });
        $('#userForm').addEventListener('submit', function (e) {
            e.preventDefault(); var f = this; f.classList.add('was-validated'); if (!f.checkValidity()) return;
            if (users.some(function (u) { return u.email.toLowerCase() === f.elements.email.value.trim().toLowerCase(); })) { toast('Email sudah terdaftar', f.elements.email.value, 'bad'); return; }
            users.push({ id: uid(), name: f.elements.name.value.trim(), email: f.elements.email.value.trim(), role: f.elements.role.value, status: 'invited', last: 'Belum masuk' });
            saveUsers(); renderUsers(); modal('#userModal').hide(); toast('Undangan dikirim', f.elements.email.value);
        });

        // Pengaturan
        $('#formGeneral').addEventListener('submit', function (e) { e.preventDefault(); toast('Pengaturan disimpan', 'Perubahan umum berhasil diterapkan'); });
        $('#themePick').addEventListener('click', function (e) { var b = e.target.closest('button[data-theme-set]'); if (b) setTheme(b.dataset.themeSet); });
        $('#swatches').addEventListener('click', function (e) { var b = e.target.closest('.swatch'); if (b) setAccent(b.dataset.color); });
        $('#notifPrefs').addEventListener('change', function () { store.set('tm_cms_prefs', $$('#notifPrefs input').map(function (i) { return i.checked; })); toast('Preferensi disimpan', '', 'info'); });
        $('#setApi').addEventListener('click', function (e) { var b = e.target.closest('[data-copy]'); if (b) copyText(b.dataset.copy).then(function () { toast('Disalin ke clipboard', '', 'info'); }); });

        // Konfirmasi
        $('#confirmOk').onclick = function () { var cb = confirmCb; confirmCb = null; modal('#confirmModal').hide(); if (cb) cb(); };

        // Palet perintah
        $('#btnSearch').onclick = function () { $('#cmdInput').value = ''; cmdSel = 0; renderCmd(); modal('#cmdModal').show(); };
        $('#cmdModal').addEventListener('shown.bs.modal', function () { $('#cmdInput').focus(); });
        $('#cmdInput').addEventListener('input', function () { cmdSel = 0; renderCmd(); });
        $('#cmdInput').addEventListener('keydown', function (e) {
            if (e.key === 'ArrowDown') { e.preventDefault(); cmdSel = Math.min(cmdShown.length - 1, cmdSel + 1); renderCmd(); }
            else if (e.key === 'ArrowUp') { e.preventDefault(); cmdSel = Math.max(0, cmdSel - 1); renderCmd(); }
            else if (e.key === 'Enter') { e.preventDefault(); runCmd(cmdSel); }
        });
        $('#cmdList').addEventListener('click', function (e) { var it = e.target.closest('.cmd-item'); if (it) runCmd(parseInt(it.dataset.i, 10)); });
        document.addEventListener('keydown', function (e) {
            if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); $('#btnSearch').click(); }
            if (e.key === 'Escape') $('#app').classList.remove('sidebar-open');
        });
        window.addEventListener('resize', function () { if (window.innerWidth >= 992) $('#app').classList.remove('sidebar-open'); });
    }

    /* ---------------------------------------------------------- init */
    function init() {
        var h = new Date().getHours(), sal = h < 11 ? 'pagi' : h < 15 ? 'siang' : h < 18 ? 'sore' : 'malam';
        $('#greeting').textContent = 'Selamat ' + sal + ', Admin 👋';
        $('#todayText').textContent = new Date().toLocaleDateString('id-ID', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }) + ' · Berikut ringkasan performa Anda.';
        if (store.getRaw('tm_cms_collapsed') === '1' && window.innerWidth >= 992) $('#app').classList.add('collapsed');
        renderSettings(); renderNotifs(); renderTours(); renderPromos(); renderReviews(); renderUsers(); renderBookings();
        bind();
        var accent = store.getRaw('tm_cms_accent'); if (accent) setAccent(accent);
        setTheme(root.getAttribute('data-theme') || 'light');
        renderDashboard(); firstRender = false;
        route();
    }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();