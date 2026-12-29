// PHÒNG VIẾT: phần còn lại của 11 đề (kể cả các câu ngoài giáo trình), bài tập giáo trình, biến thể mới.
// Cách viết b, Vt: xem đầu tệp viet-1.js. kho: "de" | "gt" (bài tập giáo trình) | "bienthe"

/* ===== ĐỀ THI: CÁC CÂU CÒN LẠI ===== */
Vt("ham", "de-k2-2324-c1b", "Đề kỳ 2 23–24, câu 1b", "de", "Dãy hàm", "Trung bình", r`Trên $X=C[0,1]$ xét metric $d_2(f,g)=\int_0^1|f(t)-g(t)|dt$. Xét dãy $(f_n)_{n>2}$ cho bởi $f_n(t)=0$ nếu $0\le t\le\frac12-\frac1n$; $f_n(t)=nt+1-\frac n2$ nếu $\frac12-\frac1n<t<\frac12$; $f_n(t)=1$ nếu $\frac12\le t\le1$. Chứng minh $(f_n)$ là dãy Cauchy. Từ đó chứng minh $(X,d_2)$ không đầy đủ.`,
[r`Hai hàm $f_n,f_m$ khác nhau trên đoạn nào?`, r`Đoạn dốc nằm bên **trái** $\frac12$: cố định $c<\frac12$.`],
[b(r`Bạn có chỉ ra $f_n,f_m$ ($m\ge n$) chỉ khác nhau trên $[\frac12-\frac1n,\frac12]$ và $|f_n-f_m|\le1$ không?`, .5, "cau-39/0", "y", "danhgia"),
 b(r`Bạn có kết luận $d_2(f_n,f_m)\le\frac1n$ với mọi $m\ge n$ không?`, .25, "cau-39/0", "tb", "luongtu"),
 b(r`Bạn có giả sử $f_n\to f$ với $f$ **liên tục**, suy ra $f=1$ trên $[\frac12,1]$ không?`, .5, "cau-39/1", "y", "khung"),
 b(r`Bạn có cố định $c<\frac12$ để suy ra $f=0$ trên $[0,c]$ không?`, .5, "cau-39/1", "y", "khangdinh"),
 b(r`Bạn có nêu mâu thuẫn tại $\frac12$ và kết luận không đầy đủ không?`, .25, "dn-7-3/1", "y", "khung")],
r`**Cauchy.** Cho $m\ge n>2$. Hai hàm bằng nhau ngoài $[\frac12-\frac1n,\frac12]$, và đều nhận giá trị trong $[0,1]$. Vậy $d_2(f_n,f_m)\le\frac1n$, suy ra $(f_n)$ là dãy Cauchy.

**Không hội tụ.** Giả sử $d_2(f_n,f)\to0$ với $f\in C[0,1]$. Trên $[\frac12,1]$ có $f_n=1$ nên $\int_{1/2}^1|1-f|\le d_2(f_n,f)\to0$; hàm $|1-f|$ liên tục, không âm nên $f=1$ trên $[\frac12,1]$.

Cho $c\in(0,\frac12)$. Khi $n$ đủ lớn thì $\frac12-\frac1n>c$ nên $f_n=0$ trên $[0,c]$, do đó $\int_0^c|f|\le d_2(f_n,f)\to0$ và $f=0$ trên $[0,c]$. Vì $c$ tùy ý, $f=0$ trên $[0,\frac12)$. Nhưng $f(\frac12)=1$, trái với tính liên tục của $f$.

Vậy dãy Cauchy $(f_n)$ không hội tụ trong $(X,d_2)$ và $(X,d_2)$ không đầy đủ.`);

Vt("ham", "de-k1-2526-c1c", "Đề kỳ 1 25–26, câu 1c", "de", "Dãy hàm", "Trung bình", r`Trên $X=C[0,1]$ xét $d(x,y)=\max_{t\in[0,1]}|x(t)-y(t)|$ và $\rho(x,y)=\int_0^1|x(t)-y(t)|dt$. Cho $x_n(t)=1-nt$ nếu $0\le t<\frac1n$ và $x_n(t)=0$ nếu $\frac1n\le t\le1$. Chứng minh $(x_n)$ hội tụ trong $(X,\rho)$ nhưng không hội tụ trong $(X,d)$.`,
[r`Đừng chỉ chứng minh $x_n\not\to0$ theo $d$. Phải loại mọi giới hạn.`],
[b(r`Bạn có tính $\rho(x_n,0)=\frac1{2n}\to0$ không?`, .5, "cau-9-10/0", "y", "danhgia"),
 b(r`Bạn có dùng $\rho\le d$ để buộc giới hạn theo $d$ (nếu có) phải bằng 0 không?`, .5, "cau-9-10/1", "y", "gioihan"),
 b(r`Bạn có chỉ ra $d(x_n,0)=1$ và nêu mâu thuẫn không?`, .5, "cau-9-10/2", "y", "danhgia")],
r`$\rho(x_n,0)=\int_0^{1/n}(1-nt)dt=\frac1{2n}\to0$ nên $x_n\to0$ trong $(X,\rho)$.

Giả sử $x_n\to x$ trong $(X,d)$. Vì $\rho(x_n,x)\le d(x_n,x)$ nên $x_n\to x$ trong $(X,\rho)$. Giới hạn trong không gian metric là duy nhất nên $x=0$. Nhưng $d(x_n,0)=x_n(0)=1$ với mọi $n$, mâu thuẫn. Vậy $(x_n)$ không hội tụ trong $(X,d)$.`);

Vt("docthem", "de-k3-1819-c1", "Đề kỳ 3 18–19, câu 1", "de", "Topo tích", "Khó", r`Cho các không gian topo $X,Y$, trên $X\times Y$ xét topo tích. Giả sử $A\subset X$, $B\subset Y$ là các tập liên thông. Chứng minh $A\times B$ là tập liên thông.`,
[r`Ghép $A\times B$ từ các "chữ thập" có chung một thanh ngang.`, r`Chứng minh bổ đề: hợp các tập liên thông có điểm chung là liên thông.`],
[b(r`Bạn có phát biểu và chứng minh bổ đề về hợp các tập liên thông có điểm chung không?`, .5, "tich-lien-thong/1", "y", "khung"),
 b(r`Bạn có nói $A\times\{b\}$, $\{x\}\times B$ liên thông vì là ảnh liên tục không?`, .25, "dl-3-5/0", "y", "giathiet"),
 b(r`Bạn có dựng $T_x$ và chỉ ra hợp của chúng là $A\times B$ không?`, .25, "tich-lien-thong/2", "y", "khung")],
r`Nếu $A$ hoặc $B$ rỗng thì $A\times B=\varnothing$ liên thông. Xét $A,B\neq\varnothing$.

**Bổ đề.** Cho $(C_i)_{i\in I}$ là các tập liên thông cùng chứa điểm $p$. Khi đó $C=\bigcup C_i$ liên thông. Thật vậy, giả sử có $U,V$ mở với $C\subset U\cup V$, $C\cap U\cap V=\varnothing$, $C\cap U\ne\varnothing$, $C\cap V\neq\varnothing$. Có thể coi $p\in U$. Với mỗi $i$, $C_i\subset U\cup V$, $C_i\cap U\cap V=\varnothing$ và $C_i\cap U\ni p$, mà $C_i$ liên thông nên $C_i\cap V=\varnothing$. Suy ra $C\cap V=\varnothing$, vô lí.

**Chứng minh.** Cố định $b\in B$. Ánh xạ $x\mapsto(x,b)$ từ $X$ vào $X\times Y$ liên tục vì hai tọa độ của nó liên tục, nên $A\times\{b\}$ liên thông. Tương tự $\{x\}\times B$ liên thông với mỗi $x\in A$.

Đặt $T_x=(A\times\{b\})\cup(\{x\}\times B)$. Hai tập này chung điểm $(x,b)$ nên $T_x$ liên thông theo bổ đề. Các $T_x$ ($x\in A$) cùng chứa $A\times\{b\}\ne\varnothing$ nên $\bigcup_{x\in A}T_x=A\times B$ liên thông.`, "Ngoài giáo trình (topo tích). Đề hè 18–19 không ghi điểm, tạm tính 1 điểm");

Vt("docthem", "de-k1-1920-b4", "Đề kỳ 1 19–20, bài 4", "de", "Topo tích", "Khó", r`Cho hai không gian topo $X,Y$ và ánh xạ $f:X\to Y$ liên tục. Đồ thị của $f$ là $G_f=\{(x,f(x))\mid x\in X\}$. Chứng minh $G_f$ là tập đóng trong không gian topo tích $X\times Y$ nếu một trong hai giả thiết sau thỏa mãn:

i) $Y$ là không gian $T_2$.

ii) $X$ và $Y$ là các không gian DD1, và mọi dãy trong $Y$ có không quá một điểm giới hạn.`,
[r`i) Lấy $(x,y)\notin G_f$, tách $y$ với $f(x)$.`, r`ii) Từ giả thiết suy ra được $Y$ là $T_2$ không?`],
[b(r`i) Bạn có lấy $(x,y)\notin G_f$, tức $y\neq f(x)$, và tách bằng $V\ni y$, $W\ni f(x)$ rời nhau không?`, .5, "do-thi-t2/0", "y", "giathiet"),
 b(r`i) Bạn có dùng hộp $f^{-1}(W)\times V$ và nói nó mở nhờ $f$ liên tục không?`, .5, "do-thi-t2/1", "y", "khung"),
 b(r`i) Bạn có chứng minh hộp này không cắt $G_f$ không?`, .25, "do-thi-t2/1", "y", "khangdinh"),
 b(r`ii) Bạn có suy ra $Y$ là $T_2$ (Câu 80) và chứng minh lại điều đó không?`, .75, "cau-80/1", "y", "khung")],
r`**i)** Cho $(x,y)\in X\times Y-G_f$, tức $y\neq f(x)$. $Y$ là $T_2$ nên có $V\ni y$, $W\ni f(x)$ mở, $V\cap W=\varnothing$. $f$ liên tục nên $f^{-1}(W)$ mở, chứa $x$. Vậy $f^{-1}(W)\times V$ là tập mở chứa $(x,y)$. Nếu $(z,f(z))$ thuộc tập này thì $f(z)\in W$ và $f(z)\in V$, vô lí. Do đó $f^{-1}(W)\times V\subset X\times Y-G_f$, và $G_f$ đóng.

**ii)** Ta chứng minh $Y$ là $T_2$, rồi áp dụng i). Giả sử có $u\neq v$ trong $Y$ sao cho mọi tập mở chứa $u$ đều cắt mọi tập mở chứa $v$. Lấy cơ sở địa phương giảm dần $(U_n)$ tại $u$, $(V_n)$ tại $v$, chọn $z_n\in U_n\cap V_n$. Khi đó $z_n\to u$ và $z_n\to v$, trái giả thiết.`, "Bản in trong Tuyển tập đề thi ở ý ii chỉ cho X là DD1. Phát biểu như vậy không đúng với topo tích (phản ví dụ: Bảo tàng, “Đồ thị không đóng”). Một cách đủ để sửa là thêm giả thiết Y là DD1, và ở đây làm như vậy (khi đó giả thiết X là DD1 không cần dùng tới, giữ lại cho gần đề gốc). Ngoài giáo trình (topo tích)");

Vt("docthem", "de-k1-2021-b2", "Đề kỳ 1 20–21, bài 2", "de", "Topo tích", "Trung bình", r`Cho các không gian topo $X,Y,Z$. Trên không gian topo tích $X\times Y$ xét hai phép chiếu $p_1(x,y)=x$, $p_2(x,y)=y$.

a) Chứng minh $p_1$ và $p_2$ là các ánh xạ liên tục.

b) Giả sử $f:Z\to X\times Y$. Chứng minh $f$ liên tục khi và chỉ khi $p_1\circ f$ và $p_2\circ f$ liên tục.`,
[r`Cơ sở của topo tích gồm các $U\times V$.`, r`b) Chỉ cần kiểm tra ảnh ngược của các tập trong cơ sở.`],
[b(r`a) Bạn có viết $p_1^{-1}(U)=U\times Y$ và nói vì sao tập này mở không?`, .75, "chieu-tich/0", "y", "khung"),
 b(r`b) (⇒) Bạn có dùng hợp thành của hai ánh xạ liên tục không?`, .25, "chieu-tich/1", "y", "giathiet"),
 b(r`b) (⇐) Bạn có viết $f^{-1}(U\times V)=(p_1\circ f)^{-1}(U)\cap(p_2\circ f)^{-1}(V)$ không?`, .75, "chieu-tich/2", "y", "khung"),
 b(r`b) (⇐) Bạn có nói vì sao chỉ cần kiểm tra trên cơ sở không?`, .25, "dl-2-2/0", "tb", "giathiet")],
r`Topo tích trên $X\times Y$ có cơ sở là các tập $U\times V$, $U$ mở trong $X$, $V$ mở trong $Y$.

**a)** Với $U$ mở trong $X$: $p_1^{-1}(U)=U\times Y$ mở trong $X\times Y$. Vậy $p_1$ liên tục. Tương tự $p_2^{-1}(V)=X\times V$ mở nên $p_2$ liên tục.

**b)** (⇒) $f$ liên tục thì $p_1\circ f$, $p_2\circ f$ là hợp của hai ánh xạ liên tục nên liên tục.

(⇐) Cho $U$, $V$ mở. Với $z\in Z$: $f(z)\in U\times V$ khi và chỉ khi $p_1(f(z))\in U$ và $p_2(f(z))\in V$. Vậy $f^{-1}(U\times V)=(p_1\circ f)^{-1}(U)\cap(p_2\circ f)^{-1}(V)$ mở trong $Z$. Tập mở bất kỳ $W$ của $X\times Y$ là hợp các tập $U_i\times V_i$, nên $f^{-1}(W)=\bigcup f^{-1}(U_i\times V_i)$ mở. Do đó $f$ liên tục.`, "Ngoài giáo trình (topo tích)");

Vt("docthem", "de-k2-2021-c1", "Đề kỳ 2 20–21, câu 1", "de", "Topo yếu nhất", "Khó", r`Cho $X$ là một tập hợp bất kỳ, $\{(X_\alpha,\mathcal T_\alpha)\}_{\alpha\in I}$ là một họ khác rỗng các không gian topo, $f_\alpha:X\to X_\alpha$ ($\alpha\in I$). Chứng minh trong tất cả các topo trên $X$ sao cho mọi $f_\alpha$ đều liên tục, có một topo $\mathcal T$ yếu nhất. Hơn nữa, họ $\mathcal B$ các tập có dạng $\bigcap_{\alpha\in H}f_\alpha^{-1}(G_\alpha)$, trong đó $H$ là tập con hữu hạn của $I$ và $G_\alpha\in\mathcal T_\alpha$, tạo thành một cơ sở của $\mathcal T$.`,
[r`Đặt $\mathcal T$ là họ các hợp tùy ý của các tập thuộc $\mathcal B$.`, r`Kiểm tra $\mathcal B$ kín với giao hai tập trước.`],
[b(r`Bạn có định nghĩa $\mathcal T$ là họ các hợp tập thuộc $\mathcal B$ không?`, .25, "topo-yeu-nhat/2", "y", "khung"),
 b(r`Bạn có chứng minh giao hai tập thuộc $\mathcal B$ lại thuộc $\mathcal B$ (ghép $H\cup H'$) không?`, .75, "topo-yeu-nhat/1", "y", "khangdinh"),
 b(r`Bạn có kiểm tra $\varnothing$, $X$, hợp tùy ý, giao hai tập cho $\mathcal T$ không?`, .75, "dn-1-1/2", "y", "truonghop"),
 b(r`Bạn có chỉ ra mọi $f_\alpha$ liên tục theo $\mathcal T$ không?`, .25, "topo-yeu-nhat/0", "y", "khung"),
 b(r`Bạn có so với **mọi** topo $\mathcal T'$ khác: $\mathcal B\subset\mathcal T'$ nên $\mathcal T\subset\mathcal T'$ không?`, .5, "topo-yeu-nhat/2", "y", "luongtu")],
r`Đặt $\mathcal T$ là họ tất cả các hợp của các tập thuộc $\mathcal B$ (hợp của họ rỗng là $\varnothing$).

**$\mathcal B$ kín với giao hai tập.** Cho $B=\bigcap_{\alpha\in H}f_\alpha^{-1}(G_\alpha)$, $B'=\bigcap_{\alpha\in H'}f_\alpha^{-1}(G'_\alpha)$. Đặt $K=H\cup H'$, hữu hạn; đặt $G_\alpha=X_\alpha$ khi $\alpha\in K-H$, $G'_\alpha=X_\alpha$ khi $\alpha\in K-H'$. Khi đó $B\cap B'=\bigcap_{\alpha\in K}f_\alpha^{-1}(G_\alpha\cap G'_\alpha)\in\mathcal B$.

**$\mathcal T$ là topo.** $\varnothing\in\mathcal T$. $X=f_\alpha^{-1}(X_\alpha)\in\mathcal B$ với một $\alpha\in I$ nên $X\in\mathcal T$. Hợp của các hợp tập thuộc $\mathcal B$ lại là hợp tập thuộc $\mathcal B$. Nếu $U=\bigcup_iB_i$, $V=\bigcup_jB'_j$ thì $U\cap V=\bigcup_{i,j}(B_i\cap B'_j)\in\mathcal T$. Theo cách đặt, $\mathcal B$ là cơ sở của $\mathcal T$.

**Mọi $f_\alpha$ liên tục.** Với $G\in\mathcal T_\alpha$: $f_\alpha^{-1}(G)\in\mathcal B\subset\mathcal T$ (lấy $H=\{\alpha\}$).

**Yếu nhất.** Cho $\mathcal T'$ là topo trên $X$ làm mọi $f_\alpha$ liên tục. Khi đó $f_\alpha^{-1}(G_\alpha)\in\mathcal T'$ với mọi $G_\alpha\in\mathcal T_\alpha$, nên các giao hữu hạn, tức $\mathcal B$, nằm trong $\mathcal T'$, và mọi hợp của chúng cũng vậy. Do đó $\mathcal T\subset\mathcal T'$.`, "Bản in ghi các ánh xạ đi từ X vào chính X, ở đây sửa thành từ X vào không gian thứ α. Ngoài giáo trình");

Vt("docthem", "de-k2-2021-c2", "Đề kỳ 2 20–21, câu 2", "de", "Topo yếu nhất", "Trung bình", r`Cho $X$ là một tập hợp bất kỳ, $\{f_\alpha\}_{\alpha\in I}$ là một họ các ánh xạ $f_\alpha:X\to\mathbb R$. Trên $\mathbb R$ xét topo thông thường. Gọi $\mathcal T$ là topo yếu nhất trên $X$ sao cho mọi $f_\alpha$ đều liên tục. Cho $(x_n)$ là một dãy trong $X$ và $x\in X$. Chứng minh hai mệnh đề sau tương đương:

(1) $x_n\to x$ trong $(X,\mathcal T)$.

(2) $f_\alpha(x_n)\to f_\alpha(x)$ trong $\mathbb R$, với mọi $\alpha\in I$.`,
[r`(2)⇒(1): dùng cơ sở ở câu 1 của đề, gồm các giao **hữu hạn**.`],
[b(r`(1)⇒(2): bạn có dùng tính liên tục của $f_\alpha$ theo $\mathcal T$ không?`, .5, "hoi-tu-topo-yeu/0", "y", "giathiet"),
 b(r`(2)⇒(1): bạn có lấy $U\ni x$ mở và thu về $\bigcap_{\alpha\in H}f_\alpha^{-1}(G_\alpha)$ với $H$ hữu hạn không?`, .75, "hoi-tu-topo-yeu/1", "y", "khung"),
 b(r`(2)⇒(1): bạn có lấy $n_0$ là max của **hữu hạn** số $n_\alpha$ không?`, .75, "hoi-tu-topo-yeu/2", "y", "huuhan")],
r`**(1)⇒(2).** $f_\alpha:(X,\mathcal T)\to\mathbb R$ liên tục nên $x_n\to x$ kéo theo $f_\alpha(x_n)\to f_\alpha(x)$.

**(2)⇒(1).** Cho $U\in\mathcal T$, $x\in U$. Các tập $\bigcap_{\alpha\in H}f_\alpha^{-1}(G_\alpha)$, với $H\subset I$ hữu hạn và $G_\alpha$ mở trong $\mathbb R$, tạo thành cơ sở của $\mathcal T$, nên có một tập như vậy chứa $x$ và nằm trong $U$. Với mỗi $\alpha\in H$: $f_\alpha(x)\in G_\alpha$ mở và $f_\alpha(x_n)\to f_\alpha(x)$, nên có $n_\alpha$ để $f_\alpha(x_n)\in G_\alpha$ với mọi $n\ge n_\alpha$.

$H$ hữu hạn nên đặt được $n_0=\max_{\alpha\in H}n_\alpha$ (nếu $H=\varnothing$ thì $U=X$, lấy $n_0=1$). Với $n\ge n_0$: $x_n\in\bigcap_{\alpha\in H}f_\alpha^{-1}(G_\alpha)\subset U$. Vậy $x_n\to x$ trong $(X,\mathcal T)$.`, "Ngoài giáo trình");

Vt("docthem", "de-k1-2122-c5", "Đề kỳ 1 21–22, câu 5", "de", "Topo tích", "Trung bình", r`Cho $f:X\to Y$ là toàn ánh và là ánh xạ mở. Đặt $A=\{(x_1,x_2)\in X\times X\mid f(x_1)=f(x_2)\}$. Giả sử $A$ đóng trong $X\times X$. Chứng minh $Y$ là không gian $T_2$.`,
[r`Kéo hai điểm của $Y$ về $X$, tìm một hộp mở tránh $A$.`],
[b(r`Bạn có dùng **toàn ánh** để lấy $x_1,x_2$ với $f(x_i)=y_i$, và nói $(x_1,x_2)\notin A$ không?`, .5, "t2-qua-anh-xa-mo/0", "y", "giathiet"),
 b(r`Bạn có dùng $A$ đóng để có hộp $U_1\times U_2$ chứa $(x_1,x_2)$ và rời $A$ không?`, .75, "t2-qua-anh-xa-mo/1", "y", "giathiet"),
 b(r`Bạn có nói $f(U_1)$, $f(U_2)$ mở nhờ $f$ là ánh xạ mở không?`, .25, "t2-qua-anh-xa-mo/2", "y", "giathiet"),
 b(r`Bạn có chứng minh $f(U_1)\cap f(U_2)=\varnothing$ không?`, .5, "t2-qua-anh-xa-mo/2", "y", "khangdinh")],
r`Cho $y_1\ne y_2$ trong $Y$. $f$ toàn ánh nên có $x_1,x_2\in X$ với $f(x_1)=y_1$, $f(x_2)=y_2$. Vì $f(x_1)\neq f(x_2)$ nên $(x_1,x_2)\notin A$.

$A$ đóng nên $X\times X-A$ mở, do đó có $U_1\ni x_1$, $U_2\ni x_2$ mở trong $X$ với $(U_1\times U_2)\cap A=\varnothing$. Đặt $V_i=f(U_i)$. $f$ là ánh xạ mở nên $V_1,V_2$ mở, và $y_i\in V_i$.

Nếu có $y\in V_1\cap V_2$ thì $y=f(u_1)=f(u_2)$ với $u_1\in U_1$, $u_2\in U_2$, tức $(u_1,u_2)\in(U_1\times U_2)\cap A$, vô lí. Vậy $V_1\cap V_2=\varnothing$ và $Y$ là $T_2$.`, "Ngoài giáo trình (topo tích)");

/* ===== BÀI TẬP GIÁO TRÌNH: METRIC ===== */
Vt("ham", "gt-13", "Giáo trình, Câu 13", "gt", "Dãy hàm", "Dễ", r`Trên $X=C[-1,1]$ cho $d(x,y)=\max|x(t)-y(t)|$ và $\rho(x,y)=\int_{-1}^1|x(t)-y(t)|dt$. Cho $x_n(t)=n-n^3|t|$ khi $|t|\le\frac1{n^2}$ và $x_n(t)=0$ khi $\frac1{n^2}<|t|\le1$. Chứng minh $(x_n)$ hội tụ trên $(X,\rho)$ nhưng không hội tụ trên $(X,d)$.`,
[r`Vẽ hình: đáy và chiều cao của tam giác bằng bao nhiêu?`, r`Dãy hội tụ thì bị chặn.`],
[b(r`Bạn có tính $\rho(x_n,0)=\frac1n\to0$ không?`, .75, "cau-13/1", "y", "danhgia"),
 b(r`Bạn có loại **mọi** giới hạn theo $d$ (bằng tính không bị chặn, hoặc qua $\rho$) không?`, .75, "cau-13/2", "y", "gioihan")],
r`$x_n\ge0$ và đồ thị là tam giác đáy $\frac2{n^2}$, chiều cao $n$, nên $\rho(x_n,0)=\frac12\cdot\frac2{n^2}\cdot n=\frac1n\to0$. Vậy $x_n\to0$ trên $(X,\rho)$.

Giả sử $x_n\to x$ trên $(X,d)$. Khi đó $d(x_n,0)\le d(x_n,x)+d(x,0)$ bị chặn. Nhưng $d(x_n,0)=x_n(0)=n\to\infty$, mâu thuẫn. Vậy $(x_n)$ không hội tụ trên $(X,d)$.`);

Vt("ham", "gt-36", "Giáo trình, Câu 36", "gt", "Dãy Cauchy", "Trung bình", r`Cho dãy $(x_n)$ trong không gian metric $(X,d)$ thỏa $d(x_n,x_{n+1})\le\alpha_n$ với mọi $n\in\mathbb Z_+$, và $\sum_{n=1}^\infty\alpha_n<+\infty$. Chứng minh $(x_n)$ là dãy Cauchy. Cho ví dụ chứng tỏ thay giả thiết bằng $\alpha_n\to0$ thì kết luận sai.`,
[r`Cộng bất đẳng thức tam giác từ $n$ đến $m$.`],
[b(r`Bạn có viết $d(x_n,x_m)\le\sum_{k=n}^{m-1}\alpha_k$ với $m>n$ không?`, .5, "cau-36/0", "y", "khung"),
 b(r`Bạn có dùng phần đuôi của chuỗi hội tụ tiến về 0 để chọn $n_0$ không?`, .5, "cau-36/0", "y", "giathiet"),
 b(r`Bạn có cho dãy cụ thể, như $x_n=\ln n$, và kiểm tra cả hai ý không?`, .5, "dn-7-1/0", "y", "cuthe")],
r`Cho $\varepsilon>0$. Chuỗi $\sum\alpha_n$ hội tụ nên có $n_0$ để $\sum_{k=n_0}^\infty\alpha_k<\varepsilon$. Với $m>n\ge n_0$: $d(x_n,x_m)\le\sum_{k=n}^{m-1}d(x_k,x_{k+1})\le\sum_{k=n}^{m-1}\alpha_k<\varepsilon$. Trường hợp $m=n$ hiển nhiên. Vậy $(x_n)$ Cauchy.

Phản ví dụ: trong $\mathbb R$, $x_n=\ln n$ có $|x_{n+1}-x_n|=\ln(1+\frac1n)=\alpha_n\to0$. Nhưng $|x_{2n}-x_n|=\ln2$ với mọi $n$ nên dãy không Cauchy.`);

Vt("ham", "gt-42", "Giáo trình, Câu 14, 42", "gt", "Metric mới", "Trung bình", r`Cho $(X,d)$ là không gian metric, $\rho(x,y)=\ln[1+d(x,y)]$.

a) Chứng minh $\rho$ là metric trên $X$.

b) Chứng minh $(X,d)$ đầy đủ khi và chỉ khi $(X,\rho)$ đầy đủ.`,
[r`a) $(1+a)(1+b)\ge1+a+b$.`, r`b) $\ln(1+a)\le a$ và $d=e^\rho-1$.`],
[b(r`a) Bạn có kiểm tra $\rho(x,y)=0\iff x=y$ và đối xứng không?`, .5, "dn-metric/0", "tb", "truonghop"),
 b(r`a) Bạn có chứng minh bất đẳng thức tam giác qua $(1+a)(1+b)\ge1+a+b$ và hàm $\ln$ tăng không?`, .75, "dn-metric/1", "y", "khangdinh"),
 b(r`b) Bạn có chỉ ra hai metric có cùng dãy Cauchy không?`, .75, "cau-42/0", "y", "khung"),
 b(r`b) Bạn có chỉ ra hai metric có cùng dãy hội tụ rồi kết luận cả hai chiều không?`, .5, "cau-42/2", "y", "truonghop")],
r`**a)** $\rho\ge0$; $\rho(x,y)=0\iff d(x,y)=0\iff x=y$; $\rho$ đối xứng. Với $a=d(x,y)$, $b=d(y,z)$: $1+d(x,z)\le1+a+b\le(1+a)(1+b)$. Hàm $\ln$ tăng nên $\rho(x,z)\le\ln(1+a)+\ln(1+b)=\rho(x,y)+\rho(y,z)$.

**b)** Ta có $d=e^\rho-1$. Các hàm $s\mapsto\ln(1+s)$ và $s\mapsto e^s-1$ tăng, liên tục, bằng 0 tại 0. Do đó $d(x_n,x_m)\to0$ khi $n,m\to\infty$ khi và chỉ khi $\rho(x_n,x_m)\to0$: hai metric có cùng dãy Cauchy. Tương tự $d(x_n,x)\to0\iff\rho(x_n,x)\to0$: cùng dãy hội tụ, cùng giới hạn.

Nếu $(X,d)$ đầy đủ và $(x_n)$ Cauchy theo $\rho$ thì $(x_n)$ Cauchy theo $d$, hội tụ theo $d$, nên hội tụ theo $\rho$. Chiều ngược tương tự.`);

Vt("metric", "gt-20", "Giáo trình, Câu 20", "gt", "Vị trí điểm", "Dễ", r`Cho $(X,d)$ là không gian metric, $A\subset X$, $x\in X$. Chứng minh $x$ là điểm biên của $A$ khi và chỉ khi tồn tại dãy $(x_n)\subset A$ và dãy $(y_n)\subset X-A$ cùng hội tụ về $x$.`,
[r`Chọn $x_n$, $y_n$ trong $B(x,\frac1n)$.`],
[b(r`(⇒) Bạn có chọn $x_n\in B(x,\frac1n)\cap A$ và $y_n\in B(x,\frac1n)\cap(X-A)$, nói vì sao hai giao khác rỗng không?`, .5, "cau-20/1", "y", "khung"),
 b(r`(⇐) Bạn có chỉ ra mọi $B(x,r)$ cắt cả $A$ lẫn $X-A$ không?`, .5, "dn-vi-tri/2", "y", "luongtu")],
r`(⇒) $x$ là điểm biên nên với mỗi $n$, $B(x,\frac1n)$ cắt $A$ và cắt $X-A$. Chọn $x_n\in B(x,\frac1n)\cap A$, $y_n\in B(x,\frac1n)\cap(X-A)$. Vì $d(x_n,x)<\frac1n$, $d(y_n,x)<\frac1n$ nên $x_n\to x$, $y_n\to x$.

(⇐) Cho $r>0$. $x_n\to x$ nên có $n$ với $x_n\in B(x,r)$, do đó $B(x,r)\cap A\neq\varnothing$. Tương tự $B(x,r)\cap(X-A)\ne\varnothing$. Vậy $x$ là điểm biên của $A$.`);

Vt("metric", "gt-28", "Giáo trình, Câu 28", "gt", "Mở, đóng", "Trung bình", r`Trên $C[a,b]$ với metric $d(x,y)=\max|x(t)-y(t)|$, cho $x_0\in C[a,b]$. Chứng minh:

(1) $F=\{x\mid x(t)\le x_0(t)\ \forall t\in[a,b]\}$ là tập đóng.

(2) $G=\{x\mid x(t)>x_0(t)\ \forall t\in[a,b]\}$ là tập mở.`,
[r`(2) Bán kính quả cầu lấy từ giá trị **nhỏ nhất** của $x-x_0$.`],
[b(r`(1) Bạn có lấy dãy trong $F$ hội tụ và qua giới hạn tại từng $t$ không?`, .75, "cau-28/0", "y", "khung"),
 b(r`(2) Bạn có nói $r=\min(x-x_0)>0$ tồn tại nhờ hàm liên tục trên $[a,b]$ **compact** không?`, .75, "cau-28/1", "y", "giathiet"),
 b(r`(2) Bạn có kiểm tra $B(x,r)\subset G$ không?`, .5, "cau-28/2", "y", "khangdinh")],
r`**(1)** Cho $x_n\in F$, $x_n\to x$ theo $d$. Với mỗi $t\in[a,b]$: $|x_n(t)-x(t)|\le d(x_n,x)\to0$ và $x_n(t)\le x_0(t)$, nên $x(t)\le x_0(t)$. Vậy $x\in F$ và $F$ đóng.

**(2)** Cho $x\in G$. Hàm $x-x_0$ liên tục, dương trên $[a,b]$ compact nên đạt giá trị nhỏ nhất $r>0$. Cho $y\in B(x,r)$. Với mọi $t$: $y(t)>x(t)-r\ge x(t)-(x(t)-x_0(t))=x_0(t)$. Vậy $y\in G$, tức $B(x,r)\subset G$ và $G$ mở.`);

Vt("metric", "gt-37", "Giáo trình, Câu 37", "gt", "Khoảng cách đến tập", "Trung bình", r`Cho $(X,d)$ là không gian metric, $A,B$ là hai tập con khác rỗng của $X$.

a) Chứng minh $G=\{x\in X\mid d(x,A)<d(x,B)\}$ là tập mở.

b) Giả sử $A\cap\overline B=\overline A\cap B=\varnothing$. Chứng minh có $U\supset A$, $V\supset B$ mở và $U\cap V=\varnothing$.`,
[r`$x\mapsto d(x,A)$ là ánh xạ Lipschitz.`, r`b) Dùng ngay tập $G$ và tập đối xứng của nó.`],
[b(r`a) Bạn có chứng minh (hoặc trích rõ) $x\mapsto d(x,A)$ liên tục không?`, .5, "cau-27/1", "y", "giathiet"),
 b(r`a) Bạn có viết $G$ thành ảnh ngược của một tập mở không?`, .5, "cau-37/1", "y", "khung"),
 b(r`b) Bạn có chọn $U=G$, $V=\{x\mid d(x,B)<d(x,A)\}$ và chỉ ra chúng rời nhau không?`, .5, "cau-37/0", "y", "khung"),
 b(r`b) Bạn có chứng minh $A\subset U$ nhờ $x\notin\overline B$ (chứ không chỉ $x\notin B$) không?`, .5, "cau-37/2", "y", "giathiet")],
r`**a)** Ta có $|d(x,A)-d(y,A)|\le d(x,y)$ (Câu 27), tương tự với $B$, nên $h(x)=d(x,B)-d(x,A)$ liên tục trên $X$. $G=h^{-1}((0,\infty))$ là ảnh ngược của tập mở nên mở.

**b)** Đặt $U=\{x\mid d(x,A)<d(x,B)\}$, $V=\{x\mid d(x,B)<d(x,A)\}$. Theo a) cả hai mở, và rõ ràng rời nhau. Cho $x\in A$: $d(x,A)=0$. Vì $A\cap\overline B=\varnothing$ nên $x\notin\overline B$, do đó $d(x,B)>0$. Vậy $x\in U$ và $A\subset U$. Tương tự, từ $\overline A\cap B=\varnothing$ suy ra $B\subset V$.`, "Giáo trình không nói A, B khác rỗng, ở đây ghi rõ để d(x, A), d(x, B) có nghĩa");

/* ===== CANTOR, BAIRE, ÁNH XẠ CO ===== */
Vt("co", "gt-44", "Giáo trình, Câu 44", "gt", "Đầy đủ", "Khó", r`Cho $(X,d)$ là không gian metric. Chứng minh hai mệnh đề sau tương đương:

(1) $(X,d)$ đầy đủ.

(2) Với mọi dãy giảm $(A_n)$ các tập đóng khác rỗng có $\operatorname{diam}A_n\to0$ thì $\bigcap_{n=1}^\infty A_n\neq\varnothing$.`,
[r`(1)⇒(2): chọn $x_n\in A_n$.`, r`(2)⇒(1): lấy bao đóng của các đuôi dãy.`],
[b(r`(1)⇒(2): bạn có chứng minh $(x_n)$ Cauchy từ $\operatorname{diam}A_n\to0$ không?`, .75, "cau-44/0", "y", "khung"),
 b(r`(1)⇒(2): bạn có chỉ ra giới hạn thuộc **mọi** $A_N$ nhờ tính đóng và dãy giảm không?`, .75, "cau-44/1", "y", "luongtu"),
 b(r`(2)⇒(1): bạn có đặt $A_n=\overline{\{x_k\mid k\ge n\}}$ và nói vì sao đường kính tiến về 0 không?`, .75, "cau-44/2", "y", "khung"),
 b(r`(2)⇒(1): bạn có chứng minh điểm chung là giới hạn của dãy không?`, .75, "cau-44/2", "y", "khangdinh")],
r`**(1)⇒(2).** Chọn $x_n\in A_n$. Với $m\ge n$: $x_m,x_n\in A_n$ nên $d(x_n,x_m)\le\operatorname{diam}A_n\to0$. Vậy $(x_n)$ Cauchy, và $x_n\to x$ do $X$ đầy đủ. Cố định $N$. Với $n\ge N$: $x_n\in A_n\subset A_N$, mà $A_N$ đóng nên $x\in A_N$. Vì $N$ tùy ý, $x\in\bigcap A_n$.

**(2)⇒(1).** Cho $(x_n)$ Cauchy. Đặt $E_n=\{x_k\mid k\ge n\}$, $A_n=\overline{E_n}$. $(A_n)$ là dãy giảm các tập đóng khác rỗng. Cho $\varepsilon>0$, có $n_0$ để $d(x_k,x_l)<\varepsilon$ khi $k,l\ge n_0$, nên $\operatorname{diam}A_n=\operatorname{diam}E_n\le\varepsilon$ khi $n\ge n_0$. Vậy $\operatorname{diam}A_n\to0$.

Theo (2) có $x\in\bigcap A_n$. Vì $x,x_n\in A_n$ nên $d(x_n,x)\le\operatorname{diam}A_n\to0$. Vậy $x_n\to x$ và $X$ đầy đủ.

Nhận xét: điểm chung ở (2) là duy nhất, vì hai điểm chung $u,v$ có $d(u,v)\le\operatorname{diam}A_n\to0$.`);

Vt("co", "gt-49", "Giáo trình, Câu 49", "gt", "Baire", "Khó", r`Cho $(X,d)$ là không gian metric đầy đủ và $(G_n)$ là dãy các tập mở trù mật trong $X$. Chứng minh $\bigcap_{n=1}^\infty G_n$ trù mật trong $X$.`,
[r`Cho một quả cầu bất kỳ, nhốt một điểm vào các quả cầu đóng nhỏ dần.`],
[b(r`Bạn có bắt đầu từ một quả cầu $B(x,r)$ **bất kỳ** không?`, .25, "cau-49/0", "y", "luongtu"),
 b(r`Bạn có dựng quy nạp $\overline B(x_{n+1},r_{n+1})\subset G_{n+1}\cap B(x_n,r_n)$, $r_n<\frac1n$, và nói vì sao dựng được không?`, 1, "cau-49/1", "y", "khung"),
 b(r`Bạn có chứng minh dãy tâm Cauchy và dùng $X$ đầy đủ không?`, .75, "cau-48/0", "y", "giathiet"),
 b(r`Bạn có chỉ ra giới hạn thuộc mọi $G_n$ và thuộc $B(x,r)$ không?`, .5, "cau-49/2", "y", "khangdinh")],
r`Cho quả cầu $B(x,r)$ bất kỳ. Ta tìm một điểm của $\bigcap G_n$ trong đó.

$G_1$ mở, trù mật nên $G_1\cap B(x,r)$ là tập mở khác rỗng, chứa một quả cầu đóng $\overline B(x_1,r_1)$ với $0<r_1<1$. Giả sử đã có $\overline B(x_n,r_n)$. $G_{n+1}\cap B(x_n,r_n)$ mở, khác rỗng vì $G_{n+1}$ trù mật, nên chứa $\overline B(x_{n+1},r_{n+1})$ với $0<r_{n+1}<\frac1{n+1}$.

Với $m\ge n$: $x_m\in\overline B(x_n,r_n)$ nên $d(x_n,x_m)\le r_n<\frac1n$. Vậy $(x_n)$ Cauchy, $x_n\to y$ do $X$ đầy đủ. Với mỗi $n$, $\overline B(x_n,r_n)$ đóng và chứa $x_m$ với mọi $m\ge n$ nên $y\in\overline B(x_n,r_n)\subset G_n$. Hơn nữa $y\in\overline B(x_1,r_1)\subset B(x,r)$. Vậy $y\in B(x,r)\cap\bigcap G_n$ và $\bigcap G_n$ trù mật.`);

Vt("co", "gt-46", "Giáo trình, Câu 38, 46", "gt", "Điểm bất động", "Khó", r`Cho $f:\mathbb R^2\to\mathbb R$ liên tục và có $M>0$ sao cho $|f(t,u)-f(t,v)|\le M|u-v|$ với mọi $t,u,v\in\mathbb R$. Cho $b\in\mathbb R$. Chứng minh bài toán $x'(t)=f(t,x(t))$ trên $[0,1]$, $x(0)=b$ có duy nhất nghiệm $x\in C^1[0,1]$.`,
[r`Viết thành phương trình tích phân $x=F(x)$.`, r`Dùng metric $d(x,y)=\max e^{-at}|x(t)-y(t)|$ với $a>M$.`],
[b(r`Bạn có chứng minh bài toán tương đương $x=F(x)$, $F(x)(t)=b+\int_0^tf(s,x(s))ds$ không?`, .75, "cau-46/0", "y", "khung"),
 b(r`Bạn có nói $C[0,1]$ với metric có trọng số đầy đủ, và vì sao không?`, .5, "cau-12/2", "y", "giathiet"),
 b(r`Bạn có ước lượng ra hệ số $\frac Ma$ không?`, 1, "cau-38/2", "y", "danhgia"),
 b(r`Bạn có chọn $a>M$ rồi áp dụng Banach cho cả tồn tại và duy nhất không?`, .75, "cau-46/1", "y", "khung")],
r`**Đưa về điểm bất động.** Với $x\in C[0,1]$ đặt $F(x)(t)=b+\int_0^tf(s,x(s))ds$; $F(x)\in C[0,1]$. Nếu $x\in C^1$ là nghiệm thì lấy tích phân được $x=F(x)$. Ngược lại nếu $x\in C[0,1]$, $x=F(x)$ thì $x(0)=b$, và vì $s\mapsto f(s,x(s))$ liên tục nên $x$ khả vi với $x'(t)=f(t,x(t))$ liên tục, tức $x\in C^1[0,1]$ là nghiệm.

**Không gian đầy đủ.** Lấy $a>M$ và $d(x,y)=\max_{t\in[0,1]}e^{-at}|x(t)-y(t)|$. Gọi $d_0$ là metric max. Vì $e^{-a}\le e^{-at}\le1$ nên $e^{-a}d_0\le d\le d_0$. $(C[0,1],d_0)$ đầy đủ và $d$ so sánh được với $d_0$ nên $(C[0,1],d)$ đầy đủ.

**$F$ co.** Với $x,y\in C[0,1]$, $t\in[0,1]$: $|F(x)(t)-F(y)(t)|\le M\int_0^t|x(s)-y(s)|ds\le M\,d(x,y)\int_0^te^{as}ds\le\frac Mae^{at}d(x,y)$. Nhân $e^{-at}$ rồi lấy max: $d(F(x),F(y))\le\frac Ma\,d(x,y)$, với $\frac Ma<1$.

Theo định lí Banach, $F$ có duy nhất điểm bất động, tức bài toán có duy nhất nghiệm.`);

/* ===== COMPACT METRIC ===== */
Vt("htbc", "gt-54", "Giáo trình, Câu 54", "gt", "Compact", "Dễ", r`Trong không gian metric $X$ cho dãy $x_n\to a\in X$. Chứng minh $A=\{x_n\mid n\in\mathbb Z_+\}\cup\{a\}$ compact. Tập $\{x_n\mid n\in\mathbb Z_+\}$ có luôn compact không?`,
[r`Trong một phủ mở, tập chứa $a$ đã chứa gần hết dãy.`],
[b(r`Bạn có bắt đầu từ phủ mở bất kỳ và chọn tập chứa $a$ trước không?`, .5, "cau-54/0", "y", "khung"),
 b(r`Bạn có phủ hữu hạn số hạng còn lại rồi kết luận không?`, .5, "cau-54/1", "y", "huuhan"),
 b(r`Bạn có trả lời **Không** và cho ví dụ cụ thể như $x_n=\frac1n$ không?`, .5, "dl-8-8/0", "y", "cuthe")],
r`Cho $(V_\alpha)_{\alpha\in I}$ là phủ mở của $A$. Có $\alpha_0$ với $a\in V_{\alpha_0}$. Vì $x_n\to a$ nên có $n_0$ để $x_n\in V_{\alpha_0}$ với mọi $n\ge n_0$. Với mỗi $k<n_0$ chọn $\alpha_k$ sao cho $x_k\in V_{\alpha_k}$. Khi đó $A\subset V_{\alpha_0}\cup V_{\alpha_1}\cup\dots\cup V_{\alpha_{n_0-1}}$. Vậy $A$ compact.

Không. Trong $\mathbb R$, $\{\frac1n\mid n\in\mathbb Z_+\}$ có điểm dính $0$ không thuộc tập nên không đóng, do đó không compact.`);

Vt("htbc", "gt-60", "Giáo trình, Câu 60", "gt", "Compact", "Trung bình", r`Cho $(X,d)$ là không gian metric, $A,B$ là hai tập con khác rỗng, $A$ compact. Đặt $d(A,B)=\inf\{d(a,b)\mid a\in A,\ b\in B\}$.

(1) Chứng minh có $x_0\in A$ với $d(x_0,B)=d(A,B)$.

(2) Chứng minh nếu $B$ đóng và $A\cap B=\varnothing$ thì $d(A,B)>0$. Cho ví dụ chứng tỏ thay "$A$ compact" bằng "$A$ đóng" thì sai.`,
[r`Hàm $x\mapsto d(x,B)$ liên tục trên $A$ compact.`],
[b(r`(1) Bạn có nói $x\mapsto d(x,B)$ liên tục nên đạt min trên $A$ compact không?`, .5, "cau-60/0", "y", "giathiet"),
 b(r`(1) Bạn có giải thích vì sao min đó bằng $d(A,B)$ không?`, .25, "cau-60/0", "tb", "khangdinh"),
 b(r`(2) Bạn có dùng $B$ đóng: $d(x_0,B)=0$ kéo theo $x_0\in\overline B=B$ không?`, .75, "cau-60/1", "y", "giathiet"),
 b(r`(2) Bạn có cho hai tập đóng rời nhau cụ thể có khoảng cách 0 không?`, .5, "cau-60/1", "y", "cuthe")],
r`**(1)** Hàm $\varphi(x)=d(x,B)$ thỏa $|\varphi(x)-\varphi(y)|\le d(x,y)$ nên liên tục. $A$ compact khác rỗng nên có $x_0\in A$ với $\varphi(x_0)=\min_A\varphi$. Mặt khác $\min_{a\in A}d(a,B)=\inf_{a\in A}\inf_{b\in B}d(a,b)=d(A,B)$. Vậy $d(x_0,B)=d(A,B)$.

**(2)** Giả sử $d(A,B)=0$. Theo (1), $d(x_0,B)=0$ nên $x_0\in\overline B=B$. Vậy $x_0\in A\cap B$, vô lí. Do đó $d(A,B)>0$.

Phản ví dụ trong $\mathbb R$: $A=\mathbb Z_+$, $B=\{n+\frac1n\mid n\ge2\}$ đóng, rời nhau, nhưng $d(n,n+\frac1n)=\frac1n\to0$ nên $d(A,B)=0$.`);

Vt("htbc", "gt-61", "Giáo trình, Câu 61", "gt", "Compact", "Khó", r`Cho $(X,d)$ là không gian metric, $A$ là tập con compact và $\{V_\alpha\}_{\alpha\in I}$ là một phủ mở của $A$. Chứng minh có $r>0$ sao cho nếu $B\subset A$, $B\neq\varnothing$ và $\operatorname{diam}B<r$ thì có $\alpha_0\in I$ với $B\subset V_{\alpha_0}$.`,
[r`Phản chứng với $r=\frac1n$.`],
[b(r`Bạn có phủ định đúng: với **mỗi** $n$ có $B_n$, $\operatorname{diam}B_n<\frac1n$, không nằm trong $V_\alpha$ nào không?`, .5, "cau-61/0", "y", "luongtu"),
 b(r`Bạn có chọn $x_n\in B_n$ và rút $x_{n_k}\to x\in A$ nhờ compact không?`, .5, "cau-61/1", "y", "giathiet"),
 b(r`Bạn có lấy $V_{\alpha_0}\ni x$ và quả cầu $B(x,\varepsilon)\subset V_{\alpha_0}$ không?`, .25, "cau-61/1", "y", "khung"),
 b(r`Bạn có chứng minh $B_{n_k}\subset B(x,\varepsilon)$ khi $k$ đủ lớn, bằng tam giác, không?`, .75, "cau-61/2", "y", "danhgia")],
r`Giả sử không có $r$ nào như vậy. Khi đó với mỗi $n\in\mathbb Z_+$ có $B_n\subset A$, $B_n\neq\varnothing$, $\operatorname{diam}B_n<\frac1n$ mà $B_n\not\subset V_\alpha$ với mọi $\alpha$. Chọn $x_n\in B_n$.

$A$ compact nên có dãy con $x_{n_k}\to x\in A$. Có $\alpha_0$ với $x\in V_{\alpha_0}$, và $\varepsilon>0$ với $B(x,\varepsilon)\subset V_{\alpha_0}$. Chọn $k$ sao cho $\frac1{n_k}<\frac\varepsilon2$ và $d(x_{n_k},x)<\frac\varepsilon2$. Với $y\in B_{n_k}$: $d(y,x)\le d(y,x_{n_k})+d(x_{n_k},x)<\frac1{n_k}+\frac\varepsilon2<\varepsilon$. Vậy $B_{n_k}\subset B(x,\varepsilon)\subset V_{\alpha_0}$, mâu thuẫn.`);

Vt("htbc", "gt-63", "Giáo trình, Câu 63", "gt", "Điểm bất động", "Trung bình", r`Cho $(X,d)$ là không gian metric compact khác rỗng, $f:X\to X$ thỏa $d(f(x),f(y))<d(x,y)$ với mọi $x\ne y$.

a) Chứng minh $g(x)=d(x,f(x))$ đạt giá trị nhỏ nhất trên $X$.

b) Chứng minh $f$ có duy nhất điểm bất động.

c) Cho ví dụ chứng tỏ thay "compact" bằng "đầy đủ" thì b) sai.`,
[r`b) Nếu $x_0\neq f(x_0)$ thì tính $g(f(x_0))$.`, r`c) Tìm hàm trên $[1,\infty)$ luôn lớn hơn $x$.`],
[b(r`a) Bạn có chứng minh $g$ liên tục (nhờ $f$ liên tục) rồi dùng $X$ compact không?`, .75, "cau-34/0", "y", "giathiet"),
 b(r`b) Bạn có giả sử $f(x_0)\neq x_0$ và chỉ ra $g(f(x_0))<g(x_0)$ không?`, .5, "cau-63/1", "y", "khung"),
 b(r`b) Bạn có chứng minh duy nhất không?`, .25, "cau-63/2", "y", "truonghop"),
 b(r`c) Bạn có cho ví dụ cụ thể và kiểm tra **cả ba** điều: đầy đủ, giảm khoảng cách, không có điểm bất động không?`, 1, "cau-63/0", "y", "cuthe")],
r`**a)** $d(f(x),f(y))\le d(x,y)$ với mọi $x,y$ nên $f$ liên tục. $|g(x)-g(y)|\le d(x,y)+d(f(x),f(y))\le2d(x,y)$ nên $g$ liên tục. $X$ compact, khác rỗng nên có $x_0$ với $g(x_0)=\min_Xg$.

**b)** Nếu $f(x_0)\ne x_0$ thì $g(f(x_0))=d(f(x_0),f(f(x_0)))<d(x_0,f(x_0))=g(x_0)$, trái với tính nhỏ nhất. Vậy $f(x_0)=x_0$. Nếu $u\neq v$ đều bất động thì $d(u,v)=d(f(u),f(v))<d(u,v)$, vô lí. Vậy điểm bất động duy nhất.

**c)** $X=[1,\infty)$ đóng trong $\mathbb R$ nên đầy đủ, $f(x)=x+\frac1x$ biến $X$ vào $X$. Với $x\ne y$: $|f(x)-f(y)|=|x-y|\left(1-\frac1{xy}\right)<|x-y|$ vì $xy\ge1$ và $1-\frac1{xy}\in[0,1)$. Nhưng $f(x)>x$ với mọi $x$ nên $f$ không có điểm bất động.`);

Vt("htbc", "gt-64", "Giáo trình, Câu 64", "gt", "Compact", "Khó", r`Cho $(X,d)$ là không gian metric compact, $f:X\to X$ thỏa $d(f(x),f(y))=d(x,y)$ với mọi $x,y\in X$. Chứng minh $f$ là song ánh. Kết luận còn đúng không nếu bỏ giả thiết compact?`,
[r`Giả sử có $x\notin f(X)$. Xét dãy $x,f(x),f(f(x)),\dots$`],
[b(r`Bạn có chứng minh $f$ đơn ánh không?`, .25, "cau-64/2", "tb", "truonghop"),
 b(r`Bạn có nói $f(X)$ compact, do đó đóng, nên $d(x,f(X))=\varepsilon>0$ không?`, .5, "cau-64/0", "y", "giathiet"),
 b(r`Bạn có chứng minh $d(x_n,x_m)\ge\varepsilon$ với mọi $n\ne m$ không?`, .5, "cau-64/1", "y", "khung"),
 b(r`Bạn có nêu mâu thuẫn với tính compact không?`, .25, "cau-64/2", "y", "khung"),
 b(r`Bạn có cho phản ví dụ cụ thể khi bỏ compact không?`, .5, "cau-64/1", "y", "cuthe")],
r`**Đơn ánh.** $f(x)=f(y)$ thì $d(x,y)=d(f(x),f(y))=0$ nên $x=y$.

**Toàn ánh.** $f$ liên tục nên $f(X)$ compact, do đó đóng. Giả sử có $x\in X-f(X)$. Khi đó $\varepsilon=d(x,f(X))>0$. Đặt $x_0=x$, $x_{n+1}=f(x_n)$. Với $m>n\ge0$: áp dụng giả thiết $n$ lần, $d(x_n,x_m)=d(x_0,x_{m-n})\ge\varepsilon$ vì $x_{m-n}\in f(X)$. Dãy $(x_n)$ có mọi khoảng cách đôi một $\ge\varepsilon$ nên không có dãy con Cauchy, do đó không có dãy con hội tụ, trái $X$ compact. Vậy $f(X)=X$.

**Bỏ compact thì sai:** $X=[0,\infty)$, $f(x)=x+1$ bảo toàn khoảng cách nhưng $0\notin f(X)$.`);

Vt("tich", "gt-65", "Giáo trình, Câu 65, 57", "gt", "Ánh xạ đóng", "Trung bình", r`Cho $X$ là không gian metric, $Y$ là không gian metric compact.

a) Chứng minh phép chiếu $p_1:X\times Y\to X$ là ánh xạ đóng.

b) Dùng a) chứng minh: nếu $f:X\to Y$ có đồ thị $G_f$ đóng thì $f$ liên tục.`,
[r`b) Với $B$ đóng trong $Y$, viết $f^{-1}(B)$ thành hình chiếu của một tập đóng.`],
[b(r`a) Bạn có lấy $x_n\in p_1(F)$, $x_n\to x$ và chọn $y_n$ với $(x_n,y_n)\in F$ không?`, .5, "cau-65/0", "y", "khung"),
 b(r`a) Bạn có rút $y_{n_k}\to y$ nhờ $Y$ compact và dùng $F$ đóng không?`, .5, "cau-65/1", "y", "giathiet"),
 b(r`b) Bạn có viết $f^{-1}(B)=p_1(G_f\cap(X\times B))$ và chứng minh đẳng thức này không?`, .75, "cau-65/1", "y", "khung"),
 b(r`b) Bạn có kết luận bằng tiêu chuẩn ảnh ngược của tập đóng không?`, .25, "dl-2-2/2", "y", "giathiet")],
r`**a)** Cho $F$ đóng trong $X\times Y$, $(x_n)\subset p_1(F)$, $x_n\to x$. Có $y_n\in Y$ với $(x_n,y_n)\in F$. $Y$ compact nên có dãy con $y_{n_k}\to y\in Y$. Khi đó $(x_{n_k},y_{n_k})\to(x,y)$, và $F$ đóng nên $(x,y)\in F$. Vậy $x=p_1(x,y)\in p_1(F)$ và $p_1(F)$ đóng.

**b)** Cho $B$ đóng trong $Y$. $X\times B=p_2^{-1}(B)$ đóng, nên $G_f\cap(X\times B)$ đóng. Ta có $x\in p_1(G_f\cap(X\times B))$ khi và chỉ khi có $y\in B$ với $y=f(x)$, tức $f(x)\in B$. Vậy $f^{-1}(B)=p_1(G_f\cap(X\times B))$, đóng theo a). Ảnh ngược của mọi tập đóng là đóng nên $f$ liên tục.`);

/* ===== KHÔNG GIAN TOPO ===== */
Vt("tapla", "gt-70", "Giáo trình, Câu 70", "gt", "Họ tập lạ", "Dễ", r`Cho $(X,\mathcal T)$ là không gian topo, $X\neq\varnothing$, $a\notin X$. Đặt $Y=X\cup\{a\}$ và $\mathcal T_0=\mathcal T\cup\{Y\}$.

a) Chứng minh $\mathcal T_0$ là topo trên $Y$.

b) Chứng minh $(Y,\mathcal T_0)$ không là $T_2$ nhưng compact.`,
[r`Tập mở nào chứa $a$?`],
[b(r`a) Bạn có chia trường hợp có tập bằng $Y$ hay không, cho cả hợp và giao không?`, 1, "cau-70/0", "y", "truonghop"),
 b(r`b) Bạn có nói tập mở duy nhất chứa $a$ là $Y$, rồi kết luận không $T_2$ với một cặp điểm không?`, .5, "cau-70/1", "y", "cuthe"),
 b(r`b) Bạn có chứng minh compact: phủ mở nào cũng chứa $Y$ không?`, .5, "dn-compact/1", "y", "khung")],
r`**a)** $\varnothing\in\mathcal T\subset\mathcal T_0$, $Y\in\mathcal T_0$. Hợp: nếu trong họ có $Y$ thì hợp bằng $Y$; nếu không, mọi tập thuộc $\mathcal T$ nên hợp thuộc $\mathcal T$. Giao hai tập: nếu một tập là $Y$ thì giao là tập kia; nếu không, giao thuộc $\mathcal T$.

**b)** Các tập thuộc $\mathcal T$ không chứa $a$, nên $Y$ là tập mở duy nhất chứa $a$. Lấy $x\in X$. Nếu $U\ni a$, $V\ni x$ mở thì $U=Y$ và $U\cap V=V\neq\varnothing$. Vậy $Y$ không là $T_2$.

Cho phủ mở của $Y$. Có một tập của phủ chứa $a$, tập đó bằng $Y$, và riêng nó đã phủ $Y$. Vậy $Y$ compact.`);

Vt("tapla", "gt-81", "Giáo trình, Câu 69, 81, 82", "gt", "Họ tập lạ", "Trung bình", r`Cho $X$ là tập không đếm được, $\mathcal T=\{\varnothing\}\cup\{G\subset X\mid X-G\text{ đếm được}\}$.

a) Chứng minh $\mathcal T$ là topo, và $(X,\mathcal T)$ không là $T_2$.

b) Chứng minh $A\subset X$ trù mật khi và chỉ khi $A$ không đếm được. Không gian này có khả li không?

c) Cho $x_0\in X$ và $A=X-\{x_0\}$. Chứng minh $x_0\in\overline A$ nhưng không có dãy nào trong $A$ hội tụ về $x_0$.`,
[r`c) Bỏ khỏi $X$ mọi số hạng của dãy thì còn lại một tập mở.`],
[b(r`a) Bạn có chứng minh topo bằng phần bù, tách riêng $\varnothing$ không?`, .75, "cau-68/0", "y", "truonghop"),
 b(r`a) Bạn có chỉ ra hai tập mở khác rỗng luôn cắt nhau không?`, .5, "cau-81/0", "y", "khung"),
 b(r`b) Bạn có chứng minh cả hai chiều không?`, .75, "cau-81/1", "y", "truonghop"),
 b(r`b) Bạn có kết luận **không** khả li không?`, .25, "dn-tru-mat/1", "y", "khung"),
 b(r`c) Bạn có chứng minh $x_0\in\overline A$ và dùng tập mở $X-\{x_n\mid n\in\mathbb Z_+\}$ để loại mọi dãy không?`, .75, "cau-81/2", "y", "khung")],
r`**a)** $\varnothing,X\in\mathcal T$. Hợp: bỏ các tập rỗng; nếu còn $G_{\alpha_0}\ne\varnothing$ thì $X-\bigcup G_\alpha\subset X-G_{\alpha_0}$ đếm được. Giao: nếu có tập rỗng thì giao rỗng; nếu không, $X-(G_1\cap G_2)=(X-G_1)\cup(X-G_2)$ đếm được. Vậy $\mathcal T$ là topo. Hai tập mở khác rỗng $G_1,G_2$ có $X-(G_1\cap G_2)$ đếm được, mà $X$ không đếm được nên $G_1\cap G_2\neq\varnothing$. Vậy không tách được hai điểm nào và $X$ không là $T_2$.

**b)** Nếu $A$ đếm được thì $X-A$ mở, khác rỗng và không cắt $A$, nên $A$ không trù mật. Nếu $A$ không đếm được, cho $G$ mở khác rỗng: $X-G$ đếm được nên $A\not\subset X-G$, tức $A\cap G\neq\varnothing$; $A$ trù mật. Do đó không có tập đếm được nào trù mật: $X$ không khả li.

**c)** $A$ không đếm được nên trù mật, $x_0\in X=\overline A$. Cho dãy $(x_n)\subset A$. $U=X-\{x_n\mid n\in\mathbb Z_+\}$ có phần bù đếm được nên mở, và $x_0\in U$ vì $x_n\neq x_0$. Nhưng không $x_n$ nào thuộc $U$, nên $x_n\not\to x_0$.`);

Vt("tapla", "gt-87", "Giáo trình, Câu 87, 88", "gt", "Trù mật", "Trung bình", r`Cho $X$ là không gian topo, $V$ là tập mở, $A\subset X$.

a) Chứng minh $V\cap\overline A\subset\overline{V\cap A}$.

b) Giả sử $A$ trù mật và $V$ cũng trù mật. Chứng minh $V\cap A$ trù mật.

c) Cho ví dụ chứng tỏ b) sai nếu bỏ giả thiết $V$ mở.`,
[r`a) Cho $W$ mở chứa $x$. Xét $W\cap V$.`],
[b(r`a) Bạn có xét $W\cap V$ và nói nó mở, chứa $x$ không?`, .5, "cau-87/0", "y", "khung"),
 b(r`a) Bạn có kết luận $W\cap(V\cap A)\ne\varnothing$ với **mọi** $W$ không?`, .5, "cau-87/1", "y", "luongtu"),
 b(r`b) Bạn có làm lần lượt: $G\cap V\neq\varnothing$ mở, rồi cắt $A$ không?`, 1, "cau-88/1", "y", "khung"),
 b(r`c) Bạn có cho hai tập trù mật cụ thể có giao rỗng không?`, .5, "cau-88/1", "y", "cuthe")],
r`**a)** Cho $x\in V\cap\overline A$ và $W$ mở chứa $x$. $W\cap V$ mở và chứa $x$, mà $x\in\overline A$, nên $(W\cap V)\cap A\neq\varnothing$, tức $W\cap(V\cap A)\ne\varnothing$. Vậy $x\in\overline{V\cap A}$.

**b)** Cho $G$ mở khác rỗng. $V$ trù mật nên $G\cap V\neq\varnothing$; tập này mở. $A$ trù mật nên $(G\cap V)\cap A\neq\varnothing$. Vậy $G$ cắt $V\cap A$, tức $V\cap A$ trù mật.

**c)** Trong $\mathbb R$: $V=\mathbb Q$, $A=\mathbb R-\mathbb Q$ đều trù mật nhưng $V\cap A=\varnothing$.`);

Vt("tapla", "gt-89", "Giáo trình, Câu 89", "gt", "Trù mật", "Trung bình", r`Tập $A$ trong không gian topo $X$ gọi là không đâu trù mật nếu $\operatorname{Int}\overline A=\varnothing$. Chứng minh $A$ không đâu trù mật khi và chỉ khi với mọi tập mở $V\neq\varnothing$ có tập mở $U\neq\varnothing$, $U\subset V$ và $U\cap A=\varnothing$. $\mathbb Z$ và $\mathbb Q$ có không đâu trù mật trong $\mathbb R$ không?`,
[r`(⇒) Thử $U=V-\overline A$.`],
[b(r`(⇒) Bạn có lấy $U=V-\overline A$, nói vì sao mở và khác rỗng không?`, .75, "cau-89/0", "y", "khung"),
 b(r`(⇐) Bạn có áp dụng cho $V=\operatorname{Int}\overline A$ rồi chỉ ra mâu thuẫn không?`, .75, "cau-89/1", "y", "khung"),
 b(r`Bạn có trả lời đúng: $\mathbb Z$ có, $\mathbb Q$ không, kèm lí do không?`, .5, "dl-1-4/1", "y", "cuthe")],
r`(⇒) Cho $V$ mở khác rỗng. $U=V-\overline A=V\cap(X-\overline A)$ mở. Nếu $U=\varnothing$ thì $V\subset\overline A$, nên $V\subset\operatorname{Int}\overline A=\varnothing$, vô lí. Vậy $U\neq\varnothing$, $U\subset V$ và $U\cap A=\varnothing$.

(⇐) Giả sử $V=\operatorname{Int}\overline A\neq\varnothing$. Có $U$ mở khác rỗng, $U\subset V\subset\overline A$, $U\cap A=\varnothing$. Lấy $x\in U$: $x\in\overline A$ và $U$ là tập mở chứa $x$ nên $U\cap A\neq\varnothing$, mâu thuẫn. Vậy $\operatorname{Int}\overline A=\varnothing$.

$\mathbb Z$ đóng trong $\mathbb R$ và không chứa khoảng nào nên $\operatorname{Int}\overline{\mathbb Z}=\varnothing$: không đâu trù mật. $\overline{\mathbb Q}=\mathbb R$ nên $\operatorname{Int}\overline{\mathbb Q}=\mathbb R\ne\varnothing$: $\mathbb Q$ không phải tập không đâu trù mật.`);

/* ===== ÁNH XẠ LIÊN TỤC ===== */
Vt("dd1", "gt-75", "Giáo trình, Câu 75", "gt", "DD1 và dãy", "Dễ", r`Trong không gian topo $X$ cho dãy $(x_n)$ và điểm $x$. Giả sử mọi dãy con của $(x_n)$ đều có một dãy con hội tụ về $x$. Chứng minh $x_n\to x$.`,
[r`Phản chứng: dựng một dãy con nằm hẳn ngoài một tập mở chứa $x$.`],
[b(r`Bạn có phủ định đúng: có **một** tập mở $U\ni x$ và vô hạn $n$ với $x_n\notin U$ không?`, .5, "cau-75/0", "y", "luongtu"),
 b(r`Bạn có chỉ ra dãy con đó không có dãy con nào hội tụ về $x$ không?`, .5, "cau-75/1", "y", "khung")],
r`Giả sử $x_n\not\to x$. Khi đó có tập mở $U\ni x$ sao cho với mọi $n_0$ có $n\ge n_0$ mà $x_n\notin U$. Chọn lần lượt $n_1<n_2<\dots$ với $x_{n_k}\notin U$ với mọi $k$.

Theo giả thiết, $(x_{n_k})$ có dãy con $(x_{n_{k_j}})$ hội tụ về $x$. Vì $U$ mở chứa $x$ nên $x_{n_{k_j}}\in U$ khi $j$ đủ lớn, trái với $x_{n_{k_j}}\notin U$ với mọi $j$. Vậy $x_n\to x$.`);

Vt("dd1", "gt-97", "Giáo trình, Câu 97", "gt", "DD1 và dãy", "Trung bình", r`Cho $X$ là không gian DD1 và $Y$ là không gian topo sao cho mọi dãy trong $Y$ có không quá một điểm giới hạn. Cho $f,g:X\to Y$ liên tục. Chứng minh $A=\{x\in X\mid f(x)=g(x)\}$ đóng trong $X$.`,
[r`Cho $x\in\overline A$. DD1 cho bạn cái gì?`],
[b(r`Bạn có dùng $X$ là DD1 để lấy dãy $(x_n)\subset A$ hội tụ về $x\in\overline A$ không?`, .75, "cau-97/0", "y", "giathiet"),
 b(r`Bạn có nói $f(x_n)\to f(x)$, $g(x_n)\to g(x)$ nhờ liên tục không?`, .25, "cau-95/0", "y", "giathiet"),
 b(r`Bạn có dùng tính duy nhất của giới hạn trong $Y$ cho **cùng một dãy** không?`, .5, "cau-97/1", "y", "giathiet")],
r`Cho $x\in\overline A$. $X$ là DD1 nên có dãy $(x_n)\subset A$ với $x_n\to x$ (Câu 77). $f,g$ liên tục nên $f(x_n)\to f(x)$ và $g(x_n)\to g(x)$. Vì $x_n\in A$ nên $f(x_n)=g(x_n)$ với mọi $n$: cùng một dãy trong $Y$ có hai giới hạn $f(x)$, $g(x)$. Theo giả thiết $f(x)=g(x)$, tức $x\in A$. Vậy $\overline A=A$ và $A$ đóng.`);

Vt("lientuc", "gt-98", "Giáo trình, Câu 98", "gt", "Ánh xạ mở, đóng", "Trung bình", r`Cho $X,Y,Z$ là các không gian topo, $f:X\to Y$, $g:Y\to Z$ sao cho $g\circ f$ liên tục. Chứng minh:

(1) Nếu $g$ đơn ánh và mở thì $f$ liên tục.

(2) Nếu $f$ toàn ánh và mở thì $g$ liên tục.`,
[r`Viết ảnh ngược cần xét qua $(g\circ f)^{-1}$.`],
[b(r`(1) Bạn có viết $f^{-1}(V)=(g\circ f)^{-1}(g(V))$ và chỉ ra chỗ dùng **đơn ánh** không?`, .75, "cau-98/0", "y", "giathiet"),
 b(r`(1) Bạn có nói $g(V)$ mở nhờ $g$ là ánh xạ mở không?`, .25, "cau-98/1", "y", "giathiet"),
 b(r`(2) Bạn có viết $g^{-1}(W)=f((g\circ f)^{-1}(W))$ và chỉ ra chỗ dùng **toàn ánh** không?`, .75, "cau-98/2", "y", "giathiet"),
 b(r`(2) Bạn có kết luận nhờ $g\circ f$ liên tục và $f$ mở không?`, .25, "cau-98/2", "y", "khung")],
r`**(1)** Cho $V$ mở trong $Y$. $f^{-1}(V)\subset(g\circ f)^{-1}(g(V))$ luôn đúng. Ngược lại nếu $g(f(x))\in g(V)$ thì có $v\in V$ với $g(f(x))=g(v)$, và $g$ đơn ánh cho $f(x)=v\in V$. Vậy $f^{-1}(V)=(g\circ f)^{-1}(g(V))$. $g$ mở nên $g(V)$ mở, $g\circ f$ liên tục nên $f^{-1}(V)$ mở. Do đó $f$ liên tục.

**(2)** Cho $W$ mở trong $Z$, $E=(g\circ f)^{-1}(W)$ mở trong $X$. Ta có $E=f^{-1}(g^{-1}(W))$, và $f$ toàn ánh nên $f(E)=g^{-1}(W)$. $f$ mở nên $g^{-1}(W)=f(E)$ mở. Vậy $g$ liên tục.`);

Vt("lientuc", "gt-102", "Giáo trình, Câu 102", "gt", "Ánh xạ mở, đóng", "Trung bình", r`Cho $f:X\to Y$ là ánh xạ giữa hai không gian topo. Chứng minh:

(1) $f$ là ánh xạ mở khi và chỉ khi $f(\operatorname{Int}A)\subset\operatorname{Int}f(A)$ với mọi $A\subset X$.

(2) $f$ là ánh xạ đóng khi và chỉ khi $\overline{f(A)}\subset f(\overline A)$ với mọi $A\subset X$.`,
[r`Phần trong là tập mở lớn nhất nằm trong; bao đóng là tập đóng nhỏ nhất chứa.`],
[b(r`(1)(⇒) Bạn có nói $f(\operatorname{Int}A)$ mở và nằm trong $f(A)$ không?`, .5, "cau-102/0", "y", "khung"),
 b(r`(1)(⇐) Bạn có áp dụng cho $A$ mở không?`, .5, "cau-102/1", "y", "khung"),
 b(r`(2)(⇒) Bạn có nói $f(\overline A)$ đóng và chứa $f(A)$ không?`, .5, "cau-102/2", "y", "khung"),
 b(r`(2)(⇐) Bạn có áp dụng cho $A$ đóng không?`, .5, "cau-102/2", "y", "khung")],
r`**(1)** (⇒) $\operatorname{Int}A$ mở nên $f(\operatorname{Int}A)$ mở, và nằm trong $f(A)$. $\operatorname{Int}f(A)$ là tập mở lớn nhất nằm trong $f(A)$ nên $f(\operatorname{Int}A)\subset\operatorname{Int}f(A)$. (⇐) Cho $A$ mở, $\operatorname{Int}A=A$ nên $f(A)\subset\operatorname{Int}f(A)\subset f(A)$. Vậy $f(A)$ mở.

**(2)** (⇒) $\overline A$ đóng nên $f(\overline A)$ đóng, và chứa $f(A)$. $\overline{f(A)}$ là tập đóng nhỏ nhất chứa $f(A)$ nên $\overline{f(A)}\subset f(\overline A)$. (⇐) Cho $A$ đóng, $\overline A=A$ nên $\overline{f(A)}\subset f(A)$. Vậy $f(A)$ đóng.`);

Vt("lientuc", "gt-106", "Giáo trình, Câu 106", "gt", "Không gian con", "Trung bình", r`Cho $X$ là không gian topo, $D\subset X$ với topo cảm sinh.

a) Chứng minh nếu $X$ là $T_2$ thì $D$ là $T_2$.

b) Chứng minh nếu $X$ khả li và $D$ mở trong $X$ thì $D$ khả li.

c) Cho ví dụ chứng tỏ b) sai nếu bỏ giả thiết $D$ mở.`,
[r`c) Tìm không gian có một điểm nằm trong mọi tập mở khác rỗng.`],
[b(r`a) Bạn có giao hai tập mở của $X$ với $D$ không?`, .5, "cau-106/0", "y", "khung"),
 b(r`b) Bạn có nói tập mở trong $D$ cũng mở trong $X$ nhờ $D$ mở không?`, .5, "cau-106/1", "y", "giathiet"),
 b(r`b) Bạn có kết luận $S\cap D$ đếm được, trù mật trong $D$ không?`, .25, "cau-106/1", "y", "khung"),
 b(r`c) Bạn có cho ví dụ cụ thể và kiểm tra cả hai không gian không?`, .75, "dl-3-2/1", "y", "cuthe")],
r`**a)** Cho $x\neq y$ trong $D$. Có $U\ni x$, $V\ni y$ mở trong $X$, rời nhau. $U\cap D$, $V\cap D$ mở trong $D$, chứa $x$, $y$ và rời nhau.

**b)** Cho $S$ đếm được, trù mật trong $X$. $S\cap D$ đếm được. Cho $W$ mở trong $D$, khác rỗng. $D$ mở trong $X$ nên $W$ mở trong $X$, do đó có $s\in W\cap S\subset D\cap S$. Vậy $W$ cắt $S\cap D$, tức $S\cap D$ trù mật trong $D$.

**c)** $X=\mathbb R$ với $\mathcal T=\{\varnothing\}\cup\{U\mid 0\in U\}$. $\{0\}$ trù mật nên $X$ khả li. $D=\mathbb R-\{0\}$: với mỗi $x\in D$, $\{x\}=\{0,x\}\cap D$ mở trong $D$, nên $D$ rời rạc. $D$ không đếm được nên không khả li.`);

/* ===== COMPACT ===== */
Vt("compact", "gt-111", "Giáo trình, Câu 111", "gt", "Compact", "Dễ", r`Trên $\mathbb R$ xét topo bù hữu hạn. Chứng minh mọi tập con của $\mathbb R$ đều compact. Từ đó cho ví dụ một tập compact không đóng. Vì sao điều này không trái với định lí "compact trong $T_2$ thì đóng"?`,
[r`Một tập khác rỗng của phủ đã chứa gần hết $\mathbb R$.`],
[b(r`Bạn có chọn một tập khác rỗng của phủ và nói phần bù của nó hữu hạn không?`, .5, "cau-111/0", "y", "khung"),
 b(r`Bạn có phủ hữu hạn điểm còn lại không?`, .5, "cau-111/1", "y", "huuhan"),
 b(r`Bạn có cho tập cụ thể như $(0,1)$, nói vì sao không đóng, và chỉ ra không gian không $T_2$ không?`, .5, "vd-bu-huu-han/0", "y", "cuthe")],
r`Cho $A\subset\mathbb R$ và phủ mở $(V_\alpha)$ của $A$. Nếu $A=\varnothing$ thì xong. Nếu không, có $V_{\alpha_0}\neq\varnothing$, nên $\mathbb R-V_{\alpha_0}$ hữu hạn, do đó $A-V_{\alpha_0}=\{a_1,\dots,a_k\}$ hữu hạn. Chọn $\alpha_i$ với $a_i\in V_{\alpha_i}$. Khi đó $A\subset V_{\alpha_0}\cup V_{\alpha_1}\cup\dots\cup V_{\alpha_k}$. Vậy $A$ compact.

$(0,1)$ compact nhưng không đóng: các tập đóng là $\mathbb R$ và các tập hữu hạn. Không mâu thuẫn, vì topo bù hữu hạn trên $\mathbb R$ không $T_2$ (hai tập mở khác rỗng luôn cắt nhau), nên định lí không áp dụng được.`);

Vt("compact", "gt-115", "Giáo trình, Câu 115", "gt", "Compact", "Trung bình", r`Cho $X$ là không gian topo compact và $(A_\alpha)_{\alpha\in I}$ là họ khác rỗng các tập đóng, khác rỗng, lồng nhau (với mọi $\alpha,\beta$: $A_\alpha\subset A_\beta$ hoặc $A_\beta\subset A_\alpha$). Chứng minh $\bigcap_{\alpha\in I}A_\alpha\neq\varnothing$. Cho ví dụ chứng tỏ không bỏ được giả thiết $X$ compact.`,
[r`Giả sử giao rỗng rồi lấy phần bù.`],
[b(r`Bạn có đổi "giao rỗng" thành phủ mở $(X-A_\alpha)$ của $X$ không?`, .5, "cau-115/0", "y", "khung"),
 b(r`Bạn có rút phủ con hữu hạn, suy ra một giao hữu hạn rỗng không?`, .25, "cau-115/1", "y", "giathiet"),
 b(r`Bạn có dùng "lồng nhau" để nói giao hữu hạn là một trong các tập đó, nên khác rỗng không?`, .5, "cau-115/2", "y", "giathiet"),
 b(r`Bạn có cho phản ví dụ cụ thể không?`, .25, "cau-115/2", "y", "cuthe")],
r`Giả sử $\bigcap A_\alpha=\varnothing$. Khi đó $\bigcup(X-A_\alpha)=X-\bigcap A_\alpha=X$, và các $X-A_\alpha$ mở, nên là phủ mở của $X$. $X$ compact nên có $\alpha_1,\dots,\alpha_n$ với $X=\bigcup_{i=1}^n(X-A_{\alpha_i})$, tức $\bigcap_{i=1}^nA_{\alpha_i}=\varnothing$. Nhưng các tập lồng nhau nên trong $A_{\alpha_1},\dots,A_{\alpha_n}$ có một tập nằm trong mọi tập còn lại, và giao chính là tập đó, khác rỗng. Mâu thuẫn.

Bỏ compact: trong $\mathbb R$, $A_n=[n,\infty)$ đóng, khác rỗng, lồng nhau nhưng $\bigcap A_n=\varnothing$.`);

Vt("compact", "gt-116", "Giáo trình, Câu 116", "gt", "Compact", "Khó", r`Cho $(X,\mathcal T)$ là không gian topo không compact, $\infty\notin X$, $Y=X\cup\{\infty\}$. Gọi $\mathcal T_0$ là họ gồm các tập thuộc $\mathcal T$, và các tập $V\subset Y$ chứa $\infty$ sao cho $X-V$ đóng và compact trong $X$.

a) Chứng minh $\mathcal T_0$ là topo trên $Y$.

b) Chứng minh $(Y,\mathcal T_0)$ compact.

c) Chứng minh $X$ trù mật trong $Y$.`,
[r`a) Với hợp có tập chứa $\infty$: phần bù trong $X$ là tập đóng nằm trong một tập compact.`, r`b) Tập của phủ chứa $\infty$ chừa lại một tập compact.`],
[b(r`a) Hợp: bạn có xét trường hợp có tập chứa $\infty$, dùng "đóng trong compact" không?`, .75, "cau-116/1", "y", "truonghop"),
 b(r`a) Giao: bạn có xét đủ ba trường hợp (cả hai, một, không tập nào chứa $\infty$) không?`, .75, "cau-116/1", "y", "truonghop"),
 b(r`b) Bạn có chọn $V_0\ni\infty$ rồi rút hữu hạn tập phủ $X-V_0$ không?`, .75, "cau-116/0", "y", "khung"),
 b(r`c) Bạn có dùng $X$ **không** compact để có $V\cap X\ne\varnothing$ không?`, .75, "cau-116/2", "y", "giathiet")],
r`**a)** $\varnothing\in\mathcal T$; $Y\ni\infty$ và $X-Y=\varnothing$ đóng, compact nên $Y\in\mathcal T_0$.

Hợp $V=\bigcup V_i$: nếu mọi $V_i\in\mathcal T$ thì $V\in\mathcal T$. Nếu có $V_0\ni\infty$: $X-V=\bigcap(X-V_i)$. Mỗi $X-V_i$ đóng trong $X$, nên $X-V$ đóng, và nằm trong $X-V_0$ compact, do đó compact. Vậy $V\in\mathcal T_0$.

Giao $V_1\cap V_2$: nếu cả hai thuộc $\mathcal T$ thì giao thuộc $\mathcal T$. Nếu cả hai chứa $\infty$ thì $X-(V_1\cap V_2)=(X-V_1)\cup(X-V_2)$ đóng, compact. Nếu $V_1\in\mathcal T$, $V_2\ni\infty$ thì $V_1\cap V_2=V_1\cap(V_2\cap X)$, trong đó $V_2\cap X=X-(X-V_2)$ mở trong $X$, nên giao thuộc $\mathcal T$.

**b)** Cho phủ mở $(V_i)$ của $Y$. Có $V_0\ni\infty$. $X-V_0$ compact trong $X$ và được phủ bởi các $V_i\cap X$, là các tập mở của $X$, nên có hữu hạn $V_1,\dots,V_n$ phủ $X-V_0$. Vậy $V_0,V_1,\dots,V_n$ phủ $Y$.

**c)** Cho $V\in\mathcal T_0$ khác rỗng. Nếu $V\in\mathcal T$ thì $V\cap X=V\neq\varnothing$. Nếu $\infty\in V$ thì $X-V$ compact, mà $X$ không compact nên $X-V\ne X$, tức $V\cap X\neq\varnothing$. Vậy $X$ trù mật.

Nhận xét: $Y$ có thể không $T_2$. Nếu $X$ là $T_2$, compact địa phương và không compact thì $Y$ là $T_2$, và đó là "compact hóa một điểm" theo nghĩa của Munkres (§3-8).`);

/* ===== BIẾN THỂ MỚI ===== */
Vt("metric", "bt-d-1-d", "Biến thể: metric d/(1+d)", "bienthe", "Metric mới", "Trung bình", r`Cho $(X,d)$ là không gian metric, $\rho(x,y)=\frac{d(x,y)}{1+d(x,y)}$.

a) Chứng minh $\rho$ là metric trên $X$ và $X$ bị chặn theo $\rho$.

b) Chứng minh $d$ và $\rho$ tương đương theo nghĩa topo. Hai metric này có luôn so sánh được không?`,
[r`Hàm $s\mapsto\frac s{1+s}=1-\frac1{1+s}$ tăng trên $[0,\infty)$.`],
[b(r`a) Bạn có dùng hàm $\frac s{1+s}$ **tăng**, rồi $\frac{a+b}{1+a+b}\le\frac a{1+a}+\frac b{1+b}$ không?`, .75, "cau-7/0", "y", "khangdinh"),
 b(r`a) Bạn có kiểm tra các tiên đề còn lại và $\rho<1$ không?`, .25, "dn-metric/0", "tb", "truonghop"),
 b(r`b) Bạn có chứng minh $d(x_n,x)\to0\iff\rho(x_n,x)\to0$ cả hai chiều không?`, .5, "dl-6-3/1", "y", "truonghop"),
 b(r`b) Bạn có trả lời **Không** và chỉ ra trên $\mathbb R$ không có $C$ với $d\le C\rho$ không?`, .5, "cau-7/2", "y", "cuthe")],
r`**a)** $\rho\ge0$, $\rho(x,y)=0\iff d(x,y)=0\iff x=y$, đối xứng. Hàm $h(s)=\frac s{1+s}=1-\frac1{1+s}$ tăng trên $[0,\infty)$. Với $a=d(x,y)$, $b=d(y,z)$: $\rho(x,z)=h(d(x,z))\le h(a+b)=\frac a{1+a+b}+\frac b{1+a+b}\le\frac a{1+a}+\frac b{1+b}=\rho(x,y)+\rho(y,z)$. Hơn nữa $\rho<1$ nên $X$ bị chặn theo $\rho$.

**b)** $\rho\le d$ nên $d(x_n,x)\to0$ kéo theo $\rho(x_n,x)\to0$. Ngược lại $d=\frac\rho{1-\rho}$, nên $\rho(x_n,x)\to0$ kéo theo $d(x_n,x)\to0$. Hai metric có cùng dãy hội tụ, cùng giới hạn nên tương đương.

Không luôn so sánh được: trên $\mathbb R$ với $d=|x-y|$, nếu $d\le C\rho$ thì $|x-y|<C$ với mọi $x,y$, vô lí.`, "Theo Munkres, §2-9, bài tập 10");

Vt("ham", "bt-t-n", "Biến thể: dãy tⁿ", "bienthe", "Dãy hàm", "Dễ", r`Trên $C[0,1]$ cho $x_n(t)=t^n$. Khảo sát sự hội tụ của $(x_n)$ theo metric tích phân $\rho$ và metric max $d$. $(x_n)$ có là dãy Cauchy theo $d$ không?`,
[r`$d(x_n,0)=1$, nhưng vẫn phải loại mọi giới hạn khác.`, r`So sánh $x_n$ với $x_{2n}$.`],
[b(r`Bạn có tính $\rho(x_n,0)=\frac1{n+1}\to0$ không?`, .5, "cau-9-10/0", "y", "danhgia"),
 b(r`Bạn có loại mọi giới hạn theo $d$ không?`, .5, "cau-9-10/1", "y", "gioihan"),
 b(r`Bạn có chỉ ra $d(x_n,x_{2n})=\frac14$, hoặc dùng $C[0,1]$ đầy đủ, để kết luận không Cauchy không?`, .5, "md-7-4/1", "y", "khung")],
r`$\rho(x_n,0)=\int_0^1t^ndt=\frac1{n+1}\to0$ nên $x_n\to0$ theo $\rho$.

Giả sử $x_n\to x$ theo $d$. Vì $\rho\le d$ nên $x_n\to x$ theo $\rho$, do đó $x=0$. Nhưng $d(x_n,0)=x_n(1)=1$, mâu thuẫn. Vậy $(x_n)$ không hội tụ theo $d$.

$(x_n)$ không là dãy Cauchy theo $d$: $(C[0,1],d)$ đầy đủ nên nếu Cauchy thì phải hội tụ. Tính trực tiếp: đặt $u=t^n$, $d(x_n,x_{2n})=\max_{u\in[0,1]}(u-u^2)=\frac14$ với mọi $n$.`);

Vt("lientuc", "bt-dan", "Biến thể: bổ đề dán", "bienthe", "Ghép ánh xạ", "Trung bình", r`Cho $X=A\cup B$ với $A,B$ **đóng** trong $X$, $f:A\to Y$ và $g:B\to Y$ liên tục, $f(x)=g(x)$ với mọi $x\in A\cap B$. Đặt $h=f$ trên $A$, $h=g$ trên $B$. Chứng minh $h:X\to Y$ liên tục. Kết luận còn đúng không nếu bỏ giả thiết $A,B$ đóng?`,
[r`Dùng tiêu chuẩn ảnh ngược của tập **đóng**.`],
[b(r`Bạn có viết $h^{-1}(C)=f^{-1}(C)\cup g^{-1}(C)$ với $C$ đóng không?`, .5, "dl-2-2/2", "y", "khung"),
 b(r`Bạn có nói $f^{-1}(C)$ đóng trong $A$, mà $A$ đóng trong $X$, nên đóng trong $X$ không?`, .5, "dl-3-2/1", "y", "giathiet"),
 b(r`Bạn có cho phản ví dụ cụ thể khi bỏ "đóng" không?`, .5, "cau-107/1", "y", "cuthe")],
r`$h$ xác định đúng vì $f=g$ trên $A\cap B$. Cho $C$ đóng trong $Y$. $h^{-1}(C)=f^{-1}(C)\cup g^{-1}(C)$. $f$ liên tục trên $A$ nên $f^{-1}(C)$ đóng trong $A$; $A$ đóng trong $X$ nên $f^{-1}(C)$ đóng trong $X$. Tương tự $g^{-1}(C)$ đóng trong $X$. Hợp hai tập đóng là đóng. Vậy $h$ liên tục.

Bỏ "đóng" thì sai: $X=\mathbb R$, $A=(-\infty,0)$, $B=[0,\infty)$, $f=0$, $g=1$. $A\cap B=\varnothing$ nên điều kiện khớp tự đúng, nhưng $h$ gián đoạn tại 0.`, "Theo Munkres, §2-7 (pasting lemma)");

Vt("co", "bt-cos", "Biến thể: phương trình x = ½cos x", "bienthe", "Điểm bất động", "Dễ", r`Chứng minh phương trình $x=\frac12\cos x$ có duy nhất nghiệm thực, và dãy $x_{n+1}=\frac12\cos x_n$ hội tụ về nghiệm đó với mọi $x_0\in\mathbb R$.`,
[r`Chứng minh $f(x)=\frac12\cos x$ là ánh xạ co trên $\mathbb R$.`],
[b(r`Bạn có chứng minh $|f(x)-f(y)|\le\frac12|x-y|$ bằng định lí giá trị trung bình không?`, .5, "dl-7-9/0", "y", "danhgia"),
 b(r`Bạn có nói $\mathbb R$ đầy đủ rồi áp dụng Banach không?`, .5, "dl-7-9/2", "y", "giathiet"),
 b(r`Bạn có giải thích vì sao dãy lặp hội tụ về **chính** nghiệm đó không?`, .5, "dl-7-9/1", "y", "khung")],
r`Đặt $f(x)=\frac12\cos x$. Theo định lí giá trị trung bình, $|f(x)-f(y)|\le\sup|f'|\cdot|x-y|\le\frac12|x-y|$. Vậy $f:\mathbb R\to\mathbb R$ là ánh xạ co hệ số $\frac12$. $\mathbb R$ đầy đủ nên theo định lí Banach có duy nhất $x^*$ với $x^*=\frac12\cos x^*$.

Với dãy lặp: $|x_{n+1}-x^*|=|f(x_n)-f(x^*)|\le\frac12|x_n-x^*|$, nên $|x_n-x^*|\le2^{-n}|x_0-x^*|\to0$.`);

Vt("lienthong", "bt-gia-tri-trung-gian", "Biến thể: điểm bất động trên [0,1]", "bienthe", "Liên thông", "Dễ", r`Cho $f:[0,1]\to[0,1]$ liên tục. Chứng minh $f$ có ít nhất một điểm bất động. Điểm bất động có duy nhất không? Kết luận còn đúng không nếu thay $[0,1]$ bằng $(0,1)$?`,
[r`Xét $g(x)=x-f(x)$ tại hai đầu mút.`],
[b(r`Bạn có xét $g(x)=x-f(x)$, $g(0)\le0\le g(1)$ và dùng tính liên thông (giá trị trung gian) không?`, .5, "dl-3-5/1", "y", "khung"),
 b(r`Bạn có cho ví dụ có nhiều điểm bất động không?`, .25, "dl-3-5/1", "y", "cuthe"),
 b(r`Bạn có cho ví dụ cụ thể trên $(0,1)$ không có điểm bất động không?`, .25, "dl-3-5/1", "y", "cuthe")],
r`$g(x)=x-f(x)$ liên tục trên $[0,1]$, $g(0)=-f(0)\le0$, $g(1)=1-f(1)\ge0$. $[0,1]$ liên thông nên $g([0,1])$ là một khoảng, chứa $g(0)$ và $g(1)$, do đó chứa 0. Vậy có $x_0$ với $f(x_0)=x_0$.

Không duy nhất: $f(x)=x$ có mọi điểm bất động.

Với $(0,1)$ thì sai: $f(x)=\frac x2$ biến $(0,1)$ vào $(0,1)$, liên tục, và $\frac x2=x$ chỉ khi $x=0\notin(0,1)$.`);

Vt("compact", "bt-anh-gan-dung", "Biến thể: compact và T₂ qua ánh xạ", "bienthe", "Có phải… không?", "Trung bình", r`Cho $f:X\to Y$ liên tục, toàn ánh. Mỗi mệnh đề sau đúng hay sai? Đúng thì chứng minh, sai thì cho phản ví dụ.

a) $X$ compact thì $Y$ compact.

b) $Y$ compact thì $X$ compact.

c) $X$ là $T_2$ thì $Y$ là $T_2$.

d) $X$ compact, $Y$ là $T_2$ thì $f$ là ánh xạ đóng.`,
[r`b), c) Đổi topo trên $Y$ hoặc $X$ thành topo thô, rời rạc.`],
[b(r`a) Đúng: bạn có chứng minh qua phủ mở, hoặc nói rõ định lí, và dùng toàn ánh không?`, .5, "dl-4-2/0", "y", "giathiet"),
 b(r`b) Sai: bạn có phản ví dụ cụ thể không?`, .5, "dl-4-2/0", "y", "cuthe"),
 b(r`c) Sai: bạn có phản ví dụ cụ thể không?`, .5, "cau-92b/0", "y", "cuthe"),
 b(r`d) Đúng: bạn có đi đủ chuỗi đóng → compact → ảnh compact → đóng không?`, .5, "cau-113/1", "y", "khung")],
r`**a)** Đúng. $f$ liên tục và $X$ compact nên $f(X)$ compact; $f$ toàn ánh nên $Y=f(X)$.

**b)** Sai. $X=\mathbb R$ thông thường, $Y=\{0\}$, $f=0$. $Y$ compact, $X$ không compact.

**c)** Sai. $X=\mathbb R$ thông thường, $Y=\mathbb R$ với topo thô, $f(x)=x$. $f$ liên tục, toàn ánh, $X$ là $T_2$ nhưng $Y$ không $T_2$.

**d)** Đúng. Cho $F$ đóng trong $X$. $X$ compact nên $F$ compact, $f(F)$ compact, và $Y$ là $T_2$ nên $f(F)$ đóng.`);

Vt("tapla", "bt-dem-topo", "Biến thể: topo trên tập hai, ba điểm", "bienthe", "Họ tập lạ", "Dễ", r`a) Liệt kê tất cả các topo trên $\{a,b\}$. Topo nào là $T_2$?

b) Họ $\{\varnothing,\{a\},\{b\},\{a,b,c\}\}$ có là topo trên $\{a,b,c\}$ không? Thêm ít tập nhất để được một topo.

c) Chứng minh trên một tập hữu hạn, topo duy nhất $T_2$ là topo rời rạc.`,
[r`c) Trong $T_2$, tập một điểm đóng. Hợp hữu hạn các tập đóng là gì?`],
[b(r`a) Bạn có liệt kê đủ 4 topo và chỉ ra chỉ topo rời rạc là $T_2$ không?`, .5, "dn-1-1/0", "y", "truonghop"),
 b(r`b) Bạn có chỉ ra $\{a\}\cup\{b\}$ còn thiếu, và chỉ thêm đúng tập đó không?`, .5, "dn-1-1/1", "y", "cuthe"),
 b(r`c) Bạn có dùng "tập một điểm đóng" và "hợp **hữu hạn** tập đóng là đóng" không?`, .5, "cau-86/0", "y", "huuhan")],
r`**a)** Bốn topo: $\{\varnothing,X\}$; $\{\varnothing,X,\{a\}\}$; $\{\varnothing,X,\{b\}\}$; $\{\varnothing,X,\{a\},\{b\}\}$ với $X=\{a,b\}$. Muốn tách $a$ và $b$ phải có $\{a\}$ và $\{b\}$ mở, nên chỉ topo cuối (rời rạc) là $T_2$.

**b)** Không, vì $\{a\}\cup\{b\}=\{a,b\}$ không thuộc họ. Thêm $\{a,b\}$: họ $\{\varnothing,\{a\},\{b\},\{a,b\},\{a,b,c\}\}$ kín với hợp và giao nên là topo.

**c)** Cho $X$ hữu hạn, $T_2$. Mọi tập một điểm đóng (Câu 86). Mọi $A\subset X$ là hợp hữu hạn các tập một điểm nên đóng. Vậy mọi tập đều đóng, do đó mọi tập đều mở: topo rời rạc. Ngược lại topo rời rạc là $T_2$.`);
