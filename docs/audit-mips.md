# Kiểm tra 80 câu hiện có thuộc chương 9–10

Phạm vi là các bản ghi `c=9` hoặc `c=10` trong `bank.js`: **80 câu**, gồm **58 câu chương 9** và **22 câu chương 10**. Không thêm câu hỏi, không đổi ID, không sửa trực tiếp `bank.js`. Toàn bộ nội dung bổ sung nằm trong `src/review-mips.json` và `src/lessons-mips.json`; đây là một phần của ngân hàng 500 câu hiện có, không phải 80 câu mới.

Mỗi câu đã được đọc riêng, xác định đáp án từ nội dung, viết 2–4 định nghĩa tiền đề, 3–6 bước giải cụ thể, một phép kiểm tra độc lập và một lỗi dễ mắc. Các câu nhận biết cũng có đối chiếu hoặc ví dụ phản chứng riêng; không sinh lời giải từ khuôn chung. Mỗi bản ghi có đúng các khóa `id`, `lesson`, `prerequisites`, `steps`, `check`, `pitfall`, `edits`.

## Độ phủ và kết quả giải

Quy ước A–D tương ứng chỉ số 0–3; X tương ứng chỉ số 4. Danh sách dưới đây ghi kết quả tự giải đối chiếu với khóa hiện có, không phải thay khóa theo suy đoán.

- `mux1` B; `mux2` B; `mux3` B; `mux4` B; `mux5` C; `mux6` B; `mux7` B; `mux8` B; `mux9` B; `mux10` B.
- `mux11` C; `mux12` D; `mux13` B; `mux14` C; `mux15` B; `mux16` B; `mux17` A; `mux18` C; `mux19` D; `mux20` B.
- `mips1` C; `mips2` C; `mips3` B; `mips5` A; `mips6` A; `mips7` A; `mips8` B; `mips9` A; `mips10` B; `mips11` B.
- `mips12` X; `mips13` C; `mips14` A; `mips15` B; `mips16` C; `mips17` B; `mips18` C; `mips19` D; `mips20` B. Không tạo `mips4`: ID ấy không thuộc 80 bản ghi được giao.
- `isa1` A; `isa2` A; `isa3` A; `isa4` B; `isa5` A; `isa6` A; `isa7` A; `isa8` B; `isa9` B; `isa10` A.
- `isa11` A; `isa12` A; `isa13` A; `isa14` A; `isa15` A; `isa16` A; `isa17` A; `isa18` D; `isa19` A; `isa20` A.
- `fmt1` A; `fmt2` A; `fmt3` A; `fmt4` A; `fmt5` A; `isaexp1` A; `isaexp2` A.
- `bitops1` A; `bitops2` A; `bitops3` A; `bitops4` A.
- `loops1` A; `loops2` A; `loops3` A; `loops4` A; `loops5` A; `loops6` A; `loops7` A; `loops8` A; `loops9` A; `loops10` A.

Tổng theo nhóm: 20 MUX + 19 MIPS + 20 ISA + 5 định dạng + 2 opcode mở rộng + 4 phép bit + 10 vòng lặp = **80**. Có 8 bài học, tất cả ID bắt đầu bằng `mips-`; mọi `review.lesson` đều trỏ tới bài tồn tại. Các bài bao quát encoder/decoder/MUX/DEMUX, thanh ghi, ISA, toán hạng và địa chỉ, R/I/J, nhánh tương đối và bit đích J, mặt nạ bit, vòng lặp và CPI.

## Các đề nghị sửa nội dung

Có **4 bản ghi có `edits` khác rỗng**, đều chỉ sửa `t` để làm rõ giả thiết. Có **0 thay đổi đáp án**, **0 thay đổi lựa chọn**, **0 thay đổi `e`**, **0 thay đổi `ex`**, **0 thay đổi `d`**. Vì không thay `d`, toàn bộ năm lời giải theo lựa chọn hiện có được bảo toàn. Các bản ghi khác có `edits: {}`.

- `mux16`: thêm “tích cực cao”. Kết luận D=1 và mã 01 làm Y1=1 giả định ngõ ra không đảo. Việc nêu rõ cực tính tránh lẫn với DEMUX có đầu ra tích cực thấp; giữ đáp án B.
- `bitops1`: thêm “Giả sử các phép cộng không tràn”. `add` MIPS có bẫy tràn có dấu; không có giả thiết này, không thể hứa mọi bộ bốn biến đều cho tổng bằng chuỗi ba lệnh `add`. Với giả thiết, cận dưới n−1 và cách dựng ba phép cộng đều hợp lệ; giữ A.
- `isaexp1`: nói rõ opcode mở rộng không chồng lấn và mỗi opcode hỗ trợ mọi địa chỉ của dạng ấy. Đây là mô hình tiền tố cần có để phép tính 7×16=112 xác định duy nhất, tránh hiểu như tập mã tùy ý có thể hạn chế toán hạng; giữ A.
- `isaexp2`: bổ sung cùng mô hình, đồng thời giữ yêu cầu dùng hết không gian mã. Khi k tiền tố dành cho dạng hai địa chỉ, tổng thao tác bằng k+16(8−k), nhỏ nhất tại k=7; giữ A=23.

Các sửa đổi chỉ được đề xuất trong trường `edits` để bước tích hợp của phiên chính áp dụng; báo cáo này không tuyên bố đã đổi văn bản ngân hàng chạy trên web.

## Các phép tính đã kiểm tra độc lập

- Thanh ghi: một word = 4×8 = 32 bit; số hiệu 5 bit có 2^5=32 chỉ số. Encoder/MUX/DEMUX tám đường cần ba bit vì 2^3=8; bốn đường cần hai bit. Mã 10₂ chọn chỉ số 2, mã 11₂ chọn chỉ số 3 và mã 01₂ chọn chỉ số 1.
- R: 6+5+5+5+5+6=32; I: 6+5+5+16=32; J: 6+26=32. Đích J ghép 4+26+2=32 bit. Ví dụ PC+4=0x10000004, index=3 cho 0x1000000C.
- Nhánh tại PC=100, imm=3: 100+4+3×4=116; không lấy nhánh: 104. Tính ngược (116−104)/4=3. Miền signed16 nhân 4 là −131072 đến +131068, bước 4, đúng 65536 giá trị.
- Opcode mở rộng: 112×16+1×256=2048=2^11; 7×256+16×16=2048. Duyệt k=1…7 cho max số thao tác một địa chỉ bằng 112 và min tổng thao tác bằng 23.
- Mặt nạ 12 bit: 2^12−1=0xFFF; 0xABCD AND 0xFFF=0xBCD. Đảo 32 bit: 0x12345678 XOR 0xFFFFFFFF=0xEDCBA987. Ghép hằng: (0xAAAA<<16) OR 0xF0F0=0xAAAAF0F0.
- Vòng cộng: 3+10×5=53. Mảng: 1000+39×4=1156, word cuối chiếm 1156–1159, sau mảng là 1160. Vòng `beq` với bộ đếm bắt đầu 20 chỉ chạy một lượt vì sau giảm có 19≠0; $t2=20. Tổng 0+1+2+3=6.
- Lệnh động: 3+4×3=15; 2+10×4=42 theo quy ước mỗi dòng một lệnh. CPI: (11×1+4×4)/(11+4)=27/15=1,8.
- Con trỏ từ base+10 giảm trước kiểm tra: các độ dời lúc `bne` là 9…0, nên chạy 10 lần, lấy nhánh 9 lần. Hợp các lượt đọc word bắt đầu ở độ dời 10…1 là các byte 1…13; kiểm tra bằng tập hợp địa chỉ cho 13 byte khác nhau, thay vì 40 byte có tính trùng.

Đã chạy kiểm tra Python bằng cách đọc JSON thực tế và giải mã mảng từ `bank.js`: tập ID bằng chính xác tập 80 ID được giao, không trùng; schema các bản ghi và bài học đúng; giới hạn số tiền đề/bước giải đúng; mọi liên kết bài học tồn tại; các khóa đáp án hiện có khớp 80 kết quả tự giải; các phép số, bit và tập byte nêu trên đều qua `assert`. Đây là kiểm tra dữ liệu, không chạy giả lập MIPS hoặc kiểm thử giao diện web.

Sau phản hồi tích hợp, đã sửa `mips-loops.chapters` thành `[9,10]` vì `isa14` thuộc chương 10 và dùng bài học này. Kiểm tra lại đủ **80/80** ánh xạ xác nhận `q.c` có trong `lesson.chapters` của bài được tham chiếu. Đã bỏ toàn bộ tham chiếu vị trí A/B/C/D và chỉ số `a` khỏi các bước giải, kể cả các mô tả phương án sai ở `mips12`; lời giải dùng nội dung thao tác để vẫn đúng khi đảo lựa chọn. Các chữ còn lại như D trong tín hiệu DEMUX, A trong tên mảng A[39] và A trong chữ viết tắt Architecture là ký hiệu nội dung, không phải nhãn phương án. Danh sách chữ cái trong phần đối chiếu khóa của báo cáo chỉ ghi vị trí gốc phục vụ kiểm tra, không dùng làm hướng dẫn chọn trên giao diện.

Kiểm tra dữ liệu sau khi ghép từng `edits` với câu gốc đạt **80/80**: `d` có đúng 5 phần tử và `d[a]` bằng chính xác `e`. Không có sửa `e` hoặc `d` cần đồng bộ thêm. Đã kiểm tra lại tập ID, schema, số bước và tính độc lập với thứ tự phương án sau những sửa đổi này; số câu vẫn là 80 hiện có trong phạm vi, không tạo câu mới vào tổng 500.

## Giới hạn dữ kiện cần giữ rõ

`mips12` chỉ có mảnh “lw sp)”. Thiếu thanh ghi đích, độ lệch và cú pháp địa chỉ hoàn chỉnh; không có bản đầy đủ xác thực trong phạm vi đầu vào đã đọc. Chỉ nhận ra tên `lw` không đủ kết luận `$t0` hoặc `4($sp)`. Hai cách khôi phục `lw $t0,4($sp)` và `lw $t1,8($sp)` có thao tác cụ thể khác nhau. Vì vậy giữ nguyên **X (`a=4`)**, không sửa đề để hợp thức hóa khóa B của nguồn cũ. Các ví dụ đầy đủ trong lời giải chỉ minh họa sự không duy nhất, không được nhận là bản khôi phục.

MIPS32 trong các bài định dạng dùng mô hình lệnh 32 bit cổ điển, không bao gồm các biến thể mã lệnh nén. Những bài ghi không delay slot được giải đúng giả thiết ấy; không áp thêm quy tắc khe trễ. Bài `loops9` dùng quy ước một dòng `ulw` là một lệnh, không khẳng định đó là số lệnh máy sau hợp dịch. Bài `loops10` đếm vùng dữ liệu của thao tác đọc không căn hàng mà đề đã cho phép, không cho rằng `lw` thường có thể đọc mọi địa chỉ. RISC/CISC được giải là xu hướng truyền thống, không suy ra mọi lệnh có cùng số chu kỳ hoặc mọi CPU cùng họ ISA hỗ trợ mọi phần mở rộng.
