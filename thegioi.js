// THẾ GIỚI ĐI DẠO. Đổi bố cục bản đồ: sửa các mảng PHONG, NGUOI, CAY, HO ở đầu tệp.
window.TQ = window.TQ || {};
TQ.theGioi = (() => {
const RONG = 1500, CAO = 960, TOC = 240, NHA = 1.7;
const PHONG = [
  { h: "phong-duong", t: "Đường đi", x: 330, y: 345, mai: "var(--roof)", them: `<path d="M0 -40 V-72" stroke="var(--deep)" stroke-width="3"/><path d="M0 -72 L26 -63 L0 -54Z" fill="var(--go)"/>` },
  { h: "phong-viet", t: "Phòng viết", x: 1170, y: 345, mai: "var(--mid)", them: `<rect x="26" y="-42" width="12" height="26" fill="var(--wall)"/><path d="M26 -42 h12" stroke="var(--deep)" stroke-width="4"/>` },
  { h: "thu-vien", t: "Thư viện", x: 330, y: 790, mai: "var(--ok)", them: `<g fill="#0001"><rect x="-44" y="6" width="6" height="54"/><rect x="38" y="6" width="6" height="54"/></g>` },
  { h: "bao-tang", t: "Bảo tàng", x: 1170, y: 790, mai: "var(--deep)", them: `<circle cy="-14" r="8" fill="var(--wall)"/><g fill="var(--road)"><rect x="-44" y="6" width="7" height="54"/><rect x="37" y="6" width="7" height="54"/></g>` }];
const NGUOI = [
  { id: "dan", ten: "Người dẫn đường", x: 850, y: 470, mau: "var(--ok)", lang: 0 },
  { id: "hoi", ten: "Người hay hỏi", x: 560, y: 640, mau: "var(--mid)", lang: 95 },
  { id: "huongdan", ten: "Người hướng dẫn", x: 665, y: 455, mau: "light-dark(#2f7f93,#6bb6c6)", lang: 0, them: `<g transform="translate(17 -26)"><rect x="-1.5" y="0" width="3" height="27" fill="var(--roadedge)"/><rect x="-9" y="-16" width="18" height="18" rx="4" fill="#fbf6ea"/><path d="M-3 -10 Q0 -14 3 -10 Q3 -7 0 -6 V-4 M0 -1.6 v.2" stroke="#14343c" stroke-width="2" fill="none" stroke-linecap="round"/></g>` },
  { id: "phantich", ten: "Người phân tích", x: 1030, y: 500, mau: "light-dark(#4a4f86,#9aa0dd)", lang: 0, them: `<g fill="none" stroke="#14343c" stroke-width="1.6"><circle cx="-4.5" cy="-45" r="4"/><circle cx="4.5" cy="-45" r="4"/><path d="M-.5 -45 h1"/></g><g transform="translate(13 -24) rotate(10)"><rect x="-7" y="-9" width="14" height="18" rx="2" fill="#fbf6ea"/><path d="M-4 -4 h8 M-4 0 h8 M-4 4 h5" stroke="#47636a" stroke-width="1.5"/></g>` },
  { id: "nvkn", ten: "NVKN", x: 900, y: 690, mau: "light-dark(#b8475a,#f08fa0)", lang: 100, them: `<path d="M-10 -36 Q0 -29 10 -36 L9 -31 Q0 -25 -9 -31Z" fill="#f4c542"/><path d="M4 -31 l3 13 l5 -2 l-3 -12Z" fill="#f4c542"/>` }];
const CAY = [[90, 250], [170, 470], [560, 150], [650, 210], [750, 120], [900, 190], [960, 130], [1390, 260], [1330, 480], [1420, 560], [80, 610], [150, 880], [560, 860], [620, 910], [930, 900], [985, 850], [1400, 880], [520, 420], [1010, 610]];
const HO = { x: 765, y: 780, a: 135, b: 58 };
const GIUA = [750, 540];

const vao = p => [p.x, p.y + 40];
const chan = (x, y) => x < 24 || x > RONG - 24 || y < 60 || y > CAO - 14
  || PHONG.some(p => Math.abs(x - p.x) < 92 && y > p.y - 70 && y < p.y + 12)
  || CAY.some(([a, b]) => Math.hypot(x - a, (y - b) * 1.6) < 20)
  || ((x - HO.x) / (HO.a + 12)) ** 2 + ((y - HO.y) / (HO.b + 10)) ** 2 < 1;

const hinhNguoi = (mau, non, them = "") => `<ellipse cy="1" rx="15" ry="5" fill="#0003"/><g class="than"><rect class="c1" x="-8" y="-12" width="6" height="13" rx="3" fill="var(--deep)"/><rect class="c2" x="2" y="-12" width="6" height="13" rx="3" fill="var(--deep)"/><path d="M-12 -9 Q-14 -36 0 -38 Q14 -36 12 -9Z" fill="${mau}"/><path d="M2 -38 Q14 -36 12 -9 H4Z" fill="#0002"/><circle cy="-46" r="11" fill="#f1cda8"/><g class="mat"><circle cx="-4" cy="-45" r="1.6" fill="#14343c"/><circle cx="4" cy="-45" r="1.6" fill="#14343c"/></g>${non ? `<path d="M-19 -49 L0 -67 L19 -49 Q0 -43 -19 -49Z" fill="#ecd9a8"/><path d="M0 -67 L19 -49 Q10 -46 4 -46Z" fill="#0002"/>` : `<path d="M-11 -47 Q-11 -60 0 -60 Q11 -60 11 -47 Q0 -54 -11 -47Z" fill="var(--deep)"/>`}${them}</g>`;
const chanDung = id => { const n = NGUOI.find(n => n.id === id); return `<svg class="mat-npc" viewBox="-24 -66 50 50" aria-hidden="true">${hinhNguoi(n.mau, false, n.them)}</svg>`; };
const tenCua = id => NGUOI.find(n => n.id === id).ten;

let raf = 0;
function dung() { cancelAnimationFrame(raf); raf = 0; }

// o = { cho: phần tử chứa, ghiChu: {h: chữ phụ}, viTri, luuViTri(x,y), vaoPhong(h), noiChuyen(id, hộp) }
function mo(o) {
  dung();
  const it = matchMedia("(prefers-reduced-motion:reduce)").matches;
  o.cho.innerHTML = `<div class="world" id="tg"><svg role="group" aria-label="Bản đồ đi dạo"><g id="the">
    <rect x="-900" y="-900" width="${RONG + 1800}" height="${CAO + 1800}" fill="var(--hill2)"/><rect width="${RONG}" height="${CAO}" rx="60" fill="var(--hill1)"/>
    <path d="M0 620 Q300 520 620 610 T1200 560 T1500 640 V900 Q1500 960 1440 960 H60 Q0 960 0 900Z" fill="var(--hill2)" opacity=".55"/>
    ${["var(--roadedge)|52", "var(--road)|44"].map(c => { const [m, w] = c.split("|"); return PHONG.map(p => { const [a, b] = vao(p); return `<path d="M${a} ${b} Q${(a + GIUA[0]) / 2} ${b + (GIUA[1] > b ? 60 : -40)} ${GIUA[0]} ${GIUA[1]}" fill="none" stroke="${m}" stroke-width="${w}" stroke-linecap="round"/>`; }).join("") + `<ellipse cx="${GIUA[0]}" cy="${GIUA[1]}" rx="${+w + 46}" ry="${+w + 18}" fill="${m}"/>`; }).join("")}
    <ellipse cx="${HO.x}" cy="${HO.y}" rx="${HO.a}" ry="${HO.b}" fill="light-dark(#7fb8c4,#2c6472)" stroke="var(--roadedge)" stroke-width="6"/><path d="M${HO.x - 70} ${HO.y - 12} h50 M${HO.x + 10} ${HO.y + 14} h64" stroke="#fff6" stroke-width="4" stroke-linecap="round"/>
    ${[[430, 520], [470, 545], [1040, 420], [1075, 440], [690, 330], [230, 560], [1290, 640], [860, 660], [640, 480]].map(([x, y]) => `<g transform="translate(${x} ${y})"><circle r="4" fill="var(--go)"/><circle cx="9" cy="5" r="3.4" fill="var(--panel)"/><circle cx="-8" cy="6" r="3.4" fill="var(--mid)"/></g>`).join("")}
    <g id="lop"></g><g id="dich" opacity="0"><ellipse rx="13" ry="6" fill="none" stroke="var(--go)" stroke-width="3"/></g></g></svg>
    <div class="bong" id="bong" hidden></div><div class="noi" id="noi" aria-live="polite"></div></div>`;
  const tg = o.cho.querySelector("#tg"), the = tg.querySelector("#the"), lop = tg.querySelector("#lop"), noi = tg.querySelector("#noi"), dichEl = tg.querySelector("#dich"), bong = tg.querySelector("#bong");
  const NS = "http://www.w3.org/2000/svg", tao = (html, y, the = "g") => { const g = document.createElementNS(NS, the); g.innerHTML = html; g._y = y; return g; };

  const tinh = [];
  for (const [x, y] of CAY) tinh.push(tao(`<g transform="translate(${x} ${y})"><ellipse cy="2" rx="22" ry="7" fill="#0002"/><rect x="-5" y="-14" width="10" height="16" fill="var(--roadedge)"/><path d="M0 -92 L30 -34 H-30Z" fill="var(--deep)"/><path d="M0 -66 L36 -10 H-36Z" fill="var(--deep)"/><path d="M0 -92 L30 -34 H12 L36 -10 H6Z" fill="#0002"/></g>`, y));
  for (const p of PHONG) { const a = tao(`<g transform="translate(${p.x} ${p.y - 60 * NHA}) scale(${NHA})"><ellipse cy="61" rx="60" ry="8" fill="#0002"/><rect x="-46" y="4" width="92" height="56" fill="var(--wall)"/><rect x="14" y="4" width="32" height="56" fill="#0001"/>${p.them}<path class="mai" d="M-58 6 L0 -40 L58 6Z" fill="${p.mai}"/><path d="M0 -40 L58 6 L14 6Z" fill="#0002"/><rect x="-11" y="26" width="22" height="34" rx="11" fill="#3b2a1c"/><circle cx="6" cy="45" r="1.8" fill="var(--road)"/><rect x="-36" y="20" width="16" height="16" fill="#7fb8c4"/><path d="M-28 20 v16 M-36 28 h16" stroke="var(--wall)" stroke-width="2"/></g>
      <g transform="translate(${p.x} ${p.y + (p.h === "phong-duong" ? -262 : -232)})"><rect class="sign" x="-98" width="196" height="52" rx="10"/><text y="22" text-anchor="middle">${p.t}</text><text class="phu" y="41" text-anchor="middle">${o.ghiChu[p.h] || ""}</text></g>`, p.y, "a");
    a.setAttribute("href", "#" + p.h); a.setAttribute("aria-label", `${p.t}: ${o.ghiChu[p.h] || ""}`); a.addEventListener("click", e => { e.preventDefault(); if (e.detail === 0) o.vaoPhong(p.h); }); a._phong = p; tinh.push(a); }
  tinh.sort((a, b) => a._y - b._y).forEach(e => lop.append(e));

  const dau = o.viTri && !chan(...o.viTri) ? o.viTri : [750, 560];
  const toi = { x: dau[0], y: dau[1], el: tao(hinhNguoi("var(--go)", true)), buoc: 0, h: 1 };
  const nguoi = NGUOI.map(n => ({ ...n, x0: n.x, buoc: 0, h: 1, nghi: 1, el: tao(`${hinhNguoi(n.mau, false, n.them)}<g class="cham" transform="translate(0 -98)" ${o.coTin?.(n.id) ? "" : "visibility=\"hidden\""}><circle r="11" fill="var(--go)"/><text y="6" text-anchor="middle" class="than-hoi">!</text></g><text class="ten" y="-74" text-anchor="middle">${n.ten}</text>`) }));
  nguoi.forEach(n => n.el.classList.add("npc"));
  const xep = m => { const sau = tinh.find(e => e._y > m.y) || null; if (m._sau !== sau || !m.el.parentNode) { m._sau = sau; lop.insertBefore(m.el, sau); } };
  const ve = (m, di) => { xep(m); m.el.setAttribute("transform", `translate(${m.x.toFixed(1)} ${m.y.toFixed(1)})`); const g = di ? Math.sin(m.buoc * 11) : 0; m.el.querySelector(".c1").setAttribute("transform", `rotate(${g * 26} -5 -12)`); m.el.querySelector(".c2").setAttribute("transform", `rotate(${-g * 26} 5 -12)`); m.el.querySelector(".than").setAttribute("transform", `translate(0 ${-Math.abs(g) * 2})`); m.el.querySelector(".mat").setAttribute("transform", `translate(${m.h * 3} 0)`); };

  // Điều khiển
  const phim = new Set(); let dich = null, ket = 0, gan = null, dangNoi = null, giu = false, k = 1, cx = 0, cy = 0;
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

  const lam = g => { dich = null; if (g.phong) { o.luuViTri(...vao(g.phong)); dung(); go(); o.vaoPhong(g.phong.h); } else { dangNoi = g.nguoi; noi.className = "noi mo"; noi.scrollTop = 0; bong.hidden = true; aiNoi = null; g.nguoi.el.querySelector(".cham").setAttribute("visibility", "hidden"); o.noiChuyen(g.nguoi.id, noi, g.nguoi.ten, dongNoi); } };
  const dongNoi = () => { dangNoi = null; moiGan(gan); };
  const moiGan = g => { noi.className = "noi"; noi.innerHTML = g ? `<button class="btn main">${g.phong ? "Vào " + (g.phong.h === "phong-duong" ? "phòng Đường đi" : g.phong.t) : "Nói chuyện với " + g.nguoi.ten.toLowerCase()}</button>` : `<span class="tag">${matchMedia("(pointer:coarse)").matches ? "Chạm hoặc giữ vào chỗ muốn tới" : "Phím mũi tên hoặc WASD để đi, hoặc bấm vào chỗ muốn tới"}</span>`; noi.querySelector("button")?.addEventListener("click", () => lam(g)); };
  moiGan(null);

  const thu = (m, dx, dy) => { let d = 0; if (!chan(m.x + dx, m.y)) { m.x += dx; d += Math.abs(dx); } if (!chan(m.x, m.y + dy)) { m.y += dy; d += Math.abs(dy); } return d; };
  let truoc = performance.now(), doi = -1, aiNoi = null, henNoi = 4, luotNoi = 0;
  const khung = t => {
    if (!tg.isConnected) { go(); return; }
    const dt = Math.min(.05, (t - truoc) / 1000); truoc = t;
    let dx = (phim.has("r") ? 1 : 0) - (phim.has("l") ? 1 : 0), dy = (phim.has("d") ? 1 : 0) - (phim.has("u") ? 1 : 0), xa = 1e9;
    if (!dx && !dy && dich) { const X = dich.nguoi ? dich.nguoi.x : dich.x, Y = dich.nguoi ? dich.nguoi.y + 20 : dich.y; dx = X - toi.x; dy = Y - toi.y; xa = Math.hypot(dx, dy); if (xa < (dich.nguoi ? 52 : 5)) { const g = dich; dx = dy = 0; if (!giu) dich = null; if (g.phong || g.nguoi) lam(g); } }
    if (!raf && doi >= 0) return;
    const l = Math.hypot(dx, dy); let di = false;
    if (l) { const s = Math.min(TOC * dt, xa), qua = thu(toi, dx / l * s, dy / l * s); di = qua > s * .2; if (Math.abs(dx / l) > .15) toi.h = dx > 0 ? 1 : -1; if (di) { toi.buoc += dt; ket = 0; } else if (dich && (ket += dt) > .35) { const g = dich; dich = null; ket = 0; if (g.phong || g.nguoi) return lam(g), g.nguoi && (raf = requestAnimationFrame(khung)); } }
    ve(toi, di);
    for (const n of nguoi) { let b = false; if (n.lang && !it && dangNoi !== n && Math.hypot(n.x - toi.x, n.y - toi.y) > 90) { if (n.nghi > 0) n.nghi -= dt; else { n.x += n.h * 45 * dt; n.buoc += dt * .6; b = true; if ((n.x - n.x0) * n.h > n.lang) { n.h *= -1; n.nghi = 2; } } } else if (Math.abs(toi.x - n.x) > 8) n.h = toi.x > n.x ? 1 : -1; ve(n, b); }
    const g = PHONG.filter(p => Math.hypot(toi.x - p.x, toi.y - p.y - 40) < 62).map(phong => ({ phong }))[0] || nguoi.filter(n => Math.hypot(toi.x - n.x, toi.y - n.y) < 78).sort((a, b) => Math.hypot(toi.x - a.x, toi.y - a.y) - Math.hypot(toi.x - b.x, toi.y - b.y)).map(nguoi => ({ nguoi }))[0] || null;
    if ((g?.phong || g?.nguoi) !== (gan?.phong || gan?.nguoi)) { gan = g; if (!dangNoi) moiGan(g); }
    if (dangNoi && Math.hypot(toi.x - dangNoi.x, toi.y - dangNoi.y) > 190) dongNoi();
    dichEl.setAttribute("opacity", dich && !dich.nguoi ? 1 : 0); if (dich && !dich.nguoi) dichEl.setAttribute("transform", `translate(${dich.x} ${dich.y})`);
    const W = tg.clientWidth, H = tg.clientHeight; k = W < 600 ? .74 : Math.max(.85, Math.min(1.05, W / 1120));
    const kep = (v, the, man) => the <= man ? (the - man) / 2 : Math.max(0, Math.min(the - man, v)); cx = kep(toi.x * k - W / 2, RONG * k, W); cy = kep((toi.y - 40) * k - H / 2, CAO * k, H);
    the.setAttribute("transform", `translate(${-cx.toFixed(1)} ${-cy.toFixed(1)}) scale(${k})`);
    // Bong bóng: thỉnh thoảng một người đang ở trong tầm nhìn nói một câu ngắn
    if (!dangNoi && (henNoi -= dt) <= 0) { if (aiNoi) { aiNoi = null; bong.hidden = true; henNoi = 9; } else { const ds = nguoi.filter(n => { const X = n.x * k - cx, Y = n.y * k - cy; return X > 70 && X < W - 70 && Y > 150 && Y < H - 60 && o.noiNho(n.id); }); if (ds.length) { aiNoi = ds[luotNoi++ % ds.length]; bong.textContent = o.noiNho(aiNoi.id); bong.hidden = false; henNoi = 6; } else henNoi = 2; } }
    if (aiNoi) { const nua = bong.offsetWidth / 2 + 8, X = aiNoi.x * k - cx; bong.style.transform = `translate(${Math.max(nua, Math.min(W - nua, X)).toFixed(1)}px,${((aiNoi.y - (aiNoi.el.querySelector(".cham").getAttribute("visibility") === "hidden" ? 96 : 116)) * k - cy).toFixed(1)}px) translate(-50%,-100%)`; }
    if (di !== (doi === 1)) { doi = di ? 1 : 0; if (!di) o.luuViTri(toi.x, toi.y); }
    raf = requestAnimationFrame(khung);
  };
  doi = 0; raf = requestAnimationFrame(khung);
  if (o.chaoBoi) lam({ nguoi: nguoi.find(n => n.id === o.chaoBoi) });
}
return { mo, dung, chanDung, tenCua };
})();
