// ĐƯỜNG ĐI: ánh xạ liên tục, DD1 và dãy; bổ sung cụm T₂ và compact; compact trong không gian metric.
// Cách viết Tr, X, L, B, Dg: xem đầu tệp duong-1.js

/* ===== ÁNH XẠ LIÊN TỤC, DD1 VÀ DÃY ===== */
Dg("lientuc", "dn-2-1", "Định nghĩa", "Liên tục tại một điểm", "ĐN 2.1", "62", r`$f:X\to Y$ giữa hai không gian topo liên tục tại $x$ khi nào?`, [
  Tr("Thứ tự lượng từ?", r`Với **mọi** tập mở $V\ni f(x)$, **tồn tại** tập mở $U\ni x$ sao cho…`, r`$\forall V\ni f(x)$ mở, $\exists U\ni x$ mở`,
    X(r`Với mọi tập mở $U\ni x$, tồn tại tập mở $V\ni f(x)$ sao cho $f(U)\subset V$.`, r`Ánh xạ nào cũng thỏa: lấy $V=Y$. Phải cho $V$ trước.`)),
  Tr("Điều kiện giữa U và V?", r`$f(U)\subset V$.`, r`$f(U)\subset V$`,
    X(r`$V\subset f(U)$.`, r`Ngược chiều. Đầu ra phải nằm gọn trong $V$. Ánh xạ hằng liên tục mà không thỏa điều này.`)),
  Tr("Phủ định: f không liên tục tại x?", r`Có tập mở $V\ni f(x)$ sao cho **mọi** tập mở $U\ni x$ đều có $z\in U$ với $f(z)\notin V$.`, r`Có $V$, mọi $U\ni x$ đều có $z\in U$, $f(z)\notin V$`,
    X(r`Có $V\ni f(x)$ sao cho mọi $U\ni x$ đều có $f(U)\cap V=\varnothing$.`, r`Không thể: $f(x)\in f(U)\cap V$. Chỉ cần $f(U)$ không nằm trọn trong $V$.`))
], [B(r`Khi nào mọi ánh xạ $X\to Y$ đều liên tục? (Câu 90)`, r`Khi $X$ rời rạc, hoặc khi $Y$ có topo thô.`)]);

Dg("lientuc", "dl-2-2", "Định lí", "Liên tục qua ảnh ngược", "ĐL 2.2", "62", r`$f$ liên tục trên $X$ $\iff$ $f^{-1}(G)$ mở với mọi $G$ mở $\iff$ $f^{-1}(F)$ đóng với mọi $F$ đóng.`, [
  Tr("f liên tục, G mở trong Y. Vì sao f⁻¹(G) mở?", r`Mỗi $x\in f^{-1}(G)$ có $f(x)\in G$ nên có $U_x\ni x$ mở, $f(U_x)\subset G$, tức $U_x\subset f^{-1}(G)$. Hợp các $U_x$ chính là $f^{-1}(G)$.`, r`$f^{-1}(G)$ là hợp các $U_x$ mở`,
    X(r`Vì $f$ biến tập mở thành tập mở.`, r`Đó là ánh xạ mở, tính chất khác. $x\mapsto x^2$ liên tục nhưng biến $(-1,1)$ thành $[0,1)$.`)),
  Tr("Chiều ngược: chứng minh liên tục tại x?", r`Cho $V\ni f(x)$ mở, lấy $U=f^{-1}(V)$: mở, chứa $x$ và $f(U)\subset V$.`, r`Lấy $U=f^{-1}(V)$`,
    X(r`Lấy $U=f(V)$.`, r`$V\subset Y$ nên $f(V)$ không có nghĩa. Phải kéo về bằng ảnh ngược.`)),
  Tr("Từ tập mở sang tập đóng?", r`$f^{-1}(Y-F)=X-f^{-1}(F)$.`, r`$f^{-1}$ giữ phần bù`,
    X(r`$f(X-A)=Y-f(A)$.`, r`Sai nói chung. Chỉ ảnh **ngược** mới giữ phần bù.`))
], [B(r`Có phải kiểm tra mọi tập mở không?`, r`Chỉ cần kiểm tra các tập của một cơ sở, vì $f^{-1}$ giữ hợp.`),
    B(r`Dùng định lí này để chứng minh một tập mở?`, r`Viết tập đó thành ảnh ngược của tập mở qua một ánh xạ liên tục. Ví dụ $\{f\in C[0,1]\mid \int_0^1f>1\}=\Phi^{-1}((1,\infty))$ với $\Phi(f)=\int_0^1f$.`)]);

Dg("lientuc", "dl-2-3", "Định lí", "Hợp thành liên tục", "ĐL 2.3", "62–63", r`$f$ liên tục tại $x_0$, $g$ liên tục tại $f(x_0)$. Khi đó $g\circ f$ liên tục tại $x_0$.`, [
  Tr("Cho W mở chứa g(f(x₀)). Dùng ánh xạ nào trước?", r`Dùng $g$: có $V\ni f(x_0)$ mở với $g(V)\subset W$.`, r`$g$ trước: $V$ với $g(V)\subset W$`,
    X(r`Dùng $f$: lấy $U\ni x_0$ mở với $f(U)\subset W$.`, r`$W$ nằm trong $Z$ còn $f(U)$ nằm trong $Y$. Phải lùi từng bước: $Z\to Y\to X$.`)),
  Tr("Rồi sao nữa?", r`Dùng $f$ với $V$: có $U\ni x_0$ mở, $f(U)\subset V$. Vậy $g(f(U))\subset g(V)\subset W$.`, r`$f$ sau: $U$ với $f(U)\subset V$ ⇒ $g(f(U))\subset W$`,
    X(r`Lấy $U=V$.`, r`$V\subset Y$, còn $U$ phải là tập con của $X$.`))
], [B(r`$g\circ f$ liên tục thì $f$, $g$ liên tục?`, r`Không: $g$ hằng thì $g\circ f$ luôn liên tục dù $f$ bất kỳ.`)]);

Dg("lientuc", "dl-2-4", "Định lí", "Song ánh liên tục khi nào đồng phôi", "ĐL 2.4", "63", r`$f:X\to Y$ là song ánh liên tục. Khi đó: $f$ đồng phôi $\iff$ $f$ mở $\iff$ $f$ đóng.`, [
  Tr("Đặt g = f⁻¹. Ảnh ngược của A ⊂ X qua g là gì?", r`$g^{-1}(A)=f(A)$.`, r`$(f^{-1})^{-1}(A)=f(A)$`,
    X(r`$g^{-1}(A)=f^{-1}(A)$.`, r`$f^{-1}(A)$ không có nghĩa khi $A\subset X$. Kéo ngược qua $g$ chính là đẩy xuôi qua $f$.`)),
  Tr("Vậy g liên tục khi nào?", r`Khi $f(G)$ mở với mọi $G$ mở trong $X$, tức $f$ là ánh xạ mở. Thay "mở" bằng "đóng" được ý còn lại.`, r`$g$ liên tục ⇔ $f$ mở ⇔ $f$ đóng`,
    X(r`Luôn liên tục, vì $f$ là song ánh liên tục.`, r`Cuộn $[0,2\pi)$ thành đường tròn là song ánh liên tục mà ánh xạ ngược không liên tục.`, "cuon-tron"))
], [B(r`Khi nào song ánh liên tục tự động là đồng phôi?`, r`Khi $X$ compact và $Y$ là $T_2$ (Câu 113).`)]);

Dg("lientuc", "cau-92a", "Bài tập", "Toàn ánh liên tục chuyển tính khả li", "Câu 92(1)", "64", r`$f:X\to Y$ liên tục, toàn ánh, $X$ khả li. Khi đó $Y$ khả li.`, [
  Tr("Ứng viên tập đếm được trù mật trong Y?", r`Lấy $D$ đếm được trù mật trong $X$, xét $f(D)$. Tập này đếm được vì $|f(D)|\le|D|$.`, r`$f(D)$ đếm được`,
    X(r`Lấy $f^{-1}(D)$.`, r`$D\subset X$ nên phải đẩy xuôi sang $Y$ bằng $f$.`)),
  Tr("Cho V mở khác rỗng trong Y. Kéo về X?", r`$f^{-1}(V)$ mở vì $f$ liên tục, và **khác rỗng** vì $f$ toàn ánh.`, r`$f^{-1}(V)$ mở (liên tục), $\ne\varnothing$ (toàn ánh)`,
    Th(r`$f^{-1}(V)\neq\varnothing$ vì $V\ne\varnothing$.`, r`Kết luận đúng, thiếu lí do: phải nhắc $f$ **toàn ánh**. Nếu $f$ không phủ tới $V$ thì $f^{-1}(V)=\varnothing$.`)),
  Tr("Kết thúc?", r`Có $x\in D\cap f^{-1}(V)$, nên $f(x)\in f(D)\cap V$. Vậy $f(D)$ trù mật.`, r`$x\in D\cap f^{-1}(V)$ ⇒ $f(x)\in f(D)\cap V$`,
    Vg(r`$f(D)$ trù mật vì $D$ trù mật và $f(\overline D)=\overline{f(D)}$.`, r`Liên tục không cho dấu bằng: $f=\arctan$, $D=\mathbb R$ có $f(\overline D)=(-\frac\pi2,\frac\pi2)$ còn $\overline{f(D)}=[-\frac\pi2,\frac\pi2]$. Ở bài này $f(\overline D)=Y$, nên giả sử dấu bằng tức là giả sử luôn $\overline{f(D)}=Y$. Hướng đúng chỉ dùng bao hàm: $Y=f(X)=f(\overline D)\subset\overline{f(D)}$.`))
], [B(r`Bỏ giả thiết toàn ánh?`, r`Sai: ánh xạ từ một điểm vào $\mathbb R$ rời rạc liên tục, nguồn khả li, đích không khả li.`, "roi-rac-r")]);

Dg("lientuc", "cau-92b", "Bài tập", "Đơn ánh liên tục kéo về T₂", "Câu 92(2)", "64", r`$f:X\to Y$ liên tục, đơn ánh, $Y$ là $T_2$. Khi đó $X$ là $T_2$.`, [
  Tr("Cho x ≠ y trong X. Bước đầu?", r`$f(x)\ne f(y)$ vì $f$ đơn ánh.`, r`Đơn ánh ⇒ $f(x)\neq f(y)$`,
    Vg(r`Tách $x,y$ bằng hai tập mở rời nhau trong $X$.`, r`Đó là điều phải chứng minh. Chưa biết $X$ là $T_2$.`)),
  Tr("Dùng T₂ ở đâu?", r`Trong $Y$: có $V_1\ni f(x)$, $V_2\ni f(y)$ mở, rời nhau.`, r`Tách $f(x),f(y)$ trong $Y$`,
    Vg(r`Trong $X$: tách $x$ và $y$.`, r`Giả thiết $T_2$ là của $Y$.`)),
  Tr("Kéo về X?", r`$f^{-1}(V_1)\ni x$, $f^{-1}(V_2)\ni y$ mở, và $f^{-1}(V_1)\cap f^{-1}(V_2)=f^{-1}(V_1\cap V_2)=\varnothing$.`, r`Kéo về, ảnh ngược giữ giao nên rời nhau`,
    X(r`Chúng rời nhau vì $f$ đơn ánh.`, r`Đơn ánh đã dùng ở bước đầu. Chúng rời nhau vì $f^{-1}(V_1\cap V_2)=f^{-1}(\varnothing)$.`))
], [B(r`Đổi vai: $X$ là $T_2$, $f$ toàn ánh liên tục thì $Y$ là $T_2$?`, r`Sai: ánh xạ đồng nhất từ $\mathbb R$ thường vào $\mathbb R$ thô.`, "tho")]);

Dg("lientuc", "cau-93", "Bài tập", "Tập {f = g} đóng", "Câu 93", "64", r`$f,g:X\to Y$ liên tục, $Y$ là $T_2$. Khi đó $A=\{x\mid f(x)=g(x)\}$ đóng trong $X$.`, [
  Tr("Chứng minh A đóng bằng cách nào?", r`Chứng minh $X-A$ mở: lấy $x$ với $f(x)\neq g(x)$, tìm tập mở $W\ni x$ mà $f\ne g$ trên $W$.`, r`Lấy $x$ có $f(x)\ne g(x)$, tìm lân cận $f\neq g$`,
    X(r`Lấy dãy $x_n\in A$, $x_n\to x$, chứng minh $x\in A$.`, r`Dùng dãy để kết luận tập đóng chỉ chắc chắn khi có giả thiết như DD1. Ở đây $X$ là không gian topo bất kỳ. (Nếu $X$ metric thì cách này dùng được.)`)),
  Tr("Dùng T₂?", r`Có $U\ni f(x)$, $V\ni g(x)$ mở trong $Y$, $U\cap V=\varnothing$.`, r`Tách $f(x)$ và $g(x)$ trong $Y$`,
    Th(r`Có $U\ni x$ mở với $f(U)\cap g(U)=\varnothing$ ngay do $T_2$.`, r`Kết luận đúng nhưng thiếu một bước. $T_2$ cho hai tập mở rời nhau trong $Y$: $G\ni f(x)$, $H\ni g(x)$. Sau đó tính liên tục cho $U=f^{-1}(G)\cap g^{-1}(H)$.`)),
  Tr("Tập W?", r`$W=f^{-1}(U)\cap g^{-1}(V)$: mở, chứa $x$. Với $z\in W$: $f(z)\in U$, $g(z)\in V$ nên $f(z)\neq g(z)$.`, r`$W=f^{-1}(U)\cap g^{-1}(V)$`,
    X(r`$W=f^{-1}(U)\cup g^{-1}(V)$.`, r`Với hợp thì chỉ biết một trong hai điều $f(z)\in U$, $g(z)\in V$, chưa suy ra $f(z)\ne g(z)$.`))
], [B(r`$f=g$ trên một tập trù mật $B$ thì sao?`, r`$f=g$ trên cả $X$: $A$ đóng và chứa $B$ nên $A\supset\overline B=X$. (Đề kỳ 1 21–22)`),
    B(r`Bỏ giả thiết $Y$ là $T_2$?`, r`Sai. Cho $Y=\{0,1\}$ topo thô, $f=0$, $g$ là hàm bằng 0 trên $(0,1)$ và bằng 1 chỗ khác, trên $\mathbb R$. Cả hai liên tục nhưng $\{f=g\}=(0,1)$ không đóng.`, "tho")]);

Dg("dd1", "dl-1-9", "Định lí", "Cơ sở địa phương giảm dần", "ĐL 1.9", "58", r`$X$ là DD1. Khi đó tại mỗi $x$ có cơ sở địa phương $(U_n)$ sao cho: $x_n\in U_n\ \forall n$ thì $x_n\to x$.`, [
  Tr(r`Bắt đầu từ cơ sở địa phương đếm được $(W_n)$. Sửa thế nào?`, r`Đặt $U_n=W_1\cap W_2\cap\dots\cap W_n$.`, r`$U_n=W_1\cap\dots\cap W_n$`,
    X(r`Giữ nguyên $U_n=W_n$.`, r`Các $W_n$ có thể không lồng nhau: $W_n$ với $n$ lớn vẫn có thể rất rộng, nên $x_n\in W_n$ chưa đủ để hội tụ.`),
    X(r`Đặt $U_n=\bigcap_{k\ge n}W_k$.`, r`Giao vô hạn, có thể không mở.`)),
  Tr(r`Vì sao $U_n$ dùng được?`, r`$U_n$ mở (giao hữu hạn), chứa $x$, giảm dần, và mỗi $V\ni x$ mở có $W_k\subset V$ nên $U_k\subset V$.`, r`Mở, giảm dần, vẫn là cơ sở địa phương`,
    Th(r`Vì $U_n\subset W_n$.`, r`Đúng nhưng chưa đủ. Cần nói $U_n$ mở, chứa $x$ và giảm dần.`)),
  Tr(r`Cho $x_n\in U_n$. Vì sao $x_n\to x$?`, r`Cho $V\ni x$ mở, chọn $k$ với $U_k\subset V$. Với $n\ge k$: $x_n\in U_n\subset U_k\subset V$.`, r`$n\ge k$: $x_n\in U_n\subset U_k\subset V$`,
    X(r`Vì $\bigcap U_n=\{x\}$.`, r`Không cần và chưa chắc đúng khi $X$ không $T_1$. Lập luận phải theo định nghĩa hội tụ.`))
], [B(r`Trong không gian metric, $(U_n)$ là gì?`, r`$U_n=B(x,\frac1n)$. Vì vậy các chứng minh "chọn $x_n\in B(x,\frac1n)$" chuyển thẳng sang không gian DD1.`)]);

Dg("dd1", "cau-77", "Bài tập", "Bao đóng và trù mật qua dãy", "Câu 77, 79", "60", r`$X$ là DD1, $A\subset X$. Khi đó $x\in\overline A\iff$ có dãy $(x_n)\subset A$, $x_n\to x$.`, [
  Tr("Chiều có dãy ⇒ x ∈ Ā?", r`Cho $V\ni x$ mở. Vì $x_n\to x$ nên có $x_n\in V$, mà $x_n\in A$, vậy $V\cap A\ne\varnothing$. Chiều này đúng trong **mọi** không gian.`, r`Mọi $V\ni x$ chứa một $x_n\in A$ (không cần DD1)`,
    X(r`Chiều này cần DD1.`, r`Không cần. DD1 chỉ dùng cho chiều ngược lại.`)),
  Tr("Chiều x ∈ Ā ⇒ có dãy?", r`Lấy cơ sở địa phương giảm dần $(U_n)$ tại $x$ (ĐL 1.9). Vì $x\in\overline A$ nên $U_n\cap A\neq\varnothing$; chọn $x_n\in U_n\cap A$. Khi đó $x_n\to x$.`, r`Chọn $x_n\in U_n\cap A$, dùng ĐL 1.9`,
    X(r`Với mỗi tập mở $V\ni x$ chọn một $x_V\in V\cap A$, được dãy hội tụ về $x$.`, r`Các $x_V$ đánh số theo tập mở, có thể không đếm được, nên không phải dãy. DD1 cho phép chỉ dùng đếm được tập.`)),
  Tr("Suy ra tiêu chuẩn trù mật?", r`$A$ trù mật $\iff\overline A=X\iff$ mọi $x\in X$ là giới hạn của một dãy trong $A$.`, r`Trù mật ⇔ mọi $x$ là giới hạn dãy trong $A$`,
    X(r`$A$ trù mật khi mọi dãy trong $A$ đều hội tụ.`, r`Nhầm lượng từ. Phải là mỗi $x\in X$ có **một** dãy trong $A$ tiến về $x$.`))
], [B(r`Bỏ giả thiết DD1?`, r`Sai: $\mathbb R$ với topo bù đếm được, $A=\mathbb R-\{0\}$. Có $0\in\overline A$ nhưng không dãy nào trong $A$ hội tụ về 0.`, "bu-dem-duoc")]);

Dg("dd1", "cau-80", "Bài tập", "Giới hạn duy nhất và DD1 cho T₂", "Câu 80", "60", r`$X$ là DD1 và mọi dãy trong $X$ có không quá một giới hạn. Khi đó $X$ là $T_2$.`, [
  Tr("Phản chứng thì được gì?", r`Có $x\neq y$ sao cho **mọi** tập mở $U\ni x$, $V\ni y$ đều có $U\cap V\neq\varnothing$.`, r`Có $x\ne y$, mọi $U\ni x$, $V\ni y$ cắt nhau`,
    X(r`Có $x\neq y$ và hai tập mở $U\ni x$, $V\ni y$ cắt nhau.`, r`Phủ định sai: trong không gian nào cũng có hai tập như vậy (lấy $U=V=X$).`)),
  Tr("Dựng dãy thế nào?", r`Lấy cơ sở địa phương giảm dần $(U_n)$ tại $x$, $(V_n)$ tại $y$. Chọn $z_n\in U_n\cap V_n$.`, r`Chọn $z_n\in U_n\cap V_n$`,
    X(r`Chọn $x_n\in U_n$ và $y_n\in V_n$.`, r`Hai dãy khác nhau thì không mâu thuẫn gì. Cần **một** dãy nằm trong cả hai.`)),
  Tr("Mâu thuẫn?", r`$z_n\to x$ và $z_n\to y$ (ĐL 1.9), trái giả thiết giới hạn duy nhất.`, r`$z_n$ có hai giới hạn`,
    X(r`$z_n\in U_n\cap V_n=\varnothing$.`, r`Giao này khác rỗng theo giả thiết phản chứng. Mâu thuẫn nằm ở hai giới hạn.`))
], [B(r`Bỏ DD1?`, r`Sai: $\mathbb R$ với topo bù đếm được có giới hạn dãy duy nhất nhưng không $T_2$.`, "bu-dem-duoc")]);

Dg("dd1", "cau-95", "Bài tập", "Liên tục theo dãy", "Câu 94, 95", "64", r`$X$ là DD1. Khi đó $f:X\to Y$ liên tục tại $x\iff$ ($x_n\to x$ kéo theo $f(x_n)\to f(x)$).`, [
  Tr("Chiều liên tục ⇒ theo dãy?", r`Cho $V\ni f(x)$ mở, lấy $U\ni x$ với $f(U)\subset V$, rồi $n_0$ để $x_n\in U$ khi $n\ge n_0$. Khi đó $f(x_n)\in V$. Không cần DD1.`, r`$V\to U\to n_0$ (không cần DD1)`,
    X(r`Chọn $n_0$ trước rồi mới chọn $U$.`, r`$n_0$ phụ thuộc $U$, mà $U$ phụ thuộc $V$. Thứ tự là $V$, $U$, $n_0$.`)),
  Tr("Chiều ngược, phản chứng?", r`Có $V\ni f(x)$ mở sao cho mọi $U\ni x$ mở đều có $z\in U$, $f(z)\notin V$.`, r`Có $V$: mọi $U\ni x$ có $z\in U$, $f(z)\notin V$`,
    X(r`Với mọi $V\ni f(x)$ có $U\ni x$ mà $f(U)\not\subset V$.`, r`Phủ định sai lượng từ. "Mọi $V$ có $U$" phải đổi thành "có $V$, mọi $U$".`)),
  Tr("Dựng dãy vi phạm?", r`Với cơ sở địa phương giảm dần $(U_n)$: chọn $x_n\in U_n$, $f(x_n)\notin V$. Vậy $x_n\to x$ mà $f(x_n)\not\to f(x)$.`, r`$x_n\in U_n$, $f(x_n)\notin V$`,
    X(r`Chọn một $z\in U$ với $f(z)\notin V$ là xong.`, r`Một điểm chưa cho dãy hội tụ về $x$. Phải làm với từng $U_n$.`))
], [B(r`Bỏ DD1? (Câu 96)`, r`Sai: trên $\mathbb R$ bù đếm được, $f(x_0)=1$ và $f(x)=0$ khi $x\ne x_0$. Mọi dãy hội tụ về $x_0$ đều dừng nên $f(x_n)\to f(x_0)$, nhưng $f^{-1}((\frac12,\frac32))=\{x_0\}$ không mở.`, "bu-dem-duoc")]);

Dg("lientuc", "cau-99", "Bài tập", "Ghép hai ánh xạ qua biên", "Câu 99", "65", r`$f,g:X\to Y$ liên tục, $\varphi=f$ trên $A$ và $\varphi=g$ trên $X-A$. $\varphi$ liên tục ở đâu?`, [
  Tr("x không là điểm biên của A. Vì sao φ liên tục tại x?", r`Khi đó $x\in \operatorname{Int} A$ hoặc $x\in\operatorname{Int}(X-A)$. Trên tập mở đó $\varphi$ trùng với $f$ (hoặc $g$), vốn liên tục.`, r`$x\in \operatorname{Int} A$ hoặc $x\in\operatorname{Int}(X-A)$: trùng $f$ hoặc $g$`,
    X(r`$x\in A$ nên $\varphi=f$ tại $x$, mà $f$ liên tục.`, r`Tính liên tục tại $x$ phụ thuộc cả một lân cận của $x$. $x\in\operatorname{Int}A$ thì chắc chắn được. Còn $x\in A\cap\operatorname{Bd}A$ thì phải so $f(x)$ với $g(x)$ (trạm 3 và phần cuối bài).`)),
  Tr(r`Viết chặt: cho $V$ mở chứa $\varphi(x)=f(x)$, $x\in\operatorname{Int}A$?`, r`Lấy $U\ni x$ mở với $f(U)\subset V$, đặt $W=U\cap \operatorname{Int} A$. Khi đó $\varphi(W)=f(W)\subset V$.`, r`$W=U\cap \operatorname{Int} A$`,
    X(r`Lấy $W=U$.`, r`$U$ có thể ra ngoài $A$, ở đó $\varphi=g$ chứ không phải $f$.`)),
  Tr(r`$Y$ là $T_2$, $\varphi$ liên tục, $x\in\operatorname{Bd}A$. Vì sao $f(x)=g(x)$?`, r`Nếu $f(x)\ne g(x)$, tách $U\ni f(x)$, $V\ni g(x)$. Có tập mở $W\ni x$ với $f(W)\subset U$, $g(W)\subset V$ và $\varphi(W)$ nằm trong $U$ hoặc trong $V$. Nhưng $W$ chứa điểm của $A$ (ảnh trong $U$) lẫn của $X-A$ (ảnh trong $V$). Mâu thuẫn.`, r`Tách $f(x),g(x)$; lân cận của $x$ chạm cả $A$ lẫn $X-A$`,
    X(r`Vì $x\in\operatorname{Bd}A$ nên $x$ vừa thuộc $A$ vừa thuộc $X-A$.`, r`Không điểm nào thuộc cả hai. Điểm biên chỉ có nghĩa là **mọi lân cận** chạm cả hai.`))
], [B(r`Ngược lại, nếu $f(x)=g(x)$ tại $x\in\operatorname{Bd}A$?`, r`$\varphi$ liên tục tại $x$: lấy $W$ với $f(W)\subset V$ và $g(W)\subset V$ thì $\varphi(W)\subset V$.`)]);

Dg("lientuc", "cau-100", "Bài tập", "Topo mạnh nhất để f liên tục", "Câu 100", "65", r`$(X,\mathcal T)$ là không gian topo, $f:X\to Y$. Đặt $\mathcal T_0=\{V\subset Y\mid f^{-1}(V)\in\mathcal T\}$. Chứng minh $\mathcal T_0$ là topo mạnh nhất trên $Y$ để $f$ liên tục.`, [
  Tr("Vì sao $\\mathcal T_0$ là topo?", r`$f^{-1}(\varnothing)=\varnothing$, $f^{-1}(Y)=X$, và ảnh ngược giữ hợp tùy ý, giữ giao.`, r`Ảnh ngược giữ $\varnothing$, cả tập, hợp, giao`,
    X(r`Vì $f$ giữ hợp và giao.`, r`Ảnh **xuôi** không giữ giao. Ở đây chỉ dùng ảnh ngược.`)),
  Tr("Vì sao mạnh nhất?", r`Nếu $\mathcal T'$ là topo trên $Y$ làm $f$ liên tục thì mọi $V\in\mathcal T'$ có $f^{-1}(V)\in\mathcal T$, tức $V\in\mathcal T_0$. Vậy $\mathcal T'\subset\mathcal T_0$.`, r`$\mathcal T'$ làm $f$ liên tục ⇒ $\mathcal T'\subset\mathcal T_0$`,
    X(r`Chứng minh $\mathcal T_0\subset\mathcal T'$ với mọi $\mathcal T'$ như vậy.`, r`Đó là "yếu nhất". Topo yếu nhất làm $f$ liên tục luôn là topo thô, không có gì để chứng minh.`)),
  Tr("X compact và f toàn ánh thì $(Y,\\mathcal T_0)$ thế nào?", r`$f:(X,\mathcal T)\to(Y,\mathcal T_0)$ liên tục nên $Y=f(X)$ là ảnh liên tục của không gian compact, do đó compact.`, r`$Y=f(X)$ là ảnh liên tục ⇒ compact`,
    X(r`Compact vì $\mathcal T_0$ là topo mạnh nhất.`, r`Topo càng mạnh thì càng **khó** compact. Lí do đúng là ảnh liên tục của không gian compact.`))
], [B(r`Toàn ánh dùng ở đâu?`, r`Để có $Y=f(X)$. Thiếu nó thì mỗi điểm $y\notin f(X)$ cho $\{y\}\in\mathcal T_0$ (vì $f^{-1}(\{y\})=\varnothing$), và $Y$ có thể không compact.`)]);

Dg("lientuc", "cau-91", "Bài tập", "Liên tục qua bao đóng", "Câu 91", "63–64", r`$f:X\to Y$ liên tục $\iff\overline{f^{-1}(B)}\subset f^{-1}(\overline B)$ với mọi $B\subset Y$.`, [
  Tr("Chiều f liên tục ⇒ bao hàm?", r`$f^{-1}(\overline B)$ là tập **đóng** (vì $f$ liên tục) và chứa $f^{-1}(B)$.`, r`$f^{-1}(\overline B)$ đóng, chứa $f^{-1}(B)$`,
    X(r`$f^{-1}(\overline B)=\overline{f^{-1}(B)}$ vì $f$ liên tục.`, r`Chỉ có một bao hàm. Với $f=0$ trên $\mathbb R$, $B=(0,1)$: $f^{-1}(\overline B)=\mathbb R$ nhưng $\overline{f^{-1}(B)}=\varnothing$.`)),
  Tr("Kết thúc chiều này?", r`Bao đóng là tập đóng **nhỏ nhất** chứa $f^{-1}(B)$, nên $\overline{f^{-1}(B)}\subset f^{-1}(\overline B)$.`, r`Bao đóng là tập đóng nhỏ nhất`,
    Th(r`Lấy bao đóng hai vế của $f^{-1}(B)\subset f^{-1}(\overline B)$ là xong, không cần gì thêm.`, r`Thiếu một ý: vế phải thành $\overline{f^{-1}(\overline B)}$, và nó bằng $f^{-1}(\overline B)$ là nhờ tập này đóng (trạm trước).`)),
  Tr("Chiều ngược: chọn B nào?", r`Lấy $B=F$ đóng: $\overline{f^{-1}(F)}\subset f^{-1}(\overline F)=f^{-1}(F)$, nên $f^{-1}(F)$ đóng. Vậy $f$ liên tục.`, r`Lấy $B=F$ đóng ⇒ $f^{-1}(F)$ đóng`,
    X(r`Lấy $B$ mở.`, r`Bao hàm có bao đóng nên hợp với tập đóng: khi $B$ đóng thì $\overline B=B$.`))
], [B(r`Dạng dùng ảnh xuôi?`, r`$f$ liên tục $\iff f(\overline A)\subset\overline{f(A)}$ với mọi $A\subset X$.`)]);

Dg("lientuc", "dl-3-2", "Định lí", "Không gian con", "ĐN 3.1, ĐL 3.2", "66", r`$A\subset X$ với topo cảm sinh. Tập nào mở trong $A$? Thu hẹp của ánh xạ liên tục thế nào?`, [
  Tr("B mở trong A khi nào?", r`Khi $B=G\cap A$ với $G$ mở trong $X$.`, r`$B=G\cap A$, $G$ mở trong $X$`,
    X(r`Khi $B$ mở trong $X$ và $B\subset A$.`, r`Đủ nhưng không cần: $[1,\frac32)$ mở trong $[1,2]$ mà không mở trong $\mathbb R$.`)),
  Tr("Khi nào **mọi** tập mở trong A đều mở trong X?", r`Khi và chỉ khi $A$ mở trong $X$. Nếu $A$ mở thì $B=G\cap A$ là giao hai tập mở. Ngược lại, $A$ mở trong chính nó nên $A$ phải mở trong $X$.`, r`Khi và chỉ khi $A$ mở trong $X$`,
    X(r`Luôn luôn.`, r`$[1,2]$ mở trong chính nó nhưng không mở trong $\mathbb R$.`)),
  Tr("Vì sao f|_A liên tục?", r`$(f|A)^{-1}(V)=f^{-1}(V)\cap A$, mở trong $A$ khi $V$ mở.`, r`$(f|A)^{-1}(V)=f^{-1}(V)\cap A$`,
    X(r`Vì $f(A)$ mở trong $Y$.`, r`Không liên quan. Tính liên tục xét ảnh ngược.`))
], [B(r`Tính chất nào truyền xuống không gian con?`, r`$T_2$, DD1, DD2 thì có. Khả li và liên thông nói chung không; khả li truyền xuống tập con **mở** (Câu 106).`, "chua-a"),
  B(r`Một tập $B$ cụ thể vừa mở trong $A$ vừa mở trong $X$ thì $A$ có phải mở trong $X$ không?`, r`Không. $A=[0,2]$, $B=(0,1)$ trong $\mathbb R$.`)]);

/* ===== BỔ SUNG CỤM T₂ VÀ COMPACT ===== */
Dg("compact", "cau-114", "Bài tập", "Tách hai tập đóng trong không gian T₂ compact", "Câu 114", "71–72", r`$X$ là $T_2$ compact, $A,B$ đóng, rời nhau. Khi đó có $G\supset A$, $H\supset B$ mở, rời nhau.`, [
  Tr("Bước đầu?", r`$A,B$ đóng trong $X$ compact nên **compact**.`, r`$A,B$ compact`,
    X(r`$T_2$ cho ngay $G\supset A$, $H\supset B$ rời nhau.`, r`$T_2$ chỉ tách hai điểm.`)),
  Tr("Tách từng điểm a ∈ A với B?", r`Vì $a\notin B$ và $B$ compact nên có $U_a\ni a$, $V_a\supset B$ mở, rời nhau.`, r`Mỗi $a$: $U_a\ni a$, $V_a\supset B$ rời nhau`,
    Kh(r`Tách $a$ với từng $b\in B$.`, r`Đi được, chỉ dài hơn: đó là chứng minh lại bài "tách điểm với tập compact". Có thể dùng luôn kết quả đó.`)),
  Tr("Ghép lại?", r`$A\subset U_{a_1}\cup\dots\cup U_{a_n}=G$ và $H=V_{a_1}\cap\dots\cap V_{a_n}\supset B$. Mỗi $U_{a_i}$ rời $H$.`, r`$G=\bigcup U_{a_i}$, $H=\bigcap V_{a_i}$`,
    X(r`$G=\bigcap U_{a_i}$, $H=\bigcup V_{a_i}$.`, r`Đảo vai: giao các $U_{a_i}$ không còn phủ $A$, và hợp các $V_{a_i}$ có thể cắt $G$.`))
], [B(r`Có cần $X$ compact không?`, r`Chỉ cần $X$ là $T_2$ và $A,B$ **compact** (đề kỳ 1 20–21, bài 3). $X$ compact dùng để suy ra $A,B$ compact.`)]);

Dg("compact", "cau-115", "Bài tập", "Giao các tập đóng lồng nhau", "Câu 115", "72", r`$X$ compact, $(A_\alpha)_{\alpha\in I}$ là họ khác rỗng các tập đóng, khác rỗng, lồng nhau. Khi đó $\bigcap A_\alpha\neq\varnothing$.`, [
  Tr("Giả sử giao rỗng. Lấy phần bù?", r`$\bigcup(X-A_\alpha)=X$: một phủ **mở** của $X$, vì mỗi $A_\alpha$ đóng.`, r`$(X-A_\alpha)$ là phủ mở của $X$`,
    X(r`$\bigcap(X-A_\alpha)=X$.`, r`De Morgan: phần bù của giao là **hợp** các phần bù.`)),
  Tr("Dùng compact?", r`Rút hữu hạn: $X=\bigcup_{i=1}^n(X-A_{\alpha_i})$, tức $A_{\alpha_1}\cap\dots\cap A_{\alpha_n}=\varnothing$.`, r`Hữu hạn tập đã có giao rỗng`,
    X(r`Chọn $x_\alpha\in A_\alpha$ rồi lấy dãy con hội tụ.`, r`Compact theo phủ mở chưa cho dãy con hội tụ, và $I$ có thể không đếm được. Cách đó dùng được trong không gian metric với dãy tập.`)),
  Tr("Mâu thuẫn?", r`Các tập lồng nhau nên giao hữu hạn chính là tập nhỏ nhất trong chúng, khác rỗng.`, r`Lồng nhau ⇒ giao hữu hạn là một $A_{\alpha_j}\ne\varnothing$`,
    X(r`Các $A_\alpha$ khác rỗng nên giao hữu hạn khác rỗng.`, r`Thiếu "lồng nhau": $\{0\}$ và $\{1\}$ khác rỗng mà giao rỗng.`))
], [B(r`Bỏ compact?`, r`Sai: $A_n=[n,\infty)$ trong $\mathbb R$ đóng, khác rỗng, lồng nhau, giao rỗng.`),
    B(r`Bỏ "đóng"?`, r`Sai: $A_n=(0,\frac1n)$ trong $[0,1]$.`)]);

/* ===== COMPACT TRONG KHÔNG GIAN METRIC ===== */
Dg("htbc", "dn-8-5", "Định nghĩa", "Compact trong không gian metric", "ĐN 8.5", "45", r`Tập $A$ trong không gian metric $X$ compact khi nào (theo dãy)?`, [
  Tr("Điều kiện về dãy?", r`**Mọi** dãy trong $A$ có một **dãy con** hội tụ…`, r`Mọi dãy có dãy con hội tụ`,
    X(r`Mọi dãy trong $A$ đều hội tụ…`, r`Quá mạnh: $\{-1,1\}$ compact nhưng $(-1)^n$ không hội tụ.`)),
  Tr("Giới hạn nằm ở đâu?", r`…về một điểm **của $A$**.`, r`Giới hạn thuộc $A$`,
    X(r`…về một điểm của $X$.`, r`Đó là compact **tương đối**. $(0,1]$ trong $\mathbb R$ thỏa điều này nhưng không compact.`, "nua-khoang"))
], [B(r`Muốn chứng minh $A$ không compact bằng dãy?`, r`Chỉ ra một dãy trong $A$ mà **không dãy con nào** hội tụ về điểm của $A$. Dãy không hội tụ là chưa đủ.`)]);

Dg("htbc", "dn-8-1", "Định nghĩa", "Hoàn toàn bị chặn", "ĐN 8.1", "45", r`Tập $A$ trong không gian metric là hoàn toàn bị chặn (HTBC) khi nào?`, [
  Tr("Định nghĩa?", r`Với **mọi** $\varepsilon>0$, $A$ được phủ bởi **hữu hạn** quả cầu bán kính $\varepsilon$.`, r`Mọi $\varepsilon$: hữu hạn quả cầu bán kính $\varepsilon$ phủ $A$`,
    X(r`Có $R>0$ và một quả cầu bán kính $R$ chứa $A$.`, r`Đó là bị chặn, yếu hơn. $\mathbb Z_+$ với metric rời rạc bị chặn nhưng không HTBC.`, "roi-rac-n")),
  Tr("Cách bác bỏ HTBC nhanh nhất?", r`Tìm $\varepsilon_0>0$ và dãy trong $A$ với $d(x_n,x_m)\ge\varepsilon_0$ khi $n\ne m$. Quả cầu bán kính $\varepsilon_0/2$ chứa nhiều nhất một $x_n$.`, r`Dãy tách rời: $d(x_n,x_m)\ge\varepsilon_0$`,
    X(r`Chỉ ra $A$ không bị chặn, không còn cách nào khác.`, r`Đủ nhưng không cần. Tập bị chặn vẫn có thể không HTBC.`, "roi-rac-n"))
], [B(r`Trong $\mathbb R^n$ thì sao?`, r`HTBC tương đương bị chặn. Ngoài $\mathbb R^n$ thì không.`)]);

Dg("htbc", "dl-8-4", "Định lí", "Hoàn toàn bị chặn thì khả li", "ĐL 8.4", "45", r`Không gian metric $X$ hoàn toàn bị chặn thì khả li.`, [
  Tr("Dựng tập đếm được?", r`Với mỗi $n$, lấy tập hữu hạn $F_n$ sao cho các quả cầu $B(a,\frac1n)$, $a\in F_n$, phủ $X$. Đặt $D=\bigcup_nF_n$.`, r`$D=\bigcup F_n$, $F_n$ là lưới bán kính $\frac1n$`,
    X(r`Lấy lưới hữu hạn $F$ ứng với một $\varepsilon$ cố định.`, r`Tập hữu hạn nói chung không trù mật. Phải cho bán kính tiến về 0.`)),
  Tr("Vì sao D đếm được?", r`Hợp đếm được các tập hữu hạn.`, r`Hợp đếm được các tập hữu hạn`,
    X(r`Vì $X$ bị chặn.`, r`Bị chặn không liên quan tới đếm được: $\mathbb R$ rời rạc bị chặn mà không khả li.`, "roi-rac-r")),
  Tr("Vì sao D trù mật?", r`Cho $x\in X$, $r>0$. Chọn $\frac1n<r$: có $a\in F_n$ với $d(x,a)<\frac1n<r$, nên $B(x,r)\cap D\ne\varnothing$.`, r`Chọn $\frac1n<r$: có $a\in F_n\cap B(x,r)$`,
    X(r`Chọn $n$ với $\frac1n>r$.`, r`Phải nhỏ hơn $r$ thì điểm lưới mới lọt vào $B(x,r)$.`))
], [B(r`Chiều ngược?`, r`Sai: $\mathbb R$ khả li nhưng không bị chặn, nên không HTBC.`),
    B(r`HTBC có kéo theo bị chặn?`, r`Có: lấy lưới $x_1,\dots,x_k$ bán kính 1. Với $x\in B(x_i,1)$ thì $d(x,x_1)<1+\max_i d(x_1,x_i)$.`)]);

Dg("htbc", "cau-66", "Bài tập", "HTBC và dãy con Cauchy", "Câu 66", "51", r`$A$ hoàn toàn bị chặn $\iff$ mọi dãy trong $A$ có dãy con Cauchy.`, [
  Tr(r`Chiều ⇒: bắt đầu với dãy $(x_n)\subset A$?`, r`Hữu hạn quả cầu bán kính 1 phủ $A$, nên một quả chứa $x_n$ với **vô hạn** chỉ số: dãy con $S_1$. Lặp lại trên $S_1$ với bán kính $\frac12$, $\frac13$, …`, r`Chia nhỏ liên tiếp: $S_1\supset S_2\supset\dots$, $S_k$ trong một quả cầu bán kính $\frac1k$`,
    X(r`Lấy một quả cầu bán kính 1 chứa vô hạn số hạng, dãy con đó là Cauchy.`, r`Hai số hạng trong đó có thể cách nhau gần 2. Phải thu nhỏ bán kính về 0.`)),
  Tr("Chọn dãy con Cauchy thế nào?", r`Đường chéo: $y_k$ là số hạng thứ $k$ của $S_k$. Với $k,l\ge m$ thì $y_k,y_l\in S_m$ nên $d(y_k,y_l)<\frac2m$.`, r`Đường chéo: $y_k$ là số hạng thứ $k$ của $S_k$`,
    X(r`Lấy các số hạng chung của mọi $S_k$.`, r`Giao của các $S_k$ có thể rỗng.`)),
  Tr("Chiều ⇐?", r`Phản chứng: có $\varepsilon_0$ mà không hữu hạn quả cầu bán kính $\varepsilon_0$ nào phủ $A$. Chọn lần lượt $x_{n+1}\in A-\bigcup_{i\le n}B(x_i,\varepsilon_0)$. Dãy này có $d(x_n,x_m)\ge\varepsilon_0$, không dãy con nào Cauchy.`, r`Dựng dãy tách rời $\ge\varepsilon_0$`,
    X(r`Phản chứng: $A$ không bị chặn nên có dãy tiến ra vô cùng.`, r`Không HTBC chưa chắc không bị chặn.`, "roi-rac-n"))
], [B(r`Vì sao luôn chọn được $x_{n+1}$?`, r`Vì $n$ quả cầu $B(x_i,\varepsilon_0)$ là hữu hạn nên không phủ được $A$. Khi viết bài phải nêu câu này.`)]);

Dg("htbc", "dl-8-7", "Định lí", "Compact ⇔ đầy đủ và hoàn toàn bị chặn", "ĐL 8.7", "46", r`Không gian metric $X$ compact $\iff$ $X$ đầy đủ và hoàn toàn bị chặn.`, [
  Tr("Compact ⇒ đầy đủ?", r`Dãy Cauchy có dãy con hội tụ (compact), nên cả dãy hội tụ (MĐ 7.2).`, r`Cauchy + dãy con hội tụ ⇒ hội tụ`,
    X(r`Mọi dãy trong $X$ hội tụ nên $X$ đầy đủ.`, r`Compact chỉ cho dãy **con** hội tụ.`)),
  Tr("Compact ⇒ HTBC?", r`Phản chứng: dãy tách rời $d(x_n,x_m)\ge\varepsilon_0$ không có dãy con hội tụ. (Hoặc rút phủ con hữu hạn từ $\{B(x,\varepsilon)\}_{x\in X}$.)`, r`Dãy tách rời không có dãy con hội tụ`,
    X(r`Compact thì bị chặn nên HTBC.`, r`Bị chặn không kéo theo HTBC.`, "roi-rac-n")),
  Tr("Chiều ngược?", r`Mọi dãy có dãy con Cauchy (HTBC, Câu 66); dãy con đó hội tụ vì $X$ đầy đủ.`, r`HTBC cho dãy con Cauchy, đầy đủ cho hội tụ`,
    X(r`Chỉ cần HTBC là đủ.`, r`$(0,1)$ hoàn toàn bị chặn nhưng không compact, vì không đầy đủ.`))
], [B(r`Bỏ HTBC?`, r`Sai: $\mathbb R$ đầy đủ nhưng không compact.`),
    B(r`Bốn cách nói của compact trong không gian metric?`, r`Theo dãy; theo phủ mở; đầy đủ và HTBC; và với tập trong $\mathbb R^n$ là đóng và bị chặn.`)]);

Dg("htbc", "dl-8-8", "Định lí", "Compact thì đóng và bị chặn", "ĐL 8.8, MĐ 8.6", "45, 47", r`$A$ compact trong không gian metric $X$ thì $A$ đóng và bị chặn. Trong $\mathbb R^n$ chiều ngược cũng đúng.`, [
  Tr("Vì sao đóng?", r`Cho $x_n\in A$, $x_n\to x\in X$. Có dãy con $x_{n_k}\to a\in A$. Dãy con cũng tiến về $x$, nên $x=a\in A$.`, r`Dãy con → $a\in A$, giới hạn duy nhất ⇒ $x=a$`,
    Vg(r`$x_n\to x$ và $x_n\in A$ nên $x\in A$.`, r`Đó là điều phải chứng minh.`)),
  Tr("Vì sao bị chặn?", r`Nếu không, cố định $x_0$ và chọn $x_n\in A$ với $d(x_n,x_0)\ge n$. Dãy con nào cũng không bị chặn nên không hội tụ. Mâu thuẫn.`, r`Không bị chặn ⇒ dãy $d(x_n,x_0)\ge n$ không có dãy con hội tụ`,
    X(r`Vì tập đóng thì bị chặn.`, r`$\mathbb R$ đóng mà không bị chặn.`)),
  Tr("Đóng và bị chặn thì compact?", r`Đúng trong $\mathbb R^n$ (metric thông thường), **sai** nói chung.`, r`Chỉ đúng trong $\mathbb R^n$`,
    X(r`Đúng trong mọi không gian metric.`, r`$\mathbb R$ với $\min\{1,|x-y|\}$ đóng, bị chặn, nhưng dãy $x_n=n$ có khoảng cách đôi một bằng 1.`, "min-1"))
], [B(r`Phản ví dụ trong $C[0,1]$ với metric max?`, r`Quả cầu đơn vị đóng: dãy $x_n(t)=t^n$ không có dãy con hội tụ, vì giới hạn từng điểm gián đoạn tại 1.`, "cau-don-vi")]);

Dg("htbc", "md-8-9", "Mệnh đề", "Ảnh liên tục của tập compact (theo dãy)", "MĐ 8.9", "47", r`$X,Y$ metric, $f:X\to Y$ liên tục, $K$ compact trong $X$. Khi đó $f(K)$ compact.`, [
  Tr(r`Cho $(y_n)\subset f(K)$. Bước đầu?`, r`Chọn $x_n\in K$ với $f(x_n)=y_n$.`, r`Kéo về: $y_n=f(x_n)$, $x_n\in K$`,
    Vg(r`Rút dãy con hội tụ của $(y_n)$.`, r`Đó là điều phải chứng minh. Tính compact đang có là của $K$.`)),
  Tr("Dùng K compact?", r`Có dãy con $x_{n_k}\to x\in K$.`, r`$x_{n_k}\to x\in K$`,
    X(r`$x_n\to x\in K$.`, r`Chỉ có dãy con hội tụ.`)),
  Tr("Kết thúc?", r`$f$ liên tục nên $y_{n_k}=f(x_{n_k})\to f(x)\in f(K)$.`, r`$y_{n_k}\to f(x)\in f(K)$`,
    Th(r`$y_{n_k}\to f(x)$.`, r`Đúng. Khi viết bài thêm nửa câu: $x\in K$ nên $f(x)\in f(K)$, vì định nghĩa compact đòi giới hạn thuộc chính tập đó.`))
], [B(r`Hệ quả với hàm thực? (Câu 50)`, r`$f:K\to\mathbb R$ liên tục, $K\neq\varnothing$ compact thì $f$ đạt max và min.`)]);

Dg("htbc", "md-8-10", "Mệnh đề", "Liên tục trên compact thì liên tục đều", "MĐ 8.10", "47–48", r`$X$ compact (metric), $f:X\to Y$ liên tục. Khi đó $f$ liên tục đều.`, [
  Tr("Phủ định của liên tục đều?", r`Có $\varepsilon_0>0$ và với mỗi $n$ có $x_n,y_n$: $d(x_n,y_n)<\frac1n$ nhưng $d(f(x_n),f(y_n))\ge\varepsilon_0$.`, r`$d(x_n,y_n)<\frac1n$ mà $d(f(x_n),f(y_n))\ge\varepsilon_0$`,
    X(r`Có $x$ cố định và $y_n\to x$ với $d(f(y_n),f(x))\ge\varepsilon_0$.`, r`Đó là không liên tục **tại $x$**. Không liên tục đều thì cả hai điểm đều thay đổi.`)),
  Tr("Rút dãy con?", r`$x_{n_k}\to x$. Với **cùng** chỉ số $n_k$: $d(y_{n_k},x)\le d(y_{n_k},x_{n_k})+d(x_{n_k},x)\to0$, nên $y_{n_k}\to x$.`, r`$x_{n_k}\to x$ kéo theo $y_{n_k}\to x$, cùng chỉ số`,
    X(r`Rút $x_{n_k}\to x$ và riêng $y_{m_k}\to y$.`, r`Hai bộ chỉ số khác nhau thì không so được $x_{n_k}$ với $y_{m_k}$. Phải dùng cùng một bộ.`)),
  Tr("Mâu thuẫn?", r`$f$ liên tục tại $x$: $f(x_{n_k})\to f(x)$, $f(y_{n_k})\to f(x)$, nên $d(f(x_{n_k}),f(y_{n_k}))\to0$, trái với $\ge\varepsilon_0$.`, r`Hai ảnh cùng về $f(x)$, trái $\ge\varepsilon_0$`,
    X(r`$x=y$ nên $f(x_n)=f(y_n)$.`, r`Giới hạn trùng nhau không có nghĩa các số hạng trùng nhau.`))
], [B(r`Bỏ compact?`, r`Sai: $f(x)=x^2$ trên $\mathbb R$, hoặc $f(x)=\frac1x$ trên $(0,1]$.`, "x2")]);

Dg("tich", "dl-8-11", "Định lí", "Hội tụ trong không gian tích", "ĐL 8.11–8.14", "48–49", r`Trên $X\times Y$ xét metric tích. Khi đó $(x_n,y_n)\to(x,y)\iff x_n\to x$ và $y_n\to y$.`, [
  Tr("Nên chọn metric nào trong ba metric tích?", r`$d_\infty=\max\{d_X,d_Y\}$ cho gọn. Ba metric $d_1,d_2,d_\infty$ so sánh được nên cùng hội tụ.`, r`Dùng $d_\infty=\max$`,
    X(r`Phải chứng minh riêng cho từng metric.`, r`Không cần: $d_\infty\le d_2\le d_1\le2d_\infty$.`)),
  Tr("Chứng minh?", r`$\max\{d_X(x_n,x),d_Y(y_n,y)\}\to0$ khi và chỉ khi cả hai số hạng $\to0$.`, r`Max → 0 ⇔ cả hai → 0`,
    X(r`Chỉ cần $d_X(x_n,x)\to0$.`, r`Thiếu tọa độ thứ hai: $(\frac1n,n)$ không hội tụ trong $\mathbb R^2$.`)),
  Tr("X × Y compact khi nào (X, Y khác rỗng)?", r`Khi và chỉ khi cả $X$ và $Y$ compact. Chiều ⇐: rút dãy con theo $X$ trước, rồi rút tiếp theo $Y$. Chiều ⇒: $X=p_1(X\times Y)$, $Y=p_2(X\times Y)$ là ảnh liên tục của tập compact.`, r`Compact ⇔ cả hai compact; ⇐ rút dãy con hai lần, ⇒ dùng phép chiếu`,
    X(r`Chỉ cần một trong hai compact.`, r`$[0,1]\times\mathbb R$ không compact.`))
], [B(r`Phép chiếu $p_1$ có là ánh xạ đóng?`, r`Không chắc: $\{(x,y)\mid xy=1\}$ đóng trong $\mathbb R^2$ nhưng hình chiếu là $\mathbb R-\{0\}$. Nếu $Y$ compact thì $p_1$ đóng (Câu 65).`, "chieu")]);

Dg("tich", "cau-57a", "Bài tập", "f liên tục thì đồ thị đóng", "Câu 57(1)", "50", r`$X,Y$ metric, $f:X\to Y$ liên tục. Khi đó $G_f=\{(x,f(x))\mid x\in X\}$ đóng trong $X\times Y$.`, [
  Tr("Bắt đầu?", r`Cho $(x_n,f(x_n))\to(x,y)$ trong $X\times Y$. Khi đó $x_n\to x$ và $f(x_n)\to y$.`, r`$(x_n,f(x_n))\to(x,y)$ ⇒ từng tọa độ hội tụ`,
    Vg(r`Cho $(x_n,f(x_n))\to(x,f(x))$.`, r`Giả sử sẵn điều phải chứng minh. Giới hạn tổng quát là $(x,y)$ với $y$ chưa biết.`)),
  Tr("Vì sao y = f(x)?", r`$f$ liên tục nên $f(x_n)\to f(x)$. Giới hạn duy nhất trong $Y$, vậy $y=f(x)$ và $(x,y)\in G_f$.`, r`Liên tục + giới hạn duy nhất ⇒ $y=f(x)$`,
    X(r`Vì $(x_n,f(x_n))\in G_f$ với mọi $n$.`, r`Các số hạng thuộc $G_f$ chưa cho giới hạn thuộc $G_f$. Phải dùng $f$ liên tục.`))
], [B(r`Đồ thị đóng thì $f$ liên tục?`, r`Sai: $f(x)=\frac1x$ khi $x\neq0$, $f(0)=0$ có đồ thị đóng trong $\mathbb R^2$ mà gián đoạn tại 0.`, "do-thi")]);

Dg("tich", "cau-57b", "Bài tập", "Đồ thị đóng, Y compact thì f liên tục", "Câu 57(2)", "50", r`$X,Y$ metric, $G_f$ đóng trong $X\times Y$ và $Y$ compact. Khi đó $f$ liên tục.`, [
  Tr(r`Cho $x_n\to x$. Phản chứng thế nào?`, r`Giả sử $f(x_n)\not\to f(x)$: có $\varepsilon_0>0$ và dãy con với $d(f(x_{n_k}),f(x))\ge\varepsilon_0$.`, r`Dãy con đứng xa: $d(f(x_{n_k}),f(x))\ge\varepsilon_0$`,
    X(r`Giả sử $f(x_n)\to y\neq f(x)$.`, r`Không hội tụ về $f(x)$ chưa có nghĩa là hội tụ về điểm khác. Phải đi qua dãy con.`)),
  Tr("Dùng Y compact?", r`Rút tiếp từ $(f(x_{n_k}))$ một dãy con $f(x_{n_{k_j}})\to y\in Y$.`, r`Rút tiếp: $f(x_{n_{k_j}})\to y$`,
    X(r`$f(x_n)\to y\in Y$.`, r`Compact chỉ cho dãy con.`)),
  Tr("Dùng đồ thị đóng?", r`$(x_{n_{k_j}},f(x_{n_{k_j}}))\to(x,y)\in G_f$ nên $y=f(x)$. Trái với $d(f(x_{n_{k_j}}),f(x))\ge\varepsilon_0$.`, r`$(x,y)\in G_f$ ⇒ $y=f(x)$, trái $\ge\varepsilon_0$`,
    X(r`$y=f(x)$ do giới hạn duy nhất.`, r`Giới hạn duy nhất không cho biết $y$ bằng gì. Lí do là đồ thị đóng.`))
], [B(r`Bỏ $Y$ compact?`, r`Sai: $f(x)=\frac1x$, $f(0)=0$.`, "do-thi"),
    B(r`Nếu biết $G_f$ compact?`, r`$f$ liên tục, không cần $Y$ compact: rút dãy con ngay trong $G_f$. (Đề kỳ 3 18–19, câu 3.3)`)]);

Dg("htbc", "cau-60", "Bài tập", "Khoảng cách từ tập compact", "Câu 60", "50–51", r`$A$ compact, $B$ đóng trong không gian metric, khác rỗng, $A\cap B=\varnothing$. Khi đó $d(A,B)>0$.`, [
  Tr("Hàm nào giúp ta?", r`$\varphi(x)=d(x,B)$ liên tục, nên đạt min trên $A$ compact: có $x_0\in A$ với $d(x_0,B)=d(A,B)$.`, r`$x\mapsto d(x,B)$ đạt min trên $A$ tại $x_0$`,
    X(r`Theo định nghĩa inf, có $a\in A$, $b\in B$ với $d(a,b)=d(A,B)$.`, r`Inf chưa chắc đạt. Ở đây chỉ chắc đạt theo $x\in A$, nhờ $A$ compact.`)),
  Tr("Vì sao d(x₀, B) > 0?", r`$d(x_0,B)=0\iff x_0\in\overline B=B$, mà $x_0\in A$ nên $x_0\notin B$.`, r`$B$ đóng, $x_0\notin B$ ⇒ $d(x_0,B)>0$`,
    Th(r`Vì $x_0\notin B$.`, r`Kết luận đúng, nhưng phải nhắc $B$ **đóng**. Thiếu nó thì hỏng: $0\notin(0,1)$ mà $d(0,(0,1))=0$.`))
], [B(r`Cả hai chỉ đóng thì sao?`, r`Sai: $A=\mathbb Z_+$ và $B=\{n+\frac1n\mid n\ge2\}$ trong $\mathbb R$ đóng, rời nhau, $d(A,B)=0$.`, "hai-tap-dong")]);

Dg("htbc", "cau-62", "Bài tập", "Tập bất biến A = ∩fⁿ(X)", "Câu 62", "51", r`$X\neq\varnothing$ compact (metric), $f:X\to X$ liên tục, $A=\bigcap_{n\ge1}f^n(X)$. Khi đó $A\neq\varnothing$ và $f(A)=A$.`, [
  Tr("Vì sao A ≠ ∅?", r`Các $X_n=f^n(X)$ compact nên đóng, khác rỗng, giảm dần: giao khác rỗng.`, r`$X_n$ compact, giảm, khác rỗng ⇒ giao khác rỗng`,
    X(r`Vì giao các tập khác rỗng thì khác rỗng.`, r`Cần compact và lồng nhau: $\bigcap[n,\infty)=\varnothing$.`)),
  Tr("Vì sao f(A) ⊂ A?", r`$x\in A$ thì $x\in X_n$ nên $f(x)\in X_{n+1}$ với mọi $n$; và $f(x)\in X_1$.`, r`$x\in X_n$ ⇒ $f(x)\in X_{n+1}$`,
    Vg(r`Vì $f(\bigcap X_n)=\bigcap f(X_n)$.`, r`Ở bài này dấu bằng đúng, nhưng nó chính là điều phải chứng minh. Bao hàm $\subset$ thì luôn có, và chiều này chỉ cần bấy nhiêu.`)),
  Tr("Vì sao A ⊂ f(A)?", r`Cho $y\in A$. Với mỗi $n$, $y\in X_{n+1}=f(X_n)$ nên $y=f(z_n)$, $z_n\in X_n$. Dãy con $z_{n_k}\to z$; vì các $X_m$ đóng, giảm nên $z\in A$, và $f(z)=y$.`, r`$y=f(z_n)$, $z_n\in X_n$, dãy con → $z\in A$`,
    Th(r`$y\in A$ nên $y=f(z)$ với $z\in X$, xong.`, r`Đúng nhưng chưa đủ: còn phải có $z\in A$. Với mỗi $n$ chỉ biết có một $z_n\in X_n$, có thể khác nhau.`))
], [B(r`Nếu $X$ chỉ là không gian $T_2$ compact, không metric? (Đề kỳ 3 18–19, câu 4)`, r`Thay dãy bằng các tập $K_n=f^{-1}(\{y\})\cap X_n$: đóng, khác rỗng, giảm dần nên có điểm chung (Câu 115).`)]);

Dg("htbc", "cau-52", "Bài tập", "Ảnh liên tục đều của không gian HTBC", "Câu 52", "49", r`$f:X\to Y$ liên tục đều, toàn ánh, $X$ hoàn toàn bị chặn. Khi đó $Y$ hoàn toàn bị chặn.`, [
  Tr("Cho ε > 0. Chọn δ thế nào?", r`Theo tính liên tục **đều**: có một $\delta$ chung sao cho $d(x,z)<\delta\Rightarrow d(f(x),f(z))<\varepsilon$.`, r`Một $\delta$ chung cho mọi điểm`,
    X(r`Với mỗi $x$ lấy $\delta_x$ theo tính liên tục tại $x$.`, r`$\delta_x$ thay đổi theo $x$ thì không dùng được lưới cùng một bán kính.`)),
  Tr("Phủ X rồi đẩy sang Y?", r`$X=\bigcup_{i=1}^kB(x_i,\delta)$. Vì $f$ toàn ánh, mỗi $y=f(x)$ với $x\in B(x_i,\delta)$ nào đó, nên $y\in B(f(x_i),\varepsilon)$.`, r`$f(x_1),\dots,f(x_k)$ là lưới bán kính $\varepsilon$ của $Y$`,
    X(r`$f(B(x_i,\delta))=B(f(x_i),\varepsilon)$.`, r`Chỉ có $\subset$, và chỉ cần $\subset$.`))
], [B(r`Chỉ liên tục thôi thì sao?`, r`Sai: $f(x)=\frac1x$ từ $(0,1]$ lên $[1,\infty)$. Nguồn HTBC, đích không bị chặn.`)]);

Dg("htbc", "cau-63", "Bài tập", "Giảm khoảng cách trên không gian compact", "Câu 63", "51", r`$X\neq\varnothing$ là không gian metric compact, $f:X\to X$, $d(f(x),f(y))<d(x,y)$ khi $x\ne y$. Khi đó $f$ có duy nhất điểm bất động.`, [
  Tr("Xét hàm nào?", r`$g(x)=d(x,f(x))$ liên tục trên $X$ compact nên đạt min tại một $x_0$.`, r`$g(x)=d(x,f(x))$ đạt min tại $x_0$`,
    X(r`Lặp $x_{n+1}=f(x_n)$ rồi dùng Banach.`, r`Không có hằng số $k<1$ chung nên không áp dụng được Banach.`, "x-cong-1-x")),
  Tr("Vì sao f(x₀) = x₀?", r`Nếu không: $g(f(x_0))=d(f(x_0),f(f(x_0)))<d(x_0,f(x_0))=g(x_0)$, trái với min.`, r`Nếu không thì $g(f(x_0))<g(x_0)$`,
    Vg(r`Vì min của $g$ bằng 0.`, r`Đó là điều phải chứng minh. Biết $g$ đạt min nhưng chưa biết min bằng 0.`)),
  Tr("Duy nhất?", r`Hai điểm bất động $x\neq y$ cho $d(x,y)=d(f(x),f(y))<d(x,y)$, vô lí.`, r`$x\ne y$ bất động ⇒ $d(x,y)<d(x,y)$`,
    X(r`Vì $g$ đạt min tại một điểm duy nhất.`, r`Hàm liên tục có thể đạt min ở nhiều điểm.`))
], [B(r`Thay compact bằng đầy đủ?`, r`Sai: $f(x)=x+\frac1x$ trên $[1,\infty)$ giảm khoảng cách nhưng $f(x)>x$.`, "x-cong-1-x")]);
