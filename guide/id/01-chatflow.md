# Formulir chat (ChatFlow)

Formulir ChatFlow menanyakan pertanyaannya satu per satu, seperti obrolan. Anda menemukannya
di bawah **ChatFlow** pada menu samping: **Chat forms** untuk membuatnya dan **Chat submissions** untuk
membaca jawabannya.

## Membuat formulir

1. Buka **Chat forms** lalu klik **New form**.
2. Mulai dari kosong, pilih template, atau impor formulir yang diekspor seseorang.
3. Builder terbuka. Perubahan Anda tersimpan sendiri setiap beberapa detik; label di samping
   judul menampilkan **Saved** bila sudah tersimpan.

## Menyusun percakapan

- **Questions**: klik **Add field** untuk menambah pertanyaan setelah pertanyaan yang dipilih,
  seret pegangannya untuk mengubah urutan, dan ubah pertanyaan terpilih di sebelah kanan.
- **Endings**: apa yang dilihat pengunjung di akhir, atau halaman yang dituju. Tulis alamat
  halaman lengkap, diawali `https://`. Bila pengunjung tidak bisa diarahkan ke sana, alasannya
  tampil di bawah alamat itu.
- **Rules** (pada pertanyaan): nyalakan **Tampilkan pertanyaan ini hanya jika…** lalu pilih
  jawaban sebelumnya yang menentukannya; pengunjung lain melewati pertanyaan ini. Di bawahnya,
  **Setelah dijawab** bisa melompat ke pertanyaan lain atau mengakhiri chat. **Logic** menampilkan
  semua aturan dalam kalimat, dan bisa memilih akhir berdasarkan jawaban.
- **Design**: warna dan gaya, dengan tampilan chat di sebelahnya.
- **Settings**: tempat formulir tampil, penyimpanan, privasi, perlindungan spam dan teks chat.
- **Emails**: email ke tim Anda dan ke pengunjung setelah pengiriman. **Send a test** langsung
  menunjukkan apakah emailnya terkirim.

Pengunjung baru melihat perubahan setelah Anda klik **Publish**. Hal yang tidak akan berfungsi
ditampilkan dulu di sana: pertanyaan yang tidak pernah muncul, `{{tag}}` yang tidak cocok dengan
pertanyaan mana pun, alamat pengalihan yang belum lengkap, atau belum adanya email untuk tim Anda.
Formulir tetap bisa dipublikasikan.

## Membagikan

Tab **Share** berisi tautan formulir, kode QR dan kode untuk ditempel developer di situs.

## Memilih halaman tempat chat tampil

Biasanya tombol chat atau pop-up tampil di semua halaman situs. Untuk membatasinya, buka
**Pengaturan → Umum**, lalu cari **Tampil di**:

- **Semua halaman**: tampil di mana saja.
- **Halaman tertentu saja**: hanya di halaman yang Anda tulis.
- **Semua halaman, kecuali yang ini**: di mana saja selain halaman yang Anda tulis.

Tulis satu alamat halaman per baris. Anda juga bisa menempel tautan lengkap dari browser.

| Yang ditulis | Halamannya |
| --- | --- |
| `/` | beranda |
| `/harga` | halaman situsanda.com/harga |
| `/blog/*` | situsanda.com/blog beserta semua halaman di bawahnya |

Kalau situs Anda punya dua bahasa, alamatnya ditulis sendiri-sendiri: tambahkan `/harga` dan
`/en/pricing`.

**Di halaman lain** menentukan apa yang muncul di halaman tanpa chat: **Tidak ada**, atau **Tombol
kustom** di pojok yang sama. Contohnya, untuk tombol WhatsApp:

1. **Label tombol**: `Tanya lewat WhatsApp`.
2. **Tautan tombol**: `https://wa.me/` diikuti nomor Anda dengan kode negara, misalnya
   `https://wa.me/6281234567890`. Tautan email (`mailto:`), telepon (`tel:`), atau halaman juga bisa.
3. **Ikon tombol**: WhatsApp. Pilih **Tanpa ikon, tampilkan labelnya** kalau ingin menampilkan teksnya.
4. Nyalakan **Buka tautan di tab baru** supaya halaman Anda tetap terbuka.

Setelah itu klik **Publish**. Yang perlu diketahui:

- Developer cukup memasang chat satu kali di layout situs. Selanjutnya Anda yang memilih halamannya di sini.
- Pengunjung yang pindah ke halaman tanpa chat tidak kehilangan jawabannya dan bisa melanjutkan nanti.
- Formulir yang dipasang di dalam halaman dan tautan formulirnya selalu tampil.
- Tombol di situs Anda yang dibuat untuk membuka chat tetap berfungsi di semua halaman.

## Membaca kiriman

**Chat submissions** menampilkan jawaban, terbaru di atas. Yang belum dibaca bertanda titik. Buka
sebuah kiriman untuk membaca jawaban, menambah catatan pribadi, mengubah status atau mengirim
ulang email-nya. Jika ada email yang gagal terkirim, dashboard dan halaman
ini memberi tahu. Klik **Lihat yang gagal terkirim**, buka kirimannya, lalu pilih **Retry** di tab
**Emails**. Jawabannya tetap tersimpan meskipun emailnya gagal. Tab **Details** menunjukkan asal pengunjung: halaman, kampanye, dan parameter di
alamatnya. **Export CSV** mengunduh kiriman satu formulir untuk spreadsheet.
