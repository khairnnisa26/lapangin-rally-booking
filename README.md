# Lapangin Rally Booking

Buatkan aplikasi web booking lapangan bernama "lapang.in" untuk lapangan futsal dan badminton.

Teknis:

- Satu file HTML (HTML, CSS, JavaScript dalam satu file), tanpa backend.

- Bahasa antarmuka: Bahasa Indonesia.

- Responsif untuk HP dan desktop, mendukung mode terang dan gelap.

- Data disimpan di memori JavaScript (mockup), tidak perlu database.

Pengguna (2 peran, dipilih di halaman login):

1. Client: mencari dan memesan lapangan.

2. Admin: mengelola lapangan dan pesanan.

Halaman Client:

- Cari lapangan: kartu lapangan (nama, olahraga, lokasi, harga per jam) dengan filter Semua / Futsal / Badminton.

- Pesan: pilih tanggal (7 hari ke depan) dan jam (08:00–22:00, boleh lebih dari satu jam). Jam yang sudah dipesan ditandai dan tidak bisa dipilih. Tampilkan total harga, lalu tombol "Pesan sekarang".

- Pesanan saya: riwayat booking dengan status (Menunggu, Dikonfirmasi, Dibatalkan). Pesanan berstatus Menunggu bisa dibatalkan.

Halaman Admin:

- Dashboard: statistik (pendapatan terkonfirmasi, total pesanan, pesanan menunggu, lapangan aktif) dan 5 pesanan terbaru.

- Lapangan: tabel lapangan, form tambah lapangan (nama, olahraga, harga per jam), tombol aktifkan/nonaktifkan.

- Semua pesanan: tabel pesanan dengan tombol Konfirmasi dan Batalkan.

Data mockup:

- 6 lapangan di Makassar (3 futsal, 3 badminton, 1 di antaranya nonaktif).

- 6 pesanan contoh dengan berbagai status dan beberapa pemesan.

Aturan:

- Pesanan baru dari client berstatus "Menunggu" dan langsung muncul di halaman admin.

- Lapangan nonaktif tidak tampil di sisi client.

- Navigasi berbeda untuk tiap peran, dan halaman yang bukan haknya tidak bisa dibuka.

- Validasi form sederhana dengan pesan yang jelas (toast).

Desain:

- Suasana olahraga yang bersih: biru lapangan sebagai warna utama, jam terpesan bergaris diagonal abu-abu.

- Satu jenis font untuk judul dan satu untuk isi, tombol dengan aksi yang jelas (contoh: "Pesan sekarang", "Konfirmasi").

This project was built with [Lovable](https://lovable.dev).

**Live app**: https://lapangin-rally-booking.lovable.app

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/042ede12-6c9e-453d-87bc-3584969aa5af).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
