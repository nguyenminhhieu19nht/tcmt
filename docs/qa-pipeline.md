# QA độc lập: chương 11–12 và khả năng xáo trộn lựa chọn của circuits

## Kết luận

Đã đối chiếu **70 câu gốc** lọc bằng `c ∈ {11,12}` trong `bank.js` với **70 bản ghi** `src/review-pipeline.json` và **7 bài** `src/lessons-pipeline.json`: 42 câu chương 11, 28 câu chương 12. Không thiếu/thừa/trùng ID; mọi lesson tham chiếu đều tồn tại. Tự giải lại các đáp án trước khi đối chiếu chỉ số: **70/70 đáp án gốc khớp**, không có giá trị timing hoặc bảng điều khiển mới nào cần đổi.

**Không phát hiện mâu thuẫn thực chất giữa `q.e`, `q.d` gốc và steps/formulas mới trong mô hình được nêu.** Có một chỗ giải thích phương án sai của đề gốc cần nói chính xác hơn: `pipe15.d[3]` bỏ sót việc nhắc đến phụ phí khi giải thích số 13 ns. Đây là lỗi diễn đạt nhỏ, không làm sai đáp án hay công thức mới. Chi tiết và câu đề xuất ở mục phát hiện bên dưới.

Không sửa `bank.js`, `src/review-pipeline.json` hoặc `src/lessons-pipeline.json`. Chỉ ghi QA ở tệp này và sửa tham chiếu vị trí trong `src/review-circuits.json` theo phạm vi được cho phép.

## Phát hiện cần lưu ý

### P1 — Nhỏ: `pipe15.d[3]` giải thích số 13 ns chưa đủ

- Vị trí gốc: `bank.js:3539`, chuỗi **“13 cộng nối tiếp mọi tầng.”** Đây là phản hồi của lựa chọn `13 ns`, không phải đáp án đúng.
- Dữ kiện gốc: trễ logic các tầng là 2,3,5,2 ns; phụ phí thanh ghi là 1 ns mỗi nhịp.
- Tính độc lập: tổng riêng các tầng là **2+3+5+2=12 ns**. Muốn tạo giá trị sai 13 ns phải cộng **12+1=13 ns**, tức vừa cộng nối tiếp logic mọi tầng vừa cộng một lần phụ phí.
- Nội dung mới: `review-pipeline.json:383` tính **max(2,3,5,2)+1=6 ns**, đúng. `lessons-pipeline.json:156` dùng cùng công thức max+r, đúng.
- Đề xuất cho chủ tệp gốc: sửa phản hồi thành **“13 ns là cộng 2+3+5+2+1; cách đó cộng nối tiếp logic của mọi tầng. Pipeline dùng max(2,3,5,2)+1=6 ns.”**
- Phân loại: thiếu một thành phần trong lời giải thích phương án sai; **không** có mâu thuẫn đáp án đúng và **không** cần thay `a`.

### Các giả thiết quan trọng đã được kiểm tra và đều có trong nội dung

- `stages3` cho phép WB ghi nửa đầu và ID đọc nửa sau **cùng chu kỳ**. Vì vậy lệnh dùng đọc được ở ID5, sang EX6; chờ đúng hai nhịp, không phải ba. Cả `q.e/d`, review và bài hazards đều nêu nhất quán.
- `stages4` chỉ xét phụ thuộc ALU→ALU liền nhau và có đường **EX/MEM→EX**. Kết quả cuối EX3 dùng được ở EX4; không stall. Không áp dụng kết luận này cho mọi loại phụ thuộc.
- `stages5` dữ liệu load chỉ sẵn **cuối MEM4**; lệnh ALU cần toán hạng cho EX nên không dùng kịp ở EX4. Chờ một nhịp và chuyển tiếp từ **MEM/WB→EX5** cho kết quả đúng. Bài mới ghi rõ mô hình forwarding chuẩn/đầy đủ, không ngụ ý chỉ EX/MEM→EX là đủ cho load.
- Bài hazards nêu riêng rằng forwarding tới EX không tự giải quyết so sánh ở ID hoặc mọi đường dữ liệu store. Đây là giới hạn đúng, không có suy diễn thiếu cơ sở về số stall cho các thiết kế khác.
- Bảng ALUControl 0110=trừ, 0010=cộng, 0000=AND, 0001=OR được nêu là **bảng quy ước đang xét**, không là mã phổ quát của mọi ALU.
- `PCSrc=Branch AND Zero` được giới hạn cho **beq trong mạch đơn giản**. Địa chỉ nhánh dùng PC+4+4×sign_extend(offset16); lw/sw dùng offset byte không nhân 4. Bài mới cũng ghi rõ không xét delay slot.
- Các bảng ghi thanh ghi có ngoại lệ `$zero`, các ví dụ add giả sử không có ngoại lệ tràn; không phát hiện ví dụ vi phạm những giả thiết ấy.

## Dựng lại lịch ba trường hợp forwarding

Đánh số nhịp từ 1, bắt đầu pipeline rỗng; I1 đi IF1,ID2,EX3,MEM4,WB5. Dưới đây ID của I2 là nhịp đọc thành công sau khi chờ; các nhịp giữ ID không phải thêm các lần thực thi của I2.

| Trường hợp | Lúc giá trị sẵn | I2 đọc/nhận và thực thi | WB I1 đến I5 | Tổng |
| --- | --- | --- | --- | --- |
| Không forwarding, WB/ID cùng nhịp | WB5 nửa đầu | Chờ tại ID3–4; đọc ID5 nửa sau; EX6,MEM7,WB8 | 5,8,9,10,11 | 11 nhịp |
| ALU có EX/MEM→EX | Cuối EX3 | EX4 nhận từ EX/MEM; MEM5,WB6 | 5,6,7,8,9 | 9 nhịp |
| lw→add, forwarding chuẩn | Cuối MEM4 | Chờ một nhịp; EX5 nhận từ MEM/WB; MEM6,WB7 | 5,7,8,9,10 | 10 nhịp |

Lịch nền năm lệnh qua năm tầng là 5+5−1=9 nhịp. Ba kết quả tăng thêm lần lượt 2,0,1 nhịp. Các lệnh sau I2 bị giữ tương ứng bởi interlock; không tự tiếp tục vượt I2 trong pipeline theo thứ tự đang xét. Nếu đổi giả thiết đọc/ghi thanh ghi hoặc đường forwarding thì phải dựng lịch lại, không được giữ máy móc các số trên.

## Tính lại mọi ví dụ thời gian và số tầng

| ID hoặc bài | Tính độc lập | So với e/d và nội dung mới |
| --- | --- | --- |
| pipe1 | Hai lệnh, năm tầng: mốc WB5,WB6 → 6 nhịp; nối tiếp cần 10 lượt bước | Khớp, phân biệt nhịp toàn cục với lượt công việc |
| pipe4 | 5×2=10 ns; mốc tầng 2,4,6,8,10 ns | Khớp |
| pipe5 | Khi đầy, WB ở 10 rồi 12 ns → khoảng cách 2 ns | Khớp; ghi chú lịch sử “câu gốc chọn 10 ns” trong e/d không phải khẳng định đáp án hiện tại là 10 ns |
| pipe6 | 2+2+2+2+2=10 ns | Khớp |
| pipe7 | 5+10−1=14 nhịp; I10 IF10,WB14 | Khớp |
| pipe8 | 4+8−1=11 nhịp; I8 ở tầng cuối nhịp 11 | Khớp |
| pipe9 | 14×2=28 ns; cách khác 10+9×2=28 | Khớp |
| pipe10 | 10×10=100 ns | Khớp |
| pipe11 | 100/28=25/7=3,571428… ≈3,57 lần | Khớp |
| pipe12 | 1 lệnh/2 ns =0,5 lệnh/ns =500 triệu lệnh/s | Khớp |
| pipe13 | Một đầu ra bổ sung mỗi nhịp 2 ns →2 ns | Khớp |
| pipe14 | max(2,3,4,2)=4 ns; tổng logic 11 ns không là chu kỳ | Khớp |
| pipe15 | max(2,3,5,2)+1=6 ns; tổng logic 12 ns | Đáp án/formula khớp; xem P1 về phản hồi 13 ns |
| pipe17 | 20+5−1+3=27 nhịp | Khớp |
| pipe18 | 27×2=54 ns; cách khác 48+6=54 ns | Khớp |
| pipe19 | Riêng một lệnh vẫn 5×2=10 ns trong ví dụ năm tầng cân bằng, không phụ phí | Khớp; có phụ phí độ trễ có thể tăng |
| pipe20 | 2(n+4)/n=2+8/n; n=100 →2,08; n=1000 →2,008 ns/lệnh | Khớp; giới hạn 2 là trung bình cả lượt chạy, không phải độ trễ từng lệnh |
| stages1 / bài clock-performance | 100 MHz→10 ns; 4×10=40 ns. 500 MHz→2 ns; (4+5−1)×2=16 ns; tăng tốc 40/16=2,5 | Khớp |
| stages3 / bài hazards | Lịch I2 ID5,EX6,WB8; I5 WB11 | Khớp 11 nhịp |
| stages4 / bài hazards | I2 EX4,WB6; I5 WB9 | Khớp 9 nhịp |
| stages5 / bài hazards | I2 EX5,WB7; I5 WB10 | Khớp 10 nhịp |
| stages6 | Giảm cho các giá trị 9,8,…,0: 10 lần giảm và 10 bne; 1+20+1=22 lệnh; 22+4=26 nhịp | Khớp. Bne lấy nhánh 9 lần và không lấy lần cuối; chỉ là lịch lý tưởng |
| Bài overlap-time | 20+5−1=24 nhịp nền, cộng 3=27; 27×2=54 ns | Khớp |

Các công thức tổng quát đã kiểm tra: C=n+k−1 với n≥1, thêm S là **tổng chu kỳ phạt thực sự**; T=Cτ; τ=max(ti)+r; τ(ns)=1000/f(MHz). Các phạm vi áp dụng đơn phát, pipeline rỗng, mỗi tầng một nhịp và không stall trừ S đã được nội dung mới nêu. Bài hazards còn cảnh báo không cộng máy móc các hình phạt chồng nhau.

## Kiểm tra độc lập đường dữ liệu và tín hiệu

Các mức 0/1 dưới đây dùng đúng cách đánh số MUX của tài liệu mới và sơ đồ đơn chu kỳ cơ bản; X là không ảnh hưởng kết quả kiến trúc trên đường bị chặn.

| Lệnh | RegDst | ALUSrc | MemToReg | RegWrite | MemRead | MemWrite | Branch | Thao tác ALU |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| add R bình thường | 1 | 0 | 0 | 1 | 0 | 0 | 0 | Cộng hai thanh ghi |
| lw | 0 | 1 | 1 | 1 | 1 | 0 | 0 | Cộng cơ sở và offset mở rộng dấu |
| sw | X | 1 | X | 0 | 0 | 1 | 0 | Cộng cơ sở và offset mở rộng dấu |
| beq | X | 0 | X | 0 | 0 | 0 | 1 | Trừ hai nguồn để tạo Zero |

Tự suy từ tác dụng kiến trúc của từng lệnh cho đúng bảng trong `lessons-pipeline.json:43–48`. Sw không ghi Register File nên RegDst/MemToReg là X; việc ALUSrc chọn offset không cắt đường rt→WriteData. Beq không ghi hiệu vào thanh ghi hay RAM.

- `ctrl10`, `path18`: offset16 của −4 là 0xFFFC. Mở rộng dấu cho −4 ở 32 bit; 100+(−4)=96. Nếu mở rộng zero thì offset=65532 và địa chỉ=65632, đúng phản ví dụ mới.
- `path11`: 1111 bù hai 4 bit =−8+4+2+1=−1; 11111111 bù hai 8 bit =−128+127=−1. Số dương 0111→00000111 vẫn bằng 7.
- `path10`: với rs=100, nguồn thứ hai rt=7 cho add ra 107; chọn immediate=4 cho lw ra địa chỉ 104. ALUSrc chọn nguồn, không chọn phép ALU hoặc đích.
- `path16`, `ctrl11`, bài control-signals: ALU có địa chỉ 100 nhưng M[100]=7; lw phải ghi 7 qua MemToReg=1, không phải ghi 100. RegWrite vẫn phải bật riêng.
- `path17`, bài instruction-paths: rs=$sp=100, rt=$t0=7, offset=4 → Address=104, WriteData=7; sw làm M[104]=7. Lw kế tiếp ghi $t1=7, không sửa $sp hay $t0.
- Bài cpu-blocks: PC=100 chọn mã lw, $sp=200, offset=4 cho địa chỉ dữ liệu 204; M[204]=7 nên $t0=7; PC tuần tự kế là 104. Địa chỉ lệnh 100, địa chỉ dữ liệu 204 và dữ liệu 7 không bị lẫn.
- `ctrl15`, `path19`, bài control-design: hai nguồn 7,7 có hiệu 0 nên Zero=1; chỉ Branch=1 mới chọn nhánh. Một add cho kết quả 0 có Branch=0 nên không nhảy nhầm. Duyệt đủ bốn cặp Branch/Zero cho kết quả AND đúng.
- Bài instruction-paths: công thức beq PC+4+4×offset mở rộng dấu là đúng cho mô hình đã nêu; khác công thức load/store chỉ cộng offset byte. PC hiện tại của pipeline phục vụ IF, không đồng thời chỉ tất cả lệnh đang ở EX/WB.

## Đối chiếu các câu khái niệm còn lại

Mỗi ID sau đã được đọc cả đề, lựa chọn đúng, e và đủ năm d rồi đối chiếu review và lesson. Các hàng gộp chỉ gộp chủ đề báo cáo; không thay thế việc giải từng câu.

| ID | Kết luận độc lập và đối chiếu |
| --- | --- |
| ctrl1, ctrl2 | CU phát tín hiệu phối hợp/giải mã; ALU trực tiếp làm số học. Ví dụ sw bật MemWrite, chặn RegWrite khớp e/d. |
| ctrl3, ctrl4 | CU chính phân nhóm bằng opcode; nhóm R còn cần funct. Review không khẳng định opcode một mình luôn chọn hết mọi phép. |
| ctrl5, ctrl6 | RegWrite là quyền ghi Register File, không là giá trị kết quả hay quyền đọc RAM. |
| ctrl7, ctrl8 | MemRead/MemWrite tác động Data Memory; không trộn với việc lấy lệnh. |
| ctrl9 | ALUSrc chọn nguồn thứ hai ALU, không chọn số hiệu đích. |
| ctrl12, ctrl13, ctrl14 | Lw cần đọc nhớ và ghi thanh ghi; sw cần MemWrite, không RegWrite; add R cần RegWrite và kết quả ALU. |
| ctrl16, ctrl17 | Nối cứng dùng logic trực tiếp, vi chương trình dùng từ điều khiển trong bộ nhớ. Nhanh hơn chỉ là xu hướng có điều kiện, không bỏ clock. |
| ctrl18 | Vi lệnh là điều khiển một bước nội bộ, có thể điều khiển nhiều khối, không đồng nhất với lệnh ISA. |
| ctrl19, ctrl20 | Giải mã→tín hiệu→phối hợp datapath là quan hệ công việc; review đúng khi không biến ba mục thành ba chu kỳ bắt buộc. |
| path1 | Datapath là các khối và đường dữ liệu, ví dụ đường load qua thanh ghi→ALU→RAM→thanh ghi. |
| path2, path3 | PC giữ địa chỉ lấy lệnh ở IF; không giữ mã lệnh và không là một GPR. |
| path4 | ALU thực hiện phép theo điều khiển; ví dụ 7+7=14 hoặc 7−7=0 đều đúng. |
| path5, path6 | Register File có các thanh ghi và cổng đọc/ghi; số 8=$t0, số 9=$t1 đúng quy ước MIPS. Sw đọc hai nguồn nhưng không ghi trả. |
| path7, path8 | Instruction Memory giữ mã; Data Memory phục vụ load/store. Bài mới đúng khi giới hạn vào sơ đồ tách lệnh và dữ liệu, không khẳng định mọi máy cần hai chip riêng. |
| path9 | MUX chọn 7 hoặc 4 theo select trong ví dụ; không tạo tổng hay lưu bit. |
| path12, path13 | ALU Control trực tiếp chọn phép từ ALUOp/funct; CU chính tạo quyền đọc/ghi. |
| path14, path15 | RegWrite cho ghi đích thanh ghi hợp lệ, trừ $zero; MemWrite cho ghi đúng Address/WriteData. |
| path20, pipe2 | Thứ tự IF→ID→EX→MEM→WB đúng; năm công việc không đồng nghĩa năm nhịp trên datapath đơn chu kỳ. |
| pipe3 | Thanh ghi pipeline giữ dữ liệu và điều khiển cùng lệnh; ví dụ địa chỉ EX/MEM không bị ALU lệnh sau thay thế là đúng. |
| pipe16 | Stall giữ lệnh chờ dữ liệu/tài nguyên; không bắt buộc mọi tầng hoặc clock đều dừng. |
| ctl1, ctl2 | 0110=trừ theo bảng được viện dẫn; RegDst=1 chọn rd trong sơ đồ đang xét. |
| hazard1, hazard2 | Phụ thuộc tạo/đọc cùng $t0 là RAW; forwarding chuyển giá trị đã có, không đảm bảo xóa mọi stall. |
| stages2 | IF và MEM tranh một cổng nhớ là nguy cơ cấu trúc, không đòi có quan hệ dữ liệu RAW. |

## Sửa khả năng chịu xáo trộn của circuits

Phát hiện **50 tham chiếu vị trí** trong `src/review-circuits.json`: câu chốt đáp án ở cả **49 review** dùng “phương án 1/2/3/4”, cộng một câu `b6-15.check` dùng “loại phương án 1”. Các câu ấy sẽ sai hoặc gây hiểu nhầm khi lựa chọn được xáo trộn.

Đã thay cả 50 chỗ bằng nội dung đáp án/đối tượng cần loại, ví dụ “chọn phương án 3”→“chọn «XOR»”, “loại phương án 1”→“loại lựa chọn «Cấp trực tiếp cho mọi flip-flop»”. Các câu số lượng như “chọn «3»” là **giá trị đáp án ba đầu vào**, không phải số thứ tự lựa chọn. Các ký hiệu A,B,C,D trong biểu thức hoặc tên bit được giữ vì đó là biến logic, không phải chữ cái nhãn đáp án.

Kiểm tra lại toàn tệp bằng tìm mẫu vị trí bằng số/chữ, “đầu/cuối/thứ”, “chọn A/B/C/D” và đọc các kết quả liên quan: **không còn tham chiếu vị trí lựa chọn**. Tệp vẫn có đúng 49 ID, số prerequisites/steps đúng giới hạn, `d` sửa vẫn có năm phần tử. Không đổi đáp án kiến thức hoặc các đề xuất factual edits của circuits.

## Bằng chứng kiểm tra tự động và phạm vi

Python đã đối chiếu tập ID và 70 chỉ số đáp án với danh sách đáp án tự giải, kiểm tra mọi liên kết bài, dựng ba lịch interlock/forwarding, tính các ví dụ chu kỳ/ns/MHz/tăng tốc, kiểm tra mở rộng dấu và các số địa chỉ/dữ liệu. Các kiểm tra tính toán và kiểm tra cấu trúc/không còn vị trí của circuits đều đạt. Việc so sánh ý nghĩa e/d với văn giải mới được đọc và đánh giá trực tiếp, không coi phép kiểm tra schema là kiểm chứng nội dung.

SHA-256 các nguồn đã đọc ở lượt QA này để nhận diện snapshot (không sửa các tệp đó):

```text
bank.js
d866f4d6e79bf4d074848ccd2e189dcf06819c192c19e1184295219958c00aa3
src/review-pipeline.json
765e1366118c79bb43b4d0748da213ad9c3378267d0637ecc99cf3c1d90f9e6e
src/lessons-pipeline.json
516cd314b734aeda30ca84d14c8054dcb5d145a9a52677efeecdff134901e274
```

Kết luận QA giới hạn trong bộ câu hỏi và mô hình được mô tả. Không kiểm thử giao diện hoặc phần tích hợp dữ liệu mới vào ứng dụng trong lượt này.

Ghi chú kiểm tra cuối: `bank.js` thay đổi đồng thời bởi công việc khác trong workspace, sau khi snapshot ở trên được đọc. Hash quan sát sau đó là `fa1c62ad5172cb23f6cd59fbaad0c17e92247deb19b0af7091538b5ade7f3fe8`. Bản ghi `pipe15` đã có thêm `lesson` và `study`; đề, đáp án, e/d của câu này vẫn giữ nguyên, gồm phát hiện P1. Tập chương 11–12 vẫn có 70 ID. Hai JSON pipeline vẫn giữ nguyên chính xác hash nêu trên. Vì không lưu bản sao đầy đủ trước khi có thay đổi đồng thời, không khẳng định toàn bộ byte hoặc mọi trường gốc của `bank.js` không đổi; các kết luận đối chiếu ban đầu gắn với snapshot đã đọc. Tác vụ QA này không ghi vào `bank.js`.
