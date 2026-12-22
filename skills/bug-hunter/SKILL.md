---
name: bug-hunter
description: Pencarian bug HTML, CSS, dan Vanilla JS pada website publik Travel-Meta (null DOM, lazysizes, Flatpickr, .vanilla-carousel, scroll-reveal, modal regional localStorage, dan broken asset path). Gunakan saat investigasi error console atau sebelum merge batch halaman.
---

# bug-hunter (Travel-Meta)

Temukan bug tampilan dan fungsional pada `Travel-Meta` per batch halaman tanpa melakukan refactor JS di luar instruksi.

## Ruang Lingkup & Batas

- **Target:** `*.html` di root (per batch, bukan 21 halaman sekaligus), `src/css/**`, dan `src/js/**` hanya bila benar-benar diperlukan untuk perbaikan perilaku.
- **READ-ONLY:** `backup/**`, `.git/**`, `.github/**`, `src/font/**`, dan file HTML yang generated dari CMS/workflow (cek `.github/` lebih dulu).

## Langkah Pemeriksaan

1. **Null DOM & Error Console**
   - Cek skrip di `src/js/main.js` dan `src/js/*.js` yang mengasumsikan elemen tertentu selalu ada di semua 21 halaman tanpa null check (mis. `#bikePickupDate`, `#diffLocationToggle`, atau `.vanilla-carousel`).
   - Pastikan pemanggilan `JSON.parse` / baca-tulis `localStorage` pada modal regional (`#regionalSettingsModal`) dibungkus `try/catch` agar aman di mode private browser.

2. **Komponen Interaktif**
   - **lazysizes:** pastikan `<img>` memiliki class `lazyload` / `lazy-effect`, `data-src` valid, dan placeholder base64 tidak rusak; cek tidak ada gambar stuck di shimmer (`image-shimmer-effect`).
   - **Flatpickr:** cek inisialisasi `lazy-date`, `flatpickr-time`, `#bikePickupDate`, `#bikeDropoffDate`, serta logika toggle `#diffLocationToggle` pada `#pickupCol`, `#dropoffCol`, dan `#dropoffInput`.
   - **Carousel:** cek `.vanilla-carousel` dengan `.vc-track`, `.vc-item`, `.vc-nav`, `.vc-prev`, `.vc-next`, `.vc-dots` terhadap edge case 0/1 item, resize layar, dan klik cepat.
   - **Scroll Reveal & Autocomplete:** pastikan elemen `.scroll-reveal` tidak terjebak `opacity: 0` dan `.autocomplete-input` menangani input kosong/karakter khusus.
   - **Bootstrap Modal/Collapse:** pastikan target `data-bs-target` sesuai `id` elemen dan atribut `data-bs-toggle` / `data-bs-dismiss` konsisten.

3. **Asset & Link Path**
   - Pastikan path lokal ke `src/css/**`, `src/js/**`, `src/font/**`, dan tautan antar halaman `.html` valid dan case-sensitive (penting untuk Linux/GitHub Pages).

4. **Laporan & Verifikasi**
   - Sebutkan halaman/file terdampak, baris/selector, langkah reproduksi, perbaikan minimal, serta checklist uji browser (desktop + mobile, console bebas error).
