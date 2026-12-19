# Frontend Design System — Gojameka / TravelMeta (v1.0)

Sistem desain antislop untuk website publik Gojameka / TravelMeta (Beranda, Flights, Hotels, Car Rental, Bike, Taxi, Tours, Visa, Blog & Blog Detail).
Sumber kebenaran tunggal untuk halaman publik. Untuk panel CMS admin, gunakan `design.md` (tidak digabung).

Stack target: Vanilla JS + Bootstrap 5.3 + Bootstrap Icons + Lazysizes + Flatpickr + Cloudflare Workers static assets.

---

## 1. Prinsip Antislop Frontend

1. **Fotografi membawa warna; UI tetap tenang.** Warna aksen hanya untuk CTA, tautan aktif, dan penanda status — bukan untuk background section atau ikon dekoratif.
2. **Satu keluarga sans.** Gunakan `Plus Jakarta Sans` saja (hapus `Poppins` agar tidak membebani loading dan tidak terjadi bentrok bobot).
3. **Garis 1px mengalahkan shadow.** Hapus `shadow-sm`/`shadow-lg` dekoratif pada kartu dan tombol. Kedalaman dari `border: 1px solid var(--border)` dan kontras permukaan.
4. **Radius disiplin.** 6px untuk kontrol/input/tombol kecil, 8px untuk kartu/panel, 999px hanya untuk chip filter/tag bila perlu. Jangan `rounded-4`/`rounded-5` di semua tempat.
5. **Tidak ada gradient UI, glow, glassmorphism, atau biru default Bootstrap.** Gradient overlay hero diganti scrim gelap solid/transparan netral. Tombol `.btn-primary` di-override ke `--accent`.
6. **Ikon outline konsisten.** Bootstrap Icons ukuran 16–20px dengan warna mengikuti teks (`--ink-2`/`--ink-3`), bukan warna-warni acak (`text-info`, `text-warning`, `text-success` untuk dekorasi).
7. **Tanpa emoji di UI.** Ganti emoji (mis. 📢 pada banner iklan) dengan label/ikon outline.
8. **Copy faktual dan konsisten.** Hindari klaim berlebihan; pertahankan istilah yang sudah dikenal (mis. "More Services", "Pick-up Location", "Daftar Isi") agar tidak memutus selector/ekspektasi pengguna.
9. **Aksesibilitas dulu:** kontras teks, `:focus-visible`, `aria-label` pada tombol ikon, tombol target minimal 40–44px di mobile.

---

## 2. Token Warna (Harmoni dengan CMS)

| Token | Nilai | Pakai |
|---|---|---|
| `--bg` | `#F6F5F2` | Latar halaman publik |
| `--surface` | `#FFFFFF` | Kartu, navbar, modal, offcanvas |
| `--surface-2` | `#F1F0EC` | Section alt, input, hover, chip |
| `--border` | `#E6E4DE` | Garis pemisah utama |
| `--border-strong` | `#D5D2CA` | Border input, tombol sekunder |
| `--ink` | `#16161A` | Teks utama, tombol primer |
| `--ink-2` | `#4B4B52` | Teks sekunder |
| `--ink-3` | `#7C7C84` | Metadata, placeholder, caption |
| `--accent` | `#1B6B58` | CTA utama, tautan, penanda aktif |
| `--accent-hover` | `#145243` | Hover CTA |
| `--accent-soft` | `#E4F0EC` | Latar badge/chip aktif lembut |
| `--warn` | `#A85D06` | Rating/peringatan |
| `--warn-soft` | `#FAF0DF` | Latar badge rating |
| `--info` | `#2A5AA8` | Informasi netral |
| `--info-soft` | `#E8EEF8` | Latar info |
| `--danger` | `#B3261E` | Error/hapus |
| `--danger-soft` | `#FBEAE8` | Latar error |

Aturan:
- Hapus `linear-gradient` pada `.bk-hero-overlay`, CTA newsletter (`var(--primary-gradient)`), tombol, dan badge.
- Scrim hero: `linear-gradient(180deg, rgba(22,22,26,0.55), rgba(22,22,26,0.75))` atau warna solid `rgba(22,22,26,0.6)` — netral, tanpa biru/ungu.
- `.btn-primary` di-override ke `--accent` (hover `--accent-hover`), teks putih.
- `.btn-outline-primary` di-override ke border `--border-strong`/`--accent` dan teks `--ink`/`--accent`.
- Link memakai `--accent` atau `--ink` dengan underline saat hover/focus.

---

## 3. Tipografi

- **Sans:** `Plus Jakarta Sans` (Google Fonts), fallback `-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif`.
- **Mono:** `ui-monospace, "SF Mono", Menlo, Consolas, monospace` untuk kode booking, ID, jam/tanggal pada search widget/tiket.
- Hapus import `Poppins` dari `<head>` untuk performa.

| Peran | Ukuran | Bobot | Line-height |
|---|---|---|---|
| H1 Hero | 36–48px (mobile 28–32px) | 700 | 1.15 |
| H1 Artikel Blog | 28–36px | 700 | 1.2 |
| H2 Section | 26–32px | 700 | 1.2 |
| H3 Sub-section | 20–22px | 600 | 1.3 |
| Body | 15–16px | 400 | 1.65 |
| Card title | 16–18px | 600 | 1.35 |
| Label kecil/metadata | 12–13px | 500 | 1.4 |
| Tombol | 14–15px | 600 | 1 |

Aturan:
- `font-variant-numeric: tabular-nums` untuk harga, durasi, rating, tanggal/jam, angka statistik.
- Jangan pakai `display-4`/`display-5` Bootstrap mentah tanpa override ukuran mobile.

---

## 4. Spacing, Radius, Elevasi

- Skala: 4 · 8 · 12 · 16 · 20 · 24 · 32 · 48 · 64.
- Section padding vertikal: 64px desktop, 40px mobile.
- Container: max-width 1200–1280px.
- Radius: 6px kontrol, 8px kartu/panel, 999px chip/toggle pill.
- Elevasi: **nol box-shadow dekoratif**. Header sticky cukup `border-bottom: 1px solid var(--border)`. Modal/dropdown cukup border 1px + backdrop gelap.

---

## 5. Header, Topbar, Navbar, Offcanvas, Bottom Nav

### Topbar desktop
- Latar `--surface`, border-bottom 1px `--border`, teks kecil 12.5–13px `--ink-3`/`--ink-2`.
- Rating trust: bintang `--warn` + teks `--ink` bold (`4.9 Rated by 10,000+ Travelers`).
- Tombol regional (Language • Currency): tombol sekunder netral (border 1px `--border-strong`, radius 999px/6px, latar `--surface`, ikon outline `bi-globe`, teks `--ink-2`). Hapus `text-info`/`text-warning` dekoratif.
- Cart/Profile: ikon outline `--ink-2`, target 40px.

### Navbar utama
- Latar `--surface`, tinggi nyaman 64–72px, `position: sticky; top: 0; z-index: 1030`.
- Brand: logo box 32×32 radius 6px latar `--ink` atau `--accent`, ikon putih; nama `TravelMeta` 18px/700 `--ink`.
- Link nav: 14.5px/500 `--ink-2`; aktif/hover `--ink` + underline tipis 2px `--accent` (jika dipakai).
- Dropdown `More Services`: latar `--surface`, border 1px `--border`, radius 8px, item padding 10px 12px, hover `--surface-2`, ikon outline `--ink-3` (bukan biru).
- Tombol CTA kanan: `Plan with AI` (sekunder) + WhatsApp (primer `--ink` atau `--accent`, radius 6px, bukan `rounded-pill` berlebihan).

### Mobile offcanvas & header
- Tombol hamburger 42×42 radius 6px, border 1px `--border`, latar `--surface`, ikon 3 garis `--ink`.
- Offcanvas: latar `--surface`, border kiri 1px `--border`, header border-bottom 1px, tombol close outline/standard, tanpa shadow tebal.
- Bottom bar info mobile: hapus shadow-lg dekoratif; pakai `--surface` + border-top 1px.

### Mobile bottom navigation
- Latar `--surface`, border-top 1px `--border`, tinggi 60–64px, `padding-bottom: env(safe-area-inset-bottom)`.
- Item ikon outline 20px + label 11px `--ink-3`; item aktif `--accent` + latar `--accent-soft` halus atau indikator atas 2px `--accent`.

---

## 6. Hero & Search Widget (Car/Bike/Flights/Hotels)

- Hero min-height 520–640px desktop, 420–520px mobile.
- Background foto destinasi + scrim netral (bukan gradient biru).
- Teks hero putih, lebar kolom kiri max 520px; badge kecil transparan/border tipis putih 40% (tanpa pill gradient).
- List poin keunggulan: ikon outline 16px putih/`--accent-soft`, teks 14–15px putih transparan 90%, jarak 10px, tanpa kotak glow.
- **Search card** di kanan:
  - Panel `--surface`, border 1px `--border`, radius 8px, padding 20–24px, **tanpa shadow-lg**.
  - Toggle "Drop bike off at different location" pakai form-switch standar (`accent-color: var(--accent)`), label 13px `--ink-2`.
  - `.search-box-item`: latar `--surface`, border 1px `--border-strong`, radius 6px, padding 10px 12px; label kecil 11.5–12px `--ink-3` + ikon outline `--ink-3` (bukan biru); input `font-weight: 600; color: var(--ink); font-size: 14px`.
  - Focus-within pada `.search-box-item`: border `--accent`.
  - Grid: lokasi pick-up/drop-off sesuai toggle; tanggal/waktu 2×2 grid; jarak 8–10px.
  - Tombol submit: latar `--accent` atau `--ink`, teks putih, radius 6px, tinggi 44–48px, lebar penuh mobile, tanpa `rounded-pill` dan tanpa shadow.

---

## 7. Kartu Fitur, Statistik, Carousel Ulasan, App CTA, Tips, Newsletter

- **Perk cards** (Helm Gratis, dll.): latar `--surface`, border 1px `--border`, radius 8px, padding 20px; ikon outline 20px `--accent` di kotak `--accent-soft` 36×36 radius 6px; judul 16px/600 `--ink`; teks 14px `--ink-2`.
- **About/Stats**: editorial 2 kolom; angka statistik 24–28px/700 tabular; label 12–13px `--ink-3`; CTA tombol sekunder/primer.
- **Reviews carousel (`.vanilla-carousel` / `.vc-*`)**:
  - Kartu ulasan `--surface`, border 1px `--border`, radius 8px, padding 20px, tinggi seragam.
  - Bintang `--warn` 14–16px, teks `--ink-2` 14px, avatar 40px, nama 14px/600.
  - Tombol prev/next 36–40px latar `--surface` border 1px `--border`, hover `--surface-2`.
  - Jangan mengubah struktur `.vc-track`, `.vc-item`, `.vc-nav`, `.vc-dots` karena dipakai JS carousel vanilla.
- **App download**: panel `--surface` atau `--surface-2` border 1px `--border`, radius 8px; badge store tetap gambar; jangan shadow-lg dekoratif.
- **Tips/Blog cards**: gambar 16:10 radius 8px atas, chip kategori netral `--surface-2`/`--ink-2`; judul 17–18px/600; ringkasan 14px `--ink-2`; link `--accent`.
- **Newsletter**: panel `--surface` atau `--accent-soft` netral border 1px `--border` (hapus `var(--primary-gradient)`); input + tombol submit `--accent`/`--ink`, radius 6px.

---

## 8. Blog Detail (`blog-detail.html`)

- Layout 2 kolom: artikel `col-lg-8`, sidebar sticky `col-lg-4` (sticky top 90px desktop).
- Artikel wrapper `--surface`, border 1px `--border`, radius 8px, padding 24–40px.
- Badge kategori: `--accent-soft` + teks `--accent`, radius 5px (bukan biru).
- Meta author/tanggal: avatar 40px, nama 14px/600, sub 12.5px `--ink-3`, ikon outline.
- Tombol share atas/bawah: tombol sekunder/ghost netral border 1px `--border-strong`, ikon outline; **tidak memakai warna brand sosial neon** (hapus `btn-outline-info/success` default Bootstrap, override netral atau `--accent-soft`).
- Gambar utama: radius 8px, border 1px `--border`, caption 12px `--ink-3`.
- `.toc-box`: latar `--surface-2`, border 1px `--border`, border-left 2px `--accent`, radius 6px, padding 16–20px; tautan 14px `--ink-2`, hover `--accent`.
- `.article-content`: paragraf 15.5–16px, line-height 1.75, `--ink-2`; H3 20px/600 `--ink`.
- Ad slot (banner & sidebar): kotak `--surface-2` border 1px dashed `--border-strong`, radius 6px, label "Advertisement" 11px uppercase `--ink-3` tanpa emoji 📢.
- Komentar: form `--surface-2` border 1px `--border`, input standar; list komentar kartu `--surface` border 1px `--border`, radius 6px.
- Sidebar widget (Terbaru, Terpopuler, Kategori, Sosmed): panel `--surface` border 1px `--border`, radius 8px, padding 16–20px; judul 14–15px/600 dengan border-bottom 1px `--border`; angka peringkat 01/02/03 mono `--ink-3`.

---

## 9. Modal Regional Settings

- Backdrop `rgba(22,22,26,0.45)`.
- `.modal-content`: `--surface`, border 1px `--border`, radius 8px, tanpa `shadow-lg`.
- Tab pill Mata Uang / Bahasa: latar `--surface-2`, border 1px `--border`, radius 999px/6px, tombol aktif latar `--ink` teks putih (bukan biru); ikon outline netral.
- Opsi mata uang/bahasa: grid tombol `--surface` border 1px `--border-strong` radius 6px, teks 13px/500 `--ink-2`; aktif border `--accent` + latar `--accent-soft` + teks `--accent`.
- Tombol "Terapkan Pengaturan": latar `--accent`/`--ink`, teks putih, radius 6px, tanpa `rounded-pill` berlebihan dan tanpa shadow.
- Pertahankan id `regionalSettingsModal`, `deskLangText`, `deskCurrText`, `mobLangText`, `mobCurrText`, class `currency-option`, `lang-option`, serta sinkronisasi `localStorage`.

---

## 10. Footer

- Latar gelap netral `--ink` (`#16161A`) atau `--surface-2` tergantung tema; jika gelap: teks `#EDEDF0`, subteks `#A1A1AA`, border-top 1px `#26262E`.
- Judul kolom 14px/600 putih; tautan 13.5px `#B4B4BE`, hover putih.
- Kotak pembayaran: latar `--surface`, teks `--ink`, border 1px `--border`, radius 8px (hapus `shadow-lg`), ikon outline netral.
- Sosial button: 36–40px, border 1px `rgba(255,255,255,0.2)`, ikon outline putih.
- Hapus `shadow-lg` pada badge award dan kotak payment.

---

## 11. Aksesibilitas, Responsif, Motion

- `:focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; }`
- Semua tombol ikon memiliki `aria-label`.
- Target sentuh minimal 40px di mobile.
- Breakpoint Bootstrap: ≤991.98px (mobile nav/offcanvas), ≤767.98px (stack kolom, hero search penuh).
- Transisi: `color/background-color/border-color 150ms ease`, tanpa bounce/scale berlebihan.
- Hormati `prefers-reduced-motion`.

---

## 12. Larangan Keras (Anti-pattern)

- ❌ `shadow-sm`/`shadow-lg` bertebaran pada kartu, tombol, badge, navbar, dan footer.
- ❌ Gradient biru/ungu pada hero overlay, tombol, newsletter (`var(--primary-gradient)`), badge.
- ❌ `rounded-4`/`rounded-5`/`rounded-pill` di semua elemen tanpa disiplin.
- ❌ Warna ikon dekoratif acak (`text-primary`, `text-info`, `text-success`, `text-warning`, `text-danger`) untuk hal non-status.
- ❌ Emoji di UI (mis. 📢).
- ❌ Dua font sans berbeda (`Poppins` + `Plus Jakarta Sans`).
- ❌ Inline style warna/shadow baru; gunakan token di `frontend-extra.css` / `style.css`.
- ❌ Mengubah atribut fungsional atau menghapus class/plugin yang dipakai JS (`lazyload`, `flatpickr-*`, `autocomplete-input`, `vc-*`, `scroll-reveal`, `data-bs-*`, `id` form/modal).

---

## 13. Migration Rules

**DO**
- Ganti token & override Bootstrap di CSS global/extra terlebih dahulu.
- Ganti class visual per section; pertahankan semua `id`, `data-bs-*`, `data-src`, `lazyload`, `flatpickr`, `vc-*`, form action/name, dan handler JS.
- Pertahankan gambar/URL `data-src` yang ada; jangan ubah sumber gambar atau teks legal/kontak tanpa instruksi.
- Uji ulang: modal regional & localStorage, offcanvas mobile, dropdown More Services, toggle drop-off (`diffLocationToggle`), date/time picker, carousel ulasan, back-to-top, mobile bottom nav, form newsletter, komentar.

**DON'T**
- Jangan menghapus `<script src="...lazysizes...">`, Bootstrap bundle, `main.js`, `bike.js`, atau flatpickr init.
- Jangan mengubah struktur `.vc-track`/`.vc-item` yang dibutuhkan carousel.
- Jangan mengubah `form action="/search-bike"` atau `id="bikeRentalSearch"`.
- Jangan menyalin CSS admin panel (`sidebar`, `table` admin) ke halaman publik.