# API GENZCAM

1. Di **SQL Editor** proyek Supabase, jalankan seluruh isi `src/api/database.sql`. Skrip membuat tabel, fungsi penghitung penggunaan, dan bucket privat `genzcam-shares`.
2. Di root proyek, isi `.env.local` atau `.env` dengan `SUPABASE_URL=https://PROJECT_REF.supabase.co` dan `SUPABASE_SECRET_KEY=sb_secret_...`. Jangan gunakan awalan `VITE_` untuk key dan jangan commit file tersebut.
3. Jalankan ulang `npm run dev`, lalu buka `http://localhost:3000/api/health`. Respons `{"ok":true,"storage":"supabase"}` berarti koneksi ke tabel frame berhasil.
4. Buat frame baru melalui aplikasi, restart server, dan cek ulang galeri. Frame bawaan tetap di kode; tidak perlu diimpor ke database.

| Endpoint | Fungsi |
| --- | --- |
| `GET /api/health` | Status penyimpanan dan koneksi database |
| `GET`, `POST /api/frames` | Daftar dan buat frame kustom |
| `POST /api/frames/:id/use` | Tambah jumlah pemakaian secara atomik |
| `POST /api/shares` | Buat tautan foto QR |
| `GET`, `DELETE /api/shares/:token` | Baca atau hapus foto lewat token rahasia |
| `POST /api/checkout`, `POST /api/checkout/:orderId/confirm` | Simulasi pesanan dan konfirmasi (pengembangan saja) |

Gunakan Node.js 22.18+ untuk menjalankan server. Jika kedua variabel Supabase kosong, mode pengembangan menggunakan memori dan perubahan hilang saat restart. Produksi (`npm run build` lalu `npm start`) membutuhkan kedua variabel. Data yang sebelumnya hanya ada di memori tidak otomatis dipindahkan.

Foto QR tidak diunggah sampai pengguna membuat tautan. Siapa pun yang memiliki tautan dapat melihat dan menghapus foto. Tautan berhenti berfungsi setelah tiga hari. Saat Express berjalan, proses pembersihan menghapus file kedaluwarsa dan metadata secara berkala; ketika Express berhenti, pembersihan berlanjut saat dinyalakan kembali. Rate limit QR lokal per proses.

Checkout belum terhubung ke penyedia pembayaran. Jangan memakai konfirmasi demo untuk transaksi sungguhan. Framework tetap React/Vite + Express.
