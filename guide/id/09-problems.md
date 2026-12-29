# Masalah umum

## Chat tidak muncul di website

- Apakah formulirnya sudah diterbitkan? Labelnya harus **Live**.
- Apakah halaman ini termasuk di **Tampil di** pada **Pengaturan → Umum**? Periksa ejaannya, juga awalan bahasa seperti `/en`.
- Apakah kode embed sudah dipasang di halaman ini?

## Perubahan saya tidak terlihat

Klik **Terbitkan**: sebelum itu, perubahan masih berupa draf. Kalau tetap belum muncul, mungkin situs Anda menyimpan salinan halamannya. Minta
developer membersihkan cache halaman.

## Saya tidak menerima email

1. Lihat di **Chat submissions** apakah kirimannya ada. Kalau masuk ke **Spam**, email memang tidak dikirim.
2. Buka kirimannya, lalu lihat **Emails**. Kalau tertulis terkirim, periksa folder spam di email Anda.
3. Kalau tidak ada email yang tercantum, lihat **Emails** di formulirnya: apakah **Enabled** aktif, **Ke** terisi, dan syarat di **Only when the
   answers match** cocok?
4. Pakai **Send a test** untuk melihat apakah situsnya memang bisa mengirim email.

## Ada pertanyaan yang tidak pernah muncul

Buka **Logic**: masalahnya tercantum di bagian atas. Sering kali nilai di syaratnya keliru, atau dipakai **is** padahal multiple choice perlu
**contains**. [Selengkapnya tentang aturan](03-rules.md)

## Di pesan ada bagian kosong, bukan nama

Kata di dalam `{{…}}` harus **Field key** pertanyaannya, bukan labelnya. Kalau pertanyaannya boleh dilewati, siapkan kata pengganti:
`{{nama|Kak}}`.

## Pengunjung tidak dibawa ke halaman saya

Alamatnya harus lengkap dan diawali `https://`. Kalau ada yang salah, penjelasannya tertulis di penutup itu.

## "Someone else saved this form"

Rekan kerja, atau Anda sendiri di tab lain, menyimpan formulir yang sama. **Load their version** membuang perubahan terakhir Anda. **Keep mine**
menimpa perubahan mereka. Kalau ragu, tanyakan dulu.

## Pengunjung diminta menunggu

Terlalu banyak chat datang dari alamat yang sama dalam waktu singkat, misalnya dari satu kantor. Dalam sepuluh menit akan normal kembali. Kalau
sering terjadi, naikkan batasnya di **Pengaturan → Spam**, atau minta bantuan developer.

## Formulir tidak bisa dihapus

Formulir yang masih punya kiriman tidak bisa dihapus permanen. Biarkan di tempat sampah, atau hapus dulu kirimannya.
