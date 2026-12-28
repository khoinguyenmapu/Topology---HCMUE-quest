// PHÒNG VIẾT: ánh xạ liên tục, DD1; compact; ánh xạ co.
// Cách viết b, Vt: xem đầu tệp viet-1.js

/* ===== ÁNH XẠ LIÊN TỤC, DD1 ===== */
Vt("lientuc", "de-k1-1819-b3", "Đề kỳ 1 18–19, bài 3", "de", "Ghép ánh xạ", "Trung bình", r`Cho hai không gian topo $X,Y$ và $A\subset X$. Giả sử các ánh xạ $f,g:X\to Y$ liên tục trên $X$. Xét $\varphi:X\to Y$ xác định bởi $\varphi(x)=f(x)$ khi $x\in A$, $\varphi(x)=g(x)$ khi $x\notin A$.

a) Chứng minh nếu $x$ không phải điểm biên của $A$ thì $\varphi$ liên tục tại $x$.

b) Chứng minh nếu $Y$ là không gian $T_2$ và $\varphi$ liên tục trên $X$ thì $f(x)=g(x)$ với mọi $x\in\operatorname{Bd}A$.`,
[r`a) Không là điểm biên thì $x$ nằm trong phần trong của tập nào?`, r`b) Phản chứng, rồi tách $f(x)$ và $g(x)$.`],
[b(r`a) Bạn có suy ra $x\in \operatorname{Int} A$ hoặc $x\in\operatorname{Int}(X-A)$ không?`, .25, "cau-99/0", "y", "khung"),
 b(r`a) Bạn có giao với $\operatorname{Int} A$ để có lân cận mà trên đó $\varphi=f$ không?`, .5, "cau-99/1", "y", "khangdinh"),
 b(r`a) Bạn có xét cả trường hợp còn lại không?`, .25, "cau-99/0", "tb", "truonghop"),
 b(r`b) Bạn có phản chứng và tách $f(x)\neq g(x)$ bằng $U,V$ rời nhau nhờ $Y$ là $T_2$ không?`, .25, "cau-99/2", "y", "giathiet"),
 b(r`b) Bạn có chọn một lân cận $W$ phục vụ cùng lúc cho $f$, $g$ và $\varphi$ không?`, .25, "cau-99/2", "y", "huuhan"),
 b(r`b) Bạn có dùng $x\in\operatorname{Bd}A$ để lấy điểm của $A$ và của $X-A$ trong $W$, rồi ra mâu thuẫn không?`, .5, "cau-99/2", "y", "khung")],
r`**a)** $x\notin\operatorname{Bd}A$ nên có tập mở $G\ni x$ với $G\cap A=\varnothing$ hoặc $G\cap(X-A)=\varnothing$.

Nếu $G\subset A$: cho $V$ mở chứa $\varphi(x)=f(x)$. $f$ liên tục tại $x$ nên có $U\ni x$ mở, $f(U)\subset V$. Đặt $W=U\cap G$, mở, chứa $x$. Vì $W\subset A$ nên $\varphi(W)=f(W)\subset V$.

Nếu $G\subset X-A$: làm tương tự với $g$. Vậy $\varphi$ liên tục tại $x$.

**b)** Cho $x\in\operatorname{Bd}A$ và giả sử $f(x)\ne g(x)$. $Y$ là $T_2$ nên có $U\ni f(x)$, $V\ni g(x)$ mở, rời nhau.

$f,g$ liên tục tại $x$ nên có tập mở $W_1\ni x$ với $f(W_1)\subset U$ và $g(W_1)\subset V$ (giao hai tập mở). $\varphi(x)$ bằng $f(x)$ hoặc $g(x)$.

Nếu $\varphi(x)=f(x)\in U$: $\varphi$ liên tục nên có $W_2\ni x$ mở, $\varphi(W_2)\subset U$. Đặt $W=W_1\cap W_2$. Vì $x\in\operatorname{Bd}A$ nên có $z\in W\cap(X-A)$. Khi đó $\varphi(z)=g(z)\in V$ và $\varphi(z)\in U$, vô lí vì $U\cap V=\varnothing$.

Nếu $\varphi(x)=g(x)\in V$: tương tự, lấy $z\in W\cap A$ thì $\varphi(z)=f(z)\in U$ và $\varphi(z)\in V$, vô lí. Vậy $f(x)=g(x)$.`);

Vt("lientuc", "de-k3-1819-c21", "Đề kỳ 3 18–19, câu 2.1", "de", "Liên tục", "Trung bình", r`Cho các không gian topo $X,Y$ và ánh xạ $f:X\to Y$. Chứng minh $f$ liên tục khi và chỉ khi $f^{-1}(\overline B)\supset\overline{f^{-1}(B)}$ với mọi $B\subset Y$.`,
[r`Bao đóng là tập đóng nhỏ nhất chứa tập đã cho.`, r`Chiều ngược: chọn $B$ đóng.`],
[b(r`(⇒) Bạn có nói $f^{-1}(\overline B)$ **đóng** nhờ $f$ liên tục và chứa $f^{-1}(B)$ không?`, .25, "cau-91/0", "y", "giathiet"),
 b(r`(⇒) Bạn có dùng "bao đóng là tập đóng nhỏ nhất" không?`, .25, "cau-91/1", "y", "khung"),
 b(r`(⇐) Bạn có lấy $B=F$ đóng tùy ý để được $\overline{f^{-1}(F)}\subset f^{-1}(F)$ không?`, .25, "cau-91/2", "y", "khung"),
 b(r`(⇐) Bạn có kết luận $f^{-1}(F)$ đóng nên $f$ liên tục không?`, .25, "dl-2-2/2", "y", "giathiet")],
r`(⇒) Giả sử $f$ liên tục, cho $B\subset Y$. $\overline B$ đóng trong $Y$ nên $f^{-1}(\overline B)$ đóng trong $X$. Vì $B\subset\overline B$ nên $f^{-1}(B)\subset f^{-1}(\overline B)$. Do $\overline{f^{-1}(B)}$ là tập đóng nhỏ nhất chứa $f^{-1}(B)$, ta có $\overline{f^{-1}(B)}\subset f^{-1}(\overline B)$.

(⇐) Cho $F$ đóng trong $Y$. Áp dụng giả thiết với $B=F$: $\overline{f^{-1}(F)}\subset f^{-1}(\overline F)=f^{-1}(F)$. Bao hàm ngược lại luôn đúng nên $f^{-1}(F)=\overline{f^{-1}(F)}$ là tập đóng. Ảnh ngược của mọi tập đóng là đóng nên $f$ liên tục.`, "Đề hè 18–19 không ghi điểm, tạm tính 1 điểm");

Vt("lientuc", "de-k1-2021-b1", "Đề kỳ 1 20–21, bài 1", "de", "Liên tục", "Dễ", r`Cho hai không gian topo $X,Y$ và ánh xạ $f:X\to Y$ liên tục. Chứng minh:

a) Nếu $X$ khả li và $f$ toàn ánh thì $Y$ khả li.

b) Nếu $Y$ là không gian $T_2$ và $f$ đơn ánh thì $X$ là không gian $T_2$.`,
[r`a) Đẩy tập đếm được trù mật sang $Y$.`, r`b) Tách hai ảnh trong $Y$ rồi kéo về.`],
[b(r`a) Bạn có nói $f(D)$ đếm được không?`, .25, "cau-92a/0", "tb", "khangdinh"),
 b(r`a) Bạn có nói $f^{-1}(V)$ mở nhờ liên tục và khác rỗng nhờ **toàn ánh** không?`, .5, "cau-92a/1", "y", "giathiet"),
 b(r`a) Bạn có lấy $x\in D\cap f^{-1}(V)$ để có $f(x)\in f(D)\cap V$ không?`, .25, "cau-92a/2", "y", "khung"),
 b(r`b) Bạn có dùng **đơn ánh** để có $f(x)\neq f(y)$ không?`, .25, "cau-92b/0", "y", "giathiet"),
 b(r`b) Bạn có tách trong $Y$ rồi kéo về hai tập mở chứa $x,y$ không?`, .5, "cau-92b/1", "y", "khung"),
 b(r`b) Bạn có chứng minh hai tập kéo về rời nhau không?`, .25, "cau-92b/2", "tb", "khangdinh")],
r`**a)** $X$ khả li nên có $D\subset X$ đếm được, $\overline D=X$. $f(D)$ là ảnh của tập đếm được nên đếm được. Cho $V$ mở khác rỗng trong $Y$. $f$ liên tục nên $f^{-1}(V)$ mở; $f$ toàn ánh và $V\neq\varnothing$ nên $f^{-1}(V)\ne\varnothing$. Vì $D$ trù mật, có $x\in D\cap f^{-1}(V)$, suy ra $f(x)\in f(D)\cap V$. Vậy $f(D)$ trù mật trong $Y$ và $Y$ khả li.

**b)** Cho $x,y\in X$, $x\neq y$. $f$ đơn ánh nên $f(x)\neq f(y)$. $Y$ là $T_2$ nên có $V_1\ni f(x)$, $V_2\ni f(y)$ mở, $V_1\cap V_2=\varnothing$. Đặt $U_i=f^{-1}(V_i)$: mở vì $f$ liên tục, $x\in U_1$, $y\in U_2$, và $U_1\cap U_2=f^{-1}(V_1\cap V_2)=\varnothing$. Vậy $X$ là $T_2$.`, "Cùng câu: đề kỳ 2 23–24 câu 2; ý a ở đề kỳ 3 25–26 câu 1a");

Vt("lientuc", "de-k1-2122-c4", "Đề kỳ 1 21–22, câu 4", "de", "Liên tục", "Trung bình", r`Cho $X$ là không gian topo và $Y$ là không gian topo $T_2$. Cho hai ánh xạ $f,g:X\to Y$ liên tục. Đặt $A=\{x\in X\mid f(x)\ne g(x)\}$.

(1) Chứng minh $A$ là tập mở trong $X$.

(2) Giả sử $B$ trù mật trong $X$ và $f|B=g|B$. Chứng minh $f=g$.`,
[r`(1) Cho $x\in A$, tách $f(x)$ và $g(x)$.`, r`(2) Phản chứng: nếu $A\neq\varnothing$ thì $A$ là tập gì?`],
[b(r`(1) Bạn có tách $f(x),g(x)$ bằng $U,V$ rời nhau nhờ $Y$ là $T_2$ không?`, .25, "cau-93/1", "y", "giathiet"),
 b(r`(1) Bạn có lấy **giao** $f^{-1}(U)\cap g^{-1}(V)$ và nói nó mở, chứa $x$ không?`, .5, "cau-93/2", "y", "khung"),
 b(r`(1) Bạn có chỉ ra với $z$ trong tập đó thì $f(z)\neq g(z)$ không?`, .25, "cau-93/2", "tb", "khangdinh"),
 b(r`(2) Bạn có dùng: $A$ mở khác rỗng thì cắt $B$ trù mật không?`, .5, "dn-tru-mat/0", "y", "khung"),
 b(r`(2) Bạn có nêu mâu thuẫn tại điểm $x\in A\cap B$ không?`, .5, "cau-93/0", "y", "khung")],
r`**(1)** Cho $x\in A$, tức $f(x)\neq g(x)$. $Y$ là $T_2$ nên có $U\ni f(x)$, $V\ni g(x)$ mở, $U\cap V=\varnothing$. Đặt $W=f^{-1}(U)\cap g^{-1}(V)$. $f,g$ liên tục nên $W$ mở, và $x\in W$. Với $z\in W$: $f(z)\in U$, $g(z)\in V$ nên $f(z)\ne g(z)$, tức $z\in A$. Vậy $x\in W\subset A$ và $A$ mở.

**(2)** Giả sử $A\neq\varnothing$. Theo (1), $A$ mở khác rỗng nên có $x\in A\cap B$ do $B$ trù mật. Vì $x\in B$ nên $f(x)=g(x)$, còn $x\in A$ nên $f(x)\neq g(x)$, vô lí. Vậy $A=\varnothing$, tức $f=g$.`, "Ý (1) dạng “{f = g} đóng”: đề kỳ 1 19–20 bài 2, kỳ 1 25–26 câu 2b, kỳ 3 25–26 câu 1b");

Vt("lientuc", "de-k1-2223-c4", "Đề kỳ 1 22–23, câu 4", "de", "Topo sinh bởi ánh xạ", "Trung bình", r`Cho $(X,\mathcal T)$ là một không gian topo, $Y$ là tập hợp và ánh xạ $f:X\to Y$. Đặt $\mathcal T_0=\{V\subset Y\mid f^{-1}(V)\in\mathcal T\}$. Chứng minh:

a) $\mathcal T_0$ là topo trên $Y$.

b) Nếu $(X,\mathcal T)$ compact và ánh xạ $f$ là toàn ánh thì $(Y,\mathcal T_0)$ compact.`,
[r`a) Dùng: ảnh ngược giữ hợp và giao.`, r`b) $f:(X,\mathcal T)\to(Y,\mathcal T_0)$ có liên tục không?`],
[b(r`a) Bạn có kiểm tra $f^{-1}(\varnothing)=\varnothing$, $f^{-1}(Y)=X$ không?`, .25, "cau-100/0", "tb", "truonghop"),
 b(r`a) Bạn có dùng $f^{-1}(\bigcup V_i)=\bigcup f^{-1}(V_i)$ với họ **tùy ý** không?`, .5, "cau-100/0", "y", "luongtu"),
 b(r`a) Bạn có dùng $f^{-1}(V_1\cap V_2)=f^{-1}(V_1)\cap f^{-1}(V_2)$ không?`, .25, "cau-100/0", "y", "khung"),
 b(r`b) Bạn có nói $f$ liên tục từ $(X,\mathcal T)$ vào $(Y,\mathcal T_0)$ theo cách đặt $\mathcal T_0$ không?`, .5, "cau-100/2", "y", "giathiet"),
 b(r`b) Bạn có dùng **toàn ánh** để có $Y=f(X)$ rồi kết luận không?`, .5, "cau-100/2", "y", "giathiet")],
r`**a)** $f^{-1}(\varnothing)=\varnothing\in\mathcal T$ và $f^{-1}(Y)=X\in\mathcal T$ nên $\varnothing,Y\in\mathcal T_0$.

Cho $(V_i)_{i\in I}\subset\mathcal T_0$: $f^{-1}(\bigcup V_i)=\bigcup f^{-1}(V_i)\in\mathcal T$ vì $\mathcal T$ là topo, nên $\bigcup V_i\in\mathcal T_0$.

Cho $V_1,V_2\in\mathcal T_0$: $f^{-1}(V_1\cap V_2)=f^{-1}(V_1)\cap f^{-1}(V_2)\in\mathcal T$ nên $V_1\cap V_2\in\mathcal T_0$.

**b)** Với mọi $V\in\mathcal T_0$ thì $f^{-1}(V)\in\mathcal T$, nên $f:(X,\mathcal T)\to(Y,\mathcal T_0)$ liên tục. $X$ compact nên $f(X)$ compact trong $(Y,\mathcal T_0)$. Vì $f$ toàn ánh nên $Y=f(X)$, vậy $(Y,\mathcal T_0)$ compact.`);

Vt("dd1", "de-k2-2425-c2", "Đề kỳ 2 24–25, câu 2", "de", "DD1 và dãy", "Trung bình", r`Giả sử $X$ là không gian DD1. Chứng minh rằng:

a) Nếu mọi dãy trong $X$ đều có không quá 1 điểm giới hạn thì $X$ là không gian $T_2$.

b) $x\in\overline A\iff(\exists(x_n)\subset A,\ x_n\to x)$.

c) $A$ trù mật $X\iff(\forall x\in X,\ \exists(x_n)\subset A,\ x_n\to x)$.`,
[r`Cả ba ý đều dùng cơ sở địa phương giảm dần: $U_1\supset U_2\supset\dots$ tại $x$.`, r`a) Phản chứng: chọn $z_n\in U_n\cap V_n$.`],
[b(r`Bạn có dựng cơ sở địa phương **giảm dần** từ cơ sở đếm được (hoặc nêu rõ định lí dùng) không?`, .5, "dl-1-9/0", "y", "giathiet"),
 b(r`a) Bạn có phủ định $T_2$ đúng: có $x\neq y$ mà **mọi** cặp tập mở đều cắt nhau không?`, .5, "cau-80/0", "y", "luongtu"),
 b(r`a) Bạn có chọn $z_n\in U_n\cap V_n$ và chỉ ra $z_n\to x$, $z_n\to y$ không?`, .5, "cau-80/1", "y", "khung"),
 b(r`b) (⇐) Bạn có chứng minh mọi tập mở chứa $x$ đều cắt $A$ không?`, .25, "cau-77/0", "y", "khung"),
 b(r`b) (⇒) Bạn có chọn $x_n\in U_n\cap A$ và nói vì sao giao khác rỗng, vì sao $x_n\to x$ không?`, .75, "cau-77/1", "y", "khangdinh"),
 b(r`c) Bạn có viết $A$ trù mật $\iff\overline A=X$ rồi áp dụng b) cho mọi $x$ không?`, .5, "cau-77/2", "y", "khung")],
r`**Chuẩn bị.** Cho $x\in X$, $(W_n)$ là cơ sở địa phương đếm được tại $x$. Đặt $U_n=W_1\cap\dots\cap W_n$: mở (giao hữu hạn), chứa $x$, $U_{n+1}\subset U_n$. Nếu $x_n\in U_n$ với mọi $n$ thì $x_n\to x$: cho $V\ni x$ mở, có $k$ với $W_k\subset V$; với $n\ge k$ thì $x_n\in U_n\subset U_k\subset W_k\subset V$. (*)

**a)** Giả sử $X$ không $T_2$: có $x\neq y$ sao cho mọi tập mở $U\ni x$, $V\ni y$ đều có $U\cap V\neq\varnothing$. Lấy $(U_n)$ tại $x$, $(V_n)$ tại $y$ như trên và chọn $z_n\in U_n\cap V_n$. Theo (*), $z_n\to x$ và $z_n\to y$ với $x\ne y$, trái giả thiết.

**b)** (⇐) Cho $x_n\in A$, $x_n\to x$ và $V\ni x$ mở. Có $n$ với $x_n\in V$, nên $x_n\in V\cap A\neq\varnothing$. Vậy $x\in\overline A$.

(⇒) Cho $x\in\overline A$. Với $(U_n)$ như trên, $U_n$ là tập mở chứa $x$ nên $U_n\cap A\neq\varnothing$; chọn $x_n\in U_n\cap A$. Theo (*), $x_n\to x$.

**c)** $A$ trù mật $\iff\overline A=X\iff$ mọi $x\in X$ thuộc $\overline A\iff$ (theo b) với mọi $x\in X$ có dãy $(x_n)\subset A$, $x_n\to x$.`);

Vt("dd1", "de-k1-2526-c2a", "Đề kỳ 1 25–26, câu 2a", "de", "DD1 và dãy", "Trung bình", r`Cho $X$ là một không gian topo metric và $Y$ là một không gian topo, và một ánh xạ $f:X\to Y$. Chứng minh hai mệnh đề sau tương đương:

(1) $f$ liên tục tại $x\in X$.

(2) $\forall(x_n)\subset X:x_n\to x\Rightarrow f(x_n)\to f(x)$.`,
[r`$Y$ không có metric, nên phải dùng tập mở $V\ni f(x)$ ở phía $Y$.`, r`(2)⇒(1): phản chứng với $B(x,\frac1n)$.`],
[b(r`(1)⇒(2) Bạn có đi đúng thứ tự $V\to U\to n_0$ không?`, .25, "cau-95/0", "y", "luongtu"),
 b(r`(2)⇒(1) Bạn có phủ định đúng: có $V$ mà **mọi** lân cận $U$ đều có $f(U)\not\subset V$ không?`, .25, "cau-95/1", "y", "luongtu"),
 b(r`(2)⇒(1) Bạn có chọn $x_n\in B(x,\frac1n)$ với $f(x_n)\notin V$ không?`, .25, "cau-95/2", "y", "khung"),
 b(r`(2)⇒(1) Bạn có kết luận $x_n\to x$ nhưng $f(x_n)\not\to f(x)$ không?`, .25, "cau-95/2", "tb", "khangdinh")],
r`**(1)⇒(2).** Cho $x_n\to x$ và $V$ mở chứa $f(x)$. $f$ liên tục tại $x$ nên có $U\ni x$ mở, $f(U)\subset V$. Vì $x_n\to x$ nên có $n_0$ để $x_n\in U$ với mọi $n\ge n_0$. Khi đó $f(x_n)\in V$ với mọi $n\ge n_0$. Vậy $f(x_n)\to f(x)$.

**(2)⇒(1).** Giả sử $f$ không liên tục tại $x$: có $V$ mở chứa $f(x)$ sao cho với mọi tập mở $U\ni x$, $f(U)\not\subset V$. Với mỗi $n\ge1$, áp dụng cho $U=B(x,\frac1n)$: có $x_n\in B(x,\frac1n)$ mà $f(x_n)\notin V$.

Vì $d(x_n,x)<\frac1n$ nên $x_n\to x$. Nhưng $f(x_n)\notin V$ với mọi $n$, nên $f(x_n)\not\to f(x)$, trái với (2). Vậy $f$ liên tục tại $x$.`);

/* ===== COMPACT ===== */
Vt("compact", "de-k1-2021-b3", "Đề kỳ 1 20–21, bài 3", "de", "Compact và T₂", "Trung bình", r`Cho $X$ là không gian $T_2$ và hai tập $A,B$ compact trong $X$. Chứng minh:

a) Nếu $x\notin A$ thì tồn tại hai tập mở $U,V$ rời nhau sao cho $x\in U$ và $A\subset V$.

b) Nếu $A\cap B=\varnothing$ thì tồn tại hai tập mở $G,H$ rời nhau sao cho $A\subset G$ và $B\subset H$.`,
[r`b) Dùng a) cho từng điểm $a\in A$ với tập compact $B$.`],
[b(r`a) Bạn có tách $x$ với từng $a\in A$, rút phủ con hữu hạn không?`, .5, "dl-4-1-2/2", "y", "khung"),
 b(r`a) Bạn có lấy giao **hữu hạn** các $U_{a_i}$ và chứng minh $U\cap V=\varnothing$ không?`, .5, "dl-4-1-2/3", "y", "huuhan"),
 b(r`b) Bạn có áp dụng a) cho từng $a\in A$ (vì $a\notin B$, $B$ compact) không?`, .5, "cau-114/1", "y", "luongtu"),
 b(r`b) Bạn có đặt $G$ là hợp, $H$ là giao, và chỉ ra chúng rời nhau không?`, .5, "cau-114/2", "y", "khangdinh")],
r`**a)** Nếu $A=\varnothing$ lấy $U=X$, $V=\varnothing$. Nếu không: với mỗi $a\in A$, $a\ne x$ nên có $U_a\ni x$, $V_a\ni a$ mở, rời nhau. $(V_a)_{a\in A}$ là phủ mở của $A$ compact nên $A\subset V_{a_1}\cup\dots\cup V_{a_n}=V$. Đặt $U=U_{a_1}\cap\dots\cap U_{a_n}$, mở vì là giao hữu hạn, chứa $x$. Nếu $z\in U\cap V$ thì $z\in V_{a_i}$ với một $i$ và $z\in U_{a_i}$, trái $U_{a_i}\cap V_{a_i}=\varnothing$. Vậy $U\cap V=\varnothing$.

**b)** Nếu $A=\varnothing$ lấy $G=\varnothing$, $H=X$. Nếu không: với mỗi $a\in A$, $a\notin B$ và $B$ compact nên theo a) có $G_a\ni a$, $H_a\supset B$ mở, rời nhau. $(G_a)_{a\in A}$ phủ $A$ nên $A\subset G_{a_1}\cup\dots\cup G_{a_n}=G$. Đặt $H=H_{a_1}\cap\dots\cap H_{a_n}$, mở và chứa $B$. Nếu $z\in G\cap H$ thì $z\in G_{a_i}$ với một $i$ và $z\in H_{a_i}$, vô lí. Vậy $G\cap H=\varnothing$.`);

Vt("compact", "de-k3-1819-c4", "Đề kỳ 3 18–19, câu 4", "de", "Compact và T₂", "Khó", r`Giả sử $X\neq\varnothing$ là $T_2$-không gian compact và $f:X\to X$ là ánh xạ liên tục. Đặt $A_1=f(X)$, $A_{n+1}=f(A_n)$ ($n\ge1$), $A=\bigcap_{n=1}^\infty A_n$. Chứng minh $A\neq\varnothing$ và $A=f(A)$.`,
[r`Các $A_n$ có compact, đóng, giảm dần không?`, r`$A\subset f(A)$: cho $y\in A$, xét $K_n=f^{-1}(\{y\})\cap A_n$.`],
[b(r`Bạn có chứng minh $A_n$ compact (ảnh liên tục) nên **đóng** (nhờ $T_2$) không?`, .5, "dl-4-1-2/0", "y", "giathiet"),
 b(r`Bạn có chứng minh dãy $A_n$ giảm bằng quy nạp không?`, .25, "cau-62/0", "tb", "khangdinh"),
 b(r`Bạn có suy ra $A\neq\varnothing$ từ tính compact và tính lồng nhau không?`, .25, "cau-115/2", "y", "giathiet"),
 b(r`Bạn có chứng minh $f(A)\subset A$ không?`, .25, "cau-62/1", "y", "truonghop"),
 b(r`Bạn có xét $K_n=f^{-1}(\{y\})\cap A_n$, chỉ ra đóng, **khác rỗng**, giảm dần không?`, .5, "cau-62/2", "y", "khung"),
 b(r`Bạn có lấy $z\in\bigcap K_n$ để được $z\in A$, $f(z)=y$ không?`, .25, "cau-115/2", "y", "khung")],
r`**$A_n$ đóng, khác rỗng, giảm dần.** $X$ compact và $f$ liên tục nên $A_1=f(X)$ compact; quy nạp, mọi $A_n$ compact, khác rỗng. $X$ là $T_2$ nên các $A_n$ đóng. $A_1\subset X$ nên $A_2=f(A_1)\subset f(X)=A_1$; nếu $A_{n+1}\subset A_n$ thì $A_{n+2}=f(A_{n+1})\subset f(A_n)=A_{n+1}$.

**$A\neq\varnothing$.** Nếu $\bigcap A_n=\varnothing$ thì $(X-A_n)_n$ là phủ mở của $X$ compact, nên có hữu hạn chỉ số với $X=\bigcup_{i=1}^k(X-A_{n_i})$, tức $\bigcap_{i=1}^kA_{n_i}=\varnothing$. Nhưng dãy giảm nên giao này là $A_{\max n_i}\neq\varnothing$, vô lí. (Lập luận này đúng cho mọi dãy giảm các tập đóng khác rỗng trong $X$.)

**$f(A)\subset A$.** Cho $x\in A$. $f(x)\in f(X)=A_1$, và với mọi $n\ge1$, $x\in A_n$ nên $f(x)\in f(A_n)=A_{n+1}$. Vậy $f(x)\in A$.

**$A\subset f(A)$.** Cho $y\in A$. Đặt $K_n=f^{-1}(\{y\})\cap A_n$. $X$ là $T_2$ nên $\{y\}$ đóng, $f$ liên tục nên $f^{-1}(\{y\})$ đóng; do đó $K_n$ đóng, và giảm dần. $y\in A_{n+1}=f(A_n)$ nên có $z\in A_n$ với $f(z)=y$, tức $K_n\ne\varnothing$. Theo lập luận trên $\bigcap K_n\neq\varnothing$. Lấy $z\in\bigcap K_n$: $z\in A$ và $f(z)=y$. Vậy $y\in f(A)$.

Do đó $A=f(A)$.`, "Đề hè 18–19 không ghi điểm, tạm tính 2 điểm. Đề gốc không nói X khác rỗng, ở đây ghi rõ thêm");

/* ===== COMPACT METRIC, HTBC, ĐỒ THỊ ===== */
Vt("tich", "de-k3-1819-c3", "Đề kỳ 3 18–19, câu 3", "de", "Đồ thị đóng", "Trung bình", r`Cho các không gian metric $X,Y$, trên $X\times Y$ ta xét metric tương ứng. Cho ánh xạ $f:X\to Y$, đặt $G=\{(x,f(x))\mid x\in X\}$.

1. Giả sử $f$ liên tục, chứng minh $G$ là tập đóng.

2. Giả sử $G$ là tập đóng và $Y$ là không gian compact, chứng minh $f$ liên tục.

3. Giả sử $G$ là tập compact, chứng minh $f$ liên tục.`,
[r`2, 3. Phản chứng: rút dãy con đứng xa $f(x)$ ít nhất $\varepsilon_0$.`, r`3. Rút dãy con ngay trong $G$.`],
[b(r`1. Bạn có cho giới hạn tổng quát $(x,y)$ rồi chứng minh $y=f(x)$ không?`, .5, "cau-57a/0", "y", "khung"),
 b(r`2. Bạn có rút dãy con với $d(f(x_{n_k}),f(x))\ge\varepsilon_0$ trước không?`, .25, "cau-57b/0", "y", "luongtu"),
 b(r`2. Bạn có dùng $Y$ compact để rút tiếp $f(x_{n_{k_j}})\to y$ không?`, .25, "cau-57b/1", "y", "giathiet"),
 b(r`2. Bạn có dùng $G$ đóng để có $y=f(x)$ rồi ra mâu thuẫn không?`, .25, "cau-57b/2", "y", "giathiet"),
 b(r`3. Bạn có rút dãy con trong $G$ compact, giới hạn thuộc $G$ không?`, .5, "dn-8-5/1", "y", "khung"),
 b(r`3. Bạn có nói tọa độ đầu của giới hạn phải là $x$ không?`, .25, "dl-8-11/1", "tb", "khangdinh")],
r`**1.** Cho dãy $(x_n,f(x_n))\in G$ hội tụ về $(x,y)\in X\times Y$. Khi đó $x_n\to x$, $f(x_n)\to y$. $f$ liên tục nên $f(x_n)\to f(x)$. Giới hạn duy nhất nên $y=f(x)$, tức $(x,y)\in G$. Vậy $G$ đóng.

**2.** Cho $x_n\to x$. Giả sử $f(x_n)\not\to f(x)$: có $\varepsilon_0>0$ và dãy con với $d(f(x_{n_k}),f(x))\ge\varepsilon_0$ với mọi $k$. $Y$ compact nên có dãy con $f(x_{n_{k_j}})\to y\in Y$. Khi đó $(x_{n_{k_j}},f(x_{n_{k_j}}))\to(x,y)$. $G$ đóng nên $(x,y)\in G$, tức $y=f(x)$. Vậy $d(f(x_{n_{k_j}}),f(x))\to0$, trái với $\ge\varepsilon_0$. Do đó $f(x_n)\to f(x)$ và $f$ liên tục.

**3.** Cho $x_n\to x$, giả sử $f(x_n)\not\to f(x)$, lấy $\varepsilon_0$ và dãy con như trên. Dãy $(x_{n_k},f(x_{n_k}))$ nằm trong $G$ compact nên có dãy con $(x_{n_{k_j}},f(x_{n_{k_j}}))\to(x',y')\in G$, với $y'=f(x')$. Vì $x_{n_{k_j}}\to x$ nên $x'=x$, do đó $f(x_{n_{k_j}})\to f(x)$, trái với $\ge\varepsilon_0$. Vậy $f$ liên tục.`, "Đề hè 18–19 không ghi điểm, tạm tính 2 điểm. Hai ý đầu cũng ra ở đề kỳ 1 22–23, câu 2");

Vt("htbc", "de-k1-2122-c3", "Đề kỳ 1 21–22, câu 3", "de", "Liên tục đều, HTBC", "Trung bình", r`Cho $(X,d)$, $(Y,p)$ là hai không gian metric và $f:X\to Y$ liên tục đều.

(1) Chứng minh: nếu $(x_n)$ là dãy Cauchy trong $X$ thì $(f(x_n))$ là dãy Cauchy trong $Y$.

(2) Giả sử thêm $f$ là toàn ánh và $X$ hoàn toàn bị chặn. Chứng minh $Y$ hoàn toàn bị chặn.`,
[r`Cả hai ý đều bắt đầu: cho $\varepsilon>0$, lấy $\delta$ theo tính liên tục đều.`],
[b(r`(1) Bạn có lấy $\delta$ **chung** theo liên tục đều trước, rồi mới lấy $n_0$ không?`, .5, "cau-52/0", "y", "luongtu"),
 b(r`(1) Bạn có kết luận với mọi $n,m\ge n_0$ không?`, .5, "dn-7-1/0", "tb", "luongtu"),
 b(r`(2) Bạn có phủ $X$ bằng hữu hạn quả cầu bán kính $\delta$ không?`, .5, "cau-52/1", "y", "khung"),
 b(r`(2) Bạn có dùng **toàn ánh** để mỗi $y=f(x)$, rồi chỉ ra $y\in B(f(x_i),\varepsilon)$ không?`, .5, "cau-52/1", "y", "giathiet")],
r`**(1)** Cho $\varepsilon>0$. $f$ liên tục đều nên có $\delta>0$ sao cho $d(x,z)<\delta\Rightarrow p(f(x),f(z))<\varepsilon$ với mọi $x,z\in X$. $(x_n)$ Cauchy nên có $n_0$ để $d(x_n,x_m)<\delta$ với mọi $n,m\ge n_0$. Khi đó $p(f(x_n),f(x_m))<\varepsilon$ với mọi $n,m\ge n_0$. Vậy $(f(x_n))$ là dãy Cauchy.

**(2)** Cho $\varepsilon>0$, lấy $\delta$ như trên. $X$ hoàn toàn bị chặn nên có $x_1,\dots,x_k\in X$ với $X=\bigcup_{i=1}^kB(x_i,\delta)$. Cho $y\in Y$. $f$ toàn ánh nên $y=f(x)$ với $x\in X$; có $i$ để $d(x,x_i)<\delta$, suy ra $p(y,f(x_i))<\varepsilon$. Vậy $Y=\bigcup_{i=1}^kB(f(x_i),\varepsilon)$ và $Y$ hoàn toàn bị chặn.`);

Vt("htbc", "bt-cau-don-vi", "Biến thể: quả cầu đơn vị của C[0,1]", "bienthe", "Compact", "Trung bình", r`Trên $C[0,1]$ với metric $d(x,y)=\max|x(t)-y(t)|$, cho $K=\{x\in C[0,1]\mid |x(t)|\le1\ \forall t\in[0,1]\}$. Chứng minh $K$ đóng và bị chặn nhưng không compact.`,
[r`Xét dãy $x_n(t)=t^n$. Nếu một dãy con hội tụ đều thì giới hạn là hàm nào?`],
[b(r`Bạn có chứng minh $K$ đóng (giới hạn đều kéo theo giới hạn từng điểm) và bị chặn không?`, .5, "dl-6-5/0", "y", "khung"),
 b(r`Bạn có chọn dãy cụ thể trong $K$, như $t^n$ không?`, .25, "dl-8-8/2", "y", "cuthe"),
 b(r`Bạn có xét một **dãy con bất kỳ** và tìm giới hạn từng điểm của nó không?`, .75, "dn-8-5/0", "y", "luongtu"),
 b(r`Bạn có nêu mâu thuẫn: giới hạn gián đoạn tại 1 không?`, .5, "dl-8-8/2", "y", "khung")],
r`**Đóng.** Cho $(x_n)\subset K$, $x_n\to x$ theo $d$. Với mọi $t$, $|x_n(t)-x(t)|\le d(x_n,x)\to0$ nên $|x(t)|=\lim|x_n(t)|\le1$. Vậy $x\in K$.

**Bị chặn.** Với $x,y\in K$: $d(x,y)\le2$.

**Không compact.** Xét $x_n(t)=t^n\in K$. Giả sử có dãy con $x_{n_k}\to x$ theo $d$, $x\in C[0,1]$. Hội tụ theo $d$ kéo theo hội tụ từng điểm. Với $0\le t<1$: $x(t)=\lim t^{n_k}=0$; tại $t=1$: $x(1)=1$. Hàm $x$ gián đoạn tại 1, mâu thuẫn với $x\in C[0,1]$. Vậy $(x_n)$ không có dãy con hội tụ và $K$ không compact.`);

/* ===== ÁNH XẠ CO ===== */
Vt("co", "de-k2-2021-c4", "Đề kỳ 2 20–21, câu 4", "de", "Điểm bất động", "Trung bình", r`Cho $(X,d)$ là không gian metric đầy đủ (khác rỗng) và $f:X\to X$ là ánh xạ Lipschitz với hệ số $M$. Đặt $f^2=f\circ f$. Giả sử tồn tại $0\le\alpha<1$ sao cho $d(f^2(x),f^2(y))\le\alpha d(x,y)$ với mọi $x,y\in X$. Đặt $p(x,y)=d(x,y)+d(f(x),f(y))$.

(1) Chứng minh $p$ là metric trên $X$.

(2) Chứng minh $f$ có duy nhất điểm bất động.`,
[r`(2) Áp dụng định lí Banach cho $f^2$, rồi xét $f(x^*)$.`],
[b(r`(1) Bạn có chứng minh $p(x,y)=0\Rightarrow x=y$ không?`, .25, "dn-metric/0", "y", "truonghop"),
 b(r`(1) Bạn có kiểm tra đối xứng và tam giác cho cả hai số hạng không?`, .5, "dn-metric/1", "y", "khung"),
 b(r`(2) Bạn có nói $f^2$ co trên $X$ **đầy đủ** nên có duy nhất $x^*$ không?`, .5, "co-f2/0", "y", "giathiet"),
 b(r`(2) Bạn có chỉ ra $f(x^*)$ cũng bất động của $f^2$ rồi dùng tính duy nhất không?`, .5, "co-f2/1", "y", "khung"),
 b(r`(2) Bạn có chứng minh tính duy nhất cho $f$ không?`, .25, "co-f2/2", "y", "truonghop")],
r`**(1)** $p\ge0$. $p(x,y)=0$ thì $d(x,y)=0$ nên $x=y$; $p(x,x)=0$. Đối xứng vì $d$ đối xứng. Tam giác: $p(x,z)=d(x,z)+d(f(x),f(z))\le[d(x,y)+d(y,z)]+[d(f(x),f(y))+d(f(y),f(z))]=p(x,y)+p(y,z)$.

**(2)** $f^2$ là ánh xạ co trên không gian đầy đủ $(X,d)$ nên theo định lí Banach có duy nhất $x^*$ với $f^2(x^*)=x^*$.

Ta có $f^2(f(x^*))=f(f^2(x^*))=f(x^*)$, nên $f(x^*)$ cũng là điểm bất động của $f^2$. Do tính duy nhất, $f(x^*)=x^*$.

Duy nhất: nếu $f(y)=y$ thì $f^2(y)=f(y)=y$, nên $y=x^*$.`, "Bản in ghi f¹(y), ở đây hiểu là f²(y); giả thiết X khác rỗng được ghi rõ thêm. Ý (2) không cần giả thiết Lipschitz của f");

Vt("co", "de-k1-2223-c5", "Đề kỳ 1 22–23, câu 5", "de", "Điểm bất động", "Trung bình", r`Cho $(X,d)$ là không gian metric đầy đủ và $f:X\to X$ là một ánh xạ co với hằng số co $k\in[0,1)$. Giả sử tồn tại $x_0\in X$, $r>0$ sao cho $d(f(x_0),x_0)<r(1-k)$.

a) Chứng minh $f(\overline B(x_0,r))\subset B(x_0,r)$.

b) Chứng minh tồn tại duy nhất $x^*\in B(x_0,r)$ sao cho $f(x^*)=x^*$. Trong đó $\overline B(x_0,r)$ là quả cầu đóng tâm $x_0$ bán kính $r$.`,
[r`a) Chèn $f(x_0)$.`, r`b) Quả cầu đóng trong không gian đầy đủ thì sao?`],
[b(r`a) Bạn có chèn $f(x_0)$ và dùng cả hai giả thiết (co, và $d(f(x_0),x_0)<r(1-k)$) không?`, .75, "co-qua-cau/0", "y", "khung"),
 b(r`a) Bạn có cộng ra đúng $kr+r(1-k)=r$ với dấu $<$ không?`, .25, "co-qua-cau/0", "tb", "danhgia"),
 b(r`b) Bạn có nói $\overline B(x_0,r)$ **đóng** trong không gian đầy đủ nên đầy đủ không?`, .5, "co-qua-cau/1", "y", "giathiet"),
 b(r`b) Bạn có dùng a) để có $x^*\in B(x_0,r)$ (quả cầu mở), và chứng minh duy nhất không?`, .5, "co-qua-cau/2", "y", "khung")],
r`**a)** Cho $x\in\overline B(x_0,r)$, tức $d(x,x_0)\le r$. Khi đó $d(f(x),x_0)\le d(f(x),f(x_0))+d(f(x_0),x_0)\le k\,d(x,x_0)+d(f(x_0),x_0)<kr+r(1-k)=r$. Vậy $f(x)\in B(x_0,r)$.

**b)** $\overline B(x_0,r)$ là tập đóng trong $X$ đầy đủ nên là không gian metric đầy đủ, khác rỗng. Theo a), $f$ biến $\overline B(x_0,r)$ vào chính nó, và $f$ là ánh xạ co. Theo định lí Banach có $x^*\in\overline B(x_0,r)$ với $f(x^*)=x^*$. Theo a), $x^*=f(x^*)\in B(x_0,r)$.

Duy nhất: nếu $y\in B(x_0,r)$ và $f(y)=y$ thì $d(x^*,y)=d(f(x^*),f(y))\le k\,d(x^*,y)$ với $k<1$, nên $d(x^*,y)=0$, tức $y=x^*$.`, "Có thể áp dụng Banach trên cả X để có tính duy nhất, nhưng vẫn cần a) để định vị điểm bất động");
