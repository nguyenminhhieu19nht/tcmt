# Kiểm toán chương 11–12: CU, datapath và pipeline

Phạm vi là 70 câu đã có trong `bank.js`, lọc bằng `c` bằng 11 hoặc 12. Ngân hàng đọc lúc kiểm tra có đúng 500 câu. Không thêm câu, đổi ID, đổi thứ tự phương án hoặc sửa `bank.js` trong phần công việc này.

## Kết quả rà soát từng câu

- Chương 11: 42 câu, gồm `ctrl1`–`ctrl20`, `path1`–`path20`, `ctl1` và `ctl2`.
- Chương 12: 28 câu, gồm `pipe1`–`pipe20`, `hazard1`, `hazard2` và `stages1`–`stages6`.
- `src/review-pipeline.json` có đúng 70 bản ghi, mỗi ID xuất hiện một lần và trùng khít tập ID thuộc phạm vi.
- Mỗi bản ghi có chính xác `id`, `lesson`, `prerequisites`, `steps`, `check`, `pitfall`, `edits`. Mỗi câu có 2 định nghĩa tiên quyết viết bằng lời, 3–4 bước riêng theo nội dung câu, một kiểm tra bằng ví dụ đối chứng/lịch khác hoặc phép tính ngược, và một lỗi dễ mắc cụ thể.
- Giải từng câu bằng nghĩa lệnh hoặc đường tín hiệu; riêng câu thời gian thay trực tiếp các số của đề. Không dùng bộ sinh lời giải mẫu theo chương.
- Đáp án sau rà soát khớp toàn bộ đáp án hiện có. Sau kiểm tra chéo, có **1 câu cần sửa lời giải phương án nhiễu**: `pipe15`, chỉ đề xuất sửa `d[3]` qua mảng `edits.d` đủ 5 phần tử. 69 trường `edits` còn lại là `{}`. Giữ nguyên toàn bộ `t`, `o`, `a`, `e`, `ex` và các phần tử `d` khác; không đổi đáp án 6 ns.

## Những điểm đã giải và đối chiếu

- `ctrl1`–`ctrl20`: vai trò CU, phân loại bằng opcode trước khi xét funct khi cần, tín hiệu cho phép ghi/đọc, ALUSrc, MemToReg, điều kiện Branch AND Zero, nối cứng và vi chương trình. Không đồng nhất bit cho phép với dữ liệu hoặc khối tính toán.
- `path1`–`path20`: phân biệt địa chỉ/nội dung, PC/Register File/Instruction Memory/Data Memory, MUX, mở rộng dấu, đường lw/sw/beq và thứ tự IF–ID–EX–MEM–WB. Giải thích riêng năm bước chức năng của datapath đơn chu kỳ không phải năm chu kỳ clock.
- `ctl1`: 0110 chọn trừ theo bảng 4 bit mà câu hỏi viện dẫn; không coi đây là mã bắt buộc của mọi thiết kế. `ctl2`: RegDst=1 chọn rd, khác chọn nguồn giá trị ghi trả.
- `pipe1`–`pipe20`: phân biệt thông lượng và độ trễ, làm đầy pipeline rỗng, tổng stall, tầng chậm nhất, phụ phí mỗi nhịp, tăng tốc và giới hạn trung bình khi số lệnh tăng.
- `hazard1`, `hazard2`: RAW và chuyển tiếp kết quả đã tồn tại; forwarding không bảo đảm loại bỏ mọi stall.
- `stages1`–`stages6`: đổi MHz, tranh một cổng bộ nhớ, lịch phụ thuộc cụ thể và số lệnh động trong vòng lặp.

Các câu hiện tại đã nêu những giả thiết quyết định đáp án: `pipe5` hỏi khoảng cách hoàn tất khi đã đầy; `stages3` cho ghi WB nửa đầu và đọc ID nửa sau; `stages4` cho đường EX/MEM đến EX; `stages5` cho dữ liệu lw cuối MEM; `stages6` chỉ hỏi lịch lý tưởng trước phạt nhánh. Vì vậy giữ nguyên các câu này, bổ sung giải thích trong bản rà soát thay vì sửa lại đề.

## Đối chiếu số học độc lập

- `pipe4`, `pipe6`: 5 × 2 = 10 ns cho một lệnh qua đủ năm bước.
- `pipe5`, `pipe13`: 12 − 10 = 2 ns giữa hai lần hoàn tất; thông lượng tương ứng là 1/2 = 0,5 lệnh/ns.
- `pipe7`: 5 + 10 − 1 = 14 chu kỳ; kiểm tra bằng lệnh 10 bắt đầu IF10 và kết thúc WB14.
- `pipe8`: 4 + 8 − 1 = 11 chu kỳ; lệnh 8 lần lượt qua tầng cuối ở nhịp 11.
- `pipe9`: 14 × 2 = 28 ns; cách khác là 10 ns cho lệnh đầu cộng 9 × 2 ns cho chín đầu ra sau.
- `pipe10`: 10 × 10 = 100 ns tuần tự.
- `pipe11`: 100/28 = 3,571428… ≈ 3,57; nhân ngược 28 × 3,57 = 99,96 ns.
- `pipe14`: max(2,3,4,2) = 4 ns. Nhịp 3 ns không đủ cho tầng 4 ns.
- `pipe15`: max(2,3,5,2) + 1 = 6 ns. Sau phụ phí còn 5 ns cho logic.
- `pipe17`: 5 + 20 − 1 + 3 = 27 chu kỳ.
- `pipe18`: 27 × 2 = 54 ns, cũng bằng 48 ns lý tưởng cộng 6 ns chờ.
- `pipe20`: 2(n+4)/n = 2+8/n ns/lệnh; n=100 cho 2,08 và n=1000 cho 2,008, tiến gần 2.
- `stages1`: 100 MHz → 10 ns, 500 MHz → 2 ns; lần lượt 4 × 10 = 40 ns và (5+4−1) × 2 = 16 ns.
- `stages3`: lệnh 1 WB5; lệnh 2 ID5, EX6, MEM7, WB8; ba lệnh sau WB9, WB10, WB11. Tổng 11 chu kỳ, bằng 9 lý tưởng cộng 2.
- `stages4`: kết quả cuối EX3 đi từ EX/MEM tới EX4; các mốc WB là 5,6,7,8,9, nên tổng 9 chu kỳ.
- `stages5`: dữ liệu cuối MEM4 không kịp EX4; add chuyển sang EX5 và WB7, ba lệnh tiếp WB8, WB9, WB10. Tổng 10 chu kỳ. Lịch minh họa đặt cặp ở đầu; vị trí khác không đổi một chu kỳ phạt theo giả thiết duy nhất một load-use.
- `stages6`: 10 lần giảm, 10 lần bne gồm cả lần cuối không lấy nhánh, 1 khởi tạo và 1 lệnh sau vòng = 22 lệnh động; thêm 4 nhịp đi hết pipeline được 26.
- `path11`: 1111 ở 4 bit = 15−16 = −1; 11111111 ở 8 bit = 255−256 = −1. Offset 16 bit mẫu 65532 cho 65532−65536 = −4.
- `path18`: 100+(−4)=96; lấy 96−100 được lại −4. Offset lw/sw theo byte, không dịch trái 2 như offset nhánh.

Các kết quả số học và ba mốc WB cuối đã được kiểm tra lại bằng Python đọc-only, ngoài phần giải bằng tay cho từng câu.

Kiểm tra chéo phát hiện `pipe15.d[3]` gốc nói “13 cộng nối tiếp mọi tầng”, dễ khiến người học hiểu tổng 2+3+5+2 bằng 13 ns. Tổng các tầng thực tế là 12 ns; phải cộng thêm phụ phí thanh ghi 1 ns mới thành phương án nhiễu 13 ns. Bản sửa nói rõ 12+1=13 ns và vì sao cách cộng nối tiếp không phải công thức chu kỳ pipeline. Đáp án vẫn là max(2,3,5,2)+1=6 ns. `edits.d` giữ nguyên bốn phần tử còn lại, có đúng 5 phần tử và phần tử đúng `d[a]` (`a=1`) trùng chính xác `e`. Chỉ sửa dữ liệu đề xuất trong bản rà soát, không sửa `bank.js`.

Đã rà toàn bộ chuỗi trong `src/review-pipeline.json` và `src/lessons-pipeline.json` để tìm tham chiếu vị trí lựa chọn như A/B/C/D, phương án thứ nhất/thứ hai, đầu/cuối hoặc số thứ tự đáp án. Không thấy tham chiếu phụ thuộc thứ tự phương án cần sửa. Các cách nói “đầu vào thứ hai”, “trường đầu tiên”, “lệnh cuối” và các vị trí IF/ID/EX/MEM/WB mô tả phần cứng hoặc trình tự xử lý, không chỉ vị trí đáp án; các lời chọn đáp án dùng nội dung như 6 ns, RegWrite, rd hoặc tên khối.

## Bảy bài học nền tảng

`src/lessons-pipeline.json` có 7 bài, toàn bộ ID mang tiền tố `pipeline-`:

- `pipeline-cpu-blocks`: địa chỉ/nội dung, PC, các bộ nhớ, thanh ghi, ALU và MUX; gắn 9 câu.
- `pipeline-control-signals`: quyền đọc/ghi, ba MUX, X không ảnh hưởng và Branch/Zero; gắn 15 câu.
- `pipeline-instruction-paths`: đường add/lw/sw/beq, mở rộng dấu, offset byte và năm bước; gắn 12 câu.
- `pipeline-control-design`: opcode, funct, ALUOp/ALUControl, nối cứng và vi chương trình; gắn 7 câu.
- `pipeline-overlap-time`: lịch chồng lấp, làm đầy, độ trễ, khoảng cách đầu ra, stall và lệnh động; gắn 14 câu.
- `pipeline-clock-performance`: tầng chậm nhất, phụ phí, MHz/ns, thông lượng, tăng tốc và giới hạn; gắn 6 câu.
- `pipeline-hazards`: RAW, cấu trúc, điều khiển, bubble và ba lịch có/không forwarding; gắn 7 câu.

Mỗi bài có `id`, `title`, `chapters` là mảng số nguyên, `basics` giải thích đầy đủ từ nền tảng, `formulas` gồm `expression`/`meaning`, một `example` đã thay số và giải đến đáp án, `method` và `traps`. Liên kết `lesson` của cả 70 câu đều trỏ tới ID tồn tại.

## Giới hạn và các kiểm tra cuối

Đọc và đánh giá trên toàn bộ đối tượng câu hỏi hiện có trong `bank.js`, gồm phương án, đáp án, giải thích, ví dụ và năm giải thích lựa chọn. Không mở lại slide 28 hoặc tài liệu gốc được dẫn trong `ref`; do đó phần mã 0110 xác nhận sự nhất quán với bảng quy ước mà câu hiện có mô tả, không phải một lần kiểm chứng ảnh slide độc lập.

Các lịch giả sử pipeline đơn phát, mỗi tầng một nhịp và không có nguy cơ khác ngoài những gì đề nêu. Phần beq dùng mạch cơ bản; ví dụ không tính delay slot. Số phạt nhánh thực tế hoặc các đường forwarding ngoài phạm vi đã cho cần thêm thiết kế cụ thể. Ví dụ add giả sử không xảy ra ngoại lệ tràn số. Điều kiện căn hàng word đã được giải thích trong bài đường lệnh.

Kiểm tra cuối đạt: JSON hợp lệ; 70 ID duy nhất và phủ đúng 42+28; 7 ID bài duy nhất; tiền tố và liên kết bài hợp lệ; 2 tiên quyết/câu; 3–4 bước/câu; đúng tập khóa; chỉ chấp nhận các khóa sửa `t,o,a,e,ex,d`; `d` nếu có sửa phải dài 5; toàn bộ `d` gốc của phạm vi dài 5; tất cả đáp án gốc nằm trong giới hạn phương án. Không chạy build tích hợp vì phần công việc này chỉ sở hữu ba tệp và không được thay đổi đầu ra của các phần khác.
