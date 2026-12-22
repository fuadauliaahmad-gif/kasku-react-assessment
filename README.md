# KasKu Tracker — Front-End Assessment Project

Aplikasi manajemen keuangan pribadi berbasis **React JS + Pure CSS** dengan penyimpanan lokal (`localStorage`).

## Fitur Utama

- **CRUD Lengkap**: Tambah, lihat, edit, dan hapus transaksi dengan modal konfirmasi & notifikasi toast.
- **Form & Validasi**: Input terkontrol dengan validasi real-time per field (judul, nominal, tanggal, kategori, catatan).
- **Searching**: Pencarian langsung berdasarkan judul, kategori, atau catatan.
- **Filter**: Filter berdasarkan tipe transaksi (`Pemasukan` / `Pengeluaran`) dan kategori.
- **Sorting**: Urutkan berdasarkan tanggal (terbaru/terlama), nominal (tertinggi/terendah), dan judul (A–Z / Z–A).
- **Pagination**: Navigasi halaman lengkap dengan opsi jumlah data per halaman (`5`, `8`, `12`).


## Cara Menjalankan di Lokal

```bash
npm install
npm run dev
```

Lalu buka URL localhost yang muncul di terminal (biasanya `http://localhost:5173`).

==============================================================================================================================

Selanjutnya, saya mengembangkan Kasku Tracker menggunakan React.js.

React.js merupakan JavaScript Library yang digunakan untuk membangun antarmuka pengguna atau User Interface.

Berbeda dengan versi sebelumnya, pada versi React saya menggunakan pendekatan Component-Based Architecture.

Artinya, tampilan aplikasi dibagi menjadi beberapa komponen agar kode lebih terstruktur dan mudah dikelola.

Dalam pengembangannya, saya mempelajari beberapa konsep React, seperti:

1. JSX untuk menulis struktur tampilan.
2. Component untuk membagi bagian aplikasi.
3. Props untuk mengirim data antar-komponen.
4. useState untuk mengelola data yang berubah.
5. useEffect untuk menjalankan efek tertentu dalam aplikasi.

Dengan React, saya dapat mengelola tampilan dan data aplikasi secara lebih terstruktur.

==============================================================================================================================

Yang lu gunakan adalah Browser **LocalStorage API.**
## LocalStorage API adalah fitur penyimpanan di browser (bagian dari Web Storage API) yang memungkinkan situs web menyimpan data berbentuk pasangan kunci-nilai (key-value) secara lokal dan tetap bertahan meski tab atau browser ditutup

**Kasku Tracker saat ini menggunakan LocalStorage API sebagai media penyimpanan data transaksi di browser. Saya menggunakan React State untuk mengelola perubahan data dan useEffect untuk menyimpan perubahan transaksi ke LocalStorage. Data juga dikonversi menggunakan JSON.stringify dan JSON.parse.**

==============================================================================================================================

Teknologi penyimpanan Kasku Tracker

Bagian :	Teknologi
Framework :	Next.js
Bahasa :	JavaScript
Pengelolaan data :	React State
Penyimpanan :	LocalStorage API
Data awal :	seedTransactions.js
Format penyimpanan :	JSON

## Lu menggunakan key:
'kasku_transactions_v1'

## Data transaksi disimpan menggunakan:

localStorage.setItem(
    'kasku_transactions_v1',
    JSON.stringify(transactions)
);