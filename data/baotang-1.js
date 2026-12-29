// BẢO TÀNG (tiếp) và bảng tính chất dùng cho bộ lọc.
const H = (id, ten, topo, co, khong, vi, bac, duong) => TQ.baotang.push({ id, ten, topo, co, khong, vi, bac, duong });

/* ----- Không gian mẫu để so sánh ----- */
H("r-thuong", "ℝ thông thường", r`$d(x,y)=|x-y|$`, ["T₂", "DD2", "khả li", "liên thông", "đầy đủ"], ["compact", "bị chặn"],
  r`Mốc so sánh cho mọi hiện vật khác. $\{(-n,n)\}_{n\ge1}$ là phủ mở không có phủ con hữu hạn.`, [r`Đầy đủ thì compact.`, r`Tập đóng thì compact.`], ["bd-1-2", "dl-3-4"]);
H("doan-0-1", "Đoạn [0,1]", r`Topo cảm sinh từ $\mathbb R$`, ["T₂", "DD2", "compact", "liên thông", "đầy đủ", "hoàn toàn bị chặn"], ["rời rạc"],
  r`Đóng và bị chặn trong $\mathbb R$.`, [r`Mọi tập con của tập compact đều compact: $(0,1)\subset[0,1]$.`], ["vd-8", "dl-8-7"]);
H("c-max", "C[0,1] với metric max", r`$d(x,y)=\max_{t\in[0,1]}|x(t)-y(t)|$`, ["đầy đủ", "khả li", "DD2", "liên thông"], ["compact", "bị chặn"],
  r`Đầy đủ vì giới hạn đều của các hàm liên tục là liên tục. Khả li nhờ đa thức hệ số hữu tỉ.`, [r`Đóng và bị chặn trong không gian đầy đủ thì compact: xét quả cầu đơn vị đóng.`], ["md-7-4", "dl-6-7"]);

/* ----- Không gian topo ----- */
H("sierpinski", "Không gian hai điểm Sierpiński", r`$X=\{a,b\}$, $\mathcal T=\{\varnothing,\{a\},X\}$`, ["compact", "liên thông", "DD2"], ["T₂"],
  r`Tập mở duy nhất chứa $b$ là $X$. $\{a\}$ mở, không đóng; $\overline{\{a\}}=X$.`, [r`Không gian hữu hạn thì $T_2$.`, r`Tập hữu hạn thì đóng.`], ["dn-1-1", "cau-86"]);
H("tia-phai", "ℝ với topo các tia phải", r`$\mathcal T=\{\varnothing,\mathbb R\}\cup\{(a,+\infty)\mid a\in\mathbb R\}$`, ["DD2", "khả li", "liên thông"], ["T₂", "compact"],
  r`$A$ trù mật khi và chỉ khi $A$ không bị chặn trên. $\overline{\{0\}}=(-\infty,0]$.`, [r`Tập một điểm luôn đóng.`, r`DD2 thì $T_2$.`], ["dn-tru-mat", "dl-1-4"]);
H("hai-goc", "Đường thẳng có hai gốc", r`Thay điểm $0$ của $\mathbb R$ bằng hai điểm $0_1,0_2$; lân cận cơ sở của $0_i$ là $\big((-\varepsilon,\varepsilon)-\{0\}\big)\cup\{0_i\}$`, ["DD2", "khả li", "liên thông", "mọi tập một điểm đóng"], ["T₂", "compact"],
  r`$\frac1n$ hội tụ về cả $0_1$ lẫn $0_2$. Hai đoạn $[-1,1]$ dùng gốc $0_1$ và gốc $0_2$ đều compact, nhưng giao của chúng là $[-1,1]-\{0\}$, không compact.`,
  [r`Mọi tập một điểm đóng thì $T_2$.`, r`Giao hai tập compact là compact (thiếu $T_2$).`, r`Tập compact thì đóng (thiếu $T_2$).`], ["cau-110", "dl-4-1-2", "cau-86"]);
H("nua-mo", "ℝ với topo sinh bởi [a, b)", r`Cơ sở: các nửa khoảng $[a,b)$, $a<b$. Munkres gọi là lower limit topology`, ["T₂", "DD1", "khả li"], ["DD2", "compact", "liên thông"],
  r`Mạnh hơn topo thường. $\mathbb Q$ trù mật. Mỗi $x$ cần một tập cơ sở nằm trong $[x,x+1)$ và chứa $x$, có số nhỏ nhất là $x$, nên cơ sở nào cũng không đếm được.`,
  [r`Khả li và DD1 thì DD2.`, r`Khả li thì DD2 (chỉ đúng với không gian metric; vì vậy topo này không sinh bởi metric nào).`], ["md-1-8", "dl-6-7"]);
H("do-thi-khong-dong", "Đồ thị không đóng", r`$X=\{x_0\}\cup(\mathbb Z_+\times\mathbb Z_+)$: các $(m,s)$ là điểm cô lập, lân cận cơ sở của $x_0$ là $U_n=\{x_0\}\cup\{(m,s)\mid m\ge n\}$. $Y=X\cup\{y\}$: $X$ mở trong $Y$, lân cận cơ sở của $y$ là $\{y\}$ cùng mọi $(m,s)$ trừ **hữu hạn** điểm ở mỗi hàng $m$. $f:X\to Y$ là ánh xạ nhúng`,
  ["X là DD1 (thậm chí là không gian metric)", "mỗi dãy trong Y có không quá một giới hạn", "f liên tục"], ["Y là T₂", "Y là DD1", "đồ thị đóng trong topo tích"],
  r`Mỗi $U_n$ cắt mọi lân cận của $y$ nên $(x_0,y)\in\overline{G_f}$, mà $f(x_0)=x_0\neq y$. Còn dãy hội tụ về $x_0$ chỉ có hữu hạn số hạng ở mỗi hàng, nên bỏ chúng đi được một lân cận của $y$: dãy đó không hội tụ về $y$. Dãy hội tụ về một điểm cô lập thì từ một chỗ trở đi bằng điểm đó, mà mọi tập một điểm của $Y$ đều đóng, nên cũng không có giới hạn thứ hai. $X$ là không gian metric với $d(p,p)=0$ và $d(p,q)=w(p)+w(q)$ khi $p\neq q$, trong đó $w(x_0)=0$, $w(m,s)=\frac1m$. $Y$ compact: một lân cận của $x_0$ và một lân cận của $y$ chỉ bỏ sót hữu hạn điểm.`,
  [r`Đề kỳ 1 19–20, bài 4 ii: $X$ là DD1 và mỗi dãy trong $Y$ có không quá một giới hạn thì đồ thị đóng. Một cách đủ để sửa là thêm $Y$ là DD1.`, r`Giới hạn dãy duy nhất thì $T_2$.`], ["do-thi-t2", "cau-80"]);
H("vo-ti", "ℝ − ℚ với metric thông thường", r`$d(x,y)=|x-y|$ trên $\mathbb R-\mathbb Q$`, ["khả li", "DD2", "T₂"], ["đầy đủ", "liên thông", "compact"],
  r`$\{q+\sqrt2\mid q\in\mathbb Q\}$ đếm được và trù mật. $\frac{\sqrt2}n\to0\notin\mathbb R-\mathbb Q$.`, [r`Khả li thì tập đếm được trù mật phải là $\mathbb Q$.`], ["cau-106", "dn-tru-mat"]);
H("sin-1-x", "Bao đóng của đường cong hình sin", r`Hiện vật là $\overline S$, với $S=\{(x,\sin\frac1x)\mid0<x\le1\}$ và $\overline S=S\cup(\{0\}\times[-1,1])$ trong $\mathbb R^2$. (Riêng $S$ thì liên thông đường và không compact.)`, ["liên thông", "compact"], ["nối được mọi hai điểm bằng một đường liên tục"],
  r`$S$ là ảnh liên tục của $(0,1]$ nên liên thông, do đó $\overline S$ liên thông. Không liên thông đường: giả sử có đường liên tục đi từ một điểm có hoành độ 0 tới một điểm có hoành độ dương. Xét thời điểm cuối cùng hoành độ bằng 0. Ngay sau đó hoành độ nhận mọi giá trị dương đủ nhỏ, nên tung độ $\sin\frac1x$ lấy cả giá trị $1$ lẫn $-1$ ở những thời điểm gần tùy ý, trái với tính liên tục.`, [r`Liên thông thì liên thông đường.`], ["dl-3-7", "dl-3-5"]);
H("mot-diem-vo-cung", "ℝ thêm một điểm ∞", r`Compact hóa Alexandrov của $\mathbb R$, đồng phôi với đường tròn $S^1$`, ["compact", "T₂", "liên thông", "chứa ℝ trù mật"], ["đồng phôi với ℝ"],
  r`Các lân cận **mở** của $\infty$ là $Y-K$ với $K\subset\mathbb R$ compact, trong đó $Y=\mathbb R\cup\{\infty\}$. Lân cận bất kỳ của $\infty$ là tập chứa một lân cận mở như vậy.`, [r`Thêm một điểm thì không làm thay đổi tính compact.`], ["cau-116"]);
H("hop-hai-topo", "Hợp hai topo", r`$X=\{a,b,c\}$, $\mathcal T_1=\{\varnothing,X,\{a\}\}$, $\mathcal T_2=\{\varnothing,X,\{b\}\}$`, ["𝒯₁ ∩ 𝒯₂ là topo"], ["𝒯₁ ∪ 𝒯₂ là topo"],
  r`$\{a\}\cup\{b\}=\{a,b\}\notin\mathcal T_1\cup\mathcal T_2$.`, [r`Hợp hai topo là topo.`], ["cau-72"]);

/* ----- Họ tập trong ℝ ----- */
H("giao-vo-han", "Giao vô hạn các tập mở", r`$\bigcap_{n\ge1}(-\frac1n,\frac1n)=\{0\}$`, ["mỗi tập mở"], ["giao mở"], r`Bán kính chung phải nhỏ hơn mọi $\frac1n$, nên không có.`, [r`Giao tùy ý các tập mở là mở.`], ["dn-1-1", "bd-1-2"]);
H("hop-vo-han", "Hợp vô hạn các tập đóng", r`$\bigcup_{n\ge1}[\frac1n,1]=(0,1]$`, ["mỗi tập đóng, compact"], ["hợp đóng", "hợp compact"], r`$0$ là điểm dính của hợp nhưng không thuộc tập nào.`, [r`Hợp tùy ý các tập đóng là đóng.`, r`Hợp tùy ý các tập compact là compact.`], ["cau-110", "de-morgan"]);
H("tia-long-nhau", "Các tia lồng nhau", r`$A_n=[n,\infty)$ trong $\mathbb R$`, ["đóng", "khác rỗng", "lồng nhau"], ["giao khác rỗng", "đường kính tiến về 0"], r`Số thực nào cũng nhỏ hơn một $n$ nào đó.`, [r`Dãy giảm các tập đóng khác rỗng có giao khác rỗng (thiếu compact, hoặc thiếu đường kính tiến về 0).`], ["cau-115", "cau-44"]);
H("bao-dong-giao", "Bao đóng không giữ giao", r`$A=(0,1)$, $B=(1,2)$ trong $\mathbb R$`, [r`cl(A ∪ B) = cl A ∪ cl B`], [r`cl(A ∩ B) = cl A ∩ cl B`], r`$\overline{A\cap B}=\varnothing$ còn $\overline A\cap\overline B=\{1\}$.`, [r`$\overline{A\cap B}=\overline A\cap\overline B$.`, r`Đối ngẫu: $\operatorname{Int}(A\cup B)=\operatorname{Int}A\cup\operatorname{Int}B$, bác bỏ bằng $\mathbb Q$ và $\mathbb R-\mathbb Q$.`], ["dl-1-4", "cau-87"]);

/* ----- Ánh xạ, dãy hàm ----- */
H("t-mu-n", "Dãy tⁿ trên C[0,1]", r`$x_n(t)=t^n$`, ["hội tụ về 0 theo tích phân", "hội tụ từng điểm (tới một hàm ngoài C[0,1])"], ["hội tụ theo max", "Cauchy theo max"], r`Giới hạn từng điểm bằng 0 trên $[0,1)$ và bằng 1 tại 1, gián đoạn, nên không thuộc $C[0,1]$.`, [r`Giới hạn từng điểm của các hàm liên tục là hàm liên tục.`, r`Hội tụ từng điểm thì hội tụ đều.`], ["md-7-4", "cau-11"]);
H("gai-cao", "Dãy gai cao dần", r`$x_n(t)=\max\{n-n^3|t|,0\}$ trên $C[-1,1]$`, ["hội tụ về 0 theo tích phân"], ["bị chặn theo max"], r`Đáy $\frac2{n^2}$, cao $n$, diện tích $\frac1n$.`, [r`Hội tụ theo tích phân thì bị chặn theo max.`], ["cau-13"]);
H("can-bac-hai", "√x trên [0, ∞)", r`$f(x)=\sqrt x$`, ["liên tục đều"], ["Lipschitz"], r`$|\sqrt x-\sqrt y|\le\sqrt{|x-y|}$, nhưng $\frac{\sqrt x-0}{x-0}\to\infty$ khi $x\to0^+$.`, [r`Liên tục đều thì Lipschitz.`], ["bd-6-2"]);
H("mot-tren-x", "1/x trên (0, 1]", r`$f(x)=\frac1x$`, ["liên tục", "miền hoàn toàn bị chặn"], ["liên tục đều", "giữ dãy Cauchy", "ảnh bị chặn"], r`Dãy Cauchy $\frac1n$ biến thành dãy $n$.`, [r`Ánh xạ liên tục giữ dãy Cauchy.`, r`Ảnh liên tục của không gian hoàn toàn bị chặn là hoàn toàn bị chặn.`], ["cau-52", "md-8-10"]);
H("x-cong-1", "x + 1 trên [0, ∞)", r`$f(x)=x+1$`, ["bảo toàn khoảng cách (nhúng đẳng cự)", "miền đầy đủ"], ["toàn ánh", "điểm bất động", "miền compact"], r`$0$ không là ảnh của điểm nào, nên $f$ chỉ là phép nhúng đẳng cự, không phải đẳng cự.`, [r`Bảo toàn khoảng cách thì toàn ánh (thiếu compact).`], ["cau-64"]);
H("x-chia-2", "x/2 trên (0, 1]", r`$f(x)=\frac x2$`, ["ánh xạ co hệ số ½"], ["điểm bất động", "miền đầy đủ"], r`Điểm bất động duy nhất trên $\mathbb R$ là $0\notin(0,1]$.`, [r`Ánh xạ co luôn có điểm bất động (thiếu đầy đủ).`], ["dl-7-9"]);
H("can-ode", "Phương trình x′ = 2√|x|, x(0) = 0", r`Nghiệm $x(t)=0$ và $x(t)=t^2$ trên $[0,1]$`, ["vế phải liên tục", "có nghiệm"], ["vế phải Lipschitz theo x", "nghiệm duy nhất"], r`$\frac{2\sqrt{|x|}}{|x|}\to\infty$ khi $x\to0$.`, [r`Vế phải liên tục thì nghiệm duy nhất (thiếu điều kiện Lipschitz).`], ["cau-46"]);
H("tung-bien", "xy/(x² + y²)", r`$h(x,y)=\frac{xy}{x^2+y^2}$, $h(0,0)=0$ trên $\mathbb R^2$`, ["liên tục theo từng biến"], ["liên tục tại (0,0)"], r`$h(t,t)=\frac12$ với mọi $t\neq0$.`, [r`Liên tục theo từng biến thì liên tục.`], ["chieu-tich"]);
H("bac-thang", "Ghép 0 và 1", r`$f,g:\mathbb R\to\mathbb R$ là hai hàm hằng $f\equiv0$, $g\equiv1$, $A=(-\infty,0)$. $\varphi=f$ trên $A$, $\varphi=g$ trên $\mathbb R-A=[0,\infty)$`, ["liên tục ngoài biên", "thu hẹp lên mỗi phần liên tục"], ["liên tục tại 0"], r`$0$ là điểm biên của $A=(-\infty,0)$ và $f(0)=0\neq1=g(0)$.`, [r`Liên tục trên từng phần thì liên tục.`], ["cau-99", "cau-107"]);

// Bảng tính chất: 1 = có, 0 = không. Ba cột cuối chỉ ghi với không gian metric.
// Hàng do-thi-khong-dong xét Y, hàng sin-1-x xét bao đóng của S.
//                        T₂ DD1 DD2 khả li compact liên thông | đầy đủ, bị chặn, HTBC
TQ.tcTen = { t2: "T₂", dd1: "DD1", dd2: "DD2", kl: "khả li", cp: "compact", lt: "liên thông", dd: "đầy đủ", bc: "bị chặn", ht: "hoàn toàn bị chặn" };
TQ.tc = Object.fromEntries(Object.entries({
  "r-thuong": "111101 100", "doan-0-1": "111111 111", "c-max": "111101 100", "bu-huu-han": "000111", "bu-dem-duoc": "000001", "loai-tru-0": "010011", "chua-a": "010101", "bu-compact": "011111", "tho": "011111", "sierpinski": "011111", "duoi-n": "011111", "tia-phai": "011101", "hai-goc": "011101", "nua-mo": "110100", "do-thi-khong-dong": "000110",
  "roi-rac-r": "110000 110", "roi-rac-n": "111100 110", "nua-khoang": "111101 011", "min-1": "111101 110", "arctan": "111101 011", "c-tich-phan": "111101 000", "cau-don-vi": "111101 110", "q": "111100 000", "vo-ti": "111100 000", "sin-1-x": "111111 111", "mot-diem-vo-cung": "111111"
}).map(([id, s]) => [id, Object.fromEntries([...s.replace(" ", "")].map((c, i) => [Object.keys(TQ.tcTen)[i], +c]))]));
