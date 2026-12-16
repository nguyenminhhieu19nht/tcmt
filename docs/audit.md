# Rà soát và nâng cấp thư viện 500 câu · 1.5

Giữ nguyên **500 mã câu**, gồm **256 giữa kỳ** và **244 cuối kỳ**, theo đính chính của người dùng. Không bổ sung câu mới. Đã đọc, giải và biên soạn hướng dẫn riêng cho từng câu: 2–4 định nghĩa cần biết, 3–6 bước theo dữ kiện thực tế, cách tự kiểm tra và lỗi dễ mắc. Tổng cộng **1.675 bước giải**, liên kết với **49 bài học căn bản** có công thức được giải nghĩa, ví dụ, phương pháp và lưu ý.

## Phạm vi kiểm tra

| Nhóm | Câu | Bài học | Nhật ký |
|---|---:|---:|---|
| Nhập môn và hệ đếm | 127 | 8 | [Rà soát](audit-numbers.md), [kiểm chứng chéo](qa-numbers.md) |
| Boole, cổng và Karnaugh | 80 | 6 | [Rà soát](audit-logic.md) |
| Mạch tổ hợp và tuần tự | 49 | 6 | [Rà soát](audit-circuits.md) |
| Cấu trúc và hiệu năng | 61 | 7 | [Rà soát](audit-performance.md), [kiểm chứng chéo](qa-performance.md) |
| MIPS và ISA | 80 | 8 | [Rà soát](audit-mips.md), [kiểm chứng chéo](qa-mips.md) |
| Datapath và pipeline | 70 | 7 | [Rà soát](audit-pipeline.md), [kiểm chứng chéo](qa-pipeline.md) |
| Cache, bộ nhớ ảo và I/O | 33 | 7 | [Rà soát](audit-memory.md), [kiểm chứng chéo](qa-memory.md) |

Nhật ký nhóm ghi kết quả tại thời điểm biên soạn, có thể dùng chữ “đề xuất/chưa ghép”. Các `edits` đã được áp dụng bằng `src/build.py` vào bản phát hành 1.5. Không đổi chỉ số đáp án đúng. Có **25 câu** sửa đề, cách diễn đạt phương án hoặc giải thích cũ; những câu còn lại vẫn có đầy đủ phần học mới.

Các sửa tiêu biểu: thêm valid và phạm vi dòng/tập được chọn vào điều kiện cache hit; loại miss bắt buộc đầu tiên khỏi ví dụ conflict; làm rõ mạch tuần tự theo trạng thái đang lưu; giới hạn encoder chuẩn; ghi thứ tự bit minterm và hình chữ nhật Karnaugh; phân biệt vị trí MSB/LSB với loại mã dấu; làm rõ tổng nhị phân đầy đủ và opcode mở rộng; sửa lý do loại 13 ns ở bài pipeline. `mips12` vẫn chấm X vì dữ kiện lệnh bị thiếu. Đã bỏ chỉ dẫn chọn theo vị trí A/B/1/2 trong các bước để tương thích việc trộn phương án; chữ A/B vẫn được giữ khi là biến, tên máy, chữ số hex hoặc tên trang.

## Ôn 80/20

Chọn đích danh **51/256 câu giữa kỳ** theo 10 nhóm kỹ năng và **49/244 câu cuối kỳ** theo 12 nhóm; mỗi kỳ có 15 câu kiểm tra không trùng phần cốt lõi. Căn cứ chọn là tính nền tảng và khả năng dùng lại phương pháp trong nhiều bài. Không có thống kê phân bố đề thi thật để quy đổi thành 80% điểm. Tiến độ dùng chung, có luyện lại câu sai, tiếp tục phiên, thi bấm giờ và chữa câu bỏ trống.

## Kiểm thử và giới hạn

`src/build.py` kiểm tra phủ chính xác 500 ID, bài học đúng chương, không trùng lựa chọn, đủ năm phản hồi, `d[a]` thống nhất với lời giải và không có định danh cá nhân. `src/test_web.py` kiểm tra các luồng cũ, 10 lịch, ba cách học, toàn bộ 500 màn hình và 2.500 nhánh phản hồi. `src/test_learning.py` kiểm tra bài học, tìm kiếm, luyện liên quan, tiếp tục phiên, hai kế hoạch 80/20, đề riêng, giấu lời giải khi thi và giao diện 320–1240 px với chữ lớn/nền tối. Chạy cả bản cục bộ, ZIP ngoại tuyến và web sau triển khai.

PDF chứa 500 lời giải và phụ lục 49 bài học. `src/export_library.py` xác minh đủ mã và các phần nội dung trong từng khoảng trang, dựng hai lượt để in đúng mục lục và tạo `pdf-pages.js` theo trang bắt đầu thật. Đã xem mẫu giao diện desktop/điện thoại và trang PDF hệ đếm, cache, câu thiếu dữ kiện.

Rà soát học thuật dựa trên đề và lựa chọn trong thư viện cùng các phép tính/kiểm chứng độc lập; chưa đối chiếu toàn văn lại mọi DOCX/PPTX nguồn. Kiểm thử giao diện không phải chứng nhận học thuật hoặc thử nghiệm hiệu quả học với học sinh thực tế. Không công bố đã chuyển hết giáo trình. Học liệu là tài liệu ôn tập độc lập; giả thiết mô hình ghi trong từng bài vẫn quyết định cách giải.

## English

Version 1.5 preserves all **500 question IDs**: **256 midterm** and **244 finals** questions. No questions were added. Every item was individually solved and annotated with prerequisite definitions, actual-data solution steps, an independent check and a specific pitfall: **1,675 steps**, linked to **49 foundation lessons** with explained formulas, examples and reusable methods. The table above links each group’s review and independent cross-check evidence.

All proposed `edits` in the group records have been applied by `src/build.py`. **25 items** received corrections or clarifications to older wording, options or explanations; answer indices remain unchanged. All other questions also received the new learning sections. Changes address valid/index/tag cache-hit conditions, initial compulsory misses, state-based sequential logic, encoder assumptions, K-map grouping/minterm order, MSB/LSB and signed encodings, full binary sums, opcode assumptions and a pipeline distractor explanation. The incomplete `mips12` remains X. Solution steps use answer content rather than shuffled option positions.

The 80/20 selections explicitly use **51 midterm** or **49 finals** core questions, with 15 disjoint test questions per term. Selection reflects foundational value and transfer between problem types, not measured exam weighting or a guaranteed score. Shared progress, mistakes, resume, timed checks and skipped-question review are supported.

Validation covers exact IDs, schema, lesson scope, choices and feedback, all 500 rendered question screens and 2,500 feedback paths, ordinary crash-course plans, foundation search and linked practice, both 80/20 plans, timed-answer secrecy and 320–1240 px dark/large-text layouts. Checks run locally, on the offline ZIP and after deployment. The PDF includes all solutions and lessons; a two-pass export validates content and records real starting pages in `pdf-pages.js`. Sample desktop/mobile screens and PDF pages were visually inspected.

Academic review used the library’s question text/options and independent calculations; every original DOCX/PPTX was not reread in full. Browser tests are not academic certification or a learning-effectiveness study with actual pupils. Coverage does not claim to include the entire syllabus. This is independent study material; each problem’s stated model assumptions govern its solution.
