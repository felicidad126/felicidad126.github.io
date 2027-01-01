#!/usr/bin/env node
/*
 * Uji halaman selain tema: katalog, bilah demo setiap tema, brand, dan 404.
 *
 *   node alat/uji-halaman.cjs
 *
 * Setiap halaman dibuka di HP dan laptop, lalu diperiksa: tidak ada galat JavaScript, semua berkas milik situs termuat,
 * tidak ada gambar yang rusak, dan halamannya tidak melebar. Di katalog, setiap tema punya kartu, gambar sampul, dan demo.
 * Butuh Playwright: npm ci --prefix alat.
 */
"use strict";
const http = require("http");
const fs = require("fs");
const path = require("path");
const { chromium } = require("playwright");

const REPO = path.resolve(__dirname, "..");
const TEMA = fs.readdirSync(REPO).filter((f) => {
  const h = path.join(REPO, f, "index.html");
  return fs.existsSync(h) && fs.readFileSync(h, "utf8").includes('id="data-undangan"');
});
const TIPE = { ".html": "text/html; charset=utf-8", ".js": "text/javascript", ".json": "application/json", ".jpg": "image/jpeg", ".webp": "image/webp",
  ".png": "image/png", ".svg": "image/svg+xml", ".woff2": "font/woff2", ".ico": "image/x-icon", ".css": "text/css", ".mp3": "audio/mpeg" };

// Seperti di server: alamat yang tidak ada dijawab 404.html dengan status 404.
const srv = http.createServer((req, res) => {
  let f = path.join(REPO, decodeURIComponent(new URL(req.url, "http://x").pathname));
  if (fs.existsSync(f) && fs.statSync(f).isDirectory()) f = path.join(f, "index.html");
  const ada = f.startsWith(REPO) && fs.existsSync(f);
  if (!ada) f = path.join(REPO, "404.html");
  res.writeHead(ada ? 200 : 404, { "Content-Type": TIPE[path.extname(f)] || "application/octet-stream" });
  fs.createReadStream(f).pipe(res);
});

(async () => {
  const gagal = [];
  const katalog = fs.readFileSync(path.join(REPO, "index.html"), "utf8");
  if (!TEMA.length) gagal.push("tidak ada satu pun tema yang ditemukan");
  for (const t of TEMA) {
    if (!new RegExp(`<li class="card[^"]*" id="${t}">`).test(katalog)) gagal.push(`katalog: tidak ada kartu untuk ${t}`);
    if (!fs.existsSync(path.join(REPO, "katalog", `${t}.jpg`))) gagal.push(`katalog: tidak ada gambar sampul katalog/${t}.jpg`);
  }

  await new Promise((r) => srv.listen(0, r));
  const base = `http://127.0.0.1:${srv.address().port}`;
  const browser = await chromium.launch();
  const halaman = ["/", "/brand/", "/alamat-yang-tidak-ada/", ...TEMA.map((t) => `/demo/?tema=${t}&to=Tamu%20Uji`)];
  try {
    await Promise.all([[390, 844], [1366, 768]].map(async ([width, height]) => {
      for (const alamat of halaman) {
        const catat = (p) => gagal.push(`${alamat} (lebar ${width}): ${p}`);
        const page = await browser.newPage({ viewport: { width, height } });
        page.on("pageerror", (e) => catat(`galat JavaScript: ${e.message}`));
        page.on("response", (r) => { if (r.url().startsWith(base) && r.status() >= 400 && new URL(r.url()).pathname !== "/alamat-yang-tidak-ada/") catat(`${r.status()} ${r.url().slice(base.length)}`); });
        await page.goto(base + alamat, { waitUntil: "load" });
        // Gulir sampai bawah supaya gambar yang dimuat belakangan ikut diperiksa.
        const tinggi = await page.evaluate(() => document.documentElement.scrollHeight);
        for (let y = 0; y < tinggi; y += 700) { await page.evaluate((v) => window.scrollTo(0, v), y); await page.waitForTimeout(60); }
        await page.waitForTimeout(300);
        const { rusak, lebar, h1 } = await page.evaluate(() => ({
          rusak: Array.from(document.images).filter((g) => g.complete && g.currentSrc && !g.naturalWidth).map((g) => g.currentSrc),
          lebar: document.documentElement.scrollWidth,
          h1: document.querySelectorAll("h1").length,
        }));
        for (const r of rusak) catat(`gambar rusak ${r}`);
        if (lebar > width) catat(`halaman melebar menjadi ${lebar} px`);
        if (alamat.startsWith("/demo/")) {
          // Tema yang tidak terdaftar di demo/index.html dialihkan kembali ke katalog.
          if (new URL(page.url()).pathname !== "/demo/") catat("tema belum terdaftar di demo/index.html");
          else if (page.frames().length < 2) catat("temanya tidak tampil di bingkai demo");
        } else if (!h1) catat("tidak ada judul utama (h1)");
        await page.close();
      }
    }));
  } finally {
    await browser.close();
    srv.close();
  }
  for (const g of new Set(gagal)) console.log(`  ✗ ${g}`);
  console.log(`${halaman.length} halaman diuji, ${new Set(gagal).size} masalah`);
  process.exit(gagal.length ? 1 : 0);
})();
