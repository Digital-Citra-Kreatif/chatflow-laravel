# Pertanyaan

Pilih sebuah pertanyaan di tab **Pertanyaan**, lalu ubah di sebelah kanan. Di ponsel, ketuk pertanyaan untuk mengeditnya. Ketuk **Kembali ke pertanyaan** untuk melihat daftar lagi. Pesan bot ada di bagian pertama. Buka
**Validasi** (jawaban seperti apa yang diterima), **Aturan** ([kapan ditanyakan dan apa kelanjutannya](03-rules.md)), dan
**Lanjutan**.

## Biarkan pengunjung memilih formulir

Jika pertanyaan pembuka sudah aktif, pilih **Edit pertanyaan pembuka** di tab **Pertanyaan**.
Panah menunjukkan formulir yang akan terbuka untuk setiap pilihan.
Buka **Pertanyaan biasa** untuk mengedit pertanyaan yang dilewati. Pertanyaan itu akan muncul lagi jika Anda menonaktifkan pertanyaan pembuka.

Terbitkan dulu formulir tujuan, misalnya satu untuk penawaran dan satu lagi untuk bantuan.
Buka formulir yang ingin Anda tampilkan di situs. Di **Pengaturan → Pertanyaan pembuka**, aktifkan
**Izinkan pengunjung memilih formulir**. Tulis pertanyaan. Untuk setiap pilihan, isi **Jawaban pengunjung**
lalu pilih **Formulir tujuan** yang berbeda. Anda bisa membuat hingga sepuluh pilihan.
Formulir dengan pertanyaan pembuka tidak bisa menjadi tujuan.

Terbitkan dan bagikan formulir pembuka. Pengunjung akan melewati pertanyaan biasa di formulir ini.
Sebelum mengirim jawaban, pengunjung bisa menekan **Ubah** pada pilihan mereka.
Setiap formulir tujuan menyimpan progres dan menerima kiriman masing-masing.
Jika Anda menghapus formulir tujuan, ganti tujuan tersebut di pertanyaan pembuka lalu terbitkan kembali.

## Pilih jenis yang tepat

| Dasar | Untuk |
| --- | --- |
| **Pernyataan** | Pesan bot yang tidak perlu dijawab, misalnya sapaan atau penjelasan singkat. |
| **Teks pendek** | Jawaban satu baris: nama, perusahaan, nomor pesanan. |
| **Teks panjang** | Cerita yang lebih panjang: pertanyaan, keluhan, keinginan. |
| **Email** | Alamat email. Wajib ada kalau Anda ingin mengirim email ke pengunjung. |
| **Telepon** | Nomor telepon. Diperiksa, lalu disimpan dengan kode negaranya (`+62…`). |
| **Angka** | Jumlah. **Satuan di belakang angka** menambahkan `kg` atau `orang` di belakangnya. |
| **Tanggal** | Tanggal, dipilih dari kalender. |

| Pilihan | Untuk |
| --- | --- |
| **Pilih satu** | Satu jawaban dari daftar. |
| **Pilih beberapa** | Beberapa jawaban dari daftar. |
| **Ya / Tidak** | Pertanyaan ya atau tidak. Paling mudah dipakai untuk [aturan](03-rules.md). |
| **Persetujuan** | Persetujuan, misalnya untuk kebijakan privasi. Pengunjung harus setuju untuk lanjut, dan bunyi persisnya ikut disimpan. |

| Penilaian | Untuk |
| --- | --- |
| **Penilaian (1–5)** | Seberapa puas pengunjung. |
| **Skala (1–10)** | Nilai yang lebih rinci. |
| **NPS (0–10)** | "Seberapa besar kemungkinan Anda merekomendasikan kami?" |
| **Slider** | Angka kira-kira, misalnya budget. Atur **Minimum**, **Maksimum**, dan **Kenaikan**. |

| Lanjutan | Untuk |
| --- | --- |
| **Alamat** | Jalan, kota, kode pos, dan negara dalam satu pertanyaan. Pilih bagiannya di **Bagian alamat**. |
| **Media** | Gambar, video, atau GIF di dalam chat, lewat alamat `https://`-nya. Isi **Teks alternatif** untuk orang yang tidak bisa melihatnya. |
| **Angka hasil hitungan** | Angka yang dihitung otomatis, misalnya harga. [Cara kerjanya](03-rules.md). |
| **Isian tersembunyi** | Nilai yang tidak dilihat pengunjung, misalnya nama kampanye dari alamat halaman. |
| **Ringkasan** | Semua jawaban sejauh ini, untuk diperiksa sebelum lanjut. |

Jika situs Anda mengaktifkan **Unggah file**, Anda bisa menambahkan hingga enam pertanyaan untuk
mengunggah file per formulir. Untuk setiap pertanyaan, pengunjung bisa melampirkan satu PNG, JPEG, atau PDF
hingga 5 MiB. Batas di server Anda mungkin lebih kecil. Matikan **Wajib** agar pengunjung bisa
melewati pertanyaan ini. Mereka bisa mengedit jawaban untuk mengganti atau menghapus file.
Buka kiriman yang sudah selesai dan pilih **Unduh lampiran**. Lampiran tidak disertakan dalam email maupun hasil ekspor.

## Yang dikatakan bot

**Pesan bot** adalah pertanyaannya. Dengan **Tambah pesan**, satu pertanyaan bisa punya sampai dua puluh balon chat. Dua atau tiga
yang pendek lebih enak dibaca daripada satu yang panjang. Di dalam pesan Anda bisa memakai:

| Anda menulis | Pengunjung melihat |
| --- | --- |
| `{{nama}}` | jawaban mereka untuk pertanyaan dengan kunci isian `nama` |
| `{{nama\|Kak}}` | sama, atau "Kak" kalau pertanyaannya dilewati |
| `**penting**` | **penting** |
| `*sekali*` | *sekali* |
| `[harga kami](https://example.com/harga)` | sebuah tautan |

**Teks bantuan** adalah penjelasan kecil di bawah pertanyaan, **Placeholder** contoh berwarna abu-abu di kolom yang masih kosong.

## Pilihan jawaban

Ketik pilihannya satu per satu, atau pakai **Tambah beberapa (satu per baris)**. **Tata letak pilihan** menentukan tampilannya: **Chip** untuk jawaban
pendek, **Kartu** untuk yang lebih panjang, **Dropdown** untuk daftar yang banyak.

Klik **Lainnya** pada sebuah pilihan untuk mengatur:

- **Emoji** di depannya.
- **Teks reaksi**: tanggapan bot atas pilihan ini, misalnya `Wah, itu keahlian kami!`
- **Nilai yang disimpan**: nilai yang dipakai ekspor dan aturan. Biarkan saja, kecuali Anda perlu kode tertentu.
- **Tidak bisa digabung (bukan semua di atas)**, untuk **Pilih beberapa**: kalau ini dipilih, pilihan lain dikosongkan.
- **Kalau dipilih, lanjut ke**: langsung ke pertanyaan lain.

Dengan **“Lainnya”: pengunjung bisa mengetik jawaban sendiri** pada **Pilih satu**, pengunjung bisa mengetik jawaban yang tidak ada di daftar.

## Jawaban yang diterima

Aktifkan **Wajib** kalau pertanyaannya harus dijawab. Pakai seperlunya: makin banyak yang wajib, makin banyak pengunjung yang
berhenti di tengah jalan. Alamat email, nomor telepon, tanggal, dan angka selalu diperiksa. Di bagian **Validasi** Anda bisa menambahkan:

- **Panjang minimum** dan **Panjang maksimum** untuk teks.
- **Minimum** dan **Maksimum** untuk angka, **Pilihan minimum** dan **Pilihan maksimum** untuk **Pilih beberapa**.
- **Tanggal paling awal** dan **Tanggal paling akhir**, serta **Usia minimum (tahun)** untuk tanggal lahir.
- **Format**: teks yang harus berupa alamat web atau alamat email.
- **Pola khusus (regular expression)** untuk kode dengan bentuk tetap, misalnya `^[A-Z]{2}[0-9]{4}$` untuk `AB1234`.

Kalau jawabannya tidak sesuai, pengunjung diberi tahu dan bisa mencoba lagi.

## Lanjutan

- **Label**: nama pertanyaan di kotak masuk, ekspor, dan email. Isinya mengikuti pesan pertama sampai Anda mengubahnya.
- **Kunci isian**: nama pendeknya untuk `{{…}}`, aturan, dan rumus. Kalau diganti, semuanya ikut menyesuaikan.
- **Tersembunyi sampai ditampilkan oleh aturan**: pertanyaan dilewati, kecuali ada [aturan](03-rules.md) yang memunculkannya.
- **Isi otomatis** dan **Jenis keyboard** membantu ponsel mengisi otomatis atau menampilkan keyboard yang cocok.

## Isian tersembunyi

Isian tersembunyi mengambil nilainya dari halaman. Pilih asalnya di **Asal nilainya**:

- **Parameter URL**: dengan nama `promo`, alamat `situsanda.com/?promo=JUNI` menyimpan `JUNI`.
- **Nilai bawaan**: selalu teks yang sama, misalnya untuk membedakan dua salinan formulir.
- **Cookie**, **Metadata halaman**, dan **Kode sisipan** untuk kebutuhan khusus.

Untuk tahu dari mana pengunjung datang, Anda tidak perlu isian tersembunyi: [itu sudah dicatat](08-privacy-spam.md).
