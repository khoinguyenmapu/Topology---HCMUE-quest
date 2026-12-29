// CẢNH ĐẦU MỖI PHÒNG và con đường trong Phòng Đường đi. Vẽ bằng pixel.js.
window.TQ = window.TQ || {};
TQ.canh = (() => {
const X = TQ.px, { M, R, tao, hop, net, khoi, bam, nhieu, cham4, toiMau } = X, CAO = 56;
const dai = (g, m, x, y, w, h) => R(g, m, x, y, w, h);
const SACH = [M.doo[1], M.doo[2], M.vang[1], M.vang[2], M.lam[1], M.lam[2], M.luc[2], M.luc[1], M.tim[1], M.tim[2], M.hong[1], M.hong[2], M.trang];
const troi = (g, x, y, w, h, dem) => { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const t = j / h + (cham4(i, j) - .5) * .22; R(g, dem ? t < .4 ? "#1b2048" : t < .8 ? "#2a3166" : "#434a86" : t < .35 ? "#7cc3e2" : t < .75 ? "#a9dcea" : "#fbe9c0", x + i, y + j); } if (dem) for (let i = 0; i < w * h / 90; i++) R(g, i % 3 ? "#aab3e8" : "#fff", x + bam(i, 1, 60) * w, y + bam(i, 2, 60) * h * .7); };
const khung = (g, x, y, w, h, ve, m = M.vang) => { hop(g, x, y, w, h, m[1]); R(g, m[3], x + 1, y + 1, w - 2, 1); R(g, m[2], x + 1, y + 1, 1, h - 2); R(g, M.k, x + 2, y + 2, w - 4, h - 4); R(g, "#f7edd6", x + 3, y + 3, w - 6, h - 6); g.save(); g.beginPath(); g.rect(x + 3, y + 3, w - 6, h - 6); g.clip(); ve(x + 3, y + 3, w - 6, h - 6); g.restore(); };
const nen = (g, w, y, h, m1, m2, m3) => { for (let j = 0; j < h; j++) { R(g, j % 5 === 4 ? m3 : m1, 0, y + j, w); } for (let i = 0; i < w; i += 1) { const r = i / 23 | 0; if (i % 23 === 0) for (let j = 0; j < h; j++) if ((j / 5 | 0) % 2 === r % 2) R(g, m3, i, y + j); if (bam(i, 1, 61) > .8) R(g, m2, i, y + (bam(i, 2, 61) * h | 0), 4, 1); } };
const ngay = (g, id, x, y, h = "d", b = 0) => { R(g, "rgba(30,25,40,.3)", x - 5, y - 1, 11, 2); g.drawImage(X.nguoi(id, h, b), x - 17, y - 28); };
const quang = (g, x, y, r, m) => { g.save(); g.globalCompositeOperation = "lighter"; for (let i = 3; i; i--) { g.fillStyle = m; const q = r * i / 3; for (let j = -q | 0; j <= q; j++) { const n = Math.sqrt(q * q - j * j) | 0; g.fillRect(x - n, y + j, n * 2, 1); } } g.restore(); };

// Mỗi cảnh: nen(g, w, dem) vẽ một lần; dong(g, w, s, dem) vẽ lại theo thời gian
const CANH = {
  "phong-duong": {
    nen(g, w, dem) { troi(g, 0, 0, w, 34, dem);
      for (let i = 0; i < w; i++) { const a = 22 - nhieu(i / 30, 1, 70) * 13 | 0, b = 29 - nhieu(i / 17, 2, 71) * 9 | 0; R(g, dem ? "#30436f" : "#8fc4bd", i, a, 1, 40); R(g, dem ? "#294a62" : "#6bac93", i, b, 1, 40); }
      for (let i = -4; i < w; i += 9) { const y = 36 + bam(i, 1, 72) * 3 | 0, h = 12 + bam(i, 2, 72) * 9 | 0; for (let j = 0; j < h; j++) { const n = Math.round(j / h * 5) - (j % 4 === 3 ? 1 : 0); R(g, M.thong[j % 4 === 3 ? 0 : 1], i + 5 - n, y - h + j, n * 2 + 1); } }
      for (let y = 35; y < CAO; y++) for (let i = 0; i < w; i++) R(g, M.co[nhieu(i / 20, y / 9, 73) + (cham4(i, y) - .5) * .2 > .5 ? 2 : 1], i, y);
      for (let i = 0; i < w; i++) { const y = 45 + Math.sin(i / 34) * 3 | 0; R(g, M.dat[0], i, y - 1, 1, 9); R(g, M.dat[2], i, y, 1, 7); R(g, M.dat[1], i, y + 6, 1, 1); if (bam(i, 5, 74) > .8) R(g, M.dat[3], i, y + 2, 2, 1); if (bam(i, 6, 74) > .9) R(g, M.dat[0], i, y + 4); }
      const dat = (v, s, x, y) => { const [im, ox, oy] = X.VAT[v](s); g.drawImage(im, x - ox, y - oy); };
      dat("thong", 1, 22, 40); dat("soi", 2, w - 24, 42); dat("bienChi", 1, w * .3 | 0, 42); dat("bui", 3, w * .56 | 0, 40); dat("den", 1, w * .78 | 0, 42); if (w > 260) { dat("phuong", 1, w * .64 | 0, 41); dat("thong", 3, 66, 38); } dat("bui", 5, 60, 55); dat("da", 1, w * .5 | 0, 55); },
    dong(g, w, s, dem) { if (!dem) for (const [i, y, n] of [[0, 5, 22], [1, 11, 16], [2, 3, 14]]) { const x = ((s * (3 + i) + i * w / 2.6) % (w + 40)) - 30 | 0; R(g, "#ffffffcc", x, y + 2, n, 3); R(g, "#ffffffcc", x + 3, y, n - 9, 2); }
      const x = ((s * 14 + w * .36) % (w + 60)) - 30, y = 50 + Math.sin(x / 34) * 3 | 0; ngay(g, "dan", x + 22 | 0, y + (Math.sin((x + 22) / 34) - Math.sin(x / 34)) * 3 | 0, "r", [1, 0, 2, 0][(s * 6 + 1 | 0) % 4]); ngay(g, "toi", x | 0, y, "r", [1, 0, 2, 0][(s * 6 | 0) % 4]); },
    den: w => [[w * .78 | 0, 23, 22]]
  },
  "phong-viet": {
    nen(g, w, dem) { for (let i = 0; i < w; i++) { R(g, i % 12 < 6 ? "#e7cfa4" : "#dfc495", i, 0, 1, 34); if (i % 12 === 3) for (let j = 4; j < 32; j += 9) { R(g, "#c9a871", i, j, 1, 3); R(g, "#c9a871", i - 1, j + 1, 3, 1); } } R(g, M.go[1], 0, 32, w, 2); R(g, M.go[2], 0, 34, w, 7); for (let i = 0; i < w; i += 15) R(g, M.go[1], i, 35, 1, 6); R(g, M.go[0], 0, 41, w, 1); nen(g, w, 42, 14, M.go[2], M.go[3], M.go[1]);
      const c = w >> 1; R(g, M.hong[0], c - 62, 49, 124, 6); R(g, M.hong[1], c - 60, 50, 120, 4); for (let i = c - 58; i < c + 58; i += 5) R(g, M.vang[2], i, 51, 2, 1);
      hop(g, c - 84, 4, 38, 26, M.go[2]); troi(g, c - 82, 6, 34, 22, dem); R(g, M.go[2], c - 66, 5, 2, 24); R(g, M.go[2], c - 83, 16, 36, 1); if (dem) { khoi(g, c - 55, 11, 3, 3, ["#cfd6ff", "#fff"], 1); } else khoi(g, c - 74, 27, 6, 5, M.luc, 1); for (const x of [c - 88, c - 48]) { R(g, M.k, x, 2, 7, 30); R(g, M.hong[2], x + 1, 3, 5, 28); R(g, M.hong[1], x + 4, 3, 1, 28); }
      R(g, M.k, c - 30, 40, 66, 1); R(g, M.go[3], c - 32, 34, 70, 3); R(g, M.go[2], c - 32, 37, 70, 2); R(g, M.k, c - 32, 33, 70, 1); R(g, M.k, c - 32, 39, 70, 1); for (const x of [c - 28, c + 30]) { R(g, M.k, x - 1, 40, 6, 12); R(g, M.go[1], x, 40, 4, 11); } hop(g, c + 14, 40, 15, 9, M.go[2]); R(g, M.vang[2], c + 20, 44, 3, 1);
      R(g, M.k, c - 24, 27, 15, 7); for (let i = 0; i < 5; i++) R(g, i % 2 ? "#cdbf9f" : M.trang, c - 23, 32 - i, 13, 1); R(g, M.k, c - 4, 32, 18, 2); R(g, M.trang, c - 3, 32, 16, 1); hop(g, c + 17, 28, 6, 6, M.lam[1]); for (let j = 0; j < 14; j++) { R(g, M.trang, c + 20 + (j >> 1), 27 - j, Math.max(1, 3 - Math.abs(j - 8) / 3 | 0), 1); R(g, M.da[1], c + 20 + (j >> 1), 27 - j); }
      R(g, M.k, c + 28, 22, 1, 11); hop(g, c + 25, 31, 8, 3, M.luc[2]); hop(g, c + 23, 16, 13, 7, M.luc[2]); R(g, M.luc[3], c + 24, 17, 5, 2); R(g, "#fff3b0", c + 25, 22, 9, 1);
      khoi(g, c + 58, 14, 9, 9, [M.go[1], M.go[2], M.go[3]], 1); khoi(g, c + 58, 14, 7, 7, [M.trang, M.trang], 1); for (const [x, y] of [[0, -6], [6, 0], [0, 6], [-6, 0]]) R(g, M.doo[1], c + 58 + x, 14 + y);
      for (const [x, y, m] of [[c + 76, 5, M.vang[3]], [c + 88, 8, M.hong[3]], [c + 78, 17, M.lam[3]], [c + 91, 19, M.trang]]) { R(g, m, x, y, 9, 8); R(g, M.doo[1], x + 4, y, 1, 1); R(g, M.da[1], x + 2, y + 3, 5); R(g, M.da[1], x + 2, y + 5, 4); }
      for (let e = 0; e < 2; e++) for (let x0 = e ? c + 112 : c - 156; e ? x0 < w + 20 : x0 > -50; x0 += e ? 50 : -50) { hop(g, x0, 3, 44, 47, M.go[2]); for (let r = 0; r < 4; r++) { R(g, M.go[0], x0 + 2, 5 + r * 11, 40, 9); let i = 0; while (i < 38) { const b = 2 + (bam(i, r + x0, 62) * 3 | 0), h = 6 + (bam(i, r, 63) * 3 | 0); if (bam(i, r + x0, 64) > .12) { const m = SACH[bam(x0 + i, r, 65) * SACH.length | 0]; R(g, m, x0 + 3 + i, 14 + r * 11 - h, Math.min(b, 38 - i), h); if (b > 2) R(g, M.vang[3], x0 + 3 + i, 14 + r * 11 - h + 2, Math.min(b, 38 - i), 1); } i += b; } } } },
    dong(g, w, s, dem) { const c = w >> 1, a = s * .5; for (let i = 0; i < 5; i++) R(g, M.k, Math.round(c + 58 + Math.cos(a) * i), Math.round(14 + Math.sin(a) * i)); for (let i = 0; i < 3; i++) R(g, M.doo[1], Math.round(c + 58 + Math.cos(a / 12 - 1) * i), Math.round(14 + Math.sin(a / 12 - 1) * i));
      hop(g, c + 41 - 3, 24, 9, 2, M.go[3]); hop(g, c + 38, 33, 9, 2, M.go[3]); const p = (s / 20) % 1; for (let j = 0; j < 7; j++) { const n = Math.abs(j - 3.5) | 0; R(g, "#e3f3f6", c + 41 - n + 1, 26 + j, n * 2 + 1); } for (let j = 0; j < 3; j++) { if (j / 3 >= p) R(g, M.vang[2], c + 42 - (3 - j) + 1, 26 + j, (3 - j) * 2 - 1); if (2 - j < p * 3) R(g, M.vang[2], c + 42 - j - 0, 30 + j, j * 2 + 1); } if (s * 4 % 2 < 1) R(g, M.vang[2], c + 42, 29, 1, 2);
      for (let i = 0; i < 3; i++) { const n = Math.min(13, Math.max(0, (s * 5 - i * 14) % 60)); }
      ngay(g, "phantich", c - 44, 50, "d"); ngay(g, "toi", c + 4, 54, "u", 0); },
    den: w => [[(w >> 1) + 29, 25, 30]]
  },
  "thu-vien": {
    nen(g, w, dem) { R(g, M.go[1], 0, 0, w, 42); const c = w >> 1; for (let x0 = c - 32 - Math.ceil(c / 64) * 64; x0 < w; x0 += 64) { if (Math.abs(x0 + 32 - c) < 10) { continue; } R(g, M.go[2], x0, 0, 4, 42); R(g, M.go[3], x0, 0, 1, 42); R(g, M.go[0], x0 + 4, 0, 1, 42); for (let r = 0; r < 4; r++) { R(g, "#3a2430", x0 + 5, r * 10 + 1, 59, 8); R(g, M.go[3], x0 + 4, r * 10 + 9, 60, 1); let i = 0; while (i < 57) { const b = 2 + (bam(i, r + x0, 80) * 4 | 0), h = 5 + (bam(i, r + x0, 81) * 3 | 0), q = bam(i, r + x0, 82); if (q > .1) { const m = SACH[bam(x0 + i, r, 83) * SACH.length | 0]; if (q > .92 && b > 3) for (let j = 0; j < h; j++) R(g, m, x0 + 6 + i + (h - j >> 2), r * 10 + 9 - h + j, 2); else { R(g, m, x0 + 6 + i, r * 10 + 9 - h, Math.min(b, 57 - i), h); R(g, "rgba(0,0,0,.28)", x0 + 6 + i + Math.min(b, 57 - i) - 1, r * 10 + 9 - h, 1, h); if (b > 3) R(g, M.vang[3], x0 + 7 + i, r * 10 + 9 - h + 2, 1, 2); } } i += b; } } }
      // Ô cửa sổ tròn giữa hai kệ
      R(g, M.voi[2], c - 32, 0, 68, 42); for (let j = 0; j < 42; j += 6) for (let i = (j / 6 & 1) * 6; i < 68; i += 12) { R(g, M.voi[1], c - 32 + i, j, 1, 6); R(g, M.voi[1], c - 32, j + 5, 68, 1); } khoi(g, c + 2, 19, 18, 17, [M.go[0], M.go[1], M.go[2]], 1); g.save(); g.beginPath(); for (let j = -14; j <= 14; j++) { const n = Math.sqrt(15 * 15 - j * j) | 0; g.rect(c + 2 - n, 19 + j, n * 2 + 1, 1); } g.clip(); troi(g, c - 14, 4, 34, 31, dem); if (dem) khoi(g, c + 9, 12, 4, 4, ["#cfd6ff", "#fff"], 2); else { khoi(g, c - 7, 33, 9, 7, M.luc, 1); khoi(g, c + 11, 34, 9, 6, M.luc, 2); } g.restore(); R(g, M.go[1], c + 1, 3, 2, 32); R(g, M.go[1], c - 14, 18, 33, 2);
      R(g, M.go[0], 0, 41, w, 2); nen(g, w, 43, 13, M.go[2], M.go[3], M.go[1]); R(g, M.luc[0], c - 70, 48, 144, 8); R(g, M.luc[1], c - 68, 49, 140, 7); for (let i = c - 66; i < c + 70; i += 6) R(g, M.vang[2], i, 50, 3, 1);
      // Thang, bàn, sách
      const t = c + 74; for (let j = 0; j < 46; j++) { R(g, M.k, t + (j / 6 | 0) - 1, 2 + j, 4); R(g, M.k, t + 13 + (j / 6 | 0) - 1, 2 + j, 4); R(g, M.vang[1], t + (j / 6 | 0), 2 + j, 2); R(g, M.vang[1], t + 13 + (j / 6 | 0), 2 + j, 2); if (j % 7 === 4) R(g, M.vang[2], t + 2 + (j / 6 | 0), 2 + j, 11, 2); }
      hop(g, c - 62, 40, 40, 4, M.go[3]); R(g, M.k, c - 59, 44, 4, 9); R(g, M.go[1], c - 58, 44, 2, 8); R(g, M.k, c - 29, 44, 4, 9); R(g, M.go[1], c - 28, 44, 2, 8); for (const [x, y, n, m] of [[c - 58, 37, 12, M.doo[1]], [c - 57, 34, 10, M.lam[2]], [c - 58, 31, 11, M.vang[2]]]) { hop(g, x, y, n, 4, m); R(g, M.trang, x + n - 3, y + 1, 2, 2); } R(g, M.k, c - 44, 38, 18, 2); R(g, M.trang, c - 43, 37, 8, 2); R(g, M.trang, c - 34, 37, 8, 2); R(g, M.k, c - 35, 37, 1, 3);
      // Mèo ngủ
      const m = c + 48; R(g, M.k, m - 1, 47, 15, 7); R(g, "#e79a52", m, 48, 13, 5); R(g, "#f7c98a", m + 1, 48, 5, 2); R(g, M.k, m - 3, 46, 6, 6); R(g, "#e79a52", m - 2, 47, 4, 4); R(g, M.k, m - 2, 45, 1, 1); R(g, M.k, m + 1, 45, 1, 1); R(g, M.k, m - 1, 49, 2, 1); R(g, "#b76a35", m + 5, 48, 1, 3); R(g, "#b76a35", m + 8, 48, 1, 3); },
    dong(g, w, s) { const c = w >> 1; ngay(g, "huongdan", c - 6, 53, "d"); ngay(g, "toi", c + 30, 54, Math.sin(s / 2) > 0 ? "l" : "u"); const p = (s * .4) % 1; g.globalAlpha = 1 - p; net(g, ["kkk", ".k.", "k..", "kkk"], c + 44 + (p * 5 | 0), 41 - (p * 9 | 0), { k: M.trang }); g.globalAlpha = 1; for (let i = 0; i < 9; i++) { const y = 40 - ((s * 2 + i * 7) % 36), x = c - 18 + bam(i, 1, 85) * 40 + Math.sin(s + i) * 3; R(g, "rgba(255,248,214,.55)", x, y); } },
    den: w => [[(w >> 1) + 2, 19, 26]]
  },
  "bao-tang": {
    nen(g, w, dem) { for (let j = 0; j < 40; j++) R(g, j < 3 ? M.da[2] : j === 3 ? M.da[0] : "#4a5f83", 0, j, w); for (let i = 0; i < w; i++) for (let j = 4; j < 34; j++) if ((i + j) % 9 === 0 && cham4(i, j) > .5) R(g, "#54698f", i, j); R(g, "#3a4a6c", 0, 33, w, 1); R(g, "#5d7097", 0, 34, w, 5); R(g, M.k, 0, 39, w, 1);
      for (let y = 40; y < CAO; y++) for (let i = 0; i < w; i++) { const a = (i - w / 2) / (1 + (y - 40) * .05) / 14 | 0, b = (y - 40) / (4 + (y - 40) * .1) | 0; R(g, (a + b + ((i < w / 2) ? 1 : 0)) & 1 ? M.da[3] : M.da[2], i, y); }
      const c = w >> 1, bo = (x, y, r1, r2, n) => { for (let t = 0; t < n; t++) { const a = t / n * 6.2832; yield_(x + Math.cos(a) * r1, y + Math.sin(a) * r2); } }; let yield_;
      const tranh = [
        (x, y, a, b) => { R(g, M.da[1], x + 3, y, 1, b); R(g, M.da[1], x, y + b - 4, a, 1); for (let i = 0; i < a - 5; i++) { const t = .025 + i / (a - 5) * .55, v = y + b / 2 - 1 + Math.sin(1 / t) * (b / 2 - 3); R(g, M.doo[1], x + 4 + i, v, 1, 2); } },
        (x, y, a, b) => { yield_ = (u, v) => R(g, M.lam[1], Math.round(u), Math.round(v), 2, 2); bo(x + a / 2, y + b / 2 - 1, b / 2 - 3, b / 2 - 3, 60); R(g, "#f7edd6", x + a / 2 + b / 2 - 4, y + b / 2 - 1, 4, 3); R(g, M.doo[1], x + a / 2 + b / 2 - 4, y + b / 2 - 3, 2, 2); },
        (x, y, a, b) => { for (const [n, m] of [[14, M.vang[2]], [9, M.phuong[2]], [4, M.doo[1]]]) for (let i = 0; i <= n; i++) R(g, m, x + 3 + i, y + 2 + i / n * (b - 6), 1, 2); R(g, M.k, x + 2, y + 1, 1, b - 3); R(g, M.k, x + 2, y + b - 3, a - 4, 1); },
        (x, y, a, b) => { for (let j = 0; j < b; j++) for (let i = 0; i < a; i++) { const d = Math.hypot((i - a / 2) / (a / 2 - 2), (j - b / 2) / (b / 2 - 2)); if (d < 1 && Math.hypot((i - a / 2) / 4, (j - b / 2 - 1) / 2) > 1) R(g, M.hong[d < .55 ? 3 : j < b / 2 ? 2 : 1], x + i, y + j); } },
        (x, y, a, b) => { R(g, M.k, x + a / 2, y, 1, b); R(g, M.k, x, y + b / 2, a); for (let i = 1; i < a / 2; i++) { const v = b * 1.1 / i; if (v < b / 2) { R(g, M.luc[2], x + a / 2 + i, y + b / 2 - v, 1, 2); R(g, M.luc[2], x + a / 2 - i, y + b / 2 + v - 1, 1, 2); } } },
        (x, y, a, b) => { R(g, M.lam[1], x + 2, y + b / 2, a - 4, 1); khoi(g, x + a / 2, y + b / 2 - 4, 2, 2, [M.doo[1]], 1); khoi(g, x + a / 2, y + b / 2 + 4, 2, 2, [M.doo[1]], 1); R(g, "#f7edd6", x + a / 2 - 1, y + b / 2, 3, 1); }];
      const so = Math.max(2, Math.floor((w - 40) / 46)), buoc = w / so; for (let i = 0; i < so; i++) { const x = Math.round(buoc * (i + .5)) - 15, cao = i % 2 ? 20 : 22; if (Math.abs(x + 15 - c) < 36) continue; khung(g, x, 6, 30, cao, tranh[i % 6]); R(g, M.vang[2], x + 10, 30, 10, 2); R(g, M.k, x + 14, 4, 2, 2); }
      // Bệ giữa phòng: dải Möbius
      R(g, M.k, c - 16, 36, 34, 14); R(g, M.da[3], c - 15, 37, 32, 3); R(g, M.da[2], c - 13, 40, 28, 7); R(g, M.da[1], c + 9, 40, 6, 7); R(g, M.da[3], c - 15, 47, 32, 2); R(g, M.vang[2], c - 5, 42, 12, 3);
      for (const x of [c - 40, c + 38]) { R(g, M.k, x - 1, 40, 4, 13); R(g, M.vang[2], x, 41, 2, 11); R(g, M.vang[1], x - 2, 52, 6, 2); khoi(g, x + 1, 39, 2, 2, [M.vang[2], M.vang[3]], 1); } for (const [a, b] of [[c - 38, c - 17], [c + 19, c + 38]]) for (let i = a; i < b; i++) R(g, M.doo[1], i, 43 + Math.sin((i - a) / (b - a) * Math.PI) * 5, 1, 2); },
    dong(g, w, s) { const c = w >> 1, diem = []; for (let u = 0; u < 200; u++) { const a = u / 200 * Math.PI * 2; for (let v = -5; v <= 5; v++) { const q = v / 5 * .3, r = 1 + q * Math.cos(a / 2); let x = r * Math.cos(a), y = r * Math.sin(a), z = q * Math.sin(a / 2); const t = s * .7, X1 = x * Math.cos(t) - y * Math.sin(t), Y1 = x * Math.sin(t) + y * Math.cos(t); diem.push([Y1, c + 1 + X1 * 13, 23 - z * 12 + Y1 * 6.5, Math.abs(v) === 5 ? 0 : 1, z]); } } diem.sort((a, b) => a[0] - b[0]); for (const [y, x, v, m, z] of diem) R(g, m ? M.vang[y > .3 ? 3 : y > -.5 ? 2 : 1] : M.vang[0], Math.round(x), Math.round(v), 1, 2); 
      ngay(g, "hoi", c - 56, 53, "r"); ngay(g, "toi", c + 56, 53, "l"); if (s % 4 < 2) { R(g, M.k, c - 52, 19, 9, 10); R(g, M.trang, c - 51, 20, 7, 8); net(g, [".kk.", "...k", "..k.", "....", "..k."], c - 50, 21, { k: M.doo[1] }); } },
    den: w => { const c = w >> 1; return [[c + 1, 22, 26]]; }
  }
};
let raf = 0, het = null;
// Gắn cảnh vào phần tử el
function mo(el, id) {
  het?.(); const it = matchMedia("(prefers-reduced-motion:reduce)").matches, c = document.createElement("canvas"), g = c.getContext("2d"), C = CANH[id]; el.className = "canh"; el.setAttribute("aria-hidden", "true"); el.replaceChildren(c);
  let nenC = null, w = 0, dem = null, truoc = 0; const ngung = () => { cancelAnimationFrame(raf); raf = 0; het = null; }; het = ngung;
  const ve = t => { if (!c.isConnected) return ngung(); raf = it ? 0 : requestAnimationFrame(ve); if (t - truoc < 90 && nenC) return; truoc = t;
    const S = el.clientWidth < 600 ? 2 : 3, W = Math.ceil(el.clientWidth / S), D = toiMau(); if (W !== w || D !== dem) { w = W; dem = D; c.width = w; c.height = CAO; c.style.width = w * S + "px"; c.style.height = CAO * S + "px"; const [n, h] = tao(w, CAO); C.nen(h, w, dem); nenC = n; }
    g.drawImage(nenC, 0, 0); C.dong(g, w, it ? 1 : t / 1000, dem);
    if (dem) { g.globalCompositeOperation = "multiply"; R(g, id === "phong-duong" ? "#6a74b4" : "#a497b8", 0, 0, w, CAO); g.globalCompositeOperation = "source-over"; for (const [x, y, r] of C.den(w)) quang(g, x, y, r, "rgba(110,72,26,.2)"); } };
  raf = requestAnimationFrame(ve);
  if (it) addEventListener("resize", () => c.isConnected && ve(1e9 * Math.random()), { passive: true });
}
/* Nền con đường nhiều trạm: P là các điểm đi qua, đo trên khung rộng 1000 */
function nenDuong(cv, P, H) {
  const w = 334, h = Math.ceil(H / 3); cv.width = w; cv.height = h; const g = cv.getContext("2d");
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { let d = 99; for (const [a, b] of P) { const u = a / 3 - x, v = b / 3 - y; if (u < 14 && u > -14 && v < 14 && v > -14) { const e = Math.hypot(u, v); if (e < d) d = e; } } d += (nhieu(x / 4, y / 4, 3) - .5) * 2.6; const n = nhieu(x / 26, y / 20, 91) * .7 + nhieu(x / 8, y / 7, 92) * .3;
    R(g, d < 5.4 ? d > 4.6 ? M.dat[0] : d > 3.8 ? M.dat[1] : bam(x, y, 6) > .97 ? M.dat[0] : nhieu(x / 5, y / 3, 8) > .62 ? M.dat[3] : M.dat[2] : d < 6.4 ? M.co[0] : M.co[n + (cham4(x, y) - .5) * .12 > .5 ? 2 : 1], x, y); }
  const vat = []; for (let i = 0; i < 400 && vat.length < h / 5; i++) { const x = 8 + bam(i, 1, 93) * (w - 16) | 0, y = 26 + bam(i, 2, 93) * (h - 28) | 0, loai = bam(i, 3, 93), lon = loai < .5; if (P.some(([a, b]) => Math.abs(a / 3 - x) < (lon ? 17 : 13) && b / 3 - y < 10 && b / 3 - y > (lon ? -14 : -12)) || P.some(([a, b]) => Math.abs(a / 3 - x) < (lon ? 17 : 13) && y - b / 3 < (lon ? 34 : 16) && y - b / 3 > 0) || vat.some(v => Math.abs(v[0] - x) < 20 && Math.abs(v[1] - y) < 14)) continue; vat.push([x, y, X.VAT[loai < .26 ? "thong" : lon ? "soi" : loai < .84 ? "bui" : "da"](i % 4 + 1)]); }
  for (let i = 0; i < w * h / 130; i++) { const x = bam(i, 4, 94) * w | 0, y = 3 + bam(i, 5, 94) * (h - 5) | 0; if (P.some(([a, b]) => Math.hypot(a / 3 - x, b / 3 - y) < 9)) continue; R(g, M.co[0], x, y); R(g, M.co[0], x + 2, y); R(g, M.co[3], x + 1, y - 1); if (i % 9 === 0) R(g, [M.trang, M.hong[3], M.vang[2]][i % 3], x + 1, y - 2, 2, 2); }
  for (const [x, y, [im, ox, oy]] of vat.sort((a, b) => a[1] - b[1])) g.drawImage(im, x - ox, y - oy);
  if (toiMau()) { g.globalCompositeOperation = "multiply"; R(g, "#6670ac", 0, 0, w, h); g.globalCompositeOperation = "source-over"; }
}
return { mo, nenDuong };
})();
