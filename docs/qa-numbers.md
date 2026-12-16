# QA độc lập dữ liệu hệ đếm chương 0–1

Đã đọc đủ `src/review-numbers.json`, cả tám bài trong `src/lessons-numbers.json` và đối chiếu với 127 câu có `c` bằng 0 hoặc 1 trong `bank.js`: một câu chương 0 và 126 câu chương 1. Có 48 câu nền tảng và 79 câu đổi cơ số/BCD sinh từ `src/radix.py`. Đã giải lại, đọc lời giải và xem các phản hồi lựa chọn sai; không sửa dữ liệu numbers của tác giả khác.

Ngân hàng được dựng lại trong lúc phối hợp, nên chỉ số dòng trong `bank.js` có thể đổi. ID câu và nội dung `q.o[q.a]` được dùng làm điểm đối chiếu ổn định. Các chỉ số đáp án được giữ nguyên. Những đề xuất ở `edits` đã được xem riêng; việc một thay đổi chưa có trong ngân hàng tại thời điểm đầu đọc không được tính là một lỗi mới của dữ liệu review.

## Phát hiện cần sửa: phạm vi phát biểu về LSB

**Mức vừa — `src/review-numbers.json`, ID `b1-21`, `prerequisites[1]`.**

Nội dung hiện tại: “LSB là bit cuối bên phải, quyết định tính chẵn lẻ của số nguyên.” Câu này thiếu điều kiện về cách biểu diễn. Ngay trong mục đó, các bước đang xét dấu–trị tuyệt đối, bù 1 và bù 2. LSB không quyết định chẵn/lẻ theo quy tắc thông thường trên toàn bộ ba cách hiểu này.

Bằng chứng phản ví dụ: +2 trên 8 bit là `00000010`; lấy bù 1 cho mã −2 là `11111101`. LSB bằng 1 nhưng giá trị −2 là số chẵn. Trong bù 1, các mã âm có quan hệ chẵn/lẻ với LSB ngược so với số không dấu. Đây là lỗi khái niệm trong kiến thức nền, không phải lỗi khóa đáp án MSB.

**Sửa đề nghị:** thay định nghĩa trên bằng “LSB là bit cuối bên phải. Với số nguyên không dấu hoặc bù 2, LSB bằng 0 khi số chẵn và bằng 1 khi số lẻ; không áp dụng máy móc quy tắc này cho số âm bù 1.” Có thể chỉ giữ câu đầu nếu muốn tránh thêm nội dung ngoài câu hỏi dấu. Không cần đổi đáp án, `t`, `o`, `a`, `e` hay `d` cho phát hiện này.

## Hai chỗ có thể làm rõ, không phải lỗi đáp án

- Trong bài `numbers-bcd`, công thức “Số chữ số BCD đóng gói = 2 × số byte” cần được đọc theo điều kiện đã nói ở phần kiến thức: toàn bộ các nửa byte dành cho chữ số, không dành nửa byte cho dấu hoặc phần đệm. Ví dụ `digits8` đã nói rõ không bit dấu, nên kết quả sáu chữ số và 999999 là đúng. Đề nghị thêm ngay trong `meaning` câu “Áp dụng khi mọi nửa byte đều chứa chữ số, không có phần dành cho dấu hoặc đệm” để người đọc riêng công thức không dùng sai cho định dạng packed decimal có dấu.
- Trong bài `numbers-codes`, biểu thức “Mã Excess-3 của d = nhị phân 4 bit của d + 3” có thể trình bày rõ phép tính nằm trước phép đổi: “Mã Excess-3 của d = dạng nhị phân 4 bit của (d + 3)”. Phần `meaning`, cách làm và câu `gray2` đều đã giải thích đúng; đây chỉ là làm rõ cách đặt ngoặc.

Không phát hiện mâu thuẫn số học hoặc công thức bắt buộc sửa nào khác trong tám bài. Các chữ A và C ở “chọn A” của `b1-9` và “chọn C” của `b1-18` là **chữ số hex cần trả lời**, không phải nhãn vị trí; chúng đúng ngay cả khi đảo lựa chọn. Không được thay hoặc xóa chúng bằng quy tắc tìm chữ cái đơn giản.

## Bằng chứng tính lại bù, số có dấu và phép cộng

- `b1-16`: `101₂ + 11₂ = 5 + 3 = 8 = 1000₂`; giữ bit nhớ cuối đúng với đề xuất làm rõ tổng không dấu đầy đủ.
- `b1-17`: `1101₂ + 0011₂ = 13 + 3 = 16 = 10000₂`. Nếu giới hạn 4 bit không dấu sẽ tràn; review đã phân biệt đúng và không tự đọc 1101 thành số âm.
- `b1-21`: MSB quyết định dấu trong các cách biểu diễn thông dụng; chọn MSB vẫn đúng. Chỉ định nghĩa LSB cần thu hẹp như phát hiện trên.
- `b1-22`, `b1-23`: dấu–trị tuyệt đối giữ phần độ lớn, đặt dấu bằng 1 cho dấu trừ. `10000101` là −5 và `10000000` là −0; sửa `e`/năm mục `d` ở `b1-22` giải quyết đúng ngoại lệ −0.
- `b1-24`: `10110010 XOR 11111111 = 01001101`; đọc không dấu là 178 và 77, tổng 255. Không cộng thêm 1 khi đề hỏi bù 1.
- `b1-25`, `b1-27`: `00000101` đảo thành `11111010`, thêm 1 thành `11111011`. Không dấu là 251, còn bù 2 là `251 − 256 = −5`. Mã `10000101` nếu đọc bù 2 là `133 − 256 = −123`, đúng cảnh báo của review.
- `b1-26`: bù 2 là đảo bit rồi cộng 1, giữ độ rộng cố định; định nghĩa và ví dụ đúng.
- `b1-28`: `11111111` đọc bù 2 là `255 − 256 = −1`, khác cách đọc không dấu 255.
- `b1-29`: `11111011` đảo rồi thêm 1 được `00000101`, độ lớn 5, nên giá trị ban đầu là −5.
- `b1-30`: bù 2 8 bit có miền `−2^7` đến `2^7 − 1`, tức −128 đến 127; đúng 256 giá trị.
- `b1-31`: `00000011 + 11111111 = 1|00000010`; bỏ bit ngoài độ rộng còn 2, đúng ví dụ `3 + (−1)`. Phần giải thích không đồng nhất carry với tràn có dấu.
- `b1-32`, `b1-33`: bù 2 chỉ một mã 0; dấu–trị tuyệt đối có hai mã 0, bù 1 cũng có hai mã 0 nhưng không nằm trong các lựa chọn. Các mục đã nói đúng giới hạn này.
- Ví dụ bài `numbers-arithmetic`: `0111 + 0001 = 1000`. Không dấu: 7 + 1 = 8 trong miền 0–15, không tràn. Bù 2: 8 vượt +7 và mã lưu đọc thành −8, có tràn có dấu. Kết luận đúng dù không có carry ra ngoài.

## BCD, số lớn hơn 10 triệu và các đơn vị

- `digits4` và `digits5` phân biệt đúng 10 bit nhị phân thuần để chứa 1000 giá trị với 12 bit BCD cho ba chữ số cố định; `2^9 = 512 < 1000 ≤ 1024 = 2^10`.
- `digits7`: bốn byte = 32 bit = tám chữ số hex; tối đa `FFFFFFFF₁₆ = 4 294 967 295`. `100000000₁₆ = 2^32` cần 33 bit, không vừa bốn byte.
- `digits8`: ba byte = 24 bit = sáu nhóm BCD, mỗi nhóm tối đa 9 nên số lớn nhất 999999. `16 777 215 = 2^24 − 1` là giới hạn nhị phân thuần, không phải BCD; `FFFFFF` chứa các nhóm F không hợp lệ cho BCD 8421.
- `base11-6`: đầu vào có dấu cách nhóm nghìn `42 689 627` phải được hiểu là số nguyên thập phân 42689627. Tách tám chữ số `4,2,6,8,9,6,2,7`, mã đúng là `0100 0010 0110 1000 1001 0110 0010 0111`, gồm 32 bit = 4 byte.
- Bốn lựa chọn `base11-6` giải mã BCD lần lượt thành **42 689 627**, 42 689 626, 42 689 628 và 42 689 637. Dấu cách không làm mất chữ số hoặc chia đầu vào thành nhiều số. Không có lỗi làm tròn hoặc tràn số nguyên.
- Đọc cùng chuỗi BCD của 42689627 như nhị phân thuần sẽ được `0x42689627 = 1 114 150 439`, không phải 42 689 627; review giữ đúng hai quy ước, không lẫn giá trị này.
- Cả 14 câu BCD sinh tự động, gồm tám mã hóa và sáu giải mã, có mọi nhóm đủ bốn bit, giá trị nhóm trong 0–9, đúng thứ tự và không bỏ nhóm 0000 ở giữa. Sáu kết quả giải mã là 9752, 184, 695, 7775, 492, 555.
- `addr1`: `2^20 = 1 048 576` ô, không tự suy byte khi chưa biết kích thước ô. `addr2`: 20/4 = 5 chữ số hex. `addr3`: ô thứ 256 có chỉ số 255 = FF, đúng việc đánh số từ 0.
- `digits1`, `digits2`, `digits6`: tối đa 8 bit là 255, tối đa 16 bit là 65535 và 8 byte = 64 bit. Không lẫn số lượng mã với giá trị lớn nhất.
- `digits9`: ASCII của HELLO theo byte hex là `48 45 4C 4C 4F`; ký tự L có hai lần xuất hiện. Bài học nói đúng ASCII chuẩn 7 bit thường được lưu trong byte.
- `gray1`: từ 0,1 tạo 00,01,11,10; các cặp kề khác một bit. `gray2`: Excess-3 của 6 là nhị phân 4 bit của 9, tức 1001; giải mã ngược 9−3=6.

## Kiểm tra độc lập toàn bộ nhóm sinh cơ số

Không gọi `radix.check`, `radix.notation` hoặc `radix.generate` để xác nhận kết quả của chính chúng. Đã đọc cơ số nguồn/đích từ đề hiện có, dùng số nguyên Python và bộ giải mã BCD riêng để tính lại:

- 79/79 nội dung `q.o[q.a]` đúng giá trị và dạng viết chuẩn.
- 316/316 lựa chọn hợp lệ theo cơ số đích hoặc cấu trúc BCD của chúng, không trùng giá trị trong một câu.
- Với từng câu, bốn lựa chọn lần lượt là `x`, `x−1`, `x+1`, `x+step` đúng quy tắc sinh; `step` được đối chiếu theo cơ số hoặc 10 đối với BCD.
- 81 khai triển dạng tổng các tích trong `e` của 65 câu không phải BCD đều cho đúng tổng ghi sau dấu bằng. Với các câu đổi trực tiếp 8↔2, đã kiểm tra cả khai triển nguồn và đích.
- Tập 127 ID của review đúng bằng tập chương 0–1 của ngân hàng, không trùng/thiếu/thừa. Các mục đạt số lượng 2–4 kiến thức, 3–6 bước; mọi `lesson` trỏ tới bài có thật. Các chỉnh sửa có `d` giữ đúng năm phần tử.

Kết quả nội dung theo từng nhóm (theo thứ tự hậu tố ID tăng dần):

- `base1-0`–`base1-7` (2→10): 22; 141; 2313; 91; 255; 119; 983; 191.
- `base2-0`–`base2-8` (10→2): 100101; 1110; 10111101; 10000000000; 1001101; 110010101; 11001101; 100100001001; 111111111.
- `base4-0`–`base4-7` (8→10): 483; 30; 2047; 1024; 117; 5; 175; 644.
- `base5-0`–`base5-7` (10→8): 73; 564; 1627; 2000; 1403; 4411; 200000; 377.
- `base6-0`–`base6-7` (8→2): 111100011; 11110; 11111111111; 10000000000; 1110101; 101; 10101111; 1010000100.
- `base7-0`–`base7-7` (2→8): 26; 215; 4411; 133; 377; 167; 1727; 277.
- `base9-0`–`base9-7` (16→10): 146; 422; 14333; 43981; 15; 85; 704; 2047.
- `base10-0`–`base10-7` (10→16): 4B; 13A; 800; E; 1C4D; 185; 6413; FFF.
- `base11-0`–`base11-7` (10→BCD): giải mã ngược từng đáp án thu lại 47; 962; 187; 6727; 13; 888; 42689627; 1204.
- `base13-0`–`base13-5` (BCD→10): 9752; 184; 695; 7775; 492; 555.

## Sửa phần performance thuộc phạm vi sở hữu

Đã sửa `src/review-performance.json` để cả 61 mục chọn bằng nội dung đáp án, không dùng nhãn A/B/C/D hoặc số thứ tự lựa chọn. Quét mọi trường, gồm cả `prerequisites`, `check`, `pitfall`, và đọc lại các lần xuất hiện của A/B/C/D. Các chữ còn lại là tên máy/bản chương trình ở `cmp1`, `cmp3`, chữ đầu của CPU/ALU, phím A hoặc ký hiệu biến trong công thức; không phải vị trí đáp án. Bảy bài `lessons-performance.json` cũng không có chỉ dẫn đáp án theo vị trí và không cần thay.

Đã đổi `zipcpu3` sang tỷ số thời gian: P1 cần 3/4 ns/lệnh, P2 cần 2/3 ns/lệnh; tỷ số `(2/3)/(3/4) = 8/9`, nên thời gian P2 là `10 × 8/9 = 80/9 ≈ 8,89 s`. Phép kiểm tra dùng tốc độ lệnh suy hệ số nhanh hơn 9/8. Cách giải không còn cần số lệnh dạng phân số.

Bằng chứng nhu cầu sửa: `app.js` lấy lựa chọn theo `run.orders`, hiển thị chữ theo vị trí `j` nhưng nội dung theo `q.o[v]`; nhãn ban đầu có thể đổi sau xáo trộn. Đã giữ nguyên mọi ID, khóa đáp án và các trường `edits` của performance.

Không chạy trình dựng hoặc sửa `bank.js` trong lượt QA này. Nếu ngân hàng đã được dựng trước lần sửa performance, cần dựng lại ở phiên tích hợp để nhận văn bản mới. Không sửa `review-numbers.json`, `lessons-numbers.json`, báo cáo của tác giả khác hoặc mã ứng dụng.

## Giới hạn

Đây là QA dữ liệu, số học và lập luận. Không đối chiếu lại tài liệu PDF/DOCX gốc theo từng trang; không đo phần cứng thật hay thử luồng giao diện bằng trình duyệt. Phát hiện LSB và hai góp ý làm rõ cần được người sở hữu dữ liệu numbers cân nhắc và áp dụng; không có thay đổi đáp án nào được yêu cầu.
