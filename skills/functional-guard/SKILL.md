---
name: functional-guard
description: Penjaga atribut HTML, selector JS, komponen wajib (lazysizes, Flatpickr, vanilla carousel, modal regional), dan verifikasi halaman generated di seluruh 21 halaman root Travel-Meta. Gunakan setiap kali sebelum atau sesudah mengedit halaman HTML/CSS.
---

# functional-guard (Travel-Meta)

Pastikan perubahan UI atau CSS di `Travel-Meta` tidak merusak satu pun kontrak fungsional, script, atau halaman hasil generate otomatis.

## Daftar 21 Halaman Utama

`index.html`, `home2.html`, `homeblog.html`, `flights.html`, `hotels.html`, `car-rental.html`, `bike.html`, `taxi.html`, `tours.html`, `visa.html`, `blog-detail.html`, `category.html`, `search.html`, `about.html`, `contact.html`, `privacy.html`, `404.html`, `login.html`, `signin.html`, `dashboard.html`, `maintenance.html`.

## Langkah 1 — Cek Status Generated Sebelum Mengedit

- Cek folder `.github/` terlebih dahulu sebelum mengedit halaman kandidat generated seperti `dashboard.html`, `login.html`, `signin.html`, `maintenance.html`, `404.html`, `search.html`, atau `category.html`.
- Jika terbukti di-generate oleh `public-runner`/CMS, **jangan edit manual** kecuali diminta eksplisit oleh pengguna.
- Jangan edit `backup/**`, `.github/**`, atau `src/font/**`.

## Langkah 2 — Atribut HTML Wajib Dipertahankan

Verifikasi tidak ada penghapusan atau perubahan nama pada atribut berikut:
- `id`, `name`, `action`, `method`
- `data-bs-toggle`, `data-bs-target`, `data-bs-dismiss`
- `data-src`
- `aria-label`, `placeholder`, `required`

## Langkah 3 — Class, ID & Struktur Komponen Wajib

1. **lazysizes & shimmer:** `lazyload`, `lazy-effect`, `data-src`, base64 placeholder, `image-shimmer-effect`.
2. **Flatpickr & form kendaraan:** `lazy-date`, `flatpickr-time`, `#bikePickupDate`, `#bikeDropoffDate`, `#diffLocationToggle`, `#pickupCol`, `#dropoffCol`, `#dropoffInput`.
3. **Vanilla carousel:** `.vanilla-carousel`, `.vc-track`, `.vc-item`, `.vc-nav`, `.vc-prev`, `.vc-next`, `.vc-dots`.
4. **Interaksi umum:** `scroll-reveal`, `autocomplete-input`.
5. **Modal regional & `localStorage`:** `#regionalSettingsModal`, `#deskLangText`, `#deskCurrText`, `#mobLangText`, `#mobCurrText`, `.currency-option`, `.lang-option`, serta key `localStorage` yang dipakai.
6. **Script lokal/eksternal:** Bootstrap bundle, lazysizes, `src/js/main.js`, dan `src/js/*.js`.

## Format Laporan

- Status batch halaman (`PASS` / `RISK` / `SKIP-GENERATED`), daftar atribut/selector yang hilang atau berubah (jika ada), dan rekomendasi pemulihan sebelum commit.
