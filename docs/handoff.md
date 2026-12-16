# Bàn giao TCMT 1.5

Repo `nguyenminhhieu19nht/tcmt`, nhánh `main`, GitHub Pages từ `/`. Bản công khai [ở đây](https://nguyenminhhieu19nht.github.io/tcmt/). Trên máy tác giả, repo là thư mục con `tcmt` ngay dưới thư mục môn học. Chạy lệnh dưới đây từ gốc repo. Chỉ `tcmt` là repo.

## Nhật ký và phạm vi

- 1.5 giữ đúng 500 ID (256 giữa kỳ, 244 cuối kỳ), không thêm câu theo đính chính người dùng. `src/review-*.json` có một bản rà soát riêng cho mỗi ID; `src/lessons-*.json` có 49 bài học. `build.py` ghép `edits`, `q.study`, `q.lesson` vào `bank.js` và tạo `lessons.js`. Sửa dữ liệu ở các JSON nguồn rồi dựng lại. Đã thêm 1.675 bước giải và chỉnh 25 mục cũ, giữ nguyên mọi chỉ số đáp án. [Chi tiết rà soát](audit.md).
- `#pareto` là mục Ôn 80/20 trong Ôn cấp tốc: 51/256 giữa kỳ, 49/244 cuối kỳ, đề riêng 15 câu/kỳ. `paretoSelections` trong `sprint.js` chọn ID cố định và `validateParetoSelection` kiểm tra phạm vi/trùng/lệch số lượng. `run.sprint.kind === 'pareto'` phân biệt phiên mới với lịch cũ, không đổi localStorage key. `#foundations`, `learning.js` và `learning.css` dựng bài học và lời giải dùng chung. `lessons` là mảng bài mới; `chapterLessons` trong `labs.js` là gợi nhớ cũ, tránh trùng tên toàn cục. Câu chỉ dẫn chọn theo nội dung, không theo nhãn A/B/1/2 vì lựa chọn được trộn.
- PDF 1.5 cho phép một câu nhiều trang và thêm phụ lục bài học. `export_library.py` tìm dòng `Mã tra cứu`, xuất hai lượt để điền mục lục, kiểm tra đủ nội dung rồi ghi `pdf-pages.js`. Không tính trang bằng chỉ số câu nữa. Dựng PDF trước ZIP; đóng gói đủ tệp mới. Không đổi thứ tự câu sau khi xuất PDF nếu chưa xuất lại. Bộ kiểm thử bổ sung `python -X utf8 src/test_learning.py` chạy được với ZIP hoặc URL như `test_web.py`. Kiểm tra 500 câu/2.500 phản hồi, hai lộ trình, liên kết bài học, quay lại buổi dở, giấu lời giải lúc thi, 320–1240 px nền tối/chữ lớn.
- Trong đề chưa nộp chỉ hiện tên nguồn, không gắn liên kết PDF lời giải; liên kết được phục hồi khi xem lại. Nút Lộ trình của phiên Pareto về đúng `pareto`. `foundations(id)` khôi phục kỳ theo bài được yêu cầu khi người dùng đã đổi kỳ ở trang khác; giữ buổi đang dở để có thể quay lại.

- 1.4.1 bổ sung nhóm truy cập cho sự kiện tự nguyện và phản hồi. Kiểm thử tự động trên web công khai nên chọn từ chối thống kê. Khi cần kiểm tra thống kê, dùng dữ liệu tạm trên máy quản lý hoặc liên kết agent riêng. Phân loại theo nhãn trình duyệt và phiên tab. WebDriver chưa được gắn nhãn vào nhóm tự động khác. Không suy diễn nguồn cho các lượt lịch sử. Đã kiểm tra chuyển đổi dữ liệu cũ, từng nhóm, tổng nội bộ, lọc phản hồi và xuất JSON trên dữ liệu thử.

- Mục Ôn cấp tốc mở qua `#sprint` và `sprint.js` nạp trước `app.js`. Mỗi nhóm chứa 5 mã cốt lõi, 2 mã luyện thêm và mã đề riêng. `sprintDays` ghi chỉ số kết thúc cộng dồn của từng ngày. `db.days` lưu độ dài lịch, `db.log` dùng chung theo mã, `run.sprint.term` xác định kỳ của lượt luyện và đề. Trang quản lý nhận mục này trong nhóm `home`. Thêm `sprint.js` vào ZIP. Khi sửa nhóm, giữ ánh xạ mã cho các bài thi đã lưu để `sprintTopic` tra được chủ đề.
- `shortLists` chọn vị trí câu trong nhóm, đánh số từ 1. Lịch 1 và 2 ngày dùng 2 và 4 vị trí đầu rồi xếp lại theo thứ tự kiến thức. Lịch 3–5 ngày dùng 5, 6 và 7 câu. `db.remaining` giới hạn `db.days`. `db.sprintMode` chọn cách học. Giữ các tham số phiên bản tài nguyên trong `index.html` đồng bộ khi phát hành.
- Kiểm thử Edge với `python -X utf8 src/test_web.py` đã qua 10 lịch, 3 cách học, luyện cả ngày, tiếp tục lượt dở, luyện lại, chuyển nhóm, nộp và xem lại đề 15 câu, 500 màn hình câu hỏi và 2.500 phản hồi. Kiểm tra giao diện với chữ lớn và nền tối ở các chiều rộng 320–1240 px.

- 1.3 mở `#library`, ghi tệp và vị trí nguồn ở cuối mỗi câu. `app.js` dùng `libraryChapters` và thứ tự trong `bank.js` để ánh xạ mã sang trang PDF. Trang 1 là mục lục, trang 2–245 là cuối kỳ, trang 246–501 là giữa kỳ. `mips12` ở trang 93. Năm mục `vm1`–`vm5` tự soạn ghi rõ mã trong `src/extra.txt`. Có 89 mục tự soạn gồm 84 mục có thêm tài liệu tham khảo. Không đổi ID lưu tiến độ.
- 1.3 thêm nút góp ý và thống kê tự nguyện. `reporting.js` chỉ gửi trên địa chỉ Pages chính thức. Máy quản lý lưu dữ liệu riêng. Phần quản lý, dữ liệu và khóa nằm ngoài Git và ZIP. Thiếu kết nối không ngăn học. Kiểm thử Edge tại 390 px đã chạy 500 màn hình xem lại và 2.500 phản hồi, kiểm tra ZIP ngoại tuyến, mở PDF tab mới và kiểm tra đồng ý, từ chối, gửi báo lỗi, đánh dấu đã xem và xuất JSON trên dữ liệu thử.

- Bản 1.2 hiện có 500 mục gồm 244 cuối kỳ và 256 giữa kỳ. Thêm 79 bài đổi hệ đếm trong `src/radix.py` có kiểm tra ngược từng giá trị, 18 câu về số, mạch, thanh ghi và bộ đếm trong `src/extra.txt`. Ba câu về hấp thụ nay có tình huống khác nhau. Đã đổi dữ kiện một số bài tham khảo slide. Bộ này không phải bộ PDF 500 câu có dấu tải về. Gói triển khai và ZIP dùng chung bảy tệp. Mỗi bản cần kiểm tra 2.500 trường hợp phản hồi.

- Phiên cũ để lại bộ đọc DOCX và dữ liệu cục bộ. Đã kiểm kê 17 DOCX trong bộ 502044 và 6 DOCX tiếng Việt. 8 bản tiếng Anh giữa kỳ trong OTGKLTTN trùng byte với bộ 502044. Các bản chuyển ngữ theo nhóm số câu tương ứng được đại diện bằng bộ 6 chương, chưa chứng nhận tương đương từng chữ. RAR chính có 17 DOCX và 22 PPTX trùng tên bản giải nén. RAR phần mềm có hướng dẫn và ứng dụng. Đã xem danh mục và nội dung chọn lọc của hai ZIP học kỳ.
- Bản 1.0 có 358 mục. Bản 1.1 bổ sung 45 bài về CPI, mã lệnh, vòng lặp, pipeline, cache và hệ đếm. Có 244 mục cuối kỳ, 159 mục giữa kỳ. 179 mục theo bộ Word cuối kỳ, 153 mục theo sáu chương và 71 bài bổ sung. Có 401 chuỗi đề khác nhau vì ba mục Boole cùng hỏi A+AB. Bộ đề lọc trùng chuỗi. Điểm ưu tiên do người biên soạn đặt. Các slide có bài tự luận, hình vẽ và tham chiếu sách chưa chuyển hết thành câu trắc nghiệm.
- Không đưa bài làm, kho nén, tệp gốc, dữ liệu nhập tạm hay định danh tải về lên GitHub. Loại nhóm PDF có dấu tài khoản. Không công bố rằng mọi tài liệu đã được chuyển hết. Chương 14 dùng câu về bộ nhớ ảo từ Word 13 và bài bổ trợ. Không tìm thấy bộ slide chương 14 riêng trong 502044.
- MIPS nhảy từ 3 tới 5. Giữ nguyên số. Câu 12 còn `lw sp)` nên chấm X. Pipeline câu 5 làm rõ khoảng cách hoàn tất 2 ns khác độ trễ 10 ns. Boole 16, cổng 5/9/10/12/19 thay lựa chọn tên biến bằng giá trị không trùng nghĩa. Boole 37 nêu rõ phủ định tích. Boole 39 dùng A+AB=A.

## Tệp và kiểm thử

`app.js` quản lý phiên, trộn lựa chọn bằng chỉ số gốc, lưu `tcmt.502044.v1`. Không tái sử dụng ID cũ cho kiến thức mới. `labs.js` chứa mô phỏng, `art.js` vẽ SVG. `index.html` nạp tuần tự các script thường để chạy cả với file URL. `bank.js` đủ để chạy trên máy mới. Nếu có các DOCX được phép dùng, Python 3 với python-docx có thể tạo lại `src/docs.json` bị bỏ qua bởi Git.

```powershell
python -X utf8 src/import_docs.py ..
python -X utf8 src/build.py
python -X utf8 src/export_library.py
python -X utf8 src/pack.py
python -X utf8 src/test_web.py TCMT-offline.zip
python -X utf8 src/test_learning.py TCMT-offline.zip
python -X utf8 src/test_web.py https://nguyenminhhieu19nht.github.io/tcmt/
python -X utf8 src/test_learning.py https://nguyenminhhieu19nht.github.io/tcmt/
```

Hai lệnh đầu chỉ dùng với tài liệu cục bộ. `src/extra.txt` dùng tiêu đề nhóm `# mã chương nguồn`, mỗi dòng đặt đáp án đúng đầu tiên, sau đó ba đáp án sai, lời giải, ví dụ và ba phản hồi theo thứ tự. Các tệp cuối kỳ khác theo khóa Word. Kiểm tra `git diff --stat` và so lựa chọn sau khi biên tập. Script kiểm thử cần Python Playwright và Edge. Đã chạy trên Edge với ZIP giải nén khi tắt mạng, làm nhanh, tiếp tục sau tải lại, lưu câu, đổi đáp án, hết giờ sau đóng trang, nộp đủ điểm, mạch AND, vòng lặp và lưu/đọc word MIPS, đổi theme. Đã dựng 403 màn hình ôn ở 390 px và kiểm tra nội dung HTML của 2.015 phản hồi. Các kiểm thử kiểm tra hiển thị và luồng, việc thẩm định học thuật vẫn cần đọc đề và tự giải.

Sau khi sửa dữ liệu, chạy `export_library.py` trước khi đóng gói. Cần Playwright, Edge và PyMuPDF. Kiểm tra số trang, mã câu và các phần lời giải từng trang trước khi ghi PDF. Gói 1.3 thêm `reporting.js` và PDF vào danh sách bảy tệp cũ. Chạy thử khi giải nén, đối chiếu bản web và cập nhật bản sao ngân hàng trên máy quản lý khi đổi ID.

## Tiếp tục

> Mở repo tcmt, đọc docs/handoff.md và docs/guide.md. Kiểm tra git status. Đối chiếu từng bài còn lại trong slide với bank.js, đặc biệt hình Karnaugh, nhánh pipeline và bài bổ trợ chương 14. Chỉ dùng nguồn sạch, giữ số câu, không ghi đè tiến độ. Ghi lại các quyết định sửa đáp án, dựng lại ZIP, kiểm thử trên Edge rồi phát hành bản mới nếu được yêu cầu.
