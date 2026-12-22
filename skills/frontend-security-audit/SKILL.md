---
name: frontend-security-audit
description: Audit keamanan frontend statis Travel-Meta (*.html di root, src/css/**, src/js/**) untuk DOM XSS, hardcoded secret/token, penggunaan localStorage, keamanan form/link eksternal, dan integritas script. Gunakan sebelum merge perubahan JS/HTML publik.
---

# frontend-security-audit (Travel-Meta)

Audit keamanan website publik Gojameka / TravelMeta (`Travel-Meta`) secara fokus tanpa menyentuh file READ-ONLY dan tanpa menjalankan deploy/sync.

## Ruang Lingkup & Batas

- **Boleh diaudit:** `*.html` di root (sesuai batch target), `src/css/**`, `src/js/**`.
- **READ-ONLY (jangan ubah):** `backup/**`, `.git/**`, `.github/**`, `src/font/**`, serta halaman HTML yang terbukti generated dari CMS/workflow.
- Jangan menyalin `frontend-design.md`, `AGENTS.md`, atau `skills/` ke `src/` maupun output publik.

## Checklist Pemeriksaan Keamanan

1. **DOM XSS & Eksekusi Dinamis**
   - Cari assignment dinamis ke `innerHTML`, `outerHTML`, `insertAdjacentHTML`, serta `document.write`/`document.writeln` pada `src/js/**` dan inline `<script>` HTML. Pastikan data dari URL query (`location.search`), hash, `localStorage`, atau respons API di-escape atau memakai `textContent`.
   - Larang `eval()`, `new Function()`, dan `Function()` dengan input dinamis.
   - Periksa atribut inline event handler atau pembuatan URL (`href`/`src`/`window.open`) yang berpotensi menerima skema `javascript:` atau `data:`.

2. **Kebocoran Secret & Data Sensitif**
   - Cek tidak ada token GitHub, API key privat, blok private key PEM, password, atau kredensial backend yang ter-hardcode di file HTML maupun `src/js/**` publik.
   - Cek penggunaan `localStorage`: hanya boleh menyimpan preferensi non-sensitif (mis. bahasa/mata uang pada modal regional); dilarang menyimpan token auth, password, PAT, JWT, atau API key (`js-localstorage-sensitive-key`).
   - Jika menemukan nilai secret, **jangan salin nilainya** ke laporan — laporkan nama file, baris, dan jenisnya saja.

3. **Link, Form, dan Script Eksternal**
   - Periksa seluruh `<a target="_blank">` agar memiliki `rel="noopener noreferrer"`.
   - Periksa atribut `action` dan `method` pada form (mis. pencarian, kontak, login) agar memakai endpoint HTTPS valid dan tidak membocorkan data sensitif via query string GET.
   - Catat script/CDN eksternal (Bootstrap bundle, lazysizes, dll.) yang belum memiliki SRI (`integrity` + `crossorigin`) atau berasal dari domain tak diharapkan.

4. **Pelaporan Temuan**
   - Kelompokkan berdasarkan keparahan (`CRITICAL`, `HIGH`, `MEDIUM`, `LOW`) dengan file, baris, CWE terkait, dampak, dan rekomendasi perbaikan minimal tanpa merusak `src/js/main.js`.
