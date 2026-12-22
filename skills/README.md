# Skills — Travel-Meta

Koleksi skill terstruktur untuk agen AI dan developer saat bekerja pada website frontend publik `Travel-Meta` (Gojameka / TravelMeta MPA statis: HTML + `src/css/**` + `src/js/**`).

## Daftar Skill

| Skill | Lokasi | Fokus Utama |
|---|---|---|
| `frontend-security-audit` | `skills/frontend-security-audit/SKILL.md` | Audit keamanan HTML/CSS/JS publik (DOM XSS, secret leak, `localStorage`, link/form, SRI, script eksternal). |
| `bug-hunter` | `skills/bug-hunter/SKILL.md` | Deteksi bug UI/JS (null DOM, Flatpickr, lazysizes, `.vanilla-carousel`, modal regional, scroll-reveal, broken path). |
| `ui-antislop-check` | `skills/ui-antislop-check/SKILL.md` | Pemeriksaan kepatuhan `frontend-design.md` (BUKAN `design.md` admin CMS) dan aturan antislop. |
| `functional-guard` | `skills/functional-guard/SKILL.md` | Penjaga atribut, ID, class, komponen wajib, dan batas halaman generated di 21 halaman HTML `Travel-Meta`. |

## Batas File READ-ONLY (Dilarang Diedit)

- `backup/**`
- `.git/**` dan `.github/**` (workflow deploy/sync) tanpa instruksi eksplisit
- `src/font/**` (aset biner font)
- File HTML yang terbukti generated dari CMS/workflow (cek `.github/` terlebih dahulu; contoh kandidat: `dashboard.html`, `login.html`, `signin.html`, `maintenance.html`, `404.html`, `search.html`, `category.html`).

Jangan menyalin `AGENTS.md`, `frontend-design.md`, atau folder `skills/` ke dalam `src/` atau output publik.

## Cara Menautkan ke `AGENTS.md` (Opsional)

File `AGENTS.md` tidak diubah otomatis pada branch ini. Saat merge ke `main`, tambahkan bagian berikut ke `AGENTS.md`:

```markdown
## Daftar Skill Repo
- `skills/frontend-security-audit/SKILL.md` — audit keamanan HTML/CSS/JS publik.
- `skills/bug-hunter/SKILL.md` — pencarian bug JS/DOM dan kompatibilitas komponen frontend.
- `skills/ui-antislop-check/SKILL.md` — pemeriksaan tampilan sesuai `frontend-design.md` dan aturan antislop.
- `skills/functional-guard/SKILL.md` — penjaga atribut fungsional dan komponen wajib di 21 halaman HTML.
```
