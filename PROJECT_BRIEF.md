# Ghi chú đồng bộ kho tài liệu Jupyter Book — Nhóm 04 (HCMUS)

> **Cập nhật cuối:** 04/12/2026  
> **Phạm vi:** Kho báo cáo Jupyter Book cho Milestone 1 và Milestone 2 (`introds-arxiv-book`), xuất bản tại `https://introds-arxiv-book.github.io/introds-arxiv-book/`.

## Tóm tắt số liệu chốt (25.000 bài báo — 5 thành viên)
- **Milestone 1 (Thu thập & đối soát):** 25.000/25.000 bài Discovery (`100%`), 40.485 versions tải về (40.535 lượt tải; 37.614 `ok`, 2.709 `pdf_only`, 162 `http_404`, 50 lượt lỗi mạng tạm thời gồm 48 `incomplete_read` và 2 `http_429`), 37.610 versions giải nén TeX thành công, giảm 93,37% dung lượng đĩa (`166,43 GiB` → `11,031 GiB`).
- **Trích dẫn Semantic Scholar:** 24.281/25.000 bài có danh mục tham khảo (`97,12%`), tổng **1.030.746** references, trong đó **479.940** trích dẫn có định danh arXiv (**46,56%**).
- **Milestone 2 (Bóc tách & chuẩn hóa):** 25.000 bài báo, **40.389** versions (`37.507` `ok`, `2.882` `empty`, `fail = 0`), khử trùng lặp phần tử trên cả 5 dải từ **16.165.267** xuống **10.965.146** phần tử duy nhất (**−32,17%**), tổng thời gian parse trọn bộ trên Colab CPU-only (`--workers 2`) đạt **14.951,92 s** (`0,598 s/bài`, Peak RAM tối đa `1.696,90 MB`, đầu ra `5,23 GiB`).
