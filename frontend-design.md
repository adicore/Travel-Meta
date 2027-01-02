# Frontend Design System Gojameka / TravelMeta (v2.2)

Sistem desain antislop untuk website publik Gojameka / TravelMeta (Beranda, Flights, Hotels, Car Rental, Bike, Taxi, Tours, Visa, Blog & Blog Detail).
Sumber kebenaran tunggal untuk halaman publik. Untuk panel CMS admin, gunakan `design.md` (tidak digabung).

**Lingkup v2.2:** palet hangat cerah (oranye + amber + rose, tanpa hijau) dan spesifikasi animasi/motion yang lebih hidup. Struktur layout, urutan section, grid, dan komponen yang sudah ada dipertahankan; tidak ada perombakan desain UI.

Stack target: Vanilla JS + Bootstrap 5.3 + Bootstrap Icons + Lazysizes + Flatpickr + Cloudflare Workers static assets.

---

## 1. Prinsip Antislop

1. **Hangat dan hidup, tetap terkendali.** Latar krem hangat, teks charcoal, oranye cerah untuk aksi utama, amber untuk gradien hangat, rose untuk promo. Warna membawa energi; foto tetap jadi fokus.
2. **Satu keluarga sans.** Gunakan `Plus Jakarta Sans` saja (hapus `Poppins` agar tidak membebani loading dan tidak bentrok bobot).
3. **Garis dan bayangan hangat.** Border 1px untuk pemisah; bayangan hangat lembut hanya untuk kartu yang di-hover, search card, header saat scroll, dan tombol utama. Jangan `shadow-lg` di semua elemen.
4. **Radius disiplin.** 6px untuk kontrol/input/tombol kecil, 8px untuk kartu/panel, 999px hanya untuk chip filter/tag bila perlu. Jangan `rounded-4`/`rounded-5` di semua tempat.
5. **Gradien sebagai aksen, bukan latar.** `--accent-gradient` hanya untuk tombol CTA utama, brand mark, badge promo, garis aksen tipis, dan highlight statistik. Dilarang gradien biru/ungu, glow, glassmorphism, atau biru default Bootstrap.
6. **Ikon outline konsisten.** Bootstrap Icons 16-20px dengan warna mengikuti teks (`--ink-2`/`--ink-3`), atau `--accent-ink` untuk aksi. Bukan warna-warni acak (`text-info`, `text-warning`, `text-success` untuk dekorasi). Dilarang glyph generik AI: robot, stars, sparkle, magic, lightning.
7. **Tanpa emoji di UI.** Ganti emoji (mis. iklan) dengan label atau ikon outline.
8. **Copy faktual dan konsisten.** Hindari klaim berlebihan dan data/rating/ulasan/award karangan. Pertahankan istilah yang sudah dikenal (mis. "More Services", "Pick-up Location", "Daftar Isi") agar tidak memutus selector/ekspektasi pengguna.
9. **Aksesibilitas dulu.** Kontras teks AA terukur, `:focus-visible`, `aria-label` pada tombol ikon, target sentuh minimal 44px di mobile.
10. **Gerak punya alasan.** Setiap animasi lolos tujuan dan frekuensi (bagian 5). Motion boleh terasa hidup, tetapi tidak mengganggu, tidak berulang tanpa henti, dan selalu punya fallback reduced motion.

---

## 2. Token Warna (Palet "Warm Sunset")

Arah palet: krem hangat sebagai kanvas, charcoal hangat sebagai teks, oranye cerah sebagai warna aksi utama, amber untuk gradien hangat, rose untuk promo terbatas. Tidak ada hijau. Semua rasio di bawah diukur dengan rumus kontras WCAG 2.x.

### 2.1 Palet

| Token | Nilai | Pakai |
|---|---|---|
| `--bg` | `#FFF8F0` | Latar halaman publik (krem hangat) |
| `--surface` | `#FFFFFF` | Kartu, navbar, modal, offcanvas |
| `--surface-2` | `#FFF1E1` | Section alt, input, hover, chip (peach lembut) |
| `--border` | `#F0E1D0` | Garis pemisah utama |
| `--border-strong` | `#A98B70` | Border input, tombol sekunder (3.0:1+ di permukaan) |
| `--ink` | `#1E1A17` | Teks utama, band gelap, footer, tombol netral |
| `--ink-2` | `#4A4038` | Teks sekunder |
| `--ink-3` | `#6B5E54` | Metadata, placeholder, caption |
| `--accent` | `#F26B1D` | Isi oranye cerah: ikon, garis, badge, field fokus, fill dekoratif |
| `--accent-hover` | `#F97316` | Hover isian aksen |
| `--accent-active` | `#EA580C` | Active/pressed aksen |
| `--accent-ink` | `#B23A0A` | Teks/tautan aksen di latar terang; fill dengan teks putih |
| `--accent-ink-hover` | `#9A3412` | Hover teks/tautan aksen |
| `--accent-soft` | `#FFEAD5` | Latar chip aktif/badge lembut |
| `--accent-gradient` | `linear-gradient(135deg, #F26B1D 0%, #F59E0B 100%)` | Tombol CTA utama, brand mark, garis aksen tipis |
| `--accent-gradient-hover` | `linear-gradient(135deg, #FB923C 0%, #FBBF24 100%)` | Hover tombol CTA utama |
| `--accent-2` | `#BE123C` | Highlight promo/diskon/notifikasi (rose, hemat) |
| `--accent-2-hover` | `#9F1239` | Hover highlight promo |
| `--accent-2-soft` | `#FFE4E6` | Latar badge promo |
| `--warn` | `#92400E` | Rating/peringatan (teks) |
| `--warn-soft` | `#FEF3C7` | Latar badge rating |
| `--star` | `#D97706` | Ikon bintang rating |
| `--info` | `#075985` | Informasi netral |
| `--info-soft` | `#E0F2FE` | Latar info |
| `--danger` | `#B3261E` | Error/hapus |
| `--danger-soft` | `#FBEAE8` | Latar error |
| `--on-ink` | `#FFF4E8` | Teks utama di atas `--ink` |
| `--on-ink-2` | `#E9D9C8` | Tautan/teks sekunder di atas `--ink` |
| `--on-ink-3` | `#CEBBA9` | Metadata di atas `--ink` |
| `--highlight-on-dark` | `#FFC98A` | Kata kunci di judul hero di atas foto gelap |
| `--scrim-top` | `rgba(30, 22, 16, 0.45)` | Awal scrim hero |
| `--scrim-bottom` | `rgba(30, 22, 16, 0.86)` | Akhir scrim hero |
| `--shadow-card` | `0 10px 30px rgba(124, 63, 12, 0.10)` | Search card, kartu fitur |
| `--shadow-hover` | `0 16px 36px rgba(124, 63, 12, 0.16)` | Kartu saat hover |
| `--shadow-accent` | `0 8px 20px rgba(242, 107, 29, 0.28)` | Tombol utama saat hover |
| `--shadow-header` | `0 6px 20px rgba(124, 63, 12, 0.08)` | Header sticky saat scroll |

### 2.2 Kontras terukur (WCAG 2.x)

Teks normal minimal 4.5:1, teks besar (18px+ atau 14px bold) minimal 3:1, komponen/ikon non-teks minimal 3:1.

| Token teks | Di atas `--bg` | Di atas `--surface` | Di atas `--surface-2` |
|---|---|---|---|
| `--ink` | 16.40 | 17.28 | 15.57 |
| `--ink-2` | 9.58 | 10.09 | 9.09 |
| `--ink-3` | 5.94 | 6.26 | 5.64 |
| `--accent-ink` | 5.69 | 6.00 | 5.40 |
| `--accent` (ikon/garis non-teks) | 2.89 | 3.05 | 2.74 |
| `--accent-2` | 5.97 | 6.29 | 5.66 |

Pasangan khusus:

| Pasangan | Rasio |
|---|---|
| `--ink` di atas `--accent` | 5.67 |
| `--ink` di atas ujung amber `--accent-gradient` (`#F59E0B`) | 8.05 |
| `--ink` di atas `--accent-gradient-hover` (min `#FB923C`) | 7.63 |
| `--ink` di atas `--accent-active` | 4.85 |
| Putih di atas `--accent-ink` | 6.00 |
| Putih di atas `--accent-2` | 6.29 |
| Putih di atas `--ink` | 17.28 |
| `--ink` di atas `--accent-soft` | 14.80 |
| `--accent-ink` di atas `--accent-soft` | 5.13 |
| `--accent-2` di atas `--accent-2-soft` | 5.24 |
| `--warn` di atas `--warn-soft` | 6.37 |
| `--star` di atas `--surface` | 3.19 |
| `--info` di atas `--info-soft` | 6.59 |
| `--danger` di atas `--danger-soft` | 5.61 |
| `--on-ink` di atas `--ink` | 15.93 |
| `--on-ink-2` di atas `--ink` | 12.53 |
| `--on-ink-3` di atas `--ink` | 9.30 |
| `--highlight-on-dark` di atas `--ink` | 11.50 |

Catatan penting: **putih di atas `--accent` hanya 3.05:1** (di bawah AA untuk teks normal). Karena itu teks di atas `--accent` dan `--accent-gradient` wajib `--ink`, bukan putih. Putih di atas oranye hanya boleh bila memakai `--accent-ink` (`#B23A0A`, 6.00:1).

### 2.3 Aturan pemakaian warna

- `--accent` dan `--accent-gradient` untuk: tombol submit/CTA utama, brand mark, ikon aksi utama, indikator aktif (nav/tab/bottom nav), badge kecil. Maksimal satu tombol terisi aksen penuh per viewport.
- Tombol utama: latar `--accent-gradient`, teks dan ikon `--ink`, border 1px `rgba(154, 52, 18, 0.25)`. Hover latar `--accent-gradient-hover` + naik 1px + `--shadow-accent`. Active latar `--accent-active` + `scale(0.975)`.
- Tombol netral memakai `--ink` (isi, teks putih) atau `--surface` + border `--border-strong`. Hover `--surface-2`.
- `--accent-ink` untuk teks aksen/tautan di latar terang (6.00:1 di putih) dan untuk tombol kecil berteks putih bila diperlukan. Jangan memakai `--accent` sebagai warna teks di latar terang.
- `--accent-2` hanya untuk: badge promo/diskon, dot notifikasi, highlight harga promo, atau label "Deal". Jangan dipakai untuk tombol utama, navbar, link umum, atau background section. Maksimal 1-2 elemen per layar.
- `--warn`, `--info`, `--danger` hanya untuk status nyata (rating, info, error), bukan dekorasi.
- Teks di atas foto wajib memakai scrim setara `--scrim-top` ke `--scrim-bottom` atau latar `--ink`. Putih polos di atas foto terang dilarang.
- Gradien hanya `--accent-gradient` dan `--accent-gradient-hover` pada elemen yang diizinkan; scrim hero memakai `--scrim-top`/`--scrim-bottom`. Hapus gradient biru/ungu lama (`.bk-hero-overlay`, CTA newsletter, badge, tombol) dan ganti dengan token ini.
- `.btn-primary` di-override ke `--accent-gradient` dengan teks `--ink` (bukan putih); `.btn-outline-primary` ke border `--border-strong` + teks `--ink`, hover `--surface-2` dan border `--accent-ink`.
- Link memakai `--accent-ink` (hover `--accent-ink-hover`) dengan underline saat hover/focus.
- Hapus `backdrop-filter` dan glow. Token legacy `--primary-gradient`/`--button-gradient` diarahkan ke `--accent-gradient`; `--card-shadow` ke `--shadow-card`; `--card-hover-shadow` ke `--shadow-hover`.
- Fokus: `:focus-visible { outline: 2px solid var(--accent-ink); outline-offset: 2px; }` di latar terang; `outline-color: var(--accent-soft)` di latar gelap. Jangan memakai `--accent` murni untuk focus ring di putih (2.8-3.05:1, terlalu tipis).
- Dilarang inline style warna/shadow baru di HTML. Semua lewat token di `travelmeta-shell.css` dan override halaman.
- Pemetaan class teks Bootstrap: `.text-primary` ke `--accent-ink`; `.text-warning` ke `--warn`; `.text-success` ke `--accent-ink`; `.text-info` ke `--info`; `.text-muted` ke `--ink-3`; `.text-dark` ke `--ink`; `.bg-light` ke `--bg`; `.bg-white` ke `--surface`.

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
- Kata kunci pada judul hero boleh memakai `--highlight-on-dark` (amber lembut di atas foto gelap).

---

## 4. Spacing, Radius, Elevasi

- Skala: 4, 8, 12, 16, 20, 24, 32, 48, 64.
- Section padding vertikal: 64px desktop, 40px mobile.
- Container: max-width 1200-1280px.
- Radius: 6px kontrol, 8px kartu/panel, 999px chip/toggle pill.
- Elevasi: border 1px `--border` sebagai default. `--shadow-card` untuk search card dan kartu fitur; `--shadow-hover` hanya saat hover kartu (desktop); `--shadow-header` hanya saat header menempel setelah scroll; `--shadow-accent` hanya saat hover tombol utama. Tidak ada `shadow-lg`/`shadow-sm` Bootstrap mentah.
- Backdrop modal/dropdown: `rgba(30, 22, 16, 0.55)`.
- Z-index: header 1030, dropdown 1020, back-to-top 1035, offcanvas 1045, modal 1055.

---

## 5. Motion & Animasi (MOTION 3 - Hidup)

Bagian ini mengatur transisi dan animasi pada elemen yang sudah ada tanpa mengubah layout, urutan section, atau struktur komponen.

### 5.1 Prinsip

- Setiap animasi punya satu tujuan: **feedback**, **state indication**, **spatial consistency**, **preventing a jarring change**, **explanation**, atau **delight** (untuk momen langka seperti hero entrance dan hover kartu).
- Frekuensi: aksi keyboard berulang tidak dianimasikan. Hover/press 120-220ms. Modal/offcanvas 240-320ms. Reveal 560-640ms. Hero zoom maksimal 1.6s sekali.
- Hanya menganimasikan `transform` dan `opacity` (plus `color`, `background-color`, `border-color`, `clip-path`, `box-shadow` ringan, dan grid rows untuk accordion/toggle). Jangan animasikan `width`, `height`, `top`, `left`, atau `filter: blur`.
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
  --ease-spring: cubic-bezier(0.34, 1.56, 0.64, 1); /* hanya untuk badge/ikon kecil */

  --dur-1: 120ms;       /* press feedback */
  --dur-2: 180ms;       /* hover, warna, dropdown, tab, field */
  --dur-3: 240ms;       /* modal, panel, field expand, header shrink */
  --dur-4: 320ms;       /* offcanvas/drawer */
  --dur-reveal: 560ms;  /* scroll reveal */
  --dur-hero: 1400ms;   /* zoom foto hero sekali saat load */

  --reveal-y: 20px;
  --press-scale: 0.975;
  --lift-card: -4px;
  --lift-btn: -1px;
}
```

Keyframes yang diizinkan (didefinisikan sekali di CSS global):

```css
@keyframes tm-rise {
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
}
@keyframes tm-panel-in {
  from { opacity: 0; transform: translateY(8px); }
  to { opacity: 1; transform: translateY(0); }
}
@keyframes tm-fade-in {
  from { opacity: 0; }
  to { opacity: 1; }
}
@keyframes tm-hero-zoom {
  from { transform: scale(1.08); }
  to { transform: scale(1); }
}
@keyframes tm-sheen {
  from { transform: translateX(-140%) skewX(-18deg); }
  to { transform: translateX(240%) skewX(-18deg); }
}
@keyframes tm-pop {
  from { opacity: 0; transform: scale(0.92); }
  to { opacity: 1; transform: scale(1); }
}
@keyframes tm-skeleton {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.55; }
}
```

### 5.3 Tabel motion per komponen

| Komponen | Motion | Durasi / easing | Tujuan |
|---|---|---|---|
| Tombol press (`:active`) | `transform: translateY(0) scale(0.975)` | `var(--dur-1) var(--ease-out)` | Feedback |
| Tombol utama hover | latar ke `--accent-gradient-hover`, naik 1px, `--shadow-accent`, sheen `::after` sekali | `var(--dur-2) var(--ease-out)`; sheen `450ms var(--ease-out)` | Feedback |
| Tombol/link sekunder hover | background/border/teks berubah, opsional naik 1px | `var(--dur-2) ease` | Feedback |
| Kartu hover (desktop, `hover:hover` + `pointer:fine`) | kartu naik `-4px` + `--shadow-hover` + border `--border-strong`; gambar `scale(1.05)`; ikon kotak `scale(1.06)` | kartu `var(--dur-3) var(--ease-out)`; gambar `500ms var(--ease-out)` | Feedback, delight |
| Kartu fitur hover | naik `-3px`, border ke `--accent`, kotak ikon berubah ke `--accent-gradient` + ikon `--ink` | `var(--dur-3) var(--ease-out)` | Feedback |
| Header saat scroll | tinggi 72px ke 60px, border-bottom menguat, `--shadow-header` | `var(--dur-3) var(--ease-out)` | State indication |
| Dropdown `More Services` | fade + `scale(0.97)` ke 1 + `translateY(-4px)` ke 0, origin di trigger | `var(--dur-2) var(--ease-out)` | Spatial consistency |
| Offcanvas mobile | slide dari kanan; tutup lebih cepat | buka `var(--dur-4) var(--ease-drawer)`; tutup `var(--dur-3) var(--ease-out)` | Spatial consistency |
| Modal regional | fade + `scale(0.98)` ke 1; backdrop fade | buka `var(--dur-3) var(--ease-out)`; tutup `var(--dur-2) var(--ease-out)` | Spatial consistency |
| Tab search | panel baru fade + 8px naik; indikator aktif geser; ikon tab aktif `scale(1.1)` | panel `var(--dur-2) var(--ease-out)`; indikator `var(--dur-3) var(--ease-out)` | State indication |
| Field `.search-box-item` | border-color dan outline fokus `--accent-ink` | `var(--dur-2) ease` | Feedback |
| Toggle drop-off / accordion | baris `grid-template-rows: 0fr` ke `1fr` + opacity | `var(--dur-3) var(--ease-out)` | State indication |
| Hero entrance (sekali) | foto zoom-out `1.08` ke `1`; teks hero naik 20px + fade; search card naik 28px + `scale(0.98)` ke 1; garis aksen atas kartu melebar `scaleX(0)` ke 1 | foto `var(--dur-hero) var(--ease-out)`; teks/card `var(--dur-reveal) var(--ease-out)`, delay `0 / 80 / 160 / 240 / 320ms`; garis `600ms` | Preventing jarring change, delight |
| Scroll reveal | `translateY(20px) scale(0.985)` + opacity ke `none/1`; hanya header section dan baris pertama grid; stagger 70ms maks 6 item | `var(--dur-reveal) var(--ease-out)` sekali, lalu unobserve | Preventing jarring change |
| Statistik angka | count-up dari 0 ke nilai nyata sekali saat terlihat, `tabular-nums` | `900ms var(--ease-out)` | Explanation |
| Carousel ulasan | track `translateX` mengikuti drag; snap saat dilepas; dots melebar | snap `400ms var(--ease-out)`; dots `var(--dur-2) var(--ease-out)` | State indication |
| Gambar lazy | opacity 0 ke 1 + `scale(1.02)` ke 1, tanpa blur | `450ms var(--ease-out)` | Preventing jarring change |
| Newsletter submit | pesan inline fade + 6px naik; tombol spinner hanya selama request; badge sukses `tm-pop` | `var(--dur-2) var(--ease-out)` | Feedback |
| Back to top | muncul setelah scroll 400px, fade + 10px naik; klik scroll halus 450ms hanya tanpa reduced motion | `var(--dur-2) var(--ease-out)` | Feedback |
| Loading data nyata | blok `--surface-2` dengan opacity pulse | `1.4s ease-in-out infinite` hanya selama fetch | State indication |

Catatan komponen:

- **Header**: perubahan tinggi, border, dan `--shadow-header` saja. Jangan animasi background warna saat scroll.
- **Navbar link**: underline 2px `--accent` tumbuh dari kiri (`scaleX`) 180ms pada link aktif/hover desktop.
- **Bottom nav mobile**: indikator atas 2px `--accent` pindah dengan `transform` 180ms. Label dan ikon aktif memakai `--accent-ink`/`--accent` dan latar pill `--accent-soft`.
- **Skeleton/shimmer**: hanya tampil saat fetch sungguhan; jangan memakai `.image-shimmer-effect` sebagai dekorasi pada gambar yang sudah ada.
- **Carousel**: manual dengan tombol prev/next dan dots. Jika autoplay dipakai, interval 5s, wajib ada tombol pause/play terlihat, berhenti setelah interaksi pertama, dan mati total pada `prefers-reduced-motion: reduce`.
- **Modal, dropdown, offcanvas**: sudah ada di Bootstrap; cukup samakan durasi/easing ke token di atas, jangan menambah library animasi.
- **Sheen tombol**: hanya pada `.btn-primary` di `@media (hover:hover) and (pointer:fine)`, satu kali per hover, warna putih transparan 28%, dilarang pada tombol sekunder/navbar.

### 5.4 Choreography hero

- Timeline dimulai setelah CSS dan font siap, tidak menunggu semua gambar di bawah lipatan.
- 0ms: foto hero mulai zoom-out 1.08 ke 1 selama 1400ms; 0ms: teks hero pertama; 80ms: H1; 160ms: subjudul; 240ms: poin keunggulan; 320ms: search card naik 28px + `scale(0.98)` ke 1. Garis aksen 4px di atas search card melebar dari tengah 600ms.
- Search card dan field langsung bisa diklik sejak frame pertama. Animasi tidak boleh menunda interaksi atau memblokir submit.
- Slide hero pertama wajib `<img>` nyata di HTML, `fetchpriority="high"`, `decoding="async"`, tanpa `loading="lazy"`; slide kedua boleh lazy. Crossfade manual 550ms `ease` saat user menekan kontrol/dot, dengan zoom halus `scale(1.04)` ke 1 pada slide baru.
- Entrance hero hanya berjalan sekali per load halaman, tidak diputar ulang saat scroll balik.
- Pada `prefers-reduced-motion: reduce`, semua elemen hero tampil langsung tanpa translasi, zoom, atau scale.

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
  .btn-primary::after { display: none !important; }
}
```

- Umpan balik warna dan opacity tetap ada. Gerakan posisi, zoom, sheen, reveal, count-up, autoplay, dan loop dekoratif dimatikan.
- JS yang menggerakkan posisi (back-to-top rAF, drag carousel, scroll halus, count-up) wajib mengecek `window.matchMedia('(prefers-reduced-motion: reduce)').matches` dan langsung menampilkan hasil akhir tanpa animasi.
- Saat mode berubah di tengah sesi, listener `matchMedia` menghentikan animasi yang sedang berjalan.

### 5.6 Aturan JS motion

- Scroll reveal memakai IntersectionObserver yang sudah ada (`main.js`), `unobserve` setelah terlihat, dan kelas awal hanya berlaku bila `html.js` aktif. Tanpa JS, konten tetap terlihat.
- Scroll listener (header, back-to-top) memakai `{ passive: true }` dan rAF throttle; tidak ada loop permanen.
- Count-up statistik hanya untuk angka yang benar-benar ada di HTML dan bersumber; simpan nilai akhir di atribut/data dan fallback langsung tampil tanpa JS.
- Jangan menambah library animasi baru. Semua motion cukup dengan CSS transition/animation, IntersectionObserver, dan rAF yang sudah ada.
- `will-change` hanya boleh dipakai sementara menjelang animasi dan dilepas setelah selesai. Jangan pasang `will-change` permanen di banyak elemen.
- Jangan memakai `setInterval` untuk animasi visual (kecuali timer autoplay carousel yang punya pause dan dibersihkan saat reduced motion).

---

## 6. Header, Topbar, Navbar, Offcanvas, Bottom Nav

### Topbar desktop

- Latar `--surface`, border-bottom 1px `--border`, teks kecil 12.5-13px `--ink-3`/`--ink-2`.
- Rating trust: bintang `--star` + teks `--ink` bold, tampilkan hanya jika angkanya nyata dan bersumber.
- Tombol regional (Language dan Currency): tombol sekunder netral (border 1px `--border-strong`, radius 6px, latar `--surface`, ikon outline `bi-globe`, teks `--ink-2`), hover `--surface-2` 180ms. Hapus `text-info`/`text-warning` dekoratif.
- Cart/Profile: ikon outline `--ink-2`, target minimal 44px. Hanya tampil jika halaman tujuannya ada.

### Navbar utama

- Latar `--surface`, tinggi 64-72px, `position: sticky; top: 0; z-index: 1030`, border-bottom 1px `--border`. Saat scroll tinggi menjadi 60px, border menguat, dan `--shadow-header` muncul dengan transisi 240ms.
- Brand: logo box 32x32 radius 6px latar `--accent-gradient` (ikon `--ink`), atau latar `--ink` (ikon putih); nama `TravelMeta` 18px/700 `--ink`.
- Link nav: 14.5px/500 `--ink-2`; hover/aktif `--ink` + underline 2px `--accent` yang tumbuh 180ms. Tanpa tautan `#`.
- Dropdown `More Services`: latar `--surface`, border 1px `--border`, radius 8px, item padding 10px 12px, hover `--surface-2`, ikon outline `--ink-3`. Motion dropdown 180ms `var(--ease-out)`.
- CTA kanan: WhatsApp sebagai satu-satunya tombol aksen penuh (`--accent-gradient`, teks `--ink`, radius 6px, bukan `rounded-pill`). Tombol lain sekunder. `Plan with AI` hanya tampil jika fiturnya benar-benar ada.

### Mobile offcanvas & header

- Tombol hamburger 44x44 radius 6px, border 1px `--border-strong`, latar `--surface`, ikon 3 garis `--ink`, hover `--surface-2`. Saat terbuka ikon berubah ke close 120ms.
- Offcanvas: latar `--surface`, border kiri 1px `--border`, header border-bottom 1px, tanpa shadow tebal. Slide buka 320ms `--ease-drawer`, tutup 240ms, backdrop fade. `Escape` menutup dan fokus kembali ke tombol hamburger.
- Bottom bar info mobile: latar `--surface` + border-top 1px `--border`, tanpa `shadow-lg`.

### Mobile bottom navigation

- Latar `--surface`, border-top 1px `--border`, tinggi 60-64px, `padding-bottom: env(safe-area-inset-bottom)`.
- Item ikon outline 20px + label 11px `--ink-3`; item aktif ikon `--accent` + label `--accent-ink` + latar pill `--accent-soft` atau indikator atas 2px `--accent` (pilih salah satu, jangan keduanya).
- Indikator pindah dengan transform 180ms.

---

## 7. Hero & Search Widget (Car/Bike/Flights/Hotels)

- Hero min-height 520-640px desktop, 420-520px mobile. Layout dan isi hero yang ada dipertahankan.
- Background foto destinasi + scrim `--scrim-top` ke `--scrim-bottom`. Slide pertama `<img>` nyata, `fetchpriority="high"`, `width`/`height` atau `aspect-ratio`, dengan zoom-out halus sekali saat load (`tm-hero-zoom`).
- Teks hero putih/`--on-ink`, kolom kiri max 520px; kata kunci judul memakai `--highlight-on-dark`; badge kecil transparan/border tipis putih 40% dengan teks putih (tanpa pill gradient).
- List poin keunggulan: ikon outline 16px `--highlight-on-dark`, teks 14-15px putih transparan 90%, jarak 10px, tanpa kotak glow.
- **Search card** di kanan:
  - Panel `--surface`, border 1px `--border`, radius 8px, padding 20-24px, `--shadow-card`, garis aksen 4px `--accent-gradient` di sisi atas (via `::before`, tidak mengubah padding/layout).
  - Tab layanan: tinggi 44px, scroll horizontal tanpa scrollbar terlihat di mobile. Aktif: teks `--ink` + indikator garis 2px `--accent` (indikator bergeser 240ms). Nonaktif: `--ink-2`. Hover desktop: `--surface-2`. Panel tab fade + 8px naik 180ms.
  - Toggle "Drop bike off at different location" pakai form-switch standar (`accent-color: var(--accent)`), label 13px `--ink-2`. Buka/tutup field memakai transisi grid rows 240ms.
  - `.search-box-item`: latar `--surface`, border 1px `--border-strong`, radius 6px, padding 10px 12px; label kecil 11.5-12px `--ink-3` + ikon outline `--ink-3`; input `font-weight: 600; color: var(--ink); font-size: 14px`; placeholder `--ink-3`. Label selalu terlihat, bukan placeholder-only.
  - Focus-within pada `.search-box-item`: border `--accent-ink` + `outline: 2px solid var(--accent-ink); outline-offset: 1px`.
  - Grid: lokasi pick-up/drop-off sesuai toggle; tanggal/waktu 2x2 grid; jarak 8-10px.
  - Tombol submit: latar `--accent-gradient`, hover `--accent-gradient-hover`, active `--accent-active` + `scale(0.975)`, teks dan ikon `--ink`, radius 6px, tinggi 44-48px, lebar penuh mobile, tanpa `rounded-pill`. Hover desktop: naik 1px + `--shadow-accent` + sheen.
  - State validasi inline di bawah form, `role="status"`/`aria-live="polite"`.
- Motion hero mengikuti timeline 5.4.

---

## 8. Kartu Fitur, Statistik, Carousel Ulasan, App CTA, Tips, Newsletter

- **Perk cards** (Helm Gratis, dll.): latar `--surface`, border 1px `--border`, radius 8px, padding 20px, `--shadow-card`; ikon outline 20px `--ink` di kotak `--accent-soft` 36x36 radius 6px; judul 16px/600 `--ink`; teks 14px `--ink-2`. Hover desktop: kartu naik 3px, border ke `--accent`, kotak ikon berubah ke `--accent-gradient` (ikon tetap `--ink`), `--shadow-hover` 240ms.
- **About/Stats**: editorial 2 kolom; angka statistik 24-28px/700 tabular memakai `--accent-ink` atau `--ink`, boleh count-up sekali saat terlihat; label 12-13px `--ink-3`; CTA tombol sekunder/primer. Statistik tanpa sumber tidak ditampilkan.
- **Reviews carousel** (`.vanilla-carousel` / `.vc-*`):
  - Kartu ulasan `--surface`, border 1px `--border`, radius 8px, padding 20px, tinggi seragam, `--shadow-card`.
  - Bintang `--star` 14-16px, teks `--ink-2` 14px, avatar 40px, nama 14px/600.
  - Tombol prev/next 44x44 latar `--surface` border 1px `--border-strong`, hover `--surface-2` + border `--accent-ink`, ikon outline `--ink`.
  - Dots: titik 8px, aktif melebar jadi 22px dengan `--accent-gradient`, transisi 180ms. Track snap 400ms `--ease-out`.
  - Jangan mengubah struktur `.vc-track`, `.vc-item`, `.vc-nav`, `.vc-dots` karena dipakai JS carousel vanilla.
  - Ulasan hanya dari pelanggan nyata dengan izin; jika belum ada, kosongkan atau sembunyikan section.
- **App download**: panel `--surface` atau `--surface-2` border 1px `--border`, radius 8px, `--shadow-card`; badge store tetap gambar. Reveal ringan saat masuk viewport.
- **Tips/Blog cards**: gambar rasio 16:10 radius 8px atas, chip kategori `--surface-2`/`--ink-2`; judul 17-18px/600; ringkasan 14px `--ink-2`; link `--accent-ink`. Hover desktop: kartu naik 4px + `--shadow-hover` + zoom gambar 1.05 500ms.
- **Newsletter**: panel `--surface` atau `--accent-soft` dengan aksen gradien tipis 4px, border 1px `--border`; input + tombol submit `--accent-gradient` teks `--ink`, radius 6px. Feedback submit inline 180ms.

---

## 9. Blog Detail (`blog-detail.html`)

- Layout 2 kolom: artikel `col-lg-8`, sidebar sticky `col-lg-4` (sticky top 90px desktop).
- Artikel wrapper `--surface`, border 1px `--border`, radius 8px, padding 24-40px.
- Badge kategori: `--accent-soft` + teks `--accent-ink`, radius 5px. Badge promo boleh `--accent-2-soft` + `--accent-2`.
- Meta author/tanggal: avatar 40px, nama 14px/600, sub 12.5px `--ink-3`, ikon outline.
- Tombol share atas/bawah: tombol sekunder/ghost netral border 1px `--border-strong`, ikon outline; tanpa warna brand sosial neon (hapus `btn-outline-info/success` default Bootstrap).
- Gambar utama: radius 8px, border 1px `--border`, caption 12px `--ink-3`, `width`/`height` di HTML.
- `.toc-box`: latar `--surface-2`, border 1px `--border`, border-left 3px `--accent`, radius 6px, padding 16-20px; tautan 14px `--ink-2`, hover `--accent-ink`.
- `.article-content`: paragraf 15.5-16px, line-height 1.75, `--ink-2`; H3 20px/600 `--ink`. Link dalam artikel `--accent-ink` bergaris bawah.
- Ad slot (banner dan sidebar): kotak `--surface-2` border 1px dashed `--border-strong`, radius 6px, label "Advertisement" 11px uppercase `--ink-3` tanpa emoji.
- Komentar: form `--surface-2` border 1px `--border`, input standar; list komentar kartu `--surface` border 1px `--border`, radius 6px.
- Sidebar widget (Terbaru, Terpopuler, Kategori, Sosmed): panel `--surface` border 1px `--border`, radius 8px, padding 16-20px; judul 14-15px/600 dengan border-bottom 1px `--border`; angka peringkat 01/02/03 mono `--ink-3`.

---

## 10. Modal Regional Settings

- Backdrop `rgba(30, 22, 16, 0.55)`, fade 200ms.
- `.modal-content`: `--surface`, border 1px `--border`, radius 8px, `--shadow-hover`. Masuk fade + `scale(0.98)` ke 1 240ms; tutup 180ms.
- Tab pill Mata Uang / Bahasa: latar `--surface-2`, border 1px `--border`, radius 999px/6px, tombol aktif latar `--ink` teks putih; ikon outline netral. Indikator pindah 180ms.
- Opsi mata uang/bahasa: grid tombol `--surface` border 1px `--border-strong` radius 6px, teks 13px/500 `--ink-2`; hover `--surface-2`; aktif border `--accent` + latar `--accent-soft` + teks `--accent-ink`.
- Tombol "Terapkan Pengaturan": latar `--accent-gradient`, teks dan ikon `--ink`, radius 6px, tanpa `rounded-pill` berlebihan. Press `scale(0.975)`.
- Fokus masuk ke modal saat buka, `Escape` menutup, fokus kembali ke pemicu.
- Pertahankan id `regionalSettingsModal`, `deskLangText`, `deskCurrText`, `mobLangText`, `mobCurrText`, class `currency-option`, `lang-option`, serta sinkronisasi `localStorage`.

---

## 11. Footer

- Latar gelap `--ink` (`#1E1A17`), garis aksen atas 4px `--accent-gradient`, teks utama `--on-ink`, subteks `--on-ink-3`, tautan `--on-ink-2`, border-top `rgba(255, 255, 255, 0.10)`.
- Judul kolom 14px/600 `--on-ink`; tautan 13.5px `--on-ink-2` (kontras 12.53:1), hover `#FFFFFF` 180ms.
- Kotak pembayaran: latar `--surface`, teks `--ink`, border 1px `--border`, radius 8px, ikon outline netral.
- Sosial button: 44x44, border 1px `rgba(255, 255, 255, 0.2)`, ikon outline `--on-ink`. Hover background `rgba(255, 255, 255, 0.08)` 180ms.
- Hapus `shadow-lg` pada badge award. Award tanpa bukti dihapus.
- Hanya kelompok tautan yang halaman tujuannya benar-benar ada. Tautan `#` dihapus.

---

## 12. Aksesibilitas & Responsif

- `:focus-visible { outline: 2px solid var(--accent-ink); outline-offset: 2px; }`; di atas latar gelap `outline-color: var(--accent-soft)`.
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
- Gambar di bawah lipatan: `loading="lazy"` + `decoding="async"` + dimensi untuk mencegah layout shift. Transisi lazy hanya opacity + scale ringan, tanpa blur.
- Script lokal memakai `defer`; tidak ada script pihak ketiga blocking di `<head>`. Font memakai `display=swap` + preconnect.
- Animasi hanya `transform`/`opacity` (plus warna/border/shadow ringan); tanpa `backdrop-filter`; tanpa blur besar; `will-change` sementara.
- Jangan melaporkan skor Lighthouse/CWV tanpa pengukuran nyata.

---

## 14. Larangan Keras (Anti-pattern)

- Dilarang `shadow-sm`/`shadow-lg`/`box-shadow` Bootstrap mentah; bayangan hanya lewat token `--shadow-card`, `--shadow-hover`, `--shadow-accent`, `--shadow-header`.
- Dilarang gradient biru/ungu, glow, glassmorphism/`backdrop-filter`, radial orb, neon. Gradien UI hanya `--accent-gradient`/`--accent-gradient-hover` dan scrim hero.
- Dilarang teks putih di atas `--accent` murni (kontras 3.05:1). Gunakan teks `--ink` atau latar `--accent-ink`.
- Dilarang memakai `--accent` sebagai warna teks di latar terang; gunakan `--accent-ink`.
- Dilarang `rounded-4`/`rounded-5`/`rounded-pill` di semua elemen tanpa disiplin. Pill hanya chip/toggle.
- Dilarang warna ikon dekoratif acak (`text-primary`, `text-info`, `text-success`, `text-warning`, `text-danger`) untuk hal non-status.
- Dilarang emoji di UI.
- Dilarang dua font sans berbeda (`Poppins` + `Plus Jakarta Sans`) atau bobot 800+.
- Dilarang `transition: all`, `ease-in`, `scale(0)`, bounce/spring berlebih (kecuali `tm-pop` badge), animasi loop abadi, autoplay tanpa pause, sheen di luar tombol utama, hover motion tanpa media query hover, animasi tanpa fallback reduced motion.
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
- Pertahankan layout, urutan section, dan grid yang ada; perubahan dibatasi pada warna, bayangan, gradien terbatas, dan motion.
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
- [ ] Tidak ada teks putih di atas `--accent` murni; tombol utama memakai teks `--ink`.
- [ ] Tidak ada horizontal overflow di 360px, 768px, 1280px.
- [ ] Semua kontrol terjangkau keyboard; focus-visible terlihat; Escape menutup modal/dropdown/offcanvas.
- [ ] `prefers-reduced-motion: reduce`: tidak ada gerakan posisi/zoom, count-up langsung final, konten tetap terlihat.
- [ ] `prefers-reduced-motion: no-preference`: hero zoom/entrance, scroll reveal, hover lift kartu, sheen tombol utama, dan transisi state berjalan sesuai tabel 5.3.
- [ ] Hero `<img>` nyata dengan `fetchpriority="high"`, bukan lazy; tidak ada CLS dari gambar.
- [ ] Semua `id`, `name`, `action`, class fungsional JS tidak berubah.
- [ ] Layout, urutan section, dan grid tidak berubah dari sebelumnya.
- [ ] Dicek di browser lokal (desktop, mobile, keyboard, reduced motion, slow-motion DevTools) sebelum commit.

---

## 16. Tabel Alasan Keputusan

| Keputusan | Alasan satu baris |
|---|---|
| Krem hangat `#FFF8F0` + charcoal `#1E1A17` | Terasa hangat dan hidup untuk konten travel, teks tetap tegas dengan kontras 17.28:1 di atas putih. |
| Oranye cerah `#F26B1D` sebagai `--accent` | Memberi energi dan semangat liburan; dengan teks `--ink` mencapai 5.67:1 dan tetap terlihat 3.05:1 di atas putih. |
| Teks `--ink` di atas tombol oranye | Putih di atas oranye hanya 2.8-3.05:1 (gagal AA), sedangkan charcoal 5.67-8.05:1 dan terlihat khas. |
| `--accent-ink #B23A0A` untuk tautan | Tautan butuh 4.5:1 di latar terang; oranye murni tidak cukup, deep orange mencapai 6.00:1. |
| Gradien `#F26B1D` ke `#F59E0B` | Gradien hangat sunset hanya untuk CTA dan aksen tipis, teks `--ink` tetap di atas 5.67:1 di seluruh gradien. |
| Rose `#BE123C` sebagai `--accent-2` | Kontras tinggi (6.29:1 di putih) untuk promo/diskon, tidak bersaing dengan oranye aksi utama. |
| `--ink-3 #6B5E54` | Metadata tetap lolos AA di semua permukaan (5.64-6.26:1) dengan tone hangat. |
| `--border-strong #A98B70` | Border input dan tombol sekunder mencapai 3.0:1+ di permukaan, bukan sekadar hiasan. |
| `--warn #92400E` + `--star #D97706` | Teks rating 6.37:1 di `--warn-soft`, bintang tetap terlihat 3.19:1 di putih. |
| Shadow hangat terbatas | Menghidupkan kedalaman kartu dan tombol tanpa mengulang `shadow-lg` di semua elemen. |
| Struktur layout dipertahankan | Pengguna hanya meminta warna yang lebih hidup dan animasi; tidak ada perombakan UI. |
| Motion 120-1400ms, hero zoom sekali | Terasa hidup saat load dan hover, tetap di bawah batas nyaman, tidak ada loop yang mengganggu. |
| Reduced motion wajib | Aksesibilitas tetap nomor satu; semua gerakan mati, konten dan angka tetap tampil. |
| Light-first | Konten foto, harga, dan peta lebih terbaca di latar terang; dark mode ditunda sampai token dan pengujiannya siap. |
