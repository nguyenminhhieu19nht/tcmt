# Rà soát chương 2–4: Boole, cổng logic, K-map

Nguồn rà soát là mảng JSON trong `bank.js`, lọc chính xác `c` thuộc `{2,3,4}`. Phần rà soát nằm trong `src/review-logic.json`; các sửa đổi được đề xuất trong trường `edits`, chưa ghi trực tiếp vào `bank.js`.

## Phạm vi và số lượng

- 80/80 câu hiện có được giải và rà soát riêng: `b2-1` đến `b2-40` (40 câu), `b3-1` đến `b3-20` (20 câu), `b4-1` đến `b4-20` (20 câu).
- Mỗi mục có đúng các trường `id`, `lesson`, `prerequisites`, `steps`, `check`, `pitfall`, `edits`. Có 2–4 định nghĩa nền và 3–6 bước cụ thể mỗi câu.
- Các bước được viết riêng theo dữ kiện câu hỏi. Câu tính giá trị có phép thay số; câu rút gọn có biến đổi biểu thức; câu nhận diện khái niệm có bảng, trường hợp hoặc ví dụ tính toán cụ thể để giải thích lựa chọn.
- 6 bài học: `logic-notation-truth`, `logic-laws`, `logic-demorgan`, `logic-gates`, `logic-kmap-groups`, `logic-kmap-minterms`. Cả 80 tham chiếu `lesson` đều trỏ đến một bài học tồn tại.
- 9 câu có đề xuất sửa, tổng cộng 10 trường: 7 trường `t`, 1 trường `e`, 2 trường `d`.
- Không đổi ID, phương án `o`, khóa `a` hoặc ví dụ `ex`. Không phát hiện khóa sai trong 80 câu hiện tại. Có 71 mục `edits` rỗng.
- Giữ nguyên lời giải `e` của 79 câu và dãy `d` của 78 câu. Hai dãy `d` thay thế đều có đúng 5 phần tử: bốn lời giải theo thứ tự phương án và một kết luận.

## Các đề xuất sửa và lý do

- **b2-20 — `d`:** Lời giải phương án thứ tư đang nói “B đứng riêng”, trong khi phương án thực tế là `A+B+A`. Đẳng thức `A+B+A=A+B` có B đứng riêng, nhưng cần viết rõ bước này để giải thích đúng phương án. Dãy thay thế chỉ rõ phản ví dụ `A=0,B=1` và phân biệt đủ bốn lựa chọn. Đáp án A vẫn đúng vì `A+AB=A`.
- **b4-7 — `e`, `d`:** Câu hỏi về kích thước có đáp án 8 đúng, nhưng giải thích cũ nói 8 ô có thể hợp lệ “nếu các ô kề nhau”, thiếu điều kiện hình chữ nhật theo Gray. Tám ô liên thông dạng ngoằn ngoèo chưa đủ. Giải thích mới nêu ví dụ 2×4 và điều kiện không chứa ô 0 khi nhóm ô 1; không thay câu hỏi hoặc khóa.
- **b4-11, b4-12 — `t`:** Thêm quy ước đánh số theo AB, A là bit cao nhất. Khi không nói thứ tự bit, người mới có thể đọc chỉ số theo BA và đi đến đáp án khác. Lời giải gốc đã dùng đúng thứ tự chuẩn nên giữ nguyên `e`, `d`.
- **b4-13, b4-14, b4-20 — `t`:** Thêm quy ước ABC, A là bit cao nhất và C là bit thấp nhất. Điều này làm rõ vì sao các chỉ số lẻ giữ C=1, các chỉ số chẵn giữ C=0 và các số 0–3 giữ A=0. Giữ nguyên lời giải và khóa đúng hiện tại.
- **b4-15, b4-16 — `t`:** Thay cách nói nhóm các ô 1 “kề nhau” bằng nhóm hợp lệ tạo hình chữ nhật, cho phép nối mép. Nhóm bốn ô hình L cũng có thể liên thông nhưng không khử hai biến thành một hạng, nên cách nói cũ thiếu điều kiện. Với nhóm hợp lệ, 4=2² khử 2 biến và 8=2³ khử 3 biến, đúng khóa hiện có. `e` và `d` không đổi.

## Những điểm đã kiểm tra và giữ nguyên

- `b2-39`: Lời giải hiện tại đã bác bỏ dòng `A+AB=A+B` được nó dẫn lại từ tài liệu tiếng Anh và nêu đúng `A+AB=A`. Kiểm tra độc lập tại `A=0,B=1`: vế đầu 0, còn A+B bằng 1. Không sửa thêm vì ngân hàng hiện tại đã đúng. Rà soát này không xác minh trực tiếp nội dung tệp tiếng Anh được lời giải dẫn lại.
- `b2-33`: Hai phương án đầu đều là đẳng thức Boole đúng, nhưng đề hỏi rõ AND phân phối qua OR. Chỉ `A(B+C)=AB+AC` đúng yêu cầu; `A+BC=(A+B)(A+C)` là OR phân phối qua AND. Không coi đây là lỗi hai đáp án.
- `b2-13`, `b2-20`, `b2-34`, `b2-35`, `b2-39` cùng kiểm tra hấp thụ ở các cách hỏi khác nhau; giữ đủ từng ID và viết kiểm tra riêng. Các câu trùng dạng khác cũng giữ nguyên phạm vi ngân hàng.
- `b3-15`, `b3-16`: NAND và NOR đều vạn năng theo nghĩa từng loại riêng có thể dựng NOT, AND, OR. Câu b3-16 hiện đã dùng chữ “đều” và giải thích từng loại tự đủ, nên không cần sửa đề. Phần học bổ sung công thức dựng cổng để người mới hiểu thay vì chỉ nhớ tên.
- `b4-6`: Lũy thừa của 2 là điều kiện cần về số ô, không phải khẳng định đủ điều kiện hình dạng. Câu hỏi chỉ hỏi số lượng nên giữ nguyên; bài học và phần rà soát nói rõ hình chữ nhật.
- `b4-8`, `b4-15`, `b4-16`: Phân biệt số biến bị khử với số biến còn lại. Trong bản đồ bốn biến, nhóm 1/2/4/8 ô còn 4/3/2/1 biến tương ứng. Không có nhóm 16 trong phương án b4-8 nên chọn nhóm 8 đúng.
- `b4-10`, `b4-18`: Kề nhau nghĩa là khác đúng một bit trong bản đồ Gray chuẩn, bao gồm mép đối diện; không lấy đường chéo hoặc mọi ô cùng hàng làm điều kiện kề.
- `b4-17`: Ưu tiên nhóm lớn là hướng dẫn đúng, nhưng vẫn phải phủ đủ ô 1 và loại nhóm thừa. Phần rà soát đưa ví dụ chồng nhóm hợp lệ `Σm(0,1,2,3,4,5)=A′+B′` để kiểm chứng cụ thể.

## Xác minh

Đã đọc JSON bằng Node và kiểm tra thành công các điều kiện: đủ đúng 80 ID nguồn được giao, không trùng, không thiếu, không dư; chia chương 40/20/20; số bước và định nghĩa đúng giới hạn; khóa trường đúng cấu trúc; trường sửa chỉ thuộc tập được phép; dãy `d` được sửa có đúng 5 mục; 6 bài học có đủ trường bắt buộc và mọi tham chiếu đều khớp. Đối chiếu từng khóa nguồn với danh sách đáp án được giải lại độc lập, không có khác biệt.

136 phép kiểm tra tính toán đều đạt. Các kiểm tra duyệt mọi đầu vào của các đẳng thức đơn vị, thống trị, lũy đẳng, phần bù, phủ định kép, hấp thụ, giao hoán, kết hợp, phân phối, De Morgan; công thức XNOR; mạch NOT/AND/OR dựng riêng bằng NAND hoặc NOR; kết quả mạch cụ thể b3-19 và b3-20. Các hàm Σm ở b4-11, b4-12 được kiểm tra đủ bốn hàng; b4-13, b4-14, b4-20 đủ tám hàng, gồm cả các chỉ số ngoài tập ô 1. Ví dụ hai nhóm chồng lấp cũng được đối chiếu đủ tám hàng.

## Giới hạn

Chỉ ba tệp được giao được thay đổi. Chưa áp dụng `edits` vào `bank.js`, chưa thay đổi bộ dựng dữ liệu hoặc giao diện, và chưa chạy kiểm tra tích hợp hiển thị; công việc ghép các phần thuộc phiên điều phối. Các phép kiểm tra là kiểm tra dữ liệu và logic, không phải mô phỏng cổng phần cứng hoặc kiểm tra ảnh mạch. Không có sơ đồ hình ảnh trong 80 câu được chọn; việc kiểm tra dựa trên văn bản, biểu thức, phương án và lời giải trong ngân hàng hiện tại. Các quy ước nhóm trong bài học áp dụng cho K-map chuẩn ít biến; không suy rộng sang mọi kiểu bố trí bản đồ nhiều biến.
