# Aturan: obrolan yang menyesuaikan jawaban

Tanpa aturan, semua orang mendapat pertanyaan yang sama dengan urutan yang sama. Dengan aturan, chat hanya menanyakan yang perlu.
Aturan ada di tab **Aturan** pada setiap pertanyaan. Tab **Logika** menampilkan semuanya sekaligus dalam kalimat biasa, lengkap dengan
peringatan kalau ada yang keliru.

## Bertanya hanya kalau perlu

*Tanyakan nama perusahaan hanya kepada pengunjung yang mewakili perusahaan.*

1. Tambahkan pertanyaan **Ya / Tidak**: `Apakah ini untuk perusahaan?`
2. Di bawahnya, tambahkan **Teks pendek**: `Apa nama perusahaannya?`
3. Pilih pertanyaan kedua, buka **Aturan**, lalu aktifkan **Tampilkan pertanyaan ini hanya jika…**
4. Pilih pertanyaan `Apakah ini untuk perusahaan?`, lalu **adalah**, lalu **Ya**.

![Pertanyaan yang hanya muncul setelah jawaban tertentu](../images/rules-id.webp)

Pengunjung lain langsung ke pertanyaan berikutnya. Yang bisa dipilih hanya pertanyaan yang lebih awal, karena chat belum tahu
jawaban yang belum diberikan.

Untuk kebanyakan formulir, pengaturan ini saja sudah cukup. Kalau pengunjung kembali dan mengganti jawabannya menjadi Tidak, nama
perusahaannya ikut dihapus.

## Lebih dari satu syarat

*Tawarkan kunjungan hanya kepada perusahaan dengan minimal 50 orang.*

Klik **Syarat** untuk menambah baris, lalu tentukan syaratnya:

- **Semua ini terpenuhi**: semua harus cocok. Perusahaan **adalah** Ya, *dan* jumlah orang **minimal** 50.
- **Salah satu terpenuhi**: satu saja yang cocok sudah cukup.

**Grup** berfungsi seperti tanda kurung, untuk syarat "A, dan salah satu dari B atau C".

Yang perlu diingat:

- Untuk **Pilih beberapa** pakai **mengandung**, bukan **adalah**: "minat mengandung Taman".
- Untuk teks, huruf besar dan kecil dibedakan: `Jakarta` tidak sama dengan `jakarta`. Kalau bisa, jadikan pilihan saja.
- **kosong** dan **sudah dijawab** memeriksa apakah pertanyaannya dilewati.
- **berusia minimal (tahun)** dipakai untuk tanggal lahir.

## Melakukan sesuatu setelah dijawab

**Setelah dijawab** berjalan begitu pertanyaannya terjawab. Klik **Tambah aturan**: **Jika** syaratnya terpenuhi, **Maka** lakukan ini:

| Tindakan | |
| --- | --- |
| **Lanjut ke** | Lompat ke pertanyaan lain di depan dan lewati yang di antaranya. |
| **Akhiri dengan** | Selesai sekarang, dengan penutup pilihan Anda. |
| **Tampilkan**, **Sembunyikan** | Munculkan atau sembunyikan pertanyaan berikutnya. |
| **Wajibkan**, **Jangan wajibkan** | Ubah wajib tidaknya sebuah pertanyaan. |
| **Atur variabel** | Catat sesuatu, lihat di bawah. |

*Tutup dengan sopan kalau Anda tidak bisa membantu.*

1. Buat **Pilih satu** `Anda di kota mana?` dengan salah satu pilihan `Kota lain`.
2. Di **Penutup**, tambahkan penutup: `Maaf, layanan kami belum sampai di sana.`
3. Di pertanyaannya, buka **Aturan**, lalu klik **Tambah aturan**: kalau jawabannya **adalah** `Kota lain`, maka **Akhiri dengan** penutup itu.

Untuk lompatan yang bergantung pada satu pilihan ada jalan pintas: **Lainnya** pada pilihan itu, lalu **Kalau dipilih, lanjut ke**.

## Menghitung skor

*Sarankan paket berdasarkan beberapa jawaban.*

1. Di **Logika**, klik **Tambah variabel**: kunci `skor`, jenis **Angka**, nilai awal `0`.
2. Di tiap pertanyaan, tambahkan aturan, misalnya: kalau jawabannya **adalah** `Setiap hari`, maka **Atur variabel** `skor` **ditambah** `3`.
3. Buat satu penutup untuk setiap saran.
4. Di **Logika → Hasil**, klik **Tambah hasil**: **Akhiri dengan** "Premium" kalau variabel `skor` **minimal** 6.

Hasil diperiksa dari atas ke bawah, dan yang pertama cocok yang dipakai. Kalau tidak ada yang cocok, pengunjung mendapat
penutup utama.

## Menghitung harga

**Angka hasil hitungan** menghitung rumus dari jawaban sebelumnya:

```text
answer.orang * 150000 + variable.tambahan
```

`answer.orang` adalah jawaban untuk pertanyaan dengan kunci isian `orang`, `variable.tambahan` sebuah variabel. Anda bisa memakai
`+ - * /` dan tanda kurung. Hasilnya bisa ditampilkan di pesan berikutnya dengan kuncinya sendiri, misalnya `{{total}}`, dan ikut
disimpan.

## Kalau hasilnya tidak sesuai

- Lihat **Logika**: pertanyaan yang tidak pernah muncul dan syarat yang nilainya masih kosong tercantum di sana.
- Coba setiap jalur di **Pratinjau**. **Mulai dari awal** mengulang dari awal.
- Ada dua hal yang bisa menyembunyikan pertanyaan: **Tampilkan pertanyaan ini hanya jika…** dan **Tersembunyi sampai ditampilkan oleh aturan**.
  Pertanyaan baru muncul kalau keduanya mengizinkan.
