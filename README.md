# Topo Quest

Web tĩnh ôn Tô pô đại cương, dạng trò chơi. Bản thảo: nội dung toán chưa được duyệt hết. Trang do sinh viên làm, không phải trang chính thức của khoa hay trường.

Lí thuyết soạn theo giáo trình Tô pô đại cương, TS. Nguyễn Ngọc Trọng (ĐHSP TP.HCM, 2022), đối chiếu với Morris, *Topology Without Tears*, và Munkres, *Topology*. Repo không chứa tệp giáo trình hay đề thi gốc.

Kí hiệu viết theo Munkres (`Int A`, `Bd A`, `X − A`, `{x | …}`, `ℤ₊`, `𝒯`); bảng đối chiếu nằm trong Thư viện.

## Chạy và sửa
Không cần cài đặt: mở `index.html` là chạy (cần mạng để tải KaTeX và phông chữ).

- `data/duong.js`: thứ tự các cụm, và cụm T₂, compact (đã duyệt)
- `data/duong-1.js`, `duong-2.js`, `duong-3.js`: lí thuyết còn lại (bản thảo)
- `data/duong-4.js`, `duong-5.js`: các bài tập còn lại của giáo trình, và phần ngoài giáo trình đã từng ra thi (bản thảo)
- `data/viet.js`: bảng thời gian và 4 câu viết đã duyệt
- `data/viet-1.js`, `viet-2.js`, `viet-3.js`: các câu viết còn lại, có barem và lời giải (bản thảo)

Duyệt xong một mục thì đổi `duyet: false` thành `duyet: true`. Trong các tệp có số, thêm `duyet: true` bằng cách sửa hàm `Dg` hoặc `Vt` ở đầu tệp khi đã duyệt cả tệp.

- `data/baotang.js`, `baotang-1.js`: phản ví dụ và bảng tính chất
- `data/thuvien.js`: danh sách mục giáo trình và câu đề thi liên quan
- `data/lithuyet.js`: phát biểu từng mục, bảng kí hiệu, thuật ngữ, bảng tính chất, 116 bài tập
- `data/loinhan.js`: lời của các nhân vật (hướng dẫn, phân tích, NVKN)
- `thegioi.js`: bản đồ đi dạo (vị trí phòng, nhân vật, cây, hồ ở đầu tệp)
- `app.js`: luật chơi, không chứa nội dung toán
- `style.css`: giao diện

Mỗi lần sửa tệp `.js` hoặc `.css`, tăng số `?v=` trong `index.html` để người dùng nhận bản mới ngay.

GitHub Pages: Settings, Pages, Deploy from a branch, nhánh `main`, thư mục `/ (root)`.
