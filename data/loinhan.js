// LỜI CỦA CÁC NHÂN VẬT. Sửa câu chữ ở đây, không cần động tới app.js.
TQ.huongDan = [
  { t: "Đi lại trên bản đồ", nd: "Dùng phím mũi tên hoặc WASD. Trên điện thoại thì chạm vào chỗ muốn tới, hoặc giữ tay và kéo để đi theo. Tới trước cửa nhà hoặc cạnh một người, nút **Vào** hoặc **Nói chuyện** sẽ hiện ra; trên máy tính có thể bấm Enter. Vội thì dùng thanh menu trên cùng." },
  { t: "Phòng Đường đi", nd: "Dùng để **nhớ hướng chứng minh**. Chọn một cụm rồi chọn một đường. Lần đầu chọn “Có biển chỉ đường”: mỗi trạm có vài phương án. Chọn chưa trúng thì có lời giải thích và bạn chọn lại, không bị trừ điểm. Web phân biệt câu **sai** với câu **đúng nhưng còn thiếu lí do**, và nếu bạn chọn một hướng khác cũng đúng thì được đi tiếp. Lần sau chọn “Sương mù”: tự nhớ trạm kế tiếp trong đầu, lật ra xem, rồi bấm “Tôi nhớ đúng” hoặc “Tôi quên”. Nhớ đủ thì web hẹn ôn lại sau 1, 2, 4 rồi 7 ngày." },
  { t: "Phòng viết", nd: "Dùng để **trình bày lời giải**. Chọn một câu, đọc đề, phác các trạm chính, rồi viết **ra giấy**. Danh sách lọc được theo cụm, theo đề, theo nguồn hoặc theo độ khó. “Tính giờ” đặt giờ theo điểm và độ khó; hết giờ không thua, bạn gạch một vạch ngang trên giấy rồi viết tiếp. “Luyện” thì không có đồng hồ. Bí thì xin gợi ý, lượt đó sẽ được ghi là có dùng gợi ý." },
  { t: "Tự chấm bài", nd: "Viết xong, web hỏi từng ý trong barem. Nhìn vào giấy và chọn **Đủ**, **Chưa chặt** (được nửa số điểm) hoặc **Thiếu**. Chấm hết các ý thì lời giải mẫu mới mở. Mất ý nào, web chỉ về đúng đường đi của ý đó để ôn lại." },
  { t: "Thư viện và Bảo tàng", nd: "**Thư viện** có phát biểu đầy đủ của từng mục, 116 bài tập giáo trình, bảng kí hiệu theo Munkres, thuật ngữ Việt Anh và bảng tính chất; tìm bằng chữ không dấu cũng được. **Bảo tàng** cất các phản ví dụ, lọc được kiểu “có khả li mà không DD2”." },
  { t: "Những người trên bản đồ", nd: "**Leonhard Euler** hướng dẫn cách dùng trang, chính là tôi. **Johann Benedict Listing** dẫn đường, chỉ đường nên đi tiếp. **Felix Hausdorff** hay hỏi, đố nhanh về giả thiết. **Kazimierz Kuratowski** phân tích kết quả tự chấm và nhắc lỗi bạn hay gặp. **NVKN**, sinh viên HCMUE, động viên bạn và báo tiến độ. Tên các ông là tên thật; lời thoại do người làm trang viết để dẫn trò chơi, không phải câu nói của các ông." },
  { t: "Tiến độ được lưu ở đâu", nd: "Lưu ngay trong trình duyệt này, không cần tài khoản. Đổi máy, đổi trình duyệt hoặc xóa dữ liệu duyệt web thì sẽ bắt đầu lại từ đầu." }
];

// Loại lỗi khi viết. Mỗi ý barem trong viet.js có trường nhom trỏ tới một loại ở đây.
TQ.nhomLoi = {
  luongtu: { ten: "lượng từ", nhac: r`Lỗi nằm ở chữ "bất kỳ" và "với mỗi". Trước khi viết, gạch chân lượng từ trong định nghĩa. Đối tượng nào phụ thuộc vào đối tượng nào thì ghi vào kí hiệu, ví dụ $U_a,V_a$ phụ thuộc $a$.`, mau: r`"Cho $(V_\alpha)_{\alpha\in I}$ là một phủ mở **bất kỳ** của $A$."` },
  giathiet: { ten: "không nói rõ giả thiết", nhac: r`Bạn đi đúng bước nhưng không nói nhờ đâu. Sau mỗi chữ "nên", tự hỏi: nhờ giả thiết hay định lí nào? Viết xong, dò lại xem giả thiết nào của đề chưa được nhắc tới.`, mau: r`"**Vì $Y$ là $T_2$** nên tập compact $f(F)$ đóng trong $Y$."` },
  huuhan: { ten: "quên nêu tính hữu hạn", nhac: r`Giao các tập mở chỉ chắc chắn mở khi là giao **hữu hạn**. Hễ viết giao tập mở hoặc hợp tập đóng, viết kèm chữ "hữu hạn" và nói nó từ đâu ra.`, mau: r`"$U=\bigcap_{i=1}^nU_{a_i}$ mở vì là giao **hữu hạn** các tập mở."` },
  khangdinh: { ten: "khẳng định mà không chứng minh", nhac: r`Chỗ bạn thấy "hiển nhiên" thường là chỗ có điểm. Muốn chứng minh hai tập rời nhau, giả sử có một điểm chung rồi chỉ ra mâu thuẫn.`, mau: r`"Giả sử có $z\in U\cap V$. Khi đó $z\in V_{a_i}$ với một $i$, và $z\in U_{a_i}$, vô lí."` },
  truonghop: { ten: "sót trường hợp", nhac: r`Với bài "chứng minh họ này là topo", ghi sẵn ba dòng ra nháp: $\varnothing$ và $X$, hợp tùy ý, giao hai tập. Ở mỗi dòng, xét riêng trường hợp có tập đặc biệt như $\varnothing$ hoặc $X$.`, mau: r`"Nếu có một $U_i=\mathbb R$ thì hợp bằng $\mathbb R$. Nếu không, …"` },
  cuthe: { ten: "thiếu ví dụ cụ thể", nhac: r`Muốn bác bỏ một mệnh đề, phải đưa ra điểm, dãy hoặc tập **cụ thể** rồi kiểm tra trên chính nó. Nói chung chung thì chưa được điểm.`, mau: r`"Xét hai điểm $0$ và $1$. Tập mở duy nhất chứa $0$ là $\mathbb R$, nên …"` },
  gioihan: { ten: "chỉ loại một giới hạn", nhac: r`Chứng minh "không hội tụ" là loại **mọi** giới hạn, không phải chỉ loại hàm 0. Dùng metric yếu hơn: hội tụ theo max thì hội tụ theo tích phân, nên giới hạn (nếu có) đã bị ép vào một hàm duy nhất.`, mau: r`"Giả sử $x_n\to x$ theo $d$. Vì $\rho\le d$ nên $x_n\to x$ theo $\rho$, **do đó $x=0$**. Nhưng $d(x_n,0)=1$, mâu thuẫn."` },
  danhgia: { ten: "đánh giá chưa đủ", nhac: r`Chặn hàm trọng số trước khi lấy tích phân, và ghi rõ đánh giá đúng trên đoạn nào. Muốn chặn dưới giá trị lớn nhất thì chỉ cần một điểm cụ thể.`, mau: r`"Với $t\in[0,1]$: $e^{-t^2}\ge e^{-1}$ nên $|f-g|\le e\,d(f,g)$."` },
  khung: { ten: "quên bước chính", nhac: r`Bạn thiếu một bước của khung chứng minh. Dành đúng 1 phút phác các trạm ra nháp trước khi viết, và đi lại đường tương ứng trong sương mù.`, mau: "" }
};
TQ.meoViet = [
  r`Trước khi viết, ghi ra nháp hai dòng: **được cho gì** và **phải chứng minh gì**. Nhiều bài chỉ cần viết đúng định nghĩa của dòng thứ hai là thấy đường.`,
  r`Đề thi 90 phút, thang 10. Trừ khoảng 10 phút soát bài thì mỗi điểm được chừng 8 phút. Câu nào quá giờ nhiều thì để lại làm sau.`,
  r`Đừng dùng dãy trong không gian topo tổng quát khi chưa có giả thiết DD1. Với không gian metric thì dùng dãy thoải mái.`,
  r`Với câu "Có phải… không? Giải thích", viết câu trả lời **Có** hoặc **Không** ngay dòng đầu, rồi mới chứng minh.`,
  r`Được dùng định lí đã học thì gọi tên nó ra. Nhưng nếu đề bắt chứng minh chính định lí đó thì không được viện dẫn nó.`,
  r`Soát bài thì soát theo giả thiết: mỗi giả thiết của đề đã được dùng ở dòng nào? Giả thiết chưa dùng là dấu hiệu nên đọc lại.`
];

// Vài dòng về bốn nhà toán học, hiện ở mục "Ông là ai?" trong hộp thoại.
TQ.tieuSu = {
  huongdan: "Leonhard Euler (1707–1783), nhà toán học Thụy Sĩ. Lời giải bài toán bảy cây cầu ở Königsberg (1736) của ông thường được xem là một trong những điểm khởi đầu của tô pô: chỉ cần biết các vùng đất nối với nhau ra sao, không cần biết dài ngắn.",
  dan: "Johann Benedict Listing (1808–1882), nhà toán học Đức. Ông là người đặt ra chữ “Topologie”, dùng trong cuốn Vorstudien zur Topologie (1847), và năm 1858 tìm ra dải Möbius độc lập với Möbius.",
  hoi: "Felix Hausdorff (1868–1942), nhà toán học Đức. Trong Grundzüge der Mengenlehre (1914), ông xây dựng không gian topo từ các lân cận, kèm tiên đề tách hai điểm. Vì vậy không gian T₂ còn gọi là không gian Hausdorff.",
  phantich: "Kazimierz Kuratowski (1896–1980), nhà toán học Ba Lan. Năm 1922 ông đưa ra các tiên đề cho phép lấy bao đóng, và chứng minh rằng từ một tập, lấy bao đóng và phần bù bao nhiêu lần cũng chỉ được nhiều nhất 14 tập."
};

// Lời của NVKN, người động viên. {n}, {tong} được thay bằng số thật.
TQ.nvkn = {
  chung: ["Đi chậm cũng được, miễn là hôm nào cũng đi.", "Nhớ thêm một trạm là đã hơn hôm qua rồi.", "Rẽ nhầm ở đây thì vào phòng thi đỡ rẽ nhầm.", "Chưa nhớ thì đi lại. Ít ai thuộc ngay lần đầu.", "Mệt thì ra bờ hồ đứng một lúc rồi học tiếp.", "Một câu viết trọn vẹn đáng hơn mười câu đọc lướt.", "Uống nước chưa? Uống rồi chứng minh tiếp.", "Bí thì quay về định nghĩa. Định nghĩa luôn ở đó."],
  khuya: ["Khuya rồi. Ngủ đủ thì mai nhớ lâu hơn, đường vẫn ở đây.", "Muộn rồi đó. Xong trạm này thì nghỉ nhé."],
  xongDuong: ["Tới nơi rồi! Nghỉ một chút rồi thử đi trong sương mù.", "Xong một con đường. Bạn đã đi {n}/{tong} đường."],
  nho: ["Nhớ trọn cả đường. Công sức mấy lượt trước đó.", "Không cần biển chỉ đường nữa rồi. Bạn đang nhớ {n}/{tong} đường."],
  quen: ["Quên thì mới biết chỗ cần ôn. Đi lại một lượt là được.", "Quên vài trạm không sao. Hẹn gặp lại ở đúng mấy trạm đó."],
  vietDu: ["Đủ ý, chặt chẽ. Bài này đem đi thi được.", "Viết trọn một câu rồi. Giữ nhịp này nhé."],
  vietThieu: ["Ngồi viết hết một câu đã là phần khó nhất. Sửa đúng đoạn mất điểm là xong.", "Mất điểm ở đây rẻ hơn mất điểm trong phòng thi."],
  tienBo: ["Hơn lần trước rồi đó. Cứ thế mà đi."]
};
