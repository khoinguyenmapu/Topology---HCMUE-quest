// BẢO TÀNG PHẢN VÍ DỤ. co / khong: tính chất thỏa / không thỏa; bac: mệnh đề bị bác bỏ.
TQ.baotang = [
{ id: "bu-huu-han", ten: "ℝ với topo bù hữu hạn", topo: r`$\tau=\{\varnothing\}\cup\{U:\mathbb R\setminus U\text{ hữu hạn}\}$`,
  co: ["compact", "khả li", "liên thông"], khong: ["T₂", "DD1"],
  vi: r`Hai tập mở khác rỗng luôn cắt nhau. Mọi tập con đều compact, trong khi tập đóng khác $\mathbb R$ chỉ có các tập hữu hạn.`,
  bac: [r`Tập compact thì đóng (thiếu $T_2$): xét $\mathbb N$.`, r`Giới hạn của dãy là duy nhất: $x_n=n$ hội tụ về mọi điểm.`], duong: ["vd-bu-huu-han", "dl-4-1-2", "md-1-3"] },
{ id: "bu-dem-duoc", ten: "ℝ với topo bù đếm được", topo: r`$\tau=\{\varnothing\}\cup\{U:\mathbb R\setminus U\text{ đếm được}\}$`,
  co: ["giới hạn dãy duy nhất", "liên thông"], khong: ["T₂", "DD1", "khả li", "compact"],
  vi: r`Dãy hội tụ về $x$ chỉ khi từ một lúc nào đó bằng $x$: tập $\mathbb R\setminus\{x_n:x_n\neq x\}$ mở và chứa $x$.`,
  bac: [r`Giới hạn dãy duy nhất thì $T_2$ (thiếu DD1).`, r`Tập giữ mọi giới hạn dãy thì đóng (thiếu DD1): xét $\mathbb R\setminus\{0\}$.`], duong: ["md-1-3", "dl-4-1-2"] },
{ id: "loai-tru-0", ten: "ℝ với các tập không chứa 0", topo: r`$\tau=\{\mathbb R\}\cup\{U:0\notin U\}$`,
  co: ["compact", "liên thông", "DD1"], khong: ["T₂", "khả li"],
  vi: r`Tập mở duy nhất chứa 0 là $\mathbb R$. Mỗi $\{x\}$ với $x\neq0$ đều mở, nên tập trù mật phải chứa $\mathbb R\setminus\{0\}$, không đếm được.`,
  bac: [r`Compact thì khả li (đúng trong không gian metric, sai nói chung).`], duong: ["dn-t2"] },
{ id: "nua-khoang", ten: "(0, 1] trong ℝ thông thường", topo: r`Topo cảm sinh từ $\mathbb R$`,
  co: ["T₂", "khả li", "bị chặn", "liên thông"], khong: ["compact", "đóng trong ℝ", "đầy đủ"],
  vi: r`Phủ $\{(1/n,2)\}_{n\ge1}$ không có phủ con hữu hạn. Dãy $1/n$ là Cauchy nhưng không hội tụ trong $(0,1]$.`,
  bac: [r`Bị chặn thì compact.`, r`Tập con của tập compact thì compact: $(0,1]\subset[0,1]$.`], duong: ["dn-compact", "dl-4-1-1"] },
{ id: "cuon-tron", ten: "Cuộn [0, 2π) thành đường tròn", topo: r`$f(t)=(\cos t,\sin t)$, từ $[0,2\pi)$ lên đường tròn đơn vị`,
  co: ["song ánh", "liên tục"], khong: ["đồng phôi", "miền compact"],
  vi: r`Các điểm $f(2\pi-1/n)$ tiến về $f(0)$, nhưng $2\pi-1/n$ không tiến về $0$. Vậy $f^{-1}$ không liên tục tại $f(0)$.`,
  bac: [r`Song ánh liên tục thì đồng phôi (thiếu $X$ compact).`], duong: ["cau-113"] }
];
