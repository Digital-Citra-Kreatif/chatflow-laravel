# Kiriman

**Kiriman chat** berisi semua jawaban, yang terbaru di atas. Yang belum dibaca diberi titik.

![Kotak masuk dengan tab, pencarian, dan filter](../images/inbox-id.webp)

## Status

| Tab | Artinya |
| --- | --- |
| Selesai | Pengunjung sudah selesai. |
| Belum selesai | Sudah mulai, dan mungkin masih kembali. |
| Ditinggalkan | Berhenti; tidak ada kelanjutan selama 30 hari. |
| Spam | Terlihat seperti bot, atau Anda yang menandainya. [Selengkapnya](08-privacy-spam.md) |

Jika Anda menandai kiriman sebagai **Spam** atau **Ditinggalkan**, lampirannya akan dihapus permanen.
Jika ingin memulihkan kiriman yang sudah selesai beserta lampirannya nanti, pindahkan ke tempat sampah.
Batas waktu penyimpanan dan penghapusan permanen tetap berlaku.

Obrolan yang belum selesai tetap bisa jadi calon pelanggan: kalau alamat emailnya sudah diisi, Anda bisa menghubunginya.

## Mencari

- **Semua formulir** membatasi daftar ke satu formulir.
- **Cari jawaban…** mencari nama, alamat email, atau kata di dalam jawaban.
- **Filter** berisi tanggal, sudah atau belum dibaca, berbintang, dan email yang gagal terkirim. Setelah memilih formulir, Anda juga bisa
  menyaring berdasarkan jawaban, misalnya *budget lebih dari 50000000*.

**Bersihkan filter** menampilkan semuanya lagi.

## Membaca satu kiriman

Klik kirimannya. Tab-tabnya berisi **Jawaban** (jawaban), **Percakapan** (seluruh obrolan), **Detail** tentang
[asal pengunjung](08-privacy-spam.md), dan **Email** yang sudah dikirim. Di samping, Anda bisa mengganti **Status** dan menulis
**Catatan** untuk rekan kerja; pengunjung tidak pernah melihatnya. Bintang menandai kiriman yang ingin Anda temukan lagi.

Untuk mengurus beberapa sekaligus, centang di daftar, lalu pakai bilah yang muncul: tandai sudah dibaca, kirim ulang email, atau
pindahkan ke tempat sampah.

Yang sudah dibuang ada di **Tempat sampah**, di kanan atas daftar. Di sana kiriman bisa Anda **Pulihkan** atau **Hapus permanen**. Yang terakhir tidak bisa dibatalkan.

## Email yang gagal terkirim

Dashboard dan kotak masuk memberi tahu kalau ada email yang gagal. Jawabannya sendiri aman.

- *Sedang dicoba lagi*: tunggu saja. ChatFlow mencoba sendiri selama kira-kira sehari.
- *Gagal terkirim*: klik **Lihat yang gagal terkirim**, buka kirimannya, lalu di tab **Email** klik **Coba lagi**. Kalau tetap gagal, minta
  developer memeriksa pengaturan emailnya.

## CSV untuk spreadsheet

1. Atur filternya, atau centang kiriman yang Anda perlukan.
2. Klik **Ekspor CSV**, lalu pilih formulirnya. Tiap formulir punya file sendiri, karena kolomnya adalah pertanyaannya.
3. Kalau di Excel semuanya masuk ke satu kolom, pilih **Titik koma (untuk Excel berbahasa Indonesia)** sebagai pemisah.
4. Klik **Buat ekspor**, lalu **Unduh CSV**. Tautannya hanya berlaku untuk Anda, selama 24 jam.

File ini berisi data pribadi. Hapus kalau sudah tidak diperlukan.
