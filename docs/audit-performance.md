# Kiểm tra câu hỏi chương 7–8

Phạm vi: đọc mảng JSON trong `bank.js`, chọn đúng các câu có `c` bằng 7 hoặc 8. Có **61 câu**, gồm **22 câu chương 7** và **39 câu chương 8**. Không thay ID và không chỉnh trực tiếp ngân hàng.

Hai tệp dữ liệu được bàn giao:

- `src/review-performance.json`: 61 mục riêng, mỗi mục có đúng các trường `id`, `lesson`, `prerequisites`, `steps`, `check`, `pitfall`, `edits`.
- `src/lessons-performance.json`: 7 bài nền tảng có ID bắt đầu bằng `performance-`. Mọi tham chiếu `lesson` trong phần rà soát đều trỏ tới một bài trong tệp này.

Mỗi câu được đọc, giải và viết lời hướng dẫn riêng. Mỗi mục có 2–4 định nghĩa nền tảng tiếng Việt, 3–6 bước giải, một phép kiểm tra hoặc lập luận kiểm chứng khác và một lỗi cụ thể dễ mắc. Các câu nhận biết linh kiện, tên viết tắt và mô hình kiến trúc được giải theo chức năng hoặc định nghĩa; không gán công thức tính toán không liên quan. Các câu số học đều ghi số liệu và phép tính thực tế của chính câu đó.

## Đáp án và các sửa đổi

**Không phát hiện đáp án sai hoặc lỗi bắt buộc phải sửa trong 61 câu hiện có.** Tất cả trường `edits` là `{}`. Không đề xuất thay `t`, `o`, `a`, `e`, `ex` hay `d`. Lời giải `e` và năm phản hồi `d` hiện có được giữ nguyên vì đúng trong phạm vi giả thiết của đề. Các giải thích bổ sung nằm trong dữ liệu rà soát và bài học, không dùng để thay toàn bộ nội dung gốc.

Các nhóm câu đã được đối chiếu riêng:

- `cpu1`–`cpu20`: thực thi lệnh; tên CPU, ALU, PSU; bộ nhớ chính; mất dữ liệu DRAM; GPU; bo mạch chủ; cấp điện; SSD/HDD; RAM làm việc; tản nhiệt; firmware; cache; thiết bị nhập/xuất; DAC âm thanh; phần cứng/phần mềm. Các đáp án hiện tại đều đúng theo câu hỏi cụ thể.
- `perf1`–`perf20`: định nghĩa hiệu năng, tần số và GHz; số lõi theo giả thiết; lợi ích song song; cache và độ trễ; thiếu RAM/phân trang; SSD đọc ngẫu nhiên; latency/throughput; đa nhiệm; GPU; benchmark; công thức thời gian CPU; giới hạn nhiệt; nguyên nhân cần thêm RAM và nút thắt hệ thống. Không suy rằng nhiều lõi hoặc GHz cao luôn làm mọi việc nhanh hơn.
- `org1`: đúng xu hướng lịch sử số transistor gần gấp đôi khoảng hai năm; không biến thành bảo đảm tăng xung hay tự nâng cấp máy cũ.
- `org2`: đúng đặc trưng bộ nhớ chung của Von Neumann cổ điển; phân biệt Harvard thuần và trường hợp cache lệnh/dữ liệu tách ở một tầng của máy hiện đại.

## Kết quả tính lại từng câu số học

- `calc1`: `1 / 2,5 GHz = 0,4 ns`. Kiểm tra `2,5 × 0,4 = 1` với đơn vị chu kỳ/ns và ns/chu kỳ.
- `calc2`: `600 × 10^6 × 2 = 1,2 × 10^9` chu kỳ; chia `3 × 10^9 Hz` được `0,4 s`. Nhân ngược thời gian với tần số rồi chia CPI thu lại 600 triệu lệnh.
- `calc3`: 100 lệnh đại diện dùng `80 × 1 + 20 × 4 = 160` nhịp; `CPI = 1,6`. Tính lại bằng trọng số `0,8 × 1 + 0,2 × 4` cho cùng kết quả.
- `calc4`: mốc 100 giây thành `20 + 80/4 = 40` giây; tăng tốc `100/40 = 2,5` lần. Giới hạn lý tưởng vì 20% không đổi là 5 lần.
- `calc5`: hai khoảng không chồng lấp cho `6 + 4 = 10 s`; kiểm tra bằng trục thời gian nối tiếp.
- `cost1`: `0,25 kHz = 250 Hz`; `500/250 = 2 s`. Nhân ngược ra 500 chu kỳ.
- `cost2`: `720 / 1,2 MHz = 600 µs = 0,6 ms`; nhân `0,0006 × 1,2 × 10^6` ra 720 chu kỳ.
- `cost3`: cũ `8 × 500 triệu = 4 tỷ` chu kỳ; mới `4 tỷ × 1,25 = 5 tỷ`; mục tiêu 5 giây cần `1 GHz`. Ở xung cũ máy mới mất 10 giây, tăng xung gấp đôi thì còn 5 giây.
- `cmp1`: A dùng `2 × 1 + 1 × 2 + 2 × 3 = 10` nhịp; B dùng `4 × 1 + 1 × 2 + 1 × 3 = 9`; B nhanh `10/9` lần. Kiểm tra bằng tổng lệnh nhân CPI của từng bản.
- `cmp2`: `4 + 1 + 1 = 6` lệnh dùng `4 + 2 + 3 = 9` nhịp; `CPI = 1,5`. Đối chiếu bằng các tỷ lệ lệnh `4/6`, `1/6`, `1/6`.
- `cmp3`: A dùng `2 × 10 = 20 ns/lệnh`, B dùng `1,2 × 20 = 24 ns/lệnh`; A nhanh `24/20 = 1,2` lần. Dùng 100 lệnh thu được 2 và 2,4 µs.
- `mixcost1`: tỷ lệ `3:2:2:1` đại diện 8 lệnh dùng `3 + 4 + 6 + 4 = 17` nhịp; `CPI = 17/8 = 2,125`. Nhân đôi nhóm không đổi CPI.
- `mixcost2`: `72` lệnh dùng `54 + 54 + 54 + 18 = 180` nhịp; `CPI = 2,5`. Kiểm tra bằng hai nhóm 36 lệnh cùng CPI lần lượt 2 và 3.
- `mixcost3`: xóa hẳn lệnh thứ tám còn 7 lệnh, 13 nhịp; `CPI = 13/7`. Nhân lại với 7 thu 13 nhịp.
- `mixcost4`: lệnh thứ tám vẫn chạy nhưng thêm 0 nhịp; `CPI = (13 + 0)/(7 + 1) = 1,625`. Đối chiếu với trường hợp xóa lệnh để kiểm tra mẫu số.
- `zipcpu1`: `500 × 1 + 150 × 5 + 50 × 2 = 1350` nhịp; ở 2 GHz cần `675 ns`. Nhân ngược với 2 GHz thu 1350 nhịp.
- `zipcpu2`: tốc độ P1, P2, P3 lần lượt `4/3`, `1,5`, `1,2` tỷ lệnh/giây; P2 nhanh nhất. Kiểm tra bằng thời gian mỗi lệnh `0,75`, `2/3`, `5/6` ns.
- `zipcpu3`: P1 cần `1,5/2 = 3/4 ns/lệnh`, P2 cần `1/1,5 = 2/3 ns/lệnh`; tỷ số thời gian `(2/3)/(3/4) = 8/9`, nên P2 mất `10 × 8/9 = 80/9 ≈ 8,89 s`. Kiểm tra ngược bằng tốc độ lệnh cho hệ số nhanh hơn `9/8`; không cần suy số lệnh dạng phân số.
- `zipcpu4`: P1 dùng `500 + 400 + 300 = 1200` nhịp, mất `1200/1,5 = 800 ns`; P2 dùng `800 × 2 = 1600` nhịp, mất `1600/2 = 800 ns`. Cả hai đều đạt 1 tỷ lệnh/giây theo mô hình.

## Bài học được giải quyết

1. `performance-components`: CPU, ALU, GPU, RAM/DRAM, ROM/flash, cache, SSD/HDD, bo mạch chủ, PSU, tản nhiệt, nhập/xuất, DAC, phần cứng/phần mềm.
2. `performance-architecture`: lệnh và dữ liệu, Von Neumann/Harvard, transistor và Moore.
3. `performance-measures`: hiệu năng, latency/throughput, thời gian thực/CPU, lõi/luồng, đa nhiệm, benchmark và nút thắt.
4. `performance-memory`: phân cấp nhớ, độ trễ, trúng cache, đọc ngẫu nhiên, trang/khung trang và thêm RAM.
5. `performance-clock`: Hz/kHz/MHz/GHz, ms/µs/ns, chu kỳ và thời gian đếm nhiều nhịp.
6. `performance-cpu-time`: tổng nhịp, CPI có trọng số, IPC, số lệnh sau tối ưu, thời gian CPU và so các máy.
7. `performance-speedup`: chiều tỷ số thời gian, so cùng số lệnh, Amdahl và giới hạn do phần không đổi.

Các bài chỉ có khái niệm được để `formulas: []`; không tạo công thức giả cho việc nhận biết phần cứng hoặc kiến trúc.

## Kiểm tra dữ liệu đã chạy

- Đọc thành công cả hai tệp JSON; tập ID rà soát bằng đúng tập 61 ID lấy trực tiếp từ `bank.js` với điều kiện `c in (7, 8)`, không trùng ID và không thiếu hoặc thừa câu.
- Mỗi mục rà soát có đúng bảy trường được yêu cầu, 2–4 định nghĩa và 3–6 bước; các nội dung kiểm tra và lỗi dễ mắc đều có dữ liệu. Tất cả `edits` rỗng.
- Bảy bài học có đúng các trường quy định, chương là số nguyên 7 hoặc 8, ví dụ đủ đề/bước/đáp án và công thức đủ biểu thức/ý nghĩa. Mọi `lesson` được phân giải và cả bảy bài đều được sử dụng.
- Đối chiếu 61 chỉ số đáp án hiện tại nằm trong bốn lựa chọn; mỗi câu gốc có đúng năm phần tử `d`.
- Dùng số hữu tỷ chính xác tính lại cả 19 câu số học; kiểm tra riêng cả hai máy của `zipcpu4`, xếp hạng `zipcpu2` và làm tròn `80/9` thành `8,89` ở `zipcpu3`. Tất cả đạt.
- Đây là kiểm tra nội dung và dữ liệu độc lập; chưa có bước thử giao diện vì không thay mã tích hợp trong phạm vi được giao.

## Bổ sung sau QA về đảo lựa chọn

Đã thay chỉ dẫn chọn theo nhãn A/B/C/D trong cả 61 mục bằng nội dung đáp án cụ thể, vì ứng dụng đảo thứ tự lựa chọn. Đã quét mọi trường của review và bảy bài học, gồm `prerequisites`, `check`, `pitfall`; không còn tham chiếu vị trí đáp án. Các chữ A/B dùng làm tên máy hoặc tên bản chương trình ở `cmp1`, `cmp3` được giữ và gọi rõ vai trò. `zipcpu3` đã chuyển sang cách so tỷ số thời gian cho người mới học như phép tính bên trên. Đây là sửa văn bản hướng dẫn trong review; không đổi kết quả, ID, khóa hoặc các trường `edits` của ngân hàng.

## Giới hạn của kết quả

- Nguồn rà soát là câu và dữ kiện đang có trong `bank.js`. Chưa đối chiếu lại nội dung toàn văn DOCX/PPTX gốc ở các trường `ref`, và không xác minh số trang hoặc số slide của tài liệu dẫn.
- Công thức CPU và tổng chu kỳ dùng đúng mô hình chi phí đã nêu trong bài; không coi là dự đoán chính xác cho mọi bộ xử lý thật có thực thi chồng lấp, cache, dự đoán nhánh hoặc giới hạn công suất.
- `mixcost4` quy định một lệnh vẫn được thực thi nhưng có chi phí tăng thêm 0 nhịp. Đây là giả thiết kế toán của đề, không phải tuyên bố mọi lệnh máy thật đều có thể chạy độc lập trong 0 thời gian. Vì đề đã nói rõ nên không sửa câu hoặc mẫu số.
- `perf10` dùng latency đến dữ liệu đầu tiên như đề đã định nghĩa. Những ngữ cảnh khác có thể chọn mốc hoàn tất cả yêu cầu; cần quy định mốc đo trước khi so sánh.
- Các nhận xét L1 nhanh hơn RAM, SSD nhanh hơn HDD ở đọc ngẫu nhiên là xu hướng thông thường trong bối cảnh lựa chọn; không đưa ra số độ trễ cố định hoặc bảo đảm cho mọi thiết bị.
- Đợt này chỉ tạo ba tệp được giao; việc tích hợp vào trình dựng hoặc giao diện thuộc phiên điều phối. Không chạy trình dựng để tránh thay `bank.js` hoặc tệp ngoài phạm vi.
