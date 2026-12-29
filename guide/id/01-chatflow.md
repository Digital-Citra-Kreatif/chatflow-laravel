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

## Membaca kiriman

**Chat submissions** menampilkan jawaban, terbaru di atas. Yang belum dibaca bertanda titik. Buka
sebuah kiriman untuk membaca jawaban, menambah catatan pribadi, mengubah status atau mengirim
ulang email-nya. Jika ada email yang gagal terkirim, dashboard dan halaman
ini memberi tahu. Klik **Lihat yang gagal terkirim**, buka kirimannya, lalu pilih **Retry** di tab
**Emails**. Jawabannya tetap tersimpan meskipun emailnya gagal. Tab **Details** menunjukkan asal pengunjung: halaman, kampanye, dan parameter di
alamatnya. **Export CSV** mengunduh kiriman satu formulir untuk spreadsheet.
