# Rà soát nền tảng hệ đếm và mã số

Đã giải và rà soát riêng từng câu có `c = 0` hoặc `c = 1` trong `bank.js`: **127 câu, 127 ID duy nhất**, gồm 48 câu nền tảng/khái niệm và 79 câu chuyển hệ/BCD. Không thêm, bỏ hoặc đổi ID; không đổi khóa đáp án nào.

## Tệp bàn giao

- `src/review-numbers.json`: đúng một bản ghi cho mỗi câu được giao; mỗi bản có 2–4 kiến thức cần biết, 3–6 bước xử lý đúng dữ liệu đề, phép kiểm tra riêng, lỗi thường gặp và đối tượng `edits`.
- `src/lessons-numbers.json`: 8 bài nền tảng về cơ số/trọng số, nhị phân/phép chia, bát phân/hex/nhóm bit, BCD, dấu/bù 1/bù 2, bit/byte/sức chứa/địa chỉ, Gray/Excess-3/ASCII, cộng/nhớ/tràn. Tất cả `review.lesson` đều trỏ tới ID bài có thật với tiền tố `numbers-`.

## Các ID có chỉnh sửa đề xuất

- `b1-16`, `b1-17`: nói rõ hai số **không dấu** và giữ toàn bộ kết quả, gồm bit nhớ cuối. Tránh đọc các chuỗi thành bù 2 hoặc tự giới hạn kết quả ở 3/4 bit. Tổng đúng vẫn lần lượt là `1000` và `10000`.
- `b1-21`: đổi cách gọi MSB trong lời đề/lựa chọn thành **bit đầu bên trái**, tránh mô tả nó là bit có trọng số dương lớn nhất trong cả bù 2, nơi MSB thực tế mang trọng số âm. Vị trí lựa chọn và khóa đáp án giữ nguyên.
- `b1-22`: sửa giải thích `e` và đủ 5 mục `d` để nói MSB chọn dấu cộng/trừ; ghi rõ `10000000` là **−0** trong dấu và trị tuyệt đối. Tránh khẳng định mọi mã MSB = 1 đều có giá trị âm nghiêm ngặt. `d[a]` giải thích đáp án đúng, `d[4]` giải thích vì sao không chọn X.

Các `e`, `d` khác được giữ nguyên; nội dung giải từng bước nằm trong lớp review mới. Những câu không cần chỉnh có `edits: {}`.

## Kiểm tra đã thực hiện

- Parse cả hai tệp JSON; đối chiếu tập ID chính xác với 127 câu chương 0–1; kiểm tra không trùng, đủ trường, số mục kiến thức/bước đúng quy định, liên kết bài học hợp lệ và cấu trúc ví dụ/công thức.
- Tính lại độc lập bằng Python cả 79 phép đổi theo cơ số nguồn/đích; mọi đáp án gốc đúng. Với BCD, kiểm tra từng nhóm đủ 4 bit và giá trị không quá 9.
- Kiểm tra thêm sức chứa 8/16/32 bit, số mã địa chỉ 20 bit, số thứ tự 256 → địa chỉ 255 = FF, yêu cầu 10 bit cho 0–999, byte/bit, số nhóm BCD, ASCII HELLO, bù 1 và bù 2 của các dữ liệu đã cho.
- Rà soát thủ công từng lời giải, gồm trọng số, tích/tổng, thương/dư, thứ tự nhóm bit, đơn vị và cách hiểu có dấu. Nội dung từng câu được viết riêng; không dùng script sinh lời giải theo khuôn.

## Bổ sung sau QA độc lập

- `b1-21.prerequisites[1]`: chỉ giữ định nghĩa LSB theo vị trí bên phải; bỏ khẳng định chẵn/lẻ thiếu điều kiện mã hóa. Phản ví dụ QA: −2 trong bù 1 8 bit có mã `11111101`, LSB = 1 nhưng giá trị vẫn chẵn.
- `b1-9`, `b1-18`: nói rõ **chữ số hex A/C**, tránh nhầm với nhãn vị trí lựa chọn; không thay giá trị chữ số hoặc khóa đáp án.
- Bài `numbers-bcd`: ghi ngay trong ý nghĩa công thức số chữ số đóng gói điều kiện không dành nửa byte cho dấu hoặc đệm.
- Bài `numbers-codes`: thêm ngoặc `(d + 3)` trong công thức Excess-3 và nói rõ phải cộng trước khi đổi nhị phân.

Các sửa đổi này chỉ điều chỉnh lời giải/bài học, không thêm `edits` cho ngân hàng. Đã kiểm tra lại JSON, đủ 127 ID và 8 bài, số mục và liên kết bài học hợp lệ.

## Giới hạn phạm vi

Chỉ chỉnh ba tệp được giao. Chưa ghép lớp review vào ứng dụng, chưa chạy giao diện, chưa thay `bank.js`, chưa build hoặc publish; các bước tích hợp/phát hành thuộc phiên cha. Việc rà soát dùng nội dung câu hiện có và các tệp nguồn liên quan trong `src`; không đối chiếu lại từng trang tài liệu gốc. Mọi đề xuất trong `edits` cần được bộ tích hợp áp dụng theo ID khi build.
