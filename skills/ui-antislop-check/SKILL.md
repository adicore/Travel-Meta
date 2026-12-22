---
name: ui-antislop-check
description: Pemeriksaan migrasi dan perubahan tampilan UI website publik Travel-Meta berdasarkan frontend-design.md (BUKAN design.md admin CMS) serta aturan antislop, token warna, tipografi Plus Jakarta Sans, dan alur batch halaman.
---

# ui-antislop-check (Travel-Meta)

Gunakan skill ini untuk semua tugas tampilan frontend pada `Travel-Meta`.

## Aturan Desain Wajib

- **Wajib baca `frontend-design.md`** sebelum mengubah atau menilai tampilan.
- **Jangan memakai `design.md` admin CMS** dari `dashboard_travego` atau `dashboard-pusat` untuk halaman publik `Travel-Meta`.
- Lakukan migrasi/perubahan UI **per batch halaman** — jangan sekaligus 21 halaman dalam satu sesi.
- Jangan menyalin `frontend-design.md` atau `AGENTS.md` ke `src/` maupun output publik.

## Checklist Kepatuhan Antislop & Token

1. **Tipografi & Angka**
   - Hanya gunakan satu keluarga font: **Plus Jakarta Sans** (aset lokal di `src/font/**` — jangan ubah file font biner).
   - Pastikan angka harga, tanggal, durasi, atau statistik memakai `tabular-nums`.

2. **Warna & Permukaan**
   - Gunakan token warna hangat sesuai `frontend-design.md` dengan satu warna aksen utama: `--accent: #1B6B58`.
   - Radius komponen konsisten pada `6px` / `8px`.
   - **Dilarang:** shadow dekoratif, gradient UI, dan emoji sebagai pengganti ikon UI.

3. **Bahasa Copy & Konsistensi**
   - Pertahankan bahasa copy UI yang sudah ada pada halaman (campuran Indonesia/Inggris) kecuali pengguna meminta secara eksplisit.
   - Jangan mengubah struktur copy SEO/heading penting tanpa alasan.

4. **Batas Edit & Aksesibilitas**
   - Jangan edit `backup/**`, `.github/**`, `src/font/**`, atau HTML generated.
   - Cek kontras teks terhadap latar, ukuran area tap di mobile, fokus keyboard, dan kerapian layout tanpa overflow horizontal.

5. **Laporan**
   - Daftarkan halaman dalam batch yang diperiksa, daftar pelanggaran `frontend-design.md` (file + selector), serta saran koreksi CSS minimal di `src/css/**` atau markup terkait.
