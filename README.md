# Sakti Bagja — Creative Portfolio

Redesign portfolio statis berbasis HTML, CSS, dan Vanilla JavaScript. Kompatibel dengan GitHub Pages.

## 1. Struktur file

```text
sakti-portfolio-redesign/
├── index.html
├── style.css
├── script.js
├── images/       # Letakkan foto, thumbnail project, dan sertifikat di sini
└── dokumen/      # Letakkan file CV PDF di sini
```

## 2. Memasukkan aset lama

Salin folder `images` dan `dokumen` dari website lama ke folder project ini. Nama file yang dipakai oleh halaman saat ini:

- `images/Fotoprofil.jpg`
- `images/GambarProyek.png`
- `images/proyek-akademis.png`
- `images/Sertifikat kompetensi.png`
- `images/Sertifikat Orientasi akademik.png`
- `images/SertifikatUjikomSMK.jpg`
- `images/SertifikatPKL.jpg`
- `images/Sertifikat Seminar Motivasi.png`
- `images/Sertifikat wajib entrepreneur.png`
- `dokumen/CV TERBARU SAKTI 2025 (2).pdf`

Jika nama atau ekstensi file milikmu berbeda, ubah `src` di `index.html` atau `image` pada data project di `script.js` agar cocok.

## 3. Cara menambah project

Buka `script.js`, cari array `PROJECTS`, lalu tambahkan objek baru. Contoh:

```js
{
  id: 'campaign-brand-x',
  title: 'Campaign Brand X',
  category: ['marketing'], // bisa satu atau beberapa: web | design | marketing | academic
  categoryLabel: 'MARKETING',
  year: '2026',
  description: 'Deskripsi singkat project dan tujuan yang ingin dicapai.',
  image: 'images/projects/campaign-brand-x.jpg',
  visual: 'BRAND X',
  color: '#ffb18f',
  role: 'Content planning & creative execution',
  tools: ['Canva', 'CapCut', 'Instagram'],
  features: ['Content planning', 'Campaign visual', 'Social media execution'],
  github: '',
  demo: ''
}
```

Nilai `category` bisa berupa satu kategori (`'web'`) atau beberapa kategori (`['web', 'academic']`) jika project memang cocok di lebih dari satu kategori. Pastikan `id` unik. Simpan gambar di `images/projects/` dan gunakan path relatif. Jika project bukan website, isi `github` dan `demo` dengan string kosong.

## 4. Menjalankan lokal

Cara paling mudah: buka folder ini menggunakan VS Code, lalu jalankan `index.html` dengan ekstensi Live Server. Website juga bisa dibuka langsung di browser.

## 5. Deploy ke GitHub Pages

1. Salin file `index.html`, `style.css`, `script.js`, folder `images`, dan `dokumen` ke repository GitHub yang digunakan untuk portfolio.
2. Commit dan push perubahan.
3. Buka repository → **Settings** → **Pages**.
4. Pada Build and deployment, pilih **Deploy from a branch**.
5. Pilih branch `main` dan folder `/ (root)`, lalu Save.
6. Tunggu proses deployment selesai.

GitHub Pages hanya menyajikan file statis. PHP, Laravel, dan MySQL tidak dijalankan di GitHub Pages.

## 6. Catatan penting

- Form kontak masih menggunakan endpoint Formspree yang ada pada HTML lama: `https://formspree.io/f/xldnykvl`. Pastikan endpoint tersebut masih aktif dan milik pemilik website.
- Link CV dan file gambar perlu tersedia di repository agar dapat dimuat di website.
- Link GitHub project lama dipertahankan sesuai HTML yang diberikan.
- Font Google dan Font Awesome dimuat dari CDN; jika ingin website sepenuhnya offline, unduh aset tersebut dan host secara lokal.
- Informasi kontak dan lokasi ditampilkan sesuai file portfolio yang diberikan. Periksa kembali sebelum website dipublikasikan.
