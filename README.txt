UPBOT OFFICIAL WEBSITE — STARTER PROJECT
=======================================

ISI FOLDER
- index.html  : struktur halaman website
- style.css   : desain dan tampilan responsif
- config.js   : tautan WhatsApp developer dan kanal
- script.js   : navigasi mobile dan interaksi sederhana

CARA MENJALANKAN DI TERMUX
1. Ekstrak ZIP ke folder yang diinginkan.
2. Masuk ke folder website.
3. Jalankan server lokal:
   python -m http.server 8080
4. Buka browser dan kunjungi:
   http://127.0.0.1:8080

PENGATURAN TAUTAN
Edit config.js:
window.UPBOT_CONFIG = {
  developerWhatsApp: "https://wa.me/628xxxxxxxxxx",
  channelWhatsApp: "https://whatsapp.com/channel/..."
};

GANTI nomor contoh dengan nomor resmi milik developer.
Jangan masukkan token, API key, atau kredensial rahasia ke file website.

PUBLIKASI GRATIS
Website statis ini dapat dipublikasikan melalui layanan hosting statis seperti GitHub Pages, Netlify, atau Cloudflare Pages. Domain khusus bersifat opsional; alamat subdomain gratis dari layanan hosting sudah cukup untuk memulai.

CATATAN
Konten fitur dan contoh perintah di website adalah pengenalan. Periksa dan sesuaikan dengan fitur yang benar-benar aktif di UPBOT sebelum dipublikasikan.
