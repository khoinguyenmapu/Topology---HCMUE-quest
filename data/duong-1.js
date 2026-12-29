// ĐƯỜNG ĐI: dãy hàm trên C[a,b] và đầy đủ; họ tập lạ, trù mật, khả li.
// Cách viết gọn:  Tr(câu hỏi, bước đúng, ý ngắn để nhớ, ...các phương án sai)
//   X(phương án sai, vì sao sai, "id phản ví dụ")   L(...) giống X nhưng là "đúng mà chưa giúp ở bước này"
//   B(câu hỏi bỏ giả thiết, trả lời, "id phản ví dụ")
const Tr = (hoi, dung, nhan, ...sai) => ({ hoi, dung, nhan, sai });
const X = (t, vi, pv) => ({ t, vi, pv }), L = (t, vi, pv) => ({ t, vi, pv, kieu: "lech" }), B = (hoi, dap, pv) => ({ hoi, dap, pv });
// Ba loại nữa, vì một ý chưa dùng được không có nghĩa là sai:
//   Kh(...) hướng khác, đúng, được đi tiếp   Th(...) đúng nhưng thiếu lí do   Vg(...) lập luận vòng tròn
const Kh = (t, vi, pv) => ({ t, vi, pv, kieu: "khac" }), Th = (t, vi, pv) => ({ t, vi, pv, kieu: "thieu" }), Vg = (t, vi, pv) => ({ t, vi, pv, kieu: "vong" });
const Dg = (cum, id, loai, ten, so, trang, phat, tram, bo) => TQ.duong.push({ cum, id, loai, ten, so, trang, phat, tram, bo, duyet: true });

/* ===== DÃY HÀM TRÊN C[a,b], CAUCHY, ĐẦY ĐỦ ===== */
Dg("ham", "dn-7-1", "Định nghĩa", "Dãy Cauchy", "ĐN 7.1", "39", r`Dãy $(x_n)$ trong không gian metric $(X,d)$ là dãy Cauchy khi nào?`, [
  Tr("Điều kiện là gì?", r`$\forall\varepsilon>0,\ \exists n_0,\ \forall n,m\ge n_0:\ d(x_n,x_m)<\varepsilon$.`, r`$\forall\varepsilon\,\exists n_0\,\forall n,m\ge n_0$: $d(x_n,x_m)<\varepsilon$`,
    X(r`$d(x_n,x_{n+1})\to0$.`, r`Chỉ so hai số hạng liên tiếp là chưa đủ. Với $x_n=\ln n$ trong $\mathbb R$: $x_{n+1}-x_n\to0$ nhưng $x_n\to\infty$.`, "ln-n"),
    X(r`$\forall\varepsilon>0,\ \forall n,\ \exists m\ge n:\ d(x_n,x_m)<\varepsilon$.`, r`Dãy nào cũng thỏa: chỉ cần lấy $m=n$.`)),
  Tr("Quan hệ với dãy hội tụ?", r`Hội tụ thì Cauchy: $d(x_n,x_m)\le d(x_n,x)+d(x,x_m)$. Chiều ngược nói chung sai.`, r`Hội tụ ⇒ Cauchy, chiều ngược cần đầy đủ`,
    X(r`Cauchy thì hội tụ trong mọi không gian metric.`, r`$x_n=1/n$ là dãy Cauchy trong $(0,1]$ nhưng không có giới hạn trong $(0,1]$.`, "nua-khoang"))
], [B(r`Dãy Cauchy có bị chặn không?`, r`Có. Lấy $\varepsilon=1$: mọi $x_n$ với $n\ge n_0$ nằm trong $B(x_{n_0},1)$, còn lại hữu hạn điểm.`)]);

Dg("ham", "md-7-2", "Mệnh đề", "Cauchy có dãy con hội tụ", "MĐ 7.2", "39", r`$(x_n)$ là dãy Cauchy và có dãy con $x_{n_k}\to x$. Khi đó $x_n\to x$.`, [
  Tr("Cho ε > 0. Dùng tính Cauchy thế nào?", r`Chọn $N$ sao cho $d(x_n,x_m)<\varepsilon/2$ với mọi $n,m\ge N$.`, r`Cauchy: $N$ ứng với $\varepsilon/2$`,
    X(r`Dãy con hội tụ về $x$ nên cả dãy hội tụ về $x$, xong.`, r`Sai nếu không dùng tính Cauchy: $x_n=(-1)^n$ có dãy con hội tụ về 1 mà không hội tụ.`)),
  Tr("Chọn k thế nào?", r`Chọn $k$ sao cho **cả hai**: $n_k\ge N$ và $d(x_{n_k},x)<\varepsilon/2$.`, r`$k$ với $n_k\ge N$ và $d(x_{n_k},x)<\varepsilon/2$`,
    X(r`Chọn $k$ sao cho $d(x_{n_k},x)<\varepsilon/2$ là đủ.`, r`Thiếu $n_k\ge N$ thì không so được $x_n$ với $x_{n_k}$ bằng tính Cauchy.`)),
  Tr("Kết luận?", r`Với mọi $n\ge N$: $d(x_n,x)\le d(x_n,x_{n_k})+d(x_{n_k},x)<\varepsilon$.`, r`Tam giác qua $x_{n_k}$, với mọi $n\ge N$`,
    X(r`$d(x_{n_k},x)<\varepsilon$ nên $x_n\to x$.`, r`Mới nói về dãy con. Phải ước lượng $d(x_n,x)$ với **mọi** $n\ge N$.`))
], [B(r`Hệ quả hay dùng?`, r`Không gian metric compact thì đầy đủ: dãy Cauchy có dãy con hội tụ (compact), nên cả dãy hội tụ.`)]);

Dg("ham", "dn-7-3", "Định nghĩa", "Không gian đầy đủ", "ĐN 7.3", "40", r`Không gian metric $X$ đầy đủ khi nào? Muốn chứng minh không đầy đủ thì làm gì?`, [
  Tr("Định nghĩa?", r`**Mọi** dãy Cauchy trong $X$ đều hội tụ về một điểm **của $X$**.`, r`Mọi dãy Cauchy hội tụ trong $X$`,
    L(r`Mọi dãy hội tụ trong $X$ đều là dãy Cauchy.`, r`Câu này đúng trong mọi không gian metric, nên không phân biệt được không gian nào đầy đủ.`)),
  Tr("Chứng minh X không đầy đủ?", r`Chỉ ra một dãy **Cauchy** mà không có giới hạn nào trong $X$.`, r`Một dãy Cauchy, loại mọi giới hạn trong $X$`,
    X(r`Chỉ ra một dãy không hội tụ trong $X$.`, r`Chưa đủ: $x_n=n$ không hội tụ trong $\mathbb R$ mà $\mathbb R$ vẫn đầy đủ. Phải là dãy Cauchy.`),
    X(r`Chỉ ra dãy Cauchy không hội tụ về một điểm $x_0$ nào đó.`, r`Mới loại được $x_0$. Phải loại **mọi** điểm của $X$.`))
], [B(r`Hai metric cùng topo thì cùng đầy đủ?`, r`Sai: trên $\mathbb R$, $|x-y|$ đầy đủ còn $|\arctan x-\arctan y|$ thì không, dù cùng các tập mở.`, "arctan")]);

Dg("ham", "cau-8", "Bài tập", "Hội tụ đều kéo theo hội tụ tích phân", "Câu 8", "23", r`Trên $C[a,b]$, $a<b$: $d(x,y)=\max|x(t)-y(t)|$, $\rho(x,y)=\int_a^b|x(t)-y(t)|dt$. Nếu $x_n\to z$ theo $d$ thì $x_n\to z$ theo $\rho$.`, [
  Tr("So sánh hai metric thế nào?", r`$|x(t)-y(t)|\le d(x,y)$ với mọi $t$, lấy tích phân: $\rho(x,y)\le(b-a)\,d(x,y)$.`, r`$\rho\le(b-a)d$`,
    X(r`$d(x,y)\le\rho(x,y)$.`, r`Ngược chiều. Hàm có đỉnh cao mà hẹp thì $d$ lớn, $\rho$ nhỏ.`, "tam-giac")),
  Tr(r`Nếu metric có trọng số, như $\max e^{-t^2}|x(t)-y(t)|$ trên $[0,1]$?`, r`Chặn trọng số: $e^{-t^2}\ge e^{-1}$ nên $|x(t)-y(t)|\le e\cdot d(x,y)$, rồi lấy tích phân.`, r`Chặn dưới trọng số của $d$, chặn trên trọng số của $\rho$`,
    L(r`Tính đúng giá trị của hai metric.`, r`Không cần. Chỉ cần một hằng số $\alpha$ với $\rho\le\alpha d$.`)),
  Tr("Kết luận?", r`$0\le\rho(x_n,z)\le(b-a)d(x_n,z)\to0$.`, r`Kẹp: $\rho(x_n,z)\to0$`,
    X(r`$\rho$ và $d$ so sánh được nên hai kiểu hội tụ như nhau.`, r`Mới có một chiều $\rho\le\alpha d$. Chiều kia sai trên $C[a,b]$.`, "tam-giac"))
], [B(r`Chiều ngược lại?`, r`Sai: dãy tam giác $x_n(t)=\max\{1-nt,0\}$ trên $[0,1]$ hội tụ về 0 theo $\rho$ nhưng $d(x_n,0)=1$.`, "tam-giac")]);

Dg("ham", "cau-9-10", "Bài tập", "Dãy tam giác", "Câu 9, 10", "23–24", r`Trên $C[0,1]$ xét $x_n(t)=1-nt$ khi $0\le t\le\frac1n$ và $x_n(t)=0$ khi $\frac1n<t\le1$. Chứng minh $x_n$ hội tụ theo $\rho$ (tích phân) nhưng không hội tụ theo $d$ (max).`, [
  Tr("Theo ρ?", r`$\rho(x_n,0)=\int_0^{1/n}(1-nt)dt=\frac1{2n}\to0$, vậy $x_n\to0$.`, r`$\rho(x_n,0)=\frac1{2n}\to0$ (diện tích tam giác)`,
    X(r`$x_n(0)=1$ nên $x_n$ không hội tụ về 0 theo $\rho$.`, r`Giá trị tại một điểm không ảnh hưởng tích phân. Theo $\rho$ chỉ cần diện tích tiến về 0.`)),
  Tr(r`Giả sử $x_n\to x$ theo $d$. Biết gì về $x$?`, r`Hội tụ theo $d$ kéo theo hội tụ theo $\rho$; giới hạn theo $\rho$ là duy nhất nên $x=0$.`, r`Qua $\rho$: giới hạn bắt buộc là $0$`,
    Th(r`$d(x_n,0)=1\not\to0$ nên $x_n$ không hội tụ theo $d$.`, r`Kết luận đúng nhưng mới loại được giới hạn 0. Phải giải thích vì sao **chỉ có thể** là 0.`)),
  Tr("Mâu thuẫn ở đâu?", r`$d(x_n,0)=x_n(0)=1$ với mọi $n$, không tiến về 0.`, r`$d(x_n,0)=x_n(0)=1$`,
    X(r`$d(x_n,0)=\frac1{2n}$.`, r`Đó là $\rho$. Còn $d$ là **chiều cao** lớn nhất, bằng $x_n(0)=1$.`))
], [B(r`Có cách khác không?`, r`Có: hội tụ theo $d$ kéo theo hội tụ từng điểm. Giới hạn từng điểm bằng 1 tại $t=0$ và bằng 0 khi $t>0$, gián đoạn, nên không thuộc $C[0,1]$.`),
    B(r`Suy ra gì về ánh xạ đồng nhất $(X,\rho)\to(X,d)$?`, r`Không liên tục tại 0: $x_n\to0$ theo $\rho$ mà $x_n\not\to0$ theo $d$.`, "tam-giac")]);

Dg("ham", "cau-11", "Bài tập", "Dãy n(tⁿ − tⁿ⁺¹)", "Câu 11", "24", r`Trên $C[0,1]$ xét $x_n(t)=n(t^n-t^{n+1})$. Chứng minh $x_n$ hội tụ theo $\rho$ nhưng không hội tụ theo $d$.`, [
  Tr("Theo ρ?", r`$\rho(x_n,0)=n\left(\frac1{n+1}-\frac1{n+2}\right)=\frac n{(n+1)(n+2)}\to0$.`, r`$\rho(x_n,0)=\frac n{(n+1)(n+2)}\to0$`,
    X(r`Có thừa số $n$ nên tích phân không tiến về 0.`, r`Hiệu hai phân số cỡ $1/n^2$, nhân $n$ còn cỡ $1/n$.`)),
  Tr("Theo d thì cần tính gì?", r`Đạo hàm triệt tiêu tại $t_n=\frac n{n+1}$; $x_n(t_n)=\left(\frac n{n+1}\right)^{n+1}\to\frac1e$.`, r`Max tại $\frac n{n+1}$, giá trị $\to\frac1e\neq0$`,
    X(r`Giới hạn từng điểm là hàm 0, liên tục, nên $x_n\to0$ theo $d$.`, r`Hội tụ từng điểm về hàm liên tục không kéo theo hội tụ đều. Chính dãy này là phản ví dụ.`)),
  Tr("Lập luận kết thúc?", r`Nếu $x_n\to x$ theo $d$ thì theo $\rho$, nên $x=0$; nhưng $d(x_n,0)\to\frac1e\ne0$. Mâu thuẫn.`, r`Giới hạn bắt buộc là 0, mà $d(x_n,0)\to1/e$`,
    X(r`Giới hạn từng điểm gián đoạn nên $x_n$ không hội tụ đều.`, r`Ở đây giới hạn từng điểm là hàm 0, liên tục. Cách này dùng được cho dãy tam giác chứ không dùng được ở đây.`))
], [B(r`Dãy $x_n(t)=t^n-t^{2n}$ thì sao?`, r`Tương tự: $\rho(x_n,0)=\frac1{n+1}-\frac1{2n+1}\to0$, còn $d(x_n,0)=\frac14$ với mọi $n$ (đặt $u=t^n$, $u-u^2$ lớn nhất tại $u=\frac12$).`)]);

Dg("ham", "cau-39", "Bài tập", "Dãy dốc: Cauchy mà không hội tụ", "Câu 39", "42", r`Trên $C[-1,1]$ với metric tích phân $\rho$, xét $x_n(t)=0$ khi $t\le0$; $nt$ khi $0<t<\frac1n$; $1$ khi $t\ge\frac1n$. Chứng minh $(x_n)$ Cauchy nhưng không hội tụ.`, [
  Tr("Chứng minh Cauchy?", r`Với $m\ge n$: $x_n,x_m$ chỉ khác nhau trên $[0,\frac1n]$ và $|x_n-x_m|\le1$, nên $\rho(x_n,x_m)\le\frac1n$.`, r`Chỉ khác nhau trên $[0,\frac1n]$: $\rho(x_n,x_m)\le\frac1n$`,
    Th(r`$x_n$ hội tụ về hàm bậc thang nên là dãy Cauchy.`, r`Ý này dùng được nếu nói rõ không gian: hàm bậc thang $h$ không thuộc $C[-1,1]$, nhưng $\int|x_n-h|\to0$ vẫn cho $\rho(x_n,x_m)\le\int|x_n-h|+\int|h-x_m|\to0$. Không được viết "$x_n$ hội tụ trong $C[-1,1]$".`)),
  Tr(r`Giả sử $x_n\to x$ trong $C[-1,1]$. Tìm $x$ trên $(0,1]$?`, r`Cố định $c\in(0,1)$. Khi $n>\frac1c$, $x_n=1$ trên $[c,1]$ nên $\int_c^1|1-x|\le\rho(x_n,x)\to0$. Hàm $|1-x|$ liên tục, không âm nên $x=1$ trên $[c,1]$, với mọi $c$.`, r`Cố định đoạn $[c,1]$: $\int_c^1|1-x|=0$ ⇒ $x=1$`,
    X(r`$x_n(t)\to1$ với mỗi $t>0$ nên $x(t)=1$.`, r`Hội tụ theo tích phân không kéo theo hội tụ từng điểm. Phải làm trên đoạn cố định $[c,1]$ và dùng tính liên tục của $x$.`)),
  Tr("Mâu thuẫn ở đâu?", r`Tương tự $x=0$ trên $[-1,0]$. Vậy $x$ gián đoạn tại $0$, trái với $x\in C[-1,1]$.`, r`$x=0$ bên trái, $x=1$ bên phải: gián đoạn tại 0`,
    X(r`$\rho(x_n,0)\not\to0$ nên dãy không hội tụ.`, r`Mới loại giới hạn 0. Phải loại mọi hàm liên tục.`))
], [B(r`Từ đây suy ra gì?`, r`$(C[-1,1],\rho)$ không đầy đủ.`, "c-tich-phan"),
    B(r`Dãy này có Cauchy theo metric max không?`, r`Không: tại $t=\frac1{2n}$ thì $x_n=\frac12$ còn $x_{2n}=1$, nên $d(x_n,x_{2n})\ge\frac12$.`)]);

Dg("ham", "md-7-4", "Mệnh đề", "C[a,b] với metric max đầy đủ", "MĐ 7.4", "40", r`$(C[a,b],d)$ với $d(x,y)=\max|x(t)-y(t)|$ là không gian đầy đủ.`, [
  Tr(r`Cho $(x_n)$ Cauchy. Tìm ứng viên giới hạn ở đâu?`, r`Với mỗi $t$: $|x_n(t)-x_m(t)|\le d(x_n,x_m)$, nên $(x_n(t))$ Cauchy trong $\mathbb R$. Đặt $x(t)=\lim x_n(t)$.`, r`Giới hạn từng điểm, nhờ $\mathbb R$ đầy đủ`,
    Vg(r`Đặt $x=\lim x_n$ theo metric $d$.`, r`Vòng tròn: sự tồn tại của giới hạn đó chính là điều phải chứng minh.`)),
  Tr("Chứng minh hội tụ đều?", r`Với $n,m\ge n_0$ và **mọi** $t$: $|x_n(t)-x_m(t)|<\varepsilon$. Cho $m\to\infty$: $|x_n(t)-x(t)|\le\varepsilon$ với mọi $t$.`, r`Cho $m\to\infty$: $|x_n(t)-x(t)|\le\varepsilon$, $n_0$ chung cho mọi $t$`,
    X(r`Với mỗi $t$ có $n_0(t)$ để $|x_n(t)-x(t)|<\varepsilon$, nên hội tụ đều.`, r`$n_0$ phụ thuộc $t$ thì mới là hội tụ từng điểm. Phải có một $n_0$ chung.`)),
  Tr("Còn phải kiểm tra gì?", r`$x$ liên tục: $|x(t)-x(s)|\le|x(t)-x_n(t)|+|x_n(t)-x_n(s)|+|x_n(s)-x(s)|$, mỗi số hạng nhỏ hơn hoặc bằng $\varepsilon$ khi $s$ gần $t$.`, r`$x\in C[a,b]$: chia ba qua $x_n$`,
    X(r`Không cần, giới hạn của các hàm liên tục luôn liên tục.`, r`Sai với giới hạn từng điểm: $t^n$ trên $[0,1]$. Đúng ở đây là nhờ hội tụ **đều**.`))
], [B(r`Với metric tích phân thì hỏng ở đâu?`, r`Từ $\rho(x_n,x_m)$ nhỏ không suy ra $|x_n(t)-x_m(t)|$ nhỏ, nên không có giới hạn từng điểm chung. Dãy dốc cho thấy không gian đó không đầy đủ.`, "c-tich-phan")]);

Dg("ham", "md-7-5", "Mệnh đề", "Metric so sánh được và tính đầy đủ", "MĐ 7.5", "40", r`Nếu $A\rho\le d\le B\rho$ với $A,B>0$ thì $(X,d)$ đầy đủ khi và chỉ khi $(X,\rho)$ đầy đủ.`, [
  Tr("Bước một?", r`Hai metric có cùng các dãy **Cauchy**: $d(x_n,x_m)\le B\rho(x_n,x_m)$ và $\rho(x_n,x_m)\le\frac1Ad(x_n,x_m)$.`, r`Cùng dãy Cauchy`,
    X(r`Hai metric có cùng tập mở nên cùng đầy đủ.`, r`Cùng topo chưa đủ: $|x-y|$ và $|\arctan x-\arctan y|$ trên $\mathbb R$.`, "arctan")),
  Tr("Bước hai?", r`Hai metric có cùng các dãy **hội tụ**, cùng giới hạn. Suy ra cùng tính đầy đủ.`, r`Cùng dãy hội tụ ⇒ cùng đầy đủ`,
    Th(r`Cùng dãy Cauchy là đủ.`, r`Mệnh đề này đúng, nhưng phải chứng minh. Với dãy $(x_n)$ và điểm $x$, xét dãy xen kẽ $x_1,x,x_2,x,\dots$ Dãy này Cauchy khi và chỉ khi $x_n\to x$. Vậy cùng dãy Cauchy kéo theo cùng dãy hội tụ, cùng giới hạn. Ở đây có thể đi thẳng: $\rho(x_n,x)\le\frac1Ad(x_n,x)$ và $d(x_n,x)\le B\rho(x_n,x)$.`))
], [B(r`Không so sánh được thì chắc chắn khác nhau?`, r`Không: $d=|x-y|$ và $\min\{1,d\}$ trên $\mathbb R$ không so sánh được nhưng vẫn cùng dãy Cauchy, cùng đầy đủ.`, "min-1"),
  B(r`Chỉ biết hai metric trên cùng tập $X$ có cùng các dãy Cauchy thì đã suy ra được gì?`, r`Cùng dãy hội tụ, cùng giới hạn, và cùng tính đầy đủ. Lí do là dãy xen kẽ $z_{2n-1}=x_n$, $z_{2n}=x$: nếu $(z_n)$ Cauchy thì nó có dãy con hằng bằng $x$ nên hội tụ về $x$ (MĐ 7.2), do đó $x_n\to x$.`)]);

Dg("ham", "dl-7-8", "Định lí", "Tập đóng trong không gian đầy đủ", "ĐL 7.8", "41", r`$X$ đầy đủ, $A\subset X$. Khi đó: $A$ đầy đủ $\iff$ $A$ đóng trong $X$.`, [
  Tr("Chiều A đóng ⇒ A đầy đủ?", r`Dãy Cauchy trong $A$ cũng Cauchy trong $X$ nên hội tụ về $x\in X$; vì $A$ đóng nên $x\in A$.`, r`Hội tụ trong $X$ (đầy đủ), ở lại $A$ (đóng)`,
    Th(r`$A$ đóng nên mọi dãy Cauchy trong $A$ hội tụ trong $A$.`, r`Kết luận đúng, nhưng chưa nhắc tới $X$ đầy đủ, mà thiếu nó thì hỏng: $\mathbb Q$ đóng trong chính nó mà không đầy đủ.`)),
  Tr("Chiều A đầy đủ ⇒ A đóng?", r`Cho $x_n\in A$, $x_n\to x\in X$. Dãy này Cauchy nên hội tụ về một $a\in A$; giới hạn duy nhất nên $x=a\in A$.`, r`Dãy hội tụ thì Cauchy; giới hạn duy nhất ⇒ $x\in A$`,
    X(r`$X$ đầy đủ nên giới hạn $x$ thuộc $A$.`, r`$X$ đầy đủ chỉ cho $x\in X$. Phải dùng $A$ đầy đủ.`))
], [B(r`Chiều nào vẫn đúng khi $X$ không đầy đủ?`, r`Chiều "$A$ đầy đủ ⇒ $A$ đóng". Chứng minh trên không dùng $X$ đầy đủ.`)]);

Dg("ham", "cau-40", "Bài tập", "Ánh xạ đồng nhất giữa hai metric", "Câu 40", "42", r`Trên $X=C[0,1]$, xét $d$ (max) và $\rho$ (tích phân). Ánh xạ đồng nhất $I$ liên tục theo chiều nào?`, [
  Tr("I: (X,d) → (X,ρ)?", r`Liên tục đều: $\rho(x,y)\le d(x,y)$, tức $I$ là Lipschitz hệ số 1.`, r`$(X,d)\to(X,\rho)$: Lipschitz vì $\rho\le d$`,
    X(r`Không liên tục vì hai metric khác nhau.`, r`Khác nhau vẫn có thể liên tục một chiều. Ở đây $\rho\le d$ là đủ.`)),
  Tr("I: (X,ρ) → (X,d)?", r`Không liên tục tại 0: dãy tam giác $x_n\to0$ theo $\rho$ nhưng $d(x_n,0)=1$.`, r`$(X,\rho)\to(X,d)$: hỏng tại 0 vì dãy tam giác`,
    X(r`Liên tục vì $I$ là song ánh và chiều kia liên tục.`, r`Song ánh liên tục chưa chắc có ánh xạ ngược liên tục.`, "tam-giac")),
  Tr("Nếu A compact theo d thì sao?", r`$A=I(A)$ là ảnh liên tục của tập compact, nên compact theo $\rho$.`, r`Compact theo max ⇒ compact theo tích phân`,
    X(r`Và ngược lại, compact theo $\rho$ thì compact theo $d$.`, r`Sai: $\{x_n\}\cup\{0\}$ với dãy tam giác compact theo $\rho$, nhưng theo $d$ thì $(x_n)$ không có dãy con hội tụ.`, "tam-giac"))
], [B(r`Hai metric này có tương đương topo không?`, r`Không, vì ánh xạ đồng nhất chỉ liên tục một chiều.`)]);

/* ===== HỌ TẬP LẠ, TRÙ MẬT, KHẢ LI ===== */
Dg("tapla", "dn-1-1", "Định nghĩa", "Topo", "ĐN 1.1", "52", r`Họ $\mathcal T$ các tập con của $X$ là một topo trên $X$ khi nào?`, [
  Tr("Hai tập nào phải có?", r`$\varnothing\in\mathcal T$ và $X\in\mathcal T$.`, r`$\varnothing,X\in\mathcal T$`,
    X(r`Chỉ cần $X\in\mathcal T$.`, r`Họ $\{X\}$ không chứa $\varnothing$ nên không là topo. Ý này hay bị quên khi làm bài.`)),
  Tr("Về hợp?", r`Hợp của một họ **tùy ý** các tập thuộc $\mathcal T$ thuộc $\mathcal T$.`, r`Hợp tùy ý`,
    X(r`Hợp của hai tập thuộc $\mathcal T$ thuộc $\mathcal T$ là đủ.`, r`Trên $\mathbb Z_+$, họ gồm $\mathbb Z_+$ và mọi tập hữu hạn kín với hợp hai tập, nhưng $\bigcup_{n\ge2}\{n\}$ không thuộc họ.`)),
  Tr("Về giao?", r`Giao của **hai** (do đó hữu hạn) tập thuộc $\mathcal T$ thuộc $\mathcal T$.`, r`Giao hữu hạn`,
    X(r`Giao của một họ tùy ý các tập thuộc $\mathcal T$ thuộc $\mathcal T$.`, r`Đòi quá mạnh: topo thường trên $\mathbb R$ không thỏa, vì $\bigcap_n(-\frac1n,\frac1n)=\{0\}$ không mở.`))
], [B(r`$A$ là tập con thực sự, khác rỗng của $X$. Họ $\{\varnothing,A,X\}$ có là topo? (Câu 67)`, r`Có. Mọi hợp và giao của các tập này lại là một trong ba tập.`),
    B(r`Hợp của hai topo có là topo?`, r`Không chắc: trên $\{a,b,c\}$, $\{\varnothing,X,\{a\}\}\cup\{\varnothing,X,\{b\}\}$ thiếu $\{a,b\}$. Còn **giao** các topo thì luôn là topo (Câu 72).`)]);

Dg("tapla", "bd-1-2", "Bổ đề", "Topo thông thường trên ℝ", "BĐ 1.2", "53–54", r`Họ $\mathcal T$ các tập $U\subset\mathbb R$ sao cho $\forall x\in U,\exists r>0:(x-r,x+r)\subset U$ là một topo trên $\mathbb R$.`, [
  Tr(r`Vì sao $\varnothing\in\mathcal T$?`, r`Điều kiện bắt đầu bằng "$\forall x\in\varnothing$" nên đúng, vì không có $x$ nào để kiểm tra.`, r`$\varnothing$: đúng một cách hiển nhiên`,
    X(r`$\varnothing\notin\mathcal T$ vì không có $x$ nào thỏa.`, r`Mệnh đề "với mọi $x\in\varnothing$, …" luôn đúng. Chỉ sai khi chỉ ra được một $x\in\varnothing$ vi phạm.`)),
  Tr("Hợp tùy ý?", r`$x\in\bigcup V_\alpha$ thì $x\in V_{\alpha_0}$ với một $\alpha_0$; lấy $r$ của $V_{\alpha_0}$.`, r`Chỉ cần một $V_{\alpha_0}$ chứa $x$`,
    X(r`Lấy $r=\min_\alpha r_\alpha$.`, r`Không cần, và có vô hạn $r_\alpha$ thì cận dưới có thể bằng 0.`)),
  Tr("Giao hai tập?", r`Lấy $r=\min\{r_1,r_2\}>0$.`, r`$r=\min\{r_1,r_2\}$`,
    X(r`Lấy $r=\max\{r_1,r_2\}$.`, r`Khoảng bán kính lớn hơn có thể tràn ra khỏi tập kia. Phải nhỏ đủ cho cả hai.`))
], [B(r`Vì sao không gian này khả li?`, r`$\mathbb Q$ đếm được và mọi khoảng mở đều chứa số hữu tỉ.`)]);

Dg("tapla", "cau-68", "Bài tập", "Topo bù hữu hạn là topo", "Câu 68", "59", r`$X$ vô hạn, $\mathcal T=\{\varnothing\}\cup\{G\subset X\mid X-G\text{ hữu hạn}\}$. Chứng minh $\mathcal T$ là topo.`, [
  Tr(r`Hợp các tập $G_\alpha$?`, r`Nếu mọi $G_\alpha=\varnothing$ thì hợp rỗng. Nếu có $G_{\alpha_0}\ne\varnothing$: $X-\bigcup G_\alpha=\bigcap(X-G_\alpha)\subset X-G_{\alpha_0}$, hữu hạn.`, r`Phần bù nằm trong $X-G_{\alpha_0}$, hữu hạn`,
    X(r`$X-\bigcup G_\alpha=\bigcup(X-G_\alpha)$, hợp các tập hữu hạn nên hữu hạn.`, r`Sai hai chỗ: De Morgan phải ra **giao**, và hợp vô hạn các tập hữu hạn có thể vô hạn.`)),
  Tr("Giao hai tập G₁, G₂?", r`Nếu có một tập rỗng thì giao rỗng. Nếu không: $X-(G_1\cap G_2)=(X-G_1)\cup(X-G_2)$ hữu hạn.`, r`Phần bù là hợp **hai** tập hữu hạn`,
    X(r`Lập luận như vậy cho cả giao vô hạn.`, r`$\bigcap_{n}(\mathbb R-\{n\})=\mathbb R-\mathbb Z_+$ có phần bù vô hạn.`)),
  Tr("Vì sao phải tách riêng trường hợp ∅?", r`Vì $X-\varnothing=X$ vô hạn: $\varnothing$ thuộc $\mathcal T$ do quy ước, không do điều kiện phần bù.`, r`$\varnothing$ có phần bù vô hạn nên xét riêng`,
    X(r`Không cần, $\varnothing$ cũng thỏa điều kiện phần bù hữu hạn.`, r`$X-\varnothing=X$ vô hạn. Bỏ qua trường hợp này là mất điểm.`))
], [B(r`Thay "hữu hạn" bằng "compact" (trên $\mathbb R$ thông thường) thì khung này còn dùng được?`, r`Có. Hợp: phần bù là giao các tập đóng, nằm trong một tập compact nên compact. Giao: hợp hai tập compact là compact. Đề kỳ 2 23–24 và kỳ 3 25–26 hỏi đúng họ này.`, "bu-compact")]);

Dg("tapla", "dn-tru-mat", "Định nghĩa", "Tập trù mật và không gian khả li", "", "57", r`$A\subset X$ trù mật khi nào? $X$ khả li khi nào? (Không gian topo)`, [
  Tr("Tiêu chuẩn trù mật qua tập mở?", r`Mọi tập mở **khác rỗng** đều cắt $A$.`, r`Mọi tập mở $\neq\varnothing$ cắt $A$`,
    X(r`Mọi tập mở đều cắt $A$.`, r`$\varnothing$ là tập mở và không cắt tập nào. Phải ghi "khác rỗng".`),
    X(r`Có một tập mở khác rỗng cắt $A$.`, r`Tập $A\neq\varnothing$ nào cũng thỏa, vì $X$ mở.`)),
  Tr("X khả li?", r`Có một tập con vừa **đếm được** vừa **trù mật**.`, r`Có tập đếm được trù mật`,
    X(r`$X$ đếm được.`, r`Đó là điều kiện đủ, không cần: $\mathbb R$ không đếm được nhưng khả li nhờ $\mathbb Q$.`)),
  Tr(r`Ví dụ $\mathcal T=\{\varnothing\}\cup\{U\subset X\mid a\in U\}$. Khi nào $A$ trù mật?`, r`Khi và chỉ khi $a\in A$: $\{a\}$ mở nên phải cắt $A$; ngược lại mọi tập mở khác rỗng đều chứa $a$.`, r`Tìm tập mở nhỏ nhất: $\{a\}$ ⇒ $a\in A$`,
    X(r`Khi $A$ vô hạn.`, r`Đó là của topo bù hữu hạn. Ở đây chỉ riêng $\{a\}$ đã trù mật.`, "chua-a"))
], [B(r`Trong không gian rời rạc, tập nào trù mật?`, r`Chỉ có $X$, vì mỗi $\{x\}$ là tập mở. Do đó rời rạc khả li khi và chỉ khi $X$ đếm được.`, "roi-rac-r")]);

Dg("tapla", "dl-1-4", "Định lí", "Phần trong, bao đóng, biên", "ĐL 1.4", "56–57", r`Trong không gian topo $X$, cho $A\subset X$. Xác định $\operatorname{Int} A$, $\overline A$, $\operatorname{Bd}A$ thế nào?`, [
  Tr(r`$x\in\operatorname{Int}A$?`, r`**Có** một tập mở $V$ với $x\in V\subset A$. Vậy $\operatorname{Int} A$ là tập mở lớn nhất nằm trong $A$.`, r`$\operatorname{Int} A$: có tập mở $V\ni x$, $V\subset A$`,
    X(r`Mọi tập mở chứa $x$ đều nằm trong $A$.`, r`Sai lượng từ: $X$ cũng là tập mở chứa $x$, nên chỉ đúng khi $A=X$.`)),
  Tr(r`$x\in\overline A$?`, r`**Mọi** tập mở chứa $x$ đều cắt $A$. Vậy $\overline A$ là tập đóng nhỏ nhất chứa $A$.`, r`$\overline A$: mọi tập mở chứa $x$ cắt $A$`,
    X(r`Có một tập mở chứa $x$ cắt $A$.`, r`$X$ là tập mở chứa $x$ và cắt $A\neq\varnothing$, nên điểm nào cũng thỏa.`)),
  Tr(r`$\operatorname{Bd}A$?`, r`$\operatorname{Bd}A=\overline A-\operatorname{Int} A=\overline A\cap\overline{X-A}$.`, r`$\operatorname{Bd}A=\overline A-\operatorname{Int} A$`,
    X(r`$\operatorname{Bd}A=\overline A-A$.`, r`Với $A=[0,1]$ trong $\mathbb R$, $\overline A-A=\varnothing$ nhưng $\operatorname{Bd}A=\{0,1\}$.`)),
  Tr("Đẳng thức nào luôn đúng?", r`$\operatorname{Int}(A\cap B)=\operatorname{Int} A\cap \operatorname{Int} B$ và $\overline{A\cup B}=\overline A\cup\overline B$.`, r`Phần trong đi với giao, bao đóng đi với hợp`,
    X(r`$\operatorname{Int}(A\cup B)=\operatorname{Int} A\cup \operatorname{Int} B$.`, r`Chỉ có $\supset$. Với $A=\mathbb Q$, $B=\mathbb R-\mathbb Q$: vế trái $\mathbb R$, vế phải $\varnothing$.`),
    X(r`$\overline{A\cap B}=\overline A\cap\overline B$.`, r`Chỉ có $\subset$. Với $A=(0,1)$, $B=(1,2)$: vế trái $\varnothing$, vế phải $\{1\}$.`))
], [B(r`Tìm bao đóng trên họ tập lạ thì làm sao cho nhanh?`, r`Liệt kê dạng các tập **đóng** (phần bù của tập mở), rồi lấy tập đóng nhỏ nhất chứa $A$.`),
    B(r`Công thức đối ngẫu?`, r`$\overline{X-A}=X-\operatorname{Int} A$ và $\operatorname{Int}(X-A)=X-\overline A$ (Câu 83).`)]);

Dg("tapla", "dn-dd1", "Định nghĩa", "Cơ sở địa phương và DD1", "ĐN 1.6, 1.7", "58", r`Cơ sở địa phương tại $x$ là gì? Không gian DD1 là gì?`, [
  Tr("Cơ sở địa phương tại x?", r`Họ các tập mở chứa $x$ sao cho mọi tập mở $V\ni x$ đều **chứa** một $U_\alpha$ của họ.`, r`Mọi $V\ni x$ mở chứa một $U_\alpha$`,
    X(r`Mỗi $U_\alpha$ chứa một tập mở $V\ni x$.`, r`Luôn đúng (lấy $V=U_\alpha$), nên không nói lên điều gì. Các $U_\alpha$ phải đủ **nhỏ** để lọt vào mọi $V$.`)),
  Tr("DD1?", r`**Mỗi điểm** có một cơ sở địa phương đếm được.`, r`Mỗi điểm có cơ sở địa phương đếm được`,
    X(r`Có một cơ sở đếm được cho cả topo.`, r`Đó là DD2, mạnh hơn. $\mathbb R$ rời rạc là DD1 (tại $x$ lấy $\{x\}$) nhưng không DD2.`, "roi-rac-r")),
  Tr("Không gian metric có DD1 không?", r`Có: $\{B(x,\frac1n)\}_{n\ge1}$ là cơ sở địa phương đếm được tại $x$.`, r`Metric ⇒ DD1 nhờ $B(x,\frac1n)$`,
    X(r`Chỉ khi không gian đó khả li.`, r`Không cần khả li. Khả li liên quan tới DD2.`))
], [B(r`Cho một không gian không DD1?`, r`$\mathbb R$ với topo bù đếm được. Nhờ vậy tiêu chuẩn dãy hỏng ở đó.`, "bu-dem-duoc")]);

Dg("tapla", "md-1-8", "Mệnh đề", "DD2 kéo theo DD1 và khả li", "ĐN 1.5, MĐ 1.8", "57–58", r`Nếu topo có cơ sở đếm được $\mathcal B$ thì không gian là DD1 và khả li.`, [
  Tr("Cơ sở β của topo là gì?", r`Với mọi tập mở $G$ và $x\in G$, có $V\in\mathcal B$ sao cho $x\in V\subset G$.`, r`Mọi $x\in G$ mở có $V\in\mathcal B$: $x\in V\subset G$`,
    X(r`Mọi tập mở đều thuộc $\mathcal B$.`, r`Không cần. Các khoảng $(a,b)$ là cơ sở của $\mathbb R$ nhưng nhiều tập mở không phải khoảng.`)),
  Tr("Cơ sở địa phương tại x?", r`$\mathcal B_x=\{V\in\mathcal B\mid x\in V\}$: đếm được, và mọi tập mở chứa $x$ chứa một phần tử của $\mathcal B_x$.`, r`$\mathcal B_x=\{V\in\mathcal B\mid x\in V\}$`,
    X(r`Lấy luôn cả họ $\mathcal B$.`, r`Các tập của cơ sở địa phương tại $x$ phải chứa $x$. Phải lọc lại.`)),
  Tr("Tập đếm được trù mật?", r`Từ mỗi $V\in\mathcal B$ khác rỗng chọn một điểm. Tập mở khác rỗng nào cũng chứa một $V$ như vậy, nên chứa một điểm đã chọn.`, r`Mỗi $V\in\mathcal B$ khác rỗng chọn một điểm`,
    X(r`Lấy hợp các tập của $\mathcal B$.`, r`Hợp đó bằng cả $X$, chưa chắc đếm được. Chỉ lấy mỗi tập một điểm.`))
], [B(r`Khả li có kéo theo DD2 không?`, r`Trong không gian **metric** thì có (ĐL 6.7). Nói chung không: $\mathbb R$ với topo bù hữu hạn khả li nhưng không DD1, nên không DD2.`, "bu-huu-han")]);

Dg("tapla", "dn-so-sanh", "Định nghĩa", "So sánh hai topo", "", "54", r`$\mathcal T,\mathcal T'$ là hai topo trên $X$ với $\mathcal T\subset\mathcal T'$. Khi topo mạnh lên thì điều gì thay đổi?`, [
  Tr(r`$\mathcal T\subset\mathcal T'$ gọi là gì?`, r`$\mathcal T$ yếu hơn $\mathcal T'$: ít tập mở hơn. Topo thô yếu nhất, topo rời rạc mạnh nhất.`, r`$\mathcal T\subset\mathcal T'$: $\mathcal T$ yếu hơn`,
    X(r`$\mathcal T$ mạnh hơn $\mathcal T'$.`, r`Ngược lại. Mạnh hơn nghĩa là nhiều tập mở hơn.`)),
  Tr(r`Dãy hội tụ theo $\mathcal T'$ thì theo $\mathcal T$?`, r`Cũng hội tụ, vì phải kiểm tra ít tập mở hơn. Chiều ngược nói chung sai.`, r`Hội tụ theo topo mạnh ⇒ theo topo yếu`,
    X(r`Hội tụ theo $\mathcal T$ thì hội tụ theo $\mathcal T'$.`, r`Ngược chiều. Trong $\mathbb R$: $x_n=n$ hội tụ về 0 theo topo bù compact nhưng không hội tụ theo topo thường, vốn mạnh hơn.`, "bu-compact")),
  Tr("Ánh xạ đồng nhất nào liên tục?", r`$I:(X,\mathcal T')\to(X,\mathcal T)$ liên tục khi và chỉ khi $\mathcal T\subset\mathcal T'$, vì $I^{-1}(G)=G$.`, r`$I:(X,\mathcal T')\to(X,\mathcal T)$ liên tục ⇔ $\mathcal T\subset\mathcal T'$`,
    X(r`$I:(X,\mathcal T)\to(X,\mathcal T')$ liên tục.`, r`Phải có $\mathcal T'\subset\mathcal T$ mới được: ảnh ngược của tập mở trong đích phải mở trong nguồn.`))
], [B(r`$(X,\mathcal T)$ là $T_2$ và $\mathcal T\subset\mathcal T'$. $(X,\mathcal T')$ có $T_2$ không?`, r`Có: hai tập mở tách điểm theo $\mathcal T$ cũng mở theo $\mathcal T'$.`)]);

Dg("tapla", "cau-81", "Bài tập", "Topo bù đếm được", "Câu 69, 81, 82", "59–60", r`$X$ không đếm được, $\mathcal T=\{\varnothing\}\cup\{G\mid X-G\text{ đếm được}\}$. Không gian này có tính chất gì?`, [
  Tr("Có T₂ không?", r`Không: hai tập mở khác rỗng có phần bù đếm được, nên phần bù của giao cũng đếm được, giao khác rỗng.`, r`Không $T_2$: phần bù của giao đếm được`,
    X(r`Có, vì giới hạn của mỗi dãy là duy nhất.`, r`Giới hạn dãy duy nhất chưa kéo theo $T_2$ khi không có DD1. Đây chính là phản ví dụ.`, "bu-dem-duoc")),
  Tr("A trù mật khi nào?", r`Khi và chỉ khi $A$ **không đếm được**: tập đóng khác $X$ là các tập đếm được.`, r`Trù mật ⇔ không đếm được`,
    X(r`Khi và chỉ khi $A$ vô hạn.`, r`$\mathbb Z_+\subset\mathbb R$ vô hạn nhưng đếm được nên đóng, không trù mật. "Vô hạn" là của topo bù hữu hạn.`)),
  Tr("Dãy nào hội tụ về x?", r`Chỉ các dãy bằng $x$ từ một lúc nào đó: $X-\{x_n\mid x_n\ne x\}$ mở và chứa $x$.`, r`$x_n\to x$ ⇔ dãy dừng tại $x$`,
    X(r`Dãy các điểm đôi một khác nhau hội tụ về mọi điểm.`, r`Đó là của topo bù hữu hạn. Ở đây bỏ cả dãy đi vẫn còn tập mở.`))
], [B(r`Vì sao đây là phản ví dụ quan trọng?`, r`Với $A=X-\{x_0\}$: $x_0\in\overline A$ nhưng không dãy nào trong $A$ hội tụ về $x_0$. Tiêu chuẩn dãy hỏng vì thiếu DD1.`, "bu-dem-duoc")]);
