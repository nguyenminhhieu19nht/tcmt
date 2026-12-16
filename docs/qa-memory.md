# QA độc lập: chương 13–14

Kết quả: đối chiếu đủ **33 câu** (21 câu chương 13, 12 câu chương 14) và **7 bài học**. Không phát hiện sai đáp án, sai số học hoặc sai đơn vị trong bản rà soát mới. Hai sửa đổi cho `cache7` và `trace4` có cơ sở và đã có trong `bank.js` hiện tại. Có một đề nghị làm chặt điều kiện hit ở lời giải ngắn `cache7`, cùng một lưu ý phạm vi khi định nghĩa loại miss. Không sửa tệp của nhóm tác giả; QA chỉ tạo tệp này.

## Nguồn đối chiếu và cách kiểm

`bank.js` trong working tree đã có `lesson`, `study` và các sửa đổi tích hợp. Để kiểm tra đúng nội dung gốc, QA đọc thêm `git show HEAD:bank.js` tại commit `4991583`, không checkout hoặc ghi đè tệp. Đã đọc từng `t`, `o`, `a`, `e`, `ex`, `d` của cả 33 câu gốc, so với `src/review-memory.json` và toàn bộ `src/lessons-memory.json`.

Python đọc-only xác nhận:

- Ngân hàng gốc và hiện tại đều có 500 câu; tập ID chương 13–14 trùng khít 33 ID rà soát, không thiếu hoặc trùng.
- Các trường `t,o,a,e,ex,d` hiện tại bằng chính xác câu gốc sau khi áp dụng `edits` tương ứng. Chỉ hai ID có sửa: `cache7` sửa `e,d`; `trace4` sửa `t`. Không đổi đáp án hoặc phương án.
- Bản rà soát có đúng các khóa yêu cầu, mỗi câu 2–4 tiên quyết và 3–6 bước; mọi `lesson` trỏ tới một trong 7 bài tồn tại. Cả 33 mảng `d` sau sửa dài 5 và chỉ số đáp án đều hợp lệ.
- Tính lại số học bằng phép tính riêng, mô phỏng cache trực tiếp lưu tag từng dòng, mô phỏng FIFO/LRU riêng, và kiểm ghép ngược địa chỉ trên 4.097 giá trị (0–4095 và 2^32−1) cho cấu hình `trace1`.

Dấu vân tay SHA-256 của dữ liệu đã kiểm:

- `src/review-memory.json`: `955b07893b49e02f47b50a5b3de4fc636c877fa1f38b84998db72dcf20591efd`.
- `src/lessons-memory.json`: `b76ce77c7394845d9496fa1baf34eaedcb3b5981866e4b9972f7bb53dd791a2b`.

## Phát hiện và sửa đổi cần cân nhắc

### 1. `cache7`: sửa valid/tag đúng; nên thêm điều kiện chọn đúng dòng/tập

Nguồn gốc `e`, `d[0]`, `d[4]` nói “Cả tag và bit hợp lệ phải khớp yêu cầu”. Cách nói này dễ dạy sai rằng valid cũng là phần địa chỉ cần so khớp. Bản mới nói **valid=1 và tag khớp tag yêu cầu**, đúng vai trò của hai thành phần. Hai trường hợp valid=0/tag trùng và valid=1/tag khác trong `check` đều phải là miss, đúng.

Điểm cần làm chặt, mức thấp, không đổi đáp án: tại `src/review-memory.json:51`, câu `edits.e` là “Hit khi có dòng valid=1 và tag khớp tag của địa chỉ yêu cầu.” Nếu đọc độc lập và hiểu “có dòng” là bất kỳ dòng nào trong cache, điều kiện còn thiếu giới hạn dòng/tập được index chọn. Trong khi đó, `steps[0]` của chính câu này đã nêu đúng giới hạn ấy.

Bằng chứng đối chứng: cache trực tiếp 4 dòng, block 8 byte; yêu cầu địa chỉ 0 có index=0, tag=0. Giả sử dòng 0 chưa hợp lệ nhưng dòng 1 giữ block 1, valid=1, tag=0. Có một dòng hợp lệ tag trùng nhưng yêu cầu vẫn miss vì dòng 1 không phải nơi index 0 được phép tìm. Tag có thể lặp giữa các dòng/tập khác nhau.

Đề nghị tác giả sửa đồng bộ `edits.e`, `edits.d[0]`, `edits.d[4]` thành lời có đủ phạm vi, ví dụ: “Hit khi trong dòng/tập được index chọn có dòng valid=1 và tag khớp tag của địa chỉ yêu cầu.” Sau tích hợp, `bank.js` cần dùng cùng diễn đạt. Không cần đổi `t`, `o`, `a`, bước giải hoặc bài học.

### 2. `trace4`: sửa cold/conflict đã giải quyết đúng mơ hồ của đề gốc

Đề gốc hỏi “Miss sau lần đầu thuộc loại nào?”. Với vết 4,36,4,36, lần truy cập thứ hai là lần đầu gặp block 4 nên vẫn cold, mặc dù nó đã đẩy block 0 khỏi dòng 0. Vì vậy “sau lần đầu” của toàn vết không đủ để bảo đảm conflict.

Đề sửa tại `src/review-memory.json:236` đã giới hạn sau khi **cả hai block** được đọc ít nhất một lần. Vết kiểm độc lập 4,36,4,36,4,36 cho sáu miss với phân loại cold,cold,conflict,conflict,conflict,conflict. `e`, `d`, các bước mới và bài học đều tương thích khi đọc dưới đề sửa này. Giữ đáp án Conflict miss; không cần thêm sửa nội dung ở đây.

### 3. Phạm vi định nghĩa conflict/capacity: lưu ý giảng giải, không làm sai các bài hiện có

`src/lessons-memory.json:86` diễn giải conflict qua tình huống “dù tổng cache đủ sức chứa tập dữ liệu cần thiết”; dòng 87 diễn giải capacity bằng tập dữ liệu vượt tổng sức chứa. Đây là trực giác đúng cho vết hai block của `trace4`, nhưng để dùng phân loại 3C cho vết tổng quát, nên nói rõ đối chứng là cache fully associative **cùng số dòng, cùng trạng thái đầu và chính sách thay thế xác định, thường LRU**. Một vết có thể chứa nhiều hơn N block phân biệt mà vẫn có cả cold, conflict và capacity ở những lượt khác nhau; không phân loại toàn bộ miss chỉ bằng tổng số block của cả vết.

Đề nghị tùy chọn: sau định nghĩa cold, thêm “Với lượt không phải cold, nếu cache fully associative cùng dung lượng dùng LRU còn hit mà cache đang xét miss, đó là conflict; nếu cache đối chứng cũng miss thì là capacity theo mô hình đối chứng này.” Không yêu cầu sửa đáp án hoặc vết bài tập. Ví dụ đổi cách đặt hai block 0 và 4 ở dòng 234 của bản rà soát hiện có là bằng chứng đầy đủ cho trường hợp đơn giản đang hỏi.

## Kết quả tính lại AMAT, ánh xạ và vết cache

- `cache9`: miss rate = 1−0,9 = 0,1 = 10%. Tổng hit và miss cùng mẫu số bằng 100%.
- `cache18`, ví dụ `memory-hit-amat`, và `cache4.check`: một miss tốn 2+50=52 ns vì đề nói **thêm** 50 ns. Trung bình 2+0,1×50=7 ns. Kiểm độc lập (90×2+10×52)/100=(180+520)/100=7 ns. Nếu coi 50 ns là tổng miss thì ra 6,8 ns, nhưng đó không phải dữ kiện đề. Không có mâu thuẫn giữa `e`, `ex`, `d` gốc và bước mới.
- `map1`: block 19=2×8+3, index=3 và phần tag của số block=2. Đáp án 3 đúng; không dùng thương làm index.
- `map2`: 4 KiB=4096 byte dữ liệu, 4096/16=256 dòng, 256/2=128 tập. Nhân ngược 128×2×16=4096. Dung lượng được hỏi là dữ liệu, không gồm tag/valid.
- `map3`: block 16 byte cho offset 4 bit; 64 dòng trực tiếp cho index 6 bit; tag=32−4−6=22 bit. 2^22×64×16=2^32 xác nhận đủ địa chỉ.
- `map4`: fully associative có một tập, 0 bit index, block được phép đặt ở bất kỳ dòng nào; khi đầy vẫn cần chọn nạn nhân. Câu trả lời không có nghĩa bỏ chính sách thay thế.
- `trace1`: 32/8=4 dòng; tag/index/offset=27/2/3 bit. Địa chỉ 36 có block 4, index 0, tag 1, offset 4; ghép (1×4+0)×8+4=36.
- `trace2`: địa chỉ 4 và 0 có block 0, dòng 0, tag 0, offset lần lượt 4 và 0. Từ rỗng, kết quả M,H.
- `trace3`: địa chỉ 20,16,0,4,52,16,20 cho block 2,2,0,0,6,2,2; index 2,2,0,0,2,2,2; tag 0,0,0,0,1,0,0; offset 4,0,0,4,4,0,4. Mô phỏng cho M,H,M,H,M,M,H: **3 hit, 4 miss**. Cuối vết dòng 0 giữ block 0, dòng 2 giữ block 2, hai dòng khác chưa hợp lệ. Không có mâu thuẫn giải thích gốc/mới.
- `trace4`: block 0 và 4 cùng index 0, tag khác nhau 0 và 1. Dung lượng bốn block đủ cho hai block; fully associative cùng dung lượng giữ cả hai sau hai lượt đầu. Các miss lặp lại sau đó là conflict.

Các công thức tại `memory-cache-mapping` đúng dưới giả thiết địa chỉ byte, kích thước block/số tập là lũy thừa hai và cách đánh index thông thường. N=C/B, S=N/A, index=block mod S, tag=block//S, địa chỉ=(tag×S+index)×B+offset nhất quán với nhau. Không nhầm số dòng với số tập trong cache 2-way.

## Kết quả phân trang và thay trang

- `vm1`: với A,B,C,A,D, trước D lần dùng cuối A=4, B=2, C=3. LRU loại B, còn A,C,D. Hit làm mới thứ tự; kết quả mới khớp `e,d` gốc.
- `vm2`: FIFO giữ thời điểm nạp A=1, B=2, C=3 khi đọc lại A. D tới loại A, còn B,C,D. Không đổi hàng sau hit. Hai thuật toán đều có 4 miss và 1 hit trong vết này, đúng bài học.
- `vm3`: trang 4 KiB=4096=2^12 byte, offset cần 12 bit, từ 0 đến 4095. Không phụ thuộc số khung RAM.
- Ví dụ dịch trang: 8205=2×4096+13; VPN=2, offset=13. Khung 7 cho PA=7×4096+13=28685. Lấy PA mod 4096 vẫn bằng 13. Công thức VA//P, VA mod P và PA=frame×P+offset đúng; đề ví dụ đã nêu hiện diện và có quyền đọc.
- `cache11`–`cache17`: phân biệt địa chỉ ảo/vật lý, trang/khung, MMU/TLB và TLB miss/page fault đúng. `cache14` đã giới hạn trang hợp lệ chưa hiện diện; bước giải không suy mọi page fault đều cần đọc đĩa. Các lưu ý cấp trang số 0, lỗi quyền hoặc truy cập không hợp lệ phù hợp.
- `cache13.e` gốc nói ngắn “Trang ảo được ánh xạ tới khung trang vật lý”; bước mới bổ sung “khi hiện diện”, đủ làm rõ ngữ cảnh. Không có đáp án sai do giữ câu ngắn này.

## Kết quả bus, băng thông và các câu định tính

- `vm4`: 32 bit/lượt ÷ 8 bit/byte = **4 byte/lượt**. Chưa có lượt/giây nên không suy ra băng thông từ câu hỏi gốc. Các bước mới và bài học không nhầm lượt truyền với chu kỳ clock.
- Ví dụ băng thông: 4 byte/lượt × 100.000.000 lượt/giây = 400.000.000 B/s = **400 MB/s** thập phân = 381,4697265625 MiB/s = 3.200.000.000 bit/s. Các đơn vị MB/MiB và bit/byte được phân biệt đúng.
- `vm5`: màn hình cảm ứng xuất hình và nhập vị trí chạm. Các phương án khác bị giới hạn chức năng trong đề, nên không phát sinh mơ hồ do tín hiệu giao thức phụ.
- `cache1`–`cache6`, `cache19`, `cache20`: cân bằng tốc độ/dung lượng/giá mỗi bit, thứ tự độ trễ thông thường và hai loại cục bộ khớp phương án đúng. Ví dụ mảng 4 byte/phần tử, block 16 byte có 4 phần tử bắt đầu tại đầu block; điều kiện căn đầu block đã nêu, không khẳng định mọi nhóm bốn phần tử tùy vị trí đều cùng một block.

## Kết luận xử lý

Không có sửa đổi đáp án hoặc phép tính nào cần thiết. Giữ hai sửa đổi đã đề xuất và tích hợp cho `cache7`, `trace4`. Đề nghị tác giả làm rõ thêm phạm vi dòng/tập trong lời giải ngắn `cache7` để đồng bộ với bước giải; cân nhắc diễn giải đối chứng 3C nếu muốn bài học dùng cho các vết phức tạp hơn.

QA này không xác minh lại các slide/tài liệu trong `ref`, không kiểm thử giao diện và không chạy build ghi ra tệp của tác giả. Kết luận dựa trên snapshot/dấu vân tay nêu trên và các giả thiết cache/phân trang đã ghi trong bài học.
