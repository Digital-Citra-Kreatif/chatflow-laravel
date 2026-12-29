# Detail pengunjung, privasi, dan spam

## Yang disimpan tentang pengunjung

Selain jawaban, tab **Detail** pada sebuah kiriman bisa menunjukkan halaman yang sedang dibuka, situs atau kampanye yang membawa pengunjung,
dan alamat IP yang disingkat. Dari situ Anda tahu iklan mana yang berhasil.

Anda mengaturnya per formulir di **Pengaturan → Privacy**. Yang tidak Anda ubah mengikuti pengaturan situs.

- **Simpan detail pelacakan**: halaman, situs asal, dan kampanyenya.
- **IP addresses**: disimpan lengkap, disingkat (**Store anonymized**), atau tidak sama sekali.
- **Store browser and device**: nonaktif, kecuali Anda mengaktifkannya.
- **Respect Do Not Track**: tidak menyimpan apa pun tentang pengunjung yang browsernya meminta begitu.

Kata sandi, kode, dan alamat email yang ada di alamat halaman tidak pernah disimpan.

Kalau situs Anda memakai banner cookie, ChatFlow bisa menunggu izin dulu sebelum menyimpan detail ini. Developer yang menghubungkan
keduanya.

## Hapus jawaban lama

Jangan menyimpan data pribadi lebih lama dari yang diperlukan. Dengan **Delete old submissions automatically**, Anda menentukan setelah berapa
hari data dihapus; obrolan yang tidak selesai bisa lebih cepat. Penghapusannya permanen, jadi ekspor dulu yang ingin Anda simpan.

## Minta izin

Tambahkan pertanyaan **Consent** kalau jawabannya akan dipakai untuk hal lain, misalnya newsletter. Jelaskan dengan bahasa sederhana apa yang
akan Anda lakukan, dan tautkan kebijakan privasi Anda di **Privacy policy URL**. Kiriman menyimpan bunyi persis yang disetujui pengunjung.

Tanyakan hanya yang Anda perlukan. Formulir pendek juga lebih banyak diisi.

## Spam

Perlindungan ini aktif sejak awal tanpa terasa oleh pengunjung. Letaknya di **Pengaturan → Spam**:

- **Hidden honeypot field**: kolom yang hanya diisi bot.
- **Minimum seconds to answer**: tidak ada orang yang selesai mengisi dalam waktu kurang dari dua detik.
- **Submissions per visitor IP per window**: batas berapa kali satu pengunjung bisa mengirim formulir.

Yang tertangkap oleh dua cara pertama masuk ke tab **Spam**, tanpa email. Sesekali periksalah. Kalau ada kiriman asli di sana, centang lalu
klik **Not spam**.

Masih banyak spam? Aktifkan **Cloudflare Turnstile**. Fitur ini memastikan pengirimnya manusia, biasanya tanpa teka-teki. Sebelumnya, developer
atau administrator perlu mengisi kuncinya di **Pengaturan → ChatFlow** pada menu samping.
