# QA độc lập: chương 7–8 và nội dung hiệu năng

Đã đọc toàn bộ 61 câu trong `bank.js` có `c=7,8` (22 câu chương 7, 39 câu chương 8), đối chiếu đủ 61 mục trong `src/review-performance.json` và đọc cả 7 bài trong `src/lessons-performance.json`. Trong đó có 19 bài yêu cầu tính số trực tiếp, ngoài các ví dụ số ở câu khái niệm. Không sửa hai tệp hiệu năng hoặc ngân hàng; chỉ ghi kết quả QA tại đây.

## Phát hiện quan trọng: chỉ dẫn đáp án phụ thuộc vị trí

**Cần sửa trước khi đưa phần ôn tập vào giao diện đảo lựa chọn.** Cả 61/61 mục `review-performance.json` đều có chỉ dẫn bằng chữ cái vị trí ban đầu trong `steps`, như “Chọn A”, “Chọn B”, “trùng lựa chọn C” hoặc “nằm ở A”. Chúng có thể mâu thuẫn với nhãn đang hiển thị sau khi đảo lựa chọn. Đây là lỗi hướng dẫn chọn đáp án, không phải lỗi kết quả tính toán.

Bằng chứng từ ứng dụng: `app.js:283` lấy `run.orders[i]`; `app.js:288` gán chữ hiển thị từ chỉ số `j` trong thứ tự hiện tại, còn nội dung lấy từ `q.o[v]`. Phần phản hồi tại `app.js:253` cũng tính chữ bằng `order.indexOf(i)`. Vì vậy chữ A/B/C/D trong văn bản tĩnh không được bảo toàn khi thứ tự thay đổi.

Ví dụ cụ thể:

- `review-performance.json:700`, câu `calc1`: “0,4 ns. Chọn A.” Giá trị 0,4 ns đúng, nhưng A có thể trỏ tới một giá trị khác sau đảo. Đề xuất viết “Chọn 0,4 ns”.
- `review-performance.json:836`, câu `cmp1`: “B nhanh gấp t_A/t_B = 10/9 lần. Chọn A trong danh sách đáp án.” Hai chữ A/B còn có thể bị nhầm giữa tên bản chương trình và nhãn lựa chọn. Đề xuất viết “Chọn B, nhanh gấp 10/9 lần”, với B được xác định rõ là bản chương trình B.
- `review-performance.json:969`, câu `zipcpu2`: đã kết luận đúng P2 nhưng vẫn thêm “Chọn A”. Đề xuất chỉ viết “Chọn P2”.
- Các trường hợp như `cpu3` có “Chọn A, RAM” đã nêu nội dung nhưng vẫn nên bỏ chữ cái; các chỗ dẫn lại nhãn trong bước trước cũng cần sửa, chẳng hạn `perf1`, `perf10`, `perf11`, `perf13`.

Không thay tự động mọi chữ A/B trong nội dung: tên máy A/B ở `cmp3`, tên bản chương trình A/B ở `cmp1`, các ký hiệu trong công thức là dữ kiện toán học cần giữ. Chỉ thay chữ chỉ vị trí lựa chọn bằng nội dung đáp án cụ thể. Phát hiện đã được báo ngay trong cập nhật cho phiên điều phối; người sở hữu tệp hiệu năng cần áp dụng sửa.

## Tính lại độc lập đủ 19 bài số liệu

Các kết quả dưới đây khớp nội dung đáp án `q.o[q.a]`, lời giải gốc và các bước ôn tập; 19 khóa hiện tại đều là chỉ số 0 trong dữ liệu nguồn. Danh sách ghi nội dung đáp án thay vì chữ hiển thị.

- **calc1:** `T=1/(2,5×10⁹) s=0,4 ns`. Đáp án 0,4 ns đúng. Các nhiễu 4 ns và 400 ns lần lượt ứng với 250 MHz và 2,5 MHz như `d` mô tả.
- **calc2:** `C=600×10⁶×2=1,2×10⁹` chu kỳ; `t=C/(3×10⁹)=0,4 s`. Đáp án 0,4 s đúng, không nhầm 1,2 tỷ chu kỳ thành giây.
- **calc3:** `CPI=0,8×1+0,2×4=1,6`. Mẫu 100 lệnh dùng 160 nhịp đúng; đây là tỷ lệ số lệnh, không phải tỷ lệ thời gian.
- **calc4:** Thời gian mới/cũ `=0,2+0,8/4=0,4`; tăng tốc `=1/0,4=2,5` lần. Giới hạn khi phần cải thiện nhanh vô hạn là 5 lần, không phải đáp án cho hệ số cải thiện hữu hạn 4.
- **calc5:** Hai khoảng không chồng lấp nên thời gian thực `=6+4=10 s`. Không dùng riêng 6 s CPU, không lấy hiệu hoặc giá trị lớn nhất.
- **cost1:** `0,25 kHz=250 Hz`; `t=500/250=2 s`. Nhân ngược 2 s với 250 chu kỳ/s được 500 chu kỳ.
- **cost2:** `t=720/(1,2×10⁶) s=0,0006 s=600 µs=0,6 ms`. Đơn vị µs/ms đúng ở ngân hàng, ôn tập và ví dụ bài học.
- **cost3:** `C_cũ=8×500×10⁶=4×10⁹`; `C_mới=1,25×C_cũ=5×10⁹`; `f_mới=C_mới/5=10⁹ Hz=1 GHz`. 800 MHz bỏ hệ số 1,25; 625 MHz chỉ đủ giữ thời gian 8 s. Lời giải và kiểm tra ngược ở ôn tập đúng.
- **cmp1:** Bản A dùng `2×1+1×2+2×3=10` nhịp; bản B dùng `4×1+1×2+1×3=9` nhịp. Cùng CPU nên B nhanh gấp `10/9` lần. CPI A `=10/5=2`, CPI B `=9/6=1,5`. Kết luận đúng dù B có nhiều lệnh hơn.
- **cmp2:** `N=4+1+1=6`, `C=4×1+1×2+1×3=9`, `CPI=9/6=1,5`. Nhiễu 1,8 là chia nhầm cho 5, đúng chẩn đoán trong `d`.
- **cmp3:** A mất `2×10=20 ns/lệnh`; B mất `1,2×20=24 ns/lệnh`. Cùng N, A nhanh gấp `24/20=1,2` lần B. Với 100 lệnh: 2 µs và 2,4 µs. Chiều tỷ số đúng.
- **mixcost1:** Nhóm 8 lệnh dùng `3×1+2×2+2×3+1×4=17` nhịp; `CPI=17/8=2,125`. Nếu cho lớp cuối chi phí 0 thì còn `13/8=1,625`, đúng lý do của nhiễu tương ứng.
- **mixcost2:** `N=27+18+18+9=72`, `C=54+54+54+18=180`, `CPI=180/72=2,5`. Hai nhóm CPI 2 và CPI 3 đều có 36 lệnh, nên cách kiểm tra bằng trung bình hai nhóm bằng nhau hợp lệ.
- **mixcost3:** Lệnh thứ 8 bị xóa nên chỉ còn 7 lệnh với 13 nhịp; `CPI=13/7≈1,85714`. Không giữ mẫu số 8; `7/13` là IPC.
- **mixcost4:** Lệnh thứ 8 vẫn được đếm theo mô hình đề, đóng góp thêm 0 nhịp; `CPI=(13+0)/(7+1)=13/8=1,625`. Không mâu thuẫn với mixcost3: số lệnh thực thi khác nhau dù tổng nhịp giống nhau. Bài học đã nói rõ đây là giả thiết chi phí, không quy tắc rằng lệnh thực tế luôn có thể miễn phí.
- **zipcpu1:** `C=500×1+150×5+50×2=1350`; ở 2 GHz, một nhịp là 0,5 ns nên `t=675 ns`. `N=700`, `CPI=1350/700=27/14≈1,92857`, đúng ví dụ bài học. 625 ns là bỏ 100 nhịp của nhóm nhánh, đúng `d`.
- **zipcpu2:** Tốc độ P1 `=2/1,5=4/3` tỷ lệnh/s; P2 `=1,5/1=1,5`; P3 `=3/2,5=1,2`. P2 nhanh nhất khi cùng số lệnh. Kiểm tra thời gian/lệnh: 0,75 ns; 2/3 ns; 5/6 ns.
- **zipcpu3:** `t₂/t₁=(CPI₂/f₂)/(CPI₁/f₁)=(1/1,5)/(1,5/2)=8/9`; `t₂=10×8/9=80/9≈8,89 s`. Cách suy N của ôn tập cũng đúng trong mô hình số liệu trung bình; làm tròn ở cuối đúng. Nhiễu 11,25 s là đảo tỷ số, 6,67 s là chỉ đổi CPI.
- **zipcpu4:** `N=800`; P1 có `C₁=500+400+300=1200`, `t₁=1200/1,5=800 ns`; P2 có `C₂=800×2=1600`, `t₂=1600/2=800 ns`. Hai thời gian bằng nhau. Tổng chu kỳ thấp hơn của P1 không tự làm P1 nhanh hơn.

## Ví dụ số và công thức nền đã kiểm tra

- `cpu1`: 8+9=17; `cpu13`: 5=101₂, 3=011₂, AND cho 001₂=1, cộng cho 8. Nội dung ôn tập và bài học linh kiện khớp.
- `perf1`: cùng công việc, 40 s ngắn hơn 60 s; `perf2`: 2 GHz tương ứng 0,5 ns/nhịp; `perf3`: 3 GHz/CPI 2 tương ứng 1,5 tỷ lệnh/s theo cùng phạm vi đo. Không đồng nhất nhịp với lệnh.
- `perf4`: đúng giả thiết mỗi lõi chạy một luồng thì 1/2/8 lõi nhận 1/2/8 luồng độc lập. Ôn tập có cảnh báo không suy ra mọi chương trình nhanh gấp tám.
- `perf10`: 5 phút chờ ly đầu và 100 ly/giờ là hai đại lượng khác nhau; không suy ra độ trễ chỉ từ thông lượng. Bài học còn làm rõ mốc kết thúc latency tùy phạm vi đo, phù hợp mốc dữ liệu đầu tiên trong đề.
- `perf11`: 30/10=3 việc/phút, kiểm tra ngược 3×10=30 đúng.
- `perf17`: với N=10⁹, máy 3 GHz/CPI 3 mất 1 s, còn 2 GHz/CPI 1 mất 0,5 s. Phản ví dụ xung cao nhưng chậm hơn đúng.
- `org1`: một triệu nhân đôi thành hai triệu; mốc khoảng hai năm được diễn đạt là xu hướng lịch sử, không hứa hẹn xung hoặc hiệu năng gấp đôi và không nói chip cũ tự thêm transistor.
- Công thức `T=1/f`, `t=C/f=C×T`, `C=t×f`, `CPI=Σ(N_i×CPI_i)/ΣN_i`, `CPI=Σ(p_i×CPI_i)` với p là tỷ lệ số lệnh, `t_CPU=N×CPI/f`, `IPC=1/CPI` đều đúng trong cùng phạm vi đo.
- Quy đổi kHz/MHz/GHz dùng cơ số mười; `1 GHz=1 chu kỳ/ns`, `1 MHz=1 chu kỳ/µs`; ms/µs/ns cách nhau hệ số 1000. Dùng C là số chu kỳ thuần rồi chia số GHz cho kết quả ns là đúng, không thiếu hệ số 10⁹ khi giữ đúng đơn vị.
- Công thức tăng tốc và Amdahl dùng thời gian cũ ở tử số, tỷ lệ thời gian cũ cho phần cải thiện. Bài học phân biệt tỷ lệ thời gian với tỷ lệ số lệnh và nêu điều kiện phần còn lại không đổi, không có chi phí bổ sung.
- Ví dụ các bài học có kết quả khớp các phép tính độc lập bên trên. Không phát hiện công thức hoặc giải thích đơn vị mâu thuẫn giữa 7 bài học và 61 mục ôn tập.

## Góp ý mức thấp cho người mất gốc

- **zipcpu3, bước suy số lệnh:** N=(40/3)×10⁹ trong mô hình trung bình có thể khiến người mới hỏi vì sao số lệnh không nguyên. Có thể dùng trực tiếp tỷ số thời gian 8/9 như phần `check` đang làm, hoặc nói số liệu thời gian/CPI đã được lý tưởng hóa hoặc làm tròn. Đáp án 8,89 s không đổi; đây là góp ý sư phạm, không phải lỗi công thức.
- **Ký hiệu tổng trong bài học CPU time:** Các công thức Σ, chỉ số i và lũy thừa 10 có thể mới với trình độ lớp 7. Phần ví dụ cộng từng lớp và các định nghĩa hiện đã hỗ trợ tốt; có thể thêm một câu “Σ nghĩa là cộng hết các nhóm” cạnh công thức. Không cần thay phương pháp tính.
- **Nhịp với lệnh và CPI 0 nhịp tăng thêm:** Đã có giải thích đúng trong bài học, `mixcost3` và `mixcost4`. Nên giữ nguyên phân biệt này trong bản ghép; đổi 0 nhịp tăng thêm thành xóa lệnh sẽ làm sai mẫu số CPI.

## Xác minh và phạm vi thay đổi của lượt QA

Đã chạy 35 phép kiểm tra số độc lập bằng Node, gồm đủ kết quả 19 bài tính, kết quả trung gian cần thiết, ví dụ số và công thức giới hạn; tất cả đạt. Xác nhận 61 ID nguồn được phủ đủ, không dư/thiếu mục ôn tập; cả hai tệp hiệu năng đọc được bằng JSON. Đây là kiểm tra dữ liệu và toán học, không phải chạy benchmark thực tế hay kiểm tra tương tác bằng trình duyệt.

Theo yêu cầu rà lại phần logic, đã sửa **4 mục** trong `src/review-logic.json`: `b2-2`, `b2-14`, `b2-33`, `b2-40`. Tổng cộng **7 chuỗi** trước đó dùng “phương án đầu”, “đẳng thức đầu tiên”, “phương án thứ hai” hoặc “danh sách đầu” đã đổi sang nội dung cụ thể. Giữ nguyên dữ kiện, kết quả, khóa và trường `edits`. Đã đọc lại JSON đủ 80 mục và tìm không còn các dạng tham chiếu vị trí này. Các chữ A/B dùng làm biến logic và các thứ tự bit trong bảng chân trị vẫn được giữ.

Hai tệp được phép thay trong lượt này là `docs/qa-performance.md` và `src/review-logic.json`; không thay `review-performance.json`, `lessons-performance.json`, `lessons-logic.json`, `audit-logic.md`, `bank.js` hoặc mã ứng dụng.
