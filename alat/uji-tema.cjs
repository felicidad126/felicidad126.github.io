#!/usr/bin/env node
/*
 * Uji pengikat data sebuah tema.
 *
 *   node alat/uji-tema.cjs biru-kabut [tema lain...] [--foto <folder>]
 *   node alat/uji-tema.cjs semua          setiap folder yang halamannya punya blok data-undangan (dipakai GitHub Actions)
 *
 * Untuk setiap tema:
 *   1. Demo: halaman tema terbuka tanpa galat, dan blok data-undangan sama dengan normalisasi(contoh-data.json).
 *   2. Identik: diisi dengan data contoh, teks dan atribut halaman tidak berubah (alt dan aria-label hanya dicatat).
 *   3. Bersih: diisi dengan uji-data.json, tidak tersisa data contoh (Laras, Denpasar, ...) di luar skrip, dan hasilnya
 *      sama bila diisi di Node dengan jsdom, seperti cara portal menerbitkan undangan klien.
 *   4. Tampil: hasil isian terbuka tanpa galat, sampul bisa dibuka, nama dan tanggal baru tampil, foto termuat, dan
 *      sesudah sampul dibuka ada tepat satu h1 berisi nama mempelai baru.
 *   5. Batas: galeri 0 sampai 6 foto tetap bisa terbit dan terbuka tanpa galat, dan susunan galerinya (di HP dan layar
 *      lebar) tidak punya petak di luar kotak atau sel kosong (kecuali desain temanya memang renggang); undangan paling
 *      sederhana (satu acara, tanpa jam selesai, batas RSVP, kisah, dan hadiah) juga terbuka; orang tua yang tidak lengkap
 *      tidak menyisakan "&"; data yang tidak sah (tautan peta bukan https, titik fokus, nama berkas foto) ditolak.
 *   6. Muat: di HP selebar 360 px dan laptop 1366 x 650, nama mempelai yang panjang dan nomor rekening 18 angka tampil utuh dalam satu baris,
 *      halamannya tidak melebar, dan tombol sampul ada di dalam layar.
 * Hasil isian ditulis ke uji-keluaran/ (diabaikan git). Dengan --foto, tangkapan layar HP dan galeri disimpan ke folder itu.
 * Butuh Playwright dan jsdom: npm ci --prefix alat. Tanpa jsdom, perbandingan dengan portal dilewati (di CI: gagal).
 */
"use strict";
const http = require("http");
const fs = require("fs");
const path = require("path");
const { chromium } = require("playwright");

const REPO = path.resolve(__dirname, "..");
const LIB = path.join(__dirname, "isi-undangan.js");
const I = require(LIB);
const CONTOH = JSON.parse(fs.readFileSync(path.join(__dirname, "contoh-data.json"), "utf8"));
const UJI = JSON.parse(fs.readFileSync(path.join(__dirname, "uji-data.json"), "utf8"));
const LARANGAN = [
  "Laras", "Bima", "Pramesti", "Wiryo", "Sekar Arum", "Arif Hidayat", "Siti Aminah", "laras.contoh", "bima.contoh",
  "Denpasar", "Contoh Raya", "Contoh Kedua", "Serbaguna", "Rumah Keluarga", "Desember 2027", "2027-12", "12.12.2027",
  "WITA", "Makassar", "1234", "0812", "-8.65", "115.21", "data contoh", "Assalamu", "Wassalamu", "Allah SWT",
  "Bertemu", "Selamanya", "Awal cerita", "Tawa kita",
];
const HARUS_TAMPIL = ["Nadia", "Raka", "Minggu, 14 Februari 2027", "Pemberkatan", "Gereja Uji Coba", "10.00 – 11.30 WIB", "Salam Damai Sejahtera"];

// Portal (alat/isi.cjs di repo invitation-helonoia) mengisi tema di Node dengan jsdom, bukan di browser.
let JSDOM = null;
try { ({ JSDOM } = require("jsdom")); } catch (e) { if (process.env.CI) throw e; }
// Tema diuji beberapa sekaligus: hampir seluruh waktunya jeda menunggu animasi, bukan kerja CPU.
const SEJAJAR = 5;

const args = process.argv.slice(2);
const iFoto = args.indexOf("--foto");
const FOLDER_FOTO = iFoto >= 0 ? path.resolve(args[iFoto + 1]) : null;
// Tanpa --foto, iFoto = -1; jangan sampai argumen pertama (indeks 0) ikut dibuang sebagai folder foto.
let TEMA = args.filter((a, i) => !a.startsWith("--") && (iFoto < 0 || i !== iFoto + 1));
if (TEMA.length === 1 && TEMA[0] === "semua") {
  TEMA = fs.readdirSync(REPO).filter((f) => {
    const h = path.join(REPO, f, "index.html");
    return fs.existsSync(h) && fs.readFileSync(h, "utf8").includes('id="data-undangan"');
  });
}
if (!TEMA.length) {
  console.error("Pakai: node alat/uji-tema.cjs <folder-tema> [...] | semua [--foto <folder>]");
  process.exit(2);
}

const TIPE = { ".html": "text/html; charset=utf-8", ".js": "text/javascript", ".json": "application/json", ".jpg": "image/jpeg",
  ".webp": "image/webp", ".png": "image/png", ".svg": "image/svg+xml", ".woff2": "font/woff2", ".ico": "image/x-icon", ".css": "text/css" };
function server() {
  return http.createServer((req, res) => {
    const p = decodeURIComponent(new URL(req.url, "http://x").pathname);
    let f = path.join(REPO, p);
    if (!f.startsWith(REPO)) { res.writeHead(403).end(); return; }
    if (fs.existsSync(f) && fs.statSync(f).isDirectory()) f = path.join(f, "index.html");
    if (!fs.existsSync(f)) { res.writeHead(404, { "Content-Type": "application/json" }).end('{"galat":"tidak_ada"}'); return; }
    res.writeHead(200, { "Content-Type": TIPE[path.extname(f)] || "application/octet-stream", "Cache-Control": "no-store" });
    fs.createReadStream(f).pipe(res);
  });
}

// Galat yang bukan dari tema: font Google tidak terjangkau dari lingkungan uji, dsb.
const abaikan = (t) => /fonts\.(googleapis|gstatic)\.com|ERR_NAME_NOT_RESOLVED|ERR_TUNNEL|ERR_PROXY|net::ERR_/.test(t);

const tombolSampul = (page) => page.locator("#openBtn, #open, #openInv, #seal, button:has-text('Buka Undangan')").first();
const terkunci = () => [...document.querySelectorAll("form")].some((f) => f.closest("[inert]:not([role=tabpanel])"));
// Sesudah sampul diketuk, isi undangan baru bisa dipakai setelah animasinya selesai. Lamanya mengikuti kecepatan mesin,
// jadi ditunggu sampai benar-benar terbuka (paling lama 10 detik), bukan sekian milidetik.
async function tungguTerbuka(page) {
  return page.waitForFunction(`!(${terkunci})()`, null, { timeout: 10000 }).then(() => true, () => false);
}

async function bukaHalaman(browser, url) {
  const page = await browser.newPage({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1 });
  const galat = [];
  page.on("pageerror", (e) => galat.push(`pageerror: ${e.message}`));
  page.on("console", (m) => { if (m.type() === "error" && !abaikan(m.text())) galat.push(`console: ${m.text()}`); });
  page.on("requestfailed", (r) => { if (!abaikan(r.url() + " " + (r.failure() || {}).errorText)) galat.push(`gagal muat: ${r.url()}`); });
  await page.goto(url, { waitUntil: "load" });
  return { page, galat };
}

function buangSkrip(html) {
  return html.replace(/<script(?![^>]*id="data-undangan")[^>]*>[\s\S]*?<\/script>/g, "");
}
function cariLarangan(teks) {
  const hasil = [];
  for (const kata of LARANGAN) {
    let i = teks.indexOf(kata);
    while (i >= 0) {
      hasil.push(`"${kata}" … ${teks.slice(Math.max(0, i - 60), i + kata.length + 40).replace(/\s+/g, " ")}`);
      i = teks.indexOf(kata, i + 1);
    }
  }
  return hasil;
}

async function ujiTema(browser, base, tema) {
  const gagal = [], catatan = [];
  const asli = fs.readFileSync(path.join(REPO, tema, "index.html"), "utf8");

  // 1. Demo
  {
    const { page, galat } = await bukaHalaman(browser, `${base}/${tema}/`);
    const blok = await page.evaluate(() => { const b = document.getElementById("data-undangan"); return b && b.textContent; });
    if (!blok) gagal.push("demo: tidak ada blok data-undangan");
    else if (JSON.stringify(JSON.parse(blok)) !== JSON.stringify(I.normalisasi(CONTOH))) gagal.push("demo: blok data-undangan berbeda dari normalisasi(contoh-data.json)");
    await page.waitForTimeout(500);
    gagal.push(...galat.map((g) => `demo: ${g}`));
    await page.close();
  }

  // 2. Identik dengan data contoh (dibandingkan di browser, memakai DOMParser)
  {
    const page = await browser.newPage();
    await page.goto(`${base}/alat/`);
    await page.addScriptTag({ path: LIB });
    const beda = await page.evaluate(({ html, data }) => {
      const p = new DOMParser();
      const a = p.parseFromString(html, "text/html"), b = p.parseFromString(html, "text/html");
      IsiUndangan.isiDokumen(b, data);
      const teks = (doc) => {
        const c = doc.documentElement.cloneNode(true);
        c.querySelectorAll("script,style,template,noscript").forEach((n) => n.remove());
        return c.textContent.replace(/\s+/g, " ").trim();
      };
      const out = { teks: null, atribut: [], catatan: [] };
      const ta = teks(a), tb = teks(b);
      if (ta !== tb) {
        let i = 0;
        while (i < ta.length && ta[i] === tb[i]) i++;
        out.teks = `asli: …${ta.slice(Math.max(0, i - 50), i + 60)}…\n      isi:  …${tb.slice(Math.max(0, i - 50), i + 60)}…`;
      }
      const ea = Array.from(a.querySelectorAll("*")), eb = Array.from(b.querySelectorAll("*"));
      if (ea.length !== eb.length) out.atribut.push(`jumlah elemen berbeda: ${ea.length} vs ${eb.length}`);
      for (let i = 0; i < Math.min(ea.length, eb.length); i++) {
        const x = ea[i], y = eb[i];
        const nama = new Set([...x.getAttributeNames(), ...y.getAttributeNames()].filter((n) => !n.startsWith("data-isi")));
        for (const n of nama) {
          const va = x.getAttribute(n), vb = y.getAttribute(n);
          if (va === vb) continue;
          const pesan = `<${x.tagName.toLowerCase()}${x.id ? "#" + x.id : ""}> ${n}: "${va}" → "${vb}"`;
          (n === "alt" || n === "aria-label" ? out.catatan : out.atribut).push(pesan);
        }
      }
      return out;
    }, { html: asli, data: CONTOH });
    if (beda.teks) gagal.push(`identik: teks berubah\n      ${beda.teks}`);
    gagal.push(...beda.atribut.map((x) => `identik: ${x}`));
    catatan.push(...beda.catatan.map((x) => `identik: ${x}`));

    // 3. Bersih dengan data lain
    const isi = (opsi) => page.evaluate(({ html, data, opsi }) => IsiUndangan.isiHtml(html, data, opsi), { html: asli, data: UJI, opsi });
    const klien = await isi({ folderTema: `/${tema}/`, acara: "uji-coba", asal: "https://invitation.helonoia.com" });
    const pratinjau = await isi({ folderTema: `/${tema}/`, asal: "https://invitation.helonoia.com" });
    if (JSDOM) {
      const portal = I.isiHtml(asli, UJI, { folderTema: `/${tema}/`, acara: "uji-coba", asal: "https://invitation.helonoia.com", parse: (h) => new JSDOM(h).window.document });
      const sama = await page.evaluate(([a, b]) => {
        const p = new DOMParser();
        return p.parseFromString(a, "text/html").isEqualNode(p.parseFromString(b, "text/html"));
      }, [klien, portal]);
      if (!sama) gagal.push("bersih: hasil pengisian di portal (jsdom) berbeda dari hasil di browser");
    } else catatan.push("jsdom belum terpasang; perbandingan dengan portal dilewati");
    await page.close();
    for (const [folder, html] of [[tema, klien], [`${tema}-pratinjau`, pratinjau]]) {
      fs.mkdirSync(path.join(REPO, "uji-keluaran", folder), { recursive: true });
      fs.writeFileSync(path.join(REPO, "uji-keluaran", folder, "index.html"), html);
    }
    if (!klien.includes('<meta name="acara" content="uji-coba">')) gagal.push("bersih: tag acara tidak terpasang");
    // Data URI di CSS (kabut, butiran, dsb.) tidak boleh ikut berubah saat alamat relatif dijadikan absolut: url(%23f) di
    // dalam SVG adalah rujukan ke filter atau mask di SVG itu sendiri, bukan alamat berkas.
    for (const m of asli.matchAll(/url\(\s*(["'])(data:[\s\S]*?)\1\s*\)/g)) {
      if (!klien.includes(m[2])) gagal.push(`bersih: data URI berubah (${m[2].slice(0, 48)}…)`);
    }
    gagal.push(...cariLarangan(buangSkrip(klien)).map((x) => `bersih: ${x}`));
    // Sumber WebP di <picture> harus menunjuk foto yang sama dengan <img>-nya. <source> yang lupa diberi data-isi-foto
    // masih memakai foto contoh, dan browser yang mendukung WebP menampilkan foto itu, bukan foto klien.
    const namaFoto = (u) => (/foto\/(?:hd\/|webp\/)?([A-Za-z0-9_-]+?)(?:-480)?\.(?:jpe?g|webp|png)$/.exec(u) || [, u])[1];
    for (const [blok] of buangSkrip(klien).matchAll(/<picture>[\s\S]*?<\/picture>/g)) {
      const alamat = [...blok.matchAll(/\s(?:src|srcset)="([^"]*)"/g)].flatMap((m) => m[1].split(",").map((b) => b.trim().split(/\s+/)[0]));
      if (new Set(alamat.map(namaFoto)).size > 1) gagal.push(`bersih: <picture> memakai foto berbeda: ${alamat.join(", ")}`);
    }
    const skrip = (klien.match(/<script(?![^>]*id="data-undangan")[^>]*>[\s\S]*?<\/script>/g) || []).join("\n");
    catatan.push(...cariLarangan(skrip).map((x) => `di skrip (periksa manual): ${x}`));
  }

  // 4. Tampil
  {
    const { page, galat } = await bukaHalaman(browser, `${base}/uji-keluaran/${tema}-pratinjau/`);
    await page.waitForTimeout(600);
    if (FOLDER_FOTO) await page.screenshot({ path: path.join(FOLDER_FOTO, `${tema}-1-sampul.png`) });
    const tombol = tombolSampul(page);
    if (await tombol.count()) await tombol.click().catch(() => {});
    if (!(await tungguTerbuka(page))) gagal.push("tampil: undangan tetap terkunci setelah sampul dibuka");
    await page.waitForTimeout(2500);
    // Gulir pelan supaya foto lazy dan animasi muncul.
    const tinggi = await page.evaluate(() => document.documentElement.scrollHeight);
    let n = 2;
    for (let y = 0; y < tinggi; y += 700) {
      await page.evaluate((yy) => window.scrollTo(0, yy), y);
      await page.waitForTimeout(250);
      if (FOLDER_FOTO && y % 2100 === 0) await page.screenshot({ path: path.join(FOLDER_FOTO, `${tema}-${n++}.png`) });
    }
    await page.waitForTimeout(800);
    const bacaTeks = () => page.evaluate(() => document.body.innerText.replace(/\s+/g, " "));
    let teks = await bacaTeks();
    // Tema bertumpuk kartu (role="tab"): hanya kartu yang aktif tampak, jadi setiap tab dibuka bergantian.
    for (const tab of await page.locator('[role="tab"]').all()) { await tab.click(); await page.waitForTimeout(1200); teks += " " + await bacaTeks(); }
    // Tanpa membedakan huruf besar: innerText mengikuti text-transform di CSS tema.
    const adaTeks = (t) => teks.toLowerCase().includes(t.toLowerCase());
    for (const t of HARUS_TAMPIL) if (!adaTeks(t)) gagal.push(`tampil: "${t}" tidak terlihat`);
    // Termasuk contoh ucapan islami: data uji bersalam kristiani, jadi pratinjaunya harus memakai contoh ucapan netral.
    for (const t of ["Laras", "Denpasar", "Desember 2027", "sakinah", "Barakallahu"]) if (adaTeks(t)) gagal.push(`tampil: masih terlihat "${t}"`);
    // Catatan nama tema dan font hanya untuk demo.
    const namaTema = /<title[^>]*>[^<]*· ([^<]+)</.exec(asli)[1].replace(/&amp;/g, "&");
    for (const t of [namaTema, "Open Font License"]) if (adaTeks(t) || (await page.title()).includes(t)) gagal.push(`tampil: catatan tema "${t}" ikut ke undangan klien`);
    // Sesudah sampul dibuka, pembaca layar tetap menemukan tepat satu h1, berisi nama mempelai dari data.
    const h1 = await page.getByRole("heading", { level: 1 }).allTextContents();
    if (h1.length !== 1 || !h1[0].includes(UJI.bride.name) || !h1[0].includes(UJI.groom.name)) gagal.push(`tampil: h1 sesudah sampul dibuka ${JSON.stringify(h1)}, seharusnya satu, berisi ${UJI.bride.name} dan ${UJI.groom.name}`);
    const rusak = await page.evaluate(() => Array.from(document.images).filter((im) => im.complete && im.currentSrc && !im.naturalWidth).map((im) => im.currentSrc));
    gagal.push(...rusak.map((s) => `tampil: foto gagal dimuat ${s}`));
    const kalender = await page.evaluate(() => { const a = document.querySelector('a[href*="calendar.google.com"]'); return a ? decodeURIComponent(a.href) : ""; });
    if (kalender && !/Nadia/.test(kalender)) gagal.push(`tampil: tautan kalender belum memakai data baru: ${kalender.slice(0, 160)}`);
    gagal.push(...galat.map((g) => `tampil: ${g}`));
    await page.close();
  }

  // 5. Batas
  {
    const ubah = (fn) => { const d = JSON.parse(JSON.stringify(UJI)); fn(d); return d; };
    // Varian tanpa foto galeri sekaligus undangan paling sederhana: semua isian yang boleh kosong dikosongkan.
    const sederhana = (d) => {
      delete d.events.resepsi;
      for (const e of Object.values(d.events)) Object.assign(e, { endsAt: "", address: "", mapsUrl: "" });
      Object.assign(d, { rsvpDeadline: null, story: [], gifts: {}, sections: { story: false, gifts: false } });
    };
    const galeri = [6, 5, 4, 3, 2, 1, 0].map((n) => ({ n, data: ubah((d) => { d.gallery = d.gallery.slice(0, n); if (!n) sederhana(d); }) }));
    const ortu = [
      { nama: "tanpa ibu mempelai wanita", ada: UJI.bride.father, data: ubah((d) => { delete d.bride.mother; }) },
      { nama: "tanpa ayah mempelai pria", ada: UJI.groom.mother, data: ubah((d) => { delete d.groom.father; }) },
    ];
    const tolak = [
      { nama: "tautan peta javascript:", kunci: "mapsUrl", data: ubah((d) => { d.events.akad.mapsUrl = "javascript:alert(1)"; }) },
      { nama: "titik fokus berisi CSS lain", kunci: "titik fokus", data: ubah((d) => { d.cover.focus = "50% 50%;position:fixed;inset:0;z-index:99"; }) },
      { nama: "nama berkas foto berisi jalur", kunci: "nama berkas", data: ubah((d) => { d.gallery[1].file = "../galeri-2"; }) },
    ];
    const halaman = await browser.newPage();
    await halaman.goto(`${base}/alat/`);
    await halaman.addScriptTag({ path: LIB });
    const hasil = await halaman.evaluate(({ html, galeri, ortu, tolak, folderTema }) => {
      const out = { gagal: [], html: {} };
      const teks = (doc) => {
        const c = doc.documentElement.cloneNode(true);
        c.querySelectorAll("script,style,template,noscript,[aria-hidden='true']").forEach((n) => n.remove());
        return c.textContent.replace(/\s+/g, " ");
      };
      const ambil = (o, j) => j.split(".").reduce((x, k) => (x == null ? x : x[k]), o);
      const pola = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      for (const { n, data } of galeri) {
        const doc = new DOMParser().parseFromString(html, "text/html");
        // Penanda uji (bukan atribut pengikat, jadi tidak dibuang pengisi): slot galeri, bagiannya, dan foto bercadangan.
        for (const el of doc.querySelectorAll("[data-isi-tampil]")) {
          const m = /^gallery\.(\d+)$/.exec(el.getAttribute("data-isi-tampil").trim());
          if (m) { el.setAttribute("data-uji-slot", m[1]); el.closest("section")?.setAttribute("data-uji-galeri", ""); }
        }
        for (const el of doc.querySelectorAll("[data-isi-foto*='|']")) el.setAttribute("data-uji-foto", el.getAttribute("data-isi-foto"));
        try { IsiUndangan.isiDokumen(doc, data, { folderTema }); } catch (e) { out.gagal.push(`galeri ${n} foto: ${e.message}`); continue; }
        for (const el of doc.querySelectorAll("[data-uji-slot]")) {
          if (+el.getAttribute("data-uji-slot") >= n) out.gagal.push(`galeri ${n} foto: slot gallery.${el.getAttribute("data-uji-slot")} masih ada`);
        }
        if (!n && doc.querySelector("[data-uji-galeri]")) out.gagal.push("galeri 0 foto: bagian galeri yang kosong masih ada");
        const v = IsiUndangan.normalisasi(data);
        for (const el of doc.querySelectorAll("[data-uji-foto]")) {
          const f = el.getAttribute("data-uji-foto").split("|").map((j) => ambil(v, j.trim())).find((x) => x && x.file);
          const alamat = el.getAttribute("src") || el.getAttribute("srcset") || el.getAttribute("content") || "";
          if (!alamat.includes(`/${f.file}.`)) out.gagal.push(`galeri ${n} foto: "${el.getAttribute("data-uji-foto")}" memakai ${alamat}, seharusnya ${f.file}`);
        }
        // Sama dengan isiHtml, tetapi penanda uji ikut ke halaman supaya susunan galeri bisa diperiksa di browser.
        out.html[n] = "<!doctype html>\n" + doc.documentElement.outerHTML;
      }
      for (const k of ortu) {
        const doc = new DOMParser().parseFromString(html, "text/html");
        try { IsiUndangan.isiDokumen(doc, k.data); } catch (e) { out.gagal.push(`${k.nama}: ${e.message}`); continue; }
        const t = teks(doc);
        if (!t.includes(k.ada)) out.gagal.push(`${k.nama}: "${k.ada}" tidak tampil`);
        const m = new RegExp(`${pola(k.ada)}\\s*&|&\\s*${pola(k.ada)}|(dari|Keluarga)\\s*&`).exec(t);
        if (m) out.gagal.push(`${k.nama}: "&" tanpa pasangan … ${t.slice(Math.max(0, m.index - 50), m.index + 60)}`);
      }
      for (const k of tolak) {
        const doc = new DOMParser().parseFromString(html, "text/html");
        try { IsiUndangan.isiDokumen(doc, k.data); out.gagal.push(`${k.nama}: tidak ditolak`); }
        catch (e) { if (!e.message.includes(k.kunci)) out.gagal.push(`${k.nama}: galatnya tidak menyebut ${k.kunci}: ${e.message}`); }
      }
      return out;
    }, { html: asli, galeri, ortu, tolak, folderTema: `/${tema}/` });
    await halaman.close();
    gagal.push(...hasil.gagal.map((g) => `batas: ${g}`));
    // Galeri yang lebih sedikit juga harus terbuka tanpa galat (skrip galeri dan lightbox).
    // Dibuka bersamaan: hampir seluruh waktunya jeda menunggu animasi, bukan kerja CPU.
    const selKosong = [];
    await Promise.all(Object.keys(hasil.html).map(async (n) => {
      const folder = `${tema}-galeri-${n}`;
      fs.mkdirSync(path.join(REPO, "uji-keluaran", folder), { recursive: true });
      fs.writeFileSync(path.join(REPO, "uji-keluaran", folder, "index.html"), hasil.html[n]);
      const { page, galat } = await bukaHalaman(browser, `${base}/uji-keluaran/${folder}/`);
      const tombol = tombolSampul(page);
      if (await tombol.count()) await tombol.click().catch(() => {});
      if (!(await tungguTerbuka(page))) gagal.push(`batas, galeri ${n} foto: undangan tetap terkunci setelah sampul dibuka`);
      await page.waitForTimeout(1500);
      const tinggi = await page.evaluate(() => document.documentElement.scrollHeight);
      for (let y = 0; y < tinggi; y += 900) {
        await page.evaluate((yy) => window.scrollTo(0, yy), y);
        await page.waitForTimeout(150);
      }
      await page.waitForTimeout(500);
      const rusak = await page.evaluate(() => Array.from(document.images).filter((im) => im.complete && im.currentSrc && !im.naturalWidth).map((im) => im.currentSrc));
      gagal.push(...rusak.map((s) => `batas, galeri ${n} foto: foto gagal dimuat ${s}`), ...galat.map((g) => `batas, galeri ${n} foto: ${g}`));
      // Susunan galeri di HP dan layar lebar: setiap sel grid terisi petak, dan setiap petak ada di dalam kotak galeri.
      for (const lebar of [390, 1280]) {
        if (lebar !== 390) { await page.setViewportSize({ width: lebar, height: 800 }); await page.waitForTimeout(400); }
        const salah = await page.evaluate(() => {
          const slot = Array.from(document.querySelectorAll("[data-uji-slot]")), wadah = slot[0] && slot[0].parentElement;
          if (!wadah || getComputedStyle(wadah).display !== "grid" || slot.some((s) => s.parentElement !== wadah)) return [];
          const cs = getComputedStyle(wadah), jalur = (v) => v.split(" ").map(parseFloat);
          // Kotak tata letak (offset*), jadi transform animasi muncul dan hover tidak ikut terhitung.
          const kotak = slot.map((s) => {
            const [x, y] = s.offsetParent === wadah ? [s.offsetLeft, s.offsetTop] : [s.offsetLeft - wadah.offsetLeft - wadah.clientLeft, s.offsetTop - wadah.offsetTop - wadah.clientTop];
            return [x, y, s.offsetWidth, s.offsetHeight];
          });
          const salah = kotak.filter(([x, y, w, h]) => x < -1 || y < -1 || x + w > wadah.clientWidth + 1 || y + h > wadah.clientHeight + 1).map(() => "petak di luar kotak galeri");
          let y = parseFloat(cs.paddingTop);
          jalur(cs.gridTemplateRows).forEach((h, j) => {
            let x = parseFloat(cs.paddingLeft);
            jalur(cs.gridTemplateColumns).forEach((w, i) => {
              const cx = x + w / 2, cy = y + h / 2;
              if (!kotak.some(([kx, ky, kw, kh]) => cx >= kx && cx <= kx + kw && cy >= ky && cy <= ky + kh)) salah.push(`sel baris ${j + 1}, kolom ${i + 1} kosong`);
              x += w + (parseFloat(cs.columnGap) || 0);
            });
            y += h + (parseFloat(cs.rowGap) || 0);
          });
          return salah;
        });
        for (const s of salah) (s.startsWith("sel ") ? selKosong : gagal).push(`batas, galeri ${n} foto, lebar ${lebar}: ${s}`);
        const bagian = page.locator("[data-uji-galeri]");
        const tabGaleri = page.locator(`[role="tab"][aria-controls="${await bagian.count() ? await bagian.first().getAttribute("id") : ""}"]`);
        if (await tabGaleri.count()) { await tabGaleri.click(); await page.waitForTimeout(1200); }
        if (FOLDER_FOTO && await bagian.count()) await bagian.screenshot({ path: path.join(FOLDER_FOTO, `${tema}-galeri-${n}-${lebar}.png`) });
      }
      await page.close();
    }));
    // Susunan 6 foto adalah desain tema itu sendiri. Bila di sana sudah ada sel kosong, galerinya memang dibuat renggang.
    const renggang = selKosong.some((s) => s.includes("galeri 6 foto"));
    if (renggang) catatan.push("galeri sengaja renggang; susunan 1 sampai 5 foto diperiksa dengan mata (--foto)");
    else gagal.push(...selKosong);
  }

  // 6. Muat
  {
    const data = JSON.parse(JSON.stringify(UJI)), nomor = "821394712847198749";
    data.bride.name = "Kristiana"; data.groom.name = "Alexander"; data.gifts.accounts[0].number = nomor;
    const pengisi = await browser.newPage();
    await pengisi.goto(`${base}/alat/`);
    await pengisi.addScriptTag({ path: LIB });
    const html = await pengisi.evaluate(({ html, data, folderTema }) => IsiUndangan.isiHtml(html, data, { folderTema }), { html: asli, data, folderTema: `/${tema}/` });
    await pengisi.close();
    fs.mkdirSync(path.join(REPO, "uji-keluaran", `${tema}-panjang`), { recursive: true });
    fs.writeFileSync(path.join(REPO, "uji-keluaran", `${tema}-panjang`, "index.html"), html);
    // HP kecil dan laptop berlayar pendek.
    await Promise.all([[360, 740], [1366, 650]].map(async ([lebar, tinggi]) => {
    const hp = lebar < 700;
    const page = await browser.newPage({ viewport: { width: lebar, height: tinggi }, isMobile: hp, hasTouch: hp, reducedMotion: "reduce" });
    await page.goto(`${base}/uji-keluaran/${tema}-panjang/`, { waitUntil: "load" });
    await page.waitForTimeout(1200);
    const periksa = () => page.evaluate(({ nomor, lebar }) => {
      const salah = [], w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
      const isi = Math.max(innerWidth, document.documentElement.scrollWidth);
      if (isi > lebar) salah.push(`halaman melebar menjadi ${isi} px`);
      while (w.nextNode()) {
        const n = w.currentNode, t = n.nodeValue.trim(), angka = t.replace(/\s/g, "") === nomor;
        if (!(angka || t === "Kristiana" || t === "Alexander") || n.parentElement.closest("script,.sr") || !n.parentElement.checkVisibility({ visibilityProperty: true })) continue;
        // Judul yang hanya untuk pembaca layar (kotak 1px) tidak ikut diperiksa.
        if ([n.parentElement, n.parentElement.closest("h1,h2,h3")].some((e) => e && e.offsetWidth === 1)) continue;
        const r = document.createRange(); r.selectNodeContents(n);
        const k = [...r.getClientRects()].filter((x) => x.width > 1);
        if (k.some((x) => x.left < 0 || x.right > lebar)) salah.push(`"${t}" keluar layar (${Math.round(k[0].left)} sampai ${Math.round(k[0].right)})`);
        if (angka && k.length > 1) salah.push(`nomor rekening patah menjadi ${k.length} baris`);
        const kartu = angka && k.length && n.parentElement.closest("li,.gift,.acct,.bank")?.getBoundingClientRect();
        if (kartu && (k[0].left < kartu.left + 8 || k[0].right > kartu.right - 8)) salah.push("nomor rekening menabrak tepi kartu");
      }
      return salah;
    }, { nomor, lebar });
    const tombol = tombolSampul(page);
    const salah = await periksa(), kotak = await tombol.boundingBox();
    if (kotak && kotak.y + kotak.height > tinggi) salah.push("tombol sampul di luar layar");
    await tombol.click({ timeout: 5000 }).catch(() => salah.push("tombol sampul tidak bisa diketuk"));
    if (!(await tungguTerbuka(page))) salah.push("undangan tetap terkunci setelah sampul dibuka");
    await page.waitForTimeout(2500);
    salah.push(...await periksa());
    gagal.push(...new Set(salah.map((s) => `muat, lebar ${lebar}: ${s}`)));
    await page.close();
    }));
  }
  return { gagal, catatan };
}

(async () => {
  if (FOLDER_FOTO) fs.mkdirSync(FOLDER_FOTO, { recursive: true });
  const srv = server().listen(0);
  const base = `http://127.0.0.1:${srv.address().port}`;
  const browser = await chromium.launch();
  let total = 0;
  try {
    const antrean = [...TEMA];
    await Promise.all(Array.from({ length: SEJAJAR }, async () => {
      for (let tema; (tema = antrean.shift());) {
        const { gagal, catatan } = await ujiTema(browser, base, tema);
        total += gagal.length;
        console.log(`\n== ${tema}: ${gagal.length ? `${gagal.length} masalah` : "lulus"}`);
        for (const g of gagal) console.log(`  ✗ ${g}`);
        for (const c of catatan) console.log(`  · ${c}`);
      }
    }));
    console.log(`\n${TEMA.length} tema diuji, ${total} masalah`);
  } finally {
    await browser.close();
    srv.close();
  }
  process.exit(total ? 1 : 0);
})();
