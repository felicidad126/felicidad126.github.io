---
name: Mengundang by Helonoia
description: Katalog undangan pernikahan digital di dunia Helonoia, malam ungu tempat Noi menyapa tamu duluan.
colors:
  night: "#0B0712"
  bg: "#120B1E"
  bg-2: "#1A1029"
  card: "#211536"
  line: "#33224F"
  ink: "#F4EFFF"
  muted: "#BFAFDA"
  violet: "#B26BFF"
  deep: "#7C3FD6"
  lilac: "#CDA6FF"
  lime: "#C6FF3D"
  violet-ink: "#2A1A45"
  paper: "#F4EFFF"
  paper-2: "#EAE0FB"
  paper-card: "#FFFFFF"
  paper-ink: "#120B1E"
  paper-muted: "#4F4068"
  paper-line: "#DCCFF5"
  field: "#8F7FB0"
  placeholder: "#7A6A96"
typography:
  display:
    fontFamily: "Fredoka, Trebuchet MS, system-ui, sans-serif"
    fontSize: "64px"
    fontWeight: 700
    lineHeight: 1.05
    letterSpacing: "-0.01em"
  headline:
    fontFamily: "Fredoka, Trebuchet MS, system-ui, sans-serif"
    fontSize: "56px"
    fontWeight: 700
    lineHeight: 1.05
    letterSpacing: "-0.01em"
  title:
    fontFamily: "Fredoka, Trebuchet MS, system-ui, sans-serif"
    fontSize: "32px"
    fontWeight: 700
    lineHeight: 1.05
    letterSpacing: "-0.01em"
  title-card:
    fontFamily: "Fredoka, Trebuchet MS, system-ui, sans-serif"
    fontSize: "26px"
    fontWeight: 600
    lineHeight: 1.1
    letterSpacing: "-0.01em"
  brand-name:
    fontFamily: "Fredoka, Trebuchet MS, system-ui, sans-serif"
    fontSize: "19px"
    fontWeight: 600
    lineHeight: 1.15
  step-numeral:
    fontFamily: "Fredoka, Trebuchet MS, system-ui, sans-serif"
    fontSize: "18px"
    fontWeight: 700
    lineHeight: 1
  body:
    fontFamily: "Plus Jakarta Sans, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.65
  body-lead:
    fontFamily: "Plus Jakarta Sans, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "18px"
    fontWeight: 400
    lineHeight: 1.65
  body-sm:
    fontFamily: "Plus Jakarta Sans, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "14.5px"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Plus Jakarta Sans, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "16px"
    fontWeight: 700
    lineHeight: 1.35
  button:
    fontFamily: "Plus Jakarta Sans, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "15px"
    fontWeight: 700
    lineHeight: 1
  tag:
    fontFamily: "Plus Jakarta Sans, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "12px"
    fontWeight: 600
    lineHeight: 1
rounded:
  pill: "999px"
  xl: "32px"
  lg: "28px"
  md: "24px"
  sm: "18px"
  xs: "16px"
  phone: "30px"
  focus: "8px"
  bubble: "20px"
  bubble-tail: "4px"
spacing:
  gutter-sm: "16px"
  gutter-lg: "32px"
  section-sm: "64px"
  section-lg: "112px"
  section-head-sm: "32px"
  section-head-lg: "52px"
  grid-gap-sm: "18px"
  grid-gap-lg: "22px"
  control-gap: "12px"
  card-actions-gap: "8px"
  tag-gap: "6px"
  container: "1180px"
  container-wide: "1380px"
components:
  button-primary:
    backgroundColor: "{colors.violet}"
    textColor: "{colors.night}"
    typography: "{typography.button}"
    rounded: "{rounded.pill}"
    height: "48px"
    padding: "0 22px"
  button-primary-hover:
    backgroundColor: "{colors.lilac}"
  button-primary-paper:
    backgroundColor: "{colors.deep}"
    textColor: "{colors.paper-card}"
    typography: "{typography.button}"
    rounded: "{rounded.pill}"
    height: "48px"
    padding: "0 22px"
  button-primary-paper-hover:
    backgroundColor: "{colors.bg}"
    textColor: "{colors.lime}"
  button-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    typography: "{typography.button}"
    rounded: "{rounded.pill}"
    height: "48px"
    padding: "0 22px"
  button-ghost-hover:
    textColor: "{colors.lime}"
  button-ghost-paper:
    backgroundColor: "transparent"
    textColor: "{colors.paper-ink}"
    typography: "{typography.button}"
    rounded: "{rounded.pill}"
    height: "48px"
    padding: "0 22px"
  button-ghost-paper-hover:
    textColor: "{colors.deep}"
  button-dark:
    backgroundColor: "{colors.bg}"
    textColor: "{colors.lime}"
    typography: "{typography.button}"
    rounded: "{rounded.pill}"
    height: "48px"
    padding: "0 22px"
  button-dark-hover:
    backgroundColor: "{colors.night}"
  button-sm:
    height: "42px"
    padding: "0 16px"
  button-lg:
    height: "52px"
    padding: "0 24px"
  input-guest-name:
    backgroundColor: "{colors.paper-card}"
    textColor: "{colors.paper-ink}"
    typography: "{typography.body}"
    rounded: "{rounded.pill}"
    height: "50px"
    padding: "12px 18px"
  chip-tag:
    backgroundColor: "{colors.paper-2}"
    textColor: "{colors.paper-muted}"
    typography: "{typography.tag}"
    rounded: "{rounded.pill}"
    padding: "6px 10px"
  card-theme:
    backgroundColor: "{colors.paper-card}"
    textColor: "{colors.paper-ink}"
    rounded: "{rounded.lg}"
    padding: "18px 18px 20px"
  card-try-name:
    backgroundColor: "{colors.paper-card}"
    textColor: "{colors.paper-ink}"
    rounded: "{rounded.lg}"
    padding: "32px"
  card-cta:
    backgroundColor: "{colors.violet}"
    textColor: "{colors.night}"
    rounded: "{rounded.xl}"
    padding: "64px"
  motion-option:
    backgroundColor: "{colors.paper-2}"
    textColor: "{colors.paper-muted}"
    rounded: "{rounded.xs}"
    padding: "12px 14px"
  faq-item:
    backgroundColor: "{colors.card}"
    textColor: "{colors.ink}"
    rounded: "{rounded.sm}"
    padding: "0 22px"
  step-marker:
    backgroundColor: "{colors.lime}"
    textColor: "{colors.night}"
    typography: "{typography.step-numeral}"
    rounded: "{rounded.pill}"
    size: "38px"
  phone-frame:
    backgroundColor: "{colors.night}"
    rounded: "{rounded.phone}"
    padding: "7px"
  nav-header:
    backgroundColor: "{colors.bg}"
    textColor: "{colors.ink}"
    height: "68px"
  avatar-noi:
    rounded: "{rounded.pill}"
    size: "40px"
  noi-bubble:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.paper-ink}"
    rounded: "{rounded.bubble}"
    padding: "12px 16px"
  demo-bar:
    backgroundColor: "{colors.bg}"
    textColor: "{colors.ink}"
    height: "58px"
---

# Design System: Mengundang by Helonoia

## Overview

**Creative North Star: "Ruang Tamu Noi"**

Sistem ini adalah ruang tamu Helonoia di malam hari. Lampunya ungu, tuan rumahnya Noi, monster ungu bertanduk lime yang selalu menyapa duluan, dan di tengah ruangan ada meja kertas lilac tempat 10 undangan digelar supaya tamu bisa mencobanya dengan namanya sendiri. Katalog Mengundang by Helonoia (`index.html`) dan halaman brand (`brand/index.html`) memakai satu set token yang sama, semuanya diambil dari logo Helonoia (`helonoia/helonoia_monster.py`). Sistem ini sengaja menolak rupa butik undangan krem-emas dengan serif tinggi. Nadanya ramah, bulat, sedikit jahil, dan jujur.

Kepadatannya sedang dan lega. Latar bergantian dengan ritme helonoia.com: malam untuk pembuka, fitur, langkah, tanya jawab, dan ajakan akhir; kertas lilac untuk etalase tema, supaya warna setiap sampul tampil apa adanya. Semua yang diketuk berbentuk pil, semua wadah bersudut lembut dan besar, dan yang berbayang hanya bingkai HP yang memuat sampul tema dan Noi beserta balon ucapannya. Gerak kecil dan fungsional, dan setelan kurangi-animasi selalu dihormati.

Cakupan sistem ini adalah katalog, halaman brand, halaman 404, dan bilah demo. Sepuluh folder tema (`lengkung-sage/`, `parallax-sway/`, `garis-editorial/`, `truntum-terakota/`, `edisi-monokrom/`, `amplop-linen/`, `biru-kabut/`, `riviera-kobalt/`, `kaca-patri/`, `kelopak-mimpi/`) adalah produk yang dijual, masing-masing dengan warna, huruf, dan geraknya sendiri. Mereka berada di luar sistem ini, dan perbedaannya bukan penyimpangan. `404.html` dan bilah demo di `demo/index.html` pindah ke token ini pada Desember 2026, menyusul beranda. Penyimpangan yang sudah diketahui dan belum dikerjakan: gambar pratinjau `katalog/og.jpg` masih memakai skema krem-emas lama (Cormorant Garamond dan emas); ketika gambar itu dibuat ulang, pakai token di dokumen ini. Halaman brand juga masih membawa beberapa elemen yang bukan bagian dari sistem ini: label kecil berhuruf kapital di atas setiap judul bagian, pil "Salam kenal" dengan titik berdenyut di atas logo, serta nomor 01 sampai 04 dan bayangan hover pada kartu Sifat. Jangan menyalinnya ke halaman baru.

**Key Characteristics:**
- Malam ungu sebagai latar utama, kertas lilac sebagai satu jeda terang untuk etalase tema.
- Fredoka yang bulat untuk judul, Plus Jakarta Sans untuk semua yang dibaca dan diketuk.
- Ungu Noia untuk aksi, lime sedikit saja sebagai sinyal.
- Kontrol berbentuk pil, wadah bersudut 16 sampai 32px, penanda bulat.
- Datar dan berlapis nada; hanya bingkai HP dan Noi beserta balon ucapannya yang berbayang.
- Avatar Noi sebagai logo di kepala dan kaki halaman, nama usaha selalu ditulis lengkap.

## Colors

Satu keluarga ungu dari tubuh si monster, satu lime yang menyala, dan dua permukaan: malam dan kertas lilac. Di kode, token ini adalah variabel CSS di `:root` dengan nama yang sama (`--violet`, `--paper-muted`, dan seterusnya), kecuali `violet-ink` dan `paper-card` yang masih tertulis langsung sebagai `#2A1A45` dan `#fff`.

### Primary
- **Ungu Noia** (#B26BFF): badan monster dan tulisan NOIA. Tombol utama di latar malam dengan teks Malam Pekat (6,1:1), satu frasa berwarna di judul, latar kartu ajakan akhir, dan warna seleksi teks. Hanya untuk latar malam.
- **Ungu Tua** (#7C3FD6): kaki dan kelopak mata monster. Pengganti Ungu Noia di bagian kertas: tombol utama dengan teks putih (5,9:1), frasa berwarna di judul, ring fokus, dan batas kolom isian saat fokus. Juga warna scrollbar.

### Secondary
- **Lilac** (#CDA6FF): perut monster. Keadaan hover tombol utama di malam, hover pertanyaan di tanya jawab, tautan di kaki halaman, dan teks `code`. Pola titik di pembuka memakai lilac dengan opasitas 14%.

### Tertiary
- **Lime** (#C6FF3D): tanduk dan garis lambaian. Ikon fitur, ikon di tombol garis, penanda langkah bernomor, chevron tanya jawab, ring fokus dan kursor teks di latar malam, teks tombol malam di kartu ungu, serta hover tombol garis dan tautan kaki halaman.

### Neutral
- **Malam Pekat** (#0B0712): pupil dan alis monster. Kaki halaman, bezel bingkai HP, dan teks di atas Ungu Noia, Lilac, atau Lime.
- **Malam** (#120B1E): latar logo dan latar utama halaman. Juga latar tombol malam dan warna `theme-color`.
- **Malam Kedua** (#1A1029): bagian selang-seling di malam (langkah pemesanan di katalog, Arti nama di halaman brand).
- **Kartu Malam** (#211536): permukaan terangkat di malam: butir tanya jawab dan kartu di halaman brand. Juga latar sementara layar HP sebelum gambar sampul termuat.
- **Garis Malam** (#33224F): border kartu malam, cincin tombol garis, garis penghubung langkah, dan garis rambut kepala halaman saat digulir.
- **Putih Halo** (#F4EFFF): mata, gigi, dan tulisan HELO. Teks utama di malam (17:1).
- **Kabut Ungu** (#BFAFDA): teks pendukung di malam, di atas 8,4:1 pada semua permukaan malam.
- **Tinta Ungu** (#2A1A45): paragraf di atas Ungu Noia (kartu ajakan akhir; kartu "=" di halaman brand), 4,8:1.
- **Kertas Lilac** (#F4EFFF): latar etalase tema, dan bagian Sifat di halaman brand. Nilainya sama dengan Putih Halo.
- **Kertas Kedua** (#EAE0FB): latar tag dan kotak setelan animasi di atas kartu putih.
- **Putih Kartu** (#FFFFFF): kartu tema dan panel "Coba dengan nama Anda" di atas kertas.
- **Tinta Kertas** (#120B1E): teks utama di kertas.
- **Tinta Kertas Redup** (#4F4068): teks pendukung di kertas, di atas 7,3:1 pada semua permukaan kertas.
- **Garis Kertas** (#DCCFF5): border kartu putih di atas kertas.
- **Garis Isian** (#8F7FB0): batas kolom isian dan cincin tombol garis di kertas (3,6:1 di atas putih).
- **Teks Contoh** (#7A6A96): placeholder kolom isian (4,85:1 di atas putih).

### Named Rules
**The Ungu Tua on Paper Rule.** Ungu Noia hanya hidup di latar malam. Di atas kertas lilac atau kartu putih, setiap teks, tombol, dan aksen berwarna memakai Ungu Tua, karena Ungu Noia di atas kertas hanya 2,9:1.

**The Lime Horn Rule.** Lime seperti tanduk Noi: kecil, tapi paling mencolok. Ia adalah sinyal (ikon, penanda, chevron, fokus, teks tombol malam), tidak pernah teks paragraf atau warna tombol utama. Bidang lime yang besar hanya satu: pita penutup halaman brand.

**The Honest Cover Rule.** Sampul tema tampil apa adanya: tanpa filter, lapisan warna, atau pemotongan, di dalam bezel malam dengan rasio 540:1169. Etalase 10 tema selalu berada di kertas lilac dan kartu putih, supaya katalog tidak pernah lebih berwarna daripada produk yang dijualnya.

## Typography

**Display Font:** Fredoka (with Trebuchet MS, system-ui, sans-serif)
**Body Font:** Plus Jakarta Sans (with system-ui, -apple-system, Segoe UI, sans-serif)
**Label/Mono Font:** tidak ada huruf label tersendiri. Monospace sistem hanya dipakai untuk kode warna di kartu swatch halaman brand.

**Character:** Fredoka membawa bentuk bulat logo dan si monster: ramah, sedikit kekanakan, tidak pernah anggun-dingin. Plus Jakarta Sans, karya studio huruf Indonesia, menjaga semua yang dibaca tetap tenang dan jelas. Keduanya dimuat dari Google Fonts (`--f-d` dan `--f-t` di kode).

### Hierarchy
- **Display** (700, cair 38 sampai 64px lewat `clamp(38px,6.2vw,64px)`, 1.05): judul pembuka saja.
- **Headline** (700, cair 32 sampai 56px, 1.05): judul bagian dan judul kartu ajakan akhir. Di halaman brand satu langkah lebih besar, 34 sampai 60px.
- **Title** (700, cair 24 sampai 32px, 1.05): judul panel di dalam bagian, misalnya "Coba dengan nama Anda".
- **Title Card** (600, 26px, cair 22 sampai 26px di bawah 640px, 1.1): nama tema di kartu; nama bagian maskot di halaman brand (22px).
- **Brand Name** (600, 19px, 1.15): nama usaha di samping avatar; mengecil sampai 15px di layar di bawah 480px.
- **Step Numeral** (700, 18px, 1): angka di penanda langkah.
- **Body** (400, 16px, 1.65): teks dasar.
- **Body Lead** (400, cair 16 sampai 18px, 1.65): paragraf di bawah judul pembuka (lebar maks 34em) dan judul bagian (kepala bagian maks 44em), berwarna redup.
- **Body Small** (400, 14.5px, 1.6): deskripsi kartu tema dan keterangan fitur.
- **Label** (700, 16px, 1.35): judul butir fitur dan langkah (langkah 17px). Pertanyaan tanya jawab memakai 600 16px dengan tinggi baris 1.4.
- **Button** (700, 15px, 1): semua tombol; 14px di ukuran kecil.
- **Tag** (600, 12px, 1): tag kategori tema.

Judul memakai `text-wrap: balance` dan paragraf `text-wrap: pretty`. Tidak ada label huruf kapital berjarak lebar di katalog.

### Named Rules
**The Two Voices Rule.** Fredoka hanya untuk judul, nama, dan angka penanda (600 atau 700). Semua yang dibaca dan diketuk, termasuk tombol dan tag, memakai Plus Jakarta Sans. Italiana dimuat hanya untuk nama tamu yang ditulis di atas sampul Kelopak Mimpi di HP tengah pembuka; itu huruf milik tema, bukan suara katalog.

**The One Colored Phrase Rule.** Penekanan di judul dibuat dengan mewarnai satu frasa (Ungu Noia di malam, Ungu Tua di kertas), bukan dengan huruf miring, gradasi, atau huruf lain. Contoh di katalog: "dengan namanya", "10 desain", "tinggal dibagikan".

## Layout

Isi halaman berada dalam kolom `container` yang melebar ke `container-wide` di layar 1400px ke atas, dengan gutter cair dari `gutter-sm` ke `gutter-lg` (`clamp(16px,4vw,32px)`). Setiap bagian diberi padding vertikal cair dari `section-sm` ke `section-lg` (`clamp(64px,9vw,112px)`), dan kepala bagian berjarak `section-head-sm` sampai `section-head-lg` dari isinya. Halaman brand berjalan satu langkah lebih lapang (padding bagian 72 sampai 128px, tombol 52px).

Urutan latar katalog: pembuka malam, etalase tema di kertas lilac, fitur di malam, langkah di Malam Kedua, tanya jawab di malam, kartu ajakan akhir ungu di atas malam, lalu kaki halaman Malam Pekat.

- **Pembuka:** di HP satu kolom, teks dulu lalu kipas tiga HP. Mulai 900px dua kolom (1.05fr dan 1fr), kipas di kanan dengan lebar maks 540px. Di belakang kipas ada pola titik lilac berjarak 24px yang memudar dalam elips; pola ini hanya ada di pembuka.
- **Etalase tema:** di bawah 640px setiap kartu mendatar (gambar 112 sampai 150px di kiri, teks di kanan). Mulai 640px dua kolom dengan kartu bertumpuk (HP maks 250px di tengah), 980px tiga kolom, 1400px lima kolom dengan tombol bertumpuk. Jarak antarkartu `grid-gap-sm` lalu `grid-gap-lg`.
- **Fitur:** daftar satu kolom, dua kolom mulai 640px, lima kolom mulai 1200px, tanpa kotak.
- **Langkah:** bertumpuk dengan garis penghubung tegak di HP; empat kolom dengan garis mendatar mulai 900px.
- **Tanya jawab:** lebar maks 820px.
- **Kepala halaman** lengket setinggi 68px; `scroll-padding-top` 76px supaya judul tujuan tautan tidak tertutup. Kepala dan kaki halaman memperhitungkan safe-area HP.
- **Target sentuh:** tombol minimal 48px (kecil 42px), kolom isian 50px, pertanyaan tanya jawab 60px.

### Named Rules
**The Night and Paper Rule.** Malam adalah ruangannya, kertas lilac adalah meja. Satu halaman memakai satu bagian kertas untuk hal yang perlu dibaca terang (etalase tema di katalog, Sifat di halaman brand), diapit bagian malam.

## Elevation & Depth

Sistem ini datar dan berlapis nada. Di malam, kedalaman dibuat dengan tiga langkah nada (Malam, Malam Kedua, Kartu Malam) ditambah border Garis Malam 1px. Di kertas, kartu putih dengan border Garis Kertas 1px duduk di atas Kertas Lilac. Kartu dan panel tidak berbayang. Bayangan hanya untuk bingkai HP, benda fisik yang memuat produk, dan untuk balon ucapan Noi di halaman brand dan halaman 404, ditambah bayangan kaki Noi di halaman 404. Kepala halaman yang lengket mendapat garis rambut setelah digulir; blur 14px di belakangnya hanya dipakai di perangkat dengan mouse, karena berat untuk HP.

### Shadow Vocabulary
- **HP diam** (`box-shadow: 0 30px 60px -28px rgba(18,11,30,.55), 0 2px 6px rgba(18,11,30,.14)`): bingkai HP di kartu tema.
- **HP terangkat** (`box-shadow: 0 36px 60px -26px rgba(18,11,30,.6), 0 2px 6px rgba(18,11,30,.14)`): hover sampul di kartu tema, bersama naik 4px; hanya di perangkat yang bisa hover.
- **HP di malam** (`box-shadow: 0 0 0 1.5px #33224F, 0 34px 60px -26px rgba(0,0,0,.85)`): kipas HP di pembuka. Cincin Garis Malam memisahkan bezel malam dari latar malam.
- **Garis rambut kepala** (`box-shadow: 0 1px 0 #33224F`): kepala halaman setelah digulir.
- **Halo fokus isian** (`box-shadow: 0 0 0 3px rgba(124,63,214,.24)`): kolom isian saat fokus, bersama border Ungu Tua.
- **Balon ucapan** (`box-shadow: 0 14px 34px rgba(0,0,0,.4)`): balon ucapan Noi di halaman brand dan halaman 404.
- **Bayangan kaki Noi** (`radial-gradient(closest-side, rgba(0,0,0,.45), rgba(0,0,0,0))` pada elips setinggi 7% di bawah kaki): tempat Noi berpijak di cakramnya pada halaman 404.

### Named Rules
**The Only Phones Float Rule.** Yang berbayang hanya bingkai HP, balon ucapan Noi, dan kaki Noi di halaman 404. Kartu, panel, dan butir tanya jawab tetap datar dengan border 1px; bayangan lebar tidak pernah ditaruh di bawah kartu berborder.

## Shapes

Bentuknya bulat dan ramah, seperti badan Noi. Semua kontrol berbentuk pil (`rounded.pill`): tombol, kolom isian, tag, dan tombol setelan animasi. Wadah bersudut lembut dan besar: kartu ajakan akhir dan kartu malam di halaman brand `rounded.xl`, kartu tema mulai 640px dan panel coba nama `rounded.lg`, kartu tema di HP dan swatch warna brand `rounded.md`, butir tanya jawab `rounded.sm`, kotak setelan animasi `rounded.xs`. Balon ucapan Noi bersudut `rounded.bubble` dengan satu sudut `rounded.bubble-tail` yang menunjuk ke Noi, sama dengan helonoia.com. Yang bulat penuh hanya avatar Noi, penanda langkah, dan penanda bernomor di gambar maskot.

Bingkai HP memakai sudut yang sepusat: sudut luar cair sampai `rounded.phone` (`clamp(18px,4.2vw,30px)`), bezel 4 sampai 7px, dan sudut layar sama dengan sudut luar dikurangi bezel (di kartu tema 26px dan 20px mulai 640px, 18px dan 14px di HP). Chevron tanya jawab digambar dari dua garis lime 2px yang diputar. Ring fokus bersudut `rounded.focus`.

Ikon digambar sebagai SVG garis dengan kotak 24 unit, ujung dan sambungan bulat, tebal garis 1.6 (fitur) atau 1.8 (tombol).

### Named Rules
**The Pill Controls Rule.** Semua yang diketuk berbentuk pil, semua yang menampung bersudut 16 sampai 32px, dan yang bulat penuh hanya avatar dan penanda.

## Components

### Buttons
Pil tebal yang sedikit melompat saat disentuh.
- **Bentuk:** pil, tinggi 48px, padding 0 22px, ikon 19px berjarak 9px dari teks. Ukuran kecil 42px (padding 0 16px, teks 14px) untuk kepala halaman, kartu tema, dan tombol setelan animasi. Halaman brand memakai ukuran besar 52px (padding 0 24px).
- **Utama:** Ungu Noia dengan teks Malam Pekat; hover Lilac. Di kertas: Ungu Tua dengan teks putih; hover Malam dengan teks lime.
- **Garis:** transparan dengan cincin dalam 1.5px Garis Malam, teks Putih Halo, ikon lime; hover teks dan cincin menjadi lime. Di kertas: cincin Garis Isian dan teks Tinta Kertas; hover Ungu Tua. Saat ditekan aktif (`aria-pressed="true"`, tombol setelan animasi), tombol diisi Ungu Tua dengan teks putih.
- **Malam:** latar Malam dengan teks lime; hover Malam Pekat. Dipakai di atas kartu Ungu Noia dan pita lime.
- **Hover / Fokus:** naik 2px (0,25 detik) dan berganti warna (0,2 detik), kembali ke tempat saat ditekan. Ring fokus 3px dengan jarak 3px: lime di malam, Ungu Tua di kertas, Malam Pekat di kartu ungu. Setelan kurangi-animasi mematikan lompatannya.
- **Pasangan:** di kartu tema, "Lihat demo" (garis) di samping "Pesan tema ini" (utama). Ajakan WhatsApp tampil sebagai tombol utama kecil di kepala halaman, tombol garis di pembuka, dan tombol malam di kartu ajakan akhir.

### Chips
- **Gaya:** tag kategori tema, berlatar Kertas Kedua dengan teks Tinta Kertas Redup, 600 12px, padding 6px 10px, pil, berjarak `tag-gap`.
- **Keadaan:** hanya label, tidak bisa diketuk dan tidak punya keadaan terpilih.
- **Chip Demo:** di bilah demo, Lilac di atas Ungu Noia 18%, 700 12px, padding 3px 8px, pil. Satu-satunya chip di latar malam, dan selalu sebaris dengan nama tema.

### Cards / Containers
- **Kartu tema:** putih dengan border 1px Garis Kertas, sudut `rounded.md` dan padding 14px di HP, `rounded.lg` dan padding 18px 18px 20px mulai 640px. Isinya bingkai HP yang menjadi tautan ke demo, nama tema, deskripsi, tag, dan dua tombol. Mulai 640px tombol didorong ke dasar kartu sehingga baris kartu rata.
- **Panel coba nama:** putih dengan border Garis Kertas, sudut `rounded.lg`, padding cair 20 sampai 32px; dua kolom mulai 900px (judul dan penjelasan di kiri, kolom isian dan umpan balik di kanan).
- **Kotak setelan animasi:** Kertas Kedua, sudut `rounded.xs`, padding 12px 14px. Hanya muncul bila perangkat meminta kurangi-animasi.
- **Kartu ajakan akhir:** Ungu Noia, sudut `rounded.xl`, padding cair 30 sampai 64px, judul Malam Pekat, paragraf Tinta Ungu dengan berat 500, tombol malam.
- **Kartu malam (halaman brand):** Kartu Malam dengan border Garis Malam, sudut `rounded.xl`.
- **Bayangan:** tidak ada; lihat Elevation & Depth.

### Inputs / Fields
- **Gaya:** pil putih setinggi 50px, padding 12px 18px, border 1.5px Garis Isian, teks Tinta Kertas 16px (tidak pernah lebih kecil, supaya iOS tidak memperbesar halaman), placeholder Teks Contoh, kursor Ungu Tua.
- **Fokus:** border Ungu Tua ditambah halo fokus isian.
- **Umpan balik:** baris `aria-live` di bawah kolom menuliskan nama yang akan disapa sampul, dengan nama tebal Tinta Kertas. Nama yang sama ikut tertulis di HP tengah pembuka.

### Navigation
- **Kepala halaman katalog:** lengket, setinggi 68px, latar Malam 96% (90% dengan blur 14px di perangkat mouse), garis rambut setelah digulir. Kiri: avatar Noi 40px dan nama usaha (Brand Name) dengan "Katalog desain" 12.5px redup di bawahnya. Kanan: satu tombol utama kecil "WhatsApp". Tidak ada menu tautan. Di bawah 480px avatar menjadi 34px dan subjudul disembunyikan.
- **Kepala halaman brand:** transparan sampai digulir. Monster SVG 44px dan wordmark (HELO Putih Halo, NOIA Ungu Noia), lalu menu tautan pil 600 14px berwarna redup dengan hover Putih Halo di atas Ungu Noia 14%; menu disembunyikan di bawah 760px.
- **Kaki halaman:** Malam Pekat, avatar dan nama usaha, catatan redup 14px, tautan Lilac bergaris bawah tipis yang menjadi lime saat hover.

### Bingkai HP
Benda khas sistem ini: setiap sampul tema tampil sebagai HP.
- Bezel Malam Pekat, sudut sepusat (lihat Shapes), layar beraspek 540:1169 dengan `object-fit: cover` dan latar Kartu Malam selama gambar termuat.
- Di pembuka, tiga HP membentuk kipas: HP tengah sedikit lebih lebar (46% berbanding 42%) dan terangkat, HP samping diputar 9 derajat (7 derajat di bawah 640px) dengan poros di 50% 90%. HP tengah memuat sampul Kelopak Mimpi tanpa nama, dan nama tamu ditulis di atasnya sebagai teks SVG Italiana yang ikut berubah saat pengunjung mengetik.
- Di kartu tema, bingkai HP adalah tautan ke demo dan naik 4px saat hover.

### Daftar Fitur
Daftar tanpa kotak, seperti daftar anatomi di helonoia.com: ikon garis lime 28px, judul Label, dan keterangan Body Small berwarna redup.

### Penanda Langkah
Lingkaran lime 38px dengan angka Step Numeral berwarna Malam Pekat, disambung garis Garis Malam 2px (tegak di HP, mendatar mulai 900px). Nomornya membawa urutan pemesanan, jadi angkanya punya arti.

### Tanya Jawab
Elemen `details` berlatar Kartu Malam dengan border Garis Malam, sudut `rounded.sm`, padding 0 22px. Pertanyaan 600 16px, tinggi minimal 60px, berubah Lilac saat hover; chevron lime berputar setengah lingkaran saat dibuka (0,25 detik). Kode di dalam jawaban berwarna Lilac di atas Putih Halo 8%, sudut 6px.

### Bilah Demo
Bilah 58px di atas undangan pada `demo/`, berlatar Malam dengan garis rambut Garis Malam di bawahnya. Kiri: tombol kembali berchevron lime dengan teks "Katalog" mulai 768px; di bawahnya tinggal chevron, dan nama "Kembali ke Katalog" tetap terbaca pembaca layar. Tengah: chip Demo di samping nama tema berhuruf Fredoka 600 (16 sampai 19px, elipsis bila tidak muat), selalu satu baris; di bawah 360px chip hanya disembunyikan secara visual. Kanan: pil Ungu Noia "Pesan tema ini" ("Pesan" di bawah 480px) dengan teks Malam Pekat dan hover Lilac, tanpa lompatan. Bilah tidak pernah menebal, karena undangan yang dijual berhak atas sisa layar.

### Noi di Halaman 404
Noi (`helonoia/noi.webp`) berdiri di cakram Kartu Malam dengan bayangan kaki. Balon ucapan Kertas Lilac (`noi-bubble`) berganti kalimat setiap kali Noi diketuk, dan Noi melompat kecil. Mulai 900px Noi dan balon mengisi kolom kanan, teks di kiri. Di bawah 900px Noi mengecil ke kiri dan balon duduk di kanannya, supaya judul dan kedua tombol masih masuk layar pertama HP mulai 360px (di layar 320x568 hanya tombol utama). Sudut kecil balon selalu menunjuk ke Noi. Tombol garis "Ke beranda katalog" membawa ikon kisi lime.

### Avatar Noi
Logo bulat Noi (`helonoia/avatar.png`, disalin dari `HTML/favicon.png` di repo helonoia) setinggi 40px di kepala dan kaki halaman, selalu didampingi nama usaha lengkap "Mengundang by Helonoia". Favicon memakai `helonoia/helonoia_monster.svg`. Halaman brand menggambar maskot dan wordmark sebagai SVG yang dibuat dari generator logo.

## Do's and Don'ts

### Do:
- **Do** pakai Ungu Noia dengan teks Malam Pekat untuk aksi utama di latar malam, dan Ungu Tua dengan teks putih untuk peran yang sama di kertas.
- **Do** sesuaikan ring fokus dengan permukaannya: lime di malam, Ungu Tua di kertas, Malam Pekat di kartu ungu, 3px dengan jarak 3px.
- **Do** warnai juga bagian yang disediakan browser: seleksi teks Ungu Noia dengan teks Malam Pekat, kursor lime (Ungu Tua di kolom isian), scrollbar Ungu Tua di atas Malam, garis bawah tautan berjarak 0.2em.
- **Do** tampilkan sampul tema di bingkai HP berbezel Malam Pekat dengan rasio 540:1169, tanpa filter atau lapisan warna.
- **Do** tulis nama usaha lengkap "Mengundang by Helonoia" di samping avatar Noi, di kepala dan kaki halaman.
- **Do** gambar ikon sebagai SVG garis 24 unit dengan ujung bulat dan tebal 1.6 sampai 1.8, berwarna lime di malam.
- **Do** hormati setelan kurangi-animasi: matikan lompatan tombol, angkatan sampul, gerak masuk, dan gulir halus.
- **Do** buat ulang `katalog/og.jpg` dengan token ini saat gambar itu dikerjakan lagi; hanya gambar itu yang masih krem-emas.

### Don't:
- **Don't** pakai Ungu Noia untuk teks atau tombol di atas kertas lilac atau kartu putih (2,9:1).
- **Don't** kembalikan krem, emas, atau serif tinggi ke katalog, halaman brand, halaman 404, dan bilah demo; itu rupa butik undangan yang ditolak sistem ini.
- **Don't** terapkan token Helonoia ke 10 folder tema, atau tarik warna dan huruf tema ke katalog. Tampilan tema adalah produk yang dijual.
- **Don't** pasang label kecil (kicker atau eyebrow) di atas judul; judul berdiri sendiri.
- **Don't** beri bayangan pada kartu berborder; bayangan milik bingkai HP.
- **Don't** pakai lime untuk teks paragraf atau sebagai warna tombol utama.
- **Don't** menekankan kata di judul dengan huruf miring, gradasi, atau huruf ketiga; warnai satu frasa.
- **Don't** pakai karakter Unicode atau emoji sebagai pengganti ikon.
