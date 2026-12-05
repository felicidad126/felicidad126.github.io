# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Calon pengantin di Indonesia yang sedang mencari undangan pernikahan digital. Mereka membuka katalog di HP, sering dari tautan WhatsApp, membandingkan desain, mencoba demo dengan nama tamu, lalu bertanya atau memesan lewat WhatsApp.

## Product Purpose

Katalog Mengundang by Helonoia menampilkan 10 tema undangan pernikahan digital dan mengantar pengunjung ke pemesanan. Berhasil berarti pengunjung membuka demo sebuah tema dan menghubungi lewat WhatsApp.

## Positioning

Setiap tamu membuka undangan dengan namanya sendiri di sampul (`?to=Nama`), dan calon pengantin bisa mencobanya langsung di katalog sebelum memesan. Undangan klien menyimpan RSVP dan ucapan di server Helonoia sendiri.

## Operating Context

- Pengunjung kebanyakan memakai HP dan datang dari WhatsApp. Pemesanan dan tanya harga berlangsung lewat WhatsApp, dengan pesan yang sudah terisi nama tema (`toko.js`).
- Demo dibuka lewat `demo/` dengan bilah "Katalog" dan "Pesan tema ini". Undangan asli untuk tamu tidak memuat bilah itu.
- Situs statis tanpa proses build. Isi `main` disalin ke server setiap 5 menit, jadi merge ke `main` berarti tayang.

## Capabilities and Constraints

- 10 tema, masing-masing satu folder dengan tampilan sendiri. Tampilan tema adalah produk yang dijual, jadi katalog tidak boleh mengubahnya.
- Fitur di semua tema: nama tamu di sampul, hitung mundur, acara dan peta, simpan ke kalender, galeri, RSVP, buku ucapan, amplop digital, musik latar.
- Harga belum ditulis di katalog. Pengunjung diarahkan bertanya lewat WhatsApp.

## Brand Commitments

- Nama usaha selalu ditulis lengkap: **Mengundang by Helonoia**. Jangan disingkat menjadi "Mengundang".
- Mengundang adalah usaha pertama di bawah Helonoia (helonoia.com). Tiap usaha Helonoia memakai subdomain helonoia.com.
- Katalog memakai skema helonoia.com (permintaan pemilik, 5 Desember 2026): warna dari logo, huruf Fredoka dan Plus Jakarta Sans, dan maskot Noi sebagai logo. Halaman 10 tema tetap memakai tampilannya sendiri.
- Bahasa Indonesia yang ramah dan jelas, menyapa pengunjung dengan "Anda".

## Evidence on Hand

- Sampul tiap tema di `katalog/*.jpg`, sampul Kelopak Mimpi tanpa nama untuk pembuka.
- Foto contoh di `foto/` dibuat dengan AI. Nama, tanggal, alamat, dan rekening di demo adalah data contoh, dan katalog menyatakannya.
- Logo dan maskot di `helonoia/` (dari generator `helonoia_monster.py`).
- Belum ada testimoni, jumlah pelanggan, atau harga resmi. Jangan mengarangnya.

## Product Principles

1. Undangan yang dijual tampil jujur: warna dan bentuk tiap tema tidak dikalahkan oleh katalog.
2. Satu ketukan menuju demo, satu ketukan menuju WhatsApp.
3. Klaim hanya yang benar dan bisa dibuktikan lewat demo.
4. Katalog terasa sebagai bagian dari Helonoia, bukan situs terpisah.

## Accessibility & Inclusion

WCAG 2.1 AA: kontras teks, ring fokus yang terlihat di setiap latar, target sentuh nyaman di HP, dan setelan kurangi-animasi dihormati.
