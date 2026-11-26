# rizqiramadhn — GitHub Pages

Versi frontend statis dari Digital Showcase. Tampilan dijalankan oleh GitHub Pages, sedangkan data kategori, aplikasi, dan pengaturan tetap dibaca dari Google Sheets melalui Google Apps Script.

## Isi foldeer

- `index.html` — halaman utama statis (semua halaman dirender melalui parameter `?page=`).
- `assets/css/styles.css` — stylesheet.
- `assets/js/app.js` — UI, pencarian, filter, detail aplikasi, dan bahasa.
- `assets/js/config.js` — URL backend yang perlu diisi.
- `Code.gs` — pembaruan backend Apps Script untuk menyediakan endpoint JSONP.
- `Database.gs` — fungsi akses Google Sheets yang sudah ada.

## 1. Siapkan backend Google Apps Script

1. Buka project Google Apps Script yang saat ini digunakan.
2. Buka file `Code.gs` dan ganti isinya dengan `Code.gs` dari paket ini.
3. Pastikan file `Database.gs` di project Apps Script tetap tersedia (tidak perlu dibuat ulang jika sudah ada).
4. Pastikan Script Property `DATABASE_ID` sudah diisi dengan ID Google Spreadsheet.
5. Klik **Deploy → Manage deployments → Edit** pada deployment Web App yang digunakan.
6. Pilih **Execute as: Me** dan **Who has access: Anyone** (jika kebijakan akun mengizinkan).
7. Klik **Deploy** dan salin URL yang berakhiran `/exec`.

Endpoint frontend akan meminta data dengan parameter `?action=data&callback=...`. Permintaan hanya untuk membaca data; operasi edit spreadsheet tidak diekspos oleh endpoint ini.

## 2. Isi URL backend

URL deployment yang kamu kirim sebelumnya sudah saya masukkan ke `assets/js/config.js`. Jika kelak membuat deployment baru, ganti nilai `BACKEND_URL` dengan URL `/exec` yang baru.

Jangan memasukkan URL editor Apps Script atau URL Google Drive.

## 3. Upload ke GitHub Pages

1. Buat repository GitHub baru, misalnya `portfolio`.
2. Upload seluruh isi folder ini ke root repository (pastikan `index.html` berada di root).
3. Buka **Settings → Pages**.
4. Pada **Build and deployment**, pilih **Deploy from a branch**.
5. Pilih branch `main` dan folder `/ (root)`, lalu klik **Save**.
6. Tunggu proses publikasi selesai. GitHub akan menampilkan alamat Pages.

## 4. Catatan penting

- Navigasi menggunakan parameter query `?page=home`, `?page=applications`, `?page=about`, dan `?page=app&slug=...`, sehingga tidak memerlukan rewrite server.
- Google Apps Script tetap menjadi backend. Jika endpoint backend tidak dapat diakses publik, data tidak akan muncul di GitHub Pages.
- Setelah mengubah `Code.gs`, lakukan update deployment agar perubahan endpoint aktif.
- Pengaturan akses `Anyone` mungkin dibatasi oleh administrator Google Workspace.
- `Code.gs` dan `Database.gs` dalam paket ini adalah file backend; jangan upload kredensial atau Script Properties ke repository.
