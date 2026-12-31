# Detail pengunjung, privasi, dan spam

## Yang disimpan tentang pengunjung

Selain jawaban, tab **Detail** pada sebuah kiriman bisa menunjukkan halaman yang sedang dibuka, situs atau kampanye yang membawa pengunjung,
dan alamat IP yang disingkat. Dari situ Anda tahu iklan mana yang berhasil.

Anda mengaturnya per formulir di **Pengaturan → Privasi dan masa simpan**. Yang tidak Anda ubah mengikuti pengaturan situs.

- **Simpan detail pelacakan**: halaman, situs asal, dan kampanyenya.
- **Alamat IP**: disimpan lengkap, disingkat (**Simpan tersamar**), atau tidak sama sekali.
- **Simpan browser dan perangkat**: nonaktif, kecuali Anda mengaktifkannya.
- **Hormati Do Not Track**: tidak menyimpan apa pun tentang pengunjung yang browsernya meminta begitu.

Kata sandi, kode, dan alamat email yang ada di alamat halaman tidak pernah disimpan.

Kalau situs Anda memakai banner cookie, ChatFlow bisa menunggu izin dulu sebelum menyimpan detail ini. Developer yang menghubungkan
keduanya.

## Hapus jawaban lama

Jangan menyimpan data pribadi lebih lama dari yang diperlukan. Dengan **Hapus kiriman lama secara otomatis**, Anda menentukan setelah berapa
hari data dihapus; obrolan yang tidak selesai bisa lebih cepat. Penghapusannya permanen, jadi ekspor dulu yang ingin Anda simpan.

## Minta izin

Tambahkan pertanyaan **Persetujuan** kalau jawabannya akan dipakai untuk hal lain, misalnya newsletter. Jelaskan dengan bahasa sederhana apa yang
akan Anda lakukan, dan tautkan kebijakan privasi Anda di **URL kebijakan privasi**. Kiriman menyimpan bunyi persis yang disetujui pengunjung.

Tanyakan hanya yang Anda perlukan. Formulir pendek juga lebih banyak diisi.

## Spam

Perlindungan ini aktif sejak awal tanpa terasa oleh pengunjung. Letaknya di **Pengaturan → Perlindungan spam**:

- **Isian jebakan tersembunyi (honeypot)**: kolom yang hanya diisi bot.
- **Waktu pengisian minimum (detik)**: tidak ada orang yang selesai mengisi dalam waktu kurang dari dua detik.
- **Kiriman per alamat IP dalam satu jangka waktu**: batas berapa kali satu pengunjung bisa mengirim formulir.

Yang tertangkap oleh dua cara pertama masuk ke tab **Spam**, tanpa email. Sesekali periksalah. Kalau ada kiriman asli di sana, centang lalu
klik **Bukan spam**.

Masih banyak spam? Aktifkan **Cloudflare Turnstile**. Fitur ini memastikan pengirimnya manusia, biasanya tanpa teka-teki. Sebelumnya, developer
atau administrator perlu mengisi kuncinya di **Pengaturan → ChatFlow** pada menu samping.
