# Đồ án Nhập môn Khoa học Dữ liệu — Thu thập và Xử lý Dữ liệu arXiv

Chào mừng bạn đến với tài liệu kỹ thuật chính thức của đồ án **Thu thập, bóc tách và đối sánh dữ liệu arXiv** thuộc môn học **Nhập môn Khoa học Dữ liệu** tại Trường Đại học Khoa học Tự nhiên, Đại học Quốc gia Thành phố Hồ Chí Minh.

---

## 1. Tổng quan đồ án

Đồ án tập trung vào việc nghiên cứu, thiết kế và hiện thực hóa một quy trình hoàn chỉnh, có khả năng tái lập cao nhằm thu thập, chuẩn hóa và liên kết dữ liệu bài báo khoa học từ các nguồn học thuật: **arXiv**, **OAI-PMH**, và **Semantic Scholar**.

Quy mô thực nghiệm của đồ án được triển khai trên **25.000 bài báo khoa học** duy nhất (mỗi thành viên trong nhóm 5 người đảm nhiệm thu thập độc lập 5.000 bài theo dải định danh được phân công, đảm bảo tính phân tán và không trùng lặp).

Quy trình được chia thành ba giai đoạn chính:

1. **Giai đoạn 1 — Thu thập dữ liệu và đo lường hiệu năng:**
   - Thu thập có kiểm soát siêu dữ liệu và mã nguồn TeX từ arXiv (tuân thủ giới hạn tốc độ tối thiểu 3 giây giữa hai yêu cầu liên tiếp).
   - Khai thác đồ thị trích dẫn từ Semantic Scholar API.
   - Xây dựng hạ tầng đo lường hiệu năng hệ thống (thời gian thực thi, bộ nhớ đỉnh, bộ nhớ trung bình, dung lượng đĩa) và phát hành tài liệu tương tác qua Jupyter Book.
2. **Giai đoạn 2 — Bóc tách cấu trúc tài liệu và chuẩn hóa dữ liệu:**
   - Xác định đường biên dịch chính, bóc tách đệ quy mã nguồn TeX đa tệp và loại bỏ tệp thừa.
   - Chuẩn hóa văn bản, quy chuẩn công thức toán học và khử trùng lặp tự động liên phiên bản bằng hàm băm SHA-1.
   - Bóc tách trích dẫn BibTeX và bibitem tự do, hợp nhất trích dẫn đa phiên bản bằng thuật toán gom cụm bắc cầu.
3. **Giai đoạn 3 — Đối sánh bài báo và đồ thị trích dẫn:**
   - Xây dựng giải thuật đối sánh bài báo giữa các nguồn dữ liệu khác nhau.
   - Tái lập đồ thị mạng lưới trích dẫn khoa học.

---

## 2. Thông tin nhóm thực hiện (Nhóm 04)

| Mã số sinh viên | Họ và tên | Trách nhiệm chính trong đồ án | Phân hệ nâng cao phụ trách |
| :--- | :--- | :--- | :--- |
| **24120053** | Đặng Ngọc Hoàng | Nhóm trưởng, điều phối quy trình và thu thập siêu dữ liệu | **Phân hệ A3:** Đối sánh chéo ba nguồn siêu dữ liệu và khảo sát mã tiếp tục OAI-PMH |
| **24120144** | Dương Ngọc Minh Thư | Tải toàn văn mã nguồn bài báo | **Phân hệ A1:** Tối ưu hóa tải luồng nhị phân và phân loại lỗi tải trên 8.066 phiên bản |
| **24120152** | Trần Ngọc Thanh Tú | Trích xuất và tối ưu kho lưu trữ mã nguồn | **Phân hệ A2:** Bộ kiểm định chất lượng dữ liệu trên 7.606 phiên bản |
| **24120177** | Cáp Hửu Duy | Thu thập dữ liệu trích dẫn Semantic Scholar | **Phân hệ C:** Khảo sát trích dẫn và tiền xử lý cấu trúc TeX trên 8.129 phiên bản |
| **24120153** | Nguyễn Lê Anh Tuấn | Đo lường hiệu năng và hạ tầng báo cáo Jupyter Book | **Phân hệ B:** Đo lường bộ nhớ đỉnh qua nhân hệ điều hành so với lấy mẫu định kỳ |

---

## 3. Cấu trúc tài liệu báo cáo

Tài liệu được biên soạn dưới dạng sách tương tác (Jupyter Book), kết hợp giữa cơ sở lý thuyết kỹ thuật và mã nguồn phân tích thực tế:

- **Giai đoạn 1 — Thu thập dữ liệu:**
  - [01. Phương pháp thu thập dữ liệu](milestone1/01-methodology.ipynb): Khảo sát chi tiết bốn nguồn dữ liệu (arXiv API, OAI-PMH, Kaggle, Semantic Scholar), phân tích giới hạn tốc độ mạng, giải thuật chờ lũy thừa kết hợp nhiễu ngẫu nhiên, và quy tắc chuẩn hóa lược đồ dữ liệu.
  - [02. Báo cáo thống kê dữ liệu thực nghiệm](milestone1/02-statistics.ipynb): Phân tích bốn chỉ số tài nguyên, bảng tổng hợp 11 chỉ số bắt buộc trên 25.000 bài báo của cả năm thành viên, đánh giá tính nhất quán của quy trình trên năm dải dữ liệu độc lập và phân loại chi tiết các trường hợp lỗi tải.
  - [03. Phân tích hiệu năng chuyên sâu và kiểm định](milestone1/03-performance.ipynb): Đo lường bộ nhớ đỉnh qua nhân POSIX, tối ưu truyền luồng nhị phân, kiểm định chất lượng dữ liệu, đối sánh chéo ba nguồn siêu dữ liệu và khảo sát đặc tính mã nguồn TeX.
  - [04. Phân tích chuyên sâu dữ liệu](milestone1/04-deep-analysis.ipynb): Nghiên cứu sáu bài toán cấu trúc then chốt gồm phân bố phiên bản, cấu trúc đa tệp, định dạng thư mục trích dẫn, mật độ định danh arXiv phục vụ giai đoạn 3, phân loại lỗi và phân tích độ trễ mạng.
- **Giai đoạn 2 — Bóc tách dữ liệu:**
  - [01. Thu thập đa tệp và bóc tách cấu trúc phân cấp](milestone2/01-parsing.ipynb): Dò tìm tệp gốc, duyệt đệ quy cây nhúng mã nguồn TeX đa tệp, loại bỏ tệp thừa, và suy luận tự động cấp bậc phân mục.
  - [02. Chuẩn hóa văn bản, công thức toán học và khử trùng lặp dữ liệu](milestone2/02-standardization.ipynb): Chuẩn hóa cú pháp LaTeX, quy chuẩn công thức toán học nội dòng và khối, sinh định danh phần tử phục vụ khử trùng lặp tự động, và đánh giá trên tập dữ liệu kiểm định gán nhãn thủ công.
  - [03. Đánh giá hiệu năng bộ phân tích cú pháp (Parser Performance)](milestone2/03-parser-performance.ipynb): Đo kiểm 4 chỉ số hiệu năng bắt buộc của bộ bóc tách trên trọn bộ 25.000 bài báo (5 thành viên × 5.000 bài) tại môi trường Google Colab CPU-only, cùng thực nghiệm đối sánh `--workers 1` và `--workers 2`.

---

## 4. Hệ thống lưu trữ mã nguồn

Dự án duy trì hai kho lưu trữ tách biệt theo nguyên tắc phân tách trách nhiệm:
- **Kho lưu trữ mã nguồn (Code Repository):** Chứa mã nguồn quy trình thu thập, công cụ đo kiểm hiệu năng, kịch bản bóc tách và các ca kiểm thử tự động.
- **Kho lưu trữ tài liệu (Documentation Repository):** Chứa cấu hình Jupyter Book, các sổ tay phân tích thực nghiệm, dữ liệu đối soát và kịch bản tự động xuất bản lên GitHub Pages.

---

## 5. Nguồn gốc và giới hạn của dữ liệu

### 5.1. Thời điểm thu thập (Crawl Timestamp — Q&A M1 câu 23.3)

arXiv liên tục tiếp nhận phiên bản mới (`v2`, `v3`, ...), do đó mọi số liệu trong báo cáo phản ánh ảnh chụp dữ liệu tại thời điểm thu thập của từng thành viên chứ không phải trạng thái động hiện tại của kho arXiv. Đây cũng là nguyên nhân giải thích sự chênh lệch nhỏ về số phiên bản giữa đợt thu thập cuối tháng 10 (`8.129–8.130` version trên dải `2503.*`) và đợt chạy lại benchmark giữa tháng 11 (`8.150` version).

| Thành viên | Dải ID | Đợt thu thập gốc (M1) | Đợt benchmark Colab M1 | Đợt khôi phục `.bbl` & M2 cuối |
| :--- | :--- | :--- | :--- | :--- |
| **Đặng Ngọc Hoàng (24120053)** | `2507.06659 – 2507.11658` | 25/10 – 02/11/2026 | 14/11 – 15/11/2026 | 02/12 – 03/12/2026 |
| **Dương Ngọc Minh Thư (24120144)** | `2505.00666 – 2505.05665` | 26/10 – 03/11/2026 | 14/11 – 15/11/2026 | 02/12 – 03/12/2026 |
| **Trần Ngọc Thanh Tú (24120152)** | `2504.12523 – 2504.17522` | 26/10 – 03/11/2026 | 14/11 – 16/11/2026 | 02/12 – 04/12/2026 |
| **Nguyễn Lê Anh Tuấn (24120153)** | `2504.07523 – 2504.12522` | 27/10 – 28/10/2026 | 13/11 – 14/11/2026 | 27/11 – 03/12/2026 |
| **Cáp Hửu Duy (24120177)** | `2503.11914 – 2503.16913` | 27/10 – 03/11/2026 | 13/11 – 17/11/2026 | 02/12 – 03/12/2026 |

> **Đối soát mốc thời gian (Checkpoint Reconciliation — Q&A M1 câu 23.3):** Chênh lệch 96 phiên bản giữa tổng version tải M1 đợt đối soát Colab ngày 14–16/11 (**40.485 versions**) và tổng version phân tích M2 trên kho `corpus/` chụp cuối tháng 10 – đầu tháng 11 (**40.389 versions**) phản ánh đúng các phiên bản mới (`v2`, `v3`...) được tác giả nộp bổ sung lên arXiv giữa hai thời điểm chụp.

### 5.2. Tệp `.bbl` và giới hạn định dạng `biber \entry` (Q&A M1 câu 18 & M2 câu 2)

Một bộ phận bài báo trên arXiv không nộp kèm `.bib` lẫn `\bibitem` trực tiếp trong `.tex`, mà chỉ giữ tệp `.bbl` đã biên dịch sẵn. Nhóm giữ lại `.bbl` trong kho dữ liệu và bóc trực tiếp các khối `\bibitem` từ đó, kéo tỷ lệ bài thiếu mục trích dẫn giảm từ **23,8%** xuống **~9,0%–9,1%**.

Trong ~9,1% bài còn lại không có mục BibTeX (phân rã trên mẫu 449 bài dải `24120053`):
- **76%** vốn không có mã nguồn TeX (PDF thuần / `_EMPTY`).
- **11%** thực sự không có mục tài liệu tham khảo.
- **12%** (~1,1% toàn kho) sử dụng `.bbl` do **biber** sinh ra với cú pháp `\entry` lồng nhiều cấp khác hoàn toàn `\bibitem`; nhóm ghi nhận giới hạn thay vì xây parser riêng cho 1,1% dữ liệu. Ngoài ra, mục bóc từ `.bbl` (vốn đã dàn trang) có độ sạch trường `title`/`authors` thấp hơn nguồn `.bib` gốc.

### 5.3. Xử lý các bài biên ở Milestone 2 (cập nhật `fail = 0`)

Trước các bản vá PR #76 và PR #79, có 4 bài không bóc tách được (`2507.10483` dùng Plain TeX không có `\documentclass`; ba bài `2507.08666`, `2507.08667`, `2507.09585` có tệp `main.tex` thực chất là trang HTML). Sau PR #76/#79 (bổ sung fallback cho Plain TeX và ghi nhận tệp HTML là bản ghi `empty` hợp lệ theo `schema_m2`), toàn bộ **25.000 bài báo (40.389 phiên bản)** của cả 5 thành viên đạt **`fail = 0`**. Ghi nhận duy nhất một ca phụ thuộc hệ điều hành trên Linux (`2507.08672 v1` có đuôi `.TEX` viết hoa không khớp `glob("*.tex")` khi chạy Colab, dù parse đủ 90 mục BibTeX trên Windows).

---

## 5. Nguồn gốc và giới hạn của dữ liệu

### 5.1. Thời điểm chụp dữ liệu (Crawl Timestamp)

Kho lưu trữ arXiv liên tục tiếp nhận các phiên bản cập nhật mới (`v2`, `v3`, ...), vì vậy mọi thống kê trong tài liệu này phản ánh ảnh chụp tại thời điểm thu thập thực tế của từng thành viên (đúng theo Q&A Milestone 1 câu 23.3). Sự chênh lệch nhẹ về số lượng phiên bản giữa đợt thu thập đầu (cuối tháng 10/2026) và đợt chạy lại benchmark trên Google Colab (giữa tháng 11/2026 — ví dụ dải `24120177` tăng từ `8.129/8.130` lên `8.150` phiên bản) xuất phát trực tiếp từ các phiên bản mới tác giả nộp bổ sung giữa hai mốc thời gian này.

| Thành viên | Dải ID phân công | Mốc thu thập / Benchmark Colab M1 | Mốc Benchmark Parse M2 (Colab) |
| :--- | :---: | :--- | :--- |
| **Đặng Ngọc Hoàng (24120053)** | `2507.06659 – 2507.11658` | 25/10 – 02/11/2026 (crawl); 14–15/11/2026 (Colab M1) | 03/12/2026 (`commit b75b977`) |
| **Dương Ngọc Minh Thư (24120144)** | `2505.00666 – 2505.05665` | 14–15/11/2026 (Colab M1 `--stream`) | 03/12/2026 (`commit e753256`) |
| **Trần Ngọc Thanh Tú (24120152)** | `2504.12523 – 2504.17522` | 14–16/11/2026 (Colab M1) | 03/12/2026 (`commit b75b977`) |
| **Nguyễn Lê Anh Tuấn (24120153)** | `2504.07523 – 2504.12522` | 13–14/11/2026 (Colab M1) | 03/12/2026 (`commit 46846b4`) |
| **Cáp Hửu Duy (24120177)** | `2503.11914 – 2503.16913` | Cuối 10/2026 (prescan); 13–17/11/2026 (Colab M1) | 03/12/2026 (`commit 46846b4`) |

### 5.2. Khôi phục tệp `.bbl` và giới hạn cú pháp `biber \entry`

Nhiều phiên bản trên arXiv không kèm tệp `.bib` lẫn `\bibitem` trực tiếp trong `.tex` mà chỉ giữ tệp `.bbl` (đã dàn trang từ `.bib` lúc biên dịch). Theo hướng dẫn Q&A Milestone 1 câu 18 và Milestone 2 câu 2, nhóm giữ lại tệp `.bbl` trong kho mã nguồn và bóc tách trực tiếp các mục `\bibitem` từ đó, giúp giảm tỷ lệ bài không có mục BibTeX từ **23,8%** xuống còn **9,0%–9,1%** (khôi phục hơn 740 bài mỗi dải 5.000 bài).

Trong ~9% bài còn lại không có mục BibTeX (khảo sát chi tiết trên mẫu 449 bài):
- **76%** là bài không có mã nguồn TeX (`_EMPTY`, chủ yếu nộp PDF thuần).
- **11%** là bài vốn không có mục tài liệu tham khảo.
- **12%** (~1,1% toàn kho) sử dụng tệp `.bbl` sinh bởi **biber** với cú pháp `\entry` lồng nhiều cấp khác hẳn `\bibitem`. Bộ parser hiện tại ghi nhận đây là giới hạn đã biết thay vì viết riêng bộ phân tích cho 1,1% dữ liệu; đồng thời lưu ý rằng mục trích xuất từ `.bbl` có cấu trúc trường kém chặt chẽ hơn `.bib` gốc.

### 5.3. Xử lý các trường hợp biên khi bóc tách (Plain TeX & HTML)

Trong giai đoạn phát triển trước ngày 02/12, có 4 bài không bóc tách được (`2507.10483` dùng Plain TeX không có `\documentclass`; 3 bài `2507.08666`, `2507.08667`, `2507.09585` có tệp `main.tex` thực chất là trang HTML). Sau các bản vá PR #76 và PR #79 (bổ sung fallback nhận diện tệp gốc Plain TeX và ghi nhận tệp không phải TeX thành bản ghi rỗng hợp lệ theo `schema_m2`), tỷ lệ thất bại trên toàn bộ 25.000 bài báo (40.389 phiên bản) trong `data/parse.csv` đạt **`fail = 0`**. Riêng khi chạy trên Linux (Google Colab), `Path.glob("**/*.tex")` phân biệt hoa/thường khiến duy nhất 1 phiên bản (`2507.08672 v1` có đuôi `.TEX` viết hoa) trả về `no_root` trên Linux dù phân tích đủ 90 mục BibTeX trên Windows.

---

## 5. Nguồn gốc và giới hạn của dữ liệu

### 5.1. Thời điểm thu thập (Crawl Timestamps)

Kho lưu trữ arXiv liên tục tiếp nhận phiên bản mới, vì vậy toàn bộ số liệu trong quyển sách này phản ánh ảnh chụp tại thời điểm thu thập thực tế của từng thành viên (Q&A M1 câu 23.3). Sự chênh lệch nhẹ về tổng số phiên bản giữa các đợt khảo sát (ví dụ dải `2503.*` của Hửu Duy ghi nhận `8.129–8.130` phiên bản ở đợt đầu cuối tháng 10/2026 và `8.150` phiên bản ở đợt chạy lại trên Colab ngày 14–15/11/2026) xuất phát trực tiếp từ việc tác giả nộp thêm phiên bản mới giữa hai mốc thời gian.

| Thành viên | Dải ID phân công | Đợt thu thập chuẩn hóa trên Colab (M1) | Đợt khôi phục `.bbl` & Parse M2 cuối |
| :--- | :--- | :--- | :--- |
| **Đặng Ngọc Hoàng (24120053)** | `2507.06659 – 2507.11658` | 14–15/11/2026 (đợt đầu 25/10–02/11/2026) | 02–03/12/2026 (`fail = 0`) |
| **Dương Ngọc Minh Thư (24120144)** | `2505.00666 – 2505.05665` | 14–15/11/2026 | 02–03/12/2026 (`fail = 0`) |
| **Trần Ngọc Thanh Tú (24120152)** | `2504.12523 – 2504.17522` | 14–16/11/2026 | 02–04/12/2026 (`fail = 0`) |
| **Nguyễn Lê Anh Tuấn (24120153)** | `2504.07523 – 2504.12522` | 13–14/11/2026 | 02–03/12/2026 (`fail = 0`) |
| **Cáp Hửu Duy (24120177)** | `2503.11914 – 2503.16913` | 14–17/11/2026 (đợt đầu cuối tháng 10/2026) | 02–03/12/2026 (`fail = 0`) |

### 5.2. Khôi phục tệp `.bbl` và trường hợp `biber \entry`

Nhiều bài báo nộp lên arXiv không đi kèm `.bib` và không nhúng `\bibitem` trực tiếp trong `.tex`, mà chỉ giữ tệp `.bbl` đã biên dịch sẵn. Tuân thủ Q&A M1 câu 18 và M2 câu 2, nhóm đã khôi phục giữ lại tệp `.bbl` từ archive gốc để bóc trực tiếp các mục `\bibitem`.

* Kết quả trên dải 5.000 bài đối chiếu (`24120053`): tỷ lệ bài báo thiếu hoàn toàn BibTeX giảm từ **23,8% (1.190 bài)** xuống còn **9,1% (453 bài)** (tương tự trên dải `24120153`: giảm xuống **9,0%** với `450/5.000` bài không có BibTeX).
* Trong nhóm ~9% bài còn lại không có BibTeX (phân rã trên mẫu 449 bài): **76%** vốn không có mã nguồn TeX (`_EMPTY`), **11%** không có mục tài liệu tham khảo, và **12%** (~1,1% toàn kho) dùng `.bbl` do **biber** sinh ra với cú pháp `\entry` lồng nhiều cấp khác hẳn `\bibitem` (nhóm chủ động ghi nhận giới hạn thay vì viết parser riêng cho 1,1% dữ liệu).

### 5.3. Trạng thái xử lý ngoại lệ ở Milestone 2

Sau các bản vá tìm tệp gốc Plain TeX (PR #76, PR #79) và chuẩn hóa trường hợp `main.tex` thực chất là tệp HTML (3 bài `2507.08666`, `2507.08667`, `2507.09585` được ghi nhận hợp lệ là phiên bản `empty` theo `schema_m2`), tổng hợp log bóc tách chuẩn hóa trên **toàn bộ 25.000 bài báo (40.389 phiên bản)** đạt **`fail = 0`** (`37.507` `ok`, `2.882` `empty`). Duy nhất trên môi trường Linux phân biệt hoa/thường (Google Colab), ghi nhận 1 trường hợp biên ở bài `2507.08672 v1` có tệp gốc đuôi `.TEX` viết hoa không khớp `glob("**/*.tex")` (đã ghi nhận rõ trong mục giới hạn của `docs/schema_m3.md`).
