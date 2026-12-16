# QA độc lập 80 câu chương 9–10

Đã đọc từng câu, phương án, khóa, `e`, `ex`, `d` và phần `study` trong `bank.js` hiện tại với `c=9,10`; đối chiếu từng mục với `src/review-mips.json` và đọc đủ `src/lessons-mips.json`. Phạm vi gồm **80 câu: 58 câu chương 9 và 22 câu chương 10**, **80 mục ôn tập**, **8 bài học**. Các ID được giữ nguyên, bao gồm việc không có `mips4` trong nguồn; không tự thêm ID để lấp khoảng số.

**Kết luận:** Không phát hiện khóa sai, kết quả số sai, công thức sai hoặc mâu thuẫn giữa phần ôn tập và câu hỏi hiện tại. Có một đề xuất bổ sung giải thích tràn của `sub` ở mức thấp bên dưới; không cần đổi đáp án. Chỉ tạo tệp QA này, không sửa dữ liệu.

## Góp ý có thể áp dụng

- **Mức thấp — `lessons-mips.json`, bài `mips-instructions`, `basics` và công thức `sub`:** Bài nói rõ `add` và `addi` gây ngoại lệ khi tràn số có dấu, nhưng chưa nói điều tương tự cho `sub`. Với `sub rd,rs,rt`, công thức ghi kết quả cần điều kiện không tràn, giống công thức `add`. Nên thêm: “sub cũng gây ngoại lệ nếu hiệu vượt miền số có dấu 32 bit; subu không bẫy tràn.” Ví dụ `0x80000000 − 1` cho kết quả toán học −2147483649, nằm ngoài miền; `sub` không đơn giản ghi 0x7FFFFFFF như một kết quả bình thường. Câu `mips20` dùng 10−4=6 nên không ảnh hưởng đáp án. Đây là bổ sung điều kiện cho người mới, không phải lỗi phép tính hiện có.
- **Mức thấp — giả thiết địa chỉ đọc trong `loops10`:** Kết quả 13 là số địa chỉ byte của dữ liệu được yêu cầu, không phải số byte truyền trên bus/cache hoặc tất cả byte vật lý mà chuỗi khai triển `ulw` có thể chạm tới. Phần ôn tập đang tính đúng hợp các word được yêu cầu; nên giữ cách hiểu này nếu sau này thêm mô phỏng phần cứng. Không đổi đáp án 13.

## Bằng chứng kiểm tra từng mục

Mỗi ID dưới đây đã được đối chiếu riêng với nội dung lựa chọn đúng và các bước ôn tập. Nội dung đáp án được ghi trực tiếp để không phụ thuộc thứ tự đảo lựa chọn.

### Encoder, decoder, MUX, DEMUX — 20/20

- `mux1`: Encoder chuẩn với đúng một đường tích cực đổi **2ⁿ đường vào thành n bit mã**. I5 của encoder tám đường cho 101; không đảo chiều decoder.
- `mux2`: **3 đầu ra mã**, vì 2³=8 mã 000–111.
- `mux3`: Encoder 4→2 có **4 ngõ vào dữ liệu**; không cộng cả hai phía thành 6.
- `mux4`: Decoder đầy đủ nhận **n bit chọn một trong 2ⁿ ngõ ra**; ví dụ 10 chọn Y2.
- `mux5`: Decoder 3→8 có **8 ngõ ra**, bằng 2³.
- `mux6`: Decoder 2→4 cần **2 bit địa chỉ**, vì 2²=4.
- `mux7`: Đề đã nói tích cực cao và đang cho phép; **đúng 1 ngõ ra bằng 1**. Không áp kết luận này cho decoder bị vô hiệu hóa hoặc đếm bit 1 của đầu ra tích cực thấp.
- `mux8`: MUX **chọn một nguồn trong nhiều nguồn ra một đường**. Y=I[S]; giá trị mã chọn không phải giá trị dữ liệu Y.
- `mux9`: MUX 4→1 cần **2 bit chọn**; bốn đường dữ liệu được đếm riêng.
- `mux10`: MUX 8→1 cần **3 bit chọn**; hai bit không đủ tám nguồn.
- `mux11`: S1S0=10 cho 2×1+0=2, chọn **I2**, không đọc ngược thành I1.
- `mux12`: S1S0=11 cho 2+1=3, chọn **I3**; chỉ số bắt đầu từ 0.
- `mux13`: DEMUX **đưa D từ một đầu vào đến ngõ ra được chọn**; khác decoder thuần ở đầu dữ liệu D riêng.
- `mux14`: DEMUX 1→4 có **4 đường dữ liệu ra**, không phải hai đường chọn.
- `mux15`: DEMUX 1→8 cần **3 bit chọn**, đủ địa chỉ 0–7.
- `mux16`: D=1, S1S0=01, tích cực cao nên **Y1=1**, các đường khác 0. Điều kiện tích cực cao đã có trong câu hiện tại, khớp `edits.t`.
- `mux17`: Chiều ngược decoder trong điều kiện một đường tích cực là **Encoder**; không suy kết quả cho nhiều đường cùng bật.
- `mux18`: Data selector là **MUX**, chọn giá trị nguồn.
- `mux19`: Data distributor là **DEMUX**, chọn đích cho một nguồn.
- `mux20`: **MUX chọn nguồn, DEMUX chọn đích**; không coi hai khối là phần tử nhớ hoặc bộ cộng nguồn.

### Thanh ghi và lệnh MIPS — 19/19

- `mips1`: Một thanh ghi đa dụng MIPS32 rộng **32 bit**, tương đương 4 byte hoặc 8 chữ số hex.
- `mips2`: Tệp thanh ghi có **32 thanh ghi kể cả $zero**; 5 bit số hiệu chứa 0–31. Không trừ $zero để trả 31.
- `mips3`: Địa chỉ trở về theo quy ước nằm ở **$ra**; jal ghi liên kết, jr $ra dùng nó. Không có yêu cầu tính PC+4/PC+8 trong câu này.
- `mips5`: Đỉnh ngăn xếp được theo dõi bằng **$sp**. Ví dụ 1000−8=992 đúng cho stack phát triển xuống; bài học đã nói việc cấp byte phải tuân thủ căn hàng của quy ước gọi hàm.
- `mips6`: **add** là lệnh thật nhận hai nguồn thanh ghi và bẫy tràn có dấu. Ví dụ 0x7FFFFFFF+1 vượt cực đại 2147483647 là đúng; addi có một nguồn hằng.
- `mips7`: Khi không tràn, **$t0=$t1+$t2**. Hai nguồn 5 và 3 tạo 8 ở đích đứng đầu, không ghi ngược vào nguồn.
- `mips8`: Cộng hằng trong các lựa chọn là **addi**. Immediate 16 bit mở rộng dấu; addu vẫn nhận hai thanh ghi và không bẫy tràn.
- `mips9`: Khi không tràn, **$t0=$t1+10**; $t1=7 cho 17. Hằng −10 mới làm giảm 10.
- `mips10`: Nạp word bộ nhớ→thanh ghi là **lw**. Ví dụ $sp=1000, offset=4 đọc word tại 1004; không ghi ngược bộ nhớ.
- `mips11`: Ghi word thanh ghi→bộ nhớ là **sw**; toán hạng thanh ghi đầu là nguồn. Ví dụ ghi 12 vào word tại 1000 không làm đổi nguồn 12.
- `mips12`: Mảnh **“lw sp)” thiếu dữ kiện** để chọn thao tác cụ thể. Cả đích $t0 và offset 4 đều không xác thực; không tự phục hồi thành lw $t0,4($sp). Khóa hiện tại **a=4** đúng là lựa chọn bổ sung thiếu dữ kiện của ứng dụng, dù mảng `o` chỉ có bốn phương án thường. `app.js:39` định nghĩa nội dung lựa chọn ấy; đây không phải khóa vượt miền cần sửa.
- `mips13`: Nhảy trực tiếp vô điều kiện trong vùng cho phép là **j**. Không kết luận j mã hóa được mọi địa chỉ 32 bit; ví dụ gốc đã ghi mô hình không delay slot.
- `mips14`: beq lấy nhánh khi **hai giá trị bằng nhau**; 5,5 đúng và 5,3 sai. Nhãn LOOP không là đích ghi dữ liệu.
- `mips15`: Nhánh khi hai thanh ghi khác nhau là **bne**; nguồn so với $zero bằng 1 thì lấy, bằng 0 thì không.
- `mips16`: add thuộc **R-type**, có rs,rt,rd và funct. Tổng trường 6+5+5+5+5+6=32.
- `mips17`: lw/sw thuộc **I-type**, base vào rs, thanh ghi dữ liệu vào rt, offset vào immediate 16 bit; 6+5+5+16=32.
- `mips18`: j thuộc **J-type**, opcode 6 bit và chỉ số đích 26 bit; không có dạng B riêng trong ba dạng cơ bản đang học.
- `mips19`: li đặt nguồn 5 và 3, add tạo **$t2=8**. li được giải thích là giả lệnh, không khẳng định mọi hằng chỉ cần một lệnh máy.
- `mips20`: sub lấy nguồn thứ nhất trừ nguồn thứ hai, **$t2=10−4=6**. Không có tràn trong dữ kiện này; góp ý tràn tổng quát của sub được nêu phía trên.

### Khái niệm ISA và định địa chỉ — 20/20

- `isa1`: **Instruction Set Architecture**, Set là tập lệnh.
- `isa2`: ISA là **giao diện giữa phần mềm và bộ xử lý**, gồm cách mã hóa và hành vi lệnh.
- `isa3`: **Định dạng lệnh** thuộc ISA; bố cục phím, độ phân giải và dung lượng ổ không phải cấu trúc mã lệnh.
- `isa4`: **x86** là họ ISA; USB,HDMI,SATA là các chuẩn kết nối.
- `isa5`: **ARM** có các kiến trúc tập lệnh; HTML,Ethernet,PCI không phải đáp án ISA trong danh sách.
- `isa6`: Instruction là **mệnh lệnh chỉ ra thao tác cần làm**, có trường toán hạng khi cần; không phải chip lưu mã.
- `isa7`: Cộng/trừ thuộc **nhóm số học**; sub 10−4=6 minh họa đúng.
- `isa8`: Bộ nhớ→thanh ghi là **Load**, ví dụ lw đưa giá trị 25 vào thanh ghi và không sửa ô nhớ.
- `isa9`: Thanh ghi→bộ nhớ là **Store**, ví dụ sw ghi giá trị 30 ra ô nhớ.
- `isa10`: Thanh ghi là **ô lưu nhỏ rất nhanh trong CPU**, dùng cho toán hạng/kết quả tạm, không giữ tệp lâu dài.
- `isa11`: Chế độ định địa chỉ mô tả **cách chỉ ra hoặc lấy toán hạng**; 4($sp) chỉ quy tắc cộng mốc với độ dời byte.
- `isa12`: Giá trị hằng có trong lệnh thuộc **Immediate**; số 7 khác số hiệu thanh ghi chứa một giá trị.
- `isa13`: Register addressing lấy toán hạng từ **thanh ghi**; $t1 là chỉ số 9 nhưng có thể chứa 42 hoặc 50.
- `isa14`: Branch **thay đổi trình tự lệnh** tùy đường đi, không tự tăng/giảm biến hay lưu tệp.
- `isa15`: RISC truyền thống có **các lệnh cơ bản tương đối đơn giản**; vẫn có thanh ghi và truy cập nhớ. Không khẳng định mọi lệnh một chu kỳ.
- `isa16`: CISC thường có **nhiều lệnh tương đối phức tạp**; x86 có phép số học nhận toán hạng nhớ. Không khẳng định mọi lệnh CISC đều phức tạp hoặc chậm.
- `isa17`: **ISA quy định hành vi thấy được; vi kiến trúc hiện thực hành vi ấy**. Đổi pipeline không nhất thiết đổi nghĩa add.
- `isa18`: **Thiết kế quạt CPU** nằm ngoài đặc tả ISA; tập lệnh, thanh ghi kiến trúc và chế độ địa chỉ thuộc giao diện lập trình.
- `isa19`: **Nhiều cách phần cứng thực hiện cùng giao diện** cho phép chip khác nhau cùng ISA. Phần ôn tập đã giới hạn tương thích ở phần đặc tả/phần mở rộng cùng hỗ trợ.
- `isa20`: Vai trò bao quát là **giao diện lệnh giữa phần mềm và CPU**. Không quy định từng transistor hay một hệ điều hành duy nhất; không suy từ cùng ISA rằng mọi tệp thực thi của các hệ điều hành đều tương thích ABI.

### Trường lệnh và PC — 5/5

- `fmt1`: Immediate I-type **16 bit**: 32−6−5−5=16. Với addi, miền có dấu −32768…32767 đúng; không suy mọi immediate I-type đều mở rộng dấu.
- `fmt2`: Nhánh được lấy: **100+4+3×4=116 byte**. Mốc PC+4 và hệ số word→byte đều đúng; tính ngược (116−104)/4=3. Delay slot không đổi công thức địa chỉ đích, nhưng có thể đổi lệnh được thực hiện trước khi tới đích.
- `fmt3`: Không lấy nhánh, đề bỏ delay slot: lệnh tiếp theo ở **104**, sau bốn byte 100–103.
- `fmt4`: **Ghép 4 bit cao PC+4, 26 bit index, 00**. Ví dụ PC+4=0x10000004,index=3 cho 0x1000000C. Kiểm tra thêm ranh giới PC=0x0FFFFFFC: PC+4=0x10000000 nên đích index=3 phải là 0x1000000C, không phải 0x0000000C. Vùng chia theo 4 bit cao rộng 2²⁸ byte=256 MiB.
- `fmt5`: Imm16 có dấu −32768…32767 nhân 4 thành **−131072…+131068 byte, bước 4**, đo từ PC+4. Có đúng 65536 độ lệch. Imm=−1 cho PC+4−4=PC, đúng ví dụ nhánh trở lại chính nó.

### Opcode mở rộng — 2/2

- `isaexp1`: Lệnh 11 bit, hai địa chỉ 4 bit để lại 3 bit opcode, tức 8 tiền tố. Phải dành ít nhất một tiền tố cho hai địa chỉ; còn tối đa 7 tiền tố, mỗi tiền tố mở rộng thành 16 opcode một địa chỉ. **Tối đa 7×16=112 thao tác một địa chỉ**. Kiểm tra không gian: 112×16+1×256=2048=2¹¹. Câu hiện tại đã nêu không chồng lấn, hỗ trợ mọi địa chỉ và cả hai dạng tồn tại, khớp phần sửa đề.
- `isaexp2`: Với k opcode hai địa chỉ và dùng hết mã, N₁=16(8−k), 1≤k≤7. Tổng **T=128−15k**, lần lượt 113,98,83,68,53,38,23. **Nhỏ nhất 23 tại k=7**, gồm 7 thao tác hai địa chỉ và 16 thao tác một địa chỉ. Điều kiện dùng hết mã là thiết yếu và đã có trong câu hiện tại; nếu bỏ nó, chỉ cần một opcode mỗi dạng là tổng 2, không thể giữ kết luận 23.

### Phép cộng và thao tác bit — 4/4

- `bitops1`: Bốn biến độc lập gộp thành một tổng cần **3 add**; dựng (a+b),(c+d), rồi cộng hai tổng. Giả thiết các phép cộng không tràn đã có trong câu hiện tại. Không cần lệnh chép nếu ghi thẳng đích.
- `bitops2`: Mặt nạ giữ 12 bit thấp là **0x00000FFF=2¹²−1**; 0xABCD AND 0xFFF=0xBCD. Đã thử riêng từng vị trí bit: chỉ 0–11 được giữ.
- `bitops3`: Đảo cả 32 bit bằng XOR **0xFFFFFFFF**. 0x12345678 XOR mặt nạ=0xEDCBA987, XOR lần nữa khôi phục đầu vào. Hằng 1 chỉ đảo bit thấp nhất.
- `bitops4`: lui tạo 0xAAAA0000; ori mở rộng 0xF0F0 thành **0x0000F0F0**, không mở rộng dấu; OR được **0xAAAAF0F0**. Tách nửa cao/thấp khớp 0xAAAA và 0xF0F0. Đây là dịch phải logic khi tách word không dấu; không đọc ký hiệu >> trong phép kiểm tra như dịch phải số âm có dấu của một ngôn ngữ lập trình.

### Nhánh, vòng lặp và vùng nhớ — 10/10

- `loops1`: Không delay slot, **$s1≠$s2** mới rơi xuống add đặt $s0=0; khi bằng nhau, nhánh tới Exit bỏ qua add. Thử $s0 ban đầu=9 phân biệt thực sự việc lệnh add chạy với trường hợp giá trị đã bằng 0 từ trước.
- `loops2`: i=0…9 có 10 lượt; **a=3+10×5=53**. Sau chín lượt a=48 rồi lượt i=9 thêm 5; phần kiểm tra không bị lệch chỉ số.
- `loops3`: **A[39] ở 1000+39×4=1156**; word cuối chiếm 1156–1159, sau mảng là 1160.
- `loops4`: Sau lượt đầu $t2=20,$t1=19; beq 19,0 không lấy nhánh. **Thoát một lượt với $t2=20**. Đổi sang bne mới chạy đủ 20 lượt và ra 210; không giải theo tên nhãn Loop hay ý định giả định.
- `loops5`: Cộng i trước, tăng sau; cộng **0+1+2+3=6**, thoát khi i mới bằng 4. Không cộng thêm 4.
- `loops6`: **3+4×3=15 lệnh động**, gồm cả bne cuối không lấy nhánh. Không nhầm số dòng tĩnh 6.
- `loops7`: **27 chu kỳ/15 lệnh=1,8 CPI**: 11×1+4×4=27. Cách kiểm tra nền 15 chu kỳ cộng 4×3=12 đúng cho các chi phí của đề, không phải khẳng định mọi CPU có CPI tối thiểu 1.
- `loops8`: Sau mỗi lần giảm, các độ dời kiểm tra là 9,8,…,0; **10 lần chạy bne, 9 lần lấy nhánh**. Không thêm kiểm tra đầu hoặc bỏ kiểm tra thoát.
- `loops9`: Theo quy ước mỗi dòng kể cả ulw là một lệnh, không delay slot: **2+10×4=42**. Không tự đổi sang số lệnh máy sau khai triển giả lệnh.
- `loops10`: Các word bắt đầu ở độ dời 10…1 có khoảng dữ liệu lần lượt [10,13]…[1,4]. Hợp là [1,13], gồm **13 byte khác nhau**. Cách tính 4+9=13 khớp liệt kê bằng tập hợp; 40 đếm lặp dữ liệu.

## Đối chiếu tám bài học và điều kiện mô hình

Cả tám bài `mips-mux`, `mips-registers`, `mips-instructions`, `mips-isa`, `mips-addressing`, `mips-formats`, `mips-bits`, `mips-loops` đều được đọc đầy đủ, gồm công thức, ví dụ, phương pháp và bẫy. Các ví dụ 1000−8=992; lw tại 1004 rồi 7+10=17; 112 opcode; A[39]=1156; nhánh 116; ghép 0xAAAAF0F0; CPI=1,8 đều khớp phép tính độc lập.

Các điều kiện đã có và cần giữ: encoder chuẩn chỉ một đầu vào tích cực; decoder đang enable/tích cực cao khi đếm bit 1; DEMUX dùng cả D lẫn S; stack phát triển xuống; lw/sw thường cần căn hàng; immediate của addi/lw/sw/nhánh mở rộng dấu còn ori mở rộng 0; mô hình lệnh 32 bit cổ điển; nhánh dùng PC+4; j dùng bit cao PC+4; các vòng ghi không delay slot không thực hiện khe trễ; đếm ulw theo quy ước mỗi dòng; opcode mở rộng cần các dạng không chồng và hỗ trợ mọi địa chỉ, bài tối thiểu còn cần dùng hết mã. Không có lời giải ép người học chọn theo vị trí A/B/C/D sau đảo lựa chọn; chữ “khóa B bản gốc” ở `mips12` là nhận xét lịch sử, không là chỉ dẫn chọn B hiện tại.

## Xác minh và giới hạn

Đã chạy kiểm tra Node với **197.340 xác nhận đạt**: cấu trúc và phủ đủ ID; khóa được đối chiếu với danh sách giải độc lập cho cả 80 mục; trường `lesson`, các trường `study` đã ghép và mọi `edits` đều khớp nguồn ôn tập. Không thiếu, dư hoặc trùng mục. Tất cả dãy `d` nguồn có 5 phần tử.

Phần tính toán có duyệt đủ **65.536 mã immediate 16 bit** để kiểm tra mở rộng dấu, độ dời nhánh và phân biệt zero extension; thử mọi mã chọn decoder/DEMUX 2 bit với cả D=0,1; dựng không gian mã 2048 từ mã cho từng k=1…7 của bài opcode để kiểm tra phủ đủ; kiểm tra mặt nạ từng bit, mô phỏng các vòng và hợp địa chỉ đọc. Số xác nhận phần lớn đến từ duyệt miền immediate, không có nghĩa có hàng trăm nghìn câu khác nhau. Những mục khái niệm được rà bằng đối chiếu định nghĩa và điều kiện từng câu, không coi kiểm tra cấu trúc là chứng minh nội dung.

Không chạy trình hợp dịch, mô phỏng MIPS hoặc thử trên CPU thật; không xác minh lại slide/doc nguồn được `ref` dẫn. Kiểm tra hiện tại dùng mô hình mà đề nêu, không suy rộng sang MIPS16/microMIPS, mọi release MIPS, mọi ABI, cách khai triển giả lệnh hoặc giao dịch bus/cache. Tính địa chỉ 32 bit được hiểu trong miền kiến trúc phù hợp; các dữ kiện số cụ thể không đi qua biên tràn địa chỉ. Tệp duy nhất thay đổi của lượt này là `docs/qa-mips.md`.
