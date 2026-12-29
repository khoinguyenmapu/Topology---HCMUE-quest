// ĐƯỜNG ĐI: các bài tập còn lại của giáo trình, phần không gian topo (Câu 70 đến Câu 116),
// và phần ngoài giáo trình đã từng ra thi (soạn theo Munkres).
// Cách viết Tr, X, L, B, Dg: xem đầu tệp duong-1.js

/* ===== HỌ TẬP, VỊ TRÍ, TRÙ MẬT ===== */
Dg("tapla", "cau-70", "Bài tập", "Thêm một điểm vào không gian topo", "Câu 70", "59", r`$(X,\mathcal T)$ là không gian topo khác rỗng, $a\notin X$, $Y=X\cup\{a\}$, $\mathcal T_0=\mathcal T\cup\{Y\}$. Chứng minh $\mathcal T_0$ là topo trên $Y$ và $(Y,\mathcal T_0)$ không $T_2$.`, [
  Tr("Hợp và giao?", r`Có tập bằng $Y$ thì hợp bằng $Y$, còn giao bằng tập kia. Không có thì mọi thứ ở trong $\mathcal T$.`, r`Chia trường hợp: có $Y$ hay không`,
    X(r`$\mathcal T_0$ là hợp của hai topo nên là topo.`, r`Hợp của hai topo chưa chắc là topo, và $\mathcal T$ là topo trên $X$, không phải trên $Y$.`)),
  Tr("Vì sao không T₂?", r`Tập mở duy nhất chứa $a$ là $Y$, nên không tách được $a$ khỏi điểm nào của $X$ (và $X\neq\varnothing$).`, r`Tập mở duy nhất chứa $a$ là $Y$`,
    X(r`Vì $(X,\mathcal T)$ không $T_2$.`, r`Đúng cả khi $X$ là $T_2$. Vướng ở điểm $a$.`))
], [B(r`$(Y,\mathcal T_0)$ có compact không?`, r`Luôn compact: phủ mở nào cũng phải có một tập chứa $a$, tức có $Y$.`),
    B(r`So với họ "$\mathbb R$ và các tập không chứa 0"?`, r`Là trường hợp $X=\mathbb R-\{0\}$ rời rạc, $a=0$.`, "loai-tru-0")]);

Dg("tapla", "cau-72", "Bài tập", "Giao các topo, topo rời rạc", "Câu 71, 72", "59", r`(a) $\{x\}$ mở với mọi $x$ thì $\mathcal T$ rời rạc. (b) Giao một họ khác rỗng các topo trên $X$ là topo trên $X$.`, [
  Tr("Ý (a)?", r`Mọi $A\subset X$ viết được $A=\bigcup_{x\in A}\{x\}$, hợp các tập mở.`, r`$A=\bigcup_{x\in A}\{x\}$`,
    X(r`$\{x\}$ mở nên $\{x\}$ đóng, do đó mọi tập đóng.`, r`$\{x\}$ mở không cho ngay $\{x\}$ đóng. Dùng hợp.`)),
  Tr("Ý (b): hợp tùy ý?", r`Cho $U_i\in\bigcap_\alpha\mathcal T_\alpha$. Với **mỗi** $\alpha$: mọi $U_i\in\mathcal T_\alpha$ nên $\bigcup U_i\in\mathcal T_\alpha$.`, r`Cố định $\alpha$, làm trong $\mathcal T_\alpha$`,
    X(r`Chọn một $\alpha$ rồi kết luận $\bigcup U_i\in\bigcap_\alpha\mathcal T_\alpha$.`, r`Phải làm với mọi $\alpha$ mới vào được giao.`))
], [B(r`Hợp các topo?`, r`Không chắc: $\{\varnothing,X,\{a\}\}\cup\{\varnothing,X,\{b\}\}$ trên $X=\{a,b,c\}$ thiếu $\{a,b\}$.`),
    B(r`Ý nghĩa của (b)?`, r`Cho một họ tập bất kỳ, giao mọi topo chứa nó là topo **yếu nhất** chứa nó.`)]);

Dg("tapla", "cau-73", "Bài tập", "Đổi topo thì phần trong, bao đóng đổi thế nào", "Câu 73", "59", r`$\mathcal T_1\subset\mathcal T_2$ trên $X$. So sánh phần trong và bao đóng của $A$ theo hai topo.`, [
  Tr("Phần trong?", r`$\operatorname{Int}_1A\subset\operatorname{Int}_2A$: nhiều tập mở hơn thì phần trong lớn hơn.`, r`Topo mạnh hơn: phần trong lớn hơn`,
    X(r`$\operatorname{Int}_2A\subset\operatorname{Int}_1A$.`, r`Topo rời rạc có $\operatorname{Int}A=A$, lớn nhất có thể.`)),
  Tr("Bao đóng?", r`$\overline A^{\,2}\subset\overline A^{\,1}$: phải cắt nhiều tập mở hơn nên khó là điểm dính hơn.`, r`Topo mạnh hơn: bao đóng nhỏ hơn`,
    X(r`Bao đóng cũng lớn hơn.`, r`Topo rời rạc: $\overline A=A$, nhỏ nhất. Topo thô: $\overline A=X$ khi $A\neq\varnothing$.`))
], [B(r`Tập trù mật theo $\mathcal T_2$ thì theo $\mathcal T_1$?`, r`Đúng. Vì vậy $\mathbb Q$ trù mật theo topo bù compact, topo yếu hơn topo thường.`, "bu-compact")]);

Dg("tapla", "cau-83", "Bài tập", "Biên cho biết mở hay đóng", "Câu 83, 84", "61", r`(a) $A$ mở $\iff A\cap\operatorname{Bd}A=\varnothing$. (b) $A$ đóng $\iff\operatorname{Bd}A\subset A$. (c) $\overline{X-A}=X-\operatorname{Int}A$.`, [
  Tr("Công thức gốc?", r`$\overline A$ là hợp rời của $\operatorname{Int}A$ và $\operatorname{Bd}A$.`, r`$\overline A=\operatorname{Int}A\cup\operatorname{Bd}A$, rời nhau`,
    X(r`$A$ là hợp rời của $\operatorname{Int}A$ và $\operatorname{Bd}A$.`, r`$\operatorname{Bd}A$ có thể ra ngoài $A$: $A=(0,1)$ có biên $\{0,1\}$.`)),
  Tr("Ý (a)?", r`$A\subset\overline A=\operatorname{Int}A\cup\operatorname{Bd}A$. $A\cap\operatorname{Bd}A=\varnothing$ thì $A\subset\operatorname{Int}A$, tức $A$ mở. Ngược lại $A=\operatorname{Int}A$ rời $\operatorname{Bd}A$.`, r`Không chạm biên ⇔ $A\subset\operatorname{Int}A$`,
    X(r`$A$ mở thì $\operatorname{Bd}A=\varnothing$.`, r`$(0,1)$ mở mà biên là $\{0,1\}$. Biên rỗng khi và chỉ khi $A$ vừa mở vừa đóng.`)),
  Tr("Ý (c)?", r`$x\in\overline{X-A}\iff$ mọi tập mở chứa $x$ cắt $X-A\iff$ không tập mở nào chứa $x$ nằm trong $A\iff x\notin\operatorname{Int}A$.`, r`Phủ định của "có tập mở trong $A$"`,
    X(r`$\overline{X-A}=X-\overline A$.`, r`Với $A=(0,1)$: vế trái chứa 0, vế phải thì không. Bao đóng của phần bù là phần bù của **phần trong**.`))
], [B(r`Phần trong của phần bù?`, r`$\operatorname{Int}(X-A)=X-\overline A$. Hai công thức này đổi mọi mệnh đề về phần trong thành mệnh đề về bao đóng.`)]);

Dg("tapla", "cau-86", "Bài tập", "Trong T₂, tập một điểm đóng", "Câu 86", "61", r`$X$ là $T_2$, $x\in X$. Chứng minh $\{x\}$ đóng.`, [
  Tr("Chứng minh gì?", r`$X-\{x\}$ mở: mỗi $y\ne x$ có tập mở $V\ni y$ không chứa $x$.`, r`$X-\{x\}$ mở`,
    X(r`$\{x\}$ không mở nên đóng.`, r`Không mở không có nghĩa là đóng: $[0,1)$ không mở, không đóng.`)),
  Tr("Lấy V ở đâu?", r`$T_2$ cho $U\ni x$, $V\ni y$ rời nhau, nên $x\notin V$.`, r`$T_2$: $V$ rời $U\ni x$`,
    X(r`Lấy $V=X-U$ với $U\ni x$ mở.`, r`Khi đó $V$ đóng, chưa chắc mở.`))
], [B(r`Chiều ngược?`, r`Sai: topo bù hữu hạn trên $\mathbb R$ có mọi tập một điểm đóng (Munkres gọi là tiên đề $T_1$) nhưng không $T_2$.`, "bu-huu-han")]);

Dg("tapla", "cau-87", "Bài tập", "Tập mở và bao đóng của giao", "Câu 21, 85, 87", "32, 61", r`$V$ mở, $A\subset X$. Chứng minh $V\cap\overline A\subset\overline{V\cap A}$, và $\overline{V\cap A}=\overline{V\cap\overline A}$.`, [
  Tr("Cho x ∈ V ∩ Ā và W mở chứa x. Xét tập nào?", r`$W\cap V$: mở, chứa $x$, nên cắt $A$.`, r`$W\cap V$ mở, chứa $x$ ⇒ cắt $A$`,
    Th(r`$W$ cắt $A$ vì $x\in\overline A$.`, r`Đúng nhưng chưa đủ: cần $W$ cắt $V\cap A$, không chỉ cắt $A$.`)),
  Tr("Kết luận?", r`$W\cap(V\cap A)\ne\varnothing$ với mọi $W\ni x$, nên $x\in\overline{V\cap A}$.`, r`$W\cap(V\cap A)\neq\varnothing$`,
    X(r`$V\cap\overline A=\overline{V\cap A}$.`, r`Chỉ có $\subset$: $V=(0,1)$, $A=\mathbb R$ cho $(0,1)\ne[0,1]$.`)),
  Tr("Đẳng thức thứ hai?", r`$V\cap A\subset V\cap\overline A\subset\overline{V\cap A}$, lấy bao đóng ba vế.`, r`Kẹp rồi lấy bao đóng`,
    Th(r`Hiển nhiên vì $\overline{\overline A}=\overline A$.`, r`Mới dùng một nửa. Còn phải kẹp $V\cap A\subset V\cap\overline A\subset\overline{V\cap A}$, và chỗ này cần $V$ mở.`))
], [B(r`Bỏ "$V$ mở"?`, r`Sai: $V=\{0\}$, $A=(0,1)$ trong $\mathbb R$: $V\cap\overline A=\{0\}$ nhưng $\overline{V\cap A}=\varnothing$.`),
    B(r`$V\cap A=\varnothing$ thì sao? (Câu 85)`, r`$V\cap\overline A=\varnothing$: tập mở không chạm $A$ thì không chạm $\overline A$.`)]);

Dg("tapla", "cau-88", "Bài tập", "Tập mở và tập trù mật", "Câu 88", "61", r`$A$ trù mật trong $X$, $V$ mở. (a) $V\subset\overline{V\cap A}$. (b) Nếu $V$ cũng trù mật thì $V\cap A$ trù mật.`, [
  Tr("Ý (a)?", r`Áp dụng Câu 87 với $\overline A=X$: $V=V\cap X\subset\overline{V\cap A}$.`, r`Câu 87 với $\overline A=X$`,
    Vg(r`$V\subset\overline V=\overline{V\cap A}$ do định nghĩa.`, r`Đẳng thức thứ hai chính là điều cần chứng minh.`)),
  Tr("Ý (b): cho G mở khác rỗng?", r`$G\cap V$ mở, khác rỗng ($V$ trù mật), nên cắt $A$ ($A$ trù mật).`, r`$G\cap V\neq\varnothing$ mở ⇒ cắt $A$`,
    X(r`$G$ cắt $V$ và $G$ cắt $A$ nên $G$ cắt $V\cap A$.`, r`Hai điểm chung có thể khác nhau. Phải làm lần lượt và dùng $V$ mở.`))
], [B(r`Bỏ "$V$ mở"?`, r`Sai: $\mathbb Q$ và $\mathbb R-\mathbb Q$ đều trù mật trong $\mathbb R$ mà giao rỗng.`)]);

Dg("tapla", "cau-89", "Bài tập", "Tập không đâu trù mật", "Câu 89", "61", r`$\operatorname{Int}\overline A=\varnothing\iff$ mọi tập mở $V\neq\varnothing$ chứa một tập mở $U\ne\varnothing$ với $U\cap A=\varnothing$.`, [
  Tr("Chiều ⇒: chọn U?", r`$U=V-\overline A=V\cap(X-\overline A)$: mở, và khác rỗng vì $V\not\subset\overline A$.`, r`$U=V-\overline A$`,
    X(r`$U=V-A$.`, r`Chưa chắc mở vì $A$ chưa chắc đóng.`)),
  Tr("Chiều ⇐: phản chứng?", r`Lấy $V=\operatorname{Int}\overline A\ne\varnothing$. Có $U\subset V\subset\overline A$ mở, khác rỗng, $U\cap A=\varnothing$. Nhưng điểm của $U$ là điểm dính của $A$, vô lí.`, r`$V=\operatorname{Int}\overline A$, $U\subset\overline A$ mà không cắt $A$: vô lí`,
    X(r`Lấy $V=X$.`, r`Chỉ cho một $U$ nào đó, không mâu thuẫn. Phải chọn $V$ nằm trong $\overline A$.`))
], [B(r`Ví dụ?`, r`$\mathbb Z$ không đâu trù mật trong $\mathbb R$. Còn $\mathbb Q$ thì $\operatorname{Int}\mathbb Q=\varnothing$ nhưng $\operatorname{Int}\overline{\mathbb Q}=\mathbb R$, nên $\mathbb Q$ không phải tập không đâu trù mật.`)]);

/* ===== DÃY, ÁNH XẠ LIÊN TỤC ===== */
Dg("dd1", "cau-75", "Bài tập", "Tiêu chuẩn dãy con của dãy con", "Câu 74, 75", "59–60", r`Mọi dãy con của $(x_n)$ đều có một dãy con hội tụ về $x$. Chứng minh $x_n\to x$.`, [
  Tr(r`Giả sử $x_n\not\to x$?`, r`Có tập mở $U\ni x$ và vô hạn $n$ với $x_n\notin U$: được dãy con nằm ngoài $U$.`, r`Dãy con nằm hẳn ngoài $U\ni x$`,
    X(r`Mọi tập mở $U\ni x$ đều có vô hạn $n$ với $x_n\notin U$.`, r`Phủ định sai: chỉ cần **một** $U$.`)),
  Tr("Mâu thuẫn?", r`Dãy con này không có dãy con nào hội tụ về $x$, vì mọi số hạng đều ở ngoài $U$.`, r`Dãy con của nó cũng ngoài $U$`,
    X(r`Dãy con này hội tụ về $x$ theo giả thiết.`, r`Giả thiết chỉ cho một dãy con **của nó** hội tụ.`))
], [B(r`Hay dùng khi nào?`, r`Trong không gian **metric** compact: nếu mọi dãy con hội tụ của $(x_n)$ đều có giới hạn $x$ thì $x_n\to x$. Trong không gian topo compact bất kỳ, một dãy có thể không có dãy con hội tụ, nên không dùng được.`)]);

Dg("dd1", "cau-78", "Bài tập", "Tập đóng qua dãy trong không gian DD1", "Câu 76, 78", "60", r`$X$ là DD1. $A$ đóng $\iff$ mọi dãy trong $A$ hội tụ về $x$ thì $x\in A$.`, [
  Tr("Chiều nào không cần DD1?", r`Chiều ⇒: $x_n\in A$, $x_n\to x$ thì $x\in\overline A=A$.`, r`⇒ đúng trong mọi không gian`,
    X(r`Chiều ⇐.`, r`Chiều này phải dựng dãy. Bỏ DD1 thì có thể sai.`, "bu-dem-duoc")),
  Tr("Chiều ⇐?", r`Cho $x\in\overline A$. DD1 cho dãy trong $A$ hội tụ về $x$ (Câu 77), nên $x\in A$. Vậy $\overline A=A$.`, r`$x\in\overline A$ ⇒ có dãy (Câu 77) ⇒ $x\in A$`,
    X(r`Cho $x\in A$, có dãy hằng hội tụ về $x$.`, r`Không cho thông tin gì. Phải bắt đầu từ $x\in\overline A$.`))
], [B(r`Bỏ DD1?`, r`Sai: $\mathbb R$ bù đếm được, $A=\mathbb R-\{0\}$ giữ mọi giới hạn dãy mà không đóng.`, "bu-dem-duoc")]);

Dg("lientuc", "cau-90", "Bài tập", "Hai topo làm mọi ánh xạ liên tục", "Câu 90, 96", "63, 64", r`$f:X\to Y$ tùy ý. Topo nào trên $X$ hoặc trên $Y$ làm $f$ chắc chắn liên tục?`, [
  Tr("Trên X?", r`Topo rời rạc: mọi $f^{-1}(V)$ đều mở.`, r`$X$ rời rạc`,
    X(r`Topo thô.`, r`Khi đó $f^{-1}(V)$ chỉ mở nếu là $\varnothing$ hoặc $X$, rất khó liên tục.`)),
  Tr("Trên Y?", r`Topo thô: chỉ phải kiểm tra $f^{-1}(\varnothing)=\varnothing$ và $f^{-1}(Y)=X$.`, r`$Y$ thô`,
    X(r`Topo rời rạc.`, r`Khi đó phải kiểm tra mọi tập con của $Y$.`))
], [B(r`Quy tắc nhớ?`, r`Nguồn càng nhiều tập mở, đích càng ít tập mở thì càng dễ liên tục.`)]);

Dg("dd1", "cau-97", "Bài tập", "{f = g} đóng, bản dùng dãy", "Câu 33, 97", "37, 64", r`$X$ là DD1, mỗi dãy trong $Y$ có không quá một giới hạn, $f,g:X\to Y$ liên tục. Chứng minh $A=\{x\mid f(x)=g(x)\}$ đóng.`, [
  Tr("Vì sao được dùng dãy?", r`$X$ là DD1, nên chỉ cần chứng minh $A$ giữ mọi giới hạn dãy (Câu 78).`, r`DD1 ⇒ kiểm tra bằng dãy`,
    X(r`Vì $Y$ có giới hạn dãy duy nhất.`, r`Điều kiện dùng dãy để chứng minh tập đóng nằm ở không gian **chứa tập đó**, là $X$.`)),
  Tr(r`Cho $x_n\in A$, $x_n\to x$?`, r`$f(x_n)\to f(x)$, $g(x_n)\to g(x)$, mà $f(x_n)=g(x_n)$: cùng một dãy trong $Y$ có hai giới hạn, nên $f(x)=g(x)$.`, r`Cùng dãy ⇒ $f(x)=g(x)$`,
    Th(r`$f(x_n)=g(x_n)$ nên $f(x)=g(x)$ do liên tục.`, r`Đúng, còn thiếu lí do: giới hạn của một dãy trong $Y$ là duy nhất.`))
], [B(r`So với Câu 93?`, r`Câu 93 yêu cầu $Y$ là $T_2$ và $X$ bất kỳ. Ở đây $Y$ yếu hơn $T_2$, bù lại $X$ phải DD1.`)]);

Dg("lientuc", "cau-98", "Bài tập", "Từ g∘f liên tục suy ra f hoặc g", "Câu 98", "64–65", r`$g\circ f$ liên tục. (a) $g$ đơn ánh, mở thì $f$ liên tục. (b) $f$ toàn ánh, mở thì $g$ liên tục.`, [
  Tr("Ý (a): cho V mở trong Y. Viết f⁻¹(V) qua g∘f?", r`$f^{-1}(V)=(g\circ f)^{-1}(g(V))$, nhờ $g$ đơn ánh. $g(V)$ mở vì $g$ mở.`, r`$f^{-1}(V)=(g\circ f)^{-1}(g(V))$`,
    X(r`$f^{-1}(V)=(g\circ f)^{-1}(V)$.`, r`$V\subset Y$ còn $(g\circ f)^{-1}$ nhận tập con của $Z$.`)),
  Tr("Đơn ánh dùng ở đâu?", r`$g(f(x))\in g(V)$ kéo theo $f(x)\in V$.`, r`$g(f(x))\in g(V)$ ⇒ $f(x)\in V$`,
    X(r`Để $g(V)$ mở.`, r`Đó là nhờ $g$ là ánh xạ mở.`)),
  Tr("Ý (b): cho W mở trong Z?", r`$g^{-1}(W)=f\big((g\circ f)^{-1}(W)\big)$, nhờ $f$ toàn ánh; mở vì $f$ mở.`, r`$g^{-1}(W)=f((g\circ f)^{-1}(W))$`,
    X(r`$g^{-1}(W)=f^{-1}((g\circ f)^{-1}(W))$.`, r`$(g\circ f)^{-1}(W)\subset X$, phải đẩy xuôi sang $Y$ bằng $f$.`))
], [B(r`Bỏ giả thiết thì sao?`, r`$g$ hằng thì $g\circ f$ luôn liên tục dù $f$ bất kỳ.`)]);

Dg("lientuc", "cau-101", "Bài tập", "Topo mạnh nhất làm hai ánh xạ liên tục", "Câu 101", "65", r`$f:(X,\mathcal T_1)\to Z$, $g:(Y,\mathcal T_2)\to Z$. Tìm topo mạnh nhất trên $Z$ để cả $f$ và $g$ liên tục.`, [
  Tr("Ứng viên?", r`$\mathcal T=\{W\subset Z\mid f^{-1}(W)\in\mathcal T_1\text{ và }g^{-1}(W)\in\mathcal T_2\}$.`, r`Các $W$ có cả hai ảnh ngược mở`,
    X(r`$\{W\mid f^{-1}(W)\in\mathcal T_1\text{ hoặc }g^{-1}(W)\in\mathcal T_2\}$.`, r`Với "hoặc" thì có $W$ làm một ánh xạ không liên tục.`)),
  Tr("Vì sao là topo?", r`Là giao của hai topo ở Câu 100 (một cho $f$, một cho $g$), mà giao các topo là topo (Câu 72).`, r`Giao hai topo của Câu 100`,
    X(r`Là hợp của hai topo.`, r`Hợp của hai topo chưa chắc là topo.`)),
  Tr("Vì sao mạnh nhất?", r`Topo $\mathcal T'$ nào làm $f,g$ liên tục thì mọi $W\in\mathcal T'$ có cả hai ảnh ngược mở, nên $\mathcal T'\subset\mathcal T$.`, r`$\mathcal T'\subset\mathcal T$`,
    X(r`Vì $\mathcal T$ là giao nên nhỏ nhất.`, r`Nhầm: phải so với mọi topo làm cả hai ánh xạ liên tục.`))
], [B(r`Với một họ ánh xạ?`, r`Làm y như vậy, giao theo mọi ánh xạ trong họ.`)]);

Dg("lientuc", "cau-102", "Bài tập", "Ánh xạ mở, đóng qua phần trong, bao đóng", "Câu 102", "65", r`(a) $f$ mở $\iff f(\operatorname{Int}A)\subset\operatorname{Int}f(A)$ với mọi $A$. (b) $f$ đóng $\iff\overline{f(A)}\subset f(\overline A)$ với mọi $A$.`, [
  Tr("Ý (a), chiều ⇒?", r`$f(\operatorname{Int}A)$ mở và nằm trong $f(A)$, nên nằm trong tập mở lớn nhất $\operatorname{Int}f(A)$.`, r`Tập mở nằm trong $f(A)$ ⇒ nằm trong $\operatorname{Int}f(A)$`,
    X(r`$f(\operatorname{Int}A)=\operatorname{Int}f(A)$.`, r`Chỉ có $\subset$. $f(x)=0$ từ $\mathbb R$ lên $\{0\}$, $A=\{0\}$: vế trái $\varnothing$, vế phải $\{0\}$.`)),
  Tr("Ý (a), chiều ⇐?", r`Lấy $A$ mở: $f(A)=f(\operatorname{Int}A)\subset\operatorname{Int}f(A)$, nên $f(A)$ mở.`, r`$A$ mở ⇒ $f(A)\subset\operatorname{Int}f(A)$`,
    X(r`Lấy $A=X$.`, r`Chỉ cho $f(X)$ mở. Phải lấy $A$ mở tùy ý.`)),
  Tr("Ý (b)?", r`⇒: $f(\overline A)$ đóng, chứa $f(A)$ nên chứa $\overline{f(A)}$. ⇐: lấy $A$ đóng.`, r`$f(\overline A)$ đóng chứa $f(A)$; ngược lại lấy $A$ đóng`,
    X(r`$f$ liên tục cũng cho bao hàm này.`, r`Liên tục cho chiều ngược: $f(\overline A)\subset\overline{f(A)}$.`))
], [B(r`Vừa liên tục vừa đóng?`, r`$f(\overline A)=\overline{f(A)}$ với mọi $A$.`)]);

Dg("lientuc", "cau-103", "Bài tập", "g∘f mở, f toàn ánh liên tục thì g mở", "Câu 103", "65", r`$f:X\to Y$ toàn ánh, liên tục; $g:Y\to Z$; $g\circ f$ là ánh xạ mở. Chứng minh $g$ là ánh xạ mở.`, [
  Tr("Cho V mở trong Y. Viết g(V)?", r`$g(V)=(g\circ f)(f^{-1}(V))$, vì $f(f^{-1}(V))=V$ do $f$ toàn ánh.`, r`$g(V)=(g\circ f)(f^{-1}(V))$`,
    X(r`$g(V)=(g\circ f)(V)$.`, r`$V\subset Y$, còn $g\circ f$ nhận tập con của $X$.`)),
  Tr("Vì sao mở?", r`$f^{-1}(V)$ mở vì $f$ liên tục, rồi $g\circ f$ mở.`, r`$f^{-1}(V)$ mở, $g\circ f$ mở`,
    X(r`Vì $g$ liên tục.`, r`Không cho $g$ liên tục, và liên tục không cho ánh xạ mở.`))
], [B(r`Thay "mở" bằng "đóng"?`, r`Đúng, lập luận y hệt với $F$ đóng.`)]);

Dg("lientuc", "cau-104", "Bài tập", "ℝ đồng phôi với (−1, 1)", "Câu 104", "65", r`$f:\mathbb R\to(-1,1)$, $f(x)=\frac x{1+|x|}$. Chứng minh $f$ là phép đồng phôi.`, [
  Tr("Hàm ngược?", r`$g(y)=\frac y{1-|y|}$ với $|y|<1$.`, r`$g(y)=\frac y{1-|y|}$`,
    X(r`$g(y)=\frac y{1+|y|}$.`, r`Thử $y=\frac12$: $f(1)=\frac12$ nên $g(\frac12)$ phải bằng 1, mà công thức này cho $\frac13$.`)),
  Tr("Tìm bằng cách nào?", r`$x$ và $y$ cùng dấu, $|y|=\frac{|x|}{1+|x|}$ nên $|x|=\frac{|y|}{1-|y|}$.`, r`Lấy trị tuyệt đối, giữ dấu`,
    X(r`Bỏ trị tuyệt đối cho gọn rồi giải.`, r`Mất trường hợp $x<0$.`)),
  Tr("Kết luận?", r`$f$, $g$ liên tục (mẫu khác 0) và $g\circ f$, $f\circ g$ là đồng nhất.`, r`$f,g$ liên tục, là ngược của nhau`,
    Th(r`$f$ là song ánh liên tục.`, r`Đúng nhưng chưa đủ theo định nghĩa: phải thêm hàm ngược liên tục.`))
], [B(r`Rút ra điều gì?`, r`"Bị chặn" và "đầy đủ" không phải tính chất topo: $\mathbb R$ đầy đủ, không bị chặn; $(-1,1)$ ngược lại.`)]);

Dg("lientuc", "cau-106", "Bài tập", "T₂ và khả li trong không gian con", "Câu 105, 106", "67", r`(a) $X$ là $T_2$ thì $D\subset X$ là $T_2$. (b) $X$ khả li, $D$ **mở** thì $D$ khả li.`, [
  Tr("Ý (a)?", r`Tách $x,y$ trong $X$ bằng $U,V$, rồi dùng $U\cap D$, $V\cap D$.`, r`$U\cap D$, $V\cap D$`,
    X(r`$U,V$ mở trong $X$ nên cũng mở trong $D$.`, r`$U$ chưa chắc nằm trong $D$. Phải giao với $D$.`)),
  Tr("Ý (b): S đếm được, trù mật trong X?", r`$S\cap D$ trù mật trong $D$: tập mở khác rỗng $W$ của $D$ cũng mở trong $X$ nên cắt $S$.`, r`$S\cap D$; $W$ mở trong $D$ ⇒ mở trong $X$`,
    X(r`$S\cap D$ trù mật với mọi $D$.`, r`Sai khi $D$ không mở: $S=\mathbb Q$, $D=\mathbb R-\mathbb Q$ thì $S\cap D=\varnothing$.`))
], [B(r`Bỏ "$D$ mở"?`, r`Sai: $\mathbb R$ với các tập chứa 0 khả li, nhưng $\mathbb R-\{0\}$ rời rạc, không đếm được.`, "chua-a"),
    B(r`Nếu $X$ là không gian metric **khả li**?`, r`Mọi không gian con của $X$ đều khả li: trong không gian metric, khả li tương đương DD2, mà DD2 truyền xuống không gian con. Không được bỏ chữ "khả li": $\mathbb R$ với metric rời rạc là không gian metric mà không khả li. Đề kỳ 1 25–26 dùng ý này cho $\mathbb R-\mathbb Q$.`)]);

Dg("lientuc", "cau-107", "Bài tập", "Liên tục là tính chất địa phương", "Câu 107, 108, 109", "68", r`$f:X\to Y$, $a\in\operatorname{Int}A$ và $f|A$ liên tục tại $a$. Chứng minh $f$ liên tục tại $a$.`, [
  Tr("Cho V ∋ f(a) mở. Giả thiết cho gì?", r`Có $G$ mở trong $X$, $a\in G$, với $f(G\cap A)\subset V$.`, r`$f(G\cap A)\subset V$, $G$ mở trong $X$`,
    Vg(r`Có $U\ni a$ mở trong $X$ với $f(U)\subset V$.`, r`Đó là điều phải chứng minh. Tập mở trong $A$ có dạng $G\cap A$.`)),
  Tr("Lấy tập mở nào của X?", r`$W=G\cap\operatorname{Int}A$: mở trong $X$, chứa $a$, $f(W)\subset f(G\cap A)\subset V$.`, r`$W=G\cap\operatorname{Int}A$`,
    X(r`$W=G\cap A$.`, r`Chưa chắc mở trong $X$ vì $A$ chưa chắc mở.`))
], [B(r`Nếu $a\in A$ nhưng không là điểm trong?`, r`Sai: $f$ bằng 0 trên $[0,\infty)$ và bằng 1 trên $(-\infty,0)$, $A=[0,\infty)$, $a=0$.`),
    B(r`Ánh xạ đóng thu hẹp có còn đóng? (Câu 108)`, r`Có, nếu $A$ đóng: tập đóng trong $A$ cũng đóng trong $X$. Tương tự cho ánh xạ mở và $A$ mở.`)]);

/* ===== COMPACT ===== */
Dg("compact", "cau-111", "Bài tập", "Mọi tập con của không gian bù hữu hạn đều compact", "Câu 111", "71", r`$X$ với topo bù hữu hạn, $A\subset X$ bất kỳ. Chứng minh $A$ compact.`, [
  Tr(r`Cho phủ mở $(V_\alpha)$ của $A\neq\varnothing$. Bắt đầu?`, r`Lấy một $V_{\alpha_0}\ne\varnothing$: phần bù hữu hạn, nên chỉ hữu hạn điểm của $A$ nằm ngoài $V_{\alpha_0}$.`, r`Một $V_{\alpha_0}$ đã chừa lại hữu hạn điểm`,
    X(r`$A$ hữu hạn nên compact.`, r`$A$ có thể vô hạn, ví dụ $A=X$.`)),
  Tr("Kết thúc?", r`Mỗi điểm còn lại lấy thêm một $V_\alpha$ chứa nó: tổng cộng hữu hạn tập.`, r`Thêm hữu hạn tập`,
    X(r`$V_{\alpha_0}$ phủ $A$.`, r`Có thể còn sót hữu hạn điểm.`))
], [B(r`Rút ra điều gì về "compact thì đóng"?`, r`Sai khi thiếu $T_2$: trên $\mathbb R$ bù hữu hạn, $(0,1)$ compact mà không đóng.`, "bu-huu-han")]);

Dg("compact", "cau-116", "Bài tập", "Compact hóa một điểm (Alexandrov)", "Câu 116", "72", r`$(X,\mathcal T)$ không compact, $Y=X\cup\{\infty\}$. Tập mở của $Y$: các $V\in\mathcal T$, và các $V\ni\infty$ có $X-V$ đóng, compact trong $X$. Chứng minh $Y$ compact, $X$ trù mật trong $Y$.`, [
  Tr("Vì sao Y compact?", r`Phủ mở nào cũng có $V_0\ni\infty$. Phần còn lại $X-V_0$ compact, rút thêm hữu hạn tập.`, r`$V_0\ni\infty$ chừa lại $X-V_0$ compact`,
    X(r`Vì $X$ compact và thêm một điểm.`, r`$X$ không compact theo giả thiết.`)),
  Tr("Hợp có tập chứa ∞ thì mở, vì sao?", r`$X-\bigcup V_\alpha=\bigcap(X-V_\alpha)$ đóng và nằm trong $X-V_0$ compact, nên compact.`, r`Đóng trong compact thì compact`,
    X(r`Giao các tập compact luôn compact.`, r`Cần tập đóng (hoặc $T_2$). Ở đây dùng "đóng trong compact".`)),
  Tr("Vì sao X trù mật?", r`Tập mở $V\ni\infty$ có $X-V$ compact nên khác $X$, do đó $V\cap X\neq\varnothing$.`, r`$X$ không compact ⇒ $X-V\ne X$ ⇒ $V\cap X\neq\varnothing$`,
    X(r`Vì $X$ mở trong $Y$.`, r`Tập mở chưa chắc trù mật. Phải dùng $X$ không compact.`))
], [B(r`Nếu $X$ đã compact?`, r`$\{\infty\}$ là tập mở (vì $X-\{\infty\}=X$ compact, đóng), nên $X$ không trù mật.`),
    B(r`Ví dụ?`, r`$X=\mathbb R$ cho $Y$ đồng phôi với đường tròn. Munkres (§3-8) dành tên one-point compactification cho trường hợp $X$ là $T_2$, compact địa phương, không compact; khi đó $Y$ là $T_2$. Bài này không giả thiết như vậy, nên $Y$ có thể không $T_2$.`)]);

Dg("compact", "giao-huu-han", "Định lí", "Compact qua tính giao hữu hạn", "Munkres, §3-5", "ngoài giáo trình", r`$X$ compact $\iff$ mọi họ tập đóng mà giao hữu hạn nào cũng khác rỗng thì giao cả họ khác rỗng.`, [
  Tr("Dịch phủ mở sang tập đóng?", r`$(V_\alpha)$ phủ $X\iff\bigcap(X-V_\alpha)=\varnothing$.`, r`Phủ $X$ ⇔ giao các phần bù rỗng`,
    X(r`$(V_\alpha)$ phủ $X\iff\bigcup(X-V_\alpha)=\varnothing$.`, r`De Morgan: phần bù của hợp là **giao** các phần bù.`)),
  Tr("Compact dịch thành gì?", r`"Giao cả họ rỗng thì có hữu hạn tập đã có giao rỗng." Phản đảo chính là mệnh đề cần chứng minh.`, r`Phản đảo của "phủ có phủ con hữu hạn"`,
    L(r`"Giao cả họ khác rỗng thì mọi giao hữu hạn khác rỗng."`, r`Câu này luôn đúng, không cần compact, nên không phải bản dịch của "compact".`))
], [B(r`Liên hệ với Câu 115?`, r`Họ lồng nhau, khác rỗng thì giao hữu hạn nào cũng khác rỗng, nên Câu 115 là trường hợp riêng.`)]);

/* ===== NGOÀI GIÁO TRÌNH, ĐÃ TỪNG RA THI ===== */
Dg("docthem", "topo-tich", "Định nghĩa", "Topo tích trên X × Y", "Munkres, §2-4", "ngoài giáo trình", r`$X,Y$ là không gian topo. Topo tích trên $X\times Y$ là gì?`, [
  Tr("Cơ sở của topo tích?", r`Các tập $U\times V$ với $U$ mở trong $X$, $V$ mở trong $Y$.`, r`Cơ sở: $U\times V$`,
    X(r`Tập mở của $X\times Y$ chính là các tập $U\times V$.`, r`Đó chỉ là cơ sở. Hợp hai hình chữ nhật mở thường không phải hình chữ nhật.`)),
  Tr("W mở khi nào?", r`Mỗi $(x,y)\in W$ có $U\ni x$, $V\ni y$ mở với $U\times V\subset W$.`, r`Mỗi điểm có hộp $U\times V\subset W$`,
    X(r`Mỗi $(x,y)\in W$ có $U\ni x$ mở với $U\times Y\subset W$.`, r`Quá mạnh: hình tròn mở trong $\mathbb R^2$ không thỏa.`)),
  Tr("Vì sao các U × V là cơ sở?", r`$(U_1\times V_1)\cap(U_2\times V_2)=(U_1\cap U_2)\times(V_1\cap V_2)$, lại thuộc họ.`, r`Giao hai hộp là một hộp`,
    X(r`Hợp hai hộp là một hộp.`, r`Sai, và cũng không cần.`))
], [B(r`Với không gian metric?`, r`Topo tích trùng với topo sinh bởi metric tích $d_\infty$: $B((x,y),r)=B(x,r)\times B(y,r)$.`)]);

Dg("docthem", "chieu-tich", "Định lí", "Phép chiếu và ánh xạ vào tích", "Munkres, §2-7", "ngoài giáo trình", r`Trên $X\times Y$ với topo tích: (a) $p_1,p_2$ liên tục; (b) $f:Z\to X\times Y$ liên tục $\iff p_1\circ f$ và $p_2\circ f$ liên tục.`, [
  Tr("Ý (a)?", r`$p_1^{-1}(U)=U\times Y$, mở vì là một tập của cơ sở.`, r`$p_1^{-1}(U)=U\times Y$`,
    X(r`$p_1^{-1}(U)=U$.`, r`$U\subset X$, còn ảnh ngược phải nằm trong $X\times Y$.`)),
  Tr("Ý (b), chiều ⇒?", r`Hợp của hai ánh xạ liên tục.`, r`Hợp thành`,
    X(r`Vì $f$ là toàn ánh.`, r`Không liên quan.`)),
  Tr("Ý (b), chiều ⇐: kiểm tra trên tập nào?", r`Trên cơ sở: $f^{-1}(U\times V)=(p_1\circ f)^{-1}(U)\cap(p_2\circ f)^{-1}(V)$, mở.`, r`$f^{-1}(U\times V)=(p_1f)^{-1}(U)\cap(p_2f)^{-1}(V)$`,
    X(r`$f^{-1}(U\times V)=(p_1\circ f)^{-1}(U)\cup(p_2\circ f)^{-1}(V)$.`, r`Phải thỏa **cả hai** tọa độ nên là giao.`))
], [B(r`Ra ở đâu?`, r`Đề kỳ 1 20–21, bài 2.`),
    B(r`Liên tục theo từng biến có đủ để $h:X\times Y\to Z$ liên tục?`, r`Không: $h(x,y)=\frac{xy}{x^2+y^2}$, $h(0,0)=0$ liên tục theo từng biến mà gián đoạn tại $(0,0)$.`)]);

Dg("docthem", "do-thi-t2", "Bài tập", "Đồ thị đóng trong topo tích", "Munkres, §3-5 (bài tập)", "ngoài giáo trình", r`$f:X\to Y$ liên tục, $Y$ là $T_2$. Chứng minh $G_f$ đóng trong $X\times Y$ (topo tích).`, [
  Tr(r`Cho $(x,y)\notin G_f$?`, r`$y\neq f(x)$. Tách trong $Y$: $V\ni y$, $W\ni f(x)$ mở, rời nhau.`, r`$y\neq f(x)$, tách $V\ni y$, $W\ni f(x)$`,
    X(r`Lấy dãy trong $G_f$ hội tụ về $(x,y)$.`, r`Không gian topo bất kỳ không cho dùng dãy.`)),
  Tr(r`Hộp mở nào tránh $G_f$?`, r`$f^{-1}(W)\times V$: nếu $(z,f(z))$ thuộc hộp thì $f(z)\in W\cap V=\varnothing$.`, r`$f^{-1}(W)\times V$`,
    X(r`$f^{-1}(V)\times W$.`, r`Không chứa $(x,y)$: $x\in f^{-1}(W)$ và $y\in V$.`))
], [B(r`Thay "$Y$ là $T_2$" bằng "$X$ là DD1 và mọi dãy trong $Y$ có không quá một giới hạn" (đề kỳ 1 19–20, bài 4 ii)?`, r`**Không còn đúng** với topo tích. Có phản ví dụ với $X$ là không gian metric. Một cách đủ để sửa là thêm giả thiết $Y$ là DD1, khi đó $Y$ là $T_2$ theo Câu 80.`, "do-thi-khong-dong")]);

Dg("docthem", "duong-cheo-t2", "Bài tập", "T₂ khi và chỉ khi đường chéo đóng", "Munkres, §2-6 (bài tập)", "ngoài giáo trình", r`$X$ là $T_2\iff\Delta=\{(x,x)\mid x\in X\}$ đóng trong $X\times X$.`, [
  Tr("Dịch U ∩ V = ∅ sang tích?", r`$U\cap V=\varnothing\iff(U\times V)\cap\Delta=\varnothing$.`, r`$U\cap V=\varnothing$ ⇔ $U\times V$ tránh $\Delta$`,
    X(r`$U\cap V=\varnothing\iff U\times V=\varnothing$.`, r`$(0,1)\times(2,3)$ khác rỗng.`)),
  Tr("Hai chiều?", r`$x\neq y$ nghĩa là $(x,y)\notin\Delta$. Tách được $x,y$ khi và chỉ khi có hộp mở quanh $(x,y)$ tránh $\Delta$.`, r`$(x,y)\notin\Delta$ có hộp tránh $\Delta$ ⇔ tách được`,
    Th(r`$\Delta$ đóng vì là đồ thị của ánh xạ đồng nhất.`, r`Đúng cho chiều ⇒: khi $X$ là $T_2$, đồ thị của ánh xạ đồng nhất đóng. Chưa cho chiều ⇐.`))
], [B(r`Suy ra Câu 93 thế nào?`, r`$\{f=g\}=h^{-1}(\Delta)$ với $h=(f,g):X\to Y\times Y$ liên tục.`)]);

Dg("docthem", "t2-qua-anh-xa-mo", "Bài tập", "Ảnh T₂ qua ánh xạ mở", "Đề kỳ 1 21–22, câu 5", "ngoài giáo trình", r`$f:X\to Y$ toàn ánh, mở; $A=\{(x_1,x_2)\mid f(x_1)=f(x_2)\}$ đóng trong $X\times X$. Chứng minh $Y$ là $T_2$.`, [
  Tr("Cho y₁ ≠ y₂ trong Y. Kéo về?", r`Toàn ánh cho $x_1,x_2$ với $f(x_i)=y_i$. Khi đó $(x_1,x_2)\notin A$.`, r`$f(x_i)=y_i$ ⇒ $(x_1,x_2)\notin A$`,
    X(r`$f^{-1}(y_1)$, $f^{-1}(y_2)$ đóng, rời nhau nên tách được.`, r`$X$ không cho tính chất tách nào.`)),
  Tr("Dùng A đóng?", r`Có $U_1\ni x_1$, $U_2\ni x_2$ mở với $(U_1\times U_2)\cap A=\varnothing$.`, r`Hộp $U_1\times U_2$ tránh $A$`,
    X(r`Có $U_1$, $U_2$ rời nhau.`, r`Chưa đủ: hai điểm khác nhau của $U_1$, $U_2$ vẫn có thể có cùng ảnh.`)),
  Tr("Kết thúc?", r`$f(U_1)$, $f(U_2)$ mở vì $f$ mở, và rời nhau: nếu $f(u_1)=f(u_2)$ thì $(u_1,u_2)\in A$.`, r`$f(U_1),f(U_2)$ mở, rời nhau`,
    X(r`$f(U_1)\cap f(U_2)=f(U_1\cap U_2)=\varnothing$.`, r`Ảnh xuôi không giữ giao.`))
], [B(r`$f$ có cần liên tục không?`, r`Không. Chứng minh chỉ dùng toàn ánh, ánh xạ mở và $A$ đóng.`)]);

Dg("docthem", "topo-yeu-nhat", "Định lí", "Topo yếu nhất làm một họ ánh xạ liên tục", "Đề kỳ 2 20–21, câu 1", "ngoài giáo trình", r`$f_\alpha:X\to(X_\alpha,\mathcal T_\alpha)$, $\alpha\in I$. Tìm topo yếu nhất $\mathcal T$ trên $X$ để mọi $f_\alpha$ liên tục, và một cơ sở của nó.`, [
  Tr("Những tập nào bắt buộc mở?", r`Mọi $f_\alpha^{-1}(G_\alpha)$ với $G_\alpha\in\mathcal T_\alpha$, nên mọi giao **hữu hạn** của chúng.`, r`Các $f_\alpha^{-1}(G_\alpha)$ và giao hữu hạn`,
    X(r`Mọi giao tùy ý của các $f_\alpha^{-1}(G_\alpha)$.`, r`Topo chỉ kín với giao hữu hạn.`)),
  Tr("Cơ sở?", r`$\mathcal B=\{\bigcap_{\alpha\in H}f_\alpha^{-1}(G_\alpha)\mid H\subset I\text{ hữu hạn}\}$, quy ước $H=\varnothing$ cho giao bằng $X$. Giao hai tập của $\mathcal B$ lại thuộc $\mathcal B$, và $X\in\mathcal B$.`, r`$\mathcal B$: các giao hữu hạn (kể cả giao rỗng $=X$); kín với giao`,
    X(r`Các $f_\alpha^{-1}(G_\alpha)$ đã là cơ sở.`, r`Giao của hai tập ứng với $\alpha\neq\beta$ thường không chứa tập nào dạng $f_\gamma^{-1}(G_\gamma)$. Họ này chỉ là tiền cơ sở.`)),
  Tr("Vì sao yếu nhất?", r`Đặt $\mathcal T$ là các hợp tập thuộc $\mathcal B$. Topo $\mathcal T'$ nào làm mọi $f_\alpha$ liên tục cũng chứa $\mathcal B$, nên chứa $\mathcal T$.`, r`$\mathcal B\subset\mathcal T'$ ⇒ $\mathcal T\subset\mathcal T'$`,
    Th(r`Vì $\mathcal T$ là topo.`, r`Mới xong một nửa. Phải so với mọi topo khác thỏa yêu cầu.`))
], [B(r`Ví dụ quen thuộc?`, r`Topo tích trên $X\times Y$ là topo yếu nhất làm $p_1,p_2$ liên tục.`),
  B(r`$I=\varnothing$ thì được topo nào?`, r`Không có điều kiện gì nên topo yếu nhất là topo thô $\{\varnothing,X\}$.`, "tho")]);

Dg("docthem", "hoi-tu-topo-yeu", "Bài tập", "Hội tụ trong topo yếu nhất", "Đề kỳ 2 20–21, câu 2", "ngoài giáo trình", r`$\mathcal T$ là topo yếu nhất trên $X$ làm mọi $f_\alpha:X\to\mathbb R$ liên tục. Chứng minh $x_n\to x$ theo $\mathcal T\iff f_\alpha(x_n)\to f_\alpha(x)$ với mọi $\alpha$.`, [
  Tr("Chiều ⇒?", r`$f_\alpha$ liên tục nên giữ giới hạn dãy.`, r`$f_\alpha$ liên tục`,
    X(r`Vì $\mathcal T$ yếu nhất.`, r`Chiều này chỉ cần $f_\alpha$ liên tục.`)),
  Tr("Chiều ⇐: cho U ∋ x mở. Thu về cơ sở?", r`Có $x\in\bigcap_{\alpha\in H}f_\alpha^{-1}(G_\alpha)\subset U$ với $H$ hữu hạn.`, r`Thu về giao hữu hạn trong cơ sở`,
    X(r`$U=f_\alpha^{-1}(G)$ với một $\alpha$.`, r`Tập mở tổng quát là hợp các giao hữu hạn.`)),
  Tr("Chọn n₀?", r`Mỗi $\alpha\in H$ có $n_\alpha$ để $f_\alpha(x_n)\in G_\alpha$ khi $n\ge n_\alpha$. Lấy $n_0=\max_{\alpha\in H}n_\alpha$.`, r`$n_0=\max_{\alpha\in H}n_\alpha$, $H$ hữu hạn`,
    X(r`$n_0=\max_{\alpha\in I}n_\alpha$.`, r`$I$ có thể vô hạn nên max có thể không tồn tại. Tính hữu hạn của $H$ là mấu chốt.`))
], [B(r`Ví dụ?`, r`Với $f_t(x)=x(t)$ trên tập các hàm $[0,1]\to\mathbb R$: hội tụ theo topo yếu nhất chính là hội tụ từng điểm.`),
  B(r`$H=\varnothing$ thì sao, và có cần $X_\alpha=\mathbb R$ không?`, r`$H=\varnothing$ thì tập cơ sở là cả $X$, lấy $n_0=1$. Chứng minh chỉ dùng tập mở, nên đúng với $f_\alpha:X\to X_\alpha$ vào không gian topo bất kỳ.`)]);

Dg("docthem", "tich-lien-thong", "Định lí", "Tích hai tập liên thông", "Munkres, §3-1; đề hè 18–19, câu 1", "ngoài giáo trình", r`$A\subset X$, $B\subset Y$ liên thông, khác rỗng. Chứng minh $A\times B$ liên thông trong topo tích.`, [
  Tr("Bổ đề cần có?", r`Hợp các tập liên thông có một điểm chung là liên thông.`, r`Hợp các tập liên thông chung một điểm`,
    X(r`Hợp các tập liên thông là liên thông.`, r`Thiếu điểm chung: $(0,1)\cup(2,3)$.`)),
  Tr("Vì sao bổ đề đúng?", r`Giả sử $U,V$ tách hợp và điểm chung $p\in U$. Mỗi tập liên thông chứa $p$ nên nằm trọn trong $U$, vậy $V$ không cắt hợp, vô lí.`, r`Tập nào cũng nằm trọn về phía chứa $p$`,
    Th(r`Vì các tập chồng lên nhau.`, r`Trực giác đúng. Phải lập luận theo cặp tập mở tách.`)),
  Tr("Dựng các tập?", r`Cố định $b\in B$. Với $x\in A$, đặt $T_x=(A\times\{b\})\cup(\{x\}\times B)$: hai thanh liên thông chung điểm $(x,b)$.`, r`$T_x=(A\times\{b\})\cup(\{x\}\times B)$`,
    X(r`$T_x=\{x\}\times B$.`, r`Các thanh đứng này rời nhau, không có điểm chung.`)),
  Tr("Kết thúc?", r`Mọi $T_x$ chứa $A\times\{b\}\neq\varnothing$, và $\bigcup_{x\in A}T_x=A\times B$.`, r`Các $T_x$ chung $A\times\{b\}$, hợp là $A\times B$`,
    X(r`Vì $A\times B$ là tích hai khoảng.`, r`$A$, $B$ không nhất thiết là khoảng của $\mathbb R$.`))
], [B(r`Vì sao $A\times\{b\}$ liên thông?`, r`Là ảnh của $A$ qua ánh xạ liên tục $x\mapsto(x,b)$.`),
  B(r`Nếu $A$ hoặc $B$ rỗng?`, r`$A\times B=\varnothing$. Theo định nghĩa đang dùng, tập rỗng liên thông vì không tách được thành hai tập khác rỗng.`)]);
