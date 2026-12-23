/*
 * Penghubung RSVP dan buku ucapan ke server (API mengundang-api di /api/).
 *
 * Undangan klien menandai dirinya dengan satu tag di <head>:
 *   <meta name="acara" content="laras-bima">
 * Tanpa tag itu (semua demo di katalog), Acara.aktif = false: tema tetap menyimpan RSVP dan
 * ucapan di perangkat seperti biasa, dan tidak ada satu pun permintaan ke server.
 *
 * Dipakai tema:
 *   Acara.aktif                          true bila undangan bertag acara
 *   Acara.kunci("bk-rsvp")               kunci localStorage, diberi awalan slug bila aktif, supaya
 *                                        dua undangan klien di domain ini tidak saling berbagi data
 *   Acara.kirimRsvp({nama, kehadiran, jumlah, telepon, pesan}, form)
 *                                        kehadiran: "hadir" | "tidak" | "ragu"
 *   Acara.kehadiran("Tidak hadir")       label pilihan tema → "hadir" | "tidak" | "ragu"
 *   Acara.muatUcapan()                   halaman pertama → Acara.ucapan, Acara.jumlahUcapan
 *   Acara.muatLagi()                     halaman berikutnya (bila Acara.adaLagi)
 *   Acara.kirimUcapan({nama, pesan}, form) → ucapan baru, sudah ditambahkan di depan Acara.ucapan
 * Setiap ucapan berbentuk { id, name, msg, at } (at = milidetik), sama dengan data contoh tema.
 * Fungsi kirim/muat melempar Error dengan pesan yang siap ditampilkan ke tamu. Galat dari server juga
 * membawa .kode, mis. "rsvp_ditutup" (403) bila batas RSVP atau hari acara sudah lewat.
 *
 * Jawaban 2xx yang bukan JSON dari server undangan (halaman login Wi-Fi publik, proxy) dianggap gagal,
 * bukan berhasil, karena data tamu belum tentu tersimpan. Bila berkas ini gagal dimuat di undangan
 * klien, tema memakai cadangan yang menolak setiap kiriman (lihat "const ACARA" di skrip tema).
 */
(() => {
  "use strict";

  const POLA_SLUG = /^[a-z0-9]([a-z0-9-]{0,48}[a-z0-9])?$/;
  const tag = document.querySelector('meta[name="acara"]');
  const slug = tag && POLA_SLUG.test(tag.content) ? tag.content : null;
  const dasar = slug ? `/api/acara/${slug}` : null;
  // Kode dari tautan per tamu (?u=…), supaya jawaban tercatat atas nama yang diundang. Boleh tidak ada.
  const kodeTamu = new URLSearchParams(location.search).get("u") || undefined;
  const HALAMAN = 50;

  const CATATAN = {
    rsvp: "Jawaban Anda dikirim ke kedua mempelai dan tidak ditampilkan ke tamu lain.",
    ucapan: "Nama dan ucapan Anda tampil untuk semua tamu undangan ini.",
    "rsvp-doa": "Jawaban Anda dikirim ke kedua mempelai. Doa yang Anda tulis tampil di bagian Doa & ucapan.",
    lain: "Dikirim ke kedua mempelai.",
  };
  const TEKS_PREVIEW = "Preview: data tersimpan di perangkat ini saja.";

  // Satu id acak per perangkat: mengirim ulang RSVP dari HP yang sama memperbarui jawaban.
  function perangkatId() {
    const KUNCI = "mengundang-perangkat";
    try {
      const ada = localStorage.getItem(KUNCI);
      if (ada && /^[0-9a-f-]{36}$/i.test(ada)) return ada;
    } catch {}
    let id;
    if (crypto.randomUUID) id = crypto.randomUUID();
    else {
      const b = crypto.getRandomValues(new Uint8Array(16));
      b[6] = (b[6] & 0x0f) | 0x40;
      b[8] = (b[8] & 0x3f) | 0x80;
      const h = [...b].map((x) => x.toString(16).padStart(2, "0")).join("");
      id = `${h.slice(0, 8)}-${h.slice(8, 12)}-${h.slice(12, 16)}-${h.slice(16, 20)}-${h.slice(20)}`;
    }
    try { localStorage.setItem(KUNCI, id); } catch {}
    return id;
  }

  const GAGAL_TERHUBUNG = "Gagal terhubung. Periksa koneksi internet, lalu coba lagi.";

  async function minta(metode, jalur, isi) {
    const henti = new AbortController();
    // Batas waktu berlaku sampai isi jawaban selesai dibaca, bukan hanya sampai header tiba.
    const waktu = setTimeout(() => henti.abort(), 15000);
    let res;
    let data = null;
    try {
      res = await fetch(dasar + jalur, {
        method: metode,
        headers: isi ? { "Content-Type": "application/json" } : {},
        body: isi ? JSON.stringify(isi) : undefined,
        credentials: "omit",
        cache: "no-store",
        signal: henti.signal,
      });
      try {
        data = await res.json();
      } catch (e) {
        if (henti.signal.aborted) throw e;
      }
    } catch {
      throw new Error(GAGAL_TERHUBUNG);
    } finally {
      clearTimeout(waktu);
    }
    if (res.ok) {
      // 2xx tanpa JSON (mis. halaman login Wi-Fi publik) bukan jawaban server undangan: data belum tentu tersimpan.
      harus(data && typeof data === "object");
      return data;
    }
    if (res.status === 429) throw new Error("Terlalu banyak percobaan. Tunggu sebentar, lalu coba lagi.");
    const cadangan = metode === "GET" ? "Gagal memuat. Coba lagi sebentar lagi." : "Gagal mengirim. Coba lagi sebentar lagi.";
    const galat = new Error((data && typeof data.pesan === "string" && data.pesan) || cadangan);
    galat.kode = data && data.galat;
    galat.kolom = data && data.kolom;
    throw galat;
  }

  // Jawaban yang bentuknya tidak dikenal diperlakukan seperti gagal terhubung.
  function harus(syarat) {
    if (!syarat) throw new Error(GAGAL_TERHUBUNG);
  }

  const keUcapan = (u) => ({
    id: u.id,
    name: String(u.nama ?? ""),
    msg: String(u.pesan ?? ""),
    at: Date.parse(u.dibuat) || Date.now(),
  });
  // Isi kolom jebakan (tidak terlihat oleh tamu); bot yang mengisinya diabaikan server.
  const jebakan = (form) => (form && form.elements.situs ? form.elements.situs.value : "") || undefined;

  const Acara = {
    aktif: !!slug,
    slug,
    ucapan: [],
    jumlahUcapan: 0,
    adaLagi: false,
    _berikutnya: null,
    // Ucapan yang dikirim dari halaman ini; tetap tampil walau terkirim sebelum daftar selesai dimuat.
    _terkirim: [],

    kunci(k) {
      return slug ? `acara:${slug}:${k}` : k;
    },

    kehadiran(label) {
      const t = String(label || "").toLowerCase();
      if (/tidak|berhalangan|maaf/.test(t)) return "tidak";
      if (/ragu|belum|mungkin/.test(t)) return "ragu";
      return "hadir";
    },

    async kirimRsvp({ nama, kehadiran, jumlah, telepon, pesan }, form) {
      const isi = { perangkat_id: perangkatId(), nama, kehadiran, kode_tamu: kodeTamu, situs: jebakan(form) };
      if (kehadiran !== "tidak" && Number.isInteger(+jumlah) && +jumlah > 0) isi.jumlah = +jumlah;
      if (telepon) isi.telepon = telepon;
      if (pesan) isi.pesan = pesan;
      const data = await minta("PUT", "/rsvp", isi);
      harus(data.rsvp && typeof data.rsvp === "object");
      return data;
    },

    async muatUcapan() {
      const data = await minta("GET", `/ucapan?batas=${HALAMAN}`);
      harus(Array.isArray(data.ucapan));
      const halaman = data.ucapan.map(keUcapan);
      const ada = new Set(halaman.map((u) => u.id));
      const susulan = this._terkirim.filter((u) => !ada.has(u.id));
      this.ucapan = [...susulan, ...halaman];
      this.jumlahUcapan = (Number.isInteger(data.jumlah) ? data.jumlah : halaman.length) + susulan.length;
      this._lanjut(data.berikutnya);
      return this.ucapan;
    },

    async muatLagi() {
      if (this._berikutnya === null) return this.ucapan;
      const sebelum = this._berikutnya;
      const data = await minta("GET", `/ucapan?batas=${HALAMAN}&sebelum=${sebelum}`);
      harus(Array.isArray(data.ucapan));
      const ada = new Set(this.ucapan.map((u) => u.id));
      const baru = data.ucapan.map(keUcapan).filter((u) => !ada.has(u.id));
      this.ucapan.push(...baru);
      if (Number.isInteger(data.jumlah)) this.jumlahUcapan = data.jumlah;
      // Penanda halaman harus mundur (id makin kecil) dan membawa ucapan baru. Bila tidak,
      // berhenti di sini, supaya tema tidak meminta halaman yang sama tanpa henti.
      this._lanjut(baru.length && data.berikutnya < sebelum ? data.berikutnya : null);
      return this.ucapan;
    },

    async kirimUcapan({ nama, pesan }, form) {
      const data = await minta("POST", "/ucapan", { nama, pesan, kode_tamu: kodeTamu, situs: jebakan(form) });
      harus(data.ucapan && typeof data.ucapan === "object");
      const u = keUcapan(data.ucapan);
      this._terkirim.push(u);
      this.ucapan.unshift(u);
      this.jumlahUcapan += 1;
      return u;
    },

    _lanjut(berikutnya) {
      this._berikutnya = Number.isInteger(berikutnya) ? berikutnya : null;
      this.adaLagi = this._berikutnya !== null;
    },
  };
  window.Acara = Acara;

  if (!Acara.aktif) return;

  // Ganti keterangan "Preview" dan pasang kolom jebakan di setiap form, setelah HTML siap.
  const siapkan = () => {
    for (const el of document.querySelectorAll("[data-catatan]")) {
      el.textContent = CATATAN[el.dataset.catatan] || CATATAN.lain;
    }
    for (const el of document.querySelectorAll("p, small, span, div")) {
      if (el.children.length === 0 && el.textContent.trim() === TEKS_PREVIEW) el.textContent = CATATAN.lain;
    }
    for (const form of document.querySelectorAll("form")) {
      if (form.elements.situs) continue;
      const input = document.createElement("input");
      input.type = "text";
      input.name = "situs";
      input.tabIndex = -1;
      input.autocomplete = "off";
      input.setAttribute("aria-hidden", "true");
      input.style.cssText = "position:absolute!important;left:-9999px!important;width:1px;height:1px;opacity:0";
      form.append(input);
    }
  };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", siapkan, { once: true });
  else siapkan();
})();
