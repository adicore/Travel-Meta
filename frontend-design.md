# Frontend Design System Gojameka / TravelMeta (v2.1)

Sistem desain antislop untuk website publik Gojameka / TravelMeta (Beranda, Flights, Hotels, Car Rental, Bike, Taxi, Tours, Visa, Blog & Blog Detail).
Sumber kebenaran tunggal untuk halaman publik. Untuk panel CMS admin, gunakan `design.md` (tidak digabung).

**Lingkup v2.1:** penggantian palet warna (tanpa hijau) dan penambahan spesifikasi animasi/motion. Struktur layout, urutan section, grid, dan komponen yang sudah ada dipertahankan; tidak ada perombakan desain UI.

Stack target: Vanilla JS + Bootstrap 5.3 + Bootstrap Icons + Lazysizes + Flatpickr + Cloudflare Workers static assets.

---

## 1. Prinsip Antislop

1. **Fotografi membawa warna; UI tetap tenang.** Latar ivory hangat, teks navy, aksen biru laut untuk aksi, coral untuk promo terbatas. Warna bukan untuk background section atau ikon dekoratif.
2. **Satu keluarga sans.** Gunakan `Plus Jakarta Sans` saja (hapus `Poppins` agar tidak membebani loading dan tidak bentrok bobot).
3. **Garis 1px mengalahkan shadow.** Hapus `shadow-sm`/`shadow-lg` dekoratif pada kartu dan tombol. Kedalaman dari `border: 1px solid var(--border)` dan kontras permukaan.
4. **Radius disiplin.** 6px untuk kontrol/input/tombol kecil, 8px untuk kartu/panel, 999px hanya untuk chip filter/tag bila perlu. Jangan `rounded-4`/`rounded-5` di semua tempat.
5. **Tidak ada gradient UI, glow, glassmorphism, atau biru default Bootstrap.** Gradient overlay hero diganti scrim navy netral. Tombol `.btn-primary` di-override ke `--accent`.
6. **Ikon outline konsisten.** Bootstrap Icons 16-20px dengan warna mengikuti teks (`--ink-2`/`--ink-3`), bukan warna-warni acak (`text-info`, `text-warning`, `text-success` untuk dekorasi). Dilarang glyph generik AI: robot, stars, sparkle, magic, lightning.
7. **Tanpa emoji di UI.** Ganti emoji (mis. iklan) dengan label atau ikon outline.
8. **Copy faktual dan konsisten.** Hindari klaim berlebihan dan data/rating/ulasan/award karangan. Pertahankan istilah yang sudah dikenal (mis. "More Services", "Pick-up Location", "Daftar Isi") agar tidak memutus selector/ekspektasi pengguna.
9. **Aksesibilitas dulu.** Kontras teks AA terukur, `:focus-visible`, `aria-label` pada tombol ikon, target sentuh minimal 44px di mobile.
10. **Gerak punya alasan.** Setiap animasi lolos tujuan dan frekuensi (bagian 5). "Terlihat keren" bukan tujuan.

---

## 2. Token Warna (Palet "Ocean & Coral")

Arah palet: ivory hangat untuk kehangatan editorial, navy laut dalam untuk teks, biru laut untuk aksi utama dan tautan, coral untuk promo/diskon yang terbatas. Tidak ada hijau. Semua rasio di bawah diukur dengan rumus kontras WCAG 2.x.

### 2.1 Palet

| Token | Nilai | Pakai |
|---|---|---|
| `--bg` | `#F7F5EF` | Latar halaman publik (ivory hangat) |
| `--surface` | `#FFFFFF` | Kartu, navbar, modal, offcanvas |
| `--surface-2` | `#EFECE3` | Section alt, input, hover, chip (sand) |
| `--border` | `#E3DFD3` | Garis pemisah utama |
| `--border-strong` | `#CCC5B4` | Border input, tombol sekunder |
| `--ink` | `#0D1B2A` | Teks utama, band gelap, footer, tombol netral |
| `--ink-2` | `#3D4C5C` | Teks sekunder |
| `--ink-3` | `#586675` | Metadata, placeholder, caption |
| `--accent` | `#0E5A99` | CTA utama, tautan, state aktif, focus ring |
| `--accent-hover` | `#0A4A7D` | Hover aksen |
| `--accent-active` | `#083C65` | Active/pressed aksen |
| `--accent-soft` | `#E3EEF9` | Latar chip aktif/badge lembut |
| `--accent-2` | `#B83A26` | Highlight promo/diskon/notifikasi (hemat) |
| `--accent-2-hover` | `#A93421` | Hover highlight promo |
| `--accent-2-soft` | `#FBE7E1` | Latar badge promo |
| `--warn` | `#8A4B00` | Rating/peringatan |
| `--warn-soft` | `#FBF0DC` | Latar badge rating |
| `--info` | `#34558B` | Informasi netral |
| `--info-soft` | `#E8EEF6` | Latar info |
| `--danger` | `#B3261E` | Error/hapus |
| `--danger-soft` | `#FBEAE8` | Latar error |
| `--on-ink` | `#E6ECF1` | Teks utama di atas `--ink` |
| `--on-ink-2` | `#B9C2CC` | Tautan/teks sekunder di atas `--ink` |
| `--on-ink-3` | `#A7B1BC` | Metadata di atas `--ink` |
| `--scrim-top` | `rgba(13, 27, 42, 0.50)` | Awal scrim hero |
| `--scrim-bottom` | `rgba(13, 27, 42, 0.82)` | Akhir scrim hero |

### 2.2 Kontras terukur (WCAG 2.x)

Teks normal minimal 4.5:1, teks besar (18px+ atau 14px bold) minimal 3:1.

| Token teks | Di atas `--bg` | Di atas `--surface` | Di atas `--surface-2` |
|---|---|---|---|
| `--ink` | 15.95 | 17.39 | 14.72 |
| `--ink-2` | 8.07 | 8.80 | 7.45 |
| `--ink-3` | 5.39 | 5.88 | 4.98 |
| `--accent` | 6.55 | 7.14 | 6.04 |
| `--accent-2` | 5.25 | 5.72 | 4.84 |

Pasangan khusus:

| Pasangan | Rasio |
|---|---|
| Putih di atas `--accent` | 7.14 |
| Putih di atas `--accent-hover` | 9.18 |
| Putih di atas `--accent-active` | 11.38 |
| Putih di atas `--accent-2` | 5.72 |
| Putih di atas `--ink` | 17.39 |
| `--ink` di atas `--accent-soft` | 15.08 |
| `--accent` di atas `--accent-soft` | 6.07 |
| `--accent-2` di atas `--accent-2-soft` | 4.80 |
| `--warn` di atas `--warn-soft` | 6.02 |
| `--info` di atas `--info-soft` | 6.38 |
| `--danger` di atas `--danger-soft` | 5.61 |
| `--on-ink` di atas `--ink` | 14.61 |
| `--on-ink-2` di atas `--ink` | 9.65 |
| `--on-ink-3` di atas `--ink` | 8.00 |

### 2.3 Aturan pemakaian warna

- `--accent` hanya untuk: tombol submit/CTA utama, tautan, state aktif (nav/tab/bottom nav), focus ring, ikon aksi utama. Maksimal satu tombol terisi aksen penuh per viewport.
- `--accent-2` hanya untuk: badge promo/diskon, dot notifikasi, highlight harga promo, atau label "Deal". Jangan dipakai untuk tombol utama, navbar, link umum, atau background section. Maksimal 1-2 elemen per layar.
- Tombol netral memakai `--ink` (isi) atau `--surface` + border `--border-strong`. Hover `--surface-2`.
- `--warn`, `--info`, `--danger` hanya untuk status nyata (rating, info, error), bukan dekorasi.
- Teks di atas foto wajib memakai scrim setara `--scrim-top` ke `--scrim-bottom` atau latar `--ink`. Putih polos di atas foto terang dilarang.
- Hapus `linear-gradient` pada `.bk-hero-overlay`, CTA newsletter, tombol, dan badge. Scrim hero hanya memakai `--scrim-top`/`--scrim-bottom`.
- `.btn-primary` di-override ke `--accent` (hover `--accent-hover`, active `--accent-active`), teks putih.
- `.btn-outline-primary` di-override ke border `--border-strong` + teks `--ink`, hover `--surface-2`. Fokus/hover aksen memakai border `--accent`.
- Link memakai `--accent` atau `--ink` dengan underline saat hover/focus.
- Hapus `backdrop-filter`, glow, dan box-shadow dekoratif. Token legacy `--primary-gradient`/`--button-gradient` hanya alias sementara ke `--accent`.
- Dilarang inline style warna/shadow baru di HTML. Semua lewat token di `travelmeta-shell.css` dan override halaman.
- Pemetaan class teks Bootstrap: `.text-primary` ke `--accent`; `.text-warning` ke `--warn`; `.text-success` ke `--accent`; `.text-info` ke `--info`; `.text-muted` ke `--ink-3`; `.text-dark` ke `--ink`; `.bg-light` ke `--bg`; `.bg-white` ke `--surface`.

---

## 3. Tipografi

- **Sans:** `Plus Jakarta Sans` (Google Fonts), fallback `-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif`.
- **Mono:** `ui-monospace, "SF Mono", Menlo, Consolas, monospace` untuk kode booking, ID, jam/tanggal pada search widget/tiket.
- Hapus import `Poppins` dari `<head>` untuk performa.

| Peran | Ukuran | Bobot | Line-height |
|---|---|---|---|
| H1 Hero | 36-48px (mobile 28-32px) | 700 | 1.15 |
| H1 Artikel Blog | 28-36px | 700 | 1.2 |
| H2 Section | 26-32px | 700 | 1.2 |
| H3 Sub-section | 20-22px | 600 | 1.3 |
| Body | 15-16px | 400 | 1.65 |
| Card title | 16-18px | 600 | 1.35 |
| Label kecil/metadata | 12-13px | 500 | 1.4 |
| Tombol | 14-15px | 600 | 1 |

Aturan:

- `font-variant-numeric: tabular-nums` untuk harga, durasi, rating, tanggal/jam, angka statistik.
- Jangan pakai `display-4`/`display-5` Bootstrap mentah tanpa override ukuran mobile.
- Judul tidak memakai gradient text, filter hover, atau `text-shadow`.

---

## 4. Spacing, Radius, Elevasi

- Skala: 4, 8, 12, 16, 20, 24, 32, 48, 64.
- Section padding vertikal: 64px desktop, 40px mobile.
- Container: max-width 1200-1280px.
- Radius: 6px kontrol, 8px kartu/panel, 999px chip/toggle pill.
- Elevasi: **nol box-shadow dekoratif**. Header sticky cukup `border-bottom: 1px solid var(--border)`. Modal/dropdown cukup border 1px + backdrop `rgba(13, 27, 42, 0.55)`.
- Z-index: header 1030, dropdown 1020, back-to-top 1035, offcanvas 1045, modal 1055.

---

## 5. Motion & Animasi (MOTION 2)

Bagian ini bersifat aditif: mengatur transisi dan animasi pada elemen yang sudah ada tanpa mengubah layout, urutan section, atau struktur komponen.

### 5.1 Prinsip

- Setiap animasi punya satu tujuan: **feedback**, **state indication**, **spatial consistency**, **preventing a jarring change**, **explanation**, atau **delight** (hanya untuk momen langka).
- Frekuensi: aksi keyboard berulang tidak dianimasikan. Hover/press 120-180ms. Modal/offcanvas 240-320ms. Reveal maksimal 560ms.
- Hanya menganimasikan `transform` dan `opacity` (plus `color`, `background-color`, `border-color`, `clip-path`, dan grid rows untuk accordion/toggle). Jangan animasikan `width`, `height`, `top`, `left`, `box-shadow`, atau `filter: blur`.
- Dilarang: `transition: all`, `ease-in`, `scale(0)`, bounce/spring berlebih pada UI fungsional, loop abadi (kecuali indikator loading sungguhan), gerakan lebih dari 5 detik tanpa tombol pause, parallax, animasi pada data yang sedang dibaca.
- Hover motion hanya di `@media (hover: hover) and (pointer: fine)`. Di perangkat sentuh, state hover tidak boleh memicu geser/zoom.
- Keluar lebih cepat dari masuk (enter 240ms, exit 180ms).
- Interaksi yang bisa dibalik cepat (toggle, tab, dropdown) wajib memakai CSS transition, bukan keyframes.
- Konten tidak boleh bergantung pada JS untuk terlihat. Kelas animasi masuk hanya aktif setelah `document.documentElement.classList.add('js')`.

### 5.2 Token motion

```css
:root {
  --ease-out: cubic-bezier(0.23, 1, 0.32, 1);
  --ease-in-out: cubic-bezier(0.77, 0, 0.175, 1);
  --ease-drawer: cubic-bezier(0.32, 0.72, 0, 1);

  --dur-1: 120ms;       /* press feedback */
  --dur-2: 180ms;       /* hover, warna, dropdown, tab, field */
  --dur-3: 240ms;       /* modal, panel, field expand, header shrink */
  --dur-4: 320ms;       /* offcanvas/drawer */
  --dur-reveal: 560ms;  /* hero entrance dan scroll reveal sekali */

  --reveal-y: 16px;
  --press-scale: 0.985;
}
```

Keyframes yang diizinkan (didefinisikan sekali di CSS global):

```css
@keyframes tm-rise {
  from { opacity: 0; transform: translateY(14px); }
  to { opacity: 1; transform: translateY(0); }
}
@keyframes tm-panel-in {
  from { opacity: 0; transform: translateY(6px); }
  to { opacity: 1; transform: translateY(0); }
}
@keyframes tm-fade-in {
  from { opacity: 0; }
  to { opacity: 1; }
}
@keyframes tm-skeleton {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.55; }
}
```

### 5.3 Tabel motion per komponen

| Komponen | Motion | Durasi / easing | Tujuan |
|---|---|---|---|
| Tombol press (`:active`) | `transform: scale(0.985)` | `transform var(--dur-1) var(--ease-out)` | Feedback |
| Tombol/link hover | perubahan warna background, border, teks | `var(--dur-2) ease` | Feedback |
| Kartu hover (desktop, `hover:hover` + `pointer:fine`) | border ke `--border-strong`; gambar `scale(1.03)`; kartu tidak naik | border `var(--dur-2) ease`; gambar `400ms var(--ease-out)` | Feedback |
| Header saat scroll | tinggi 72px ke 60px, border-bottom menguat | `var(--dur-3) var(--ease-out)` | State indication |
| Dropdown `More Services` | fade + `scale(0.97)` ke 1 + `translateY(-4px)` ke 0, origin di trigger | `var(--dur-2) var(--ease-out)` | Spatial consistency |
| Offcanvas mobile | slide dari kanan; tutup lebih cepat | buka `var(--dur-4) var(--ease-drawer)`; tutup `var(--dur-3) var(--ease-out)` | Spatial consistency |
| Modal regional | fade + `scale(0.98)` ke 1; backdrop fade | buka `var(--dur-3) var(--ease-out)`; tutup `var(--dur-2) var(--ease-out)` | Spatial consistency |
| Tab search | panel baru fade + 6px naik; indikator aktif geser | panel `var(--dur-2) var(--ease-out)`; indikator `var(--dur-3) var(--ease-out)` | State indication |
| Field `.search-box-item` | border-color dan outline | `var(--dur-2) ease` | Feedback |
| Toggle drop-off / accordion | baris `grid-template-rows: 0fr` ke `1fr` + opacity | `var(--dur-3) var(--ease-out)` | State indication |
| Hero entrance (sekali) | teks hero dan search card naik 14px + fade, jeda 60-80ms | `var(--dur-reveal) var(--ease-out)`, delay `0 / 70 / 140 / 200 / 280ms` | Preventing jarring change |
| Scroll reveal | hanya header section dan baris pertama grid; `translateY(16px)` + opacity; stagger 60ms maks 5 item | `var(--dur-reveal) var(--ease-out)` sekali, lalu unobserve | Preventing jarring change |
| Carousel ulasan | track `translateX` mengikuti drag; snap saat dilepas | `360ms var(--ease-out)` | State indication |
| Gambar lazy | opacity 0 ke 1, tanpa blur/scale | `300ms ease` | Preventing jarring change |
| Newsletter submit | pesan inline fade + 4px naik; tombol spinner hanya selama request | `var(--dur-2) var(--ease-out)` | Feedback |
| Back to top | fade + 8px naik; klik scroll halus hanya tanpa reduced motion | `var(--dur-2) ease` | Feedback |
| Loading data nyata | blok `--surface-2` dengan opacity pulse | `1.4s ease-in-out infinite` hanya selama fetch | State indication |

Catatan komponen:

- **Header**: jangan memakai animasi background atau box-shadow saat scroll. Perubahan tinggi dan border saja.
- **Navbar link**: underline 2px `--accent` tumbuh dari kiri (`scaleX`) 180ms pada link aktif/hover desktop.
- **Bottom nav mobile**: indikator atas 2px `--accent` pindah dengan `transform` 180ms. Label dan ikon aktif berubah warna 180ms.
- **Skeleton/shimmer**: hanya tampil saat fetch sungguhan; jangan memakai `.image-shimmer-effect` sebagai dekorasi pada gambar yang sudah ada.
- **Carousel**: manual dengan tombol prev/next dan dots. Jika autoplay tetap dipakai, wajib ada tombol pause/play terlihat, berhenti setelah interaksi pertama, dan mati total pada `prefers-reduced-motion: reduce`.
- **Modal, dropdown, offcanvas**: sudah ada di Bootstrap; cukup samakan durasi/easing ke token di atas, jangan menambah library animasi.

### 5.4 Choreography hero

- Timeline dimulai setelah CSS dan font siap, tidak menunggu semua gambar di bawah lipatan.
- 0ms: teks hero pertama; 70ms: H1; 140ms: subjudul; 200ms: poin keunggulan; 280ms: search card. Semua `tm-rise` 560ms `var(--ease-out)`, `animation-fill-mode: both`.
- Search card dan field langsung bisa diklik sejak frame pertama. Animasi tidak boleh menunda interaksi atau memblokir submit.
- Slide hero pertama wajib `<img>` nyata di HTML, `fetchpriority="high"`, `decoding="async"`, tanpa `loading="lazy"`; slide kedua boleh lazy. Crossfade manual 500ms `ease` saat user menekan kontrol/dot.
- Entrance hero hanya berjalan sekali per load halaman, tidak diputar ulang saat scroll balik.
- Pada `prefers-reduced-motion: reduce`, semua elemen hero tampil langsung tanpa translasi.

### 5.5 Reduced motion

```css
@media (prefers-reduced-motion: reduce) {
  html { scroll-behavior: auto; }
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
  .reveal, .scroll-reveal { opacity: 1 !important; transform: none !important; }
  .hero-copy > *, .search-card { animation: none !important; }
}
```

- Umpan balik warna dan opacity tetap ada. Gerakan posisi, reveal, autoplay, dan loop dekoratif dimatikan.
- JS yang menggerakkan posisi (back-to-top rAF, drag carousel, scroll halus) wajib mengecek `window.matchMedia('(prefers-reduced-motion: reduce)').matches` dan langsung lompat ke tujuan tanpa animasi.
- Saat mode berubah di tengah sesi, listener `matchMedia` menghentikan animasi yang sedang berjalan.

### 5.6 Aturan JS motion

- Scroll reveal memakai IntersectionObserver yang sudah ada (`main.js`), `unobserve` setelah terlihat, dan kelas awal hanya berlaku bila `html.js` aktif. Tanpa JS, konten tetap terlihat.
- Scroll listener (header) memakai `{ passive: true }` dan rAF throttle; tidak ada loop permanen.
- Jangan menambah library animasi baru. Semua motion cukup dengan CSS transition/animation, IntersectionObserver, dan rAF yang sudah ada.
- `will-change` hanya boleh dipakai sementara menjelang animasi dan dilepas setelah selesai. Jangan pasang `will-change` permanen di banyak elemen.
- Jangan memakai `setInterval` untuk animasi visual.

---

## 6. Header, Topbar, Navbar, Offcanvas, Bottom Nav

### Topbar desktop

- Latar `--surface`, border-bottom 1px `--border`, teks kecil 12.5-13px `--ink-3`/`--ink-2`.
- Rating trust: bintang `--warn` + teks `--ink` bold, tampilkan hanya jika angkanya nyata dan bersumber.
- Tombol regional (Language dan Currency): tombol sekunder netral (border 1px `--border-strong`, radius 6px, latar `--surface`, ikon outline `bi-globe`, teks `--ink-2`), hover `--surface-2` 180ms. Hapus `text-info`/`text-warning` dekoratif.
- Cart/Profile: ikon outline `--ink-2`, target minimal 44px. Hanya tampil jika halaman tujuannya ada.

### Navbar utama

- Latar `--surface`, tinggi 64-72px, `position: sticky; top: 0; z-index: 1030`, border-bottom 1px `--border`. Saat scroll tinggi menjadi 60px dengan transisi 240ms.
- Brand: logo box 32x32 radius 6px latar `--ink` atau `--accent`, ikon putih; nama `TravelMeta` 18px/700 `--ink`.
- Link nav: 14.5px/500 `--ink-2`; hover/aktif `--ink` + underline 2px `--accent` yang tumbuh 180ms. Tanpa tautan `#`.
- Dropdown `More Services`: latar `--surface`, border 1px `--border`, radius 8px, item padding 10px 12px, hover `--surface-2`, ikon outline `--ink-3` (bukan biru). Motion dropdown 180ms `var(--ease-out)`.
- CTA kanan: WhatsApp sebagai satu-satunya tombol aksen penuh (`--accent`, radius 6px, bukan `rounded-pill`). Tombol lain sekunder. `Plan with AI` hanya tampil jika fiturnya benar-benar ada.

### Mobile offcanvas & header

- Tombol hamburger 44x44 radius 6px, border 1px `--border-strong`, latar `--surface`, ikon 3 garis `--ink`, hover `--surface-2`. Saat terbuka ikon berubah ke close 120ms.
- Offcanvas: latar `--surface`, border kiri 1px `--border`, header border-bottom 1px, tanpa shadow tebal. Slide buka 320ms `--ease-drawer`, tutup 240ms, backdrop fade. `Escape` menutup dan fokus kembali ke tombol hamburger.
- Bottom bar info mobile: hapus shadow-lg dekoratif; pakai `--surface` + border-top 1px.

### Mobile bottom navigation

- Latar `--surface`, border-top 1px `--border`, tinggi 60-64px, `padding-bottom: env(safe-area-inset-bottom)`.
- Item ikon outline 20px + label 11px `--ink-3`; item aktif `--accent` + latar `--accent-soft` halus atau indikator atas 2px `--accent` (pilih salah satu, jangan keduanya).
- Indikator pindah dengan transform 180ms.

---

## 7. Hero & Search Widget (Car/Bike/Flights/Hotels)

- Hero min-height 520-640px desktop, 420-520px mobile. Layout dan isi hero yang ada dipertahankan.
- Background foto destinasi + scrim `--scrim-top` ke `--scrim-bottom` (bukan gradient biru). Slide pertama `<img>` nyata, `fetchpriority="high"`, `width`/`height` atau `aspect-ratio`.
- Teks hero putih/`--on-ink`, kolom kiri max 520px; badge kecil transparan/border tipis putih 40% (tanpa pill gradient).
- List poin keunggulan: ikon outline 16px putih/`--accent-soft`, teks 14-15px putih transparan 90%, jarak 10px, tanpa kotak glow.
- **Search card** di kanan:
  - Panel `--surface`, border 1px `--border`, radius 8px, padding 20-24px, **tanpa shadow-lg**.
  - Tab layanan: tinggi 44px, scroll horizontal tanpa scrollbar terlihat di mobile. Aktif: teks `--ink` + indikator garis 2px `--accent` (indikator bergeser 240ms). Nonaktif: `--ink-2`. Hover desktop: `--surface-2`. Panel tab fade + 6px naik 180ms.
  - Toggle "Drop bike off at different location" pakai form-switch standar (`accent-color: var(--accent)`), label 13px `--ink-2`. Buka/tutup field memakai transisi grid rows 240ms.
  - `.search-box-item`: latar `--surface`, border 1px `--border-strong`, radius 6px, padding 10px 12px; label kecil 11.5-12px `--ink-3` + ikon outline `--ink-3` (bukan biru); input `font-weight: 600; color: var(--ink); font-size: 14px`; placeholder `--ink-3`. Label selalu terlihat, bukan placeholder-only.
  - Focus-within pada `.search-box-item`: border `--accent` + `outline: 2px solid var(--accent); outline-offset: 1px`. Jangan hilangkan focus.
  - Grid: lokasi pick-up/drop-off sesuai toggle; tanggal/waktu 2x2 grid; jarak 8-10px.
  - Tombol submit: latar `--accent`, hover `--accent-hover`, active `--accent-active` + `scale(0.985)`, teks putih, radius 6px, tinggi 44-48px, lebar penuh mobile, tanpa `rounded-pill` dan tanpa shadow.
  - State validasi inline di bawah form, `role="status"`/`aria-live="polite"`.
- Motion hero mengikuti timeline 5.4.

---

## 8. Kartu Fitur, Statistik, Carousel Ulasan, App CTA, Tips, Newsletter

- **Perk cards** (Helm Gratis, dll.): latar `--surface`, border 1px `--border`, radius 8px, padding 20px; ikon outline 20px `--accent` di kotak `--accent-soft` 36x36 radius 6px; judul 16px/600 `--ink`; teks 14px `--ink-2`. Hover desktop hanya border ke `--border-strong` 180ms, tanpa naik.
- **About/Stats**: editorial 2 kolom; angka statistik 24-28px/700 tabular; label 12-13px `--ink-3`; CTA tombol sekunder/primer. Statistik tanpa sumber tidak ditampilkan.
- **Reviews carousel** (`.vanilla-carousel` / `.vc-*`):
  - Kartu ulasan `--surface`, border 1px `--border`, radius 8px, padding 20px, tinggi seragam.
  - Bintang `--warn` 14-16px, teks `--ink-2` 14px, avatar 40px, nama 14px/600.
  - Tombol prev/next 44x44 latar `--surface` border 1px `--border-strong`, hover `--surface-2`, ikon outline `--ink`.
  - Dots: titik 8px, aktif melebar jadi 20px dengan `--accent`, transisi 180ms. Track snap 360ms `--ease-out`.
  - Jangan mengubah struktur `.vc-track`, `.vc-item`, `.vc-nav`, `.vc-dots` karena dipakai JS carousel vanilla.
  - Ulasan hanya dari pelanggan nyata dengan izin; jika belum ada, kosongkan atau sembunyikan section.
- **App download**: panel `--surface` atau `--surface-2` border 1px `--border`, radius 8px; badge store tetap gambar; jangan shadow-lg dekoratif. Reveal ringan saat masuk viewport.
- **Tips/Blog cards**: gambar rasio 16:10 radius 8px atas, chip kategori netral `--surface-2`/`--ink-2`; judul 17-18px/600; ringkasan 14px `--ink-2`; link `--accent`. Hover desktop: zoom gambar 1.03 400ms.
- **Newsletter**: panel `--surface` atau `--accent-soft` netral border 1px `--border` (hapus `var(--primary-gradient)`); input + tombol submit `--accent`, radius 6px. Feedback submit inline 180ms.

---

## 9. Blog Detail (`blog-detail.html`)

- Layout 2 kolom: artikel `col-lg-8`, sidebar sticky `col-lg-4` (sticky top 90px desktop).
- Artikel wrapper `--surface`, border 1px `--border`, radius 8px, padding 24-40px.
- Badge kategori: `--accent-soft` + teks `--accent`, radius 5px (bukan biru default). Badge promo boleh `--accent-2-soft` + `--accent-2`.
- Meta author/tanggal: avatar 40px, nama 14px/600, sub 12.5px `--ink-3`, ikon outline.
- Tombol share atas/bawah: tombol sekunder/ghost netral border 1px `--border-strong`, ikon outline; tanpa warna brand sosial neon (hapus `btn-outline-info/success` default Bootstrap).
- Gambar utama: radius 8px, border 1px `--border`, caption 12px `--ink-3`, `width`/`height` di HTML.
- `.toc-box`: latar `--surface-2`, border 1px `--border`, border-left 2px `--accent`, radius 6px, padding 16-20px; tautan 14px `--ink-2`, hover `--accent`.
- `.article-content`: paragraf 15.5-16px, line-height 1.75, `--ink-2`; H3 20px/600 `--ink`. Link dalam artikel `--accent` bergaris bawah.
- Ad slot (banner dan sidebar): kotak `--surface-2` border 1px dashed `--border-strong`, radius 6px, label "Advertisement" 11px uppercase `--ink-3` tanpa emoji.
- Komentar: form `--surface-2` border 1px `--border`, input standar; list komentar kartu `--surface` border 1px `--border`, radius 6px.
- Sidebar widget (Terbaru, Terpopuler, Kategori, Sosmed): panel `--surface` border 1px `--border`, radius 8px, padding 16-20px; judul 14-15px/600 dengan border-bottom 1px `--border`; angka peringkat 01/02/03 mono `--ink-3`.

---

## 10. Modal Regional Settings

- Backdrop `rgba(13, 27, 42, 0.55)`, fade 200ms.
- `.modal-content`: `--surface`, border 1px `--border`, radius 8px, tanpa `shadow-lg`. Masuk fade + `scale(0.98)` ke 1 240ms; tutup 180ms.
- Tab pill Mata Uang / Bahasa: latar `--surface-2`, border 1px `--border`, radius 999px/6px, tombol aktif latar `--ink` teks putih (bukan biru default); ikon outline netral. Indikator pindah 180ms.
- Opsi mata uang/bahasa: grid tombol `--surface` border 1px `--border-strong` radius 6px, teks 13px/500 `--ink-2`; hover `--surface-2`; aktif border `--accent` + latar `--accent-soft` + teks `--accent`.
- Tombol "Terapkan Pengaturan": latar `--accent`, teks putih, radius 6px, tanpa `rounded-pill` berlebihan dan tanpa shadow. Press `scale(0.985)`.
- Fokus masuk ke modal saat buka, `Escape` menutup, fokus kembali ke pemicu.
- Pertahankan id `regionalSettingsModal`, `deskLangText`, `deskCurrText`, `mobLangText`, `mobCurrText`, class `currency-option`, `lang-option`, serta sinkronisasi `localStorage`.

---

## 11. Footer

- Latar gelap `--ink` (`#0D1B2A`), teks utama `--on-ink`, subteks `--on-ink-3`, tautan `--on-ink-2`, border-top `rgba(255, 255, 255, 0.10)`.
- Judul kolom 14px/600 `--on-ink`; tautan 13.5px `--on-ink-2` (kontras 9.65:1), hover `#FFFFFF` 180ms.
- Kotak pembayaran: latar `--surface`, teks `--ink`, border 1px `--border`, radius 8px (hapus `shadow-lg`), ikon outline netral.
- Sosial button: 44x44, border 1px `rgba(255, 255, 255, 0.2)`, ikon outline `--on-ink`. Hover background `rgba(255, 255, 255, 0.08)` 180ms.
- Hapus `shadow-lg` pada badge award dan kotak payment. Award tanpa bukti dihapus.
- Hanya kelompok tautan yang halaman tujuannya benar-benar ada. Tautan `#` dihapus.

---

## 12. Aksesibilitas & Responsif

- `:focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; }`; di atas latar gelap `outline-color: var(--accent-soft)`.
- Semua tombol ikon memiliki `aria-label`; ikon dekoratif `aria-hidden="true"`; setiap gambar punya `alt`.
- Target sentuh minimal 44px di mobile, termasuk tombol ikon, item bottom nav, dan prev/next carousel.
- Keyboard: tab order logis, skip link "Lewati ke konten", tab search bisa panah kiri/kanan/Home/End, `Escape` menutup modal/dropdown/offcanvas dan mengembalikan fokus.
- Breakpoint Bootstrap: ≤991.98px (mobile nav/offcanvas), ≤767.98px (stack kolom, hero search penuh). Uji juga 360px, 768px, 1280px.
- Tidak ada horizontal overflow di 360px. Tidak memakai `user-scalable=no`.
- Satu `<h1>` per halaman; landmark `header`, `nav`, `main`, `footer`; `<html lang>` dan `<title>` unik.
- Motion dan reduced motion mengikuti bagian 5.5.

---

## 13. Performa

- Hero: `<img>` nyata di HTML, `fetchpriority="high"`, `decoding="async"`, `width`/`height` atau `aspect-ratio`, tanpa `loading="lazy"`. Jangan memakai `src` data gif + `data-src` untuk gambar hero/layar pertama.
- Gambar di bawah lipatan: `loading="lazy"` + `decoding="async"` + dimensi untuk mencegah layout shift. Transisi lazy hanya opacity 300ms, tanpa blur.
- Script lokal memakai `defer`; tidak ada script pihak ketiga blocking di `<head>`. Font memakai `display=swap` + preconnect.
- Animasi hanya `transform`/`opacity`; tanpa `backdrop-filter`; tanpa blur besar; `will-change` sementara.
- Jangan melaporkan skor Lighthouse/CWV tanpa pengukuran nyata.

---

## 14. Larangan Keras (Anti-pattern)

- Dilarang `shadow-sm`/`shadow-lg`/`box-shadow` dekoratif pada kartu, tombol, badge, navbar, footer.
- Dilarang gradient UI biru/ungu, glow, glassmorphism/`backdrop-filter`, radial orb, neon. Scrim hero navy netral adalah satu-satunya gradient.
- Dilarang `rounded-4`/`rounded-5`/`rounded-pill` di semua elemen tanpa disiplin. Pill hanya chip/toggle.
- Dilarang warna ikon dekoratif acak (`text-primary`, `text-info`, `text-success`, `text-warning`, `text-danger`) untuk hal non-status.
- Dilarang emoji di UI.
- Dilarang dua font sans berbeda (`Poppins` + `Plus Jakarta Sans`) atau bobot 800+.
- Dilarang `transition: all`, `ease-in`, `scale(0)`, bounce/spring berlebih, animasi loop abadi, autoplay tanpa pause, hover motion tanpa media query hover, animasi tanpa fallback reduced motion.
- Dilarang `.scroll-reveal`/`.reveal` yang menyembunyikan konten tanpa fallback JS.
- Dilarang data, rating, ulasan, award karangan atau tautan mati `href="#"`.
- Dilarang inline style warna/shadow baru; gunakan token di `travelmeta-shell.css`/CSS halaman.
- Dilarang mengubah atribut fungsional atau class yang dipakai JS (`lazyload`, `lazy-effect`, `data-src`, `flatpickr-*`, `autocomplete-input`, `vc-*`, `scroll-reveal`, `image-shimmer-effect`, `data-bs-*`, `id` form/modal).

---

## 15. Migration Rules

**DO**

- Ganti token & override Bootstrap di `travelmeta-shell.css`/CSS global terlebih dahulu, lalu sesuaikan komponen per halaman.
- Ganti class visual per section; pertahankan semua `id`, `name`, `action`, `method`, `data-bs-*`, `data-src`, `lazyload`, `flatpickr`, `vc-*`, `scroll-reveal`, `autocomplete-input`, dan handler JS.
- Pertahankan gambar/URL yang ada; jangan ubah sumber gambar atau teks legal/kontak tanpa instruksi.
- Pertahankan layout, urutan section, dan grid yang ada; perubahan dibatasi pada warna dan motion.
- Uji ulang tiap batch: modal regional & localStorage, offcanvas mobile, dropdown More Services, toggle drop-off (`diffLocationToggle`), date/time picker, carousel ulasan, back-to-top, mobile bottom nav, form newsletter, komentar, keyboard, reduced motion.
- Satu sesi satu batch halaman (jangan 21 halaman sekaligus).

**DON'T**

- Jangan menghapus atau mengganti `<script src="...lazysizes...">`, Bootstrap bundle, `main.js`, `bike.js`, atau flatpickr init tanpa alasan.
- Jangan mengubah struktur `.vc-track`/`.vc-item` yang dibutuhkan carousel.
- Jangan mengubah `form action="/search-bike"` atau `id="bikeRentalSearch"`.
- Jangan menyalin CSS admin panel (`sidebar`, `table` admin) ke halaman publik.
- Jangan menyalin dokumen ini ke `src/` atau output publik.

**Definition of Done per batch**

- [ ] Semua pasangan teks memenuhi kontras AA (diukur dengan rumus WCAG, bukan dikira).
- [ ] Tidak ada horizontal overflow di 360px, 768px, 1280px.
- [ ] Semua kontrol terjangkau keyboard; focus-visible terlihat; Escape menutup modal/dropdown/offcanvas.
- [ ] `prefers-reduced-motion: reduce`: tidak ada gerakan posisi, konten tetap terlihat.
- [ ] `prefers-reduced-motion: no-preference`: hero entrance, reveal, hover gambar, dan transisi state berjalan sesuai tabel 5.3.
- [ ] Hero `<img>` nyata dengan `fetchpriority="high"`, bukan lazy; tidak ada CLS dari gambar.
- [ ] Semua `id`, `name`, `action`, class fungsional JS tidak berubah.
- [ ] Layout, urutan section, dan grid tidak berubah dari sebelumnya.
- [ ] Dicek di browser lokal (desktop, mobile, keyboard, reduced motion, slow-motion DevTools) sebelum commit.

---

## 16. Tabel Alasan Keputusan

| Keputusan | Alasan satu baris |
|---|---|
| Ivory `#F7F5EF` + navy `#0D1B2A` | Hangat untuk konten travel namun teks navy tetap tegas dan kontras 17.39:1 di atas putih. |
| Biru laut `#0E5A99` sebagai `--accent` | Menggantikan hijau, terasa laut dan terpercaya, kontras 7.14:1 di atas putih untuk tombol dan tautan. |
| Coral `#B83A26` sebagai `--accent-2` | Memberi energi promo dan diskon tanpa mengambil alih peran aksi utama; kontras 5.72:1 di atas putih. |
| `--ink-3 #586675` | Naik dari #7C7C84 agar metadata lolos AA di semua permukaan (4.98-5.88:1). |
| `--warn #8A4B00` di `--warn-soft #FBF0DC` | Rating terbaca jelas dengan kontras 6.02:1. |
| Struktur layout dipertahankan | Pengguna hanya meminta perubahan warna dan penambahan motion; tidak ada perombakan UI. |
| Motion 120-560ms dengan ease-out | Responsif untuk UI, cukup dramatis untuk reveal, dan interaksi umum tetap di bawah 300ms. |
| Tanpa shadow | Elevasi dari border dan kontras permukaan, konsisten dengan prinsip antislop. |
| Light-first | Konten foto, harga, dan peta lebih terbaca di latar terang; dark mode ditunda sampai token dan pengujiannya siap. |
