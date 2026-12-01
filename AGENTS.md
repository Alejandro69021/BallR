# ProspekBola — Pedoman Desain Anti-AI-Slop & Arsitektur UI

Setiap perubahan antarmuka di repositori `D:\BallR` wajib mematuhi `docs/BRAND_SPEC.md`, aturan kontras WCAG di `src/test/designTokens.test.jsx`, dan prinsip anti-AI-slop dari **Impeccable** (`pbakaus/impeccable`) serta **Hallmark** (`Nutlope/hallmark`).

## 1. Prinsip Anti-AI-Slop (Wajib)
- **Tes tukar logo**: Jika sebuah bagian halaman bisa ditukar logonya dengan produk SaaS lain tanpa terasa aneh, desain itu gagal. Setiap layar harus terasa seperti **paspor sepak bola dan catatan teknis lapangan**, bukan template dashboard generik.
- **Dilarang memakai dot-pill AI di atas H1**: Jangan memasang kapsul membulat dengan titik menyala di atas judul hero. Gunakan garis editorial tipis dan label tipografi tegas.
- **Hentikan sindrom kotak-dalam-kotak**: Jangan membungkus setiap blok dengan `rounded-panel border bg-panel` berulang-ulang. Gunakan pembatas garis tipis (`border-t` / `border-b` / `divide-y`), ritme ruang kosong, dan permukaan datar editorial.
- **Hindari grid kartu bernomor `01 / 02 / 03` yang seragam**: Pecah repetisi antara seksi menggunakan tabel editorial, daftar bergaris, atau tata letak asimetris.
- **Batasi badge dan chip**: Maksimal 1 indikator status per baris utama. Jangan menumpuk 3–4 badge sekaligus dalam satu baris.
- **Palet gelap harus bernuansa malam lapangan**: Di `[data-surface="dark"]`, gunakan rona hijau-gelap lapangan yang hangat (`#09110D`, `#0E1914`, `#15241D`), bukan abu-biru slate generik.
- **Gaya teks UI**: Hindari tanda kurung untuk penjelasan tambahan di teks UI. Tulis langsung dengan kalimat singkat, aktif, dan ramah pelatih.

## 2. Mode Permukaan (Impeccable)
- **Halaman Depan (`/`) — Mode Persuade**: Ekspresif, editorial, kontras tinggi dengan Pitch `#0B3A2A`, Bib `#D2F23F`, dan Chalk `#F4F5EE`.
- **Halaman Kerja (`/beranda`, `/skuad`, `/laga`, `/pencatatan`, `/taktik`) — Mode Operate**: Tenang, mudah dipindai, minim dekorasi, fokus pada tugas pelatih dan angka tabular.
- **Laporan A4 & Paspor (`/laporan`, `/pemain/:id`) — Mode Read**: Netral seperti kertas cetak, hirarki tipografi jelas, bebas gangguan visual.

## 3. Primitif Interaktif (Base UI)
- Paket `@base-ui/react` terpasang sebagai fondasi primitif tanpa gaya bawaan untuk komponen interaktif (`Dialog`, `Select`, `Menu`, `Tabs`, `Popover`) di `src/components/ui/`.
- Selalu terapkan token desain ProspekBola (`bg-panel`, `border-line`, `text-1`, `text-2`, `bg-brand`) tanpa hex hard-coded dan tanpa kelas `dark:` atau `text-xs` di luar pengecualian `designTokens.test.jsx`.

## 4. Verifikasi Wajib Sebelum Selesai
1. Jalankan `npm run lint` dan pastikan exit 0.
2. Jalankan `npm run build` dan pastikan exit 0.
3. Jalankan pengujian Vitest terkait termasuk `designTokens.test.jsx` dan `brandTokens.test.js`.
