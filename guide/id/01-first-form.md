# Formulir chat pertama Anda

Formulir chat bertanya satu per satu, seperti obrolan. Dalam sepuluh menit, halaman ini mengajak Anda membuat formulir yang
langsung bisa dipakai: pengunjung mengisi nama, alamat email, dan pertanyaan, lalu Anda menerima email.

Semuanya ada di bawah **ChatFlow** pada menu samping: **Formulir chat** untuk membuat formulir, **Kiriman chat** untuk membaca
jawabannya.

## 1. Buat formulirnya

Buka **Formulir chat**, lalu klik **Formulir baru**. Pilihannya:

- **Mulai dari kosong**: sapaan dan penutup sudah ada, tinggal ditambah pertanyaan. Untuk sekarang, pilih yang ini.
- **Pakai template**: contoh yang sudah jadi, misalnya permintaan kontak atau janji temu. Ubah sesuka Anda.
- **Pilih file**: formulir yang pernah diekspor dari ChatFlow.

Builder pun terbuka. Isi **Nama formulir** dengan `Kontak`.

## 2. Tambahkan pertanyaan

![Builder: daftar pertanyaan di kiri, pengaturan pertanyaan yang dipilih di kanan](../images/builder-id.webp)

Di kiri ada pertanyaan sesuai urutannya, di kanan pengaturan pertanyaan yang sedang dipilih.

1. Klik **Tambah isian**, pilih **Teks pendek**. Di **Pesan bot**, tulis `Hai! Siapa nama Anda?`, lalu aktifkan **Wajib**.
2. Klik **Tambah isian** lagi, pilih **Email**. Tulis `Salam kenal, {{nama}}. Apa alamat email Anda?`, lalu aktifkan **Wajib**.
3. Tambahkan **Teks panjang** dengan pesan `Apa yang bisa kami bantu?`

`{{nama}}` mengulang jawaban sebelumnya. Kata di dalam kurung kurawal adalah **Kunci isian** pertanyaan itu, yang ada di tab
**Lanjutan**. Pilih pertanyaan pertama, lalu ganti kuncinya menjadi `nama`.

Pertanyaan baru muncul di bawah pertanyaan yang sedang dipilih. Seret pegangan di sampingnya untuk memindahkan. Tidak ada tombol
simpan: begitu perubahan tersimpan, tulisan **Tersimpan** muncul di bagian atas.

## 3. Tulis penutupnya

Buka **Penutup**, lalu tulis pesan untuk pengunjung yang sudah selesai, misalnya `Terima kasih! Kami balas paling lambat satu hari
kerja.`

## 4. Terima lewat email

Buka **Email**. Di bagian **Notifikasi admin**, klik **Tambah email admin**, lalu isi **Ke** dengan alamat Anda. Subjek dan pesannya
sudah siap pakai: semua jawaban tercantum di sana.

## 5. Coba dulu

Buka **Pratinjau**, lalu ikuti obrolannya seperti pengunjung. Jawaban di sini tidak dikirim dan tidak disimpan.

## 6. Terbitkan

Klik **Terbitkan**. Anda akan melihat dulu hal-hal yang mungkin belum beres, misalnya email tanpa alamat tujuan. Setelah
dikonfirmasi, label di atas berubah menjadi **Tayang**.

Pengunjung hanya melihat versi yang sudah diterbitkan. Kalau nanti ada yang Anda ubah, labelnya menjadi **Ada perubahan** sampai
Anda menerbitkannya lagi. Pengunjung yang sedang mengisi tetap memakai versi yang sama sampai selesai.

## 7. Bagikan

Buka **Bagikan**. **Tautan formulir** adalah halaman khusus untuk formulir ini: kirim tautannya atau cetak kode QR-nya. Ingin
menampilkan chat di website? Baca [Chat di website Anda](06-website.md).

Isi sendiri formulirnya sekali lewat tautan itu. Jawabannya masuk ke **Kiriman chat** dan ke email Anda.

## Mengubah formulir di kemudian hari

- **Urungkan** dan **Ulangi** di bagian atas membatalkan atau mengembalikan perubahan.
- Di daftar formulir, menu di ujung baris berisi **Duplikat**, **Ekspor JSON** untuk memakai formulir di situs lain, dan
  **Pindahkan ke tempat sampah**.
- Formulir di tempat sampah langsung offline, tetapi kirimannya tetap ada. **Pulihkan** untuk mengembalikannya. Kalau tadinya
  tayang, formulir langsung tayang lagi.
- Selama rekan kerja membuka formulir yang sama, Anda hanya bisa melihatnya. Begitu mereka menutupnya, formulir bisa
  diubah lagi.

Selanjutnya: [Pertanyaan](02-questions.md), semua jenisnya dan kapan memakainya.
