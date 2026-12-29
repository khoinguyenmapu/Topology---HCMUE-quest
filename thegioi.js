// THẾ GIỚI ĐI DẠO. Đổi bố cục bản đồ: sửa các mảng PHONG, NGUOI, CAY, VAT, HO ở đầu tệp. Hình vẽ nằm ở pixel.js.
// Tọa độ tính theo đơn vị bản đồ 1500 × 960; một ô pixel bằng 3 đơn vị.
window.TQ = window.TQ || {};
TQ.theGioi = (() => {
const X = TQ.px, { M, R, tao, bam, nhieu, cham4 } = X;
const RONG = 1500, CAO = 960, TOC = 240, O = 3, W0 = RONG / O, H0 = CAO / O;
const PHONG = [
  { h: "phong-duong", t: "Đường đi", x: 330, y: 345 }, { h: "phong-viet", t: "Phòng viết", x: 1170, y: 345 },
  { h: "thu-vien", t: "Thư viện", x: 330, y: 790 }, { h: "bao-tang", t: "Bảo tàng", x: 1170, y: 790 }];
const NGUOI = [
  { id: "dan", ten: "Johann Benedict Listing", goi: "Listing", vai: "Người dẫn đường", x: 880, y: 455, lang: 0 }, { id: "hoi", ten: "Felix Hausdorff", goi: "Hausdorff", vai: "Người hay hỏi", x: 545, y: 655, lang: 95 },
  { id: "huongdan", ten: "Leonhard Euler", goi: "Euler", vai: "Người hướng dẫn", x: 610, y: 470, lang: 0 }, { id: "phantich", ten: "Kazimierz Kuratowski", goi: "Kuratowski", vai: "Người phân tích", x: 1040, y: 505, lang: 0 },
  { id: "nvkn", ten: "NVKN", goi: "NVKN", vai: "Sinh viên HCMUE", x: 930, y: 700, lang: 90 }];
const CAY = [["phuong", 1000, 235], ["phuong", 485, 800], ["soi", 90, 250], ["thong", 170, 470], ["thong", 560, 150], ["soi", 650, 215], ["thong", 750, 130], ["soi", 850, 180], ["thong", 1390, 260], ["soi", 1330, 480], ["thong", 1420, 560], ["soi", 80, 610], ["thong", 150, 880], ["soi", 620, 920], ["thong", 930, 905], ["soi", 985, 860], ["thong", 1400, 880], ["thong", 160, 180], ["thong", 1330, 150], ["thong", 60, 420], ["soi", 1440, 400], ["thong", 1455, 730], ["thong", 700, 75], ["thong", 440, 100], ["soi", 1080, 110], ["thong", 60, 760], ["thong", 760, 945]];
const DO = [["den", 640, 545], ["den", 870, 545], ["den", 440, 430], ["den", 1060, 425], ["den", 455, 700], ["den", 1045, 760], ["hom", 1075, 395], ["bienChi", 470, 395], ["ghe", 840, 640], ["ghe", 640, 655], ["da", 700, 720, 1], ["da", 905, 800, 2], ["da", 250, 560, 3], ["da", 1250, 600, 1],
  ["bui", 215, 372, 1], ["bui", 445, 372, 3], ["bui", 1290, 372, 5], ["bui", 215, 815, 2], ["bui", 450, 845, 5], ["bui", 1050, 818, 1], ["bui", 1295, 818, 3], ["bui", 380, 560, 2], ["bui", 1130, 610, 4], ["bui", 720, 300, 3], ["bui", 780, 320, 4], ["bui", 1240, 180, 2], ["bui", 260, 170, 2]];
const HO = { x: 765, y: 800, a: 132, b: 58 }, GIUA = [750, 560], TUONG = [750, 530];
const CHU = { "phong-duong": "Vào phòng Đường đi", "phong-viet": "Vào Phòng viết", "thu-vien": "Vào Thư viện", "bao-tang": "Vào Bảo tàng" };

const vao = p => [p.x, p.y + 40];
const chan = (x, y) => x < 24 || x > RONG - 24 || y < 60 || y > CAO - 14
  || PHONG.some(p => Math.abs(x - p.x) < 122 && y > p.y - 70 && y < p.y + 12)
  || CAY.some(([, a, b]) => Math.hypot(x - a, (y - b) * 1.6) < 20)
  || (Math.abs(x - TUONG[0]) < 58 && y > TUONG[1] - 34 && y < TUONG[1] + 12)
  || ((x - HO.x) / (HO.a + 12)) ** 2 + ((y - HO.y) / (HO.b + 10)) ** 2 < 1;
const NGUOI_CHOI = "Bạn";
const tenCua = id => { const n = NGUOI.find(n => n.id === id); return n ? `<b>${n.ten}</b><small>${n.vai}</small>` : `<b>${NGUOI_CHOI}</b>`; };
const chanDung = id => `<img class="mat-npc" src="${X.anh(id)}" width="78" height="72" alt="">`;

/* ---------- Mặt đất: vẽ một lần rồi giữ lại ---------- */
let datNen = null;
function matDat() {
  if (datNen) return datNen;
  const [c, g] = tao(W0, H0), duong = [];
  for (const p of PHONG) { const [a, b] = vao(p), [u, v] = [(a + GIUA[0]) / 2, b + (GIUA[1] > b ? 60 : -40)]; for (let j = 10; j < 40; j += 5) duong.push([a / O, (p.y + j) / O]); for (let t = 0; t <= 1; t += .012) duong.push([((1 - t) ** 2 * a + 2 * t * (1 - t) * u + t * t * GIUA[0]) / O, ((1 - t) ** 2 * b + 2 * t * (1 - t) * v + t * t * GIUA[1]) / O]); }
  for (let y = 0; y < H0; y++) for (let x = 0; x < W0; x++) {
    const n = nhieu(x / 26, y / 20, 1) * .7 + nhieu(x / 8, y / 7, 2) * .3; let m = M.co[n + (cham4(x, y) - .5) * .12 > .5 ? 2 : 1];
    if (n > .66 && cham4(x, y) > .8) m = M.co[3];
    const mep = Math.min(x, y, W0 - 1 - x, H0 - 1 - y) + nhieu(x / 7, y / 7, 5) * 9; if (mep < 11) m = M.thong[mep < 6 ? 1 : 2];
    const gx = (x - GIUA[0] / O) / 33, gy = (y - GIUA[1] / O) / 21, q = Math.sqrt(gx * gx + gy * gy);
    if (q < 1) { const h = y >> 2, l = (x + (h & 1) * 4) & 7; m = q > .95 ? M.da[0] : (y & 3) === 3 || l === 7 ? M.da[1] : bam((x + (h & 1) * 4) >> 3, h, 7) > .72 ? M.da[3] : M.da[2]; }
    else { let d = 99; for (const [a, b] of duong) { const e = Math.abs(a - x) + Math.abs(b - y) < 26 ? Math.hypot(a - x, (b - y) * 1.15) : 99; if (e < d) d = e; } d += (nhieu(x / 4, y / 4, 3) - .5) * 3.4;
      if (d < 7) m = d > 6 ? M.dat[0] : d > 5 ? M.dat[1] : bam(x, y, 6) > .975 ? M.dat[0] : nhieu(x / 5, y / 3, 8) > .62 ? M.dat[3] : M.dat[2]; else if (d < 8) m = M.co[0]; }
    const hx = (x - HO.x / O) / (HO.a / O), hy = (y - HO.y / O) / (HO.b / O), w = Math.sqrt(hx * hx + hy * hy) + (nhieu(x / 6, y / 6, 9) - .5) * .12;
    if (w < 1.1) m = w > 1.03 ? M.dat[1] : w > .98 ? M.dat[0] : w > .84 ? M.nuoc[hy < 0 && w > .9 ? 0 : 2] : nhieu(x / 9, y / 3, 11) > .6 ? M.nuoc[2] : M.nuoc[1];
    R(g, m, x, y);
  }
  // Cỏ và hoa dại, chỉ mọc trên nền cỏ
  const nen = g.getImageData(0, 0, W0, H0).data, laCo = (x, y) => { const i = (y * W0 + x) * 4, h = "#" + [0, 1, 2].map(k => nen[i + k].toString(16).padStart(2, "0")).join(""); return M.co.slice(1).includes(h); };
  for (let i = 0; i < 1500; i++) { const x = 3 + bam(i, 1, 21) * (W0 - 6) | 0, y = 3 + bam(i, 2, 21) * (H0 - 6) | 0; if (!laCo(x, y) || !laCo(x + 3, y + 1) || !laCo(x - 1, y - 2)) continue;
    if (i % 5 === 0 && nhieu(x / 22, y / 22, 31) > .5) { const m = [M.trang, M.hong[3], M.vang[2], M.tim[3]][bam(x >> 4, y >> 4, 4) * 4 | 0]; R(g, m, x, y - 1, 3, 1); R(g, m, x + 1, y - 2, 1, 3); R(g, m === M.vang[2] ? M.trang : M.vang[2], x + 1, y - 1); R(g, M.co[0], x + 1, y + 1); }
    else { R(g, M.co[0], x, y); R(g, M.co[0], x + 2, y); R(g, M.co[i % 3 ? 0 : 3], x + 1, y - 1); if (i % 3) R(g, M.co[3], x, y - 1); } }
  // Lá súng, sậy
  for (const [x, y] of [[232, 262], [241, 270], [276, 274], [284, 262]]) { R(g, M.luc[1], x, y, 7, 3); R(g, M.luc[2], x + 1, y, 5, 2); R(g, M.nuoc[1], x + 5, y, 2, 1); } R(g, M.hong[3], 243, 268, 3, 2); R(g, M.trang, 244, 268);
  for (const x of [214, 217, 221, 292, 296]) { const h = 5 + bam(x, 1, 3) * 5 | 0; R(g, M.luc[1], x, 254 - h + (x > 250 ? 4 : 0), 1, h + 4); R(g, M.go[1], x, 252 - h + (x > 250 ? 4 : 0), 1, 3); }
  return datNen = c;
}

let raf = 0;
function dung() { cancelAnimationFrame(raf); raf = 0; }

// o = { cho: phần tử chứa, ghiChu: {h: chữ phụ}, viTri, luuViTri(x,y), vaoPhong(h), noiChuyen(id, hộp) }
function mo(o) {
  dung();
  const it = matchMedia("(prefers-reduced-motion:reduce)").matches;
  o.cho.innerHTML = `<div class="world" id="tg" role="group" aria-label="Bản đồ đi dạo"><canvas id="ve" aria-hidden="true"></canvas><div class="lop" id="lop">
    ${PHONG.map(p => `<a class="nha" href="#${p.h}" aria-label="${p.t}: ${o.ghiChu[p.h] || ""}"><span class="bien"><b>${p.t}</b><small>${o.ghiChu[p.h] || ""}</small></span></a>`).join("")}
    ${NGUOI.map(n => `<div class="npc" data-id="${n.id}"><i class="cham" ${o.coTin?.(n.id) ? "" : "hidden"}>!</i><span class="ten">${n.goi}<small>${n.vai}</small></span></div>`).join("")}<div class="npc toi"><span class="ten">${NGUOI_CHOI}</span></div></div>
    <div class="bong" id="bong" hidden></div><div class="noi" id="noi" aria-live="polite"></div></div>`;
  const tg = o.cho.querySelector("#tg"), ve = tg.querySelector("#ve"), g = ve.getContext("2d"), lop = tg.querySelector("#lop"), noi = tg.querySelector("#noi"), bong = tg.querySelector("#bong"), nen = matDat();
  const nhaEl = [...lop.querySelectorAll(".nha")];
  nhaEl.forEach((a, i) => { a._phong = PHONG[i]; a.addEventListener("click", e => { e.preventDefault(); if (e.detail === 0) o.vaoPhong(PHONG[i].h); }); });

  // Mọi vật đứng yên, xếp theo chiều sâu
  const tinh = [...CAY.map(([v, x, y], i) => ({ x, y, a: X.VAT[v](i % 4 + 1) })), ...DO.map(([v, x, y, s = 1]) => ({ x, y, a: X.VAT[v](s), den: v === "den" })), { x: TUONG[0], y: TUONG[1], a: X.VAT.tuong() }, ...PHONG.map(p => ({ x: p.x, y: p.y + 6, a: [X.nha(p.h), 43, 89], nha: p.h }))];
  const dau = o.viTri && !chan(...o.viTri) ? o.viTri : [690, 600];
  const toi = { id: "toi", el: lop.querySelector(".toi"), x: dau[0], y: dau[1], buoc: 0, huong: "d" };
  const nguoi = NGUOI.map(n => ({ ...n, x0: n.x, buoc: 0, huong: "d", h: 1, nghi: 1, el: lop.querySelector(`[data-id=${n.id}]`) }));
  const chim = Array.from({ length: 5 }, (_, i) => ({ x: bam(i, 1, 40) * W0, y: 40 + bam(i, 2, 40) * 240, p: i * 1.7 }));
  const domDom = Array.from({ length: 26 }, (_, i) => [bam(i, 3, 41) * W0, bam(i, 4, 41) * H0, i]);

  // Điều khiển
  const phim = new Set(); let dich = null, ket = 0, gan = null, dangNoi = null, giu = false, k = 1, cx = 0, cy = 0, S = 3;
  const MA = { ArrowUp: "u", KeyW: "u", ArrowDown: "d", KeyS: "d", ArrowLeft: "l", KeyA: "l", ArrowRight: "r", KeyD: "r" };
  const xuong = e => { if (!tg.isConnected) return go(); if (e.ctrlKey || e.metaKey || e.altKey || /INPUT|TEXTAREA|SELECT/.test(e.target.tagName)) return;
    if (MA[e.code]) { phim.add(MA[e.code]); dich = null; e.preventDefault(); } else if (e.key === "Enter" && gan && !/^(A|BUTTON|SUMMARY)$/i.test(e.target.tagName)) { e.preventDefault(); lam(gan); } };
  const len = e => { if (MA[e.code]) phim.delete(MA[e.code]); }, mat = () => phim.clear();
  const go = () => { removeEventListener("keydown", xuong); removeEventListener("keyup", len); removeEventListener("blur", mat); };
  addEventListener("keydown", xuong); addEventListener("keyup", len); addEventListener("blur", mat);
  const diem = e => { const r = tg.getBoundingClientRect(); return [(e.clientX - r.left + cx) / k, (e.clientY - r.top + cy) / k]; };
  tg.addEventListener("pointerdown", e => { if (e.button || e.target.closest(".noi")) return; ket = 0; phim.clear();
    const a = e.target.closest("a"), n = nguoi.find(n => n.el.contains(e.target));
    if (a) { const [x, y] = vao(a._phong); dich = { x, y, phong: a._phong }; } else if (n) dich = { nguoi: n }; else { const [x, y] = diem(e); dich = { x, y }; giu = true; tg.setPointerCapture(e.pointerId); } });
  tg.addEventListener("pointermove", e => { if (giu) { const [x, y] = diem(e); dich = { x, y }; ket = 0; } });
  for (const t of ["pointerup", "pointercancel"]) tg.addEventListener(t, () => giu = false);

  const lam = g => { dich = null; if (g.phong) { o.luuViTri(...vao(g.phong)); dung(); go(); o.vaoPhong(g.phong.h); } else { dangNoi = g.nguoi; noi.className = "noi mo"; noi.scrollTop = 0; bong.hidden = true; aiNoi = null; g.nguoi.el.querySelector(".cham").hidden = true; o.noiChuyen(g.nguoi.id, noi, dongNoi); } };
  const dongNoi = () => { dangNoi = null; moiGan(gan); };
  const moiGan = g => { noi.className = "noi"; noi.innerHTML = g ? `<button class="btn main">${g.phong ? CHU[g.phong.h] : "Nói chuyện với " + g.nguoi.goi}</button>` : `<span class="tag">${matchMedia("(pointer:coarse)").matches ? "Chạm hoặc giữ vào chỗ muốn tới" : "Phím mũi tên hoặc WASD để đi, hoặc bấm vào chỗ muốn tới"}</span>`; noi.querySelector("button")?.addEventListener("click", () => lam(g)); };
  moiGan(null);

  /* Vẽ một khung hình. A, B: góc trái trên của màn hình, tính bằng ô pixel */
  const veHinh = (t, A, B, w, h, dem) => {
    g.drawImage(nen, -A, -B);
    const s = it ? 0 : t / 1000, trong = (x, y, r) => x > A - r && x < A + w + r && y > B - r && y < B + h + r * 1.6;
    // Sóng nước
    for (let i = 0; i < 16; i++) { const p = (s * .35 + bam(i, 5, 50)) % 1, y = 252 + i * 1.9 | 0, x = 222 + bam(i, 6, 50) * 60 + Math.sin(s + i) * 3 | 0; if (p < .6) { R(g, p < .15 || p > .45 ? M.nuoc[2] : M.nuoc[3], x - A, y - B, 3 + (i % 3) * 2, 1); } }
    if (dich && !dich.nguoi && !dich.phong) { const x = Math.round(dich.x / O) - A, y = Math.round(dich.y / O) - B, n = 3 + (it ? 0 : (t / 180 | 0) % 2); for (const [i, j] of [[-n, -n], [n, -n], [-n, n], [n, n]]) { R(g, M.trang, x + i, y + j, 1, 1); R(g, M.trang, x + i - Math.sign(i), y + j); R(g, M.trang, x + i, y + j - Math.sign(j)); } }
    const vat = [...tinh, toi, ...nguoi].sort((a, b) => a.y - b.y), dn = [];
    for (const v of vat) { const x = Math.round(v.x / O), y = Math.round(v.y / O); if (!trong(x, y, 60)) continue;
      if (v.a) { const [im, ox, oy] = v.a; g.fillStyle = "rgba(30,40,50,.22)"; if (!v.nha) { const r = im.width * .34 | 0; g.fillRect(x - r - A, y - 1 - B, r * 2, 2); g.fillRect(x - r + 2 - A, y + 1 - B, r * 2 - 4, 1); } else g.fillRect(x - 41 - A, y - B, 86, 3);
        g.drawImage(im, x - ox - A, y - oy - B); if (v.den || v.nha) dn.push([v, x, y]);
        if (v.nha === "phong-duong") { for (let i = 0; i < 4; i++) { const p = (s * .28 + i / 4) % 1; g.globalAlpha = .75 * (1 - p); const r = 2 + p * 4 | 0; R(g, M.trang, x - 22 - A + Math.sin(p * 5 + i) * 3 - r / 2, y - 68 - B - p * 22, r, r); g.globalAlpha = 1; } const cx = x + 24, cy = y - 86; R(g, M.k, cx - A, cy - B, 1, 9); for (let i = 0; i < 9; i++) R(g, i < 2 ? M.vang[1] : M.vang[2], cx + 1 + i - A, cy - B + Math.round(Math.sin(s * 5 - i * .8) * (i / 7)), 1, 5); }
      } else { const b = v.di ? [1, 0, 2, 0][(v.buoc * 7 | 0) % 4] : 0; g.fillStyle = "rgba(30,40,50,.28)"; g.fillRect(x - 6 - A, y - 1 - B, 13, 2); g.fillRect(x - 4 - A, y + 1 - B, 9, 1); X.dat(g, v.id, x - A, y - B, v.huong, b); } }
    if (dem) {
      g.globalCompositeOperation = "multiply"; R(g, "#56609f", 0, 0, w, h); g.globalCompositeOperation = "lighter";
      const quang = (x, y, r, m) => { for (let i = 4; i; i--) { const q = r * i / 4; g.fillStyle = m; g.beginPath(); for (let j = -Math.round(q); j <= q; j++) { const n = Math.round(Math.sqrt(q * q - j * j)); g.rect(x - n - A, y + j - B, n * 2 + 1, 1); } g.fill(); } }, rung = it ? 0 : Math.sin(s * 7) * .6;
      for (const [v, x, y] of dn) if (v.den) quang(x, y - 19, 24 + rung, "rgba(120,74,22,.2)"); else quang(x, y - 14, 34, "rgba(96,58,20,.16)");
      const d = nguoi.find(n => n.id === "dan"); const dx = Math.round(d.x / O) + (d.huong === "r" ? 6 : -6), dy = Math.round(d.y / O) - 8; quang(dx, dy, 20 + rung, "rgba(120,74,22,.2)"); quang(Math.round(toi.x / O), Math.round(toi.y / O) - 8, 22, "rgba(56,52,60,.15)");
      g.globalCompositeOperation = "source-over"; g.globalAlpha = .7; R(g, M.vang[3], dx - 1 - A, dy - 1 - B, 3, 3); g.globalAlpha = 1;
      for (const [v, x, y] of dn) if (v.den) { R(g, M.vang[3], x - 2 - A, y - 22 - B, 5, 5); R(g, "#fff", x - 1 - A, y - 21 - B, 2, 3); } else for (const [i, j, a, b] of X.NHA[v.nha].cua) { g.globalCompositeOperation = "overlay"; R(g, "#ffd36b", x - 42 + i - A, y - 88 + j - B, a, b); g.globalCompositeOperation = "source-over"; g.globalAlpha = .55; R(g, "#ffcf6a", x - 42 + i - A, y - 88 + j - B, a, b); g.globalAlpha = 1; }
      for (const [x, y, i] of domDom) { const p = Math.sin(s * 1.4 + i * 2.1); if (p > 0) { const u = Math.round(x + Math.sin(s * .5 + i) * 9) - A, v = Math.round(y + Math.cos(s * .4 + i * 2) * 6) - B; g.globalAlpha = p; R(g, "#e9ff9a", u, v); g.globalAlpha = p * .3; R(g, "#c6f06a", u - 1, v - 1, 3, 3); g.globalAlpha = 1; } }
    } else for (const c of chim) { const x = Math.round((c.x + s * 9 + Math.sin(s * .8 + c.p) * 14) % W0) - A, y = Math.round(c.y + Math.sin(s * 1.3 + c.p) * 10) - B, m = it || Math.sin(s * 14 + c.p) > 0; R(g, M.k, x, y, 1, 2); R(g, c.p > 3 ? M.vang[2] : M.trang, x - (m ? 2 : 1), y - (m ? 1 : 0), m ? 2 : 1, 2); R(g, c.p > 3 ? M.vang[2] : M.trang, x + 1, y - (m ? 1 : 0), m ? 2 : 1, 2); }
  };

  const thu = (m, dx, dy) => { let d = 0; if (!chan(m.x + dx, m.y)) { m.x += dx; d += Math.abs(dx); } if (!chan(m.x, m.y + dy)) { m.y += dy; d += Math.abs(dy); } return d; };
  let truoc = performance.now(), doi = -1, aiNoi = null, henNoi = 4, luotNoi = 0, demGiu = null, demLuc = 0;
  const khung = t => {
    if (!tg.isConnected) { go(); return; }
    const dt = Math.min(.05, (t - truoc) / 1000); truoc = t;
    let dx = (phim.has("r") ? 1 : 0) - (phim.has("l") ? 1 : 0), dy = (phim.has("d") ? 1 : 0) - (phim.has("u") ? 1 : 0), xa = 1e9;
    if (!dx && !dy && dich) { const U = dich.nguoi ? dich.nguoi.x : dich.x, V = dich.nguoi ? dich.nguoi.y + 20 : dich.y; dx = U - toi.x; dy = V - toi.y; xa = Math.hypot(dx, dy); if (xa < (dich.nguoi ? 58 : 5)) { const g = dich; dx = dy = 0; if (!giu) dich = null; if (g.phong || g.nguoi) lam(g); } }
    if (!raf && doi >= 0) return;
    const l = Math.hypot(dx, dy); let di = false;
    if (l) { const s = Math.min(TOC * dt, xa), qua = thu(toi, dx / l * s, dy / l * s); di = qua > s * .2; toi.huong = Math.abs(dx) > Math.abs(dy) * .9 ? dx > 0 ? "r" : "l" : dy > 0 ? "d" : "u"; if (di) { toi.buoc += dt; ket = 0; } else if (dich && (ket += dt) > .35) { const g = dich; dich = null; ket = 0; if (g.phong || g.nguoi) return lam(g), g.nguoi && (raf = requestAnimationFrame(khung)); } }
    toi.di = di;
    for (const n of nguoi) { n.di = false; const gan = Math.hypot(n.x - toi.x, n.y - toi.y); if (n.lang && !it && dangNoi !== n && gan > 90) { if (n.nghi > 0) { n.nghi -= dt; if (n.nghi < 1.2) n.huong = "d"; } else { n.x += n.h * 45 * dt; n.buoc += dt * .6; n.di = true; n.huong = n.h > 0 ? "r" : "l"; if ((n.x - n.x0) * n.h > n.lang) { n.h *= -1; n.nghi = 2; } } } else n.huong = gan < 150 && Math.abs(toi.x - n.x) > 44 ? toi.x > n.x ? "r" : "l" : gan < 150 && toi.y < n.y - 40 ? "u" : "d"; }
    const g0 = PHONG.filter(p => Math.hypot(toi.x - p.x, toi.y - p.y - 40) < 62).map(phong => ({ phong }))[0] || nguoi.filter(n => Math.hypot(toi.x - n.x, toi.y - n.y) < 78).sort((a, b) => Math.hypot(toi.x - a.x, toi.y - a.y) - Math.hypot(toi.x - b.x, toi.y - b.y)).map(nguoi => ({ nguoi }))[0] || null;
    if ((g0?.phong || g0?.nguoi) !== (gan?.phong || gan?.nguoi)) { gan = g0; if (!dangNoi) moiGan(g0); }
    if (dangNoi && Math.hypot(toi.x - dangNoi.x, toi.y - dangNoi.y) > 190) dongNoi();
    // Màn hình: tỉ lệ luôn là số nguyên để ô pixel vuông và đều
    const W = tg.clientWidth, H = tg.clientHeight; S = W < 600 ? 2 : 3; k = S / O;
    const w = Math.ceil(W / S), h = Math.ceil(H / S); X.min(ve, w, h, S);
    const kep = (v, the, man) => the <= man ? (the - man) / 2 : Math.max(0, Math.min(the - man, v)), A = Math.round(kep(toi.x / O - w / 2, W0, w)), B = Math.round(kep((toi.y - 40) / O - h / 2, H0, h)); cx = A * S; cy = B * S;
    if (demGiu === null || t - demLuc > 1000) { demGiu = X.toiMau(); demLuc = t; }
    veHinh(t, A, B, w, h, demGiu);
    lop.style.transform = `translate(${-cx}px,${-cy}px)`; if (lop._S !== S) { lop._S = S; lop.style.setProperty("--s", S); nhaEl.forEach((a, i) => { const p = PHONG[i]; a.style.left = (p.x / O - 42) * S + "px"; a.style.top = (p.y / O - 86) * S + "px"; }); }
    for (const n of [...nguoi, toi]) n.el.style.transform = `translate(${Math.round(n.x / O) * S}px,${Math.round(n.y / O) * S}px)`;
    // Bong bóng: thỉnh thoảng một người đang ở trong tầm nhìn nói một câu ngắn
    if (!dangNoi && (henNoi -= dt) <= 0) { if (aiNoi) { aiNoi = null; bong.hidden = true; henNoi = 9; } else { const ds = [...nguoi, toi].filter(n => { const U = n.x * k - cx, V = n.y * k - cy; return U > 70 && U < W - 70 && V > 150 && V < H - 60 && o.noiNho(n.id); }); if (ds.length) { aiNoi = ds[luotNoi++ % ds.length]; bong.textContent = o.noiNho(aiNoi.id); bong.hidden = false; henNoi = 6; } else henNoi = 2; } }
    if (aiNoi) { const nua = bong.offsetWidth / 2 + 10, U = aiNoi.x * k - cx; bong.style.transform = `translate(${Math.round(Math.max(nua, Math.min(W - nua, U)))}px,${Math.round(aiNoi.y * k - cy - 30 * S - (aiNoi === toi ? 24 : aiNoi.el.querySelector(".cham").hidden ? 38 : 66))}px) translate(-50%,-100%)`; }
    if (di !== (doi === 1)) { doi = di ? 1 : 0; if (!di) o.luuViTri(toi.x, toi.y); }
    raf = requestAnimationFrame(khung);
  };
  doi = 0; raf = requestAnimationFrame(khung);
  if (o.chaoBoi) lam({ nguoi: nguoi.find(n => n.id === o.chaoBoi) });
}
return { mo, dung, chanDung, tenCua };
})();
