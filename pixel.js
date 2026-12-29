// BỘ VẼ PIXEL. Mọi hình đều vẽ bằng mã, không có tệp ảnh. 1 ô pixel = 3 đơn vị của bản đồ.
// Muốn đổi màu: sửa bảng M. Muốn đổi nhân vật: sửa AI. Muốn đổi nhà: sửa NHA.
window.TQ = window.TQ || {};
TQ.px = (() => {
const M = {
  k: "#2b2137", trang: "#fff8e6",
  co: ["#2f6b4a", "#4b8f52", "#6bb05b", "#93cc6c"], dat: ["#9a7049", "#c49a68", "#dcb980", "#f0d9a8"],
  nuoc: ["#2b6488", "#3c89aa", "#5fb2c6", "#aee4e0"], go: ["#452c35", "#74463a", "#a26a42", "#cf9a5e"],
  da: ["#4f586d", "#77869a", "#a5b3bb", "#d9e0dc"], voi: ["#b1916f", "#dcc29a", "#f2e2c0", "#fff6df"],
  doo: ["#74293a", "#a8413f", "#d0664a", "#ee9760"], vang: ["#8c5727", "#c4862f", "#ebb84d", "#fae296"],
  luc: ["#1c4746", "#2a6b57", "#469468", "#80c786"], lam: ["#26305e", "#375592", "#4f81ba", "#8dbbe0"],
  tim: ["#352c5c", "#514a8c", "#7a76bd", "#aaa9e2"], hong: ["#7a2c4c", "#b1466a", "#dd748a", "#f7aeb2"],
  thong: ["#173f43", "#225a50", "#34795a", "#569a63"], phuong: ["#8c2436", "#c93a38", "#ee6a3e", "#ffa552"]
};
const tao = (w, h) => { const c = document.createElement("canvas"); c.width = w; c.height = h; const g = c.getContext("2d"); g.imageSmoothingEnabled = false; return [c, g]; };
const R = (g, c, x, y, w = 1, h = 1) => { g.fillStyle = c; g.fillRect(x | 0, y | 0, w, h); };
const hop = (g, x, y, w, h, m, v = M.k) => { R(g, v, x, y, w, h); R(g, m, x + 1, y + 1, w - 2, h - 2); };
const toiMau = () => { const t = document.documentElement.dataset.theme; return t ? t === "dark" : matchMedia("(prefers-color-scheme:dark)").matches; };
// Nhiễu có hạt giống: lần nào vẽ cũng ra cùng một cảnh
const bam = (x, y, s = 0) => { let n = Math.imul(x | 0, 374761393) + Math.imul(y | 0, 668265263) + Math.imul(s, 982451653) | 0; n = Math.imul(n ^ n >>> 13, 1274126177); return ((n ^ n >>> 16) >>> 0) / 4294967296; };
const nhieu = (x, y, s) => { const a = Math.floor(x), b = Math.floor(y), u = x - a, v = y - b, f = t => t * t * (3 - 2 * t), p = bam(a, b, s), q = bam(a + 1, b, s), r = bam(a, b + 1, s), t = bam(a + 1, b + 1, s); return p + (q - p) * f(u) + (r - p) * f(v) + (p - q - r + t) * f(u) * f(v); };
const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5], cham4 = (x, y) => (BAYER[(y & 3) * 4 + (x & 3)] + .5) / 16;
// Khối tròn có sáng tối, chuyển màu bằng chấm xen kẽ
function khoi(g, cx, cy, rx, ry, day, s = 1) {
  for (let y = -Math.ceil(ry); y <= ry; y++) for (let x = -Math.ceil(rx); x <= rx; x++) {
    const a = x / rx, b = y / ry, d = a * a + b * b; if (d > 1) continue;
    const l = .52 - a * .38 - b * .55 - d * .16 + (bam(cx + x >> 1, cy + y >> 1, s) - .5) * .5, i = Math.max(0, Math.min(day.length - 1, Math.floor(l * day.length + (cham4(cx + x, cy + y) - .5) * .55)));
    R(g, day[i], cx + x, cy + y);
  }
}
// Viền đen 1 ô quanh hình đã vẽ
function vien(c, mau = M.k) {
  const w = c.width, h = c.height, g = c.getContext("2d"), d = g.getImageData(0, 0, w, h).data, co = (x, y) => x >= 0 && y >= 0 && x < w && y < h && d[(y * w + x) * 4 + 3] > 200;
  g.fillStyle = mau; for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (!co(x, y) && (co(x - 1, y) || co(x + 1, y) || co(x, y - 1) || co(x, y + 1))) g.fillRect(x, y, 1, 1);
  return c;
}

/* ---------- Nhân vật: 16 × 22 ô, ghép từ đầu, thân, chân ---------- */
const DAU = {
  d: ["....kkkkkkkk....", "...khhhhhhhhk...", "..khhHHHHhhhhk..", "..khHHhhhhhhhk..", "..khhhhhhhhhhk..", "..khhshhhhshhk..", "..khsssssssshk..", "..kssessssessk..", "..kssessssessk..", "..ksrssssssrsk..", "...kSssssssSk...", "....kkkkkkkk...."],
  u: ["....kkkkkkkk....", "...khhhhhhhhk...", "..khhHHHHhhhhk..", "..khHHhhhhhhhk..", "..khhhhhhhhhhk..", "..khhhhhhhhhhk..", "..khhhhhhhhhhk..", "..khhhhhhhhhhk..", "..kshhhhhhhhsk..", "..kShhhhhhhhSk..", "...khhhhhhhhk...", "....kkkkkkkk...."],
  r: ["....kkkkkkkk....", "...khhhhhhhhk...", "..khhhHHHHhhhk..", "..khhHHhhhhhhk..", "..khhhhhhhhhhk..", "..khhhhhhhsssk..", "..khhhhhsssssk..", "..khhhsSssessk..", "..khhhsSssessk..", "..khhhssssrssk..", "...kkssssssSk...", "....kkkkkkkk...."]
};
const THAN = {
  d: ["...kaaaaaaaak...", "..kaaaaaaaaaak..", "..kAaaaaaaaaAk..", "..ksAaaaaaaAsk..", "...kAAAAAAAAk..."],
  u: ["...kaaaaaaaak...", "..kaaaaaaaaaak..", "..kAaaaaaaaaAk..", "..ksAaaaaaaAsk..", "...kAAAAAAAAk..."],
  r: ["....kaaaaaak....", "....kaaAAaak....", "....kaaAAaak....", "....kaaAsaak....", "....kAAAAAAk...."]
};
const CHAN = {
  d: [["...kppppppppk...", "...kppkkkkppk...", "...kbbk..kbbk...", "....kk....kk...."], ["...kppppppppk...", "...kppkkkbbbk...", "...kbbk..kkk....", "....kk.........."], ["...kppppppppk...", "...kbbbkkkppk...", "....kkk..kbbk...", "..........kk...."]],
  r: [["....kppppppk....", "....kkppppkk....", ".....kbbbbk.....", "......kkkk......"], ["....kppppppk....", "...kpppkkppk....", "...kbbk..kbbbk..", "....kk....kkk..."], ["....kppppppk....", "....kkpppppk....", ".....kbbkbbk....", "......kk.kk....."]]
};
CHAN.u = CHAN.d;
// Trang phục. doi(g, huong, x, y): vẽ thêm mũ và đồ cầm tay, gốc là góc trên trái của khung 16 × 22
const net = (g, dong, x, y, m) => dong.forEach((s, j) => [...s].forEach((c, i) => c !== "." && m[c] && R(g, m[c], x + i, y + j)));
const AI = {
  toi: { a: "#e07a3f", A: "#b2552f", p: "#3b4a78", b: "#5a3730", h: "#3a2a35", H: "#57424a", doi: (g, h, x, y) => { // nón lá
    for (let j = 0; j < 8; j++) { const n = Math.min(9, 1 + Math.round(j * 1.15)); R(g, M.k, x + 7 - n, y - 3 + j, n * 2 + 2); if (j) { R(g, "#f0dba0", x + 8 - n, y - 3 + j, n * 2); R(g, "#c9a863", x + 8 + Math.floor(n * .35), y - 3 + j, n - Math.floor(n * .35)); R(g, "#fff3cc", x + 8 - Math.ceil(n * .7), y - 3 + j, 1 + (j >> 2)); if (j % 3 === 2) R(g, "#d9bd7c", x + 8 - n, y - 3 + j, n); } }
    R(g, M.k, x - 1, y + 5, 18); if (h === "d") { R(g, "#b2552f", x + 3, y + 10, 1, 2); R(g, "#b2552f", x + 12, y + 10, 1, 2); } } },
  dan: { a: M.luc[2], A: M.luc[1], p: M.luc[1], b: "#4a2f34", h: M.luc[1], H: M.luc[2], doi: (g, h, x, y, dem) => { // áo choàng, đèn lồng
    if (h !== "u") R(g, M.vang[2], x + 7, y + 12, 2, 2);
    R(g, M.go[1], x + 15, y + 3, 1, 19); R(g, M.go[3], x + 15, y + 3); R(g, M.k, x + 14, y + 2, 3); R(g, M.k, x + 16, y + 3, 1, 1); hop(g, x + 14, y + 4, 5, 6, dem ? "#fff1a8" : M.vang[2]); R(g, dem ? "#ffffff" : M.vang[3], x + 16, y + 5, 1, 3); } },
  hoi: { a: M.vang[2], A: M.vang[1], p: "#6a4a3a", b: "#3b2a35", h: "#7a4a2e", H: "#a9703f", doi: (g, h, x, y) => { // tóc xoăn, dấu hỏi
    for (const [i, j] of [[3, 0], [6, -1], [9, -1], [12, 0], [1, 3], [13, 3], [1, 6], [13, 6]]) { R(g, M.k, x + i - 1, y + j, 4, 2); R(g, M.k, x + i, y + j - 1, 2, 4); R(g, "#7a4a2e", x + i, y + j, 2, 2); R(g, "#a9703f", x + i, y + j); } } },
  huongdan: { a: "#3b8ea3", A: "#2a6a80", p: "#4b5566", b: "#4a2f34", h: "#2f2b45", H: "#4a4668", doi: (g, h, x, y) => { // mũ rộng vành, bảng hướng dẫn
    hop(g, x + 4, y - 3, 8, 6, "#4aa3b5"); R(g, "#7cc7d0", x + 5, y - 2, 3, 2); R(g, M.vang[2], x + 5, y + 1, 6, 1); hop(g, x, y + 2, 16, 3, "#3b8ea3"); R(g, "#7cc7d0", x + 1, y + 3, 6);
    if (h !== "u") { R(g, M.go[1], x + 20, y + 11, 2, 11); R(g, M.k, x + 19, y + 21, 4); hop(g, x + 15, y + 1, 12, 11, M.trang); net(g, [".kk.", "k..k", "..k.", ".k..", "....", ".k.."], x + 19, y + 3, { k: M.lam[1] }); } } },
  phantich: { a: M.tim[2], A: M.tim[1], p: "#3a3550", b: "#2b2137", h: "#3f3a5e", H: "#6b6594", doi: (g, h, x, y) => { // kính, bìa kẹp
    if (h === "d") { for (const i of [3, 8]) { R(g, M.vang[1], x + i, y + 6, 5, 4); R(g, "#e6f6fa", x + i + 1, y + 7, 3, 2); R(g, M.k, x + i + (i < 5 ? 2 : 2), y + 7, 1, 2); } R(g, M.trang, x + 6, y + 13, 4, 2); R(g, M.doo[2], x + 7, y + 14, 2, 3); }
    if (h === "r") { R(g, M.vang[1], x + 5, y + 7, 4, 1); R(g, M.vang[1], x + 8, y + 6, 5, 4); R(g, "#e6f6fa", x + 9, y + 7, 3, 2); R(g, M.k, x + 11, y + 7, 1, 2); }
    if (h !== "u") { hop(g, x + 11, y + 12, 8, 9, M.go[2]); R(g, M.trang, x + 13, y + 14, 4, 5); R(g, M.da[1], x + 13, y + 15, 3); R(g, M.da[1], x + 13, y + 17, 4); R(g, M.da[2], x + 14, y + 12, 2); } } },
  nvkn: { a: M.hong[2], A: M.hong[1], p: "#4d3a5c", b: "#6a2f45", h: "#51303f", H: "#7d4a55", doi: (g, h, x, y) => { // khăn vàng, tóc buộc
    R(g, M.k, x + 3, y + 11, 10, 4); R(g, M.vang[2], x + 4, y + 12, 8, 2); R(g, M.vang[3], x + 4, y + 12, 4); hop(g, x + (h === "r" ? 3 : 10), y + 13, 4, 6, M.vang[2]); R(g, M.vang[1], x + (h === "r" ? 4 : 11), y + 17, 2);
    if (h === "d") { R(g, M.k, x, y + 2, 3, 5); R(g, "#51303f", x + 1, y + 3, 1, 3); R(g, M.k, x + 13, y + 2, 3, 5); R(g, "#51303f", x + 14, y + 3, 1, 3); R(g, M.hong[3], x + 2, y + 3); R(g, M.hong[3], x + 13, y + 3); } else { R(g, M.k, x, y + 3, 3, 7); R(g, "#7d4a55", x + 1, y + 4, 1, 5); } } }
};
const kho = new Map();
// Khung sprite 38 × 30, chân đứng ở (17, 28)
function nguoi(id, huong = "d", buoc = 0, dem = false) {
  const lat = huong === "l", h = lat ? "r" : huong, khoa = id + huong + buoc + dem; if (kho.has(khoa)) return kho.get(khoa);
  const a = AI[id], [c, g] = tao(38, 30), m = { k: M.k, s: "#f5cfa6", S: "#d99f78", r: "#ee9f86", e: "#2b2137", ...a }, X = 9, Y = 6;
  if (lat) { g.translate(34, 0); g.scale(-1, 1); }
  const n = buoc ? -1 : 0, dong = [...DAU[h], ...THAN[h]];
  net(g, CHAN[h][buoc], X, Y + 17, m); net(g, dong, X, Y + n, m); a.doi(g, h, X, Y + n, dem);
  kho.set(khoa, c); return c;
}
const anh = id => { const k = "anh" + id + toiMau(); if (!kho.has(k)) { const [c, g] = tao(22, 20); R(g, toiMau() ? "#2c4a5a" : "#cfe6c4", 0, 0, 22, 20); R(g, toiMau() ? "#223a48" : "#b3d5a8", 0, 13, 22, 7); g.drawImage(nguoi(id), id === "huongdan" ? 9 : 6, 2, 22, 20, 0, 0, 22, 20); kho.set(k, c.toDataURL()); } return kho.get(k); };

/* ---------- Cây cối, đồ vật ---------- */
const goc = (g, x, y, w, h) => { R(g, M.go[1], x, y, w, h); R(g, M.go[2], x, y, 1, h); R(g, M.go[0], x + w - 1, y, 1, h); };
const lam = (ten, w, h, ve) => { if (!kho.has(ten)) { const [c, g] = tao(w, h); ve(g, c); kho.set(ten, c); } return kho.get(ten); };
// Mỗi vật trả về [ảnh, gốc x, gốc y]; gốc là điểm chạm đất
const VAT = {
  soi: s => [lam("soi" + s, 40, 44, (g, c) => { goc(g, 18, 30, 4, 12); R(g, M.go[1], 16, 41, 8, 1); khoi(g, 12, 23, 9, 8, M.luc, s); khoi(g, 28, 23, 9, 8, M.luc, s + 1); khoi(g, 20, 27, 10, 7, M.luc, s + 2); khoi(g, 20, 15, 12, 11, M.luc, s + 3); vien(c); }), 20, 42],
  thong: s => [lam("thong" + s, 32, 48, (g, c) => { goc(g, 14, 38, 4, 8); [[4, 8, 12], [11, 10, 15], [20, 13, 19]].forEach(([y, n, h], t) => { for (let j = 0; j < h; j++) { const w = Math.round(1 + j / h * n) - (j % 4 === 3 ? 1 : 0); for (let i = -w; i <= w; i++) { const l = .55 - i / n * .45 - (j / h - .5) * .3 + (bam(i, j >> 1, s + t) - .5) * .5; R(g, M.thong[Math.max(0, Math.min(3, Math.floor(l * 4 + (cham4(i + 40, j) - .5) * .6)))], 16 + i, y + j); } } R(g, M.thong[0], 16 - n + 1, y + h, n * 2 - 1); }); vien(c); }), 16, 46],
  phuong: s => [lam("phuong" + s, 56, 48, (g, c) => { goc(g, 26, 28, 4, 18); R(g, M.go[1], 20, 27, 7, 2); R(g, M.go[1], 30, 26, 7, 2); khoi(g, 14, 22, 12, 8, M.luc, s); khoi(g, 42, 22, 12, 8, M.luc, s + 4); khoi(g, 28, 16, 16, 11, M.phuong, s + 1); khoi(g, 13, 18, 11, 7, M.phuong, s + 2); khoi(g, 43, 18, 11, 7, M.phuong, s + 3); for (let i = 0; i < 26; i++) { const x = 5 + bam(i, 1, s) * 46 | 0, y = 8 + bam(i, 2, s) * 18 | 0; if (g.getImageData(x, y, 1, 1).data[3]) R(g, i % 3 ? M.phuong[3] : M.luc[2], x, y); } vien(c); }), 28, 46],
  bui: s => [lam("bui" + s, 20, 14, (g, c) => { khoi(g, 6, 8, 5, 4, M.luc, s); khoi(g, 13, 8, 5, 4, M.luc, s + 1); khoi(g, 10, 6, 5, 5, M.luc, s + 2); if (s % 2) for (const [x, y] of [[5, 6], [10, 4], [14, 7], [9, 9]]) R(g, s % 4 === 1 ? M.hong[3] : M.vang[2], x, y, 1, 1); vien(c); }), 10, 12],
  den: () => [lam("den", 9, 27, (g, c) => { R(g, M.da[0], 4, 8, 1, 17); R(g, M.da[1], 3, 23, 3, 2); R(g, M.da[0], 2, 2, 5, 1); R(g, M.vang[3], 2, 3, 5, 5); R(g, M.trang, 3, 4, 2, 3); R(g, M.da[0], 3, 1, 3, 1); R(g, M.da[0], 2, 8, 5, 1); vien(c); }), 4, 25],
  da: s => [lam("da" + s, 16, 11, (g, c) => { khoi(g, 7, 6, 6, 4, M.da, s); if (s % 2) khoi(g, 11, 7, 3, 2, M.da, s + 1); vien(c); }), 8, 9],
  ghe: () => [lam("ghe", 22, 13, (g, c) => { R(g, M.go[3], 1, 1, 20, 2); R(g, M.go[2], 1, 4, 20, 1); R(g, M.go[3], 1, 6, 20, 2); R(g, M.go[1], 1, 8, 20, 1); R(g, M.go[0], 3, 9, 2, 3); R(g, M.go[0], 17, 9, 2, 3); vien(c); }), 11, 11],
  // Tượng giữa quảng trường: chiếc bánh vòng và cái cốc có quai, đồng phôi với nhau
  tuong: () => [lam("tuong", 38, 40, (g, c) => {
    R(g, M.da[1], 6, 27, 26, 9); R(g, M.da[3], 6, 27, 26, 2); R(g, M.da[2], 6, 29, 20, 5); R(g, M.da[1], 4, 34, 30, 4); R(g, M.da[2], 4, 34, 30, 1); R(g, M.vang[2], 14, 30, 10, 3); R(g, M.vang[0], 16, 31, 6, 1);
    for (let y = -7; y <= 7; y++) for (let x = -9; x <= 9; x++) { const d = Math.hypot(x / 9, y / 7); if (d <= 1 && Math.hypot(x / 3.4, (y - .5) / 2.2) > 1) { const l = .55 - x * .035 - y * .07 + Math.sin(d * Math.PI) * .2; R(g, (y < 1 && d < .93 && d > .42 ? M.hong : M.dat)[Math.max(0, Math.min(3, l * 4 | 0))], 13 + x, 19 + y); } }
    for (const [x, y, m] of [[8, 16, 3], [12, 14, 2], [17, 15, 3], [19, 19, 2], [7, 19, 2]]) R(g, m > 2 ? M.trang : M.vang[2], x, y, 2, 1);
    R(g, M.lam[2], 23, 14, 9, 13); R(g, M.lam[3], 23, 14, 3, 13); R(g, M.lam[1], 30, 14, 2, 13); R(g, M.go[1], 24, 14, 7, 2); R(g, M.trang, 25, 19, 4, 1); R(g, M.lam[2], 32, 17, 3, 1); R(g, M.lam[2], 34, 18, 1, 4); R(g, M.lam[1], 32, 22, 3, 1); vien(c);
  }), 19, 38],
  hom: () => [lam("hom", 10, 16, (g, c) => { R(g, M.go[1], 4, 8, 2, 7); R(g, M.doo[2], 1, 2, 8, 6); R(g, M.doo[3], 1, 2, 8, 1); R(g, M.doo[0], 2, 4, 4, 1); R(g, M.vang[2], 8, 1, 1, 3); vien(c); }), 5, 14],
  bienChi: () => [lam("bienchi", 26, 28, (g, c) => { R(g, M.go[1], 12, 2, 2, 24); R(g, M.go[2], 12, 2, 1, 24); R(g, M.go[3], 5, 4, 16, 5); R(g, M.go[3], 21, 5, 2, 3); R(g, M.go[2], 5, 8, 16, 1); R(g, M.go[3], 5, 12, 15, 5); R(g, M.go[3], 3, 13, 2, 3); R(g, M.go[2], 5, 16, 15, 1); R(g, M.go[0], 8, 6, 9, 1); R(g, M.go[0], 8, 14, 8, 1); vien(c); }), 13, 26]
};

/* ---------- Bốn ngôi nhà. Khung 84 × 92, gốc (42, 88), cửa ở giữa ---------- */
const ngoi = (g, x, y, w, h, day, thu = 6) => { for (let j = 0; j < h; j++) { const v = Math.round((1 - j / h) * thu), W = w - v * 2; R(g, day[2], x + v, y + j, W); if (j % 4 === 3) R(g, day[0], x + v, y + j, W); else for (let i = (Math.floor(j / 4) % 2) * 3; i < W; i += 6) { R(g, day[1], x + v + i, y + j); if (j % 4 === 0) R(g, day[3], x + v + i + 1, y + j, Math.min(3, W - i - 1)); } R(g, day[1], x + v + W - 3, y + j, 3); } R(g, day[3], x + thu, y, w - thu * 2, 1); R(g, day[0], x, y + h - 1, w, 2); };
const cuaRa = (g, x, y, w, h, m = M.go) => { R(g, M.k, x - 1, y + 1, w + 2, h - 1); R(g, M.k, x, y, w, h); R(g, m[2], x + 1, y + 2, w - 2, h - 2); R(g, m[1], x + 2, y + 1, w - 4, 1); R(g, m[1], x + (w >> 1), y + 2, 1, h - 2); R(g, m[1], x + w - 2, y + 2, 1, h - 2); R(g, M.vang[3], x + w - 4, y + (h >> 1) + 1, 1, 2); };
const cuaSo = (g, x, y, w, h, v = M.go[0]) => { R(g, v, x - 1, y - 1, w + 2, h + 2); R(g, M.lam[2], x, y, w, h); R(g, M.lam[3], x, y, w >> 1, h >> 1); R(g, v, x + (w >> 1), y, 1, h); R(g, v, x, y + (h >> 1), w, 1); };
const NHA = {
  "phong-duong": { cao: 82, khoi: [21, 25], cua: [[16, 63, 9, 8], [64, 22, 6, 7]], ve: g => { // nhà gỗ tròn và chòi quan sát
    for (let j = 0; j < 28; j++) { const l = j % 5; R(g, M.go[[3, 2, 2, 1, 0][l]], 10, 60 + j, 64); } for (const x of [8, 73]) for (let j = 0; j < 5; j++) khoi(g, x + 1, 62 + j * 5, 2, 2, M.go, j);
    for (let y = 16; y < 44; y++) R(g, M.go[y % 4 === 3 ? 0 : 2], 59, y, 16); R(g, M.go[3], 59, 16, 2, 28); R(g, M.go[1], 72, 16, 3, 28);
    R(g, M.k, 18, 24, 7, 16); R(g, M.da[2], 19, 25, 5, 15); R(g, M.da[1], 22, 25, 2, 15); R(g, M.da[3], 18, 23, 7, 2); for (let j = 28; j < 40; j += 4) R(g, M.da[1], 19, j, 3, 1);
    ngoi(g, 4, 34, 76, 27, M.doo, 9); ngoi(g, 55, 8, 24, 10, M.doo, 7);
    cuaSo(g, 64, 22, 6, 7); cuaSo(g, 16, 66, 9, 8); R(g, M.go[3], 14, 76, 13, 2); for (let i = 0; i < 6; i++) R(g, i % 2 ? M.hong[2] : M.vang[2], 15 + i * 2, 75, 1, 1);
    cuaRa(g, 36, 68, 13, 20); R(g, M.go[1], 32, 62, 21, 3); R(g, M.vang[2], 35, 63, 15, 1); hop(g, 54, 66, 15, 10, M.go[3]); net(g, ["....b..", "..bbbb.", "bbbbbbb", "..bbbb.", "....b.."].map(s => s), 58, 68, { b: M.doo[1] });
    R(g, M.da[2], 34, 88, 17, 2); } },
  "phong-viet": { cao: 80, khoi: null, cua: [[13, 60, 12, 12], [59, 60, 12, 12]], ve: g => { // mái tranh, đồng hồ, bút lông
    R(g, M.voi[2], 9, 52, 66, 36); R(g, M.voi[3], 9, 52, 20, 36); R(g, M.voi[1], 62, 52, 13, 36); for (const x of [9, 29, 53, 73]) R(g, M.go[1], x, 52, 2, 36); R(g, M.go[1], 9, 74, 22, 2); R(g, M.go[1], 53, 74, 22, 2); for (let i = 0; i < 9; i++) { R(g, M.go[1], 12 + i * 2, 85 - i, 2, 2); R(g, M.go[1], 71 - i * 2, 85 - i, 2, 2); }
    for (let j = 0; j < 42; j++) { const w = Math.round(3 + j * .92); for (let i = -w; i <= w; i++) { const l = .6 - i / 60 + (bam(i, j >> 2, 5) - .5) * .7 - (j % 9 === 8 ? .35 : 0); R(g, M.vang[Math.max(0, Math.min(3, l * 4 | 0))], 42 + i, 12 + j); } } for (let i = -40; i <= 40; i++) R(g, M.vang[i % 3 ? 1 : 0], 42 + i, 53, 1, 2 + (bam(i, 1, 9) * 3 | 0));
    khoi(g, 42, 38, 9, 9, [M.go[1], M.go[1], M.go[2], M.go[3]], 1); khoi(g, 42, 38, 7, 7, [M.trang, M.trang], 1); R(g, M.k, 42, 33, 1, 6); R(g, M.k, 42, 38, 5, 1); for (const [x, y] of [[42, 32], [48, 38], [42, 44], [36, 38]]) R(g, M.doo[1], x, y);
    cuaSo(g, 13, 60, 12, 12); cuaSo(g, 59, 60, 12, 12); R(g, M.trang, 60, 67, 6, 4); R(g, M.da[1], 61, 68, 3); cuaRa(g, 35, 66, 14, 22, M.lam); R(g, M.da[2], 33, 88, 18, 2);
    for (let j = 0; j < 30; j++) { const x = 64 + Math.round(j * .35), w = Math.max(1, Math.round(Math.sin(Math.min(1, j / 24) * Math.PI) * 4)); if (j < 24) { R(g, M.trang, x + 8 - j * .7 - w, 2 + j, w * 2); R(g, M.da[2], x + 8 - j * .7, 2 + j, w); R(g, M.lam[2], x + 8 - j * .7, 2 + j); } else R(g, M.k, x + 8 - j * .7, 2 + j); } } },
  "thu-vien": { cao: 84, khoi: null, cua: [[12, 58, 8, 17], [23, 58, 8, 17], [53, 58, 8, 17], [64, 58, 8, 17], [23, 36, 7, 7], [54, 36, 7, 7]], ve: g => { // hai tầng, kệ sách sau cửa sổ
    for (let j = 0; j < 38; j++) for (let i = 0; i < 68; i++) R(g, j % 4 === 3 || (i + (j >> 2) * 3) % 8 === 7 ? M.voi[1] : bam(i >> 3, j >> 2, 3) > .75 ? M.voi[3] : M.voi[2], 8 + i, 50 + j); R(g, M.voi[1], 68, 50, 8, 38); R(g, M.voi[1], 15, 30, 54, 16); R(g, M.voi[2], 15, 30, 44, 16);
    ngoi(g, 4, 43, 76, 10, M.luc, 6); ngoi(g, 10, 14, 64, 17, M.luc, 13); R(g, M.voi[2], 37, 6, 10, 9); R(g, M.voi[1], 44, 6, 3, 9); R(g, M.k, 40, 9, 4, 5); R(g, M.vang[2], 41, 10, 2, 3); ngoi(g, 34, 1, 16, 6, M.luc, 5);
    const S = [M.doo[1], M.vang[2], M.lam[1], M.hong[2], M.luc[2], M.trang, M.tim[2]];
    for (const x of [12, 23, 53, 64]) { R(g, M.go[0], x - 1, 57, 10, 19); R(g, M.go[0], x, 56, 8, 1); R(g, "#5a4a50", x, 57, 8, 18); for (const y of [58, 64, 70]) { for (let i = 0; i < 8; i++) R(g, S[bam(x + i, y, 2) * 7 | 0], x + i, y + (bam(i, y + x, 4) * 2 | 0), 1, 5); R(g, M.go[2], x, y + 5, 8, 1); } R(g, M.go[3], x - 1, 76, 10, 1); }
    cuaSo(g, 23, 36, 7, 7); cuaSo(g, 54, 36, 7, 7); hop(g, 33, 33, 18, 11, M.trang); R(g, M.k, 41, 34, 2, 9); for (const y of [36, 38, 40]) { R(g, M.da[1], 35, y, 5); R(g, M.da[1], 44, y, 5); }
    cuaRa(g, 35, 66, 14, 22, M.luc); R(g, M.go[1], 33, 63, 18, 2); R(g, M.da[2], 32, 88, 20, 2); R(g, M.doo[1], 55, 85, 9, 3); R(g, M.vang[2], 56, 82, 8, 3); R(g, M.lam[2], 55, 79, 7, 3); R(g, M.trang, 62, 86, 1, 1); } },
  "bao-tang": { cao: 80, khoi: null, cua: [[33, 62, 18, 24]], ve: g => { // đền đá, mái vòm, huy hiệu dải Möbius
    khoi(g, 42, 26, 17, 17, M.lam, 2); R(g, M.vang[2], 41, 5, 2, 5); R(g, M.vang[3], 41, 5, 1, 5); R(g, M.da[2], 23, 28, 38, 6); R(g, M.da[3], 23, 28, 38, 1);
    for (let j = 0; j < 14; j++) { const w = 6 + j * 2.4 | 0; R(g, M.da[3], 42 - w, 32 + j, w * 2); R(g, M.da[2], 42 - w + 3, 32 + j, Math.max(0, w * 2 - 6)); } R(g, M.da[3], 4, 46, 76, 2); R(g, M.da[2], 5, 48, 74, 3); R(g, M.da[1], 5, 51, 74, 2);
    R(g, M.da[1], 8, 53, 68, 31); R(g, M.da[0], 8, 53, 68, 3);
    for (const x of [9, 20, 57, 68]) { R(g, M.da[2], x, 54, 7, 29); R(g, M.da[3], x + 1, 54, 2, 29); R(g, M.da[1], x + 5, 54, 2, 29); R(g, M.da[3], x - 1, 53, 9, 2); R(g, M.da[3], x - 1, 82, 9, 2); }
    for (const x of [16, 64]) { R(g, M.doo[1], x + (x < 40 ? 0 : 0), 58, 4, 17); R(g, M.doo[2], x, 58, 1, 17); R(g, M.vang[2], x + 1, 63, 2, 2); R(g, M.doo[0], x, 74, 4, 1); }
    cuaRa(g, 33, 62, 18, 24, M.lam); R(g, M.vang[2], 33, 60, 18, 1);
    for (let t = 0; t < 60; t++) { const a = t / 60 * Math.PI * 2, x = 42 + Math.cos(a) * 9, y = 40 + Math.sin(a) * Math.cos(a) * 7; R(g, a % Math.PI < 1.2 ? M.vang[3] : M.vang[2], x, y - 1, 2, 2); R(g, M.vang[0], x, y + 1, 1); }
    R(g, M.da[3], 6, 84, 72, 2); R(g, M.da[2], 3, 86, 78, 2); R(g, M.da[1], 3, 88, 78, 2); } }
};
const nha = h => lam("nha" + h, 86, 94, (g, c) => { g.translate(1, 1); NHA[h].ve(g); g.setTransform(1, 0, 0, 1, 0, 0); vien(c); });

return { M, tao, R, hop, net, khoi, vien, bam, nhieu, cham4, toiMau, nguoi, anh, VAT, NHA, nha, ngoi, cuaSo, lam };
})();
