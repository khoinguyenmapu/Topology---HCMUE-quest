// LUẬT CHƠI. Không chứa nội dung toán: mọi nội dung nằm trong thư mục data/.
{
const $ = s => document.querySelector(s), app = $("#app");
const NGAY = 864e5, KEY = "topo-quest.v1";
const store = (() => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch { return {}; } })();
store.duong ||= {}; store.viet ||= {};
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(store)); } catch {} };
// Xếp đường theo thứ tự cụm trong TQ.cum, để "đường nên đi tiếp" đi hết cụm này rồi tới cụm khác
const thuTu = id => TQ.cum.findIndex(c => c.id === id);
TQ.duong.sort((a, b) => thuTu(a.cum) - thuTu(b.cum));
const D = id => TQ.duong.find(x => x.id === id), V = id => TQ.viet.find(x => x.id === id);

// Chữ thường + $công thức$ + **đậm** + đoạn cách nhau bằng dòng trống
const esc = s => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const tex = s => { try { return `<span class="m${s.length > 60 ? " dai" : ""}">${katex.renderToString(s, { throwOnError: false })}</span>`; } catch { return `<code>${esc(s)}</code>`; } };
const md = s => s.split(/(\$[^$]+\$[,.;:)?!]?)/).map(p => { const k = p.lastIndexOf("$"); if (p[0] !== "$" || k < 2) return esc(p); const t = tex(p.slice(1, k)), d = p.slice(k + 1); return "\u0001" + (d && k < 30 ? `<span class="nb">${t}${d}</span>` : t + d) + "\u0001"; }).join("").replace(/\*\*([\s\S]+?)\*\*/g, "<b>$1</b>").replace(/\u0001/g, "");
const para = s => s.split(/\n\s*\n/).map(p => `<p>${md(p)}</p>`).join("");
const vn = n => (Math.round(n * 100) / 100).toString().replace(".", ",");
const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

// Trạng thái một đường: 0 chưa đi, 1 đã đi, 2 nhớ hết trong sương mù và chưa tới hạn ôn
const tt = id => { const s = store.duong[id]; return !s ? 0 : s.box > 0 && s.han > Date.now() ? 2 : 1; };
const nhan = id => { const s = store.duong[id]; if (!s) return "Chưa đi"; if (!s.box) return "Đã đi, chưa nhớ hết"; return s.han > Date.now() ? "Đang nhớ" : "Tới hạn ôn lại"; };
const goto = h => { if (location.hash === "#" + h) route(); else location.hash = h; };

/* ---------- Bản đồ: đi dạo tự do (thegioi.js) ---------- */
const cay = a => a.map(([x, y]) => `<g transform="translate(${x} ${y})"><path d="M0 -44 L20 0 H-20Z" fill="var(--deep)" opacity=".75"/><path d="M0 -44 L20 0 H4Z" fill="#0002"/><rect x="-3" y="0" width="6" height="10" fill="var(--roadedge)"/></g>`).join("");
const nguoi = (x, y) => `<g transform="translate(${x} ${y})" pointer-events="none"><path d="M-9 0 Q-11 -22 0 -24 Q11 -22 9 0Z" fill="var(--go)"/><circle cy="-32" r="10" fill="var(--wall)"/><path d="M-13 -35 Q0 -52 13 -35Z" fill="var(--deep)"/></g>`;
const dat = p => `<path d="${p}" fill="none" stroke="var(--roadedge)" stroke-width="32" stroke-linecap="round"/><path d="${p}" fill="none" stroke="var(--road)" stroke-width="26" stroke-linecap="round"/>`;
const doi = `<path d="M0 170 Q180 60 380 150 T760 110 T1000 160 V500 H0Z" fill="var(--hill2)" opacity=".55"/><path d="M0 300 Q240 200 480 270 T1000 250 V500 H0Z" fill="var(--hill2)" opacity=".8"/>`;
const keTiep = () => TQ.duong.find(d => tt(d.id) < 2) || TQ.duong[0];
const nutTiep = () => { const d = keTiep(); return `<a class="btn main" href="#${tt(d.id) ? "suong" : "duong"}-${d.id}">Đi tiếp: ${d.ten}</a>`; };
function banDo() {
  const nho = TQ.duong.filter(d => tt(d.id) === 2).length, daViet = TQ.viet.filter(v => store.viet[v.id]).length;
  app.innerHTML = `<h1 class="nho">Đi dạo một vòng</h1><div id="cho"></div>`;
  TQ.theGioi.mo({ cho: $("#cho"), viTri: store.daChao ? store.viTri : null,
    ghiChu: { "phong-duong": `Đang nhớ ${nho}/${TQ.duong.length} đường`, "phong-viet": `Đã viết ${daViet}/${TQ.viet.length} câu`, "thu-vien": `${TQ.thuvien.length} mục, ${TQ.baiTap.length} bài tập`, "bao-tang": `${TQ.baotang.length} phản ví dụ` },
    luuViTri: (x, y) => { store.viTri = [Math.round(x), Math.round(y)]; save(); }, vaoPhong: goto, noiChuyen, noiNho, coTin: id => id === "phantich" && store.tinPT, chaoBoi: store.daChao ? null : "huongdan" });
}
/* ---------- Nhân vật (lời thoại ở data/loinhan.js) ---------- */
const the = (id, html) => `<aside class="the">${TQ.theGioi.chanDung(id)}<div><b>${TQ.theGioi.tenCua(id)}</b>${html}</div></aside>`;
const chon = a => { const ds = a.filter(x => x !== chon.cu); return chon.cu = (ds.length ? ds : a)[Math.floor(Math.random() * (ds.length || a.length))]; };
const soLieu = () => ({ di: TQ.duong.filter(d => store.duong[d.id]).length, nho: TQ.duong.filter(d => tt(d.id) === 2).length, viet: Object.values(store.viet).reduce((a, x) => a + x.length, 0) });
const khuya = () => { const h = new Date().getHours(); return h >= 23 || h < 5; };
const dongVien = (loai, n = 0) => chon(TQ.nvkn[loai]).replace("{n}", n).replace("{tong}", TQ.duong.length);

// Người phân tích: đọc 6 lượt viết gần nhất có lưu chi tiết từng ý
function phanTich() {
  const luot = TQ.viet.flatMap(v => (store.viet[v.id] || []).map((x, i, a) => ({ v, x, truoc: a[i - 1] }))).filter(l => l.x.ch).sort((p, q) => q.x.luc - p.x.luc).slice(0, 6);
  const dem = {}, ra = [];
  for (const { v, x } of luot) v.barem.forEach((b, i) => { const m = +x.ch[i]; if (m < 1) { const d = dem[b.nhom] ||= { n: 0, cau: new Set() }; d.n++; d.cau.add(v.nguon); } });
  const xep = Object.entries(dem).sort((p, q) => q[1].n - p[1].n);
  if (xep.length) { const [k, d] = xep[0], L = TQ.nhomLoi[k]; ra.push({ k, html: `<p><strong>${d.n > 1 ? `Bạn mất điểm vì ${L.ten} ${d.n} lần trong ${luot.length} lượt gần đây.` : `Lỗi gần đây: ${L.ten}.`}</strong> ${md(L.nhac)}</p>${L.mau ? `<p class="mau">Viết như thế này: ${md(L.mau)}</p>` : ""}` }); }
  const gio = luot.filter(l => l.x.gio).slice(0, 3), tre = gio.filter(l => l.x.giay > phut(l.v) * 60);
  if (tre.length >= 2) ra.push({ html: `<p><strong>${tre.length} trong ${gio.length} lượt tính giờ gần nhất bị quá giờ.</strong> Phác các trạm ra nháp trước khi viết. Kẹt quá 3 phút ở một ý thì chừa chỗ trống, viết ý sau rồi quay lại.</p>` });
  const gy = luot.slice(0, 3).filter(l => l.x.goiy).length; if (gy >= 2) ra.push({ html: `<p><strong>Bạn hay xin gợi ý.</strong> Lần tới, trước khi bấm gợi ý, viết ra giấy định nghĩa của điều phải chứng minh đã.</p>` });
  const len = luot.find(l => l.truoc && l.x.diem > l.truoc.diem); if (len) ra.push({ html: `<p><strong>Có tiến bộ:</strong> ${len.v.nguon} từ ${vn(len.truoc.diem)} lên ${vn(len.x.diem)} điểm.</p>` });
  const lai = TQ.viet.find(v => { const x = store.viet[v.id]?.at(-1); return x && x.diem < tong(v); });
  return { ra, lai, luot: luot.length };
}
const nhacNhom = ks => [...new Set(ks)].slice(0, 2).map(k => `<p><strong>${TQ.nhomLoi[k].ten[0].toUpperCase() + TQ.nhomLoi[k].ten.slice(1)}.</strong> ${md(TQ.nhomLoi[k].nhac)}</p>`).join("");

// Câu ngắn trong bong bóng khi đi ngang qua. Trả về "" nếu người đó không tự nói.
function noiNho(id) {
  if (id === "nvkn") return khuya() && Math.random() < .5 ? chon(TQ.nvkn.khuya) : chon(TQ.nvkn.chung);
  if (id === "phantich") { const p = phanTich().ra[0]; return store.tinPT ? "Tôi vừa xem bài bạn viết. Lại đây một chút." : p?.k ? `Viết bài nhớ để ý: ${TQ.nhomLoi[p.k].ten}.` : "Viết thử một câu đi, tôi xem giúp."; }
  return "";
}
let cauTruoc = null;
function noiChuyen(id, hop, ten, dong, buoc = 0) {
  const dau = `<div class="ai">${TQ.theGioi.chanDung(id)}<b>${ten}</b></div>`, thoi = t => `<button class="btn" id="thoi">${t}</button>`;
  if (id === "dan") hop.innerHTML = `${dau}<p>${TQ.duong.some(d => tt(d.id) < 2) ? "Bạn cứ đi dạo thoải mái. Khi nào muốn học thì đường này đang chờ:" : "Bạn đang nhớ hết các đường. Thử sang Phòng viết xem sao."}</p><div class="row">${nutTiep()}${thoi("Để sau")}</div>`;
  else if (id === "huongdan") {
    const moi = !store.daChao, H = TQ.huongDan, h = H[buoc]; store.daChao = 1; save();
    hop.innerHTML = `${dau}${moi ? "<p>Chào bạn! Để tôi chỉ cách dùng trang này.</p>" : ""}<h3>${h.t}</h3><p>${md(h.nd)}</p><div class="row">${buoc < H.length - 1 ? `<button class="btn main" id="sau">Tiếp: ${H[buoc + 1].t}</button>` : ""}${buoc ? `<button class="btn" id="truoc">Quay lại</button>` : ""}${thoi(buoc < H.length - 1 ? "Để tôi tự khám phá" : "Tôi hiểu rồi")}</div><details class="bo"><summary>Hỏi thẳng một mục</summary><div class="row">${H.map((x, i) => `<button class="btn" data-m="${i}" ${i === buoc ? "disabled" : ""}>${x.t}</button>`).join("")}</div></details>`;
    const toi = i => { noiChuyen(id, hop, ten, dong, i); hop.scrollTop = 0; }; $("#sau")?.addEventListener("click", () => toi(buoc + 1)); $("#truoc")?.addEventListener("click", () => toi(buoc - 1)); hop.querySelectorAll("[data-m]").forEach(b => b.onclick = () => toi(+b.dataset.m));
  } else if (id === "phantich") {
    delete store.tinPT; save(); const p = phanTich();
    hop.innerHTML = `${dau}${p.ra.length ? p.ra.map(x => x.html).join("") : p.luot ? "<p>Các lượt viết gần đây của bạn đủ ý. Thử một câu khó hơn, hoặc viết lại câu cũ có tính giờ.</p>" : "<p>Tôi chưa có bài nào của bạn để phân tích. Viết và tự chấm một câu trong Phòng viết, tôi sẽ chỉ ra lỗi bạn hay gặp. Trong lúc chờ:</p>"}<p id="meo">${md(chon(TQ.meoViet))}</p><div class="row"><a class="btn main" href="#${p.lai ? "viet-" + p.lai.id : "phong-viet"}">${p.lai ? "Viết lại: " + p.lai.nguon : "Vào Phòng viết"}</a><button class="btn" id="khac">Lời khuyên khác</button>${thoi("Đi tiếp")}</div>`;
    $("#khac").onclick = () => $("#meo").innerHTML = md(chon(TQ.meoViet));
  } else if (id === "nvkn") {
    const s = soLieu(), ke = [s.di && `đi ${s.di}/${TQ.duong.length} đường`, s.nho && `đang nhớ ${s.nho} đường`, s.viet && `viết ${s.viet} lượt`].filter(Boolean);
    hop.innerHTML = `${dau}<p id="cau">${khuya() ? chon(TQ.nvkn.khuya) : chon(TQ.nvkn.chung)}</p><p class="tag">${ke.length ? `Tới giờ bạn đã ${ke.join(", ")}.` : "Con đường nào cũng bắt đầu từ trạm 1."}</p><div class="row"><button class="btn main" id="khac">Nói thêm một câu</button>${thoi("Đi tiếp")}</div>`;
    $("#khac").onclick = () => $("#cau").textContent = chon(TQ.nvkn.chung);
  } else {
    const ds = TQ.duong.flatMap(d => d.bo.map(b => ({ d, b }))).filter(x => x.b !== cauTruoc), { d, b } = ds[Math.floor(Math.random() * ds.length)]; cauTruoc = b;
    hop.innerHTML = `${dau}<p class="tag">${d.ten}</p><p>${md(d.phat)}</p><p>${md(b.hoi)}</p><div id="tl" hidden><p>${md(b.dap)}</p></div><div class="row"><button class="btn main" id="xem">Lật câu trả lời</button><button class="btn" id="khac">Hỏi câu khác</button>${thoi("Đi tiếp")}</div>`;
    $("#xem").onclick = e => { $("#tl").hidden = false; e.currentTarget.remove(); }; $("#khac").onclick = () => noiChuyen(id, hop, ten, dong);
  }
  $("#thoi").onclick = dong;
}

/* ---------- Phòng Đường đi: chứa mọi con đường ---------- */
// Con đường được sinh theo số trạm: mỗi hàng 4 trạm, uốn qua lại
function hinhDuong(ds) {
  const P = ds.map((_, i) => { const h = Math.floor(i / 4), c = i % 4; return [130 + (h % 2 ? 3 - c : c) * 245, 105 + h * 165 + (c % 2 ? -30 : 26)]; }), H = 105 + Math.floor((ds.length - 1) / 4) * 165 + 95;
  let p = `M20 ${P[0][1] + 30} Q70 ${P[0][1] + 24} ${P[0]}`;
  P.slice(1).forEach(([x, y], i) => { const [u, v] = P[i]; if ((i + 1) % 4) p += ` C${(u + x) / 2} ${v} ${(u + x) / 2} ${y} ${x} ${y}`; else { const k = u > 500 ? 120 : -120; p += ` C${u + k} ${v} ${x + k} ${y} ${x} ${y}`; } });
  const next = keTiep(), ni = ds.indexOf(next), C = [[505, 60], [945, 55], [50, 60], ...Array.from({ length: Math.ceil(ds.length / 4) }, (_, h) => h % 2 ? [[500, 180 + h * 165], [255, 185 + h * 165]] : [[255, 190 + h * 165], [745, 195 + h * 165]]).flat()].filter(([x, y]) => y < H && P.every(q => Math.hypot(q[0] - x, q[1] - y + 20) > 62));
  return `<div class="map"><svg viewBox="0 0 1000 ${H}" role="group" aria-label="Các con đường trong cụm"><path d="M0 90 Q240 10 480 90 T1000 60 V${H} H0Z" fill="var(--hill2)" opacity=".55"/><path d="M0 ${H * .6} Q240 ${H * .42} 480 ${H * .58} T1000 ${H * .52} V${H} H0Z" fill="var(--hill2)" opacity=".8"/>${cay(C)}${dat(p)}
    ${ds.map((d, i) => `<a href="#duong-${d.id}" aria-label="Trạm ${i + 1}: ${d.ten}. ${nhan(d.id)}"><circle class="stop s${tt(d.id)}" cx="${P[i][0]}" cy="${P[i][1]}" r="21"/><text class="num" x="${P[i][0]}" y="${P[i][1] + 6}">${i + 1}</text></a>`).join("")}${ni >= 0 ? nguoi(P[ni][0], P[ni][1] - 24) : ""}
  </svg></div>`;
}
function phongDuong(chon) {
  const co = TQ.cum.map(c => ({ ...c, ds: TQ.duong.filter(d => d.cum === c.id) })).filter(c => c.ds.length), c = co.find(x => x.id === chon) || co.find(x => x.id === keTiep().cum) || co[0], nho = ds => ds.filter(d => tt(d.id) === 2).length;
  app.innerHTML = `<h1>Phòng Đường đi</h1>
  <p class="lead">Mỗi trạm là một định nghĩa, định lí, ví dụ hoặc bài tập trong giáo trình. Đi lần đầu có biển chỉ đường, lần sau tự nhớ trong sương mù.</p>
  <div class="row gap">${nutTiep()}</div>
  <nav class="loc" aria-label="Chọn cụm">${co.map(x => `<a href="#cum-${x.id}" ${x === c ? 'aria-current="true"' : ""}><b>${x.ten}</b><span>${nho(x.ds)}/${x.ds.length}</span></a>`).join("")}</nav>
  <section class="cum"><h2>${c.ten}</h2><p class="tag">Đang nhớ ${nho(c.ds)}/${c.ds.length} đường</p>${hinhDuong(c.ds)}
  <ul class="list">${c.ds.map((d, i) => `<li><div><h3>${i + 1}. ${d.ten}</h3><span class="tag">${viTri(d)}</span> · <span class="stat s${tt(d.id)}">${nhan(d.id)}</span></div><div class="row"><a class="btn" href="#duong-${d.id}">Có biển chỉ đường</a><a class="btn" href="#suong-${d.id}">Sương mù</a></div></li>`).join("")}</ul></section>`;
}

/* ---------- Đường đi ---------- */
const viTri = d => /^\d/.test(d.trang) ? `${d.so || d.loai}, trang ${d.trang}` : `${d.so} (${d.trang})`;
const chuaDuyet = x => x.duyet ? "" : `<span class="nhap">Bản thảo, chưa duyệt</span>`;
const dau = d => `<p class="tag">${viTri(d)}${/^\d/.test(d.trang) ? " giáo trình" : ""} ${chuaDuyet(d)}</p><h1>${d.ten}</h1><div class="phat">${md(d.phat)}</div>`;
const boGiaThiet = d => `<div class="gap"><h2>Bỏ giả thiết, đổi chiều</h2>${d.bo.map(b => `<details class="bo"><summary>${md(b.hoi)}</summary><div>${md(b.dap)}${b.pv ? ` <a href="#vat-${b.pv}">Xem trong Bảo tàng</a>` : ""}</div></details>`).join("")}</div>`;
const sangViet = id => { const v = TQ.viet.filter(v => v.barem.some(b => b.tram && b.tram.startsWith(id + "/"))); return v.length ? `<div class="gap"><h2>Câu viết dùng đường này</h2><ul class="list">${v.map(x => `<li><b>${x.nguon}</b><a class="btn" href="#viet-${x.id}">Vào viết</a></li>`).join("")}</ul></div>` : ""; };

// Đường kế bên trong cùng cụm, và lối về cụm
const tiepSau = id => { const d = D(id), ds = TQ.duong.filter(x => x.cum === d.cum), n = ds[ds.indexOf(d) + 1]; return `${n ? `<a class="btn" href="#duong-${n.id}">Đường kế tiếp: ${n.ten}</a>` : ""}<a class="btn" href="#cum-${d.cum}">Về cụm này</a>`; };

function duong(id) {
  const d = D(id); let i = 0, saiLan = 0, thieuLan = 0; const huong = {};
  const opts = d.tram.map(t => shuffle([{ t: t.dung, ok: 1 }, ...t.sai])), daChon = d.tram.map(() => new Set());
  const ve = focus => {
    const xong = i >= d.tram.length;
    app.innerHTML = dau(d) + `<ol class="road">${d.tram.map((t, k) => k < i ? `<li class="done" data-n="${k + 1}"><div class="step">${md(t.dung)}</div>${huong[k] ? `<div class="why alt"><b>Bạn đi hướng khác</b>${md(huong[k].t)}</div>` : ""}</li>`
      : k > i ? `<li class="fog" data-n="${k + 1}"><div class="step">Chưa tới</div></li>`
      : `<li class="now" data-n="${k + 1}"><div class="q">${md(t.hoi)}</div><div class="opts">${opts[k].map((o, j) => { const c = daChon[k].has(j), kieu = o.kieu || "sai", lop = { sai: "bad", khac: "alt" }[kieu] || "far"; return `<div><button class="opt ${c ? lop : ""}" style="width:100%" data-j="${j}" ${c ? "disabled" : ""}>${md(o.t)}</button>${c ? `<div class="why ${lop}"><b>${TQ.kieu[kieu]}</b>${md(o.vi)}${o.pv ? ` <a href="#vat-${o.pv}">Xem trong Bảo tàng</a>` : ""}${kieu === "khac" ? `<div class="row"><button class="btn main qua" data-j="${j}">Đi tiếp theo hướng này</button></div>` : ""}</div>` : ""}</div>`; }).join("")}</div></li>`).join("")}</ol>`
      + (xong ? `<h2>${saiLan ? `Tới nơi, rẽ nhầm ${saiLan} lần.` : "Tới nơi, không rẽ nhầm lần nào."}</h2>${thieuLan ? `<p>Có ${thieuLan} lần bạn chọn ý chưa đủ để chứng minh (còn thiếu lí do, chưa phải bước này hoặc vòng tròn). Khi viết bài, nhớ thêm đúng phần đó.</p>` : ""}${the("nvkn", `<p>${dongVien("xongDuong", soLieu().di)}</p>`)}<div class="row gap"><a class="btn main" href="#suong-${id}">Đi lại trong sương mù</a>${tiepSau(id)}</div>` + boGiaThiet(d) + sangViet(id) : "");
    const qua = () => { i++; if (i >= d.tram.length) { store.duong[id] ||= { box: 0, han: 0 }; save(); } ve(true); };
    app.querySelectorAll(".opt").forEach(b => b.onclick = () => {
      const o = opts[i][+b.dataset.j];
      if (o.ok) return qua();
      daChon[i].add(+b.dataset.j);
      if (!o.kieu || o.kieu === "sai") saiLan++; else if (o.kieu !== "khac") thieuLan++;
      ve(true);
    });
    app.querySelectorAll(".qua").forEach(b => b.onclick = () => { huong[i] = opts[i][+b.dataset.j]; qua(); });
    if (focus) (app.querySelector(".now") || app.querySelector("h2"))?.scrollIntoView({ block: "nearest" });
  };
  ve();
}

function suong(id) {
  const d = D(id); let i = 0, mo = false; const kq = [];
  const ve = () => {
    const xong = i >= d.tram.length;
    app.innerHTML = dau(d) + `<ol class="road">${d.tram.map((t, k) => k < i ? `<li class="${kq[k] ? "done" : ""}" data-n="${k + 1}"><div class="step">${md(t.nhan)}${kq[k] ? "" : ' <span class="stat s1">Quên</span>'}</div></li>`
      : k > i ? "" : `<li class="now" data-n="${k + 1}">${mo ? `<div class="step">${md(t.dung)}</div><div class="row gap"><button class="btn main" data-k="1">Tôi nhớ đúng</button><button class="btn" data-k="0">Tôi quên</button></div>`
        : `<div class="q">Trạm ${k + 1} trên ${d.tram.length} là gì? Nói thầm trong đầu rồi lật.</div><div class="row gap"><button class="btn main" id="lat">Lật trạm</button></div>`}</li>`).join("")}</ol>`
      + (xong ? ketThuc() : "");
    $("#lat")?.addEventListener("click", () => { mo = true; ve(); app.querySelector("[data-k]").focus({ preventScroll: true }); });
    app.querySelectorAll("[data-k]").forEach(b => b.onclick = () => { kq.push(+b.dataset.k); mo = false; i++; if (i >= d.tram.length) luu(); ve(); $("#lat")?.focus({ preventScroll: true }); });
  };
  const luu = () => { const s = store.duong[id] ||= { box: 0, han: 0 }; if (kq.every(Boolean)) { s.box = Math.min(s.box + 1, 4); s.han = Date.now() + [0, 1, 2, 4, 7][s.box] * NGAY; } else { s.box = 0; s.han = 0; } save(); };
  const ketThuc = () => { const q = kq.filter(x => !x).length, s = store.duong[id], n = [0, 1, 2, 4, 7][s.box]; return `<h2>${q ? `Quên ${q} trạm. Đường này được đưa lên đầu lượt ôn sau.` : `Nhớ đủ. Hẹn ôn lại sau ${n} ngày.`}</h2>${the("nvkn", `<p>${dongVien(q ? "quen" : "nho", soLieu().nho)}</p>`)}<div class="row gap">${q ? `<a class="btn main" href="#duong-${id}">Đi lại có biển chỉ đường</a>` : ""}${tiepSau(id)}</div>` + boGiaThiet(d) + sangViet(id); };
  ve();
}

/* ---------- Phòng viết ---------- */
const tong = v => v.barem.reduce((a, b) => a + b.diem, 0), phut = v => Math.round(tong(v) * TQ.phutMoiDiem[v.muc]);
// Các đề có dùng câu này, đọc từ nguon và ghichu, ví dụ "Kỳ 1 19–20"
const deCua = v => [...new Set([...`${v.kho === "de" ? v.nguon : ""} ${v.ghichu || ""}`.matchAll(/kỳ (\d) (\d\d–\d\d)/gi)].map(m => `Kỳ ${m[1]} ${m[2]}`))];
const locViet = { theo: "" }, KHO = { de: "Đề thi thật", gt: "Bài tập giáo trình", bienthe: "Biến thể" };
function phongViet() {
  const de = [...new Set(TQ.viet.flatMap(deCua))].sort((a, b) => a.slice(5) < b.slice(5) ? 1 : a.slice(5) > b.slice(5) ? -1 : b[3] - a[3]), lan = v => store.viet[v.id]?.at(-1);
  app.innerHTML = `<h1>Phòng viết</h1><p class="lead">Viết lời giải ra giấy như đi thi, rồi làm giám khảo của chính mình. Hết giờ không thua: gạch một vạch ngang rồi viết tiếp.</p><p class="tag gap">Kí hiệu viết thống nhất theo Munkres. Chỗ nào sửa so với đề gốc đều có ghi chú trong câu. <a href="#thu-vien-kihieu">Xem bảng kí hiệu</a></p>
  <div class="find mot"><select id="lv" aria-label="Lọc câu viết"><option value="">Tất cả ${TQ.viet.length} câu</option><option value="chua">Chưa viết</option><option value="sua">Đã viết, chưa đủ điểm</option><optgroup label="Theo nguồn">${Object.entries(KHO).map(([k, t]) => `<option value="k:${k}">${t} (${TQ.viet.filter(v => v.kho === k).length})</option>`).join("")}</optgroup><optgroup label="Theo cụm">${TQ.cum.map(c => [c, TQ.viet.filter(v => v.cum === c.id).length]).filter(x => x[1]).map(([c, n]) => `<option value="c:${c.id}">${c.ten} (${n})</option>`).join("")}</optgroup><optgroup label="Theo đề">${de.map(d => `<option value="d:${d}">Đề ${d.toLowerCase()}${d === "Kỳ 3 18–19" ? ", hè" : ""} (${TQ.viet.filter(v => deCua(v).includes(d)).length})</option>`).join("")}</optgroup><optgroup label="Theo độ khó">${Object.keys(TQ.phutMoiDiem).map(m => `<option value="m:${m}">${m} (${TQ.viet.filter(v => v.muc === m).length})</option>`).join("")}</optgroup></select></div><div id="dsv"></div>`;
  const ve = () => {
    const [k, g] = locViet.theo.split(":"), a = TQ.viet.filter(v => !k || (k === "chua" ? !lan(v) : k === "sua" ? lan(v) && lan(v).diem < tong(v) : k === "c" ? v.cum === g : k === "k" ? v.kho === g : k === "d" ? deCua(v).includes(g) : v.muc === g));
    const nhom = (kho, t) => { const ds = a.filter(v => v.kho === kho); return ds.length ? `<h2 class="gap">${t}</h2><ul class="list">${ds.map(v => { const s = lan(v); return `<li><div><h3>${v.nguon}</h3><span class="tag">${v.loai}, ${v.muc.toLowerCase()}, ${vn(tong(v))} điểm, ${phut(v)} phút</span>${s ? ` · <span class="stat ${s.diem >= tong(v) ? "s2" : "s1"}">Lần gần nhất ${vn(s.diem)}/${vn(tong(v))}</span>` : ""}${v.ghichu && k === "d" ? `<br><span class="tag">${v.ghichu}</span>` : ""}</div><a class="btn" href="#viet-${v.id}">Mở đề</a></li>`; }).join("")}</ul>` : ""; };
    $("#dsv").innerHTML = Object.entries(KHO).map(([k, t]) => nhom(k, t)).join("") || `<p class="lead gap">${k === "chua" ? "Bạn đã viết hết các câu." : "Chưa có câu nào ở mục này."}</p>`;
  };
  $("#lv").value = locViet.theo; $("#lv").onchange = e => { locViet.theo = e.target.value; ve(); }; ve();
}
let nhip;
function viet(id) {
  const v = V(id), T = phut(v) * 60; let phien = store.phien?.id === id ? store.phien : null;
  const deBai = `<p class="tag">${v.nguon}, ${vn(tong(v))} điểm${v.ghichu ? ". " + v.ghichu : ""} ${chuaDuyet(v)}</p>`;
  // Nhắc lỗi của lần trước ở chính câu này; chưa viết câu này thì nhắc lỗi hay gặp nhất
  const nhacTruoc = () => { const x = store.viet[id]?.at(-1), sai = x?.ch ? v.barem.filter((b, i) => +x.ch[i] < 1).map(b => b.nhom) : [], p = phanTich().ra.find(r => r.k);
    return sai.length ? the("phantich", `<p>Lần trước ở câu này bạn mất điểm vì:</p>${nhacNhom(sai)}`) : !x && p ? the("phantich", `<p>Trước khi viết, nhớ lỗi bạn hay gặp nhất:</p>${nhacNhom([p.k])}`) : ""; };
  const truoc = () => { app.innerHTML = `${deBai}<h1>Đọc đề, phác đường đi</h1><div class="sheet">${para(v.de)}</div>${nhacTruoc()}<p class="lead">Dành khoảng 1 phút ghi các trạm chính ra nháp, rồi bắt đầu viết.</p><div class="row gap"><button class="btn main" id="g">Viết, tính giờ ${phut(v)} phút</button><button class="btn" id="l">Luyện, không tính giờ</button></div>`;
    $("#g").onclick = () => bd(true); $("#l").onclick = () => bd(false); };
  const bd = gio => { phien = store.phien = { id, gio, t0: Date.now(), goiy: 0 }; save(); dangViet(); };
  const dangViet = () => {
    app.innerHTML = `${deBai}${phien.gio ? `<div class="clock" id="ck" role="timer"></div><div class="bar"><i id="br"></i></div><p class="lead" id="nx"></p>` : `<h1>Cứ viết thong thả</h1>`}<div class="sheet">${para(v.de)}</div><div id="gy"></div><div class="row gap"><button class="btn main" id="x">Viết xong, chấm bài</button><button class="btn" id="h">Xin gợi ý</button><button class="btn" id="b">Bỏ lượt này</button></div>`;
    const gy = () => { $("#gy").innerHTML = v.goiy.slice(0, phien.goiy).map(g => `<div class="why far"><b>Gợi ý</b>${md(g)}</div>`).join(""); $("#h").hidden = phien.goiy >= v.goiy.length; }; gy();
    $("#h").onclick = () => { phien.goiy++; save(); gy(); };
    $("#b").onclick = () => { clearInterval(nhip); delete store.phien; save(); goto("phong-viet"); };
    $("#x").onclick = () => { clearInterval(nhip); phien.t1 = Date.now(); save(); cham(); };
    if (phien.gio) { const tick = () => { const s = Math.floor((Date.now() - phien.t0) / 1000), c = T - s, a = Math.abs(c); if (!$("#ck")) return clearInterval(nhip);
      $("#ck").textContent = (c < 0 ? "+" : "") + Math.floor(a / 60) + ":" + String(a % 60).padStart(2, "0"); $("#ck").classList.toggle("late", c < 0); $("#br").style.width = Math.min(100, s / T * 100) + "%";
      const m = c < 0 ? "Quá giờ. Gạch một vạch ngang trên giấy rồi viết tiếp." : "Màn hình chỉ có đề và giờ. Viết ra giấy."; if ($("#nx").textContent !== m) $("#nx").textContent = m; }; tick(); nhip = setInterval(tick, 500); }
  };
  const cham = () => {
    const tre = phien.gio && phien.t1 - phien.t0 > T * 1000, ch = phien.ch ||= {}, ve = phien.ve ||= {};
    app.innerHTML = `${deBai}<h1>Chấm bài của bạn</h1><p class="lead">Nhìn vào giấy và trả lời từng câu. Lời giải mẫu mở sau khi chấm xong.${tre ? " Ý nào nằm dưới vạch ngang thì đánh dấu “viết sau giờ”." : ""}</p><div class="sheet">${v.barem.map((b, i) => `<fieldset class="mark"><legend>${md(b.hoi)} <span class="tag">(${vn(b.diem)})</span></legend><div class="row">${[["1", "Đủ"], ["0.5", "Chưa chặt"], ["0", "Thiếu"]].map(([x, t]) => `<label class="pick"><input type="radio" id="c${i}-${x.replace(".", "")}" name="c${i}" value="${x}" ${ch[i] === x ? "checked" : ""}><span>${t}</span></label>`).join("")}${tre ? `<label class="pick"><input type="checkbox" id="v${i}" ${ve[i] ? "checked" : ""}><span>Viết sau giờ</span></label>` : ""}</div></fieldset>`).join("")}</div><div class="row gap"><button class="btn main" id="k">Xem kết quả</button><span class="tag" id="con" role="status"></span></div>`;
    const dem = () => { const c = v.barem.length - Object.keys(ch).length; $("#k").disabled = c > 0; $("#k").style.opacity = c ? .5 : 1; $("#con").textContent = c ? `Còn ${c} ý chưa chấm` : ""; }; dem();
    app.querySelectorAll("input").forEach(e => e.onchange = () => { const i = e.id.slice(1).split("-")[0]; if (e.type === "radio") ch[i] = e.value; else ve[i] = e.checked; save(); dem(); });
    $("#k").onclick = () => { const diem = v.barem.reduce((a, b, i) => a + b.diem * ch[i], 0), trong = v.barem.reduce((a, b, i) => a + (ve[i] ? 0 : b.diem * ch[i]), 0), giay = Math.round((phien.t1 - phien.t0) / 1000);
      (store.viet[id] ||= []).push({ luc: Date.now(), diem, trong, giay, gio: phien.gio, goiy: phien.goiy, ch: { ...ch } }); if (diem < tong(v)) store.tinPT = 1; else delete store.tinPT; const p = phien; delete store.phien; save(); ketQua(p, diem, trong, giay, tre); };
  };
  const ketQua = (p, diem, trong, giay, tre) => {
    const mat = v.barem.map((b, i) => ({ ...b, m: +p.ch[i] })).filter(b => b.m < 1), full = tong(v);
    const loi = !mat.length ? "Bài đủ ý và chặt. Có thể sang câu khác." : tre && diem - trong >= .5 ? "Bạn hiểu bài nhưng viết chậm: phần điểm sau giờ đáng kể." : mat.some(b => b.m === 0 && b.loai === "y") ? "Mất điểm vì quên ý. Đi lại các trạm dưới đây rồi viết lại đúng đoạn đó." : "Ý đã có, mất điểm ở chỗ trình bày. Chỉ cần viết lại đúng đoạn đó.";
    app.innerHTML = `${deBai}<h1>${loi}</h1><div class="score">${tre ? `<div><b>${vn(trong)}/${vn(full)}</b>trong giờ</div>` : ""}<div><b>${vn(diem)}/${vn(full)}</b>${tre ? "khi viết xong" : "điểm tự chấm"}</div>${p.gio ? `<div><b>${Math.max(1, Math.round(giay / 60))}/${phut(v)}</b>phút</div>` : ""}</div>${p.goiy ? `<p class="lead">Lượt này có dùng ${p.goiy} gợi ý.</p>` : ""}
    ${mat.length ? the("phantich", nhacNhom([...mat].sort((a, b) => b.diem * (1 - b.m) - a.diem * (1 - a.m)).map(b => b.nhom))) : ""}${the("nvkn", `<p>${dongVien(store.viet[id].length > 1 && diem > store.viet[id].at(-2).diem ? "tienBo" : mat.length ? "vietThieu" : "vietDu")}</p>`)}
    ${mat.length ? `<h2 class="gap">Sửa đúng những chỗ này</h2><ul class="list">${mat.map(b => { const [d, t] = (b.tram || "/").split("/"); return `<li><div>${md(b.hoi)}<br><span class="stat s1">${b.m ? "Chưa chặt" : "Thiếu"}</span></div>${b.tram ? `<a class="btn" href="#duong-${d}">Đi lại: ${D(d).ten}, trạm ${+t + 1}</a>` : ""}</li>`; }).join("")}</ul>` : ""}
    <h2 class="gap">Lời giải mẫu</h2><div class="sheet giai">${para(v.giai)}</div>
    <div class="row gap"><button class="btn" id="cp">Chép đề và barem để nhờ Claude chấm</button><button class="btn" id="lai">Viết lại câu này</button><a class="btn" href="#phong-viet">Về Phòng viết</a></div><p class="tag gap" id="cps" role="status"></p>`;
    $("#lai").onclick = () => { phien = null; truoc(); scrollTo(0, 0); };
    $("#cp").onclick = async () => { const t = `Chấm giúp tôi bài làm trong ảnh đính kèm, thật nghiêm khắc, chỉ rõ chỗ chưa chặt.\n\nĐỀ (${v.nguon}):\n${v.de}\n\nBAREM:\n${v.barem.map(b => `- (${vn(b.diem)}đ) ${b.hoi}`).join("\n")}`; try { await navigator.clipboard.writeText(t); $("#cps").textContent = "Đã chép. Dán vào Claude kèm ảnh bài viết."; } catch { $("#cps").innerHTML = "Trình duyệt không cho chép tự động. Bạn bôi đen và chép đoạn này:<br><textarea id='tay' style='width:100%;height:160px;margin-top:8px'></textarea>"; $("#tay").value = t; } };
    scrollTo(0, 0);
  };
  !phien ? truoc() : phien.t1 ? cham() : dangViet();
}

/* ---------- Thư viện, Bảo tàng ---------- */
const BAI = ["Tập hợp, ánh xạ", "Metric, dãy hội tụ", "Mở, đóng, trù mật", "Ánh xạ liên tục (metric)", "Đầy đủ", "Compact, tích (metric)", "Không gian topo", "Ánh xạ liên tục", "Không gian con, liên thông", "Compact", "Đọc thêm, ngoài giáo trình"];
const khongDau = s => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/g, "d").replace(/₂/g, "2").replace(/₁/g, "1");
const NGAN = { "": "Lí thuyết", baitap: "Bài tập giáo trình", kihieu: "Bảng kí hiệu", thuatngu: "Thuật ngữ Việt Anh", tinhchat: "Bảng tính chất" };
const bang = (dau, hang) => `<div class="cuon"><table class="bang"><thead><tr>${dau.map(x => `<th scope="col">${x}</th>`).join("")}</tr></thead><tbody>${hang.map(h => `<tr>${h.map((x, i) => i ? `<td>${x}</td>` : `<th scope="row">${x}</th>`).join("")}</tr>`).join("")}</tbody></table></div>`;
const the1 = (href, ten) => `<a class="btn" href="${href}">${ten}</a>`;
function thuVien(ngan = "") {
  if (!NGAN[ngan]) ngan = "";
  app.innerHTML = `<h1>Thư viện</h1><p class="lead">Phát biểu đầy đủ ${TQ.thuvien.length} mục lí thuyết, ${TQ.baiTap.length} bài tập của giáo trình, và các bảng tra cứu.</p><nav class="loc ngan" aria-label="Ngăn sách">${Object.entries(NGAN).map(([k, t]) => `<a href="#thu-vien${k ? "-" + k : ""}" ${k === ngan ? 'aria-current="true"' : ""}><b>${t}</b></a>`).join("")}</nav><div id="ngan"></div>`;
  ({ "": nganLiThuyet, baitap: nganBaiTap, kihieu: nganKiHieu, thuatngu: nganThuatNgu, tinhchat: nganTinhChat })[ngan]($("#ngan"));
}
function nganLiThuyet(o) {
  o.innerHTML = `<div class="find"><input id="tim" type="search" placeholder="Tìm: trù mật, Câu 93, compact…" aria-label="Tìm trong thư viện"><select id="bai" aria-label="Lọc theo bài"><option value="hot">Nhiều đề dùng nhất</option>${BAI.map((b, i) => `<option value="${i}">${i < 10 ? `Bài ${i}: ` : ""}${b}</option>`).join("")}</select></div><p class="tag gap" id="dem" role="status"></p><div class="sach" id="ds"></div>`;
  const loc = () => { const q = khongDau($("#tim").value.trim()), b = $("#bai").value;
    let a = TQ.thuvien.filter(x => q ? khongDau([x.so, x.loai, x.ten || "", x.nd, TQ.lt[x.ma]?.[0] || ""].join(" ")).includes(q) : b === "hot" ? x.soDe >= 3 : x.bai === +b); if (b === "hot" || q) a = [...a].sort((x, y) => y.soDe - x.soDe);
    $("#dem").textContent = a.length ? `${a.length} mục` : "Không có mục nào khớp. Thử từ khóa ngắn hơn.";
    $("#ds").innerHTML = a.map(x => { const [pb, cy, mk] = TQ.lt[x.ma] || [], vt = TQ.viet.filter(v => x.duong && v.barem.some(b => b.tram?.startsWith(x.duong + "/"))), hv = TQ.baotang.filter(h => h.duong.includes(x.duong));
      return `<article><h3>${esc(x.ten || x.nd)}</h3><p class="tag">${[x.loai + (x.so && x.loai !== "Bài tập" && x.loai !== "Ví dụ" ? " " + x.so.replace(/^\S+ /, "") : x.so ? " (" + x.so + ")" : ""), x.trang && "trang " + x.trang, mk && "Munkres " + mk].filter(Boolean).join(" · ")}</p>${pb ? `<p class="pb">${md(pb)}</p>` : ""}${cy ? `<p class="cy"><b>Chú ý.</b> ${md(cy)}</p>` : ""}${x.soDe ? `<p><span class="stat s1">${x.soDe}/11 đề</span> <span class="tag">${esc(x.de.join("; "))}</span></p>` : ""}<div class="row">${x.duong ? the1("#duong-" + x.duong, "Đi đường này") : ""}${vt.length || hv.length ? `<details class="lien"><summary>Liên quan: ${[vt.length && `${vt.length} câu viết`, hv.length && `${hv.length} phản ví dụ`].filter(Boolean).join(", ")}</summary><ul>${vt.map(v => `<li><a href="#viet-${v.id}">${v.nguon}</a></li>`).join("")}${hv.map(h => `<li><a href="#vat-${h.id}">${h.ten}</a></li>`).join("")}</ul></details>` : ""}</div></article>`; }).join(""); };
  $("#tim").oninput = loc; $("#bai").onchange = () => { $("#tim").value = ""; loc(); }; loc();
}
function nganBaiTap(o) {
  const viet = d => TQ.viet.filter(v => v.kho === "gt" && v.barem.some(b => b.tram?.startsWith(d + "/")));
  o.innerHTML = `<p class="lead gap">Mỗi câu dẫn tới một con đường. Vài câu gần nhau dùng chung một đường. Màu số cho biết bạn đã nhớ đến đâu.</p>${TQ.baiTapBai.map(([a, b, i]) => `<h2 class="gap">Bài ${i}: ${BAI[i]}</h2><div class="cauhoi">${TQ.baiTap.filter(x => x[0] >= a && x[0] <= b).map(([n, d]) => `<a href="#duong-${d}" class="s${tt(d)}"><b>${n}</b><span>${D(d).ten}</span></a>`).join("")}</div>`).join("")}`;
}
function nganKiHieu(o) {
  o.innerHTML = `<p class="lead gap">Trang này viết kí hiệu theo Munkres. Đi thi thì theo kí hiệu của đề; kí hiệu nào đề không dùng, hãy nói rõ nghĩa một lần rồi giữ nguyên trong cả bài.</p>${bang(["Ý nghĩa", "Ở đây", "Giáo trình", "Đề thi"], TQ.kiHieu.map(h => h.map(md)))}<h2 class="gap">Ba thói quen của Munkres đáng học</h2><ul class="thoi"><li>Kiểu chữ cho biết bậc: điểm viết $x$, tập viết $A$, họ tập viết $\\mathcal A$. Nhờ vậy không nhầm $x\\in A$ với $\\{x\\}\\subset A$ hay $A\\in\\mathcal T$.</li><li>Trong lời giải viết bằng chữ “với mọi”, “tồn tại”, “do đó”. Kí hiệu $\\forall$, $\\exists$, $\\Rightarrow$ để dành cho nháp và phát biểu ngắn.</li><li>Câu không bắt đầu bằng kí hiệu, và hai công thức cạnh nhau được ngăn bằng chữ: “Với $x\\in A$, tập $U$ mở”.</li></ul>`.replace(/(<ul class="thoi">)([\s\S]*)(<\/ul>)/, (_, a, b, c) => a + b.replace(/\$([^$]+)\$/g, (_, m) => tex(m)) + c);
}
function nganThuatNgu(o) {
  o.innerHTML = `<p class="lead gap">Dùng khi đọc Munkres hoặc Morris, hoặc khi tìm bài trên mạng.</p>${bang(["Tiếng Việt", "Tiếng Anh", "Ghi chú"], TQ.thuatNgu)}`;
}
function nganTinhChat(o) {
  const o1 = c => { const [v, h] = c.split("#"), t = v === "1" ? "Có" : "Không"; return `<span class="${v === "1" ? "co" : "ko"}">${h ? `<a href="#${h}">${t}</a>` : t}</span>`; };
  o.innerHTML = `<p class="lead gap">Tính chất nào truyền sang đâu. “Không” nghĩa là không phải lúc nào cũng truyền. Bấm vào ô có gạch chân để xem chứng minh hoặc phản ví dụ.</p>${bang(["Tính chất", ...TQ.bangCot], TQ.bangTC.map(([t, ...c]) => [t, ...c.map(o1)]))}<h2 class="gap">Các phép kéo theo hay dùng</h2>${bang(["Có", "Suy ra", "Chiều ngược"], [["Metric", "T₂, DD1", "Sai"], ["DD2", "DD1 và khả li", "Sai; trong không gian metric thì khả li cho DD2"], ["Compact, T₂", "Tập đóng là tập compact, và ngược lại", ""], ["Compact (metric)", "Đầy đủ, hoàn toàn bị chặn, đóng, bị chặn, khả li", "Đầy đủ và hoàn toàn bị chặn thì compact"], ["Hoàn toàn bị chặn", "Bị chặn, khả li", "Bị chặn không cho hoàn toàn bị chặn, trừ trong ℝⁿ"], ["Lipschitz", "Liên tục đều, rồi liên tục", "Sai cả hai; liên tục trên compact thì liên tục đều"], ["So sánh được", "Tương đương theo nghĩa topo", "Sai"]])}`;
}
function baoTang(id) {
  const chonTC = (i, t) => `<select id="${i}" aria-label="${t}"><option value="">${t}</option>${Object.entries(TQ.tcTen).map(([k, x]) => `<option value="${k}">${x}</option>`).join("")}</select>`;
  app.innerHTML = `<h1>Bảo tàng phản ví dụ</h1><p class="lead">${TQ.baotang.length} hiện vật. Mỗi hiện vật cho biết không gian có gì, thiếu gì và bác bỏ mệnh đề nào.</p><div class="find ba"><input id="tim" type="search" placeholder="Tìm: compact, đầy đủ, trù mật…" aria-label="Tìm trong bảo tàng">${chonTC("co", "Có tính chất…")}${chonTC("ko", "Mà không…")}</div><details class="bo gap" id="tong"><summary>Bảng so sánh ${Object.keys(TQ.tc).length} không gian</summary><p class="tag gap">“Cần metric”: đầy đủ, bị chặn, hoàn toàn bị chặn phụ thuộc metric, mà ở đây chỉ cho topo. Hàng “Đồ thị không đóng” xét không gian Y.</p><div id="tongbang"></div></details><p class="tag gap" id="khong" role="status"></p><div class="hall">${TQ.baotang.map(b => `<article id="hv-${b.id}" class="${b.id === id ? "hit" : ""}"><h2>${b.ten}</h2><p>${md(b.topo)}</p><p><span class="co">Có:</span> ${b.co.join(", ")}</p><p><span class="ko">Không:</span> ${b.khong.join(", ")}</p><p>${md(b.vi)}</p><h3>Bác bỏ</h3><ul>${b.bac.map(x => `<li>${md(x)}</li>`).join("")}</ul><div class="row">${b.duong.map(d => `<a class="tag" href="#duong-${d}">${D(d).ten}</a>`).join("")}</div></article>`).join("")}</div>`;
  $("#tong").ontoggle = e => { if (e.target.open && !$("#tongbang").innerHTML) $("#tongbang").innerHTML = bang(["Không gian", ...Object.values(TQ.tcTen)], Object.entries(TQ.tc).map(([k, t]) => [`<a href="#vat-${k}">${TQ.baotang.find(b => b.id === k).ten}</a>`, ...Object.keys(TQ.tcTen).map(p => t[p] === undefined ? '<span class="tag">cần metric</span>' : t[p] ? '<span class="co">Có</span>' : '<span class="ko">Không</span>')])); };
  const loc = () => { const q = khongDau($("#tim").value.trim()), c = $("#co").value, k = $("#ko").value; let n = 0;
    TQ.baotang.forEach(b => { const t = TQ.tc[b.id], ok = khongDau([b.ten, ...b.co, ...b.khong, ...b.bac, b.vi].join(" ")).includes(q) && (!c || t?.[c] === 1) && (!k || t?.[k] === 0); document.getElementById("hv-" + b.id).hidden = !ok; n += ok; });
    $("#khong").textContent = !q && !c && !k ? "" : n ? `${n} hiện vật khớp` : c && k ? `Bảo tàng chưa có không gian nào ${TQ.tcTen[c]} mà không ${TQ.tcTen[k]}. Có thể tính chất đầu kéo theo tính chất sau, thử chứng minh xem.` : "Không có hiện vật nào khớp. Thử từ khóa ngắn hơn."; };
  $("#tim").oninput = $("#co").onchange = $("#ko").onchange = loc;
  if (id) document.getElementById("hv-" + id)?.scrollIntoView({ block: "start" });
}

/* ---------- Điều hướng ---------- */
function route() {
  clearInterval(nhip); TQ.theGioi.dung(); const h = location.hash.slice(1) || "ban-do", m = h.match(/^(duong|suong|viet|vat|cum)-(.+)$/); scrollTo(0, 0);
  if (m && (m[1] === "duong" || m[1] === "suong") && D(m[2])) (m[1] === "duong" ? duong : suong)(m[2]);
  else if (m && m[1] === "viet" && V(m[2])) viet(m[2]);
  else if (m && m[1] === "vat") baoTang(m[2]);
  else if (m && m[1] === "cum") phongDuong(m[2]);
  else if (h.startsWith("thu-vien")) thuVien(h.slice(9));
  else ({ "phong-duong": () => phongDuong(), "phong-viet": phongViet, "bao-tang": () => baoTang() }[h] || banDo)();
  const cur = m ? { viet: "phong-viet", vat: "bao-tang" }[m[1]] || "phong-duong" : h.startsWith("thu-vien") ? "thu-vien" : h;
  document.querySelectorAll("#nav a").forEach(a => a.getAttribute("href") === "#" + cur ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current"));
}
if (TQ.repo) $("#baoloi").innerHTML = ` <a href="${TQ.repo}/issues">Báo lỗi toán hoặc lỗi trang</a>.`;
addEventListener("hashchange", route); route();
}
