# Tạo web luyện thi tĩnh cho môn khác

Ví dụ độc lập dưới đây dùng bài Tổ chức máy tính. Công nghệ cần cho người học là trình duyệt và thư mục giải nén. Không có máy chủ chấm điểm.

1. Kiểm kê tài liệu theo nhóm đề cương, bài giảng, ngân hàng, bài cá nhân. Chọn nguồn có thể sử dụng và loại dữ liệu định danh từ tên, trang bìa, chân trang, thuộc tính và nội dung. Giữ tài liệu gốc ngoài repo. Kiểm tra trùng bằng mã băm rồi đối chiếu bản dịch theo nội dung. Giữ số gốc ngay cả khi số thứ tự bị ngắt.
2. Ghi phạm vi kỳ, thời lượng và trọng tâm riêng với dữ liệu câu. TCMT dùng cuối kỳ chương 7–14, 45 câu/60 phút và giữa kỳ 0–6, 30 câu/40 phút. Độ ưu tiên 0 đến 4 là gợi ý biên tập. Với môn khác, thay hai cấu hình này theo đề cương thực.
3. Tự giải từng bài bằng khái niệm hoặc phép tính độc lập rồi mới tra khóa. Viết câu đủ giả thiết, giữ mỗi lựa chọn sai tương ứng một nhầm lẫn. Thêm X ở chỉ số 4 nếu không thể suy ra đáp án hoặc mọi phương án ban đầu đều sai. Nếu câu hỏi mơ hồ có thể biên tập, ghi rõ giả thiết mới và nguồn. Ví dụ, 5 tầng × 2 ns cho độ trễ 10 ns nhưng sau khi pipeline đầy, hai lần hoàn tất liên tiếp có thể cách 2 ns.
4. Mỗi mục có mã bền vững, chương, ưu tiên, đề, bốn phương án, chỉ số đúng từ 0, giải thích chính, ví dụ, năm phản hồi và nguồn. Dữ liệu mẫu hợp lệ dưới đây có thể lưu trực tiếp dưới dạng `const bank = [ ... ]` trong JavaScript.

```json
{"id":"cache9","c":13,"p":4,"t":"Hit rate 90% cho miss rate bao nhiêu?","o":["1%","5%","10%","90%"],"a":2,"e":"Tổng hit và miss bằng 100%.","ex":"100 lượt có 90 trúng còn 10 trượt.","d":["1% đòi hit 99%.","5% đòi hit 95%.","Tổng hit và miss bằng 100%.","90% là phần trúng.","Đủ dữ kiện vì mọi lượt hoặc trúng hoặc trượt."],"ref":"Memory access.docx · Câu 9"}
```

5. Trộn chỉ số 0–3, nối thêm 4. Với thứ tự `[3,0,2,1,4]`, học viên chọn A tương ứng chỉ số 3. Chấm `3 === 2`, đưa phản hồi `d[3]`, sau đó trình bày đáp án chỉ số 2, lời giải, ví dụ, phần đọc sâu và nguồn. Giữ cùng thứ tự khi xem lại. Chặn chấm hai lần trong luyện tập. Cho đổi khi thi và chỉ chấm lúc nộp.
6. Lưu ID, thứ tự, câu hiện tại, câu trả lời và hạn chót tuyệt đối tính theo mili giây. Kiểm tra lại thời hạn khi mở trang. Lưu theo từng môn để tránh trùng vùng lưu. Tách số mục đã làm, số lượt và kết quả gần nhất. Tỷ lệ chương là lượt đúng chia tổng lượt đã trả lời. Chỉ đưa nhận xét sau ngưỡng đủ dữ liệu, ví dụ 5 lượt.
7. Phần riêng của môn nhận một câu và vùng hiển thị. TCMT có mô phỏng đường dữ liệu, chuyển bit, MIPS. Môn khác có thể thay bằng đồ thị, tình huống hoặc công cụ chuyên ngành. Trình biên dịch, máy ảo và bộ mô phỏng đều là mô-đun riêng, phần chấm câu không phụ thuộc chúng. Dùng mô hình đơn giản thì công bố giả thiết ngay trong giao diện.
8. Chạy thử mọi lựa chọn, câu X đúng, hết giờ, tải lại, câu bỏ qua, lặp lại đề, chế độ tối, điện thoại và trường hợp không có mạng. Kiểm tra mã nào thiếu lời giải hoặc nguồn. Đọc lại phép tính và phản hồi từng lựa chọn sau khi trộn. Số trường hợp phản hồi kỳ vọng bằng số câu nhân 5.
9. Dùng đường dẫn tương đối và script cục bộ để mở được cả trên GitHub Pages lẫn `file://`. Đóng gói danh sách cho phép gồm HTML, CSS, JavaScript, hình minh họa. Giải nén sang thư mục mới để thử. Xuất bản repo đã kiểm tra, bật Pages từ gốc nhánh main, phát hành ZIP riêng rồi tải lại so sánh byte. Bàn giao số câu theo từng nguồn, phạm vi đã kiểm chứng, điểm chưa chắc, cách dựng và kết quả kiểm tra.
