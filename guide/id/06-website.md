# Chat di website Anda

## Empat cara menampilkannya

Pilih **Cara menampilkan** di **Pengaturan → Umum**:

| Cara menampilkan | Cocok untuk |
| --- | --- |
| **Di dalam isi halaman** | Halaman kontak: chat langsung ada di sana. |
| **Tombol chat mengambang** | Semua halaman: tombol bulat di pojok. |
| **Pop-up** | Hal penting: jendela di tengah halaman. |
| **Satu halaman penuh** | Tautan dari email, media sosial, dan kode QR. |

Untuk tombol dan pop-up, Anda juga bisa memilih sisinya, membuat chat terbuka sendiri lewat **Terbuka sendiri setelah (detik)** atau setelah
halaman digulir, dan memakai **Jarak di bawah tombol (px)** kalau pojok itu sudah ditempati yang lain. Jangan terbuka terlalu cepat: beri
pengunjung waktu untuk membaca dulu.

## Pasang di website

1. **Terbitkan** formulirnya.
2. Buka **Bagikan**, buka **Untuk developer**, lalu salin **Kode sematan**.
3. Berikan kepada orang yang mengelola website Anda. Cukup satu baris, di halamannya atau di layout yang dipakai semua halaman.

> [!TECHNICAL]
> Semua opsinya ada di dokumentasi developer: [Putting a form on the site](docs:chatflow/embedding).

Ini cukup sekali. Setelahnya, isi formulir dan bahkan halaman tempat tombolnya muncul bisa Anda ubah sendiri.

## Tautan atau kode QR

**Bagikan → Tautan formulir** selalu bisa dipakai, tanpa developer. **Unduh kode QR** memberi Anda gambar untuk dicetak.

Dengan **Isi jawaban lebih dulu lewat tautan**, sebagian jawaban sudah terisi, misalnya nama cabang di tautan yang dikirim cabang itu. Pengunjung
tetap bisa mengubahnya. Jangan pernah menaruh data pribadi di tautan.

## Tampil di: pilih halamannya

Tombol chat atau pop-up biasanya muncul di semua halaman. Untuk mengubahnya, buka **Pengaturan → Umum**, lalu cari **Tampil di**:

- **Semua halaman**
- **Halaman tertentu saja**: hanya halaman yang Anda tulis.
- **Semua halaman, kecuali yang ini**: di mana saja selain halaman yang Anda tulis.

![Tampil di, dengan daftar halaman dan tombol WhatsApp untuk halaman lain](../images/show-on-id.webp)

Tulis satu alamat per baris, atau tempel tautan dari browser:

| Anda menulis | Tempatnya |
| --- | --- |
| `/` | beranda |
| `/harga` | halaman itu saja |
| `/blog/*` | blog beserta semua halaman di bawahnya |

Kalau situs Anda memakai dua bahasa, tulis kedua alamatnya: `/harga` dan `/en/pricing`.

Formulir di dalam halaman dan tautan formulirnya sendiri selalu tampil.

## Di halaman lain: tombol WhatsApp

**Di halaman lain** menentukan yang dilihat pengunjung di halaman tanpa chat: **Tidak ada**, atau **Tombol kustom** di pojok yang sama.
Untuk WhatsApp:

1. **Label tombol**: `Tanya lewat WhatsApp`
2. **Tautan tombol**: `https://wa.me/6281234567890`, dengan nomor Anda sendiri
3. **Ikon tombol**: **WhatsApp**
4. Aktifkan **Buka tautan di tab baru** supaya halaman Anda tetap terbuka.

Nomor telepon (`tel:+6281234567890`), alamat email (`mailto:halo@example.com`), dan halaman di situs Anda (`/kontak`) juga bisa.

Klik **Terbitkan** supaya perubahannya berlaku.

## Melanjutkan nanti

Pengunjung yang pergi di tengah jalan bisa melanjutkan dari jawaban terakhirnya sampai 30 hari. Pengaturannya ada di **Pengaturan → Umum**,
bagian **Sesi dan lanjutan**. Matikan **Pengunjung bisa melanjutkan yang belum selesai** untuk formulir di perangkat yang dipakai bersama,
misalnya tablet di meja resepsionis.

Di bagian **Batas**, formulir bisa ditutup otomatis pada tanggal dan jam tertentu atau setelah sejumlah kiriman.
