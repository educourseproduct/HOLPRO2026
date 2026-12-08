# 🧸 Toyverse Adventure HoliCamp 2026: Scripting Web

> **Toy vs Tech: Learn, Play, & Understand the Digital Playzone**
> *Every Toy Has A Mission, Every Kid Has A Future!*

Repositori ini berisi proyek **Scripting Web** untuk Holiday Program **Toyverse Adventure HoliCamp** dari [educourse.id](https://educourse.id).
Murid membangun website 3 halaman bertema dunia mainan sambil belajar **HTML, CSS, dan JavaScript**, dengan pesan kesadaran digital di setiap halaman.

🔗 **Demo:** https://educourseproduct.github.io/HOLPRO2026/ *(aktif jika GitHub Pages dinyalakan di Settings → Pages)*

---

## 📅 Info Program

| | |
|---|---|
| **Periode** | 28 Desember 2026 – 13 Januari 2027 |
| **Pekan 1** | 28–30 Desember 2026 |
| **Pekan 2** | 4–6 Januari 2027 |
| **Pekan 3** | 11–13 Januari 2027 |
| **Durasi** | 60 menit per sesi (10.00–11.00 atau 15.00–16.00 WIB) |
| **Peserta** | Usia 5–18 tahun, online dan offline |
| **Paket** | 1 pekan (3 sesi) atau 3 pekan (9 sesi), Single atau Duo |

**Murid 1 pekan** menyelesaikan **1 halaman utuh** dalam 3 sesi.
**Murid 3 pekan** menambah satu halaman tiap pekan, sehingga di akhir program punya **website lengkap 3 halaman** yang saling terhubung.

---

## 🗺️ Halaman Website

| Pekan | Halaman | Isi | Interaksi JavaScript |
|---|---|---|---|
| 1 | `index.html`: **Beranda Toyverse** | Hero "TOY VERSE", Toy Squad, Journey into Toyverse | Hitung mundur, carousel Toy Squad, slider zona, tap robot (koin dan energi mata) |
| 2 | `museum.html`: **Museum Toy vs Tech** | Galeri 12 mainan klasik dan digital, tabel perbandingan, voting | Filter galeri, pop-up detail dan tips, voting dengan bar persentase |
| 3 | `safezone.html`: **Safe Zone** | Mesin kapsul tips, kuis Toy Guardian, sertifikat | Tips acak (`Math.random`), kuis dengan skor, sertifikat nama dan pangkat |

---

## 📚 Rencana Sesi

| Tanggal | Judul STEAM | Konsep Pemrograman |
|---|---|---|
| Sen, 28 Des 2026 | Toyverse Gate: Membangun Kerangka Dunia Mainan | HTML dasar: struktur, heading, gambar, link, `nav`, `section`, `class`, `id` |
| Sel, 29 Des 2026 | Toy Paint Studio: Mewarnai Dunia Mainan | CSS: selector, variabel `:root`, Google Fonts, gradien, `text-shadow`, flexbox, `@keyframes` |
| Rab, 30 Des 2026 | Robo Power On: Menghidupkan Toyverse | JS: variabel, `getElementById`, `addEventListener`, `setInterval`, modulo, `classList` |
| Sen, 4 Jan 2027 | Museum Toy vs Tech: Membuka Ruang Pameran | HTML: link antarhalaman, atribut `data-*`, `table` |
| Sel, 5 Jan 2027 | Gallery Designer: Menata Rak Museum | CSS: `grid`, `transform`, `:hover`, `position: fixed` (pop-up) |
| Rab, 6 Jan 2027 | Smart Curator: Museum yang Bisa Diajak Bicara | JS: `querySelectorAll`, `forEach`, `dataset`, `if/else`, persentase |
| Sen, 11 Jan 2027 | Safe Zone HQ: Markas Toy Guardian | HTML: `button`, `input`, struktur kuis, `data-benar` |
| Sel, 12 Jan 2027 | Capsule Machine Craft: Merakit Mesin Kapsul | CSS: menggambar dengan bentuk, `position: absolute`, animasi, kelas status |
| Rab, 13 Jan 2027 | Guardian Graduation: Ujian Akhir Toy Guardian | JS: array, `Math.random`, `setTimeout`, skor, `disabled`, validasi `input` |

---

## 📁 Struktur Folder

```
HOLPRO2026/
├── index.html        # Pekan 1: Beranda
├── style.css         # gaya dasar, dipakai semua halaman
├── script.js
├── museum.html       # Pekan 2: Museum Toy vs Tech
├── museum.css
├── museum.js
├── safezone.html     # Pekan 3: Safe Zone
├── safezone.css
├── safezone.js
└── assets/           # gambar SVG (robot, kubus, kapsul, dll.)
```

`style.css` berisi warna, font, navbar, tombol, dan footer yang dipakai bersama. Setiap halaman punya file CSS dan JS sendiri.

---

## 🚀 Cara Menjalankan

1. Unduh repositori ini (**Code → Download ZIP**) lalu ekstrak, atau clone:
   ```bash
   git clone https://github.com/educourseproduct/HOLPRO2026.git
   ```
2. Buka foldernya di **Visual Studio Code**.
3. Pasang ekstensi **Live Server**, klik kanan `index.html`, lalu pilih **Open with Live Server**.
4. Pastikan komputer **terhubung internet**, karena font (Google Fonts) dan foto mainan dimuat dari internet.

---

## 🛡️ Pesan Kesadaran Digital

Setiap halaman menyelipkan kebiasaan aman di dunia digital:

- **Beranda:** energi mata habis saat tap robot terus-menerus, waktunya istirahat.
- **Museum:** setiap mainan punya *Tips Toy Guardian* (data pribadi, izin unduh aplikasi, privasi foto).
- **Safe Zone:** kuis situasi digital, dan sertifikat hanya memakai **nama panggilan**, bukan data pribadi lengkap.

---

## 🙏 Kredit

- Foto mainan dari [Unsplash](https://unsplash.com) (Unsplash License).
- Font: [Bungee](https://fonts.google.com/specimen/Bungee), [Caveat Brush](https://fonts.google.com/specimen/Caveat+Brush), [Nunito](https://fonts.google.com/specimen/Nunito) dari Google Fonts.
- Ilustrasi SVG dibuat khusus untuk Toyverse.

---

<p align="center">Dibuat oleh <b>educourse.id</b> · Toyverse Adventure HoliCamp 2026</p>
