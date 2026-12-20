# AGENTS.md - Travel-Meta (Public Frontend Website)

## Peran repo
Website frontend publik Gojameka / TravelMeta (MPA statis HTML + CSS/JS lokal).
Halaman utama:
`index.html`, `home2.html`, `homeblog.html`, `flights.html`, `hotels.html`, `car-rental.html`, `bike.html`, `taxi.html`, `tours.html`, `visa.html`, `blog-detail.html`, `category.html`, `search.html`, `about.html`, `contact.html`, `privacy.html`, `404.html`, `login.html`, `signin.html`, `dashboard.html`, `maintenance.html`.

## Rujukan lintas repo (baca lebih dulu jika tersedia)
- `../docs/PRODUCT.md` - ruang lingkup produk, aktor, fitur inti per repo.
- `../docs/ARCHITECTURE.md` - alur deploy/sync, binding Cloudflare, kontrak lintas repo, Graphify.
- `../docs/ROADMAP.md` - status migrasi, backlog, known issues.
- Jika file di atas tidak ada (mis. repo di-clone terpisah), lanjutkan dengan `AGENTS.md` repo ini saja.
- Jangan menyalin isi `docs/*` ke repo ini.

## Standar desain
- Wajib membaca `frontend-design.md` untuk semua tugas tampilan frontend.
- Jangan memakai `design.md` admin CMS untuk halaman publik.
- Prinsip antislop: tanpa shadow dekoratif, tanpa gradient UI, tanpa emoji ikon, satu font (Plus Jakarta Sans), token warna hangat + aksen `--accent #1B6B58`, radius 6px/8px, angka `tabular-nums`.
- Copy UI mengikuti bahasa yang sudah ada (campuran Indonesia/Inggris) kecuali diminta lain.

## Area yang BOLEH diedit
- `*.html` di root sesuai target tugas.
- `src/css/**` (global & extra CSS).
- `src/js/**` hanya jika benar-benar perlu untuk perbaikan perilaku; jangan refactor JS tanpa instruksi.

## File/folder yang DILARANG DIEDIT (READ-ONLY)
- `backup/**`
- `.git/**`, `.github/**` (workflow deploy/sync) tanpa instruksi eksplisit
- `src/font/**` (aset biner font)
- File HTML yang terbukti generated dari CMS/workflow (mis. jika `dashboard.html`, `login.html`, `signin.html`, `maintenance.html`, `404.html`, `search.html`, `category.html` di-generate oleh `public-runner`/CMS) — cek `.github/` dulu; jika generated, jangan edit manual kecuali diminta.

## Aturan fungsional yang WAJIB dipertahankan
- `id`, `name`, `action`, `method`, `data-bs-toggle`, `data-bs-target`, `data-bs-dismiss`, `data-src`, `aria-label`, `placeholder`, `required`.
- Class/struktur untuk lazysizes (`lazyload`, `lazy-effect`, `data-src`, base64 placeholder), Flatpickr (`lazy-date`, `flatpickr-time`, `#bikePickupDate`, `#bikeDropoffDate`, `#diffLocationToggle`, `#pickupCol`, `#dropoffCol`, `#dropoffInput`), vanilla carousel (`.vanilla-carousel`, `.vc-track`, `.vc-item`, `.vc-nav`, `.vc-prev`, `.vc-next`, `.vc-dots`), `scroll-reveal`, `image-shimmer-effect`, `autocomplete-input`.
- Modal regional (`#regionalSettingsModal`, `#deskLangText`, `#deskCurrText`, `#mobLangText`, `#mobCurrText`, `.currency-option`, `.lang-option`, `localStorage`).
- Skrip eksternal/lokal: Bootstrap bundle, lazysizes, `src/js/main.js`, `src/js/*.js`.

## Alur kerja
- Migrasi UI dilakukan per batch halaman (jangan sekaligus 21 halaman dalam satu sesi).
- Jangan menjalankan build/deploy/sync atau mengubah `.github/workflows` tanpa instruksi.
- Jangan menyalin `frontend-design.md` atau `AGENTS.md` ke `src/` atau ke output publik.
- Jangan pernah menyalin secret/token/kredensial ke laporan.