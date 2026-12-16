// Each topic has five essentials, two follow-ups and a separate test pool.
function topic(title, rule, example, trap, practice, test) {
  return { title, rule, example, trap, ids: practice.split(" "), test: test.split(" ") };
}

const finalTopics = [
  topic(
    "CPU lấy gì để tính?",
    "CPU thực hiện lệnh. RAM giữ chương trình đang chạy. Trong CPU, thanh ghi giữ các giá trị đang dùng, ALU làm phép tính. Cache giữ bản sao dữ liệu để CPU ít phải chờ RAM.",
    "Khi cộng 6 và 2, CPU có thể lấy hai số từ thanh ghi, đưa vào ALU rồi ghi 8 vào thanh ghi đích.",
    "Trong mô hình Von Neumann cổ điển, lệnh và dữ liệu dùng chung bộ nhớ.",
    "cpu1 cpu13 isa10 cpu16 org2 cpu3 cpu4", "perf6",
  ),
  topic(
    "Đọc lệnh MIPS từ trái sang phải",
    "ISA là bộ quy tắc để phần mềm ra lệnh cho CPU. MIPS32 có 32 thanh ghi đa dụng, mỗi thanh ghi rộng 32 bit. Với add và addi, viết đích trước, rồi đến hai số cần cộng.",
    "li $t1, 6 đặt 6 vào $t1. Sau đó addi $t0, $t1, 3 ghi 9 vào $t0, còn $t1 vẫn bằng 6.",
    "Chữ i chỉ hằng số nằm ngay trong lệnh. Với add, cả hai nguồn đều là thanh ghi.",
    "isa2 mips1 mips7 mips9 mips19 mips2 isa17", "mips20",
  ),
  topic(
    "Đọc, ghi và tìm địa chỉ trong RAM",
    "lw (load word) đọc từ bộ nhớ vào thanh ghi. sw (store word) ghi theo chiều ngược lại. Địa chỉ tính theo byte, một word MIPS32 dài 4 byte.",
    "Nếu $s0 = 200, lw $t0, 8($s0) đọc word tại 208. Đây là A[2] nếu mảng word bắt đầu ở 200, vì 200 + 2 × 4 = 208.",
    "Chỉ nhân chỉ số mảng với 4. Số 8 đứng trước dấu ngoặc trong 8($s0) đã tính theo byte.",
    "mips10 mips11 path18 path16 loops3 path17 isa11", "isa9",
  ),
  topic(
    "Theo dấu nhánh và vòng lặp",
    "PC giữ địa chỉ lệnh. beq nhảy khi bằng nhau, bne khi khác nhau. Bỏ qua delay slot, đi tiếp là PC + 4. Khi lấy nhánh, cộng thêm độ lệch có dấu × 4.",
    "PC = 40, độ lệch = 2. Nếu hai số bằng nhau thì beq tới 44 + 8 = 52. Nếu khác nhau thì đi tới 44.",
    "Trong vòng lặp, ghi giá trị sau mỗi lần cập nhật. Vẫn tính lần kiểm tra cuối khiến vòng lặp dừng.",
    "path3 mips14 mips15 fmt2 loops5 loops6 loops8", "fmt3",
  ),
  topic(
    "Từ mã lệnh đến tín hiệu điều khiển",
    "Bộ điều khiển (CU) đọc mã thao tác (opcode) để điều khiển đường dữ liệu. Bật RegWrite để ghi thanh ghi, MemRead để đọc RAM, MemWrite để ghi RAM.",
    "add ghi tổng vào thanh ghi nên cần RegWrite. Với lw, lần theo hai bước đọc RAM rồi ghi vào thanh ghi đích.",
    "Hỏi dữ liệu đi tới đâu. sw có đọc thanh ghi nguồn nhưng nơi nhận là bộ nhớ.",
    "ctrl1 ctrl3 ctrl6 ctrl12 ctrl13 ctrl11 ctrl15", "ctrl14",
  ),
  topic(
    "Chọn đường dữ liệu và dạng lệnh",
    "MUX chọn một nguồn trong nhiều nguồn. Với k bit chọn có 2ᵏ mã. Trong MIPS, add dùng dạng R. Các lệnh addi, lw, sw và beq dùng dạng I với trường hằng 16 bit. Lệnh j dùng dạng J.",
    "MUX có hai nguồn thì cần một bit chọn. Trước ALU, add chọn thanh ghi thứ hai, lw chọn độ lệch đã mở rộng dấu để cộng với địa chỉ cơ sở.",
    "Đọc mã chọn từ 0. Ví dụ 01₂ chọn nguồn số 1, tức nguồn thứ hai. DEMUX phân phối theo chiều ngược lại.",
    "mux8 mux9 mux11 mips16 mips17 ctrl10 mips18", "mux10 fmt1",
  ),
  topic(
    "Đổi GHz và tính thời gian CPU",
    "Tần số f là số nhịp mỗi giây. 1 GHz = 10⁹ nhịp/giây. Một nhịp dài 1/f giây. CPI là số nhịp trung bình mỗi lệnh. Thời gian CPU = số lệnh × CPI / f.",
    "Ở 2 GHz, một nhịp dài 0,5 ns. Chạy 100 triệu lệnh với CPI = 3 cần 300 triệu nhịp, tức 300 / 2.000 = 0,15 giây.",
    "CPI trung bình phải tính theo tỷ lệ lệnh. Nếu 75% tốn 1 nhịp và 25% tốn 5 nhịp thì CPI = 0,75 × 1 + 0,25 × 5 = 2.",
    "perf3 calc1 calc2 calc3 cmp2 cmp3 mixcost1", "perf17 loops7",
  ),
  topic(
    "Đếm nhịp pipeline",
    "Năm bước là lấy lệnh (IF), giải mã (ID), thực hiện (EX), truy cập bộ nhớ (MEM) và ghi kết quả (WB). Pipeline chồng các bước của nhiều lệnh để tăng số lệnh hoàn tất mỗi giây.",
    "Dây chuyền 5 tầng ban đầu rỗng. Lệnh đầu mất 5 nhịp, 3 lệnh kế thêm 3 nhịp nếu không bị dừng. Tổng 8 nhịp × 3 ns = 24 ns.",
    "Với n lệnh, k tầng và tối đa một lệnh mỗi nhịp, đếm k + n − 1 nhịp rồi cộng nhịp chờ. Phân biệt thời gian một lệnh và khoảng cách hai lần hoàn tất.",
    "pipe1 pipe2 pipe4 pipe5 pipe7 pipe9 pipe11", "pipe8 pipe13",
  ),
  topic(
    "Vì sao pipeline phải chờ?",
    "Stall là nhịp chờ. Lệnh sau đọc kết quả chưa sẵn sàng gây nguy cơ dữ liệu. Forwarding chuyển kết quả thẳng đến nơi cần. Hai tầng tranh cùng một tài nguyên gây xung đột cấu trúc.",
    "6 lệnh, 5 tầng, thêm 2 nhịp chờ. Tổng là 5 + 6 − 1 + 2 = 12 nhịp. Với 3 ns mỗi nhịp, cần 36 ns.",
    "Nếu các tầng dài ngắn khác nhau, lấy độ trễ tầng chậm nhất rồi cộng phụ phí thanh ghi để tính chu kỳ.",
    "pipe16 hazard1 hazard2 pipe14 pipe17 pipe15 stages5", "pipe18",
  ),
  topic(
    "Cache hit, miss và thời gian trung bình",
    "Tìm thấy dữ liệu trong cache là hit, thiếu là miss. Dùng lại cùng địa chỉ thể hiện tính cục bộ thời gian. Đọc các địa chỉ gần nhau thể hiện tính cục bộ không gian.",
    "Tra cache mất 1 ns, hit 95%, một lần trượt tốn thêm 40 ns. Thời gian trung bình (AMAT) = 1 + 0,05 × 40 = 3 ns.",
    "Tỷ lệ trượt bằng 1 trừ tỷ lệ trúng. Kiểm tra đề cho thời gian cộng thêm hay tổng thời gian một lần trượt.",
    "cache7 cache5 cache6 cache9 cache18 cache3 cache19", "cache8",
  ),
  topic(
    "Tách địa chỉ cache",
    "Block là khối dữ liệu. Chia địa chỉ byte cho số byte mỗi block, lấy phần nguyên làm số block, phần dư là offset. Cache trực tiếp đặt block vào dòng bằng số block chia dư cho số dòng.",
    "Địa chỉ 27, block 4 byte, 4 dòng. 27 = 6 × 4 + 3 nên block 6, offset 3, dòng 6 mod 4 = 2. Với địa chỉ 16 bit, tag còn 16 − 2 − 2 = 12 bit.",
    "2ᵏ vị trí cần k bit. Offset chọn byte, index chọn tập, tag là phần còn lại. Số tập = dung lượng dữ liệu / (cỡ block × số way). 1 KiB = 1024 byte.",
    "map1 trace2 map2 map3 trace1 map4 trace3", "trace4",
  ),
  topic(
    "Dịch địa chỉ và thay trang",
    "Mỗi tiến trình có không gian địa chỉ ảo chia thành các trang. MMU dịch địa chỉ ảo sang vật lý. TLB lưu các bản dịch gần đây. Truy cập trang hợp lệ chưa có trong RAM gây lỗi trang.",
    "Hai khung trống lần lượt nhận A, B rồi đọc lại A. Khi C tới, LRU loại B vì lâu nhất chưa dùng. FIFO loại A vì vào trước.",
    "Trang 2 KiB có 2048 = 2¹¹ byte nên cần 11 bit độ dời. Khi đổi độ rộng bus sang byte, nhớ 8 bit = 1 byte.",
    "cache12 cache15 cache17 cache14 vm3 vm1 vm2", "vm4",
  ),
];

const midTopics = [
  topic(
    "Đọc số nhị phân",
    "Cơ số cho biết cách tính giá trị từng vị trí. Nhị phân dùng 0 và 1. Từ phải sang trái, mỗi cột có trọng số gấp đôi cột trước, bắt đầu từ 1.",
    "1001₂ có hai bit 1 ở cột 8 và 1 nên bằng 9. Làm ngược lại, 11 = 8 + 2 + 1, viết thành 1011₂.",
    "Khi cộng nhị phân, 1 + 1 = 10₂. Viết 0 và nhớ 1 sang trái.",
    "intro1 b1-1 b1-5 b1-8 b1-16 b1-17 digits1", "b1-6 base2-0",
  ),
  topic(
    "Đổi hệ 8, hệ 16 và mã BCD",
    "Hệ 8 dùng chữ số từ 0 tới 7. Hệ 16 dùng thêm A đến F tương ứng 10 đến 15. Mỗi chữ số hệ 8 ứng với 3 bit, mỗi chữ số hệ 16 ứng với 4 bit.",
    "31₈ = 3 × 8 + 1 = 25. Còn 3B₁₆ = 3 × 16 + 11 = 59. Với BCD 8421, tách riêng từng chữ số thập phân, ví dụ 25 thành 0010 0101.",
    "BCD chỉ dùng 0000 đến 1001 cho mỗi chữ số. Còn một chữ số hex có thể dùng tới 1111.",
    "b1-4 b1-14 b1-9 b1-11 base11-0 addr2 base6-1", "b1-12 base13-1",
  ),
  topic(
    "Biểu diễn số âm bằng bù 2",
    "Giữ đúng số bit đề cho. Đảo mọi bit để lấy bù 1 rồi cộng 1 để lấy bù 2. Với n bit bù 2, miền giá trị từ −2ⁿ⁻¹ đến 2ⁿ⁻¹ − 1.",
    "Trên 4 bit, 3 là 0011. Đảo thành 1100, cộng 1 thành 1101, đó là −3. Đảo rồi cộng 1 lần nữa để tìm độ lớn của số âm.",
    "Nếu bit trái là 1, cần xem đề dùng mã có dấu nào. Với dạng dấu và trị tuyệt đối, chỉ bit đầu cho biết dấu.",
    "b1-21 b1-24 b1-26 b1-25 b1-30 b1-28 b1-33", "b1-29",
  ),
  topic(
    "Tính đầu ra cổng logic",
    "AND (·) cần tất cả đầu vào bằng 1. OR (+) cần ít nhất một đầu vào bằng 1. NOT (′) đảo bit. XOR hai đầu vào cho 1 khi chúng khác nhau.",
    "Với A = 0 và B = 1, AND cho 0, OR cho 1, XOR cho 1. NAND đảo kết quả AND nên cho 1.",
    "NOR và XNOR cũng đảo kết quả của cổng gốc. Tính phần trong ngoặc trước khi đảo.",
    "b3-1 b3-2 b3-3 b3-9 b3-12 b3-10 b3-14", "b3-19 b3-20",
  ),
  topic(
    "Rút gọn Boole và dùng De Morgan",
    "A và A′ luôn trái nhau. Với OR, gặp 1 thì kết quả là 1. Với AND, gặp 0 thì kết quả là 0. Khi đưa phủ định qua ngoặc, đảo từng biến và đổi AND với OR.",
    "(X + Y′)′ = X′·Y vì phủ định hai lần trả về giá trị ban đầu. Với X + XY, đặt X ra ngoài được X(1 + Y) = X.",
    "Dấu + ở đây là OR, nên 1 + 1 vẫn là 1. Có thể thử cả hai giá trị của A để kiểm tra.",
    "b2-6 b2-11 b2-13 b2-15 b2-37 b2-36 combex1", "b2-20 b2-14",
  ),
  topic(
    "Nhóm ô Karnaugh",
    "Bản đồ Karnaugh có 2ⁿ ô cho n biến. Hai ô kề nhau khác đúng một bit, kể cả qua mép đối diện. Nhóm các ô 1 thành hình chữ nhật có 1, 2, 4, 8… ô.",
    "Σm(2,3) với hai biến A, B nghĩa là hai ô 10 và 11 bằng 1. A luôn là 1, B thay đổi nên bỏ B và giữ A.",
    "Chọn nhóm lớn nhất có thể. Mỗi lần tăng gấp đôi số ô trong nhóm, loại một biến. Bit cố định bằng 0 thì viết biến có dấu phủ định.",
    "b4-4 b4-10 b4-6 b4-11 b4-12 b4-18 b4-15", "b4-13 b4-20",
  ),
  topic(
    "Mạch tổ hợp và bộ cộng",
    "Mạch tổ hợp phụ thuộc đầu vào hiện tại. Bộ cộng bán phần cộng hai bit, cho bit tổng (Sum) bằng XOR và bit nhớ (Carry) bằng AND. Bộ cộng toàn phần nhận thêm bit nhớ vào Cin.",
    "Cộng 1 + 0 + 1 được 10₂. Đọc từ phải sang trái, bit tổng là 0, bit nhớ ra là 1.",
    "Phân biệt bit nhớ vào từ cột trước và bit nhớ ra gửi sang cột tiếp theo.",
    "b5-1 b5-6 b5-7 b5-8 b5-9 b5-10 b5-20", "b5-19",
  ),
  topic(
    "Chọn, phân phối và giải mã",
    "MUX chọn một trong nhiều nguồn đưa ra một ngõ. DEMUX đưa một nguồn tới ngõ ra được chọn. Decoder biến mã n bit thành tín hiệu chọn một trong 2ⁿ đường. Encoder làm chiều ngược lại khi một đường tích cực.",
    "Với 8 nguồn, MUX cần 3 dây chọn vì 2³ = 8. Mã chọn 101₂ lấy dữ liệu từ nguồn số 5 nếu đếm từ 0.",
    "Đếm riêng dây mang dữ liệu và dây chọn. Decoder nhận mã, DEMUX còn có đầu vào dữ liệu cần phân phối.",
    "b5-11 b5-12 b5-13 b5-15 b5-16 b5-17 b5-14", "b5-18",
  ),
  topic(
    "Flip-flop và cạnh clock",
    "Mạch tuần tự có nhớ trạng thái cũ. Một flip-flop giữ một bit Q. Tại cạnh clock kích hoạt, loại D chép D sang Q, loại T đảo Q khi T = 1, loại JK đảo Q khi J = K = 1.",
    "Ban đầu Q = 0. Giữ T = 1 qua hai cạnh kích hoạt liên tiếp thì Q đổi thành 1 rồi về 0.",
    "T = 0 giữ nguyên Q. Đầu vào phải ổn định trước cạnh (setup) và sau cạnh (hold) theo thời gian yêu cầu.",
    "b6-2 b6-4 b6-9 b6-10 b6-8 b6-17 b6-18", "b6-11",
  ),
  topic(
    "Thanh ghi dịch và bộ đếm",
    "Thanh ghi ghép nhiều phần tử nhớ để giữ nhiều bit. Bộ đếm modulo M đi qua M trạng thái. Chọn n nhỏ nhất sao cho 2ⁿ ≥ M. Bộ đếm đồng bộ cấp cùng clock cho các flip-flop.",
    "Đếm từ 0 đến 5 có 6 trạng thái. Cần 3 bit vì 2² = 4 không đủ, 2³ = 8 đủ. Sau 5 quay về 0.",
    "Dịch phải thì bỏ bit ngoài cùng bên phải và đưa bit mới vào bên trái. Viết lại đủ các bit sau từng xung.",
    "b6-12 b6-14 latch1 latch3 latch5 b6-15 latch4", "latch6",
  ),
];

// One-based positions within each topic. Day two adds two tasks to the short selection.
const shortLists = [
  ["1352", "2453", "3425", "1452", "3425", "2453", "4523", "1423", "2413", "3512"],
  ["1324", "3514", "1253", "2413", "1453", "1425", "3425", "2514", "2513", "4512", "1423", "2413"],
];

// Cumulative topic boundaries and the goal for each study day.
const sprintDays = [
  {
    1: [[10, "Đổi số → rút gọn logic → đọc mạch"]],
    2: [[5, "Biểu diễn số và rút gọn Boole"], [10, "Nhóm ô và phân tích mạch"]],
    3: [[4, "Từ bit đến cổng logic"], [7, "Rút gọn biểu thức và cộng bit"], [10, "Chọn dữ liệu và theo dõi trạng thái"]],
    4: [[3, "Đổi hệ và đọc số có dấu"], [6, "Từ bảng chân trị đến Karnaugh"], [8, "Cộng và chọn dữ liệu"], [10, "Đọc trạng thái sau mỗi xung"]],
    5: [[2, "Đổi cơ số và mã BCD"], [4, "Số âm và cổng logic"], [6, "Rút gọn Boole bằng hai cách"], [8, "Phân tích mạch tổ hợp"], [10, "Phân tích mạch tuần tự"]],
  },
  {
    1: [[12, "Đọc lệnh → tính thời gian → tra bộ nhớ"]],
    2: [[6, "Theo một lệnh từ mã đến dữ liệu"], [12, "Tính hiệu năng và truy cập bộ nhớ"]],
    3: [[5, "Từ CPU đến lệnh và điều khiển"], [9, "Chọn dữ liệu và tính số nhịp"], [12, "Tra cache và dịch địa chỉ"]],
    4: [[4, "Đọc chương trình MIPS"], [7, "Giải mã lệnh và tính thời gian CPU"], [10, "Đếm nhịp và tính độ trễ cache"], [12, "Tách địa chỉ và quản lý trang"]],
    5: [[3, "Thanh ghi, phép tính và RAM"], [6, "Rẽ nhánh và điều khiển đường dữ liệu"], [9, "Tính hiệu năng và xử lý xung đột"], [11, "Tra cache và tách địa chỉ"], [12, "Dịch địa chỉ và thay trang"]],
  },
];
const sprintModes = {
  guided: ["Học từ đầu", "Đọc ví dụ mẫu trước mỗi dạng, rồi làm câu hỏi theo thứ tự."],
  solo: ["Tự giải trước", "Thử trả lời trước khi đọc gợi ý. Sau mỗi câu, đối chiếu cách giải."],
  mistakes: ["Ưu tiên câu sai", "Làm lại câu sai trong lịch trước, sau đó học các câu chưa làm."],
};
function sprintPlan(term = db.term, days = db.days) {
  const topics = term ? finalTopics : midTopics;
  const blocks = topics.map((topic, index) => {
    const ids = days < 3
      ? [...shortLists[term][index].slice(0, days * 2)].sort().map(n => topic.ids[n - 1])
      : topic.ids.slice(0, days + 2);
    const questions = ids.map(id => byId.get(id));
    const unseen = questions.filter(q => !db.log[q.id]);
    const missed = questions.filter(wrong);
    return {
      index, title: topic.title, questions, unseen, missed,
      day: 1 + sprintDays[term][days].findIndex(([end]) => index < end),
      correct: questions.length - unseen.length - missed.length,
    };
  });
  const fresh = blocks.find(b => b.unseen.length);
  const errors = blocks.find(b => b.missed.length);
  const correctFirst = errors && (db.sprintMode === "mistakes" || !fresh);
  return {
    blocks,
    next: correctFirst ? errors : fresh,
    correctFirst: !!correctFirst,
    test: topics.flatMap(t => t.test).map(id => byId.get(id)),
  };
}

function sprintControls(total) {
  function dayOptions(max, selected) {
    return Array.from({ length: max }, (_, i) =>
      `<option value="${i+1}" ${i+1 === selected ? "selected" : ""}>${i+1} ngày</option>`).join("");
  }
  const spare = db.remaining - db.days;
  return `<section class="box sprint-controls" aria-label="Tùy chọn lịch học">
    <label>Còn bao lâu đến kỳ thi?<select id="remaining">${dayOptions(5, db.remaining)}</select></label>
    <label>Bạn học trong mấy ngày?<select id="days">${dayOptions(db.remaining, db.days)}</select></label>
    <label>Cách học<select id="sprintMode">${Object.entries(sprintModes).map(([key, [title]]) => `<option value="${key}" ${db.sprintMode === key ? "selected" : ""}>${title}</option>`).join("")}</select></label>
    <small role="status">${total} câu luyện trong ${db.days} ngày · Đề 15 câu vào ngày học cuối${spare ? ` · Còn ${spare} ngày dự phòng` : ""}. ${sprintModes[db.sprintMode][1]}</small>
  </section>`;
}

function updateSprint(event) {
  const { id, value } = event.target;
  if (id === "remaining") {
    if (db.days === db.remaining || db.days > +value) db.days = +value;
    db.remaining = +value;
  } else if (id === "days") db.days = +value;
  else db.sprintMode = value;
  save();
  const y = scrollY;
  sprint();
  scrollTo(0, y);
  $("#" + id).focus({ preventScroll: true });
}

function sprint() {
  setup("sprint");
  const { blocks, next, test, correctFirst } = sprintPlan();
  const total = blocks.flatMap(b => b.questions).length;
  const missed = blocks.flatMap(b => b.missed).length;
  const unseen = blocks.flatMap(b => b.unseen).length;
  const last = db.results.find(r => r.sprint?.term === db.term && r.sprint.kind !== "pareto");
  const pending = db.run?.sprint?.term === db.term && db.run.sprint.kind !== "pareto" ? db.run : null;
  const current = pending && (pending.end || (pending.sprint.days === db.days && pending.sprint.mode === db.sprintMode)) ? pending : null;
  const testButton = `<button class="primary" data-sprint="test">${last ? "Thi lại" : "Làm đề"} · ${test.length} câu ${icon("clock")}</button>`;
  const days = Array.from({ length: db.days }, (_, i) => i + 1);
  main.innerHTML = `<div class="sprint">
    <section class="row intro"><div><h1>Ôn cấp tốc</h1><small>Học từ đầu theo từng dạng bài, rồi tự kiểm tra vào ngày cuối.</small></div>${segment()}</section>
    ${sprintTabs("sprint")}
    ${sprintControls(total)}
    ${db.run && !current ? resume() : ""}
    <section class="box sprint-next">
      <div class="over">${period()} · ${current ? "Đang học dở" : next ? `Ngày ${next.day} · ${unseen === total ? "Bắt đầu từ đây" : correctFirst ? "Chữa lỗi" : "Học tiếp từ đây"}` : "Đã làm đúng hết phần luyện"}</div>
      <h2>${current ? current.label : next ? next.title : "Tự kiểm tra trong 20 phút"}</h2>
      <p>${current?.end ? "Đồng hồ vẫn chạy khi rời đề. Bạn có thể sửa đáp án trước khi nộp." : !next && !current ? "Làm đề không gợi ý, sau đó xem lại các dạng còn sai." : `Mỗi dạng có ${blocks[0].questions.length} câu. ${db.days === 1 ? "Học lần lượt từng phần, nghỉ ngắn sau mỗi 3–4 dạng." : "Chọn từng dạng bên dưới hoặc học liền một ngày."}`}</p>
      <div class="actions">${current ? `<button class="primary" data-act="resume">Tiếp tục câu ${current.i + 1}/${current.ids.length} ${icon("arrow")}</button>` : next ? `<button class="primary" data-sprint="${next.index}">${correctFirst ? `Ôn ${next.missed.length}` : `Học ${next.unseen.length}`} câu ${icon("arrow")}</button>` : testButton}
        ${missed ? `<button class="link" data-sprint="wrong">Ôn ${missed} câu sai</button>` : ""}</div>
      <progress aria-label="Số câu luyện đúng" value="${total - unseen - missed}" max="${total}"></progress>
      <small>${total - unseen - missed}/${total} câu luyện đúng · ${missed} sai · ${unseen} chưa làm</small>
    </section>
    <h2>Lịch học ${db.days} ngày</h2>
    <p class="muted">Tiến độ tính theo lần trả lời gần nhất ở mọi chế độ. Chọn một dạng để học riêng. Thời gian dưới đây là ước tính, chưa gồm chữa lỗi.</p>
    <div class="sprint-grid">${days.map(day => {
      const group = blocks.filter(b => b.day === day);
      const count = group.flatMap(b => b.questions).length;
      const final = day === db.days;
      return `<section class="box day-block"><div class="row"><h3>Ngày ${day}</h3><small>${count} câu${final ? " + đề" : ""} · ~${count * 3 + (final ? 20 : 0)} phút</small></div>
        <strong class="over">${sprintDays[db.term][db.days][day - 1][1]}</strong>
        <div class="day-topics">${group.map(b => `<button class="row topic" data-sprint="${b.index}" data-full="yes">
          <i class="${b.correct === b.questions.length ? "good" : ""}">${b.correct === b.questions.length ? "✓" : b.index + 1}</i>
          <span><strong>${b.title}</strong><small>${b.correct}/${b.questions.length} đúng${b.missed.length ? ` · ${b.missed.length} sai` : ""}</small></span>${icon("arrow")}</button>`).join("")}</div>
        <button class="link day-start" data-sprint="day-${day}">Luyện cả ngày ${day} · ${count} câu ${icon("arrow")}</button>
        ${final ? `<div class="sprint-test"><strong>Đề tự kiểm tra · 20 phút</strong><p>${test.length} câu khác phần luyện. Nộp bài để xem lời giải và các dạng cần ôn lại.</p>${last ? `<button class="link" data-result="${db.results.indexOf(last)}">Xem lần thi gần nhất · ${last.score}/${last.ids.length} ›</button>` : ""}${testButton}</div>` : ""}</section>`;
    }).join("")}</div>
    <p class="muted">Các dạng được chọn theo kiến thức cần dùng và mức ưu tiên trong thư viện. Đề thi thật có thể khác. Khi còn thời gian, hãy làm một đề đủ thời lượng.</p>
    <button class="link" data-go="exam">Mở Bộ đề ${icon("arrow")}</button>
  </div>`;
  $(".sprint-controls").onchange = updateSprint;
}

function startSprint(key, full) {
  const { blocks, test, correctFirst } = sprintPlan();
  const meta = { term: db.term, days: db.days, mode: db.sprintMode };
  if (key === "test") return begin(mix(test), "Đề cấp tốc", 20, meta);
  if (key === "wrong")
    return begin(blocks.flatMap(b => b.missed), "Cấp tốc · Ôn câu sai", 0, meta);
  const ordered = questions => meta.mode === "mistakes"
    ? questions.slice().sort((a, b) => Number(wrong(b)) - Number(wrong(a)))
    : questions;
  if (key.startsWith("day-")) {
    const day = +key.slice(4);
    const questions = blocks.filter(b => b.day === day).flatMap(b => b.questions);
    return begin(ordered(questions), `Cấp tốc · Ngày ${day}`, 0, meta);
  }
  const b = blocks[+key];
  const list = full ? ordered(b.questions) : correctFirst ? b.missed : b.unseen;
  return begin(list, `Cấp tốc · ${b.title}`, 0, meta);
}

function sprintTopic(id) {
  if (run?.sprint?.kind === "pareto") return paretoTopic(id, run.sprint.term);
  const topics = run.sprint.term ? finalTopics : midTopics;
  return topics.find(t => t.ids.includes(id) || t.test.includes(id));
}
function sprintHint(q, i, show) {
  if (run?.sprint?.kind === "pareto") return paretoHint(q, i, show);
  const t = sprintTopic(q.id);
  if (!t) return "";
  if (!show && run.sprint.mode === "solo") return `<small>${t.title} · Trả lời để xem gợi ý và ví dụ.</small>`;
  const open = !show && (!i || sprintTopic(run.ids[i - 1]) !== t);
  const stage = t.test.includes(q.id) ? "Tự kiểm tra" : t.ids.indexOf(q.id) < 5 ? "Cốt lõi" : "Luyện thêm";
  return `<details class="sprint-hint" ${open ? "open" : ""}><summary>${stage} · ${t.title}</summary>
    <p>${t.rule}</p><p><b>Ví dụ mẫu.</b> ${t.example}</p><p><b>Lưu ý.</b> ${t.trap}</p></details>`;
}
function sprintSummary() {
  if (run?.sprint?.kind === "pareto") return paretoSummary();
  const weak = new Set(run.ids.filter((id, i) => run.answers[i] !== byId.get(id).a)
    .map(id => sprintTopic(id)?.title || "Kiến thức cần xem lại"));
  const { next, correctFirst } = sprintPlan(run.sprint.term);
  return `<div class="sprint-recap">${weak.size ? `<strong>Dạng cần xem lại</strong><ul>${[...weak].map(t => `<li>${t}</li>`).join("")}</ul>` : ""}
    ${next ? `<p>Gợi ý tiếp theo · Ngày ${next.day} · ${next.title}</p>` : ""}
    <div class="actions">${!weak.size && !run.end ? next ? `<button class="primary" data-sprint="${next.index}">${correctFirst ? "Chữa lỗi" : "Học tiếp"} ${icon("arrow")}</button>` : `<button class="primary" data-sprint="test">Làm đề 20 phút ${icon("clock")}</button>` : ""}
    <button class="link" data-go="sprint">Về lộ trình ${icon("arrow")}</button></div></div>`;
}

function sprintTabs(active) {
  return `<nav class="study-tabs" aria-label="Cách ôn cấp tốc">${[
    ["sprint", "Lịch học 1–5 ngày"], ["pareto", "Ôn 80/20"], ["foundations", "Kiến thức căn bản"],
  ].map(([view, label]) => `<button data-go="${view}" ${active === view ? 'class="active" aria-current="page"' : ""}>${label}</button>`).join("")}</nav>`;
}

// These are editorial selections, not a random sample or a priority-score filter.
// Every core ID is intentional; the 15 test IDs in each term stay outside its core.
const paretoSelections = [
  [
    ["intro1 b1-5 b1-8 b1-16 digits1 digits4", "b1-6 base2-0",
      "Trọng số vị trí và số bit là nền cho đổi hệ, địa chỉ và kích thước bộ nhớ.",
      "Đổi số và xác định sức chứa khi số bit hoặc dữ kiện thay đổi.",
      "Ghi cơ số và số bit trước; lập cột trọng số, rồi kiểm tra kết quả bằng phép đổi ngược."],
    ["b1-14 b1-11 base6-1 base11-0 combex3", "b1-12 base13-1",
      "Một cách nhóm bit dùng chung cho hệ 8, hex, địa chỉ; phân biệt BCD giúp tránh nhầm mã với giá trị.",
      "Đổi qua nhị phân và kiểm tra từng chữ số BCD thay vì nhớ chuỗi mẫu.",
      "Xác định đây là hệ đếm hay mã BCD; chia nhóm từ phải sang trái và giữ đủ bit trong mỗi nhóm."],
    ["b1-24 b1-25 b1-28 b1-30 b1-33", "b1-29",
      "Hiểu độ rộng và mã có dấu giúp đọc số âm, kiểm tra miền giá trị và phát hiện cách biểu diễn sai.",
      "Đọc một chuỗi bit theo đúng mã và độ rộng, kể cả khi bit trái là 1.",
      "Ghi rõ số bit và loại mã; kiểm tra dấu, miền biểu diễn và đổi ngược để xác nhận."],
    ["b3-1 b3-3 b3-9 b3-12 b3-20", "b3-19",
      "Theo dấu đầu ra từng cổng là cách chung để đọc biểu thức, bộ cộng và mạch nhiều tầng.",
      "Tính mạch nhiều cổng theo thứ tự và xử lý dấu phủ định đúng vị trí.",
      "Đặt tên cho các kết quả trung gian; đi từ đầu vào qua từng cổng, xử lý dấu đảo tại đúng tầng."],
    ["b2-11 b2-13 b2-15 b2-37 combex1", "b2-20",
      "Phần bù, hấp thụ và De Morgan rút nhiều biểu thức khác nhau về vài phép biến đổi có thể kiểm tra.",
      "Từ điều kiện bằng lời viết biểu thức và rút gọn, rồi thử bảng chân trị.",
      "Khoanh phạm vi mỗi dấu phủ định; chỉ dùng một luật ở mỗi bước và thử lại các tổ hợp đầu vào."],
    ["b4-6 b4-10 b4-11 b4-15 b4-18", "b4-13 b4-20",
      "Quy tắc nhóm và giữ biến không đổi áp dụng từ bản đồ nhỏ đến bài nhiều biến.",
      "Nhóm cả qua biên, bỏ biến thay đổi và kiểm tra các ô đã phủ.",
      "Ghi tọa độ theo mã Gray; tìm nhóm hợp lệ lớn, đánh dấu biến cố định và kiểm tra không phủ nhầm ô 0."],
    ["b5-1 b5-6 b5-7 b5-9 b5-8", "b5-19",
      "Tách tổng và nhớ nối kiến thức cổng logic với phép cộng nhiều bit.",
      "Đếm tổng đầu vào rồi tách bit kết quả và bit nhớ cho dữ kiện mới.",
      "Liệt kê tất cả đầu vào, kể cả nhớ vào nếu có; phân biệt ngõ tổng với nhớ ra và kiểm tra bằng phép cộng."],
    ["b5-11 b5-13 b5-15 b5-17 b5-12", "b5-18",
      "Nhận dạng chiều dữ liệu và dây chọn giúp đọc MUX, DEMUX, decoder lẫn datapath về sau.",
      "Suy ra số dây chọn hoặc đường dữ liệu từ cấu hình thay vì học từng tên mạch.",
      "Vẽ chiều đi của dữ liệu; đếm riêng dữ liệu, mã chọn và các ngõ ra trước khi xác định chức năng."],
    ["b6-2 b6-4 b6-9 b6-8 b6-17", "b6-10 b6-18",
      "Trạng thái cũ và cạnh clock giải thích được flip-flop, thanh ghi và mọi chuỗi cập nhật đồng bộ.",
      "Lập bảng trạng thái sau từng cạnh và kiểm tra điều kiện thời gian đầu vào.",
      "Ghi trạng thái ban đầu và cạnh kích hoạt; tạo một hàng cho mỗi cạnh, dùng đầu vào tại cạnh đó."],
    ["b6-12 b6-14 latch1 latch3 latch5", "latch4 latch6",
      "Đếm trạng thái và theo dấu dịch bit là hai thao tác dùng lại cho bộ đếm, thanh ghi và địa chỉ.",
      "Tính số phần tử nhớ, điểm quay vòng và nội dung thanh ghi sau nhiều xung.",
      "Đếm đủ số trạng thái kể cả 0; với dịch bit, viết đầy đủ từng trạng thái và đánh dấu đầu nhận bit mới."],
  ],
  [
    ["cpu1 cpu13 isa10 org2", "perf6",
      "Vai trò CPU, ALU, thanh ghi và bộ nhớ tạo khung để lần theo mọi lệnh.",
      "Giải thích dữ liệu nằm ở đâu và khối nào xử lý nó trong một thao tác mới.",
      "Vẽ đường đi từ nơi giữ dữ liệu đến khối xử lý, rồi tới nơi nhận kết quả; tách chức năng của từng khối."],
    ["isa2 mips7 mips9 mips19", "mips20",
      "Đọc toán hạng và theo dấu thanh ghi áp dụng cho phép tính, vòng lặp và truy cập mảng.",
      "Chạy tay một đoạn MIPS với giá trị đầu vào khác, không dựa vào tên thanh ghi.",
      "Lập bảng thanh ghi ban đầu; đọc từng lệnh và chỉ cập nhật thanh ghi đích sau khi đã lấy các nguồn."],
    ["mips10 mips11 path18 loops3", "isa9",
      "Chiều load/store và địa chỉ cơ sở cộng độ lệch là nền của mảng và đường dữ liệu.",
      "Tính địa chỉ phần tử và giải thích chiều chuyển dữ liệu ở lệnh bộ nhớ mới.",
      "Ghi đơn vị của địa chỉ, kích thước phần tử và chiều truyền dữ liệu; tách chỉ số mảng khỏi offset đã cho."],
    ["mips14 fmt2 loops5 loops6", "fmt3",
      "Tách cập nhật trạng thái và điều kiện nhánh giúp đếm vòng lặp lẫn số lệnh động.",
      "Theo dấu PC và biến sau từng lượt, bao gồm lần kiểm tra kết thúc.",
      "Ghi PC, điều kiện và giá trị trước/sau mỗi lượt; chỉ đếm lệnh thật sự được thực thi theo đường đã đi."],
    ["ctrl3 ctrl6 ctrl12 ctrl13", "ctrl14",
      "Suy tín hiệu từ nơi nhận kết quả giúp đọc nhiều lệnh mà không thuộc cả bảng điều khiển.",
      "Từ tác dụng của lệnh suy ra bộ nhớ hoặc thanh ghi nào được phép ghi.",
      "Mô tả tác dụng của lệnh bằng lời; đánh dấu nguồn và nơi nhận, rồi suy tín hiệu nào cần được bật."],
    ["mux9 mux11 mips16 ctrl10", "fmt1",
      "Đường chọn MUX kết nối mã lệnh với nguồn ALU; cách đếm bit dùng lại ở nhiều sơ đồ.",
      "Đọc mã chọn từ 0 và chọn đúng nguồn theo dạng lệnh.",
      "Đếm các ngõ dữ liệu và ghi nhãn từ 0; xác định trường lệnh và nguồn cần đi qua từng bộ chọn."],
    ["calc1 calc2 calc3 cmp3 mixcost1", "cost2 cmp2",
      "Chu kỳ, CPI có trọng số và CPU time là một chuỗi công thức cho cả bài tính lẫn so sánh máy.",
      "Chuẩn hóa đơn vị, cộng tổng nhịp và so thời gian khi CPI hoặc tần số thay đổi.",
      "Ghi đơn vị từng đại lượng; đổi về cùng hệ, tính tổng nhịp theo từng nhóm rồi mới tính thời gian hoặc so sánh."],
    ["pipe2 pipe4 pipe7 pipe9", "pipe8 pipe13",
      "Phân biệt độ trễ và thông lượng tránh lỗi phổ biến khi tính tổng thời gian pipeline.",
      "Đếm nhịp từ trạng thái rỗng và đổi sang thời gian cho số tầng, số lệnh mới.",
      "Vẽ vài nhịp đầu và đánh dấu lúc lệnh đầu/cuối hoàn tất; phân biệt một lệnh đi hết với hai lần hoàn tất liên tiếp."],
    ["hazard1 hazard2 pipe15 stages5", "pipe18",
      "Thời điểm dữ liệu sẵn sàng và tầng chậm nhất giải thích stall thay vì học số nhịp cố định.",
      "Nhận diện phụ thuộc, suy nhịp chờ và cộng phụ phí vào chu kỳ.",
      "Đánh dấu lúc giá trị được tạo và lúc lệnh sau cần nó; xét đường forwarding và độ trễ từng tầng theo giả thiết đề."],
    ["cache5 cache6 cache9 cache18", "cache8",
      "Cục bộ thời gian, không gian và tỷ lệ miss nối hành vi truy cập với độ trễ trung bình.",
      "Phân tích mẫu truy cập và tính AMAT khi tỷ lệ hoặc chi phí thay đổi.",
      "Xác định cùng địa chỉ hay địa chỉ gần nhau; kiểm tra phần trăm và xem chi phí miss là cộng thêm hay tổng thời gian."],
    ["map1 map2 map3 trace3", "trace4",
      "Tách block, tập và offset dùng được cho cache trực tiếp lẫn nhiều way và bảng truy cập dài.",
      "Tự dựng bảng cache, tính tag/index/offset và theo dấu hit/miss.",
      "Chuẩn hóa dung lượng sang byte, tính số block/tập; ghi block, dòng/tập và trạng thái cache sau từng truy cập."],
    ["cache15 cache17 vm3 vm1", "vm2 vm4",
      "Dịch địa chỉ, độ dời và lịch sử dùng trang nối kiến thức bit với quản lý bộ nhớ.",
      "Tách trang/offset và mô phỏng thay trang theo đúng chính sách.",
      "Ghi kích thước trang theo byte; theo dấu khung, thứ tự nạp và lần dùng gần nhất riêng biệt để áp dụng đúng chính sách."],
  ],
];

function validateParetoSelection(term) {
  const selection = paretoSelections[term];
  const topics = term ? finalTopics : midTopics;
  if (!selection || selection.length !== topics.length) throw new Error(`Pareto: invalid topic selection for term ${term}`);
  const seen = new Set();
  const counts = [0, 0];
  selection.forEach((block, index) => {
    block.slice(0, 2).forEach((list, stage) => {
      if (!list?.trim()) throw new Error(`Pareto: empty selection in term ${term}, group ${index + 1}`);
      list.split(" ").forEach(id => {
        const q = byId.get(id);
        if (!q) throw new Error(`Pareto: unknown question ID ${id}`);
        if (+(q.c >= 7) !== +term) throw new Error(`Pareto: question ${id} belongs to another term`);
        if (seen.has(id)) throw new Error(`Pareto: duplicate or overlapping question ID ${id}`);
        seen.add(id);
        counts[stage]++;
      });
    });
  });
  const expected = term ? 49 : 51;
  if (counts[0] !== expected || counts[1] !== 15)
    throw new Error(`Pareto: expected ${expected} core and 15 test questions, found ${counts[0]} and ${counts[1]}`);
}

function paretoPlan(term = db.term) {
  validateParetoSelection(term);
  const topics = term ? finalTopics : midTopics;
  const blocks = paretoSelections[term].map(([ids, heldOut, why, skill, cue], index) => {
    const questions = ids.split(" ").map(id => byId.get(id));
    const unseen = questions.filter(q => db.log[q.id]?.last === undefined);
    const missed = questions.filter(wrong);
    return {
      ...topics[index], index, why, skill, cue, ids: ids.split(" "),
      test: heldOut.split(" "), questions, unseen, missed,
      correct: questions.filter(q => db.log[q.id]?.last === q.a).length,
    };
  });
  const questions = blocks.flatMap(b => b.questions);
  const missed = blocks.flatMap(b => b.missed);
  const unseen = blocks.flatMap(b => b.unseen);
  const test = blocks.flatMap(b => b.test).map(id => byId.get(id));
  return {
    term, blocks, questions, core: questions, test, missed, unseen,
    total: bank.filter(q => +(q.c >= 7) === +term).length,
    correct: questions.length - missed.length - unseen.length,
    next: blocks.find(b => b.missed.length || b.unseen.length),
  };
}

function paretoTopic(id, term = db.term) {
  return paretoPlan(term).blocks.find(b => b.ids.includes(id) || b.test.includes(id));
}

function paretoLesson(q) {
  return q?.lesson
    ? `<button class="link" data-lesson="${q.lesson}">Học kiến thức căn bản ${icon("arrow")}</button>`
    : `<button class="link" data-go="foundations">Học kiến thức căn bản ${icon("arrow")}</button>`;
}

function pareto() {
  setup("sprint");
  // Keep the shared navigation highlighted, while term changes return to this view.
  page = "pareto";
  const plan = paretoPlan();
  const { blocks, questions, test, next, correct, missed, unseen, total } = plan;
  const last = db.results.find(r => r.sprint?.kind === "pareto" && r.sprint.term === db.term);
  const pending = db.run?.sprint?.kind === "pareto" && db.run.sprint.term === db.term ? db.run : null;
  const seenTest = test.filter(q => db.log[q.id]?.last !== undefined).length;
  main.innerHTML = `<div class="sprint pareto">
    <section class="row intro"><div><h1>Ôn 80/20</h1><small>Chọn ít dạng nền tảng, học cách giải để áp dụng cho nhiều câu.</small></div>${segment()}</section>
    ${sprintTabs("pareto")}
    <section class="box pareto-principle"><div class="over">${period()} · Ưu tiên kiến thức có thể dùng lại</div>
      <h2>${questions.length}/${total} câu cốt lõi · khoảng 20%</h2>
      <p>80/20 là nguyên tắc ưu tiên: tập trung trước vào một phần nhỏ kiến thức có ích cho nhiều dạng bài. Ở đây, ${questions.length} câu được chọn theo kỹ năng và quan hệ nền tảng, không chọn ngẫu nhiên hay chỉ lấy câu có mức ưu tiên cao.</p>
      <p class="muted">20% là tỷ lệ câu trong thư viện, không phải tỷ lệ toàn bộ kiến thức. Không có cam kết đạt 80% điểm hay dự đoán đề thi. Cần học tiếp các phần còn lại khi có thời gian.</p>
      <ol class="pareto-method"><li>Đọc bài nền</li><li>Xem ví dụ mẫu</li><li>Tự luyện cốt lõi</li><li>Kiểm tra không gợi ý</li><li>Chữa lỗi, thử lại</li></ol>
      <div class="actions"><button class="link" data-go="foundations">Mở Kiến thức căn bản ${icon("arrow")}</button><button class="link" data-go="sprint">Chia lịch theo số ngày ›</button></div>
    </section>
    ${db.run && !pending ? resume() : ""}
    <section class="box sprint-next pareto-next"><div class="over">${pending ? "Buổi Ôn 80/20 đang dở" : next ? `Ưu tiên ${next.index + 1}/${blocks.length}` : "Đã làm đúng phần cốt lõi"}</div>
      <h2>${pending ? pending.label : next ? next.title : "Tự kiểm tra khả năng áp dụng"}</h2>
      <p>${pending ? pending.end ? "Đồng hồ vẫn chạy khi rời đề. Tiếp tục và nộp bài để xem hướng dẫn giải." : "Tiếp tục lượt luyện; kết quả đã chấm được giữ trong tiến độ chung." : next ? next.why : "Làm đề riêng 15 câu trong 20 phút, rồi xem lại những kỹ năng còn sai hoặc bỏ trống."}</p>
      <div class="actions">${pending ? `<button class="primary" data-act="resume">Tiếp tục câu ${pending.i + 1}/${pending.ids.length} ${icon("arrow")}</button>` : next ? `<button class="primary" data-pareto="next">${next.missed.length ? "Chữa lỗi rồi học tiếp" : "Bắt đầu kỹ năng này"} ${icon("arrow")}</button>` : `<button class="primary" data-pareto="test">Làm đề 20 phút ${icon("clock")}</button>`}
        <button class="link" data-pareto="wrong" ${missed.length ? "" : "disabled"}>Ôn ${missed.length} câu cốt lõi sai</button></div>
      <progress value="${correct}" max="${questions.length}" aria-label="Số câu cốt lõi đúng ở lần trả lời gần nhất"></progress>
      <small>${correct}/${questions.length} đúng · ${missed.length} sai · ${unseen.length} chưa làm</small>
      <small>Tiến độ dùng lần trả lời gần nhất ở mọi chế độ; đúng một lần chưa có nghĩa đã nắm chắc.</small>
    </section>
    <div class="row pareto-order"><h2>Thứ tự kỹ năng nên học</h2><button class="link" data-pareto="all">Luyện cả ${questions.length} câu ${icon("arrow")}</button></div>
    <p class="muted">Đi theo thứ tự để dùng kiến thức trước cho phần sau. Mỗi nhóm có bài nền, ví dụ và mục tiêu áp dụng; câu kiểm tra không nằm trong các nhóm luyện dưới đây.</p>
    <div class="pareto-grid">${blocks.map(b => `<section class="box pareto-block"><div class="row"><span class="pareto-number ${b.correct === b.questions.length ? "good" : ""}">${b.correct === b.questions.length ? "✓" : b.index + 1}</span><small>${b.questions.length} câu cốt lõi · ~${b.questions.length * 3} phút</small></div>
      <h3>${b.title}</h3><p>${b.why}</p><p class="pareto-skill"><b>Sau khi học:</b> ${b.skill}</p>
      <details class="pareto-example"><summary>Bài nền và ví dụ mẫu</summary><p>${b.rule}</p><p><b>Ví dụ.</b> ${b.example}</p><p><b>Lỗi dễ mắc.</b> ${b.trap}</p>${paretoLesson(b.questions[0])}</details>
      <progress value="${b.correct}" max="${b.questions.length}" aria-label="Tiến độ ${b.title}"></progress><small>${b.correct}/${b.questions.length} đúng · ${b.missed.length} sai · ${b.unseen.length} chưa làm</small>
      <div class="actions"><button class="link" data-pareto="${b.index}">Luyện ${b.questions.length} câu ${icon("arrow")}</button>${paretoLesson(b.questions[0])}</div>
    </section>`).join("")}</div>
    <section class="box pareto-test"><div class="over">Bước kiểm tra · ${period()}</div><h2>15 câu khác phần cốt lõi · 20 phút</h2>
      <p>Đề dùng các kỹ năng đã học với câu khác, không có gợi ý hay đáp án trong lúc làm. Đồng hồ chạy cả khi rời trang; hết giờ tự chấm. Sau khi nộp, xem lời giải và luyện lại câu sai hoặc bỏ trống.</p>
      <p class="muted">${seenTest ? `${seenTest}/15 câu đã từng làm ở chế độ khác; đề này không còn hoàn toàn mới với bạn.` : "Chưa có câu nào trong đề được ghi nhận đã trả lời."} Bộ 15 câu cố định để đối chiếu tiến bộ; thi lại có thể chịu ảnh hưởng của việc nhớ đáp án.</p>
      <div class="actions"><button class="primary" data-pareto="test">${last ? "Làm lại đề" : "Bắt đầu kiểm tra"} ${icon("clock")}</button>${last ? `<button class="link" data-result="${db.results.indexOf(last)}">Kết quả gần nhất · ${last.score}/${last.ids.length} ›</button>` : ""}</div>
    </section>
    <p class="muted">Sau phần ưu tiên, thử câu chưa học ở các chương và giải thích cách làm bằng lời của bạn. Nếu vướng một bước, trở về bài căn bản tương ứng rồi đổi dữ kiện để tự kiểm tra.</p>
    <div class="actions"><button class="link" data-go="home">Luyện tiếp theo chương ${icon("arrow")}</button><button class="link" data-go="exam">Làm đề đủ thời lượng ›</button></div>
  </div>`;
}

function startPareto(key) {
  // Archived results can belong to the other term; preserve that context on retry.
  if (run?.sprint?.kind === "pareto" && ["quiz", "summary"].includes(page)) db.term = run.sprint.term;
  const plan = paretoPlan();
  const meta = { term: db.term, kind: "pareto", mode: "guided", version: 1 };
  if (key === "test") return begin(mix(plan.test), "Ôn 80/20 · Tự kiểm tra", 20, { ...meta, stage: "test" });
  if (key === "wrong") return begin(plan.missed, "Ôn 80/20 · Chữa câu cốt lõi sai", 0, { ...meta, stage: "mistakes" });
  if (key === "all") return begin(plan.questions, "Ôn 80/20 · Toàn bộ cốt lõi", 0, { ...meta, stage: "core" });
  const b = key === "next" ? plan.next : plan.blocks[Number(key)];
  if (!b) return pareto();
  const list = key === "next" ? [...b.missed, ...b.unseen] : b.questions;
  return begin(list, `Ôn 80/20 · ${b.title}`, 0, { ...meta, stage: "core", block: b.index });
}

function paretoHint(q, i, show) {
  if (run?.end && !review) return "";
  const b = paretoTopic(q.id, run?.sprint?.term ?? db.term);
  if (!b) return "";
  if (!show) return `<section class="pareto-cue"><small>Kỹ năng ${b.index + 1} · ${b.title}</small><p><b>Cách bắt đầu.</b> ${b.cue}</p><small>Tự giải trước; ví dụ và các bước đối chiếu xuất hiện sau khi trả lời.</small>${paretoLesson(q)}</section>`;
  return `<details class="sprint-hint pareto-hint" open><summary>Đối chiếu cách làm · ${b.title}</summary>
    <p>${b.rule}</p><p><b>Ví dụ mẫu.</b> ${b.example}</p><p><b>Lỗi dễ mắc.</b> ${b.trap}</p>
    <p><b>Áp dụng tiếp.</b> ${b.skill}</p>${paretoLesson(q)}</details>`;
}

function paretoSummary() {
  const term = run.sprint.term;
  const plan = paretoPlan(term);
  const weak = new Map();
  run.ids.forEach((id, i) => {
    const q = byId.get(id);
    if (!q || run.answers[i] === q.a) return;
    const b = paretoTopic(id, term);
    if (b) weak.set(b.index, b);
  });
  return `<div class="sprint-recap pareto-recap"><p>${run.end ? "Đề kiểm tra dùng 15 câu riêng; kết quả phản ánh lượt làm này, không dự báo điểm thi thật." : "Tiến độ cốt lõi cập nhật theo lần trả lời gần nhất ở mọi chế độ."}</p>
    ${weak.size ? `<strong>Kỹ năng cần xem lại</strong><ul>${[...weak.values()].map(b => `<li><b>${b.title}.</b> ${b.skill} <button class="link" data-pareto="${b.index}">Luyện lại nhóm ${b.index + 1} ›</button></li>`).join("")}</ul><p>Dùng nút “Luyện câu sai và bỏ trống” phía trên để chữa đúng các câu trong lượt này, kể cả câu kiểm tra chưa trả lời.</p>` : `<p>Hãy đổi dữ kiện trong ví dụ và tự trình bày lại cách giải để kiểm tra mức hiểu.</p>`}
    <div class="actions">${plan.next ? `<button class="primary" data-pareto="next">${plan.next.missed.length ? "Chữa lỗi" : "Học tiếp"} · Kỹ năng ${plan.next.index + 1} ${icon("arrow")}</button>` : !run.end ? `<button class="primary" data-pareto="test">Tự kiểm tra 20 phút ${icon("clock")}</button>` : ""}
      <button class="link" data-go="pareto">Về Ôn 80/20 ${icon("arrow")}</button><button class="link" data-go="foundations">Kiến thức căn bản ›</button></div></div>`;
}
