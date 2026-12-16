# Rà soát chương 5–6: mạch tổ hợp và mạch tuần tự

## Phạm vi và kết quả

Đã đọc và giải riêng **49 câu hiện có** trong mảng JSON của `bank.js`, lọc chính xác `c=5` hoặc `c=6`: **23 câu chương 5**, **26 câu chương 6**. Không thêm câu mới, không đổi ID, không sửa trực tiếp `bank.js`.

Sản phẩm gồm `src/review-circuits.json` có đúng 49 bản ghi và `src/lessons-circuits.json` có 6 bài nền tảng. Mỗi bản ghi có 2–4 định nghĩa tiếng Việt, 3–6 bước giải riêng, cách kiểm tra độc lập, lỗi dễ mắc cụ thể và đối tượng `edits`. Các bước làm rõ các giá trị 0/1, trường hợp thử hoặc trạng thái chuyển tiếp thay vì chỉ nhắc lại đáp án. Mọi `review.lesson` đều tham chiếu một bài có thật với tiền tố `circuits-`.

**49/49 chỉ số đáp án hiện có được giữ nguyên.** Có **5 câu cần hiệu chỉnh** nội dung để tránh khẳng định quá mạnh hoặc thiếu giả thiết; 44 câu còn lại có `edits: {}`. Giữ các trường `e`, `d`, `ex` gốc ở những câu không có lý do sửa. Ở các câu có sửa `d`, cung cấp lại đúng năm phần tử, theo thứ tự bốn lựa chọn rồi giải thích chung. Không có chỉnh sửa `a`, `ex` hay xóa dữ liệu gốc trong bộ đề.

## Hiệu chỉnh đề xuất và lý do

| ID | Trường sửa | Lý do cụ thể |
| --- | --- | --- |
| b5-2 | e, d | Câu giải thích cũ nói đầu vào thay đổi **sẽ** làm đầu ra thay đổi. OR với A=1, B chuyển 0→1 vẫn có Y=1. Sửa thành đầu ra do đầu vào hiện tại quyết định sau trễ, có thể đổi hoặc giữ nguyên. |
| b5-15 | e, d | Nêu rõ decoder phải được cho phép hoạt động nếu có chân Enable. Phân biệt kích hoạt với mức 1: decoder có thể có đầu ra tích cực mức thấp. Đáp án về chiều giải mã và số đường không đổi. |
| b5-16 | t, e, d | Encoder nhị phân thông thường cần giả thiết đúng một đường vào được kích hoạt. Nhiều đường cùng bật không bảo đảm mã hợp lệ nếu không có quy tắc ưu tiên. Ví dụ D5→101 làm rõ mã chỉ số. |
| b6-1 | o, e, d | Phát biểu cũ có thể hiểu mọi đầu ra phải phụ thuộc đồng thời đầu vào hiện tại và trạng thái. Mạch Moore có đầu ra chỉ theo trạng thái vẫn là tuần tự. Giữ lựa chọn đúng ở vị trí 2, làm rõ đầu ra phụ thuộc trạng thái và có thể phụ thuộc thêm đầu vào. |
| latch1 | d | Bỏ ý tuyệt đối rằng “chỉ mã one-hot” mới dùng 10 bit. One-hot là một ví dụ cách mã hóa có thể dùng 10 bit, không phải khẳng định loại duy nhất. Số flip-flop tối thiểu cho mã nhị phân vẫn là 4. |

## Kết quả từng câu

Số phương án dưới đây tính từ **1** để dễ đọc; trường `a` của bộ đề tính từ **0**. Mỗi hàng là kết luận sau khi kiểm tra riêng câu đó.

| ID | Phương án | Kết quả kiểm tra |
| --- | --- | --- |
| b5-1 | 1 | Cùng đầu vào hiện tại cho cùng kết quả khi ổn định; mạch tổ hợp không lưu trạng thái. |
| b5-2 | 2 | Đầu ra phụ thuộc đầu vào hiện tại; phản ví dụ OR 10→11 bác cách nói mọi thay đổi đều đổi kết quả. |
| b5-3 | 3 | MUX chọn nguồn hiện tại; register, counter, flip-flop đều giữ trạng thái. |
| b5-4 | 1 | Half Adder nhận A và B, không nhận Cin. |
| b5-5 | 1 | Hai đầu ra S và Carry biểu diễn tổng bằng 2×Carry+S. |
| b5-6 | 3 | Sum theo AB=00,01,10,11 là 0,1,1,0, đúng XOR. |
| b5-7 | 2 | Carry theo bốn cặp đầu vào là 0,0,0,1, đúng AND. |
| b5-8 | 2 | 1+1=2=10₂, S=0 và Carry=1. |
| b5-9 | 2 | Full Adder nhận thêm Cin; cả hai loại vẫn là tổ hợp. |
| b5-10 | 3 | Ba bit vào A,B,Cin, không tính hai ngõ kết quả. |
| b5-11 | 3 | Nhiều nguồn dữ liệu→một đầu ra là MUX. |
| b5-12 | 1 | Bốn ngõ dữ liệu vào, một ngõ ra, hai bit chọn cho bốn mã. |
| b5-13 | 2 | Một nguồn→đích được chọn trong nhiều ngõ ra là DEMUX. |
| b5-14 | 3 | Hai bit có 00,01,10,11, tương ứng bốn ngõ ra. |
| b5-15 | 1 | Decoder đầy đủ nhận n bit mã, có 2ⁿ ngõ ra; xét điều kiện cho phép và mức kích hoạt. |
| b5-16 | 2 | Encoder mã hóa đúng một trong 2ⁿ đường được kích hoạt thành n bit. |
| b5-17 | 2 | Mã chỉ số 0–7 cần ba bit, vì 2²<8=2³. |
| b5-18 | 1 | MUX truyền giá trị của nguồn được chọn; encoder chỉ tạo mã chỉ số. |
| b5-19 | 1 | 1+1+0=10₂; S=0, Cout=1. |
| b5-20 | 4 | Flip-flop giữ Q nên không thuộc loại tổ hợp. |
| b6-1 | 2 | Có trạng thái nhớ; bao gồm cả đầu ra kiểu Moore và Mealy. |
| b6-2 | 1 | Khả năng giữ trạng thái là khác biệt chính, không phải sự bắt buộc có clock. |
| b6-3 | 3 | Flip-flop là phần tử giữ một bit. |
| b6-4 | 2 | Clock tạo mốc lấy mẫu/cập nhật chung; Q còn có độ trễ thực tế. |
| b6-5 | 2 | Flip-flop giữ được cả giá trị 0 lẫn 1. |
| b6-6 | 2 | Một bit có hai trạng thái ổn định Q=0 và Q=1. |
| b6-7 | 3 | Hai đầu vào J,K thuộc JK flip-flop. |
| b6-8 | 3 | JK=11 cho Q⁺=Q′, kiểm được ở cả Q=0 và Q=1. |
| b6-9 | 1 | D flip-flop lấy mẫu D ở cạnh kích hoạt, rồi giữ giữa các cạnh. |
| b6-10 | 4 | T=1 cho Q⁺=Q⊕1, tức đảo. |
| b6-11 | 2 | T=0 cho Q⁺=Q⊕0=Q, tức giữ. |
| b6-12 | 1 | Thanh ghi ghép nhiều flip-flop để giữ nhiều bit. |
| b6-13 | 2 | Bộ đếm chuyển dãy trạng thái để đếm xung/sự kiện. |
| b6-14 | 3 | Mọi flip-flop nhận cùng clock là bộ đếm đồng bộ. |
| b6-15 | 2 | Clock ngoài đến tầng đầu; ngõ ra tầng trước kích tầng sau trong ripple. |
| b6-16 | 2 | Thanh ghi dùng để lưu và chuyển dữ liệu nhị phân. |
| b6-17 | 2 | Setup là khoảng trước cạnh; ví dụ cạnh 20 ns, setup 3 ns yêu cầu từ 17 ns. |
| b6-18 | 1 | Hold là khoảng sau cạnh; ví dụ cạnh 20 ns, hold 2 ns yêu cầu tới 22 ns. |
| b6-19 | 1 | Clock điều phối cập nhật trạng thái trong mạch tuần tự đồng bộ. |
| b6-20 | 4 | MUX không giữ trạng thái, nên không là mạch tuần tự. |
| latch1 | 1 | Cần 10 trạng thái; 2³=8<10≤16=2⁴, tối thiểu bốn flip-flop. |
| latch2 | 1 | (0−1) mod 10=9=1001₂; 1111 là quay vòng modulo 16. |
| latch3 | 1 | (7+1) mod 8=0; trạng thái ba bit là 000. |
| latch4 | 1 | Modulo 5 tối thiểu ba bit, có 8−5=3 mã dư. |
| latch5 | 1 | 000→100→110→011→001→100 khi nạp 1,1,0,0,1 từ trái. |
| latch6 | 1 | 1101→1110→0111→1011→1101 khi nạp 1,0,1,1 từ trái. |
| combex1 | 1 | Y=A·B′·C; chỉ ABC=101 tạo 1, đúng đủ tám bộ đầu vào. |
| combex2 | 1 | Y=A OR (B XOR C); bằng A khi B=C và bằng 1 khi B khác C. |
| combex3 | 1 | 1010=10 không là chữ số BCD; 1001=9,0101=5,0000=0 hợp lệ. |

## Sáu bài nền tảng

- `circuits-combinational`: bit, AND/OR/NOT/XOR/XNOR, trễ, phân biệt có nhớ, điều kiện cho qua và BCD 8421.
- `circuits-adders`: Half/Full Adder, Cin/Cout, tách bit tổng và bit nhớ bằng giá trị số lẫn phương trình cổng.
- `circuits-routing`: MUX, DEMUX, decoder, encoder, đường chọn và mức kích hoạt.
- `circuits-flipflops`: D/JK/T, Q và Q⁺, giữ/đặt/xóa/đảo, giả thiết không có điều khiển bất đồng bộ đang tác động.
- `circuits-timing`: cạnh, chu kỳ, setup, hold, trễ clock-to-Q; các bất đẳng thức đường truyền đơn giản có nêu giả thiết bỏ qua lệch clock và độ bất định.
- `circuits-registers-counters`: thanh ghi, dịch phải, modulo, số bit và mã dư, bộ đếm đồng bộ/ripple.

## Kiểm chứng đã thực hiện

Chạy kiểm tra JSON và các phép tính bằng Python trên nội dung thực của hai tệp, với kết quả **PASS**:

- Tập 49 ID khớp tuyệt đối tập ID lọc từ `bank.js`; không thiếu, không thừa, không trùng.
- Đúng các khóa quy định cho từng review, lesson, formula và example; 2–4 prerequisites, 3–6 steps; mọi chuỗi bắt buộc đều có nội dung.
- Sáu lesson có ID khác nhau, tiền tố đúng, chương là số nguyên; mọi tham chiếu lesson được giải quyết.
- `edits` chỉ có các trường được phép; mọi `d` được sửa có đúng năm phần tử, mọi `o` được sửa có đúng bốn lựa chọn.
- Duyệt đủ 4 tổ hợp Half Adder, 8 tổ hợp Full Adder, 8 tổ hợp J/K/Q và 4 tổ hợp T/Q để kiểm tra phương trình và quy tắc trạng thái.
- Duyệt đủ 8 bộ ABC cho hai bài điều kiện `combex1`, `combex2`; đối chiếu biểu thức với yêu cầu bằng lời.
- Duyệt đủ mã chọn decoder 2:4, mọi bộ dữ liệu của MUX 4:1 và cả D=0,1 của DEMUX 1:4 theo mô hình đầu ra tích cực mức 1.
- Duyệt cả 8 trạng thái bộ đếm nhị phân ba bit đồng bộ dùng T0=1, T1=Q0, T2=Q1·Q0; kết quả bằng (q+1) mod 8.
- Tính lại số bit tối thiểu modulo 10, mã dư modulo 5, quay vòng modulo 10/8, toàn bộ trạng thái trung gian của hai bài dịch và các mốc setup/hold 17/22 ns.

Đây là kiểm tra nội dung và cấu trúc hai tệp dữ liệu. Chưa khẳng định việc tích hợp/giao diện của ứng dụng đã chạy với các tệp mới; phạm vi được giao chỉ gồm ba tệp này.
