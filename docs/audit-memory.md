# Kiểm tra nhóm bộ nhớ, cache và nhập xuất

Phạm vi là đúng 33 câu hiện có có `c` bằng 13 hoặc 14 trong `bank.js`: chương 13 có 21 câu, chương 14 có 12 câu. Không thêm câu hỏi, không đổi ID. Tệp này chỉ báo cáo nhóm được giao, không xác nhận lại toàn bộ ngân hàng 500 câu.

Đã giải riêng từng câu: `cache1`–`cache20`, `map1`–`map4`, `vm1`–`vm5`, `trace1`–`trace4`. Mỗi bản ghi ôn tập có 2–4 định nghĩa nền tảng, 3–6 bước theo đúng nội dung câu, một cách kiểm độc lập và một lỗi dễ mắc cụ thể. Bảy bài học mang tiền tố `memory-` giải thích từ đơn vị byte, địa chỉ, độ trễ đến AMAT, ánh xạ, vết cache, phân trang, TLB, thay trang và nhập xuất. Tất cả tham chiếu `lesson` được giải quyết trong tệp bài học cùng nhóm.

## Hai câu cần sửa nội dung

- `cache7`: đáp án hiện tại đúng. Sửa `e` và toàn bộ mảng `d` gồm đúng 5 phần tử để nói rõ **valid=1 và tag khớp yêu cầu**. Câu cũ nói cả tag và bit hợp lệ đều phải “khớp yêu cầu”, không diễn đạt đúng vai trò của valid. Không đổi câu hỏi, lựa chọn hay chỉ số đáp án.
- `trace4`: đáp án conflict miss đúng với các lượt đẩy nhau sau khi đã gặp cả hai block. Sửa riêng `t` để hỏi rõ các lượt luân phiên tiếp theo sau lần đầu đọc mỗi block. Cụm “miss sau lần đầu” trước đó có thể khiến người học tính lần đầu đọc block 4 là conflict, trong khi nó vẫn là compulsory/cold miss. Giữ nguyên đáp án và giải thích hiện có.

31 câu còn lại có `edits` rỗng. Không có sửa đổi chỉ số đáp án `a` hoặc phương án `o`. Các trường giải thích `e`, `ex`, `d` được giữ nếu không cần sửa kiến thức; phần hướng dẫn sâu hơn nằm trong bản ghi ôn tập mới. Các sửa đổi là dữ liệu đề xuất trong `review-memory.json`; nhóm này không trực tiếp sửa `bank.js`.

## Kết quả tính lại độc lập

- `cache9`: 100%−90%=10% miss.
- `cache18`: 2+0,1×50=7 ns. Kiểm bằng hai nhánh: (90×2+10×52)/100=7 ns; 50 ns là phần thêm, 52 ns mới là tổng một miss.
- `map1`: 19=2×8+3, dòng 3.
- `map2`: 4×1024/16/2=128 tập; nhân ngược 128×2×16=4096 byte.
- `map3`: offset 4 bit, index 6 bit, tag 22 bit; 22+6+4=32.
- `vm1`: trước D, lần dùng cuối A=4, B=2, C=3; LRU loại B, trạng thái cuối A,C,D.
- `vm2`: thời điểm nạp A=1, B=2, C=3; FIFO loại A, trạng thái cuối B,C,D. Cả hai vết A,B,C,A,D có 4 miss và 1 hit.
- `vm3`: 4×1024=4096=2^12; offset 12 bit, miền 0–4095.
- `vm4`: 32/8=4 byte/lượt; đề không cho lượt/giây để tính băng thông.
- `trace1`: 32/8=4 dòng; tag/index/offset=27/2/3 bit. Địa chỉ 36 có tag/index/offset=1/0/4; ghép ngược ra 36.
- `trace2`: block 0,0, kết quả M,H.
- `trace3`: block 2,2,0,0,6,2,2; dòng 2,2,0,0,2,2,2; tag 0,0,0,0,1,0,0. Kết quả M,H,M,H,M,M,H, đúng 3 hit và 4 miss.
- `trace4`: 4//8=0 và 36//8=4; cả hai cùng dòng 0. Một cache fully associative cùng bốn dòng giữ được cả hai nên các miss luân phiên là do xung đột ánh xạ, sau hai cold miss đầu.
- Ví dụ dịch trang trong bài học: 8205=2×4096+13; khung 7 cho PA=7×4096+13=28685, giữ nguyên offset 13.
- Ví dụ bus trong bài học: 32 bit/lượt là 4 byte/lượt; 100.000.000 lượt/giây cho 400.000.000 byte/giây=400 MB/s, theo MB thập phân.

## Giới hạn và giả thiết

Việc đối chiếu dựa trên nội dung và lựa chọn trong `bank.js`; không xác nhận từng trang tài liệu gốc được nêu trong `ref`. Cấu hình cache được hiểu là dung lượng dữ liệu, không tính tag và bit điều khiển. Các bài vết đọc giả sử miss nạp cả block theo mô hình thông thường của đề. Công thức AMAT dùng mô hình tra tuần tự, một tầng cache trước tầng nhớ dưới; không suy rộng thành mô hình CPU có truy cập chồng lấp hoặc nhiều tầng nếu chưa có dữ kiện.

Các giải thích phân biệt TLB miss với page fault, cache miss với page fault, và phần phạt thêm với tổng thời gian miss. Bộ nhớ ảo không được mô tả là bắt buộc dùng swap cho mọi trang; không phải mọi page fault đều đọc đĩa hoặc đều có thể khôi phục. Các phép tính băng thông là lý thuyết và chỉ dùng tần suất truyền khi được cho rõ. Độ rộng bus trong `vm4` chỉ đủ kết luận lượng dữ liệu mỗi lượt.

## Kiểm tra dữ liệu sau khi ghi

Đã phân tích JSON thành công và kiểm tra bằng Python: ngân hàng nguồn có đúng 500 câu; tập ID chương 13–14 bằng chính xác tập 33 ID trong bản ôn tập, không thiếu, không thừa và không trùng. Tất cả bản ghi có đúng các trường yêu cầu, 2–4 định nghĩa, 3–6 bước; mọi mảng `d` sau khi áp dụng sửa đổi có đúng 5 phần tử, mỗi `o` vẫn có 4 phần tử và mọi chỉ số `a` giữ nguyên. Có đúng 7 bài học với ID `memory-`, các trường công thức và ví dụ đúng cấu trúc; tất cả liên kết bài học hợp lệ và mọi bài đều được sử dụng. Bộ tính kiểm độc lập tái hiện các kết quả số, trạng thái cuối của vết cache và nạn nhân FIFO/LRU nêu trên. Không kiểm thử giao diện vì ba tệp này là dữ liệu đầu vào chờ tích hợp.

Đã rà lại các bước giải để dùng nội dung đáp án thay cho vị trí lựa chọn, vì ứng dụng xáo trộn phương án. Đã bỏ tham chiếu vị trí ở `cache3`, `cache9`, `cache20`, `trace2`, `trace4`, đồng thời ghi tường minh tên đáp án ở `cache5` và `cache16`. Mục giải thích đáp án đúng `cache7` trong `edits.d[0]` trùng chính xác `edits.e` để nhất quán trước khi bộ dựng chuẩn hóa.
