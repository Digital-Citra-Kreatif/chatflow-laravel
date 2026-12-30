# Setelah formulir dikirim

Begitu pengunjung selesai, beberapa hal bisa terjadi sekaligus: mereka membaca pesan atau dibawa ke sebuah halaman, Anda menerima
email, dan mereka juga. Apa pun yang terjadi berikutnya, jawabannya sudah disimpan lebih dulu.

## Penutup

Penutup adalah hal terakhir yang dilihat pengunjung. Buka **Penutup**; satu formulir bisa punya sampai dua puluh penutup.

**Jenis penutup** ada dua:

- **Tampilkan pesan terima kasih**: tulis pesannya di **Pesan (satu per baris)**. `{{nama}}` juga bisa dipakai di sini.
- **Buka halaman atau WhatsApp**: tulis alamat lengkapnya di **URL tujuan**, diawali `https://`.

Pengunjung mendapat penutup dari [aturan atau hasil](03-rules.md) kalau ada. Kalau tidak, dipakai **Penutup bawaan** yang
ada di bagian atas.

Di sana Anda juga memilih yang terjadi **Setelah pertanyaan terakhir**: **Kirim otomatis** (langsung terkirim), **Tampilkan tombol Kirim** (ada tombol kirim), atau **Tampilkan jawaban untuk diperiksa, lalu Kirim** (periksa dulu, baru kirim). Yang terakhir paling cocok untuk
pesanan dan janji temu.

### Lanjut di WhatsApp

Arahkan ke `https://wa.me/` ditambah nomor Anda dengan kode negara, tanpa `+` atau `0` di depan:

```text
https://wa.me/6281234567890?text=Halo, saya {{nama}} dan ingin bertanya tentang {{topik}}
```

WhatsApp terbuka dengan pesan yang sudah terisi; pengunjung tinggal mengirimnya. Jawaban mereka sudah ada di kotak masuk Anda.

### Bawa jawaban ke halaman berikutnya

Aktifkan **Tambahkan jawaban ke tautan**, lalu tulis kunci isiannya. Halaman tujuan menerimanya lewat alamat, misalnya `?nama=Rina`.
Jangan sertakan jawaban yang bersifat pribadi, karena alamat tersimpan di riwayat browser.

Kalau alamatnya tidak bisa dipakai, alasannya tertulis di penutup itu, dan pengunjung melihat pesannya sebagai gantinya.

## Email untuk tim Anda

Di **Email**, bagian **Notifikasi admin**, klik **Tambah email admin**:

- **Ke**, **Cc**, dan **Bcc**: pisahkan beberapa alamat dengan koma.
- **Subjek** dan **Pesan**: `{{all_answers}}` adalah tabel semua jawaban, `{{nama}}` satu jawaban, `{{admin_link}}` tautan ke
  kirimannya.
- **Balas ke**: tulis `{{email}}`, dan balasan Anda langsung sampai ke pengunjung.
- **Jeda (detik)**: kirim belakangan, paling lama satu hari.
- **Hanya jika jawabannya cocok**: kirim hanya untuk jawaban tertentu.

**Beri tahu juga saat pengunjung meninggalkan kontak tetapi tidak selesai mengisi** memberi tahu Anda tentang orang yang berhenti di tengah jalan.

## Email untuk pengunjung

Di bagian **Balasan otomatis**, klik **Tambah balasan otomatis**. **Kirim ke alamat di** menunjuk ke pertanyaan email di formulir, jadi
pertanyaan itu harus ada. Konfirmasi dengan `{{all_answers}}` memberi mereka salinan jawabannya.

Dengan **Kirim hanya balasan otomatis pertama yang cocok**, Anda bisa menulis satu email untuk tiap situasi dan menaruh yang umum paling bawah.

## Email untuk seluruh situs

Di sebagian situs ada juga **Pengaturan → Notifikasi email**. Satu aturan di sana bisa mengabari orang yang sama setiap kali ada kiriman
baru dari formulir mana pun, jadi Anda tidak perlu mengaturnya satu per satu.

- **Email milik formulir** cocok untuk satu formulir, untuk semua email ke pengunjung, dan untuk calon pelanggan yang tidak boleh terlewat.
  Kalau gagal, pengiriman dicoba lagi otomatis selama kira-kira sehari.
- **Aturan untuk seluruh situs** cocok untuk satu kabar singkat tentang semua formulir. Emailnya tidak dicoba lagi secara otomatis. Sesekali
  buka **Riwayat pengiriman**, lalu klik **Coba lagi** pada yang gagal. Yang berstatus *Belum terkonfirmasi* tidak bisa dikirim ulang; cek
  kirimannya langsung di kotak masuk formulir.

Cara membuat aturan:

1. Klik **Notifikasi baru**, lalu pilih pemicu **ChatFlow · Kiriman chat baru**.
2. Pilih penerimanya. **Staf yang bisa melihat kiriman chat** berarti semua orang yang boleh melihatnya di panel.
3. Untuk semua formulir, biarkan syaratnya kosong. Untuk satu formulir, klik **Tambah syarat**, biarkan **Formulir** **adalah**, lalu
   pilih formulirnya. Aturan tetap berlaku walau nama formulir diganti.
4. Periksa pesannya dalam kedua bahasa, nyalakan **Aktif**, lalu simpan.

Orang yang tercantum di email formulir dan juga di aturan akan menerima dua email. Hapus dari salah satunya. Halamannya tidak ada? Minta akses
ke administrator Anda.

## Semuanya sekaligus

*Permintaan penawaran: tim sales menerima yang nilainya besar, pengunjung menerima konfirmasi, dan semua lanjut di WhatsApp.*

1. **Penutup**: satu penutup, **Buka halaman atau WhatsApp**, dengan alamat WhatsApp Anda.
2. **Email**: satu email admin ke kantor, tanpa syarat.
3. Email admin kedua ke tim sales, dengan **Hanya jika jawabannya cocok**: budget **lebih dari** 50000000.
4. Satu balasan otomatis: `Terima kasih {{nama}}, ini yang Anda kirimkan:` dan `{{all_answers}}`.

## Uji emailnya

**Pratinjau** menampilkan email dengan jawaban contoh. **Kirim percobaan** benar-benar mengirimnya dan langsung memberi tahu apakah berhasil. Yang
diuji adalah versi yang *sudah diterbitkan*, jadi terbitkan dulu.

Kalau sebuah email gagal terkirim, ChatFlow terus mencoba selama kira-kira sehari. [Yang Anda lihat saat itu](07-submissions.md).
