# Matematika Ceria

Website belajar matematika untuk siswa kelas 1–2 SD. Dibuat dengan HTML, CSS, dan JavaScript biasa (tanpa framework), sehingga dapat di-hosting gratis menggunakan GitHub Pages.

## Struktur folder

- `index.html` — halaman utama
- `assets/css/style.css` — tampilan website
- `assets/js/app.js` — navigasi materi, kuis, dan penilaian otomatis
- `materi/*.js` — isi setiap materi dan bank soal

## Menjalankan di komputer

Buka `index.html` di browser. Untuk pengalaman pengembangan yang lebih baik, gunakan ekstensi Live Server di VS Code.

## Upload ke GitHub Pages

1. Buat repository GitHub, misalnya `matematika-ceria`.
2. Upload seluruh isi folder ini (bukan hanya `index.html`) ke root repository.
3. Buka **Settings → Pages**.
4. Pada **Build and deployment**, pilih **Deploy from a branch**.
5. Pilih branch `main` dan folder `/ (root)`, lalu klik **Save**.
6. Tunggu proses deployment selesai. Website akan tersedia di `https://USERNAME.github.io/NAMA-REPOSITORY/`.

## Menambah materi baru

1. Salin salah satu file di folder `materi/`, lalu ubah ID, judul, pengantar, poin, contoh, dan soal.
2. Setiap soal memiliki `tanya`, empat `pilihan`, `kunci` (indeks jawaban mulai dari 0), dan `bahas`.
3. Tambahkan pemanggilan file baru di `index.html`, sebelum `assets/js/app.js`. Contoh:
   `<script src="materi/membandingkan-bilangan.js"></script>`

Catatan: nilai dihitung di browser dan tidak disimpan ke server. Jika ingin menyimpan riwayat nilai setiap siswa, dibutuhkan layanan database/backend tambahan.
