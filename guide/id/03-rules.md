# Aturan: obrolan yang menyesuaikan jawaban

Tanpa aturan, semua orang mendapat pertanyaan yang sama dengan urutan yang sama. Dengan aturan, chat hanya menanyakan yang perlu.
Aturan ada di tab **Aturan** pada setiap pertanyaan. Tab **Logika** menampilkan semuanya sekaligus dalam kalimat biasa, lengkap dengan
peringatan kalau ada yang keliru.

## Bertanya hanya kalau perlu

*Tanyakan nama perusahaan hanya kepada pengunjung yang mewakili perusahaan.*

1. Tambahkan pertanyaan **Yes / No**: `Apakah ini untuk perusahaan?`
2. Di bawahnya, tambahkan **Short text**: `Apa nama perusahaannya?`
3. Pilih pertanyaan kedua, buka **Aturan**, lalu aktifkan **Tampilkan pertanyaan ini hanya jika…**
4. Pilih pertanyaan `Apakah ini untuk perusahaan?`, lalu **is**, lalu **Ya**.

![Pertanyaan yang hanya muncul setelah jawaban tertentu](../images/rules-id.webp)

Pengunjung lain langsung ke pertanyaan berikutnya. Yang bisa dipilih hanya pertanyaan yang lebih awal, karena chat belum tahu
jawaban yang belum diberikan.

Untuk kebanyakan formulir, pengaturan ini saja sudah cukup. Kalau pengunjung kembali dan mengganti jawabannya menjadi Tidak, nama
perusahaannya ikut dihapus.

## Lebih dari satu syarat

*Tawarkan kunjungan hanya kepada perusahaan dengan minimal 50 orang.*

Klik **Condition** untuk menambah baris, lalu tentukan syaratnya:

- **All of these are true**: semua harus cocok. Perusahaan **is** Ya, *dan* jumlah orang **is at least** 50.
- **Any of these is true**: satu saja yang cocok sudah cukup.

**Group** berfungsi seperti tanda kurung, untuk syarat "A, dan salah satu dari B atau C".

Yang perlu diingat:

- Untuk multiple choice pakai **contains**, bukan **is**: "minat contains Taman".
- Untuk teks, huruf besar dan kecil dibedakan: `Jakarta` tidak sama dengan `jakarta`. Kalau bisa, jadikan pilihan saja.
- **is empty** dan **is answered** memeriksa apakah pertanyaannya dilewati.
- **is at least (years old)** dipakai untuk tanggal lahir.

## Melakukan sesuatu setelah dijawab

**Setelah dijawab** berjalan begitu pertanyaannya terjawab. Klik **Add rule**: **If** syaratnya terpenuhi, **Then** lakukan ini:

| Tindakan | |
| --- | --- |
| **Buka** | Lompat ke pertanyaan lain di depan dan lewati yang di antaranya. |
| **End with** | Selesai sekarang, dengan penutup pilihan Anda. |
| **Show**, **Hide** | Munculkan atau sembunyikan pertanyaan berikutnya. |
| **Make required**, **Make optional** | Ubah wajib tidaknya sebuah pertanyaan. |
| **Set variable** | Catat sesuatu, lihat di bawah. |

*Tutup dengan sopan kalau Anda tidak bisa membantu.*

1. Buat **Single choice** `Anda di kota mana?` dengan salah satu pilihan `Kota lain`.
2. Di **Penutup**, tambahkan penutup: `Maaf, layanan kami belum sampai di sana.`
3. Di pertanyaannya, buka **Aturan**, lalu klik **Add rule**: kalau jawabannya **is** `Kota lain`, maka **End with** penutup itu.

Untuk lompatan yang bergantung pada satu pilihan ada jalan pintas: **Lainnya** pada pilihan itu, lalu **Kalau dipilih, lanjut ke**.

## Menghitung skor

*Sarankan paket berdasarkan beberapa jawaban.*

1. Di **Logika**, klik **Add variable**: kunci `skor`, jenis **Number**, nilai awal `0`.
2. Di tiap pertanyaan, tambahkan aturan, misalnya: kalau jawabannya **is** `Setiap hari`, maka **Set variable** `skor` **plus** `3`.
3. Buat satu penutup untuk setiap saran.
4. Di **Logika → Outcomes**, klik **Add outcome**: **End with** "Premium" kalau variabel `skor` **is at least** 6.

Outcomes diperiksa dari atas ke bawah, dan yang pertama cocok yang dipakai. Kalau tidak ada yang cocok, pengunjung mendapat
penutup utama.

## Menghitung harga

**Calculated number** menghitung rumus dari jawaban sebelumnya:

```text
answer.orang * 150000 + variable.tambahan
```

`answer.orang` adalah jawaban untuk pertanyaan dengan field key `orang`, `variable.tambahan` sebuah variabel. Anda bisa memakai
`+ - * /` dan tanda kurung. Hasilnya bisa ditampilkan di pesan berikutnya dengan kuncinya sendiri, misalnya `{{total}}`, dan ikut
disimpan.

## Kalau hasilnya tidak sesuai

- Lihat **Logika**: pertanyaan yang tidak pernah muncul dan syarat yang nilainya masih kosong tercantum di sana.
- Coba setiap jalur di **Pratinjau**. **Start over** mengulang dari awal.
- Ada dua hal yang bisa menyembunyikan pertanyaan: **Tampilkan pertanyaan ini hanya jika…** dan **Hidden until a rule shows it**.
  Pertanyaan baru muncul kalau keduanya mengizinkan.
