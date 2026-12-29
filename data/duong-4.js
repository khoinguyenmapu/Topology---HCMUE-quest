// ĐƯỜNG ĐI: các bài tập còn lại của giáo trình, phần không gian metric (Câu 3 đến Câu 65).
// Cách viết Tr, X, L, B, Dg: xem đầu tệp duong-1.js. Kí hiệu theo Munkres: xem Bảng kí hiệu trong Thư viện.

/* ===== DÃY HÀM, CAUCHY, ĐẦY ĐỦ ===== */
Dg("ham", "cau-12", "Bài tập", "Metric max có trọng số", "Câu 12", "24", r`Trên $C[a,b]$ cho $d_\alpha(x,y)=\max_te^{-\alpha t}|x(t)-y(t)|$, $\alpha\ge0$. Chứng minh $d_\alpha$ so sánh được với metric max $d_0$.`, [
  Tr("Chặn trọng số trên [a,b]?", r`Vì $\alpha\ge0$ nên $e^{-\alpha b}\le e^{-\alpha t}\le e^{-\alpha a}$ với mọi $t\in[a,b]$.`, r`$e^{-\alpha b}\le e^{-\alpha t}\le e^{-\alpha a}$`,
    X(r`$e^{-\alpha a}\le e^{-\alpha t}\le e^{-\alpha b}$.`, r`Ngược chiều: $t\mapsto e^{-\alpha t}$ là hàm giảm.`)),
  Tr("Suy ra so sánh?", r`$e^{\alpha a}d_\alpha\le d_0\le e^{\alpha b}d_\alpha$.`, r`$e^{\alpha a}d_\alpha\le d_0\le e^{\alpha b}d_\alpha$`,
    X(r`$d_\alpha\le d_0\le d_\alpha$.`, r`Vậy thì hai metric bằng nhau, chỉ đúng khi $\alpha=0$.`)),
  Tr("Hệ quả?", r`$(C[a,b],d_\alpha)$ đầy đủ, cùng topo và cùng dãy hội tụ với $d_0$.`, r`$d_\alpha$ cũng đầy đủ, cùng topo`,
    X(r`$d_\alpha$ và metric tích phân cũng so sánh được.`, r`Không: dãy tam giác hội tụ theo tích phân mà không theo $d_\alpha$.`, "tam-giac"))
], [B(r`Vì sao cần metric này khi đã có $d_0$?`, r`Chọn $\alpha$ lớn thì ánh xạ tích phân trở thành ánh xạ co (Câu 38), dùng được định lí Banach.`)]);

Dg("ham", "cau-13", "Bài tập", "Dãy gai cao dần", "Câu 13", "24–25", r`Trên $C[-1,1]$ cho $x_n(t)=\max\{n-n^3|t|,0\}$. Chứng minh $x_n$ hội tụ theo metric tích phân $\rho$, không hội tụ theo metric max $d$.`, [
  Tr(r`Hình dạng của $x_n$?`, r`Tam giác đáy $[-\frac1{n^2},\frac1{n^2}]$, chiều cao $n$.`, r`Đáy $\frac2{n^2}$, cao $n$`,
    X(r`Tam giác đáy $[-\frac1n,\frac1n]$, chiều cao $n$.`, r`$n-n^3|t|=0$ khi $|t|=\frac1{n^2}$. Nếu đáy là $\frac2n$ thì diện tích bằng 1, không tiến về 0.`)),
  Tr("Theo ρ?", r`$\rho(x_n,0)=\frac12\cdot\frac2{n^2}\cdot n=\frac1n\to0$.`, r`$\rho(x_n,0)=\frac1n\to0$`,
    X(r`$x_n(0)=n\to\infty$ nên không hội tụ theo $\rho$.`, r`Giá trị tại một điểm không quyết định tích phân.`)),
  Tr("Theo d?", r`$d(x_n,0)=n$: dãy không bị chặn theo $d$ nên không hội tụ. Không cần tìm giới hạn.`, r`$d(x_n,0)=n$, không bị chặn ⇒ không hội tụ`,
    Kh(r`Giới hạn nếu có phải là 0, mà $d(x_n,0)\not\to0$.`, r`Đi được: hội tụ theo $d$ kéo theo hội tụ theo $\rho$, mà giới hạn theo $\rho$ là 0 và duy nhất, nên giới hạn theo $d$ chỉ có thể là 0. Ở đây có cách ngắn hơn: dãy hội tụ thì bị chặn.`))
], [B(r`So với dãy tam giác (Câu 9) khác gì?`, r`Ở đó chiều cao luôn bằng 1 nên dãy bị chặn, phải loại giới hạn. Ở đây dãy không bị chặn.`, "tam-giac")]);

Dg("ham", "cau-36", "Bài tập", "Ba cách nhận ra dãy Cauchy", "Câu 36", "37", r`Trong không gian metric, làm sao nhận ra dãy Cauchy mà chưa biết giới hạn?`, [
  Tr(r`Biết $d(x_n,x_{n+1})\le\alpha_n$. Thêm điều gì về $(\alpha_n)$ thì **đủ** để $(x_n)$ Cauchy?`, r`$\sum\alpha_n<\infty$ là đủ: với $m>n$, $d(x_n,x_m)\le\sum_{k=n}^{m-1}\alpha_k$, nhỏ hơn phần đuôi của chuỗi hội tụ.`, r`$\sum\alpha_n<\infty$, cộng tam giác, dùng đuôi chuỗi`,
    X(r`$\alpha_n\to0$ là đủ.`, r`Không đủ: $x_n=\ln n$ có $\alpha_n=\ln(1+\frac1n)\to0$.`, "ln-n")),
  Tr(r`Biết $d(x_n,x_m)\le C\rho(y_n,y_m)$?`, r`$(y_n)$ Cauchy thì $(x_n)$ Cauchy.`, r`$(y_n)$ Cauchy ⇒ $(x_n)$ Cauchy`,
    X(r`$(x_n)$ Cauchy thì $(y_n)$ Cauchy.`, r`Ngược chiều: $x_n=0$, $y_n=n$ thỏa bất đẳng thức mà $(y_n)$ không Cauchy.`)),
  Tr(r`Biết $d(x_n,y_n)\to0$?`, r`Hai dãy cùng Cauchy hoặc cùng không, cùng hội tụ hoặc cùng không: $d(x_n,x_m)\le d(x_n,y_n)+d(y_n,y_m)+d(y_m,x_m)$.`, r`Cùng tính chất Cauchy và hội tụ`,
    X(r`Cả hai dãy đều hội tụ.`, r`$x_n=y_n=n$ có $d(x_n,y_n)=0$ mà không dãy nào hội tụ.`))
], [B(r`Ý một được dùng ở đâu?`, r`Trong chứng minh định lí Banach, với $\alpha_n=k^nd(x_0,x_1)$.`),
  B(r`$\sum d(x_n,x_{n+1})<\infty$ có phải điều kiện **cần** để $(x_n)$ Cauchy không?`, r`Không, chỉ là điều kiện đủ. Trong $\mathbb R$, $x_n=\frac{(-1)^n}n\to0$ nên Cauchy, nhưng $|x_{n+1}-x_n|=\frac1n+\frac1{n+1}$ có tổng phân kì.`)]);

Dg("ham", "cau-41", "Bài tập", "ℚ không đầy đủ", "Câu 41", "42", r`Chứng minh $\mathbb Q$ với metric $|x-y|$ không đầy đủ.`, [
  Tr("Chọn dãy nào?", r`Dãy số hữu tỉ $x_n\to\sqrt2$ trong $\mathbb R$, ví dụ $x_n=\frac{\lfloor10^n\sqrt2\rfloor}{10^n}$.`, r`$x_n\in\mathbb Q$, $x_n\to\sqrt2$ trong $\mathbb R$`,
    X(r`Dãy $x_n=n$.`, r`Dãy này không Cauchy nên không nói lên điều gì.`)),
  Tr("Vì sao Cauchy?", r`Vì hội tụ trong $\mathbb R$, mà metric trên $\mathbb Q$ chính là metric cảm sinh từ $\mathbb R$.`, r`Hội tụ trong $\mathbb R$ ⇒ Cauchy, cùng metric`,
    X(r`Vì hội tụ trong $\mathbb Q$.`, r`Nếu hội tụ trong $\mathbb Q$ thì không còn là phản ví dụ.`)),
  Tr("Vì sao không hội tụ trong ℚ?", r`Nếu $x_n\to q\in\mathbb Q$ thì cũng $x_n\to q$ trong $\mathbb R$; giới hạn duy nhất cho $q=\sqrt2\notin\mathbb Q$, vô lí.`, r`Giới hạn trong $\mathbb R$ duy nhất là $\sqrt2\notin\mathbb Q$`,
    X(r`Vì các $x_n$ đều khác $\sqrt2$.`, r`Không liên quan. Phải loại mọi $q\in\mathbb Q$ bằng tính duy nhất của giới hạn.`))
], [B(r`Cách khác?`, r`Dùng ĐL 7.8: $\mathbb Q$ không đóng trong $\mathbb R$ đầy đủ. Hoặc Hệ quả 7.7 của Baire: $\mathbb Q$ là hợp đếm được các tập một điểm.`, "q")]);

Dg("ham", "cau-42", "Bài tập", "Tính đầy đủ và ln(1+d)", "Câu 42", "42–43", r`$\rho=\ln(1+d)$. Chứng minh: $(X,\rho)$ đầy đủ thì $(X,d)$ đầy đủ.`, [
  Tr(r`Cho $(x_n)$ Cauchy theo $d$. Bước đầu?`, r`$\rho\le d$ (vì $\ln(1+a)\le a$) nên $(x_n)$ Cauchy theo $\rho$.`, r`$\ln(1+a)\le a$ ⇒ Cauchy theo $\rho$`,
    Vg(r`$(x_n)$ hội tụ theo $d$ vì là dãy Cauchy.`, r`Đó là điều phải chứng minh.`)),
  Tr("Tiếp theo?", r`$(X,\rho)$ đầy đủ nên $x_n\to x$ theo $\rho$.`, r`Đầy đủ của $\rho$ cho $x$`,
    Vg(r`$(X,d)$ đầy đủ nên $x_n\to x$ theo $d$.`, r`Vòng tròn: đang chứng minh $(X,d)$ đầy đủ.`)),
  Tr("Trở lại d?", r`$d=e^\rho-1$ nên $\rho(x_n,x)\to0$ kéo theo $d(x_n,x)\to0$.`, r`$d=e^\rho-1\to0$`,
    X(r`$d\le\rho$ nên $d(x_n,x)\to0$.`, r`Ngược chiều: $\rho\le d$. Phải dùng công thức ngược $d=e^\rho-1$.`))
], [B(r`Chiều ngược lại có đúng không?`, r`Có. Vì $d=e^\rho-1$ nên hai metric có cùng dãy Cauchy và cùng dãy hội tụ.`)]);

/* ===== METRIC, MỞ, ĐÓNG ===== */
Dg("metric", "cau-3", "Bài tập", "Chứng tỏ dãy không hội tụ về x", "Câu 3", "23", r`Khi nào biết chắc $x_n\not\to x$ trong $(X,d)$?`, [
  Tr(r`Phủ định của $x_n\to x$?`, r`Có $\varepsilon_0>0$ sao cho với mọi $n_0$ có $n\ge n_0$ mà $d(x_n,x)\ge\varepsilon_0$.`, r`$\exists\varepsilon_0\ \forall n_0\ \exists n\ge n_0$: $d(x_n,x)\ge\varepsilon_0$`,
    X(r`Có $n_0$ để $d(x_n,x)\ge\varepsilon_0$ với mọi $n\ge n_0$.`, r`Quá mạnh: $(-1)^n\not\to1$ nhưng các số hạng chẵn bằng đúng 1.`)),
  Tr("Dạng dãy con?", r`Có $\varepsilon_0>0$ và dãy con với $d(x_{n_k},x)\ge\varepsilon_0$ với mọi $k$.`, r`Dãy con đứng xa $x$ ít nhất $\varepsilon_0$`,
    X(r`Có dãy con hội tụ về điểm khác $x$.`, r`Đủ nhưng không cần: $x_n=n$ không hội tụ về 0 mà cũng không có dãy con hội tụ.`))
], [B(r`Dùng ở đâu?`, r`Mở đầu mọi chứng minh phản chứng kiểu "đồ thị đóng, $Y$ compact thì $f$ liên tục" (Câu 57).`),
    B(r`Dãy dừng?`, r`Nếu $x_n=x_0$ từ một chỗ trở đi thì $x_n\to x_0$, trong mọi không gian.`)]);

Dg("metric", "cau-16", "Bài tập", "Hai mẹo với quả cầu", "Câu 16, 19", "31–32", r`(a) $x\in B(a,r)$ thì $B(x,r)\subset B(a,2r)$. (b) $y\notin B(x,r_1)$ và $x\notin B(y,r_2)$ thì $B(x,\frac{r_1}2)\cap B(y,\frac{r_2}2)=\varnothing$.`, [
  Tr("Ý (a)?", r`$z\in B(x,r)$: $d(z,a)\le d(z,x)+d(x,a)<r+r=2r$.`, r`Tam giác qua $x$: $<r+r$`,
    X(r`$B(x,r)\subset B(a,r)$ vì $x\in B(a,r)$.`, r`Lệch tâm nên tràn ra ngoài. Phải gấp đôi bán kính.`)),
  Tr("Ý (b): giả thiết cho gì?", r`$d(x,y)\ge\max\{r_1,r_2\}$.`, r`$d(x,y)\ge\max\{r_1,r_2\}$`,
    X(r`$d(x,y)\ge r_1+r_2$.`, r`Quá mạnh. Chỉ biết $d(x,y)\ge r_1$ và $d(x,y)\ge r_2$.`)),
  Tr("Giả sử có z thuộc cả hai?", r`$d(x,y)\le d(x,z)+d(z,y)<\frac{r_1+r_2}2\le\max\{r_1,r_2\}$, vô lí.`, r`$d(x,y)<\frac{r_1+r_2}2\le\max\{r_1,r_2\}$: vô lí`,
    X(r`$d(x,y)<r_1+r_2$, vô lí.`, r`Không mâu thuẫn. Chính vì vậy mới phải chia đôi bán kính.`))
], [B(r`Ý (b) dùng để làm gì?`, r`Chọn bán kính khác nhau cho từng điểm rồi chia đôi để hai tập mở rời nhau. Cách thứ hai để làm Câu 37.`)]);

Dg("metric", "cau-17", "Bài tập", "Không gian metric rời rạc", "Câu 6, 17, 22, 30", "23, 31–33", r`$d(x,y)=1$ khi $x\neq y$, $d(x,x)=0$. Các quả cầu, tập mở, tập trù mật là gì?`, [
  Tr("Quả cầu bán kính 1?", r`$B(z,1)=\{z\}$ còn quả cầu đóng bán kính 1 là cả $X$.`, r`$B(z,1)=\{z\}$, quả cầu đóng bán kính 1 là $X$`,
    X(r`Cả hai đều bằng $\{z\}$.`, r`Quả cầu đóng lấy dấu $\le$: mọi điểm đều cách $z$ không quá 1.`)),
  Tr("Tập nào mở, tập nào đóng?", r`Mọi tập con vừa mở vừa đóng, vì $B(x,1)=\{x\}\subset A$ với mọi $x\in A$.`, r`Mọi tập vừa mở vừa đóng`,
    X(r`Chỉ $\varnothing$ và $X$ mở.`, r`Đó là topo thô, trái ngược với topo rời rạc.`, "tho")),
  Tr("Khi nào khả li?", r`Khi và chỉ khi $X$ đếm được: tập trù mật duy nhất là $X$.`, r`Khả li ⇔ $X$ đếm được`,
    X(r`Luôn khả li, vì là không gian metric.`, r`Metric không kéo theo khả li: $\mathbb R$ rời rạc.`, "roi-rac-r"))
], [B(r`Bao đóng của quả cầu mở có bằng quả cầu đóng? (Câu 30)`, r`Không, khi $X$ có hơn một điểm: $\overline{B(z,1)}=\{z\}\ne X$.`, "roi-rac-n"),
    B(r`Khi nào compact?`, r`Khi và chỉ khi $X$ hữu hạn: phủ $X$ bằng các $\{x\}$.`)]);

Dg("metric", "cau-20", "Bài tập", "Điểm biên qua dãy", "Câu 20", "32", r`$X$ là không gian metric, $A\subset X$. $x\in\operatorname{Bd}A$ khi và chỉ khi có $(x_n)$ trong $A$ và $(y_n)$ trong $X-A$ cùng hội tụ về $x$.`, [
  Tr("Viết biên thành giao?", r`$\operatorname{Bd}A=\overline A\cap\overline{X-A}$.`, r`$\operatorname{Bd}A=\overline A\cap\overline{X-A}$`,
    X(r`$\operatorname{Bd}A=\overline A\cap(X-A)$.`, r`Thiếu các điểm biên thuộc $A$: với $A=[0,1]$ thì vế phải rỗng.`)),
  Tr("Áp dụng định lí nào?", r`ĐL 6.4 cho $A$ và cho $X-A$: mỗi bao đóng cho một dãy.`, r`ĐL 6.4 hai lần, mỗi tập một dãy`,
    X(r`ĐL 6.4 cho $A$, rồi lấy $y_n=x_n$.`, r`$y_n$ phải nằm ngoài $A$, nên phải chọn riêng.`))
], [B(r`Ví dụ với $A=\mathbb Q$ trong $\mathbb R$?`, r`Mọi $x\in\mathbb R$ là giới hạn của một dãy hữu tỉ và một dãy vô tỉ, nên $\operatorname{Bd}\mathbb Q=\mathbb R$.`),
  B(r`Trong không gian topo?`, r`Chiều "có hai dãy thì $x\in\operatorname{Bd}A$" luôn đúng. Chiều kia đúng khi $X$ là DD1, còn không gian bất kỳ thì có thể sai.`, "bu-dem-duoc")]);

Dg("metric", "cau-24", "Bài tập", "Tính phần trong, bao đóng, biên", "Câu 23–26, 31", "32–33", r`Trên $\mathbb R$ thông thường, tính $\operatorname{Int}$, bao đóng, $\operatorname{Bd}$ của $[a,b)$ ($a<b$), $[0,1]\cap\mathbb Q$, $(2,3)\cup\{4\}$, $\mathbb Z$.`, [
  Tr("[a, b)?", r`$\operatorname{Int}=(a,b)$, bao đóng $[a,b]$, $\operatorname{Bd}=\{a,b\}$. Không mở, không đóng.`, r`$(a,b)$; $[a,b]$; $\{a,b\}$`,
    X(r`Mở vì không chứa $b$.`, r`$a\in[a,b)$ nhưng khoảng nào quanh $a$ cũng có điểm nhỏ hơn $a$.`)),
  Tr("[0,1] ∩ ℚ?", r`$\operatorname{Int}=\varnothing$, bao đóng $[0,1]$, $\operatorname{Bd}=[0,1]$.`, r`$\varnothing$; $[0,1]$; $[0,1]$`,
    X(r`$\operatorname{Int}=(0,1)\cap\mathbb Q$.`, r`Khoảng nào cũng chứa số vô tỉ nên không khoảng nào nằm trong $\mathbb Q$.`)),
  Tr("(2,3) ∪ {4} và ℤ?", r`$(2,3)\cup\{4\}$: $(2,3)$; $[2,3]\cup\{4\}$; $\{2,3,4\}$. Còn $\mathbb Z$: $\varnothing$; $\mathbb Z$; $\mathbb Z$.`, r`Điểm cô lập nằm trong biên, không nằm trong phần trong`,
    X(r`$4$ là điểm trong của $(2,3)\cup\{4\}$.`, r`Khoảng nào quanh 4 cũng chứa điểm ngoài tập. $4$ là điểm biên.`))
], [B(r`Cách kiểm tra nhanh kết quả?`, r`$\operatorname{Int}A$ và $\operatorname{Bd}A$ rời nhau, hợp lại đúng bằng $\overline A$.`)]);

Dg("metric", "cau-28", "Bài tập", "Tập mở, đóng cho bởi bất đẳng thức hàm", "Câu 28", "33", r`Trên $C[a,b]$ với metric max $d$, cho $x_0$. Chứng minh $F=\{x\mid x(t)\le x_0(t)\ \forall t\}$ đóng và $G=\{x\mid x(t)>x_0(t)\ \forall t\}$ mở.`, [
  Tr("F đóng?", r`Cho $x_n\in F$, $x_n\to x$. Với mỗi $t$: $x_n(t)\to x(t)$ và $x_n(t)\le x_0(t)$, nên $x(t)\le x_0(t)$.`, r`Qua giới hạn từng điểm, dấu $\le$ giữ nguyên`,
    X(r`Làm tương tự cho $G$ để thấy $G$ đóng.`, r`Qua giới hạn, dấu $>$ chỉ còn $\ge$: $x_0+\frac1n\in G$ tiến về $x_0\notin G$.`)),
  Tr("G mở: cho x ∈ G, bán kính r?", r`$r=\min_t(x(t)-x_0(t))>0$, vì $x-x_0$ liên tục, dương trên $[a,b]$ compact nên đạt min dương.`, r`$r=\min(x-x_0)>0$ nhờ $[a,b]$ compact`,
    X(r`$r=x(t)-x_0(t)$.`, r`Phụ thuộc $t$. Phải có một bán kính chung cho mọi $t$.`)),
  Tr("Kiểm tra B(x, r) ⊂ G?", r`$d(y,x)<r$ thì $y(t)>x(t)-r\ge x_0(t)$ với mọi $t$.`, r`$y(t)>x(t)-r\ge x_0(t)$`,
    X(r`$d(y,x)<r$ thì $y(t)>x(t)>x_0(t)$.`, r`$y$ có thể nằm dưới $x$. Chỉ biết $y(t)>x(t)-r$.`))
], [B(r`Nếu thay $[a,b]$ bằng $(0,1]$ với các hàm liên tục bị chặn?`, r`$G$ có thể không mở: với $x_0=0$, $x(t)=t$ thì $\inf x=0$, không có bán kính nào dùng được.`)]);

Dg("metric", "cau-29", "Bài tập", "Bao đóng của quả cầu mở", "Câu 29, 32", "33", r`$\overline{B(x,r)}\subset\overline B(x,r)$ trong mọi không gian metric. Trong $\mathbb R^k$ với metric thông thường và $r>0$ thì bằng nhau.`, [
  Tr("Bao hàm chung?", r`$\overline B(x,r)$ là tập **đóng** chứa $B(x,r)$, mà bao đóng là tập đóng nhỏ nhất.`, r`Quả cầu đóng là tập đóng chứa $B(x,r)$`,
    Th(r`Vì bao đóng chỉ thêm các điểm cách $x$ đúng bằng $r$.`, r`Đúng, nhưng đó là hệ quả của điều đang chứng minh: phải biết $\overline{B(x,r)}\subset\overline B(x,r)$ thì mới nói được như vậy. Lí do gốc là tính "đóng nhỏ nhất".`)),
  Tr("Trong ℝᵏ: cho y với d(x, y) = r. Chỉ ra dãy?", r`$y_n=x+(1-\frac1n)(y-x)$: $d(x,y_n)=(1-\frac1n)r<r$ và $y_n\to y$.`, r`$y_n=x+(1-\frac1n)(y-x)$`,
    X(r`$y_n=y+\frac1n$.`, r`Không có nghĩa trong $\mathbb R^k$, và có thể đi ra ngoài quả cầu.`))
], [B(r`Vì sao không gian metric bất kỳ thì hỏng?`, r`Chứng minh trên dùng đoạn thẳng nối $x$ với $y$ và $d(x,y_n)=(1-\frac1n)r$, tức là dùng tính chất của metric sinh bởi một chuẩn. Đó là điều kiện đủ, không phải điều kiện cần: $d(x,y)=\sqrt{|x-y|}$ trên $\mathbb R$ không sinh bởi chuẩn mà hai tập vẫn bằng nhau. Nhưng ngay trên $\mathbb R^k$ mà lấy metric rời rạc thì $\overline{B(x,1)}=\{x\}$, còn quả cầu đóng bán kính 1 là cả không gian.`, "roi-rac-n")]);

Dg("metric", "cau-34", "Bài tập", "Hàm d(x, f(x)) liên tục", "Câu 34", "37", r`$f:X\to X$ liên tục. Chứng minh $\varphi(x)=d(x,f(x))$ liên tục.`, [
  Tr("Ước lượng |φ(x) − φ(y)|?", r`$|d(x,f(x))-d(y,f(y))|\le d(x,y)+d(f(x),f(y))$ (MĐ 5.1).`, r`$|\varphi(x)-\varphi(y)|\le d(x,y)+d(f(x),f(y))$`,
    X(r`$|\varphi(x)-\varphi(y)|\le d(x,y)$.`, r`Thiếu số hạng $d(f(x),f(y))$. Với $f(x)=-x$ trên $\mathbb R$ thì $\varphi(x)=2|x|$.`)),
  Tr("Kết luận?", r`$y\to x$ thì $d(x,y)\to0$, và $d(f(x),f(y))\to0$ do $f$ liên tục.`, r`Cả hai số hạng về 0`,
    Th(r`Vì $d$ liên tục nên $\varphi$ liên tục.`, r`Hướng này đúng, còn thiếu một ý: $\varphi$ là hợp của $x\mapsto(x,f(x))$ với $d$, và ánh xạ thứ nhất liên tục vì hai thành phần $x\mapsto x$, $f$ đều liên tục.`))
], [B(r`Dùng ở đâu?`, r`Câu 63: $\varphi$ đạt min trên không gian compact, điểm đạt min là điểm bất động.`)]);

Dg("metric", "cau-37", "Bài tập", "Tách hai tập bằng khoảng cách", "Câu 37", "37", r`$A,B\ne\varnothing$ trong không gian metric, $A\cap\overline B=\overline A\cap B=\varnothing$. Khi đó có $U\supset A$, $V\supset B$ mở, rời nhau.`, [
  Tr("Chọn U, V thế nào?", r`$U=\{x\mid d(x,A)<d(x,B)\}$, $V=\{x\mid d(x,B)<d(x,A)\}$.`, r`So sánh $d(x,A)$ với $d(x,B)$`,
    X(r`$U=X-\overline B$, $V=X-\overline A$.`, r`Mở và chứa $A$, $B$, nhưng thường cắt nhau.`)),
  Tr("Vì sao U mở?", r`$h(x)=d(x,B)-d(x,A)$ liên tục và $U=h^{-1}((0,\infty))$.`, r`$U=h^{-1}((0,\infty))$, $h$ liên tục`,
    X(r`Vì $A$ mở.`, r`$A$ là tập bất kỳ, không cho mở.`)),
  Tr("Vì sao A ⊂ U?", r`$x\in A$: $d(x,A)=0$, còn $x\notin\overline B$ nên $d(x,B)>0$.`, r`$d(x,A)=0<d(x,B)$ vì $x\notin\overline B$`,
    X(r`$x\in A$, $x\notin B$ nên $d(x,B)>0$.`, r`Phải là $x\notin\overline B$: $0\notin(0,1)$ nhưng $d(0,(0,1))=0$.`))
], [B(r`Hệ quả với hai tập đóng rời nhau?`, r`Trong không gian metric, hai tập đóng rời nhau luôn tách được bằng hai tập mở rời nhau, dù khoảng cách giữa chúng có thể bằng 0.`, "hai-tap-dong")]);

/* ===== ÁNH XẠ CO, CANTOR, BAIRE ===== */
Dg("co", "cau-38", "Bài tập", "Ánh xạ tích phân với metric có trọng số", "Câu 38", "37–38", r`Trên $C[0,1]$ cho $d(x,y)=\max_te^{-at}|x(t)-y(t)|$ ($a>0$), $f$ liên tục và Lipschitz hệ số $M$ theo biến thứ hai, $F(x)(t)=b+\int_0^tf(s,x(s))ds$. Chứng minh $F$ là Lipschitz hệ số $\frac Ma$.`, [
  Tr("Ước lượng hiệu?", r`$|F(x)(t)-F(y)(t)|\le M\int_0^t|x(s)-y(s)|ds$.`, r`$\le M\int_0^t|x(s)-y(s)|ds$`,
    X(r`$\le M|x(t)-y(t)|$.`, r`Dưới dấu tích phân là mọi $s\in[0,t]$, không phải riêng $t$.`)),
  Tr("Đưa về d?", r`$|x(s)-y(s)|\le e^{as}d(x,y)$.`, r`$|x(s)-y(s)|\le e^{as}d(x,y)$`,
    X(r`$|x(s)-y(s)|\le d(x,y)$.`, r`Trọng số $e^{-as}\le1$ nên chỉ có $e^{-as}|x(s)-y(s)|\le d(x,y)$.`)),
  Tr("Kết thúc?", r`$|F(x)(t)-F(y)(t)|\le\frac Ma(e^{at}-1)d(x,y)$, nhân $e^{-at}$ rồi lấy max: $\le\frac Ma\,d(x,y)$.`, r`$M\int_0^te^{as}ds\cdot e^{-at}\le\frac Ma$`,
    X(r`$\le M\,d(x,y)$, đã đủ dùng.`, r`Muốn có ánh xạ co phải có hệ số nhỏ hơn 1. Trọng số cho $\frac Ma$, chọn $a>M$ là được.`))
], [B(r`Nếu dùng metric max thường?`, r`Chỉ được hệ số $M$, và khi $M\ge1$ thì không dùng Banach trực tiếp được.`)]);

Dg("co", "cau-46", "Bài tập", "Bài toán Cauchy có duy nhất nghiệm", "Câu 46", "43", r`$f:\mathbb R^2\to\mathbb R$ liên tục, Lipschitz hệ số $M$ theo biến thứ hai. Chứng minh $x'(t)=f(t,x(t))$, $x(0)=b$ có duy nhất nghiệm trên $[0,1]$.`, [
  Tr("Đưa về điểm bất động?", r`$x$ là nghiệm khi và chỉ khi $x=F(x)$ với $F(x)(t)=b+\int_0^tf(s,x(s))ds$.`, r`Phương trình tích phân $x=F(x)$`,
    X(r`Lấy đạo hàm hai vế của $x'=f(t,x)$.`, r`$f$ chỉ liên tục, chưa chắc có đạo hàm. Phải tích phân.`)),
  Tr("Chọn không gian nào?", r`$C[0,1]$ với $d(x,y)=\max e^{-at}|x-y|$, $a>M$: đầy đủ (Câu 12), và $F$ co hệ số $\frac Ma<1$ (Câu 38).`, r`Metric có trọng số, $a>M$: đầy đủ và $F$ co`,
    X(r`$C[0,1]$ với metric tích phân.`, r`Không gian đó không đầy đủ, không dùng được Banach.`, "c-tich-phan")),
  Tr("Kết luận?", r`Banach cho duy nhất $x\in C[0,1]$ với $x=F(x)$; khi đó $x$ khả vi, $x'=f(t,x)$ liên tục.`, r`Banach ⇒ duy nhất $x$, và $x\in C^1$`,
    X(r`$x$ là nghiệm nhưng chưa chắc khả vi.`, r`$x=b+\int_0^t(\dots)$ với hàm dưới dấu tích phân liên tục nên $x$ khả vi liên tục.`))
], [B(r`Bỏ điều kiện Lipschitz?`, r`Có thể mất tính duy nhất: $x'=2\sqrt{|x|}$, $x(0)=0$ có nghiệm $x=0$ và $x=t^2$.`)]);

Dg("co", "cau-48", "Bài tập", "Dãy quả cầu đóng thắt lại", "Câu 48", "43–44", r`$X$ đầy đủ $\iff$ mọi dãy quả cầu đóng $\overline B(x_n,r_n)$ lồng nhau với $r_n\to0$ có đúng một điểm chung.`, [
  Tr("Chiều ⇒: dãy nào Cauchy?", r`Dãy **tâm**: $m\ge n$ thì $x_m\in\overline B(x_n,r_n)$ nên $d(x_n,x_m)\le r_n\to0$.`, r`Dãy tâm: $d(x_n,x_m)\le r_n$`,
    X(r`Dãy bán kính.`, r`Bán kính là số thực, hội tụ về 0 theo giả thiết. Cần một dãy điểm của $X$.`)),
  Tr("Điểm chung và duy nhất?", r`Giới hạn $x$ thuộc mọi quả cầu vì chúng đóng và chứa đuôi dãy. Hai điểm chung $u,v$ có $d(u,v)\le2r_n\to0$.`, r`Đóng + đuôi dãy; $d(u,v)\le2r_n\to0$ (hoặc giới hạn duy nhất)`,
    Kh(r`Duy nhất vì $x_n$ có duy nhất giới hạn.`, r`Đúng, và chỉ cần thêm một dòng: nếu $u$ thuộc mọi quả cầu thì $d(u,x_n)\le r_n\to0$, nên $u$ cũng là giới hạn của $(x_n)$. Giới hạn duy nhất nên điểm chung duy nhất.`)),
  Tr("Chiều ⇐: từ dãy Cauchy dựng quả cầu?", r`Chọn $n_1<n_2<\dots$ với $d(x_n,x_m)<2^{-(k+1)}$ khi $n,m\ge n_k$, lấy $\overline B(x_{n_k},2^{-k})$. Chúng lồng nhau vì $d(x_{n_k},x_{n_{k+1}})+2^{-(k+1)}<2^{-k}$. Điểm chung là giới hạn của dãy con, nên của cả dãy.`, r`$\overline B(x_{n_k},2^{-k})$ lồng nhau`,
    X(r`Lấy $\overline B(x_n,\frac1n)$.`, r`Chưa chắc lồng nhau. Phải chọn dãy con đủ nhanh.`))
], [B(r`So với Câu 44?`, r`Câu 44 dùng tập đóng bất kỳ có đường kính tiến về 0. Câu 48 là trường hợp quả cầu, thêm tính duy nhất.`)]);

Dg("co", "cau-49", "Bài tập", "Giao các tập mở trù mật", "Câu 49", "44", r`$X$ đầy đủ, $G_n$ mở và trù mật với mọi $n\in\mathbb Z_+$. Khi đó $\bigcap_nG_n$ trù mật.`, [
  Tr("Cần chứng minh gì?", r`Với mỗi quả cầu $B(x,r)$, giao $B(x,r)\cap\bigcap_nG_n\neq\varnothing$.`, r`Mỗi quả cầu cắt $\bigcap G_n$`,
    X(r`$\bigcap_nG_n$ mở và khác rỗng.`, r`Giao vô hạn các tập mở có thể không mở, và khác rỗng chưa phải trù mật.`)),
  Tr("Dựng dãy quả cầu?", r`$G_1$ mở, trù mật nên có $\overline B(x_1,r_1)\subset G_1\cap B(x,r)$, $r_1<1$. Quy nạp: $\overline B(x_{n+1},r_{n+1})\subset G_{n+1}\cap B(x_n,r_n)$, $r_n<\frac1n$.`, r`$\overline B(x_{n+1},r_{n+1})\subset G_{n+1}\cap B(x_n,r_n)$, $r_n<\frac1n$`,
    X(r`Chọn $x_n\in G_n$ tùy ý.`, r`Không có gì buộc dãy hội tụ. Phải nhốt dãy trong các quả cầu nhỏ dần.`)),
  Tr("Kết thúc?", r`$X$ đầy đủ nên các quả cầu có điểm chung $y$ (Câu 48). $y\in G_n$ với mọi $n$ và $y\in B(x,r)$.`, r`Điểm chung $y\in\bigcap G_n\cap B(x,r)$`,
    X(r`Vì các quả cầu khác rỗng nên giao khác rỗng.`, r`Phải dùng tính đầy đủ: trong $(0,1)$, các tập đóng $(0,\frac1n]$ có giao rỗng.`))
], [B(r`Đây là định lí nào?`, r`Dạng tương đương của định lí Baire: lấy phần bù của các $\overline{A_n}$ trong ĐL 7.6.`),
    B(r`Bỏ đầy đủ?`, r`Sai: $\mathbb Q=\{q_1,q_2,\dots\}$, $G_n=\mathbb Q-\{q_n\}$ mở, trù mật, giao rỗng.`, "q")]);

Dg("co", "cau-47", "Bài tập", "Nguyên lí bị chặn đều", "Câu 47", "43", r`$X\neq\varnothing$ là không gian metric đầy đủ, $\mathcal F$ là họ hàm liên tục $X\to\mathbb R$ với $\sup_{f\in\mathcal F}|f(x)|<\infty$ tại mỗi $x$. Khi đó có tập mở $U\ne\varnothing$ và $M$ để $|f(x)|\le M$ với mọi $x\in U$, $f\in\mathcal F$.`, [
  Tr("Viết X thành hợp đếm được?", r`$A_n=\{x\in X\mid|f(x)|\le n\ \forall f\in\mathcal F\}$. Vì $\mathcal F$ bị chặn tại từng điểm nên $X=\bigcup_nA_n$.`, r`$A_n=\{x\mid|f(x)|\le n\ \forall f\}$, $X=\bigcup A_n$`,
    X(r`$A_f=\{x\mid|f(x)|\le1\}$ với $f\in\mathcal F$.`, r`Họ này có thể không đếm được, và chưa chắc phủ $X$.`)),
  Tr(r`Vì sao $A_n$ đóng?`, r`$A_n=\bigcap_{f\in\mathcal F}f^{-1}([-n,n])$, giao các tập đóng.`, r`$A_n=\bigcap_ff^{-1}([-n,n])$ đóng`,
    X(r`Vì $A_n$ là hợp các tập đóng.`, r`Điều kiện "với mọi $f$" cho **giao**. Hợp vô hạn tập đóng có thể không đóng.`)),
  Tr("Dùng Baire?", r`Có $n_0$ với $\operatorname{Int}\overline{A_{n_0}}=\operatorname{Int}A_{n_0}\neq\varnothing$. Lấy $U=\operatorname{Int}A_{n_0}$, $M=n_0$.`, r`$U=\operatorname{Int}A_{n_0}$, $M=n_0$`,
    X(r`Lấy $U=X$.`, r`Có thể không bị chặn đều trên cả $X$: họ chỉ gồm hàm $x\mapsto x$ trên $\mathbb R$`))
], [B(r`Bị chặn đều trên cả $X$ có đúng không?`, r`Không. Kết luận chỉ cho một tập mở $U$: $\mathcal F=\{\mathrm{id}\}$ trên $\mathbb R$ bị chặn từng điểm mà không bị chặn đều trên $\mathbb R$.`)]);

/* ===== COMPACT METRIC, HTBC, TÍCH ===== */
Dg("htbc", "dl-8-2", "Định lí", "Tâm các quả cầu chọn được trong A", "ĐL 8.2, 8.4(3)(4)", "45", r`$A\ne\varnothing$ hoàn toàn bị chặn trong $X$. Khi đó với mỗi $\varepsilon>0$, phủ được $A$ bằng hữu hạn quả cầu bán kính $\varepsilon$ có tâm **trong** $A$.`, [
  Tr("Bắt đầu với bán kính nào?", r`Phủ $A$ bằng $B(x_1,\frac\varepsilon2),\dots,B(x_n,\frac\varepsilon2)$, $x_i\in X$; bỏ các quả cầu không cắt $A$.`, r`Dùng $\frac\varepsilon2$, bỏ quả cầu không cắt $A$`,
    X(r`Phủ bằng quả cầu bán kính $\varepsilon$ rồi dời tâm vào $A$.`, r`Dời tâm thì phải tăng bán kính. Chuẩn bị trước bằng $\frac\varepsilon2$.`)),
  Tr("Chọn tâm mới?", r`Chọn $a_i\in A\cap B(x_i,\frac\varepsilon2)$. Khi đó $B(x_i,\frac\varepsilon2)\subset B(a_i,\varepsilon)$.`, r`$a_i\in A\cap B(x_i,\frac\varepsilon2)$ ⇒ $B(x_i,\frac\varepsilon2)\subset B(a_i,\varepsilon)$`,
    X(r`Chọn $a_i=x_i$.`, r`$x_i$ có thể không thuộc $A$.`))
], [B(r`Tập con của tập HTBC?`, r`Hoàn toàn bị chặn, vì dùng lại cùng các quả cầu.`),
    B(r`$\overline A$ có HTBC không?`, r`Có: nếu các $B(a_i,\frac\varepsilon2)$ phủ $A$ thì các quả cầu đóng $\overline B(a_i,\frac\varepsilon2)$ phủ $\overline A$, và nằm trong $B(a_i,\varepsilon)$.`)]);

Dg("htbc", "cau-51", "Bài tập", "Compact tương đối", "Câu 51", "49", r`$\overline A$ compact $\iff$ mọi dãy trong $A$ có dãy con hội tụ về một điểm của $X$.`, [
  Tr("Chiều ⇒?", r`Dãy trong $A$ cũng là dãy trong $\overline A$ compact.`, r`$A\subset\overline A$ compact`,
    X(r`$A$ compact nên có dãy con hội tụ trong $A$.`, r`$A$ chưa chắc compact: $(0,1)$ có bao đóng $[0,1]$ compact.`)),
  Tr(r`Chiều ⇐: cho $(y_n)$ trong $\overline A$. Đưa về $A$?`, r`Chọn $x_n\in A$ với $d(x_n,y_n)<\frac1n$.`, r`$x_n\in A$, $d(x_n,y_n)<\frac1n$`,
    X(r`Áp dụng giả thiết cho $(y_n)$.`, r`Giả thiết chỉ nói về dãy trong $A$, còn $y_n\in\overline A$.`)),
  Tr("Kết thúc?", r`$x_{n_k}\to x\in X$ nên $y_{n_k}\to x$, và $x\in\overline A$ vì $\overline A$ đóng.`, r`$y_{n_k}\to x\in\overline A$`,
    Th(r`$y_{n_k}\to x$.`, r`Đúng, còn phải nói $x\in\overline A$ thì mới được $\overline A$ compact.`))
], [B(r`Trong không gian đầy đủ?`, r`Compact tương đối tương đương hoàn toàn bị chặn.`)]);

Dg("htbc", "cau-54", "Bài tập", "Dãy hội tụ cùng giới hạn là compact", "Câu 54", "50", r`$x_n\to a$ trong $X$. Chứng minh $A=\{x_n\mid n\in\mathbb Z_+\}\cup\{a\}$ compact.`, [
  Tr(r`Cho phủ mở $(V_\alpha)$ của $A$. Tập nào quan trọng nhất?`, r`$V_{\alpha_0}\ni a$: chứa mọi $x_n$ với $n\ge n_0$.`, r`$V_{\alpha_0}\ni a$ chứa cả đuôi dãy`,
    X(r`$V_{\alpha_1}\ni x_1$.`, r`Tập này có thể chỉ chứa $x_1$. Tập chứa giới hạn mới nuốt được vô hạn số hạng.`)),
  Tr("Phần còn lại?", r`Còn $x_1,\dots,x_{n_0-1}$, hữu hạn điểm, mỗi điểm thêm một tập.`, r`Còn hữu hạn điểm, mỗi điểm một tập`,
    Kh(r`Phần còn lại compact nên có phủ hữu hạn.`, r`Đúng: tập hữu hạn điểm là compact. Nói thẳng ra thì gọn hơn: mỗi điểm còn lại lấy thêm một tập của phủ.`))
], [B(r`Bỏ $a$ đi?`, r`Có thể mất compact: $\{\frac1n\mid n\in\mathbb Z_+\}$ không đóng trong $\mathbb R$.`),
    B(r`Còn đúng trong không gian topo?`, r`Đúng, chứng minh bằng phủ mở ở trên không dùng metric.`)]);

Dg("tich", "cau-55", "Bài tập", "Phần trong và bao đóng của tích", "Câu 55, 56", "50", r`$\operatorname{Int}(A\times B)=\operatorname{Int}A\times\operatorname{Int}B$ và $\overline{A\times B}=\overline A\times\overline B$, với topo tích trên $X\times Y$.`, [
  Tr("(x, y) là điểm trong của A × B nghĩa là gì?", r`Có $U\ni x$, $V\ni y$ mở với $U\times V\subset A\times B$ (ĐL 8.14).`, r`Có $U\times V\subset A\times B$`,
    X(r`Có $U\ni x$ mở với $U\subset A$.`, r`Mới một tọa độ.`)),
  Tr("Suy ra?", r`$U,V$ khác rỗng nên $U\subset A$, $V\subset B$. Chiều ngược hiển nhiên.`, r`$U\times V\subset A\times B$, khác rỗng ⇒ $U\subset A,V\subset B$`,
    X(r`$U\times V\subset A\times B$ thì luôn có $U\subset A$.`, r`Phải nói $V\ne\varnothing$. Nếu $V=\varnothing$ thì $U\times V=\varnothing$ nằm trong mọi tập.`)),
  Tr("Bao đóng?", r`$(x,y)\in\overline{A\times B}$ khi và chỉ khi mọi hộp mở $U\times V\ni(x,y)$ cắt $A\times B$, tức mọi $U\ni x$ cắt $A$ và mọi $V\ni y$ cắt $B$.`, r`Hộp mở cắt $A\times B$ ⇔ từng cạnh cắt $A$, cắt $B$`,
    X(r`Lấy phần bù hai vế của đẳng thức trên.`, r`$X\times Y-A\times B\ne(X-A)\times(Y-B)$. Phần bù của tích không phải tích các phần bù.`))
], [B(r`Biên thì sao?`, r`$\operatorname{Bd}(A\times B)\neq\operatorname{Bd}A\times\operatorname{Bd}B$: với $A=B=[0,1]$, vế trái là cả bốn cạnh, vế phải là bốn đỉnh.`)]);

Dg("tich", "cau-58", "Bài tập", "Đường chéo đóng", "Câu 58", "50", r`$X$ metric. Chứng minh $\Delta=\{(x,x)\mid x\in X\}$ đóng trong $X\times X$.`, [
  Tr("Cho dãy trong Δ hội tụ?", r`$(x_n,x_n)\to(x,y)$ nên $x_n\to x$ và $x_n\to y$.`, r`$(x_n,x_n)\to(x,y)$: cùng dãy, hai giới hạn`,
    Vg(r`$(x_n,x_n)\to(x,x)$ nên thuộc $\Delta$.`, r`Giả sử sẵn điều phải chứng minh. Giới hạn tổng quát là $(x,y)$.`)),
  Tr("Kết luận?", r`Giới hạn duy nhất nên $x=y$, tức $(x,y)\in\Delta$.`, r`Giới hạn duy nhất ⇒ $x=y$`,
    Kh(r`Vì $\Delta$ là đồ thị của ánh xạ đồng nhất nên đóng.`, r`Đúng, đây là cách thứ hai: ánh xạ đồng nhất liên tục nên đồ thị của nó đóng (Câu 57). Khi viết bài nhớ nói rõ hai ý đó.`))
], [B(r`Trong không gian topo?`, r`$\Delta$ đóng trong $X\times X$ khi và chỉ khi $X$ là $T_2$.`)]);

Dg("tich", "cau-59", "Bài tập", "Hộp mở quanh tích hai tập compact", "Câu 59", "50", r`$X,Y$ là không gian metric, $A\subset X$, $B\subset Y$ khác rỗng, compact, $W$ mở trong $X\times Y$, $A\times B\subset W$. Khi đó có $U\supset A$, $V\supset B$ mở với $U\times V\subset W$.`, [
  Tr("Đo khoảng cách nào?", r`$K=A\times B$ compact, $F=X\times Y-W$ đóng, rời nhau. Theo Câu 60, $r=d_\infty(K,F)>0$ (nếu $F=\varnothing$ thì lấy $U=X$, $V=Y$).`, r`$r=d_\infty(A\times B,\ X\times Y-W)>0$`,
    X(r`$r=d(A,B)$.`, r`$A\subset X$, $B\subset Y$ nằm ở hai không gian khác nhau.`)),
  Tr("Chọn U, V?", r`$U=\{x\mid d(x,A)<r\}$, $V=\{y\mid d(y,B)<r\}$.`, r`Các điểm cách $A$, cách $B$ dưới $r$`,
    X(r`$U=\operatorname{Int}A$, $V=\operatorname{Int}B$.`, r`Không chứa $A$, $B$ nói chung.`)),
  Tr("Vì sao U × V ⊂ W?", r`Với $(x,y)\in U\times V$ có $a\in A$, $b\in B$: $d_\infty((x,y),(a,b))<r$, nên $(x,y)\notin F$.`, r`Cách một điểm của $A\times B$ dưới $r$ ⇒ không thuộc $F$`,
    X(r`Vì $U\supset A$, $V\supset B$ và $A\times B\subset W$.`, r`$U\times V$ lớn hơn $A\times B$ nên có thể ra ngoài $W$. Phải dùng $r$.`))
], [B(r`Bỏ compact?`, r`Sai: $A=\mathbb R$, $B=\{0\}$, $W=\{(x,y)\mid|xy|<1\}$ không chứa hộp $\mathbb R\times(-\varepsilon,\varepsilon)$ nào.`),
  B(r`$X,Y$ là không gian topo bất kỳ thì sao?`, r`Vẫn đúng, nhưng phải chứng minh bằng phủ mở. Cố định $a\in A$, phủ $\{a\}\times B$ bằng hữu hạn hộp nằm trong $W$ để được $U_a\times V_a\subset W$ với $a\in U_a$, $B\subset V_a$. Rồi rút hữu hạn $U_{a_i}$ phủ $A$, lấy $U=\bigcup U_{a_i}$, $V=\bigcap V_{a_i}$.`)]);

Dg("htbc", "cau-61", "Bài tập", "Số Lebesgue", "Câu 61", "51", r`$A$ compact trong không gian metric $X$, $(V_\alpha)$ là phủ của $A$ gồm các tập mở của $X$. Khi đó có $r>0$ sao cho mọi $B\subset A$ khác rỗng với $\operatorname{diam}B<r$ nằm trọn trong một $V_\alpha$.`, [
  Tr("Phản chứng?", r`Với mỗi $n$ có $B_n\subset A$ khác rỗng, $\operatorname{diam}B_n<\frac1n$, không nằm trọn trong $V_\alpha$ nào. Chọn $x_n\in B_n$.`, r`$B_n$ nhỏ dần, không lọt vào $V_\alpha$ nào; $x_n\in B_n$`,
    X(r`Có một $B$ không nằm trong $V_\alpha$ nào.`, r`Phủ định của "có $r$" là "mọi $r$", nên phải được cả dãy $B_n$.`)),
  Tr("Dùng compact?", r`$x_{n_k}\to x\in A$, $x\in V_{\alpha_0}$, có $\varepsilon$ với $B(x,\varepsilon)\subset V_{\alpha_0}$.`, r`$x_{n_k}\to x\in V_{\alpha_0}$, $B(x,\varepsilon)\subset V_{\alpha_0}$`,
    Th(r`Rút phủ con hữu hạn rồi lấy $r$ là bán kính nhỏ nhất.`, r`Hướng này đi được nếu chỉnh lại: với mỗi $a\in A$ lấy $r_a$ để $B(a,2r_a)$ nằm trong một $V_\alpha$, rút hữu hạn quả cầu $B(a_i,r_{a_i})$ phủ $A$, rồi lấy $r=\min r_{a_i}$. Khi đó $b\in B\cap B(a_i,r_{a_i})$ thì mọi $b^{\prime}\in B$ có $d(b^{\prime},a_i)<r+r_{a_i}\le2r_{a_i}$. Còn bản thân các $V_\alpha$ không có "bán kính".`)),
  Tr("Mâu thuẫn?", r`Khi $k$ lớn: $\frac1{n_k}<\frac\varepsilon2$ và $d(x_{n_k},x)<\frac\varepsilon2$ nên $B_{n_k}\subset B(x,\varepsilon)\subset V_{\alpha_0}$.`, r`$B_{n_k}\subset B(x,\varepsilon)\subset V_{\alpha_0}$: vô lí`,
    X(r`$x_{n_k}\in V_{\alpha_0}$ nên $B_{n_k}\subset V_{\alpha_0}$.`, r`Một điểm nằm trong chưa đủ. Phải dùng đường kính của $B_{n_k}$.`))
], [B(r`Dùng để làm gì?`, r`Cho chứng minh khác của "liên tục trên compact thì liên tục đều": lấy số Lebesgue của phủ $\{f^{-1}(B(y,\frac\varepsilon2))\}$.`),
  B(r`Nếu các $V_\alpha$ chỉ mở **trong $A$** thì sao?`, r`Vẫn đúng. Thay $B(x,\varepsilon)\subset V_{\alpha_0}$ bằng $A\cap B(x,\varepsilon)\subset V_{\alpha_0}$, vì các $B_n$ đều nằm trong $A$.`)]);

Dg("htbc", "cau-64", "Bài tập", "Bảo toàn khoảng cách trên compact thì toàn ánh", "Câu 64", "51", r`$X$ là không gian metric compact, $f:X\to X$, $d(f(x),f(y))=d(x,y)$ với mọi $x,y$. Chứng minh $f$ là đẳng cự, tức là chứng minh thêm $f$ toàn ánh. (Bảo toàn khoảng cách mà chưa biết toàn ánh thì gọi là phép nhúng đẳng cự.)`, [
  Tr("Giả sử có x ∉ f(X)?", r`$f(X)$ compact nên đóng, do đó $\varepsilon=d(x,f(X))>0$.`, r`$\varepsilon=d(x,f(X))>0$ vì $f(X)$ đóng`,
    L(r`$\varepsilon=d(x,f(x))>0$.`, r`Đúng vì $x\notin f(X)$, nhưng không dùng được. Cần khoảng cách tới **cả** $f(X)$.`)),
  Tr("Xét dãy nào?", r`$x_0=x$, $x_{n+1}=f(x_n)$. Với $m>n$: $d(x_n,x_m)=d(x_0,x_{m-n})\ge\varepsilon$ vì $x_{m-n}\in f(X)$.`, r`Lặp: $d(x_n,x_m)=d(x,x_{m-n})\ge\varepsilon$`,
    X(r`$d(x_n,x_{n+1})\to0$.`, r`Ngược lại: $f$ bảo toàn khoảng cách nên $d(x_n,x_{n+1})$ không đổi.`)),
  Tr("Mâu thuẫn?", r`Dãy tách rời $\ge\varepsilon$ không có dãy con hội tụ, trái $X$ compact.`, r`Dãy tách rời, trái compact`,
    X(r`$x\in f(X)$ vì $f$ đơn ánh.`, r`Đơn ánh không kéo theo toàn ánh khi $X$ vô hạn.`))
], [B(r`Bỏ compact?`, r`Sai: $f(x)=x+1$ trên $[0,\infty)$ bảo toàn khoảng cách mà không toàn ánh.`)]);

Dg("tich", "cau-65", "Bài tập", "Phép chiếu dọc nhân tử compact là ánh xạ đóng", "Câu 65", "51", r`$X$ metric, $Y$ metric compact. Chứng minh $p_1:X\times Y\to X$ là ánh xạ đóng.`, [
  Tr(r`Cho $F$ đóng, $x_n\in p_1(F)$, $x_n\to x$?`, r`Có $y_n\in Y$ với $(x_n,y_n)\in F$.`, r`Kéo về: $(x_n,y_n)\in F$`,
    X(r`$(x_n,y)\in F$ với một $y$ cố định.`, r`$y_n$ thay đổi theo $n$.`)),
  Tr("Dùng Y compact?", r`$y_{n_k}\to y$, nên $(x_{n_k},y_{n_k})\to(x,y)\in F$ vì $F$ đóng. Vậy $x=p_1(x,y)\in p_1(F)$.`, r`$y_{n_k}\to y$, $F$ đóng ⇒ $x\in p_1(F)$`,
    X(r`$p_1$ liên tục nên $p_1(F)$ đóng.`, r`Ánh xạ liên tục không chắc biến tập đóng thành tập đóng.`, "chieu"))
], [B(r`Bỏ $Y$ compact?`, r`Sai: hyperbol $xy=1$ đóng trong $\mathbb R^2$, hình chiếu là $\mathbb R-\{0\}$.`, "chieu"),
    B(r`Suy ra ĐL về đồ thị đóng thế nào?`, r`Với $B$ đóng trong $Y$: $f^{-1}(B)=p_1(G_f\cap(X\times B))$ đóng, nên $f$ liên tục. Đây là cách khác cho Câu 57(2).`)]);

Dg("htbc", "cau-53", "Bài tập", "Compact không đổi khi đổi metric cùng topo", "Câu 53, ĐL 8.8(3)", "47, 49", r`$\rho=\ln(1+d)$. Chứng minh $(X,d)$ compact $\iff(X,\rho)$ compact.`, [
  Tr("Lí do ngắn nhất?", r`$d(x_n,x)\to0\iff\rho(x_n,x)\to0$: hai metric có cùng dãy hội tụ, nên "mọi dãy có dãy con hội tụ" như nhau.`, r`Cùng dãy hội tụ ⇒ cùng compact`,
    Th(r`Vì $\rho\le d$.`, r`Mới được một chiều. Phải có thêm $d=e^\rho-1$.`)),
  Tr("Tính chất nào **không** giữ được khi đổi metric cùng topo?", r`Đầy đủ, bị chặn, hoàn toàn bị chặn: phụ thuộc metric. Compact, khả li chỉ phụ thuộc topo.`, r`Compact, khả li: theo topo. Đầy đủ, bị chặn, HTBC: theo metric`,
    X(r`Đầy đủ cũng giữ được, vì compact tương đương đầy đủ và HTBC.`, r`Cả hai cộng lại thì giữ được, từng cái thì không.`, "arctan"))
], [B(r`Ví dụ cho từng tính chất?`, r`$\mathbb R$ với $|x-y|$ và $|\arctan x-\arctan y|$: cùng topo, một bên đầy đủ, không bị chặn; bên kia không đầy đủ, hoàn toàn bị chặn.`, "arctan")]);
