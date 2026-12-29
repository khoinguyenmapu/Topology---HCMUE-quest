// LỚP 1: ĐƯỜNG ĐI (lấy từ giáo trình). Thêm một định lý = thêm một mục vào mảng này, không cần sửa app.js.
// tram[i] = { hoi, dung, nhan, sai: [{ t, vi, kieu }] }
//   dung: bước đúng;  nhan: ý ngắn để nhớ (dùng ở chế độ Sương mù)
//   kieu: "sai" (mặc định), "lech" = đúng nhưng chưa phải bước này, "thieu" = đúng nhưng thiếu lí do,
//         "vong" = vòng tròn, "khac" = hướng khác, đúng, được đi tiếp
// Công thức viết giữa dấu $...$ ; dùng String.raw nên gõ LaTeX bình thường.
const r = String.raw;
window.TQ = window.TQ || {};
// Cụm hiện theo thứ tự này trong Phòng Đường đi. Mỗi đường ghi cum: "id-cum". Cụm chưa có đường nào thì hiện "Đang soạn".
TQ.cum = [
  { id: "ham", ten: "Dãy hàm trên C[a,b], Cauchy, đầy đủ" },
  { id: "tapla", ten: "Họ tập lạ, trù mật, khả li" },
  { id: "lientuc", ten: "Ánh xạ liên tục, không gian con" },
  { id: "dd1", ten: "DD1 và tiêu chuẩn dãy" },
  { id: "compact", ten: "T₂ và compact" },
  { id: "htbc", ten: "Compact metric, hoàn toàn bị chặn" },
  { id: "tich", ten: "Không gian tích, đồ thị đóng" },
  { id: "metric", ten: "Metric mới, mở, đóng, bao đóng" },
  { id: "co", ten: "Ánh xạ co, Cantor, Baire" },
  { id: "nen", ten: "Nền tảng: ảnh ngược, De Morgan, đếm được" },
  { id: "lienthong", ten: "Liên thông (đọc thêm)" },
  { id: "docthem", ten: "Ngoài giáo trình, đã từng ra thi: topo tích, topo yếu nhất" }
];
// Nhãn hiện ra khi bấm vào một phương án không phải bước mẫu
TQ.kieu = {
  sai: "Ngõ cụt", vong: "Vòng tròn: đang dùng chính điều phải chứng minh",
  thieu: "Đúng, nhưng còn thiếu", lech: "Đúng, nhưng chưa phải bước này", khac: "Hướng khác, cũng đúng"
};
TQ.duong = [
{
  id: "dn-t2", cum: "compact", loai: "Định nghĩa", ten: "Không gian T₂", trang: "55", duyet: true,
  phat: r`Không gian topo $X$ là $T_2$ (Hausdorff) khi nào?`,
  tram: [
    { hoi: "Điều kiện áp dụng cho những cặp điểm nào?",
      dung: r`Với **mọi** $x\neq y$ trong $X$, tồn tại tập mở $U\ni x$ và $V\ni y$ sao cho…`,
      nhan: r`Với mọi cặp $x\ne y$: có $U\ni x$, $V\ni y$ mở`,
      sai: [{ t: r`**Tồn tại** $x\neq y$ và tập mở $U\ni x$, $V\ni y$ sao cho…`,
              vi: r`Một cặp tách được là chưa đủ. Trên $\mathbb R$ với $\mathcal T=\{\mathbb R\}\cup\{U\mid 0\notin U\}$, hai điểm 1 và 2 tách được bằng $\{1\},\{2\}$, nhưng tập mở duy nhất chứa 0 là $\mathbb R$, nên 0 không tách được khỏi điểm nào.` }] },
    { hoi: "Hai tập mở đó phải thỏa điều gì?",
      dung: r`$U\cap V=\varnothing$`,
      nhan: r`$U\cap V=\varnothing$`,
      sai: [{ t: r`$y\notin U$ và $x\notin V$`,
              vi: r`Yếu hơn $T_2$. $\mathbb R$ với topo bù hữu hạn thỏa điều này (lấy $U=\mathbb R-\{y\}$, $V=\mathbb R-\{x\}$), nhưng hai tập mở khác rỗng của nó luôn cắt nhau.` },
            { t: r`$U\neq V$`,
              vi: r`Quá yếu. Trên $\{0,1\}$ với $\mathcal T=\{\varnothing,\{0\},\{0,1\}\}$: $U=\{0\}$ và $V=\{0,1\}$ khác nhau nhưng vẫn cắt nhau.` }] }
  ],
  bo: [{ hoi: r`$\mathbb R$ với topo bù hữu hạn có $T_2$ không?`, dap: r`Không. Nếu $U,V$ mở khác rỗng thì $\mathbb R-(U\cap V)=(\mathbb R-U)\cup(\mathbb R-V)$ hữu hạn, nên $U\cap V\neq\varnothing$.`, pv: "bu-huu-han" }]
},
{
  id: "md-1-3", cum: "compact", loai: "Mệnh đề", ten: "Giới hạn duy nhất trong T₂", so: "MĐ 1.3", trang: "55", duyet: true,
  phat: r`Nếu $X$ là không gian $T_2$ thì giới hạn của một dãy, nếu có, là duy nhất.`,
  tram: [
    { hoi: "Bắt đầu thế nào?",
      dung: r`Phản chứng: giả sử $x_n\to x$, $x_n\to y$ và $x\neq y$.`,
      nhan: r`Phản chứng: hai giới hạn $x\ne y$`,
      sai: [{ t: r`Đặt $\varepsilon=\tfrac12 d(x,y)$.`, vi: r`$X$ chỉ là không gian topo, chưa có metric nào để viết $d(x,y)$. Đây là chứng minh của MĐ 5.3 (metric).` }] },
    { hoi: "Dùng giả thiết T₂ ra sao?",
      dung: r`Lấy $U\ni x$, $V\ni y$ mở với $U\cap V=\varnothing$.`,
      nhan: r`$T_2$: tách $U\ni x$, $V\ni y$, rời nhau`,
      sai: [{ kieu: "thieu", t: r`Lấy $U$ mở chứa $x$ không chứa $y$, $V$ mở chứa $y$ không chứa $x$.`, vi: r`Chưa đủ để có mâu thuẫn. Trong $\mathbb Z_+$ với topo bù hữu hạn luôn có $U,V$ như vậy, thế mà dãy $x_n=n$ hội tụ về mọi điểm.`, pv: "bu-huu-han" }] },
    { hoi: "Lấy mâu thuẫn ở đâu?",
      dung: r`$x_n\in U$ khi $n\ge n_1$, $x_n\in V$ khi $n\ge n_2$. Với $n_0=\max\{n_1,n_2\}$ thì $x_{n_0}\in U\cap V=\varnothing$, vô lí.`,
      nhan: r`$n_0=\max\{n_1,n_2\}$: $x_{n_0}\in U\cap V$, vô lí`,
      sai: [{ t: r`Chọn $n_0=\min\{n_1,n_2\}$ thì $x_{n_0}\in U\cap V$.`, vi: r`Từ $\min$ trở đi mới chỉ chắc một trong hai điều kiện đúng. Cần cả hai nên phải lấy $\max$.` }] }
  ],
  bo: [
    { hoi: r`Bỏ giả thiết $T_2$ thì sao?`, dap: r`Sai. Trong $\mathbb Z_+$ với topo bù hữu hạn, $x_n=n$ hội tụ về mọi điểm.`, pv: "bu-huu-han" },
    { hoi: r`Chiều ngược lại: mọi dãy có không quá một giới hạn thì $X$ là $T_2$?`, dap: r`Sai nói chung: $\mathbb R$ với topo bù đếm được. Đúng nếu thêm giả thiết $X$ là DD1 (Câu 80, đã ra ở đề kỳ 2 24–25).`, pv: "bu-dem-duoc" }]
},
{
  id: "dn-compact", cum: "compact", loai: "Định nghĩa", ten: "Tập compact", trang: "69", duyet: true,
  phat: r`Tập con $A$ của không gian topo $X$ là compact khi nào?`,
  tram: [
    { hoi: "Xét những phủ nào của A?",
      dung: r`**Mọi** phủ mở của $A$…`,
      nhan: r`Mọi phủ mở của $A$`,
      sai: [{ t: r`**Có một** phủ mở hữu hạn của $A$.`, vi: r`Tập nào cũng thỏa: chỉ cần lấy phủ gồm một tập là $X$. Như vậy $\mathbb R$ cũng thành compact.` }] },
    { hoi: "Mỗi phủ đó phải có gì?",
      dung: r`…đều có một phủ con **hữu hạn**.`,
      nhan: r`đều có phủ con hữu hạn`,
      sai: [{ t: r`…đều có một phủ con **đếm được**.`, vi: r`Quá yếu: $\mathbb R$ có tính chất này (nhờ cơ sở đếm được) nhưng không compact, vì phủ $\{(-n,n)\}_{n}$ không có phủ con hữu hạn.` },
            { t: r`…đều có một phủ hữu hạn **khác** gồm các tập mở.`, vi: r`Các tập được giữ lại phải lấy từ chính phủ đã cho. Nếu được chọn tập khác thì lại lấy $X$ là xong, điều kiện mất ý nghĩa.` }] }
  ],
  bo: [{ hoi: r`Chứng minh $(0,1]$ không compact bằng định nghĩa?`, dap: r`Xét phủ mở $\{(1/n,2)\}_{n\ge1}$. Hữu hạn tập trong đó có hợp là $(1/N,2)$, bỏ sót $1/N\in(0,1]$.`, pv: "nua-khoang" }]
},
{
  id: "dl-4-1-1", cum: "compact", loai: "Định lí", ten: "Đóng trong compact là compact", so: "ĐL 4.1(1)", trang: "70", duyet: true,
  phat: r`$X$ compact, $A$ đóng trong $X$. Khi đó $A$ compact.`,
  tram: [
    { hoi: "Lấy đối tượng nào trước?",
      dung: r`Lấy một phủ mở **bất kỳ** $(V_\alpha)_{\alpha\in I}$ của $A$.`,
      nhan: r`Phủ mở bất kỳ $(V_\alpha)$ của $A$`,
      sai: [{ t: r`Chọn một phủ mở hữu hạn của $A$.`, vi: r`Phải làm việc với mọi phủ mở, không được tự chọn phủ dễ.` }] },
    { hoi: "Giả thiết compact là của X, mà họ này chỉ phủ A. Làm gì?",
      dung: r`Thêm tập $X-A$ (mở vì $A$ đóng) để được một phủ mở của $X$.`,
      nhan: r`Thêm $X-A$ (mở) để phủ cả $X$`,
      sai: [{ t: r`$X$ compact nên $(V_\alpha)$ có ngay phủ con hữu hạn.`, vi: r`$(V_\alpha)$ chưa phủ $X$, nên chưa dùng được tính compact của $X$. Lập luận này không dùng "$A$ đóng", nên nếu đúng thì mọi tập con của tập compact đều compact, vô lí với $(0,1)\subset[0,1]$.` },
            { t: r`Thêm chính tập $A$ vào họ.`, vi: r`$A$ đóng, chưa chắc mở, nên họ mới không còn là phủ mở.` }] },
    { hoi: "Kết thúc thế nào?",
      dung: r`Rút phủ con hữu hạn của $X$ rồi bỏ $X-A$ đi. Các $V_{\alpha_i}$ còn lại vẫn phủ $A$ vì $X-A$ không chứa điểm nào của $A$.`,
      nhan: r`Rút hữu hạn, bỏ $X-A$: vẫn phủ $A$`,
      sai: [{ t: r`Rút phủ con hữu hạn của $X$ và giữ nguyên, kể cả $X-A$.`, vi: r`$X-A$ có thể không thuộc họ $(V_\alpha)$ ban đầu, nên đó chưa phải phủ con của phủ đã cho.` }] }
  ],
  bo: [
    { hoi: r`Bỏ giả thiết $A$ đóng?`, dap: r`Sai: $(0,1)\subset[0,1]$.`, pv: "nua-khoang" },
    { hoi: r`Bỏ giả thiết $X$ compact?`, dap: r`Sai: $\mathbb R$ đóng trong $\mathbb R$ nhưng không compact.` }]
},
{
  id: "dl-4-1-2", cum: "compact", loai: "Định lí", ten: "Compact trong T₂ thì đóng", so: "ĐL 4.1(2)", trang: "70", duyet: true,
  phat: r`$X$ là không gian $T_2$, $A$ compact trong $X$. Khi đó $A$ đóng trong $X$.`,
  tram: [
    { hoi: "Chứng minh A đóng bằng cách nào?",
      dung: r`Chứng minh $X-A$ mở: lấy $x\in X-A$ tùy ý, tìm tập mở chứa $x$ và không cắt $A$.`,
      nhan: r`Lấy $x\notin A$, tìm tập mở quanh $x$ rời $A$`,
      sai: [{ t: r`Lấy dãy $(x_n)\subset A$, $x_n\to x$ rồi chứng minh $x\in A$.`, vi: r`Tiêu chuẩn dãy chỉ chắc chắn dùng được khi có giả thiết như $X$ là DD1 (Câu 78). Ở đây $X$ chỉ được giả thiết $T_2$.`, pv: "bu-dem-duoc" },
            { t: r`Lấy một phủ mở của $A$ rồi rút phủ con hữu hạn.`, kieu: "lech", vi: r`Sẽ cần tới, nhưng lúc này chưa có phủ nào gắn với điều phải chứng minh. Phải tạo ra phủ đó từ giả thiết $T_2$.` }] },
    { hoi: "Dùng T₂ ra sao?",
      dung: r`Với mỗi $a\in A$: vì $a\neq x$ nên có $U_a\ni x$, $V_a\ni a$ mở và $U_a\cap V_a=\varnothing$.`,
      nhan: r`Mỗi $a\in A$: tách $U_a\ni x$, $V_a\ni a$`,
      sai: [{ t: r`Theo $T_2$ có $U\ni x$ và $V\supset A$ mở, rời nhau.`, vi: r`$T_2$ chỉ tách hai **điểm**. Tách một điểm với cả tập $A$ chính là điều đang phải chứng minh, và phải nhờ tính compact.` }] },
    { hoi: "Có vô số cặp như vậy. Làm gì tiếp?",
      dung: r`Họ $(V_a)_{a\in A}$ phủ $A$; do $A$ compact, $A\subset V_{a_1}\cup\dots\cup V_{a_n}$.`,
      nhan: r`$(V_a)$ phủ $A$: rút $V_{a_1},\dots,V_{a_n}$`,
      sai: [{ t: r`Đặt $U=\bigcap_{a\in A}U_a$, khỏi cần rút phủ con.`, vi: r`Giao vô hạn tập mở có thể không mở: $\bigcap_n(-1/n,1/n)=\{0\}$ trong $\mathbb R$. Tính compact có mặt chính là để đưa về giao hữu hạn.` },
            { t: r`Rút phủ con hữu hạn từ họ $(U_a)_{a\in A}$.`, vi: r`Các $U_a$ là lân cận của $x$, chưa chắc phủ được $A$. Họ phủ $A$ là $(V_a)$, vì $a\in V_a$.` }] },
    { hoi: "Tập mở quanh x là tập nào?",
      dung: r`$U=U_{a_1}\cap\dots\cap U_{a_n}$: mở, chứa $x$ và $U\cap A=\varnothing$. Vậy $X-A$ mở.`,
      nhan: r`$U=\bigcap_{i=1}^nU_{a_i}$ mở, rời $A$`,
      sai: [{ t: r`$U=U_{a_1}\cup\dots\cup U_{a_n}$`, vi: r`$U_{a_1}$ chỉ chắc chắn rời $V_{a_1}$, nó có thể cắt $V_{a_2}$ và do đó cắt $A$. Phải lấy giao để rời tất cả $V_{a_i}$.` }] }
  ],
  bo: [
    { hoi: r`Bỏ giả thiết $T_2$?`, dap: r`Sai: trong $\mathbb R$ với topo bù hữu hạn, $\mathbb Z_+$ compact nhưng không đóng.`, pv: "bu-huu-han" },
    { hoi: r`Bỏ giả thiết $A$ compact?`, dap: r`Sai: $(0,1)$ không đóng trong $\mathbb R$.`, pv: "nua-khoang" }]
},
{
  id: "dl-4-2", cum: "compact", loai: "Định lí", ten: "Ảnh liên tục của tập compact", so: "ĐL 4.2", trang: "70–71", duyet: true,
  phat: r`$f:X\to Y$ liên tục, $A$ compact trong $X$. Khi đó $f(A)$ compact trong $Y$.`,
  tram: [
    { hoi: "Bắt đầu với phủ của tập nào?",
      dung: r`Lấy phủ mở bất kỳ $(V_\alpha)$ của $f(A)$ trong $Y$.`,
      nhan: r`Phủ mở $(V_\alpha)$ của $f(A)$ trong $Y$`,
      sai: [{ t: r`Lấy phủ mở $(U_\alpha)$ của $A$ rồi xét các ảnh $f(U_\alpha)$.`, vi: r`Đi ngược chiều: cần xử lý mọi phủ mở của $f(A)$. Hơn nữa ảnh của tập mở chưa chắc mở: $x\mapsto x^2$ biến $(-1,1)$ thành $[0,1)$.` }] },
    { hoi: "Chuyển về X bằng cách nào?",
      dung: r`Các $f^{-1}(V_\alpha)$ mở vì $f$ liên tục, và chúng phủ $A$.`,
      nhan: r`Kéo về: $f^{-1}(V_\alpha)$ mở, phủ $A$`,
      sai: [{ t: r`Các $f^{-1}(V_\alpha)$ phủ $A$ vì $f$ là song ánh.`, vi: r`Không có giả thiết song ánh và cũng không cần. Với $x\in A$ thì $f(x)\in f(A)$ nằm trong một $V_{\alpha}$ nào đó, tức $x\in f^{-1}(V_{\alpha})$.` }] },
    { hoi: "Kết thúc thế nào?",
      dung: r`$A\subset\bigcup_{i=1}^n f^{-1}(V_{\alpha_i})$ do $A$ compact, suy ra $f(A)\subset\bigcup_{i=1}^n V_{\alpha_i}$.`,
      nhan: r`Rút hữu hạn ở $X$, đẩy sang: $f(A)\subset\bigcup V_{\alpha_i}$`,
      sai: [{ t: r`Vì $f(f^{-1}(V))=V$ nên $f(A)=\bigcup_{i=1}^n V_{\alpha_i}$.`, vi: r`Nói chung chỉ có $f(f^{-1}(V))\subset V$; dấu bằng với mọi $V$ cần $f$ toàn ánh. Ở đây chỉ cần bao hàm $f(A)\subset\bigcup V_{\alpha_i}$.` }] }
  ],
  bo: [
    { hoi: r`Bỏ giả thiết $f$ liên tục?`, dap: r`Sai: $f:[0,1]\to\mathbb R$, $f(0)=0$ và $f(x)=1/x$ khi $x>0$ có ảnh $\{0\}\cup[1,\infty)$ không compact.` },
    { hoi: r`Ảnh ngược của tập compact có compact không?`, dap: r`Không: $f:\mathbb R\to\mathbb R$ hằng bằng 0 có $f^{-1}(\{0\})=\mathbb R$.` }]
},
{
  id: "cau-113", cum: "compact", loai: "Bài tập", ten: "Song ánh liên tục từ compact vào T₂", so: "Câu 113", trang: "71", duyet: true,
  phat: r`$f:X\to Y$ là song ánh liên tục, $X$ compact, $Y$ là $T_2$. Khi đó $f$ là phép đồng phôi.`,
  tram: [
    { hoi: "Cần chứng minh thêm điều gì?",
      dung: r`Theo ĐL 2.4, chỉ cần chứng minh $f$ là ánh xạ **đóng**.`,
      nhan: r`Chỉ cần $f$ là ánh xạ đóng (ĐL 2.4)`,
      sai: [{ t: r`$f$ là song ánh liên tục nên $f^{-1}$ liên tục, xong.`, vi: r`Sai nói chung: ánh xạ đồng nhất từ $\mathbb R$ rời rạc vào $\mathbb R$ thông thường là song ánh liên tục nhưng ánh xạ ngược không liên tục.`, pv: "cuon-tron" }] },
    { hoi: "Lấy F đóng trong X. Biết gì về F?",
      dung: r`$F$ đóng trong $X$ compact nên $F$ compact (ĐL 4.1(1)).`,
      nhan: r`$F$ đóng trong $X$ compact ⇒ $F$ compact`,
      sai: [{ t: r`$f$ liên tục nên $f(F)$ đóng.`, vi: r`Ánh xạ liên tục chỉ bảo đảm ảnh **ngược** của tập đóng là đóng. Ví dụ $x\mapsto e^x$ biến $\mathbb R$ thành $(0,\infty)$, không đóng trong $\mathbb R$.` }] },
    { hoi: "Suy ra f(F) đóng thế nào?",
      dung: r`$f(F)$ compact (ĐL 4.2), mà $Y$ là $T_2$ nên $f(F)$ đóng (ĐL 4.1(2)).`,
      nhan: r`$f(F)$ compact, $Y$ là $T_2$ ⇒ $f(F)$ đóng`,
      sai: [{ t: r`$f(F)$ compact nên đóng, không cần gì ở $Y$.`, vi: r`Compact chỉ kéo theo đóng khi không gian là $T_2$. Với $Y=[0,1]$ topo thô, $\{0\}$ compact nhưng không đóng.` }] }
  ],
  bo: [
    { hoi: r`Bỏ giả thiết $X$ compact?`, dap: r`Sai: $t\mapsto(\cos t,\sin t)$ từ $[0,2\pi)$ lên đường tròn.`, pv: "cuon-tron" },
    { hoi: r`Bỏ giả thiết $Y$ là $T_2$?`, dap: r`Sai: ánh xạ đồng nhất từ $[0,1]$ thông thường vào $[0,1]$ topo thô.` }]
},
{
  id: "vd-bu-huu-han", cum: "compact", loai: "Ví dụ", ten: "ℝ với topo bù hữu hạn", so: "Câu 68, 111", trang: "59, 71", duyet: true,
  phat: r`Trên $\mathbb R$ xét $\mathcal T=\{\varnothing\}\cup\{U\mid \mathbb R-U\text{ hữu hạn}\}$. Không gian này có những tính chất gì?`,
  tram: [
    { hoi: "Có T₂ không?",
      dung: r`Không: hai tập mở khác rỗng luôn cắt nhau.`,
      nhan: r`Không $T_2$: hai tập mở khác rỗng luôn cắt nhau`,
      sai: [{ t: r`Có: với $x\ne y$ lấy $U=\mathbb R-\{y\}$, $V=\mathbb R-\{x\}$.`, vi: r`$U$ và $V$ có mở, nhưng $U\cap V=\mathbb R-\{x,y\}\ne\varnothing$.` }] },
    { hoi: "Có khả li không?",
      dung: r`Có: $\mathbb Z_+$ đếm được và trù mật, vì tập mở khác rỗng chỉ bỏ sót hữu hạn điểm.`,
      nhan: r`Khả li: $\mathbb Z_+$ trù mật (mọi tập vô hạn đều trù mật)`,
      sai: [{ t: r`Không, vì $\mathbb R$ không đếm được.`, vi: r`Khả li chỉ cần một tập con **đếm được trù mật**, không đòi cả không gian đếm được.` }] },
    { hoi: "Có compact không?",
      dung: r`Có: một tập $U_0\neq\varnothing$ của phủ đã phủ hết trừ hữu hạn điểm; thêm mỗi điểm một tập là đủ.`,
      nhan: r`Compact: một tập của phủ chỉ sót hữu hạn điểm`,
      sai: [{ t: r`Không, vì $\mathbb R$ không bị chặn.`, vi: r`"Đóng và bị chặn" chỉ dùng cho $\mathbb R^n$ với topo thông thường. Ở đây topo khác, và "bị chặn" không phải khái niệm topo.` }] }
  ],
  bo: [{ hoi: r`Tập $A=\{1/n\mid n\in\mathbb Z_+\}$ có trù mật không? (Đề kỳ 1 18–19, câu 1c)`, dap: r`Có. $A$ vô hạn, mà tập mở $U\neq\varnothing$ chỉ bỏ sót hữu hạn điểm, nên $U\cap A\neq\varnothing$.`, pv: "bu-huu-han" }]
}
];
