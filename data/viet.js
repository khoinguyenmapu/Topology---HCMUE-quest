// LỚP 2: PHÒNG VIẾT (đề thi thật và biến thể).
// barem[i] = { hoi, diem, tram: "id-duong/số trạm" (mất ý thì quay lại đây), loai: "y" (quên ý) | "tb" (lỗi trình bày), nhom: loại lỗi trong loinhan.js }
// Barem là đề xuất để tự chấm, không phải đáp án chính thức của trường.
TQ.phutMoiDiem = { "Dễ": 6, "Trung bình": 8, "Khó": 10 };
// Câu trong đề gốc nằm ngoài giáo trình (topo tích, topo yếu nhất, topo thương…), không soạn ở đây
TQ.ngoaiGiaoTrinh = { "Kỳ 3 18–19": "câu 1", "Kỳ 1 19–20": "bài 4", "Kỳ 1 20–21": "bài 2", "Kỳ 2 20–21": "câu 1 và câu 2", "Kỳ 1 21–22": "câu 5" };
TQ.viet = [
{
  cum: "compact", id: "de-k1-1920-b3", nguon: "Đề kỳ 1 19–20, bài 3", kho: "de", loai: "Mệnh đề", muc: "Trung bình", duyet: true,
  de: r`Cho $X$ là không gian topo $T_2$. Giả sử $A$ compact trong $X$ và $x_0\in X\setminus A$. Chứng minh tồn tại hai tập mở $U,V$ sao cho $x_0\in U$, $A\subset V$ và $U\cap V=\varnothing$.`,
  goiy: [r`Đây chính là hai trạm giữa của đường "Compact trong $T_2$ thì đóng".`, r`Tách $x_0$ với từng $a\in A$ trước, rồi mới nghĩ tới phủ.`],
  barem: [
    { hoi: r`Bạn có tách $x_0$ với **từng** $a\in A$, và ghi các tập mở phụ thuộc $a$ (như $U_a,V_a$) không?`, diem: .25, tram: "dl-4-1-2/1", loai: "y", nhom: "luongtu" },
    { hoi: r`Bạn có nói rõ $(V_a)_{a\in A}$ là phủ mở của $A$ rồi mới dùng $A$ compact để rút $a_1,\dots,a_n$ không?`, diem: .25, tram: "dl-4-1-2/2", loai: "y", nhom: "giathiet" },
    { hoi: r`Bạn có đặt $U=\bigcap_{i=1}^nU_{a_i}$, $V=\bigcup_{i=1}^nV_{a_i}$ và nêu lí do $U$ mở (giao **hữu hạn**) không?`, diem: .25, tram: "dl-4-1-2/3", loai: "y", nhom: "huuhan" },
    { hoi: r`Bạn có **chứng minh** $U\cap V=\varnothing$ (lấy $z$ thuộc giao rồi chỉ ra mâu thuẫn) chứ không chỉ khẳng định?`, diem: .25, tram: "dl-4-1-2/3", loai: "tb", nhom: "khangdinh" }],
  giai: r`Nếu $A=\varnothing$ thì lấy $U=X$, $V=\varnothing$. Xét $A\neq\varnothing$.

Với mỗi $a\in A$, vì $x_0\notin A$ nên $a\neq x_0$. Do $X$ là $T_2$, tồn tại hai tập mở $U_a\ni x_0$, $V_a\ni a$ với $U_a\cap V_a=\varnothing$.

Họ $(V_a)_{a\in A}$ là một phủ mở của $A$. Vì $A$ compact nên có $a_1,\dots,a_n\in A$ sao cho $A\subset V_{a_1}\cup\dots\cup V_{a_n}$.

Đặt $U=\bigcap_{i=1}^nU_{a_i}$ và $V=\bigcup_{i=1}^nV_{a_i}$. Khi đó $U$ mở vì là giao hữu hạn các tập mở, $x_0\in U$; $V$ mở và $A\subset V$.

Giả sử có $z\in U\cap V$. Vì $z\in V$ nên $z\in V_{a_i}$ với một $i$ nào đó. Mặt khác $z\in U\subset U_{a_i}$. Suy ra $z\in U_{a_i}\cap V_{a_i}=\varnothing$, vô lí. Vậy $U\cap V=\varnothing$.`
},
{
  cum: "compact", id: "de-k1-1819-b2", nguon: "Đề kỳ 1 18–19, bài 2", ghichu: "Ý a cũng ra ở đề kỳ 1 25–26, câu 2c", kho: "de", loai: "Mệnh đề", muc: "Dễ", duyet: true,
  de: r`Cho $A_1,A_2,\dots,A_n$ là $n$ tập compact trong không gian topo $X$ với $n\in\mathbb N^*$.

a) Chứng minh $A=\bigcup_{k=1}^nA_k$ compact trong $X$.

b) Chứng minh nếu $X$ là không gian $T_2$ thì $B=\bigcap_{k=1}^nA_k$ compact trong $X$.`,
  goiy: [r`a) Một phủ mở của $A$ cũng phủ từng $A_k$.`, r`b) Ghép hai phần của ĐL 4.1: compact trong $T_2$ thì đóng, đóng trong compact thì compact.`],
  barem: [
    { hoi: r`a) Bạn có bắt đầu từ một phủ mở **bất kỳ** của $A$ không?`, diem: .25, tram: "dn-compact/0", loai: "tb", nhom: "luongtu" },
    { hoi: r`a) Bạn có nói phủ đó cũng phủ từng $A_k$, rồi rút tập chỉ số hữu hạn $H_k$ cho mỗi $k$ không?`, diem: .5, tram: "dn-compact/1", loai: "y", nhom: "khung" },
    { hoi: r`a) Bạn có nêu $H=\bigcup_{k=1}^nH_k$ hữu hạn vì là hợp của **hữu hạn** tập hữu hạn không?`, diem: .25, tram: "dn-compact/1", loai: "tb", nhom: "huuhan" },
    { hoi: r`b) Bạn có suy ra từng $A_k$ đóng và nói rõ là nhờ $X$ là $T_2$ không?`, diem: .5, tram: "dl-4-1-2/1", loai: "y", nhom: "giathiet" },
    { hoi: r`b) Bạn có suy ra $B$ đóng (giao các tập đóng) và $B\subset A_1$ không?`, diem: .25, tram: "dl-4-1-1/0", loai: "y", nhom: "khung" },
    { hoi: r`b) Bạn có kết luận bằng "đóng trong compact thì compact" không?`, diem: .25, tram: "dl-4-1-1/1", loai: "y", nhom: "giathiet" }],
  giai: r`**a)** Cho $(V_\alpha)_{\alpha\in I}$ là một phủ mở bất kỳ của $A$. Với mỗi $k=1,\dots,n$, vì $A_k\subset A$ nên họ này cũng là phủ mở của $A_k$. Do $A_k$ compact, có tập hữu hạn $H_k\subset I$ sao cho $A_k\subset\bigcup_{\alpha\in H_k}V_\alpha$.

Đặt $H=H_1\cup\dots\cup H_n$. Tập $H$ hữu hạn vì là hợp của hữu hạn tập hữu hạn, và $A=\bigcup_{k=1}^nA_k\subset\bigcup_{\alpha\in H}V_\alpha$. Vậy $A$ compact.

**b)** Vì $X$ là $T_2$ nên mỗi tập compact $A_k$ đóng trong $X$ (ĐL 4.1(2)). Do đó $B=\bigcap_{k=1}^nA_k$ đóng trong $X$.

Vì $B\subset A_1$ và $B$ đóng trong $X$ nên $B=B\cap A_1$ đóng trong không gian con $A_1$. Mà $A_1$ compact nên $B$ compact (ĐL 4.1(1)).`
},
{
  cum: "compact", id: "de-k3-1819-c22", nguon: "Đề kỳ 3 18–19, câu 2.2", ghichu: "Đề gốc không ghi điểm, ở đây tạm tính 1 điểm.", kho: "de", loai: "Định lí", muc: "Trung bình", duyet: true,
  de: r`Cho các không gian topo $X,Y$ và $f:X\to Y$. Cho $X$ là không gian compact, $Y$ là $T_2$-không gian, $f$ là song ánh liên tục. Chứng minh $f$ là ánh xạ đồng phôi.`,
  goiy: [r`Đưa về chứng minh $f$ là ánh xạ đóng.`, r`Đi vòng: đóng → compact → ảnh compact → đóng.`],
  barem: [
    { hoi: r`Bạn có nêu rõ vì $f$ song ánh liên tục nên chỉ cần chứng minh $f$ đóng (hoặc $f^{-1}$ liên tục) không?`, diem: .25, tram: "cau-113/0", loai: "y", nhom: "khung" },
    { hoi: r`Lấy $F$ đóng **bất kỳ** trong $X$: bạn có suy ra $F$ compact và nói là nhờ $X$ compact không?`, diem: .25, tram: "cau-113/1", loai: "y", nhom: "giathiet" },
    { hoi: r`Bạn có suy ra $f(F)$ compact và nói là nhờ $f$ liên tục không?`, diem: .25, tram: "dl-4-2/1", loai: "y", nhom: "giathiet" },
    { hoi: r`Bạn có suy ra $f(F)$ đóng và nói là nhờ $Y$ là $T_2$ không?`, diem: .25, tram: "cau-113/2", loai: "y", nhom: "giathiet" }],
  giai: r`Vì $f$ là song ánh liên tục nên theo ĐL 2.4, chỉ cần chứng minh $f$ là ánh xạ đóng.

Cho $F$ là tập đóng bất kỳ trong $X$. Vì $X$ compact nên $F$ compact (ĐL 4.1(1)). Vì $f$ liên tục nên $f(F)$ compact trong $Y$ (ĐL 4.2). Vì $Y$ là $T_2$ nên tập compact $f(F)$ đóng trong $Y$ (ĐL 4.1(2)).

Vậy $f$ biến mọi tập đóng thành tập đóng, tức $f$ là ánh xạ đóng. Do đó $f$ là phép đồng phôi.`
},
{
  cum: "tapla", id: "bt-loai-tru-0", nguon: "Biến thể: họ tập lạ", kho: "bienthe", loai: "Có phải… không?", muc: "Trung bình", duyet: true,
  de: r`Trên $\mathbb R$ xét họ $\tau=\{\mathbb R\}\cup\{U\subset\mathbb R:0\notin U\}$.

a) Chứng minh $\tau$ là một topo trên $\mathbb R$.

b) $(\mathbb R,\tau)$ có là không gian $T_2$ không? Có compact không? Giải thích.

c) Chứng minh mọi dãy trong $(\mathbb R,\tau)$ đều hội tụ về $0$. Giới hạn của một dãy có duy nhất không?`,
  goiy: [r`Tập mở nào chứa điểm 0?`, r`Khi xét hợp và giao, chia trường hợp có tập bằng $\mathbb R$ hay không.`],
  barem: [
    { hoi: r`a) Bạn có kiểm tra $\varnothing\in\tau$ (vì $0\notin\varnothing$) và $\mathbb R\in\tau$ không?`, diem: .25, tram: null, loai: "tb", nhom: "truonghop" },
    { hoi: r`a) Với hợp **tùy ý**, bạn có chia hai trường hợp: có một tập bằng $\mathbb R$, hoặc mọi tập đều không chứa 0?`, diem: .25, tram: null, loai: "y", nhom: "truonghop" },
    { hoi: r`a) Với giao hai tập, bạn có xét cả trường hợp một tập bằng $\mathbb R$ không?`, diem: .25, tram: null, loai: "y", nhom: "truonghop" },
    { hoi: r`b) Bạn có chỉ ra tập mở duy nhất chứa 0 là $\mathbb R$, rồi kết luận không $T_2$ bằng một cặp điểm cụ thể?`, diem: .25, tram: "dn-t2/0", loai: "y", nhom: "cuthe" },
    { hoi: r`b) Bạn có chứng minh compact: phủ mở nào cũng phải chứa tập $\mathbb R$, và một tập đó đã đủ?`, diem: .5, tram: "dn-compact/1", loai: "y", nhom: "khung" },
    { hoi: r`c) Bạn có dùng đúng định nghĩa: tập mở chứa 0 chỉ có $\mathbb R$, nên $n_0=1$ dùng được cho mọi dãy?`, diem: .25, tram: "md-1-3/1", loai: "y", nhom: "luongtu" },
    { hoi: r`c) Bạn có đưa ra một dãy cụ thể có hai giới hạn, ví dụ dãy hằng bằng 1?`, diem: .25, tram: "md-1-3/2", loai: "y", nhom: "cuthe" }],
  giai: r`**a)** $0\notin\varnothing$ nên $\varnothing\in\tau$; và $\mathbb R\in\tau$.

Hợp: cho $(U_i)_{i\in I}\subset\tau$. Nếu có $U_i=\mathbb R$ thì $\bigcup U_i=\mathbb R\in\tau$. Nếu không, $0\notin U_i$ với mọi $i$ nên $0\notin\bigcup U_i$, tức $\bigcup U_i\in\tau$.

Giao: cho $U_1,U_2\in\tau$. Nếu một trong hai bằng $\mathbb R$ thì giao bằng tập còn lại, thuộc $\tau$. Nếu không, $0\notin U_1\cap U_2$ nên giao thuộc $\tau$. Vậy $\tau$ là topo.

**b)** Tập mở duy nhất chứa $0$ là $\mathbb R$. Xét $0$ và $1$: nếu $U,V$ mở, $0\in U$, $1\in V$ thì $U=\mathbb R$ nên $U\cap V=V\ne\varnothing$. Vậy không gian không $T_2$.

Compact: cho $(V_\alpha)$ là phủ mở của $\mathbb R$. Có $\alpha_0$ với $0\in V_{\alpha_0}$, nên $V_{\alpha_0}=\mathbb R$. Một tập này đã là phủ con hữu hạn. Vậy không gian compact.

**c)** Cho dãy $(x_n)$ bất kỳ và $U$ mở chứa $0$. Khi đó $U=\mathbb R$ nên $x_n\in U$ với mọi $n\ge1$. Vậy $x_n\to0$.

Giới hạn không duy nhất: dãy hằng $x_n=1$ hội tụ về $1$ và, theo trên, cũng hội tụ về $0$. Điều này khớp với câu b), vì trong không gian $T_2$ giới hạn phải duy nhất.`
}
];
