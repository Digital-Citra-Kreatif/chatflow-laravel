# Masalah umum

## Chat tidak muncul di website

- Apakah formulirnya sudah diterbitkan? Labelnya harus **Tayang**.
- Apakah halaman ini termasuk di **Tampil di** pada **Pengaturan → Tempat tampil**? Periksa ejaannya, juga awalan bahasa seperti `/en`.
- Apakah kode sematan sudah dipasang di halaman ini?

## Perubahan saya tidak terlihat

Klik **Terbitkan**: sebelum itu, perubahan masih berupa draf. Kalau tetap belum muncul, mungkin situs Anda menyimpan salinan halamannya. Minta
developer membersihkan cache halaman.

## Saya tidak menerima email

1. Lihat di **Kiriman chat** apakah kirimannya ada. Kalau masuk ke **Spam**, email memang tidak dikirim.
2. Buka kirimannya, lalu lihat **Email**. Kalau tertulis terkirim, periksa folder spam di email Anda.
3. Kalau tidak ada email yang tercantum, lihat **Email** di formulirnya: apakah tombol di sebelahnya aktif, **Ke** terisi, dan syarat di **Hanya jika jawabannya cocok** cocok?
4. Pakai **Kirim tes** untuk melihat apakah situsnya memang bisa mengirim email.

## Ada pertanyaan yang tidak pernah muncul

Buka **Logika**: masalahnya tercantum di bagian atas. Sering kali nilai di syaratnya keliru, atau dipakai **adalah** padahal **Pilih beberapa** perlu
**memuat**. [Selengkapnya tentang aturan](03-rules.md)

## Di pesan ada bagian kosong, bukan nama

Kata di dalam `{{…}}` harus **Kunci isian** pertanyaannya, bukan labelnya. Kalau pertanyaannya boleh dilewati, siapkan kata pengganti:
`{{nama|Kak}}`.

## Pengunjung tidak dibawa ke halaman saya

Alamatnya harus lengkap dan diawali `https://`. Kalau ada yang salah, penjelasannya tertulis di penutup itu.

## "Draf belum tersimpan"

Ada isian yang tidak bisa disimpan. Pesannya menyebut isian mana saja: klik salah satu untuk langsung ke sana. Di isian itu tertulis apa yang perlu
diubah, dan tabnya diberi tanda merah. Yang sudah Anda ketik tidak hilang, dan formulir tersimpan sendiri begitu semuanya benar.

## "Admin lain sedang mengubah formulir ini"

Rekan kerja sedang membuka formulir ini, jadi untuk sementara Anda hanya bisa melihat-lihat. Begitu mereka menutupnya, isian bisa
diubah lagi dengan sendirinya. Yang sudah Anda ketik tetap ada.

## "Orang lain sudah menyimpan formulir ini"

Rekan kerja, atau Anda sendiri di tab lain, menyimpan formulir yang sama. **Muat versi mereka** membuang perubahan terakhir Anda. **Pertahankan versi saya**
menimpa perubahan mereka. Kalau ragu, tanyakan dulu.

## Pengunjung diminta menunggu

Terlalu banyak chat datang dari alamat yang sama dalam waktu singkat, misalnya dari satu kantor. Dalam sepuluh menit akan normal kembali. Kalau
sering terjadi, naikkan batasnya di **Pengaturan → Perlindungan spam**, atau minta bantuan developer.

## Formulir tidak bisa dihapus

Formulir yang masih punya kiriman tidak bisa dihapus permanen. Biarkan di tempat sampah, atau hapus dulu kirimannya.
