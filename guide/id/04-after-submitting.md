# Setelah formulir dikirim

Begitu pengunjung selesai, beberapa hal bisa terjadi sekaligus: mereka membaca pesan atau dibawa ke sebuah halaman, Anda menerima
email, dan mereka juga. Apa pun yang terjadi berikutnya, jawabannya sudah disimpan lebih dulu.

## Penutup

Penutup adalah hal terakhir yang dilihat pengunjung. Buka **Endings**; satu formulir bisa punya sampai dua puluh penutup.

**Ending type** ada dua:

- **Show a thank-you message**: tulis pesannya di **Messages (one per line)**. `{{nama}}` juga bisa dipakai di sini.
- **Go to a page or WhatsApp**: tulis alamat lengkapnya di **Redirect URL**, diawali `https://`.

Pengunjung mendapat penutup dari [aturan atau outcome](03-rules.md) kalau ada. Kalau tidak, dipakai **Default ending** yang
ada di bagian atas.

Di sana Anda juga memilih yang terjadi **After the last question**: **Submit automatically** (langsung terkirim), **Show a Submit
button** (ada tombol kirim), atau **Show the answers for review, then Submit** (periksa dulu, baru kirim). Yang terakhir paling cocok untuk
pesanan dan janji temu.

### Lanjut di WhatsApp

Arahkan ke `https://wa.me/` ditambah nomor Anda dengan kode negara, tanpa `+` atau `0` di depan:

```text
https://wa.me/6281234567890?text=Halo, saya {{nama}} dan ingin bertanya tentang {{topik}}
```

WhatsApp terbuka dengan pesan yang sudah terisi; pengunjung tinggal mengirimnya. Jawaban mereka sudah ada di kotak masuk Anda.

### Bawa jawaban ke halaman berikutnya

Aktifkan **Add answers to the link**, lalu tulis field key-nya. Halaman tujuan menerimanya lewat alamat, misalnya `?nama=Rina`.
Jangan sertakan jawaban yang bersifat pribadi, karena alamat tersimpan di riwayat browser.

Kalau alamatnya tidak bisa dipakai, alasannya tertulis di penutup itu, dan pengunjung melihat pesannya sebagai gantinya.

## Email untuk tim Anda

Di **Emails**, bagian **Admin notifications**, klik **Add admin email**:

- **Ke**, **Cc**, dan **Bcc**: pisahkan beberapa alamat dengan koma.
- **Subject** dan **Message**: `{{all_answers}}` adalah tabel semua jawaban, `{{nama}}` satu jawaban, `{{admin_link}}` tautan ke
  kirimannya.
- **Reply-to**: tulis `{{email}}`, dan balasan Anda langsung sampai ke pengunjung.
- **Delay (seconds)**: kirim belakangan, paling lama satu hari.
- **Only when the answers match**: kirim hanya untuk jawaban tertentu.

**Also notify when a visitor leaves contact details but does not finish** memberi tahu Anda tentang orang yang berhenti di tengah jalan.

## Email untuk pengunjung

Di bagian **Autoresponders**, klik **Add autoresponder**. **Send to the address in** menunjuk ke pertanyaan email di formulir, jadi
pertanyaan itu harus ada. Konfirmasi dengan `{{all_answers}}` memberi mereka salinan jawabannya.

Dengan **Send only the first autoresponder that matches**, Anda bisa menulis satu email untuk tiap situasi dan menaruh yang umum paling bawah.

## Email untuk seluruh situs

Di sebagian situs ada juga **Pengaturan → Notifikasi email**. Satu aturan di sana bisa mengabari orang yang sama setiap kali ada kiriman
baru dari formulir mana pun, jadi Anda tidak perlu mengaturnya satu per satu.

- **Email milik formulir** cocok untuk satu formulir, untuk semua email ke pengunjung, dan untuk calon pelanggan yang tidak boleh terlewat.
  Kalau gagal, pengiriman dicoba lagi otomatis selama kira-kira sehari.
- **Aturan untuk seluruh situs** cocok untuk satu kabar singkat tentang semua formulir. Emailnya tidak dicoba lagi secara otomatis. Sesekali
  buka **Riwayat pengiriman**, lalu klik **Coba lagi** pada yang gagal. Yang berstatus *Belum terkonfirmasi* tidak bisa dikirim ulang; cek
  kirimannya langsung di kotak masuk formulir.

Cara membuat aturan:

1. Klik **Buat notifikasi**, lalu pilih pemicu **ChatFlow · New chat submission / Kiriman chat baru**.
2. Pilih penerimanya. `submission_viewers` berarti semua orang yang boleh melihat kiriman di panel.
3. Untuk semua formulir, biarkan kondisinya kosong. Untuk satu formulir, klik **Tambah kondisi**, lalu isi `form_id` `=` nomor formulirnya.
   Nomor itu ada di bagian atas tab **Emails** dan tidak berubah walau nama formulir diganti.
4. Periksa pesannya dalam kedua bahasa, nyalakan **Aktif**, lalu simpan.

Orang yang tercantum di email formulir dan juga di aturan akan menerima dua email. Hapus dari salah satunya. Halamannya tidak ada? Minta akses
ke administrator Anda.

## Semuanya sekaligus

*Permintaan penawaran: tim sales menerima yang nilainya besar, pengunjung menerima konfirmasi, dan semua lanjut di WhatsApp.*

1. **Endings**: satu penutup, **Go to a page or WhatsApp**, dengan alamat WhatsApp Anda.
2. **Emails**: satu email admin ke kantor, tanpa syarat.
3. Email admin kedua ke tim sales, dengan **Only when the answers match**: budget **is more than** 50000000.
4. Satu autoresponder: `Terima kasih {{nama}}, ini yang Anda kirimkan:` dan `{{all_answers}}`.

## Uji emailnya

**Preview** menampilkan email dengan jawaban contoh. **Send a test** benar-benar mengirimnya dan langsung memberi tahu apakah berhasil. Yang
diuji adalah versi yang *sudah diterbitkan*, jadi terbitkan dulu.

Kalau sebuah email gagal terkirim, ChatFlow terus mencoba selama kira-kira sehari. [Yang Anda lihat saat itu](07-submissions.md).
