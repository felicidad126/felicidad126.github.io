# Format data undangan

> **Status:** fitur yang memakai dokumen ini (isi data, foto, pratinjau, terbit) sudah dibuat di aplikasi Laravel `invitation-helonoia`, yang akan berjalan di `/kelola`, tetapi belum dipasang di server. Kata "portal" di bawah berarti aplikasi itu.

Supaya portal bisa membuat undangan klien dari tema mana pun, setiap tema membaca datanya dari satu format yang sama. Dokumen ini menjelaskan format itu, cara tema ditandai, dan cara mengujinya.

## Cara kerjanya

- **Demo di katalog** tidak berubah. Tema tetap berisi data contoh (Laras & Bima) langsung di HTML, jadi halaman demo tidak butuh langkah tambahan.
- **Undangan klien** dibuat portal dengan [`alat/isi-undangan.js`](../alat/isi-undangan.js). Portal mengambil `index.html` tema, mengganti setiap teks yang bertanda `data-isi…` dengan data klien, lalu menyimpan hasilnya sebagai halaman statis di `/<slug>/`. Halaman yang sama dipakai untuk pratinjau di editor.
- Data juga disimpan utuh di blok `<script type="application/json" id="data-undangan">`. Skrip tema (hitung mundur, kalender, pesan RSVP) membacanya dari sana, sebagai `EVENT`.

```js
const html = IsiUndangan.isiHtml(htmlTema, dataKlien, {
  acara: "laras-bima",                      // memasang <meta name="acara">, RSVP dan ucapan ke server
  folderTema: "/biru-kabut/",               // alamat relatif tema dijadikan absolut
  asal: "https://invitation.helonoia.com",  // untuk og:image
});
```

Di Node, berikan parser lewat `opsi.parse` (portal memakai `jsdom`). Bila ada data yang dirujuk tema tapi tidak ada, atau data yang tidak sah (tautan peta bukan `https://`, nama berkas atau titik fokus foto yang salah bentuk), fungsi ini melempar galat. Undangan tidak pernah terbit dengan isi setengah jadi.

## Data (versi 1)

Contoh lengkap: [`alat/contoh-data.json`](../alat/contoh-data.json) (data contoh semua tema) dan [`alat/uji-data.json`](../alat/uji-data.json) (data uji). Nama kuncinya dalam bahasa Inggris karena melanjutkan objek `EVENT` yang sudah dipakai skrip tema.

| Kunci | Isi |
|---|---|
| `greeting` | `islami`, `umum`, `kristiani`, atau `hindu` (lihat [Salam](#salam)) |
| `city` | Kota di sampul, mis. "Denpasar, Bali" |
| `rsvpDeadline` | `YYYY-MM-DD`. Server menutup RSVP di akhir hari ini menurut zona acara |
| `photoBase` | Folder foto. Demo: `../foto/`. Klien: `/u/<slug>/foto/` |
| `bride`, `groom` | `name` (panggilan), `fullName`, `child` ("Putri", "Putri kedua"), `father`, `mother` (lengkap dengan "Bapak"/"Ibu", boleh "(Alm.)"), `instagram` (tanpa @, opsional), `photo` |
| `events.akad`, `events.resepsi` | Acara pertama dan kedua. `label` ("Akad Nikah", "Pemberkatan", "Resepsi"), `startsAt`/`endsAt` (ISO dengan offset zona, mis. `2027-12-12T09:00:00+08:00`), `timezone` (`Asia/Jakarta`, `Asia/Makassar`, `Asia/Jayapura`), `venue`, `address`, `mapsUrl` (harus `https://`; atau `lat`/`lng`) |
| `cover` | Foto sampul |
| `story` | Maksimal 3 momen: `year`, `title`, `text`, `photo` |
| `gallery` | Foto galeri, urutannya sama dengan di undangan: `file`, `alt`, `caption` (opsional) |
| `gifts.accounts` | Maksimal 2: `bank`, `number`, `holder` |
| `gifts.address` | Opsional: `text`, `holder` |
| `sections` | `story`, `gifts`, `countdown`, `wishes` (true/false) |
| `music` | Belum dipakai; disiapkan untuk lagu pilihan klien. Musik tema diputar dari `<audio id="musik" src="musik.mp3">`, jadi lagu klien kelak cukup mengganti `src` elemen itu |
| `demo` | `true` hanya untuk data contoh di tema |

**Foto** ditulis sebagai `{ "file": "galeri-1", "alt": "…", "focus": "50% 30%" }`. `file` adalah nama tanpa ekstensi, hanya huruf, angka, `-`, dan `_`. Setiap foto harus ada dalam empat versi di `photoBase`, sama seperti folder [`foto/`](../foto/):

```
<file>.jpg          biasa
hd/<file>.jpg       besar, untuk layar penuh dan lightbox
webp/<file>.webp    WebP
webp/<file>-480.webp  WebP 480 px (sampul dan foto mempelai)
```

`focus` (opsional) menjadi `object-position`, selalu dua persen dipisah satu spasi (`"50% 30%"`). Tanpa `focus`, posisi bawaan tema yang dipakai. Nilai `"50% 50%"` (penggeser di portal tidak disentuh) dianggap sama dengan tanpa `focus`. Di sampul Biru Kabut pada layar lebar, fokus yang lebih rendah dari tengah (di atas 50%) juga menggeser foto naik, supaya wajah tidak tertutup nama. Tanpa `alt`, dibuat otomatis ("Foto Laras dan Bima 3").

Saat mengisi tema, "No. 5", kode pos lima angka, dan gelar di belakang nama (", S.T.") diikat dengan spasi khusus supaya tidak terpisah baris. Datanya sendiri tidak berubah.

### Turunan

`IsiUndangan.normalisasi(data)` melengkapi data dengan teks siap tampil. Turunan inilah yang dirujuk tema, dan semuanya ikut tersimpan di blok `data-undangan`:

| Kunci | Contoh |
|---|---|
| `couple`, `coupleAnd` | "Laras & Bima", "Laras dan Bima" |
| `date.long`, `date.short`, `date.dayName`, `date.day`, `date.month`, `date.year`, `date.monthYear` | "Minggu, 12 Desember 2027", "12 Desember 2027", "Minggu", "12", "Desember", "2027", "Desember 2027" |
| `date.dots`, `date.dotsSpaced` | "12.12.2027", "12 · 12 · 2027" |
| `zone.short`, `zone.long` | "WITA", "Waktu Indonesia Tengah" |
| `rsvpDeadlineLong` | "5 Desember 2027" |
| `bride.parents`, `bride.childOfFather`, `bride.family` | "Putri dari Bapak Wiryo Hadi & Ibu Sekar Arum", "Putri dari Bapak Wiryo Hadi", "Keluarga Bapak Wiryo Hadi & Ibu Sekar Arum" |
| `bride.instagramHandle`, `bride.instagramUrl` | "@laras.contoh", "https://instagram.com/laras.contoh" |
| `events.akad.dateLong`, `.timeRange`, `.timeRangeZone`, `.zone`, `.mapsUrl` | "Minggu, 12 Desember 2027", "09.00 – 10.30", "09.00 – 10.30 WITA", "WITA", tautan Google Maps |
| `gifts.accounts.0.numberDisplay`, `.copyWhat` | "1234 5678 90", "Nomor rekening" atau "Nomor dompet digital" |
| `gifts.address.copy` | "Larasati Pramesti, Jl. Contoh Raya No. 1, Denpasar, Bali" |

`date` dan `zone` diambil dari acara yang paling awal.

## Menandai tema

Atribut pengikat hanya dibaca portal dan dibuang dari halaman klien. Di demo, atribut ini tidak berpengaruh apa-apa.

| Atribut | Arti |
|---|---|
| `data-isi="bride.fullName"` | Ganti teks elemen. Bisa juga templat: `data-isi="a.n. {gifts.accounts.0.holder}"`. Bila elemen punya anak elemen (ikon, `<br>`, `<span>`), hanya teks langsung pertamanya yang diganti |
| `data-isi-attr='{"href":"{events.akad.mapsUrl}"}'` | Ganti atribut (JSON, nilainya templat) |
| `data-isi-foto="gallery.0"` | Ganti foto di `src`, `srcset`, `content` (og:image), atau `href`, beserta `alt` (bila tidak kosong) dan titik fokus. Dengan cadangan, `data-isi-foto="gallery.4 \| cover"`, yang dipakai foto pertama yang ada. Di dalam `<picture>`, `<source>` WebP diberi `data-isi-foto` yang sama dengan `<img>`-nya |
| `data-isi-tampil="sections.story"` | Hapus elemen bila nilainya kosong atau false. Untuk slot daftar: `data-isi-tampil="gallery.5"`. Kebalikan: `"!demo"` |
| `data-isi-salam="judul"` | Teks salam: `judul`, `sub`, `pembuka`, `penutup` |

Aturan:

- **Slot tetap.** Daftar (galeri, kisah, rekening) ditandai per butir dengan indeks, misalnya `gallery.3`. Bila data klien lebih sedikit, butir yang kosong dihapus. Bila tema menampilkan foto galeri dengan urutan berbeda dari data contoh, indeksnya mengikuti foto yang tampil (Biru Kabut menampilkan `galeri-6` di posisi keempat, jadi elemen itu bertanda `gallery.5`). Susunan galeri harus tetap utuh dengan foto yang lebih sedikit: Biru Kabut memilih susunan petaknya menurut jumlah foto (1–6, lewat `:has()`), jadi tidak ada sel kosong; satu foto di layar lebar menjadi satu petak di tengah.
- **Foto tema selalu dari `foto/`.** Pengisi mengenali foto lewat jalur `foto/`, `foto/hd/`, `foto/webp/`. Foto hiasan (latar RSVP, penutup) diikat ke salah satu foto galeri dengan cadangan sampul (`gallery.4 | cover`), supaya undangan tetap bisa terbit walau galeri klien lebih sedikit. Bagian galerinya sendiri bertanda `data-isi-tampil="gallery"`, jadi hilang bila tidak ada foto sama sekali.
- **Orang tua tidak lengkap.** Penyambung "& Ibu …" dibungkus dua `data-isi-tampil` bersarang (`bride.father`, lalu `bride.mother`), jadi hanya tampil bila ayah dan ibu sama-sama ada. `childOfFather`, `parents`, dan `family` sudah menyesuaikan sendiri bila salah satunya kosong.
- **Skrip tema membaca `EVENT`**, bukan teks di halaman, dan tidak boleh menulis data contoh secara langsung. Contoh yang sudah diganti di Biru Kabut: zona waktu di tautan kalender, tanggal di pesan RSVP, jalur foto HD di lightbox.
- **Catatan kaki tema** (nama tema, font, dan "data contoh") diberi `data-isi-tampil="demo"`, supaya hilang di undangan klien. Judul tab klien diisi "Undangan Pernikahan {couple}" oleh pengisi.
- **Isian yang boleh kosong** tidak boleh menghentikan skrip: jam selesai (`endsAt`), batas RSVP, alamat, tautan peta, kisah, hadiah, dan acara kedua. Pengisi menghapus `endsAt` yang kosong, jadi skrip cukup memakai `endsAt ?? startsAt`. Skrip yang berhenti di tengah membuat tamu terkunci di sampul.
- Bagian yang bisa dimatikan dari portal (`sections.countdown`) harus aman bila elemennya tidak ada. Skrip tema perlu memeriksanya lebih dulu.

### Salam

Untuk `islami`, teks salam tema dipakai apa adanya. Untuk salam lain, teksnya diambil dari `SALAM` di `isi-undangan.js`:

| | judul | sub | pembuka | penutup |
|---|---|---|---|---|
| umum | Salam Sejahtera | (dihapus) | Dengan penuh sukacita, kami mengundang … | Terima kasih atas doa dan restu Anda. |
| kristiani | Salam Damai Sejahtera | dalam kasih Tuhan Yesus Kristus | Dengan penuh syukur atas kasih Tuhan, kami mengundang … | Tuhan memberkati. |
| hindu | Om Swastiastu | (dihapus) | Atas asung kerta wara nugraha Ida Sang Hyang Widhi Wasa, kami mengundang … | Om Shanti Shanti Shanti Om. |

## Menguji

```bash
npm ci --prefix alat
node alat/uji-tema.cjs biru-kabut --foto /tmp/foto-uji
```

GitHub Actions menjalankan uji yang sama untuk semua tema di setiap push (`node alat/uji-tema.cjs semua`). Tema baru ikut teruji sendiri begitu halamannya punya blok `data-undangan`.

Uji ini membuka tema di Chromium (Playwright) dan memeriksa enam hal:

1. **Demo:** demo terbuka tanpa galat, dan blok `data-undangan` sama dengan `normalisasi(contoh-data.json)`.
2. **Identik:** diisi data contoh, teks dan atribut halaman tidak berubah.
3. **Bersih:** diisi data uji (Nadia & Raka, salam Kristiani, WIB, 2 momen kisah, 1 rekening), tidak tersisa satu pun data contoh di luar skrip, dan setiap `<source>` WebP menunjuk foto yang sama dengan `<img>`-nya. Hasilnya juga harus sama bila diisi di Node dengan jsdom, seperti cara portal menerbitkan undangan klien.
4. **Tampil:** hasilnya terbuka tanpa galat, nama dan tanggal baru terlihat, foto termuat, tautan kalender memakai data baru, contoh ucapan tidak memakai ungkapan islami, dan sesudah sampul dibuka ada tepat satu h1 berisi nama mempelai baru.
5. **Batas:** galeri 0 sampai 6 foto tetap bisa diterbitkan dan terbuka tanpa galat, dan di lebar 390 dan 1280 setiap sel grid galeri terisi dan setiap petak ada di dalam kotak galeri; tanpa ibu atau tanpa ayah tidak menyisakan "&"; tautan peta `javascript:`, titik fokus berisi CSS lain, dan nama berkas berisi jalur ditolak. Varian tanpa foto galeri sekaligus menguji undangan paling sederhana (satu acara, tanpa jam selesai, batas RSVP, kisah, dan hadiah). Tema yang galerinya sengaja renggang (Kelopak Mimpi) dilewati untuk sel kosong; susunannya diperiksa dengan mata lewat `--foto`.
6. **Muat:** di HP selebar 360 px, nama mempelai yang panjang dan nomor rekening 18 angka tampil utuh dalam satu baris, halamannya tidak melebar, dan tombol sampul ada di dalam layar.

Hasil isian ditulis ke `uji-keluaran/` (diabaikan git), jadi bisa dibuka langsung di browser. Dengan `--foto`, tangkapan layar sampul, halaman, dan galeri 1–6 foto disimpan ke folder itu.

## Status tema

| Tema | Format data v1 | Catatan |
|---|---|---|
| Biru Kabut | Siap | Tema percontohan |
| Lengkung Sage, Parallax & Sway, Garis Editorial, Truntum Terakota, Edisi Monokrom, Amplop Linen, Riviera Kobalt, Kaca Patri, Kelopak Mimpi | Siap | |

Belum didukung di tema mana pun: lagu pilihan klien (`music`), dan mematikan buku ucapan (`sections.wishes`).
