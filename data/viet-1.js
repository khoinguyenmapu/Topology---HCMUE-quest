// PHÒNG VIẾT: dãy hàm và đầy đủ; họ tập lạ; metric.
// b(câu hỏi tự chấm, điểm, "id-duong/số trạm" hoặc null, "y" quên ý | "tb" trình bày, nhóm lỗi trong loinhan.js)
const b = (hoi, diem, tram, loai, nhom) => ({ hoi, diem, tram, loai, nhom });
const Vt = (cum, id, nguon, kho, loai, muc, de, goiy, barem, giai, ghichu) => TQ.viet.push({ cum, id, nguon, kho, loai, muc, de, goiy, barem, giai, ghichu, duyet: true });

/* ===== DÃY HÀM, ĐẦY ĐỦ ===== */
Vt("ham", "de-k1-1819-b4", "Đề kỳ 1 18–19, bài 4", "de", "Dãy hàm", "Trung bình", r`Cho $X=C[0,1]$. Xét các metric $d(f,g)=\max_{x\in[0,1]}e^{-x^2}|f(x)-g(x)|$, $p(f,g)=\int_0^1|f(x)-g(x)|dx$.

a) Chứng minh tồn tại hằng số $\alpha>0$ sao cho $p(f,g)\le\alpha d(f,g)$ với mọi $f,g\in X$.

b) Cho $f\in X$ và dãy $(f_n)\subset X$. Chứng minh nếu $f_n\to f$ theo $d$ thì $f_n\to f$ theo $p$.

c) Cho ví dụ chứng tỏ chiều ngược lại của câu b) có thể không đúng.

d) Chứng minh $A=\{f\in X\mid \int_0^1f(x)dx>1\}$ là một tập mở trong $(X,d)$.`,
[r`a) Trên $[0,1]$ thì $e^{-x^2}$ nhỏ nhất bằng bao nhiêu?`, r`d) Viết $A$ thành ảnh ngược của $(1,\infty)$, hoặc tìm bán kính quả cầu từ câu a).`],
[b(r`a) Bạn có chặn dưới trọng số ($e^{-x^2}\ge e^{-1}$ trên $[0,1]$) rồi mới lấy tích phân không?`, .5, "cau-8/1", "y", "danhgia"),
 b(r`b) Bạn có viết $0\le p(f_n,f)\le\alpha d(f_n,f)\to0$ không?`, .5, "cau-8/2", "y", "khung"),
 b(r`c) Bạn có cho dãy **cụ thể** thuộc $C[0,1]$ và tính được $p(f_n,0)\to0$ không?`, .5, "cau-9-10/0", "y", "cuthe"),
 b(r`c) Bạn có chỉ ra $d(f_n,0)\not\to0$ bằng một điểm cụ thể (có tính cả trọng số) không?`, .5, "cau-9-10/2", "y", "danhgia"),
 b(r`d) Bạn có chứng minh $|\int f-\int g|\le p(f,g)\le\alpha d(f,g)$ không?`, .5, "dl-6-2/1", "y", "danhgia"),
 b(r`d) Bạn có kết luận bằng ảnh ngược của tập mở, hoặc bằng một bán kính cụ thể, không?`, .5, "dl-6-2/2", "y", "giathiet")],
r`**a)** Với $x\in[0,1]$: $e^{-x^2}\ge e^{-1}$ nên $|f(x)-g(x)|\le e\cdot e^{-x^2}|f(x)-g(x)|\le e\,d(f,g)$. Lấy tích phân trên $[0,1]$: $p(f,g)\le e\,d(f,g)$. Chọn $\alpha=e$.

**b)** $0\le p(f_n,f)\le e\,d(f_n,f)\to0$ nên $f_n\to f$ theo $p$.

**c)** Lấy $f_n(x)=\max\{1-nx,0\}\in C[0,1]$ và $f=0$. Ta có $p(f_n,0)=\int_0^{1/n}(1-nx)dx=\frac1{2n}\to0$, nên $f_n\to0$ theo $p$. Nhưng $d(f_n,0)\ge e^0|f_n(0)|=1$ với mọi $n$, nên $f_n\not\to0$ theo $d$.

**d)** Xét $\Phi:X\to\mathbb R$, $\Phi(f)=\int_0^1f$. Ta có $|\Phi(f)-\Phi(g)|\le p(f,g)\le e\,d(f,g)$ nên $\Phi$ là Lipschitz, do đó liên tục trên $(X,d)$. Vì $(1,\infty)$ mở trong $\mathbb R$ nên $A=\Phi^{-1}((1,\infty))$ mở trong $(X,d)$.`);

Vt("ham", "de-k1-2021-b5", "Đề kỳ 1 20–21, bài 5", "de", "Dãy hàm", "Trung bình", r`Cho $X=C[-1,1]$. Xét hai metric $d(x,y)=\max_{t\in[-1,1]}e^{-t^2}|x(t)-y(t)|$, $p(x,y)=\int_{-1}^1(1+t^2e^{-t})|x(t)-y(t)|dt$.

a) Chứng minh nếu $x_n\to x$ theo $d$ thì $x_n\to x$ theo $p$.

b) Với $n\in\mathbb Z_+$, cho $x_n(t)=n|t|$ nếu $|t|<\frac1n$ và $x_n(t)=1$ nếu $\frac1n\le|t|\le1$. Khảo sát sự hội tụ của dãy $(x_n)$ theo hai metric $p$ và $d$.`,
[r`a) Chặn cả hai trọng số trên $[-1,1]$.`, r`b) Đoán giới hạn theo $p$ trước. Đừng mặc định là 0.`],
[b(r`a) Bạn có chặn trên $1+t^2e^{-t}\le1+e$ và chặn dưới $e^{-t^2}\ge e^{-1}$ trên $[-1,1]$ không?`, .75, "cau-8/1", "y", "danhgia"),
 b(r`a) Bạn có suy ra $p\le Cd$ rồi kết luận không?`, .5, "cau-8/2", "y", "khung"),
 b(r`b) Bạn có đoán đúng giới hạn là hàm **hằng 1** và chứng minh $p(x_n,1)\to0$ không?`, .75, "cau-9-10/0", "y", "gioihan"),
 b(r`b) Bạn có lập luận: nếu $x_n\to x$ theo $d$ thì $x$ **bắt buộc** bằng 1 không?`, .5, "cau-9-10/1", "y", "gioihan"),
 b(r`b) Bạn có chỉ ra $d(x_n,1)\ge|x_n(0)-1|=1$ không?`, .5, "cau-9-10/2", "y", "danhgia")],
r`**a)** Với $t\in[-1,1]$: $e^{-t^2}\ge e^{-1}$ và $1+t^2e^{-t}\le1+e$. Vậy $|x(t)-y(t)|\le e\,d(x,y)$ và $p(x,y)\le\int_{-1}^1(1+e)\,e\,d(x,y)dt=2e(1+e)\,d(x,y)$. Nếu $d(x_n,x)\to0$ thì $p(x_n,x)\to0$.

**b)** Gọi $\mathbf 1$ là hàm hằng 1. Hàm $|x_n-\mathbf 1|$ bằng $1-n|t|$ khi $|t|<\frac1n$ và bằng 0 chỗ khác, nên

$p(x_n,\mathbf 1)\le(1+e)\int_{-1/n}^{1/n}(1-n|t|)dt=\frac{1+e}n\to0$.

Vậy $x_n\to\mathbf 1$ theo $p$.

Giả sử $x_n\to x$ theo $d$. Theo a), $x_n\to x$ theo $p$; giới hạn theo $p$ duy nhất nên $x=\mathbf 1$. Nhưng $d(x_n,\mathbf 1)\ge e^0|x_n(0)-1|=1$ với mọi $n$, mâu thuẫn. Vậy $(x_n)$ không hội tụ theo $d$.`);

Vt("ham", "de-k2-2021-c3", "Đề kỳ 2 20–21, câu 3", "de", "Dãy hàm", "Khó", r`Trên $X=C[0,1]$ xét hai metric $d(x,y)=\max_{t\in[0,1]}|x(t)-y(t)|$, $d_1(x,y)=\int_0^1|x(t)-y(t)|dt$. Cho dãy $x_n(t)=-nt+1$ khi $t\in[0,\frac1n]$ và $x_n(t)=0$ khi $t\in(\frac1n,1]$. Chứng minh rằng:

(1) $\lim x_n=0$ trên $(X,d_1)$.

(2) $(x_n)$ không hội tụ trên $(X,d)$.

(3) Cho $A$ là tập compact trong $(X,d)$. Chứng minh $A$ là tập compact trong $(X,d_1)$.

(4) Xét tính đóng trong $(X,d)$ của tập $M=\{x\in X\mid 0\le x(t)\le1\ \forall t\in[0,1]\text{ và }x\text{ là toàn ánh lên }[0,1]\}$.`,
[r`(3) $A$ là ảnh của chính nó qua ánh xạ nào?`, r`(4) Cho $s\in[0,1]$. Mỗi $x_n$ có $t_n$ với $x_n(t_n)=s$. $[0,1]$ compact.`],
[b(r`(1) Bạn có tính $d_1(x_n,0)=\frac1{2n}$ không?`, .75, "cau-9-10/0", "y", "danhgia"),
 b(r`(2) Bạn có giải thích vì sao giới hạn theo $d$ (nếu có) **phải** là 0 không?`, .5, "cau-9-10/1", "y", "gioihan"),
 b(r`(2) Bạn có chỉ ra $d(x_n,0)=1$ và nêu mâu thuẫn không?`, .5, "cau-9-10/2", "y", "danhgia"),
 b(r`(3) Bạn có nói ánh xạ đồng nhất $(X,d)\to(X,d_1)$ liên tục (vì $d_1\le d$), rồi dùng ảnh liên tục của tập compact không?`, .75, "cau-40/2", "y", "khung"),
 b(r`(4) Bạn có lấy dãy $(x_n)\subset M$, $x_n\to x$ theo $d$ và kiểm tra $0\le x\le1$ không?`, .25, "dl-6-5/0", "y", "khung"),
 b(r`(4) Bạn có rút dãy con $t_{n_k}\to t$ nhờ $[0,1]$ compact, và ước lượng $|x(t)-s|\to0$ qua hai số hạng không?`, .75, "dn-8-5/0", "y", "khung")],
r`**(1)** $d_1(x_n,0)=\int_0^{1/n}(1-nt)dt=\frac1{2n}\to0$.

**(2)** Giả sử $x_n\to x$ theo $d$. Vì $d_1\le d$ nên $x_n\to x$ theo $d_1$; kết hợp (1) và tính duy nhất của giới hạn, $x=0$. Nhưng $d(x_n,0)=x_n(0)=1$ với mọi $n$, mâu thuẫn.

**(3)** Ánh xạ đồng nhất $I:(X,d)\to(X,d_1)$ liên tục vì $d_1(x,y)\le d(x,y)$. Do $A$ compact trong $(X,d)$ nên $A=I(A)$ compact trong $(X,d_1)$.

**(4)** $M$ đóng. Cho $(x_n)\subset M$, $x_n\to x$ theo $d$. Với mọi $t$, $x_n(t)\to x(t)$ nên $0\le x(t)\le1$.

Cho $s\in[0,1]$. Vì $x_n$ toàn ánh nên có $t_n$ với $x_n(t_n)=s$. Do $[0,1]$ compact, có dãy con $t_{n_k}\to t\in[0,1]$. Khi đó

$|x(t)-s|\le|x(t)-x(t_{n_k})|+|x(t_{n_k})-x_{n_k}(t_{n_k})|\le|x(t)-x(t_{n_k})|+d(x,x_{n_k})\to0$,

vì $x$ liên tục và $x_{n_k}\to x$ theo $d$. Vậy $x(t)=s$, tức $x$ toàn ánh lên $[0,1]$ và $x\in M$. Do đó $M$ đóng.`, "Đề gốc ghi “x là toàn ánh”; ở đây hiểu là toàn ánh lên đoạn [0,1]");

Vt("ham", "de-k1-2122-c2", "Đề kỳ 1 21–22, câu 2", "de", "Dãy hàm", "Trung bình", r`Trên $X=C[0,1]$ xét $d(x,y)=\max_{t\in[0,1]}|x(t)-y(t)|$ và $p(x,y)=\int_0^1|x(t)-y(t)|dt$. Cho $x_n(t)=n(t^n-t^{n+1})$.

(1) Chứng minh $(x_n)$ hội tụ trên $(X,p)$.

(2) Chứng minh $(x_n)$ không hội tụ trên $(X,d)$.`,
[r`(2) Giới hạn từng điểm là 0, liên tục. Phải tính giá trị lớn nhất.`],
[b(r`(1) Bạn có tính $p(x_n,0)=\frac n{(n+1)(n+2)}$ và nhận xét $x_n\ge0$ không?`, .75, "cau-11/0", "y", "danhgia"),
 b(r`(2) Bạn có giải thích giới hạn theo $d$ (nếu có) phải là 0 không?`, .5, "cau-11/2", "y", "gioihan"),
 b(r`(2) Bạn có tìm đúng điểm $t_n=\frac n{n+1}$, hoặc một điểm khác cho cận dưới dương, không?`, .5, "cau-11/1", "y", "danhgia"),
 b(r`(2) Bạn có nói $d(x_n,0)\to\frac1e\neq0$ và kết luận không?`, .25, "cau-11/1", "tb", "khangdinh")],
r`**(1)** $x_n(t)=nt^n(1-t)\ge0$ trên $[0,1]$ nên $p(x_n,0)=n\left(\frac1{n+1}-\frac1{n+2}\right)=\frac n{(n+1)(n+2)}\to0$. Vậy $x_n\to0$ trên $(X,p)$.

**(2)** Giả sử $x_n\to x$ theo $d$. Vì $p\le d$ nên $x_n\to x$ theo $p$, do đó $x=0$.

Mặt khác, với $t_n=\frac n{n+1}\in[0,1]$:

$d(x_n,0)\ge x_n(t_n)=n\left(\frac n{n+1}\right)^n\cdot\frac1{n+1}=\left(\frac n{n+1}\right)^{n+1}\to\frac1e$.

Vậy $d(x_n,0)\not\to0$, mâu thuẫn. Do đó $(x_n)$ không hội tụ trên $(X,d)$.`);

Vt("ham", "de-k1-2223-c3", "Đề kỳ 1 22–23, câu 3", "de", "Dãy hàm", "Trung bình", r`Trên $X=C[0,1]$ xét metric $\rho(x,y)=\int_0^1|x(t)-y(t)|dt$. Cho $x_n(t)=1$ khi $0\le t\le\frac12$; $x_n(t)=-2nt+n+1$ khi $\frac12\le t\le\frac12+\frac1{2n}$; $x_n(t)=0$ khi $\frac12+\frac1{2n}\le t\le1$. Chứng minh $(x_n)$ là dãy Cauchy nhưng không hội tụ.`,
[r`Vẽ hình. Hai hàm $x_n,x_m$ khác nhau trên đoạn nào?`, r`Phần không hội tụ: cố định $c>\frac12$ và làm trên $[c,1]$.`],
[b(r`Bạn có chỉ ra $x_n,x_m$ ($m\ge n$) chỉ khác nhau trên $[\frac12,\frac12+\frac1{2n}]$ và chặn $\rho(x_n,x_m)\le\frac1{2n}$ không?`, .75, "cau-39/0", "y", "danhgia"),
 b(r`Bạn có giả sử $x_n\to x$ với $x$ **liên tục** rồi suy ra $x=1$ trên $[0,\frac12]$ bằng tích phân không?`, .5, "cau-39/1", "y", "khung"),
 b(r`Bạn có làm trên đoạn **cố định** $[c,1]$, $c>\frac12$, chứ không dùng giới hạn từng điểm?`, .5, "cau-39/1", "tb", "khangdinh"),
 b(r`Bạn có nêu mâu thuẫn với tính liên tục tại $\frac12$ không?`, .25, "cau-39/2", "y", "khung")],
r`**Cauchy.** Cho $m\ge n$. Hai hàm $x_n,x_m$ bằng nhau ngoài đoạn $[\frac12,\frac12+\frac1{2n}]$, và trên đoạn đó cả hai nhận giá trị trong $[0,1]$ nên $|x_n-x_m|\le1$. Vậy $\rho(x_n,x_m)\le\frac1{2n}$. Cho $\varepsilon>0$, chọn $n_0>\frac1{2\varepsilon}$ thì $\rho(x_n,x_m)<\varepsilon$ với mọi $n,m\ge n_0$.

**Không hội tụ.** Giả sử có $x\in C[0,1]$ với $\rho(x_n,x)\to0$.

Trên $[0,\frac12]$, $x_n=1$ nên $\int_0^{1/2}|1-x(t)|dt\le\rho(x_n,x)\to0$. Tích phân này không phụ thuộc $n$ nên bằng 0. Hàm $|1-x|$ liên tục, không âm nên $x=1$ trên $[0,\frac12]$.

Cho $c\in(\frac12,1)$. Khi $n$ đủ lớn để $\frac12+\frac1{2n}<c$ thì $x_n=0$ trên $[c,1]$, nên $\int_c^1|x(t)|dt\le\rho(x_n,x)\to0$. Tương tự $x=0$ trên $[c,1]$. Vì $c>\frac12$ tùy ý, $x=0$ trên $(\frac12,1]$.

Vậy $x(\frac12)=1$ nhưng $x(t)=0$ với mọi $t>\frac12$: $x$ gián đoạn tại $\frac12$, mâu thuẫn. Do đó $(x_n)$ không hội tụ.`);

Vt("ham", "de-k3-2526-c2", "Đề kỳ 3 25–26, câu 2", "de", "Dãy hàm", "Trung bình", r`Trên $X=C[-1,1]$ xét metric $\rho(x,y)=\int_{-1}^1|x(t)-y(t)|dt$. Cho $x_n(t)=-1$ khi $-1\le t\le-\frac1n$; $x_n(t)=nt$ khi $-\frac1n<t<\frac1n$; $x_n(t)=1$ khi $\frac1n\le t\le1$.

a) Chứng minh $(x_n)$ là dãy Cauchy trên $(X,\rho)$.

b) Không gian metric $(X,\rho)$ có đầy đủ hay không? Chứng minh điều đó.`,
[r`b) Chứng minh dãy ở câu a) không có giới hạn nào trong $X$.`],
[b(r`a) Bạn có chặn $\rho(x_n,x_m)\le\frac2n$ khi $m\ge n$ và nói vì sao $|x_n-x_m|\le1$ không?`, .5, "cau-39/0", "y", "danhgia"),
 b(r`b) Bạn có trả lời **Không**, và nói cần một dãy Cauchy không hội tụ không?`, .25, "dn-7-3/1", "y", "khung"),
 b(r`b) Bạn có chứng minh $x=1$ trên $(0,1]$ và $x=-1$ trên $[-1,0)$ bằng đoạn cố định không?`, .5, "cau-39/1", "y", "khangdinh"),
 b(r`b) Bạn có nêu mâu thuẫn với tính liên tục tại 0 không?`, .25, "cau-39/2", "y", "khung")],
r`**a)** Cho $m\ge n$. Hai hàm bằng nhau khi $|t|\ge\frac1n$. Khi $0\le t<\frac1n$ cả hai thuộc $[0,1]$; khi $-\frac1n<t\le0$ cả hai thuộc $[-1,0]$. Vậy $|x_n-x_m|\le1$ và $\rho(x_n,x_m)\le\frac2n$. Do đó $(x_n)$ là dãy Cauchy.

**b)** Không đầy đủ. Ta chứng minh dãy Cauchy ở a) không hội tụ trong $X$. Giả sử $\rho(x_n,x)\to0$ với $x\in C[-1,1]$.

Cho $c\in(0,1)$. Với $n>\frac1c$ thì $x_n=1$ trên $[c,1]$ nên $\int_c^1|1-x(t)|dt\le\rho(x_n,x)\to0$, suy ra tích phân bằng 0. Vì $|1-x|$ liên tục, không âm nên $x=1$ trên $[c,1]$. Do $c$ tùy ý, $x=1$ trên $(0,1]$. Tương tự $x=-1$ trên $[-1,0)$.

Khi đó $x$ không liên tục tại 0, mâu thuẫn. Vậy $(X,\rho)$ không đầy đủ.`);

Vt("ham", "de-k2-2425-c1b", "Đề kỳ 2 24–25, câu 1b", "de", "Dãy hàm", "Trung bình", r`Trên $X=C[0,1]$ xét $d_1(x,y)=\max_{t\in[0,1]}|x(t)-y(t)|$ và $d_2(x,y)=\int_0^1|x(t)-y(t)|dt$. Cho $x_n(t)=1-nt$ nếu $0\le t<\frac1n$ và $x_n(t)=0$ nếu $\frac1n\le t\le1$. Chứng minh $(x_n)$ hội tụ về hàm 0 trên $(X,d_2)$. Từ đó chứng minh ánh xạ đồng nhất $I:(X,d_2)\to(X,d_1)$ không liên tục.`,
[r`Muốn chứng minh không liên tục, tìm một dãy hội tụ mà ảnh không hội tụ về đúng chỗ.`],
[b(r`Bạn có tính $d_2(x_n,0)=\frac1{2n}\to0$ không?`, .75, "cau-9-10/0", "y", "danhgia"),
 b(r`Bạn có nêu tiêu chuẩn: nếu $I$ liên tục tại 0 thì $x_n\to0$ theo $d_2$ kéo theo $I(x_n)\to I(0)$ theo $d_1$ không?`, .75, "dl-6-1/0", "y", "giathiet"),
 b(r`Bạn có chỉ ra $d_1(x_n,0)=1$ và kết luận không liên tục **tại 0** không?`, .5, "cau-40/1", "y", "cuthe")],
r`$d_2(x_n,0)=\int_0^{1/n}(1-nt)dt=\frac1{2n}\to0$ nên $x_n\to0$ trên $(X,d_2)$.

Giả sử $I:(X,d_2)\to(X,d_1)$ liên tục. Khi đó $I$ liên tục tại $0$, nên từ $x_n\to0$ trên $(X,d_2)$ suy ra $I(x_n)=x_n\to I(0)=0$ trên $(X,d_1)$.

Nhưng $d_1(x_n,0)=\max_{t}|x_n(t)|=x_n(0)=1$ với mọi $n$, không tiến về 0. Mâu thuẫn. Vậy $I$ không liên tục (tại điểm 0).`);

Vt("ham", "de-k2-2425-c1a", "Đề kỳ 2 24–25, câu 1a", "de", "Metric mới", "Trung bình", r`Cho không gian metric đầy đủ $(Y,d)$ và $X$ là tập khác rỗng, xét song ánh $f:X\to Y$. Đặt $d_1(x,y)=d(f(x),f(y))$ với mọi $x,y\in X$. Chứng minh $(X,d_1)$ là không gian metric đầy đủ.`,
[r`Đơn ánh dùng ở tiên đề nào? Toàn ánh dùng ở đâu?`],
[b(r`Bạn có dùng $f$ **đơn ánh** để chứng minh $d_1(x,y)=0\Rightarrow x=y$ không?`, .5, "dn-metric/0", "y", "giathiet"),
 b(r`Bạn có kiểm tra đủ không âm, đối xứng, tam giác không?`, .5, "dn-metric/1", "tb", "truonghop"),
 b(r`Bạn có suy ra: $(x_n)$ Cauchy trong $(X,d_1)$ thì $(f(x_n))$ Cauchy trong $Y$ nên hội tụ về $y$ không?`, .5, "dn-7-3/0", "y", "khung"),
 b(r`Bạn có dùng $f$ **toàn ánh** để viết $y=f(x)$ rồi kết luận $d_1(x_n,x)\to0$ không?`, .5, "dn-7-3/0", "y", "giathiet")],
r`**$d_1$ là metric.** Với $x,y,z\in X$: $d_1(x,y)=d(f(x),f(y))\ge0$. $d_1(x,y)=0\iff f(x)=f(y)\iff x=y$ vì $f$ đơn ánh. $d_1(x,y)=d_1(y,x)$ do $d$ đối xứng. Cuối cùng $d_1(x,z)=d(f(x),f(z))\le d(f(x),f(y))+d(f(y),f(z))=d_1(x,y)+d_1(y,z)$.

**Đầy đủ.** Cho $(x_n)$ là dãy Cauchy trong $(X,d_1)$. Vì $d(f(x_n),f(x_m))=d_1(x_n,x_m)$ nên $(f(x_n))$ là dãy Cauchy trong $(Y,d)$. Do $Y$ đầy đủ, $f(x_n)\to y\in Y$. Vì $f$ toàn ánh, có $x\in X$ với $f(x)=y$. Khi đó $d_1(x_n,x)=d(f(x_n),y)\to0$, tức $x_n\to x$ trong $(X,d_1)$. Vậy $(X,d_1)$ đầy đủ.`);

Vt("ham", "bt-tn-t2n", "Biến thể: dãy tⁿ − t²ⁿ", "bienthe", "Dãy hàm", "Trung bình", r`Trên $C[0,1]$ xét $x_n(t)=t^n-t^{2n}$. Khảo sát sự hội tụ của $(x_n)$ theo metric tích phân $\rho$ và metric max $d$.`,
[r`Đặt $u=t^n\in[0,1]$ để tìm giá trị lớn nhất.`],
[b(r`Bạn có tính $\rho(x_n,0)=\frac1{n+1}-\frac1{2n+1}\to0$ không?`, .5, "cau-11/0", "y", "danhgia"),
 b(r`Bạn có giải thích giới hạn theo $d$ phải là 0 không?`, .5, "cau-11/2", "y", "gioihan"),
 b(r`Bạn có chỉ ra $d(x_n,0)=\frac14$, đạt tại $t=2^{-1/n}$ không?`, .5, "cau-11/1", "y", "danhgia")],
r`$x_n(t)=t^n(1-t^n)\ge0$ trên $[0,1]$. $\rho(x_n,0)=\frac1{n+1}-\frac1{2n+1}\to0$ nên $x_n\to0$ theo $\rho$.

Giả sử $x_n\to x$ theo $d$. Vì $\rho\le d$ nên $x_n\to x$ theo $\rho$, do đó $x=0$.

Đặt $u=t^n$. Khi $t$ chạy trên $[0,1]$ thì $u$ chạy trên $[0,1]$, và $u-u^2\le\frac14$, dấu bằng khi $u=\frac12$, tức $t=2^{-1/n}$. Vậy $d(x_n,0)=\frac14$ với mọi $n$, không tiến về 0. Mâu thuẫn.

Kết luận: $(x_n)$ hội tụ về 0 theo $\rho$ và không hội tụ theo $d$.`);

Vt("ham", "bt-x0-bang-0", "Biến thể: tập {x : x(0) = 0}", "bienthe", "Có phải… không?", "Trung bình", r`Trên $C[0,1]$ cho $M=\{x\mid x(0)=0\}$. $M$ có đóng theo metric max $d$ không? Có đóng theo metric tích phân $\rho$ không?`,
[r`Hội tụ theo $\rho$ có giữ giá trị tại điểm 0 không?`],
[b(r`Theo $d$: bạn có dùng $|x_n(0)-x(0)|\le d(x_n,x)$ để suy ra $x(0)=0$ không?`, .75, "dl-6-5/0", "y", "khung"),
 b(r`Theo $\rho$: bạn có đưa ra dãy **cụ thể** trong $M$ hội tụ về một hàm ngoài $M$ không?`, .5, "dl-6-2/1", "y", "cuthe"),
 b(r`Bạn có tính $\rho(x_n,x)\to0$ cho dãy đó không?`, .25, "cau-9-10/0", "tb", "khangdinh")],
r`**Theo $d$: đóng.** Cho $(x_n)\subset M$, $x_n\to x$ theo $d$. Khi đó $|x(0)|=|x(0)-x_n(0)|\le d(x_n,x)\to0$ nên $x(0)=0$, tức $x\in M$.

**Theo $\rho$: không đóng.** Xét $x_n(t)=\min\{nt,1\}$. $x_n(0)=0$ nên $x_n\in M$. Gọi $\mathbf 1$ là hàm hằng 1: $\rho(x_n,\mathbf 1)=\int_0^{1/n}(1-nt)dt=\frac1{2n}\to0$. Vậy $x_n\to\mathbf 1$ theo $\rho$ nhưng $\mathbf 1(0)=1\ne0$ nên $\mathbf 1\notin M$. Do đó $M$ không đóng.`);

/* ===== HỌ TẬP LẠ ===== */
Vt("tapla", "de-k1-1819-b1", "Đề kỳ 1 18–19, bài 1", "de", "Họ tập lạ", "Trung bình", r`Cho $\mathcal T=\{U\subset\mathbb R\mid U=\varnothing\text{ hoặc }\mathbb R-U\text{ hữu hạn}\}$.

a) Chứng minh $\mathcal T$ là một topo trên $\mathbb R$.

b) Không gian topo $(\mathbb R,\mathcal T)$ có phải không gian $T_2$ không?

c) Tập $A=\{\frac1n\mid n\in\mathbb Z_+\}$ có phải tập trù mật trên $(\mathbb R,\mathcal T)$ không?`,
[r`a) Làm việc với phần bù. Nhớ tách trường hợp tập rỗng.`, r`b) Hai tập mở khác rỗng có thể rời nhau không?`],
[b(r`a) Bạn có kiểm tra $\varnothing$ và $\mathbb R$ không?`, .25, "dn-1-1/0", "tb", "truonghop"),
 b(r`a) Với hợp tùy ý, bạn có dùng De Morgan và một tập $U_{\alpha_0}\ne\varnothing$ để chặn phần bù không?`, .5, "cau-68/0", "y", "khung"),
 b(r`a) Với giao, bạn có tách trường hợp có tập rỗng và nói phần bù là hợp **hai** tập hữu hạn không?`, .25, "cau-68/1", "y", "truonghop"),
 b(r`b) Bạn có chứng minh hai tập mở khác rỗng bất kỳ luôn cắt nhau, dùng $\mathbb R$ **vô hạn** không?`, .75, "vd-bu-huu-han/0", "y", "khung"),
 b(r`b) Bạn có kết luận bằng hai điểm phân biệt cụ thể không?`, .25, "dn-t2/0", "tb", "cuthe"),
 b(r`c) Bạn có dùng tiêu chuẩn: mọi tập mở **khác rỗng** cắt $A$ không?`, .5, "dn-tru-mat/0", "y", "luongtu"),
 b(r`c) Bạn có nói $A$ vô hạn còn $\mathbb R-U$ hữu hạn nên $A\not\subset\mathbb R-U$ không?`, .5, "vd-bu-huu-han/1", "y", "khangdinh")],
r`**a)** $\varnothing\in\mathcal T$; $\mathbb R-\mathbb R=\varnothing$ hữu hạn nên $\mathbb R\in\mathcal T$.

Hợp: cho $(U_\alpha)\subset\mathcal T$. Nếu mọi $U_\alpha=\varnothing$ thì hợp bằng $\varnothing\in\mathcal T$. Nếu có $U_{\alpha_0}\ne\varnothing$ thì $\mathbb R-\bigcup U_\alpha=\bigcap(\mathbb R-U_\alpha)\subset\mathbb R-U_{\alpha_0}$, hữu hạn. Vậy $\bigcup U_\alpha\in\mathcal T$.

Giao: cho $U_1,U_2\in\mathcal T$. Nếu có một tập rỗng thì $U_1\cap U_2=\varnothing\in\mathcal T$. Nếu không, $\mathbb R-(U_1\cap U_2)=(\mathbb R-U_1)\cup(\mathbb R-U_2)$ hữu hạn nên $U_1\cap U_2\in\mathcal T$.

**b)** Không. Cho $U,V\in\mathcal T$ khác rỗng. Theo trên, $\mathbb R-(U\cap V)$ hữu hạn, mà $\mathbb R$ vô hạn nên $U\cap V\neq\varnothing$. Vậy chẳng hạn hai điểm $0$ và $1$ không thể có hai tập mở rời nhau chứa chúng.

**c)** Có. Cho $U\in\mathcal T$, $U\ne\varnothing$. $\mathbb R-U$ hữu hạn còn $A$ vô hạn nên $A\not\subset\mathbb R-U$, tức $A\cap U\neq\varnothing$. Vậy $A$ trù mật.`, "Ý a, b cũng ra ở đề kỳ 1 22–23, câu 1");

Vt("tapla", "de-k1-1920-b1", "Đề kỳ 1 19–20, bài 1", "de", "Họ tập lạ", "Trung bình", r`Cho $\mathcal T$ là họ các tập con $U$ của $\mathbb R$ thỏa: $\forall x\in U,\exists r>0:(x-r,x+r)\subset U$.

a) Chứng minh $\mathcal T$ là một topo trên $\mathbb R$ bằng định nghĩa.

b) Chứng minh $(\mathbb R,\mathcal T)$ là không gian $T_2$, khả li và thỏa mãn tiên đề đếm được thứ nhất.

c) Cho $A=\left\{\frac{2m-1}{2^n}\mid m,n\in\mathbb Z_+\right\}$. Xác định phần trong và bao đóng của $A$ trong $\mathbb R$.`,
[r`c) $A\subset\mathbb Q$ nên phần trong là gì?`, r`c) Với $n$ cố định, các điểm $\frac{2m-1}{2^n}$ cách đều nhau bao nhiêu? Chúng đều dương.`],
[b(r`a) Bạn có xét $\varnothing$ và $\mathbb R$ không?`, .25, "bd-1-2/0", "tb", "truonghop"),
 b(r`a) Hợp: bạn có lấy một $U_{\alpha_0}$ chứa $x$; giao: lấy $r=\min\{r_1,r_2\}$ không?`, .75, "bd-1-2/2", "y", "khung"),
 b(r`b) $T_2$: bạn có cho hai khoảng cụ thể bán kính $\frac{|x-y|}2$ và chỉ ra chúng rời nhau không?`, .5, "dn-t2/1", "y", "cuthe"),
 b(r`b) Khả li nhờ $\mathbb Q$; DD1 nhờ $(x-\frac1n,x+\frac1n)$: bạn có kiểm tra cả hai không?`, .5, "dn-dd1/2", "y", "khangdinh"),
 b(r`c) Bạn có nói mọi khoảng chứa số vô tỉ nên $\operatorname{Int} A=\varnothing$ không?`, .25, "dl-1-4/0", "y", "khangdinh"),
 b(r`c) Bạn có chứng minh mọi $x\ge0$ là điểm dính, bằng cách chọn $n$ với $\frac2{2^n}<r$ không?`, .5, "dl-1-4/1", "y", "danhgia"),
 b(r`c) Bạn có loại các $x<0$ (vì $A\subset(0,\infty)$) không?`, .25, "dl-1-4/1", "y", "truonghop")],
r`**a)** $\varnothing\in\mathcal T$ vì không có $x\in\varnothing$ nào vi phạm; $\mathbb R\in\mathcal T$ hiển nhiên. Hợp: nếu $x\in\bigcup U_\alpha$ thì $x\in U_{\alpha_0}$, có $r>0$ với $(x-r,x+r)\subset U_{\alpha_0}\subset\bigcup U_\alpha$. Giao: nếu $x\in U_1\cap U_2$, lấy $r_i$ với $(x-r_i,x+r_i)\subset U_i$, đặt $r=\min\{r_1,r_2\}>0$ thì $(x-r,x+r)\subset U_1\cap U_2$.

**b)** Trước hết mọi khoảng $(a,b)$ thuộc $\mathcal T$: với $x\in(a,b)$ lấy $r=\min\{x-a,b-x\}$.

$T_2$: cho $x\ne y$, đặt $r=\frac{|x-y|}2>0$. Nếu có $z\in(x-r,x+r)\cap(y-r,y+r)$ thì $|x-y|\le|x-z|+|z-y|<2r=|x-y|$, vô lí. Vậy hai khoảng này rời nhau.

Khả li: $\mathbb Q$ đếm được. Tập mở khác rỗng chứa một khoảng, mà khoảng nào cũng chứa số hữu tỉ, nên $\mathbb Q$ trù mật.

DD1: tại $x$, họ $(x-\frac1n,x+\frac1n)$, $n\ge1$, đếm được. Cho $V\ni x$ mở, có $r>0$ với $(x-r,x+r)\subset V$; chọn $\frac1n<r$ thì $(x-\frac1n,x+\frac1n)\subset V$.

**c)** $A\subset\mathbb Q$, mà mọi khoảng $(x-r,x+r)$ chứa số vô tỉ, nên không khoảng nào nằm trong $A$: $\operatorname{Int} A=\varnothing$.

Bao đóng: $A\subset(0,\infty)$ nên mọi $x<0$ có khoảng $(2x,0)$ không cắt $A$, do đó $x\notin\overline A$. Cho $x\ge0$ và $r>0$. Chọn $n$ với $\frac2{2^n}<r$. Trong nửa khoảng $[2^nx,2^nx+2)$ có đúng một số nguyên lẻ $k$; vì $k\ge2^nx\ge0$ nên $k\ge1$, viết $k=2m-1$. Khi đó $\frac{2m-1}{2^n}\in[x,x+\frac2{2^n})\subset(x-r,x+r)$. Vậy $x\in\overline A$.

Kết luận: $\operatorname{Int} A=\varnothing$, $\overline A=[0,+\infty)$.`);

Vt("tapla", "de-k3-2526-c4", "Đề kỳ 3 25–26, câu 4", "de", "Họ tập lạ", "Khó", r`Trên $\mathbb R$, xét họ $\mathcal T_c=\{\varnothing\}\cup\{U\subset\mathbb R\mid \mathbb R-U\text{ là tập compact theo topo thông thường }\mathcal T_E\}$.

a) Chứng minh $(\mathbb R,\mathcal T_c)$ là không gian topo.

b) $(\mathbb R,\mathcal T_c)$ có phải là không gian $T_2$ không? Giải thích.

c) $(\mathbb R,\mathcal T_c)$ có phải là không gian khả li không? Giải thích.

d) Cho $(x_n)\subset\mathbb R$, thì $x_n\to x$ theo $\mathcal T_c$ có tương đương với $x_n\to x$ theo $\mathcal T_E$ hay không? Chiều nào có thì chứng minh, chiều nào không có thì nêu phản ví dụ.`,
[r`a) Trong $\mathbb R$: compact là đóng và bị chặn. Giao các tập compact, hợp hai tập compact thế nào?`, r`c, d) So sánh $\mathcal T_c$ với $\mathcal T_E$: topo nào yếu hơn?`],
[b(r`a) Bạn có kiểm tra $\varnothing$, $\mathbb R$ và tách trường hợp tập rỗng khi xét hợp, giao không?`, .5, "cau-68/2", "tb", "truonghop"),
 b(r`a) Hợp: bạn có nói phần bù là tập **đóng** nằm trong một tập compact nên compact không?`, .5, "cau-68/0", "y", "giathiet"),
 b(r`a) Giao: bạn có nói hợp **hai** tập compact là compact không?`, .25, "cau-68/1", "y", "huuhan"),
 b(r`b) Bạn có chỉ ra hai tập mở khác rỗng luôn cắt nhau vì $\mathbb R$ không compact không?`, .75, "dn-t2/1", "y", "khung"),
 b(r`c) Bạn có chỉ ra $\mathcal T_c\subset \mathcal T_E$ rồi suy ra $\mathbb Q$ trù mật không?`, .5, "dn-tru-mat/1", "y", "khung"),
 b(r`d) Chiều $\mathcal T_E\Rightarrow \mathcal T_c$: bạn có dùng $\mathcal T_c\subset \mathcal T_E$ không?`, .5, "dn-so-sanh/1", "y", "khung"),
 b(r`d) Chiều kia: bạn có cho dãy cụ thể như $x_n=n$ và **chứng minh** nó hội tụ theo $\mathcal T_c$ không?`, .5, "dn-so-sanh/1", "y", "cuthe")],
r`Nhắc lại: tập con của $\mathbb R$ compact (theo $\mathcal T_E$) khi và chỉ khi đóng và bị chặn.

**a)** $\varnothing\in \mathcal T_c$; $\mathbb R-\mathbb R=\varnothing$ compact nên $\mathbb R\in \mathcal T_c$.

Hợp: cho $(U_\alpha)\subset \mathcal T_c$. Nếu mọi $U_\alpha=\varnothing$ thì hợp rỗng. Nếu có $U_{\alpha_0}\neq\varnothing$: có thể bỏ các tập rỗng, khi đó $\mathbb R-\bigcup U_\alpha=\bigcap(\mathbb R-U_\alpha)$ là giao các tập đóng nên đóng, và nằm trong tập compact $\mathbb R-U_{\alpha_0}$, nên compact.

Giao: nếu $U_1$ hoặc $U_2$ rỗng thì giao rỗng. Nếu không, $\mathbb R-(U_1\cap U_2)=(\mathbb R-U_1)\cup(\mathbb R-U_2)$ là hợp hai tập compact nên compact.

**b)** Không. Cho $U,V\in \mathcal T_c$ khác rỗng. Theo trên $\mathbb R-(U\cap V)$ compact, mà $\mathbb R$ không compact nên $U\cap V\ne\varnothing$. Do đó hai điểm $0$ và $1$ không tách được.

**c)** Có. Nếu $U\in \mathcal T_c$, $U\neq\varnothing$ thì $\mathbb R-U$ đóng theo $\mathcal T_E$ nên $U\in \mathcal T_E$; vậy $\mathcal T_c\subset \mathcal T_E$. Tập mở khác rỗng $U$ của $\mathcal T_c$ là tập mở khác rỗng của $\mathcal T_E$ nên cắt $\mathbb Q$. Vậy $\mathbb Q$ đếm được và trù mật trong $(\mathbb R,\mathcal T_c)$.

**d)** Không tương đương.

Nếu $x_n\to x$ theo $\mathcal T_E$ thì theo $\mathcal T_c$: cho $U\in \mathcal T_c$ chứa $x$, vì $\mathcal T_c\subset \mathcal T_E$ nên $U\in \mathcal T_E$, do đó $x_n\in U$ khi $n$ đủ lớn.

Chiều ngược sai: $x_n=n$ và $x=0$. Cho $U\in \mathcal T_c$ chứa $0$. $\mathbb R-U$ compact nên nằm trong $[-M,M]$ với $M>0$ nào đó. Với $n>M$ thì $n\notin\mathbb R-U$, tức $n\in U$. Vậy $x_n\to0$ theo $\mathcal T_c$, nhưng dãy $n$ không bị chặn nên không hội tụ theo $\mathcal T_E$.`, "Ý a, b cũng ra ở đề kỳ 2 23–24, câu 3");

Vt("tapla", "de-k2-2425-c3", "Đề kỳ 2 24–25, câu 3", "de", "Họ tập lạ", "Trung bình", r`Với mỗi $n\in\mathbb Z_+$, đặt $A_n=\{n,n+1,n+2,\dots\}$. Xét họ $\mathcal T=\{\varnothing\}\cup\{A_n\mid n\in\mathbb Z_+\}$.

a) Chứng minh $(\mathbb Z_+,\mathcal T)$ là không gian topo.

b) $(\mathbb Z_+,\mathcal T)$ có phải là không gian $T_2$ không? Giải thích.

c) Nêu và chứng minh điều kiện cần và đủ để một tập hợp $A$ trù mật trong $(\mathbb Z_+,\mathcal T)$.`,
[r`Hợp của các $A_n$ là $A$ mấy? Giao của $A_n$ và $A_m$?`, r`c) $A\cap A_n\neq\varnothing$ với mọi $n$ nói gì về $A$?`],
[b(r`a) Bạn có chỉ ra $\mathbb Z_+$ thuộc họ (là $A_n$ với $n$ nhỏ nhất) và xét $\varnothing$ không?`, .25, "dn-1-1/0", "tb", "truonghop"),
 b(r`a) Hợp: bạn có dùng số **nhỏ nhất** của tập chỉ số, và nói vì sao nó tồn tại không?`, .5, "dn-1-1/1", "y", "khung"),
 b(r`a) Giao: bạn có viết $A_n\cap A_m=A_{\max\{n,m\}}$ không?`, .25, "dn-1-1/2", "y", "khung"),
 b(r`b) Bạn có nói hai tập mở khác rỗng luôn cắt nhau và kết luận với hai điểm cụ thể không?`, 1, "dn-t2/1", "y", "cuthe"),
 b(r`c) Bạn có nêu đúng điều kiện: $A$ **vô hạn** không?`, .25, "dn-tru-mat/0", "y", "khung"),
 b(r`c) Bạn có chứng minh cả hai chiều không?`, .75, "dn-tru-mat/0", "y", "truonghop")],
r`**a)** $\varnothing\in\mathcal T$. Gọi $n_0$ là số tự nhiên nhỏ nhất, $\mathbb Z_+=A_{n_0}\in\mathcal T$.

Hợp: cho một họ các tập thuộc $\mathcal T$, bỏ các tập rỗng (nếu tất cả rỗng thì hợp là $\varnothing$). Còn lại các $A_n$ với $n\in J\neq\varnothing$. Tập $J\subset\mathbb Z_+$ khác rỗng nên có phần tử nhỏ nhất $m$. Vì $A_n\subset A_m$ khi $n\ge m$ nên hợp bằng $A_m\in\mathcal T$.

Giao: $A_n\cap A_m=A_{\max\{n,m\}}\in\mathcal T$; nếu có tập rỗng thì giao rỗng.

**b)** Không. Hai tập mở khác rỗng bất kỳ $A_n,A_m$ có giao $A_{\max\{n,m\}}\neq\varnothing$. Vậy hai điểm phân biệt, chẳng hạn $1$ và $2$, không thể có hai tập mở rời nhau chứa chúng.

**c)** $A$ trù mật khi và chỉ khi $A$ vô hạn.

(⇒) $A$ trù mật thì $A\cap A_n\ne\varnothing$ với mọi $n$, tức với mọi $n$ có $a\in A$, $a\ge n$. Vậy $A$ không bị chặn trên nên vô hạn.

(⇐) $A$ vô hạn thì $A$ không bị chặn trên (tập con bị chặn của $\mathbb Z_+$ là hữu hạn). Với mọi $n$ có $a\in A$, $a\ge n$, tức $a\in A\cap A_n$. Mọi tập mở khác rỗng có dạng $A_n$ nên $A$ trù mật.`);

Vt("tapla", "de-k1-2526-c3", "Đề kỳ 1 25–26, câu 3", "de", "Họ tập lạ", "Trung bình", r`Cho $X$ là tập vô hạn và $a,b\in X$ ($a\neq b$). Cho $\mathcal T=\{\varnothing\}\cup\{A\subset X\mid a\in A\}$ và $\mathcal T'=\{\varnothing\}\cup\{A\subset X\mid a\in A\text{ hoặc }b\in A\}$.

a) Kiểm tra xem $\mathcal T$ và $\mathcal T'$ có phải là các topo hay không.

b) Xác định xem không gian topo $(X,\mathcal T)$ có khả li, $T_2$ hay không. Tìm điều kiện cần và đủ để một tập hợp là trù mật trong $(X,\mathcal T)$.

c) Cho $B=\{a,b\}$, $C=\{b\}$. Tìm $\overline B,\operatorname{Int} B,\operatorname{Bd}B,\overline C,\operatorname{Int} C,\operatorname{Bd}C$ (trong $(X,\mathcal T)$).`,
[r`a) Với $\mathcal T'$, thử giao hai tập: một tập chứa $a$, một tập chứa $b$.`, r`c) Các tập đóng của $\mathcal T$ có dạng gì?`],
[b(r`a) $\mathcal T$ là topo: bạn có kiểm tra đủ ba điều kiện, có xét tập rỗng không?`, .5, "dn-1-1/0", "y", "truonghop"),
 b(r`a) $\mathcal T'$ không là topo: bạn có đưa ra hai tập **cụ thể** có giao không thuộc $\mathcal T'$ không?`, .5, "dn-1-1/2", "y", "cuthe"),
 b(r`b) Khả li: bạn có chỉ ra tập đếm được trù mật cụ thể $\{a\}$ không?`, .25, "dn-tru-mat/1", "y", "cuthe"),
 b(r`b) Không $T_2$: bạn có nói hai tập mở khác rỗng luôn cùng chứa $a$ không?`, .25, "dn-t2/1", "y", "khung"),
 b(r`b) Trù mật ⇔ $a\in A$: bạn có chứng minh cả hai chiều không?`, .5, "dn-tru-mat/2", "y", "truonghop"),
 b(r`c) Bạn có xác định đúng dạng tập đóng (là $X$ hoặc không chứa $a$) rồi suy ra $\overline B=X$, $\overline C=\{b\}$ không?`, .5, "dl-1-4/1", "y", "khung"),
 b(r`c) Bạn có đúng $\operatorname{Int} B=B$, $\operatorname{Bd}B=X-B$, $\operatorname{Int} C=\varnothing$, $\operatorname{Bd}C=\{b\}$ không?`, .5, "dl-1-4/2", "y", "khung")],
r`**a)** $\mathcal T$ là topo: $\varnothing\in\mathcal T$, $a\in X$ nên $X\in\mathcal T$. Hợp một họ tập thuộc $\mathcal T$: nếu tất cả rỗng thì hợp rỗng, nếu không thì hợp chứa $a$. Giao hai tập: nếu có tập rỗng thì giao rỗng, nếu không thì giao chứa $a$.

$\mathcal T'$ không là topo: vì $X$ vô hạn nên có $c\in X-\{a,b\}$. $\{a,c\}\in\mathcal T'$, $\{b,c\}\in\mathcal T'$ nhưng $\{a,c\}\cap\{b,c\}=\{c\}$ khác rỗng, không chứa $a$ cũng không chứa $b$, nên không thuộc $\mathcal T'$.

**b)** Trù mật: $A$ trù mật khi và chỉ khi $a\in A$. (⇒) $\{a\}$ mở khác rỗng nên cắt $A$, do đó $a\in A$. (⇐) Mọi tập mở khác rỗng chứa $a\in A$ nên cắt $A$.

Khả li: có, vì $\{a\}$ hữu hạn và trù mật.

$T_2$: không. Hai tập mở $U\ni a$, $V\ni b$ bất kỳ đều khác rỗng nên cùng chứa $a$, do đó $U\cap V\ne\varnothing$.

**c)** Tập đóng là phần bù của tập mở: $X$ và mọi tập **không** chứa $a$.

$B=\{a,b\}$: tập đóng chứa $B$ phải chứa $a$ nên chỉ có $X$, vậy $\overline B=X$. $B$ chứa $a$ nên mở, $\operatorname{Int} B=B$. $\operatorname{Bd}B=\overline B-\operatorname{Int} B=X-\{a,b\}$.

$C=\{b\}$: không chứa $a$ nên đóng, $\overline C=\{b\}$. Tập mở nằm trong $C$ chỉ có $\varnothing$, nên $\operatorname{Int} C=\varnothing$. $\operatorname{Bd}C=\{b\}$.`);

Vt("tapla", "de-k3-2526-c3", "Đề kỳ 3 25–26, câu 3", "de", "Họ tập lạ", "Trung bình", r`Cho tập hợp $A=\{a,b,c\}$.

a) Tìm một topo $\mathcal T$ trên $A$ sao cho $\mathcal T$ chỉ có 4 phần tử (phải chứng minh $\mathcal T$ là topo).

b) Có tất cả bao nhiêu topo có 4 phần tử trên $A$ (chỉ cần liệt kê, không cần chứng minh)?`,
[r`b) $\mathcal T=\{\varnothing,A,P,Q\}$. Hoặc một tập nằm trong tập kia, hoặc $P,Q$ là phần bù của nhau. Vì sao?`],
[b(r`a) Bạn có cho một họ cụ thể và kiểm tra hợp, giao của **từng cặp** không?`, .5, "dn-1-1/1", "y", "truonghop"),
 b(r`b) Bạn có đủ 6 topo dạng lồng nhau không?`, .25, "dn-1-1/2", "y", "truonghop"),
 b(r`b) Bạn có đủ 3 topo dạng phần bù và ra tổng 9 không?`, .25, "dn-1-1/2", "y", "truonghop")],
r`**a)** Lấy $\mathcal T=\{\varnothing,A,\{a\},\{a,b\}\}$. Có $\varnothing,A\in\mathcal T$. Bốn tập này lồng nhau $\varnothing\subset\{a\}\subset\{a,b\}\subset A$ nên hợp của một họ khác rỗng là tập lớn nhất trong họ (hợp của họ rỗng là $\varnothing$), giao hai tập là tập nhỏ hơn, đều thuộc $\mathcal T$. Vậy $\mathcal T$ là topo.

**b)** Viết $\mathcal T=\{\varnothing,A,P,Q\}$ với $P\ne Q$ là hai tập con thực sự, khác rỗng. $P\cap Q$ và $P\cup Q$ phải thuộc $\mathcal T$, nên hoặc $P\subset Q$ (hay ngược lại), hoặc $P\cap Q=\varnothing$ và $P\cup Q=A$.

Lồng nhau, một phần tử nằm trong hai phần tử, có 6: $\{a\}\subset\{a,b\}$; $\{a\}\subset\{a,c\}$; $\{b\}\subset\{a,b\}$; $\{b\}\subset\{b,c\}$; $\{c\}\subset\{a,c\}$; $\{c\}\subset\{b,c\}$.

Phần bù của nhau, có 3: $\{a\},\{b,c\}$; $\{b\},\{a,c\}$; $\{c\},\{a,b\}$.

Tổng cộng **9** topo.`);

Vt("tapla", "bt-bu-dem-duoc", "Biến thể: cùng dãy hội tụ, khác topo", "bienthe", "Có phải… không?", "Khó", r`Trên $\mathbb R$ cho $\mathcal T$ gồm $\varnothing$ và các tập có phần bù đếm được, và $\mathcal T'$ là topo rời rạc.

a) Chứng minh $x_n\to x$ theo $\mathcal T$ khi và chỉ khi có $n_0$ để $x_n=x$ với mọi $n\ge n_0$. Suy ra $\mathcal T$ và $\mathcal T'$ có cùng các dãy hội tụ, cùng giới hạn.

b) Chứng minh $\mathcal T\ne\mathcal T'$.

c) Đề kỳ 1 20–21, bài 4 yêu cầu chứng minh hai metric có cùng dãy hội tụ thì tương đương. Vì sao điều đó không mâu thuẫn với b)?`,
[r`a) Bỏ đi các $x_n\neq x$ thì còn lại tập gì?`, r`c) Metric cho thêm tính chất nào mà $\mathcal T$ không có?`],
[b(r`a) Bạn có xét $U=\mathbb R-\{x_n\mid x_n\neq x\}$ và nói vì sao $U$ mở, chứa $x$ không?`, .75, "cau-81/2", "y", "khung"),
 b(r`a) Bạn có chứng minh chiều ngược (dãy dừng thì hội tụ) và tiêu chuẩn cho $\mathcal T'$ không?`, .5, "cau-81/2", "y", "truonghop"),
 b(r`b) Bạn có chỉ ra một tập cụ thể thuộc $\mathcal T'$ mà không thuộc $\mathcal T$ không?`, .25, "dn-so-sanh/0", "y", "cuthe"),
 b(r`c) Bạn có nói metric cho DD1, nên tiêu chuẩn dãy quyết định topo, còn $\mathcal T$ không DD1 không?`, .5, "dn-dd1/2", "y", "giathiet")],
r`**a)** (⇐) Nếu $x_n=x$ với $n\ge n_0$ thì mọi tập mở chứa $x$ chứa $x_n$ khi $n\ge n_0$; điều này đúng với mọi topo.

(⇒) Cho $x_n\to x$ theo $\mathcal T$. Tập $E=\{x_n\mid x_n\ne x\}$ đếm được nên $U=\mathbb R-E\in\mathcal T$, và $x\in U$. Vậy có $n_0$ để $x_n\in U$ với mọi $n\ge n_0$. Mà $x_n\in U$ nghĩa là $x_n\notin E$, tức $x_n=x$.

Theo $\mathcal T'$: $x_n\to x$ thì với tập mở $\{x\}$ có $n_0$ để $x_n=x$ khi $n\ge n_0$. Vậy hai topo có cùng dãy hội tụ, cùng giới hạn.

**b)** $\{0\}\in\mathcal T'$ nhưng $\mathbb R-\{0\}$ không đếm được nên $\{0\}\notin\mathcal T$.

**c)** Chứng minh của bài 4 dùng: ánh xạ đồng nhất giữ giới hạn dãy thì liên tục. Điều này đúng khi không gian nguồn là DD1, và không gian metric luôn DD1. Ở đây $(\mathbb R,\mathcal T)$ không DD1, nên $\mathcal T$ không sinh bởi metric nào, và định lí không áp dụng được. Không có mâu thuẫn.`);

Vt("tapla", "bt-tia-phai", "Biến thể: topo các tia", "bienthe", "Họ tập lạ", "Trung bình", r`Trên $\mathbb R$ cho $\mathcal T=\{\varnothing,\mathbb R\}\cup\{(a,+\infty)\mid a\in\mathbb R\}$.

a) Chứng minh $\mathcal T$ là topo.

b) $(\mathbb R,\mathcal T)$ có $T_2$ không? Có compact không?

c) Tìm điều kiện cần và đủ để $A\subset\mathbb R$ trù mật. Tìm $\overline{\{0\}}$.`,
[r`a) Hợp các tia: xét inf của các đầu mút, có thể là $-\infty$.`, r`c) Các tập đóng có dạng gì?`],
[b(r`a) Hợp: bạn có xét $m=\inf a_i$ và cả trường hợp $m=-\infty$ không?`, .75, "dn-1-1/1", "y", "truonghop"),
 b(r`a) Giao: $(a,\infty)\cap(b,\infty)=(\max\{a,b\},\infty)$, và các tập $\varnothing,\mathbb R$?`, .25, "dn-1-1/2", "y", "truonghop"),
 b(r`b) Không $T_2$: hai tập mở khác rỗng luôn cắt nhau?`, .25, "dn-t2/1", "y", "khung"),
 b(r`b) Không compact: bạn có đưa ra phủ cụ thể không có phủ con hữu hạn không?`, .5, "dn-compact/1", "y", "cuthe"),
 b(r`c) Trù mật ⇔ $A$ không bị chặn trên: đủ hai chiều?`, .5, "dn-tru-mat/0", "y", "truonghop"),
 b(r`c) $\overline{\{0\}}=(-\infty,0]$ nhờ dạng của tập đóng?`, .25, "dl-1-4/1", "y", "khung")],
r`**a)** $\varnothing,\mathbb R\in\mathcal T$. Hợp: bỏ các tập rỗng (không còn tập nào thì hợp là $\varnothing$); nếu có $\mathbb R$ thì hợp là $\mathbb R$. Còn lại $\bigcup_i(a_i,\infty)$: đặt $m=\inf a_i$. Nếu $m=-\infty$ thì hợp là $\mathbb R$; nếu $m\in\mathbb R$ thì hợp là $(m,\infty)$, vì $x>m$ khi và chỉ khi có $a_i<x$. Giao: $(a,\infty)\cap(b,\infty)=(\max\{a,b\},\infty)$; giao với $\varnothing$ hay $\mathbb R$ hiển nhiên.

**b)** Không $T_2$: hai tập mở khác rỗng bất kỳ có giao chứa một tia nên khác rỗng.

Không compact: $\{(-n,\infty)\}_{n\ge1}$ phủ $\mathbb R$. Hữu hạn tập trong đó có hợp là $(-N,\infty)\not\ni-N$.

**c)** $A$ trù mật khi và chỉ khi $A$ cắt mọi $(a,\infty)$ (trường hợp tập mở là $\mathbb R$ khi đó tự đúng), tức với mọi $a$ có $x\in A$, $x>a$: $A$ không bị chặn trên. Điều kiện này là cần và đủ.

Tập đóng: $\mathbb R,\varnothing$ và $(-\infty,a]$. Tập đóng nhỏ nhất chứa $0$ là $(-\infty,0]$. Vậy $\overline{\{0\}}=(-\infty,0]$.`);

/* ===== METRIC ===== */
Vt("metric", "de-k1-1920-b5", "Đề kỳ 1 19–20, bài 5", "de", "Khoảng cách đến tập", "Trung bình", r`Cho không gian metric $(X,d)$ và $\varnothing\neq A\subset X$. Với mỗi $x\in X$, đặt $d(x,A)=\inf_{a\in A}d(x,a)$.

a) Chứng minh nếu dãy $(x_n)\subset X$ hội tụ về $x_0\in X$ thì $\lim d(x_n,A)=d(x_0,A)$.

b) Chứng minh $\overline A=\{x\in X\mid d(x,A)=0\}$.

c) Giả sử $A$ compact trong $X$ và $x\in X$. Chứng minh có $a_0\in A$ sao cho $d(x,A)=d(x,a_0)$.`,
[r`a) Chứng minh $|d(x,A)-d(y,A)|\le d(x,y)$ trước.`, r`c) Chọn dãy $a_n\in A$ có khoảng cách tiến về inf.`],
[b(r`a) Bạn có xuất phát từ **mọi** $a\in A$ rồi mới lấy inf (không dùng điểm đạt inf) không?`, .5, "cau-27/0", "y", "khangdinh"),
 b(r`a) Bạn có đổi vai để được giá trị tuyệt đối rồi kết luận không?`, .5, "cau-27/1", "y", "khung"),
 b(r`b) Bạn có chứng minh đủ hai chiều qua "mọi $r>0$ có $a\in A$ với $d(x,a)<r$" không?`, 1, "cau-27/2", "y", "truonghop"),
 b(r`c) Bạn có chọn dãy $a_n$ với $d(x,a_n)\to d(x,A)$ không?`, .5, "cau-27/0", "y", "khung"),
 b(r`c) Bạn có rút dãy con hội tụ về $a_0\in A$ nhờ compact, rồi dùng tính liên tục của khoảng cách không?`, .5, "dn-8-5/1", "y", "giathiet")],
r`**a)** Cho $x,y\in X$. Với mọi $a\in A$: $d(x,A)\le d(x,a)\le d(x,y)+d(y,a)$. Lấy inf theo $a$: $d(x,A)\le d(x,y)+d(y,A)$. Đổi vai $x,y$ được $|d(x,A)-d(y,A)|\le d(x,y)$. Do đó $|d(x_n,A)-d(x_0,A)|\le d(x_n,x_0)\to0$.

**b)** $d(x,A)=0$ khi và chỉ khi với mọi $r>0$ có $a\in A$ với $d(x,a)<r$ (định nghĩa inf, và $d\ge0$), tức $B(x,r)\cap A\neq\varnothing$ với mọi $r>0$, tức $x\in\overline A$.

**c)** Theo định nghĩa inf, với mỗi $n$ có $a_n\in A$ sao cho $d(x,A)\le d(x,a_n)<d(x,A)+\frac1n$. Vậy $d(x,a_n)\to d(x,A)$. Vì $A$ compact nên có dãy con $a_{n_k}\to a_0\in A$. Khi đó $d(x,a_{n_k})\to d(x,a_0)$, vì $|d(x,a_{n_k})-d(x,a_0)|\le d(a_{n_k},a_0)$. Giới hạn duy nhất nên $d(x,a_0)=d(x,A)$.`, "Bản in ý b ghi “x ∈ A”, ở đây sửa thành x ∈ X; đề gốc không nói A khác rỗng, ở đây ghi rõ thêm");

Vt("metric", "de-k1-2021-b4", "Đề kỳ 1 20–21, bài 4", "de", "Metric tương đương", "Trung bình", r`Cho $d_1$ và $d_2$ là hai metric trên $X$. Giả sử rằng mọi dãy hội tụ về $x$ trong $(X,d_1)$ cũng hội tụ về $x$ trong $(X,d_2)$ và ngược lại. Chứng minh $d_1$ và $d_2$ tương đương theo nghĩa topo.`,
[r`Viết ra định nghĩa tương đương theo nghĩa topo: ánh xạ nào phải liên tục?`],
[b(r`Bạn có nêu định nghĩa: ánh xạ đồng nhất liên tục theo cả hai chiều không?`, .25, "dl-6-3/0", "y", "khung"),
 b(r`Bạn có dùng tiêu chuẩn dãy và nói nó áp dụng được vì đây là không gian **metric** không?`, .5, "dl-6-1/1", "y", "giathiet"),
 b(r`Bạn có làm cả chiều $d_2\to d_1$ không?`, .25, "dl-6-3/1", "tb", "truonghop")],
r`Cần chứng minh $I:(X,d_1)\to(X,d_2)$, $I(x)=x$, và $I^{-1}:(X,d_2)\to(X,d_1)$ đều liên tục.

Cho $x\in X$ và dãy $(x_n)$ với $x_n\to x$ trong $(X,d_1)$. Theo giả thiết $x_n\to x$ trong $(X,d_2)$, tức $I(x_n)\to I(x)$. Vì $(X,d_1)$, $(X,d_2)$ là không gian metric nên theo tiêu chuẩn dãy (ĐL 6.1), $I$ liên tục tại $x$. Do $x$ tùy ý, $I$ liên tục trên $X$.

Đổi vai $d_1$ và $d_2$, dùng phần "ngược lại" của giả thiết, được $I^{-1}$ liên tục. Vậy $d_1$ và $d_2$ tương đương theo nghĩa topo.`);

Vt("metric", "de-k1-2122-c1", "Đề kỳ 1 21–22, câu 1", "de", "Metric mới", "Dễ", r`Cho $(X,d)$ là không gian metric. Đặt $\rho(x,y)=\sqrt{d(x,y)}$ với mọi $x,y\in X$.

(1) Chứng minh $\rho$ là metric trên $X$.

(2) Chứng minh hai metric $d$ và $\rho$ tương đương.`,
[r`$\sqrt{a+b}\le\sqrt a+\sqrt b$ với $a,b\ge0$.`],
[b(r`(1) Bạn có kiểm tra $\rho(x,y)=0\iff x=y$, đối xứng, không âm không?`, .5, "dn-metric/0", "tb", "truonghop"),
 b(r`(1) Bạn có **chứng minh** $\sqrt{a+b}\le\sqrt a+\sqrt b$ và nói căn là hàm tăng không?`, .5, "cau-7/1", "y", "khangdinh"),
 b(r`(2) Bạn có chỉ ra $d(x_n,x)\to0\iff\rho(x_n,x)\to0$ không?`, .5, "cau-7/2", "y", "khung"),
 b(r`(2) Bạn có kết luận ánh xạ đồng nhất liên tục **cả hai chiều** không?`, .5, "dl-6-3/0", "y", "truonghop")],
r`**(1)** $\rho\ge0$; $\rho(x,y)=0\iff d(x,y)=0\iff x=y$; $\rho$ đối xứng vì $d$ đối xứng.

Với $a,b\ge0$: $(\sqrt a+\sqrt b)^2=a+b+2\sqrt{ab}\ge a+b$ nên $\sqrt{a+b}\le\sqrt a+\sqrt b$. Vì hàm căn tăng: $\rho(x,z)=\sqrt{d(x,z)}\le\sqrt{d(x,y)+d(y,z)}\le\sqrt{d(x,y)}+\sqrt{d(y,z)}=\rho(x,y)+\rho(y,z)$.

**(2)** Với mọi dãy $(x_n)$ và mọi $x$: $d(x_n,x)\to0\iff\sqrt{d(x_n,x)}\to0$, vì $\sqrt{\cdot}$ và bình phương đều liên tục tại 0 và bằng 0 tại 0. Vậy $x_n\to x$ theo $d$ khi và chỉ khi $x_n\to x$ theo $\rho$.

Theo tiêu chuẩn dãy trong không gian metric, ánh xạ đồng nhất $(X,d)\to(X,\rho)$ và $(X,\rho)\to(X,d)$ đều liên tục. Do đó $d$ và $\rho$ tương đương.`);

Vt("metric", "de-k2-2324-c1a", "Đề kỳ 2 23–24, câu 1a", "de", "Metric mới", "Trung bình", r`Xét ánh xạ $d_1:\mathbb R\times\mathbb R\to\mathbb R^+$ cho bởi $d_1(x,y)=\min\{|x-y|,1\}$. Chứng minh $d_1$ là một metric trên $\mathbb R$. Chứng minh $\mathbb R$ bị chặn với metric $d_1$ nhưng không compact với metric $d_1$.`,
[r`Không compact: tìm một dãy có các khoảng cách đôi một không nhỏ đi.`],
[b(r`Bạn có chia trường hợp khi chứng minh bất đẳng thức tam giác không?`, .75, "cau-7/0", "y", "truonghop"),
 b(r`Bạn có kiểm tra ba điều kiện còn lại không?`, .25, "dn-metric/0", "tb", "truonghop"),
 b(r`Bạn có nói $d_1\le1$ nên $\mathbb R$ bị chặn không?`, .25, "dl-8-8/2", "y", "khung"),
 b(r`Bạn có lấy $x_n=n$ và chỉ ra $d_1(x_n,x_m)=1$ khi $n\neq m$ không?`, .25, "dl-8-8/2", "y", "cuthe"),
 b(r`Bạn có nói **mọi dãy con** đều không hội tụ (vì không Cauchy) không?`, .5, "dn-8-5/0", "y", "luongtu")],
r`**Metric.** $d_1\ge0$; $d_1(x,y)=0\iff|x-y|=0\iff x=y$; đối xứng hiển nhiên. Tam giác: cho $x,y,z$. Nếu $|x-y|\ge1$ hoặc $|y-z|\ge1$ thì $d_1(x,y)+d_1(y,z)\ge1\ge d_1(x,z)$. Nếu cả hai nhỏ hơn 1 thì $d_1(x,y)+d_1(y,z)=|x-y|+|y-z|\ge|x-z|\ge d_1(x,z)$.

**Bị chặn.** $d_1(x,y)\le1$ với mọi $x,y\in\mathbb R$.

**Không compact.** Xét $x_n=n$. Với $n\ne m$: $|n-m|\ge1$ nên $d_1(x_n,x_m)=1$. Do đó mọi dãy con của $(x_n)$ đều không là dãy Cauchy, nên không hội tụ. Vậy $(x_n)$ không có dãy con hội tụ và $(\mathbb R,d_1)$ không compact.`);

Vt("metric", "de-k1-2526-c1", "Đề kỳ 1 25–26, câu 1a, 1b", "de", "Metric mới", "Trung bình", r`a) Trên $X=\mathbb R-\mathbb Q$, với metric $d(x,y)=|x-y|$. Chứng minh $(X,d)$ là không gian khả li.

b) Trên một không gian metric $(X,d)$. Chứng minh $d_1(x,y)=\min\{1,d(x,y)\}$ là một metric, và $(X,d)$ đầy đủ khi và chỉ khi $(X,d_1)$ đầy đủ.`,
[r`a) Tập đếm được phải nằm **trong** $X$, nên không dùng $\mathbb Q$ được. Tịnh tiến $\mathbb Q$ thì sao?`, r`b) So sánh dãy Cauchy của hai metric khi $\varepsilon<1$.`],
[b(r`a) Bạn có đưa ra tập đếm được gồm toàn số **vô tỉ**, như $\{q+\sqrt2\mid q\in\mathbb Q\}$ không?`, .5, "dn-tru-mat/1", "y", "cuthe"),
 b(r`a) Bạn có chứng minh tập đó trù mật trong $X$ không?`, .5, "dn-tru-mat/0", "y", "khangdinh"),
 b(r`b) Bạn có chứng minh $d_1$ là metric (tam giác chia trường hợp) không?`, .75, "cau-7/0", "y", "truonghop"),
 b(r`b) Bạn có chỉ ra với $0<\varepsilon<1$ thì $d<\varepsilon\iff d_1<\varepsilon$, nên cùng dãy Cauchy **và** cùng dãy hội tụ không?`, .75, "cau-7/2", "y", "khung")],
r`**a)** Đặt $D=\{q+\sqrt2\mid q\in\mathbb Q\}$. $D$ đếm được, và mỗi $q+\sqrt2$ là số vô tỉ nên $D\subset X$. Cho $x\in X$ và $r>0$. Trong khoảng $(x-\sqrt2-r,\,x-\sqrt2+r)$ có $q\in\mathbb Q$, khi đó $|q+\sqrt2-x|<r$. Vậy mọi quả cầu của $X$ đều cắt $D$, tức $D$ trù mật. Do đó $(X,d)$ khả li.

**b)** $d_1\ge0$, $d_1(x,y)=0\iff d(x,y)=0\iff x=y$, đối xứng. Tam giác: nếu $d(x,y)\ge1$ hoặc $d(y,z)\ge1$ thì $d_1(x,y)+d_1(y,z)\ge1\ge d_1(x,z)$; nếu không thì $d_1(x,y)+d_1(y,z)=d(x,y)+d(y,z)\ge d(x,z)\ge d_1(x,z)$.

Với $0<\varepsilon<1$: $d_1(x,y)<\varepsilon\iff d(x,y)<\varepsilon$. Trong các định nghĩa dãy Cauchy và dãy hội tụ chỉ cần xét $\varepsilon<1$, nên hai metric có cùng các dãy Cauchy, và $x_n\to x$ theo $d$ khi và chỉ khi theo $d_1$.

Nếu $(X,d)$ đầy đủ: dãy Cauchy theo $d_1$ cũng Cauchy theo $d$, nên hội tụ theo $d$, do đó hội tụ theo $d_1$. Chiều ngược tương tự.`);

Vt("metric", "bt-arctan", "Biến thể: metric arctan (Câu 45)", "bienthe", "Metric mới", "Trung bình", r`Trên $\mathbb R$ đặt $\rho(x,y)=|\arctan x-\arctan y|$. Chứng minh:

(1) $\rho$ là một metric tương đương (theo nghĩa topo) với metric thông thường.

(2) $(\mathbb R,\rho)$ không đầy đủ.`,
[r`$\arctan$ là song ánh từ $\mathbb R$ lên $(-\frac\pi2,\frac\pi2)$, liên tục, có hàm ngược liên tục.`, r`(2) Dãy nào có $\arctan x_n$ hội tụ mà $x_n$ thì không?`],
[b(r`(1) Bạn có dùng $\arctan$ **đơn ánh** để có $\rho(x,y)=0\Rightarrow x=y$ không?`, .5, "dn-metric/0", "y", "giathiet"),
 b(r`(1) Bạn có dùng tính liên tục của $\arctan$ và của $\tan$ cho **hai** chiều hội tụ không?`, .5, "dl-6-3/1", "y", "truonghop"),
 b(r`(2) Bạn có chọn $x_n=n$ và chứng minh nó Cauchy theo $\rho$ không?`, .5, "dn-7-3/1", "y", "cuthe"),
 b(r`(2) Bạn có loại **mọi** giới hạn $x\in\mathbb R$ không?`, .5, "dn-7-3/1", "y", "gioihan")],
r`**(1)** $\rho\ge0$, đối xứng, tam giác suy từ tam giác của $|\cdot|$ trong $\mathbb R$. $\rho(x,y)=0\iff\arctan x=\arctan y\iff x=y$ vì $\arctan$ đơn ánh.

Nếu $x_n\to x$ theo metric thường thì $\arctan x_n\to\arctan x$ do $\arctan$ liên tục, tức $\rho(x_n,x)\to0$. Ngược lại nếu $\arctan x_n\to\arctan x\in(-\frac\pi2,\frac\pi2)$ thì, vì $\tan$ liên tục trên $(-\frac\pi2,\frac\pi2)$, $x_n=\tan(\arctan x_n)\to x$. Hai metric có cùng dãy hội tụ và giới hạn nên tương đương.

**(2)** Xét $x_n=n$. $\arctan n\to\frac\pi2$ nên $(\arctan n)$ là dãy Cauchy trong $\mathbb R$, do đó $(x_n)$ Cauchy theo $\rho$. Giả sử $\rho(x_n,x)\to0$ với $x\in\mathbb R$. Theo (1), $x_n=n\to x$ theo metric thường, vô lí vì $(n)$ không bị chặn. Vậy $(x_n)$ không hội tụ và $(\mathbb R,\rho)$ không đầy đủ.`);
