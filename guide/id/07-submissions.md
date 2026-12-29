# Kiriman

**Chat submissions** berisi semua jawaban, yang terbaru di atas. Yang belum dibaca diberi titik.

![Kotak masuk dengan tab, pencarian, dan filter](../images/inbox-id.webp)

## Status

| Tab | Artinya |
| --- | --- |
| Completed | Pengunjung sudah selesai. |
| Partial | Sudah mulai, dan mungkin masih kembali. |
| Abandoned | Berhenti; tidak ada kelanjutan selama 30 hari. |
| Spam | Terlihat seperti bot, atau Anda yang menandainya. [Selengkapnya](08-privacy-spam.md) |
| Tempat sampah | Sudah Anda buang. |

Obrolan yang belum selesai tetap bisa jadi calon pelanggan: kalau alamat emailnya sudah diisi, Anda bisa menghubunginya.

## Mencari

- **All forms** membatasi daftar ke satu formulir.
- **Search answers…** mencari nama, alamat email, atau kata di dalam jawaban.
- **Filters** berisi tanggal, sudah atau belum dibaca, berbintang, dan email yang gagal terkirim. Setelah memilih formulir, Anda juga bisa
  menyaring berdasarkan jawaban, misalnya *budget is more than 50000000*.

**Reset filters** menampilkan semuanya lagi.

## Membaca satu kiriman

Klik kirimannya. Tab-tabnya berisi **Answers** (jawaban), **Conversation** (seluruh obrolan), **Detail** tentang
[asal pengunjung](08-privacy-spam.md), dan **Emails** yang sudah dikirim. Di samping, Anda bisa mengganti **Status** dan menulis
**Notes** untuk rekan kerja; pengunjung tidak pernah melihatnya. Bintang menandai kiriman yang ingin Anda temukan lagi.

Untuk mengurus beberapa sekaligus, centang di daftar, lalu pakai bilah yang muncul: tandai sudah dibaca, kirim ulang email, atau
pindahkan ke tempat sampah.

Di tempat sampah, kiriman bisa Anda **Pulihkan** atau hapus dengan **Delete permanently**. Yang terakhir tidak bisa dibatalkan.

## Email yang gagal terkirim

Dashboard dan kotak masuk memberi tahu kalau ada email yang gagal. Jawabannya sendiri aman.

- *Sedang dicoba lagi*: tunggu saja. ChatFlow mencoba sendiri selama kira-kira sehari.
- *Gagal terkirim*: klik **Lihat yang gagal terkirim**, buka kirimannya, lalu di tab **Emails** klik **Retry**. Kalau tetap gagal, minta
  developer memeriksa pengaturan emailnya.

## CSV untuk spreadsheet

1. Atur filternya, atau centang kiriman yang Anda perlukan.
2. Klik **Ekspor CSV**, lalu pilih formulirnya. Tiap formulir punya file sendiri, karena kolomnya adalah pertanyaannya.
3. Kalau di Excel semuanya masuk ke satu kolom, pilih **Semicolon (Excel in many locales)** sebagai pemisah.
4. Klik **Create export**, lalu **Download CSV**. Tautannya hanya berlaku untuk Anda, selama 24 jam.

File ini berisi data pribadi. Hapus kalau sudah tidak diperlukan.
