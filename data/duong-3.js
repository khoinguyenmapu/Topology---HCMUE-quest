// ĐƯỜNG ĐI: metric cơ bản; ánh xạ co, Cantor, Baire; nền tảng tập hợp; liên thông (đọc thêm).
// Cách viết Tr, X, L, B, Dg: xem đầu tệp duong-1.js

/* ===== METRIC, MỞ, ĐÓNG, BAO ĐÓNG ===== */
Dg("metric", "dn-metric", "Định nghĩa", "Metric", "", "19", r`$d:X\times X\to\mathbb R$ là một metric trên $X$ khi nào?`, [
  Tr("Điều kiện về số 0?", r`$d(x,y)\ge0$, và $d(x,y)=0\iff x=y$.`, r`$d\ge0$; $d(x,y)=0\iff x=y$`,
    X(r`$d(x,x)=0$ với mọi $x$ là đủ.`, r`Thiếu chiều $d(x,y)=0\Rightarrow x=y$. Hàm $d\equiv0$ thỏa $d(x,x)=0$ nhưng không là metric khi $X$ có hai điểm.`)),
  Tr("Hai điều kiện còn lại?", r`Đối xứng $d(x,y)=d(y,x)$ và tam giác $d(x,z)\le d(x,y)+d(y,z)$, với **mọi** $x,y,z$.`, r`Đối xứng; bất đẳng thức tam giác`,
    X(r`Đối xứng và $d(x,z)\le\max\{d(x,y),d(y,z)\}$.`, r`Đòi quá mạnh: $|x-y|$ trên $\mathbb R$ không thỏa, với $0,1,2$ thì $2>1$.`)),
  Tr("ρ(x,y) = ∫|x − y| trên C[a,b], a < b. Ý nào phải lập luận cẩn thận?", r`$\rho(x,y)=0\Rightarrow x=y$: hàm $|x-y|$ **liên tục**, không âm, tích phân bằng 0 nên đồng nhất bằng 0.`, r`$\int|x-y|=0$ và liên tục ⇒ $x=y$`,
    Th(r`Hiển nhiên, tích phân bằng 0 thì hàm bằng 0.`, r`Với hàm **liên tục**, không âm thì đúng, và phải nói ra điều đó. Hàm bằng 1 tại một điểm, bằng 0 chỗ khác cũng có tích phân 0.`))
], [B(r`$(x-y)^2$ có là metric trên $\mathbb R$?`, r`Không: với $0,1,2$ thì $4>1+1$.`),
    B(r`$f:X\to Y$ và $d$ là metric trên $Y$. $d(f(x),f(y))$ là metric trên $X$ khi nào?`, r`Khi và chỉ khi $f$ đơn ánh, để $d(f(x),f(y))=0$ kéo theo $x=y$.`)]);

Dg("metric", "md-5-1", "Mệnh đề", "Bất đẳng thức tam giác ngược", "MĐ 5.1, 5.4", "20, 22", r`$|d(x,y)-d(x,z)|\le d(y,z)$ và $|d(x,y)-d(a,b)|\le d(x,a)+d(y,b)$.`, [
  Tr("Bất đẳng thức thứ nhất?", r`$d(x,y)\le d(x,z)+d(z,y)$ nên $d(x,y)-d(x,z)\le d(y,z)$. Đổi vai $y,z$ được chiều kia.`, r`Tam giác rồi đổi vai $y,z$`,
    X(r`Trừ vế theo vế hai bất đẳng thức tam giác.`, r`Không được trừ hai bất đẳng thức cùng chiều. Phải chuyển vế từng cái.`),
    Th(r`Chỉ cần $d(x,y)-d(x,z)\le d(y,z)$.`, r`Đúng, nhưng muốn có giá trị tuyệt đối phải có thêm chiều đổi vai.`)),
  Tr("Bất đẳng thức thứ hai?", r`Chèn $d(a,y)$: $|d(x,y)-d(a,y)|+|d(a,y)-d(a,b)|\le d(x,a)+d(y,b)$.`, r`Chèn $d(a,y)$ rồi dùng ý một hai lần`,
    X(r`Áp dụng thẳng ý một cho bốn điểm.`, r`Ý một cần hai khoảng cách có một điểm chung. Bốn điểm khác nhau thì phải chèn trung gian.`))
], [B(r`Dùng để làm gì?`, r`Nếu $x_n\to a$, $y_n\to b$ thì $d(x_n,y_n)\to d(a,b)$. Đặc biệt $x\mapsto d(x,x_0)$ liên tục.`)]);

Dg("metric", "cau-7", "Bài tập", "Biến đổi metric: căn, min{1,d}, ln(1+d)", "Câu 7, 14, 15", "23–25", r`$d$ là metric trên $X$. Chứng minh $\rho=\min\{1,d\}$ và $\rho=\sqrt d$ là metric, và $x_n\to x$ theo $\rho$ khi và chỉ khi $x_n\to x$ theo $d$.`, [
  Tr("Tam giác cho min{1,d}?", r`Nếu $d(x,y)\ge1$ hoặc $d(y,z)\ge1$ thì vế phải $\ge1\ge\rho(x,z)$. Nếu không, vế phải $=d(x,y)+d(y,z)\ge d(x,z)\ge\rho(x,z)$.`, r`Chia trường hợp: có số hạng $\ge1$ hay không`,
    X(r`$\min\{1,a+b\}=\min\{1,a\}+\min\{1,b\}$.`, r`Sai: $a=b=1$ thì vế trái 1, vế phải 2. Chỉ có $\le$.`)),
  Tr("Tam giác cho √d?", r`$\sqrt{a+b}\le\sqrt a+\sqrt b$ (bình phương hai vế), nên $\sqrt{d(x,z)}\le\sqrt{d(x,y)+d(y,z)}\le\sqrt{d(x,y)}+\sqrt{d(y,z)}$.`, r`$\sqrt{a+b}\le\sqrt a+\sqrt b$`,
    X(r`$\sqrt{a+b}=\sqrt a+\sqrt b$.`, r`Sai: $\sqrt2\ne2$. Chỉ có $\le$, và như vậy là đủ.`)),
  Tr("Cùng dãy hội tụ?", r`Với $0<\varepsilon<1$: $\min\{1,d\}<\varepsilon\iff d<\varepsilon$. Còn $\sqrt d\to0\iff d\to0$.`, r`$\varepsilon<1$: $\rho<\varepsilon\iff d<\varepsilon$`,
    X(r`Vì có $C$ với $\rho\le d\le C\rho$.`, r`Trên $\mathbb R$, $\min\{1,d\}\le1$ còn $d$ không bị chặn, nên không có $C$ như vậy. Hai metric không so sánh được mà vẫn cùng topo.`, "min-1"))
], [B(r`Giáo trình (Câu 7) lấy $\rho=\sqrt[3]d$. Chứng minh có khác không?`, r`Cùng ý: $(\sqrt[3]a+\sqrt[3]b)^3\ge a+b$ khi $a,b\ge0$, nên $\sqrt[3]{a+b}\le\sqrt[3]a+\sqrt[3]b$. Đề kỳ 1 21–22 dùng căn bậc hai.`),
    B(r`Còn $\ln(1+d)$?`, r`Cũng là metric, cùng dãy hội tụ với $d$. Tam giác: $1+a+b\le(1+a)(1+b)$ nên $\ln(1+a+b)\le\ln(1+a)+\ln(1+b)$.`),
    B(r`$(X,d)$ đầy đủ $\iff$ $(X,\min\{1,d\})$ đầy đủ?`, r`Đúng: với $\varepsilon<1$ hai metric có cùng dãy Cauchy, và cùng dãy hội tụ. (Đề kỳ 1 25–26)`),
    B(r`Metric nào làm $\mathbb R$ bị chặn mà không compact?`, r`$\min\{1,|x-y|\}$: dãy $x_n=n$ có khoảng cách đôi một bằng 1.`, "min-1")]);

Dg("metric", "cau-18", "Bài tập", "Quả cầu mở là tập mở", "Câu 18", "32", r`Trong không gian metric, $B(z,r)$ là tập mở.`, [
  Tr("Cần tìm gì?", r`Với mỗi $y\in B(z,r)$, tìm $s>0$ sao cho $B(y,s)\subset B(z,r)$.`, r`Mỗi $y$: tìm $s$ với $B(y,s)\subset B(z,r)$`,
    X(r`Tìm một $s$ chung cho mọi $y$.`, r`Không có: $y$ càng gần mép thì $s$ phải càng nhỏ.`)),
  Tr("Chọn s?", r`$s=r-d(y,z)>0$.`, r`$s=r-d(y,z)$`,
    X(r`$s=r$.`, r`Tràn ra ngoài: trong $\mathbb R$ với $z=0$, $r=1$, $y=\frac12$ thì $B(y,1)$ chứa $1{,}2$.`)),
  Tr("Kiểm tra?", r`$x\in B(y,s)$: $d(x,z)\le d(x,y)+d(y,z)<s+d(y,z)=r$.`, r`Tam giác qua $y$`,
    X(r`$d(x,z)\le d(y,z)<r$.`, r`Quên số hạng $d(x,y)$.`))
], [B(r`Bao đóng của $B(z,r)$ có bằng quả cầu đóng?`, r`Không chắc, chỉ có $\overline{B(z,r)}\subset\overline B(z,r)$. Metric rời rạc với $r=1$: vế trái $\{z\}$, vế phải là cả $X$.`, "roi-rac-n")]);

Dg("metric", "dl-6-5", "Định lí", "Tập đóng qua dãy", "ĐL 6.4, 6.5, 6.6", "29–30", r`$X$ metric. $A$ đóng $\iff$ mọi dãy trong $A$ hội tụ về $x\in X$ thì $x\in A$.`, [
  Tr("Chiều ⇒: giả sử x ∉ A?", r`$X-A$ mở nên có $r>0$ với $B(x,r)\cap A=\varnothing$. Nhưng $x_n\in B(x,r)$ khi $n$ lớn, mà $x_n\in A$: vô lí.`, r`$B(x,r)$ rời $A$, trong khi $x_n\in B(x,r)\cap A$`,
    Vg(r`$x$ là giới hạn các điểm của $A$ nên $x\in A$.`, r`Đó là điều phải chứng minh: $\frac1n\in(0,1)$ nhưng $0\notin(0,1)$.`)),
  Tr("Chiều ⇐: giả sử A không đóng?", r`Có $x\notin A$ mà mọi quả cầu $B(x,\frac1n)$ đều cắt $A$. Chọn $x_n\in B(x,\frac1n)\cap A$.`, r`$x\notin A$, chọn $x_n\in B(x,\frac1n)\cap A$`,
    X(r`Có $r$ và một điểm của $A$ trong $B(x,r)$.`, r`Một điểm chưa cho dãy hội tụ. Phải làm với mọi bán kính $\frac1n$.`)),
  Tr("Kết thúc?", r`$x_n\to x$, $x_n\in A$ mà $x\notin A$: trái giả thiết.`, r`$x_n\to x\notin A$: mâu thuẫn`,
    Th(r`$x_n\to x$ nên $x\in A$.`, r`Đúng theo giả thiết, và chính nó **mâu thuẫn** với $x\notin A$. Còn thiếu câu chỉ ra mâu thuẫn.`))
], [B(r`Trong không gian topo tổng quát?`, r`Chiều ⇒ vẫn đúng. Chiều ⇐ đúng khi $X$ là DD1, còn trong không gian bất kỳ thì có thể sai. DD1 là điều kiện đủ, không phải điều kiện cần.`, "bu-dem-duoc"),
    B(r`Bản cho bao đóng?`, r`$x\in\overline A$ khi và chỉ khi có dãy trong $A$ hội tụ về $x$ (ĐL 6.4). Suy ra $A$ trù mật khi và chỉ khi mọi $x$ là giới hạn của một dãy trong $A$ (ĐL 6.6).`)]);

Dg("metric", "dl-6-1", "Định lí", "Liên tục qua dãy (metric)", "ĐL 6.1", "34", r`$X,Y$ metric. $f$ liên tục tại $x_0\iff$ ($x_n\to x_0\Rightarrow f(x_n)\to f(x_0)$).`, [
  Tr("Chiều ⇒?", r`Cho $\varepsilon$, lấy $\delta$ theo tính liên tục, rồi $n_0$ để $d(x_n,x_0)<\delta$ khi $n\ge n_0$.`, r`$\varepsilon\to\delta\to n_0$`,
    X(r`Cho $\varepsilon$, lấy $n_0$ rồi mới lấy $\delta$.`, r`$n_0$ phụ thuộc $\delta$ nên phải có $\delta$ trước.`)),
  Tr("Chiều ⇐, phản chứng?", r`Có $\varepsilon_0$ mà với mỗi $\delta=\frac1n$ có $x_n$: $d(x_n,x_0)<\frac1n$ nhưng $d(f(x_n),f(x_0))\ge\varepsilon_0$.`, r`$\delta=\frac1n$: $d(x_n,x_0)<\frac1n$, $d(f(x_n),f(x_0))\ge\varepsilon_0$`,
    X(r`Với mọi $\varepsilon$ có $x_n$ mà $d(f(x_n),f(x_0))\ge\varepsilon$.`, r`Phủ định sai: "mọi $\varepsilon$" phải đổi thành "có $\varepsilon_0$".`)),
  Tr("Mâu thuẫn?", r`$x_n\to x_0$ nhưng $f(x_n)\not\to f(x_0)$.`, r`$x_n\to x_0$, $f(x_n)\not\to f(x_0)$`,
    Th(r`$x_n\to x_0$.`, r`Mới nửa đường. Phải nói thêm $f(x_n)\not\to f(x_0)$ để trái giả thiết.`))
], [B(r`Thử một dãy là đủ để kết luận liên tục?`, r`Không, phải là **mọi** dãy. $f(x)=\sin\frac1x$, $f(0)=0$: với $x_n=\frac1{n\pi}$ thì $f(x_n)=0\to0$ nhưng $f$ gián đoạn tại 0.`)]);

Dg("metric", "dl-6-2", "Định lí", "Chứng minh tập mở, đóng bằng ảnh ngược", "ĐL 6.2", "35", r`Trên $C[0,1]$ với metric max, chứng minh $G=\{x\mid \int_0^1x(t)dt>1\}$ là tập mở.`, [
  Tr("Ý tưởng?", r`Viết $G=\Phi^{-1}((1,\infty))$ với $\Phi(x)=\int_0^1x(t)dt$.`, r`$G=\Phi^{-1}((1,\infty))$`,
    X(r`$G$ mở vì định nghĩa có dấu ">".`, r`Dấu ">" gợi ý tập mở, nhưng lí do phải là ảnh ngược của tập mở qua ánh xạ **liên tục**.`)),
  Tr("Vì sao Φ liên tục?", r`$|\Phi(x)-\Phi(y)|\le\int_0^1|x-y|\le d(x,y)$: Lipschitz hệ số 1.`, r`$|\Phi(x)-\Phi(y)|\le d(x,y)$`,
    X(r`Vì các hàm $x\in C[0,1]$ liên tục.`, r`Nhầm đối tượng: cần $\Phi:C[0,1]\to\mathbb R$ liên tục theo metric $d$, không phải từng hàm $x$ liên tục.`)),
  Tr("Kết luận?", r`$(1,\infty)$ mở trong $\mathbb R$, ảnh ngược của tập mở qua ánh xạ liên tục là mở.`, r`Ảnh ngược của tập mở là mở`,
    X(r`$\Phi(G)$ mở nên $G$ mở.`, r`Ảnh xuôi không nói gì về $G$. Phải dùng ảnh ngược.`))
], [B(r`$\{x\mid x(0)=0\}$ có đóng theo metric max, theo metric tích phân?`, r`Theo max: đóng, vì $x\mapsto x(0)$ liên tục. Theo tích phân: không, vì $\min\{nt,1\}\to1$ theo $\rho$ mà hàm hằng 1 không thuộc tập này.`)]);

Dg("metric", "cau-27", "Bài tập", "Khoảng cách từ điểm đến tập", "Câu 27", "32–33", r`$A\neq\varnothing$, $d(x,A)=\inf_{a\in A}d(x,a)$. Khi đó $|d(x,A)-d(y,A)|\le d(x,y)$ và $d(x,A)=0\iff x\in\overline A$.`, [
  Tr("Bất đẳng thức: bắt đầu?", r`Với **mọi** $a\in A$: $d(x,A)\le d(x,a)\le d(x,y)+d(y,a)$.`, r`Mọi $a$: $d(x,A)\le d(x,y)+d(y,a)$`,
    X(r`Lấy $a$ với $d(y,a)=d(y,A)$.`, r`Inf chưa chắc đạt: $d(2,(0,1))=1$ mà không có $a\in(0,1)$ nào cách 2 đúng 1.`)),
  Tr("Bước tiếp?", r`Lấy inf theo $a$: $d(x,A)\le d(x,y)+d(y,A)$. Đổi vai $x,y$.`, r`Lấy inf theo $a$, đổi vai $x,y$`,
    X(r`Lấy inf hai vế nên $d(x,A)\le d(y,A)$.`, r`$d(x,y)$ không phụ thuộc $a$ nên vẫn ở lại.`)),
  Tr("d(x,A) = 0 nghĩa là gì?", r`Với mọi $r>0$ có $a\in A$ với $d(x,a)<r$, tức $B(x,r)\cap A\neq\varnothing$: $x\in\overline A$.`, r`$d(x,A)=0\iff$ mọi $B(x,r)$ cắt $A$ $\iff x\in\overline A$`,
    X(r`$x\in A$.`, r`$d(0,(0,1))=0$ nhưng $0\notin(0,1)$.`))
], [B(r`Khi nào khoảng cách đạt được?`, r`Khi $A$ compact: chọn $a_n$ với $d(x,a_n)\to d(x,A)$, rút dãy con $a_{n_k}\to a_0\in A$. (Đề kỳ 1 19–20, bài 5c)`)]);

Dg("metric", "dl-6-3", "Định lí", "Metric tương đương", "ĐL 6.3, BĐ 6.4", "36", r`Hai metric $d,\rho$ trên $X$ tương đương theo nghĩa topo khi nào?`, [
  Tr("Định nghĩa?", r`Ánh xạ đồng nhất $I:(X,d)\to(X,\rho)$ và ánh xạ ngược đều liên tục.`, r`$I$ liên tục cả hai chiều`,
    X(r`Có $A,B>0$ với $A\rho\le d\le B\rho$.`, r`Đó là **so sánh được**, mạnh hơn. $|x-y|$ và $\min\{1,|x-y|\}$ tương đương mà không so sánh được.`, "min-1")),
  Tr("Kiểm tra bằng dãy?", r`$x_n\to x$ theo $d$ khi và chỉ khi $x_n\to x$ theo $\rho$, với mọi dãy và mọi $x$ (ĐL 6.1).`, r`Cùng dãy hội tụ, cùng giới hạn`,
    X(r`Chỉ cần: hội tụ theo $d$ kéo theo hội tụ theo $\rho$.`, r`Mới một chiều. Trên $C[0,1]$, max kéo theo tích phân nhưng hai metric không tương đương.`, "tam-giac"))
], [B(r`Hai topo tổng quát có cùng dãy hội tụ thì bằng nhau?`, r`Không: trên $\mathbb R$, topo bù đếm được và topo rời rạc có cùng dãy hội tụ. Với metric thì đúng vì metric cho DD1.`, "bu-dem-duoc"),
    B(r`Tương đương topo có giữ tính đầy đủ?`, r`Không.`, "arctan")]);

Dg("metric", "bd-6-2", "Bổ đề", "Lipschitz, liên tục đều, liên tục", "BĐ 6.2", "34–35", r`Lipschitz ⇒ liên tục đều ⇒ liên tục, và hai chiều ngược đều sai.`, [
  Tr("Lipschitz ⇒ liên tục đều: chọn δ?", r`$d(f(x),f(y))\le Md(x,y)$: chọn $\delta=\frac\varepsilon{M+1}$, chung cho mọi điểm.`, r`$\delta=\frac\varepsilon{M+1}$`,
    X(r`$\delta=M\varepsilon$.`, r`Khi đó chỉ được $Md<M^2\varepsilon$, không đủ nhỏ nếu $M>1$. Phải chia chứ không nhân.`)),
  Tr("Liên tục đều mà không Lipschitz?", r`$\sqrt x$ trên $[0,\infty)$: $|\sqrt x-\sqrt y|\le\sqrt{|x-y|}$, nhưng $\frac{\sqrt x}x\to\infty$ khi $x\to0^+$.`, r`$\sqrt x$ trên $[0,\infty)$`,
    X(r`$2x$ trên $\mathbb R$.`, r`$2x$ là Lipschitz với $M=2$.`)),
  Tr("Liên tục mà không liên tục đều?", r`$x^2$ trên $\mathbb R$: $x_n=n$, $y_n=n+\frac1n$ có $|x_n-y_n|\to0$ nhưng $|x_n^2-y_n^2|\ge2$.`, r`$x^2$ trên $\mathbb R$`,
    X(r`$x^2$ trên $[0,1]$.`, r`Trên tập compact, liên tục thì liên tục đều.`, "x2"))
], [B(r`Ánh xạ nào giữ dãy Cauchy?`, r`Ánh xạ liên tục đều. Chỉ liên tục thì không: $f(x)=\frac1x$ biến dãy Cauchy $\frac1n$ trong $(0,1]$ thành dãy $n$.`)]);

Dg("metric", "dl-6-7", "Định lí", "Metric: khả li tương đương DD2", "ĐL 6.7, 6.8", "31", r`Không gian metric $X$ khả li $\iff$ $X$ có cơ sở đếm được.`, [
  Tr("Khả li ⇒ DD2: lấy cơ sở nào?", r`$D$ đếm được trù mật, lấy họ $\{B(a,\frac1n)\mid a\in D,\ n\in\mathbb Z_+\}$, đếm được.`, r`Các $B(a,\frac1n)$ với $a\in D$`,
    X(r`$\{B(x,\frac1n)\mid x\in X,\ n\in\mathbb Z_+\}$.`, r`Là cơ sở nhưng có thể không đếm được. Chỉ lấy tâm trong $D$.`)),
  Tr("Kiểm tra là cơ sở: x ∈ G mở?", r`Có $n$ với $B(x,\frac2n)\subset G$. Chọn $a\in D$ với $d(a,x)<\frac1n$. Khi đó $x\in B(a,\frac1n)\subset B(x,\frac2n)\subset G$.`, r`$B(x,\frac2n)\subset G$, $a\in D$ cách $x$ dưới $\frac1n$`,
    X(r`Lấy $B(x,\frac1n)\subset G$ rồi dùng $B(a,\frac1n)$.`, r`$B(a,\frac1n)$ lệch tâm nên có thể ra ngoài $B(x,\frac1n)$. Phải chừa gấp đôi.`)),
  Tr("DD2 ⇒ khả li?", r`Chọn một điểm trong mỗi tập khác rỗng của cơ sở đếm được.`, r`Mỗi tập cơ sở một điểm`,
    X(r`Lấy tất cả các điểm của các tập cơ sở.`, r`Được cả $X$, chưa chắc đếm được.`))
], [B(r`Ví dụ không gian khả li?`, r`$\mathbb R$ ($\mathbb Q$ trù mật), và $C[a,b]$ với metric max (đa thức hệ số hữu tỉ trù mật, ĐL 6.8).`)]);

/* ===== ÁNH XẠ CO, CANTOR, BAIRE ===== */
Dg("co", "dl-7-9", "Định lí", "Định lí ánh xạ co Banach", "ĐL 7.9", "41", r`$X\neq\varnothing$ là không gian metric đầy đủ, $f:X\to X$, $d(f(x),f(y))\le k\,d(x,y)$ với $0\le k<1$. Khi đó $f$ có duy nhất điểm bất động.`, [
  Tr("Dựng dãy nào?", r`$x_{n+1}=f(x_n)$ với $x_0$ tùy ý. Quy nạp: $d(x_n,x_{n+1})\le k^nd(x_0,x_1)$.`, r`$x_{n+1}=f(x_n)$, $d(x_n,x_{n+1})\le k^nd(x_0,x_1)$`,
    X(r`Lấy dãy bất kỳ trong $X$ rồi rút dãy con hội tụ.`, r`$X$ chỉ đầy đủ, chưa compact. Phải tạo ra dãy Cauchy.`)),
  Tr("Vì sao dãy Cauchy?", r`Với $m>n$: $d(x_n,x_m)\le\sum_{j=n}^{m-1}k^jd(x_0,x_1)\le\frac{k^n}{1-k}d(x_0,x_1)\to0$.`, r`Tổng cấp số nhân: $\le\frac{k^n}{1-k}d(x_0,x_1)$`,
    X(r`Vì $d(x_n,x_{n+1})\to0$.`, r`Chưa đủ để Cauchy, ví dụ $\ln n$. Phải cộng cả chuỗi.`, "ln-n")),
  Tr("Giới hạn là điểm bất động?", r`$X$ đầy đủ nên $x_n\to x^*$. $f$ liên tục nên $x_{n+1}=f(x_n)\to f(x^*)$, vậy $f(x^*)=x^*$.`, r`Đầy đủ cho $x^*$, liên tục cho $f(x^*)=x^*$`,
    X(r`$x_n=x^*$ khi $n$ lớn nên $f(x^*)=x^*$.`, r`Dãy tiến về $x^*$ chứ không cần bằng. Phải qua giới hạn bằng tính liên tục của $f$.`)),
  Tr("Duy nhất?", r`$x^*,y^*$ bất động: $d(x^*,y^*)=d(f(x^*),f(y^*))\le k\,d(x^*,y^*)$ nên $d(x^*,y^*)=0$.`, r`$d\le kd$, $k<1$ ⇒ $d=0$`,
    X(r`Vì giới hạn của dãy là duy nhất.`, r`Chỉ cho biết dãy từ $x_0$ có một giới hạn. Điểm xuất phát khác có thể cho giới hạn khác, nên phải chứng minh riêng.`))
], [B(r`Bỏ đầy đủ?`, r`Sai: $f(x)=\frac x2$ trên $(0,1]$.`),
    B(r`Thay "$k<1$" bằng $d(f(x),f(y))<d(x,y)$?`, r`Sai: $x+\frac1x$ trên $[1,\infty)$.`, "x-cong-1-x")]);

Dg("co", "co-f2", "Bài tập", "f² co thì f có điểm bất động", "ĐL 7.9", "41", r`$X\neq\varnothing$ là không gian metric đầy đủ, $f:X\to X$, và $f^2=f\circ f$ là ánh xạ co với hệ số $k\in[0,1)$. Chứng minh $f$ có duy nhất điểm bất động.`, [
  Tr("Áp dụng Banach cho ánh xạ nào?", r`Cho $f^2$: có duy nhất $x^*$ với $f^2(x^*)=x^*$.`, r`Banach cho $f^2$: duy nhất $x^*$`,
    X(r`Cho $f$.`, r`Giả thiết chỉ nói $f^2$ co, $f$ có thể không co.`)),
  Tr("Vì sao f(x*) = x*?", r`$f^2(f(x^*))=f(f^2(x^*))=f(x^*)$ nên $f(x^*)$ cũng bất động của $f^2$. Do duy nhất, $f(x^*)=x^*$.`, r`$f(x^*)$ cũng bất động của $f^2$ ⇒ bằng $x^*$`,
    X(r`$f(f(x^*))=x^*$ nên $f(x^*)=x^*$.`, r`Chưa suy ra được: $f$ có thể đổi chỗ hai điểm. Phải dùng tính duy nhất.`)),
  Tr("Duy nhất?", r`Điểm bất động của $f$ cũng là điểm bất động của $f^2$, mà $f^2$ chỉ có một.`, r`Bất động của $f$ ⇒ bất động của $f^2$`,
    X(r`Theo Banach cho $f$.`, r`Không áp dụng Banach cho $f$ được.`))
], [B(r`Câu này đã ra ở đâu?`, r`Đề kỳ 2 20–21, câu 4. Bản in ghi $f^1(y)$, nhiều khả năng là $f^2(y)$.`)]);

Dg("co", "co-qua-cau", "Bài tập", "Ánh xạ co trên một quả cầu", "ĐL 7.8, 7.9", "41", r`$X$ là không gian metric đầy đủ, $f:X\to X$ co hệ số $k\in[0,1)$, $x_0\in X$, $r>0$ và $d(f(x_0),x_0)<r(1-k)$. Chứng minh $f$ có duy nhất điểm bất động trong $B(x_0,r)$.`, [
  Tr("f đưa quả cầu đóng vào đâu?", r`Với $d(x,x_0)\le r$: $d(f(x),x_0)\le d(f(x),f(x_0))+d(f(x_0),x_0)<kr+r(1-k)=r$.`, r`$f(\overline B(x_0,r))\subset B(x_0,r)$ nhờ $kr+r(1-k)=r$`,
    X(r`$d(f(x),x_0)\le k\,d(x,x_0)\le kr$.`, r`Chỉ đúng khi $f(x_0)=x_0$. Phải chèn $f(x_0)$.`)),
  Tr("Vì sao dùng được Banach trên quả cầu?", r`$\overline B(x_0,r)$ đóng trong $X$ đầy đủ nên đầy đủ, và $f$ đưa nó vào chính nó.`, r`Quả cầu **đóng** nên đầy đủ, $f$ vào chính nó`,
    X(r`$B(x_0,r)$ là không gian con của $X$ đầy đủ nên đầy đủ.`, r`Quả cầu mở thường không đóng nên không đầy đủ. Phải lấy quả cầu đóng.`)),
  Tr("Vì sao điểm bất động nằm trong quả cầu mở?", r`$x^*=f(x^*)\in f(\overline B(x_0,r))\subset B(x_0,r)$. Duy nhất vì $f$ co.`, r`$x^*=f(x^*)\in B(x_0,r)$`,
    X(r`Vì $x^*\in\overline B(x_0,r)$.`, r`Chưa loại trường hợp $d(x^*,x_0)=r$. Phải dùng ý một.`))
], [B(r`Câu này đã ra ở đâu?`, r`Đề kỳ 1 22–23, câu 5.`)]);

Dg("co", "cau-44", "Bài tập", "Nguyên lí Cantor", "Câu 43, 44", "43", r`$X$ metric. $X$ đầy đủ $\iff$ mọi dãy giảm các tập đóng khác rỗng $(A_n)$ có đường kính $\operatorname{diam}(A_n)\to0$ đều có $\bigcap A_n\neq\varnothing$.`, [
  Tr("Chiều ⇒: chọn dãy?", r`Chọn $x_n\in A_n$. Với $m\ge n$: $x_m,x_n\in A_n$ nên $d(x_n,x_m)\le\operatorname{diam}(A_n)\to0$: Cauchy, hội tụ về $x$.`, r`$x_n\in A_n$, $d(x_n,x_m)\le\operatorname{diam}(A_n)$`,
    Vg(r`Lấy $x\in\bigcap A_n$.`, r`Sự tồn tại của điểm đó là điều phải chứng minh.`)),
  Tr(r`Vì sao $x\in A_N$ với mọi $N$?`, r`Từ chỉ số $N$ trở đi dãy nằm trong $A_N$, mà $A_N$ đóng nên $x\in A_N$.`, r`Đuôi dãy nằm trong $A_N$ đóng`,
    X(r`Vì $x_N\in A_N$ và $x_n\to x$.`, r`Một số hạng chưa đủ. Phải là cả đuôi dãy nằm trong $A_N$, nhờ dãy tập giảm.`)),
  Tr(r`Chiều ⇐: từ dãy Cauchy $(x_n)$ lấy tập nào?`, r`$A_n=\overline{\{x_k\mid k\ge n\}}$: đóng, khác rỗng, giảm, $\operatorname{diam}(A_n)=\operatorname{diam}(\{x_k\mid k\ge n\})\to0$. Điểm chung $x$ có $d(x_n,x)\le\operatorname{diam}(A_n)\to0$.`, r`$A_n=\overline{\{x_k\mid k\ge n\}}$`,
    X(r`$A_n=\{x_k\mid k\ge n\}$.`, r`Chưa chắc đóng. Phải lấy bao đóng; đường kính không đổi.`))
], [B(r`Bỏ $\operatorname{diam}(A_n)\to0$?`, r`Sai: $A_n=[n,\infty)$ trong $\mathbb R$.`), B(r`Bỏ "đóng"?`, r`Sai: $A_n=(0,\frac1n)$ trong $\mathbb R$.`),
    B(r`Bỏ "đầy đủ"?`, r`Sai: trong $X=(0,1)$, $A_n=(0,\frac1n]$ với $n\ge2$ đóng trong $X$, đường kính $\to0$, giao rỗng.`)]);

Dg("co", "dl-7-6", "Định lí", "Định lí Baire và cách dùng", "ĐL 7.6, HQ 7.7", "40", r`$X\neq\varnothing$ là không gian metric đầy đủ, $X=\bigcup_{n\ge1}A_n$. Khi đó có $n_0$ để $\overline{A_{n_0}}$ có phần trong khác rỗng. Dùng để chứng minh $\mathbb Q$ không đầy đủ.`, [
  Tr("Dùng dạng nào?", r`Phản đảo (Hệ quả 7.7): nếu $X=\bigcup A_n$ mà mọi $\overline{A_n}$ có phần trong rỗng thì $X$ **không** đầy đủ.`, r`Mọi $\overline{A_n}$ có phần trong rỗng ⇒ không đầy đủ`,
    X(r`Nếu có $n_0$ mà $\overline{A_{n_0}}$ có phần trong khác rỗng thì $X$ đầy đủ.`, r`Đó là mệnh đề đảo, sai: $\mathbb Q=\mathbb Q$ với $A_1=\mathbb Q$.`)),
  Tr("Viết ℚ thành hợp nào?", r`$\mathbb Q=\bigcup_n\{q_n\}$, đếm được. Mỗi $\{q_n\}$ đóng và có phần trong rỗng trong $\mathbb Q$.`, r`$\mathbb Q=\bigcup\{q_n\}$, phần trong rỗng`,
    X(r`Làm tương tự cho $\mathbb R$ nên $\mathbb R$ cũng không đầy đủ.`, r`$\mathbb R$ không đếm được nên không viết được thành hợp **đếm được** các tập một điểm.`))
], [B(r`Hệ quả thú vị?`, r`$\mathbb R$ đầy đủ nên không thể là hợp đếm được các tập một điểm: $\mathbb R$ không đếm được.`)]);

/* ===== NỀN TẢNG ===== */
Dg("nen", "anh-nguoc", "Bổ đề", "Ảnh và ảnh ngược", "Bài 0, Câu 1", "11–14, 18", r`$f:X\to Y$. Phép lấy ảnh ngược và ảnh xuôi giữ được những gì?`, [
  Tr("Ảnh ngược f⁻¹?", r`Giữ tất cả: hợp, giao, phần bù.`, r`$f^{-1}$ giữ hợp, giao, phần bù`,
    X(r`Chỉ giữ hợp; với giao chỉ có $\subset$.`, r`$x\in f^{-1}(\bigcap B_\alpha)\iff f(x)\in B_\alpha\ \forall\alpha\iff x\in\bigcap f^{-1}(B_\alpha)$: dấu bằng.`)),
  Tr("Ảnh xuôi của giao?", r`$f(A\cap B)\subset f(A)\cap f(B)$, bằng nhau khi $f$ đơn ánh.`, r`$f(A\cap B)\subset f(A)\cap f(B)$`,
    X(r`$f(A\cap B)=f(A)\cap f(B)$.`, r`$f(x)=x^2$, $A=\{-1\}$, $B=\{1\}$: vế trái rỗng, vế phải $\{1\}$.`)),
  Tr("Đi rồi về?", r`$f(f^{-1}(C))\subset C$ và $A\subset f^{-1}(f(A))$.`, r`$f(f^{-1}(C))\subset C$; $A\subset f^{-1}(f(A))$`,
    X(r`$f(f^{-1}(C))=C$.`, r`$f(x)=x^2$, $C=[-1,1]$: vế trái chỉ là $[0,1]$.`))
], [B(r`Khi nào có dấu bằng?`, r`$f(f^{-1}(C))=C$ với mọi $C$ khi và chỉ khi $f$ toàn ánh; $f^{-1}(f(A))=A$ với mọi $A$ khi và chỉ khi $f$ đơn ánh (Câu 1).`)]);

Dg("nen", "de-morgan", "Bổ đề", "Quy tắc De Morgan", "Bài 0", "10", r`Phần bù của hợp và của giao là gì?`, [
  Tr(r`$x\notin\bigcup E_\alpha$ nghĩa là gì?`, r`$x\notin E_\alpha$ với **mọi** $\alpha$. Vậy $X-\bigcup E_\alpha=\bigcap(X-E_\alpha)$.`, r`Phần bù của hợp là giao các phần bù`,
    X(r`Có $\alpha$ để $x\notin E_\alpha$.`, r`Đó là $x\notin\bigcap E_\alpha$. Phủ định của "có" là "với mọi … không".`)),
  Tr("Phần bù của giao?", r`$X-\bigcap E_\alpha=\bigcup(X-E_\alpha)$.`, r`Phần bù của giao là hợp các phần bù`,
    X(r`$X-\bigcap E_\alpha=\bigcap(X-E_\alpha)$.`, r`Với $E_1=\{1\}$, $E_2=\{2\}$ trong $\{1,2\}$: vế trái $\{1,2\}$, vế phải rỗng.`))
], [B(r`Dùng ở đâu trong Topo?`, r`"Hợp tùy ý tập mở là mở" đổi thành "giao tùy ý tập đóng là đóng"; và mọi bài họ tập cho bằng phần bù (bù hữu hạn, bù đếm được, bù compact).`)]);

Dg("nen", "dem-duoc", "Bổ đề", "Tập đếm được", "Bài 0", "16–17", r`Những phép nào giữ tính đếm được?`, [
  Tr("Hợp?", r`Hợp **đếm được** các tập đếm được là đếm được.`, r`Hợp đếm được các tập đếm được`,
    X(r`Hợp tùy ý các tập đếm được là đếm được.`, r`$\mathbb R=\bigcup_{x\in\mathbb R}\{x\}$ không đếm được.`)),
  Tr("ℝ − ℚ có đếm được không?", r`Không: nếu có thì $\mathbb R=\mathbb Q\cup(\mathbb R-\mathbb Q)$ đếm được, vô lí.`, r`$\mathbb R-\mathbb Q$ không đếm được`,
    X(r`Có, vì $\mathbb Q$ đếm được.`, r`Phần bù của tập đếm được trong $\mathbb R$ luôn không đếm được.`)),
  Tr("Ảnh của tập đếm được?", r`Đếm được: $|f(X)|\le|X|$.`, r`$|f(X)|\le|X|$`,
    X(r`Chỉ đếm được khi $f$ đơn ánh.`, r`Không cần đơn ánh: gộp điểm chỉ làm ít phần tử đi.`))
], [B(r`Dùng ở đâu?`, r`Chứng minh khả li (chỉ ra tập đếm được trù mật), và topo bù đếm được.`)]);

/* ===== LIÊN THÔNG (đọc thêm) ===== */
Dg("lienthong", "dn-lien-thong", "Định nghĩa", "Liên thông", "ĐL 3.3", "66–67", r`Không gian topo $X$ liên thông khi nào?`, [
  Tr("Qua hai tập mở?", r`$X$ **không** viết được thành hợp hai tập mở, khác rỗng, rời nhau.`, r`Không tách được thành hai tập mở khác rỗng, rời nhau`,
    X(r`$X$ không viết được thành hợp hai tập mở rời nhau.`, r`Thiếu "khác rỗng": $X=X\cup\varnothing$ luôn viết được.`)),
  Tr("Qua tập vừa đóng vừa mở?", r`Chỉ có $\varnothing$ và $X$ là vừa đóng vừa mở.`, r`Chỉ $\varnothing$, $X$ vừa đóng vừa mở`,
    X(r`Không có tập nào vừa đóng vừa mở.`, r`$\varnothing$ và $X$ luôn vừa đóng vừa mở.`))
], [B(r`Topo bù hữu hạn trên tập vô hạn có liên thông?`, r`Có: hai tập mở khác rỗng luôn cắt nhau.`, "bu-huu-han")]);

Dg("lienthong", "dl-3-4", "Định lí", "Tập liên thông của ℝ", "ĐL 3.4", "67", r`Các tập con liên thông khác rỗng của $\mathbb R$ là các khoảng (kể cả đoạn, nửa khoảng, một điểm, $\mathbb R$).`, [
  Tr("A không là khoảng thì tách thế nào?", r`Có $x<y<z$ với $x,z\in A$, $y\notin A$. Lấy $U=(-\infty,y)$, $V=(y,\infty)$.`, r`$y\notin A$ ở giữa: $U=(-\infty,y)$, $V=(y,\infty)$`,
    X(r`$U=(-\infty,y]$, $V=[y,\infty)$.`, r`Hai tập này không mở.`)),
  Tr("Vì sao khoảng thì liên thông (ý chính)?", r`Giả sử $U,V$ tách $A$, lấy $x\in U$, $z\in V$, $x<z$. Xét $s=\sup\{t\in[x,z]\mid t\in U\}$. $s\in U$ hay $s\in V$ đều mâu thuẫn vì $U,V$ mở.`, r`Xét $s=\sup$ phần thuộc $U$ trên $[x,z]$`,
    Th(r`Vì khoảng không có lỗ hổng.`, r`Trực giác đúng, nhưng phải nói bằng tiên đề cận trên đúng. Trên $\mathbb Q$ câu này nghe cũng ổn mà kết luận sai.`))
], [B(r`$\mathbb Q$ có liên thông?`, r`Không: $(-\infty,\sqrt2)$ và $(\sqrt2,\infty)$ tách $\mathbb Q$.`, "q")]);

Dg("lienthong", "dl-3-5", "Định lí", "Ảnh liên tục và giá trị trung gian", "ĐL 3.5, 3.6", "67", r`$f$ liên tục, $A$ liên thông thì $f(A)$ liên thông. Suy ra định lí giá trị trung gian.`, [
  Tr("Giả sử U, V mở tách f(A). Làm gì?", r`$f^{-1}(U)$, $f^{-1}(V)$ mở và tách $A$: phủ $A$, cùng cắt $A$, không có điểm chung trong $A$.`, r`Kéo về: $f^{-1}(U),f^{-1}(V)$ tách $A$`,
    X(r`$f(U)$, $f(V)$ tách $A$.`, r`$U,V$ nằm trong $Y$. Phải lấy ảnh ngược.`)),
  Tr("Giá trị trung gian?", r`$f:X\to\mathbb R$: $f(A)$ liên thông nên là khoảng, do đó chứa mọi $m$ nằm giữa $f(a)$ và $f(b)$.`, r`$f(A)$ là khoảng ⇒ chứa mọi $m$ ở giữa`,
    X(r`$f(A)$ compact nên chứa $m$.`, r`$\{0,1\}$ compact mà không chứa $\frac12$. Cần liên thông.`))
], [B(r`Áp dụng?`, r`Mọi $f:[0,1]\to[0,1]$ liên tục có điểm bất động: xét $g(x)=x-f(x)$, có $g(0)\le0\le g(1)$.`)]);

Dg("lienthong", "dl-3-7", "Định lí", "Bao đóng của tập liên thông", "ĐL 3.7, 3.8", "67", r`$A$ liên thông, $A\subset B\subset\overline A$. Khi đó $B$ liên thông.`, [
  Tr("Giả sử U, V mở tách B. A nằm ở đâu?", r`$A\subset U\cup V$, $A\cap U\cap V=\varnothing$ và $A$ liên thông nên $A$ nằm trọn trong một tập, giả sử $A\subset U$.`, r`$A$ liên thông ⇒ $A\subset U$`,
    X(r`$A$ cắt cả $U$ lẫn $V$ vì $B$ cắt cả hai.`, r`$B$ cắt $V$ chưa có nghĩa là $A$ cắt $V$. Mà nếu $A$ cắt cả hai thì $U,V$ tách $A$, trái giả thiết.`)),
  Tr("Mâu thuẫn?", r`Lấy $b\in B\cap V$. Vì $b\in\overline A$ và $V$ mở nên $V\cap A\neq\varnothing$. Nhưng $A\subset U$ nên $A\cap V\subset B\cap U\cap V=\varnothing$.`, r`$b\in\overline A\cap V$ ⇒ $V\cap A\ne\varnothing$, vô lí`,
    X(r`$b\in V$ và $b\in\overline A\subset U$.`, r`$A\subset U$ không cho $\overline A\subset U$. Phải dùng định nghĩa điểm dính.`))
], [B(r`Ví dụ?`, r`$(0,1)$ liên thông nên $(0,1]$, $[0,1]$ liên thông.`)]);

/* ===== BỔ SUNG CHO ĐỦ MỤC GIÁO TRÌNH ===== */
Dg("metric", "dn-hoi-tu", "Định nghĩa", "Dãy hội tụ trong không gian metric", "MĐ 5.3, 5.5", "21–22", r`$x_n\to a$ trong $(X,d)$ nghĩa là gì? Vì sao giới hạn duy nhất?`, [
  Tr("Định nghĩa?", r`$\forall\varepsilon>0,\ \exists n_0,\ \forall n\ge n_0:\ d(x_n,a)<\varepsilon$, tức $d(x_n,a)\to0$ trong $\mathbb R$.`, r`$d(x_n,a)\to0$`,
    X(r`$\exists n_0,\ \forall\varepsilon>0,\ \forall n\ge n_0:\ d(x_n,a)<\varepsilon$.`, r`Đổi thứ tự lượng từ: khi đó $d(x_n,a)=0$ với $n\ge n_0$, tức dãy phải dừng. $\frac1n\to0$ không thỏa.`),
    X(r`$\forall\varepsilon>0$ có vô hạn $n$ với $d(x_n,a)<\varepsilon$.`, r`$(-1)^n$ thỏa với $a=1$ mà không hội tụ về 1.`)),
  Tr(r`Giới hạn duy nhất: giả sử $x_n\to a$ và $x_n\to b$?`, r`$d(a,b)\le d(a,x_n)+d(x_n,b)\to0$ nên $d(a,b)=0$, $a=b$.`, r`$d(a,b)\le d(a,x_n)+d(x_n,b)\to0$`,
    X(r`$d(a,b)=d(a,x_n)+d(x_n,b)$.`, r`Chỉ có $\le$. Dấu bằng cần $x_n$ "nằm giữa" $a$ và $b$.`)),
  Tr("Dãy con?", r`$x_n\to a$ thì mọi dãy con $x_{n_k}\to a$, vì $n_k\ge k$.`, r`Mọi dãy con cùng giới hạn, do $n_k\ge k$`,
    X(r`Có một dãy con $x_{n_k}\to a$ thì $x_n\to a$.`, r`Chiều ngược sai: $(-1)^n$.`))
], [B(r`Cách chứng minh một dãy **không** hội tụ?`, r`Chỉ ra hai dãy con có giới hạn khác nhau, hoặc chỉ ra không dãy con nào Cauchy, hoặc giả sử có giới hạn rồi chỉ ra mâu thuẫn.`)]);

Dg("metric", "md-5-2", "Ví dụ", "Các metric chuẩn", "MĐ 5.2", "20–21", r`Trên $\mathbb R^m$, $C[a,b]$ ($a<b$) và tập bất kỳ thường dùng những metric nào?`, [
  Tr("Trên ℝᵐ (m ≥ 1)?", r`$d=\sqrt{\sum|x_i-y_i|^2}$, $d_1=\sum|x_i-y_i|$, $d_\infty=\max|x_i-y_i|$. Ba metric này so sánh được: $d_\infty\le d\le d_1\le m\,d_\infty$.`, r`$d_\infty\le d\le d_1\le m\,d_\infty$`,
    X(r`$\min_i|x_i-y_i|$ cũng là metric.`, r`Hai điểm $(0,0)$ và $(0,1)$ khác nhau mà min bằng 0.`)),
  Tr("Trên C[a,b]?", r`$d(x,y)=\max|x(t)-y(t)|$ và $\rho(x,y)=\int_a^b|x(t)-y(t)|dt$, với $\rho\le(b-a)d$ nhưng không có chiều ngược lại.`, r`Max và tích phân, chỉ có $\rho\le(b-a)d$`,
    X(r`Hai metric này so sánh được như trên $\mathbb R^m$.`, r`Dãy tam giác: $\rho\to0$ mà $d=1$, nên không có $C$ với $d\le C\rho$.`, "tam-giac")),
  Tr("Trên tập bất kỳ?", r`Metric rời rạc: $d(x,y)=1$ nếu $x\neq y$, bằng 0 nếu $x=y$. Mọi tập con đều mở và đóng.`, r`Rời rạc: mọi tập con vừa mở vừa đóng`,
    X(r`Metric rời rạc làm mọi dãy đều hội tụ.`, r`Ngược lại: dãy chỉ hội tụ khi dừng. Mọi dãy hội tụ về mọi điểm là topo **thô**.`, "tho"))
], [B(r`Vì sao max trong $C[a,b]$ luôn tồn tại?`, r`Hàm $|x-y|$ liên tục trên đoạn $[a,b]$ compact nên đạt giá trị lớn nhất. Trên $C(0,1)$ thì không dùng được công thức này.`)]);

Dg("metric", "dn-vi-tri", "Định nghĩa", "Điểm trong, điểm dính, điểm biên", "ĐN 6.2", "26–28", r`Trong không gian metric, $x$ là điểm trong, điểm dính, điểm biên của $A$ khi nào?`, [
  Tr("Điểm trong?", r`**Có** $r>0$ với $B(x,r)\subset A$.`, r`Có $r$: $B(x,r)\subset A$`,
    X(r`$x\in A$.`, r`$0\in[0,1]$ nhưng quả cầu $(-r,r)$ nào cũng ra ngoài $[0,1]$.`)),
  Tr("Điểm dính?", r`Với **mọi** $r>0$: $B(x,r)\cap A\neq\varnothing$. Tập các điểm dính là $\overline A$.`, r`Mọi $r$: $B(x,r)$ cắt $A$`,
    X(r`Có $r>0$ với $B(x,r)\cap A\neq\varnothing$.`, r`Với $r$ đủ lớn thì điểm nào cũng thỏa.`)),
  Tr("Điểm biên?", r`Mọi $B(x,r)$ cắt **cả** $A$ lẫn $X-A$. Tức $\operatorname{Bd}A=\overline A\cap\overline{X-A}=\overline A-\operatorname{Int} A$.`, r`Mọi $B(x,r)$ cắt cả $A$ và $X-A$`,
    X(r`$\operatorname{Bd}A=\overline A-A$.`, r`$A=[0,1]$ có $\overline A-A=\varnothing$ nhưng $\operatorname{Bd}A=\{0,1\}$.`))
], [B(r`$\mathbb Q$ trong $\mathbb R$?`, r`$\operatorname{Int}\mathbb Q=\varnothing$, $\overline{\mathbb Q}=\mathbb R$, $\operatorname{Bd}\mathbb Q=\mathbb R$.`)]);

Dg("tapla", "dn-day", "Định nghĩa", "Dãy hội tụ trong không gian topo", "", "54", r`$x_n\to x$ trong không gian topo $(X,\mathcal T)$ khi nào?`, [
  Tr("Định nghĩa?", r`Với **mọi** tập mở $U\ni x$, có $n_0$ (phụ thuộc $U$) để $x_n\in U$ với mọi $n\ge n_0$.`, r`Mọi $U\ni x$ mở: $x_n\in U$ từ một $n_0$ trở đi`,
    X(r`Với mọi $\varepsilon>0$ có $n_0$ để $d(x_n,x)<\varepsilon$.`, r`Không gian topo tổng quát không có metric.`),
    X(r`Mọi tập mở $U\ni x$ chứa vô hạn số hạng của dãy.`, r`Chưa đủ: $(-1)^n$ có vô hạn số hạng trong mọi lân cận của 1.`)),
  Tr("Giới hạn có duy nhất không?", r`Không chắc. Topo thô: mọi dãy hội tụ về mọi điểm. Không gian $T_2$ thì duy nhất.`, r`Chỉ duy nhất khi có thêm giả thiết như $T_2$`,
    X(r`Có, luôn duy nhất.`, r`Trên $\mathbb R$ với topo bù hữu hạn, $x_n=n$ hội tụ về mọi điểm.`, "bu-huu-han"))
], [B(r`Topo rời rạc?`, r`$\{x\}$ mở nên $x_n\to x$ khi và chỉ khi $x_n=x$ từ một chỗ trở đi.`, "roi-rac-r")]);

Dg("compact", "vd-8", "Ví dụ", "Đoạn [a,b] compact", "Ví dụ 8", "70", r`Chứng minh $[a,b]$ compact trong $\mathbb R$ bằng phủ mở.`, [
  Tr(r`Cho phủ mở $(V_\alpha)$. Xét tập nào?`, r`$S=\{x\in[a,b]\mid[a,x]$ phủ được bằng hữu hạn $V_\alpha\}$. Ta có $a\in S$. Đặt $s=\sup S$.`, r`$S=\{x\mid[a,x]$ phủ hữu hạn$\}$, $s=\sup S$`,
    X(r`Chọn với mỗi $x\in[a,b]$ một $V_x\ni x$, được phủ con hữu hạn.`, r`$[a,b]$ có vô hạn điểm nên họ này có thể vô hạn.`)),
  Tr("Vì sao s ∈ S?", r`$s\in V_{\alpha_0}$ mở nên có $\varepsilon$ với $(s-\varepsilon,s+\varepsilon)\subset V_{\alpha_0}$. Có $x\in S$, $x>s-\varepsilon$. Thêm $V_{\alpha_0}$ vào phủ hữu hạn của $[a,x]$ thì phủ được $[a,s]$.`, r`$V_{\alpha_0}\ni s$, thêm vào phủ của $[a,x]$, $x>s-\varepsilon$`,
    X(r`Vì sup của một tập luôn thuộc tập đó.`, r`Sai: $\sup(0,1)=1\notin(0,1)$.`)),
  Tr("Vì sao s = b?", r`Nếu $s<b$ thì phủ trên còn phủ được $[a,s']$ với $s'\in(s,s+\varepsilon)$, $s'\le b$: trái $s=\sup S$.`, r`$s<b$ thì đi xa hơn $s$ được: vô lí`,
    X(r`Vì $s\le b$ và $b\in[a,b]$.`, r`Chỉ cho $s\le b$. Phải loại $s<b$.`))
], [B(r`Lập luận hỏng ở đâu với $[a,b)$?`, r`$s=b$ không thuộc tập nên không có $V_{\alpha_0}\ni s$. Phủ $\{(a-1,b-\frac1n)\}$ không có phủ con hữu hạn.`, "nua-khoang"),
    B(r`Trong $\mathbb R^k$?`, r`Compact khi và chỉ khi đóng và bị chặn. $\mathbb R^k$ không bị chặn nên không compact.`)]);

Dg("compact", "cau-110", "Bài tập", "Hợp và giao các tập compact", "Câu 110, 112", "71", r`Hợp hữu hạn các tập compact là compact. Nếu $X$ là $T_2$ thì giao hai tập compact là compact.`, [
  Tr("Hợp A ∪ B: bắt đầu?", r`Cho phủ mở **bất kỳ** của $A\cup B$. Nó cũng phủ $A$ và phủ $B$.`, r`Phủ mở của $A\cup B$ cũng phủ $A$, phủ $B$`,
    X(r`Lấy phủ hữu hạn của $A$ và phủ hữu hạn của $B$.`, r`Tập nào cũng có một phủ hữu hạn ($\{X\}$). Phải bắt đầu từ phủ cho trước.`)),
  Tr("Kết thúc?", r`Rút phủ con hữu hạn cho $A$, cho $B$, rồi gộp lại: vẫn hữu hạn.`, r`Gộp hai phủ con hữu hạn`,
    X(r`Lập luận này đúng cho hợp vô hạn tập.`, r`Gộp vô hạn phủ con thì không còn hữu hạn: $\mathbb R=\bigcup_n[-n,n]$ không compact.`)),
  Tr("Giao A ∩ B trong T₂?", r`$B$ compact trong $T_2$ nên đóng. $A\cap B$ là tập đóng trong $A$ compact nên compact.`, r`$B$ đóng nhờ $T_2$; $A\cap B$ đóng trong $A$ compact`,
    X(r`$A\cap B\subset A$ compact nên compact.`, r`Tập con của tập compact chưa chắc compact: $(0,1)\subset[0,1]$. Phải là tập con **đóng**.`))
], [B(r`Chứng minh hợp bằng dãy, trong không gian metric?`, r`Dãy trong $A\cup B$ có vô hạn số hạng thuộc $A$ hoặc thuộc $B$. Rút dãy con trong tập đó rồi dùng tính compact.`)]);

Dg("tich", "dl-8-12", "Định lí", "Tích của hai không gian metric", "ĐL 8.12, 8.14", "48", r`$X,Y\neq\varnothing$ metric. $X\times Y$ compact $\iff$ $X$ và $Y$ compact.`, [
  Tr(r`Chiều ⇐: cho dãy $(x_n,y_n)$. Rút dãy con thế nào?`, r`Rút **lần lượt**: $x_{n_k}\to x$ nhờ $X$ compact, rồi từ $(y_{n_k})$ rút tiếp $y_{n_{k_j}}\to y$ nhờ $Y$ compact.`, r`Rút hai lần, lần hai rút từ dãy con`,
    X(r`Rút $x_{n_k}\to x$ và $y_{m_k}\to y$ độc lập.`, r`Hai dãy chỉ số khác nhau nên $(x_{n_k},y_{m_k})$ không là dãy con của $(x_n,y_n)$.`)),
  Tr("Kết luận?", r`$x_{n_{k_j}}\to x$ (dãy con của dãy hội tụ) nên $(x_{n_{k_j}},y_{n_{k_j}})\to(x,y)$.`, r`Dãy con của dãy hội tụ vẫn hội tụ, ghép tọa độ`,
    Th(r`$y_{n_{k_j}}\to y$.`, r`Đúng, còn thiếu tọa độ thứ nhất: $x_{n_{k_j}}\to x$ vì là dãy con của dãy hội tụ $(x_{n_k})$.`)),
  Tr("Chiều ⇒?", r`$X=p_1(X\times Y)$, $Y=p_2(X\times Y)$ là ảnh liên tục của tập compact.`, r`Ảnh của phép chiếu liên tục`,
    X(r`$X\subset X\times Y$ nên $X$ compact.`, r`$X$ không là tập con của $X\times Y$. Dùng phép chiếu, và cần $Y\ne\varnothing$ để $p_1$ toàn ánh.`))
], [B(r`Còn tính chất nào truyền qua tích như vậy?`, r`Đầy đủ, khả li, hoàn toàn bị chặn (ĐL 8.12). Với tập con khác rỗng: $A\times B$ đóng (mở, trù mật) khi và chỉ khi $A$ và $B$ đều đóng (mở, trù mật) (ĐL 8.14).`),
    B(r`Vì sao cần "khác rỗng"?`, r`$A\times\varnothing=\varnothing$ luôn đóng, kể cả khi $A$ không đóng.`)]);
