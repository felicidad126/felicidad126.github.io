#!/usr/bin/env node
/*
 * Buat ulang katalog/og.jpg (gambar pratinjau tautan katalog dan bilah demo, 1200x630) dari alat/og.html.
 *
 *   node alat/buat-og.cjs [berkas-keluaran.jpg]
 *
 * Sampul di kipas HP diambil dari katalog/*.jpg, jadi buat ulang sampul tema lebih dulu bila sampulnya berubah.
 * Sesudahnya ganti penanda ?v= di og:image pada index.html dan demo/index.html, supaya cache pratinjau ikut diperbarui.
 * Huruf Fredoka dan Plus Jakarta Sans dimuat dari Google Fonts; tanpa jaringan skrip ini berhenti, supaya gambar
 * tidak tersimpan dengan huruf cadangan. Halaman dirender pada skala 2 lalu dikecilkan di browser ke 1200x630,
 * agar teks dan sampul tetap tajam. Butuh Playwright (sudah terpasang di lingkungan pengembangan).
 */
"use strict";
const fs = require("fs");
const path = require("path");
const { chromium } = require("playwright");

const REPO = path.resolve(__dirname, "..");
const KELUAR = path.resolve(process.argv[2] || path.join(REPO, "katalog", "og.jpg"));
const W = 1200, H = 630;

(async () => {
  const browser = await chromium.launch();
  try {
    const page = await browser.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: 2 });
    await page.goto("file://" + path.join(__dirname, "og.html"));
    await page.evaluate(() => document.fonts.ready);
    const huruf = await page.evaluate(() =>
      ["700 66px Fredoka", "600 25px Fredoka", "400 24px 'Plus Jakarta Sans'", "600 20px 'Plus Jakarta Sans'"]
        .filter((f) => !document.fonts.check(f)));
    if (huruf.length) throw new Error("Huruf belum termuat (perlu jaringan ke Google Fonts): " + huruf.join(", "));
    const rusak = await page.evaluate(() => [...document.images].filter((i) => !i.complete || !i.naturalWidth).map((i) => i.getAttribute("src")));
    if (rusak.length) throw new Error("Gambar tidak termuat: " + rusak.join(", "));
    const keluar = await page.evaluate(() => [...document.querySelectorAll(".ph, h1, p, .brand, .url")].some((e) => {
      const r = e.getBoundingClientRect();
      return r.left < 0 || r.top < 0 || r.right > innerWidth || r.bottom > innerHeight;
    }));
    if (keluar) throw new Error("Ada bagian yang terpotong di tepi gambar; periksa alat/og.html.");

    // Tangkapan skala 2 (2400x1260) dikecilkan ke 1200x630 di kanvas, lalu disimpan sebagai JPEG.
    const png = await page.screenshot({ type: "png" });
    const kecil = await browser.newPage({ viewport: { width: W, height: H } });
    const data = await kecil.evaluate(async ({ src, w, h }) => {
      const img = new Image();
      img.src = src;
      await img.decode();
      const c = document.createElement("canvas");
      c.width = w; c.height = h;
      const g = c.getContext("2d");
      g.imageSmoothingQuality = "high";
      g.drawImage(img, 0, 0, w, h);
      return c.toDataURL("image/jpeg", 0.86);
    }, { src: "data:image/png;base64," + png.toString("base64"), w: W, h: H });
    fs.writeFileSync(KELUAR, Buffer.from(data.split(",")[1], "base64"));
    console.log(`${path.relative(process.cwd(), KELUAR)}: ${W}x${H}, ${Math.round(fs.statSync(KELUAR).size / 1024)} KB`);
  } finally {
    await browser.close();
  }
})().catch((e) => { console.error(e.message); process.exit(1); });
