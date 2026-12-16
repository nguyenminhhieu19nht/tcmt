const lessons=[
 {
  "id": "circuits-combinational",
  "title": "Mạch tổ hợp: từ điều kiện bằng lời đến các bit",
  "chapters": [
   5,
   6
  ],
  "basics": [
   "Bit là một giá trị chỉ nhận 0 hoặc 1. Trong bài mạch số, 0 và 1 thường chỉ hai mức tín hiệu; chúng không phải hai mức điện áp cố định cho mọi loại linh kiện.",
   "Cổng AND cho 1 khi mọi đầu vào đều là 1; viết A·B. Cổng OR cho 1 khi ít nhất một đầu vào là 1; viết A+B. Dấu + trong biểu thức logic là OR, nên 1+1=1 trong phép OR.",
   "Cổng NOT đảo 0 thành 1 và 1 thành 0; viết B′. Cổng XOR, viết B⊕C, cho 1 khi hai bit khác nhau. XNOR cho 1 khi hai bit giống nhau.",
   "Mạch tổ hợp tính đầu ra từ đầu vào hiện tại và không lưu trạng thái. Khi đầu vào đổi, phải chờ một khoảng trễ lan truyền để đầu ra ổn định; không nên hiểu rằng kết quả đổi tức thời.",
   "Mạch tuần tự có trạng thái được lưu, chẳng hạn bit Q trong flip-flop. Đầu ra có thể chỉ phụ thuộc trạng thái đang lưu, hoặc phụ thuộc thêm đầu vào hiện tại. Có bộ nhớ trạng thái mới là tiêu chí phân biệt chính.",
   "BCD 8421 dùng bốn bit có trọng số từ trái qua phải là 8, 4, 2, 1 để ghi một chữ số thập phân. Chỉ các mã 0000 đến 1001 hợp lệ cho một chữ số; sáu mã 1010 đến 1111 không dùng. Số 10 viết BCD là 0001 0000 vì có hai chữ số."
  ],
  "formulas": [
   {
    "expression": "Y=A·B′·C",
    "meaning": "Cho A đi qua khi B=0 và C=1. Khi điều kiện B′·C bằng 1 thì Y=A; ngoài điều kiện ấy Y=0."
   },
   {
    "expression": "Y=A+(B⊕C)",
    "meaning": "Nếu B=C thì XOR bằng 0 và Y=A. Nếu B khác C thì XOR bằng 1 và OR buộc Y=1."
   },
   {
    "expression": "Giá trị b3b2b1b0 = 8b3 + 4b2 + 2b1 + b0",
    "meaning": "Đây là phép cộng số học để đọc giá trị bốn bit. Một nhóm BCD 8421 chỉ hợp lệ khi giá trị này từ 0 đến 9."
   }
  ],
  "example": {
   "problem": "Một mạch cho A đi qua khi B=0, C=1; các lúc khác Y=0. Viết biểu thức và tính Y tại ABC=101, 111, 001.",
   "steps": [
    "Điều kiện B=0 được nhận biết bằng B′; điều kiện C=1 được nhận biết bằng C.",
    "Hai điều kiện phải cùng đúng nên tín hiệu cho phép là B′·C; ghép với A được Y=A·B′·C.",
    "Với 101: Y=1·1·1=1. Với 111: Y=1·0·1=0.",
    "Với 001: Y=0·1·1=0; được cho qua không có nghĩa là bắt buộc đầu ra bằng 1."
   ],
   "answer": "Y=A·B′·C; ba đầu ra lần lượt là 1, 0, 0."
  },
  "method": [
   "Ghi rõ đâu là dữ liệu cần truyền và đâu là điều kiện điều khiển.",
   "Đổi yêu cầu bằng 0 thành tín hiệu đảo, yêu cầu đồng thời thành AND, yêu cầu ít nhất một thành OR; dùng XOR cho hai bit khác nhau.",
   "Thử riêng trường hợp điều kiện đúng, điều kiện sai và dữ liệu bằng 0.",
   "Khi phân loại mạch, hỏi nó có phải nhớ kết quả trước đó không; tránh dùng sự có mặt của clock làm tiêu chí duy nhất."
  ],
  "traps": [
   "OR không phải phép cộng số học: 1 OR 1=1 nhưng 1 cộng 1 cho kết quả nhị phân 10.",
   "Mạch không có nhớ vẫn có trễ; trễ lan truyền không biến cổng logic thành phần tử lưu trạng thái.",
   "1010 là số nhị phân hợp lệ bằng 10 nhưng không phải mã hợp lệ của một chữ số BCD.",
   "Từ 'cho A đi qua' nghĩa là sao chép cả A=0 lẫn A=1, không phải luôn tạo 1."
  ]
 },
 {
  "id": "circuits-adders",
  "title": "Bộ cộng: tách bit tổng và bit nhớ",
  "chapters": [
   5
  ],
  "basics": [
   "Cộng nhị phân dùng hai chữ số 0, 1. Khi cộng được hai đơn vị thì viết 10₂: 0 ở cột đang cộng và 1 chuyển sang cột bên trái.",
   "Sum, ký hiệu S, là bit kết quả ở cột hiện tại. Carry-out, ký hiệu Cout, là bit nhớ chuyển sang cột tiếp theo; cặp kết quả được viết theo thứ tự Cout rồi S.",
   "Half Adder, bộ cộng bán phần, nhận đúng hai bit dữ liệu A và B. Nó tạo S và Cout, không có chân nhận bit nhớ từ cột trước.",
   "Full Adder, bộ cộng toàn phần, nhận ba bit A, B và Cin. Cin là bit nhớ đến từ cột thấp hơn; Cout là bit nhớ đi đến cột cao hơn. Cin là đầu vào hiện tại, không phải bộ nhớ nằm trong bộ cộng.",
   "Cả Half Adder và Full Adder là mạch tổ hợp: khi các đầu vào đã ổn định, đầu ra chỉ do những bit đầu vào đó quyết định, không cần đợi cạnh clock."
  ],
  "formulas": [
   {
    "expression": "Half Adder: S=A⊕B; Cout=A·B",
    "meaning": "S bằng 1 nếu hai bit khác nhau; Cout chỉ bằng 1 nếu cả hai bit là 1."
   },
   {
    "expression": "Full Adder: S=A⊕B⊕Cin",
    "meaning": "Bit tổng bằng 1 khi số bit 1 trong ba đầu vào là lẻ, tức một hoặc ba bit 1."
   },
   {
    "expression": "Full Adder: Cout=A·B + A·Cin + B·Cin",
    "meaning": "Các dấu + ở đây là OR. Có bit nhớ khi ít nhất hai trong ba đầu vào bằng 1."
   },
   {
    "expression": "A+B+Cin = 2×Cout+S",
    "meaning": "Hai vế dùng phép cộng số học. Với Half Adder bỏ Cin. Đẳng thức giúp kiểm tra kết quả bằng giá trị số, độc lập với cách ghép cổng."
   }
  ],
  "example": {
   "problem": "Full Adder nhận A=1, B=0, Cin=1. Tìm S và Cout.",
   "steps": [
    "Cộng ba giá trị đầu vào theo số học: 1+0+1=2.",
    "Đổi 2 sang nhị phân: 2=10₂, nên bit thấp S=0 và bit cao Cout=1.",
    "Kiểm bằng cổng: S=1⊕0⊕1=0; Cout=(1·0) OR (1·1) OR (0·1)=1.",
    "Đọc lại giá trị đầu ra: 2×1+0=2, đúng bằng tổng đầu vào."
   ],
   "answer": "S=0, Cout=1."
  },
  "method": [
   "Đếm số đầu vào dữ liệu: A, B là Half Adder; thêm Cin là Full Adder.",
   "Cộng các bit bằng số học để được giá trị từ 0 đến 2, hoặc từ 0 đến 3 nếu có Cin.",
   "Viết kết quả bằng hai bit Cout S và tách đúng vị trí.",
   "Kiểm lại bằng XOR cho S và điều kiện ít nhất hai bit 1 cho Cout."
  ],
  "traps": [
   "Tên Carry không có nghĩa bộ cộng tự lưu bit ấy qua thời gian; nó chỉ là tín hiệu mang sang cột kế tiếp.",
   "Đừng đọc cặp Sum=0, Carry=1 thành 01₂; thứ tự theo trọng số phải là Carry rồi Sum: 10₂.",
   "OR không tạo được Sum của Half Adder vì A=B=1 phải có S=0.",
   "Full Adder có ba đầu vào dữ liệu nhưng vẫn chỉ có hai đầu ra kết quả S và Cout."
  ]
 },
 {
  "id": "circuits-routing",
  "title": "MUX, DEMUX, decoder và encoder: lần theo đường tín hiệu",
  "chapters": [
   5
  ],
  "basics": [
   "MUX là bộ dồn kênh: nhiều đường dữ liệu đi vào, một đường dữ liệu đi ra. Các bit chọn chỉ định nguồn nào được nối đến đầu ra; MUX không cộng các nguồn.",
   "MUX 4:1 có bốn đầu vào D0, D1, D2, D3 và một đầu ra Y. Hai bit chọn S1S0 có bốn mã 00, 01, 10, 11 để chọn lần lượt D0, D1, D2, D3. Không tính đường chọn là đường dữ liệu.",
   "DEMUX là bộ phân kênh: một đường dữ liệu đi vào và nhiều đường dữ liệu đi ra. Các bit chọn chỉ định đích nhận dữ liệu. Trong mô hình đầu ra tích cực mức 1, các đầu ra không được chọn bằng 0.",
   "Decoder là bộ giải mã: một mã nhị phân đầu vào chọn đường đầu ra tương ứng. Decoder đầy đủ n-to-2ⁿ có n bit mã vào và 2ⁿ đường ra; khi được cho phép hoạt động, chỉ một đường được kích hoạt cho mỗi mã. Kích hoạt có thể là mức 1 hoặc mức 0 tùy linh kiện.",
   "Encoder nhị phân thông thường làm chiều ngược lại: với đúng một đường vào được kích hoạt, đầu ra là mã chỉ số của đường đó. Encoder 8:3 biến lựa chọn một trong tám đường thành ba bit. Nếu nhiều đầu vào cùng bật thì cần quy tắc ưu tiên hoặc phải coi dữ liệu không hợp lệ.",
   "Ví dụ encoder 8:3 quy ước đánh số D0 đến D7: chỉ D5 bật thì mã ra là 101. Decoder 3:8 nhận 101 thì chọn Y5. Đây là mã của đường dây, không phải phép cộng hay sao chép nguyên một nguồn dữ liệu."
  ],
  "formulas": [
   {
    "expression": "k bit chọn phân biệt 2ᵏ nguồn hoặc đích",
    "meaning": "Mỗi bit có hai khả năng. Hai bit cho 2×2=4 mã; ba bit cho 8 mã. MUX đủ 2ᵏ nguồn cần k bit chọn."
   },
   {
    "expression": "MUX 4:1: Y=S1′·S0′·D0 + S1′·S0·D1 + S1·S0′·D2 + S1·S0·D3",
    "meaning": "Dấu + là OR. Mỗi mã chọn làm đúng một tích điều khiển bằng 1, nên chỉ dữ liệu của nguồn đó đi ra."
   },
   {
    "expression": "DEMUX 1:4: Y0=D·S1′·S0′; Y1=D·S1′·S0; Y2=D·S1·S0′; Y3=D·S1·S0",
    "meaning": "Mô hình đầu ra tích cực mức 1: dữ liệu D đến đúng đích được chọn; ba đích còn lại bằng 0."
   },
   {
    "expression": "Decoder 2:4: Y0=A′·B′; Y1=A′·B; Y2=A·B′; Y3=A·B",
    "meaning": "Giả sử decoder được cho phép, đầu ra tích cực mức 1, A là bit cao. Mã AB=10 kích hoạt Y2."
   }
  ],
  "example": {
   "problem": "MUX 4:1 có D0=0, D1=1, D2=0, D3=1 và S1S0=10. Tìm Y. Nếu dùng cùng mã chọn cho DEMUX 1:4 có D=1 thì đầu ra nào nhận 1?",
   "steps": [
    "Đọc mã chọn 10₂=2, nên MUX chọn đầu vào D2.",
    "D2=0 nên Y=0; không cộng bốn đầu vào lại.",
    "DEMUX dùng mã 10 để chọn đích Y2, nên Y2=D=1.",
    "Với DEMUX đầu ra tích cực mức 1, Y0=Y1=Y3=0."
   ],
   "answer": "MUX cho Y=0; DEMUX cho Y2=1 và ba đầu ra khác bằng 0."
  },
  "method": [
   "Vẽ số đường dữ liệu vào và ra: nhiều về một là MUX; một đến nhiều là DEMUX.",
   "Nếu đề nói mã chọn một dây thì xét decoder; nếu một dây bật được đổi thành mã thì xét encoder.",
   "Liệt kê mã chọn từ toàn 0 đến toàn 1 để đếm số đường, thay vì cộng số bit chọn với số đường dữ liệu.",
   "Nêu quy ước đánh số dây, mức kích hoạt và điều kiện cho phép trước khi tính một đầu ra cụ thể."
  ],
  "traps": [
   "Chữ 4:1 của MUX đếm đường dữ liệu, không tính hai đường chọn hay chân cho phép riêng nếu linh kiện có chân ấy.",
   "Decoder nhận mã; DEMUX còn có dữ liệu cần chuyển. Khi D=0, DEMUX tích cực mức 1 cho tất cả đầu ra bằng 0 dù vẫn có một đích được chọn.",
   "Encoder thường không tự giải quyết nhiều đầu vào cùng bật; encoder ưu tiên là một loại có thêm quy tắc chọn.",
   "2ⁿ nghĩa là 2 nhân với chính nó n lần, không phải 2×n; với n=3 thì 2³=8."
  ]
 },
 {
  "id": "circuits-flipflops",
  "title": "Flip-flop và trạng thái: giữ, nạp, đặt, xóa, đảo",
  "chapters": [
   6
  ],
  "basics": [
   "Trạng thái là thông tin mạch đang nhớ. Một flip-flop lưu một bit với hai trạng thái ổn định Q=0 và Q=1. Q là bit đang lưu; Q⁺ là bit sau lần cập nhật tiếp theo.",
   "Clock là tín hiệu thời gian lặp giữa mức 0 và 1. Cạnh lên là lần đổi 0 sang 1; cạnh xuống là lần đổi 1 sang 0. Flip-flop kích cạnh chỉ lấy mẫu tại loại cạnh được thiết kế, không lấy mẫu liên tục trong suốt mức cao.",
   "D flip-flop nạp giá trị D ở cạnh clock kích hoạt: D=0 thì lưu 0, D=1 thì lưu 1. Giữa hai cạnh kích hoạt, nó giữ bit đã nạp dù D có thể thay đổi.",
   "JK flip-flop có hai đầu vào J, K: 00 giữ Q, 01 xóa về 0, 10 đặt lên 1, 11 đảo Q. Đảo nghĩa là từ 0 sang 1 hoặc từ 1 sang 0, không phải luôn đặt lên 1.",
   "T flip-flop có đầu vào T điều khiển việc đảo: T=0 giữ Q, T=1 đảo Q tại cạnh kích hoạt. T là lệnh điều khiển, không phải bit dữ liệu được chép như D.",
   "Các quy tắc D, JK, T ở đây giả sử đầu vào đáp ứng setup/hold và không có tín hiệu đặt/xóa bất đồng bộ đang tác động. Chân bất đồng bộ, nếu có và được kích hoạt, có thể đổi Q ngoài cạnh clock.",
   "Trong mạch tuần tự kiểu Moore, đầu ra chỉ do trạng thái lưu quyết định. Kiểu Mealy cho đầu ra phụ thuộc thêm đầu vào hiện tại. Cả hai đều có trạng thái; không cần mọi đầu ra đều phụ thuộc trực tiếp vào đầu vào."
  ],
  "formulas": [
   {
    "expression": "D flip-flop: Q⁺=D",
    "meaning": "Tại cạnh kích hoạt, bit kế tiếp bằng dữ liệu D đã ổn định quanh cạnh."
   },
   {
    "expression": "JK flip-flop: Q⁺=J·Q′ + K′·Q",
    "meaning": "Dấu + là OR. Thay J,K bằng 00,01,10,11 thu được lần lượt giữ, xóa, đặt, đảo."
   },
   {
    "expression": "T flip-flop: Q⁺=Q⊕T",
    "meaning": "XOR với 0 giữ bit; XOR với 1 đảo bit."
   },
   {
    "expression": "n flip-flop lưu n bit và biểu diễn tối đa 2ⁿ mẫu trạng thái",
    "meaning": "Mỗi phần tử lưu một bit, còn số cách kết hợp các bit là lũy thừa của 2. Không nhầm số bit với số trạng thái."
   }
  ],
  "example": {
   "problem": "Một JK flip-flop bắt đầu Q=0. Ba cạnh kích hoạt liên tiếp có JK lần lượt là 11, 00, 01. Tìm Q sau từng cạnh.",
   "steps": [
    "Cạnh thứ nhất: JK=11 là đảo, nên Q từ 0 thành 1.",
    "Cạnh thứ hai: JK=00 là giữ, nên Q vẫn bằng 1.",
    "Cạnh thứ ba: JK=01 là xóa, nên Q thành 0.",
    "Kiểm bằng công thức ở cạnh cuối: J=0, K=1, Q cũ=1 cho Q⁺=0·0+0·1=0."
   ],
   "answer": "Q sau ba cạnh lần lượt là 1, 1, 0."
  },
  "method": [
   "Ghi Q ban đầu và nhận diện loại phần tử D, JK hay T từ các chân điều khiển.",
   "Tại mỗi cạnh kích hoạt, dùng đầu vào và Q trước cạnh để tính Q⁺.",
   "Dùng Q⁺ vừa tính làm Q cũ cho cạnh kế tiếp; không cập nhật hai lần trong một cạnh.",
   "Nếu chưa biết Q ban đầu, kết luận chế độ giữ hoặc đảo thay vì tự đoán giá trị cuối là 0 hay 1."
  ],
  "traps": [
   "JK=11 là chế độ đảo hợp lệ của JK; không áp dụng máy móc trường hợp cấm của SR latch cho JK.",
   "Một flip-flop có hai đầu ra Q và Q đảo vẫn chỉ lưu một bit vì hai đầu ra không độc lập.",
   "T=0 không đồng nghĩa Q=0; nếu Q đang là 1 thì nó giữ 1.",
   "Chân clock điều khiển thời điểm nạp, không phải nguồn cấp điện cho mạch."
  ]
 },
 {
  "id": "circuits-timing",
  "title": "Thời gian: cạnh clock, setup và hold",
  "chapters": [
   6
  ],
  "basics": [
   "Mạch tuần tự đồng bộ dùng clock chung làm mốc cập nhật trạng thái. Cùng nhận một cạnh không có nghĩa mọi đầu ra đổi chính xác cùng một thời điểm: mỗi phần tử có độ trễ thực tế.",
   "Chu kỳ clock T là khoảng từ một cạnh lên tới cạnh lên kế tiếp, hoặc từ một cạnh xuống tới cạnh xuống kế tiếp. Độ rộng mức cao chỉ là phần thời gian clock nằm ở 1 trong một chu kỳ.",
   "Setup time là thời gian tối thiểu dữ liệu phải ổn định trước cạnh lấy mẫu. Nếu cạnh ở 20 ns và setup là 3 ns thì dữ liệu phải ổn định muộn nhất từ 17 ns.",
   "Hold time là thời gian tối thiểu dữ liệu phải tiếp tục ổn định sau cạnh lấy mẫu. Nếu cạnh ở 20 ns và hold là 2 ns thì dữ liệu phải giữ qua 22 ns.",
   "Trễ clock-to-Q là thời gian từ cạnh clock đến khi đầu ra Q cập nhật theo đặc tính linh kiện. Nó khác setup và hold, vốn ràng buộc dữ liệu ở đầu vào.",
   "Vi phạm setup hoặc hold có thể làm kết quả lấy mẫu không tin cậy, kể cả rơi vào trạng thái siêu ổn định một thời gian. Khi đó không thể khẳng định luôn nhận bit cũ hay luôn nhận bit mới."
  ],
  "formulas": [
   {
    "expression": "Cửa sổ giữ dữ liệu: từ t_cạnh−t_setup đến t_cạnh+t_hold",
    "meaning": "Dữ liệu phải không đổi trong cả khoảng quanh cạnh. Các ví dụ dùng setup và hold dương để thấy rõ phần trước và phần sau."
   },
   {
    "expression": "f=1/T",
    "meaning": "T tính bằng giây thì tần số f tính bằng hertz. Ví dụ T=10 ns=10⁻⁸ s cho f=100 MHz."
   },
   {
    "expression": "T ≥ t_clock-to-Q,max + t_logic,max + t_setup",
    "meaning": "Điều kiện setup đơn giản cho đường truyền giữa hai flip-flop dùng cùng clock, bỏ qua lệch clock và độ bất định. Cần đủ thời gian cho Q phát dữ liệu, logic tính và đầu nhận chuẩn bị lấy mẫu."
   },
   {
    "expression": "t_clock-to-Q,min + t_logic,min ≥ t_hold",
    "meaning": "Điều kiện hold đơn giản khi bỏ qua lệch clock. Dữ liệu mới không được đến đầu nhận quá sớm; chỉ tăng chu kỳ clock không tự sửa được lỗi hold."
   }
  ],
  "example": {
   "problem": "D flip-flop có cạnh lên tại 20 ns, setup=3 ns, hold=2 ns. D=1 ổn định từ 16 ns đến 23 ns. Có đáp ứng hai điều kiện không?",
   "steps": [
    "Tính mốc trước cạnh: 20−3=17 ns.",
    "Tính mốc sau cạnh: 20+2=22 ns.",
    "Khoảng D ổn định 16–23 ns bao trùm toàn bộ khoảng yêu cầu 17–22 ns.",
    "Dữ liệu được lấy mẫu là 1; Q cập nhật thành 1 sau trễ clock-to-Q, giả sử không có điều khiển bất đồng bộ tác động."
   ],
   "answer": "Đáp ứng cả setup lẫn hold; giá trị được nạp là 1."
  },
  "method": [
   "Đánh dấu đúng loại cạnh kích hoạt trên trục thời gian.",
   "Lùi t_setup về bên trái và tiến t_hold về bên phải để vẽ cửa sổ cần giữ dữ liệu.",
   "Kiểm tra mọi lần đổi của D có nằm trong cửa sổ ấy không.",
   "Phân biệt điều kiện ở D với độ trễ quan sát tại Q; không kết luận Q đổi ngay ở đúng cạnh."
  ],
  "traps": [
   "Setup ở trước cạnh; hold ở sau cạnh. Đảo hai phía sẽ giải sai dù tính cộng trừ đúng.",
   "Hold không phải độ rộng mức cao của clock và cũng không phải thời gian tắt nguồn.",
   "Cạnh lên 0→1 là một mốc; mức cao kéo dài không phải vô số lần lấy mẫu của flip-flop kích cạnh.",
   "Mạch đồng bộ vẫn có độ trễ và có thể có đầu ra tổ hợp đổi giữa các cạnh; clock chủ yếu điều phối việc cập nhật trạng thái."
  ]
 },
 {
  "id": "circuits-registers-counters",
  "title": "Thanh ghi dịch và bộ đếm: theo dõi từng nhịp",
  "chapters": [
   6
  ],
  "basics": [
   "Thanh ghi n bit thường ghép n flip-flop để giữ một nhóm n bit. Ví dụ thanh ghi bốn bit giữ 1101; nó có thể truyền nhóm bit này sang phần khác của hệ thống khi có điều khiển thích hợp.",
   "Thanh ghi dịch phải nhận một bit mới ở bên trái, đẩy mỗi bit cũ sang ô bên phải và bỏ bit ngoài cùng bên phải. Với ba bit q2q1q0 và bit mới x, trạng thái kế là xq2q1. Mỗi cạnh kích hoạt thực hiện đúng một lần dịch.",
   "Bộ đếm là mạch nhớ số lần xảy ra xung hoặc sự kiện bằng cách chuyển qua một dãy trạng thái. Bộ đếm lên nhị phân thường đi 0,1,2,...; bộ đếm xuống đi theo chiều ngược lại.",
   "Modulo M nghĩa là chu trình có M trạng thái. Bộ đếm lên modulo 8 từ 7 quay về 0; bộ đếm xuống modulo 10 từ 0 quay về 9. Số M là số trạng thái, không phải giá trị lớn nhất nếu đếm từ 0.",
   "n bit biểu diễn được 2ⁿ trạng thái. Muốn mã nhị phân thông thường cho M trạng thái thì chọn số bit nhỏ nhất có 2ⁿ≥M. Nếu M không là lũy thừa của 2, các mã dư cần được xử lý trong thiết kế để bộ đếm hoạt động đúng.",
   "Bộ đếm đồng bộ đưa cùng clock đến mọi flip-flop và dùng logic điều khiển bit nào cần đổi. Bộ đếm ripple chỉ nhận clock ngoài tại tầng đầu; đầu ra một tầng kích clock tầng sau nên các thay đổi lan qua từng tầng.",
   "Trong bộ đếm ripple, đầu ra có thể tạm đi qua mã trung gian trong lúc các tầng chưa cập nhật hết. Chỉ đọc kết quả sau khi mạch ổn định; không mặc định mọi bit đổi cùng lúc."
  ],
  "formulas": [
   {
    "expression": "Số trạng thái khả dụng = 2ⁿ; số trạng thái dư = 2ⁿ−M",
    "meaning": "n là số flip-flop mã hóa nhị phân, M là số trạng thái thật sự dùng. Ví dụ M=5 cần n=3 và dư 8−5=3 mã."
   },
   {
    "expression": "Đếm lên: q⁺=(q+1) mod M; đếm xuống: q⁺=(q−1) mod M",
    "meaning": "Lấy phần dư không âm từ 0 đến M−1. Với M=10, q=0 đếm xuống cho q⁺=9."
   },
   {
    "expression": "Dịch phải n bit: q⁺=x×2ⁿ⁻¹ + ⌊q/2⌋",
    "meaning": "q là giá trị không dấu đang lưu, x là bit mới. Chia nguyên cho 2 đẩy bit cũ sang phải; x chiếm vị trí trái nhất."
   },
   {
    "expression": "Đếm lên nhị phân đồng bộ bằng T: T0=1, T1=Q0, T2=Q1·Q0",
    "meaning": "Ví dụ ba bit: bit thấp đảo mỗi cạnh; bit thứ hai đảo khi bit thấp cũ là 1; bit thứ ba đảo khi hai bit thấp cũ đều là 1. Mọi T được xét từ trạng thái trước cùng cạnh."
   }
  ],
  "example": {
   "problem": "Thanh ghi ba bit ban đầu 000, dịch phải với các bit mới lần lượt 1,1,0,0,1. Tìm trạng thái cuối.",
   "steps": [
    "Nhịp 1 nhận 1: 000→100. Nhịp 2 nhận 1: 100→110.",
    "Nhịp 3 nhận 0: 110→011; bit 0 cũ bên phải bị bỏ.",
    "Nhịp 4 nhận 0: 011→001. Nhịp 5 nhận 1: 001→100.",
    "Kiểm riêng bằng ba bit mới nhất: bit nhịp 5, 4, 3 lần lượt là 1,0,0, nên trạng thái cuối phải là 100."
   ],
   "answer": "100."
  },
  "method": [
   "Ghi số bit cố định, chiều dịch hoặc chiều đếm và trạng thái ban đầu.",
   "Với thanh ghi dịch, ghi một trạng thái cho mỗi bit vào; đặt bit mới đúng bên được mô tả và bỏ bit ra ngoài.",
   "Với bộ đếm, đổi mã hiện tại thành số, cộng hoặc trừ 1 rồi quay vòng theo đúng modulo của đề.",
   "Khi tìm số flip-flop tối thiểu, thử các sức chứa 2,4,8,16,... đến khi đủ; lấy sức chứa trừ số trạng thái dùng để tìm phần dư.",
   "Kiểm kết quả bằng cách khác: dùng thứ tự các bit mới nhất cho bài dịch và liệt kê mã đầu/cuối chu trình cho bài đếm."
  ],
  "traps": [
   "Đếm 0 đến 9 có 10 trạng thái, cần bốn bit vì ba bit chỉ chứa được tám trạng thái.",
   "Đếm xuống modulo 10 từ 0000 phải về 1001; 1111 là kết quả quay vòng của modulo 16.",
   "Dịch phải không có nghĩa bit mới đi vào bên phải: trong các bài này bit mới đi vào bên trái.",
   "Sau n lần dịch, mọi bit ban đầu của thanh ghi n bit đã rời đi; mẫu cuối có thể tình cờ bằng mẫu đầu.",
   "Không dùng số bit của mã one-hot cho câu hỏi mã nhị phân thông thường: một trạng thái một bit là cách mã hóa khác."
  ]
 },
 {
  "id": "logic-notation-truth",
  "title": "Đọc ký hiệu Boole và tự lập bảng chân trị",
  "chapters": [
   2,
   3
  ],
  "basics": [
   "Biến Boole như A là một ô chỉ chứa 0 hoặc 1. Trong bài logic, 0 là sai/tắt, 1 là đúng/bật; không có giá trị 2.",
   "A·B hoặc AB là AND: cần cả A và B bằng 1. A+B là OR: chỉ cần ít nhất một bên bằng 1, kể cả khi cả hai cùng bằng 1.",
   "A′ là NOT A: đổi 0 thành 1 và đổi 1 thành 0. Dấu đảo sau ngoặc áp dụng cho toàn bộ biểu thức trong ngoặc.",
   "A⊕B là XOR hai đầu vào: bằng 1 khi hai bit khác nhau. XNOR là đảo XOR, bằng 1 khi hai bit giống nhau.",
   "Bảng chân trị liệt kê mọi cách chọn đầu vào. Hai biến có các hàng 00,01,10,11; ba biến có 000 đến 111. Hai biểu thức tương đương phải cho cùng kết quả ở tất cả các hàng.",
   "Tính trong ngoặc trước; sau đó NOT, AND, rồi OR. Kết quả của một hàm Boole là một bit, còn 10 là chuỗi hai bit."
  ],
  "formulas": [
   {
    "expression": "AND: 00→0, 01→0, 10→0, 11→1",
    "meaning": "Một đầu vào 0 đủ làm cả tích AND bằng 0."
   },
   {
    "expression": "OR: 00→0, 01→1, 10→1, 11→1",
    "meaning": "Chỉ hàng không có bit 1 nào mới cho OR bằng 0; 1+1=1 trong Boole."
   },
   {
    "expression": "XOR: 00→0, 01→1, 10→1, 11→0",
    "meaning": "So sánh hai bit xem chúng khác nhau hay không."
   },
   {
    "expression": "n biến → 2ⁿ hàng",
    "meaning": "Mỗi biến có hai lựa chọn độc lập, nên nhân 2 với chính nó n lần."
   }
  ],
  "example": {
   "problem": "Tính Y=(A+B)·C khi A=1, B=0, C=1.",
   "steps": [
    "Thay vào ngoặc: A+B=1 OR 0=1.",
    "Lấy kết quả trong ngoặc AND với C: Y=1·1=1.",
    "Kiểm tra bằng phân phối: AC+BC=1·1+0·1=1+0=1."
   ],
   "answer": "Y=1."
  },
  "method": [
   "Gạch dưới các ký hiệu +, ·, ′, ⊕ và đọc chúng bằng lời.",
   "Ghi riêng từng giá trị đầu vào, rồi tính mỗi ngoặc hoặc mỗi cổng thành một kết quả trung gian.",
   "Nếu đề yêu cầu đẳng thức với mọi A, thử cả 0 lẫn 1; với hai biến, kiểm tra đủ bốn hàng.",
   "So kết quả với nội dung phương án, không chỉ nhớ vị trí đáp án."
  ],
  "traps": [
   "Không cộng số học để biến 1+1 thành 2.",
   "Không nhầm OR với XOR: ở 11, OR=1 nhưng XOR=0.",
   "Không nối A=1 và B=0 thành đáp án 10 khi đề hỏi một bit đầu ra.",
   "Một hàng khớp chỉ kiểm tra được hàng đó, chưa chứng minh hai hàm bằng nhau."
  ]
 },
 {
  "id": "logic-laws",
  "title": "Các luật Boole: giữ nguyên, ép hằng và hấp thụ",
  "chapters": [
   2
  ],
  "basics": [
   "Rút gọn là viết hàm ngắn hơn nhưng giữ kết quả với mọi đầu vào. Tên luật mô tả kiểu thay đổi, không phải một phép tính mới.",
   "Phần tử đơn vị giữ nguyên biến: OR với 0 hoặc AND với 1. Phần tử thống trị ép kết quả: OR với 1 hoặc AND với 0.",
   "Lũy đẳng nghĩa là lặp cùng một tín hiệu cũng không thay đổi nó. Phần bù là cặp A và A′, luôn trái nhau.",
   "Giao hoán đổi thứ tự A,B; kết hợp đổi ngoặc khi cùng phép toán; phân phối đưa phép toán ngoài ngoặc vào từng nhánh.",
   "Hấp thụ bỏ điều kiện thừa: khi A đã đủ bật đầu ra, nhánh AB không bổ sung trường hợp bật nào."
  ],
  "formulas": [
   {
    "expression": "A+0=A; A·1=A",
    "meaning": "Hai dạng phần tử đơn vị."
   },
   {
    "expression": "A+1=1; A·0=0",
    "meaning": "Hai dạng thống trị."
   },
   {
    "expression": "A+A=A; A·A=A",
    "meaning": "Hai dạng lũy đẳng."
   },
   {
    "expression": "A+A′=1; A·A′=0; (A′)′=A",
    "meaning": "Phần bù và phủ định kép."
   },
   {
    "expression": "A+B=B+A; A(BC)=(AB)C",
    "meaning": "Ví dụ giao hoán và kết hợp."
   },
   {
    "expression": "A(B+C)=AB+AC; A+BC=(A+B)(A+C)",
    "meaning": "Trong Boole, AND phân phối qua OR và OR cũng phân phối qua AND."
   },
   {
    "expression": "A+AB=A; A(A+B)=A",
    "meaning": "Hai dạng hấp thụ."
   }
  ],
  "example": {
   "problem": "Rút gọn F=A+AB và kiểm tra kết quả.",
   "steps": [
    "Viết A=A·1 để đặt nhân tử chung: F=A·1+A·B.",
    "Đưa A ra ngoài: F=A(1+B).",
    "Vì 1+B=1 nên F=A·1=A.",
    "Theo thứ tự AB=00,01,10,11, biểu thức ban đầu cho 0,0,1,1; cột A cũng là 0,0,1,1."
   ],
   "answer": "F=A; nhánh AB đã nằm trong các trường hợp A=1."
  },
  "method": [
   "Nhận diện hằng 0,1 hoặc cặp A,A′ để xử lý trước.",
   "Tìm tín hiệu lặp, nhân tử chung và nhánh đã được nhánh khác bao hàm.",
   "Ghi mỗi lần biến đổi cùng một đẳng thức cụ thể, ví dụ 1+B=1.",
   "Kiểm lại bằng bảng chân trị hoặc tìm hàng có thể phân biệt kết quả với phương án nhiễu."
  ],
  "traps": [
   "A+AB=A+B là sai: A=0,B=1 phân biệt ngay hai vế.",
   "A(A+B) không bằng AB: A=1,B=0 vẫn cho kết quả 1.",
   "Đừng gọi mọi phép đổi ngoặc là giao hoán; giao hoán phải đổi vị trí toán hạng.",
   "Luật OR phân phối qua AND là đúng dù số học thông thường không có cùng dạng đó."
  ]
 },
 {
  "id": "logic-demorgan",
  "title": "De Morgan: đưa dấu đảo vào đúng phạm vi",
  "chapters": [
   2,
   3
  ],
  "basics": [
   "Dấu ′ sau một ngoặc đảo kết quả của cả ngoặc. (AB)′ khác A′B′ vì một bên đảo đầu ra, bên kia đảo riêng hai đầu vào rồi AND.",
   "De Morgan chuyển một dấu đảo bao ngoài thành các dấu đảo ở từng phần, đồng thời đổi AND thành OR hoặc OR thành AND.",
   "Phủ định kép làm mất hai dấu đảo liên tiếp trên cùng một biểu thức. Không được tự xóa một dấu đảo đơn.",
   "NAND là AND rồi NOT, còn NOR là OR rồi NOT. Có thể đọc công thức De Morgan bằng trạng thái bật/tắt thay vì học thuộc số thứ tự định luật."
  ],
  "formulas": [
   {
    "expression": "(A·B)′=A′+B′",
    "meaning": "Không phải cả hai cùng bật nghĩa là có ít nhất một bên tắt."
   },
   {
    "expression": "(A+B)′=A′·B′",
    "meaning": "Không bên nào bật nghĩa là cả hai đều tắt."
   },
   {
    "expression": "(X′)′=X",
    "meaning": "Đảo hai lần trả lại X, kể cả khi X là cả một biểu thức."
   }
  ],
  "example": {
   "problem": "Rút gọn Y=(A+B′)′.",
   "steps": [
    "Dấu đảo bao ngoài một tổng OR, nên đổi OR thành AND.",
    "Đảo từng phần: Y=A′·(B′)′.",
    "B có hai dấu đảo liên tiếp nên Y=A′B.",
    "AB=00,01,10,11 cho Y=0,1,0,0 ở cả công thức ban đầu lẫn A′B."
   ],
   "answer": "Y=A′B."
  },
  "method": [
   "Khoanh đúng ngoặc chịu dấu phủ định ngoài cùng.",
   "Đổi phép toán nối các phần trong ngoặc: · sang + hoặc + sang ·.",
   "Đảo từng phần, giữ nguyên ngoặc con cần thiết, rồi bỏ các phủ định kép.",
   "Kiểm tra đủ bốn hàng khi chỉ có A,B, đặc biệt hai hàng 01 và 10."
  ],
  "traps": [
   "(AB)′ không phải A′B′: ở 01, vế đầu bằng 1 còn A′B′ bằng 0.",
   "(A+B)′ không phải A′+B′: ở 01, vế đầu bằng 0 còn tổng các phần bù bằng 1.",
   "Đổi AND/OR mà quên đảo từng biến vẫn sai.",
   "Tên 'thứ nhất/thứ hai' có thể đổi giữa tài liệu; nhận dạng theo công thức và phạm vi dấu đảo."
  ]
 },
 {
  "id": "logic-gates",
  "title": "Tính mạch từng cổng và hiểu cổng vạn năng",
  "chapters": [
   3
  ],
  "basics": [
   "Cổng logic nhận bit vào và tạo bit ra theo một quy tắc cố định. AND cần mọi đầu vào 1; OR chỉ cần một đầu vào 1; NOT đảo một đầu vào.",
   "NAND đảo đầu ra AND, NOR đảo đầu ra OR, XNOR đảo đầu ra XOR. Luôn tính phép gốc trước rồi mới đảo.",
   "Mạch ghép dùng đầu ra một cổng làm đầu vào cổng sau. Đặt tên X cho dây trung gian giúp tránh bỏ sót tầng NOT.",
   "Cổng vạn năng là một loại cổng mà chỉ cần nhiều bản sao của loại đó đã ghép được mọi hàm Boole. NAND tự nó đủ; NOR tự nó cũng đủ.",
   "Chứng minh vạn năng bằng cách dựng NOT, AND, OR, vì mọi hàm có thể viết thành OR của các tích biến hoặc biến đảo."
  ],
  "formulas": [
   {
    "expression": "NAND(A,B)=(AB)′; NOR(A,B)=(A+B)′",
    "meaning": "NAND chỉ tắt ở 11; NOR chỉ bật ở 00."
   },
   {
    "expression": "XNOR(A,B)=(A⊕B)′=AB+A′B′",
    "meaning": "Hai đầu vào giống nhau thì đầu ra bằng 1."
   },
   {
    "expression": "A′=NAND(A,A); AB=NAND(NAND(A,B),NAND(A,B))",
    "meaning": "Nối chung hai ngõ vào để tạo NOT; đảo thêm một lần để tạo AND."
   },
   {
    "expression": "A+B=NAND(NAND(A,A),NAND(B,B))",
    "meaning": "OR được dựng chỉ bằng NAND nhờ De Morgan."
   },
   {
    "expression": "A′=NOR(A,A); A+B=NOR(NOR(A,B),NOR(A,B)); AB=NOR(NOR(A,A),NOR(B,B))",
    "meaning": "Ba phép cơ bản cũng dựng được chỉ bằng NOR."
   }
  ],
  "example": {
   "problem": "Một AND nhận A=1,B=0, sau đó đi qua NOT. Đầu ra cuối bằng gì?",
   "steps": [
    "Đặt X=AB là dây sau AND.",
    "Tính X=1·0=0.",
    "NOT nhận X nên Y=X′=0′=1.",
    "Kiểm tra bằng NAND: cặp 10 không phải 11 nên NAND bằng 1."
   ],
   "answer": "Y=1."
  },
  "method": [
   "Viết tên phép toán bên cạnh từng cổng, kể cả cổng đảo.",
   "Tính theo chiều truyền tín hiệu và ghi giá trị của từng dây trung gian.",
   "Với câu nhận diện cổng, lập dãy đầu ra theo 00,01,10,11 để so.",
   "Với câu vạn năng, thử dựng đủ NOT, AND, OR bằng riêng từng loại cổng."
  ],
  "traps": [
   "Dừng ở kết quả AND sẽ trả sai cho mạch AND rồi NOT.",
   "XOR khác XNOR ở tất cả bốn hàng.",
   "NAND và NOR là hai loại đều vạn năng, không bắt buộc phối hợp cả hai.",
   "Nối hai đầu vào AND với nhau chỉ cho A, không tạo được A′."
  ]
 },
 {
  "id": "logic-kmap-groups",
  "title": "K-map: đếm ô, thứ tự Gray và nhóm hợp lệ",
  "chapters": [
   4
  ],
  "basics": [
   "K-map là bảng chân trị được sắp lại để nhìn thấy các tổ hợp chỉ khác một bit. Mỗi ô ứng với đúng một tổ hợp đầu vào, không phải một biến.",
   "Nhãn hai bit đi theo thứ tự Gray 00,01,11,10. Mỗi bước, kể cả từ cuối về đầu, chỉ đổi một bit. Vì vậy mép trái nối với mép phải và mép trên nối với mép dưới.",
   "Để tạo dạng tổng các tích, nhóm các ô 1 thành hình chữ nhật có 1,2,4,8,... ô. Mỗi chiều hình chữ nhật cũng phải là lũy thừa của 2; có thể nối qua mép.",
   "Chỉ kề nhau chưa đủ để thành một nhóm: bốn ô hình chữ L không phải hình chữ nhật hợp lệ. Không nhóm ô 0 vào nhóm 1; nếu đề có ô tùy chọn X, có thể dùng X khi giúp rút gọn.",
   "Trong nhóm hợp lệ, giữ biến không đổi và bỏ biến đổi qua đủ cả hai giá trị. Giá trị cố định 1 viết biến thường, cố định 0 viết biến đảo.",
   "Nhóm lớn khử nhiều biến hơn. Cho phép chồng lấp để tạo nhóm lớn; cần phủ hết ô 1, rồi chọn các nhóm cần thiết, tránh giữ nhóm thừa."
  ],
  "formulas": [
   {
    "expression": "Số ô = 2ⁿ",
    "meaning": "n biến có 2 nhân với chính nó n lần tổ hợp."
   },
   {
    "expression": "Nhóm 2ᵏ ô hợp lệ → khử k biến → còn n−k biến",
    "meaning": "Hai ô khử một biến; bốn ô khử hai biến; tám ô khử ba biến."
   },
   {
    "expression": "XB′+XB=X(B′+B)=X",
    "meaning": "Lý do ghép hai ô chỉ khác B thì bỏ được B."
   }
  ],
  "example": {
   "problem": "K-map bốn biến có mọi ô A=0 bằng 1 và mọi ô A=1 bằng 0. Hãy rút gọn.",
   "steps": [
    "A=0 cố định, còn B,C,D có 2·2·2=8 tổ hợp.",
    "Tám ô này tạo thành nhóm hợp lệ; nếu dùng hàng AB=00,01,11,10 thì đó là hai hàng 00 và 01.",
    "B,C,D thay đổi đủ mọi giá trị nên bỏ cả ba.",
    "A luôn 0 nên hạng còn lại là A′; ngoài nhóm A=1 thì A′=0."
   ],
   "answer": "F=A′; nhóm 8 ô khử 3 biến."
  },
  "method": [
   "Ghi đúng thứ tự biến, rồi đặt hàng/cột theo Gray 00,01,11,10.",
   "Điền đúng ô 1 và tìm hình chữ nhật lớn, kiểm tra cả các mép đối diện.",
   "Đảm bảo nhóm có kích thước lũy thừa 2 và không ăn sang ô 0.",
   "Đọc mỗi nhóm thành tích các biến cố định; OR các tích và loại nhóm dư nếu không làm mất ô 1.",
   "So hàm rút gọn với toàn bộ ô 1 và ô 0 ban đầu."
  ],
  "traps": [
   "Đường chéo thường đổi hai bit nên không kề.",
   "Dãy nhị phân 00,01,10,11 không phải thứ tự cột chuẩn K-map.",
   "Đủ 4 ô hoặc 8 ô chưa đảm bảo nhóm hợp lệ nếu hình dạng sai.",
   "Khử được 3 biến trong bài bốn biến nghĩa là còn 1 biến, không phải còn 3.",
   "Chọn tất cả nhóm lớn nhất vẫn có thể giữ thừa nhóm; phải xét phủ ô."
  ]
 },
 {
  "id": "logic-kmap-minterms",
  "title": "Đọc Σm và rút gọn từ các minterm",
  "chapters": [
   4
  ],
  "basics": [
   "Minterm là một tích chứa đủ mọi biến, mỗi biến xuất hiện một lần ở dạng thường hoặc đảo. Nó bằng 1 tại đúng một tổ hợp đầu vào.",
   "Quy ước F(A,B,C) đánh số theo ABC, A là bit cao nhất và C thấp nhất: số m=4A+2B+C. Với F(A,B), m=2A+B.",
   "Σm(1,3) nghĩa là hàm bằng 1 ở minterm số 1 và 3, bằng 0 ở các số còn lại nếu không có điều kiện tùy chọn nào. Chữ Σ ở đây kết hợp các minterm bằng OR.",
   "Đổi chỉ số sang nhị phân đủ số bit trước khi tìm điểm giống nhau. Bit 0 viết biến đảo, bit 1 viết biến thường.",
   "Chỉ được bỏ các biến thay đổi khi tập ô bao phủ đủ mọi tổ hợp của chúng trong một nhóm hợp lệ. Hai ô 00 và 11 không cho phép bỏ cả hai biến."
  ],
  "formulas": [
   {
    "expression": "m₁(A,B)=A′B; m₃(A,B)=AB",
    "meaning": "Chỉ số 1=01 và 3=11 theo thứ tự AB."
   },
   {
    "expression": "Σm(1,3)=A′B+AB=(A′+A)B=B",
    "meaning": "A nhận cả 0 và 1, B giữ nguyên 1."
   },
   {
    "expression": "m₀(A,B,C)=A′B′C′; m₇(A,B,C)=ABC",
    "meaning": "000 và 111 là hai đầu của dãy chỉ số ba bit."
   }
  ],
  "example": {
   "problem": "Rút gọn F(A,B,C)=Σm(0,1,2,3), A là bit cao nhất.",
   "steps": [
    "Đổi 0,1,2,3 thành 000,001,010,011 theo ABC.",
    "A luôn 0; cặp BC chạy đủ 00,01,10,11.",
    "Nhóm bốn ô khử B,C, chỉ giữ A ở dạng đảo: F=A′.",
    "Kiểm tra các số 4,5,6,7: A=1 nên A′=0, khớp việc chúng không nằm trong Σm."
   ],
   "answer": "F=A′."
  },
  "method": [
   "Viết thứ tự biến và công thức chỉ số để tránh đảo bit cao/thấp.",
   "Đổi từng số trong Σm sang nhị phân đủ n bit, kể cả các số 0 đứng đầu.",
   "Đánh dấu ô 1 hoặc viết minterm bằng các biến thường/đảo.",
   "Nhóm hợp lệ, giữ phần cố định và bỏ phần thay đổi.",
   "Kiểm tra cả các chỉ số được liệt kê lẫn các chỉ số bị bỏ ngoài."
  ],
  "traps": [
   "Số 1 trong bài ba biến phải viết 001, không viết 1 rồi bỏ quên A,B.",
   "A là bit cao nhất theo quy ước đã nêu; tự đảo thứ tự sẽ đổi đáp án.",
   "Các chỉ số lẻ giữ bit cuối bằng 1; chỉ số chẵn giữ bit cuối bằng 0.",
   "Σm không phải phép cộng số học các số thứ tự."
  ]
 },
 {
  "id": "memory-hierarchy-locality",
  "title": "Từ chỗ cất dữ liệu đến phân cấp bộ nhớ và tính cục bộ",
  "chapters": [
   13
  ],
  "basics": [
   "Bộ nhớ giữ lệnh và dữ liệu. Bit là một giá trị 0 hoặc 1; một byte gồm 8 bit. Dung lượng nói chứa được bao nhiêu byte, còn độ trễ nói phải chờ bao lâu để một yêu cầu có kết quả.",
   "Máy thường có thanh ghi → cache → RAM → SSD/HDD theo chiều độ trễ tăng. Thanh ghi nhỏ ngay trong lõi giữ toán hạng. Cache giữ các bản sao khối để lấy nhanh. RAM chứa phần chương trình và dữ liệu đang dùng. SSD/HDD giữ tệp lâu dài.",
   "Cùng một số byte, công nghệ nhanh thường tốn tiền hơn. Vì thế dùng tầng nhanh nhỏ phía trên tầng chậm lớn để vừa chứa được nhiều, vừa phục vụ nhanh phần hay dùng. Giá trên mỗi bit khác tổng giá của cả thiết bị.",
   "Cục bộ thời gian nghĩa là một vị trí vừa dùng có khả năng được dùng lại sớm. Đọc biến đếm ở mỗi vòng lặp là ví dụ: địa chỉ không đổi, các lần dùng gần nhau theo thời gian.",
   "Cục bộ không gian nghĩa là các vị trí gần vị trí vừa dùng có khả năng sắp được dùng. Đọc A[0], A[1], A[2] trong mảng liên tiếp là ví dụ: địa chỉ thay đổi nhưng nằm gần nhau.",
   "Cache nạp cả block, tức một nhóm byte liền nhau. Một lần nạp có thể phục vụ cả phần tử đang hỏi lẫn các phần tử kế bên; nếu giữ block đủ lâu, nó còn phục vụ việc quay lại cùng dữ liệu."
  ],
  "formulas": [
   {
    "expression": "độ trễ trung bình = tổng thời gian các lượt / số lượt",
    "meaning": "Có thể giảm trung bình bằng nhiều lượt nhanh, dù vẫn còn một số lượt chậm."
   },
   {
    "expression": "số phần tử vừa một block = kích thước block / kích thước phần tử",
    "meaning": "Áp dụng khi chia hết, phần tử liên tiếp và xét một nhóm bắt đầu tại đầu block; lệch đầu block có thể làm một nhóm cắt qua hai block."
   }
  ],
  "example": {
   "problem": "Mảng bắt đầu đúng đầu block, mỗi phần tử 4 byte, block 16 byte. Đọc A[0], A[1], A[2], A[3], rồi A[0] thể hiện những tính cục bộ nào?",
   "steps": [
    "Một block giữ 16/4=4 phần tử nên A[0] đến A[3] cùng thuộc block đầu.",
    "Chuyển từ A[0] sang A[1], A[2], A[3] dùng địa chỉ lân cận, là cục bộ không gian.",
    "Quay lại A[0] là dùng lại cùng địa chỉ sau thời gian ngắn, là cục bộ thời gian.",
    "Nếu block chưa bị thay, một lần nạp đầu có thể phục vụ cả năm lượt này."
   ],
   "answer": "Duyệt bốn phần tử minh họa cục bộ không gian; quay lại A[0] minh họa cục bộ thời gian."
  },
  "method": [
   "Xác định câu hỏi đang so sánh thời gian, dung lượng hay giá trên mỗi bit.",
   "Với tính cục bộ, ghi các địa chỉ: cùng địa chỉ lặp lại là thời gian, đổi sang địa chỉ gần là không gian.",
   "Với phân cấp, đi từ thanh ghi qua cache, RAM rồi thiết bị lưu trữ và xem tầng nào đang phục vụ yêu cầu."
  ],
  "traps": [
   "RAM lớn hơn không tự có độ trễ thấp hơn.",
   "Cache giảm thời gian chờ trung bình, không tự tăng xung nhịp CPU.",
   "Một đoạn chương trình có thể thể hiện cả hai loại cục bộ, không bắt buộc chỉ có một.",
   "Phân cấp là mô hình thường gặp; không cần khẳng định mọi thao tác trên mọi thiết bị đều có cùng thứ tự tốc độ."
  ]
 },
 {
  "id": "memory-hit-amat",
  "title": "Hit, miss và tính thời gian trung bình không đếm thiếu",
  "chapters": [
   13
  ],
  "basics": [
   "Một dòng cache chứa khối dữ liệu và thông tin đi kèm. Tag là nhãn nhận dạng khối. Bit valid bằng 1 cho biết nội dung dòng được xem là hợp lệ; valid bằng 0 thì không được dùng nội dung đó để trả lời hit.",
   "Hit là tìm thấy đúng khối hợp lệ trong cache đang xét. Miss là không tìm thấy, phải hỏi tầng dưới. Với cache nhiều tầng, L1 miss có thể chỉ cần hỏi L2; không có nghĩa lập tức đọc HDD.",
   "Hit rate là số hit chia tổng lượt; miss rate là số miss chia cùng tổng. Mỗi lượt là hit hoặc miss nên hai tỷ lệ cộng thành 1 hay 100%. Khi nhân thời gian, đổi 90% thành 0,9 và 10% thành 0,1.",
   "Hit time là thời gian tra và phục vụ khi hit. Trong mô hình tra tuần tự đơn giản, lần miss cũng đã tốn thời gian tra này. Miss penalty là phần thời gian thêm sau khi phát hiện miss, không bao gồm phần tra đã trả trước.",
   "Đề có thể cho tổng thời gian một miss thay vì thời gian thêm. Nếu tổng là T_m thì tính trung bình hai trường hợp; nếu phần thêm là P thì cộng thời gian tra mỗi lượt với tỷ lệ miss nhân P. Đọc chữ thêm giúp tránh nhầm hai đại lượng.",
   "ns là nano giây: một ns bằng một phần tỷ giây. Độ trễ đo thời gian một yêu cầu; băng thông đo lượng dữ liệu mỗi giây, nên hai đại lượng có đơn vị khác nhau."
  ],
  "formulas": [
   {
    "expression": "m = 1 − h",
    "meaning": "h là hit rate và m là miss rate dạng số từ 0 đến 1."
   },
   {
    "expression": "AMAT = H + m×P",
    "meaning": "H là hit time được trả mỗi lượt; P là miss penalty thêm ngoài H, trong mô hình tuần tự của bài."
   },
   {
    "expression": "T_m = H + P; AMAT = h×H + m×T_m",
    "meaning": "Dùng khi biết tổng thời gian miss; tương đương công thức trên vì h+m=1."
   }
  ],
  "example": {
   "problem": "Tra cache 2 ns, hit 90%, mỗi miss chờ thêm 50 ns. Tính thời gian trung bình.",
   "steps": [
    "Miss rate=100%−90%=10%=0,1.",
    "Phần chờ thêm trung bình=0,1×50=5 ns.",
    "Mỗi lượt đều tốn 2 ns nên AMAT=2+5=7 ns.",
    "Kiểm riêng 100 lượt: 90×2+10×(2+50)=180+520=700 ns; chia 100 được 7 ns."
   ],
   "answer": "7 ns; một lần miss riêng lẻ mất 52 ns."
  },
  "method": [
   "Ghi hit rate, miss rate, thời gian tra và đơn vị.",
   "Khoanh xem thời gian miss là phần thêm hay tổng cả lượt.",
   "Chọn công thức phù hợp rồi thay các phần trăm bằng số thập phân.",
   "Kiểm bằng 100 hoặc 1000 lượt giả định có đúng tỷ lệ đề cho và chia tổng thời gian cho số lượt."
  ],
  "traps": [
   "Dùng 90 thay cho 0,9 làm sai kết quả gấp 100 lần.",
   "Chỉ tính m×P sẽ bỏ quên thời gian tra cache.",
   "Cộng thêm H khi đề đã cho tổng thời gian miss sẽ đếm trùng.",
   "Tag khớp nhưng valid=0 vẫn là miss; valid=1 mà tag khác cũng là miss."
  ]
 },
 {
  "id": "memory-cache-mapping",
  "title": "Tự chia địa chỉ thành block, tập, tag và offset",
  "chapters": [
   13
  ],
  "basics": [
   "Địa chỉ theo byte là số thứ tự của một byte. Nếu block có B byte thì các byte 0 đến B−1 thuộc block 0, B đến 2B−1 thuộc block 1. Chia nguyên địa chỉ cho B cho số block; phần dư là vị trí byte trong block, gọi là offset.",
   "Một dòng cache chứa một block. Dung lượng dữ liệu C chia B ra số dòng. Trong bài tính thông thường, C là số byte dữ liệu, không cộng tag, valid hay các bit quản lý.",
   "Cache trực tiếp buộc mỗi block vào đúng một dòng. Với N dòng, lấy số block chia N và dùng số dư làm index; vì vậy block 0 và N tranh cùng dòng 0.",
   "Cache A-way chia các dòng thành tập, mỗi tập có A dòng. Số tập S=C/(B×A). Một block chỉ vào tập block mod S, nhưng có thể nằm ở một trong A dòng của tập ấy.",
   "Fully associative có một tập gồm mọi dòng, nên block có thể đặt bất kỳ dòng nào. Khi hết dòng trống, chính sách thay thế quyết định dòng nào bị lấy chỗ; khả năng ánh xạ và quyết định thay thế là hai việc khác nhau.",
   "Với kích thước là lũy thừa của 2, k bit chọn 2^k vị trí: 8 vị trí cần 3 bit, 16 cần 4 bit. Địa chỉ tách thành tag ở phần cao, index ở giữa và offset ở phần thấp. Tag nhận ra block nào đang nằm tại tập đã chọn."
  ],
  "formulas": [
   {
    "expression": "b = địa chỉ // B; offset = địa chỉ mod B",
    "meaning": "Dấu // là chia lấy thương nguyên; mod là số dư; B là số byte mỗi block."
   },
   {
    "expression": "N=C/B; S=N/A; index=b mod S; tag=b // S",
    "meaning": "N là số dòng, S là số tập, A là số way. Trực tiếp có A=1 nên S=N."
   },
   {
    "expression": "offset_bits=log2(B); index_bits=log2(S); tag_bits=W−index_bits−offset_bits",
    "meaning": "W là số bit địa chỉ byte; log2 ở đây là số lần nhân 2 để ra B hoặc S, giả sử cả hai là lũy thừa của 2."
   },
   {
    "expression": "địa chỉ = (tag×S + index)×B + offset",
    "meaning": "Ghép ngược các trường để kiểm phép tách, với các công thức ánh xạ trên."
   }
  ],
  "example": {
   "problem": "Cache trực tiếp 32 byte dữ liệu, block 8 byte, địa chỉ 32 bit. Tìm độ rộng ba trường và tách địa chỉ 36.",
   "steps": [
    "N=32/8=4 dòng, trực tiếp nên S=4.",
    "B=8=2^3 cho 3 bit offset; S=4=2^2 cho 2 bit index.",
    "Tag còn 32−3−2=27 bit.",
    "Với địa chỉ 36, block=36//8=4, offset=36 mod 8=4.",
    "Index=4 mod 4=0 và tag=4//4=1; ghép ngược (1×4+0)×8+4=36."
   ],
   "answer": "Tag 27 bit, index 2 bit, offset 3 bit; địa chỉ 36 có tag 1, index 0, offset 4."
  },
  "method": [
   "Đổi KiB thành byte bằng nhân 1024, rồi ghi riêng C, B, A và W.",
   "Tính số dòng và số tập trước khi tính bit index.",
   "Tách byte thành block và offset; tách block thành tag và index.",
   "Đếm bit theo lũy thừa của 2 rồi kiểm tổng các trường bằng W.",
   "Nhân ngược số tập×way×byte/block để kiểm dung lượng và ghép lại địa chỉ để kiểm giá trị."
  ],
  "traps": [
   "4 KiB là 4096 byte, không phải 4000 byte.",
   "Không lấy địa chỉ byte mod số dòng trước khi chia thành block.",
   "2-way nghĩa là hai dòng trong một tập, không phải luôn có hai tập.",
   "Fully associative có 0 bit index vì chỉ có một tập; vẫn còn offset khi block có nhiều byte.",
   "Đừng lấy log2 dung lượng cache làm số bit index: phải chia kích thước block và số way trước."
  ]
 },
 {
  "id": "memory-cache-traces",
  "title": "Theo dõi từng lượt đọc và phân biệt các loại miss",
  "chapters": [
   13
  ],
  "basics": [
   "Vết truy cập là danh sách địa chỉ theo đúng thứ tự thời gian. Phải giữ trạng thái cache sau từng lượt vì một block từng có trong cache có thể đã bị thay trước khi dùng lại.",
   "Cache rỗng nghĩa là mọi dòng chưa hợp lệ. Trong mô hình đọc của các bài này, khi miss sẽ nạp cả block vào dòng được ánh xạ. Những byte khác trong block cũng sẵn sau lần nạp đó.",
   "Với cache trực tiếp, mỗi dòng chỉ giữ một block. Nếu block mới cùng index nhưng khác tag, nó thay block đang có; các dòng khác vẫn giữ nguyên nội dung.",
   "Cold hay compulsory miss là lần đầu tiên tham chiếu một block. Hai block khác nhau lần đầu xuất hiện đều có cold miss riêng, không chỉ lần đầu của toàn dãy.",
   "Conflict miss là miss lặp lại do các block tranh cùng dòng hoặc cùng tập dù tổng cache đủ sức chứa tập dữ liệu cần thiết. Một cache fully associative cùng dung lượng có thể tránh loại tranh chỗ này.",
   "Capacity miss là miss do tập dữ liệu cần dùng lại vượt tổng sức chứa, vẫn có thể xảy ra khi cho block đặt ở bất kỳ dòng nào. Page fault thuộc quản lý trang RAM, khác cache miss ở các bài vết đọc này."
  ],
  "formulas": [
   {
    "expression": "block = địa chỉ // B; dòng = block mod N",
    "meaning": "B là byte/block, N là số dòng trực tiếp; mỗi lượt cần tìm đúng block ở đúng dòng."
   },
   {
    "expression": "hit_count + miss_count = số lượt đọc",
    "meaning": "Kiểm đếm đầy đủ, mỗi lượt chỉ được ghi một kết quả H hoặc M."
   },
   {
    "expression": "hit_rate = hit_count / số lượt đọc",
    "meaning": "Sau khi có vết đúng mới tính tỷ lệ, không đoán từ số địa chỉ trùng nhau."
   }
  ],
  "example": {
   "problem": "Cache trực tiếp 4 dòng, block 8 byte, rỗng lúc đầu. Đọc 20,16,0,4,52,16,20. Đếm hit.",
   "steps": [
    "Đổi địa chỉ thành block 2,2,0,0,6,2,2.",
    "Lượt 20 nạp block 2 vào dòng 2: M; lượt 16 còn block đó: H.",
    "Lượt 0 nạp block 0 vào dòng 0: M; lượt 4 cũng thuộc block 0: H.",
    "Lượt 52 cần block 6 ở dòng 2 nên thay block 2: M.",
    "Lượt 16 phải nạp lại block 2, thay block 6: M; lượt 20 đọc lại block 2: H.",
    "Có H ở lượt 2,4,7, tổng 3 hit và 4 miss."
   ],
   "answer": "3 hit; chuỗi kết quả M,H,M,H,M,M,H."
  },
  "method": [
   "Ghi trạng thái ban đầu và quy tắc nạp của bài.",
   "Đổi từng địa chỉ ra block, index và khi cần tag.",
   "Tra trạng thái ngay trước lượt đó: đúng block hợp lệ thì H, còn lại M.",
   "Sau M cập nhật dòng bị thay, sau H giữ nội dung; luôn xử lý theo thứ tự đề.",
   "Đếm H và M, rồi kiểm tổng bằng số lượt; phân loại miss theo lần đầu và nguyên nhân thay block."
  ],
  "traps": [
   "Địa chỉ 4 và 0 khác nhau nhưng cùng block 0 nếu block có 8 byte.",
   "Địa chỉ 16 có thể miss khi đọc lại vì 52 đã thay block của nó ở cùng dòng.",
   "Địa chỉ 4 và 36 lần đầu xuất hiện đều cold; chỉ các lần đẩy nhau sau đó mới minh họa conflict rõ ràng.",
   "Còn dòng trống không giúp block trực tiếp được chuyển sang dòng bất kỳ."
  ]
 },
 {
  "id": "memory-virtual-translation",
  "title": "Trang, khung RAM, MMU và TLB từ đầu",
  "chapters": [
   14
  ],
  "basics": [
   "Một tiến trình là chương trình đang chạy. Địa chỉ ảo là số vị trí chương trình nhìn thấy; địa chỉ vật lý là số vị trí dữ liệu trong RAM. Mỗi tiến trình có thể có ánh xạ riêng nên cùng địa chỉ ảo không bắt buộc cùng dữ liệu.",
   "Không gian địa chỉ ảo chia thành trang có kích thước xác định. RAM chia thành khung cùng kích thước để chứa trang. Với trang 4 KiB, mỗi trang có 4096 byte và độ dời chạy từ 0 đến 4095.",
   "Địa chỉ ảo gồm số trang và offset, tức khoảng cách tính bằng byte từ đầu trang. Dịch địa chỉ đổi số trang thành số khung, còn offset giữ nguyên vì trang và khung có cùng kích thước.",
   "Bảng trang lưu ánh xạ, trạng thái hiện diện và quyền. MMU là Memory Management Unit, phần cứng dùng thông tin đó để dịch địa chỉ và kiểm tra quyền. Hệ điều hành thiết lập và cập nhật các ánh xạ.",
   "TLB là bộ đệm các bản dịch đã dùng, chứa ánh xạ trang đến khung và thông tin quyền liên quan. Nó chứa cách tìm dữ liệu, không chứa toàn bộ dữ liệu trang. TLB miss thường dẫn tới tra bảng trang và không tự đồng nghĩa page fault.",
   "Khi truy cập một trang hợp lệ nhưng chưa hiện diện, phần cứng phát sinh page fault để hệ điều hành xử lý. Hệ điều hành có thể cấp khung, nạp nội dung từ tệp hoặc vùng hoán đổi, tạo trang số 0 hay xử lý nguyên nhân phù hợp, rồi cho thử lại nếu hợp lệ.",
   "Bộ nhớ ảo hỗ trợ không gian địa chỉ, quản lý và bảo vệ bộ nhớ; có thể dùng ổ lưu trữ hỗ trợ các trang chưa ở RAM. RAM vẫn cần cho dữ liệu được truy cập. Truy cập sai quyền hay địa chỉ không hợp lệ có thể không phục hồi được chỉ bằng việc nạp trang."
  ],
  "formulas": [
   {
    "expression": "số trang = VA // P; offset = VA mod P",
    "meaning": "VA là địa chỉ ảo theo byte, P là số byte mỗi trang; // lấy thương nguyên, mod lấy số dư."
   },
   {
    "expression": "PA = số khung×P + offset",
    "meaning": "Sau khi tra ánh xạ hợp lệ, lấy đầu khung cộng độ dời để ra địa chỉ vật lý."
   },
   {
    "expression": "P=4 KiB=4096=2^12 byte → offset 12 bit",
    "meaning": "12 bit phân biệt đủ 4096 vị trí byte từ 0 đến 4095; không phụ thuộc số khung RAM."
   }
  ],
  "example": {
   "problem": "Trang 4 KiB, địa chỉ ảo 8205. Bảng trang hiện diện ánh xạ trang 2 vào khung 7 và cho phép đọc. Tìm địa chỉ vật lý.",
   "steps": [
    "Đổi P=4×1024=4096 byte.",
    "8205=2×4096+13 nên số trang là 2 và offset là 13.",
    "Tra TLB hoặc bảng trang lấy khung 7; đề đã cho hiện diện và có quyền đọc.",
    "Địa chỉ vật lý=7×4096+13=28672+13=28685.",
    "Kiểm 28685 mod 4096=13, cùng độ dời với địa chỉ ảo."
   ],
   "answer": "Địa chỉ vật lý 28685; offset không đổi, chỉ số trang 2 đổi thành số khung 7."
  },
  "method": [
   "Xác định địa chỉ là ảo hay vật lý và kích thước trang tính bằng byte.",
   "Chia địa chỉ ảo thành số trang và offset bằng chia nguyên, lấy dư.",
   "Tra bản dịch trong TLB hoặc bảng trang, đồng thời xét hiện diện và quyền.",
   "Nếu bản dịch dùng được, ghép số khung với offset; nếu trang chưa hiện diện thì cần xử lý page fault.",
   "Kiểm offset nằm trong 0 đến P−1 và được giữ nguyên khi dịch."
  ],
  "traps": [
   "Không nhầm trang ảo với khung vật lý, hoặc trang 4 KiB với một dòng cache nhỏ hơn.",
   "TLB hit nói bản dịch có sẵn, không nói byte dữ liệu chắc chắn đang trong cache dữ liệu.",
   "TLB miss có thể giải quyết hoàn toàn bằng bảng trang khi trang đã ở RAM.",
   "Page fault không phải lúc nào cũng là đọc từ đĩa; lý do và khả năng phục hồi phụ thuộc trạng thái trang, quyền và thao tác.",
   "Không đổi offset theo số khung; chỉ phần số trang được ánh xạ."
  ]
 },
 {
  "id": "memory-page-replacement",
  "title": "Thay trang FIFO và LRU bằng hai cách ghi nhớ khác nhau",
  "chapters": [
   14
  ],
  "basics": [
   "Một khung RAM giữ một trang theo mô hình bài tập. Nếu trang cần đọc đã có thì hit. Nếu chưa có thì phải nạp; còn khung trống thì dùng khung trống, hết khung mới chọn một trang ra làm chỗ.",
   "FIFO là vào trước ra trước: trang được nạp sớm nhất trong các trang còn ở RAM sẽ ra trước. Ghi một hàng đợi theo thời điểm nạp. Đọc trúng trang đang có không làm nó được nạp lại nên không thay đổi hàng FIFO.",
   "LRU là ít được dùng gần đây nhất: loại trang có lần dùng cuối xa nhất trong quá khứ. Ghi thứ tự từ lâu dùng nhất đến vừa dùng nhất; một hit cũng chuyển trang đó về cuối thứ tự.",
   "FIFO nhớ lúc vào, LRU nhớ lúc dùng. Hai thuật toán có thể chọn khác nhau ngay cả khi ba trang đang nằm trong RAM giống hệt nhau. Vì vậy phải ghi quy tắc trước khi bắt đầu vết đọc.",
   "Trong máy thật, chọn nạn nhân còn liên quan quyền, trang đã sửa và các chính sách khác. Bài ba khung ở đây giả sử mọi trang đều có thể thay và chỉ yêu cầu so sánh quy tắc FIFO hoặc LRU."
  ],
  "formulas": [
   {
    "expression": "FIFO: chọn trang có thời điểm nạp nhỏ nhất",
    "meaning": "Chỉ so các trang hiện còn trong khung; hit không đổi thời điểm nạp."
   },
   {
    "expression": "LRU: chọn trang có thời điểm dùng cuối nhỏ nhất",
    "meaning": "Cả hit và lần vừa nạp do miss đều cập nhật thời điểm sử dụng."
   },
   {
    "expression": "số trang đang ở RAM ≤ số khung",
    "meaning": "Kiểm sức chứa sau từng lượt; không cần loại trang khi vẫn còn khung trống."
   }
  ],
  "example": {
   "problem": "Ba khung rỗng, đọc A,B,C,A,D. FIFO và LRU loại trang nào khi gặp D?",
   "steps": [
    "Ba lượt đầu nạp A,B,C; khung đã đầy, chưa loại trang nào.",
    "Với FIFO, lần đọc A thứ hai không đổi hàng A,B,C; D vào thì A ra, còn B,C,D.",
    "Với LRU, lần đọc A thứ hai đổi thứ tự lâu đến mới từ A,B,C thành B,C,A.",
    "D vào theo LRU thì B ra, còn A,C,D.",
    "Kiểm bằng thời điểm: trước D, A dùng ở lượt 4, B ở 2, C ở 3; nhưng thời điểm nạp vẫn là A ở 1, B ở 2, C ở 3."
   ],
   "answer": "FIFO loại A; LRU loại B. Cả hai có 4 miss và 1 hit trong dãy này."
  },
  "method": [
   "Ghi thuật toán và số khung, đánh số lượt truy cập từ 1.",
   "Với từng trang, xét có trong khung chưa và còn chỗ trống không.",
   "Nếu FIFO, cập nhật hàng chỉ khi nạp hoặc loại; nếu LRU, cập nhật thứ tự dùng ở mọi lượt.",
   "Khi đầy và miss, loại phần tử cũ nhất theo đúng hàng đang theo dõi.",
   "Kiểm độc lập bằng thời điểm nạp hoặc thời điểm dùng cuối của từng trang trước lần thay."
  ],
  "traps": [
   "Đổi hàng FIFO sau hit sẽ vô tình dùng quy tắc giống LRU.",
   "Trang A vào đầu tiên vẫn có thể mới dùng nhất nếu vừa được đọc lại.",
   "Không loại D khi D chính là trang đang cần đưa vào.",
   "Dãy này có ba miss lấp khung rồi một hit rồi một miss thay trang; đừng đếm lần đọc A thứ hai là nạp lại."
  ]
 },
 {
  "id": "memory-io-bandwidth",
  "title": "Nhập xuất, độ rộng bus và đổi bit sang byte",
  "chapters": [
   14
  ],
  "basics": [
   "Nhập là đưa thông tin từ bên ngoài vào máy, như báo vị trí chạm. Xuất là đưa kết quả từ máy ra, như hiển thị chữ hoặc phát âm thanh. Chiều được xác định theo thông tin của chức năng đang xét.",
   "Màn hình cảm ứng kết hợp hai chức năng: phần hiển thị xuất hình ảnh còn phần cảm ứng nhập thao tác. Với các lựa chọn loa chỉ phát, chuột chỉ gửi thao tác và máy in chỉ in, mỗi thiết bị chỉ có chiều đã nêu trong đề.",
   "Bus dữ liệu là tập các đường truyền dữ liệu. Bus rộng 32 bit có thể mang 32 bit trong một lượt truyền đủ độ rộng. Vì một byte có 8 bit, lượng này bằng 4 byte.",
   "Độ rộng cho biết lượng dữ liệu mỗi lượt, chưa cho biết mỗi giây có bao nhiêu lượt. Muốn tính băng thông cần tần suất truyền; nếu suy từ đồng hồ còn phải biết có bao nhiêu lượt mỗi chu kỳ.",
   "Băng thông lý thuyết giả sử mọi lượt đều truyền đủ dữ liệu. Khi thực tế có thời gian đợi, điều khiển hoặc lượt chưa đầy, lượng dữ liệu hữu ích mỗi giây có thể thấp hơn. MB thường dùng 1.000.000 byte, còn MiB là 1.048.576 byte."
  ],
  "formulas": [
   {
    "expression": "byte/lượt = bit/lượt ÷ 8",
    "meaning": "Đổi đơn vị lượng dữ liệu bằng quy tắc 1 byte=8 bit."
   },
   {
    "expression": "byte/giây = byte/lượt × lượt/giây",
    "meaning": "Nhân lượng mỗi lần với số lần trong một giây để được băng thông lý thuyết."
   },
   {
    "expression": "lượt/giây = chu kỳ/giây × lượt/chu kỳ",
    "meaning": "Chỉ dùng khi đề cho quan hệ giữa lượt truyền và chu kỳ đồng hồ."
   }
  ],
  "example": {
   "problem": "Bus rộng 32 bit truyền đủ độ rộng. Mỗi lượt được bao nhiêu byte? Nếu có 100 triệu lượt mỗi giây thì băng thông lý thuyết bao nhiêu?",
   "steps": [
    "Đổi 32/8=4 byte mỗi lượt.",
    "100 triệu lượt/giây=100.000.000 lượt/giây.",
    "Nhân 4×100.000.000=400.000.000 byte/giây.",
    "Đổi theo MB thập phân: 400.000.000/1.000.000=400 MB/s; kiểm ngược 400.000.000×8=3.200.000.000 bit/giây."
   ],
   "answer": "4 byte/lượt; với tần suất đã cho là 400 MB/s lý thuyết."
  },
  "method": [
   "Với nhập xuất, vẽ trong đầu chiều thông tin đi vào hay ra máy cho từng chức năng.",
   "Với bus, ghi rõ bit/lượt hay byte/lượt trước khi tính.",
   "Chia 8 để đổi bit thành byte, rồi chỉ nhân tần suất nếu đề đã có.",
   "Kiểm đơn vị cuối: byte/lượt khác byte/giây, MB/s khác MiB/s."
  ],
  "traps": [
   "Bus 32 bit không truyền 32 byte trong một lượt.",
   "Chưa biết lượt mỗi giây thì chỉ kết luận byte mỗi lượt, không tự bịa băng thông.",
   "Tần số đồng hồ không tự đảm bảo một lượt truyền mỗi chu kỳ.",
   "Phân loại thiết bị theo chức năng thông tin trong đề; dây nối và tín hiệu giao thức phụ không thay câu trả lời về thao tác người dùng."
  ]
 },
 {
  "id": "mips-mux",
  "title": "Encoder, decoder, MUX và DEMUX: đọc đúng chiều tín hiệu",
  "chapters": [
   9
  ],
  "basics": [
   "Một bit nhận giá trị 0 hoặc 1. Hai bit có bốn mã 00, 01, 10, 11; ba bit có tám mã từ 000 đến 111. Chỉ số đường dây thường bắt đầu từ 0.",
   "Encoder chuẩn nhận nhiều đường vào nhưng giả sử đúng một đường đang tích cực. Nó xuất mã nhị phân của số thứ tự đường đó: I5 đang bật trong encoder 8→3 cho mã 101. Nếu nhiều đường cùng bật thì cần quy tắc ưu tiên riêng; encoder chuẩn không tự giải quyết trường hợp ấy.",
   "Decoder đi chiều ngược: mã n bit chọn một trong 2^n đường ra. Với decoder tích cực cao đang cho phép, đúng một đầu ra bằng 1. Tích cực thấp có nghĩa đường được chọn bằng 0; phải đọc điều kiện đề trước khi đếm số bit 1.",
   "MUX chọn nguồn: nhiều đầu vào dữ liệu I0, I1,... dùng chung một đầu ra Y. Các bit chọn S xác định Y lấy giá trị của nguồn nào. Hai bit chọn 10 nghĩa là chọn I2, không có nghĩa Y luôn bằng 2.",
   "DEMUX chọn đích: một đầu vào dữ liệu D được chuyển đến đường ra mang chỉ số S. Với mạch tích cực cao thông thường, đường được chọn nhận D, các đường còn lại bằng 0. Nếu D=0 thì mọi đầu ra có thể cùng bằng 0 dù vẫn có một đường được chọn.",
   "Các con số 4→1 của MUX đếm đường dữ liệu; hai đường chọn được đếm riêng. Các mạch này là mạch tổ hợp: đầu ra phụ thuộc đầu vào hiện tại, không tự lưu giá trị cũ."
  ],
  "formulas": [
   {
    "expression": "N = 2^n; n = log₂N khi N là lũy thừa của 2",
    "meaning": "N là số đường có thể chọn, n là số bit mã hoặc bit chọn. Nếu N không là lũy thừa của 2, chọn n nhỏ nhất sao cho 2^n ≥ N."
   },
   {
    "expression": "S = 2S1 + S0; MUX: Y = I[S]",
    "meaning": "S1 có trọng số 2, S0 có trọng số 1. MUX sao chép giá trị nguồn có chỉ số S."
   },
   {
    "expression": "DEMUX tích cực cao: Y[S] = D, Y[k] = 0 nếu k ≠ S",
    "meaning": "Mã chọn chỉ nơi nhận dữ liệu, không phải dữ liệu được gửi."
   }
  ],
  "example": {
   "problem": "DEMUX 1→4 tích cực cao có D=1, S1S0=10. Đường nào bằng 1?",
   "steps": [
    "Đổi mã chọn: 10₂ = 1×2 + 0 = 2.",
    "Đưa D=1 tới Y2.",
    "Đặt các đường Y0, Y1, Y3 không được chọn về 0."
   ],
   "answer": "Y2=1; các đầu ra còn lại bằng 0."
  },
  "method": [
   "Tách đường dữ liệu khỏi đường chọn.",
   "Xác định chiều: vị trí→mã là encoder; mã→đường là decoder; nhiều nguồn→một đầu ra là MUX; một nguồn→đích chọn là DEMUX.",
   "Nếu có mã nhị phân, đổi mã thành chỉ số bằng trọng số 4, 2, 1.",
   "Nếu hỏi giá trị đầu ra, dùng cả chỉ số chọn lẫn dữ liệu; kiểm tra điều kiện enable và tích cực cao/thấp."
  ],
  "traps": [
   "Không cộng đường chọn vào số đầu vào dữ liệu.",
   "I3 là nguồn thứ tư khi bắt đầu đếm từ I0.",
   "DEMUX với D=0 khác decoder tích cực cao đang cho phép: DEMUX có thể không có đầu ra nào bằng 1.",
   "Không dùng encoder chuẩn để suy ra kết quả khi nhiều đầu vào cùng tích cực."
  ]
 },
 {
  "id": "mips-registers",
  "title": "Thanh ghi MIPS32 và tên thường gặp",
  "chapters": [
   9,
   10
  ],
  "basics": [
   "Thanh ghi là chỗ lưu rất nhỏ trong CPU để giữ số hoặc địa chỉ đang dùng. MIPS32 có 32 thanh ghi đa dụng, mỗi thanh ghi rộng 32 bit, tức 4 byte. Số thanh ghi và số bit trong một thanh ghi là hai đại lượng khác nhau.",
   "Tên thanh ghi là cách gọi dễ nhớ của chỉ số. $zero là thanh ghi số 0, đọc luôn được 0; ghi vào nó không thay đổi số 0. $t0 là số 8, $t1 là số 9, $t2 là số 10. Chỉ số 9 của $t1 không có nghĩa giá trị trong nó là 9.",
   "$sp là stack pointer, chứa địa chỉ đỉnh ngăn xếp hiện tại. Ngăn xếp thường dùng để giữ biến tạm và trạng thái hàm. Trên ngăn xếp phát triển xuống địa chỉ thấp, cấp 8 byte bằng cách trừ $sp đi 8.",
   "$ra là return address, giữ địa chỉ trở về do lệnh gọi jal ghi lại. jr $ra dùng địa chỉ ấy để quay về. Khi một hàm lại gọi hàm khác, chương trình thường phải lưu $ra cũ trước khi jal ghi đè.",
   "$fp làm mốc khung ngăn xếp khi chương trình dùng frame pointer; $gp thường làm mốc truy cập dữ liệu toàn cục. PC chứa địa chỉ lệnh và không phải một trong 32 thanh ghi đa dụng."
  ],
  "formulas": [
   {
    "expression": "1 word MIPS32 = 32 bit = 4 byte",
    "meaning": "Một byte có 8 bit; chia 32 cho 8 để đổi đơn vị."
   },
   {
    "expression": "2^5 = 32",
    "meaning": "Trường số hiệu thanh ghi 5 bit chọn được các chỉ số 0 đến 31."
   },
   {
    "expression": "$sp_mới = $sp_cũ − số_byte_cấp",
    "meaning": "Áp dụng khi ngăn xếp phát triển về địa chỉ thấp; số byte cấp phải tuân thủ căn hàng của quy ước gọi hàm đang dùng."
   }
  ],
  "example": {
   "problem": "$sp=1000. Cấp 8 byte bằng addi $sp,$sp,-8 thì $sp mới là bao nhiêu?",
   "steps": [
    "Đọc nguồn cũ $sp=1000.",
    "Cộng hằng có dấu −8: 1000+(−8)=992.",
    "Ghi 992 trở lại thanh ghi đích $sp."
   ],
   "answer": "$sp=992; vùng vừa cấp gồm 8 byte từ 992 đến 999."
  },
  "method": [
   "Phân biệt câu hỏi hỏi số lượng thanh ghi hay độ rộng mỗi thanh ghi.",
   "Đối chiếu công việc với tên: đỉnh stack→$sp, địa chỉ về→$ra, mốc khung→$fp.",
   "Khi gặp số hiệu thanh ghi, tra tên trước rồi mới đọc giá trị được đề cho."
  ],
  "traps": [
   "$ra không phải $sp; muốn giữ nhiều địa chỉ trở về phải có bước lưu riêng.",
   "32 thanh ghi không phải 32 byte bộ nhớ.",
   "PC không nằm trong trường chỉ số của tệp 32 thanh ghi đa dụng."
  ]
 },
 {
  "id": "mips-instructions",
  "title": "Đọc lệnh cộng, trừ, nạp và lưu",
  "chapters": [
   9,
   10
  ],
  "basics": [
   "Trong add rd,rs,rt và sub rd,rs,rt, toán hạng đầu là thanh ghi nhận kết quả; hai toán hạng sau là nguồn. add cộng hai nguồn, sub lấy nguồn thứ nhất trừ nguồn thứ hai. Các lệnh này không tự ghi kết quả ra RAM.",
   "addi rt,rs,imm cộng thanh ghi rs với hằng 16 bit có dấu nằm trong lệnh. Hằng −10 làm giảm giá trị đi 10. add, sub và addi gây ngoại lệ khi tràn số nguyên có dấu; các bài tính đơn giản ở đây giả sử không tràn.",
   "lw rt,offset(base) đọc một word từ bộ nhớ vào rt. sw rt,offset(base) ghi một word từ rt ra bộ nhớ. Địa chỉ bằng giá trị thanh ghi base cộng độ lệch theo byte; base không tự tăng sau lệnh.",
   "li là giả lệnh của trình hợp dịch: yêu cầu đặt một hằng vào thanh ghi, rồi trình hợp dịch chọn một hoặc nhiều lệnh máy phù hợp. Khi đề chỉ theo dõi giá trị, có thể đọc li $t0,5 là $t0 nhận 5.",
   "Muốn cộng bốn số đang ở bốn thanh ghi bằng lệnh chỉ có hai nguồn, phải gộp dần thành hai tổng nhỏ rồi cộng chúng. Mỗi phép cộng làm giảm số nhóm chưa gộp đi một."
  ],
  "formulas": [
   {
    "expression": "add rd,rs,rt: R[rd] = R[rs] + R[rt]",
    "meaning": "R[x] là giá trị trong thanh ghi x; kết quả được ghi nếu không có ngoại lệ tràn."
   },
   {
    "expression": "sub rd,rs,rt: R[rd] = R[rs] − R[rt]",
    "meaning": "Thứ tự hai nguồn quyết định dấu của hiệu; kết quả chỉ được ghi nếu không có ngoại lệ tràn có dấu."
   },
   {
    "expression": "EA = R[base] + sign_extend(offset16)",
    "meaning": "EA là địa chỉ byte thực tế của lw/sw. Mở rộng dấu giữ nguyên giá trị âm khi tăng độ rộng từ 16 lên 32 bit."
   },
   {
    "expression": "Số add ít nhất để gộp n số độc lập = n−1",
    "meaning": "Mỗi add chỉ gộp được hai nhóm thành một, với giả thiết không tràn và kết quả phải phụ thuộc đủ n số."
   }
  ],
  "example": {
   "problem": "$sp=1000, word tại địa chỉ 1004 chứa 7. Chạy lw $t0,4($sp), rồi addi $t1,$t0,10.",
   "steps": [
    "Tính địa chỉ đọc: 1000+4=1004.",
    "lw đưa word 7 từ địa chỉ 1004 vào $t0.",
    "addi tính 7+10=17 rồi ghi vào $t1.",
    "Không có sw nên word tại 1004 vẫn là 7; $sp vẫn là 1000."
   ],
   "answer": "$t0=7, $t1=17."
  },
  "method": [
   "Đọc tên phép toán trước.",
   "Gạch rõ đích, nguồn thanh ghi và hằng.",
   "Với lw/sw, tính địa chỉ trước rồi mới chuyển giá trị theo đúng chiều.",
   "Theo dõi từng lệnh theo thứ tự, dùng giá trị mới sau mỗi lần ghi."
  ],
  "traps": [
   "sw có thanh ghi đầu làm nguồn, không phải đích.",
   "Không lấy địa chỉ 1004 làm giá trị dữ liệu nếu đề cho dữ liệu tại đó là 7.",
   "Mảnh lệnh lw sp) thiếu đích và độ lệch; không tự bổ sung $t0 hay 4.",
   "addu vẫn có hai nguồn thanh ghi; chữ u không biến nguồn thành hằng."
  ]
 },
 {
  "id": "mips-isa",
  "title": "ISA là bản quy ước để phần mềm và CPU hiểu nhau",
  "chapters": [
   10
  ],
  "basics": [
   "ISA viết đầy đủ là Instruction Set Architecture, nghĩa là kiến trúc tập lệnh. Nó quy định những điều người viết chương trình nhìn thấy: lệnh làm gì, mã lệnh được viết bằng các bit nào, dùng thanh ghi gì và tìm toán hạng bằng cách nào.",
   "Một instruction là một mệnh lệnh được mã hóa để CPU thực hiện. Nhóm số học tính cộng, trừ; nhóm load/store chuyển dữ liệu; nhóm branch/jump chọn đường chạy. Cùng chữ lệnh nhưng mỗi ISA có thể mã hóa khác nhau.",
   "MIPS, họ x86 và ARM là các họ kiến trúc tập lệnh. USB, HDMI, SATA, Ethernet và PCI là các chuẩn kết nối hoặc truyền dữ liệu; HTML là ngôn ngữ đánh dấu trang web.",
   "Vi kiến trúc là cách xây phần cứng để thực hiện ISA, chẳng hạn số tầng pipeline hoặc cách tổ chức cache. Hai CPU có thể khác cách xây nhưng vẫn phải cho kết quả đúng theo cùng đặc tả lệnh. Khác phiên bản hoặc phần mở rộng ISA vẫn có thể ảnh hưởng khả năng chạy chương trình.",
   "RISC truyền thống thường dùng các thao tác cơ bản tương đối đơn giản; MIPS thường nạp dữ liệu bằng lw rồi tính bằng add. CISC thường có những lệnh gộp nhiều thao tác ở mức lập trình; x86 có lệnh số học nhận toán hạng nhớ. Các mô tả này là xu hướng thiết kế, không phải quy luật mọi lệnh đều nhanh hay chậm.",
   "Khi dùng opcode mở rộng, dạng có nhiều toán hạng dành ít bit cho opcode; dạng ít toán hạng có thể dùng các bit vừa trống để phân biệt thêm thao tác. Phải dành các tiền tố riêng để bộ giải mã biết đó là dạng nào, tránh một chuỗi bit có hai nghĩa."
  ],
  "formulas": [
   {
    "expression": "Lệnh 11 bit, địa chỉ 4 bit: opcode hai địa chỉ = 11−2×4 = 3 bit",
    "meaning": "Có 8 tiền tố 3 bit. Một thao tác hai địa chỉ sử dụng một tiền tố cùng toàn bộ 256 cặp địa chỉ."
   },
   {
    "expression": "Nếu k tiền tố dùng cho hai địa chỉ: N₂=k; N₁=(8−k)×16; 1≤k≤7",
    "meaning": "Mỗi tiền tố còn lại mở rộng thêm 4 bit thành 16 opcode một địa chỉ. Công thức giả sử dùng hết mã, các dạng không chồng lấn và mỗi opcode hỗ trợ mọi địa chỉ 4 bit."
   },
   {
    "expression": "N_tổng = k+16(8−k) = 128−15k",
    "meaning": "Với cả hai dạng tồn tại và dùng hết không gian mã, tổng nhỏ nhất tại k=7 là 23; số thao tác một địa chỉ lớn nhất tại k=1 là 112."
   }
  ],
  "example": {
   "problem": "Mã mở rộng 11 bit có hai dạng một/hai địa chỉ 4 bit. Cả hai tồn tại. Tìm số thao tác một địa chỉ tối đa.",
   "steps": [
    "Hai địa chỉ chiếm 8 bit nên còn 3 bit tiền tố, có 8 tiền tố.",
    "Dành tối thiểu 1 tiền tố cho ít nhất một thao tác hai địa chỉ.",
    "Còn 7 tiền tố cho dạng một địa chỉ.",
    "Mỗi tiền tố được thêm 4 bit opcode, tạo 16 thao tác; 7×16=112."
   ],
   "answer": "112 thao tác một địa chỉ."
  },
  "method": [
   "Hỏi ISA thì tìm quy tắc phần mềm cần biết để chạy lệnh.",
   "Hỏi cách làm mạch, pipeline, cache thì xét vi kiến trúc; hỏi quạt, tản nhiệt thì xét thiết kế sản phẩm.",
   "Với bài opcode mở rộng, trừ số bit toán hạng khỏi độ dài lệnh, rồi vẽ cách dành tiền tố.",
   "Kiểm tra cả hai dạng có tồn tại và không đếm tiền tố mở rộng thành một thao tác riêng."
  ],
  "traps": [
   "Cùng ISA không buộc cùng mạch hoặc cùng tốc độ.",
   "ISA không bắt buộc dùng một hệ điều hành duy nhất.",
   "Số thao tác khác số chuỗi lệnh máy: mỗi thao tác còn có nhiều cách chọn toán hạng.",
   "Không dùng hết cả 8 tiền tố cho dạng hai địa chỉ nếu đề yêu cầu có dạng một địa chỉ."
  ]
 },
 {
  "id": "mips-addressing",
  "title": "Phân biệt hằng, thanh ghi và địa chỉ bộ nhớ",
  "chapters": [
   9,
   10
  ],
  "basics": [
   "Toán hạng là dữ liệu mà phép toán sử dụng. Chế độ định địa chỉ nói cách chỉ ra hoặc tìm dữ liệu ấy; nó không nói RAM lớn bao nhiêu hay CPU có bao nhiêu nhịp mỗi giây.",
   "Immediate nghĩa là hằng có ngay trong lệnh, như số 7 của addi $t0,$t1,7. Register addressing nghĩa là lệnh chỉ số hiệu thanh ghi và CPU lấy giá trị ở thanh ghi đó, như $t1 trong add.",
   "Định địa chỉ gián tiếp tìm dữ liệu qua một địa chỉ được lưu ở nơi khác, thường là thanh ghi. Với base+offset của MIPS, thanh ghi giữ địa chỉ mốc, còn hằng trong lệnh là độ dời tính bằng byte.",
   "Bộ nhớ đánh địa chỉ theo byte: hai địa chỉ liên tiếp cách một byte. Một phần tử word MIPS32 chiếm bốn byte liên tiếp, nên chỉ số mảng tăng 1 thì địa chỉ đầu phần tử tăng 4.",
   "Mảng A có 40 phần tử được đánh chỉ số 0 đến 39. Địa chỉ đầu A[39] khác địa chỉ byte cuối của nó và khác địa chỉ ngay sau mảng. lw thông thường cần địa chỉ căn hàng 4 byte; đề nói đọc không căn hàng phải có cơ chế thích hợp như giả lệnh hỗ trợ."
  ],
  "formulas": [
   {
    "expression": "Địa chỉ A[i] = base + i×kích_thước_phần_tử",
    "meaning": "base và kích thước tính theo byte; với word MIPS32, kích thước là 4."
   },
   {
    "expression": "Một word bắt đầu tại x chiếm các byte x,x+1,x+2,x+3",
    "meaning": "Địa chỉ đầu phần tử là x; byte cuối là x+3."
   },
   {
    "expression": "Số byte trong đoạn từ L đến H, kể cả hai đầu = H−L+1",
    "meaning": "Dùng khi đếm các byte khác nhau, tránh đếm lại phần các lượt đọc chồng lên nhau."
   }
  ],
  "example": {
   "problem": "Mảng 40 word bắt đầu ở 1000. A[39] nằm ở đâu?",
   "steps": [
    "Một word dài 32/8=4 byte.",
    "A[39] cách A[0] đúng 39 phần tử: 39×4=156 byte.",
    "Cộng với mốc: 1000+156=1156.",
    "Phần tử chiếm các byte 1156 đến 1159; sau mảng là 1160."
   ],
   "answer": "Địa chỉ đầu A[39] là 1156."
  },
  "method": [
   "Xác định đề đang cho giá trị hay địa chỉ.",
   "Đổi kích thước dữ liệu về byte.",
   "Nhân chỉ số với kích thước rồi cộng mốc.",
   "Nếu nhiều lượt đọc trùng vùng, hợp các khoảng địa chỉ trước khi đếm byte khác nhau."
  ],
  "traps": [
   "Chỉ số thanh ghi 9 và giá trị 42 trong thanh ghi là hai số có vai trò khác nhau.",
   "Không cộng 39 byte cho phần tử thứ 39 của mảng word.",
   "Mười lần đọc 4 byte không nhất thiết đọc 40 byte khác nhau."
  ]
 },
 {
  "id": "mips-formats",
  "title": "Các trường bit R, I, J và địa chỉ nhảy",
  "chapters": [
   9
  ],
  "basics": [
   "Trong mô hình MIPS32 cổ điển ở đây, mỗi lệnh dài 32 bit, tức 4 byte. Opcode là trường nhận diện nhóm thao tác. Các dạng R, I, J sắp xếp những trường bit khác nhau nhưng đều dài 32 bit.",
   "R-type gồm opcode 6 bit, rs 5 bit, rt 5 bit, rd 5 bit, shamt 5 bit và funct 6 bit. add dùng rs và rt làm nguồn, rd làm đích; funct phân biệt phép cộng với các phép R khác. shamt là lượng dịch cho những lệnh dịch có dùng trường này.",
   "I-type gồm opcode 6 bit, rs 5 bit, rt 5 bit và immediate 16 bit. addi dùng hằng để cộng; lw/sw dùng độ lệch địa chỉ; beq/bne dùng độ lệch nhánh. Độ rộng trường giống nhau nhưng ý nghĩa phụ thuộc tên lệnh.",
   "Nhánh beq/bne lấy PC+4 làm mốc. Immediate nhánh là số có dấu, đếm đơn vị word 4 byte; đổi sang byte bằng nhân 4. Nếu không lấy nhánh thì đi đến PC+4 trong mô hình bỏ qua delay slot.",
   "J-type gồm opcode 6 bit và chỉ số đích 26 bit. Địa chỉ j được ghép bằng 4 bit cao của PC+4, rồi 26 bit đích, rồi hai bit 0. Ghép bit khác với cộng offset có dấu; j trực tiếp bị giới hạn bởi 4 bit cao ấy.",
   "Một số MIPS cổ điển có delay slot: lệnh ngay sau nhánh hoặc nhảy còn được thực hiện. Những bài ghi không delay slot dùng mô hình đơn giản khác; phải giữ đúng giả thiết của từng đề. Các công thức tạo địa chỉ nhánh và J nêu ở đây vẫn dùng PC+4."
  ],
  "formulas": [
   {
    "expression": "R: 6+5+5+5+5+6=32; I: 6+5+5+16=32; J: 6+26=32",
    "meaning": "Kiểm tra tổng số bit của từng dạng; số bit thanh ghi là 5 vì có 32 chỉ số."
   },
   {
    "expression": "Đích nhánh = PC+4 + 4×sign_extend(imm16)",
    "meaning": "PC là địa chỉ byte của chính lệnh nhánh, imm16 có dấu từ −32768 đến 32767."
   },
   {
    "expression": "Offset nhánh theo byte ∈ [−131072,131068], bước 4",
    "meaning": "Nhân hai đầu miền số có dấu 16 bit với 4; miền này đo tương đối từ PC+4."
   },
   {
    "expression": "Đích j = ((PC+4) AND 0xF0000000) OR (index26 << 2)",
    "meaning": "Lấy 4 bit cao của PC+4, ghép chỉ số đích đã dịch trái 2 bit; hai bit thấp cuối cùng đều bằng 0."
   }
  ],
  "example": {
   "problem": "beq ở PC=100, lấy nhánh với immediate=3. Đích theo byte?",
   "steps": [
    "Lấy mốc lệnh sau: 100+4=104.",
    "Đổi độ lệch 3 word thành 3×4=12 byte.",
    "Cộng độ lệch vào mốc: 104+12=116.",
    "Kiểm tra ngược: (116−104)/4=3 đúng immediate."
   ],
   "answer": "Đích là địa chỉ byte 116."
  },
  "method": [
   "Nhận dạng lệnh: add→R; addi,lw,sw,beq,bne→I; j→J.",
   "Viết đủ số bit của các trường và kiểm tra tổng bằng 32.",
   "Với nhánh, xác định có lấy nhánh không rồi tính PC+4 trước.",
   "Với j, dùng ghép bit và kiểm tra hai bit thấp bằng 0.",
   "Kiểm tra đơn vị byte/word và giả thiết delay slot."
  ],
  "traps": [
   "Đích nhánh 112 ở bài PC=100, imm=3 là do quên mốc PC+4.",
   "Immediate 16 bit không có nghĩa mọi lệnh I đều mở rộng dấu: ori mở rộng bằng 0.",
   "J không lấy 4 bit cao của chính PC khi PC+4 vượt ranh giới vùng.",
   "Bước nhánh là 4 byte, không phải mỗi byte trong khoảng đều đến được."
  ]
 },
 {
  "id": "mips-bits",
  "title": "Mặt nạ AND, đảo bit XOR và ghép hằng 32 bit",
  "chapters": [
   9
  ],
  "basics": [
   "Mỗi chữ số hệ mười sáu biểu diễn 4 bit; F là 1111. Một word 32 bit viết đủ bằng 8 chữ số hex. Chữ số bên phải biểu diễn các bit thấp nhất.",
   "AND xử lý từng cặp bit: chỉ khi cả hai là 1 thì kết quả là 1. Vì x AND 1=x và x AND 0=0, mặt nạ đặt 1 tại vị trí muốn giữ và 0 tại vị trí muốn xóa.",
   "XOR cho 1 khi hai bit khác nhau. Vì 0 XOR 1=1 và 1 XOR 1=0, XOR với 1 đảo bit; XOR với 0 giữ bit. Muốn đảo cả word phải dùng đủ 32 bit 1.",
   "OR cho 1 nếu ít nhất một đầu vào là 1. Vì x OR 0=x, có thể ghép hai vùng bit không chồng nhau bằng OR mà giữ vùng còn lại.",
   "lui đặt hằng 16 bit vào nửa cao của thanh ghi, nửa thấp thành 0. ori lấy hằng 16 bit mở rộng bằng 0 rồi OR với nguồn. Do đó lui và ori có thể ghép hai nửa của một hằng 32 bit mà không cộng nhớ giữa hai nửa."
  ],
  "formulas": [
   {
    "expression": "Mặt nạ giữ k bit thấp = 2^k−1",
    "meaning": "Với k=12, mặt nạ là 4095 = 0x00000FFF, gồm 12 bit 1 thấp và 20 bit 0 cao."
   },
   {
    "expression": "Đảo word x = x XOR 0xFFFFFFFF",
    "meaning": "Tám chữ F chứa 8×4=32 bit 1."
   },
   {
    "expression": "lui H; ori L → (H << 16) OR L",
    "meaning": "H và L là hai hằng 16 bit; ori thêm 0 ở phía trên L trước khi OR."
   }
  ],
  "example": {
   "problem": "Chạy lui $t0,0xAAAA rồi ori $t0,$t0,0xF0F0.",
   "steps": [
    "lui tạo 0xAAAA0000 trong $t0.",
    "ori mở rộng 0xF0F0 thành 0x0000F0F0.",
    "OR hai vùng: 0xAAAA0000 OR 0x0000F0F0 = 0xAAAAF0F0."
   ],
   "answer": "$t0=0xAAAAF0F0."
  },
  "method": [
   "Ghi rõ độ rộng 32 bit.",
   "Đánh dấu vùng bit cần giữ, xóa hoặc đảo.",
   "Chọn AND để lọc, XOR để đảo, OR để đặt hoặc ghép bit.",
   "Kiểm tra mỗi chữ F ứng với 4 bit và viết đủ các số 0 phía cao khi cần."
  ],
  "traps": [
   "0xFFFFF000 giữ phần cao, ngược với yêu cầu giữ 12 bit thấp.",
   "XOR với 1 chỉ đảo bit thấp nhất.",
   "ori không mở rộng dấu của hằng 0xF0F0.",
   "Không đảo thứ tự hai nửa thành 0xF0F0AAAA."
  ]
 },
 {
  "id": "mips-loops",
  "title": "Theo dõi nhánh, vòng lặp, số lệnh và CPI",
  "chapters": [
   9,
   10
  ],
  "basics": [
   "beq nhảy khi hai giá trị bằng nhau; bne nhảy khi khác nhau; j nhảy vô điều kiện trong phạm vi biểu diễn được. Lệnh nhánh chỉ so sánh và chọn đường chạy, không tự cộng hoặc trừ biến đếm.",
   "Một lượt lặp phải được theo dõi theo đúng thứ tự: tính dữ liệu, cập nhật biến đếm, rồi kiểm tra nếu mã viết như vậy. Ví dụ giảm 20 xuống 19 rồi beq với 0 sẽ không quay lại; không được thay điều kiện bằng ý định tưởng tượng của người viết.",
   "Số lệnh tĩnh là số dòng hoặc lệnh có trong mã; số lệnh động là tổng số lần thực hiện. Một lệnh bne ở cuối vòng được thực hiện cả lần cuối dù điều kiện sai và không quay lại.",
   "CPI là số chu kỳ trung bình cho một lệnh đã thực hiện. Khi các loại lệnh xuất hiện với số lượng khác nhau, phải cộng chu kỳ theo từng nhóm rồi chia cho tổng số lệnh, không lấy trung bình đơn giản các CPI.",
   "Giả lệnh có thể dịch thành nhiều lệnh máy. Nếu đề quy ước mỗi dòng ulw là một lệnh thì dùng đúng quy ước để đếm; khi đo lệnh máy thực tế phải xem mã sau hợp dịch. Các bài chỉ rõ không delay slot bỏ việc chạy thêm lệnh ở khe trễ."
  ],
  "formulas": [
   {
    "expression": "N_động = N_khởi_tạo + số_lượt×số_lệnh_mỗi_lượt",
    "meaning": "Dùng khi mọi lượt có cùng đường chạy; nhớ tính nhánh kiểm tra cuối."
   },
   {
    "expression": "Chu kỳ = Σ(N_i×CPI_i); CPI = Chu kỳ / ΣN_i",
    "meaning": "N_i là số lần chạy nhóm lệnh i, CPI_i là số chu kỳ mỗi lệnh của nhóm theo giả thiết đề."
   },
   {
    "expression": "Lặp i từ 0 đến n−1 có n lượt; 0+1+...+(n−1)=n(n−1)/2",
    "meaning": "Đếm cả hai đầu khi xác định số lượt; chỉ cộng các giá trị thực sự xuất hiện trước khi thoát."
   }
  ],
  "example": {
   "problem": "Có 11 lệnh một chu kỳ và 4 lệnh bne bốn chu kỳ. CPI?",
   "steps": [
    "Đếm lệnh động: 11+4=15.",
    "Nhóm đầu tốn 11×1=11 chu kỳ.",
    "Nhóm bne tốn 4×4=16 chu kỳ; tổng 27.",
    "Chia 27/15=1,8 chu kỳ/lệnh."
   ],
   "answer": "CPI=1,8."
  },
  "method": [
   "Ghi các giá trị khởi tạo.",
   "Lập vài lượt đầu với giá trị trước và sau cập nhật.",
   "Thử điều kiện đúng ở vị trí kiểm tra, kể cả lần thoát.",
   "Đếm lượt chạy từng lệnh rồi mới cộng số lệnh hoặc số chu kỳ.",
   "Đối chiếu quy ước delay slot và giả lệnh trước khi kết luận."
  ],
  "traps": [
   "beq khác bne; tên nhãn Loop không bảo đảm sẽ lặp nhiều lần.",
   "Nhánh không lấy vẫn là một lệnh đã thực hiện.",
   "Vòng i=0 đến 9 có 10 lượt.",
   "27 chu kỳ không phải CPI nếu chương trình có 15 lệnh."
  ]
 },
 {
  "id": "numbers-foundation",
  "title": "Đọc chữ số, cơ số và giá trị theo vị trí",
  "chapters": [
   0,
   1
  ],
  "basics": [
   "Chữ số là một ký hiệu dùng để ghi số. Giá trị của cả số phụ thuộc cả ký hiệu lẫn vị trí của nó.",
   "Cơ số là số ký hiệu chữ số được dùng. Hệ 2 dùng 0, 1; hệ 8 dùng 0 đến 7; hệ 10 dùng 0 đến 9; hệ 16 dùng 0 đến 9 và A đến F.",
   "Trong hệ 16, A, B, C, D, E, F lần lượt là 10, 11, 12, 13, 14, 15. Chữ F là một chữ số, dù viết bằng chữ cái.",
   "Trọng số là giá trị của một hàng. Từ phải sang trái, hệ 10 có 1, 10, 100; hệ 2 có 1, 2, 4, 8; hệ 8 có 1, 8, 64; hệ 16 có 1, 16, 256.",
   "Số mũ cho biết số lần nhân cùng một số: 2³ = 2 × 2 × 2 = 8. Mọi cơ số khác 0 đều có lũy thừa mũ 0 bằng 1.",
   "Số 0 đứng đầu phần nguyên không đổi giá trị: 00101₂ và 101₂ đều bằng 5. Số 0 ở giữa giữ chỗ cho một hàng nên thường không được bỏ."
  ],
  "formulas": [
   {
    "expression": "Giá trị = tổng (chữ số × trọng số của hàng)",
    "meaning": "Nhân từng chữ số với giá trị hàng của nó rồi cộng; các phép tính thực hiện trong hệ 10."
   },
   {
    "expression": "Các chữ số hợp lệ trong cơ số b có giá trị từ 0 đến b − 1",
    "meaning": "Cơ số 8 không có chữ số 8; đủ 8 đơn vị thì chuyển một đơn vị lên hàng kế."
   }
  ],
  "example": {
   "problem": "Vì sao 17₈ bằng 15₁₀?",
   "steps": [
    "Chỉ số 8 cho biết đây là hệ bát phân.",
    "Hai hàng từ trái qua phải có trọng số 8 và 1.",
    "Tính 1 × 8 = 8; 7 × 1 = 7; 8 + 7 = 15."
   ],
   "answer": "17₈ = 15₁₀."
  },
  "method": [
   "Xác định cơ số trước khi đọc giá trị.",
   "Kiểm tra từng chữ số có hợp lệ không.",
   "Ghi trọng số từ hàng đơn vị bên phải, mỗi bước nhân với cơ số.",
   "Nhân từng chữ số với đúng trọng số rồi cộng."
  ],
  "traps": [
   "Đọc 10 trong mọi hệ là mười: 10₂ = 2, 10₈ = 8 và 10₁₆ = 16.",
   "Cho rằng cơ số 8 dùng các chữ số từ 0 đến 8; như vậy có tới 9 ký hiệu.",
   "Bỏ số 0 ở giữa làm các chữ số bên trái chuyển sang hàng khác."
  ]
 },
 {
  "id": "numbers-binary",
  "title": "Đổi nhị phân bằng trọng số và phép chia có dư",
  "chapters": [
   1
  ],
  "basics": [
   "Bit là một chữ số nhị phân, chỉ nhận 0 hoặc 1. Trong số không dấu, mọi trọng số đều dương.",
   "Các trọng số nhị phân từ phải qua trái là 1, 2, 4, 8, 16, 32, 64, 128, 256, 512, 1024, 2048.",
   "Bit 1 nghĩa là lấy trọng số ở hàng đó; bit 0 nghĩa là không lấy nhưng vẫn giữ hàng.",
   "Chia có dư nghĩa là số bị chia = số chia × thương + dư. Chia cho 2 chỉ có thể dư 0 hoặc 1.",
   "Khi đổi số nguyên hệ 10 sang hệ 2, số dư đầu tiên là bit cuối cùng; đọc các số dư từ dưới lên."
  ],
  "formulas": [
   {
    "expression": "N = 2 × thương + dư; dư thuộc {0, 1}",
    "meaning": "Dùng phép chia liên tiếp để tìm từng bit, bắt đầu từ hàng đơn vị."
   }
  ],
  "example": {
   "problem": "Đổi 13₁₀ sang nhị phân.",
   "steps": [
    "13 = 2 × 6 + 1: ghi dư 1.",
    "6 = 2 × 3 + 0: ghi dư 0.",
    "3 = 2 × 1 + 1; 1 = 2 × 0 + 1: dừng khi thương bằng 0.",
    "Đọc dư ngược lại: 1101. Kiểm tra 8 + 4 + 1 = 13."
   ],
   "answer": "13₁₀ = 1101₂."
  },
  "method": [
   "Đổi từ hệ 2 sang hệ 10: đặt trọng số, chỉ cộng những hàng có bit 1.",
   "Đổi từ hệ 10 sang hệ 2: chia liên tiếp cho 2, ghi rõ thương và dư, đọc dư từ cuối về đầu.",
   "Có thể tách số thành tổng các lũy thừa của 2: lấy trọng số lớn nhất còn vừa, trừ rồi tiếp tục.",
   "Kiểm tra bằng cách đổi kết quả về số ban đầu."
  ],
  "traps": [
   "Đọc dư từ trên xuống sẽ đảo vị trí bit.",
   "Đếm số bit 1 thay vì cộng trọng số: 1001 có hai bit 1 nhưng bằng 9.",
   "Bỏ hàng 0 giữa số: 1001 không thể viết thành 11.",
   "Thấy bit đầu bằng 1 rồi cho là số âm dù đề yêu cầu không dấu."
  ]
 },
 {
  "id": "numbers-octhex",
  "title": "Bát phân, thập lục phân và cách nhóm bit",
  "chapters": [
   1
  ],
  "basics": [
   "Bát phân có cơ số 8 = 2³ nên mỗi chữ số bát phân ứng với đúng 3 bit.",
   "Thập lục phân, còn gọi là hex, có cơ số 16 = 2⁴ nên mỗi chữ số hex ứng với đúng 4 bit.",
   "Nhóm bit của số nguyên bắt đầu từ bên phải. Nếu nhóm đầu bên trái thiếu bit, thêm 0 ở bên trái cho đủ.",
   "Đổi từng chữ số bát phân sang nhị phân phải giữ đủ 3 bit cho mọi nhóm ở giữa. Ví dụ 2 thành 010, 0 thành 000.",
   "Tiền tố 0x cho biết cách ghi hệ 16: 0xFF là FF₁₆, không phải chữ số 0 nhân với x.",
   "Đổi số nguyên hệ 10 sang hệ 8 hoặc 16 dùng phép chia liên tiếp cho cơ số đích và đọc số dư ngược lại."
  ],
  "formulas": [
   {
    "expression": "1 chữ số bát phân ↔ 3 bit; 1 chữ số hex ↔ 4 bit",
    "meaning": "Nhóm bit giúp đổi trực tiếp mà không cần đi qua hệ 10."
   },
   {
    "expression": "N = b × thương + dư, với 0 ≤ dư < b",
    "meaning": "Với b bằng 8 hoặc 16, dư là chữ số cuối của số cần tìm; dư 10–15 viết A–F trong hex."
   }
  ],
  "example": {
   "problem": "Đổi 10110₂ sang bát phân và hex.",
   "steps": [
    "Nhóm ba bit từ phải: 010 | 110. Nhóm đầu được thêm một số 0 bên trái.",
    "010 = 2; 110 = 4 + 2 = 6, nên được 26₈.",
    "Nhóm bốn bit từ phải: 0001 | 0110, đọc thành 16₁₆.",
    "Kiểm tra: 2 × 8 + 6 = 22; 1 × 16 + 6 = 22."
   ],
   "answer": "10110₂ = 26₈ = 16₁₆."
  },
  "method": [
   "Đổi nhị phân sang bát phân hoặc hex: nhóm từ phải rồi đổi từng nhóm.",
   "Đổi chiều ngược: mỗi chữ số thành đủ 3 hoặc 4 bit rồi ghép đúng thứ tự.",
   "Chỉ bỏ các bit 0 thừa ở đầu toàn bộ kết quả.",
   "Đổi về hệ 10 bằng trọng số để kiểm tra độc lập."
  ],
  "traps": [
   "Nhóm từ trái có thể làm sai hàng đơn vị.",
   "Viết mỗi chữ số bát phân bằng số bit tùy ý sẽ làm mất ranh giới nhóm.",
   "Nhầm A = 11; thực ra A = 10 và F = 15.",
   "Viết số dư 13 thành hai ký tự 13 trong hex; phải viết một ký tự D."
  ]
 },
 {
  "id": "numbers-bcd",
  "title": "BCD 8421: giữ riêng từng chữ số thập phân",
  "chapters": [
   1
  ],
  "basics": [
   "BCD 8421 là cách mã hóa từng chữ số thập phân bằng một nhóm 4 bit. Tên 8421 là trọng số trong từng nhóm.",
   "Trong một nhóm, từ trái qua phải là 8, 4, 2, 1. Ví dụ 0110 = 0 × 8 + 1 × 4 + 1 × 2 + 0 × 1 = 6.",
   "Chỉ các nhóm 0000 đến 1001 hợp lệ vì chữ số thập phân chỉ có 0 đến 9. Các nhóm 1010 đến 1111 không phải chữ số BCD 8421.",
   "BCD của 12 là 0001 0010. Nhị phân thuần của 12 là 1100: hai cách mã hóa có ý nghĩa khác nhau.",
   "BCD đóng gói chứa hai chữ số trong một byte 8 bit. Nếu có bit hoặc nửa byte dành cho dấu, phải trừ phần đó; các bài ở đây đã nói không bit dấu.",
   "Một chữ số 0 vẫn cần nhóm 0000 để giữ hàng, chẳng hạn 104 viết 0001 0000 0100."
  ],
  "formulas": [
   {
    "expression": "Số bit BCD = 4 × số chữ số thập phân",
    "meaning": "Áp dụng khi giữ cố định mọi chữ số và không dành thêm chỗ cho dấu."
   },
   {
    "expression": "Số chữ số BCD đóng gói = 2 × số byte",
    "meaning": "Mỗi byte chia thành hai nhóm 4 bit, mỗi nhóm là một chữ số. Áp dụng khi mọi nửa byte đều chứa chữ số, không có phần dành cho dấu hoặc đệm."
   }
  ],
  "example": {
   "problem": "Viết 209₁₀ bằng BCD 8421.",
   "steps": [
    "Tách 209 thành ba chữ số 2, 0, 9.",
    "2 = 2 nên viết 0010; 0 viết 0000; 9 = 8 + 1 nên viết 1001.",
    "Ghép theo thứ tự: 0010 0000 1001.",
    "Đọc lại từng nhóm được 2, 0, 9; tổng cộng 3 × 4 = 12 bit."
   ],
   "answer": "0010 0000 1001 (BCD 8421)."
  },
  "method": [
   "Xác định đề yêu cầu BCD, không đổi cả số như nhị phân thuần.",
   "Tách từng chữ số, đổi mỗi chữ số thành đủ 4 bit.",
   "Khi giải mã, đọc độc lập từng nhóm rồi ghép chữ số theo hàng thập phân.",
   "Kiểm tra mọi nhóm đều không vượt 9 và số nhóm bằng số chữ số."
  ],
  "traps": [
   "Lấy giá trị nhị phân của toàn bộ chuỗi BCD.",
   "Bỏ nhóm 0000 của chữ số 0 ở giữa.",
   "Dùng F = 15 làm chữ số lớn nhất; BCD chỉ đến 9.",
   "Dùng 10 bit cho ba chữ số BCD vì nhầm với nhị phân thuần."
  ]
 },
 {
  "id": "numbers-complements",
  "title": "Dấu, bù 1 và bù 2 trên một độ rộng cố định",
  "chapters": [
   1
  ],
  "basics": [
   "Độ rộng n bit là số vị trí được giữ cố định. Thêm hoặc bỏ bit dấu có thể đổi cách hiểu giá trị.",
   "MSB là bit đầu bên trái của cách viết thông thường; LSB là bit cuối bên phải. MSB quyết định dấu trong các cách biểu diễn số nguyên có dấu thông dụng.",
   "Dấu và trị tuyệt đối dùng MSB làm dấu: 0 cho dấu cộng, 1 cho dấu trừ; các bit còn lại ghi độ lớn. Với độ lớn bằng 0, có cả +0 và −0.",
   "Lấy bù 1 của một chuỗi là đảo từng bit 0 thành 1 và 1 thành 0, giữ nguyên số bit.",
   "Lấy bù 2 của một chuỗi là đảo tất cả bit rồi cộng 1, chỉ giữ đúng n bit. Đây là phép đổi dấu trong bù 2 khi giá trị đối còn nằm trong miền biểu diễn.",
   "Trong bù 2, MSB mang trọng số âm. Với 8 bit, các trọng số từ trái qua phải là −128, 64, 32, 16, 8, 4, 2, 1.",
   "Bù 2 chỉ có một số 0 là toàn bit 0; chuỗi toàn bit 1 là −1."
  ],
  "formulas": [
   {
    "expression": "Giá trị bù 2 n bit có MSB = 1: U − 2ⁿ",
    "meaning": "U là giá trị khi tạm đọc cả chuỗi như không dấu; trừ 2ⁿ để được giá trị có dấu."
   },
   {
    "expression": "Miền bù 2 n bit: −2^(n − 1) đến 2^(n − 1) − 1",
    "meaning": "Dấu ^ chỉ phép lũy thừa; tính n − 1 trước khi nâng 2 lên số mũ đó. 8 bit cho −128 đến +127; miền âm có thêm một giá trị vì 0 nằm bên không âm."
   }
  ],
  "example": {
   "problem": "Biểu diễn −5 bằng bù 2 trên 8 bit.",
   "steps": [
    "Viết +5 = 4 + 1 thành 00000101, đủ 8 bit.",
    "Đảo từng bit được 11111010.",
    "Cộng 1: 11111010 + 00000001 = 11111011.",
    "Đọc không dấu: 128 + 64 + 32 + 16 + 8 + 2 + 1 = 251; 251 − 256 = −5."
   ],
   "answer": "11111011 (bù 2, 8 bit)."
  },
  "method": [
   "Ghi rõ độ rộng và cách biểu diễn trước khi xử lý dấu.",
   "Tạo số âm bù 2: viết độ lớn đủ n bit, đảo bit rồi cộng 1.",
   "Đọc số bù 2: nếu MSB bằng 0 thì đọc bình thường; nếu bằng 1 thì dùng trọng số âm hoặc U − 2ⁿ.",
   "Kiểm tra không nhầm với việc chỉ đổi bit dấu của dấu và trị tuyệt đối."
  ],
  "traps": [
   "Chỉ đảo bit rồi kết luận đã có bù 2.",
   "Đọc 11111111 thành 255 khi đề yêu cầu bù 2.",
   "Đọc bù 2 như một bit dấu ghép với bảy bit độ lớn.",
   "Lấy đối của −128 trên 8 bit rồi mong được +128: giá trị đó không biểu diễn được."
  ]
 },
 {
  "id": "numbers-capacity",
  "title": "Bit, byte, số lượng mã và địa chỉ bắt đầu từ 0",
  "chapters": [
   1
  ],
  "basics": [
   "Một byte gồm 8 bit. Ký hiệu B thường dùng cho byte, b cho bit; phải đọc rõ đơn vị trong đề.",
   "Mỗi bit có hai khả năng độc lập. Thêm một bit làm số mẫu có thể có tăng gấp đôi.",
   "n bit không dấu có 2ⁿ mẫu, đánh số từ 0 đến 2ⁿ − 1. Số lượng mẫu và giá trị lớn nhất khác nhau một đơn vị.",
   "Địa chỉ là nhãn dùng chọn ô nhớ. 20 bit địa chỉ có thể chọn 2²⁰ ô nếu mỗi mã chọn một ô; chưa biết kích thước ô thì chưa kết luận dung lượng theo byte.",
   "Nếu ô thứ nhất có địa chỉ 0 thì ô thứ k có địa chỉ k − 1.",
   "Cần số bit tối thiểu cho 0 đến M thì phải đủ M + 1 mẫu; thử các lũy thừa của 2 đến khi vừa đủ."
  ],
  "formulas": [
   {
    "expression": "Số bit = 8 × số byte",
    "meaning": "Đổi dung lượng từ byte sang bit."
   },
   {
    "expression": "Số mẫu = 2ⁿ; số không dấu lớn nhất = 2ⁿ − 1",
    "meaning": "n là số bit; số 0 cũng chiếm một mẫu."
   },
   {
    "expression": "2ⁿ ≥ M + 1",
    "meaning": "Chọn n nguyên nhỏ nhất thỏa điều kiện để chứa mọi số từ 0 đến M."
   }
  ],
  "example": {
   "problem": "Cần tối thiểu bao nhiêu bit không dấu để ghi 0 đến 999?",
   "steps": [
    "Có 999 − 0 + 1 = 1000 giá trị.",
    "9 bit có 2⁹ = 512 mẫu, chỉ đến 511 nên chưa đủ.",
    "10 bit có 2¹⁰ = 1024 mẫu, đến 1023 nên đủ.",
    "Vì 9 bit chưa đủ còn 10 bit đủ, tối thiểu là 10 bit."
   ],
   "answer": "10 bit."
  },
  "method": [
   "Xác định cần đếm mẫu, tìm giá trị lớn nhất hay đổi đơn vị.",
   "Giữ đơn vị rõ ràng trong mọi phép tính.",
   "Nếu chỉ số bắt đầu từ 0, trừ 1 khi đổi số thứ tự sang địa chỉ.",
   "Dùng 4 bit cho mỗi chữ số hex để đối chiếu độ dài."
  ],
  "traps": [
   "Trả lời 256 là số lớn nhất của 8 bit không dấu.",
   "Lấy số byte làm số bit mà quên nhân 8.",
   "Suy ra 2²⁰ byte chỉ từ 20 bit địa chỉ dù đề chưa cho mỗi ô một byte.",
   "Đổi ô thứ 256 thành 0x100 dù đánh địa chỉ từ 0."
  ]
 },
 {
  "id": "numbers-codes",
  "title": "Mã Gray, Excess-3 và ASCII",
  "chapters": [
   1
  ],
  "basics": [
   "Mã là quy ước gán chuỗi bit cho một đối tượng; muốn giải mã phải biết quy ước.",
   "Dãy Gray phản xạ chuẩn sắp mã để hai mã liền kề chỉ khác đúng một bit. Thứ tự này khác đếm nhị phân tự nhiên.",
   "Đảo thứ tự dãy nghĩa là đọc các phần tử từ cuối về đầu; khác với đảo từng bit trong mỗi phần tử.",
   "Excess-3 mã hóa mỗi chữ số thập phân bằng cách cộng 3 vào chữ số rồi viết tổng bằng 4 bit.",
   "ASCII gán số cho ký tự. ASCII chuẩn dùng 7 bit, thường lưu mỗi ký tự trong một byte với bit cao bằng 0.",
   "Chữ hoa và chữ thường có mã khác nhau; H có mã 72₁₀ = 48₁₆, còn h có mã 104₁₀ = 68₁₆."
  ],
  "formulas": [
   {
    "expression": "Mã Excess-3 của d = dạng nhị phân 4 bit của (d + 3)",
    "meaning": "d là một chữ số từ 0 đến 9; tính d + 3 trước rồi mới đổi tổng sang nhị phân 4 bit. Không áp dụng cộng 3 cho cả số nhiều chữ số."
   }
  ],
  "example": {
   "problem": "Tạo Gray 2 bit từ Gray 1 bit là 0, 1.",
   "steps": [
    "Giữ thứ tự 0, 1 và thêm tiền tố 0: được 00, 01.",
    "Đảo thứ tự dãy cũ thành 1, 0; thêm tiền tố 1: được 11, 10.",
    "Ghép hai nửa thành 00, 01, 11, 10.",
    "Các bước 00→01, 01→11, 11→10 đều chỉ đổi một bit."
   ],
   "answer": "00, 01, 11, 10."
  },
  "method": [
   "Xác định tên mã và đối tượng đang mã hóa.",
   "Gray phản xạ: nửa đầu thêm 0, nửa sau đảo thứ tự dãy cũ rồi thêm 1.",
   "Excess-3: cộng 3 trước khi đổi sang 4 bit; giải mã thì đọc nhị phân rồi trừ 3.",
   "ASCII: tra mã từng ký tự đúng hoa/thường, đổi đúng cơ số rồi giữ nguyên thứ tự và số ký tự."
  ],
  "traps": [
   "Đảo bit thay vì đảo thứ tự khi tạo Gray.",
   "Viết BCD 0110 cho Excess-3 của 6; phải mã hóa 6 + 3 = 9.",
   "Ghi mã ASCII thập phân rồi gọi đó là hex.",
   "Bỏ một mã khi một chữ xuất hiện hai lần, như hai chữ L trong HELLO."
  ]
 },
 {
  "id": "numbers-arithmetic",
  "title": "Cộng nhị phân, nhớ sang hàng và phát hiện tràn",
  "chapters": [
   1
  ],
  "basics": [
   "Cộng nhị phân giống cộng hàng dọc, căn thẳng hàng đơn vị bên phải.",
   "Trong một cột nhị phân: 0 + 0 = 0; 0 + 1 = 1; 1 + 1 = 10₂ nên viết 0, nhớ 1 sang cột trái.",
   "Nếu có bit nhớ, 1 + 1 + 1 = 3₁₀ = 11₂: viết 1 và nhớ 1.",
   "Nếu đề không cố định độ rộng, giữ cả bit nhớ cuối. Nếu chỉ có n bit, bit vượt ra ngoài không nằm trong kết quả lưu.",
   "Tràn không dấu xảy ra khi kết quả đúng vượt 2ⁿ − 1. Ví dụ 4 bit: 15 + 1 = 16, cần 5 bit.",
   "Tràn có dấu bù 2 xảy ra khi cộng hai số cùng dấu mà kết quả lưu mang dấu ngược lại. Bit nhớ ra ngoài không tự nó kết luận tràn có dấu.",
   "Với bù 2, phép trừ A − B có thể làm bằng cộng A với bù 2 của B, nhưng vẫn phải kiểm tra miền giá trị."
  ],
  "formulas": [
   {
    "expression": "Tổng một cột = 2 × bit nhớ + bit kết quả",
    "meaning": "Tổng 0 hoặc 1 không nhớ; tổng 2 viết 0 nhớ 1; tổng 3 viết 1 nhớ 1."
   }
  ],
  "example": {
   "problem": "Cộng 0111 và 0001 trên 4 bit; phân biệt không dấu và bù 2.",
   "steps": [
    "Cột đơn vị: 1 + 1 = 2, viết 0 nhớ 1.",
    "Hai cột kế: 1 + 0 + 1 = 2, mỗi cột viết 0 nhớ 1.",
    "Cột trái: 0 + 0 + 1 = 1; kết quả lưu là 1000.",
    "Không dấu: 7 + 1 = 8, nằm trong 0 đến 15 nên không tràn.",
    "Bù 2: 7 + 1 = 8 vượt +7; 1000 bị đọc là −8 nên có tràn có dấu."
   ],
   "answer": "1000; không tràn không dấu, có tràn có dấu."
  },
  "method": [
   "Ghi độ rộng và cách hiểu có dấu hoặc không dấu.",
   "Căn phải, thêm 0 ở đầu khi cần cho các số không âm.",
   "Cộng từng cột từ phải sang trái và ghi rõ bit nhớ.",
   "Nếu không giới hạn độ rộng, viết thêm bit nhớ cuối.",
   "Đổi các số sang hệ 10 để kiểm tra tổng và miền biểu diễn."
  ],
  "traps": [
   "Quên đưa bit nhớ của cột trước vào cột sau.",
   "Bỏ bit nhớ cuối khi đề hỏi tổng đầy đủ.",
   "Cho rằng có carry là luôn tràn có dấu.",
   "Đọc 1101 là 13 trong bài bù 2 4 bit; ở cách hiểu đó nó là −3."
  ]
 },
 {
  "id": "performance-components",
  "title": "Nhận biết từng bộ phận: xử lý, nhớ, lưu trữ, nhập xuất và cấp điện",
  "chapters": [
   7,
   8
  ],
  "basics": [
   "CPU là Central Processing Unit, nghĩa là bộ xử lý trung tâm. Chương trình gồm nhiều lệnh nhỏ. CPU lấy lệnh, giải mã yêu cầu rồi điều khiển các phép xử lý hoặc chuyển dữ liệu. Nó không phải nơi giữ tệp lâu dài hay bộ phận cấp điện cho cả máy.",
   "ALU là Arithmetic Logic Unit, tức khối số học và logic trong CPU. Số học gồm cộng, trừ; logic gồm AND, OR, XOR trên bit. Toán hạng là giá trị đầu vào: với 5 và 3, cộng cho 8; viết 5 = 101 và 3 = 011 thì AND từng bit cho 001, tức 1.",
   "RAM là bộ nhớ làm việc để giữ các phần lệnh và dữ liệu đang dùng. Bộ nhớ chính trong máy tính cá nhân thường là DRAM. Ô DRAM giữ trạng thái bằng điện tích và cần làm tươi định kỳ; mất nguồn đủ lâu thì mất nội dung. Muốn giữ bản nháp qua tắt máy, phải lưu ra thiết bị không mất dữ liệu khi ngắt nguồn.",
   "SSD và HDD là thiết bị lưu trữ giữ được tệp sau khi tắt điện. SSD phổ biến dùng flash và không cần đĩa quay hay đầu đọc chuyển động. HDD dùng mặt đĩa từ quay và đầu từ. RAM là chỗ làm việc đang dùng; ổ lưu trữ giữ bản đã lưu. Khi mở ảnh từ SSD, phần dữ liệu đang sửa được đưa vào RAM.",
   "ROM hoặc flash ROM giữ nội dung qua mất điện nên phù hợp lưu firmware khởi động. Firmware là chương trình đi kèm thiết bị, chẳng hạn BIOS hoặc UEFI. Flash ROM có thể cập nhật theo quy trình thích hợp; chữ ROM ở đây không có nghĩa mọi chip đều tuyệt đối không thể ghi lại. Cache CPU là bộ nhớ nhỏ, nhanh và tạm thời, không dùng thay nơi giữ firmware lâu dài.",
   "GPU là bộ xử lý đồ họa, phù hợp với nhiều phép tính tương tự trên các đỉnh hình học và điểm ảnh. Dựng cảnh 3D cần tính hình từ mô hình, góc nhìn, ánh sáng và vật liệu. GPU đặc biệt phù hợp trong các lựa chọn của bài, dù một số phần mềm cũng có thể dựng hình bằng CPU.",
   "Bo mạch chủ có đế cắm, khe cắm và đường tín hiệu để kết nối linh kiện. PSU là Power Supply Unit, tức bộ nguồn, chuyển điện đầu vào thành điện một chiều phù hợp để cấp cho máy. CPU, RAM và GPU dùng điện do hệ thống nguồn cung cấp; chúng không thay nhiệm vụ PSU.",
   "CPU tỏa nhiệt khi chạy. Khối tản nhiệt dẫn nhiệt ra các lá kim loại có diện tích tiếp xúc lớn với không khí; quạt có thể hỗ trợ đưa nhiệt đi. Thermal throttling là giảm mức hoạt động do giới hạn nhiệt, thường gồm hạ xung hoặc giới hạn công suất, nên máy có thể chậm đi khi nóng. Việc hạ xung cũng có thể có nguyên nhân khác, vì vậy chỉ nhìn xung giảm chưa đủ kết luận là quá nhiệt.",
   "Nhập và xuất được xét theo phía máy tính. Bàn phím đưa ký tự vào máy, chuột đưa thao tác vào máy, máy quét đưa hình trên giấy vào máy. Màn hình thường, máy in và loa đưa kết quả ra ngoài. Màn hình cảm ứng có thêm phần nhập, còn câu hỏi nói màn hình thường nên chỉ xét hiển thị.",
   "Âm thanh số là các mẫu số được lưu và xử lý trong máy. Card âm thanh có DAC, tức bộ chuyển đổi số sang tương tự, để tạo tín hiệu điện biến đổi theo thời gian đưa ra đường âm thanh analog. CPU có thể giải mã tệp và RAM có thể giữ mẫu nhạc, nhưng vẫn cần mạch xuất phù hợp.",
   "Phần cứng là linh kiện vật lý như CPU, RAM và bo mạch chủ. Phần mềm là chương trình chứa chỉ dẫn. Hệ điều hành là phần mềm quản lý tài nguyên và hỗ trợ ứng dụng; có thể thay hệ điều hành mà giữ nguyên bộ linh kiện."
  ],
  "formulas": [],
  "example": {
   "problem": "Bạn mở ảnh đã lưu trên SSD, sửa ảnh rồi máy mất điện trước khi lưu. SSD, RAM và CPU đã có những vai trò nào; phần sửa chỉ có trong DRAM có còn được bảo đảm giữ lại không?",
   "steps": [
    "SSD giữ bản ảnh đã lưu trước khi mở và vẫn giữ bản đó khi tắt nguồn.",
    "RAM giữ phần dữ liệu đang được dùng để sửa, còn CPU thực thi các lệnh xử lý ảnh.",
    "Nếu các thay đổi chỉ có trong DRAM thì chúng mất khi nguồn ngắt đủ lâu vì DRAM không còn được làm tươi.",
    "Bản trên SSD vẫn là bản đã lưu gần nhất; không có giả thiết tự lưu nên không được coi phần sửa đã được ghi xuống ổ."
   ],
   "answer": "SSD giữ bản lưu, RAM giữ dữ liệu làm việc, CPU thực thi lệnh; các thay đổi chỉ có trong DRAM không được giữ qua mất nguồn."
  },
  "method": [
   "Xác định đề đang hỏi hành động nào: tính toán, tạm giữ, giữ lâu dài, kết nối, cấp điện, tản nhiệt, nhập hay xuất.",
   "Ghép hành động với vai trò chính của bộ phận; không chọn chỉ vì bộ phận đó cũng tham gia gián tiếp vào công việc.",
   "Nếu hỏi dữ liệu còn sau tắt điện, kiểm tra loại bộ nhớ có mất nội dung khi ngắt nguồn hay không.",
   "Nếu hỏi tên viết tắt, ghép đúng từng từ của tên chuẩn rồi đọc lại nghĩa của cả cụm.",
   "Nếu câu có chữ KHÔNG, xác định nhóm của từng lựa chọn trước khi chọn phần tử nằm ngoài nhóm."
  ],
  "traps": [
   "RAM và SSD cùng chứa dữ liệu nhưng khác vai trò và khả năng giữ dữ liệu qua mất điện.",
   "Màn hình hiển thị kết quả không có nghĩa nó là bộ phận thực thi chương trình tạo kết quả.",
   "Bộ nguồn đủ mạnh là điều kiện hoạt động, không thay GPU thực hiện phép dựng hình.",
   "PSU có chữ Supply, không phải Storage; ALU có chữ Logic, không phải Loading.",
   "Với âm thanh analog, phân biệt bước giải mã dữ liệu số và bước DAC tạo tín hiệu đầu ra."
  ]
 },
 {
  "id": "performance-architecture",
  "title": "Lệnh và dữ liệu: Von Neumann, Harvard và ý nghĩa định luật Moore",
  "chapters": [
   7
  ],
  "basics": [
   "Lệnh nói CPU cần làm gì, chẳng hạn cộng hoặc đọc bộ nhớ. Dữ liệu là giá trị được xử lý, chẳng hạn hai số của phép cộng. Cùng là các bit trong máy, nhưng lệnh và dữ liệu đóng hai vai trò khác nhau khi thực thi chương trình.",
   "Mô hình Von Neumann cổ điển giữ lệnh và dữ liệu trong một bộ nhớ chung. CPU có thể đọc cả mã chương trình lẫn các giá trị cần xử lý từ hệ thống nhớ đó. Dùng chung bộ nhớ không có nghĩa tất cả lệnh chạy đồng thời, vì lệnh sau có thể cần kết quả lệnh trước.",
   "Mô hình Harvard thuần tách bộ nhớ lệnh và bộ nhớ dữ liệu, cùng các đường truy cập riêng. Khi một lựa chọn nói lệnh và dữ liệu bắt buộc nằm ở hai bộ nhớ tách biệt, đó là dấu hiệu Harvard thuần. CPU hiện đại có thể kết hợp các cách tổ chức, ví dụ cache lệnh và dữ liệu riêng ở tầng gần lõi nhưng bộ nhớ chính dùng chung; cần đọc đúng chữ cổ điển hoặc thuần trong câu hỏi.",
   "Transistor là linh kiện điện tử nhỏ dùng làm công tắc hoặc khuếch đại. Nhiều transistor ghép lại thành cổng logic, bộ xử lý và các ô nhớ. Số transistor trên chip là số lượng linh kiện được tích hợp, khác với xung nhịp đo số chu kỳ mỗi giây.",
   "Định luật Moore trong bài này là quan sát lịch sử rằng số transistor tích hợp trên chip tăng gần gấp đôi sau khoảng hai năm. Nó mô tả các thế hệ sản phẩm, không làm chip đang dùng tự thêm linh kiện. Nhiệt, điện năng, cấu trúc xử lý và công việc thực tế khiến không thể đổi phát biểu đó thành lời bảo đảm xung hoặc hiệu năng luôn gấp đôi."
  ],
  "formulas": [],
  "example": {
   "problem": "Một máy có mô hình cổ điển trong đó mã lệnh và các số cần tính đều được giữ trong bộ nhớ chung. Máy này phù hợp với mô hình nào? Có thể suy ra mọi lệnh đều chạy cùng lúc không?",
   "steps": [
    "Tách mã lệnh là chỉ dẫn và các số cần tính là dữ liệu.",
    "Cả hai nằm trong bộ nhớ chung nên phù hợp đặc trưng Von Neumann cổ điển.",
    "Một lệnh có thể cần kết quả lệnh trước; cách lưu bộ nhớ không xóa quan hệ phụ thuộc đó."
   ],
   "answer": "Von Neumann cổ điển; không thể suy ra mọi lệnh đều chạy cùng lúc."
  },
  "method": [
   "Với câu kiến trúc, tìm xem lệnh và dữ liệu dùng chung hay tách riêng nơi lưu và đường truy cập.",
   "Giữ phạm vi của đề: Von Neumann cổ điển và Harvard thuần là mô hình, không phải mô tả đầy đủ mọi máy hiện đại.",
   "Với Moore, xác định đúng đại lượng là số transistor và đối tượng so sánh là các thế hệ chip.",
   "Loại lựa chọn đổi số transistor thành xung nhịp, dung lượng tự tăng trên máy cũ hoặc thay đổi kích thước tệp."
  ],
  "traps": [
   "Lẫn việc tách cache ở một tầng trên CPU hiện đại với yêu cầu tách toàn bộ bộ nhớ trong Harvard thuần.",
   "Dùng chung bộ nhớ không có nghĩa chỉ lưu dữ liệu mà không lưu chương trình.",
   "Tăng transistor không bảo đảm tốc độ chạy một chương trình tăng cùng tỷ lệ.",
   "Mốc khoảng hai năm là mô tả xu hướng lịch sử được dùng trong câu hỏi, không phải hạn chót bắt buộc cho mọi công nghệ."
  ]
 },
 {
  "id": "performance-measures",
  "title": "Đo đúng đại lượng: độ trễ, thông lượng, thời gian thực và đa nhiệm",
  "chapters": [
   8
  ],
  "basics": [
   "Muốn so hiệu năng phải nói rõ công việc, đầu vào và thước đo. Cùng xuất một video với cùng thiết lập, thời gian ngắn hơn nghĩa là hoàn thành tác vụ đó nhanh hơn. Màu vỏ, kích thước máy hoặc số thiết bị gắn vào không tự cho biết thời gian thực hiện.",
   "Latency là độ trễ của một yêu cầu cụ thể. Trong câu đọc dữ liệu của bộ đề, nó là khoảng từ khi gửi yêu cầu đến khi nhận dữ liệu đầu tiên. Ở ngữ cảnh khác cần nói rõ mốc kết thúc, chẳng hạn hoàn tất toàn bộ yêu cầu, trước khi so hai số đo.",
   "Throughput là thông lượng: lượng công việc hoặc dữ liệu hoàn thành trong mỗi đơn vị thời gian. Nếu xong 30 việc trong 10 phút thì thông lượng là 3 việc/phút. Nó không tự cho biết một việc bất kỳ phải chờ bao lâu, nhất là khi hệ thống xử lý nhiều việc cùng lúc.",
   "Thời gian thực trôi qua, còn gọi là wall time hoặc elapsed time, là khoảng đo bằng đồng hồ từ bắt đầu tới kết thúc. Nó gồm cả lúc tính toán lẫn lúc chờ. Thời gian CPU chỉ phản ánh phần xử lý trên CPU theo phạm vi đo đang xét. Các khoảng nối tiếp không chồng lấp được cộng; nếu có chồng lấp thì phải xét trục thời gian thực tế.",
   "Lõi là đơn vị xử lý trong CPU; luồng là một dãy công việc được thực thi. Theo giả thiết mỗi lõi chạy một luồng, tám lõi có thể nhận tám luồng độc lập cùng lúc. Việc một chương trình đơn lẻ chạy nhanh hơn bao nhiêu còn tùy nó có chia thành các phần độc lập được hay không.",
   "Đa nhiệm nghĩa là nhiều tác vụ cùng tiến triển trong một khoảng thời gian. Một lõi có thể luân phiên các tác vụ bằng chia thời gian; nhiều lõi có thể thực thi một số tác vụ thực sự song song. Vì vậy nghe nhạc trong khi gõ văn bản không chứng minh máy bắt buộc phải có nhiều lõi.",
   "Benchmarking là đo hiệu năng bằng bài thử có quy trình thống nhất. Để so sánh có ý nghĩa phải dùng đầu vào và thiết lập phù hợp như nhau, quy định cách đo và chú ý các điều kiện như ứng dụng nền hoặc trạng thái nóng của máy. Cài đặt hay vệ sinh máy có thể là chuẩn bị, nhưng tự chúng chưa phải phép đo.",
   "Nút thắt là phần đang giới hạn tốc độ công việc. Chương trình chờ ổ đĩa có thể ít hưởng lợi từ tăng riêng CPU; chương trình tính toán nặng có thể phụ thuộc nhiều vào CPU. Hiệu năng tổng thể phụ thuộc nhiều thành phần và đặc điểm công việc, không chỉ một con số GHz hay GB."
  ],
  "formulas": [
   {
    "expression": "Thông lượng = lượng việc hoàn thành / thời gian quan sát",
    "meaning": "Đếm các việc đã xong rồi chia thời gian cùng khoảng đo; ví dụ 30 việc/10 phút = 3 việc/phút. Các việc dùng để so sánh phải có quy mô phù hợp nhau."
   },
   {
    "expression": "Thời gian thực = thời gian xử lý + thời gian chờ, khi các khoảng không chồng lấp",
    "meaning": "Chỉ cộng trực tiếp khi các đoạn nối tiếp. Với 6 giây xử lý rồi 4 giây chờ thì tổng là 10 giây."
   }
  ],
  "example": {
   "problem": "Một tác vụ dùng 6 giây tính toán rồi 4 giây chờ ổ, không chồng lấp. Một hệ thống khác hoàn thành 30 tác vụ tương đương trong 10 phút. Hãy tìm thời gian thực của tác vụ đầu và thông lượng của hệ thống sau.",
   "steps": [
    "Tác vụ đầu có hai đoạn nối tiếp nên thời gian thực = 6 + 4 = 10 giây.",
    "Hệ thống sau đã hoàn thành 30 tác vụ trong khoảng quan sát 10 phút.",
    "Thông lượng = 30/10 = 3 tác vụ/phút.",
    "Không dùng 3 tác vụ/phút để kết luận độ trễ một tác vụ, vì chưa biết chúng xếp hàng và chạy song song ra sao."
   ],
   "answer": "Thời gian thực là 10 giây; thông lượng là 3 tác vụ/phút."
  },
  "method": [
   "Xác định câu hỏi cần thời gian một yêu cầu, thời gian toàn tác vụ hay lượng việc mỗi giây.",
   "Đọc đơn vị: giây hoặc µs thường là thời gian; việc/giây hoặc byte/giây là thông lượng.",
   "Nếu cộng xử lý với chờ, kiểm tra điều kiện có chồng lấp hay không.",
   "Nếu so CPU nhiều lõi, tìm giả thiết về luồng độc lập và số luồng mỗi lõi.",
   "Nếu chọn nâng cấp hoặc đánh giá tổng thể, tìm công đoạn đang giới hạn công việc trước."
  ],
  "traps": [
   "Thông lượng cao không bắt buộc làm một yêu cầu riêng lẻ có độ trễ thấp.",
   "Đa nhiệm có thể dùng chia thời gian; không đồng nghĩa mọi tác vụ cùng thực thi tại đúng một thời điểm.",
   "Tám lõi chỉ đạt lợi ích phù hợp khi có đủ phần việc có thể phân công.",
   "So thời gian hai tác vụ khác đầu vào hoặc khác thiết lập không cho một kết luận hiệu năng công bằng.",
   "Chỉ cộng các thời gian đã biết không chồng lấp; không mặc định lấy tổng cho mọi tình huống."
  ]
 },
 {
  "id": "performance-memory",
  "title": "Vì sao máy chờ: cache, RAM, SSD và phân trang",
  "chapters": [
   7,
   8
  ],
  "basics": [
   "Hệ thống nhớ có nhiều tầng vì khó có một loại vừa rất nhanh, vừa rất lớn, vừa rẻ. Trong các lựa chọn của bài, độ trễ đọc thông thường tăng theo cache L1, RAM chính, SSD rồi HDD. Đây là thứ tự vai trò thông thường, không phải số đo tuyệt đối cho mọi kiểu truy cập và mọi thiết bị.",
   "Cache giữ bản sao các khối lệnh và dữ liệu gần bộ xử lý. Nếu truy cập trúng cache, CPU được phục vụ ở tầng nhanh thay vì phải chờ tầng chậm hơn. Việc vừa dùng một giá trị làm tăng khả năng sắp dùng lại nó; các địa chỉ gần giá trị đó cũng thường được dùng tiếp. Cache tận dụng các khuynh hướng này nhưng không giữ mọi dữ liệu của máy.",
   "L1 thường là tầng cache nhỏ, nằm rất gần lõi và dùng SRAM. RAM chính thường dùng DRAM, lớn hơn nhưng có độ trễ cao hơn L1. Dung lượng lớn cho biết chứa được nhiều, không bảo đảm một lần đọc có thời gian chờ ngắn hơn.",
   "Đọc ngẫu nhiên là truy cập nhiều vùng rải rác. HDD phải đổi vị trí đầu từ và chờ đĩa quay; SSD phổ biến chọn vùng flash bằng mạch điện tử. Vì tránh thời gian định vị cơ khí, SSD thường có lợi thế khi đọc nhiều tệp nhỏ ngẫu nhiên so với HDD, ổ quang và băng từ.",
   "Hệ điều hành quản lý bộ nhớ ảo theo các trang, tức những khối dữ liệu có kích thước cố định. Mỗi trang đang ở RAM chiếm một khung trang vật lý. Khi thiếu RAM và hệ thống dùng phân trang ra ổ, một số trang được đưa ra ổ và có thể phải đọc lại lúc cần.",
   "Đổi liên tục giữa các ứng dụng lớn có thể gây nhiều lần đẩy trang và đọc lại, làm ổ bận và máy khựng. Bộ nhớ ảo không tạo thêm chip RAM và không có cùng tốc độ truy cập như RAM. Nếu nguyên nhân đã được xác định là thiếu RAM, thêm RAM xử lý trực tiếp việc thiếu chỗ chứa các trang đang dùng.",
   "Nâng RAM hữu ích khi tập dữ liệu đang cần không vừa bộ nhớ cũ. Khi RAM đã đủ, thêm dung lượng không tự làm mọi phép tính CPU nhanh hơn. Tương tự, SSD nhanh hơn HDD trong nhiều tác vụ lưu trữ nhưng vẫn không thay vai trò truy cập nhanh của RAM và cache."
  ],
  "formulas": [],
  "example": {
   "problem": "Máy thường khựng khi đổi qua lại giữa hai ứng dụng lớn. Đề đã xác định RAM thiếu và nhiều trang phải đọc lại từ ổ. Trong các nâng cấp thêm RAM, thay bàn phím hoặc thay màn hình, nên chọn gì?",
   "steps": [
    "Nguyên nhân đã biết là không đủ khung trang vật lý để giữ tập dữ liệu đang dùng.",
    "Các trang bị đẩy ra phải đọc lại từ ổ có độ trễ cao hơn RAM, tạo thời gian chờ.",
    "Thêm RAM cung cấp thêm khung trang và có thể giữ nhiều trang cần dùng ở lại bộ nhớ.",
    "Thay bàn phím hoặc màn hình không tăng chỗ chứa trang, nên không xử lý nguyên nhân đã nêu."
   ],
   "answer": "Thêm RAM, với dung lượng đủ cho tập dữ liệu đang dùng."
  },
  "method": [
   "Phân biệt câu hỏi về dung lượng chứa và câu hỏi về độ trễ một lần truy cập.",
   "Với tầng nhớ, xét mức gần lõi và cơ chế truy cập; trong các lựa chọn đã học L1 thường có độ trễ thấp nhất.",
   "Với tệp nhỏ ngẫu nhiên, xét chi phí định vị dữ liệu; thiết bị cơ khí phải trả chi phí này nhiều lần.",
   "Với máy chậm do phân trang, lần theo chuỗi thiếu RAM, đẩy trang, đọc lại từ ổ rồi chờ.",
   "Chọn nâng cấp tác động vào nguyên nhân đã được đề xác định thay vì thuộc tính không liên quan."
  ],
  "traps": [
   "Nhầm nhiều GB với truy cập nhanh, hoặc nhầm cache với nơi lưu tài liệu lâu dài.",
   "SSD nhanh hơn HDD không có nghĩa SSD có độ trễ thấp hơn cache L1.",
   "Bộ nhớ ảo giúp quản lý không gian địa chỉ nhưng không biến ổ lưu trữ thành RAM cùng tốc độ.",
   "Thêm RAM không tạo lõi CPU, không đổi độ phân giải và không bảo đảm tăng tốc khi RAM cũ đã đủ."
  ]
 },
 {
  "id": "performance-clock",
  "title": "Xung nhịp và đơn vị: từ Hz, kHz, MHz, GHz sang thời gian",
  "chapters": [
   8
  ],
  "basics": [
   "Một chu kỳ là một nhịp đồng hồ. Tần số f đếm có bao nhiêu chu kỳ trong một giây, đơn vị Hz. Chu kỳ T đo một nhịp kéo dài bao lâu, đơn vị giây. Hai đại lượng nghịch đảo: càng nhiều nhịp mỗi giây thì mỗi nhịp càng ngắn.",
   "Các tiền tố của tần số trong bài dùng cơ số mười: 1 kHz = 1000 Hz, 1 MHz = 1 000 000 Hz, 1 GHz = 1 000 000 000 Hz. Vì vậy 0,25 kHz là 250 chu kỳ/giây, không phải 0,25 chu kỳ/giây.",
   "Các đơn vị thời gian nhỏ hơn giây: 1 ms = 10^-3 giây, 1 µs = 10^-6 giây, 1 ns = 10^-9 giây. Mỗi bước ms sang µs hoặc µs sang ns nhân 1000. Ví dụ 600 µs = 0,6 ms = 0,0006 giây.",
   "Tần số và đơn vị thời gian có thể ghép thuận tiện: 1 MHz tương đương 1 chu kỳ/µs; 1 GHz tương đương 1 chu kỳ/ns. Do đó 2,5 GHz có 2,5 nhịp trong mỗi ns và mỗi nhịp dài 1/2,5 = 0,4 ns.",
   "Nếu một công việc cần C nhịp, cứ mỗi giây thực hiện f nhịp thì cần C/f giây. Đây là phép chia số lượng cho tốc độ, giống đi 500 bước ở tốc độ 250 bước/giây thì mất 2 giây.",
   "Nhịp không phải lệnh. Một lệnh có thể có chi phí trung bình khác một nhịp. GHz chỉ nói số chu kỳ mỗi giây; muốn suy ra thời gian chương trình còn phải biết tổng chu kỳ hoặc số lệnh và CPI. GB lại đo lượng dữ liệu, không đo tần số."
  ],
  "formulas": [
   {
    "expression": "T = 1/f",
    "meaning": "T là thời gian một chu kỳ, f là số chu kỳ/giây. Dùng f bằng Hz thì T ra giây; dùng số GHz thì T ra ns."
   },
   {
    "expression": "t = C/f = C × T",
    "meaning": "C là tổng chu kỳ cần thực hiện, t là tổng thời gian. Chia số chu kỳ cho chu kỳ/giây sẽ còn đơn vị giây."
   },
   {
    "expression": "C = t × f",
    "meaning": "Dùng để tìm số chu kỳ hoặc kiểm tra ngược kết quả thời gian. Đơn vị t và f phải khớp, chẳng hạn giây với Hz."
   },
   {
    "expression": "1 kHz = 10^3 Hz; 1 MHz = 10^6 Hz; 1 GHz = 10^9 Hz",
    "meaning": "Đổi tần số về Hz trước khi chia nếu chưa quen ghép MHz với µs hoặc GHz với ns."
   },
   {
    "expression": "1 ms = 10^-3 s; 1 µs = 10^-6 s; 1 ns = 10^-9 s",
    "meaning": "Mili, micro và nano cách nhau hệ số 1000; ghi đơn vị ở từng bước để tránh lệch ba bậc."
   }
  ],
  "example": {
   "problem": "Một lần đọc cảm biến cần 720 chu kỳ ở tần số 1,2 MHz. Mất bao nhiêu µs?",
   "steps": [
    "1,2 MHz = 1,2 × 10^6 chu kỳ/giây = 1,2 chu kỳ/µs.",
    "t = 720/1,2 = 600 µs.",
    "Đổi lại: 600 µs = 0,0006 giây.",
    "Kiểm tra: 0,0006 × 1,2 × 10^6 = 720 chu kỳ, khớp số chu kỳ yêu cầu."
   ],
   "answer": "600 µs, tương đương 0,6 ms."
  },
  "method": [
   "Ghi rõ đại lượng cần tìm là thời gian một nhịp T hay thời gian của C nhịp t.",
   "Đổi tần số về Hz để dùng giây, hoặc ghép MHz với µs và GHz với ns nếu đã hiểu đơn vị.",
   "Tìm một chu kỳ bằng 1/f; tìm C chu kỳ bằng C/f.",
   "Đổi kết quả sang đơn vị đúng trong lựa chọn rồi mới đối chiếu đáp án.",
   "Nhân ngược thời gian với tần số để xem có thu lại số chu kỳ ban đầu không."
  ],
  "traps": [
   "Chép 2,5 GHz thành 2,5 ns là bỏ phép lấy nghịch đảo.",
   "Lấy f/C sẽ cho đơn vị nghịch đảo thời gian, không phải thời gian.",
   "Quên đổi kHz sang Hz làm lệch hệ số 1000.",
   "Nhầm µs với ms hoặc dùng GHz thay cho MHz làm sai ba bậc đơn vị.",
   "Không tự coi mọi lệnh mất một nhịp nếu đề chưa cho giả thiết đó."
  ]
 },
 {
  "id": "performance-cpu-time",
  "title": "Tính thời gian CPU và CPI có trọng số bằng cách đếm lệnh, đếm nhịp",
  "chapters": [
   8
  ],
  "basics": [
   "Số lệnh thực thi N là tổng số lần lệnh thực sự được chạy, không chỉ số dòng chương trình. Nếu một lệnh bị trình dịch loại hẳn thì nó không còn được tính vào N. Nếu đề vẫn tính một lệnh là thực thi nhưng chi phí thêm bằng 0 nhịp, lệnh đó vẫn có trong N theo mô hình bài toán.",
   "CPI là cycles per instruction, số chu kỳ trung bình cho một lệnh. Định nghĩa là tổng chu kỳ C chia tổng lệnh N. CPI = 2 nghĩa là trung bình hai nhịp trên một lệnh; không cần mọi lệnh riêng lẻ đều có đúng chi phí đó. IPC là số lệnh trên một chu kỳ, bằng N/C và là nghịch đảo của CPI khi cùng phạm vi đo.",
   "Khi có nhiều lớp lệnh, phải đếm chu kỳ từng lớp: số lệnh của lớp nhân CPI lớp. Sau đó cộng các chu kỳ và cộng các lệnh riêng rẽ. CPI chung bằng tổng chu kỳ chia tổng lệnh, vì mỗi lần xuất hiện của lệnh mới là một phần tử được lấy trung bình.",
   "Nếu đề cho tỷ lệ số lệnh, các tỷ lệ đó là trọng số CPI. Với 80% lệnh một nhịp và 20% lệnh bốn nhịp, trong 100 lệnh có 80 × 1 + 20 × 4 = 160 nhịp, nên CPI = 1,6. Không lấy trung bình đều hai lớp vì số lệnh của chúng khác nhau.",
   "Thời gian CPU bằng tổng chu kỳ chia số chu kỳ mỗi giây, hoặc tổng chu kỳ nhân thời gian một nhịp. Thay C bằng N × CPI được công thức N × CPI/f. Do đó xung cao hơn chưa đủ để kết luận nhanh hơn nếu số lệnh hoặc CPI cũng đổi.",
   "Với cùng N lệnh, có thể so thời gian trên một lệnh CPI/f hoặc tốc độ lệnh f/CPI. CPI/f càng nhỏ thì nhanh hơn; f/CPI càng lớn thì nhanh hơn. Với số lệnh khác nhau, phải tính cả N; không dùng riêng tốc độ lệnh để kết luận thời gian hoàn thành.",
   "Hai bản chương trình cùng CPU có thể có số lệnh khác nhau. Bản ít lệnh hơn vẫn có thể chậm nếu nhiều lệnh đắt. Tương tự, giữa hai CPU khác tần số, tổng chu kỳ ít hơn chưa bảo đảm thời gian ngắn hơn vì mỗi chu kỳ có thể dài hơn.",
   "Các bài tính nhịp dùng mô hình cộng chi phí đã cho. Thời gian CPU ở đây không tự bao gồm thời gian chờ ổ đĩa của toàn tác vụ. Ngoài đời CPI chịu ảnh hưởng kiến trúc, truy cập nhớ và công việc; khi giải phải dùng đúng CPI và giả thiết mà đề cung cấp."
  ],
  "formulas": [
   {
    "expression": "N = Σ N_i; C = Σ(N_i × CPI_i)",
    "meaning": "N_i là số lệnh thực thi của lớp i; CPI_i là chi phí của lớp đó. Cộng đủ mọi lớp để có tổng lệnh và tổng chu kỳ."
   },
   {
    "expression": "CPI = C/N = Σ(N_i × CPI_i) / Σ N_i",
    "meaning": "CPI là trung bình theo số lệnh. Mẫu số phải là số lệnh còn thực thi trong chính lần chạy đang xét."
   },
   {
    "expression": "CPI = Σ(p_i × CPI_i), với Σ p_i = 1",
    "meaning": "p_i là tỷ lệ số lệnh, không phải tỷ lệ thời gian. Đổi 80% thành 0,8 trước khi nhân."
   },
   {
    "expression": "t_CPU = C/f = N × CPI/f = N × CPI × T",
    "meaning": "f là tần số và T là thời gian một chu kỳ. Nếu f dùng Hz thì thời gian ra giây; nếu f dùng số GHz thì C/f ra ns."
   },
   {
    "expression": "N = t_CPU × f/CPI; f = C/t_CPU",
    "meaning": "Từ máy đã biết thời gian có thể suy số lệnh; từ số chu kỳ mới và thời gian mục tiêu có thể tìm tần số cần thiết."
   },
   {
    "expression": "Tốc độ lệnh = f/CPI; thời gian trung bình mỗi lệnh = CPI/f; IPC = 1/CPI",
    "meaning": "Các tỷ số này dùng trong cùng mô hình đo. So thời gian chương trình bằng chúng trực tiếp chỉ khi số lệnh đã bằng nhau hoặc đã được đưa vào phép tính."
   }
  ],
  "example": {
   "problem": "CPU 2 GHz chạy 500 lệnh tính toán giá 1 nhịp, 150 load/store giá 5 nhịp và 50 lệnh nhánh giá 2 nhịp. Tìm tổng chu kỳ, CPI và thời gian CPU.",
   "steps": [
    "Tổng số lệnh N = 500 + 150 + 50 = 700.",
    "Tổng chu kỳ C = 500 × 1 + 150 × 5 + 50 × 2 = 500 + 750 + 100 = 1350.",
    "CPI = 1350/700 = 27/14 ≈ 1,92857 nhịp/lệnh.",
    "Tại 2 GHz, một nhịp dài 0,5 ns nên t = 1350 × 0,5 = 675 ns.",
    "Kiểm tra bằng định nghĩa: 700 × (27/14) / 2 = 675 ns, trùng với cách cộng nhịp."
   ],
   "answer": "1350 chu kỳ; CPI = 27/14 ≈ 1,92857; thời gian CPU = 675 ns."
  },
  "method": [
   "Ghi số lệnh, chi phí từng nhóm và tần số; phân biệt triệu lệnh với tỷ nhịp mỗi giây.",
   "Nếu có nhiều nhóm, tính từng tích số lệnh × CPI nhóm rồi cộng thành C.",
   "Chỉ chia C cho N khi đề hỏi CPI; nếu hỏi thời gian thì chia C cho f.",
   "Nếu số lệnh bị tối ưu, đếm lại N theo lệnh còn thực thi; không giữ mẫu số cũ theo thói quen.",
   "Khi so hai máy, tính thời gian của cả hai; chỉ triệt tiêu N khi đề nói cùng số lệnh.",
   "Kiểm tra ngược bằng t × f = C hoặc N × CPI = C, và giữ phân số chính xác đến bước làm tròn cuối."
  ],
  "traps": [
   "Cộng CPI các lớp hoặc lấy trung bình đều khi số lệnh các lớp khác nhau.",
   "Nhầm tổng nhịp với CPI hoặc lấy số lệnh chia số nhịp rồi gọi là CPI.",
   "Lệnh bị xóa có N giảm; lệnh vẫn chạy với chi phí thêm 0 trong mô hình có N giữ nguyên.",
   "Chọn máy GHz cao nhất hoặc bản chương trình ít lệnh nhất mà chưa tính thời gian.",
   "Ở bài đổi bộ xử lý cần gấp 1,25 lần số nhịp, phải nhân tổng nhịp cũ với 1,25 trước khi tìm tần số mới.",
   "Không làm tròn số lệnh hoặc CPI quá sớm vì có thể làm lệch đáp án gần đúng."
  ]
 },
 {
  "id": "performance-speedup",
  "title": "So nhanh hơn bao nhiêu và giới hạn tăng tốc theo Amdahl",
  "chapters": [
   8
  ],
  "basics": [
   "Với cùng công việc, hệ số tăng tốc bằng thời gian trước cải thiện chia thời gian sau cải thiện. Nếu trước mất 100 giây và sau mất 40 giây, hệ số là 2,5 lần. Thời gian mới bằng 40% cũ không có nghĩa tăng tốc bằng 0,4 lần; hệ số nhanh hơn là nghịch đảo 1/0,4.",
   "Khi nói A nhanh gấp k lần B, dùng thời gian B chia thời gian A. Máy nhanh có thời gian nhỏ ở mẫu số nên k lớn hơn 1. Có thể kiểm tra chiều tỷ số trước khi tính để tránh gọi máy chậm là nhanh.",
   "Nếu các máy chạy cùng số lệnh, thời gian tỷ lệ với CPI/f. Nếu thời gian một chu kỳ đã cho sẵn thì thời gian trên mỗi lệnh bằng CPI × T. Vì vậy CPI thấp hơn nhưng chu kỳ dài hơn vẫn có thể làm máy chậm hơn.",
   "Định luật Amdahl chia thời gian chạy cũ thành phần được cải thiện và phần không đổi. Gọi p là tỷ lệ thời gian cũ được cải thiện và s là hệ số tăng tốc của riêng phần đó. Phần được cải thiện còn p/s lần thời gian cũ, phần còn lại vẫn là 1 - p; cộng hai phần được tỷ lệ thời gian mới.",
   "p trong Amdahl là tỷ lệ thời gian chạy trước cải thiện, khác tỷ lệ số lệnh dùng làm trọng số CPI. Nếu chỉ biết phần trăm số lệnh mà chi phí các lớp khác nhau, chưa được tự dùng phần trăm đó làm p.",
   "Phần không đổi giới hạn lợi ích của mọi nâng cấp. Với 20% thời gian không đổi, dù phần còn lại được làm nhanh tùy ý thì vẫn còn ít nhất 20% thời gian cũ, tương ứng giới hạn tăng tốc 5 lần. Ở hệ số cải thiện hữu hạn, thời gian mới còn lớn hơn phần tối thiểu đó."
  ],
  "formulas": [
   {
    "expression": "S = t_cũ/t_mới; t_mới = t_cũ/S",
    "meaning": "So cùng công việc. S lớn hơn 1 biểu thị tăng tốc; thời gian mới nhỏ hơn thời gian cũ."
   },
   {
    "expression": "A nhanh hơn B: S_A/B = t_B/t_A",
    "meaning": "Đặt thời gian của máy được gọi là nhanh hơn ở mẫu số. Ví dụ 24 ns/20 ns = 1,2 lần."
   },
   {
    "expression": "Với cùng N: t_B/t_A = (CPI_B/f_B)/(CPI_A/f_A)",
    "meaning": "Triệt tiêu cùng số lệnh N; phải giữ cả CPI và tần số. Hai tần số cần dùng cùng đơn vị."
   },
   {
    "expression": "t_mới/t_cũ = (1 - p) + p/s; S = 1/((1 - p) + p/s)",
    "meaning": "Amdahl với p là tỷ lệ thời gian cũ được tăng tốc s lần, còn phần kia giữ nguyên, không có chi phí bổ sung ngoài mô hình."
   },
   {
    "expression": "S_giới_hạn = 1/(1 - p), khi p < 1 và s tăng không giới hạn",
    "meaning": "Đây là trần lý tưởng do phần không đổi. Với p = 0,8 thì trần là 5 lần, không phải kết quả khi chỉ tăng phần cải thiện 4 lần."
   }
  ],
  "example": {
   "problem": "80% thời gian chạy cũ được tăng tốc 4 lần; 20% còn lại không đổi. Toàn chương trình nhanh hơn bao nhiêu?",
   "steps": [
    "Chọn mốc cũ 100 giây: phần được cải thiện mất 80 giây, phần không đổi mất 20 giây.",
    "Sau cải thiện, phần 80 giây còn 80/4 = 20 giây.",
    "Thời gian mới = 20 + 20 = 40 giây.",
    "Tăng tốc S = 100/40 = 2,5 lần.",
    "Kiểm tra bằng tỷ lệ: (1 - 0,8) + 0,8/4 = 0,4, rồi 1/0,4 = 2,5."
   ],
   "answer": "Toàn chương trình nhanh gấp 2,5 lần."
  },
  "method": [
   "Đặt tên rõ thời gian cũ, mới hoặc thời gian của A, B để chọn đúng chiều tỷ số.",
   "Nếu chưa có thời gian, tính từ số lệnh, CPI và chu kỳ hoặc tần số; chỉ triệt tiêu số lệnh khi cùng N.",
   "Với Amdahl, viết lại phần trăm dưới dạng số thập phân và xác định đó là tỷ lệ thời gian cũ.",
   "Có thể chọn mốc 100 giây để tách rõ phần cải thiện và phần không đổi.",
   "Chia thời gian phần cải thiện cho s, cộng phần không đổi, rồi lấy thời gian cũ chia thời gian mới.",
   "Kiểm tra kết quả bằng trực giác thời gian và giới hạn do phần không đổi; làm tròn ở bước cuối."
  ],
  "traps": [
   "Đảo t_cũ/t_mới thành t_mới/t_cũ rồi gọi đó là số lần nhanh hơn.",
   "Chỉ so CPI hoặc chỉ so thời gian một nhịp khi cả hai đều thay đổi.",
   "Nhân 0,8 với 4 để đo tăng tốc toàn bộ là không cộng đúng các khoảng thời gian.",
   "Dùng tỷ lệ số lệnh thay cho tỷ lệ thời gian trong Amdahl mà chưa tính chi phí lệnh.",
   "Bỏ qua phần không đổi nên kết luận toàn chương trình luôn tăng tốc bằng phần được nâng cấp.",
   "Coi giới hạn 5 lần khi phần cải thiện nhanh vô hạn là đáp án của trường hợp chỉ tăng phần đó 4 lần."
  ]
 },
 {
  "id": "pipeline-cpu-blocks",
  "title": "Nhận biết các khối CPU và đọc một đường dữ liệu",
  "chapters": [
   11
  ],
  "basics": [
   "Một lệnh máy là chuỗi bit yêu cầu CPU thực hiện một việc nhỏ, chẳng hạn cộng hai số hoặc đọc một giá trị từ bộ nhớ. Toán hạng là giá trị được đem xử lý; kết quả là giá trị sau xử lý.",
   "Địa chỉ giống số nhà: nó cho biết phải tìm ở đâu. Nội dung bộ nhớ giống đồ vật trong nhà: nó là giá trị thực sự ở địa chỉ đó. Ký hiệu M[100]=7 nghĩa là ô nhớ địa chỉ 100 chứa giá trị 7; hai số 100 và 7 có vai trò khác nhau.",
   "PC, viết đầy đủ Program Counter, là thanh ghi chuyên giữ địa chỉ lệnh đang được lấy. Instruction Memory nhận địa chỉ PC rồi trả mã lệnh. Trong MIPS cơ bản, một lệnh dài 4 byte nên nếu không rẽ nhánh hoặc nhảy, địa chỉ kế tiếp bằng PC+4.",
   "Register File là tập thanh ghi nhỏ trong CPU. Trong mô hình MIPS cơ bản có 32 thanh ghi, chọn bằng số hiệu; số 8 là $t0. Hai cổng đọc có thể xuất hai nguồn và một cổng ghi có thể nhận một kết quả. $zero luôn đọc bằng 0, kể cả sau khi có lệnh định ghi vào nó.",
   "ALU là khối nhận toán hạng rồi làm cộng, trừ hoặc logic theo tín hiệu chọn phép. Nó có thể tạo tổng cho add, tạo địa chỉ cho lw/sw, hoặc tạo hiệu để kiểm tra bằng nhau cho beq. ALU không tự cất tệp và cũng không tự giữ kết quả lâu dài.",
   "Data Memory phục vụ đọc hoặc ghi dữ liệu cho load/store. Trong sơ đồ tách lệnh và dữ liệu, Instruction Memory cung cấp mã lệnh còn Data Memory cung cấp dữ liệu; tên hai khối mô tả vai trò của chúng trong sơ đồ.",
   "MUX là mạch chọn một nguồn trong nhiều đầu vào để đưa ra đầu ra. Với hai ngõ dữ liệu D0 và D1, bit chọn S=0 lấy D0, S=1 lấy D1 theo nhãn nối đã quy ước. MUX không cộng hai nguồn, không tự giữ giá trị và không tăng dung lượng nhớ.",
   "Datapath gồm các khối chứa, chọn và xử lý dữ liệu cùng dây nối giữa chúng. CU là khối giải mã lệnh để điều khiển datapath. Có thể lần theo dây dữ liệu để hỏi giá trị đang ở đâu, rồi lần theo dây điều khiển để hỏi vì sao đường đó được chọn."
  ],
  "formulas": [
   {
    "expression": "M[địa chỉ] = nội dung tại địa chỉ đó",
    "meaning": "Phân biệt số dùng để chọn ô nhớ với giá trị nằm trong ô nhớ."
   },
   {
    "expression": "PC kế = PC+4 khi đi tuần tự trong MIPS lệnh 4 byte",
    "meaning": "Nếu PC=100 thì địa chỉ lệnh kế là 104; nhánh hoặc nhảy có thể chọn địa chỉ khác."
   },
   {
    "expression": "MUX: S=0 → Y=D0; S=1 → Y=D1",
    "meaning": "Y chỉ lấy một giá trị theo tín hiệu chọn và nhãn ngõ vào, không phải D0+D1."
   }
  ],
  "example": {
   "problem": "Giả sử PC=100, mã lệnh tại 100 là lw $t0,4($sp), $sp=200 và M[204]=7. Theo dấu những địa chỉ và nội dung được dùng.",
   "steps": [
    "PC cung cấp địa chỉ 100 để lấy mã lw từ Instruction Memory.",
    "Register File đọc $sp và xuất giá trị 200.",
    "MUX chọn offset 4 cho ALU; ALU cộng 200+4=204 để làm địa chỉ dữ liệu.",
    "Data Memory đọc địa chỉ 204 và trả nội dung 7.",
    "MUX ghi trả chọn 7 từ bộ nhớ, rồi cổng ghi cập nhật $t0=7. Nếu đi tuần tự, PC kế là 104."
   ],
   "answer": "Địa chỉ lệnh là 100, địa chỉ dữ liệu là 204, dữ liệu nạp là 7 và đích là $t0; các số này không thay thế nhau."
  },
  "method": [
   "Đánh dấu rõ mã lệnh, địa chỉ lệnh, địa chỉ dữ liệu và nội dung dữ liệu.",
   "Tìm khối giữ giá trị ban đầu, rồi lần theo từng dây đến khối dùng giá trị đó.",
   "Khi gặp MUX, đọc nhãn ngõ vào và bit chọn trước khi đi tiếp.",
   "Kiểm tra nơi giữ kết quả cuối: thanh ghi, RAM hay PC, tùy nghĩa lệnh."
  ],
  "traps": [
   "Register File không phải tệp trên ổ đĩa; nó là phần cứng thanh ghi.",
   "PC không phải một trong 32 thanh ghi đa dụng MIPS trong mô hình này.",
   "Kết quả ALU là địa chỉ đối với lw, nhưng dữ liệu ghi trả của lw là nội dung bộ nhớ.",
   "Trong pipeline, PC đang phục vụ tầng IF, không cùng lúc chỉ địa chỉ của mọi lệnh ở các tầng khác."
  ]
 },
 {
  "id": "pipeline-control-signals",
  "title": "CU, các tín hiệu cho phép và ba MUX hay bị nhầm",
  "chapters": [
   11
  ],
  "basics": [
   "CU, viết đầy đủ Control Unit, hiểu mã lệnh rồi phát các bit điều khiển. Bit điều khiển thường không chứa số cần tính; nó chọn đường đi hoặc cho phép cập nhật dữ liệu. Ví dụ tổng 17 là dữ liệu, còn RegWrite=1 là quyền ghi tổng vào thanh ghi.",
   "RegWrite điều khiển quyền ghi tập thanh ghi. Khi nó bằng 0, tổng dù đã có ở cổng ghi cũng không được giữ vào thanh ghi đích. Khi bằng 1, cổng ghi cập nhật đích có thể ghi tại thời điểm mạch quy định; $zero vẫn giữ 0.",
   "MemRead và MemWrite trong sơ đồ này dành cho bộ nhớ dữ liệu. MemRead cho đọc nội dung tại Address; MemWrite cho thay nội dung tại Address bằng WriteData. Lấy mã lệnh là công việc của đường Instruction Memory, không đồng nhất với MemRead ở đây.",
   "ALUSrc điều khiển MUX trước đầu vào thứ hai của ALU. Trong sơ đồ MIPS cơ bản đang dùng, 0 lấy nội dung thanh ghi rt và 1 lấy immediate đã mở rộng. Add cần nguồn thanh ghi; lw/sw cần offset để cộng địa chỉ.",
   "RegDst điều khiển MUX chọn số hiệu thanh ghi đích: 0 chọn trường rt và 1 chọn trường rd trong sơ đồ cơ bản. Add kiểu R ghi rd, còn lw ghi rt. RegDst chọn tên ô sẽ nhận, không chọn giá trị được ghi.",
   "MemToReg điều khiển MUX chọn giá trị ghi về thanh ghi: 0 lấy kết quả ALU và 1 lấy dữ liệu đọc từ nhớ theo quy ước sơ đồ. Add cần tổng ALU; lw cần word từ nhớ. MemToReg không thay RegWrite: đã chọn đúng nguồn vẫn phải bật quyền ghi.",
   "Branch báo đây là lệnh beq, còn Zero báo ALU trừ hai nguồn ra 0. Trong mạch beq đơn giản, chỉ khi cả Branch và Zero đều bằng 1 mới chọn địa chỉ nhánh. Một add tình cờ ra 0 không được làm CPU rẽ nhánh vì Branch=0.",
   "Giá trị X trong bảng điều khiển nghĩa là không ảnh hưởng kết quả của lệnh ở đường đang xét, vì cổng ghi phía sau đã bị chặn hoặc đường đó không được dùng. X không phải một mức logic thứ ba. Với sw không ghi thanh ghi, chọn MemToReg hay RegDst thế nào cũng không được làm thay đổi thanh ghi nếu RegWrite=0."
  ],
  "formulas": [
   {
    "expression": "PCSrc = Branch AND Zero cho beq trong mạch đơn giản",
    "meaning": "Nhận đúng loại lệnh nhánh và so sánh bằng nhau mới lấy nhánh."
   },
   {
    "expression": "R-add: RegDst=1, ALUSrc=0, MemToReg=0, RegWrite=1, MemRead=0, MemWrite=0, Branch=0",
    "meaning": "Đọc hai nguồn thanh ghi, cộng rồi ghi rd; bảng giả sử add thực hiện bình thường, không có ngoại lệ."
   },
   {
    "expression": "lw: RegDst=0, ALUSrc=1, MemToReg=1, RegWrite=1, MemRead=1, MemWrite=0, Branch=0",
    "meaning": "Cộng cơ sở với offset, đọc nhớ rồi ghi rt."
   },
   {
    "expression": "sw: RegDst=X, ALUSrc=1, MemToReg=X, RegWrite=0, MemRead=0, MemWrite=1, Branch=0",
    "meaning": "Chỉ ghi RAM; các lựa chọn trên đường ghi thanh ghi không ảnh hưởng kết quả."
   },
   {
    "expression": "beq: RegDst=X, ALUSrc=0, MemToReg=X, RegWrite=0, MemRead=0, MemWrite=0, Branch=1",
    "meaning": "ALU trừ hai nguồn để tạo Zero; không ghi hiệu vào thanh ghi hoặc RAM."
   }
  ],
  "example": {
   "problem": "Lw cần đọc M[100]=7 và ghi vào $t0. ALU đã tính ra địa chỉ 100. Xác định các quyền đọc/ghi và nguồn ghi trả.",
   "steps": [
    "Bật MemRead=1 để đọc word ở địa chỉ 100.",
    "Giữ MemWrite=0 để không sửa ô nhớ đang cần đọc.",
    "Chọn MemToReg=1 để giá trị ghi trả là 7 từ nhớ, không phải địa chỉ 100 từ ALU.",
    "Chọn RegDst=0 để lấy rt=$t0 làm đích và bật RegWrite=1 để giữ giá trị.",
    "Kiểm tra kết quả: $t0 đổi thành 7, còn M[100] vẫn bằng 7."
   ],
   "answer": "Cần MemRead=1, MemWrite=0, MemToReg=1, RegDst=0 và RegWrite=1 ở phần đọc/ghi đang xét."
  },
  "method": [
   "Đọc nghĩa lệnh để quyết định khối nào được phép thay đổi.",
   "Chọn nguồn đầu vào ALU, số hiệu đích và nguồn giá trị ghi trả bằng ba câu hỏi riêng.",
   "Đặt các tín hiệu cho phép ghi trước khi kết luận một MUX có ảnh hưởng hay là X.",
   "Với beq, kiểm tra cả Branch lẫn Zero; với lệnh khác không dùng riêng Zero để quyết định nhánh.",
   "Đối chiếu mức 0/1 với nhãn dây của đúng sơ đồ, vì tên tín hiệu không tự quy định cách đánh số ngõ ở mọi thiết kế."
  ],
  "traps": [
   "RegWrite và MemWrite tác động lên hai khối khác nhau.",
   "RegDst chọn đích, MemToReg chọn giá trị, ALUSrc chọn nguồn tính: không hoán đổi ba chức năng.",
   "Sw đọc rt làm dữ liệu cất dù ALUSrc đã chọn offset cho ALU.",
   "Công thức Branch AND Zero của beq không mô tả nguyên xi bne hoặc mọi thiết kế xử lý nhánh."
  ]
 },
 {
  "id": "pipeline-instruction-paths",
  "title": "Tự đi hết add, lw, sw, beq và hiểu năm bước MIPS",
  "chapters": [
   11,
   12
  ],
  "basics": [
   "IF là lấy mã lệnh theo PC. ID là giải mã và đọc thanh ghi nguồn. EX là dùng ALU tính toán, tính địa chỉ hoặc so sánh. MEM là truy cập bộ nhớ dữ liệu nếu lệnh cần. WB là ghi trả thanh ghi nếu lệnh có đích. Trong pipeline năm tầng chuẩn, các lệnh đi theo các vị trí này dù không phải tầng nào cũng làm thay đổi trạng thái cho mọi loại lệnh.",
   "Năm bước chức năng không đồng nghĩa năm nhịp trong mọi CPU. Datapath đơn chu kỳ hoàn thành các thao tác cần thiết của một lệnh trong một chu kỳ đủ dài. Pipeline chèn thanh ghi giữa các tầng để các lệnh khác nhau cùng tiến triển, mỗi lệnh đi nhiều chu kỳ.",
   "Add rd,rs,rt lấy nội dung hai thanh ghi rs và rt, cộng bằng ALU, rồi ghi tổng vào rd. Bộ nhớ dữ liệu không tham gia tạo tổng. Phân tích add $t0,$t1,$t2: $t0 là đích, $t1 và $t2 là hai nguồn. Các ví dụ ở đây giả sử không có ngoại lệ tràn số có dấu.",
   "Lw rt,offset(rs) dùng nội dung rs làm địa chỉ cơ sở, cộng offset có dấu để có địa chỉ dữ liệu, đọc word rồi ghi vào rt. Sw rt,offset(rs) cũng tính địa chỉ như vậy nhưng ghi nội dung rt ra bộ nhớ. Ở sw, rt là nguồn dữ liệu cất, không phải đích thanh ghi.",
   "Mở rộng dấu giữ nguyên số bù hai khi tăng độ rộng bằng cách lặp bit dấu ở bên trái. Ví dụ 1111 ở 4 bit có giá trị −1; đổi thành 11111111 ở 8 bit vẫn −1. Offset 16 bit của lw/sw được mở rộng lên 32 bit để cộng với cơ sở 32 bit.",
   "Offset lw/sw đã tính theo byte. Cơ sở 100 với offset −4 cho địa chỉ 96, không phải 84. Với truy cập word MIPS chuẩn, địa chỉ cần căn hàng 4 byte; ví dụ 96,100,104 thỏa điều kiện này.",
   "Beq rs,rt,offset kiểm tra hai nội dung thanh ghi bằng nhau. ALU có thể trừ rs−rt để tạo cờ Zero. Bộ cộng nhánh riêng tính địa chỉ đích từ PC+4 và offset nhánh đã mở rộng dấu rồi dịch trái 2. Dịch trái 2 là đổi số lệnh cách nhau sang số byte, không áp dụng cho offset lw/sw.",
   "Beq không lưu hiệu của phép trừ vào thanh ghi. Nếu không bằng nhau thì đi PC+4; nếu bằng nhau thì chọn địa chỉ nhánh trong mô hình không xét delay slot ở đây. Quyết định nhánh có thể gây nguy cơ điều khiển khi các lệnh tiếp theo đã được lấy trong pipeline."
  ],
  "formulas": [
   {
    "expression": "add: R[rd] = R[rs] + R[rt] khi thực hiện bình thường",
    "meaning": "R[tên] là nội dung thanh ghi đó; tổng ghi vào rd."
   },
   {
    "expression": "Địa chỉ lw/sw = R[rs] + sign_extend(offset16)",
    "meaning": "Cộng cơ sở với độ lệch có dấu theo byte."
   },
   {
    "expression": "lw: R[rt] = M[địa chỉ]; sw: M[địa chỉ] = R[rt]",
    "meaning": "Hai lệnh chuyển cùng loại dữ liệu theo hai chiều ngược nhau."
   },
   {
    "expression": "beq lấy nhánh khi R[rs]−R[rt]=0",
    "meaning": "Hiệu bằng 0 dùng để kiểm tra bằng nhau, không để ghi trả."
   },
   {
    "expression": "Đích beq = PC+4 + 4×sign_extend(offset16)",
    "meaning": "Offset nhánh tính theo đơn vị lệnh 4 byte và tương đối với PC+4 trong mô hình MIPS cơ bản."
   }
  ],
  "example": {
   "problem": "Ban đầu $sp=100, $t0=7. Thực hiện sw $t0,4($sp) rồi lw $t1,4($sp). Tính địa chỉ, dữ liệu cất và giá trị nạp.",
   "steps": [
    "Sw đọc cơ sở $sp=100 và nguồn dữ liệu $t0=7.",
    "Offset 4 vẫn là 4 sau mở rộng dấu; ALU tính 100+4=104.",
    "Sw đặt Address=104, WriteData=7 và bật MemWrite, nên M[104]=7.",
    "Lw sau đó tính lại địa chỉ 104 và bật đọc nhớ.",
    "Bộ nhớ trả 7; MUX ghi trả chọn nguồn nhớ và RegWrite cho ghi rt=$t1, nên $t1=7."
   ],
   "answer": "Cả hai lệnh dùng địa chỉ byte 104. Sw cất 7 và lw nạp 7 vào $t1; $sp và $t0 không đổi."
  },
  "method": [
   "Tách rõ các trường nguồn, đích và offset trước khi thay số.",
   "Ghi công việc cần làm tại IF, ID, EX, MEM và WB; đánh dấu tầng không gây cập nhật cho loại lệnh đó.",
   "Với số âm, mở rộng dấu trước khi cộng địa chỉ.",
   "Với lw/sw, tách địa chỉ ALU khỏi dữ liệu bộ nhớ và không nhân offset với 4.",
   "Với beq, tách phép trừ kiểm tra bằng nhau khỏi phép cộng tạo đích nhánh."
  ],
  "traps": [
   "Thứ tự viết thanh ghi ở hợp ngữ không có nghĩa trường đầu tiên luôn là nguồn; add và lw có đích đứng trước.",
   "Sw có nguồn rt nhưng không có ghi trả thanh ghi.",
   "Zero extension biến mẫu bit offset âm thành số dương lớn.",
   "Một lệnh có thể đi qua vị trí MEM trong pipeline mà không đọc/ghi dữ liệu; add không vì thế phải bật MemRead."
  ]
 },
 {
  "id": "pipeline-control-design",
  "title": "Opcode, ALU Control và hai cách xây dựng đơn vị điều khiển",
  "chapters": [
   11
  ],
  "basics": [
   "Một lệnh MIPS32 cơ bản dài 32 bit và được chia thành các trường. Opcode ở phần đầu dùng để nhận diện thao tác hoặc nhóm thao tác. Ví dụ 100011 là lw, 101011 là sw; nhóm R cơ bản có opcode 000000 và còn dùng funct để phân biệt các phép.",
   "CU chính giải mã opcode để tạo các tín hiệu như RegWrite, MemRead, MemWrite và mã phân nhóm ALUOp. ALUOp chưa nhất thiết là mã cuối ở chân chọn phép ALU. Khối ALU Control dùng ALUOp và, khi lệnh cần, funct để phát mã thao tác cụ thể.",
   "Lw và sw đều cần cộng địa chỉ nên ALU Control chọn cộng. Beq cần so sánh bằng nhau nên chọn trừ trong sơ đồ cơ bản. Nhóm R cần xét funct để biết phải cộng, trừ, AND hay OR.",
   "Mẫu mã ALUControl là quy ước phần cứng. Bảng 4 bit được ngân hàng câu hỏi sử dụng có AND=0000, OR=0001, cộng=0010 và trừ=0110. Không có quy tắc lấy giá trị thập phân của chuỗi bit để tự suy ra tên phép; thiết kế khác có thể dùng bảng mã khác.",
   "CU nối cứng tạo tín hiệu bằng mạng cổng logic hoặc mạch trạng thái đã được thiết kế. Với tập lệnh đơn giản, đường giải mã trực tiếp thường thuận lợi cho tốc độ. Nối cứng vẫn có thể dùng clock và các phần tử trạng thái trong CPU đồng bộ.",
   "CU vi chương trình có bộ nhớ điều khiển chứa các vi lệnh. Một lệnh máy có thể được thực hiện qua một chuỗi vi lệnh nội bộ. Vi lệnh chứa hoặc mã hóa các quyết định điều khiển cho một bước, ví dụ chọn nguồn, chọn phép tính và cho phép ghi, có thể kèm cách chọn vi lệnh kế.",
   "Lệnh máy thuộc giao diện mà chương trình sử dụng; vi lệnh là chi tiết điều khiển bên trong một kiểu CPU. Vi lệnh không chỉ là một phép ALU và không đồng nhất với lệnh ứng dụng đặt trong RAM. Cả CU nối cứng lẫn CU vi chương trình đều phải điều phối datapath để cho cùng kết quả kiến trúc đúng."
  ],
  "formulas": [
   {
    "expression": "opcode → CU chính → tín hiệu datapath và ALUOp",
    "meaning": "Giải mã nhóm lệnh trước để quyết định những khối nào cần hoạt động."
   },
   {
    "expression": "ALUOp cùng funct khi cần → ALU Control → mã chọn phép ALU",
    "meaning": "Đây là khối trực tiếp quyết định thao tác cụ thể của ALU trong sơ đồ hai cấp."
   },
   {
    "expression": "Bảng đang xét: 0000=AND; 0001=OR; 0010=cộng; 0110=trừ",
    "meaning": "Bảng quy ước 4 bit của mô hình câu hỏi, không phải mã phổ quát của mọi ALU."
   }
  ],
  "example": {
   "problem": "Trong bảng ALUControl của câu ctl1, giải thích tại sao 0110 phù hợp cho beq so sánh hai nguồn bằng 7.",
   "steps": [
    "Tra đúng bảng: 0110 chọn trừ, không phải cộng 0010.",
    "CU nhận ra beq và yêu cầu phép so sánh bằng nhau qua trừ.",
    "ALU nhận hai giá trị 7 và 7, tính 7−7=0.",
    "Zero=1 kết hợp Branch=1 để chọn nhánh trong mạch beq đơn giản; không ghi hiệu vào thanh ghi."
   ],
   "answer": "0110 chọn trừ theo bảng đang xét; với 7 và 7, hiệu 0 làm điều kiện bằng nhau đúng."
  },
  "method": [
   "Xác định đề hỏi CU chính, ALU Control hay bản thân ALU.",
   "Đọc opcode để phân nhóm; chỉ đọc funct cho những nhóm cần trường đó.",
   "Khi gặp mã ALUControl, tra bảng đi kèm thay vì gán nghĩa cho số bit theo trí nhớ từ thiết kế khác.",
   "Khi so sánh hai loại CU, xét nguồn tạo tín hiệu: mạng logic hay chuỗi vi lệnh trong bộ nhớ điều khiển."
  ],
  "traps": [
   "Opcode không nhất thiết xác định hết phép ALU của mọi lệnh R.",
   "ALUOp và ALUControl có thể khác độ rộng và khác vai trò.",
   "Nối cứng không có nghĩa loại bỏ clock.",
   "Từ thường nhanh hơn trong câu so sánh không chứng minh một kiểu CU luôn nhanh hơn trong mọi thiết kế."
  ]
 },
 {
  "id": "pipeline-overlap-time",
  "title": "Dựng lịch pipeline và tính thời gian từ những nhịp đầu tiên",
  "chapters": [
   12
  ],
  "basics": [
   "Hãy xem mỗi tầng là một bàn làm việc. Một lệnh phải đi qua các bàn theo đúng thứ tự, nhưng khi lệnh 1 sang bàn 2 thì bàn 1 có thể nhận lệnh 2. Các bàn cùng làm việc trên các lệnh khác nhau là chồng lấp; trong từng lệnh, thứ tự công việc vẫn phải được giữ.",
   "Thanh ghi giữa hai tầng chốt kết quả ở cạnh xung và giữ ổn định cho tầng sau ở nhịp kế. Nó còn mang các thông tin cùng lệnh như số hiệu đích hoặc tín hiệu ghi để tránh trộn kết quả lệnh này với quyền ghi của lệnh khác.",
   "Một chu kỳ hay một nhịp là một lượt thời gian đồng bộ của các tầng. Với năm tầng, lệnh 1 đi IF ở nhịp 1, ID2, EX3, MEM4, WB5. Lệnh 2 có thể đi IF2, ID3, EX4, MEM5, WB6 nếu không có chờ.",
   "Độ trễ riêng của một lệnh đi đủ k tầng là k nhịp trong mô hình này. Khoảng cách giữa hai lần hoàn tất khi dây chuyền đã đầy có thể chỉ là một nhịp. Vì vậy một lệnh mất 10 ns từ vào tới ra vẫn có thể đi cùng dây chuyền cho thêm một lệnh hoàn tất mỗi 2 ns.",
   "Pipeline rỗng cần làm đầy trước đầu ra đầu tiên. Với k tầng và n lệnh đơn phát, không stall, lệnh đầu mất k nhịp và n−1 lệnh sau mỗi lệnh thêm một nhịp. Tổng là k+n−1, cũng bằng n cộng k−1 nhịp để lệnh cuối đi hết các tầng còn lại.",
   "Stall làm lịch kéo dài. Nếu đề cho tổng S chu kỳ chờ thực sự cộng thêm vào lịch thì tổng là k+n−1+S. Không nhân S thêm lần nữa với số lệnh. Để đổi ra thời gian, nhân cả số chu kỳ, kể cả chu kỳ chờ, với độ dài một nhịp.",
   "Nếu các lệnh chạy tuần tự không chồng lấp, tổng thời gian là số lệnh nhân thời gian một lệnh. Không dùng công thức pipeline cho trường hợp này. Đơn vị giúp tự phát hiện sai: nhịp nhân ns/nhịp cho ns.",
   "Trong vòng lặp phải đếm số lệnh động, tức mọi lần thực thi. Một dòng bne chạy 10 lần được đếm 10 lệnh, kể cả lần cuối không lấy nhánh. Lịch lý tưởng của vòng lặp bỏ phạt nhánh và các chờ theo giả thiết; muốn tính lịch thực tế phải biết cách xử lý nguy cơ."
  ],
  "formulas": [
   {
    "expression": "C lý tưởng = k+n−1 với n≥1",
    "meaning": "C là số chu kỳ, k là số tầng, n là số lệnh; áp dụng pipeline đơn phát rỗng, mỗi tầng một nhịp, không stall."
   },
   {
    "expression": "C thực hiện = k+n−1+S; T = C×τ",
    "meaning": "S là tổng số chu kỳ phạt thực sự kéo dài lịch và τ là thời gian một chu kỳ."
   },
   {
    "expression": "Độ trễ riêng = kτ; khoảng cách hoàn tất lý tưởng khi đầy = τ",
    "meaning": "Phân biệt thời gian của một lệnh với tốc độ các lệnh nối nhau ra khỏi dây chuyền."
   },
   {
    "expression": "T tuần tự = n×t một lệnh",
    "meaning": "Áp dụng khi thực hiện nối tiếp và không chồng lấp các lệnh."
   }
  ],
  "example": {
   "problem": "Pipeline rỗng năm tầng có nhịp 2 ns, chạy 20 lệnh và bị thêm tổng cộng 3 nhịp stall. Tính số nhịp và thời gian.",
   "steps": [
    "Lệnh đầu cần 5 nhịp; 19 lệnh sau thêm 19 nhịp trong lịch không chờ.",
    "Số nhịp lý tưởng là 5+19=24.",
    "Cộng đúng ba nhịp chờ được 27 nhịp.",
    "Nhân 27 với 2 ns/nhịp được 54 ns.",
    "Kiểm tra cách khác: 24×2=48 ns lý tưởng và 3×2=6 ns chờ; cộng 48+6=54 ns."
   ],
   "answer": "27 chu kỳ, tương ứng 54 ns."
  },
  "method": [
   "Ghi n, k, τ và S, đồng thời đánh dấu pipeline rỗng hay đã đầy.",
   "Đọc kỹ đại lượng hỏi: một lệnh, khoảng cách đầu ra, cả lượt chạy hay số chu kỳ.",
   "Dựng lệnh đầu và lệnh cuối để kiểm tra phần k−1 thay vì học thuộc mà không biết làm đầy.",
   "Đếm lệnh động nếu có vòng lặp; tính cả kiểm tra nhánh cuối và các lệnh ngoài vòng.",
   "Tính chu kỳ trước, đổi ra thời gian sau; kiểm tra lại bằng đầu ra đầu tiên cộng các đầu ra sau."
  ],
  "traps": [
   "n×k là số lượt công việc nếu nối tiếp, không phải số chu kỳ pipeline không chờ.",
   "nτ bỏ quên phần đầu/cuối của pipeline rỗng.",
   "Không cộng 3 chu kỳ thẳng vào 48 ns; phải đổi đơn vị.",
   "Một nhịp toàn cục có nhiều tầng đang làm việc nhưng không vì vậy phải nhân nhịp đó với số tầng khi tính thời gian đồng hồ."
  ]
 },
 {
  "id": "pipeline-clock-performance",
  "title": "Chọn chu kỳ, đổi MHz và phân biệt thông lượng với tăng tốc",
  "chapters": [
   12
  ],
  "basics": [
   "Các tầng pipeline dùng cùng clock. Mỗi chu kỳ phải đủ dài để tầng chậm nhất tạo đầu ra ổn định trước lúc chốt. Tầng nhanh làm xong sớm vẫn đợi cùng cạnh xung, nên lấy độ trễ lớn nhất chứ không lấy trung bình hay cộng tất cả tầng.",
   "Thanh ghi giữa tầng gây phụ phí thời gian, như thời gian đưa giá trị ra và yêu cầu ổn định trước lúc chốt. Khi bài gom phụ phí thành r ns mỗi nhịp, chu kỳ tối thiểu bằng độ trễ logic lớn nhất cộng r. Không cộng phụ phí một lần cho mỗi tầng vào cùng một chu kỳ.",
   "Tần số là số chu kỳ mỗi giây; chu kỳ là thời gian một chu kỳ, nên chúng là nghịch đảo. Một MHz là một triệu chu kỳ mỗi giây, còn một ns là một phần tỉ giây. Vì vậy chu kỳ tính theo ns bằng 1000 chia tần số theo MHz.",
   "Thông lượng là số lệnh hoàn tất chia thời gian. Pipeline đơn phát lý tưởng khi đầy hoàn tất một lệnh mỗi chu kỳ, nên thông lượng bằng 1/τ. Với τ=2 ns, kết quả là 0,5 lệnh/ns, tương đương 500 triệu lệnh mỗi giây trong điều kiện lý tưởng.",
   "Độ trễ hỏi một lệnh phải ở trong dây chuyền bao lâu; thông lượng hỏi trong cùng một khoảng thời gian có bao nhiêu lệnh ra. Hai đại lượng không luôn là nghịch đảo của nhau: năm tầng 2 ns cho độ trễ 10 ns nhưng khoảng cách đầu ra khi đầy là 2 ns.",
   "Tăng tốc so sánh cùng công việc trên hai cách chạy, lấy thời gian cũ chia thời gian mới. Nếu cũ 100 ns, mới 28 ns thì tăng tốc khoảng 3,57 lần. Lấy ngược 28/100 cho phần thời gian còn lại, không phải hệ số nhanh hơn.",
   "Chi phí làm đầy là phần cố định khi chạy một nhóm lệnh. Trung bình thời gian mỗi lệnh của lượt chạy bằng tổng thời gian chia n. Với năm tầng và nhịp 2 ns không chờ, giá trị đó là 2+8/n ns/lệnh, tiến gần 2 khi n tăng rất lớn.",
   "Tăng tốc lý tưởng tiến gần số tầng chỉ trong điều kiện các tầng cân bằng, không phụ phí, không stall và có rất nhiều lệnh so với thời gian làm đầy. Tầng không cân bằng, chờ dữ liệu, tranh tài nguyên hoặc xử lý nhánh đều có thể làm lợi ích nhỏ hơn."
  ],
  "formulas": [
   {
    "expression": "τ tối thiểu = max(t1,t2,…,tk)+r",
    "meaning": "ti là độ trễ logic tầng i, r là phụ phí thanh ghi mỗi chu kỳ theo mô hình bài."
   },
   {
    "expression": "τ(ns)=1000/f(MHz)",
    "meaning": "100 MHz cho 10 ns; 500 MHz cho 2 ns."
   },
   {
    "expression": "Thông lượng đầy lý tưởng = 1/τ",
    "meaning": "Dành cho pipeline đơn phát, không stall, cho một đầu ra mỗi nhịp."
   },
   {
    "expression": "Tăng tốc = T cũ / T mới",
    "meaning": "Tỉ số không có đơn vị, dùng cho cùng một lượng công việc."
   },
   {
    "expression": "T trung bình/lệnh = (n+k−1)τ/n = τ+(k−1)τ/n",
    "meaning": "Áp dụng pipeline rỗng lý tưởng; phần làm đầy chia đều cho càng nhiều lệnh thì càng nhỏ."
   }
  ],
  "example": {
   "problem": "Bốn lệnh độc lập chạy trên datapath đơn chu kỳ 100 MHz hoặc pipeline năm tầng rỗng 500 MHz, không stall. So thời gian và tăng tốc.",
   "steps": [
    "Đơn chu kỳ 100 MHz có nhịp 1000/100=10 ns; bốn lệnh mất 40 ns.",
    "Pipeline 500 MHz có nhịp 1000/500=2 ns.",
    "Bốn lệnh qua năm tầng cần 4+5−1=8 nhịp, nên mất 16 ns.",
    "Tăng tốc của lượt chạy là 40/16=2,5 lần.",
    "Kiểm tra lịch pipeline: bốn lần xong ở 10,12,14,16 ns, nên mốc cuối đúng là 16 ns."
   ],
   "answer": "Đơn chu kỳ mất 40 ns, pipeline mất 16 ns, nhanh hơn 2,5 lần cho bốn lệnh này."
  },
  "method": [
   "Nếu cho độ trễ tầng, chọn max rồi cộng phụ phí đã nêu để tìm τ.",
   "Nếu cho MHz, đổi sang ns/nhịp trước khi nhân số chu kỳ.",
   "Với thông lượng, giữ đơn vị lệnh/thời gian; với khoảng cách đầu ra, giữ thời gian/lệnh.",
   "So tăng tốc bằng hai tổng thời gian cho đúng cùng số lệnh.",
   "Khi đề nói số lệnh rất lớn, viết công thức trung bình rồi xét phần cố định chia n."
  ],
  "traps": [
   "Nhịp 3 ns không đủ cho tầng 4 ns dù các tầng còn lại nhanh hơn.",
   "Tổng 2+3+4+2=11 ns không phải chu kỳ tối thiểu pipeline của bốn tầng đó.",
   "0,5 lệnh/ns không có nghĩa một lệnh mất 0,5 ns.",
   "Tần số pipeline cao gấp 5 không bảo đảm một lượt chỉ có bốn lệnh cũng tăng tốc 5 lần."
  ]
 },
 {
  "id": "pipeline-hazards",
  "title": "Nguy cơ pipeline, stall và giới hạn của forwarding",
  "chapters": [
   12
  ],
  "basics": [
   "Nguy cơ pipeline là tình huống lịch chồng lấp dự kiến có thể làm sai kết quả hoặc đòi tài nguyên chưa sẵn sàng. Ba nhóm cơ bản là dữ liệu, cấu trúc và điều khiển. Cần xác định nguyên nhân rồi mới chọn cách khắc phục và số nhịp chờ.",
   "Nguy cơ dữ liệu RAW, đọc sau ghi, xảy ra khi lệnh sau cần giá trị mới do lệnh trước tạo nhưng đọc quá sớm. Ví dụ add ghi $t0 rồi sub kế tiếp đọc $t0. Hai lệnh có quan hệ sản xuất và sử dụng cùng một giá trị; dùng nội dung cũ của $t0 có thể cho kết quả sai.",
   "Nguy cơ cấu trúc là tranh cùng tài nguyên không đủ khả năng phục vụ. Nếu IF lấy lệnh và MEM đọc dữ liệu cùng lúc qua một bộ nhớ chỉ một cổng, một trong hai phải chờ. Tách đường nhớ hoặc thêm cổng thích hợp có thể gỡ xung đột này; hai lệnh không cần phụ thuộc thanh ghi với nhau.",
   "Nguy cơ điều khiển liên quan địa chỉ lệnh tiếp theo khi có nhánh hoặc nhảy. Lệnh đã lấy có thể thuộc đường sai. Chờ quyết định, dự đoán rồi hủy lệnh sai là những cách xử lý tùy thiết kế. Không thể tự gán một số phạt nhánh cố định nếu đề chưa cho tầng quyết định và cách xử lý.",
   "Stall giữ lệnh chưa thể tiến tiếp và thường chèn một bubble vào phần phía sau. Bubble là lượt không làm thay đổi thanh ghi hoặc RAM. Những lệnh trước đó vẫn có thể tiếp tục đi tới WB để tạo dữ liệu đang được chờ; stall không đòi toàn bộ CPU dừng clock.",
   "Không forwarding, bên dùng phải đợi đọc được giá trị mới từ Register File. Trong quy ước ghi WB nửa đầu và đọc ID nửa sau cùng nhịp, lệnh tạo có WB5 thì lệnh dùng được đọc ID5 ngay. Nếu nó đáng lẽ ID3, nó bị dời hai nhịp, không phải ba.",
   "Forwarding là chuyển một kết quả đã có ở tầng phía sau tới nơi đang cần, thường qua MUX đầu vào ALU, trước khi phải chờ ghi trả rồi đọc lại. Kết quả ALU ở cuối EX3 được giữ trong EX/MEM và dùng được cho EX4 của lệnh kế nếu có đường EX/MEM tới EX. Cặp ALU sang ALU liền nhau vì vậy có thể không stall.",
   "Forwarding không làm dữ liệu xuất hiện sớm hơn thời điểm tạo ra. Lw chỉ có word cuối MEM4, còn lệnh dùng ngay đáng lẽ cần nó trong EX4. Vì không thể dùng dữ liệu cuối nhịp cho đầu nhịp ấy, phải chờ một nhịp để dùng ở EX5 trong mô hình năm tầng chuẩn có forwarding đầy đủ.",
   "Đường forwarding phải tới đúng nơi dùng. Một đường EX/MEM tới EX không tự bảo đảm hỗ trợ mọi so sánh nhánh ở ID hoặc mọi đường dữ liệu store trong thiết kế khác. Số stall phụ thuộc thời điểm sản xuất, thời điểm tiêu thụ, đường chuyển tiếp và quy tắc đọc/ghi thanh ghi đã nêu."
  ],
  "formulas": [
   {
    "expression": "RAW cần kiểm tra: đích lệnh trước = một nguồn thực sự dùng của lệnh sau",
    "meaning": "Còn phải xét lệnh trước có ghi đích, đích có phải $zero và thời điểm dữ liệu sẵn sàng hay không."
   },
   {
    "expression": "Không forwarding, WB5 ghi nửa đầu → ID5 đọc nửa sau → EX6",
    "meaning": "Lệnh kế đáng lẽ ID3/EX4 được dời 2 nhịp theo đúng quy ước đọc/ghi cùng nhịp."
   },
   {
    "expression": "ALU: kết quả cuối EX3 → EX/MEM → đầu vào EX4",
    "meaning": "Cặp ALU liền nhau không phải chờ nếu có đường chuyển tiếp phù hợp."
   },
   {
    "expression": "lw: dữ liệu cuối MEM4 → dùng EX5 sau một nhịp chờ",
    "meaning": "Load-use chuẩn vẫn cần một stall dù có forwarding."
   },
   {
    "expression": "Năm lệnh, năm tầng: 9 lý tưởng; +2=11 không forwarding; +0=9 ALU forwarding; +1=10 load-use forwarding",
    "meaning": "Ba lịch này giả sử chỉ có một phụ thuộc như mô tả và không có nguy cơ khác."
   }
  ],
  "example": {
   "problem": "So ba trường hợp của năm lệnh qua năm tầng với chỉ một cặp phụ thuộc liền nhau: ALU không forwarding có WB/ID cùng nhịp; ALU có EX/MEM→EX; lw rồi add có forwarding chuẩn.",
   "steps": [
    "Lịch nền có 5+5−1=9 nhịp. Lệnh 1 theo IF1,ID2,EX3,MEM4,WB5; lệnh 2 đáng lẽ EX4.",
    "Không forwarding: lệnh 2 phải đợi ID5 đọc giá trị vừa ghi, rồi EX6,MEM7,WB8. Các lệnh sau WB9,WB10,WB11 nên tổng 11 nhịp.",
    "ALU forwarding: kết quả EX3 có sẵn cho EX4 qua EX/MEM, nên lệnh 2 WB6 và lệnh cuối WB9. Tổng vẫn 9 nhịp.",
    "Load-use: word của lw chỉ có cuối MEM4, nên dời add từ EX4 sang EX5. Lệnh cuối WB10, tổng 10 nhịp.",
    "Đối chiếu tăng thêm so với 9: lần lượt 2,0,1 nhịp, phản ánh đúng thời điểm giá trị có thể được dùng."
   ],
   "answer": "Lần lượt 11, 9 và 10 chu kỳ dưới ba bộ giả thiết đã nêu."
  },
  "method": [
   "Gạch dưới đích của lệnh tạo và các nguồn thực sự được đọc của lệnh dùng.",
   "Ghi tầng và nhịp dữ liệu được tạo ra, sau đó ghi tầng và nhịp lệnh sau cần nó.",
   "Xác định đường chuyển tiếp được phép; nếu không có, xác định nhịp đọc Register File thấy giá trị mới.",
   "Chèn ít nhịp chờ nhất để dữ liệu tới kịp, rồi dựng mốc WB của lệnh cuối kiểm tra tổng.",
   "Tách tranh tài nguyên và phạt nhánh khỏi phụ thuộc dữ liệu; chỉ cộng các chu kỳ thực sự kéo dài lịch theo giả thiết."
  ],
  "traps": [
   "Forwarding không bảo đảm xóa mọi stall, đặc biệt load-use khi dữ liệu chỉ sẵn cuối MEM.",
   "Đọc và ghi cùng nhịp hay khác nhịp làm kết quả không forwarding thay đổi; phải dùng đúng quy ước của đề.",
   "Phụ thuộc dữ liệu không tự động nghĩa phải stall nếu forwarding đã cấp kịp.",
   "Không cộng máy móc mọi số phạt độc lập khi các nguy cơ chồng nhau; cần lịch hoặc tổng stall thực sự được đề cho.",
   "Đừng gọi xung đột một cổng nhớ là RAW khi không có quan hệ tạo và dùng cùng giá trị thanh ghi."
  ]
 }
];
