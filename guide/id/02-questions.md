# Pertanyaan

Pilih sebuah pertanyaan di tab **Questions**, lalu ubah di sebelah kanan. Di sana ada tab **Konten** (yang dikatakan bot),
**Validation** (jawaban seperti apa yang diterima), **Rules** ([kapan ditanyakan dan apa kelanjutannya](03-rules.md)), dan
**Advanced**.

## Pilih jenis yang tepat

| Basic | Untuk |
| --- | --- |
| **Statement** | Pesan bot yang tidak perlu dijawab, misalnya sapaan atau penjelasan singkat. |
| **Short text** | Jawaban satu baris: nama, perusahaan, nomor pesanan. |
| **Long text** | Cerita yang lebih panjang: pertanyaan, keluhan, keinginan. |
| **Email** | Alamat email. Wajib ada kalau Anda ingin mengirim email ke pengunjung. |
| **Telepon** | Nomor telepon. Diperiksa, lalu disimpan dengan kode negaranya (`+62…`). |
| **Number** | Jumlah. **Unit suffix** menambahkan `kg` atau `orang` di belakangnya. |
| **Date** | Tanggal, dipilih dari kalender. |

| Choices | Untuk |
| --- | --- |
| **Single choice** | Satu jawaban dari daftar. |
| **Multiple choice** | Beberapa jawaban dari daftar. |
| **Yes / No** | Pertanyaan ya atau tidak. Paling mudah dipakai untuk [aturan](03-rules.md). |
| **Consent** | Persetujuan, misalnya untuk kebijakan privasi. Pengunjung harus setuju untuk lanjut, dan bunyi persisnya ikut disimpan. |

| Ratings | Untuk |
| --- | --- |
| **Rating (1–5)** | Seberapa puas pengunjung. |
| **Scale (1–10)** | Nilai yang lebih rinci. |
| **NPS (0–10)** | "Seberapa besar kemungkinan Anda merekomendasikan kami?" |
| **Slider** | Angka kira-kira, misalnya budget. Atur **Minimum**, **Maximum**, dan **Increment**. |

| Advanced | Untuk |
| --- | --- |
| **Alamat** | Jalan, kota, kode pos, dan negara dalam satu pertanyaan. Pilih bagiannya di **Address parts**. |
| **Media** | Gambar, video, atau GIF di dalam chat, lewat alamat `https://`-nya. Isi **Teks alternatif** untuk orang yang tidak bisa melihatnya. |
| **Calculated number** | Angka yang dihitung otomatis, misalnya harga. [Cara kerjanya](03-rules.md). |
| **Hidden field** | Nilai yang tidak dilihat pengunjung, misalnya nama kampanye dari alamat halaman. |
| **Summary** | Semua jawaban sejauh ini, untuk diperiksa sebelum lanjut. |

Unggah file belum tersedia.

## Yang dikatakan bot

**Bot message** adalah pertanyaannya. Dengan **Add message**, satu pertanyaan bisa punya sampai dua puluh balon chat. Dua atau tiga
yang pendek lebih enak dibaca daripada satu yang panjang. Di dalam pesan Anda bisa memakai:

| Anda menulis | Pengunjung melihat |
| --- | --- |
| `{{nama}}` | jawaban mereka untuk pertanyaan dengan field key `nama` |
| `{{nama\|Kak}}` | sama, atau "Kak" kalau pertanyaannya dilewati |
| `**penting**` | **penting** |
| `*sekali*` | *sekali* |
| `[harga kami](https://example.com/harga)` | sebuah tautan |

**Help text** adalah penjelasan kecil di bawah pertanyaan, **Placeholder** contoh berwarna abu-abu di kolom yang masih kosong.

## Pilihan jawaban

Ketik pilihannya satu per satu, atau pakai **Add several (one per line)**. **Choice layout** menentukan tampilannya: **Chips** untuk jawaban
pendek, **Cards** untuk yang lebih panjang, **Dropdown** untuk daftar yang banyak.

Klik **Lainnya** pada sebuah pilihan untuk mengatur:

- **Emoji** di depannya.
- **Reaction text**: tanggapan bot atas pilihan ini, misalnya `Wah, itu keahlian kami!`
- **Stored value**: nilai yang dipakai ekspor dan aturan. Biarkan saja, kecuali Anda perlu kode tertentu.
- **Exclusive (none of the above)**, untuk multiple choice: kalau ini dipilih, pilihan lain dikosongkan.
- **When chosen, continue to**: langsung ke pertanyaan lain.

Dengan **"Other": lets the visitor type an answer** pada single choice, pengunjung bisa mengetik jawaban yang tidak ada di daftar.

## Jawaban yang diterima

Aktifkan **Required** kalau pertanyaannya harus dijawab. Pakai seperlunya: makin banyak yang wajib, makin banyak pengunjung yang
berhenti di tengah jalan. Alamat email, nomor telepon, tanggal, dan angka selalu diperiksa. Di tab **Validation** Anda bisa menambahkan:

- **Minimum length** dan **Maximum length** untuk teks.
- **Minimum** dan **Maximum** untuk angka, **Minimum selections** dan **Maximum selections** untuk multiple choice.
- **Earliest date** dan **Latest date**, serta **Minimum age (years)** untuk tanggal lahir.
- **Format**: teks yang harus berupa alamat web atau alamat email.
- **Custom pattern (regular expression)** untuk kode dengan bentuk tetap, misalnya `^[A-Z]{2}[0-9]{4}$` untuk `AB1234`.

Kalau jawabannya tidak sesuai, pengunjung diberi tahu dan bisa mencoba lagi.

## Tab Advanced

- **Label**: nama pertanyaan di kotak masuk, ekspor, dan email. Isinya mengikuti pesan pertama sampai Anda mengubahnya.
- **Field key**: nama pendeknya untuk `{{…}}`, aturan, dan rumus. Kalau diganti, semuanya ikut menyesuaikan.
- **Hidden until a rule shows it**: pertanyaan dilewati, kecuali ada [aturan](03-rules.md) yang memunculkannya.
- **Autocomplete** dan **Keyboard hint** membantu ponsel mengisi otomatis atau menampilkan keyboard yang cocok.

## Hidden field

Hidden field mengambil nilainya dari halaman. Pilih asalnya di **Where the value comes from**:

- **URL parameter**: dengan nama `promo`, alamat `situsanda.com/?promo=JUNI` menyimpan `JUNI`.
- **Default value**: selalu teks yang sama, misalnya untuk membedakan dua salinan formulir.
- **Cookie**, **Page metadata**, dan **Merge tag** untuk kebutuhan khusus.

Untuk tahu dari mana pengunjung datang, Anda tidak perlu hidden field: [itu sudah dicatat](08-privacy-spam.md).
