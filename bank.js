const bank=[
 {
  "id": "cpu1",
  "c": 7,
  "p": 3,
  "t": "Bộ xử lý trung tâm làm công việc chính nào?",
  "o": [
   "Giữ tệp lâu dài",
   "Thực thi lệnh và xử lý dữ liệu",
   "Hiển thị hình ảnh",
   "Cấp điện"
  ],
  "a": 1,
  "e": "CPU lấy lệnh, giải mã rồi điều phối phép tính hay chuyển dữ liệu.",
  "ex": "Khi bạn tính 8 + 9, CPU thực hiện phép cộng trước khi màn hình hiện 17.",
  "d": [
   "Tệp nằm trên SSD hoặc HDD sau khi tắt máy.",
   "CPU lấy lệnh, giải mã rồi điều phối phép tính hay chuyển dữ liệu.",
   "Màn hình chỉ cho bạn thấy kết quả.",
   "Bộ nguồn mới chuyển đổi và cấp điện.",
   "Đề đủ dữ kiện để chọn «Thực thi lệnh và xử lý dữ liệu». CPU lấy lệnh, giải mã rồi điều phối phép tính hay chuyển dữ liệu."
  ],
  "ref": "[Computer organization] Chapter 7 - Computer components.docx · Câu 1",
  "lesson": "performance-components",
  "study": {
   "prerequisites": [
    "Lệnh máy là một yêu cầu nhỏ mà bộ xử lý hiểu được, chẳng hạn cộng hai số hoặc đọc dữ liệu.",
    "CPU là bộ xử lý trung tâm, lấy lệnh, giải mã lệnh rồi điều khiển việc thực hiện lệnh."
   ],
   "steps": [
    "Từ khóa là công việc chính của bộ xử lý trung tâm: tìm bộ phận thực hiện lệnh.",
    "CPU có thể tính 8 + 9 = 17 và điều khiển chuyển kết quả; việc này phù hợp với thực thi lệnh và xử lý dữ liệu.",
    "Giữ tệp lâu dài thuộc ổ lưu trữ, hiển thị thuộc màn hình, cấp điện thuộc bộ nguồn. Chọn Thực thi lệnh và xử lý dữ liệu."
   ],
   "check": "Theo dõi một phép cộng: lệnh đi vào CPU, kết quả mới được gửi tới màn hình; màn hình không tự thực hiện chương trình cộng.",
   "pitfall": "Nhầm nơi hiện kết quả với nơi thực hiện phép tính tạo ra kết quả."
  }
 },
 {
  "id": "cpu2",
  "c": 7,
  "p": 2,
  "t": "CPU là chữ viết tắt của cụm nào?",
  "o": [
   "Central Processing Unit",
   "Computer Processing Utility",
   "Central Program Unit",
   "Computer Processor Unit"
  ],
  "a": 0,
  "e": "Central là trung tâm, Processing là xử lý, Unit là bộ phận.",
  "ex": "Mở máy tính bỏ túi là chạy một program trên processing unit.",
  "d": [
   "Central là trung tâm, Processing là xử lý, Unit là bộ phận.",
   "Utility thường chỉ một tiện ích phần mềm.",
   "Program là chương trình được chạy.",
   "Chữ C chỉ vai trò trung tâm, không viết tắt cho computer.",
   "Đề đủ dữ kiện để chọn «Central Processing Unit». Central là trung tâm, Processing là xử lý, Unit là bộ phận."
  ],
  "ref": "[Computer organization] Chapter 7 - Computer components.docx · Câu 2",
  "lesson": "performance-components",
  "study": {
   "prerequisites": [
    "Tên viết tắt lấy các chữ đầu của cụm từ đầy đủ theo đúng thứ tự.",
    "Central Processing Unit nghĩa là bộ xử lý trung tâm: Central là trung tâm, Processing là xử lý, Unit là bộ phận."
   ],
   "steps": [
    "Tách CPU thành C, P, U.",
    "Ghép lần lượt với Central, Processing, Unit, được Central Processing Unit.",
    "Đối chiếu bốn lựa chọn và chọn đúng tên chuẩn Central Processing Unit."
   ],
   "check": "Lấy lại chữ đầu của Central Processing Unit được C–P–U và dịch nghĩa được đúng bộ xử lý trung tâm.",
   "pitfall": "Thấy Computer cũng bắt đầu bằng C rồi chọn một cụm gần giống tên chuẩn."
  }
 },
 {
  "id": "cpu3",
  "c": 7,
  "p": 3,
  "t": "Bộ nhớ chính trong máy tính cá nhân thường là gì?",
  "o": [
   "RAM",
   "SSD",
   "CPU",
   "GPU"
  ],
  "a": 0,
  "e": "RAM giữ các trang lệnh và dữ liệu của chương trình đang chạy.",
  "ex": "Mở một ảnh từ SSD, phần ảnh đang sửa nằm trong RAM.",
  "d": [
   "RAM giữ các trang lệnh và dữ liệu của chương trình đang chạy.",
   "SSD lưu bản đã ghi lâu dài.",
   "CPU thực thi lệnh đọc và ghi bộ nhớ.",
   "GPU chuyên tính toán song song cho hình ảnh.",
   "Đề đủ dữ kiện để chọn «RAM». RAM giữ các trang lệnh và dữ liệu của chương trình đang chạy."
  ],
  "ref": "[Computer organization] Chapter 7 - Computer components.docx · Câu 3",
  "lesson": "performance-components",
  "study": {
   "prerequisites": [
    "Bộ nhớ chính là vùng chứa lệnh và dữ liệu đang dùng để bộ xử lý truy cập trong lúc chạy chương trình.",
    "RAM là bộ nhớ đọc ghi làm vùng làm việc của máy; RAM chính trong máy tính cá nhân thường dùng DRAM.",
    "SSD là thiết bị lưu trữ giữ được tệp sau khi tắt nguồn."
   ],
   "steps": [
    "Đề hỏi bộ nhớ chính, tức vùng làm việc của chương trình đang chạy.",
    "RAM có vai trò đó; SSD giữ tệp lâu dài trước và sau khi mở chương trình.",
    "CPU và GPU là các bộ xử lý, không phải tên của bộ nhớ chính. Chọn RAM."
   ],
   "check": "Khi mở ảnh, bản đã lưu ở SSD còn phần dữ liệu đang sửa được đưa vào RAM; điều này khớp vai trò bộ nhớ chính.",
   "pitfall": "Gọi mọi nơi chứa dữ liệu là bộ nhớ chính rồi chọn SSD."
  }
 },
 {
  "id": "cpu4",
  "c": 7,
  "p": 3,
  "t": "Khi máy mất điện, điều gì thường xảy ra với dữ liệu chỉ có trong DRAM?",
  "o": [
   "Được lưu vĩnh viễn",
   "Chuyển hết sang CPU",
   "Bị mất",
   "Chép vào bo mạch chủ"
  ],
  "a": 2,
  "e": "Điện tích trong ô DRAM phải được làm tươi. Ngắt nguồn đủ lâu thì mất trạng thái.",
  "ex": "Bản nháp chưa lưu có thể biến mất sau khi máy cúp điện.",
  "d": [
   "Muốn giữ lâu cần ghi ra thiết bị không mất dữ liệu khi ngắt điện.",
   "Thanh ghi CPU cũng mất trạng thái.",
   "Điện tích trong ô DRAM phải được làm tươi. Ngắt nguồn đủ lâu thì mất trạng thái.",
   "Bo mạch không tự sao lưu nội dung RAM.",
   "Đề đủ dữ kiện để chọn «Bị mất». Điện tích trong ô DRAM phải được làm tươi. Ngắt nguồn đủ lâu thì mất trạng thái."
  ],
  "ref": "[Computer organization] Chapter 7 - Computer components.docx · Câu 4",
  "lesson": "performance-components",
  "study": {
   "prerequisites": [
    "DRAM là bộ nhớ giữ bit bằng điện tích và cần được làm tươi định kỳ khi có nguồn điện.",
    "Bộ nhớ khả biến là bộ nhớ không giữ được nội dung khi mất nguồn đủ lâu.",
    "Lưu tệp là ghi dữ liệu ra thiết bị giữ được nội dung sau khi ngắt điện, chẳng hạn SSD."
   ],
   "steps": [
    "Chú ý điều kiện dữ liệu chỉ có trong DRAM: đề không nói đã lưu ra ổ đĩa.",
    "Khi mất điện, DRAM không còn được làm tươi; điện tích suy giảm làm mất trạng thái các bit.",
    "Không có thao tác tự chép toàn bộ dữ liệu sang CPU hay bo mạch chủ trong giả thiết. Chọn Bị mất."
   ],
   "check": "Đối chiếu với bản nháp chưa lưu: mở lại máy không thể trông đợi lấy bản nháp chỉ từ nội dung DRAM trước khi mất điện.",
   "pitfall": "Cho rằng máy tự lưu tất cả dữ liệu RAM mỗi khi nguồn điện đột ngột ngắt."
  }
 },
 {
  "id": "cpu5",
  "c": 7,
  "p": 1,
  "t": "Khối nào chuyên dựng hình 3D?",
  "o": [
   "PSU",
   "GPU",
   "RAM",
   "HDD"
  ],
  "a": 1,
  "e": "GPU có nhiều đơn vị tính có thể xử lý song song các điểm ảnh.",
  "ex": "Khi bạn xoay mô hình, nhiều điểm ảnh phải đổi màu cùng lúc.",
  "d": [
   "PSU cấp năng lượng cho card đồ họa.",
   "GPU có nhiều đơn vị tính có thể xử lý song song các điểm ảnh.",
   "RAM giữ dữ liệu hình ảnh để tính.",
   "HDD chứa tệp mô hình trước khi mở.",
   "Đề đủ dữ kiện để chọn «GPU». GPU có nhiều đơn vị tính có thể xử lý song song các điểm ảnh."
  ],
  "ref": "[Computer organization] Chapter 7 - Computer components.docx · Câu 5",
  "lesson": "performance-components",
  "study": {
   "prerequisites": [
    "GPU là bộ xử lý đồ họa có nhiều đơn vị tính phù hợp với các phép tính lặp trên nhiều điểm ảnh và đỉnh hình học.",
    "Dựng hình 3D là tính hình ảnh từ mô hình không gian, góc nhìn, vật liệu và ánh sáng."
   ],
   "steps": [
    "Xác định công việc là tính hình ảnh từ cảnh 3D.",
    "GPU chuyên thực hiện nhiều phép tính đồ họa song song, phù hợp với công việc này.",
    "PSU cấp điện, RAM giữ dữ liệu, HDD giữ tệp mô hình; không bộ phận nào trong ba bộ phận đó chuyên dựng hình. Chọn GPU."
   ],
   "check": "Khi xoay mô hình, GPU tính lại ảnh còn tệp mô hình vẫn có thể nằm nguyên trên HDD; như vậy tính ảnh và lưu ảnh là hai vai trò khác nhau.",
   "pitfall": "Chọn RAM vì dữ liệu hình ảnh có nằm trong RAM, nhưng chứa dữ liệu không đồng nghĩa thực hiện phép dựng hình."
  }
 },
 {
  "id": "cpu6",
  "c": 7,
  "p": 1,
  "t": "Bo mạch chủ có vai trò chính nào?",
  "o": [
   "Lưu toàn bộ tệp",
   "Kết nối các linh kiện",
   "Hiển thị thông tin",
   "Chỉ tạo âm thanh"
  ],
  "a": 1,
  "e": "Các khe cắm và đường tín hiệu trên bo cho phép linh kiện giao tiếp.",
  "ex": "Lắp RAM vào khe giúp CPU có đường đọc dữ liệu.",
  "d": [
   "Ổ lưu trữ mới chứa tệp.",
   "Các khe cắm và đường tín hiệu trên bo cho phép linh kiện giao tiếp.",
   "Màn hình nhận tín hiệu để hiển thị.",
   "Âm thanh chỉ là một chức năng có thể tích hợp.",
   "Đề đủ dữ kiện để chọn «Kết nối các linh kiện». Các khe cắm và đường tín hiệu trên bo cho phép linh kiện giao tiếp."
  ],
  "ref": "[Computer organization] Chapter 7 - Computer components.docx · Câu 6",
  "lesson": "performance-components",
  "study": {
   "prerequisites": [
    "Bo mạch chủ là bảng mạch chính có đế cắm, khe cắm và đường tín hiệu để nối các linh kiện.",
    "Giao tiếp giữa linh kiện là truyền dữ liệu và tín hiệu điều khiển qua các đường kết nối."
   ],
   "steps": [
    "Tìm chức năng bao quát của bo mạch chủ thay vì một chức năng phụ có thể được tích hợp.",
    "CPU, RAM và các bộ điều khiển gắn với hệ thống thông qua đế cắm, khe cắm và đường mạch.",
    "Lưu tệp thuộc ổ lưu trữ, hiển thị thuộc màn hình; âm thanh chỉ là một phần có thể tích hợp. Chọn Kết nối các linh kiện."
   ],
   "check": "Thanh RAM dù còn nguyên chip vẫn cần gắn đúng khe và có đường tín hiệu tới bộ xử lý để được sử dụng.",
   "pitfall": "Thấy bo mạch chủ có cổng âm thanh rồi cho rằng nhiệm vụ chính của cả bo chỉ là tạo âm thanh."
  }
 },
 {
  "id": "cpu7",
  "c": 7,
  "p": 1,
  "t": "Bộ phận nào cấp điện cho các linh kiện trong máy bàn?",
  "o": [
   "CPU",
   "RAM",
   "PSU",
   "GPU"
  ],
  "a": 2,
  "e": "Bộ nguồn chuyển điện lưới sang các mức điện áp một chiều phù hợp.",
  "ex": "Card đồ họa mạnh có thể cần thêm đầu cấp điện từ PSU.",
  "d": [
   "CPU tiêu thụ điện để tính toán.",
   "RAM cần điện để giữ trạng thái.",
   "Bộ nguồn chuyển điện lưới sang các mức điện áp một chiều phù hợp.",
   "GPU dùng điện để dựng hình.",
   "Đề đủ dữ kiện để chọn «PSU». Bộ nguồn chuyển điện lưới sang các mức điện áp một chiều phù hợp."
  ],
  "ref": "[Computer organization] Chapter 7 - Computer components.docx · Câu 7",
  "lesson": "performance-components",
  "study": {
   "prerequisites": [
    "PSU là bộ nguồn chuyển điện đầu vào thành các mức điện một chiều phù hợp để cấp cho linh kiện.",
    "Linh kiện điện tử như CPU, RAM và GPU cần tiêu thụ điện để hoạt động."
   ],
   "steps": [
    "Đề hỏi bộ phận cung cấp điện trong máy bàn.",
    "PSU nhận điện đầu vào và đưa nguồn phù hợp tới bo mạch, ổ đĩa và các linh kiện khác.",
    "CPU, RAM, GPU đều dùng nguồn đó để hoạt động. Chọn PSU."
   ],
   "check": "Lần theo đầu cấp điện phụ của card đồ họa: dây này đi từ bộ nguồn tới card, xác nhận PSU là bên cấp điện.",
   "pitfall": "Nhầm CPU là trung tâm xử lý nên cũng phải là nơi tạo và cấp điện cho cả máy."
  }
 },
 {
  "id": "cpu8",
  "c": 7,
  "p": 0,
  "t": "PSU viết đầy đủ thế nào?",
  "o": [
   "Power Storage Unit",
   "Processing Supply Unit",
   "Power Supply Unit",
   "Personal System Unit"
  ],
  "a": 2,
  "e": "Power supply là nguồn điện. Unit chỉ cả bộ nguồn.",
  "ex": "Trên nhãn PSU bạn thường thấy công suất tính bằng watt.",
  "d": [
   "Storage gợi ý tích trữ như pin.",
   "Processing nói về xử lý lệnh.",
   "Power supply là nguồn điện. Unit chỉ cả bộ nguồn.",
   "Personal System không mô tả vai trò cấp điện.",
   "Đề đủ dữ kiện để chọn «Power Supply Unit». Power supply là nguồn điện. Unit chỉ cả bộ nguồn."
  ],
  "ref": "[Computer organization] Chapter 7 - Computer components.docx · Câu 8",
  "lesson": "performance-components",
  "study": {
   "prerequisites": [
    "Power là điện năng; Supply là cung cấp; Unit là một bộ phận hoàn chỉnh.",
    "Power Supply Unit là tên tiếng Anh của bộ nguồn, viết tắt là PSU."
   ],
   "steps": [
    "Ghép P với Power để nói đến điện năng.",
    "Ghép S với Supply vì nhiệm vụ là cung cấp điện, rồi U với Unit.",
    "Cụm thu được là Power Supply Unit; chọn cụm đầy đủ này."
   ],
   "check": "Đọc nghĩa cả cụm: bộ cung cấp điện khớp chức năng của PSU; Power Storage Unit lại chỉ ý tích trữ điện.",
   "pitfall": "Đổi Supply thành Storage vì cả hai đều bắt đầu bằng S."
  }
 },
 {
  "id": "cpu9",
  "c": 7,
  "p": 2,
  "t": "Thiết bị nào thường dùng flash và không cần bộ phận cơ chuyển động?",
  "o": [
   "HDD",
   "SSD",
   "Đĩa quang",
   "Băng từ"
  ],
  "a": 1,
  "e": "SSD ghi trạng thái điện trong chip flash nên truy cập không phải chờ đầu đọc di chuyển.",
  "ex": "Mở hàng trăm ảnh nhỏ thường nhanh hơn trên SSD.",
  "d": [
   "HDD cần đầu đọc và đĩa quay.",
   "SSD ghi trạng thái điện trong chip flash nên truy cập không phải chờ đầu đọc di chuyển.",
   "Ổ quang quay đĩa để đọc bằng laser.",
   "Băng cần cuộn đến đoạn dữ liệu.",
   "Đề đủ dữ kiện để chọn «SSD». SSD ghi trạng thái điện trong chip flash nên truy cập không phải chờ đầu đọc di chuyển."
  ],
  "ref": "[Computer organization] Chapter 7 - Computer components.docx · Câu 9",
  "lesson": "performance-components",
  "study": {
   "prerequisites": [
    "Flash là loại bộ nhớ điện tử giữ được dữ liệu khi mất nguồn và được dùng phổ biến trong SSD.",
    "SSD là ổ lưu trữ thể rắn, truy cập chip nhớ thay vì quay đĩa và dịch đầu đọc.",
    "Cơ cấu chuyển động là bộ phận vật lý phải quay hoặc di chuyển để tìm dữ liệu."
   ],
   "steps": [
    "Đề nêu hai dấu hiệu cùng lúc: thường dùng flash và không cần bộ phận cơ chuyển động.",
    "SSD đọc ghi trên chip flash nên đáp ứng cả hai dấu hiệu.",
    "HDD quay đĩa từ, ổ quang quay đĩa, băng từ phải cuộn băng. Chọn SSD."
   ],
   "check": "Kiểm tra theo cơ chế tìm dữ liệu: SSD chọn địa chỉ điện tử, còn ba lựa chọn khác phải di chuyển vật mang dữ liệu hoặc đầu đọc.",
   "pitfall": "Cho rằng SSD và HDD chỉ khác tên, cùng dùng đĩa từ quay."
  }
 },
 {
  "id": "cpu10",
  "c": 7,
  "p": 1,
  "t": "Thiết bị nào lưu dữ liệu trên đĩa từ quay?",
  "o": [
   "SSD",
   "RAM",
   "HDD",
   "CPU"
  ],
  "a": 2,
  "e": "Ổ cứng HDD dùng đầu từ đọc các vùng trên đĩa quay.",
  "ex": "Đọc hai tệp ở xa nhau có thể phải chờ dịch đầu từ.",
  "d": [
   "SSD dùng chip flash.",
   "RAM chính thường là DRAM.",
   "Ổ cứng HDD dùng đầu từ đọc các vùng trên đĩa quay.",
   "CPU xử lý dữ liệu bằng mạch điện tử.",
   "Đề đủ dữ kiện để chọn «HDD». Ổ cứng HDD dùng đầu từ đọc các vùng trên đĩa quay."
  ],
  "ref": "[Computer organization] Chapter 7 - Computer components.docx · Câu 10",
  "lesson": "performance-components",
  "study": {
   "prerequisites": [
    "HDD là ổ cứng lưu dữ liệu bằng trạng thái từ trên các mặt đĩa quay.",
    "Đầu từ là bộ phận đọc ghi các vùng dữ liệu trên đĩa của HDD."
   ],
   "steps": [
    "Gạch chân dấu hiệu đĩa từ quay trong câu hỏi.",
    "HDD có đĩa quay và đầu từ, đúng với cơ chế được mô tả.",
    "SSD dùng chip nhớ, RAM là vùng làm việc, CPU là bộ xử lý. Chọn HDD."
   ],
   "check": "Một lần đọc HDD có thể phải đợi đầu từ tới đúng vị trí và đĩa quay tới đúng vùng; hai việc này giải thích trực tiếp mô tả của đề.",
   "pitfall": "Chọn SSD chỉ vì cả SSD và HDD đều là ổ lưu trữ."
  }
 },
 {
  "id": "cpu11",
  "c": 7,
  "p": 2,
  "t": "Trong bốn linh kiện sau, đâu là nơi tạm giữ chương trình đang chạy để CPU truy cập?",
  "o": [
   "RAM",
   "HDD",
   "PSU",
   "Bo mạch chủ"
  ],
  "a": 0,
  "e": "Hệ điều hành đưa các trang cần dùng từ ổ đĩa vào RAM.",
  "ex": "Mở thêm tab trình duyệt thường làm tăng lượng RAM đang dùng.",
  "d": [
   "Hệ điều hành đưa các trang cần dùng từ ổ đĩa vào RAM.",
   "Ổ đĩa lưu cả chương trình chưa chạy.",
   "PSU không có vai trò cấp phát trang nhớ.",
   "Bo mạch là nơi gắn thanh RAM.",
   "Đề đủ dữ kiện để chọn «RAM». Hệ điều hành đưa các trang cần dùng từ ổ đĩa vào RAM."
  ],
  "ref": "[Computer organization] Chapter 7 - Computer components.docx · Câu 11",
  "lesson": "performance-components",
  "study": {
   "prerequisites": [
    "RAM là vùng đọc ghi giữ các phần chương trình và dữ liệu đang cần trong lúc máy chạy.",
    "Hệ điều hành là phần mềm quản lý tài nguyên, trong đó có việc đưa các trang cần dùng từ ổ lưu trữ vào RAM."
   ],
   "steps": [
    "Từ tạm giữ và đang chạy cho biết đề hỏi vùng làm việc hiện thời.",
    "Các phần chương trình cần thực thi được đưa vào RAM để bộ xử lý truy cập qua hệ thống nhớ.",
    "HDD giữ bản lưu; PSU cấp điện; bo mạch chủ nối linh kiện. Chọn RAM."
   ],
   "check": "Mở thêm tab trình duyệt thường tăng RAM đang dùng dù không cài thêm chương trình vào HDD, phù hợp với vai trò tạm giữ.",
   "pitfall": "Nhầm tệp chương trình nằm trên HDD với các phần chương trình đang được dùng trong RAM."
  }
 },
 {
  "id": "cpu12",
  "c": 7,
  "p": 0,
  "t": "Khối tản nhiệt gắn trên CPU dùng để làm gì?",
  "o": [
   "Lưu dữ liệu",
   "Tăng dung lượng ổ",
   "Đưa nhiệt ra môi trường",
   "Cấp điện"
  ],
  "a": 2,
  "e": "Lá kim loại tăng diện tích trao đổi nhiệt với không khí.",
  "ex": "Quạt thổi qua các lá nhôm giúp CPU bớt nóng khi xuất video.",
  "d": [
   "Kim loại dẫn nhiệt không phải ô nhớ.",
   "Tản nhiệt không bổ sung chip flash.",
   "Lá kim loại tăng diện tích trao đổi nhiệt với không khí.",
   "Điện đến từ bộ nguồn.",
   "Đề đủ dữ kiện để chọn «Đưa nhiệt ra môi trường». Lá kim loại tăng diện tích trao đổi nhiệt với không khí."
  ],
  "ref": "[Computer organization] Chapter 7 - Computer components.docx · Câu 12",
  "lesson": "performance-components",
  "study": {
   "prerequisites": [
    "CPU tỏa nhiệt khi hoạt động vì một phần điện năng chuyển thành nhiệt.",
    "Khối tản nhiệt là bộ phận dẫn nhiệt từ chip ra bề mặt có diện tích lớn để truyền nhiệt ra môi trường."
   ],
   "steps": [
    "Xác định vật được hỏi là khối tản nhiệt gắn trên CPU.",
    "Nhiệt đi từ CPU sang đế và các lá kim loại, rồi ra không khí; quạt có thể hỗ trợ luồng khí.",
    "Khối này không bổ sung bộ nhớ hay cấp điện. Chọn Đưa nhiệt ra môi trường."
   ],
   "check": "Các lá tản nhiệt mỏng tạo nhiều diện tích tiếp xúc với không khí; cấu tạo đó phù hợp trao đổi nhiệt chứ không phù hợp lưu tệp.",
   "pitfall": "Cho rằng khối kim loại đặt trên CPU trực tiếp tăng dung lượng hoặc tạo năng lượng cho CPU."
  }
 },
 {
  "id": "cpu13",
  "c": 7,
  "p": 3,
  "t": "Khối nào trong CPU chuyên thực hiện phép toán số học và logic?",
  "o": [
   "ALU",
   "PSU",
   "SSD",
   "BIOS"
  ],
  "a": 0,
  "e": "ALU nhận toán hạng và tín hiệu chọn phép toán, rồi trả kết quả.",
  "ex": "Cùng hai số 5 và 3, ALU có thể cộng ra 8 hoặc AND ra 1.",
  "d": [
   "ALU nhận toán hạng và tín hiệu chọn phép toán, rồi trả kết quả.",
   "PSU cấp điện cho mạch.",
   "SSD lưu tệp lâu dài.",
   "BIOS là phần mềm khởi động.",
   "Đề đủ dữ kiện để chọn «ALU». ALU nhận toán hạng và tín hiệu chọn phép toán, rồi trả kết quả."
  ],
  "ref": "[Computer organization] Chapter 7 - Computer components.docx · Câu 13",
  "lesson": "performance-components",
  "study": {
   "prerequisites": [
    "ALU là khối số học và logic bên trong CPU, thực hiện các phép như cộng, trừ, AND, OR theo tín hiệu điều khiển.",
    "Toán hạng là dữ liệu đầu vào của một phép tính, chẳng hạn 5 và 3 trong phép cộng 5 + 3."
   ],
   "steps": [
    "Đề hỏi khối thực hiện phép toán số học và logic, đúng hai nhóm nhiệm vụ của ALU.",
    "Với toán hạng 5 và 3, phép cộng cho 8; viết nhị phân 101 AND 011 cho 001, tức 1. Đây là các phép ALU xử lý.",
    "PSU cấp điện, SSD lưu trữ, BIOS là firmware khởi động. Chọn ALU."
   ],
   "check": "Cùng cặp dữ liệu có thể cho kết quả khác tùy tín hiệu chọn cộng hay AND, đúng mô tả đầu vào và đầu ra của ALU.",
   "pitfall": "Nhầm BIOS là một khối mạch làm phép tính trong CPU vì nó cũng liên quan khởi động máy."
  }
 },
 {
  "id": "cpu14",
  "c": 7,
  "p": 2,
  "t": "ALU viết đầy đủ thế nào?",
  "o": [
   "Arithmetic Logic Unit",
   "Advanced Logic Utility",
   "Arithmetic Loading Unit",
   "Automatic Logic Unit"
  ],
  "a": 0,
  "e": "Arithmetic chỉ phép số học, Logic chỉ phép trên bit.",
  "ex": "Phép trừ và phép XOR là hai ví dụ cho hai phần tên gọi.",
  "d": [
   "Arithmetic chỉ phép số học, Logic chỉ phép trên bit.",
   "Utility gợi đến phần mềm tiện ích.",
   "Loading là nạp, thiếu phần logic.",
   "Automatic không diễn tả số học.",
   "Đề đủ dữ kiện để chọn «Arithmetic Logic Unit». Arithmetic chỉ phép số học, Logic chỉ phép trên bit."
  ],
  "ref": "[Computer organization] Chapter 7 - Computer components.docx · Câu 14",
  "lesson": "performance-components",
  "study": {
   "prerequisites": [
    "Arithmetic nghĩa là số học, gồm các phép tính trên số như cộng và trừ.",
    "Logic trong tên ALU nói đến các phép logic như AND, OR, XOR trên bit.",
    "Unit nghĩa là bộ phận hoặc khối thực hiện một nhóm chức năng."
   ],
   "steps": [
    "Ghép A với Arithmetic để nêu chức năng số học.",
    "Ghép L với Logic và U với Unit để nêu khối thực hiện cả số học lẫn logic.",
    "Chọn Arithmetic Logic Unit; các cụm có Advanced, Loading hoặc Automatic không phải tên chuẩn."
   ],
   "check": "Phép trừ thuộc Arithmetic, phép XOR thuộc Logic; cả hai nhóm đều có mặt trong tên Arithmetic Logic Unit.",
   "pitfall": "Chọn Arithmetic Loading Unit vì nhớ ALU có liên quan dữ liệu được nạp, nhưng chữ L trong tên là Logic."
  }
 },
 {
  "id": "cpu15",
  "c": 7,
  "p": 2,
  "t": "Bộ nhớ nào trong các lựa chọn thường giữ firmware khởi động qua nhiều lần tắt máy?",
  "o": [
   "RAM",
   "ROM hoặc flash ROM",
   "GPU",
   "Cache CPU"
  ],
  "a": 1,
  "e": "Firmware cần tồn tại khi mất điện để CPU có mã khởi động lần sau.",
  "ex": "Máy vẫn vào được màn hình thiết lập khi tháo ổ SSD.",
  "d": [
   "DRAM mất dữ liệu khi tắt nguồn.",
   "Firmware cần tồn tại khi mất điện để CPU có mã khởi động lần sau.",
   "GPU xử lý đồ họa, không phải loại bộ nhớ.",
   "Cache giữ bản sao tạm và nhỏ.",
   "Đề đủ dữ kiện để chọn «ROM hoặc flash ROM». Firmware cần tồn tại khi mất điện để CPU có mã khởi động lần sau."
  ],
  "ref": "[Computer organization] Chapter 7 - Computer components.docx · Câu 15",
  "lesson": "performance-components",
  "study": {
   "prerequisites": [
    "Firmware là chương trình gắn với thiết bị, có thể chứa mã khởi động và thiết lập phần cứng.",
    "ROM và flash ROM là bộ nhớ giữ được nội dung sau khi tắt điện; flash ROM có thể được ghi lại theo quy trình thích hợp.",
    "RAM và cache CPU thông thường là bộ nhớ khả biến nên không giữ nội dung qua mất nguồn."
   ],
   "steps": [
    "Firmware khởi động phải có sẵn ngay ở lần bật máy tiếp theo.",
    "Vì vậy nơi giữ firmware phải bảo toàn nội dung qua nhiều lần tắt nguồn, phù hợp với ROM hoặc flash ROM.",
    "RAM và cache không có tính chất đó; GPU là bộ xử lý. Chọn ROM hoặc flash ROM."
   ],
   "check": "Máy có thể vào màn hình thiết lập firmware dù tháo SSD: mã khởi động vẫn ở bộ nhớ không mất dữ liệu trên bo mạch.",
   "pitfall": "Cho rằng mọi chương trình, kể cả mã khởi động đầu tiên, đều chỉ được giữ trong RAM."
  }
 },
 {
  "id": "cpu16",
  "c": 7,
  "p": 3,
  "t": "Loại bộ nhớ nào thường nhỏ hơn RAM, nhanh hơn và ở sát lõi xử lý?",
  "o": [
   "HDD",
   "Đĩa quang",
   "Cache",
   "USB flash"
  ],
  "a": 2,
  "e": "Cache chứa những khối có khả năng dùng lại, giúp giảm thời gian chờ RAM.",
  "ex": "Khi lặp qua vài số nhiều lần, lần sau có thể đọc ngay tại L1.",
  "d": [
   "HDD chậm vì cơ khí.",
   "Đĩa quang cần đầu đọc laser.",
   "Cache chứa những khối có khả năng dùng lại, giúp giảm thời gian chờ RAM.",
   "USB flash là lưu trữ ngoài.",
   "Đề đủ dữ kiện để chọn «Cache». Cache chứa những khối có khả năng dùng lại, giúp giảm thời gian chờ RAM."
  ],
  "ref": "[Computer organization] Chapter 7 - Computer components.docx · Câu 16",
  "lesson": "performance-components",
  "study": {
   "prerequisites": [
    "Cache CPU là bộ nhớ nhỏ và nhanh giữ các bản sao lệnh hoặc dữ liệu có khả năng sắp dùng lại.",
    "RAM chính có dung lượng lớn hơn cache thông thường nhưng mỗi lần truy cập thường chậm hơn cache gần lõi."
   ],
   "steps": [
    "Ghép ba dấu hiệu của đề: dung lượng nhỏ, truy cập nhanh và ở gần lõi xử lý.",
    "Cache thỏa cả ba; chẳng hạn L1 thường nằm trong lõi và phục vụ dữ liệu vừa dùng.",
    "HDD, đĩa quang và USB flash là thiết bị lưu trữ chậm hơn RAM trong truy cập thông thường. Chọn Cache."
   ],
   "check": "Một biến được đọc lặp lại có thể được lấy từ L1 mà không cần lần nào cũng ra RAM, giải thích vì sao cache đặt sát lõi.",
   "pitfall": "Nhầm dung lượng lớn với tốc độ cao rồi chọn thiết bị lưu được nhiều tệp hơn."
  }
 },
 {
  "id": "cpu17",
  "c": 7,
  "p": 2,
  "t": "Thiết bị nào chủ yếu đưa dữ liệu vào máy?",
  "o": [
   "Màn hình thường",
   "Máy in",
   "Bàn phím",
   "Loa"
  ],
  "a": 2,
  "e": "Nhập là chuyển dữ liệu từ bên ngoài vào hệ thống.",
  "ex": "Gõ A tạo sự kiện phím gửi về máy.",
  "d": [
   "Màn hình thường nhận hình từ máy.",
   "Máy in đưa nội dung ra giấy.",
   "Nhập là chuyển dữ liệu từ bên ngoài vào hệ thống.",
   "Loa biến tín hiệu thành âm thanh.",
   "Đề đủ dữ kiện để chọn «Bàn phím». Nhập là chuyển dữ liệu từ bên ngoài vào hệ thống."
  ],
  "ref": "[Computer organization] Chapter 7 - Computer components.docx · Câu 17",
  "lesson": "performance-components",
  "study": {
   "prerequisites": [
    "Thiết bị nhập đưa dữ liệu hoặc thao tác từ bên ngoài vào hệ thống máy tính.",
    "Thiết bị xuất đưa thông tin từ hệ thống ra người dùng hoặc môi trường."
   ],
   "steps": [
    "Lấy máy tính làm mốc để xét chiều truyền dữ liệu.",
    "Khi gõ phím A, bàn phím gửi sự kiện phím vào máy, đúng chiều nhập.",
    "Màn hình thường, máy in và loa lần lượt đưa hình, nội dung giấy và âm thanh ra ngoài. Chọn Bàn phím."
   ],
   "check": "Thử bỏ thao tác gõ: máy không nhận được ký tự từ người dùng qua bàn phím, xác nhận nó là nguồn dữ liệu nhập.",
   "pitfall": "Xét chiều dữ liệu theo người dùng thay vì theo máy tính nên đảo nhập và xuất."
  }
 },
 {
  "id": "cpu18",
  "c": 7,
  "p": 2,
  "t": "Thiết bị nào chủ yếu xuất dữ liệu?",
  "o": [
   "Bàn phím",
   "Chuột",
   "Máy quét tài liệu",
   "Màn hình thường"
  ],
  "a": 3,
  "e": "Xuất là đưa kết quả xử lý từ máy tới người dùng.",
  "ex": "Máy hiển thị chữ vừa gõ để bạn kiểm tra.",
  "d": [
   "Phím gửi ký tự vào máy.",
   "Chuột gửi tọa độ.",
   "Máy quét đưa ảnh giấy vào máy.",
   "Xuất là đưa kết quả xử lý từ máy tới người dùng.",
   "Đề đủ dữ kiện để chọn «Màn hình thường». Xuất là đưa kết quả xử lý từ máy tới người dùng."
  ],
  "ref": "[Computer organization] Chapter 7 - Computer components.docx · Câu 18",
  "lesson": "performance-components",
  "study": {
   "prerequisites": [
    "Xuất dữ liệu là đưa kết quả từ máy ra bên ngoài, ví dụ hình ảnh tới người xem.",
    "Máy quét tài liệu là thiết bị nhập vì biến hình ảnh trên giấy thành dữ liệu đưa vào máy."
   ],
   "steps": [
    "Tìm thiết bị nhận dữ liệu từ máy để trình bày cho người dùng.",
    "Màn hình thường nhận tín hiệu hình ảnh và hiển thị kết quả, đúng vai trò xuất.",
    "Bàn phím gửi ký tự, chuột gửi thao tác, máy quét gửi ảnh vào máy. Chọn Màn hình thường."
   ],
   "check": "Sau khi CPU tính xong một kết quả, người dùng đọc kết quả trên màn hình; chiều đi là từ máy ra người xem.",
   "pitfall": "Nhầm máy quét với máy in vì đều làm việc với giấy; máy quét đưa ảnh giấy vào máy."
  }
 },
 {
  "id": "cpu19",
  "c": 7,
  "p": 0,
  "t": "Khối nào chuyên tạo tín hiệu âm thanh đưa ra loa analog?",
  "o": [
   "Card âm thanh",
   "CPU",
   "RAM",
   "PSU"
  ],
  "a": 0,
  "e": "Bộ chuyển đổi số sang tương tự trên card tạo tín hiệu cho đường âm thanh.",
  "ex": "Mẫu nhạc số được đổi thành điện áp thay đổi theo thời gian.",
  "d": [
   "Bộ chuyển đổi số sang tương tự trên card tạo tín hiệu cho đường âm thanh.",
   "CPU có thể giải mã tệp nhưng vẫn cần mạch xuất.",
   "RAM giữ mẫu âm thanh đang phát.",
   "Nguồn điện không mã hóa giai điệu.",
   "Đề đủ dữ kiện để chọn «Card âm thanh». Bộ chuyển đổi số sang tương tự trên card tạo tín hiệu cho đường âm thanh."
  ],
  "ref": "[Computer organization] Chapter 7 - Computer components.docx · Câu 19",
  "lesson": "performance-components",
  "study": {
   "prerequisites": [
    "Âm thanh số được biểu diễn bằng các mẫu số lưu trong bộ nhớ.",
    "Tín hiệu analog là điện áp biến đổi liên tục theo thời gian trên đường âm thanh.",
    "DAC là bộ chuyển đổi số sang tương tự, biến các mẫu số thành tín hiệu analog."
   ],
   "steps": [
    "Chú ý yêu cầu tạo tín hiệu đưa tới loa analog, nên cần bước chuyển từ số sang tương tự.",
    "Card âm thanh có DAC và mạch xuất âm thanh để thực hiện bước chuyển này.",
    "CPU có thể giải mã nhạc, RAM giữ mẫu nhạc, PSU cấp điện; chúng không thay vai trò mạch xuất analog. Chọn Card âm thanh."
   ],
   "check": "Theo đường dữ liệu: mẫu nhạc trong RAM được xử lý rồi qua DAC trước khi thành tín hiệu điện cho đường loa analog.",
   "pitfall": "Chọn CPU vì CPU tham gia giải mã nhạc, trong khi câu hỏi hỏi khối tạo tín hiệu analog cuối cùng."
  }
 },
 {
  "id": "cpu20",
  "c": 7,
  "p": 2,
  "t": "Mục nào KHÔNG phải phần cứng?",
  "o": [
   "CPU",
   "RAM",
   "Hệ điều hành",
   "Bo mạch chủ"
  ],
  "a": 2,
  "e": "Hệ điều hành là tập hợp chương trình quản lý tài nguyên.",
  "ex": "Bạn có thể đổi Windows sang Linux mà giữ nguyên các linh kiện.",
  "d": [
   "CPU là chip vật lý.",
   "RAM là các chip nhớ.",
   "Hệ điều hành là tập hợp chương trình quản lý tài nguyên.",
   "Bo mạch có khe cắm và dây dẫn.",
   "Đề đủ dữ kiện để chọn «Hệ điều hành». Hệ điều hành là tập hợp chương trình quản lý tài nguyên."
  ],
  "ref": "[Computer organization] Chapter 7 - Computer components.docx · Câu 20",
  "lesson": "performance-components",
  "study": {
   "prerequisites": [
    "Phần cứng là các bộ phận vật lý của máy như chip, thanh RAM và bảng mạch.",
    "Phần mềm là các chương trình và lệnh chỉ dẫn máy làm việc.",
    "Hệ điều hành là phần mềm quản lý tài nguyên và hỗ trợ các chương trình khác chạy."
   ],
   "steps": [
    "Đọc rõ từ KHÔNG: cần tìm mục thuộc phần mềm.",
    "CPU, RAM và bo mạch chủ đều là linh kiện vật lý nên đều là phần cứng.",
    "Hệ điều hành là một tập hợp chương trình, không phải linh kiện vật lý. Chọn Hệ điều hành."
   ],
   "check": "Có thể thay Windows bằng Linux trên cùng một bộ linh kiện: phần mềm thay đổi trong khi các phần cứng được liệt kê vẫn giữ nguyên.",
   "pitfall": "Bỏ qua chữ KHÔNG rồi chọn một linh kiện quen thuộc như CPU."
  }
 },
 {
  "id": "perf1",
  "c": 8,
  "p": 2,
  "t": "Hiệu năng máy tính phản ánh điều gì?",
  "o": [
   "Kích thước máy",
   "Khả năng hoàn thành công việc trong thời gian nhất định",
   "Màu vỏ",
   "Số thiết bị ngoại vi"
  ],
  "a": 1,
  "e": "Cần biết khối lượng công việc và thời gian thực hiện để so hai máy.",
  "ex": "Cùng xuất một video, 40 giây nhanh hơn 60 giây.",
  "d": [
   "Máy nhỏ vẫn có thể chạy nhanh.",
   "Cần biết khối lượng công việc và thời gian thực hiện để so hai máy.",
   "Đổi màu không đổi thời gian chạy.",
   "Nhiều thiết bị chưa chắc xử lý được nhiều việc hơn.",
   "Đề đủ dữ kiện để chọn «Khả năng hoàn thành công việc trong thời gian nhất định». Cần biết khối lượng công việc và thời gian thực hiện để so hai máy."
  ],
  "ref": "[Computer organization] Chapter 8 - Computer performance.docx · Câu 1",
  "lesson": "performance-measures",
  "study": {
   "prerequisites": [
    "Hiệu năng mô tả khả năng thực hiện một khối lượng công việc trong một khoảng thời gian.",
    "Khối lượng công việc là nhiệm vụ và đầu vào cần hoàn thành, chẳng hạn xuất cùng một video với cùng thiết lập."
   ],
   "steps": [
    "Tìm mô tả gắn công việc hoàn thành với thời gian thực hiện.",
    "Mô tả đúng là khả năng hoàn thành công việc trong thời gian nhất định.",
    "Kích thước máy, màu vỏ và số ngoại vi không tự cho biết một tác vụ chạy mất bao lâu. Chọn Khả năng hoàn thành công việc trong thời gian nhất định."
   ],
   "check": "Cùng xuất một video, máy mất 40 giây hoàn thành trước máy mất 60 giây, dù hai máy có thể cùng màu và kích thước.",
   "pitfall": "Dùng vẻ ngoài hoặc số thiết bị gắn vào thay cho phép đo công việc thực tế."
  }
 },
 {
  "id": "perf2",
  "c": 8,
  "p": 3,
  "t": "Đại lượng nào thường ghi bằng GHz trên thông số CPU?",
  "o": [
   "Dung lượng ổ",
   "Tần số xung nhịp",
   "Dung lượng RAM",
   "Kích thước cache"
  ],
  "a": 1,
  "e": "Hz là số chu kỳ mỗi giây. Tiền tố G ứng với một tỷ.",
  "ex": "2 GHz nghĩa là hai tỷ chu kỳ mỗi giây, mỗi chu kỳ dài 0,5 ns.",
  "d": [
   "Dung lượng ổ tính bằng byte.",
   "Hz là số chu kỳ mỗi giây. Tiền tố G ứng với một tỷ.",
   "Dung lượng RAM thường ghi GB.",
   "Dung lượng cache thường ghi KiB hoặc MiB.",
   "Đề đủ dữ kiện để chọn «Tần số xung nhịp». Hz là số chu kỳ mỗi giây. Tiền tố G ứng với một tỷ."
  ],
  "ref": "[Computer organization] Chapter 8 - Computer performance.docx · Câu 2",
  "lesson": "performance-clock",
  "study": {
   "prerequisites": [
    "Hz là đơn vị tần số, bằng một chu kỳ mỗi giây.",
    "GHz bằng một tỷ Hz, nên 1 GHz là 10^9 chu kỳ mỗi giây.",
    "Byte là đơn vị lượng dữ liệu, dùng đo dung lượng RAM, cache và ổ lưu trữ."
   ],
   "steps": [
    "Đọc đơn vị GHz: G là một tỷ, Hz là chu kỳ mỗi giây.",
    "Đại lượng đếm chu kỳ mỗi giây của CPU là tần số xung nhịp.",
    "Ba lựa chọn dung lượng đều dùng đơn vị byte và các bội của byte. Chọn Tần số xung nhịp."
   ],
   "check": "Với 2 GHz, mỗi chu kỳ dài 1/(2 × 10^9) giây = 0,5 ns; phép đổi cho ra thời gian một nhịp, xác nhận GHz đo tần số.",
   "pitfall": "Nhìn chữ G rồi nhầm GHz với GB; Hz đo tần số còn B đo lượng dữ liệu."
  }
 },
 {
  "id": "perf3",
  "c": 8,
  "p": 3,
  "t": "Tần số CPU cho biết trực tiếp điều gì?",
  "o": [
   "Số byte lưu trữ",
   "Số chu kỳ mỗi giây",
   "Lượng RAM lắp sẵn",
   "Số ứng dụng đã cài"
  ],
  "a": 1,
  "e": "Đếm số nhịp đồng hồ trong một giây sẽ ra tần số.",
  "ex": "CPU 3 GHz và CPI trung bình 2 hoàn thành khoảng 1,5 tỷ lệnh mỗi giây.",
  "d": [
   "Byte đo lượng dữ liệu.",
   "Đếm số nhịp đồng hồ trong một giây sẽ ra tần số.",
   "Thêm RAM không tự tăng số nhịp CPU.",
   "Cài phần mềm không đổi định nghĩa tần số.",
   "Đề đủ dữ kiện để chọn «Số chu kỳ mỗi giây». Đếm số nhịp đồng hồ trong một giây sẽ ra tần số."
  ],
  "ref": "[Computer organization] Chapter 8 - Computer performance.docx · Câu 3",
  "lesson": "performance-clock",
  "study": {
   "prerequisites": [
    "Tần số xung nhịp là số chu kỳ đồng hồ diễn ra trong một giây.",
    "Một lệnh là thao tác do CPU thực thi; số chu kỳ trung bình để hoàn thành một lệnh gọi là CPI."
   ],
   "steps": [
    "Từ trực tiếp yêu cầu dùng đúng định nghĩa của tần số.",
    "Tần số cho số chu kỳ mỗi giây, không tự cho số lệnh mỗi giây vì còn phụ thuộc CPI.",
    "Số byte, dung lượng RAM và số ứng dụng không phải số chu kỳ. Chọn Số chu kỳ mỗi giây."
   ],
   "check": "CPU 3 GHz có 3 tỷ nhịp/giây; nếu CPI = 2 thì chỉ đạt trung bình 3/2 = 1,5 tỷ lệnh/giây, chứng tỏ nhịp khác lệnh.",
   "pitfall": "Hiểu 3 GHz là ba tỷ lệnh mỗi giây trong mọi chương trình."
  }
 },
 {
  "id": "perf4",
  "c": 8,
  "p": 2,
  "t": "Cùng kiến trúc và xung nhịp, loại CPU nào có khả năng chạy nhiều luồng độc lập cùng lúc nhất nếu mỗi lõi chạy một luồng?",
  "o": [
   "1 lõi",
   "2 lõi",
   "8 lõi",
   "1 lõi xung thấp hơn"
  ],
  "a": 2,
  "e": "Mỗi lõi có thể đảm nhiệm một luồng độc lập.",
  "ex": "Chia tám ảnh cho tám lõi xử lý cùng lúc khi đủ bộ nhớ.",
  "d": [
   "Một lõi phải chia thời gian.",
   "Hai lõi chỉ xử lý được hai luồng cùng lúc theo giả thiết.",
   "Mỗi lõi có thể đảm nhiệm một luồng độc lập.",
   "Hạ xung không tạo thêm lõi.",
   "Đề đủ dữ kiện để chọn «8 lõi». Mỗi lõi có thể đảm nhiệm một luồng độc lập."
  ],
  "ref": "[Computer organization] Chapter 8 - Computer performance.docx · Câu 4",
  "lesson": "performance-measures",
  "study": {
   "prerequisites": [
    "Lõi CPU là đơn vị xử lý có khả năng thực thi một luồng lệnh theo giả thiết của đề.",
    "Luồng độc lập là một dãy công việc có thể tiến triển mà không phải chờ kết quả của luồng khác."
   ],
   "steps": [
    "Giữ nguyên giả thiết mỗi lõi chạy một luồng và các CPU cùng kiến trúc, cùng xung.",
    "CPU 1, 2 và 8 lõi có thể lần lượt chạy 1, 2 và 8 luồng đồng thời theo giả thiết.",
    "Giá trị lớn nhất là 8; lựa chọn một lõi xung thấp hơn vẫn chỉ có một lõi. Chọn 8 lõi."
   ],
   "check": "Phân tám luồng độc lập cho tám lõi sẽ có một luồng trên mỗi lõi; CPU hai lõi phải chia nhiều đợt hoặc chia thời gian.",
   "pitfall": "Suy rộng thành mọi chương trình trên tám lõi đều nhanh gấp tám, dù đề chỉ hỏi số luồng độc lập chạy cùng lúc."
  }
 },
 {
  "id": "perf5",
  "c": 8,
  "p": 2,
  "t": "Lợi ích trực tiếp của CPU nhiều lõi là gì?",
  "o": [
   "Ổ đĩa lớn hơn",
   "Xử lý đồng thời nhiều công việc",
   "Giảm độ phân giải",
   "Tăng kích thước tệp"
  ],
  "a": 1,
  "e": "Có nhiều lõi cho phép phân công các phần việc độc lập.",
  "ex": "Một lõi xử lý âm thanh khi lõi khác tính khung hình.",
  "d": [
   "Dung lượng do thiết bị lưu trữ quyết định.",
   "Có nhiều lõi cho phép phân công các phần việc độc lập.",
   "Độ phân giải do cấu hình hiển thị.",
   "Tệp không tự lớn lên khi chạy song song.",
   "Đề đủ dữ kiện để chọn «Xử lý đồng thời nhiều công việc». Có nhiều lõi cho phép phân công các phần việc độc lập."
  ],
  "ref": "[Computer organization] Chapter 8 - Computer performance.docx · Câu 5",
  "lesson": "performance-measures",
  "study": {
   "prerequisites": [
    "Xử lý song song là thực hiện các phần việc khác nhau cùng lúc trên nhiều đơn vị xử lý.",
    "CPU nhiều lõi có nhiều đơn vị xử lý để phân công các công việc độc lập."
   ],
   "steps": [
    "Xác định thay đổi đang xét là thêm lõi xử lý.",
    "Các lõi có thể nhận các phần việc độc lập, chẳng hạn một lõi xử lý âm thanh và một lõi tính hình.",
    "Thêm lõi không trực tiếp đổi dung lượng ổ, độ phân giải hay kích thước tệp. Chọn Xử lý đồng thời nhiều công việc."
   ],
   "check": "Nếu giao hai việc độc lập cho hai lõi thì cả hai có thể cùng được xử lý; dung lượng ổ đĩa vẫn giữ nguyên.",
   "pitfall": "Đồng nhất nhiều lõi với việc mọi tác vụ đơn lẻ chắc chắn giảm thời gian theo đúng số lõi."
  }
 },
 {
  "id": "perf6",
  "c": 8,
  "p": 3,
  "t": "Vì sao CPU cần cache?",
  "o": [
   "Lưu tài liệu vĩnh viễn",
   "Giữ lệnh và dữ liệu hay dùng gần CPU",
   "Cấp điện",
   "Kết nối Internet"
  ],
  "a": 1,
  "e": "Trúng cache giúp tránh chờ tầng nhớ chậm hơn.",
  "ex": "Đặt quyển từ điển ngay trên bàn thay vì mỗi lần lại ra thư viện.",
  "d": [
   "Tắt máy sẽ mất nội dung cache CPU.",
   "Trúng cache giúp tránh chờ tầng nhớ chậm hơn.",
   "Đây là nhiệm vụ PSU.",
   "Cần bộ điều hợp mạng để truyền dữ liệu.",
   "Đề đủ dữ kiện để chọn «Giữ lệnh và dữ liệu hay dùng gần CPU». Trúng cache giúp tránh chờ tầng nhớ chậm hơn."
  ],
  "ref": "[Computer organization] Chapter 8 - Computer performance.docx · Câu 6",
  "lesson": "performance-memory",
  "study": {
   "prerequisites": [
    "Cache là bộ nhớ nhỏ, nhanh, giữ bản sao các khối lệnh và dữ liệu có khả năng được dùng lại.",
    "Trúng cache là khi dữ liệu cần đọc đã có trong cache, giúp tránh chờ tầng nhớ chậm hơn cho lần truy cập đó."
   ],
   "steps": [
    "CPU cần lấy lệnh và dữ liệu trong quá trình thực thi, nhưng truy cập RAM thường chậm hơn truy cập cache.",
    "Giữ dữ liệu hay dùng gần CPU làm tăng cơ hội trúng cache và giảm thời gian chờ.",
    "Lưu tài liệu lâu dài thuộc ổ lưu trữ, cấp điện thuộc PSU, Internet cần thiết bị mạng. Chọn Giữ lệnh và dữ liệu hay dùng gần CPU."
   ],
   "check": "Trong vòng lặp đọc lại cùng một nhóm dữ liệu nhỏ, các lần sau có thể được phục vụ ở cache thay vì liên tục ra RAM.",
   "pitfall": "Cho rằng cache là chỗ lưu tài liệu vĩnh viễn vì nó cũng được gọi là bộ nhớ."
  }
 },
 {
  "id": "perf7",
  "c": 8,
  "p": 3,
  "t": "Mức nào thường có độ trễ đọc thấp nhất?",
  "o": [
   "HDD",
   "SSD",
   "RAM chính",
   "Cache L1"
  ],
  "a": 3,
  "e": "SRAM gần lõi có thời gian truy cập ngắn hơn DRAM chính.",
  "ex": "Đọc lại một biến đang có trong L1 có thể chỉ tốn vài nhịp.",
  "d": [
   "HDD phải chờ đầu từ.",
   "SSD còn qua bộ điều khiển lưu trữ.",
   "RAM chính ở xa hơn L1.",
   "SRAM gần lõi có thời gian truy cập ngắn hơn DRAM chính.",
   "Đề đủ dữ kiện để chọn «Cache L1». SRAM gần lõi có thời gian truy cập ngắn hơn DRAM chính."
  ],
  "ref": "[Computer organization] Chapter 8 - Computer performance.docx · Câu 7",
  "lesson": "performance-memory",
  "study": {
   "prerequisites": [
    "Độ trễ đọc là thời gian chờ để một yêu cầu đọc được đáp ứng; độ trễ thấp nghĩa là nhận dữ liệu sớm.",
    "Cache L1 là tầng cache nhỏ và rất gần lõi, thường dùng SRAM và có độ trễ thấp hơn RAM chính.",
    "RAM chính thường dùng DRAM và nằm xa lõi hơn L1 trong đường truy cập."
   ],
   "steps": [
    "Đề yêu cầu độ trễ thấp nhất, tức chờ ít nhất cho một lần đọc.",
    "Trong bốn mức nêu ra, thứ tự độ trễ thông thường từ thấp tới cao là L1, RAM chính, SSD, HDD.",
    "L1 nằm ở đầu thứ tự này. Chọn Cache L1."
   ],
   "check": "L1 có thể trả dữ liệu trong vài nhịp CPU; HDD còn cần định vị cơ khí và SSD còn qua bộ điều khiển lưu trữ, nên chúng không thể là đáp án thông thường ở đây.",
   "pitfall": "Chọn SSD vì nhanh hơn HDD mà bỏ qua hai mức bộ nhớ nằm gần CPU hơn."
  }
 },
 {
  "id": "perf8",
  "c": 8,
  "p": 2,
  "t": "Tăng dung lượng RAM có thể giúp gì khi mở nhiều ứng dụng?",
  "o": [
   "Tự tăng độ phân giải",
   "Giữ được nhiều dữ liệu đang dùng trong RAM",
   "Làm chip CPU lớn hơn",
   "Bỏ hẳn ổ đĩa"
  ],
  "a": 1,
  "e": "Đủ RAM giúp giảm số lần chuyển trang ra ổ lưu trữ.",
  "ex": "Bạn có thể quay lại tab cũ mà ít phải nạp lại.",
  "d": [
   "Màn hình có giới hạn riêng.",
   "Đủ RAM giúp giảm số lần chuyển trang ra ổ lưu trữ.",
   "Chip CPU không đổi kích thước.",
   "RAM không giữ tệp sau khi tắt máy.",
   "Đề đủ dữ kiện để chọn «Giữ được nhiều dữ liệu đang dùng trong RAM». Đủ RAM giúp giảm số lần chuyển trang ra ổ lưu trữ."
  ],
  "ref": "[Computer organization] Chapter 8 - Computer performance.docx · Câu 8",
  "lesson": "performance-memory",
  "study": {
   "prerequisites": [
    "Dung lượng RAM là lượng dữ liệu có thể cùng nằm trong bộ nhớ làm việc vật lý.",
    "Phân trang ra ổ lưu trữ là chuyển bớt các trang bộ nhớ sang ổ khi cần, và có thể phải đọc lại khi dùng đến."
   ],
   "steps": [
    "Mở nhiều ứng dụng làm tăng tổng dữ liệu đang cần trong bộ nhớ.",
    "Thêm dung lượng RAM cho phép giữ nhiều trang đang dùng hơn, giảm việc đẩy ra và đọc lại từ ổ khi RAM trước đó bị thiếu.",
    "Việc này không đổi độ phân giải, kích thước chip CPU hay loại bỏ nhu cầu lưu tệp. Chọn Giữ được nhiều dữ liệu đang dùng trong RAM."
   ],
   "check": "Nếu dữ liệu cần dùng vừa vượt RAM cũ nhưng vừa trong RAM mới, phần vượt đó có chỗ nằm trong RAM sau nâng cấp.",
   "pitfall": "Kết luận cứ thêm RAM là mọi phép tính đều nhanh hơn ngay cả khi lượng RAM cũ đã đủ."
  }
 },
 {
  "id": "perf9",
  "c": 8,
  "p": 1,
  "t": "Thiết bị nào thường đọc ngẫu nhiên tệp nhỏ nhanh nhất?",
  "o": [
   "HDD",
   "SSD",
   "Băng từ",
   "Đĩa quang"
  ],
  "a": 1,
  "e": "SSD không cần chờ cơ cấu cơ khí định vị.",
  "ex": "Khởi động phần mềm có nhiều tệp nhỏ thường nhanh hơn.",
  "d": [
   "HDD có độ trễ tìm kiếm.",
   "SSD không cần chờ cơ cấu cơ khí định vị.",
   "Băng cần cuộn tuần tự.",
   "Ổ quang cần di chuyển đầu đọc.",
   "Đề đủ dữ kiện để chọn «SSD». SSD không cần chờ cơ cấu cơ khí định vị."
  ],
  "ref": "[Computer organization] Chapter 8 - Computer performance.docx · Câu 9",
  "lesson": "performance-memory",
  "study": {
   "prerequisites": [
    "Đọc ngẫu nhiên là đọc các vùng dữ liệu rải rác, không chỉ đọc liên tiếp một dải dài.",
    "SSD truy cập chip nhớ bằng mạch điện tử mà không cần di chuyển đầu đọc hoặc quay vật mang dữ liệu."
   ],
   "steps": [
    "Nhiều tệp nhỏ ở các vị trí khác nhau làm thời gian tìm đúng vị trí trở nên quan trọng.",
    "SSD tránh được thời gian định vị cơ khí mà HDD và ổ quang phải chịu; băng từ còn cần cuộn tới đoạn dữ liệu.",
    "Trong bốn loại lưu trữ của đề, SSD thường đọc ngẫu nhiên tệp nhỏ nhanh nhất. Chọn SSD."
   ],
   "check": "Xét hai tệp ở xa nhau: HDD phải đổi vị trí đầu đọc còn SSD không phải dịch cơ cấu đọc giữa hai vị trí.",
   "pitfall": "Dùng dung lượng hoặc tốc độ đọc tuần tự của một ổ cụ thể để phủ nhận lợi thế thông thường về truy cập ngẫu nhiên của SSD."
  }
 },
 {
  "id": "perf10",
  "c": 8,
  "p": 3,
  "t": "Latency của một lần đọc đo gì?",
  "o": [
   "Tổng dung lượng",
   "Thời gian chờ từ yêu cầu đến khi nhận dữ liệu đầu tiên",
   "Số lõi",
   "RAM đã lắp"
  ],
  "a": 1,
  "e": "Độ trễ đo thời gian chờ cho một yêu cầu cụ thể.",
  "ex": "Bạn chờ 5 phút để nhận ly đầu, dù quán bán 100 ly mỗi giờ.",
  "d": [
   "Dung lượng trả lời chứa được bao nhiêu.",
   "Độ trễ đo thời gian chờ cho một yêu cầu cụ thể.",
   "Số lõi chỉ là một yếu tố phần cứng.",
   "RAM tính theo byte, không đo bằng giây.",
   "Đề đủ dữ kiện để chọn «Thời gian chờ từ yêu cầu đến khi nhận dữ liệu đầu tiên». Độ trễ đo thời gian chờ cho một yêu cầu cụ thể."
  ],
  "ref": "[Computer organization] Chapter 8 - Computer performance.docx · Câu 10",
  "lesson": "performance-measures",
  "study": {
   "prerequisites": [
    "Latency là độ trễ của một yêu cầu; trong câu này nó được đo từ lúc gửi yêu cầu đọc tới lúc nhận dữ liệu đầu tiên.",
    "Dung lượng đo lượng dữ liệu chứa được, còn thời gian chờ đo bằng các đơn vị thời gian như giây, mili giây."
   ],
   "steps": [
    "Đặt mốc đầu là lúc yêu cầu đọc được gửi đi.",
    "Đặt mốc cuối theo đề là lúc dữ liệu đầu tiên tới; khoảng giữa hai mốc là latency đang hỏi.",
    "Dung lượng, số lõi và RAM đã lắp không phải khoảng thời gian. Chọn Thời gian chờ từ yêu cầu đến khi nhận dữ liệu đầu tiên."
   ],
   "check": "Một cửa hàng có thể giao ly đầu sau 5 phút nhưng vẫn bán được 100 ly trong một giờ; số ly mỗi giờ không thay nghĩa thời gian chờ ly đầu.",
   "pitfall": "Nhầm thời gian chờ dữ liệu đầu tiên với lượng dữ liệu truyền được mỗi giây hoặc thời gian truyền xong toàn bộ tệp."
  }
 },
 {
  "id": "perf11",
  "c": 8,
  "p": 3,
  "t": "Thông lượng (throughput) đo gì?",
  "o": [
   "Lượng công việc hoàn thành mỗi đơn vị thời gian",
   "Diện tích chip",
   "Số lõi CPU",
   "Thời gian khởi động một lần"
  ],
  "a": 0,
  "e": "Lấy số việc xong chia thời gian quan sát.",
  "ex": "30 ly trong 10 phút cho thông lượng 3 ly/phút.",
  "d": [
   "Lấy số việc xong chia thời gian quan sát.",
   "Diện tích không cho biết tốc độ.",
   "Còn tùy mỗi lõi làm được bao nhiêu việc.",
   "Đó là độ trễ của một tác vụ.",
   "Đề đủ dữ kiện để chọn «Lượng công việc hoàn thành mỗi đơn vị thời gian». Lấy số việc xong chia thời gian quan sát."
  ],
  "ref": "[Computer organization] Chapter 8 - Computer performance.docx · Câu 11",
  "lesson": "performance-measures",
  "study": {
   "prerequisites": [
    "Thông lượng là số việc hoặc lượng dữ liệu hoàn thành trên một đơn vị thời gian.",
    "Tốc độ dạng việc trên thời gian được tính bằng lượng việc đã xong chia cho thời gian quan sát."
   ],
   "steps": [
    "Tìm mô tả có cả lượng việc hoàn thành và đơn vị thời gian.",
    "Nếu hoàn thành 30 việc trong 10 phút thì thông lượng = 30/10 = 3 việc/phút, minh họa lượng công việc hoàn thành mỗi đơn vị thời gian.",
    "Diện tích chip và số lõi là thuộc tính phần cứng; thời gian khởi động một lần là thời gian một tác vụ. Chọn Lượng công việc hoàn thành mỗi đơn vị thời gian."
   ],
   "check": "Nhân ngược 3 việc/phút × 10 phút = 30 việc, thu lại lượng việc đã hoàn thành.",
   "pitfall": "Chia thời gian cho số việc để được phút/việc rồi gọi đó là việc/phút."
  }
 },
 {
  "id": "perf12",
  "c": 8,
  "p": 2,
  "t": "Ngoài tần số, yếu tố nào ảnh hưởng trực tiếp đến khả năng chạy song song của CPU?",
  "o": [
   "Số lõi",
   "Bố cục phím",
   "Kích thước màn hình",
   "Màu vỏ"
  ],
  "a": 0,
  "e": "Có nhiều lõi giúp chạy đồng thời nếu chương trình tách được công việc.",
  "ex": "Chia một bộ ảnh thành các nhóm để nén song song.",
  "d": [
   "Có nhiều lõi giúp chạy đồng thời nếu chương trình tách được công việc.",
   "Đổi bàn phím chỉ đổi cách nhập.",
   "Màn hình lớn không tạo thêm lõi.",
   "Sơn lại vỏ không tăng tài nguyên tính toán.",
   "Đề đủ dữ kiện để chọn «Số lõi». Có nhiều lõi giúp chạy đồng thời nếu chương trình tách được công việc."
  ],
  "ref": "[Computer organization] Chapter 8 - Computer performance.docx · Câu 12",
  "lesson": "performance-measures",
  "study": {
   "prerequisites": [
    "Số lõi là số đơn vị xử lý có thể được dùng để phân công các luồng công việc.",
    "Chạy song song cần các phần việc có thể được xử lý cùng lúc và chương trình có cách phân công chúng."
   ],
   "steps": [
    "Đề hỏi yếu tố trực tiếp ảnh hưởng khả năng chạy song song, ngoài tần số.",
    "Số lõi quyết định số đơn vị xử lý sẵn có để nhận các phần việc độc lập.",
    "Bố cục phím, kích thước màn hình và màu vỏ không tạo thêm đơn vị xử lý. Chọn Số lõi."
   ],
   "check": "Khi nén các ảnh độc lập, nhiều lõi có thể nhận các nhóm ảnh khác nhau; đổi bàn phím không cung cấp đơn vị tính mới nào.",
   "pitfall": "Quên điều kiện chương trình tách được công việc và cho rằng số lõi tự làm mọi đoạn lệnh chạy song song."
  }
 },
 {
  "id": "perf13",
  "c": 8,
  "p": 1,
  "t": "Đa nhiệm là gì?",
  "o": [
   "Cho nhiều tác vụ cùng tiến triển trong một khoảng thời gian",
   "Tăng dung lượng ổ",
   "Đổi RAM thành ROM",
   "Chỉ cho một chương trình chạy đến hết"
  ],
  "a": 0,
  "e": "Hệ điều hành có thể luân phiên các tác vụ trên một lõi hoặc chạy song song trên nhiều lõi.",
  "ex": "Bạn nghe nhạc trong lúc gõ báo cáo.",
  "d": [
   "Hệ điều hành có thể luân phiên các tác vụ trên một lõi hoặc chạy song song trên nhiều lõi.",
   "Ổ lớn chỉ giúp lưu nhiều hơn.",
   "ROM không thay RAM làm vùng làm việc.",
   "Chạy xong từng việc mới bắt đầu việc sau là tuần tự.",
   "Đề đủ dữ kiện để chọn «Cho nhiều tác vụ cùng tiến triển trong một khoảng thời gian». Hệ điều hành có thể luân phiên các tác vụ trên một lõi hoặc chạy song song trên nhiều lõi."
  ],
  "ref": "[Computer organization] Chapter 8 - Computer performance.docx · Câu 13",
  "lesson": "performance-measures",
  "study": {
   "prerequisites": [
    "Tác vụ là một công việc do chương trình thực hiện, chẳng hạn phát nhạc hoặc soạn văn bản.",
    "Đa nhiệm là cho nhiều tác vụ cùng tiến triển trong một khoảng thời gian, bằng cách luân phiên hoặc chạy song song.",
    "Chia thời gian là cho một lõi chuyển lần lượt giữa các tác vụ trong các khoảng ngắn."
   ],
   "steps": [
    "Xét tình huống nghe nhạc khi gõ báo cáo: cả hai tác vụ đều có tiến triển trong cùng khoảng thời gian.",
    "Một lõi có thể luân phiên chúng; nhiều lõi có thể xử lý chúng đồng thời nếu được phân công phù hợp.",
    "Cho nhiều tác vụ cùng tiến triển bao quát cả hai cách; tăng ổ đĩa, đổi RAM thành ROM hay chờ xong từng chương trình đều không định nghĩa đa nhiệm. Chọn Cho nhiều tác vụ cùng tiến triển trong một khoảng thời gian."
   ],
   "check": "Máy một lõi vẫn có thể vừa phát nhạc vừa nhận phím nhờ chia thời gian, nên đa nhiệm không bắt buộc phải có nhiều lõi.",
   "pitfall": "Đánh đồng đa nhiệm với việc mọi tác vụ đều thực sự thực thi ở cùng một thời điểm vật lý."
  }
 },
 {
  "id": "perf14",
  "c": 8,
  "p": 1,
  "t": "Linh kiện nào đặc biệt quan trọng khi dựng cảnh 3D?",
  "o": [
   "GPU",
   "Bàn phím",
   "PSU",
   "Ổ quang"
  ],
  "a": 0,
  "e": "GPU có nhiều đơn vị thực thi cho các phép tính lặp trên dữ liệu hình ảnh.",
  "ex": "Tính ánh sáng cho hàng triệu điểm trên màn hình.",
  "d": [
   "GPU có nhiều đơn vị thực thi cho các phép tính lặp trên dữ liệu hình ảnh.",
   "Phím chỉ truyền thao tác.",
   "Nguồn đủ là điều kiện hoạt động, không trực tiếp tính ảnh.",
   "Đọc đĩa không tạo khung hình.",
   "Đề đủ dữ kiện để chọn «GPU». GPU có nhiều đơn vị thực thi cho các phép tính lặp trên dữ liệu hình ảnh."
  ],
  "ref": "[Computer organization] Chapter 8 - Computer performance.docx · Câu 14",
  "lesson": "performance-components",
  "study": {
   "prerequisites": [
    "GPU là bộ xử lý đồ họa, phù hợp với nhiều phép tính lặp trên các phần tử hình ảnh.",
    "Dựng cảnh 3D gồm tính vị trí hiển thị, màu sắc và ánh sáng từ dữ liệu mô hình."
   ],
   "steps": [
    "Công việc đang xét là dựng cảnh 3D nên cần năng lực tính đồ họa.",
    "GPU có nhiều đơn vị thực thi để xử lý các phần dữ liệu hình ảnh song song.",
    "Bàn phím chỉ nhập thao tác, PSU cấp điện và ổ quang đọc đĩa. Trong bốn lựa chọn, chọn GPU."
   ],
   "check": "Nguồn đủ công suất chỉ giúp máy hoạt động ổn định; phép tính màu và ánh sáng vẫn cần bộ xử lý đồ họa hoặc bộ xử lý tính toán.",
   "pitfall": "Chọn PSU vì card đồ họa cần nhiều điện, trong khi đề hỏi linh kiện trực tiếp quan trọng cho công việc tính cảnh 3D."
  }
 },
 {
  "id": "perf15",
  "c": 8,
  "p": 2,
  "t": "Khi thiếu RAM, hệ có phân trang ra ổ đĩa dễ gặp hiện tượng nào?",
  "o": [
   "CPU sinh thêm lõi",
   "Truy cập ổ nhiều hơn và phản hồi chậm",
   "Màn hình tăng tần số",
   "RAM tự tăng dung lượng vật lý"
  ],
  "a": 1,
  "e": "Trang bị đẩy đi có thể phải đọc lại từ ổ chậm hơn RAM.",
  "ex": "Đổi qua lại giữa hai ứng dụng lớn làm máy khựng.",
  "d": [
   "Số lõi vật lý cố định.",
   "Trang bị đẩy đi có thể phải đọc lại từ ổ chậm hơn RAM.",
   "Tần số quét không giải quyết lỗi trang.",
   "Bộ nhớ ảo không tạo thêm chip RAM.",
   "Đề đủ dữ kiện để chọn «Truy cập ổ nhiều hơn và phản hồi chậm». Trang bị đẩy đi có thể phải đọc lại từ ổ chậm hơn RAM."
  ],
  "ref": "[Computer organization] Chapter 8 - Computer performance.docx · Câu 15",
  "lesson": "performance-memory",
  "study": {
   "prerequisites": [
    "Trang bộ nhớ là một khối dữ liệu có kích thước cố định được hệ điều hành quản lý trong bộ nhớ ảo.",
    "Phân trang ra ổ là giữ bớt trang trên thiết bị lưu trữ khi cần chỗ trong RAM và đọc lại khi trang được dùng.",
    "Truy cập ổ lưu trữ thông thường có độ trễ cao hơn truy cập RAM."
   ],
   "steps": [
    "Giữ đúng điều kiện thiếu RAM và hệ thống có phân trang ra ổ.",
    "Khi đổi ứng dụng, các trang đã bị đẩy ra có thể phải đọc lại từ ổ và thay cho những trang khác.",
    "Số truy cập ổ tăng khiến máy dễ phản hồi chậm; số lõi và dung lượng RAM vật lý không tự tăng. Chọn Truy cập ổ nhiều hơn và phản hồi chậm."
   ],
   "check": "Nếu chuyển liên tục giữa hai ứng dụng lớn làm ổ bận và máy khựng, chuỗi đẩy trang rồi đọc lại giải thích được cả hai biểu hiện.",
   "pitfall": "Cho rằng bộ nhớ ảo là RAM vật lý bổ sung có cùng tốc độ với RAM thật."
  }
 },
 {
  "id": "perf16",
  "c": 8,
  "p": 2,
  "t": "Benchmarking là gì?",
  "o": [
   "Cài hệ điều hành",
   "Đo hiệu năng bằng bài thử có quy trình thống nhất",
   "Vệ sinh máy",
   "Tăng dung lượng ổ"
  ],
  "a": 1,
  "e": "Cùng đầu vào và cách đo giúp so sánh có ý nghĩa.",
  "ex": "Hai máy cùng nén một thư mục, cùng mức nén, rồi so thời gian.",
  "d": [
   "Cài đặt chỉ là bước chuẩn bị.",
   "Cùng đầu vào và cách đo giúp so sánh có ý nghĩa.",
   "Làm sạch có thể giảm nóng nhưng chưa đo gì.",
   "Nâng cấp là thay đổi cấu hình trước khi đo.",
   "Đề đủ dữ kiện để chọn «Đo hiệu năng bằng bài thử có quy trình thống nhất». Cùng đầu vào và cách đo giúp so sánh có ý nghĩa."
  ],
  "ref": "[Computer organization] Chapter 8 - Computer performance.docx · Câu 16",
  "lesson": "performance-measures",
  "study": {
   "prerequisites": [
    "Benchmark là bài thử dùng một công việc và quy trình xác định để đo hiệu năng.",
    "So sánh có kiểm soát là giữ đầu vào, thiết lập và cách đo phù hợp như nhau để kết quả so sánh có ý nghĩa."
   ],
   "steps": [
    "Benchmarking cần có một bài thử và kết quả đo, chẳng hạn thời gian nén một thư mục.",
    "Dùng cùng thư mục, cùng mức nén và cùng quy tắc tính thời gian trên hai máy tạo phép đo thống nhất.",
    "Cài hệ điều hành, vệ sinh hay tăng ổ chỉ là thao tác chuẩn bị hoặc nâng cấp. Chọn Đo hiệu năng bằng bài thử có quy trình thống nhất."
   ],
   "check": "Nếu một máy nén ít tệp hơn máy kia thì thời gian ngắn hơn chưa chứng minh máy đó nhanh hơn; benchmark phải quy định đầu vào.",
   "pitfall": "So hai con số thời gian từ hai công việc khác nhau rồi gọi đó là phép benchmark công bằng."
  }
 },
 {
  "id": "perf17",
  "c": 8,
  "p": 4,
  "t": "Nhận xét nào đúng về tần số CPU?",
  "o": [
   "Cứ cao hơn là chạy nhanh hơn",
   "Đây là yếu tố duy nhất",
   "Phải xét cùng số lệnh và CPI khi tính thời gian CPU",
   "Đây là dung lượng RAM"
  ],
  "a": 2,
  "e": "Thời gian CPU = số lệnh × số chu kỳ trung bình mỗi lệnh ÷ tần số.",
  "ex": "Cùng số lệnh, CPU 3 GHz cần 3 nhịp/lệnh sẽ chậm hơn CPU 2 GHz cần 1 nhịp/lệnh.",
  "d": [
   "Nếu CPI tăng mạnh hơn tần số, máy vẫn chậm đi.",
   "Hai chương trình cùng tần số có thể chạy số lệnh khác nhau.",
   "Thời gian CPU = số lệnh × số chu kỳ trung bình mỗi lệnh ÷ tần số.",
   "RAM tính bằng byte.",
   "Đề đủ dữ kiện để chọn «Phải xét cùng số lệnh và CPI khi tính thời gian CPU». Thời gian CPU = số lệnh × số chu kỳ trung bình mỗi lệnh ÷ tần số."
  ],
  "ref": "[Computer organization] Chapter 8 - Computer performance.docx · Câu 17",
  "lesson": "performance-cpu-time",
  "study": {
   "prerequisites": [
    "Số lệnh thực thi là tổng số lần CPU thực sự thực hiện lệnh trong lần chạy đang xét.",
    "CPI là tổng số chu kỳ CPU chia tổng số lệnh thực thi, tức số chu kỳ trung bình cho một lệnh.",
    "Tần số f là số chu kỳ mỗi giây; thời gian CPU bằng tổng chu kỳ chia f."
   ],
   "steps": [
    "Tổng chu kỳ = số lệnh × CPI, nên thời gian CPU = số lệnh × CPI / tần số.",
    "Với cùng N lệnh, máy 3 GHz có CPI 3 cần N × 3/(3 × 10^9) = N/10^9 giây.",
    "Máy 2 GHz có CPI 1 cần N/(2 × 10^9) giây, bằng một nửa thời gian máy 3 GHz trong ví dụ.",
    "Vì xung cao hơn vẫn có thể chậm hơn, chọn Phải xét cùng số lệnh và CPI khi tính thời gian CPU."
   ],
   "check": "Lấy N = 1 tỷ: hai thời gian lần lượt là 1 giây và 0,5 giây; máy có xung thấp hơn lại hoàn thành trước.",
   "pitfall": "Chỉ so GHz mà bỏ qua số lệnh và số chu kỳ phải trả cho mỗi lệnh."
  }
 },
 {
  "id": "perf18",
  "c": 8,
  "p": 1,
  "t": "Thermal throttling là gì?",
  "o": [
   "Tăng tốc khi nóng",
   "Giảm hiệu năng để hạn chế nhiệt",
   "Tăng RAM",
   "Tắt màn hình"
  ],
  "a": 1,
  "e": "Khi chạm giới hạn nhiệt, chip có thể hạ xung để giảm công suất.",
  "ex": "Máy xuất video nhanh lúc đầu rồi chậm khi nóng.",
  "d": [
   "Tăng xung thường làm tăng nhiệt.",
   "Khi chạm giới hạn nhiệt, chip có thể hạ xung để giảm công suất.",
   "Nhiệt độ không thay dung lượng chip.",
   "Tắt hiển thị không trực tiếp hạ xung CPU.",
   "Đề đủ dữ kiện để chọn «Giảm hiệu năng để hạn chế nhiệt». Khi chạm giới hạn nhiệt, chip có thể hạ xung để giảm công suất."
  ],
  "ref": "[Computer organization] Chapter 8 - Computer performance.docx · Câu 18",
  "lesson": "performance-components",
  "study": {
   "prerequisites": [
    "Giới hạn nhiệt là mức nhiệt mà bộ xử lý cần kiểm soát để vận hành trong điều kiện cho phép.",
    "Thermal throttling là cơ chế giảm mức hoạt động của chip, thường gồm hạ xung, khi bị giới hạn bởi nhiệt."
   ],
   "steps": [
    "Thermal chỉ nguyên nhân nhiệt; throttling chỉ việc hạn chế mức hoạt động.",
    "Khi chip quá nóng, cơ chế này có thể hạ xung hoặc giới hạn công suất để giảm nhiệt.",
    "Hiệu năng có thể giảm; RAM không tăng và màn hình không phải đối tượng được định nghĩa. Chọn Giảm hiệu năng để hạn chế nhiệt."
   ],
   "check": "Xuất video nhanh lúc đầu rồi chậm khi máy nóng phù hợp với việc xung bị hạ sau khi chạm giới hạn nhiệt.",
   "pitfall": "Hiểu throttling là tăng tốc khi nóng hoặc coi mọi lần giảm xung đều chắc chắn do nhiệt, dù còn có giới hạn công suất khác."
  }
 },
 {
  "id": "perf19",
  "c": 8,
  "p": 1,
  "t": "Máy thường xuyên phải đổi trang vì thiếu RAM. Nâng cấp nào xử lý đúng nguyên nhân?",
  "o": [
   "Thêm RAM",
   "Thay bàn phím",
   "Đổi màn hình",
   "Lắp loa to hơn"
  ],
  "a": 0,
  "e": "Thêm khung trang vật lý giúp nhiều trang cùng ở lại trong RAM.",
  "ex": "Mở bảng tính lớn ít phải chờ nạp lại dữ liệu.",
  "d": [
   "Thêm khung trang vật lý giúp nhiều trang cùng ở lại trong RAM.",
   "Phím không giữ trang nhớ.",
   "Màn hình chỉ hiển thị kết quả.",
   "Loa không liên quan đến bộ nhớ.",
   "Đề đủ dữ kiện để chọn «Thêm RAM». Thêm khung trang vật lý giúp nhiều trang cùng ở lại trong RAM."
  ],
  "ref": "[Computer organization] Chapter 8 - Computer performance.docx · Câu 19",
  "lesson": "performance-memory",
  "study": {
   "prerequisites": [
    "Khung trang là vùng RAM vật lý có kích thước vừa chứa một trang bộ nhớ.",
    "Thiếu RAM khiến ít trang đang dùng có thể cùng ở lại bộ nhớ và dễ phát sinh đổi trang ra ổ."
   ],
   "steps": [
    "Đề đã chỉ rõ nguyên nhân: máy phải đổi trang thường xuyên vì thiếu RAM.",
    "Thêm RAM làm tăng số khung trang vật lý, giúp giữ nhiều trang đang cần trong bộ nhớ.",
    "Bàn phím, màn hình và loa không chứa các trang làm việc của ứng dụng. Chọn Thêm RAM."
   ],
   "check": "Sau nâng cấp đủ RAM cho tập dữ liệu đang dùng, các trang có thể ở lại RAM thay vì liên tục bị đọc từ ổ; đây là đúng mắt xích gây chậm của đề.",
   "pitfall": "Chọn thiết bị hiển thị hoặc âm thanh mới để xử lý triệu chứng phản hồi chậm dù đề đã xác định thiếu bộ nhớ."
  }
 },
 {
  "id": "perf20",
  "c": 8,
  "p": 2,
  "t": "Hiệu năng tổng thể phụ thuộc vào đâu?",
  "o": [
   "Chỉ tần số CPU",
   "Chỉ dung lượng RAM",
   "Nhiều thành phần và đặc điểm công việc",
   "Chỉ dung lượng ổ"
  ],
  "a": 2,
  "e": "Thời gian có thể bị chi phối bởi tính toán, bộ nhớ hoặc vào ra.",
  "ex": "Nâng CPU ít giúp khi chương trình chủ yếu đợi tải tệp.",
  "d": [
   "CPU nhanh vẫn có thể chờ ổ đĩa.",
   "Thừa RAM không giúp tính một phép chia nhanh hơn.",
   "Thời gian có thể bị chi phối bởi tính toán, bộ nhớ hoặc vào ra.",
   "Ổ lớn chưa chắc đọc nhanh.",
   "Đề đủ dữ kiện để chọn «Nhiều thành phần và đặc điểm công việc». Thời gian có thể bị chi phối bởi tính toán, bộ nhớ hoặc vào ra."
  ],
  "ref": "[Computer organization] Chapter 8 - Computer performance.docx · Câu 20",
  "lesson": "performance-measures",
  "study": {
   "prerequisites": [
    "Nút thắt là thành phần hoặc công đoạn đang giới hạn tốc độ hoàn thành công việc.",
    "Vào ra là trao đổi dữ liệu với thiết bị như ổ lưu trữ và mạng, có thể làm chương trình phải chờ.",
    "Đặc điểm công việc quyết định nó cần nhiều tính toán, nhiều bộ nhớ hay nhiều trao đổi dữ liệu."
   ],
   "steps": [
    "Một chương trình có thể mất thời gian để tính toán, lấy dữ liệu bộ nhớ và chờ thiết bị.",
    "Công việc chờ ổ đĩa chủ yếu cần cải thiện đường lưu trữ; công việc tính toán nặng lại phụ thuộc mạnh vào xử lý.",
    "Không một đại lượng riêng như xung, RAM hoặc dung lượng ổ bao quát mọi tình huống. Chọn Nhiều thành phần và đặc điểm công việc."
   ],
   "check": "Nếu CPU đang nhàn vì đợi đọc tệp, tăng riêng tốc độ CPU không làm tệp đến sớm hơn; điều này bác bỏ lựa chọn chỉ tần số CPU.",
   "pitfall": "Từ một nâng cấp có ích cho một tác vụ suy ra nó quyết định hiệu năng của mọi công việc."
  }
 },
 {
  "id": "mux1",
  "c": 9,
  "p": 2,
  "t": "Encoder chuẩn với đúng một đầu vào tích cực làm gì?",
  "o": [
   "n thành 2ⁿ",
   "2ⁿ thành n",
   "Phân phối dữ liệu",
   "Lưu bit"
  ],
  "a": 1,
  "e": "Mã hóa số thứ tự dây đang bật dưới dạng nhị phân.",
  "ex": "Dây 5 sáng cho mã 101.",
  "d": [
   "Đây là chiều decoder.",
   "Mã hóa số thứ tự dây đang bật dưới dạng nhị phân.",
   "Đó là DEMUX.",
   "Cần phần tử nhớ để lưu.",
   "Đề đủ dữ kiện để chọn «2ⁿ thành n». Mã hóa số thứ tự dây đang bật dưới dạng nhị phân."
  ],
  "ref": "[Computer organization] Chapter 9 - Encoder, decoder, MUX, deMUX.docx · Câu 1",
  "lesson": "mips-mux",
  "study": {
   "prerequisites": [
    "Encoder chuẩn biến vị trí một đường vào đang bật thành mã nhị phân của vị trí ấy.",
    "n bit có 2^n mã khác nhau; chỉ số đầu vào bắt đầu từ 0."
   ],
   "steps": [
    "Gọi số đường vào là 2^n, chỉ một đường tích cực theo đề.",
    "Đường có chỉ số k được biểu diễn bằng mã k dài n bit; chẳng hạn I5 trong tám đường cho 101.",
    "Vì vậy chiều biến đổi là 2^n đường vào thành n đường mã ra."
   ],
   "check": "Với n=3, tám vị trí 0–7 khớp đúng tám mã 000–111; chiều ngược mã→đường thuộc decoder.",
   "pitfall": "Đảo chiều thành n→2^n là nhầm encoder với decoder."
  }
 },
 {
  "id": "mux2",
  "c": 9,
  "p": 2,
  "t": "Encoder 8 → 3 có bao nhiêu đầu ra mã?",
  "o": [
   "2",
   "3",
   "8",
   "11"
  ],
  "a": 1,
  "e": "Ba bit tạo đủ 8 mã từ 000 tới 111.",
  "ex": "Tám tầng thang máy cần ba bit báo tầng.",
  "d": [
   "Hai bit chỉ chọn được bốn tầng.",
   "Ba bit tạo đủ 8 mã từ 000 tới 111.",
   "Tám là số ngõ vào.",
   "Đã cộng cả hai phía.",
   "Đề đủ dữ kiện để chọn «3». Ba bit tạo đủ 8 mã từ 000 tới 111."
  ],
  "ref": "[Computer organization] Chapter 9 - Encoder, decoder, MUX, deMUX.docx · Câu 2",
  "lesson": "mips-mux",
  "study": {
   "prerequisites": [
    "Ký hiệu 8→3 của encoder nói tám đường vào được mã hóa ra ba đường bit.",
    "Một bit có hai giá trị nên b bit biểu diễn 2^b vị trí."
   ],
   "steps": [
    "Cần biểu diễn tám chỉ số từ 0 đến 7.",
    "Hai bit chỉ có 2^2=4 mã, chưa đủ; ba bit có 2^3=8 mã.",
    "Số đầu ra mã là 3."
   ],
   "check": "Mã lớn nhất 111₂=7 vừa đủ cho đường I7; không cần bit thứ tư.",
   "pitfall": "8 là số ngõ vào chứ không phải số bit mã ra."
  }
 },
 {
  "id": "mux3",
  "c": 9,
  "p": 2,
  "t": "Encoder 4 → 2 có bao nhiêu ngõ vào dữ liệu?",
  "o": [
   "2",
   "4",
   "6",
   "8"
  ],
  "a": 1,
  "e": "Bên trái mũi tên là số ngõ vào.",
  "ex": "Bốn nút gọi cho một mã hai bit.",
  "d": [
   "Hai là số dây ra.",
   "Bên trái mũi tên là số ngõ vào.",
   "Sáu tính cả ngõ ra.",
   "Tám cần ba bit mã.",
   "Đề đủ dữ kiện để chọn «4». Bên trái mũi tên là số ngõ vào."
  ],
  "ref": "[Computer organization] Chapter 9 - Encoder, decoder, MUX, deMUX.docx · Câu 3",
  "lesson": "mips-mux",
  "study": {
   "prerequisites": [
    "Mũi tên của khối chỉ chiều từ đầu vào sang đầu ra.",
    "Encoder 4→2 có một trong bốn đầu vào tích cực và hai bit mã đầu ra."
   ],
   "steps": [
    "Đọc số bên trái mũi tên 4→2 là 4.",
    "Bốn đường dữ liệu đầu vào mang các chỉ số I0, I1, I2, I3.",
    "Đề hỏi ngõ vào nên trả lời 4; không cộng hai ngõ ra."
   ],
   "check": "Hai bit ra tạo 00,01,10,11, khớp bốn vị trí vào vừa đếm.",
   "pitfall": "4+2=6 đếm cả hai phía, không trả lời số ngõ vào."
  }
 },
 {
  "id": "mux4",
  "c": 9,
  "p": 3,
  "t": "Decoder nhị phân đầy đủ thực hiện phép nào?",
  "o": [
   "2ⁿ thành n",
   "n bit chọn một trong 2ⁿ ngõ ra",
   "Nhớ bit",
   "Chọn một nguồn dữ liệu"
  ],
  "a": 1,
  "e": "Giải mã để kích hoạt đường mang số thứ tự tương ứng.",
  "ex": "Mã 10 bật đèn số 2.",
  "d": [
   "Đây là encoder.",
   "Giải mã để kích hoạt đường mang số thứ tự tương ứng.",
   "Decoder là mạch tổ hợp.",
   "MUX chọn nguồn theo các dây chọn riêng.",
   "Đề đủ dữ kiện để chọn «n bit chọn một trong 2ⁿ ngõ ra». Giải mã để kích hoạt đường mang số thứ tự tương ứng."
  ],
  "ref": "[Computer organization] Chapter 9 - Encoder, decoder, MUX, deMUX.docx · Câu 4",
  "lesson": "mips-mux",
  "study": {
   "prerequisites": [
    "Decoder nhận mã nhị phân và chọn đường ra có số thứ tự bằng mã đó.",
    "Decoder đầy đủ n bit có một đường ra cho mỗi một trong 2^n mã."
   ],
   "steps": [
    "Xác định đầu vào là n bit mã, không phải nhiều nguồn dữ liệu riêng.",
    "Có 2^n giá trị mã nên cần 2^n ngõ ra được đánh số.",
    "Mỗi mã chọn đúng một đường tương ứng: n bit chọn một trong 2^n ngõ ra."
   ],
   "check": "Lấy n=2: mã 10₂ chọn Y2 trong Y0–Y3, phù hợp chiều mã→đường.",
   "pitfall": "Chọn một nguồn dữ liệu là MUX, còn decoder tạo tín hiệu chọn đường."
  }
 },
 {
  "id": "mux5",
  "c": 9,
  "p": 2,
  "t": "Decoder 3 → 8 có mấy ngõ ra?",
  "o": [
   "3",
   "5",
   "8",
   "16"
  ],
  "a": 2,
  "e": "Ba bit có 2³ tổ hợp.",
  "ex": "Từ 000 tới 111 chọn được tám thiết bị.",
  "d": [
   "Ba là đầu vào.",
   "Không trừ số dây vào.",
   "Ba bit có 2³ tổ hợp.",
   "Mười sáu cần bốn bit.",
   "Đề đủ dữ kiện để chọn «8». Ba bit có 2³ tổ hợp."
  ],
  "ref": "[Computer organization] Chapter 9 - Encoder, decoder, MUX, deMUX.docx · Câu 5",
  "lesson": "mips-mux",
  "study": {
   "prerequisites": [
    "Mỗi bit địa chỉ có hai trạng thái 0 hoặc 1.",
    "Decoder đầy đủ tạo một đường ra cho từng mã địa chỉ đầu vào."
   ],
   "steps": [
    "Decoder 3→8 nhận ba bit địa chỉ.",
    "Số mã địa chỉ là 2×2×2=8.",
    "Cần tám ngõ ra Y0 đến Y7."
   ],
   "check": "Đếm các mã 000,001,010,011,100,101,110,111 được đúng tám mã.",
   "pitfall": "3 là số bit vào; không lấy 8−3 để tính số đầu ra."
  }
 },
 {
  "id": "mux6",
  "c": 9,
  "p": 2,
  "t": "Decoder 2 → 4 cần mấy bit địa chỉ?",
  "o": [
   "1",
   "2",
   "4",
   "8"
  ],
  "a": 1,
  "e": "Bốn ngõ ra cần log₂4 bit.",
  "ex": "00, 01, 10, 11 lần lượt chọn bốn đèn.",
  "d": [
   "Một bit chỉ có hai mã.",
   "Bốn ngõ ra cần log₂4 bit.",
   "Bốn là số đèn.",
   "Tám bit chọn tới 256 đèn.",
   "Đề đủ dữ kiện để chọn «2». Bốn ngõ ra cần log₂4 bit."
  ],
  "ref": "[Computer organization] Chapter 9 - Encoder, decoder, MUX, deMUX.docx · Câu 6",
  "lesson": "mips-mux",
  "study": {
   "prerequisites": [
    "Bit địa chỉ là bit dùng để phân biệt đường được chọn.",
    "n bit địa chỉ chọn được 2^n đường trong decoder nhị phân đầy đủ."
   ],
   "steps": [
    "Cần phân biệt bốn ngõ ra Y0–Y3.",
    "Tìm n sao cho 2^n=4, được n=2.",
    "Decoder 2→4 cần hai bit địa chỉ."
   ],
   "check": "Hai bit cho bốn mã 00,01,10,11; một bit chỉ cho hai mã nên không đủ.",
   "pitfall": "Bốn dây ra không đòi bốn bit địa chỉ; mã nhị phân dùng hai bit."
  }
 },
 {
  "id": "mux7",
  "c": 9,
  "p": 3,
  "t": "Decoder 2 → 4 tích cực cao, đang cho phép, có bao nhiêu ngõ ra bằng 1 với một mã hợp lệ?",
  "o": [
   "0",
   "1",
   "2",
   "4"
  ],
  "a": 1,
  "e": "Mỗi mã ứng với đúng một dây.",
  "ex": "Với 01 chỉ Y1 sáng.",
  "d": [
   "Không bật dây nào giống trạng thái vô hiệu hóa.",
   "Mỗi mã ứng với đúng một dây.",
   "Hai là số đầu vào.",
   "Bật cả bốn sẽ mất khả năng phân biệt mã.",
   "Đề đủ dữ kiện để chọn «1». Mỗi mã ứng với đúng một dây."
  ],
  "ref": "[Computer organization] Chapter 9 - Encoder, decoder, MUX, deMUX.docx · Câu 7",
  "lesson": "mips-mux",
  "study": {
   "prerequisites": [
    "Tích cực cao nghĩa đường được chọn có mức 1.",
    "Decoder đang cho phép giải mã một mã vào thành một đường ra tích cực."
   ],
   "steps": [
    "Đề đã cho enable đang bật nên không xét trạng thái vô hiệu hóa.",
    "Một mã hợp lệ trong 00–11 xác định đúng một chỉ số 0–3.",
    "Chỉ đường mang chỉ số ấy bằng 1, ba đường khác bằng 0: có 1 ngõ ra bằng 1."
   ],
   "check": "Với đầu vào 01, (Y0,Y1,Y2,Y3)=(0,1,0,0), tổng số bit 1 bằng 1.",
   "pitfall": "Nếu tích cực thấp thì phải đếm đường bằng 0; đề này đã chỉ rõ tích cực cao."
  }
 },
 {
  "id": "mux8",
  "c": 9,
  "p": 3,
  "t": "MUX có chức năng gì?",
  "o": [
   "Đổi sang thập phân",
   "Chọn một trong nhiều nguồn ra một đường",
   "Chia một nguồn ra nhiều hướng",
   "Lưu nhiều bit"
  ],
  "a": 1,
  "e": "Các bit chọn quyết định nguồn nào đi qua.",
  "ex": "TV chỉ hiển thị cổng HDMI đang chọn.",
  "d": [
   "Không đổi hệ đếm.",
   "Các bit chọn quyết định nguồn nào đi qua.",
   "Đây là DEMUX.",
   "MUX không nhớ giá trị trước.",
   "Đề đủ dữ kiện để chọn «Chọn một trong nhiều nguồn ra một đường». Các bit chọn quyết định nguồn nào đi qua."
  ],
  "ref": "[Computer organization] Chapter 9 - Encoder, decoder, MUX, deMUX.docx · Câu 8",
  "lesson": "mips-mux",
  "study": {
   "prerequisites": [
    "MUX là bộ chọn một nguồn trong nhiều nguồn dữ liệu.",
    "Bit chọn điều khiển nguồn nào nối tới đầu ra, không phải dữ liệu cần truyền."
   ],
   "steps": [
    "Xét nhiều đầu vào I0,I1,... nhưng chỉ một đường dữ liệu ra Y.",
    "Mã chọn S xác định Y=I[S], như S=2 thì Y lấy I2.",
    "Chức năng là chọn một trong nhiều nguồn ra một đường."
   ],
   "check": "Giữ S=2 và đổi I2 từ 0 lên 1 thì Y đổi theo; đổi I0 không tác động Y, đúng chức năng chọn nguồn.",
   "pitfall": "Chia một nguồn đến đích chọn thuộc DEMUX, ngược chiều MUX."
  }
 },
 {
  "id": "mux9",
  "c": 9,
  "p": 3,
  "t": "MUX 4 → 1 cần mấy bit chọn?",
  "o": [
   "1",
   "2",
   "3",
   "4"
  ],
  "a": 1,
  "e": "2² = 4 mã chọn.",
  "ex": "Bốn camera được đánh số 00 đến 11.",
  "d": [
   "Một bit bỏ sót hai camera.",
   "2² = 4 mã chọn.",
   "Ba bit đủ cho tám.",
   "Bốn là số nguồn.",
   "Đề đủ dữ kiện để chọn «2». 2² = 4 mã chọn."
  ],
  "ref": "[Computer organization] Chapter 9 - Encoder, decoder, MUX, deMUX.docx · Câu 9",
  "lesson": "mips-mux",
  "study": {
   "prerequisites": [
    "MUX 4→1 có bốn đầu vào dữ liệu, một đầu ra dữ liệu.",
    "Các bit chọn phải tạo đủ số mã bằng số nguồn cần phân biệt."
   ],
   "steps": [
    "Bốn nguồn mang chỉ số 0,1,2,3.",
    "Hai bit tạo 2^2=4 mã chọn; một bit chỉ tạo hai mã.",
    "Số bit chọn tối thiểu là 2."
   ],
   "check": "Ánh xạ 00→I0,01→I1,10→I2,11→I3 phủ đủ bốn nguồn mà không lặp.",
   "pitfall": "Không nhầm bốn đường dữ liệu với hai đường chọn."
  }
 },
 {
  "id": "mux10",
  "c": 9,
  "p": 3,
  "t": "MUX 8 → 1 cần mấy bit chọn?",
  "o": [
   "2",
   "3",
   "4",
   "8"
  ],
  "a": 1,
  "e": "2³ = 8 mã.",
  "ex": "Camera cuối mang mã 111.",
  "d": [
   "Hai bit chỉ tới camera 3.",
   "2³ = 8 mã.",
   "Bốn bit dư một bit.",
   "Tám là số đường dữ liệu.",
   "Đề đủ dữ kiện để chọn «3». 2³ = 8 mã."
  ],
  "ref": "[Computer organization] Chapter 9 - Encoder, decoder, MUX, deMUX.docx · Câu 10",
  "lesson": "mips-mux",
  "study": {
   "prerequisites": [
    "MUX 8→1 cần phân biệt tám nguồn, chỉ một nguồn đi qua mỗi thời điểm.",
    "Ba bit nhị phân có các trọng số 4,2,1 và tạo tám mã."
   ],
   "steps": [
    "Tám đầu vào có chỉ số I0 đến I7.",
    "Tìm số bit b với 2^b=8: b=3.",
    "Cần 3 bit chọn để mã hóa đủ tám nguồn."
   ],
   "check": "Mã nhỏ nhất 000 chọn I0, mã lớn nhất 111 chọn I7; hai bit dừng ở chỉ số 3 nên thiếu nguồn.",
   "pitfall": "Tám bit chọn sẽ tạo 256 mã, vượt xa yêu cầu tám nguồn."
  }
 },
 {
  "id": "mux11",
  "c": 9,
  "p": 3,
  "t": "MUX 4 → 1 có S1S0 = 10. Nguồn nào đi qua?",
  "o": [
   "I0",
   "I1",
   "I2",
   "I3"
  ],
  "a": 2,
  "e": "Đọc 10₂ = 2.",
  "ex": "Giữ S1 rồi bật S0 để chuyển từ camera 2 sang 3.",
  "d": [
   "I0 ứng với 00.",
   "I1 ứng với 01, ngược thứ tự bit.",
   "Đọc 10₂ = 2.",
   "I3 cần 11.",
   "Đề đủ dữ kiện để chọn «I2». Đọc 10₂ = 2."
  ],
  "ref": "[Computer organization] Chapter 9 - Encoder, decoder, MUX, deMUX.docx · Câu 11",
  "lesson": "mips-mux",
  "study": {
   "prerequisites": [
    "Trong S1S0, S1 có trọng số 2, S0 có trọng số 1.",
    "MUX đưa giá trị của đầu vào có chỉ số bằng mã chọn đến đầu ra."
   ],
   "steps": [
    "Đọc S1=1 và S0=0 từ mã 10.",
    "Tính chỉ số S=1×2+0×1=2.",
    "Nguồn được nối ra là I2."
   ],
   "check": "I0,I1,I2,I3 lần lượt ứng với 00,01,10,11; mã 10 xuất hiện đúng ở I2.",
   "pitfall": "Đọc ngược thứ tự S0S1 sẽ biến 10 thành 01 và chọn sai I1."
  }
 },
 {
  "id": "mux12",
  "c": 9,
  "p": 3,
  "t": "MUX 4 → 1 có S1S0 = 11. Chọn nguồn nào?",
  "o": [
   "I0",
   "I1",
   "I2",
   "I3"
  ],
  "a": 3,
  "e": "11₂ = 2 + 1.",
  "ex": "Nguồn thứ tư mang chỉ số 3 vì bắt đầu từ 0.",
  "d": [
   "I0 ứng với 00.",
   "I1 thiếu bit cao.",
   "I2 thiếu bit thấp.",
   "11₂ = 2 + 1.",
   "Đề đủ dữ kiện để chọn «I3». 11₂ = 2 + 1."
  ],
  "ref": "[Computer organization] Chapter 9 - Encoder, decoder, MUX, deMUX.docx · Câu 12",
  "lesson": "mips-mux",
  "study": {
   "prerequisites": [
    "Chỉ số các nguồn MUX bắt đầu ở 0.",
    "Hai bit 11 biểu diễn 1×2+1×1 trong hệ nhị phân."
   ],
   "steps": [
    "Từ S1S0=11, lấy S1=1 và S0=1.",
    "Tính S=2+1=3.",
    "Chọn nguồn I3, là nguồn thứ tư vì các nguồn được đánh số từ 0."
   ],
   "check": "Cả hai bit chọn đều bằng 1 nên đây là chỉ số lớn nhất của MUX bốn nguồn: 4−1=3.",
   "pitfall": "Nguồn thứ tư có tên I3, không phải I4."
  }
 },
 {
  "id": "mux13",
  "c": 9,
  "p": 3,
  "t": "DEMUX dùng để làm gì?",
  "o": [
   "Chọn nhiều vào một",
   "Đưa dữ liệu từ một đầu vào tới một ngõ ra được chọn",
   "Chỉ giải mã địa chỉ",
   "Lưu dữ liệu"
  ],
  "a": 1,
  "e": "Đường chọn quyết định đích của tín hiệu D.",
  "ex": "Một micro được chuyển tới một phòng.",
  "d": [
   "MUX làm chiều này.",
   "Đường chọn quyết định đích của tín hiệu D.",
   "Decoder thuần không cần đầu vào dữ liệu D riêng.",
   "Đổi D thì ngõ ra đổi theo.",
   "Đề đủ dữ kiện để chọn «Đưa dữ liệu từ một đầu vào tới một ngõ ra được chọn». Đường chọn quyết định đích của tín hiệu D."
  ],
  "ref": "[Computer organization] Chapter 9 - Encoder, decoder, MUX, deMUX.docx · Câu 13",
  "lesson": "mips-mux",
  "study": {
   "prerequisites": [
    "DEMUX có một đầu vào dữ liệu và nhiều đường ra khả dĩ.",
    "Mã chọn xác định đích nhận tín hiệu dữ liệu D."
   ],
   "steps": [
    "Đầu vào dữ liệu chỉ có D; các bit chọn không phải các nguồn dữ liệu khác.",
    "Nếu mã chọn là 2, dữ liệu D được chuyển đến Y2.",
    "Đó là đưa một đầu vào tới một ngõ ra được chọn."
   ],
   "check": "Với dạng tích cực cao, S=2,D=1 cho Y2=1; D=0 làm Y2=0. Đầu ra theo dữ liệu chứ không chỉ theo địa chỉ.",
   "pitfall": "Decoder thuần giải mã địa chỉ; DEMUX còn truyền giá trị đầu vào dữ liệu riêng."
  }
 },
 {
  "id": "mux14",
  "c": 9,
  "p": 2,
  "t": "DEMUX 1 → 4 có bao nhiêu đường ra?",
  "o": [
   "1",
   "2",
   "4",
   "8"
  ],
  "a": 2,
  "e": "Một đầu vào có bốn đích khả dĩ.",
  "ex": "Công tắc đưa nhạc đến một trong bốn phòng.",
  "d": [
   "Một là số nguồn.",
   "Hai là số bit chọn.",
   "Một đầu vào có bốn đích khả dĩ.",
   "Tám cần thêm bit chọn.",
   "Đề đủ dữ kiện để chọn «4». Một đầu vào có bốn đích khả dĩ."
  ],
  "ref": "[Computer organization] Chapter 9 - Encoder, decoder, MUX, deMUX.docx · Câu 14",
  "lesson": "mips-mux",
  "study": {
   "prerequisites": [
    "Ký hiệu 1→4 của DEMUX đếm một đường dữ liệu vào và bốn đường dữ liệu ra.",
    "Đường chọn chỉ điều khiển đích, được đếm riêng với đường dữ liệu."
   ],
   "steps": [
    "Đọc số sau mũi tên của 1→4 là 4.",
    "Liệt kê các đích dữ liệu Y0,Y1,Y2,Y3.",
    "Có bốn đường ra; một thời điểm chỉ chọn một trong bốn đích."
   ],
   "check": "Hai bit chọn tạo 00,01,10,11 tương ứng đúng bốn đường ra vừa liệt kê.",
   "pitfall": "Hai là số bit chọn chứ không phải số đường dữ liệu ra."
  }
 },
 {
  "id": "mux15",
  "c": 9,
  "p": 2,
  "t": "DEMUX 1 → 8 cần bao nhiêu bit chọn?",
  "o": [
   "2",
   "3",
   "4",
   "8"
  ],
  "a": 1,
  "e": "Ba bit mã hóa được tám đích.",
  "ex": "111 gửi đến Y7.",
  "d": [
   "Hai chỉ đủ bốn.",
   "Ba bit mã hóa được tám đích.",
   "Bốn đủ mười sáu.",
   "Tám là số đích.",
   "Đề đủ dữ kiện để chọn «3». Ba bit mã hóa được tám đích."
  ],
  "ref": "[Computer organization] Chapter 9 - Encoder, decoder, MUX, deMUX.docx · Câu 15",
  "lesson": "mips-mux",
  "study": {
   "prerequisites": [
    "DEMUX 1→8 có tám đích dữ liệu.",
    "b bit chọn tạo 2^b tổ hợp địa chỉ đích."
   ],
   "steps": [
    "Cần mã cho các đích Y0 đến Y7.",
    "Hai bit tạo 4 mã chưa đủ; ba bit tạo 8 mã vừa đủ.",
    "Số bit chọn là 3."
   ],
   "check": "Chỉ số đích lớn nhất 7 viết thành 111₂ đúng ba bit; mỗi mã ba bit dùng cho một đích.",
   "pitfall": "Một đầu vào dữ liệu không có nghĩa chỉ cần một bit chọn; bit chọn phụ thuộc số đích."
  }
 },
 {
  "id": "mux16",
  "c": 9,
  "p": 3,
  "t": "DEMUX 1 → 4 tích cực cao có D = 1, S1S0 = 01. Đâu là ngõ ra nhận 1?",
  "o": [
   "Y0",
   "Y1",
   "Y2",
   "Y3"
  ],
  "a": 1,
  "e": "01₂ có giá trị 1.",
  "ex": "Đổi D về 0 thì Y1 cũng tắt.",
  "d": [
   "Y0 cần 00.",
   "01₂ có giá trị 1.",
   "Y2 cần 10.",
   "Y3 cần 11.",
   "Đề đủ dữ kiện để chọn «Y1». 01₂ có giá trị 1."
  ],
  "ref": "[Computer organization] Chapter 9 - Encoder, decoder, MUX, deMUX.docx · Câu 16",
  "lesson": "mips-mux",
  "study": {
   "prerequisites": [
    "DEMUX tích cực cao đưa D đến đường có chỉ số S và đặt các đường khác bằng 0.",
    "Mã S1S0 có giá trị 2S1+S0."
   ],
   "steps": [
    "Đổi 01₂ thành chỉ số 0×2+1=1.",
    "DEMUX định tuyến D=1 tới đường Y1.",
    "Y1=1, các đường Y0,Y2,Y3 bằng 0."
   ],
   "check": "Với S1=0,S0=1, phương trình Y1=D×(NOT S1)×S0=1×1×1=1.",
   "pitfall": "Chỉ số chọn là 1 vì bit phải có trọng số 1; không đảo thành Y2."
  }
 },
 {
  "id": "mux17",
  "c": 9,
  "p": 2,
  "t": "Khối nào thực hiện chiều ngược với decoder khi chỉ một dây tích cực?",
  "o": [
   "Encoder",
   "MUX",
   "DEMUX",
   "Thanh ghi"
  ],
  "a": 0,
  "e": "Encoder biến vị trí thành mã.",
  "ex": "Y3 bật được mã hóa lại thành 11.",
  "d": [
   "Encoder biến vị trí thành mã.",
   "MUX lấy giá trị chứ không xuất chỉ số.",
   "DEMUX chuyển một nguồn tới một đích.",
   "Thanh ghi giữ mã chứ không tạo mã.",
   "Đề đủ dữ kiện để chọn «Encoder». Encoder biến vị trí thành mã."
  ],
  "ref": "[Computer organization] Chapter 9 - Encoder, decoder, MUX, deMUX.docx · Câu 17",
  "lesson": "mips-mux",
  "study": {
   "prerequisites": [
    "Decoder biến mã nhị phân thành vị trí đường tích cực.",
    "Encoder chuẩn biến vị trí duy nhất đang tích cực thành mã nhị phân."
   ],
   "steps": [
    "Chiều decoder là mã→đường, chẳng hạn 11→Y3.",
    "Đề yêu cầu chiều ngược với chỉ một dây tích cực: vị trí 3→mã 11.",
    "Khối làm việc ấy là encoder."
   ],
   "check": "Ghép decoder 2→4 với encoder 4→2 trong điều kiện một đường tích cực sẽ khôi phục mã vào ban đầu.",
   "pitfall": "MUX xuất giá trị nguồn, không xuất số thứ tự nguồn đang bật."
  }
 },
 {
  "id": "mux18",
  "c": 9,
  "p": 2,
  "t": "Khối nào chọn nguồn dữ liệu (data selector)?",
  "o": [
   "Decoder",
   "Encoder",
   "MUX",
   "DEMUX"
  ],
  "a": 2,
  "e": "MUX lấy giá trị từ nguồn do các bit chọn chỉ ra.",
  "ex": "Đổi kênh TV là chọn nguồn.",
  "d": [
   "Decoder kích hoạt dây.",
   "Encoder trả số thứ tự.",
   "MUX lấy giá trị từ nguồn do các bit chọn chỉ ra.",
   "DEMUX chọn đích.",
   "Đề đủ dữ kiện để chọn «MUX». MUX lấy giá trị từ nguồn do các bit chọn chỉ ra."
  ],
  "ref": "[Computer organization] Chapter 9 - Encoder, decoder, MUX, deMUX.docx · Câu 18",
  "lesson": "mips-mux",
  "study": {
   "prerequisites": [
    "Data selector nghĩa là bộ chọn nguồn dữ liệu.",
    "MUX có nhiều đầu vào dữ liệu và một đầu ra mang giá trị nguồn được chọn."
   ],
   "steps": [
    "Từ selector yêu cầu chọn một nguồn trong I0,I1,... .",
    "Cần một đầu ra Y với quy tắc Y=I[S].",
    "Khối phù hợp là MUX."
   ],
   "check": "Ví dụ I0=0,I1=1: đổi S từ 0 sang 1 đổi Y từ 0 sang 1, thể hiện chọn nguồn.",
   "pitfall": "DEMUX chọn nơi nhận một nguồn có sẵn, không chọn nguồn đầu vào."
  }
 },
 {
  "id": "mux19",
  "c": 9,
  "p": 2,
  "t": "Khối nào phân phối dữ liệu (data distributor)?",
  "o": [
   "Encoder",
   "Decoder",
   "MUX",
   "DEMUX"
  ],
  "a": 3,
  "e": "DEMUX định tuyến một dữ liệu đến đích.",
  "ex": "Một loa phát được chọn trong bốn phòng.",
  "d": [
   "Encoder tìm mã của dây bật.",
   "Decoder giải mã địa chỉ.",
   "MUX chọn nguồn.",
   "DEMUX định tuyến một dữ liệu đến đích.",
   "Đề đủ dữ kiện để chọn «DEMUX». DEMUX định tuyến một dữ liệu đến đích."
  ],
  "ref": "[Computer organization] Chapter 9 - Encoder, decoder, MUX, deMUX.docx · Câu 19",
  "lesson": "mips-mux",
  "study": {
   "prerequisites": [
    "Data distributor nghĩa là phân phối một tín hiệu đến đích được chọn.",
    "DEMUX có một nguồn D và nhiều đầu ra, được điều khiển bởi mã chọn."
   ],
   "steps": [
    "Bài cần một nguồn được đưa đến một trong nhiều nơi nhận.",
    "Đường ra mang chỉ số S nhận D, ví dụ S=3 đưa D tới Y3.",
    "Đó là chức năng DEMUX."
   ],
   "check": "Giữ D=1 rồi đổi S từ 0 sang 3 làm đường nhận dữ liệu chuyển từ Y0 sang Y3; nguồn vẫn chỉ có một.",
   "pitfall": "Decoder chỉ tạo tín hiệu giải mã, không có nguồn dữ liệu D riêng cần phân phối."
  }
 },
 {
  "id": "mux20",
  "c": 9,
  "p": 3,
  "t": "So sánh MUX và DEMUX thế nào?",
  "o": [
   "MUX chia, DEMUX gom",
   "MUX chọn nguồn, DEMUX chọn đích",
   "Cả hai chỉ đổi mã",
   "Cả hai dùng để lưu"
  ],
  "a": 1,
  "e": "Hãy đếm đường dữ liệu riêng với đường chọn.",
  "ex": "Gom bốn camera vào một dây rồi chọn một màn hình để phát.",
  "d": [
   "Đã đảo chiều hai khối.",
   "Hãy đếm đường dữ liệu riêng với đường chọn.",
   "Mã chọn điều khiển đường đi, dữ liệu không cần đổi mã.",
   "Cả hai là mạch tổ hợp.",
   "Đề đủ dữ kiện để chọn «MUX chọn nguồn, DEMUX chọn đích». Hãy đếm đường dữ liệu riêng với đường chọn."
  ],
  "ref": "[Computer organization] Chapter 9 - Encoder, decoder, MUX, deMUX.docx · Câu 20",
  "lesson": "mips-mux",
  "study": {
   "prerequisites": [
    "MUX chọn một trong nhiều đầu vào để nối ra một đầu ra.",
    "DEMUX nối một đầu vào tới một trong nhiều đầu ra."
   ],
   "steps": [
    "Viết chiều MUX: I0,I1,...→Y, nên nó chọn nguồn.",
    "Viết chiều DEMUX: D→Y0,Y1,... với một đường ra được chọn, nên nó chọn đích.",
    "Ghép hai nhận xét được MUX chọn nguồn, DEMUX chọn đích."
   ],
   "check": "MUX 4→1 có bốn nguồn và một đích; DEMUX 1→4 có một nguồn và bốn đích, đúng hai vai trò khác nhau.",
   "pitfall": "Từ gom và chia chỉ mô tả hướng đường dữ liệu, không có nghĩa cộng các nguồn hoặc phát đồng thời đến mọi đích."
  }
 },
 {
  "id": "mips1",
  "c": 9,
  "p": 4,
  "t": "Thanh ghi đa dụng MIPS32 rộng bao nhiêu?",
  "o": [
   "8 bit",
   "16 bit",
   "32 bit",
   "64 bit"
  ],
  "a": 2,
  "e": "Mỗi thanh ghi chứa một word 32 bit.",
  "ex": "4 byte × 8 bit = 32 bit.",
  "d": [
   "Đây là một byte.",
   "Đây là nửa word.",
   "Mỗi thanh ghi chứa một word 32 bit.",
   "Đây là độ rộng thanh ghi MIPS64.",
   "Đề đủ dữ kiện để chọn «32 bit». Mỗi thanh ghi chứa một word 32 bit."
  ],
  "ref": "[Computer organization] Chapter 9 - MIPS instruction.docx · Câu 1",
  "lesson": "mips-registers",
  "study": {
   "prerequisites": [
    "MIPS32 dùng các thanh ghi đa dụng rộng 32 bit.",
    "Một byte gồm 8 bit; một word MIPS32 gồm 4 byte."
   ],
   "steps": [
    "Đề hỏi độ rộng một thanh ghi, không hỏi số thanh ghi.",
    "Đổi word MIPS32 sang bit: 4×8=32.",
    "Mỗi thanh ghi đa dụng rộng 32 bit."
   ],
   "check": "Thanh ghi viết đủ bằng 8 chữ số hex; mỗi chữ số chứa 4 bit nên 8×4=32 bit.",
   "pitfall": "64 bit là độ rộng thanh ghi của MIPS64, không áp dụng cho MIPS32."
  }
 },
 {
  "id": "mips2",
  "c": 9,
  "p": 4,
  "t": "Tệp thanh ghi MIPS32 có bao nhiêu thanh ghi đa dụng kể cả $zero?",
  "o": [
   "8",
   "16",
   "32",
   "64"
  ],
  "a": 2,
  "e": "Trường 5 bit cho 2⁵ chỉ số.",
  "ex": "00000 chọn $zero, 11111 chọn $ra.",
  "d": [
   "Tám chỉ cần 3 bit.",
   "Mười sáu chỉ cần 4 bit.",
   "Trường 5 bit cho 2⁵ chỉ số.",
   "Sáu bit mới đủ cho 64.",
   "Đề đủ dữ kiện để chọn «32». Trường 5 bit cho 2⁵ chỉ số."
  ],
  "ref": "[Computer organization] Chapter 9 - MIPS instruction.docx · Câu 2",
  "lesson": "mips-registers",
  "study": {
   "prerequisites": [
    "Tệp thanh ghi là tập các thanh ghi được chọn bằng số hiệu.",
    "Trường số hiệu thanh ghi MIPS32 dài 5 bit, chứa các chỉ số 0 đến 31."
   ],
   "steps": [
    "Năm bit tạo 2^5=32 số hiệu.",
    "Các số hiệu từ 0 đến 31 có 31−0+1=32 giá trị, bao gồm $zero số 0.",
    "Tệp có 32 thanh ghi đa dụng theo cách đếm này."
   ],
   "check": "Số hiệu 00000 là $zero và 11111 là $ra, cả hai đầu miền đều đã được tính.",
   "pitfall": "Không trừ $zero để trả lời 31; đề nói kể cả $zero."
  }
 },
 {
  "id": "mips3",
  "c": 9,
  "p": 3,
  "t": "Theo quy ước MIPS, địa chỉ trở về sau lời gọi hàm nằm ở đâu?",
  "o": [
   "$sp",
   "$ra",
   "PC",
   "$fp"
  ],
  "a": 1,
  "e": "Return address được lệnh jal ghi vào $ra.",
  "ex": "jr $ra đưa bạn về nơi tiếp tục sau lời gọi.",
  "d": [
   "$sp chỉ đỉnh ngăn xếp.",
   "Return address được lệnh jal ghi vào $ra.",
   "PC theo dõi lệnh đang lấy, sẽ đổi khi vào hàm.",
   "$fp làm mốc khung ngăn xếp.",
   "Đề đủ dữ kiện để chọn «$ra». Return address được lệnh jal ghi vào $ra."
  ],
  "ref": "[Computer organization] Chapter 9 - MIPS instruction.docx · Câu 3",
  "lesson": "mips-registers",
  "study": {
   "prerequisites": [
    "Địa chỉ trở về là nơi tiếp tục chương trình gọi sau khi hàm hoàn tất.",
    "$ra là thanh ghi return address; jal ghi địa chỉ liên kết vào nó."
   ],
   "steps": [
    "Nhận diện dữ liệu cần giữ là địa chỉ trở về, không phải đỉnh ngăn xếp.",
    "Lệnh gọi jal đặt địa chỉ liên kết vào $ra.",
    "Theo quy ước, thanh ghi cần tìm là $ra; hàm có thể lưu giá trị ấy ra stack nếu cần."
   ],
   "check": "Lệnh trở về jr $ra đọc chính thanh ghi này làm đích nhảy, phù hợp vai trò lưu địa chỉ về.",
   "pitfall": "PC đổi khi chạy vào hàm; không dùng PC như bản lưu địa chỉ trở về."
  }
 },
 {
  "id": "mips5",
  "c": 9,
  "p": 3,
  "t": "Thanh ghi nào trỏ đỉnh ngăn xếp MIPS?",
  "o": [
   "$sp",
   "$ra",
   "$gp",
   "$fp"
  ],
  "a": 0,
  "e": "Stack pointer theo dõi đỉnh hiện tại.",
  "ex": "Cấp 8 byte thường dùng addi $sp, $sp, -8.",
  "d": [
   "Stack pointer theo dõi đỉnh hiện tại.",
   "$ra chứa địa chỉ về.",
   "$gp làm mốc vùng dữ liệu toàn cục.",
   "$fp làm mốc cố định của khung hàm.",
   "Đề đủ dữ kiện để chọn «$sp». Stack pointer theo dõi đỉnh hiện tại."
  ],
  "ref": "[Computer organization] Chapter 9 - MIPS instruction.docx · Câu 5",
  "lesson": "mips-registers",
  "study": {
   "prerequisites": [
    "Ngăn xếp giữ dữ liệu tạm theo quy tắc thêm và lấy tại đỉnh.",
    "$sp là stack pointer, chứa địa chỉ đỉnh ngăn xếp hiện tại."
   ],
   "steps": [
    "Cụm đỉnh ngăn xếp tương ứng stack top.",
    "Thanh ghi theo dõi vị trí ấy mang tên stack pointer, viết $sp.",
    "Kết luận là $sp; $fp là mốc khung, $ra là địa chỉ về và $gp là mốc dữ liệu toàn cục."
   ],
   "check": "Cấp 8 byte bằng addi $sp,$sp,-8 thay đổi chính con trỏ đỉnh, còn $ra không cần thay đổi.",
   "pitfall": "$fp có thể là mốc cố định của khung hàm, không phải đỉnh hiện tại khi stack thay đổi."
  }
 },
 {
  "id": "mips6",
  "c": 9,
  "p": 4,
  "t": "Lệnh thật nào cộng hai thanh ghi có kiểm tra tràn có dấu?",
  "o": [
   "add",
   "addi",
   "subi",
   "plus"
  ],
  "a": 0,
  "e": "add nhận hai nguồn thanh ghi.",
  "ex": "add $t0, $t1, $t2 ghi tổng vào $t0.",
  "d": [
   "add nhận hai nguồn thanh ghi.",
   "addi cần một hằng tức thời.",
   "subi gợi phép trừ và không thuộc lệnh thật MIPS32 cơ bản.",
   "plus không phải tên lệnh MIPS.",
   "Đề đủ dữ kiện để chọn «add». add nhận hai nguồn thanh ghi."
  ],
  "ref": "[Computer organization] Chapter 9 - MIPS instruction.docx · Câu 6",
  "lesson": "mips-instructions",
  "study": {
   "prerequisites": [
    "add rd,rs,rt cộng hai giá trị thanh ghi và ghi kết quả vào rd.",
    "Tràn có dấu là kết quả vượt miền −2^31 đến 2^31−1 của số nguyên 32 bit; add gây ngoại lệ trong trường hợp đó."
   ],
   "steps": [
    "Đề cần hai nguồn đều là thanh ghi.",
    "add có mẫu rd,rs,rt và kiểm tra tràn có dấu; addi thay nguồn thứ hai bằng hằng.",
    "Trong các tên đã cho, add đáp ứng cả hai điều kiện."
   ],
   "check": "Nếu cộng 0x7FFFFFFF với 1 bằng add, kết quả toán học 2147483648 vượt cực đại 2147483647 và gây ngoại lệ tràn.",
   "pitfall": "addu bỏ bẫy tràn nhưng không nằm trong các lựa chọn; addi có hằng nên không đúng yêu cầu hai nguồn thanh ghi."
  }
 },
 {
  "id": "mips7",
  "c": 9,
  "p": 4,
  "t": "add $t0, $t1, $t2 thực hiện gì nếu không tràn?",
  "o": [
   "$t0 = $t1 + $t2",
   "$t1 = $t0 + $t2",
   "$t2 = $t0 + $t1",
   "$t0 = $t1 − $t2"
  ],
  "a": 0,
  "e": "Toán hạng đầu là đích.",
  "ex": "Nếu hai nguồn là 5 và 3 thì $t0 nhận 8.",
  "d": [
   "Toán hạng đầu là đích.",
   "Ghi $t1 làm hỏng nguồn thứ nhất.",
   "Ghi $t2 làm hỏng nguồn thứ hai.",
   "Phép trừ phải dùng sub.",
   "Đề đủ dữ kiện để chọn «$t0 = $t1 + $t2». Toán hạng đầu là đích."
  ],
  "ref": "[Computer organization] Chapter 9 - MIPS instruction.docx · Câu 7",
  "lesson": "mips-instructions",
  "study": {
   "prerequisites": [
    "Trong cú pháp add rd,rs,rt, rd là đích còn rs và rt là hai nguồn.",
    "Khi không tràn, add ghi tổng giá trị hai nguồn vào đích."
   ],
   "steps": [
    "Đối chiếu add $t0,$t1,$t2 với mẫu: rd=$t0,rs=$t1,rt=$t2.",
    "Đọc hai nguồn $t1 và $t2 rồi tính tổng của chúng.",
    "Ghi tổng vào $t0, nên $t0=$t1+$t2."
   ],
   "check": "Thử $t1=5,$t2=3 cho $t0=8; cả $t1 và $t2 giữ nguyên, loại các đáp án ghi vào nguồn.",
   "pitfall": "Không hiểu toán hạng cuối là đích; MIPS viết đích trước trong lệnh add."
  }
 },
 {
  "id": "mips8",
  "c": 9,
  "p": 4,
  "t": "Lệnh nào cộng một hằng trực tiếp vào giá trị thanh ghi?",
  "o": [
   "add",
   "addi",
   "addu",
   "addm"
  ],
  "a": 1,
  "e": "Chữ i chỉ immediate, hằng nằm trong mã lệnh.",
  "ex": "addi $t0, $t0, 1 tăng biến đếm.",
  "d": [
   "add cần hai thanh ghi nguồn.",
   "Chữ i chỉ immediate, hằng nằm trong mã lệnh.",
   "addu vẫn dùng hai thanh ghi, bỏ bẫy tràn.",
   "addm không thuộc tập lệnh cơ bản.",
   "Đề đủ dữ kiện để chọn «addi». Chữ i chỉ immediate, hằng nằm trong mã lệnh."
  ],
  "ref": "[Computer organization] Chapter 9 - MIPS instruction.docx · Câu 8",
  "lesson": "mips-instructions",
  "study": {
   "prerequisites": [
    "Immediate là giá trị hằng được mã hóa ngay trong lệnh.",
    "addi cộng một nguồn thanh ghi với hằng 16 bit được mở rộng dấu."
   ],
   "steps": [
    "Yêu cầu là cộng một hằng trực tiếp, nên cần nguồn immediate.",
    "Trong add,addi,addu,addm, tên addi mang dạng thanh ghi cộng hằng.",
    "Chọn lệnh addi: ví dụ addi $t0,$t0,1 tính giá trị cũ cộng 1."
   ],
   "check": "Nếu $t0=6, mẫu addi $t0,$t0,1 tạo 7 mà không cần thanh ghi khác giữ số 1.",
   "pitfall": "Chữ u trong addu nói về cách xử lý tràn, không chỉ hằng tức thời."
  }
 },
 {
  "id": "mips9",
  "c": 9,
  "p": 4,
  "t": "addi $t0, $t1, 10 có nghĩa gì khi không tràn?",
  "o": [
   "$t0 = $t1 + 10",
   "$t1 = $t0 + 10",
   "$t0 = $t1 − 10",
   "$t0 = 10 − $t1"
  ],
  "a": 0,
  "e": "Đích đứng đầu và hằng được cộng vào nguồn.",
  "ex": "Nếu $t1 = 7 thì $t0 nhận 17.",
  "d": [
   "Đích đứng đầu và hằng được cộng vào nguồn.",
   "Đảo đích sẽ ghi đè $t1.",
   "Muốn trừ phải dùng hằng −10.",
   "Lệnh không trừ nguồn khỏi hằng.",
   "Đề đủ dữ kiện để chọn «$t0 = $t1 + 10». Đích đứng đầu và hằng được cộng vào nguồn."
  ],
  "ref": "[Computer organization] Chapter 9 - MIPS instruction.docx · Câu 9",
  "lesson": "mips-instructions",
  "study": {
   "prerequisites": [
    "addi rt,rs,imm đặt rt bằng giá trị rs cộng hằng imm nếu không tràn.",
    "Thứ tự toán hạng đầu là đích, thứ hai là nguồn thanh ghi."
   ],
   "steps": [
    "Trong addi $t0,$t1,10, đích là $t0 và nguồn là $t1.",
    "Hằng 10 là số dương nên phép tính là giá trị $t1 cộng 10.",
    "Viết kết quả $t0=$t1+10."
   ],
   "check": "Thay $t1=7 được 7+10=17; trừ 10 sẽ cho −3 và không khớp tên phép cộng với hằng dương.",
   "pitfall": "Muốn giảm 10 phải viết immediate −10, không phải 10."
  }
 },
 {
  "id": "mips10",
  "c": 9,
  "p": 4,
  "t": "Lệnh thật nào nạp một word từ bộ nhớ vào thanh ghi?",
  "o": [
   "sw",
   "lw",
   "load",
   "mov"
  ],
  "a": 1,
  "e": "Load word đưa 4 byte vào thanh ghi.",
  "ex": "lw $t0, 4($sp) lấy word kế tiếp tính từ $sp.",
  "d": [
   "sw ghi đè bộ nhớ theo chiều ngược.",
   "Load word đưa 4 byte vào thanh ghi.",
   "load chỉ là tên chung, chưa chỉ kích thước.",
   "mov không phải lệnh đọc word MIPS.",
   "Đề đủ dữ kiện để chọn «lw». Load word đưa 4 byte vào thanh ghi."
  ],
  "ref": "[Computer organization] Chapter 9 - MIPS instruction.docx · Câu 10",
  "lesson": "mips-instructions",
  "study": {
   "prerequisites": [
    "Load là chuyển dữ liệu từ bộ nhớ vào thanh ghi.",
    "Word MIPS32 dài 4 byte; lw viết tắt load word."
   ],
   "steps": [
    "Chiều được hỏi là bộ nhớ→thanh ghi.",
    "Kích thước cần đọc là một word, nên cần load word.",
    "Tên lệnh thật tương ứng là lw."
   ],
   "check": "Nếu $sp=1000 và word tại 1004 là 9, lw $t0,4($sp) đặt $t0=9 và không sửa word đó.",
   "pitfall": "sw truyền theo chiều thanh ghi→bộ nhớ, ngược đề bài."
  }
 },
 {
  "id": "mips11",
  "c": 9,
  "p": 4,
  "t": "Lệnh nào ghi một word từ thanh ghi ra bộ nhớ?",
  "o": [
   "lw",
   "sw",
   "store",
   "st"
  ],
  "a": 1,
  "e": "Store word truyền giá trị ra RAM.",
  "ex": "sw $t0, 0($sp) cất biến lên stack.",
  "d": [
   "lw sẽ thay đổi thanh ghi thay vì cất nó.",
   "Store word truyền giá trị ra RAM.",
   "store không phải mã lệnh MIPS chuẩn.",
   "st không chỉ đúng lệnh store word.",
   "Đề đủ dữ kiện để chọn «sw». Store word truyền giá trị ra RAM."
  ],
  "ref": "[Computer organization] Chapter 9 - MIPS instruction.docx · Câu 11",
  "lesson": "mips-instructions",
  "study": {
   "prerequisites": [
    "Store là chuyển dữ liệu từ thanh ghi ra bộ nhớ.",
    "sw là store word, ghi 32 bit từ thanh ghi nguồn tại địa chỉ tính được."
   ],
   "steps": [
    "Nguồn nằm trong thanh ghi và nơi nhận là ô nhớ.",
    "Cần cất một word nên dùng store word, viết sw.",
    "Chọn lệnh sw; ví dụ sw $t0,0($sp) ghi giá trị $t0 vào word bắt đầu tại $sp."
   ],
   "check": "Nếu $t0=12,$sp=1000, sau sw $t0,0($sp), word ở 1000 chứa 12 còn $t0 vẫn là 12.",
   "pitfall": "Trong sw, toán hạng thanh ghi đầu tiên là nguồn; không áp quy tắc đích trước của add."
  }
 },
 {
  "id": "mips12",
  "c": 9,
  "p": 4,
  "t": "Bản gốc chỉ còn “lw sp)”. Có thể kết luận chính xác thao tác nào?",
  "o": [
   "Ghi $t0 vào [$sp+4]",
   "Nạp [$sp+4] vào $t0",
   "Cộng 4 vào $sp",
   "Chép $sp vào $t0"
  ],
  "a": 4,
  "e": "Thiếu thanh ghi đích, độ lệch và cú pháp địa chỉ. Khóa B của bản gốc chỉ hợp lý nếu khôi phục thêm dữ kiện.",
  "ex": "lw $t0, 4($sp) và lw $t1, 8($sp) đọc hai nơi khác nhau.",
  "d": [
   "Ghi phải là sw.",
   "Dữ kiện không xác nhận $t0 hay 4.",
   "lw không cập nhật con trỏ như addi.",
   "Chép thanh ghi không phải đọc RAM.",
   "Thiếu thanh ghi đích, độ lệch và cú pháp địa chỉ. Khóa B của bản gốc chỉ hợp lý nếu khôi phục thêm dữ kiện."
  ],
  "ref": "[Computer organization] Chapter 9 - MIPS instruction.docx · Câu 12",
  "lesson": "mips-instructions",
  "study": {
   "prerequisites": [
    "lw đúng dạng lw rt,offset(base), trong đó rt nhận word đọc từ bộ nhớ.",
    "Địa chỉ đọc bằng giá trị base cộng độ lệch theo byte; muốn xác định thao tác phải biết đủ các toán hạng."
   ],
   "steps": [
    "Mảnh còn lại chỉ là “lw sp)”, thiếu thanh ghi đích rt và phần offset(base) hoàn chỉnh, kể cả ký hiệu $ và dấu ngoặc mở.",
    "Tên lw gợi chiều đọc bộ nhớ→thanh ghi nhưng không xác nhận đích $t0 hoặc độ lệch 4.",
    "Ghi $t0 vào [$sp+4], cộng 4 vào $sp và chép $sp vào $t0 đều không mô tả thao tác lw.",
    "Nạp [$sp+4] vào $t0 chỉ đúng nếu tự bổ sung thành lw $t0,4($sp); không có dữ kiện xác thực để bổ sung.",
    "Chưa đủ dữ kiện để kết luận thao tác cụ thể; dùng lựa chọn thiếu dữ kiện."
   ],
   "check": "Hai lệnh đầy đủ lw $t0,4($sp) và lw $t1,8($sp) đều có thể bị cắt còn đuôi tương tự, nhưng khác đích và địa chỉ; mảnh văn bản không phân biệt được chúng.",
   "pitfall": "Không biến khóa nguồn cũ thành bằng chứng để tự thêm đích $t0 và độ lệch 4 đã mất."
  }
 },
 {
  "id": "mips13",
  "c": 9,
  "p": 4,
  "t": "Lệnh nào nhảy vô điều kiện tới nhãn trong vùng cho phép?",
  "o": [
   "beq",
   "bne",
   "j",
   "jumpif"
  ],
  "a": 2,
  "e": "j chuyển điều khiển tới đích trực tiếp.",
  "ex": "j done bỏ qua đoạn giữa trong mô hình không delay slot.",
  "d": [
   "beq kiểm tra bằng nhau.",
   "bne kiểm tra khác nhau.",
   "j chuyển điều khiển tới đích trực tiếp.",
   "jumpif không phải lệnh MIPS cơ bản.",
   "Đề đủ dữ kiện để chọn «j». j chuyển điều khiển tới đích trực tiếp."
  ],
  "ref": "[Computer organization] Chapter 9 - MIPS instruction.docx · Câu 13",
  "lesson": "mips-loops",
  "study": {
   "prerequisites": [
    "Nhảy vô điều kiện không cần so sánh hai giá trị trước khi đổi đích chạy.",
    "j là lệnh nhảy trực tiếp dùng trường đích J-type trong vùng cho phép."
   ],
   "steps": [
    "Loại beq vì chỉ nhảy khi hai nguồn bằng nhau.",
    "Loại bne vì chỉ nhảy khi hai nguồn khác nhau; jumpif không phải tên lệnh cơ bản.",
    "j không cần điều kiện so sánh nên là lệnh cần tìm."
   ],
   "check": "Với j done, thay đổi bất kỳ giá trị $t0,$t1 không làm thay đổi việc chọn nhãn done làm đích.",
   "pitfall": "Vô điều kiện không có nghĩa j mã hóa được mọi địa chỉ 32 bit; đề đã giới hạn trong vùng cho phép."
  }
 },
 {
  "id": "mips14",
  "c": 9,
  "p": 4,
  "t": "beq $t0, $t1, LOOP nhảy khi nào?",
  "o": [
   "Hai giá trị bằng nhau",
   "Hai giá trị khác nhau",
   "Luôn nhảy",
   "Chép $t1 vào $t0"
  ],
  "a": 0,
  "e": "Branch if equal so sánh hai giá trị.",
  "ex": "5 và 5 thì đến LOOP, 5 và 3 thì đi tiếp.",
  "d": [
   "Branch if equal so sánh hai giá trị.",
   "Đó là bne.",
   "Dùng j để luôn nhảy.",
   "beq không ghi lại thanh ghi.",
   "Đề đủ dữ kiện để chọn «Hai giá trị bằng nhau». Branch if equal so sánh hai giá trị."
  ],
  "ref": "[Computer organization] Chapter 9 - MIPS instruction.docx · Câu 14",
  "lesson": "mips-loops",
  "study": {
   "prerequisites": [
    "beq là branch if equal, nghĩa là rẽ nhánh khi bằng nhau.",
    "Hai toán hạng thanh ghi của beq được đọc để so sánh và không bị lệnh này ghi lại."
   ],
   "steps": [
    "Đọc hai giá trị đang chứa trong $t0 và $t1.",
    "Kiểm tra điều kiện $t0=$t1.",
    "Nếu điều kiện đúng, đích nhánh là LOOP; lệnh nhảy khi hai giá trị bằng nhau."
   ],
   "check": "Thử cặp 5,5 thì điều kiện đúng; thử 5,3 thì sai. Hai ví dụ loại đáp án khác nhau và luôn nhảy.",
   "pitfall": "LOOP là nhãn, không phải thanh ghi nhận giá trị; beq không chép $t1 sang $t0."
  }
 },
 {
  "id": "mips15",
  "c": 9,
  "p": 4,
  "t": "Lệnh nào rẽ nhánh khi hai thanh ghi khác nhau?",
  "o": [
   "beq",
   "bne",
   "bneq",
   "jne"
  ],
  "a": 1,
  "e": "bne viết tắt branch if not equal.",
  "ex": "bne $t0, $zero, LOOP lặp khi bộ đếm khác 0.",
  "d": [
   "beq làm điều kiện ngược lại.",
   "bne viết tắt branch if not equal.",
   "bneq thừa chữ q.",
   "jne là cách viết quen thuộc của x86.",
   "Đề đủ dữ kiện để chọn «bne». bne viết tắt branch if not equal."
  ],
  "ref": "[Computer organization] Chapter 9 - MIPS instruction.docx · Câu 15",
  "lesson": "mips-loops",
  "study": {
   "prerequisites": [
    "Not equal nghĩa là hai giá trị không bằng nhau.",
    "bne là tên lệnh branch if not equal trong MIPS."
   ],
   "steps": [
    "Đề cần điều kiện rs≠rt.",
    "bne kiểm tra đúng điều kiện ấy; beq kiểm tra điều kiện rs=rt.",
    "Chọn lệnh bne; bneq và jne không phải tên lệnh MIPS cơ bản cần tìm."
   ],
   "check": "bne $t0,$zero,LOOP lấy nhánh khi $t0=1 và không lấy nhánh khi $t0=0.",
   "pitfall": "jne quen trong x86 nhưng không dùng làm đáp án tên lệnh MIPS này."
  }
 },
 {
  "id": "mips16",
  "c": 9,
  "p": 4,
  "t": "add trong MIPS thuộc dạng nào?",
  "o": [
   "I",
   "J",
   "R",
   "S"
  ],
  "a": 2,
  "e": "Ba trường thanh ghi và funct nằm trong R.",
  "ex": "add $t2, $t0, $t1 ghi rd.",
  "d": [
   "I dành 16 bit cho hằng.",
   "J chứa đích nhảy 26 bit.",
   "Ba trường thanh ghi và funct nằm trong R.",
   "S không thuộc ba dạng MIPS cơ bản.",
   "Đề đủ dữ kiện để chọn «R». Ba trường thanh ghi và funct nằm trong R."
  ],
  "ref": "[Computer organization] Chapter 9 - MIPS instruction.docx · Câu 16",
  "lesson": "mips-formats",
  "study": {
   "prerequisites": [
    "R-type có ba trường số hiệu thanh ghi rs,rt,rd và trường funct.",
    "add lấy hai nguồn thanh ghi rồi ghi một đích thanh ghi, không chứa immediate 16 bit."
   ],
   "steps": [
    "Viết mẫu add rd,rs,rt và xác định cần ba số hiệu thanh ghi.",
    "R-type chứa đúng rs,rt,rd, với funct phân biệt phép add.",
    "Kết luận add thuộc dạng R."
   ],
   "check": "Độ dài R là 6+5+5+5+5+6=32 bit, đủ ba trường thanh ghi trong một lệnh MIPS32.",
   "pitfall": "I-type dành 16 bit cho hằng nên chỉ có hai trường thanh ghi, không phải dạng add."
  }
 },
 {
  "id": "mips17",
  "c": 9,
  "p": 4,
  "t": "lw và sw thuộc dạng nào?",
  "o": [
   "R",
   "I",
   "J",
   "M"
  ],
  "a": 1,
  "e": "Địa chỉ dùng thanh ghi cơ sở và độ lệch 16 bit.",
  "ex": "Trong 4($sp), số 4 nằm ở trường immediate.",
  "d": [
   "R không có trường offset 16 bit.",
   "Địa chỉ dùng thanh ghi cơ sở và độ lệch 16 bit.",
   "J dành cho nhảy trực tiếp.",
   "M không phải định dạng riêng cho memory.",
   "Đề đủ dữ kiện để chọn «I». Địa chỉ dùng thanh ghi cơ sở và độ lệch 16 bit."
  ],
  "ref": "[Computer organization] Chapter 9 - MIPS instruction.docx · Câu 17",
  "lesson": "mips-formats",
  "study": {
   "prerequisites": [
    "I-type có opcode 6 bit, rs 5 bit, rt 5 bit và immediate 16 bit.",
    "lw/sw dùng thanh ghi cơ sở và độ lệch 16 bit để tính địa chỉ."
   ],
   "steps": [
    "Trong lw/sw rt,offset(base), cần số hiệu base, số hiệu rt và hằng offset.",
    "Gán base vào rs, thanh ghi dữ liệu vào rt và offset vào immediate 16 bit.",
    "Bố cục này là I-type."
   ],
   "check": "6+5+5+16=32 bit và ví dụ 4($sp) đặt $sp vào trường rs, số 4 vào immediate.",
   "pitfall": "Truy cập memory không tạo thêm dạng M; lw và sw vẫn dùng I."
  }
 },
 {
  "id": "mips18",
  "c": 9,
  "p": 4,
  "t": "Lệnh j thuộc dạng nào?",
  "o": [
   "R",
   "I",
   "J",
   "B"
  ],
  "a": 2,
  "e": "J gồm opcode 6 bit và chỉ số đích 26 bit.",
  "ex": "Ghép 4 bit cao của PC+4, trường đích, rồi 00.",
  "d": [
   "R có funct thay cho vùng đích dài.",
   "I chỉ còn 16 bit offset.",
   "J gồm opcode 6 bit và chỉ số đích 26 bit.",
   "Nhánh beq dùng I, không có B riêng.",
   "Đề đủ dữ kiện để chọn «J». J gồm opcode 6 bit và chỉ số đích 26 bit."
  ],
  "ref": "[Computer organization] Chapter 9 - MIPS instruction.docx · Câu 18",
  "lesson": "mips-formats",
  "study": {
   "prerequisites": [
    "J-type có opcode 6 bit và chỉ số đích 26 bit.",
    "j là nhảy trực tiếp dùng chỉ số đích, không cần hai thanh ghi nguồn."
   ],
   "steps": [
    "Lệnh j cần mã thao tác và trường đích lớn.",
    "Dạng J dành 32−6=26 bit cho chỉ số đích.",
    "Kết luận j thuộc J-type."
   ],
   "check": "Ghép 4 bit cao PC+4, 26 bit chỉ số và 00 cho địa chỉ 32 bit, khớp cách j tạo đích.",
   "pitfall": "Nhánh beq dùng I-type; không có dạng B riêng trong ba dạng cơ bản ở đây."
  }
 },
 {
  "id": "mips19",
  "c": 9,
  "p": 4,
  "t": "li $t0, 5 → li $t1, 3 → add $t2, $t0, $t1. $t2 là bao nhiêu?",
  "o": [
   "2",
   "3",
   "5",
   "8"
  ],
  "a": 3,
  "e": "Hai lệnh li gán nguồn rồi add cộng chúng.",
  "ex": "Năm viên kẹo thêm ba viên thành tám.",
  "d": [
   "2 là hiệu.",
   "3 chỉ là $t1.",
   "5 chỉ là $t0.",
   "Hai lệnh li gán nguồn rồi add cộng chúng.",
   "Đề đủ dữ kiện để chọn «8». Hai lệnh li gán nguồn rồi add cộng chúng."
  ],
  "ref": "[Computer organization] Chapter 9 - MIPS instruction.docx · Câu 19",
  "lesson": "mips-instructions",
  "study": {
   "prerequisites": [
    "li đặt hằng vào thanh ghi được nêu, là giả lệnh ở mức hợp dịch.",
    "add đích,nguồn1,nguồn2 ghi tổng hai nguồn vào đích khi không tràn."
   ],
   "steps": [
    "Sau li $t0,5, có $t0=5.",
    "Sau li $t1,3, có $t1=3 và $t0 vẫn bằng 5.",
    "add $t2,$t0,$t1 tính 5+3=8 rồi ghi $t2.",
    "Kết quả $t2 là 8."
   ],
   "check": "Lấy tổng trừ nguồn thứ hai: 8−3=5, khớp nguồn thứ nhất.",
   "pitfall": "2 là hiệu 5−3; phải đọc add là cộng."
  }
 },
 {
  "id": "mips20",
  "c": 9,
  "p": 4,
  "t": "li $t0, 10 → li $t1, 4 → sub $t2, $t0, $t1. $t2 là bao nhiêu?",
  "o": [
   "4",
   "6",
   "10",
   "14"
  ],
  "a": 1,
  "e": "sub lấy nguồn thứ nhất trừ nguồn thứ hai.",
  "ex": "Có mười vé dùng bốn còn sáu.",
  "d": [
   "4 là số đã dùng.",
   "sub lấy nguồn thứ nhất trừ nguồn thứ hai.",
   "10 là số ban đầu.",
   "14 là tổng, cần lệnh add.",
   "Đề đủ dữ kiện để chọn «6». sub lấy nguồn thứ nhất trừ nguồn thứ hai."
  ],
  "ref": "[Computer organization] Chapter 9 - MIPS instruction.docx · Câu 20",
  "lesson": "mips-instructions",
  "study": {
   "prerequisites": [
    "li gán hằng được nêu vào thanh ghi đích.",
    "sub rd,rs,rt tính giá trị rs trừ giá trị rt, theo đúng thứ tự hai nguồn."
   ],
   "steps": [
    "li $t0,10 đặt $t0=10.",
    "li $t1,4 đặt $t1=4.",
    "sub $t2,$t0,$t1 tính 10−4=6 và ghi vào $t2.",
    "Kết quả $t2 là 6."
   ],
   "check": "Cộng trả lại số đã trừ: 6+4=10, đúng giá trị khởi đầu của $t0.",
   "pitfall": "14 là tổng 10+4; đảo hai nguồn sẽ ra −6, cũng không phải lệnh đã cho."
  }
 },
 {
  "id": "isa1",
  "c": 10,
  "p": 3,
  "t": "ISA viết đầy đủ là gì?",
  "o": [
   "Instruction Set Architecture",
   "Instruction System Architecture",
   "Integrated Software Architecture",
   "Internal System Architecture"
  ],
  "a": 0,
  "e": "Set là tập các lệnh mà bộ xử lý hiểu.",
  "ex": "MIPS là một ISA, giống bộ từ vựng cùng với quy tắc dùng từ.",
  "d": [
   "Set là tập các lệnh mà bộ xử lý hiểu.",
   "System rộng hơn tập lệnh.",
   "Software là chương trình dùng tập lệnh.",
   "Internal gợi cấu tạo bên trong chip.",
   "Đề đủ dữ kiện để chọn «Instruction Set Architecture». Set là tập các lệnh mà bộ xử lý hiểu."
  ],
  "ref": "[Computer organization] Chapter 10 - ISA.docx · Câu 1",
  "lesson": "mips-isa",
  "study": {
   "prerequisites": [
    "ISA là chữ viết tắt của tên một đặc tả tập lệnh CPU.",
    "Instruction là lệnh, set là tập hợp, architecture là kiến trúc."
   ],
   "steps": [
    "Ghép I với Instruction, nghĩa là lệnh.",
    "Ghép S với Set, nghĩa là tập hợp, và A với Architecture.",
    "Tên đầy đủ là Instruction Set Architecture."
   ],
   "check": "Dịch lại tên đã chọn thành kiến trúc tập lệnh, đúng đối tượng ISA mô tả.",
   "pitfall": "S ở đây là Set, không phải System hay Software."
  }
 },
 {
  "id": "isa2",
  "c": 10,
  "p": 4,
  "t": "ISA xác định điều gì?",
  "o": [
   "Giao diện giữa phần mềm và bộ xử lý",
   "Kích thước màn hình",
   "Kết nối mạng",
   "Công suất nguồn"
  ],
  "a": 0,
  "e": "Phần mềm dựa vào cách mã hóa và tác dụng của từng lệnh.",
  "ex": "Hai chip có thể cùng hiểu add dù mạch cộng khác nhau.",
  "d": [
   "Phần mềm dựa vào cách mã hóa và tác dụng của từng lệnh.",
   "Màn hình là ngoại vi.",
   "Mạng dùng giao thức truyền.",
   "Nguồn cấp năng lượng cho chip.",
   "Đề đủ dữ kiện để chọn «Giao diện giữa phần mềm và bộ xử lý». Phần mềm dựa vào cách mã hóa và tác dụng của từng lệnh."
  ],
  "ref": "[Computer organization] Chapter 10 - ISA.docx · Câu 2",
  "lesson": "mips-isa",
  "study": {
   "prerequisites": [
    "ISA quy định mã lệnh và tác dụng mà phần mềm được phép trông đợi từ CPU.",
    "Giao diện là bộ quy ước để hai phía phối hợp mà không cần biết mọi chi tiết bên trong nhau."
   ],
   "steps": [
    "Phần mềm phát mã máy dựa vào quy tắc của ISA.",
    "CPU đọc mã ấy và thực hiện đúng hành vi được đặc tả.",
    "ISA xác định giao diện giữa phần mềm và bộ xử lý."
   ],
   "check": "Hai CPU khác mạch cộng vẫn có thể cùng thực hiện add 2+3 ra 5 theo một ISA; giao diện được giữ dù phần cứng khác.",
   "pitfall": "Màn hình, mạng và công suất nguồn không quyết định nghĩa các mã lệnh CPU."
  }
 },
 {
  "id": "isa3",
  "c": 10,
  "p": 3,
  "t": "Mục nào thường được ISA quy định?",
  "o": [
   "Định dạng lệnh",
   "Bố cục phím",
   "Độ phân giải",
   "Dung lượng ổ cứng"
  ],
  "a": 0,
  "e": "Bộ xử lý và trình dịch phải thống nhất cách đọc các trường bit.",
  "ex": "Với MIPS32, opcode ở sáu bit cao.",
  "d": [
   "Bộ xử lý và trình dịch phải thống nhất cách đọc các trường bit.",
   "Phím được ánh xạ qua hệ thống nhập.",
   "Độ phân giải thuộc màn hình.",
   "Ổ đĩa có thể thay mà giữ nguyên ISA.",
   "Đề đủ dữ kiện để chọn «Định dạng lệnh». Bộ xử lý và trình dịch phải thống nhất cách đọc các trường bit."
  ],
  "ref": "[Computer organization] Chapter 10 - ISA.docx · Câu 3",
  "lesson": "mips-isa",
  "study": {
   "prerequisites": [
    "Định dạng lệnh là cách chia các bit thành trường opcode và toán hạng.",
    "ISA phải thống nhất cách mã hóa để CPU và trình dịch hiểu cùng một chuỗi bit."
   ],
   "steps": [
    "Xét định dạng lệnh: thay vị trí opcode làm CPU giải mã khác, nên phần mềm cần biết quy tắc ấy.",
    "Bố cục phím, độ phân giải và dung lượng ổ đĩa là đặc điểm thiết bị, không phải cấu trúc lệnh máy.",
    "Mục thường được ISA quy định là định dạng lệnh."
   ],
   "check": "MIPS I-type chia 6+5+5+16 bit; trình hợp dịch phải dùng đúng bố cục này để tạo lw hoặc addi hợp lệ.",
   "pitfall": "Dung lượng ổ cứng có thể đổi mà mã hóa add không thay đổi."
  }
 },
 {
  "id": "isa4",
  "c": 10,
  "p": 2,
  "t": "Đâu là một họ ISA?",
  "o": [
   "USB",
   "x86",
   "HDMI",
   "SATA"
  ],
  "a": 1,
  "e": "x86 mô tả tập lệnh của nhiều CPU Intel và AMD.",
  "ex": "Chương trình x86 có thể dùng lệnh MOV.",
  "d": [
   "USB kết nối thiết bị.",
   "x86 mô tả tập lệnh của nhiều CPU Intel và AMD.",
   "HDMI truyền hình và tiếng.",
   "SATA nối thiết bị lưu trữ.",
   "Đề đủ dữ kiện để chọn «x86». x86 mô tả tập lệnh của nhiều CPU Intel và AMD."
  ],
  "ref": "[Computer organization] Chapter 10 - ISA.docx · Câu 4",
  "lesson": "mips-isa",
  "study": {
   "prerequisites": [
    "Một họ ISA gồm các quy tắc lệnh máy cho bộ xử lý, ví dụ họ x86.",
    "Chuẩn kết nối mô tả trao đổi với thiết bị, như USB hoặc HDMI."
   ],
   "steps": [
    "x86 quy định các lệnh CPU như MOV và ADD.",
    "USB nối thiết bị, HDMI truyền hình/tiếng, SATA nối thiết bị lưu trữ.",
    "Trong các mục, họ ISA là x86."
   ],
   "check": "Trình biên dịch có thể chọn đích x86 để sinh mã CPU; không chọn HDMI làm tập lệnh đích.",
   "pitfall": "Một chuẩn xuất hiện trong máy tính chưa chắc là kiến trúc tập lệnh."
  }
 },
 {
  "id": "isa5",
  "c": 10,
  "p": 2,
  "t": "Đâu là kiến trúc tập lệnh?",
  "o": [
   "ARM",
   "HTML",
   "Ethernet",
   "PCI"
  ],
  "a": 0,
  "e": "ARM có các tập lệnh cho bộ xử lý.",
  "ex": "Điện thoại có thể chạy mã AArch64.",
  "d": [
   "ARM có các tập lệnh cho bộ xử lý.",
   "HTML đánh dấu nội dung trang.",
   "Ethernet truyền khung mạng.",
   "PCI là chuẩn kết nối ngoại vi.",
   "Đề đủ dữ kiện để chọn «ARM». ARM có các tập lệnh cho bộ xử lý."
  ],
  "ref": "[Computer organization] Chapter 10 - ISA.docx · Câu 5",
  "lesson": "mips-isa",
  "study": {
   "prerequisites": [
    "ARM có các kiến trúc tập lệnh cho bộ xử lý, gồm AArch32 và AArch64.",
    "HTML mô tả nội dung web; Ethernet và PCI mô tả các dạng kết nối hoặc truyền dữ liệu."
   ],
   "steps": [
    "Tìm mục quy định các thao tác CPU thực hiện bằng mã máy.",
    "ARM đáp ứng điều này; ba mục HTML,Ethernet,PCI có vai trò khác.",
    "Kiến trúc tập lệnh cần tìm là ARM."
   ],
   "check": "Mã AArch64 có lệnh ADD để CPU thực hiện; thẻ HTML không phải mã ADD của CPU.",
   "pitfall": "Không lẫn tên kiến trúc CPU với tên ngôn ngữ trang web hoặc chuẩn ngoại vi."
  }
 },
 {
  "id": "isa6",
  "c": 10,
  "p": 3,
  "t": "Trong ISA, instruction là gì?",
  "o": [
   "Mệnh lệnh chỉ ra thao tác cần làm",
   "Linh kiện CPU",
   "Chip nhớ",
   "Giao thức mạng"
  ],
  "a": 0,
  "e": "Mỗi lệnh mã hóa thao tác và cách tìm toán hạng nếu có.",
  "ex": "add $t0, $t1, $t2 yêu cầu cộng hai nguồn.",
  "d": [
   "Mỗi lệnh mã hóa thao tác và cách tìm toán hạng nếu có.",
   "Linh kiện thực hiện lệnh.",
   "Chip nhớ có thể chứa lệnh.",
   "Giao thức quy định trao đổi thông tin.",
   "Đề đủ dữ kiện để chọn «Mệnh lệnh chỉ ra thao tác cần làm». Mỗi lệnh mã hóa thao tác và cách tìm toán hạng nếu có."
  ],
  "ref": "[Computer organization] Chapter 10 - ISA.docx · Câu 6",
  "lesson": "mips-isa",
  "study": {
   "prerequisites": [
    "Instruction là đơn vị mệnh lệnh được CPU giải mã và thực hiện.",
    "Opcode nhận diện thao tác; các trường toán hạng chỉ dữ liệu hoặc cách tìm dữ liệu."
   ],
   "steps": [
    "Một instruction nêu thao tác CPU phải làm, có thể kèm các toán hạng.",
    "Ví dụ add $t0,$t1,$t2 yêu cầu cộng hai nguồn và ghi kết quả.",
    "Instruction là mệnh lệnh chỉ ra thao tác cần làm."
   ],
   "check": "CPU có thể thực hiện add nhưng không thể thực hiện một chip nhớ như một câu lệnh; chip chỉ có thể chứa mã lệnh.",
   "pitfall": "Không nhầm nội dung lệnh với linh kiện dùng để lưu hoặc thực hiện nó."
  }
 },
 {
  "id": "isa7",
  "c": 10,
  "p": 3,
  "t": "Nhóm lệnh nào dùng để cộng hoặc trừ?",
  "o": [
   "Số học",
   "Rẽ nhánh",
   "Nạp",
   "Điều khiển luồng"
  ],
  "a": 0,
  "e": "Lệnh số học tạo ra kết quả số.",
  "ex": "sub tính tiền thừa từ tiền đưa và giá hàng.",
  "d": [
   "Lệnh số học tạo ra kết quả số.",
   "Nhánh chọn đường chạy.",
   "Load chuyển dữ liệu từ bộ nhớ.",
   "Điều khiển luồng thay đổi thứ tự chạy.",
   "Đề đủ dữ kiện để chọn «Số học». Lệnh số học tạo ra kết quả số."
  ],
  "ref": "[Computer organization] Chapter 10 - ISA.docx · Câu 7",
  "lesson": "mips-isa",
  "study": {
   "prerequisites": [
    "Lệnh số học thực hiện phép tính số như cộng, trừ, nhân.",
    "Lệnh điều khiển luồng chọn thứ tự chạy; lệnh nạp chuyển dữ liệu từ bộ nhớ vào thanh ghi."
   ],
   "steps": [
    "Cộng tạo tổng, trừ tạo hiệu, đều là kết quả số.",
    "Hai thao tác không chỉ chuyển dữ liệu hoặc chọn nhánh chạy.",
    "Chúng thuộc nhóm số học."
   ],
   "check": "sub với nguồn 10 và 4 cho kết quả 6 mà không cần thay đích chạy hoặc đọc RAM, đúng tính chất số học.",
   "pitfall": "Nhánh có thể dùng so sánh nhưng mục đích của nó là đổi luồng, không tạo tổng hoặc hiệu cho chương trình."
  }
 },
 {
  "id": "isa8",
  "c": 10,
  "p": 4,
  "t": "Chiều từ bộ nhớ vào thanh ghi là gì?",
  "o": [
   "Store",
   "Load",
   "Branch",
   "Compare"
  ],
  "a": 1,
  "e": "Nạp đưa dữ liệu từ ô nhớ vào vùng tính toán.",
  "ex": "lw đọc một phần tử mảng.",
  "d": [
   "Store có thể ghi đè phần tử.",
   "Nạp đưa dữ liệu từ ô nhớ vào vùng tính toán.",
   "Branch đổi luồng.",
   "Compare kiểm tra quan hệ.",
   "Đề đủ dữ kiện để chọn «Load». Nạp đưa dữ liệu từ ô nhớ vào vùng tính toán."
  ],
  "ref": "[Computer organization] Chapter 10 - ISA.docx · Câu 8",
  "lesson": "mips-instructions",
  "study": {
   "prerequisites": [
    "Load là thao tác lấy giá trị từ bộ nhớ vào thanh ghi.",
    "Store truyền theo chiều ngược, từ thanh ghi tới bộ nhớ."
   ],
   "steps": [
    "Xác định nơi xuất phát là bộ nhớ.",
    "Nơi nhận là thanh ghi, nên dữ liệu đang được nạp vào CPU.",
    "Tên thao tác là Load."
   ],
   "check": "Word ở RAM chứa 25; lw đưa 25 vào $t0 mà vẫn giữ giá trị RAM, minh họa đúng chiều load.",
   "pitfall": "Store nghe giống lưu dữ liệu nhưng hướng của nó ra bộ nhớ, ngược mũi tên đề bài."
  }
 },
 {
  "id": "isa9",
  "c": 10,
  "p": 4,
  "t": "Chiều từ thanh ghi đến bộ nhớ là gì?",
  "o": [
   "Load",
   "Store",
   "Add",
   "Jump"
  ],
  "a": 1,
  "e": "Store cất kết quả tính toán ra ô nhớ.",
  "ex": "sw cập nhật điểm số trong mảng.",
  "d": [
   "Load đọc lại điểm cũ.",
   "Store cất kết quả tính toán ra ô nhớ.",
   "Add tính tổng mà chưa lưu ra mảng.",
   "Jump chuyển tới đoạn mã khác.",
   "Đề đủ dữ kiện để chọn «Store». Store cất kết quả tính toán ra ô nhớ."
  ],
  "ref": "[Computer organization] Chapter 10 - ISA.docx · Câu 9",
  "lesson": "mips-instructions",
  "study": {
   "prerequisites": [
    "Store cất dữ liệu từ thanh ghi vào ô nhớ.",
    "Add tạo tổng trong thanh ghi; jump thay đổi đường chạy, không tự cất dữ liệu."
   ],
   "steps": [
    "Đề cho nguồn là thanh ghi và đích là bộ nhớ.",
    "Thao tác cất theo chiều ấy là store.",
    "Chọn Store; ví dụ sw ghi word từ thanh ghi nguồn ra RAM."
   ],
   "check": "Nếu $t0=30, sw $t0,0($sp) làm word ở địa chỉ $sp nhận 30 mà không cần sửa $t0.",
   "pitfall": "Load đọc vào thanh ghi nên không phải thao tác đang hỏi."
  }
 },
 {
  "id": "isa10",
  "c": 10,
  "p": 3,
  "t": "Thanh ghi là gì?",
  "o": [
   "Ô lưu nhỏ rất nhanh trong CPU",
   "Ổ lưu tệp lâu dài",
   "Thiết bị nhập ngoài",
   "Cổng mạng"
  ],
  "a": 0,
  "e": "Thanh ghi cho phép ALU lấy toán hạng nhanh.",
  "ex": "$t0 giữ kết quả tạm của 5+3.",
  "d": [
   "Thanh ghi cho phép ALU lấy toán hạng nhanh.",
   "Ổ đĩa giữ tệp qua lúc tắt máy.",
   "Bàn phím đưa dữ liệu từ ngoài vào.",
   "Cổng mạng nhận và gửi gói.",
   "Đề đủ dữ kiện để chọn «Ô lưu nhỏ rất nhanh trong CPU». Thanh ghi cho phép ALU lấy toán hạng nhanh."
  ],
  "ref": "[Computer organization] Chapter 10 - ISA.docx · Câu 10",
  "lesson": "mips-registers",
  "study": {
   "prerequisites": [
    "Thanh ghi là vùng lưu trữ nhỏ nằm trong bộ xử lý.",
    "ALU là khối tính số học và logic, thường lấy toán hạng từ thanh ghi."
   ],
   "steps": [
    "CPU cần nơi giữ toán hạng và kết quả tạm ngay gần khối tính.",
    "Thanh ghi cung cấp vùng lưu nhỏ, truy cập rất nhanh cho mục đích ấy.",
    "Mô tả đúng là ô lưu nhỏ rất nhanh trong CPU."
   ],
   "check": "$t0 có thể nhận kết quả 5+3=8 để lệnh sau dùng ngay; nó không phải thiết bị lưu cả tệp lâu dài.",
   "pitfall": "Ổ đĩa giữ tệp khi tắt máy; thanh ghi thông thường không đảm nhận vai trò lưu lâu dài ấy."
  }
 },
 {
  "id": "isa11",
  "c": 10,
  "p": 4,
  "t": "Chế độ định địa chỉ mô tả gì?",
  "o": [
   "Cách chỉ ra hoặc lấy toán hạng",
   "Dung lượng RAM",
   "Tần số xung",
   "Cách hiển thị ảnh"
  ],
  "a": 0,
  "e": "Cùng một phép toán có thể dùng hằng, thanh ghi hoặc dữ liệu trong bộ nhớ tùy ISA.",
  "ex": "4($sp) dùng cơ sở cộng độ dời.",
  "d": [
   "Cùng một phép toán có thể dùng hằng, thanh ghi hoặc dữ liệu trong bộ nhớ tùy ISA.",
   "Dung lượng không chỉ ra ô cần đọc.",
   "Tần số chỉ tốc độ nhịp.",
   "Hiển thị là công việc ngoại vi.",
   "Đề đủ dữ kiện để chọn «Cách chỉ ra hoặc lấy toán hạng». Cùng một phép toán có thể dùng hằng, thanh ghi hoặc dữ liệu trong bộ nhớ tùy ISA."
  ],
  "ref": "[Computer organization] Chapter 10 - ISA.docx · Câu 11",
  "lesson": "mips-addressing",
  "study": {
   "prerequisites": [
    "Toán hạng là dữ liệu mà một phép toán dùng.",
    "Chế độ định địa chỉ là quy tắc chỉ ra dữ liệu hoặc tính nơi lấy dữ liệu."
   ],
   "steps": [
    "Một toán hạng có thể là hằng, giá trị thanh ghi hoặc giá trị trong bộ nhớ.",
    "Cách phân biệt và tìm các loại dữ liệu ấy được gọi là chế độ định địa chỉ.",
    "Chế độ định địa chỉ mô tả cách chỉ ra hoặc lấy toán hạng."
   ],
   "check": "Cú pháp 4($sp) cho quy tắc địa chỉ=$sp+4 dù tổng dung lượng RAM không được nêu.",
   "pitfall": "Dung lượng RAM nói có bao nhiêu chỗ lưu, không nói lấy toán hạng ở đâu."
  }
 },
 {
  "id": "isa12",
  "c": 10,
  "p": 4,
  "t": "Chế độ nào chứa chính giá trị hằng trong lệnh?",
  "o": [
   "Immediate",
   "Register",
   "Indirect",
   "Indexed"
  ],
  "a": 0,
  "e": "Immediate đưa giá trị trực tiếp vào trường bit của lệnh.",
  "ex": "addi $t0, $t1, 7 dùng ngay 7.",
  "d": [
   "Immediate đưa giá trị trực tiếp vào trường bit của lệnh.",
   "Register chứa số hiệu thanh ghi.",
   "Indirect phải theo một địa chỉ để lấy dữ liệu.",
   "Indexed tính địa chỉ với chỉ số.",
   "Đề đủ dữ kiện để chọn «Immediate». Immediate đưa giá trị trực tiếp vào trường bit của lệnh."
  ],
  "ref": "[Computer organization] Chapter 10 - ISA.docx · Câu 12",
  "lesson": "mips-addressing",
  "study": {
   "prerequisites": [
    "Immediate là hằng được chứa trong các bit của chính lệnh.",
    "Register addressing chứa số hiệu thanh ghi rồi đọc giá trị của thanh ghi ấy."
   ],
   "steps": [
    "Đề nói chính giá trị hằng đã có trong lệnh, không cần đi theo con trỏ.",
    "Đó là đặc điểm của chế độ immediate.",
    "Chọn Immediate; trong addi $t0,$t1,7, số 7 là immediate."
   ],
   "check": "Thay hằng 7 bằng 8 cần đổi các bit immediate của mã lệnh, không cần thay dữ liệu trong thanh ghi giữ hằng.",
   "pitfall": "Số hiệu thanh ghi cũng được mã hóa bằng bit nhưng nó chỉ nơi lấy giá trị, không phải chính hằng dữ liệu."
  }
 },
 {
  "id": "isa13",
  "c": 10,
  "p": 3,
  "t": "Với register addressing, toán hạng nằm ở đâu?",
  "o": [
   "Thanh ghi",
   "Ổ đĩa",
   "Thiết bị ngoài",
   "Hệ điều hành"
  ],
  "a": 0,
  "e": "Mã lệnh chứa chỉ số thanh ghi cần đọc.",
  "ex": "$t1 có chỉ số 9 nhưng có thể chứa số 42.",
  "d": [
   "Mã lệnh chứa chỉ số thanh ghi cần đọc.",
   "Ổ đĩa cần thao tác I/O.",
   "Ngoại vi cần giao diện kết nối.",
   "Hệ điều hành là phần mềm quản lý.",
   "Đề đủ dữ kiện để chọn «Thanh ghi». Mã lệnh chứa chỉ số thanh ghi cần đọc."
  ],
  "ref": "[Computer organization] Chapter 10 - ISA.docx · Câu 13",
  "lesson": "mips-addressing",
  "study": {
   "prerequisites": [
    "Register addressing lấy toán hạng từ một thanh ghi được nêu trong lệnh.",
    "Số hiệu thanh ghi là chỉ số chọn nơi đọc, khác giá trị đang lưu trong nó."
   ],
   "steps": [
    "Mã lệnh chỉ ra một thanh ghi, chẳng hạn $t1 có số hiệu 9.",
    "CPU đọc giá trị trong $t1, chẳng hạn 42, làm toán hạng.",
    "Toán hạng nằm ở thanh ghi."
   ],
   "check": "Giữ nguyên mã chọn $t1 nhưng thay giá trị $t1 từ 42 thành 50 thì toán hạng đọc được đổi thành 50.",
   "pitfall": "Không dùng chỉ số 9 như toán hạng 9 khi thanh ghi số 9 đang chứa 42."
  }
 },
 {
  "id": "isa14",
  "c": 10,
  "p": 3,
  "t": "Lệnh branch dùng để làm gì?",
  "o": [
   "Thay đổi trình tự lệnh",
   "Lưu lâu dài",
   "Chỉ nhân số",
   "Nhập từ bàn phím"
  ],
  "a": 0,
  "e": "Nhánh chọn giữa đi tiếp và đến một đích.",
  "ex": "Vòng lặp dùng bne để quay lại khi chưa xong.",
  "d": [
   "Nhánh chọn giữa đi tiếp và đến một đích.",
   "Lưu cần store hoặc dịch vụ ghi tệp.",
   "Nhân thuộc số học.",
   "Nhập là I/O.",
   "Đề đủ dữ kiện để chọn «Thay đổi trình tự lệnh». Nhánh chọn giữa đi tiếp và đến một đích."
  ],
  "ref": "[Computer organization] Chapter 10 - ISA.docx · Câu 14",
  "lesson": "mips-loops",
  "study": {
   "prerequisites": [
    "Luồng điều khiển là thứ tự các lệnh được thực hiện.",
    "Branch chọn giữa đường tuần tự và đích nhánh theo điều kiện của lệnh."
   ],
   "steps": [
    "Bình thường chương trình đi theo các lệnh kế tiếp.",
    "Branch có thể chuyển đến nhãn khác khi điều kiện thỏa, như bne quay lại đầu vòng.",
    "Vai trò của nó là thay đổi trình tự lệnh."
   ],
   "check": "Trong vòng lặp, một bne lấy nhánh khiến lệnh ở đầu vòng chạy lại thay vì đi thẳng ra sau vòng.",
   "pitfall": "Branch không tự lưu tệp hoặc nhập ký tự từ bàn phím."
  }
 },
 {
  "id": "isa15",
  "c": 10,
  "p": 3,
  "t": "Đặc trưng truyền thống của RISC là gì?",
  "o": [
   "Các lệnh cơ bản tương đối đơn giản",
   "Chỉ có lệnh phức tạp",
   "Không có thanh ghi",
   "Không có lệnh truy cập nhớ"
  ],
  "a": 0,
  "e": "Các thao tác thường tách thành nhiều bước đơn giản.",
  "ex": "MIPS nạp bằng lw rồi mới cộng bằng add.",
  "d": [
   "Các thao tác thường tách thành nhiều bước đơn giản.",
   "Phức tạp là hướng thiết kế CISC điển hình.",
   "MIPS dùng nhiều thanh ghi.",
   "lw và sw vẫn truy cập nhớ.",
   "Đề đủ dữ kiện để chọn «Các lệnh cơ bản tương đối đơn giản». Các thao tác thường tách thành nhiều bước đơn giản."
  ],
  "ref": "[Computer organization] Chapter 10 - ISA.docx · Câu 15",
  "lesson": "mips-isa",
  "study": {
   "prerequisites": [
    "RISC là hướng thiết kế truyền thống nhấn mạnh các thao tác cơ bản tương đối đơn giản.",
    "Load/store là cách tách truy cập bộ nhớ khỏi phần lớn phép tính thanh ghi trong MIPS."
   ],
   "steps": [
    "Xét ví dụ MIPS: lw nạp dữ liệu, sau đó add cộng các nguồn thanh ghi.",
    "Chuỗi này tách công việc thành những thao tác cơ bản riêng.",
    "Đặc trưng phù hợp là các lệnh cơ bản tương đối đơn giản."
   ],
   "check": "MIPS có cả tệp thanh ghi lẫn lw/sw nên hai lựa chọn không thanh ghi và không truy cập nhớ đều có phản ví dụ.",
   "pitfall": "Đơn giản không đồng nghĩa mọi lệnh chỉ mất một chu kỳ hoặc RISC không có lệnh bộ nhớ."
  }
 },
 {
  "id": "isa16",
  "c": 10,
  "p": 3,
  "t": "Điều gì thường gặp ở CISC?",
  "o": [
   "Có nhiều lệnh với thao tác tương đối phức tạp",
   "Chỉ một dạng lệnh",
   "Không hỗ trợ bộ nhớ",
   "Không có số học"
  ],
  "a": 0,
  "e": "Một lệnh có thể gộp nhiều thao tác ở mức lập trình.",
  "ex": "Một số lệnh x86 có thể cộng trực tiếp toán hạng trong bộ nhớ.",
  "d": [
   "Một lệnh có thể gộp nhiều thao tác ở mức lập trình.",
   "x86 có nhiều độ dài lệnh.",
   "Toán hạng nhớ là ví dụ đặc trưng.",
   "ADD vẫn là lệnh số học.",
   "Đề đủ dữ kiện để chọn «Có nhiều lệnh với thao tác tương đối phức tạp». Một lệnh có thể gộp nhiều thao tác ở mức lập trình."
  ],
  "ref": "[Computer organization] Chapter 10 - ISA.docx · Câu 16",
  "lesson": "mips-isa",
  "study": {
   "prerequisites": [
    "CISC là hướng thiết kế có những lệnh tương đối phức tạp ở mức lập trình.",
    "Một lệnh nhận toán hạng nhớ có thể gộp truy cập dữ liệu với phép tính trong cùng một lệnh nhìn từ phần mềm."
   ],
   "steps": [
    "Ở x86, một số lệnh số học có thể nhận trực tiếp toán hạng trong bộ nhớ.",
    "Điều này thể hiện khả năng gộp nhiều thao tác ở mức lệnh.",
    "Đặc trưng phù hợp là có nhiều lệnh với thao tác tương đối phức tạp."
   ],
   "check": "x86 có ADD nên không thiếu số học; có toán hạng nhớ nên không thiếu hỗ trợ bộ nhớ, bác bỏ hai mô tả không hỗ trợ bộ nhớ và không có số học.",
   "pitfall": "CISC không bắt buộc mọi lệnh đều phức tạp hoặc chậm hơn lệnh RISC."
  }
 },
 {
  "id": "isa17",
  "c": 10,
  "p": 4,
  "t": "ISA khác vi kiến trúc thế nào?",
  "o": [
   "ISA quy định hành vi thấy được, vi kiến trúc hiện thực hành vi ấy",
   "Luôn giống hệt",
   "ISA là một mạch vật lý",
   "Vi kiến trúc chỉ định nghĩa ngôn ngữ lập trình"
  ],
  "a": 0,
  "e": "Có thể thay tổ chức pipeline mà vẫn giữ nghĩa lệnh.",
  "ex": "Hai đầu bếp dùng cùng thực đơn nhưng chia việc khác nhau.",
  "d": [
   "Có thể thay tổ chức pipeline mà vẫn giữ nghĩa lệnh.",
   "Thay cache không nhất thiết đổi ISA.",
   "ISA là đặc tả chứ không phải cổng logic.",
   "Vi kiến trúc thiết kế các khối phần cứng.",
   "Đề đủ dữ kiện để chọn «ISA quy định hành vi thấy được, vi kiến trúc hiện thực hành vi ấy». Có thể thay tổ chức pipeline mà vẫn giữ nghĩa lệnh."
  ],
  "ref": "[Computer organization] Chapter 10 - ISA.docx · Câu 17",
  "lesson": "mips-isa",
  "study": {
   "prerequisites": [
    "ISA đặc tả hành vi của lệnh và trạng thái mà phần mềm nhìn thấy.",
    "Vi kiến trúc là tổ chức phần cứng thực hiện hành vi ấy, như pipeline và cache."
   ],
   "steps": [
    "Phần mềm cần biết add cho tổng nào và ghi vào đâu: đó là ISA.",
    "Số tầng pipeline và cách triển khai mạch cộng là lựa chọn hiện thực: đó là vi kiến trúc.",
    "ISA quy định hành vi thấy được, vi kiến trúc hiện thực hành vi ấy."
   ],
   "check": "Thay số tầng pipeline mà vẫn giữ kết quả và nghĩa lệnh chứng tỏ hai khái niệm không đồng nhất.",
   "pitfall": "Không xem ISA là một mạch vật lý; cùng đặc tả có thể có nhiều cách dựng mạch."
  }
 },
 {
  "id": "isa18",
  "c": 10,
  "p": 2,
  "t": "Đâu thường nằm ngoài đặc tả ISA?",
  "o": [
   "Tập lệnh",
   "Thanh ghi kiến trúc",
   "Chế độ định địa chỉ",
   "Thiết kế quạt CPU"
  ],
  "a": 3,
  "e": "Quạt là giải pháp tản nhiệt của sản phẩm.",
  "ex": "Đổi tản nhiệt không cần biên dịch lại chương trình.",
  "d": [
   "Lệnh là nội dung chính của ISA.",
   "Phần mềm cần biết tên và nghĩa thanh ghi.",
   "Trình dịch cần biết cách tìm toán hạng.",
   "Quạt là giải pháp tản nhiệt của sản phẩm.",
   "Đề đủ dữ kiện để chọn «Thiết kế quạt CPU». Quạt là giải pháp tản nhiệt của sản phẩm."
  ],
  "ref": "[Computer organization] Chapter 10 - ISA.docx · Câu 18",
  "lesson": "mips-isa",
  "study": {
   "prerequisites": [
    "ISA chứa tập lệnh, thanh ghi kiến trúc và chế độ định địa chỉ mà chương trình sử dụng.",
    "Quạt CPU là bộ phận tản nhiệt của sản phẩm, giúp đưa nhiệt ra môi trường."
   ],
   "steps": [
    "Tập lệnh quy định thao tác; thanh ghi kiến trúc quy định trạng thái; chế độ địa chỉ quy định tìm toán hạng.",
    "Cả ba điều trên đều cần để viết và chạy mã máy theo ISA.",
    "Thiết kế quạt CPU là mục nằm ngoài đặc tả ISA."
   ],
   "check": "Thay quạt phù hợp không đòi đổi các bit opcode của chương trình hoặc biên dịch lại vì ISA.",
   "pitfall": "Thanh ghi kiến trúc khác các chi tiết phần cứng ẩn; các thanh ghi mà chương trình gọi tên thuộc ISA."
  }
 },
 {
  "id": "isa19",
  "c": 10,
  "p": 3,
  "t": "Vì sao chip khác nhau có thể cùng ISA?",
  "o": [
   "Có nhiều cách phần cứng thực hiện cùng giao diện",
   "Mọi chip phải có mạch giống nhau",
   "ISA chỉ mô tả kích thước chip",
   "Hệ điều hành bố trí transistor"
  ],
  "a": 0,
  "e": "Kết quả quan sát được theo đặc tả phải tương thích.",
  "ex": "Một chip có cache lớn hơn vẫn tính 2+3 ra 5.",
  "d": [
   "Kết quả quan sát được theo đặc tả phải tương thích.",
   "Có thể khác số tầng pipeline.",
   "Kích thước thuộc thiết kế vật lý.",
   "Bố trí transistor diễn ra khi thiết kế chip.",
   "Đề đủ dữ kiện để chọn «Có nhiều cách phần cứng thực hiện cùng giao diện». Kết quả quan sát được theo đặc tả phải tương thích."
  ],
  "ref": "[Computer organization] Chapter 10 - ISA.docx · Câu 19",
  "lesson": "mips-isa",
  "study": {
   "prerequisites": [
    "Một ISA là đặc tả giao diện lệnh, không phải một bản bố trí transistor duy nhất.",
    "Tương thích ISA yêu cầu hành vi của các lệnh được hỗ trợ khớp đặc tả dù cách xử lý bên trong có thể khác."
   ],
   "steps": [
    "Hai chip có thể chọn cache, pipeline hoặc mạch tính khác nhau.",
    "Nếu cả hai vẫn giải mã cùng quy tắc và tạo đúng hành vi lệnh, chúng có thể cùng ISA.",
    "Lý do là có nhiều cách phần cứng thực hiện cùng giao diện."
   ],
   "check": "Một chip cache lớn hơn chip khác vẫn có thể thực hiện cùng lệnh add 2+3 thành 5; khác cache không buộc đổi ISA.",
   "pitfall": "Cùng họ ISA không bảo đảm mọi phần mở rộng đều giống nhau; chỉ kết luận tương thích phần đặc tả cùng hỗ trợ."
  }
 },
 {
  "id": "isa20",
  "c": 10,
  "p": 3,
  "t": "Vai trò bao quát nhất của ISA là gì?",
  "o": [
   "Giao diện lệnh giữa phần mềm và CPU",
   "Thiết kế từng transistor",
   "Quy định hệ điều hành duy nhất",
   "Quy định màn hình và phím"
  ],
  "a": 0,
  "e": "Phần mềm phát mã máy theo quy ước mà CPU hiểu.",
  "ex": "Trình biên dịch nhắm MIPS sẽ sinh mã phù hợp MIPS.",
  "d": [
   "Phần mềm phát mã máy theo quy ước mà CPU hiểu.",
   "Transistor thuộc mức vật lý.",
   "Một ISA có thể chạy nhiều hệ điều hành.",
   "Ngoại vi có thể thay đổi độc lập.",
   "Đề đủ dữ kiện để chọn «Giao diện lệnh giữa phần mềm và CPU». Phần mềm phát mã máy theo quy ước mà CPU hiểu."
  ],
  "ref": "[Computer organization] Chapter 10 - ISA.docx · Câu 20",
  "lesson": "mips-isa",
  "study": {
   "prerequisites": [
    "Trình biên dịch sinh mã máy theo ISA đích.",
    "CPU dùng quy tắc ISA để đọc mã ấy và thực hiện các thao tác đã quy định."
   ],
   "steps": [
    "Phía phần mềm cần cách biểu diễn lệnh bằng bit.",
    "Phía CPU cần hiểu đúng các bit và hành vi mà phần mềm yêu cầu.",
    "Vai trò chung nối hai phía là giao diện lệnh giữa phần mềm và CPU."
   ],
   "check": "Một trình biên dịch nhắm MIPS tạo mã MIPS mà CPU MIPS phù hợp có thể hiểu, dù sản phẩm dùng màn hình hoặc hệ điều hành khác.",
   "pitfall": "ISA không quy định từng transistor hoặc chỉ cho phép một hệ điều hành duy nhất."
  }
 },
 {
  "id": "ctrl1",
  "c": 11,
  "p": 4,
  "t": "Vai trò chính của CU là gì?",
  "o": [
   "Làm phép số học",
   "Phát tín hiệu điều phối CPU",
   "Giữ tệp vĩnh viễn",
   "Hiển thị kết quả"
  ],
  "a": 1,
  "e": "CU giải mã lệnh rồi bật đúng các đường điều khiển.",
  "ex": "Với sw, CU cho ghi bộ nhớ và chặn ghi thanh ghi.",
  "d": [
   "ALU tính toán.",
   "CU giải mã lệnh rồi bật đúng các đường điều khiển.",
   "Ổ đĩa giữ tệp.",
   "Màn hình hiển thị.",
   "Đề đủ dữ kiện để chọn «Phát tín hiệu điều phối CPU». CU giải mã lệnh rồi bật đúng các đường điều khiển."
  ],
  "ref": "[Computer organization] Chapter 11 - Control unit.docx · Câu 1",
  "lesson": "pipeline-control-signals",
  "study": {
   "prerequisites": [
    "CPU là bộ xử lý thực hiện các lệnh của chương trình.",
    "Tín hiệu điều khiển là các bit chọn đường dữ liệu hoặc cho phép một khối thay đổi giá trị."
   ],
   "steps": [
    "Tách việc tính toán của ALU khỏi việc ra lệnh cho các khối hoạt động.",
    "Với sw, CU bật MemWrite để cất dữ liệu và tắt RegWrite để không sửa thanh ghi.",
    "Vì CU quyết định các tín hiệu phối hợp này, chọn Phát tín hiệu điều phối CPU."
   ],
   "check": "Nếu chỉ có ALU tính đúng địa chỉ nhưng MemWrite=0, sw vẫn không lưu được dữ liệu; cần CU điều phối thêm.",
   "pitfall": "CU chọn phép tính nhưng ALU mới trực tiếp cộng hoặc trừ các toán hạng."
  }
 },
 {
  "id": "ctrl2",
  "c": 11,
  "p": 3,
  "t": "Khối nào diễn giải lệnh để phát tín hiệu điều khiển?",
  "o": [
   "ALU",
   "Register File",
   "Control Unit",
   "Data Memory"
  ],
  "a": 2,
  "e": "CU đọc mã thao tác để quyết định việc cần làm.",
  "ex": "lw và sw dùng cùng bộ cộng địa chỉ nhưng tín hiệu ghi khác nhau.",
  "d": [
   "ALU nhận yêu cầu tính.",
   "Register File đưa toán hạng.",
   "CU đọc mã thao tác để quyết định việc cần làm.",
   "Data Memory lưu dữ liệu.",
   "Đề đủ dữ kiện để chọn «Control Unit». CU đọc mã thao tác để quyết định việc cần làm."
  ],
  "ref": "[Computer organization] Chapter 11 - Control unit.docx · Câu 2",
  "lesson": "pipeline-control-signals",
  "study": {
   "prerequisites": [
    "Lệnh máy là chuỗi bit mô tả một công việc CPU phải làm.",
    "Giải mã là nhận ra ý nghĩa của các bit lệnh để chọn hoạt động phần cứng."
   ],
   "steps": [
    "Lw yêu cầu đọc nhớ rồi ghi thanh ghi, còn sw yêu cầu ghi nhớ.",
    "Hai lệnh đều dùng ALU cộng địa chỉ nên riêng ALU không quyết định được chiều đọc hay ghi.",
    "Khối giải mã để phát các tín hiệu khác nhau đó là Control Unit."
   ],
   "check": "Register File và Data Memory nhận tín hiệu cho phép; chúng không tự giải mã cả lệnh để quyết định các khối khác.",
   "pitfall": "Đừng chọn bộ nhớ chỉ vì mã lệnh được lấy từ bộ nhớ: nơi chứa lệnh khác nơi hiểu lệnh."
  }
 },
 {
  "id": "ctrl3",
  "c": 11,
  "p": 4,
  "t": "CU chính nhìn trường nào trước để phân loại lệnh MIPS?",
  "o": [
   "Opcode",
   "Độ phân giải",
   "Dung lượng RAM",
   "Dung lượng ổ"
  ],
  "a": 0,
  "e": "Opcode là sáu bit cao giúp phân nhóm thao tác.",
  "ex": "Opcode 000000 của nhóm R cơ bản còn cần xem funct.",
  "d": [
   "Opcode là sáu bit cao giúp phân nhóm thao tác.",
   "Hiển thị không mô tả lệnh.",
   "RAM lớn hơn vẫn giải mã như cũ.",
   "Ổ chứa tệp chứ không định nghĩa thao tác.",
   "Đề đủ dữ kiện để chọn «Opcode». Opcode là sáu bit cao giúp phân nhóm thao tác."
  ],
  "ref": "[Computer organization] Chapter 11 - Control unit.docx · Câu 3",
  "lesson": "pipeline-control-design",
  "study": {
   "prerequisites": [
    "Trường của lệnh là một nhóm bit có nhiệm vụ riêng trong mã lệnh.",
    "Opcode là trường nhận diện thao tác hoặc nhóm thao tác; funct phân biệt một số phép trong nhóm R."
   ],
   "steps": [
    "CU chính cần biết lệnh thuộc nhóm đọc nhớ, ghi nhớ, nhánh hay tính toán.",
    "Ở MIPS cơ bản, nó đọc opcode để phân nhóm trước; opcode 000000 cho biết nhóm R.",
    "Sau khi biết nhóm R, khối điều khiển ALU có thể xem funct; vì đề hỏi trường đầu tiên, chọn Opcode."
   ],
   "check": "Lw có opcode 100011 còn sw có opcode 101011; ngay trường opcode đã giúp chọn tín hiệu đọc/ghi khác nhau.",
   "pitfall": "Funct không phải trường phân loại đầu tiên cho mọi lệnh; lw không dùng funct như lệnh R."
  }
 },
 {
  "id": "ctrl4",
  "c": 11,
  "p": 3,
  "t": "Opcode là gì?",
  "o": [
   "Mã chỉ thao tác hoặc nhóm thao tác",
   "Chỉ một địa chỉ nhớ",
   "Xung clock",
   "Giá trị trong thanh ghi"
  ],
  "a": 0,
  "e": "Operation code giúp xác định cách hiểu các bit còn lại.",
  "ex": "100011 mã hóa lw trong MIPS32.",
  "d": [
   "Operation code giúp xác định cách hiểu các bit còn lại.",
   "Địa chỉ hiệu dụng của lw phải tính riêng.",
   "Clock điều phối thời điểm.",
   "Giá trị toán hạng được đọc riêng.",
   "Đề đủ dữ kiện để chọn «Mã chỉ thao tác hoặc nhóm thao tác». Operation code giúp xác định cách hiểu các bit còn lại."
  ],
  "ref": "[Computer organization] Chapter 11 - Control unit.docx · Câu 4",
  "lesson": "pipeline-control-design",
  "study": {
   "prerequisites": [
    "Bit là chữ số nhị phân chỉ nhận 0 hoặc 1.",
    "Mã thao tác là một mẫu bit quy ước để CPU biết loại công việc của lệnh."
   ],
   "steps": [
    "Đọc opcode như phần mô tả công việc, không phải giá trị được đem tính.",
    "Ví dụ 100011 ở MIPS32 cơ bản nhận diện lw, tức nạp một word từ nhớ.",
    "Với nhóm R, opcode chỉ nhận diện nhóm rồi mới dùng funct, nên chọn Mã chỉ thao tác hoặc nhóm thao tác."
   ],
   "check": "Thay thanh ghi đích trong một lệnh lw vẫn giữ opcode 100011; opcode không phải nội dung hay số hiệu thanh ghi.",
   "pitfall": "Không khẳng định riêng opcode luôn xác định duy nhất phép ALU; nhóm R còn cần funct."
  }
 },
 {
  "id": "ctrl5",
  "c": 11,
  "p": 4,
  "t": "Tín hiệu điều khiển điển hình do CU tạo là gì?",
  "o": [
   "RegWrite",
   "PixelColor",
   "ScreenSize",
   "KeyboardInput"
  ],
  "a": 0,
  "e": "RegWrite quyết định có ghi Register File hay không.",
  "ex": "add bật tín hiệu để giữ tổng.",
  "d": [
   "RegWrite quyết định có ghi Register File hay không.",
   "Màu điểm ảnh thuộc hiển thị.",
   "Kích thước màn hình là thuộc tính thiết bị.",
   "Phím là dữ liệu vào.",
   "Đề đủ dữ kiện để chọn «RegWrite». RegWrite quyết định có ghi Register File hay không."
  ],
  "ref": "[Computer organization] Chapter 11 - Control unit.docx · Câu 5",
  "lesson": "pipeline-control-signals",
  "study": {
   "prerequisites": [
    "Thanh ghi là ô nhớ nhỏ trong CPU giữ toán hạng hoặc kết quả.",
    "RegWrite là bit cho phép cổng ghi của tập thanh ghi cập nhật một đích hợp lệ."
   ],
   "steps": [
    "Xét add: ALU tạo tổng nhưng tổng chỉ được giữ nếu cho phép ghi thanh ghi.",
    "CU phát RegWrite=1 cho công việc này.",
    "Trong bốn tên đã cho, chọn RegWrite; các tên về màu, màn hình hay phím không phải tín hiệu điều khiển datapath MIPS cơ bản."
   ],
   "check": "Sw vẫn dùng ALU nhưng đặt RegWrite=0, cho thấy đây là quyết định điều khiển tùy lệnh.",
   "pitfall": "RegWrite là một bit cho phép, không phải chính tổng nhiều bit được ghi."
  }
 },
 {
  "id": "ctrl6",
  "c": 11,
  "p": 4,
  "t": "RegWrite quyết định điều gì?",
  "o": [
   "Có ghi thanh ghi không",
   "Có đọc bộ nhớ không",
   "ALU có trừ không",
   "Có reset PC không"
  ],
  "a": 0,
  "e": "Tín hiệu cho phép cổng ghi Register File cập nhật tại cạnh xung.",
  "ex": "Tắt RegWrite khi add thì tổng không được giữ.",
  "d": [
   "Tín hiệu cho phép cổng ghi Register File cập nhật tại cạnh xung.",
   "MemRead lo đọc nhớ.",
   "ALUControl chọn trừ.",
   "PC có đường cập nhật riêng.",
   "Đề đủ dữ kiện để chọn «Có ghi thanh ghi không». Tín hiệu cho phép cổng ghi Register File cập nhật tại cạnh xung."
  ],
  "ref": "[Computer organization] Chapter 11 - Control unit.docx · Câu 6",
  "lesson": "pipeline-control-signals",
  "study": {
   "prerequisites": [
    "Cổng ghi gồm nơi nhận dữ liệu, nơi nhận số hiệu đích và tín hiệu cho phép ghi.",
    "RegWrite=1 cho phép ghi, còn RegWrite=0 giữ nguyên các thanh ghi đa dụng."
   ],
   "steps": [
    "Theo đường add, tổng từ ALU đi tới cổng dữ liệu ghi của Register File.",
    "Nếu RegWrite=0 thì có tổng trên dây nhưng đích không được cập nhật.",
    "Vậy RegWrite quyết định Có ghi thanh ghi không."
   ],
   "check": "Lw và add đều cần RegWrite=1 dù một lệnh đọc nhớ còn lệnh kia tính tổng; tín hiệu này không chọn đọc RAM hay phép ALU.",
   "pitfall": "Bật RegWrite chưa chọn nguồn dữ liệu hay số hiệu đích; các MUX và đường chọn đích làm phần đó."
  }
 },
 {
  "id": "ctrl7",
  "c": 11,
  "p": 4,
  "t": "MemRead điều khiển gì ở bộ nhớ dữ liệu?",
  "o": [
   "Đọc dữ liệu",
   "Ghi thanh ghi",
   "Tính ALU",
   "Cập nhật thanh ghi lệnh"
  ],
  "a": 0,
  "e": "Tín hiệu yêu cầu đọc ở địa chỉ ALU cung cấp.",
  "ex": "lw cần đọc trước khi ghi lại thanh ghi.",
  "d": [
   "Tín hiệu yêu cầu đọc ở địa chỉ ALU cung cấp.",
   "RegWrite bật cổng ghi.",
   "ALUControl chọn phép.",
   "Lấy lệnh dùng đường bộ nhớ lệnh.",
   "Đề đủ dữ kiện để chọn «Đọc dữ liệu». Tín hiệu yêu cầu đọc ở địa chỉ ALU cung cấp."
  ],
  "ref": "[Computer organization] Chapter 11 - Control unit.docx · Câu 7",
  "lesson": "pipeline-control-signals",
  "study": {
   "prerequisites": [
    "Bộ nhớ dữ liệu chứa các giá trị chương trình đọc hoặc ghi bằng địa chỉ.",
    "MemRead là tín hiệu cho phép đọc bộ nhớ dữ liệu trong sơ đồ học ở đây."
   ],
   "steps": [
    "Với lw, ALU trước hết tính địa chỉ cần đọc.",
    "MemRead cho phép bộ nhớ xuất nội dung tại địa chỉ đó; RegWrite mới cho phép lưu nội dung vào thanh ghi.",
    "Đề hỏi riêng MemRead nên chọn Đọc dữ liệu."
   ],
   "check": "Sw cần ghi thay vì đọc, nên dùng MemWrite; đổi MemRead thành RegWrite sẽ điều khiển nhầm khối.",
   "pitfall": "MemRead trong câu là của Data Memory, không phải tín hiệu lấy lệnh ở Instruction Memory."
  }
 },
 {
  "id": "ctrl8",
  "c": 11,
  "p": 4,
  "t": "MemWrite điều khiển gì?",
  "o": [
   "Đọc lệnh",
   "Ghi bộ nhớ dữ liệu",
   "Ghi thanh ghi",
   "Tăng PC"
  ],
  "a": 1,
  "e": "Khi bật, dữ liệu ghi được đưa vào ô nhớ đã chọn.",
  "ex": "Bật nhầm trong lw có thể làm hỏng giá trị cần đọc.",
  "d": [
   "Đọc lệnh thuộc IF.",
   "Khi bật, dữ liệu ghi được đưa vào ô nhớ đã chọn.",
   "RegWrite mới ghi thanh ghi.",
   "Bộ cộng PC+4 đi đường khác.",
   "Đề đủ dữ kiện để chọn «Ghi bộ nhớ dữ liệu». Khi bật, dữ liệu ghi được đưa vào ô nhớ đã chọn."
  ],
  "ref": "[Computer organization] Chapter 11 - Control unit.docx · Câu 8",
  "lesson": "pipeline-control-signals",
  "study": {
   "prerequisites": [
    "Ghi bộ nhớ là thay nội dung tại một địa chỉ bằng dữ liệu mới.",
    "MemWrite là bit cho phép cổng ghi của bộ nhớ dữ liệu hoạt động."
   ],
   "steps": [
    "Sw đưa địa chỉ ALU tính vào Address và nội dung thanh ghi nguồn vào WriteData.",
    "CU bật MemWrite để bộ nhớ nhận dữ liệu này tại thời điểm ghi.",
    "Chọn Ghi bộ nhớ dữ liệu, không chọn ghi thanh ghi hay tăng PC."
   ],
   "check": "Với lw phải giữ MemWrite=0 để nội dung được đọc không bị một thao tác ghi ngoài ý muốn thay thế.",
   "pitfall": "Tín hiệu có chữ Write chưa đủ phân biệt khối: MemWrite ghi nhớ, RegWrite ghi tập thanh ghi."
  }
 },
 {
  "id": "ctrl9",
  "c": 11,
  "p": 4,
  "t": "ALUSrc điều khiển gì?",
  "o": [
   "Chọn nguồn đầu vào thứ hai của ALU",
   "Chọn thanh ghi đích",
   "Cho phép ghi nhớ",
   "Reset CPU"
  ],
  "a": 0,
  "e": "MUX chọn giữa giá trị từ thanh ghi và hằng đã mở rộng.",
  "ex": "add dùng thanh ghi, lw cần độ lệch.",
  "d": [
   "MUX chọn giữa giá trị từ thanh ghi và hằng đã mở rộng.",
   "RegDst chọn đích.",
   "MemWrite bật ghi nhớ.",
   "Reset khởi tạo trạng thái.",
   "Đề đủ dữ kiện để chọn «Chọn nguồn đầu vào thứ hai của ALU». MUX chọn giữa giá trị từ thanh ghi và hằng đã mở rộng."
  ],
  "ref": "[Computer organization] Chapter 11 - Control unit.docx · Câu 9",
  "lesson": "pipeline-control-signals",
  "study": {
   "prerequisites": [
    "ALU nhận hai toán hạng đầu vào để thực hiện phép tính.",
    "MUX là mạch chọn một trong nhiều giá trị đầu vào đưa ra đầu ra."
   ],
   "steps": [
    "Add cần toán hạng ALU thứ hai là nội dung thanh ghi rt.",
    "Lw cần toán hạng thứ hai là offset đã mở rộng dấu để cộng địa chỉ.",
    "ALUSrc điều khiển MUX đổi giữa hai nguồn này, nên chọn Chọn nguồn đầu vào thứ hai của ALU."
   ],
   "check": "Giữ cùng phép cộng mà thay nguồn thứ hai từ thanh ghi sang offset đã biến đường tính tổng thành đường tính địa chỉ; phép ALU và nguồn ALU là hai lựa chọn riêng.",
   "pitfall": "RegDst chọn số hiệu đích ghi, không chọn giá trị đi vào ALU."
  }
 },
 {
  "id": "ctrl10",
  "c": 11,
  "p": 4,
  "t": "Theo sơ đồ MIPS đơn chu kỳ của môn, với lw thì ALUSrc = 1 chọn gì?",
  "o": [
   "Giá trị thanh ghi thứ hai",
   "Độ lệch đã mở rộng dấu",
   "PC",
   "Dữ liệu RAM trả về"
  ],
  "a": 1,
  "e": "ALU cộng thanh ghi cơ sở với độ lệch có dấu.",
  "ex": "−4($sp) cần giữ −4 khi mở rộng lên 32 bit.",
  "d": [
   "Đó là nhánh MUX dành cho add.",
   "ALU cộng thanh ghi cơ sở với độ lệch có dấu.",
   "PC chỉ đến lệnh.",
   "Dữ liệu RAM chưa có trước khi tính địa chỉ.",
   "Đề đủ dữ kiện để chọn «Độ lệch đã mở rộng dấu». ALU cộng thanh ghi cơ sở với độ lệch có dấu."
  ],
  "ref": "[Computer organization] Chapter 11 - Control unit.docx · Câu 10",
  "lesson": "pipeline-instruction-paths",
  "study": {
   "prerequisites": [
    "Offset là độ lệch cộng với địa chỉ cơ sở để tìm địa chỉ dữ liệu.",
    "Mở rộng dấu sao chép bit dấu vào các bit cao mới để giữ nguyên số có dấu."
   ],
   "steps": [
    "Với lw dùng −4($sp), toán hạng đầu của ALU là nội dung $sp.",
    "Offset −4 được mở rộng từ 16 lên 32 bit mà vẫn bằng −4, rồi đưa vào ngõ số 1 của MUX ALUSrc.",
    "Theo quy ước đề, ALUSrc=1 chọn ngõ này; chọn Độ lệch đã mở rộng dấu."
   ],
   "check": "Nếu $sp=100 thì địa chỉ phải là 96. Dùng zero extension cho mẫu 16 bit của −4 lại cho offset 65532 và địa chỉ sai 65632.",
   "pitfall": "Dữ liệu RAM chỉ có sau khi tính địa chỉ và đọc nhớ, nên không thể là offset dùng để tính chính địa chỉ đó."
  }
 },
 {
  "id": "ctrl11",
  "c": 11,
  "p": 4,
  "t": "MemToReg điều khiển gì?",
  "o": [
   "Chọn giá trị ghi trả thanh ghi",
   "Chọn phép ALU",
   "Bật ghi bộ nhớ",
   "Chọn PC kế"
  ],
  "a": 0,
  "e": "MUX ghi trả chọn dữ liệu đọc hay kết quả ALU.",
  "ex": "Chọn nhầm ALU cho lw sẽ ghi địa chỉ thay vì nội dung.",
  "d": [
   "MUX ghi trả chọn dữ liệu đọc hay kết quả ALU.",
   "ALUControl chọn phép.",
   "MemWrite cho ghi nhớ.",
   "Chọn PC dùng MUX khác.",
   "Đề đủ dữ kiện để chọn «Chọn giá trị ghi trả thanh ghi». MUX ghi trả chọn dữ liệu đọc hay kết quả ALU."
  ],
  "ref": "[Computer organization] Chapter 11 - Control unit.docx · Câu 11",
  "lesson": "pipeline-control-signals",
  "study": {
   "prerequisites": [
    "Ghi trả là đưa kết quả cuối của lệnh về thanh ghi đích.",
    "MemToReg chọn giữa dữ liệu đọc từ nhớ và kết quả ALU trong datapath cơ bản."
   ],
   "steps": [
    "Add cần ghi tổng của ALU, trong khi lw cần ghi nội dung bộ nhớ.",
    "Cổng dữ liệu ghi của Register File vì thế nhận đầu ra một MUX có hai nguồn đó.",
    "MemToReg điều khiển MUX này, nên chọn Chọn giá trị ghi trả thanh ghi."
   ],
   "check": "Giả sử ALU tính địa chỉ 100 và M[100]=7: lw phải ghi 7, không phải 100. Chọn nguồn ghi trả quyết định đúng khác biệt này.",
   "pitfall": "MemToReg không tự cho phép ghi: vẫn cần RegWrite=1."
  }
 },
 {
  "id": "ctrl12",
  "c": 11,
  "p": 4,
  "t": "Cặp tín hiệu nào phù hợp với lw?",
  "o": [
   "MemRead=1, RegWrite=1",
   "MemWrite=1, RegWrite=0",
   "MemRead=0, RegWrite=0",
   "MemWrite=1, RegWrite=1"
  ],
  "a": 0,
  "e": "lw vừa đọc dữ liệu vừa cần giữ kết quả vào thanh ghi.",
  "ex": "Đọc điểm từ RAM rồi đặt vào $t0.",
  "d": [
   "lw vừa đọc dữ liệu vừa cần giữ kết quả vào thanh ghi.",
   "Đây là chiều sw.",
   "Không đọc và không giữ được kết quả.",
   "Ghi nhớ có thể phá dữ liệu cần nạp.",
   "Đề đủ dữ kiện để chọn «MemRead=1, RegWrite=1». lw vừa đọc dữ liệu vừa cần giữ kết quả vào thanh ghi."
  ],
  "ref": "[Computer organization] Chapter 11 - Control unit.docx · Câu 12",
  "lesson": "pipeline-instruction-paths",
  "study": {
   "prerequisites": [
    "Lw là nạp một word từ bộ nhớ vào thanh ghi rt.",
    "MemRead cho phép đọc nhớ, còn RegWrite cho phép cập nhật thanh ghi."
   ],
   "steps": [
    "Từ nghĩa của lw, xác định cần đọc bộ nhớ nên MemRead=1.",
    "Word vừa đọc phải trở thành nội dung thanh ghi rt nên RegWrite=1.",
    "Lw không cất dữ liệu vào RAM, nên các phương án bật MemWrite không phù hợp; chọn MemRead=1, RegWrite=1."
   ],
   "check": "Tắt một trong hai tín hiệu sẽ hoặc không có dữ liệu đọc, hoặc có dữ liệu nhưng không giữ được vào rt.",
   "pitfall": "Cặp trong đáp án là hai tín hiệu cần thiết, chưa phải toàn bộ bảng điều khiển lw; còn phải chọn offset và nguồn ghi trả từ nhớ."
  }
 },
 {
  "id": "ctrl13",
  "c": 11,
  "p": 4,
  "t": "sw bắt buộc bật tín hiệu nào?",
  "o": [
   "RegWrite",
   "MemWrite",
   "MemToReg",
   "RegDst"
  ],
  "a": 1,
  "e": "sw cần cổng ghi của Data Memory.",
  "ex": "Cất $ra lên stack trước khi gọi hàm khác.",
  "d": [
   "Ghi thanh ghi sẽ gây tác dụng phụ.",
   "sw cần cổng ghi của Data Memory.",
   "Không ghi trả nên nguồn ghi trả tùy ý.",
   "Không chọn đích thanh ghi cho sw.",
   "Đề đủ dữ kiện để chọn «MemWrite». sw cần cổng ghi của Data Memory."
  ],
  "ref": "[Computer organization] Chapter 11 - Control unit.docx · Câu 13",
  "lesson": "pipeline-instruction-paths",
  "study": {
   "prerequisites": [
    "Sw là cất nội dung một thanh ghi vào bộ nhớ dữ liệu.",
    "MemWrite=1 cho phép bộ nhớ nhận giá trị mới tại địa chỉ được cung cấp."
   ],
   "steps": [
    "Sw đọc thanh ghi cơ sở để tính địa chỉ và đọc rt để lấy dữ liệu cần cất.",
    "Dữ liệu phải làm thay đổi RAM nên bắt buộc bật MemWrite.",
    "Sw không có đích thanh ghi để ghi trả; RegWrite tắt, còn MemToReg và RegDst không quyết định kết quả của sw."
   ],
   "check": "Với sw $ra,0($sp), sau lệnh M[$sp] phải bằng giá trị $ra trước lệnh; nếu MemWrite=0 thì ô nhớ giữ giá trị cũ.",
   "pitfall": "Đừng bật RegWrite chỉ vì sw đọc thanh ghi: đọc nguồn không phải ghi đích."
  }
 },
 {
  "id": "ctrl14",
  "c": 11,
  "p": 4,
  "t": "Với add kiểu R thông thường, tín hiệu nào bật?",
  "o": [
   "RegWrite",
   "MemWrite",
   "MemRead",
   "MemToReg chọn RAM"
  ],
  "a": 0,
  "e": "Tổng từ ALU phải được ghi vào rd.",
  "ex": "Nếu không bật thì $t0 vẫn là số cũ.",
  "d": [
   "Tổng từ ALU phải được ghi vào rd.",
   "Ghi RAM có thể làm hỏng bộ nhớ.",
   "Toán hạng lấy từ thanh ghi.",
   "Chọn RAM sẽ bỏ mất tổng ALU.",
   "Đề đủ dữ kiện để chọn «RegWrite». Tổng từ ALU phải được ghi vào rd."
  ],
  "ref": "[Computer organization] Chapter 11 - Control unit.docx · Câu 14",
  "lesson": "pipeline-instruction-paths",
  "study": {
   "prerequisites": [
    "Add kiểu R cộng hai thanh ghi nguồn rs, rt và ghi tổng vào rd nếu không có ngoại lệ.",
    "RegWrite cho phép ghi tập thanh ghi; MemRead và MemWrite điều khiển bộ nhớ dữ liệu."
   ],
   "steps": [
    "Hai nguồn của add được đọc từ Register File, không cần đọc RAM dữ liệu.",
    "ALU cộng hai nguồn và MUX ghi trả chọn chính tổng ALU.",
    "Để rd nhận tổng, phải bật RegWrite; chọn RegWrite trong các phương án."
   ],
   "check": "Nếu hai nguồn là 8 và 9, rd phải nhận 17 trong trường hợp không tràn; tắt RegWrite khiến rd giữ số cũ dù ALU đã ra 17.",
   "pitfall": "MemToReg chọn RAM sẽ ghi nhầm nguồn; add dùng kết quả ALU, không dùng dữ liệu nhớ."
  }
 },
 {
  "id": "ctrl15",
  "c": 11,
  "p": 4,
  "t": "Với beq, tín hiệu nào kết hợp Zero để chọn địa chỉ nhánh?",
  "o": [
   "Branch",
   "RegWrite",
   "MemWrite",
   "MemToReg"
  ],
  "a": 0,
  "e": "Mạch đơn giản dùng PCSrc = Branch AND Zero.",
  "ex": "Trừ hai số bằng nhau thì Zero=1, beq đi tới nhãn.",
  "d": [
   "Mạch đơn giản dùng PCSrc = Branch AND Zero.",
   "beq không lưu thanh ghi.",
   "beq không ghi RAM.",
   "Không cần chọn dữ liệu ghi trả.",
   "Đề đủ dữ kiện để chọn «Branch». Mạch đơn giản dùng PCSrc = Branch AND Zero."
  ],
  "ref": "[Computer organization] Chapter 11 - Control unit.docx · Câu 15",
  "lesson": "pipeline-control-signals",
  "study": {
   "prerequisites": [
    "Beq là rẽ nhánh khi hai giá trị thanh ghi bằng nhau.",
    "Zero là cờ bằng 1 khi kết quả ALU bằng 0; AND chỉ bằng 1 khi cả hai đầu vào bằng 1."
   ],
   "steps": [
    "ALU trừ hai nguồn của beq; hai số bằng nhau làm Zero=1.",
    "CU đặt Branch=1 để xác nhận đây là lệnh nhánh có điều kiện bằng nhau.",
    "Mạch dùng PCSrc=Branch AND Zero, nên tín hiệu cần ghép với Zero là Branch."
   ],
   "check": "Một add tình cờ cho kết quả 0 có Zero=1 nhưng Branch=0, nên PCSrc=0 và CPU không nhảy nhầm.",
   "pitfall": "Chỉ kiểm tra Zero chưa đủ: cần cả loại lệnh. Công thức này dành cho beq trong mạch đơn giản, không dùng nguyên xi cho bne."
  }
 },
 {
  "id": "ctrl16",
  "c": 11,
  "p": 3,
  "t": "CU nối cứng và CU vi chương trình khác ở đâu?",
  "o": [
   "Logic cố định so với vi lệnh lưu trong bộ nhớ điều khiển",
   "Nối cứng bỏ luôn clock",
   "Vi chương trình không tạo tín hiệu",
   "Hoàn toàn như nhau"
  ],
  "a": 0,
  "e": "Một bên tạo tín hiệu bằng mạch, bên kia đọc từ điều khiển theo trình tự.",
  "ex": "Giống công tắc đấu sẵn so với làm theo từng dòng hướng dẫn.",
  "d": [
   "Một bên tạo tín hiệu bằng mạch, bên kia đọc từ điều khiển theo trình tự.",
   "Mạch đồng bộ vẫn cần clock.",
   "Từ điều khiển chính là nguồn tín hiệu.",
   "Đường tạo tín hiệu khác nhau.",
   "Đề đủ dữ kiện để chọn «Logic cố định so với vi lệnh lưu trong bộ nhớ điều khiển». Một bên tạo tín hiệu bằng mạch, bên kia đọc từ điều khiển theo trình tự."
  ],
  "ref": "[Computer organization] Chapter 11 - Control unit.docx · Câu 16",
  "lesson": "pipeline-control-design",
  "study": {
   "prerequisites": [
    "CU nối cứng dùng mạch logic để tạo tín hiệu từ lệnh và trạng thái.",
    "CU vi chương trình đọc các vi lệnh trong bộ nhớ điều khiển để tạo một chuỗi bước nội bộ."
   ],
   "steps": [
    "Ở CU nối cứng, quan hệ giữa bit lệnh và tín hiệu được thực hiện bằng cổng logic hoặc mạch trạng thái.",
    "Ở CU vi chương trình, từ điều khiển được lấy từ bộ nhớ điều khiển theo trình tự vi lệnh.",
    "Vì khác ở cách tạo tín hiệu, chọn Logic cố định so với vi lệnh lưu trong bộ nhớ điều khiển."
   ],
   "check": "Cả hai kiểu đều có thể phát RegWrite và điều phối ALU; đổi cách tạo tín hiệu không xóa chức năng điều khiển CPU.",
   "pitfall": "Nối cứng không đồng nghĩa bỏ clock; mạch điều khiển nối cứng vẫn có thể làm việc trong CPU đồng bộ."
  }
 },
 {
  "id": "ctrl17",
  "c": 11,
  "p": 2,
  "t": "Kiểu CU nào thường cho đường điều khiển trực tiếp, nhanh với tập lệnh đơn giản?",
  "o": [
   "Vi chương trình",
   "Nối cứng",
   "Phần mềm ứng dụng",
   "Bộ điều khiển RAM"
  ],
  "a": 1,
  "e": "Logic nối cứng có thể tạo tín hiệu trực tiếp từ bit lệnh.",
  "ex": "Mạch tổ hợp nhận ra lw và bật MemRead.",
  "d": [
   "Vi chương trình có thể thêm bước đọc vi lệnh.",
   "Logic nối cứng có thể tạo tín hiệu trực tiếp từ bit lệnh.",
   "Ứng dụng chạy trên CPU.",
   "Bộ điều khiển RAM xử lý giao dịch nhớ.",
   "Đề đủ dữ kiện để chọn «Nối cứng». Logic nối cứng có thể tạo tín hiệu trực tiếp từ bit lệnh."
  ],
  "ref": "[Computer organization] Chapter 11 - Control unit.docx · Câu 17",
  "lesson": "pipeline-control-design",
  "study": {
   "prerequisites": [
    "Mạch tổ hợp tạo đầu ra dựa trên đầu vào hiện tại sau một độ trễ lan truyền.",
    "Bộ nhớ điều khiển chứa các từ điều khiển mà CU vi chương trình phải đọc."
   ],
   "steps": [
    "Tập lệnh đơn giản có thể được nhận diện bằng một mạng cổng logic tương đối gọn.",
    "CU nối cứng tạo trực tiếp các tín hiệu này thay vì cần thêm bước lấy vi lệnh từ bộ nhớ điều khiển.",
    "Với cách hỏi thường và đường trực tiếp, chọn Nối cứng."
   ],
   "check": "Ví dụ cổng giải mã opcode lw có thể đưa thẳng ra MemRead; ví dụ này đúng với cách nối cứng mô tả trong đáp án.",
   "pitfall": "Đây là xu hướng thiết kế, không phải bảo đảm mọi CU nối cứng luôn nhanh hơn mọi CU vi chương trình ở mọi công nghệ."
  }
 },
 {
  "id": "ctrl18",
  "c": 11,
  "p": 2,
  "t": "Vi lệnh trong CU vi chương trình là gì?",
  "o": [
   "Từ điều khiển mức thấp",
   "Lệnh ứng dụng trong RAM",
   "Một thanh ghi CPU",
   "Chỉ một phép ALU"
  ],
  "a": 0,
  "e": "Vi lệnh mô tả tín hiệu cho một bước bên trong.",
  "ex": "Một bước có thể chọn nguồn và cho phép ghi cùng lúc.",
  "d": [
   "Vi lệnh mô tả tín hiệu cho một bước bên trong.",
   "Lệnh ISA có thể cần nhiều vi lệnh.",
   "Thanh ghi chứa bit, không phải chỉ dẫn.",
   "Vi lệnh có thể điều khiển cả đường ghi.",
   "Đề đủ dữ kiện để chọn «Từ điều khiển mức thấp». Vi lệnh mô tả tín hiệu cho một bước bên trong."
  ],
  "ref": "[Computer organization] Chapter 11 - Control unit.docx · Câu 18",
  "lesson": "pipeline-control-design",
  "study": {
   "prerequisites": [
    "Vi lệnh là chỉ dẫn nội bộ của CU vi chương trình cho một bước điều khiển.",
    "Từ điều khiển là nhóm bit chỉ các lựa chọn và thao tác cho phép của phần cứng."
   ],
   "steps": [
    "Một bước nội bộ có thể cùng lúc chọn nguồn MUX, chọn phép ALU và bật cổng ghi.",
    "Vi lệnh chứa hoặc mã hóa các quyết định mức thấp cho bước đó, có thể kèm thông tin chọn bước tiếp theo.",
    "Vì vậy chọn Từ điều khiển mức thấp."
   ],
   "check": "Một lệnh ISA phức tạp có thể cần nhiều vi lệnh liên tiếp; vi lệnh không đồng nhất với một lệnh ứng dụng trong RAM.",
   "pitfall": "Không giới hạn vi lệnh vào một phép ALU: nó có thể điều khiển nhiều khối trong cùng bước."
  }
 },
 {
  "id": "ctrl19",
  "c": 11,
  "p": 3,
  "t": "Trình tự công việc của CU là gì?",
  "o": [
   "Giải mã → phát tín hiệu → phối hợp datapath",
   "Cất lệnh → hiển thị → tắt máy",
   "Tự tính mọi phép → cất tệp → dựng hình",
   "Đọc phím → giải mã ảnh → hiển thị"
  ],
  "a": 0,
  "e": "Ý nghĩa của lệnh quyết định mạch nào được dùng.",
  "ex": "Nhận ra sw rồi chọn offset và bật ghi RAM.",
  "d": [
   "Ý nghĩa của lệnh quyết định mạch nào được dùng.",
   "Đa số lệnh không cần hiển thị.",
   "ALU làm số học.",
   "Đây chỉ là một luồng vào ra cụ thể.",
   "Đề đủ dữ kiện để chọn «Giải mã → phát tín hiệu → phối hợp datapath». Ý nghĩa của lệnh quyết định mạch nào được dùng."
  ],
  "ref": "[Computer organization] Chapter 11 - Control unit.docx · Câu 19",
  "lesson": "pipeline-control-signals",
  "study": {
   "prerequisites": [
    "Giải mã là biến mẫu bit lệnh thành hiểu biết về công việc cần làm.",
    "Datapath là các khối xử lý dữ liệu cùng dây nối giữa chúng."
   ],
   "steps": [
    "CU nhận opcode để biết, chẳng hạn, lệnh đang xét là sw.",
    "Nó phát tín hiệu chọn offset cho ALU, chọn cộng địa chỉ, bật MemWrite và tắt RegWrite.",
    "Các tín hiệu này phối hợp datapath thực hiện sw; chọn Giải mã → phát tín hiệu → phối hợp datapath."
   ],
   "check": "Nếu đổi sw thành lw thì phép cộng địa chỉ có thể giữ nguyên nhưng các tín hiệu đọc/ghi phải đổi; giải mã phải quyết định phối hợp phù hợp.",
   "pitfall": "Các mũi tên mô tả quan hệ công việc của CU, không khẳng định luôn có ba chu kỳ riêng cho ba mục này."
  }
 },
 {
  "id": "ctrl20",
  "c": 11,
  "p": 3,
  "t": "Vì sao CPU cần đơn vị điều khiển?",
  "o": [
   "Để các khối phối hợp đúng theo lệnh",
   "Giữ tệp lâu dài",
   "Thay ALU",
   "Tăng diện tích chip"
  ],
  "a": 0,
  "e": "Các đường tín hiệu cần đúng cả chức năng và thời điểm.",
  "ex": "Tính ra tổng đúng nhưng ghi sai nơi thì chương trình vẫn sai.",
  "d": [
   "Các đường tín hiệu cần đúng cả chức năng và thời điểm.",
   "Tệp nằm trên ổ lưu trữ.",
   "CU ra lệnh cho ALU.",
   "Diện tích là chi phí phần cứng.",
   "Đề đủ dữ kiện để chọn «Để các khối phối hợp đúng theo lệnh». Các đường tín hiệu cần đúng cả chức năng và thời điểm."
  ],
  "ref": "[Computer organization] Chapter 11 - Control unit.docx · Câu 20",
  "lesson": "pipeline-control-signals",
  "study": {
   "prerequisites": [
    "CPU gồm nhiều khối có nhiệm vụ riêng như thanh ghi, ALU và bộ nhớ.",
    "Một lệnh đúng phải dùng đúng nguồn, đúng phép xử lý và đúng nơi nhận kết quả."
   ],
   "steps": [
    "ALU chỉ tạo được giá trị từ các đầu vào được cấp, không tự quyết định toàn bộ đường đi.",
    "CU chọn đường và tín hiệu ghi để giá trị tới đúng đích vào đúng thời điểm.",
    "Chọn Để các khối phối hợp đúng theo lệnh."
   ],
   "check": "Add tính 8+9=17 nhưng ghi nhầm RAM thay vì rd vẫn là thực hiện sai; kết quả số học đúng chưa đủ.",
   "pitfall": "CU không thay ALU: điều phối phép cộng khác với trực tiếp thực hiện phép cộng."
  }
 },
 {
  "id": "path1",
  "c": 11,
  "p": 3,
  "t": "Datapath cung cấp gì?",
  "o": [
   "Nơi cất tệp vĩnh viễn",
   "Khối phần cứng và đường truyền xử lý lệnh",
   "Kết nối mạng",
   "Điều khiển màn hình"
  ],
  "a": 1,
  "e": "Đường dữ liệu nối các thanh ghi, MUX, ALU và bộ nhớ.",
  "ex": "Theo dấu lw từ thanh ghi cơ sở đến ALU rồi RAM và về thanh ghi.",
  "d": [
   "Ổ đĩa giữ tệp.",
   "Đường dữ liệu nối các thanh ghi, MUX, ALU và bộ nhớ.",
   "Mạng cần giao tiếp ngoại vi.",
   "Hiển thị chỉ là một đầu ra.",
   "Đề đủ dữ kiện để chọn «Khối phần cứng và đường truyền xử lý lệnh». Đường dữ liệu nối các thanh ghi, MUX, ALU và bộ nhớ."
  ],
  "ref": "[Computer organization] Chapter 11 - Data path.docx · Câu 1",
  "lesson": "pipeline-cpu-blocks",
  "study": {
   "prerequisites": [
    "Datapath là phần phần cứng chứa và biến đổi dữ liệu khi thực hiện lệnh.",
    "Đường truyền là các dây mang giá trị giữa các khối, ví dụ từ thanh ghi tới ALU."
   ],
   "steps": [
    "Theo lw, giá trị cơ sở đi từ thanh ghi tới ALU để tạo địa chỉ.",
    "Địa chỉ tới bộ nhớ; dữ liệu đọc trở lại thanh ghi qua MUX ghi trả.",
    "Các khối và đường nối này chính là datapath, nên chọn Khối phần cứng và đường truyền xử lý lệnh."
   ],
   "check": "Nếu bỏ ALU hoặc dây từ ALU tới bộ nhớ, đường lw bị đứt dù CU vẫn phát đúng tín hiệu; datapath cung cấp nơi thực hiện công việc.",
   "pitfall": "Không hiểu chữ path thành kết nối mạng; ở đây nó là đường dữ liệu bên trong bộ xử lý."
  }
 },
 {
  "id": "path2",
  "c": 11,
  "p": 4,
  "t": "Khối nào giữ địa chỉ lệnh đang lấy ở IF?",
  "o": [
   "ALU",
   "Program Counter",
   "Register File đa dụng",
   "Data Memory"
  ],
  "a": 1,
  "e": "PC đưa địa chỉ vào bộ nhớ lệnh.",
  "ex": "PC=100 cho lấy lệnh tại byte 100.",
  "d": [
   "ALU tính toán.",
   "PC đưa địa chỉ vào bộ nhớ lệnh.",
   "PC không phải một trong 32 GPR MIPS.",
   "Data Memory nhận địa chỉ dữ liệu.",
   "Đề đủ dữ kiện để chọn «Program Counter». PC đưa địa chỉ vào bộ nhớ lệnh."
  ],
  "ref": "[Computer organization] Chapter 11 - Data path.docx · Câu 2",
  "lesson": "pipeline-cpu-blocks",
  "study": {
   "prerequisites": [
    "IF là bước lấy mã lệnh từ bộ nhớ lệnh.",
    "PC là thanh ghi chuyên biệt giữ địa chỉ lệnh đang được lấy."
   ],
   "steps": [
    "IF phải cung cấp một địa chỉ cho Instruction Memory.",
    "Nếu PC=100, địa chỉ 100 đi tới ngõ địa chỉ bộ nhớ để lấy lệnh tại đó.",
    "Khối giữ địa chỉ này là Program Counter, nên chọn Program Counter."
   ],
   "check": "ALU tạo kết quả tính toán còn Data Memory chứa dữ liệu; không khối nào trong hai khối đó đảm nhiệm giữ địa chỉ IF như PC.",
   "pitfall": "Trong pipeline, PC phục vụ lệnh ở IF; các lệnh đang ở EX hay WB là những lệnh khác, không cùng địa chỉ PC hiện tại."
  }
 },
 {
  "id": "path3",
  "c": 11,
  "p": 4,
  "t": "Trước lúc lấy lệnh, PC chứa gì?",
  "o": [
   "Kết quả ALU bất kỳ",
   "Địa chỉ lệnh sắp lấy",
   "Nội dung RAM dữ liệu",
   "Giá trị toán hạng"
  ],
  "a": 1,
  "e": "PC đánh dấu vị trí đọc trong dòng lệnh.",
  "ex": "Đọc ở 100 rồi đi tuần tự đến 104.",
  "d": [
   "Kết quả ALU thường về thanh ghi.",
   "PC đánh dấu vị trí đọc trong dòng lệnh.",
   "Nội dung vùng nhớ phải được đọc qua địa chỉ.",
   "Toán hạng thường nằm ở Register File.",
   "Đề đủ dữ kiện để chọn «Địa chỉ lệnh sắp lấy». PC đánh dấu vị trí đọc trong dòng lệnh."
  ],
  "ref": "[Computer organization] Chapter 11 - Data path.docx · Câu 3",
  "lesson": "pipeline-cpu-blocks",
  "study": {
   "prerequisites": [
    "Địa chỉ là số xác định vị trí cần đọc trong bộ nhớ.",
    "MIPS cơ bản có lệnh dài 4 byte, nên đi tuần tự từ một lệnh sang lệnh kế bằng cách cộng 4 vào địa chỉ."
   ],
   "steps": [
    "Trước thao tác lấy lệnh, CPU phải biết vị trí sẽ đọc.",
    "PC đang giữ vị trí đó, ví dụ 100; nội dung tại 100 mới là mã lệnh cần lấy.",
    "Vì thế chọn Địa chỉ lệnh sắp lấy; sau đó nếu đi tuần tự, PC kế là 104."
   ],
   "check": "Thay mã add ở địa chỉ 100 bằng sub không buộc PC trước IF đổi khỏi 100; PC giữ vị trí chứ không giữ bản thân mã lệnh.",
   "pitfall": "Cụm lệnh sắp lấy được xét tại thời điểm trước IF, không suy ra PC luôn chỉ một lệnh tương lai so với mọi tầng pipeline."
  }
 },
 {
  "id": "path4",
  "c": 11,
  "p": 3,
  "t": "ALU trong datapath có nhiệm vụ gì?",
  "o": [
   "Lưu lệnh",
   "Làm phép số học và logic",
   "Chỉ giải mã",
   "Lưu tệp"
  ],
  "a": 1,
  "e": "ALU biến đổi toán hạng theo mã điều khiển.",
  "ex": "Với beq có thể trừ để kiểm tra bằng nhau.",
  "d": [
   "Bộ nhớ lệnh lưu mã.",
   "ALU biến đổi toán hạng theo mã điều khiển.",
   "CU giải mã.",
   "Ổ đĩa giữ tệp.",
   "Đề đủ dữ kiện để chọn «Làm phép số học và logic». ALU biến đổi toán hạng theo mã điều khiển."
  ],
  "ref": "[Computer organization] Chapter 11 - Data path.docx · Câu 4",
  "lesson": "pipeline-cpu-blocks",
  "study": {
   "prerequisites": [
    "Toán hạng là giá trị được đưa vào một phép tính.",
    "ALU là khối làm số học như cộng/trừ và logic như AND/OR theo tín hiệu chọn phép."
   ],
   "steps": [
    "Với add, ALU nhận hai toán hạng và xuất tổng.",
    "Với beq trong sơ đồ cơ bản, ALU trừ hai nguồn để kiểm tra hiệu bằng 0.",
    "Hai công việc đều là phép số học hoặc logic, nên chọn Làm phép số học và logic."
   ],
   "check": "Cặp nguồn 7,7 có thể cho tổng 14 hoặc hiệu 0 tùy tín hiệu ALUControl; đó là biến đổi giá trị chứ không phải lưu mã lệnh.",
   "pitfall": "ALU không tự giữ tệp hoặc giải mã toàn bộ lệnh; đầu ra của nó cần khối khác chốt nếu muốn giữ lại."
  }
 },
 {
  "id": "path5",
  "c": 11,
  "p": 3,
  "t": "Tập các thanh ghi đa dụng nằm ở đâu?",
  "o": [
   "Register File",
   "ALU",
   "Instruction Memory",
   "MUX"
  ],
  "a": 0,
  "e": "Register File tập hợp các ô có thể chọn theo số.",
  "ex": "Chọn số 8 để đọc $t0.",
  "d": [
   "Register File tập hợp các ô có thể chọn theo số.",
   "ALU xử lý giá trị vừa đọc.",
   "Bộ nhớ lệnh giữ mã máy.",
   "MUX chỉ chọn đường.",
   "Đề đủ dữ kiện để chọn «Register File». Register File tập hợp các ô có thể chọn theo số."
  ],
  "ref": "[Computer organization] Chapter 11 - Data path.docx · Câu 5",
  "lesson": "pipeline-cpu-blocks",
  "study": {
   "prerequisites": [
    "Thanh ghi đa dụng là ô nhỏ được lệnh chọn làm nguồn hoặc đích dữ liệu.",
    "Register File là tập các thanh ghi có cổng đọc và ghi theo số hiệu."
   ],
   "steps": [
    "Đề hỏi nơi tập hợp các thanh ghi, không hỏi nơi tính toán trên nội dung của chúng.",
    "Trong MIPS, số hiệu 8 chọn thanh ghi $t0 ở Register File.",
    "Chọn Register File; ALU và MUX chỉ xử lý hoặc chọn các giá trị đi qua."
   ],
   "check": "Muốn đọc $t1 thay $t0, ta đổi số hiệu đọc từ 8 sang 9 trên cùng tập thanh ghi, không đổi Instruction Memory hay ALU.",
   "pitfall": "Từ File ở đây không có nghĩa là tệp trên ổ đĩa; đây là khối thanh ghi trong CPU."
  }
 },
 {
  "id": "path6",
  "c": 11,
  "p": 3,
  "t": "Register File phục vụ việc gì?",
  "o": [
   "Cất lệnh vĩnh viễn",
   "Đọc và ghi toán hạng thanh ghi",
   "Phát xung clock",
   "Điều khiển màn hình"
  ],
  "a": 1,
  "e": "Hai cổng đọc cung cấp nguồn và cổng ghi giữ kết quả trong mô hình cơ bản.",
  "ex": "add đọc hai số và ghi một tổng.",
  "d": [
   "Thanh ghi mất dữ liệu khi mất nguồn.",
   "Hai cổng đọc cung cấp nguồn và cổng ghi giữ kết quả trong mô hình cơ bản.",
   "Clock đến từ mạch tạo xung.",
   "Màn hình nhận tín hiệu từ khối hiển thị.",
   "Đề đủ dữ kiện để chọn «Đọc và ghi toán hạng thanh ghi». Hai cổng đọc cung cấp nguồn và cổng ghi giữ kết quả trong mô hình cơ bản."
  ],
  "ref": "[Computer organization] Chapter 11 - Data path.docx · Câu 6",
  "lesson": "pipeline-cpu-blocks",
  "study": {
   "prerequisites": [
    "Cổng đọc xuất nội dung thanh ghi được chọn mà không làm mất nội dung đó.",
    "Cổng ghi cập nhật thanh ghi đích khi tín hiệu cho phép ghi được bật."
   ],
   "steps": [
    "Add cần hai nguồn, nên hai cổng đọc của Register File cấp nội dung rs và rt.",
    "Sau khi ALU tạo tổng, cổng ghi nhận tổng và số hiệu rd.",
    "Vì phục vụ cả đọc nguồn và ghi kết quả, chọn Đọc và ghi toán hạng thanh ghi."
   ],
   "check": "Sw cũng dùng hai giá trị đọc nhưng RegWrite=0, cho thấy đọc và ghi là hai chức năng có điều kiện riêng.",
   "pitfall": "Đừng hiểu có cổng ghi nghĩa là mọi lệnh đều ghi; sw và beq không cập nhật thanh ghi đa dụng."
  }
 },
 {
  "id": "path7",
  "c": 11,
  "p": 3,
  "t": "Instruction Memory giữ gì?",
  "o": [
   "Mã lệnh chương trình",
   "Tổng tạm của ALU",
   "Tín hiệu CU",
   "Giá trị PC hiện tại"
  ],
  "a": 0,
  "e": "Địa chỉ PC chọn một lệnh để đọc.",
  "ex": "Ở byte 100 có thể là mã add.",
  "d": [
   "Địa chỉ PC chọn một lệnh để đọc.",
   "Kết quả thường ghi về thanh ghi.",
   "CU sinh tín hiệu từ mã lệnh.",
   "PC là thanh ghi riêng.",
   "Đề đủ dữ kiện để chọn «Mã lệnh chương trình». Địa chỉ PC chọn một lệnh để đọc."
  ],
  "ref": "[Computer organization] Chapter 11 - Data path.docx · Câu 7",
  "lesson": "pipeline-cpu-blocks",
  "study": {
   "prerequisites": [
    "Mã lệnh là chuỗi bit mã hóa thao tác và các trường của một lệnh máy.",
    "Instruction Memory là bộ nhớ cung cấp mã lệnh theo địa chỉ PC."
   ],
   "steps": [
    "PC đưa địa chỉ 100 vào bộ nhớ lệnh.",
    "Bộ nhớ trả mã lệnh ở 100, chẳng hạn mã của add; CU mới phân tích mã vừa lấy.",
    "Vậy thứ được giữ trong Instruction Memory là Mã lệnh chương trình."
   ],
   "check": "Đổi PC từ 100 sang 104 chọn một mã lệnh khác trong cùng bộ nhớ; PC là địa chỉ chọn, không phải nội dung lưu của mọi ô.",
   "pitfall": "Không nhầm mã lệnh trong bộ nhớ với tín hiệu RegWrite do CU tạo sau giải mã."
  }
 },
 {
  "id": "path8",
  "c": 11,
  "p": 3,
  "t": "Data Memory trên datapath tách lệnh và dữ liệu làm gì?",
  "o": [
   "Chỉ giữ mã lệnh",
   "Đọc và ghi dữ liệu cho load/store",
   "Làm số học",
   "Giải mã lệnh"
  ],
  "a": 1,
  "e": "Địa chỉ hiệu dụng chọn vị trí chứa dữ liệu.",
  "ex": "sw lưu điểm vào mảng rồi lw lấy lại.",
  "d": [
   "Bộ nhớ lệnh lo phần mã.",
   "Địa chỉ hiệu dụng chọn vị trí chứa dữ liệu.",
   "ALU tính toán.",
   "CU giải mã.",
   "Đề đủ dữ kiện để chọn «Đọc và ghi dữ liệu cho load/store». Địa chỉ hiệu dụng chọn vị trí chứa dữ liệu."
  ],
  "ref": "[Computer organization] Chapter 11 - Data path.docx · Câu 8",
  "lesson": "pipeline-cpu-blocks",
  "study": {
   "prerequisites": [
    "Load đọc dữ liệu từ nhớ vào thanh ghi; store ghi dữ liệu từ thanh ghi ra nhớ.",
    "Địa chỉ hiệu dụng là địa chỉ cuối cùng ALU tính để chọn ô dữ liệu."
   ],
   "steps": [
    "Sơ đồ đề đã tách Instruction Memory cho mã lệnh và Data Memory cho dữ liệu.",
    "Lw dùng địa chỉ hiệu dụng để đọc Data Memory; sw dùng địa chỉ đó để ghi.",
    "Chọn Đọc và ghi dữ liệu cho load/store."
   ],
   "check": "Nếu sw ghi 7 vào M[100] rồi lw đọc M[100], thanh ghi nhận 7 mà không cần thay mã lệnh trong Instruction Memory.",
   "pitfall": "Không suy ra mọi máy thực tế bắt buộc có hai chip nhớ riêng; câu đang xét datapath tách đường lệnh và dữ liệu."
  }
 },
 {
  "id": "path9",
  "c": 11,
  "p": 3,
  "t": "MUX trong datapath có tác dụng gì?",
  "o": [
   "Lưu nhiều lệnh",
   "Chọn một trong các đầu vào",
   "Cộng hai giá trị",
   "Tăng dung lượng nhớ"
  ],
  "a": 1,
  "e": "Tín hiệu chọn quyết định giá trị nào đi qua.",
  "ex": "Như chuyển giữa hai nguồn phát trên TV.",
  "d": [
   "Không có phần tử nhớ.",
   "Tín hiệu chọn quyết định giá trị nào đi qua.",
   "Chọn đường không tạo tổng.",
   "Không bổ sung ô lưu trữ.",
   "Đề đủ dữ kiện để chọn «Chọn một trong các đầu vào». Tín hiệu chọn quyết định giá trị nào đi qua."
  ],
  "ref": "[Computer organization] Chapter 11 - Data path.docx · Câu 9",
  "lesson": "pipeline-cpu-blocks",
  "study": {
   "prerequisites": [
    "MUX là bộ chọn: nhiều đầu vào dữ liệu nhưng tại một thời điểm chỉ một nguồn được đưa ra.",
    "Tín hiệu chọn là bit điều khiển xác định ngõ vào nào được nối tới đầu ra."
   ],
   "steps": [
    "Giả sử MUX hai ngõ nhận giá trị 7 ở ngõ 0 và 4 ở ngõ 1.",
    "Select=0 đưa 7 ra, select=1 đưa 4 ra; không có bước cộng 7 với 4.",
    "Tác dụng cần chọn là Chọn một trong các đầu vào."
   ],
   "check": "Đổi tín hiệu chọn có thể đổi ngay đầu ra từ 7 sang 4 mà không có lần ghi nhớ nào; MUX không phải phần tử lưu trữ.",
   "pitfall": "Hai giá trị có mặt ở hai ngõ không có nghĩa đầu ra chứa cả hai hoặc bằng tổng của chúng."
  }
 },
 {
  "id": "path10",
  "c": 11,
  "p": 4,
  "t": "Vì sao đặt MUX trước đầu vào thứ hai của ALU?",
  "o": [
   "Chọn thanh ghi hoặc immediate",
   "Giữ kết quả ALU",
   "Tăng PC",
   "Giải mã opcode"
  ],
  "a": 0,
  "e": "Dùng chung ALU cho cả lệnh tính và tính địa chỉ.",
  "ex": "add dùng $t2, lw dùng độ lệch 4.",
  "d": [
   "Dùng chung ALU cho cả lệnh tính và tính địa chỉ.",
   "Kết quả nằm sau ALU.",
   "Bộ cộng PC+4 đứng riêng.",
   "CU giải mã rồi điều khiển MUX.",
   "Đề đủ dữ kiện để chọn «Chọn thanh ghi hoặc immediate». Dùng chung ALU cho cả lệnh tính và tính địa chỉ."
  ],
  "ref": "[Computer organization] Chapter 11 - Data path.docx · Câu 10",
  "lesson": "pipeline-instruction-paths",
  "study": {
   "prerequisites": [
    "Immediate là hằng được mã hóa ngay trong lệnh.",
    "ALUSrc chọn nguồn thứ hai của ALU giữa nội dung thanh ghi và immediate đã mở rộng phù hợp."
   ],
   "steps": [
    "Với add $t0,$t1,$t2, ngõ ALU thứ hai phải nhận nội dung $t2.",
    "Với lw $t0,4($t1), ngõ đó cần số 4 để cộng vào nội dung $t1.",
    "MUX trước ngõ thứ hai giúp cùng ALU dùng được hai nguồn này; chọn Chọn thanh ghi hoặc immediate."
   ],
   "check": "Nếu $t1=100 và $t2=7, hai lựa chọn tạo 107 cho add hoặc địa chỉ 104 cho lw, đúng hai công việc khác nhau.",
   "pitfall": "MUX này đứng trước ALU nên không giữ kết quả ALU và cũng không giải mã opcode."
  }
 },
 {
  "id": "path11",
  "c": 11,
  "p": 4,
  "t": "Sign extension làm gì?",
  "o": [
   "Dịch hợp ngữ sang mã máy",
   "Mở rộng độ rộng mà giữ nguyên giá trị có dấu",
   "Tăng xung",
   "Cất số vào RAM"
  ],
  "a": 1,
  "e": "Sao chép bit dấu vào các bit cao mới.",
  "ex": "1111₂ là −1 ở 4 bit bù hai, mở rộng thành 11111111.",
  "d": [
   "Assembler dịch hợp ngữ.",
   "Sao chép bit dấu vào các bit cao mới.",
   "Độ rộng dữ liệu khác tần số.",
   "Mở rộng không tự ghi bộ nhớ.",
   "Đề đủ dữ kiện để chọn «Mở rộng độ rộng mà giữ nguyên giá trị có dấu». Sao chép bit dấu vào các bit cao mới."
  ],
  "ref": "[Computer organization] Chapter 11 - Data path.docx · Câu 11",
  "lesson": "pipeline-instruction-paths",
  "study": {
   "prerequisites": [
    "Trong bù hai n bit, bit cao nhất có trọng số âm −2 mũ n−1.",
    "Mở rộng dấu tăng số bit bằng cách lặp bit cao nhất vào các vị trí mới."
   ],
   "steps": [
    "Đọc 1111 ở 4 bit bù hai: −8+4+2+1=−1.",
    "Mở rộng lên 8 bit bằng cách thêm bốn bit 1 ở bên trái, được 11111111.",
    "Giá trị mới là −128+127=−1, nên chọn Mở rộng độ rộng mà giữ nguyên giá trị có dấu."
   ],
   "check": "Với số dương 0111=7, lặp bit dấu 0 cho 00000111=7; quy tắc giữ giá trị ở cả hai dấu.",
   "pitfall": "Thêm toàn số 0 vào 1111 cho 00001111=15, làm sai giá trị âm ban đầu."
  }
 },
 {
  "id": "path12",
  "c": 11,
  "p": 4,
  "t": "Khối nào trực tiếp chọn thao tác ALU trong sơ đồ đơn chu kỳ?",
  "o": [
   "Data Memory",
   "ALU Control",
   "PC",
   "Register File"
  ],
  "a": 1,
  "e": "ALU Control kết hợp ALUOp và khi cần cả funct.",
  "ex": "Nhóm R có thể chọn add hoặc sub qua funct.",
  "d": [
   "RAM nhận địa chỉ.",
   "ALU Control kết hợp ALUOp và khi cần cả funct.",
   "PC chỉ lệnh.",
   "Thanh ghi cung cấp giá trị.",
   "Đề đủ dữ kiện để chọn «ALU Control». ALU Control kết hợp ALUOp và khi cần cả funct."
  ],
  "ref": "[Computer organization] Chapter 11 - Data path.docx · Câu 12",
  "lesson": "pipeline-control-design",
  "study": {
   "prerequisites": [
    "ALUOp là mã phân nhóm phép ALU do CU chính tạo trong sơ đồ cơ bản.",
    "ALU Control là khối đổi ALUOp và, khi cần, funct thành mã chọn thao tác ALU cụ thể."
   ],
   "steps": [
    "CU chính nhận opcode và có thể nhận ra một lệnh thuộc nhóm R.",
    "Để phân biệt add với sub trong nhóm này, ALU Control còn xét funct.",
    "Đầu ra ALU Control trực tiếp chọn cộng, trừ hay phép logic, nên chọn ALU Control."
   ],
   "check": "Hai lệnh R có cùng opcode nhưng funct khác nhau vẫn tạo hai phép ALU khác nhau; PC và Register File không thực hiện việc giải mã đó.",
   "pitfall": "Không đồng nhất ALUOp với mã cuối ở chân ALU: ALUOp có thể còn cần qua giải mã funct."
  }
 },
 {
  "id": "path13",
  "c": 11,
  "p": 3,
  "t": "Khối nào tạo RegWrite, MemRead và MemWrite?",
  "o": [
   "Control Unit",
   "ALU",
   "Register File",
   "Data Memory"
  ],
  "a": 0,
  "e": "CU chính giải mã opcode thành các tín hiệu.",
  "ex": "sw bật MemWrite, lw bật MemRead.",
  "d": [
   "CU chính giải mã opcode thành các tín hiệu.",
   "ALU trả kết quả và cờ.",
   "Tệp thanh ghi nhận RegWrite.",
   "Bộ nhớ nhận tín hiệu đọc ghi.",
   "Đề đủ dữ kiện để chọn «Control Unit». CU chính giải mã opcode thành các tín hiệu."
  ],
  "ref": "[Computer organization] Chapter 11 - Data path.docx · Câu 13",
  "lesson": "pipeline-control-signals",
  "study": {
   "prerequisites": [
    "Opcode cho biết thao tác hoặc nhóm thao tác của lệnh máy.",
    "CU chính dùng opcode tạo các tín hiệu cho phép đọc/ghi và chọn đường dữ liệu."
   ],
   "steps": [
    "Nhận ra lw thì phải cho đọc Data Memory và ghi Register File.",
    "Nhận ra sw thì phải cho ghi Data Memory và chặn ghi Register File.",
    "Khối tạo các quyết định RegWrite, MemRead, MemWrite là Control Unit."
   ],
   "check": "ALU có thể cùng cộng cơ sở với offset cho cả lw và sw, nhưng bộ tín hiệu đọc/ghi khác nhau; kết quả ALU không tự thay thế giải mã CU.",
   "pitfall": "Register File nhận RegWrite và Data Memory nhận MemRead/MemWrite; nơi nhận không phải nơi tạo các tín hiệu này."
  }
 },
 {
  "id": "path14",
  "c": 11,
  "p": 4,
  "t": "RegWrite = 1 cho phép thao tác nào?",
  "o": [
   "Cập nhật PC",
   "Ghi thanh ghi",
   "Ghi RAM",
   "Chọn phép cộng"
  ],
  "a": 1,
  "e": "Cổng ghi thanh ghi được phép cập nhật đích hợp lệ.",
  "ex": "Ghi $zero vẫn không thay đổi giá trị 0 của nó.",
  "d": [
   "PC có đường cập nhật riêng.",
   "Cổng ghi thanh ghi được phép cập nhật đích hợp lệ.",
   "MemWrite dành cho RAM.",
   "ALUControl chọn cộng.",
   "Đề đủ dữ kiện để chọn «Ghi thanh ghi». Cổng ghi thanh ghi được phép cập nhật đích hợp lệ."
  ],
  "ref": "[Computer organization] Chapter 11 - Data path.docx · Câu 14",
  "lesson": "pipeline-control-signals",
  "study": {
   "prerequisites": [
    "RegWrite là tín hiệu cho phép cập nhật cổng ghi tập thanh ghi.",
    "$zero là thanh ghi MIPS có nội dung luôn bằng 0, không thay đổi khi bị chọn làm đích ghi."
   ],
   "steps": [
    "RegWrite=1 mở quyền ghi đối với một thanh ghi đích có thể thay đổi.",
    "Tại thời điểm ghi, dữ liệu được đưa vào đích đã chọn; PC và RAM có điều khiển riêng.",
    "Vì vậy chọn Ghi thanh ghi, đồng thời giữ ngoại lệ kiến trúc của $zero."
   ],
   "check": "Ghi 17 vào $t0 với RegWrite=1 có thể đổi $t0; thử cùng dữ liệu với đích $zero vẫn đọc lại 0.",
   "pitfall": "RegWrite=1 không bảo đảm mọi số hiệu đích đều đổi, vì MIPS bỏ qua thao tác ghi vào $zero."
  }
 },
 {
  "id": "path15",
  "c": 11,
  "p": 4,
  "t": "MemWrite = 1 cho phép gì?",
  "o": [
   "Ghi RAM dữ liệu",
   "Ghi Register File",
   "Đọc lệnh",
   "Cập nhật PC"
  ],
  "a": 0,
  "e": "Địa chỉ và giá trị trên cổng ghi được dùng để cập nhật bộ nhớ.",
  "ex": "sw lưu một word tại địa chỉ vừa tính.",
  "d": [
   "Địa chỉ và giá trị trên cổng ghi được dùng để cập nhật bộ nhớ.",
   "RegWrite dành cho thanh ghi.",
   "Lấy lệnh là đọc.",
   "PC cập nhật độc lập.",
   "Đề đủ dữ kiện để chọn «Ghi RAM dữ liệu». Địa chỉ và giá trị trên cổng ghi được dùng để cập nhật bộ nhớ."
  ],
  "ref": "[Computer organization] Chapter 11 - Data path.docx · Câu 15",
  "lesson": "pipeline-control-signals",
  "study": {
   "prerequisites": [
    "Address là địa chỉ chọn ô nhớ, còn WriteData là giá trị mới cần đặt vào ô đó.",
    "MemWrite là tín hiệu cho phép cổng ghi bộ nhớ dữ liệu cập nhật nội dung."
   ],
   "steps": [
    "Đặt địa chỉ hiệu dụng lên Address và giá trị cần cất lên WriteData.",
    "Khi MemWrite=1, bộ nhớ được cho phép nhận giá trị mới theo quy tắc thời điểm ghi của mạch.",
    "Chọn Ghi RAM dữ liệu, không phải ghi Register File."
   ],
   "check": "Ví dụ sw với Address=104 và WriteData=7 phải làm M[104]=7, còn nội dung thanh ghi nguồn vẫn giữ nguyên.",
   "pitfall": "MemWrite không tự tính Address; nếu địa chỉ sai thì tín hiệu ghi đúng vẫn làm thay đổi nhầm ô."
  }
 },
 {
  "id": "path16",
  "c": 11,
  "p": 4,
  "t": "Dữ liệu nạp bởi lw cuối cùng đi đâu?",
  "o": [
   "PC",
   "Register File",
   "Instruction Memory",
   "CU"
  ],
  "a": 1,
  "e": "Bước WB ghi vào thanh ghi rt.",
  "ex": "lw $t0, 0($sp) thay đổi $t0.",
  "d": [
   "PC trỏ lệnh kế.",
   "Bước WB ghi vào thanh ghi rt.",
   "Không sửa chương trình khi load.",
   "CU quyết định đường đi chứ không nhận word.",
   "Đề đủ dữ kiện để chọn «Register File». Bước WB ghi vào thanh ghi rt."
  ],
  "ref": "[Computer organization] Chapter 11 - Data path.docx · Câu 16",
  "lesson": "pipeline-instruction-paths",
  "study": {
   "prerequisites": [
    "Lw rt,offset(rs) đọc word tại địa chỉ nội dung rs cộng offset rồi ghi vào rt.",
    "WB là bước ghi trả kết quả vào tập thanh ghi."
   ],
   "steps": [
    "Với lw $t0,0($sp), ALU tính địa chỉ bằng nội dung $sp cộng 0.",
    "Data Memory trả word ở địa chỉ đó; MUX MemToReg chọn word này.",
    "RegWrite cho phép WB ghi word vào rt=$t0 trong Register File; chọn Register File."
   ],
   "check": "Nếu $sp=100 và M[100]=7 thì sau lw, $t0=7 còn M[100] vẫn bằng 7; đích cuối là thanh ghi chứ không phải bộ nhớ lệnh.",
   "pitfall": "ALU tạo địa chỉ trung gian, nhưng lw phải ghi nội dung ở địa chỉ đó, không ghi chính địa chỉ vào $t0."
  }
 },
 {
  "id": "path17",
  "c": 11,
  "p": 4,
  "t": "Với sw, giá trị cần ghi vào RAM đến từ đâu?",
  "o": [
   "Register File",
   "PC",
   "CU",
   "Instruction Memory"
  ],
  "a": 0,
  "e": "Cổng đọc rt đưa dữ liệu tới WriteData.",
  "ex": "sw $t0, 4($sp) lấy nội dung $t0 chứ không lấy địa chỉ làm dữ liệu.",
  "d": [
   "Cổng đọc rt đưa dữ liệu tới WriteData.",
   "PC cho địa chỉ lệnh.",
   "CU chỉ cho phép ghi.",
   "Mã lệnh chỉ ra số hiệu thanh ghi.",
   "Đề đủ dữ kiện để chọn «Register File». Cổng đọc rt đưa dữ liệu tới WriteData."
  ],
  "ref": "[Computer organization] Chapter 11 - Data path.docx · Câu 17",
  "lesson": "pipeline-instruction-paths",
  "study": {
   "prerequisites": [
    "Trong sw rt,offset(rs), rs giữ cơ sở địa chỉ và rt giữ giá trị cần cất.",
    "Cổng đọc thứ hai của Register File cung cấp nội dung thanh ghi rt."
   ],
   "steps": [
    "Với sw $t0,4($sp), đọc $sp cho cơ sở và đọc $t0 cho dữ liệu cất.",
    "ALU dùng $sp+4 để tạo địa chỉ, còn nội dung $t0 đi riêng tới WriteData của RAM.",
    "Giá trị cất vì thế đến từ Register File; chọn Register File."
   ],
   "check": "Nếu $sp=100 và $t0=7 thì M[104] phải nhận 7, không phải 104; hai đường địa chỉ và dữ liệu có giá trị khác nhau.",
   "pitfall": "ALUSrc chọn offset cho ALU không làm mất đường rt tới WriteData; sw vẫn cần đọc rt."
  }
 },
 {
  "id": "path18",
  "c": 11,
  "p": 4,
  "t": "ALU tính địa chỉ lw và sw thế nào?",
  "o": [
   "Giá trị cơ sở + offset mở rộng dấu",
   "Cơ sở × offset",
   "PC − cơ sở",
   "Offset ÷ cơ sở"
  ],
  "a": 0,
  "e": "Độ dời tính theo byte, có thể âm.",
  "ex": "Cơ sở 100, offset −4 thì đọc ở 96.",
  "d": [
   "Độ dời tính theo byte, có thể âm.",
   "Nhân sẽ ra −400.",
   "PC thuộc địa chỉ lệnh.",
   "Chia không cho vị trí tương đối.",
   "Đề đủ dữ kiện để chọn «Giá trị cơ sở + offset mở rộng dấu». Độ dời tính theo byte, có thể âm."
  ],
  "ref": "[Computer organization] Chapter 11 - Data path.docx · Câu 18",
  "lesson": "pipeline-instruction-paths",
  "study": {
   "prerequisites": [
    "Địa chỉ cơ sở là giá trị trong thanh ghi rs của lệnh load/store.",
    "Offset của lw/sw là độ lệch có dấu tính theo byte, được mở rộng dấu trước khi cộng."
   ],
   "steps": [
    "Đọc giá trị cơ sở, trong ví dụ là 100.",
    "Giữ offset âm bằng mở rộng dấu, nên −4 vẫn là −4 khi đưa vào ALU.",
    "Cộng 100+(−4)=96; chọn Giá trị cơ sở + offset mở rộng dấu."
   ],
   "check": "Địa chỉ 96 nằm trước cơ sở 100 đúng 4 byte; lấy 96−100 được lại offset −4.",
   "pitfall": "Không nhân offset lw/sw với 4: offset đã tính theo byte. Việc dịch trái 2 thuộc cách tạo địa chỉ nhánh beq."
  }
 },
 {
  "id": "path19",
  "c": 11,
  "p": 4,
  "t": "ALU thường xử lý beq thế nào?",
  "o": [
   "Cộng hai nguồn ra địa chỉ nhớ",
   "So sánh hai nguồn bằng phép trừ",
   "Đọc RAM",
   "Ghi thanh ghi"
  ],
  "a": 1,
  "e": "Hiệu bằng 0 khi hai giá trị bằng nhau.",
  "ex": "7−7=0 nên Zero bật.",
  "d": [
   "Địa chỉ nhánh dùng bộ cộng riêng trong sơ đồ chuẩn.",
   "Hiệu bằng 0 khi hai giá trị bằng nhau.",
   "beq không lấy dữ liệu RAM.",
   "beq không lưu hiệu vào thanh ghi.",
   "Đề đủ dữ kiện để chọn «So sánh hai nguồn bằng phép trừ». Hiệu bằng 0 khi hai giá trị bằng nhau."
  ],
  "ref": "[Computer organization] Chapter 11 - Data path.docx · Câu 19",
  "lesson": "pipeline-instruction-paths",
  "study": {
   "prerequisites": [
    "Hai số bằng nhau khi và chỉ khi hiệu của chúng bằng 0.",
    "Zero là cờ báo kết quả ALU bằng 0; beq dùng cờ này để kiểm tra điều kiện nhánh."
   ],
   "steps": [
    "Đưa hai nội dung thanh ghi nguồn của beq vào ALU.",
    "Chọn trừ; ví dụ hai nguồn 7 và 7 cho 7−7=0, nên Zero=1.",
    "Vậy ALU So sánh hai nguồn bằng phép trừ, còn bộ cộng nhánh riêng tạo địa chỉ đích."
   ],
   "check": "Đổi nguồn thứ hai thành 6 cho hiệu 1, Zero=0, nên beq không lấy nhánh; phép trừ phân biệt đúng hai tình huống.",
   "pitfall": "Hiệu chỉ phục vụ so sánh, beq không ghi hiệu vào thanh ghi và không dùng tổng hai nguồn làm địa chỉ nhánh."
  }
 },
 {
  "id": "path20",
  "c": 11,
  "p": 4,
  "t": "Thứ tự năm bước trong mô hình MIPS là gì?",
  "o": [
   "IF → ID → EX → MEM → WB",
   "MEM → IF → WB → ID",
   "EX → IF → MEM → ID",
   "ID → WB → IF → EX"
  ],
  "a": 0,
  "e": "Lấy lệnh, giải mã và đọc, thực thi, truy cập nhớ, ghi trả.",
  "ex": "lw phải tính địa chỉ trước khi có thể đọc RAM.",
  "d": [
   "Lấy lệnh, giải mã và đọc, thực thi, truy cập nhớ, ghi trả.",
   "Chưa lấy lệnh thì chưa biết cần đọc gì.",
   "Chưa giải mã đã thực thi.",
   "Chưa lấy lệnh đã định ghi kết quả.",
   "Đề đủ dữ kiện để chọn «IF → ID → EX → MEM → WB». Lấy lệnh, giải mã và đọc, thực thi, truy cập nhớ, ghi trả."
  ],
  "ref": "[Computer organization] Chapter 11 - Data path.docx · Câu 20",
  "lesson": "pipeline-instruction-paths",
  "study": {
   "prerequisites": [
    "IF lấy mã lệnh; ID giải mã và đọc nguồn; EX tính toán hoặc tính địa chỉ.",
    "MEM truy cập bộ nhớ dữ liệu khi lệnh cần; WB ghi kết quả thanh ghi khi lệnh có đích."
   ],
   "steps": [
    "Lw phải lấy mã lệnh IF rồi giải mã và đọc thanh ghi cơ sở ở ID.",
    "EX cộng cơ sở với offset; sau khi có địa chỉ, MEM mới đọc được dữ liệu.",
    "WB dùng dữ liệu vừa đọc để cập nhật đích; thứ tự đầy đủ là IF → ID → EX → MEM → WB."
   ],
   "check": "Đưa MEM trước EX sẽ chưa có địa chỉ load; đưa WB trước MEM sẽ chưa có dữ liệu để ghi, nên các phương án đảo thứ tự không làm được lw.",
   "pitfall": "Năm bước chức năng không có nghĩa datapath đơn chu kỳ mất năm nhịp; bản đơn chu kỳ hoàn thành các công việc cần thiết trong một chu kỳ dài."
  }
 },
 {
  "id": "pipe1",
  "c": 12,
  "p": 4,
  "t": "Pipeline có mục tiêu chính nào?",
  "o": [
   "Giảm bộ nhớ",
   "Tăng thông lượng nhờ chồng lấp các lệnh",
   "Bỏ thanh ghi",
   "Giảm số lệnh"
  ],
  "a": 1,
  "e": "Nhiều lệnh cùng tiến triển ở các công đoạn khác nhau.",
  "ex": "Giặt mẻ sau trong khi sấy mẻ trước.",
  "d": [
   "Dung lượng nhớ không giảm theo.",
   "Nhiều lệnh cùng tiến triển ở các công đoạn khác nhau.",
   "Cần thanh ghi giữ kết quả giữa tầng.",
   "Chương trình vẫn chạy đủ lệnh.",
   "Đề đủ dữ kiện để chọn «Tăng thông lượng nhờ chồng lấp các lệnh». Nhiều lệnh cùng tiến triển ở các công đoạn khác nhau."
  ],
  "ref": "[Computer organization] Chapter 12 - Pipeline.docx · Câu 1",
  "lesson": "pipeline-overlap-time",
  "study": {
   "prerequisites": [
    "Pipeline chia việc thực hiện lệnh thành các tầng có thể đồng thời làm những lệnh khác nhau.",
    "Thông lượng là số lệnh hoàn tất trong một đơn vị thời gian."
   ],
   "steps": [
    "Khi lệnh 1 ở ID, tầng IF có thể lấy lệnh 2 thay vì chờ lệnh 1 kết thúc.",
    "Khi dây chuyền đầy, các tầng cùng làm việc và lý tưởng mỗi nhịp có thêm một lệnh hoàn tất.",
    "Lợi ích chính là Tăng thông lượng nhờ chồng lấp các lệnh."
   ],
   "check": "Hai lệnh qua năm tầng cần 6 nhịp lý tưởng thay vì 10 lượt bước nối tiếp; số lệnh vẫn là hai, chỉ lịch thực hiện thay đổi.",
   "pitfall": "Đừng suy ra một lệnh tự bỏ qua các tầng hoặc chương trình bớt lệnh khi được pipeline hóa."
  }
 },
 {
  "id": "pipe2",
  "c": 12,
  "p": 4,
  "t": "Thứ tự pipeline MIPS 5 tầng?",
  "o": [
   "IF, ID, EX, MEM, WB",
   "Lấy, cộng, nhân, chia, lưu",
   "Nhập, xử lý, xuất, lưu, dừng",
   "Đọc, ghi, so sánh, nhảy, dừng"
  ],
  "a": 0,
  "e": "Lấy lệnh, giải mã, thực thi, truy cập nhớ, ghi trả.",
  "ex": "lw cần tính địa chỉ trước khi đọc nhớ.",
  "d": [
   "Lấy lệnh, giải mã, thực thi, truy cập nhớ, ghi trả.",
   "Cộng và nhân là các lựa chọn ở khâu tính.",
   "Đây là luồng xử lý tổng quát, thiếu giải mã.",
   "Nhảy là loại lệnh, không phải tầng bắt buộc.",
   "Đề đủ dữ kiện để chọn «IF, ID, EX, MEM, WB». Lấy lệnh, giải mã, thực thi, truy cập nhớ, ghi trả."
  ],
  "ref": "[Computer organization] Chapter 12 - Pipeline.docx · Câu 2",
  "lesson": "pipeline-instruction-paths",
  "study": {
   "prerequisites": [
    "Mỗi tầng pipeline đảm nhiệm một phần việc rồi giao kết quả cho tầng sau ở nhịp kế.",
    "Năm tầng MIPS cơ bản là lấy lệnh, giải mã/đọc nguồn, thực thi, truy cập dữ liệu và ghi trả."
   ],
   "steps": [
    "Ghép lấy lệnh với IF và giải mã/đọc thanh ghi với ID.",
    "Ghép tính toán hoặc địa chỉ với EX, truy cập bộ nhớ dữ liệu với MEM.",
    "Bước cuối ghi trả là WB; chọn IF, ID, EX, MEM, WB."
   ],
   "check": "Theo một lw: mã lệnh → thanh ghi cơ sở → địa chỉ ALU → word từ RAM → thanh ghi đích, đúng thứ tự năm tầng đã chọn.",
   "pitfall": "Cộng, nhân và chia là các thao tác tính toán, không phải ba tầng bắt buộc mà mọi lệnh lần lượt phải đi qua."
  }
 },
 {
  "id": "pipe3",
  "c": 12,
  "p": 3,
  "t": "Thanh ghi giữa hai tầng pipeline dùng làm gì?",
  "o": [
   "Lưu tệp lâu dài",
   "Giữ kết quả trung gian",
   "Thay cache",
   "Thêm lệnh"
  ],
  "a": 1,
  "e": "Giá trị được chốt để tầng sau dùng ở nhịp kế.",
  "ex": "Giống khay trung chuyển giữa hai bàn lắp ráp.",
  "d": [
   "Tắt nguồn sẽ mất dữ liệu.",
   "Giá trị được chốt để tầng sau dùng ở nhịp kế.",
   "Cache giữ khối nhớ để tái dùng.",
   "Số lệnh chương trình không đổi.",
   "Đề đủ dữ kiện để chọn «Giữ kết quả trung gian». Giá trị được chốt để tầng sau dùng ở nhịp kế."
  ],
  "ref": "[Computer organization] Chapter 12 - Pipeline.docx · Câu 3",
  "lesson": "pipeline-overlap-time",
  "study": {
   "prerequisites": [
    "Chốt ở cạnh xung là giữ giá trị hiện tại để dùng ổn định trong chu kỳ kế tiếp.",
    "Thanh ghi pipeline nằm giữa hai tầng, giữ dữ liệu và tín hiệu điều khiển đang đi cùng một lệnh."
   ],
   "steps": [
    "Cuối EX, địa chỉ của lw đã tính xong nhưng MEM sẽ dùng nó ở chu kỳ sau.",
    "Thanh ghi EX/MEM giữ địa chỉ đó ngay cả khi ALU chuyển sang tính cho lệnh kế.",
    "Chọn Giữ kết quả trung gian."
   ],
   "check": "Nếu không giữ, ALU đổi sang kết quả lệnh mới có thể làm MEM nhận nhầm địa chỉ của lệnh khác; khối trung gian ngăn việc trộn lệnh.",
   "pitfall": "Thanh ghi pipeline không chỉ chứa kết quả số học; còn có thể mang dữ liệu store, số hiệu đích và các bit điều khiển."
  }
 },
 {
  "id": "pipe4",
  "c": 12,
  "p": 4,
  "t": "Pipeline 5 tầng, mỗi tầng 2 ns, bỏ qua phụ phí. Một lệnh đi từ đầu tới cuối mất bao lâu?",
  "o": [
   "2 ns",
   "5 ns",
   "10 ns",
   "25 ns"
  ],
  "a": 2,
  "e": "Độ trễ bằng 5 × 2 = 10 ns.",
  "ex": "Một áo đi qua đủ năm máy trước khi ra.",
  "d": [
   "2 chỉ là thời gian một tầng.",
   "5 là số tầng.",
   "Độ trễ bằng 5 × 2 = 10 ns.",
   "25 dùng 5 ns mỗi tầng.",
   "Đề đủ dữ kiện để chọn «10 ns». Độ trễ bằng 5 × 2 = 10 ns."
  ],
  "ref": "[Computer organization] Chapter 12 - Pipeline.docx · Câu 4",
  "lesson": "pipeline-overlap-time",
  "study": {
   "prerequisites": [
    "Độ trễ một lệnh là thời gian từ lúc lệnh bắt đầu tới lúc lệnh đó hoàn tất.",
    "Một nanôgiây, viết ns, bằng một phần tỉ giây; các tầng 2 ns đồng đều cho nhịp 2 ns khi bỏ phụ phí."
   ],
   "steps": [
    "Lệnh phải đi qua đủ 5 tầng, mỗi tầng chiếm một nhịp.",
    "Thời gian của 5 nhịp là 5×2=10 ns.",
    "Chọn 10 ns, dù các lệnh khác có thể cùng chạy ở tầng khác."
   ],
   "check": "Các mốc kết thúc tầng của riêng lệnh này là 2,4,6,8,10 ns; mốc cuối là 10 ns.",
   "pitfall": "2 ns là thời gian một tầng hoặc khoảng cách đầu ra khi đầy, không phải độ trễ đi qua cả năm tầng."
  }
 },
 {
  "id": "pipe5",
  "c": 12,
  "p": 4,
  "t": "Pipeline 5 tầng đã đầy, mỗi nhịp 2 ns, không stall, đơn phát. Khoảng cách giữa hai lần hoàn tất liên tiếp?",
  "o": [
   "2 ns",
   "4 ns",
   "8 ns",
   "10 ns"
  ],
  "a": 0,
  "e": "Sau khi đầy, mỗi nhịp ra một lệnh. Câu gốc chọn 10 ns cho độ trễ một lệnh. Ở đây đã làm rõ là khoảng cách giữa hai lần hoàn tất.",
  "ex": "Áo đầu ra lúc 10 ns, áo sau lúc 12 ns.",
  "d": [
   "Sau khi đầy, mỗi nhịp ra một lệnh. Câu gốc chọn 10 ns cho độ trễ một lệnh. Ở đây đã làm rõ là khoảng cách giữa hai lần hoàn tất.",
   "4 tương ứng hai nhịp.",
   "8 là chi phí làm đầy thêm bốn nhịp.",
   "10 là thời gian đi qua cả năm tầng.",
   "Đề đủ dữ kiện để chọn «2 ns». Sau khi đầy, mỗi nhịp ra một lệnh. Câu gốc chọn 10 ns cho độ trễ một lệnh. Ở đây đã làm rõ là khoảng cách giữa hai lần hoàn tất."
  ],
  "ref": "[Computer organization] Chapter 12 - Pipeline.docx · Câu 5",
  "lesson": "pipeline-overlap-time",
  "study": {
   "prerequisites": [
    "Đơn phát lý tưởng cho phép đưa vào dây chuyền tối đa một lệnh mới mỗi nhịp.",
    "Pipeline đã đầy và không stall có thể hoàn tất một lệnh ở mỗi nhịp liên tiếp."
   ],
   "steps": [
    "Đề hỏi khoảng cách hai lần hoàn tất sau khi đầy, nên không tính lại thời gian làm đầy.",
    "Mỗi nhịp ra một lệnh và một nhịp dài 2 ns.",
    "Khoảng cách cần tìm là 1×2=2 ns; chọn 2 ns."
   ],
   "check": "Nếu một lệnh xong lúc 10 ns và lệnh kế lúc 12 ns thì khoảng cách là 12−10=2 ns, dù mỗi lệnh riêng cần năm tầng.",
   "pitfall": "Chọn 10 ns là trả lời độ trễ của một lệnh thay vì khoảng cách hai đầu ra."
  }
 },
 {
  "id": "pipe6",
  "c": 12,
  "p": 3,
  "t": "Không chồng lấp, một lệnh qua 5 bước, mỗi bước 2 ns. Tổng thời gian?",
  "o": [
   "2 ns",
   "5 ns",
   "10 ns",
   "25 ns"
  ],
  "a": 2,
  "e": "Cộng thời gian cả năm bước.",
  "ex": "Năm chặng đường mỗi chặng hai phút mất mười phút.",
  "d": [
   "2 chỉ tính một bước.",
   "5 thiếu hệ số 2.",
   "Cộng thời gian cả năm bước.",
   "25 nhầm thời gian mỗi bước với số bước.",
   "Đề đủ dữ kiện để chọn «10 ns». Cộng thời gian cả năm bước."
  ],
  "ref": "[Computer organization] Chapter 12 - Pipeline.docx · Câu 6",
  "lesson": "pipeline-overlap-time",
  "study": {
   "prerequisites": [
    "Không chồng lấp nghĩa là các công việc của lệnh đang xét thực hiện lần lượt.",
    "Tổng thời gian các bước nối tiếp bằng tổng độ dài của từng bước."
   ],
   "steps": [
    "Có 5 bước và mỗi bước mất 2 ns.",
    "Cộng 2+2+2+2+2=10 ns, tương đương 5×2.",
    "Chọn 10 ns."
   ],
   "check": "Sau 4 bước mới qua 8 ns, còn bước thứ năm 2 ns nên kết thúc ở 10 ns.",
   "pitfall": "Số 5 chỉ đếm bước, chưa có đơn vị thời gian; cần nhân với 2 ns mỗi bước."
  }
 },
 {
  "id": "pipe7",
  "c": 12,
  "p": 4,
  "t": "Pipeline 5 tầng lúc đầu rỗng, chạy 10 lệnh, không stall. Cần mấy chu kỳ?",
  "o": [
   "5",
   "10",
   "14",
   "50"
  ],
  "a": 2,
  "e": "5 nhịp cho lệnh đầu, 9 nhịp cho 9 lệnh sau.",
  "ex": "Lệnh 1 xong ở nhịp 5, lệnh 10 ở nhịp 14.",
  "d": [
   "5 chỉ đủ lệnh đầu.",
   "10 bỏ qua làm đầy.",
   "5 nhịp cho lệnh đầu, 9 nhịp cho 9 lệnh sau.",
   "50 là chạy nối tiếp.",
   "Đề đủ dữ kiện để chọn «14». 5 nhịp cho lệnh đầu, 9 nhịp cho 9 lệnh sau."
  ],
  "ref": "[Computer organization] Chapter 12 - Pipeline.docx · Câu 7",
  "lesson": "pipeline-overlap-time",
  "study": {
   "prerequisites": [
    "Pipeline rỗng chưa có lệnh nào đang ở các tầng phía sau.",
    "Với k tầng và n lệnh đơn phát không stall, lệnh đầu cần k nhịp rồi mỗi lệnh sau thêm một nhịp."
   ],
   "steps": [
    "Lệnh 1 vào nhịp 1 và hoàn tất cuối nhịp 5.",
    "Còn 10−1=9 lệnh, lần lượt hoàn tất trong 9 nhịp tiếp theo.",
    "Tổng là 5+9=14 chu kỳ; chọn 14."
   ],
   "check": "Lệnh 10 được lấy ở nhịp 10 rồi đi qua bốn tầng sau ở nhịp 11,12,13,14, nên xong tại nhịp 14.",
   "pitfall": "10 nhịp mới chỉ tính số lần đưa lệnh vào, chưa đợi lệnh cuối ra khỏi pipeline."
  }
 },
 {
  "id": "pipe8",
  "c": 12,
  "p": 4,
  "t": "Pipeline rỗng 4 tầng chạy 8 lệnh không stall. Cần mấy chu kỳ?",
  "o": [
   "8",
   "10",
   "11",
   "32"
  ],
  "a": 2,
  "e": "Chu kỳ = 4 + 8 − 1 = 11.",
  "ex": "Nhịp 4 xong lệnh 1, nhịp 11 xong lệnh 8.",
  "d": [
   "8 thiếu ba nhịp đầu.",
   "10 mới xong bảy lệnh.",
   "Chu kỳ = 4 + 8 − 1 = 11.",
   "32 không chồng lấp.",
   "Đề đủ dữ kiện để chọn «11». Chu kỳ = 4 + 8 − 1 = 11."
  ],
  "ref": "[Computer organization] Chapter 12 - Pipeline.docx · Câu 8",
  "lesson": "pipeline-overlap-time",
  "study": {
   "prerequisites": [
    "Số tầng k xác định số chu kỳ lệnh đầu phải đi qua.",
    "Không stall và đơn phát nghĩa là các lệnh sau có thể nối tiếp vào mỗi chu kỳ."
   ],
   "steps": [
    "Với 4 tầng, lệnh đầu hoàn tất ở chu kỳ 4.",
    "Trong 8 lệnh có 7 lệnh sau, mỗi lệnh thêm một chu kỳ.",
    "Cộng 4+7=11 chu kỳ; chọn 11."
   ],
   "check": "Lệnh 8 bắt đầu ở chu kỳ 8, qua tầng 2 ở 9, tầng 3 ở 10 và tầng 4 ở 11.",
   "pitfall": "Đừng dùng số 5 từ mô hình MIPS quen thuộc: câu này đã cho rõ chỉ có 4 tầng."
  }
 },
 {
  "id": "pipe9",
  "c": 12,
  "p": 4,
  "t": "Pipeline rỗng 5 tầng, nhịp 2 ns, 10 lệnh không stall mất bao lâu?",
  "o": [
   "10 ns",
   "20 ns",
   "28 ns",
   "50 ns"
  ],
  "a": 2,
  "e": "(5 + 10 − 1) × 2 = 28 ns.",
  "ex": "Lệnh đầu mất 10 ns rồi thêm 9 × 2 ns.",
  "d": [
   "10 chỉ tính lệnh đầu.",
   "20 bỏ qua làm đầy.",
   "(5 + 10 − 1) × 2 = 28 ns.",
   "50 nhân số tầng với số lệnh, quên đơn vị.",
   "Đề đủ dữ kiện để chọn «28 ns». (5 + 10 − 1) × 2 = 28 ns."
  ],
  "ref": "[Computer organization] Chapter 12 - Pipeline.docx · Câu 9",
  "lesson": "pipeline-overlap-time",
  "study": {
   "prerequisites": [
    "Số chu kỳ và thời gian là hai đại lượng khác nhau.",
    "Thời gian bằng số chu kỳ nhân độ dài một chu kỳ khi nhịp cố định."
   ],
   "steps": [
    "Pipeline 5 tầng rỗng chạy 10 lệnh cần 5+10−1=14 chu kỳ.",
    "Mỗi chu kỳ dài 2 ns nên tổng thời gian là 14×2=28 ns.",
    "Chọn 28 ns."
   ],
   "check": "Lệnh đầu xong sau 5×2=10 ns; chín lệnh còn lại thêm 9×2=18 ns, cộng được 28 ns.",
   "pitfall": "20 ns chỉ tính 10 nhịp đưa lệnh vào; còn thiếu 4 nhịp để lệnh cuối đi hết."
  }
 },
 {
  "id": "pipe10",
  "c": 12,
  "p": 3,
  "t": "Chạy tuần tự 10 lệnh, mỗi lệnh 10 ns. Tổng cộng?",
  "o": [
   "10 ns",
   "20 ns",
   "100 ns",
   "200 ns"
  ],
  "a": 2,
  "e": "Không chồng lấp nên cộng đủ 10 lần.",
  "ex": "Mười khách lần lượt mỗi người mười phút.",
  "d": [
   "10 chỉ một khách.",
   "20 chỉ hai khách.",
   "Không chồng lấp nên cộng đủ 10 lần.",
   "200 đếm mỗi khách hai lần.",
   "Đề đủ dữ kiện để chọn «100 ns». Không chồng lấp nên cộng đủ 10 lần."
  ],
  "ref": "[Computer organization] Chapter 12 - Pipeline.docx · Câu 10",
  "lesson": "pipeline-overlap-time",
  "study": {
   "prerequisites": [
    "Chạy tuần tự nghĩa là lệnh sau chỉ bắt đầu sau khi lệnh trước hoàn tất.",
    "Nếu mỗi công việc dài bằng nhau, tổng thời gian bằng số công việc nhân thời gian một công việc."
   ],
   "steps": [
    "Có 10 lệnh thực hiện lần lượt, mỗi lệnh mất 10 ns.",
    "Không có đoạn thời gian dùng chung, nên cộng đủ 10 lần 10 ns.",
    "10×10=100 ns; chọn 100 ns."
   ],
   "check": "Năm lệnh đầu đã cần 50 ns; năm lệnh sau cũng cần 50 ns, tổng 100 ns.",
   "pitfall": "Không dùng công thức n+k−1 vì đề này không có chồng lấp pipeline."
  }
 },
 {
  "id": "pipe11",
  "c": 12,
  "p": 4,
  "t": "Cùng việc chạy tuần tự mất 100 ns và pipeline mất 28 ns. Tăng tốc khoảng bao nhiêu lần?",
  "o": [
   "2,14",
   "3,57",
   "5",
   "7,14"
  ],
  "a": 1,
  "e": "Thời gian cũ chia thời gian mới = 100/28.",
  "ex": "3,57 lượt chạy mới gần bằng một lượt cũ.",
  "d": [
   "2,14 tương ứng khoảng 60/28.",
   "Thời gian cũ chia thời gian mới = 100/28.",
   "5 chỉ là giới hạn lý tưởng của năm tầng cân bằng.",
   "7,14 đã nhân đôi thời gian cũ.",
   "Đề đủ dữ kiện để chọn «3,57». Thời gian cũ chia thời gian mới = 100/28."
  ],
  "ref": "[Computer organization] Chapter 12 - Pipeline.docx · Câu 11",
  "lesson": "pipeline-clock-performance",
  "study": {
   "prerequisites": [
    "Tăng tốc là tỉ số thời gian cũ chia thời gian mới cho cùng một công việc.",
    "Tỉ số hai thời gian cùng đơn vị không có đơn vị; giá trị lớn hơn 1 nghĩa là chạy nhanh hơn."
   ],
   "steps": [
    "Đặt thời gian cũ là 100 ns và thời gian pipeline mới là 28 ns.",
    "Tính S=100/28=25/7=3,571428… .",
    "Làm tròn hai chữ số thập phân được 3,57 lần; chọn 3,57."
   ],
   "check": "Nhân ngược 28×3,57=99,96 ns, gần 100 ns đúng sai số làm tròn.",
   "pitfall": "5 tầng không bảo đảm tăng tốc đúng 5 lần với chỉ 10 lệnh; thời gian làm đầy vẫn chiếm một phần tổng thời gian."
  }
 },
 {
  "id": "pipe12",
  "c": 12,
  "p": 4,
  "t": "Thông lượng pipeline đo bằng gì?",
  "o": [
   "Thời gian đi hết các tầng",
   "Số lệnh hoàn tất mỗi đơn vị thời gian",
   "Số tầng",
   "Thời gian lấy lệnh"
  ],
  "a": 1,
  "e": "Lấy số kết quả chia thời gian.",
  "ex": "Mỗi 2 ns hoàn thành một lệnh thì đạt 0,5 lệnh/ns.",
  "d": [
   "Đó là độ trễ.",
   "Lấy số kết quả chia thời gian.",
   "Số tầng chưa cho biết nhịp.",
   "IF chỉ là một phần.",
   "Đề đủ dữ kiện để chọn «Số lệnh hoàn tất mỗi đơn vị thời gian». Lấy số kết quả chia thời gian."
  ],
  "ref": "[Computer organization] Chapter 12 - Pipeline.docx · Câu 12",
  "lesson": "pipeline-clock-performance",
  "study": {
   "prerequisites": [
    "Thông lượng đếm số kết quả hoàn tất trong một khoảng thời gian.",
    "Độ trễ đo thời gian một lệnh riêng phải chờ từ bắt đầu tới kết thúc."
   ],
   "steps": [
    "Muốn đo thông lượng, đếm số lệnh đã hoàn tất, không chỉ số tầng hay thời gian IF.",
    "Chia số lệnh hoàn tất cho thời gian quan sát.",
    "Chọn Số lệnh hoàn tất mỗi đơn vị thời gian."
   ],
   "check": "Hoàn tất một lệnh mỗi 2 ns cho 1/2=0,5 lệnh/ns; đơn vị lệnh/ns đúng là số kết quả chia thời gian.",
   "pitfall": "Thời gian đi hết các tầng có đơn vị ns/lệnh xét độ trễ, không phải số lệnh trên một đơn vị thời gian."
  }
 },
 {
  "id": "pipe13",
  "c": 12,
  "p": 4,
  "t": "Pipeline đầy, đơn phát lý tưởng, chu kỳ 2 ns. Bao lâu hoàn thành thêm một lệnh?",
  "o": [
   "0,5 ns",
   "1 ns",
   "2 ns",
   "10 ns"
  ],
  "a": 2,
  "e": "Mỗi chu kỳ tiến một vị trí.",
  "ex": "Xong ở các mốc 10, 12, 14 ns.",
  "d": [
   "0,5 là lệnh/ns chứ không phải ns.",
   "1 đòi hai lệnh mỗi nhịp.",
   "Mỗi chu kỳ tiến một vị trí.",
   "10 là độ trễ nếu có năm tầng.",
   "Đề đủ dữ kiện để chọn «2 ns». Mỗi chu kỳ tiến một vị trí."
  ],
  "ref": "[Computer organization] Chapter 12 - Pipeline.docx · Câu 13",
  "lesson": "pipeline-overlap-time",
  "study": {
   "prerequisites": [
    "Đầy nghĩa là dây chuyền đã qua phần làm đầy ban đầu.",
    "Trong pipeline đơn phát lý tưởng, mỗi chu kỳ hoàn tất thêm một lệnh."
   ],
   "steps": [
    "Đề cho chu kỳ 2 ns và hỏi thời gian để hoàn tất thêm một lệnh khi đã đầy.",
    "Một lệnh bổ sung tương ứng một chu kỳ bổ sung.",
    "1×2 ns=2 ns; chọn 2 ns."
   ],
   "check": "Các lần xong ở 10,12,14 ns có hiệu liên tiếp đều là 2 ns; trung bình hai lệnh bổ sung trong 4 ns cũng cho 2 ns mỗi lệnh.",
   "pitfall": "0,5 là thông lượng tính bằng lệnh/ns; không gắn nhầm đơn vị ns vào số nghịch đảo đó."
  }
 },
 {
  "id": "pipe14",
  "c": 12,
  "p": 4,
  "t": "Các tầng trễ 2, 3, 4, 2 ns. Bỏ qua thanh ghi, chu kỳ tối thiểu?",
  "o": [
   "2 ns",
   "3 ns",
   "4 ns",
   "11 ns"
  ],
  "a": 2,
  "e": "Mọi tầng phải làm xong trước cạnh xung, lấy giá trị lớn nhất.",
  "ex": "Băng chuyền phải đợi bàn chậm nhất.",
  "d": [
   "Hai tầng chưa xong sau 2 ns.",
   "Tầng thứ ba còn thiếu 1 ns.",
   "Mọi tầng phải làm xong trước cạnh xung, lấy giá trị lớn nhất.",
   "11 cộng cả các việc có thể làm song song.",
   "Đề đủ dữ kiện để chọn «4 ns». Mọi tầng phải làm xong trước cạnh xung, lấy giá trị lớn nhất."
  ],
  "ref": "[Computer organization] Chapter 12 - Pipeline.docx · Câu 14",
  "lesson": "pipeline-clock-performance",
  "study": {
   "prerequisites": [
    "Độ trễ tầng là thời gian tầng đó cần để đầu ra ổn định.",
    "Các tầng đồng bộ dùng chung chu kỳ nên chu kỳ phải đủ dài cho tầng chậm nhất."
   ],
   "steps": [
    "So bốn độ trễ 2,3,4,2 ns và tìm lớn nhất là 4 ns.",
    "Đề bỏ qua phụ phí thanh ghi nên không cộng thêm thời gian chốt.",
    "Chu kỳ tối thiểu là 4 ns; chọn 4 ns."
   ],
   "check": "Ở nhịp 4 ns, cả bốn tầng đều xong; thử nhịp 3 ns thì tầng 4 ns còn thiếu 1 ns nên không hợp lệ.",
   "pitfall": "11 ns là tổng độ trễ logic nối tiếp, không phải chu kỳ của các tầng đang làm các lệnh khác nhau đồng thời."
  }
 },
 {
  "id": "pipe15",
  "c": 12,
  "p": 4,
  "t": "Các tầng trễ 2, 3, 5, 2 ns. Phụ phí thanh ghi mỗi nhịp 1 ns. Chu kỳ tối thiểu?",
  "o": [
   "5 ns",
   "6 ns",
   "8 ns",
   "13 ns"
  ],
  "a": 1,
  "e": "max(2,3,5,2) + 1 = 6 ns.",
  "ex": "Bàn chậm mất 5 phút, chuyển khay mất thêm 1 phút.",
  "d": [
   "5 quên chuyển khay.",
   "max(2,3,5,2) + 1 = 6 ns.",
   "8 cộng hai tầng chậm thay vì lấy max.",
   "13 ns là tổng độ trễ các tầng 2+3+5+2=12 ns cộng phụ phí 1 ns; tính chu kỳ pipeline phải lấy tầng chậm nhất cộng phụ phí, không cộng nối tiếp các tầng.",
   "Đề đủ dữ kiện để chọn «6 ns». max(2,3,5,2) + 1 = 6 ns."
  ],
  "ref": "[Computer organization] Chapter 12 - Pipeline.docx · Câu 15",
  "lesson": "pipeline-clock-performance",
  "study": {
   "prerequisites": [
    "Phụ phí thanh ghi trong bài là thời gian cộng thêm vào mỗi chu kỳ để truyền và chốt giữa tầng.",
    "Chu kỳ tối thiểu bằng độ trễ tầng lớn nhất cộng phụ phí đã cho."
   ],
   "steps": [
    "Trong 2,3,5,2 ns, tầng chậm nhất cần 5 ns.",
    "Cộng phụ phí thanh ghi 1 ns cho một nhịp: 5+1=6 ns.",
    "Chọn 6 ns."
   ],
   "check": "Chu kỳ 6 ns dành 1 ns cho phụ phí và còn 5 ns cho logic, vừa đủ tầng chậm nhất; nhịp 5 ns chỉ còn 4 ns cho logic nên thiếu.",
   "pitfall": "Không cộng 1 ns bốn lần vào một chu kỳ; mỗi chu kỳ dùng mức phụ phí một ranh giới tầng theo mô hình đề."
  }
 },
 {
  "id": "pipe16",
  "c": 12,
  "p": 3,
  "t": "Stall trong pipeline là gì?",
  "o": [
   "Lệnh tạm phải chờ trước khi tiến tiếp",
   "CPU hỏng hẳn",
   "Tăng tần số",
   "Bỏ một tầng"
  ],
  "a": 0,
  "e": "Dữ liệu hoặc tài nguyên chưa sẵn sàng khiến lệnh phải chờ.",
  "ex": "Lệnh sau cần giá trị mà lw đang đọc.",
  "d": [
   "Dữ liệu hoặc tài nguyên chưa sẵn sàng khiến lệnh phải chờ.",
   "CPU sẽ tiếp tục khi đủ dữ liệu.",
   "Tần số có thể giữ nguyên.",
   "Tầng vẫn tồn tại.",
   "Đề đủ dữ kiện để chọn «Lệnh tạm phải chờ trước khi tiến tiếp». Dữ liệu hoặc tài nguyên chưa sẵn sàng khiến lệnh phải chờ."
  ],
  "ref": "[Computer organization] Chapter 12 - Pipeline.docx · Câu 16",
  "lesson": "pipeline-hazards",
  "study": {
   "prerequisites": [
    "Stall là tạm giữ một lệnh để chờ dữ liệu hoặc tài nguyên cần thiết.",
    "Bubble là chỗ trống trong pipeline không được gây ghi thanh ghi hoặc ghi nhớ ngoài ý muốn."
   ],
   "steps": [
    "Xét add ngay sau lw cần giá trị mà bộ nhớ chưa trả về.",
    "Mạch giữ lệnh add chưa tiến vào EX và có thể chèn một bubble cho nhịp chờ.",
    "Khi dữ liệu sẵn sàng, add tiếp tục; chọn Lệnh tạm phải chờ trước khi tiến tiếp."
   ],
   "check": "Trong lúc phần đầu chờ, lệnh lw ở phía sau đường đi vẫn có thể tiến tới MEM/WB để tạo dữ liệu; stall không nhất thiết làm mọi tầng dừng.",
   "pitfall": "Không hiểu stall là CPU hỏng hoặc clock ngừng; số nhịp vẫn tăng trong khi lệnh đang chờ."
  }
 },
 {
  "id": "pipe17",
  "c": 12,
  "p": 4,
  "t": "Pipeline rỗng 5 tầng, 20 lệnh, thêm tổng cộng 3 chu kỳ stall. Tổng số chu kỳ?",
  "o": [
   "20",
   "24",
   "27",
   "100"
  ],
  "a": 2,
  "e": "5 + 20 − 1 + 3 = 27.",
  "ex": "Dây chuyền cần 24 nhịp lý tưởng và nghỉ 3 nhịp.",
  "d": [
   "20 thiếu làm đầy và chờ.",
   "24 quên stall.",
   "5 + 20 − 1 + 3 = 27.",
   "100 giả định không chồng lấp.",
   "Đề đủ dữ kiện để chọn «27». 5 + 20 − 1 + 3 = 27."
  ],
  "ref": "[Computer organization] Chapter 12 - Pipeline.docx · Câu 17",
  "lesson": "pipeline-overlap-time",
  "study": {
   "prerequisites": [
    "Với pipeline rỗng k tầng chạy n lệnh, phần lý tưởng cần n+k−1 chu kỳ.",
    "Tổng chu kỳ stall là số nhịp chờ thực sự làm lịch hoàn tất kéo dài thêm."
   ],
   "steps": [
    "Tính lịch lý tưởng cho 20 lệnh qua 5 tầng: 20+5−1=24 chu kỳ.",
    "Đề cho tổng cộng 3 chu kỳ stall, nên cộng 3 đúng một lần.",
    "24+3=27 chu kỳ; chọn 27."
   ],
   "check": "Lệnh đầu và 19 đầu ra sau cần 5+19=24 nhịp khi không chờ; ba nhịp không tạo tiến triển cần thiết dời mốc cuối sang 27.",
   "pitfall": "3 là tổng stall của cả lượt chạy, không phải mỗi lệnh đều chờ 3 nhịp."
  }
 },
 {
  "id": "pipe18",
  "c": 12,
  "p": 4,
  "t": "Pipeline rỗng 5 tầng, nhịp 2 ns, 20 lệnh và 3 nhịp stall mất bao lâu?",
  "o": [
   "40 ns",
   "48 ns",
   "54 ns",
   "60 ns"
  ],
  "a": 2,
  "e": "(5+20−1+3) × 2 = 54 ns.",
  "ex": "Chờ thêm ba nhịp khiến thời gian tăng từ 48 lên 54 ns.",
  "d": [
   "40 bỏ cả làm đầy và chờ.",
   "48 thiếu 6 ns chờ.",
   "(5+20−1+3) × 2 = 54 ns.",
   "60 tương ứng 30 nhịp, dư ba.",
   "Đề đủ dữ kiện để chọn «54 ns». (5+20−1+3) × 2 = 54 ns."
  ],
  "ref": "[Computer organization] Chapter 12 - Pipeline.docx · Câu 18",
  "lesson": "pipeline-overlap-time",
  "study": {
   "prerequisites": [
    "Độ dài nhịp chuyển số chu kỳ thành thời gian bằng phép nhân.",
    "Các nhịp stall vẫn tiêu tốn thời gian như các nhịp xử lý bình thường."
   ],
   "steps": [
    "Phần lý tưởng cần 5+20−1=24 nhịp.",
    "Cộng 3 nhịp chờ thành 27 nhịp tổng.",
    "Nhân nhịp 2 ns: 27×2=54 ns; chọn 54 ns."
   ],
   "check": "Không stall mất 24×2=48 ns; ba nhịp chờ tốn 6 ns, nên 48+6=54 ns.",
   "pitfall": "Cộng trực tiếp số 3 vào 48 ns sẽ trộn chu kỳ với thời gian; phải đổi 3 nhịp thành 6 ns trước."
  }
 },
 {
  "id": "pipe19",
  "c": 12,
  "p": 3,
  "t": "Vì sao pipeline không nhất thiết giảm độ trễ riêng của từng lệnh?",
  "o": [
   "Mỗi lệnh vẫn qua các tầng cần thiết",
   "Không dùng được thanh ghi",
   "Các tầng không thể cùng làm việc",
   "Clock ngừng sau mỗi lệnh"
  ],
  "a": 0,
  "e": "Chồng lấp xảy ra giữa các lệnh khác nhau.",
  "ex": "Mẻ đồ nào cũng phải giặt rồi sấy.",
  "d": [
   "Chồng lấp xảy ra giữa các lệnh khác nhau.",
   "Cần thanh ghi giữa tầng.",
   "Chính các tầng có thể làm song song.",
   "Clock vẫn chạy liên tục.",
   "Đề đủ dữ kiện để chọn «Mỗi lệnh vẫn qua các tầng cần thiết». Chồng lấp xảy ra giữa các lệnh khác nhau."
  ],
  "ref": "[Computer organization] Chapter 12 - Pipeline.docx · Câu 19",
  "lesson": "pipeline-overlap-time",
  "study": {
   "prerequisites": [
    "Độ trễ riêng là thời gian một lệnh ở trong bộ xử lý.",
    "Chồng lấp là để các lệnh khác nhau dùng các tầng khác nhau cùng lúc."
   ],
   "steps": [
    "Pipeline không bỏ công việc lấy lệnh, giải mã, tính toán hay ghi trả mà một lệnh cần.",
    "Nó cho lệnh sau bắt đầu trước khi lệnh trước kết thúc, nên lợi chủ yếu nằm ở nhiều lệnh cùng tiến triển.",
    "Chọn Mỗi lệnh vẫn qua các tầng cần thiết."
   ],
   "check": "Năm tầng 2 ns vẫn cho độ trễ 10 ns một lệnh như năm bước nối tiếp; nếu thêm phụ phí thanh ghi, độ trễ còn có thể tăng.",
   "pitfall": "Tốc độ ra một lệnh mỗi nhịp sau khi đầy không có nghĩa một lệnh riêng chỉ ở trong CPU một nhịp."
  }
 },
 {
  "id": "pipe20",
  "c": 12,
  "p": 4,
  "t": "Pipeline lý tưởng 5 tầng cân bằng, nhịp 2 ns. Khi số lệnh rất lớn, thời gian trung bình mỗi lệnh tiến tới đâu?",
  "o": [
   "2 ns",
   "10 ns",
   "20 ns",
   "0 ns"
  ],
  "a": 0,
  "e": "2(n+4)/n = 2 + 8/n tiến tới 2.",
  "ex": "Với 100 lệnh chỉ còn 2,08 ns/lệnh.",
  "d": [
   "2(n+4)/n = 2 + 8/n tiến tới 2.",
   "10 là độ trễ riêng.",
   "20 gấp đôi độ trễ.",
   "Mỗi lần hoàn tất vẫn cách một nhịp.",
   "Đề đủ dữ kiện để chọn «2 ns». 2(n+4)/n = 2 + 8/n tiến tới 2."
  ],
  "ref": "[Computer organization] Chapter 12 - Pipeline.docx · Câu 20",
  "lesson": "pipeline-clock-performance",
  "study": {
   "prerequisites": [
    "Thời gian trung bình mỗi lệnh của cả lượt chạy bằng tổng thời gian chia số lệnh hoàn tất.",
    "Khi số lệnh tăng rất lớn, một phần làm đầy cố định chia cho số lệnh sẽ tiến gần 0."
   ],
   "steps": [
    "Với n lệnh, 5 tầng và nhịp 2 ns, tổng thời gian lý tưởng là 2(n+4) ns.",
    "Chia cho n được 2(n+4)/n=2+8/n ns/lệnh.",
    "Khi n rất lớn, 8/n tiến tới 0 nên trung bình tiến tới 2 ns/lệnh; chọn 2 ns."
   ],
   "check": "n=100 cho 208/100=2,08 ns/lệnh; n=1000 cho 2008/1000=2,008 ns/lệnh, càng gần 2 từ phía trên.",
   "pitfall": "Đây là trung bình theo cả lượt chạy, không phải độ trễ của từng lệnh; độ trễ lý tưởng một lệnh vẫn 10 ns."
  }
 },
 {
  "id": "cache1",
  "c": 13,
  "p": 3,
  "t": "Hệ phân cấp bộ nhớ giải quyết bài toán gì?",
  "o": [
   "Loại bỏ bộ nhớ",
   "Cân bằng tốc độ, sức chứa và giá",
   "Tăng tần số CPU",
   "Thay hệ điều hành"
  ],
  "a": 1,
  "e": "Dùng tầng nhỏ nhanh phía trên tầng lớn rẻ.",
  "ex": "Đặt sách hay dùng trên bàn, còn lại ở thư viện.",
  "d": [
   "Vẫn cần lưu dữ liệu.",
   "Dùng tầng nhỏ nhanh phía trên tầng lớn rẻ.",
   "Ít chờ không làm đổi tần số.",
   "Hệ điều hành vẫn quản lý trang.",
   "Đề đủ dữ kiện để chọn «Cân bằng tốc độ, sức chứa và giá». Dùng tầng nhỏ nhanh phía trên tầng lớn rẻ."
  ],
  "ref": "[Computer organization] Chapter 13 - Memory access.docx · Câu 1",
  "lesson": "memory-hierarchy-locality",
  "study": {
   "prerequisites": [
    "Bộ nhớ là nơi giữ lệnh và dữ liệu để máy dùng lại.",
    "Dung lượng là lượng dữ liệu chứa được; độ trễ là thời gian chờ một yêu cầu; giá mỗi bit là tiền cho cùng một lượng lưu trữ."
   ],
   "steps": [
    "Muốn CPU ít chờ thì cần tầng nhớ có độ trễ thấp.",
    "Muốn giữ nhiều dữ liệu với tiền vừa phải thì cần tầng có dung lượng lớn, giá mỗi bit thấp.",
    "Ghép tầng nhanh nhỏ với tầng lớn rẻ đáp ứng cả hai nhu cầu; chọn cân bằng tốc độ, sức chứa và giá."
   ],
   "check": "Một cache nhỏ đặt trước RAM lớn cho thấy cả hai tầng vẫn cần thiết: cache giúp truy cập nhanh, RAM chứa phần dữ liệu lớn hơn.",
   "pitfall": "Giảm thời gian CPU đợi dữ liệu không tự làm tăng tần số đồng hồ CPU."
  }
 },
 {
  "id": "cache2",
  "c": 13,
  "p": 4,
  "t": "Tầng nhớ nào thường nhanh nhất?",
  "o": [
   "HDD",
   "RAM chính",
   "Cache",
   "Thanh ghi CPU"
  ],
  "a": 3,
  "e": "Thanh ghi ở ngay trong lõi, cấp toán hạng trực tiếp.",
  "ex": "Cầm bút sẵn nhanh hơn mở ngăn kéo.",
  "d": [
   "Đĩa cần định vị cơ học.",
   "DRAM xa lõi.",
   "Cache thường chậm hơn thanh ghi.",
   "Thanh ghi ở ngay trong lõi, cấp toán hạng trực tiếp.",
   "Đề đủ dữ kiện để chọn «Thanh ghi CPU». Thanh ghi ở ngay trong lõi, cấp toán hạng trực tiếp."
  ],
  "ref": "[Computer organization] Chapter 13 - Memory access.docx · Câu 2",
  "lesson": "memory-hierarchy-locality",
  "study": {
   "prerequisites": [
    "Thanh ghi là chỗ giữ toán hạng nhỏ ngay trong lõi CPU.",
    "Cache giữ bản sao các khối nhớ; RAM là bộ nhớ chính; HDD lưu dữ liệu bằng đĩa quay."
   ],
   "steps": [
    "HDD phải truy xuất thiết bị lưu trữ nên không phải tầng nhanh nhất.",
    "RAM và cache phục vụ dữ liệu cho lõi, còn thanh ghi cấp toán hạng trực tiếp cho phép tính.",
    "Trong bốn lựa chọn, tầng thường có độ trễ thấp nhất là thanh ghi CPU."
   ],
   "check": "Phép cộng hai thanh ghi đã có toán hạng không cần chờ một lần đọc RAM hay HDD.",
   "pitfall": "Cache nhanh so với RAM nhưng vẫn thường chậm hơn truy cập thanh ghi."
  }
 },
 {
  "id": "cache3",
  "c": 13,
  "p": 3,
  "t": "Thứ tự thường gặp từ nhanh đến chậm?",
  "o": [
   "HDD → SSD → RAM → Cache → Thanh ghi",
   "Thanh ghi → Cache → RAM → SSD/HDD",
   "RAM → Thanh ghi → Cache → HDD",
   "Cache → Thanh ghi → RAM → SSD"
  ],
  "a": 1,
  "e": "Tầng sát lõi ưu tiên độ trễ thấp.",
  "ex": "Dữ liệu đi từ ổ qua RAM, cache rồi vào thanh ghi.",
  "d": [
   "Thứ tự ngược.",
   "Tầng sát lõi ưu tiên độ trễ thấp.",
   "RAM không nhanh hơn thanh ghi.",
   "Thanh ghi thường nhanh hơn cache.",
   "Đề đủ dữ kiện để chọn «Thanh ghi → Cache → RAM → SSD/HDD». Tầng sát lõi ưu tiên độ trễ thấp."
  ],
  "ref": "[Computer organization] Chapter 13 - Memory access.docx · Câu 3",
  "lesson": "memory-hierarchy-locality",
  "study": {
   "prerequisites": [
    "Nhanh đến chậm ở đây là thứ tự độ trễ truy cập tăng dần.",
    "Thanh ghi ở lõi; cache đệm dữ liệu; RAM chứa vùng đang làm việc; SSD/HDD lưu lâu dài."
   ],
   "steps": [
    "Đặt thanh ghi trước cache vì toán hạng trong thanh ghi được dùng trực tiếp.",
    "Đặt cache trước RAM vì cache phục vụ các bản sao thường dùng với độ trễ thấp hơn.",
    "Đặt SSD/HDD sau RAM; chọn thứ tự thanh ghi → cache → RAM → SSD/HDD."
   ],
   "check": "Chuỗi đã chọn không có cặp đảo như RAM đứng trước thanh ghi hoặc cache đứng trước thanh ghi.",
   "pitfall": "Đề hỏi tốc độ truy cập thường gặp, không hỏi tầng nào có dung lượng lớn nhất."
  }
 },
 {
  "id": "cache4",
  "c": 13,
  "p": 4,
  "t": "Cache để làm gì?",
  "o": [
   "Lưu tệp vĩnh viễn",
   "Giảm độ trễ truy cập trung bình",
   "Thay mọi thanh ghi",
   "Tăng dung lượng ổ"
  ],
  "a": 1,
  "e": "Cache giữ các khối có thể tái sử dụng.",
  "ex": "Tra liên tục một quyển từ điển trên bàn.",
  "d": [
   "Cache thường mất khi tắt máy.",
   "Cache giữ các khối có thể tái sử dụng.",
   "Lệnh vẫn cần thanh ghi.",
   "Bản sao không tạo dung lượng ổ.",
   "Đề đủ dữ kiện để chọn «Giảm độ trễ truy cập trung bình». Cache giữ các khối có thể tái sử dụng."
  ],
  "ref": "[Computer organization] Chapter 13 - Memory access.docx · Câu 4",
  "lesson": "memory-hierarchy-locality",
  "study": {
   "prerequisites": [
    "Cache là bộ đệm giữ bản sao các khối dữ liệu hay có khả năng được dùng.",
    "Trung bình là tổng thời gian của nhiều lượt chia cho số lượt, nên không phải mọi lượt đều cần nhanh bằng nhau."
   ],
   "steps": [
    "Khi khối đã ở cache, CPU có thể lấy dữ liệu mà không đợi tầng RAM chậm hơn.",
    "Khi khối chưa có, vẫn phải lấy từ tầng dưới; cache không xóa mọi lần chờ.",
    "Nhiều lượt nhanh xen ít lượt chậm làm giảm độ trễ trung bình; chọn mục tiêu đó."
   ],
   "check": "Nếu 90 lượt mất 2 ns và 10 lượt mất 52 ns thì trung bình là 7 ns, thấp hơn 52 ns của mọi lượt đều phải xuống RAM theo mô hình này.",
   "pitfall": "Giữ bản sao dữ liệu không làm tăng dung lượng ổ đĩa hay thay thế các thanh ghi thực hiện lệnh."
  }
 },
 {
  "id": "cache5",
  "c": 13,
  "p": 4,
  "t": "Dùng lại cùng địa chỉ sau ít thời gian minh họa gì?",
  "o": [
   "Spatial locality",
   "Temporal locality",
   "Chạy tuần tự",
   "Địa chỉ ảo"
  ],
  "a": 1,
  "e": "Temporal nói về gần nhau trong thời gian.",
  "ex": "Đọc biến đếm mỗi vòng lặp.",
  "d": [
   "Spatial là địa chỉ lân cận.",
   "Temporal nói về gần nhau trong thời gian.",
   "Chạy tuần tự vẫn có thể không lặp dữ liệu.",
   "Địa chỉ ảo cần dịch địa chỉ.",
   "Đề đủ dữ kiện để chọn «Temporal locality». Temporal nói về gần nhau trong thời gian."
  ],
  "ref": "[Computer organization] Chapter 13 - Memory access.docx · Câu 5",
  "lesson": "memory-hierarchy-locality",
  "study": {
   "prerequisites": [
    "Địa chỉ là số chỉ vị trí dữ liệu trong bộ nhớ.",
    "Cục bộ thời gian là dùng lại cùng dữ liệu sau thời gian ngắn; cục bộ không gian là dùng các địa chỉ gần nhau."
   ],
   "steps": [
    "Đề nói dùng lại cùng địa chỉ, tức vị trí không đổi.",
    "Điểm gần nhau nằm ở thời gian giữa hai lần dùng.",
    "Chọn temporal locality, nghĩa là cục bộ thời gian."
   ],
   "check": "Đọc biến đếm tại địa chỉ 100 rồi lại đọc địa chỉ 100 trong vòng lặp giữ nguyên vị trí, đúng tính thời gian.",
   "pitfall": "Chữ locality không tự có nghĩa là địa chỉ lân cận; cần đọc xem đề lặp cùng địa chỉ hay đổi sang địa chỉ bên cạnh."
  }
 },
 {
  "id": "cache6",
  "c": 13,
  "p": 4,
  "t": "Dùng tiếp địa chỉ gần địa chỉ vừa đọc minh họa gì?",
  "o": [
   "Temporal locality",
   "Spatial locality",
   "Pipeline",
   "Bảo vệ bộ nhớ"
  ],
  "a": 1,
  "e": "Spatial nói về lân cận trong không gian địa chỉ.",
  "ex": "Sau A[0] đọc A[1].",
  "d": [
   "Temporal là dùng lại chính dữ liệu cũ.",
   "Spatial nói về lân cận trong không gian địa chỉ.",
   "Pipeline chồng lấp lệnh.",
   "Bảo vệ kiểm tra quyền.",
   "Đề đủ dữ kiện để chọn «Spatial locality». Spatial nói về lân cận trong không gian địa chỉ."
  ],
  "ref": "[Computer organization] Chapter 13 - Memory access.docx · Câu 6",
  "lesson": "memory-hierarchy-locality",
  "study": {
   "prerequisites": [
    "Không gian địa chỉ là dãy vị trí bộ nhớ được đánh số.",
    "Cục bộ không gian là xu hướng truy cập gần vị trí vừa truy cập; cục bộ thời gian là quay lại cùng vị trí."
   ],
   "steps": [
    "Ở đây địa chỉ tiếp theo gần địa chỉ trước, không yêu cầu trùng địa chỉ.",
    "Sự gần nhau thuộc vị trí trong dãy địa chỉ.",
    "Vì thế chọn spatial locality, tức cục bộ không gian."
   ],
   "check": "Hai phần tử liên tiếp A[0], A[1] nằm sát nhau nếu mảng liên tục, minh họa đúng kiểu đề mô tả.",
   "pitfall": "Pipeline nói về chồng lấp công đoạn thực hiện lệnh, không mô tả khoảng cách địa chỉ."
  }
 },
 {
  "id": "cache7",
  "c": 13,
  "p": 4,
  "t": "Cache hit là gì?",
  "o": [
   "Tìm thấy đúng khối hợp lệ trong cache",
   "Xóa cache",
   "Bắt buộc đọc HDD",
   "Dừng tiến trình"
  ],
  "a": 0,
  "e": "Hit khi dòng được index chọn (ánh xạ trực tiếp), hoặc một way trong tập được index chọn (ánh xạ theo tập), có valid=1 và tag khớp tag của địa chỉ yêu cầu. Fully associative chỉ có một tập nên có thể kiểm mọi dòng trong tập duy nhất đó.",
  "ex": "Mở đúng sách đã đặt trên bàn.",
  "d": [
   "Hit khi dòng được index chọn (ánh xạ trực tiếp), hoặc một way trong tập được index chọn (ánh xạ theo tập), có valid=1 và tag khớp tag của địa chỉ yêu cầu. Fully associative chỉ có một tập nên có thể kiểm mọi dòng trong tập duy nhất đó.",
   "Xóa hoặc vô hiệu hóa dòng làm dữ liệu không còn sẵn hợp lệ.",
   "Hit tại tầng đang xét không bắt buộc đọc HDD hay tầng dưới.",
   "Hit cho phép CPU tiếp tục dùng dữ liệu, không phải dừng tiến trình.",
   "Chọn tìm thấy đúng khối hợp lệ trong cache: chỉ xét dòng hoặc tập mà địa chỉ được ánh xạ tới, rồi yêu cầu valid=1 và tag khớp; fully associative xét mọi dòng trong tập duy nhất."
  ],
  "ref": "[Computer organization] Chapter 13 - Memory access.docx · Câu 7",
  "lesson": "memory-hit-amat",
  "study": {
   "prerequisites": [
    "Dòng cache là một chỗ chứa khối dữ liệu cùng thông tin nhận dạng.",
    "Tag là nhãn nhận ra khối; bit valid bằng 1 nghĩa là dòng có nội dung hợp lệ."
   ],
   "steps": [
    "Xác định phạm vi tìm theo địa chỉ: ánh xạ trực tiếp kiểm dòng do index chọn; ánh xạ theo tập kiểm các way trong tập do index chọn; fully associative kiểm mọi dòng trong tập duy nhất.",
    "Trong đúng phạm vi đó, tìm dòng có valid=1 và tag trùng tag của địa chỉ đang hỏi.",
    "Khi có dòng thỏa cả phạm vi, valid và tag, đó là cache hit; chọn tìm thấy đúng khối hợp lệ trong cache."
   ],
   "check": "Dòng valid=0 dù có tag giống vẫn không cho hit; dòng valid=1 có tag khác cũng không cho hit. Với cache nhiều tập, tag giống ở tập khác không đủ vì index đã chọn một tập cụ thể.",
   "pitfall": "Không tìm tag tùy ý trên toàn cache khi ánh xạ chỉ cho phép một dòng hoặc một tập; trong phạm vi hợp lệ, valid phải bằng 1 và tag phải khớp."
  }
 },
 {
  "id": "cache8",
  "c": 13,
  "p": 4,
  "t": "Cache miss khi đọc dẫn đến điều gì thông thường?",
  "o": [
   "Có ngay dữ liệu tại tầng này",
   "Phải hỏi tầng dưới",
   "CPU dừng hẳn",
   "Cache lập tức đầy"
  ],
  "a": 1,
  "e": "Không có bản hợp lệ nên cần lấy khối ở nơi khác.",
  "ex": "L1 thiếu thì hỏi L2.",
  "d": [
   "Đó là hit.",
   "Không có bản hợp lệ nên cần lấy khối ở nơi khác.",
   "Thường chỉ phải đợi.",
   "Miss xảy ra cả khi cache rỗng.",
   "Đề đủ dữ kiện để chọn «Phải hỏi tầng dưới». Không có bản hợp lệ nên cần lấy khối ở nơi khác."
  ],
  "ref": "[Computer organization] Chapter 13 - Memory access.docx · Câu 8",
  "lesson": "memory-hit-amat",
  "study": {
   "prerequisites": [
    "Cache miss là không tìm được bản dữ liệu hợp lệ tại tầng đang xét.",
    "Tầng dưới là nơi tiếp theo được hỏi, ví dụ L2 sau L1 hoặc RAM sau cache cuối."
   ],
   "steps": [
    "Yêu cầu đọc không có khối hợp lệ trong cache hiện tại.",
    "Bộ nhớ phải tiếp tục tìm khối ở tầng dưới, chẳng hạn L1 miss thì hỏi L2.",
    "Chọn phải hỏi tầng dưới; việc đợi dữ liệu không có nghĩa CPU dừng hẳn."
   ],
   "check": "Cache vừa khởi tạo rỗng vẫn phục vụ được chương trình bằng cách nạp khối khi miss, nên miss không đồng nghĩa cache đầy hoặc máy hỏng.",
   "pitfall": "Tầng dưới của L1 thường là L2, không nhất thiết là ổ đĩa."
  }
 },
 {
  "id": "cache9",
  "c": 13,
  "p": 4,
  "t": "Hit rate 90% cho miss rate bao nhiêu?",
  "o": [
   "1%",
   "5%",
   "10%",
   "90%"
  ],
  "a": 2,
  "e": "Tổng hit và miss bằng 100%.",
  "ex": "100 lượt có 90 trúng còn 10 trượt.",
  "d": [
   "1% đòi hit 99%.",
   "5% đòi hit 95%.",
   "Tổng hit và miss bằng 100%.",
   "90% là phần trúng.",
   "Đề đủ dữ kiện để chọn «10%». Tổng hit và miss bằng 100%."
  ],
  "ref": "[Computer organization] Chapter 13 - Memory access.docx · Câu 9",
  "lesson": "memory-hit-amat",
  "study": {
   "prerequisites": [
    "Hit rate là số lượt trúng chia tổng số lượt truy cập.",
    "Miss rate là số lượt trượt chia cùng tổng số lượt; một lượt thuộc đúng một trong hai loại."
   ],
   "steps": [
    "Lấy tổng tỷ lệ hit và miss bằng 100%.",
    "Trừ tỷ lệ hit 90%: miss=100%−90%=10%.",
    "Chọn miss rate bằng 10%."
   ],
   "check": "Với 100 lượt, 90 hit để lại đúng 10 miss; 90+10=100.",
   "pitfall": "Dùng 90% làm miss rate sẽ đếm phần trúng thêm lần nữa."
  }
 },
 {
  "id": "cache10",
  "c": 13,
  "p": 3,
  "t": "Độ trễ truy cập nhớ đo gì?",
  "o": [
   "Dung lượng",
   "Thời gian chờ lấy dữ liệu",
   "Số thanh RAM",
   "Lượng dữ liệu đã lưu"
  ],
  "a": 1,
  "e": "Latency đo thời gian đáp ứng một yêu cầu.",
  "ex": "Chờ 50 ns để nhận dữ liệu.",
  "d": [
   "Dung lượng đo bằng byte.",
   "Latency đo thời gian đáp ứng một yêu cầu.",
   "Số thanh chưa nói thời gian.",
   "Dữ liệu đang chứa đo bằng byte.",
   "Đề đủ dữ kiện để chọn «Thời gian chờ lấy dữ liệu». Latency đo thời gian đáp ứng một yêu cầu."
  ],
  "ref": "[Computer organization] Chapter 13 - Memory access.docx · Câu 10",
  "lesson": "memory-hit-amat",
  "study": {
   "prerequisites": [
    "Độ trễ là thời gian từ lúc gửi yêu cầu đến lúc nhận được đáp ứng.",
    "Dung lượng đo bằng byte, còn thời gian có thể đo bằng giây hoặc ns; 1 ns là một phần tỷ giây."
   ],
   "steps": [
    "Đọc từ khóa độ trễ truy cập, tức chờ một yêu cầu bộ nhớ được đáp ứng.",
    "Đại lượng phải là thời gian, chẳng hạn 50 ns.",
    "Chọn thời gian chờ lấy dữ liệu; dung lượng, số thanh RAM và lượng dữ liệu đã lưu không phải thời gian."
   ],
   "check": "Một RAM 8 GiB và một RAM 16 GiB có thể có độ trễ tương tự; số byte không tự xác định thời gian chờ.",
   "pitfall": "Độ trễ một yêu cầu và băng thông nhiều byte mỗi giây là hai đại lượng khác nhau."
  }
 },
 {
  "id": "cache11",
  "c": 14,
  "p": 3,
  "t": "Bộ nhớ ảo hỗ trợ cách làm nào?",
  "o": [
   "Dùng ổ lưu trữ hỗ trợ các trang chưa ở RAM",
   "Thêm thanh ghi",
   "Tạo cache nhanh hơn",
   "Thay hoàn toàn RAM"
  ],
  "a": 0,
  "e": "Ánh xạ trang cho phép chỉ giữ phần cần thiết ở RAM và có thể dùng ổ đĩa làm vùng hỗ trợ.",
  "ex": "Cất trang ít dùng để dành chỗ cho ứng dụng khác.",
  "d": [
   "Ánh xạ trang cho phép chỉ giữ phần cần thiết ở RAM và có thể dùng ổ đĩa làm vùng hỗ trợ.",
   "Không đổi số thanh ghi.",
   "Ổ đĩa chậm hơn RAM.",
   "CPU vẫn cần bộ nhớ vật lý.",
   "Đề đủ dữ kiện để chọn «Dùng ổ lưu trữ hỗ trợ các trang chưa ở RAM». Ánh xạ trang cho phép chỉ giữ phần cần thiết ở RAM và có thể dùng ổ đĩa làm vùng hỗ trợ."
  ],
  "ref": "[Computer organization] Chapter 13 - Memory access.docx · Câu 11",
  "lesson": "memory-virtual-translation",
  "study": {
   "prerequisites": [
    "Địa chỉ ảo là địa chỉ chương trình sử dụng; địa chỉ vật lý chỉ nơi dữ liệu thực sự ở RAM.",
    "Trang là một khối địa chỉ; hệ điều hành có thể giữ trang đang cần trong RAM và dùng tệp hoặc vùng hoán đổi để hỗ trợ trang khác."
   ],
   "steps": [
    "Bộ nhớ ảo tách không gian chương trình nhìn thấy khỏi các vị trí RAM đang có.",
    "Với phân trang theo nhu cầu, chỉ các trang hiện cần mới phải hiện diện trong RAM; các trang khác có thể được hỗ trợ bởi ổ lưu trữ.",
    "Chọn dùng ổ lưu trữ hỗ trợ các trang chưa ở RAM; việc thực thi vẫn cần RAM."
   ],
   "check": "Một trang lấy từ tệp trên SSD phải được đưa vào khung RAM trước khi CPU dùng qua ánh xạ hiện diện, nên SSD không thay hoàn toàn RAM.",
   "pitfall": "Không phải mọi page fault đều đọc ổ đĩa: có thể cấp trang toàn số 0 hoặc xử lý trang chia sẻ khi ghi."
  }
 },
 {
  "id": "cache12",
  "c": 14,
  "p": 4,
  "t": "Mục tiêu của bộ nhớ ảo?",
  "o": [
   "Tăng tần số",
   "Cung cấp không gian địa chỉ logic và quản lý bộ nhớ",
   "Bỏ ổ lưu trữ",
   "Tăng số lõi"
  ],
  "a": 1,
  "e": "Hệ điều hành tạo ánh xạ riêng cho từng tiến trình.",
  "ex": "Hai ứng dụng cùng dùng địa chỉ ảo 4096 nhưng dữ liệu khác nhau.",
  "d": [
   "Clock không đổi.",
   "Hệ điều hành tạo ánh xạ riêng cho từng tiến trình.",
   "Có thể vẫn dùng vùng hoán đổi.",
   "Không tạo thêm phần cứng.",
   "Đề đủ dữ kiện để chọn «Cung cấp không gian địa chỉ logic và quản lý bộ nhớ». Hệ điều hành tạo ánh xạ riêng cho từng tiến trình."
  ],
  "ref": "[Computer organization] Chapter 13 - Memory access.docx · Câu 12",
  "lesson": "memory-virtual-translation",
  "study": {
   "prerequisites": [
    "Tiến trình là một chương trình đang chạy với trạng thái và không gian địa chỉ riêng.",
    "Ánh xạ là quy tắc ghép địa chỉ ảo của tiến trình với nơi chứa dữ liệu vật lý và quyền truy cập."
   ],
   "steps": [
    "Mỗi chương trình dùng địa chỉ logic của chính nó thay vì tự chọn vị trí RAM toàn máy.",
    "Hệ điều hành và phần cứng dùng ánh xạ để quản lý vị trí, sự hiện diện và quyền của các trang.",
    "Chọn cung cấp không gian địa chỉ logic và quản lý bộ nhớ; số lõi hay tần số CPU không do ánh xạ quyết định."
   ],
   "check": "Hai tiến trình đều đọc địa chỉ ảo 4096 nhưng có thể được dịch tới hai khung khác nhau, chứng minh địa chỉ logic không phải vị trí RAM chung cố định.",
   "pitfall": "Đừng chỉ hiểu bộ nhớ ảo là thêm dung lượng bằng ổ đĩa; không gian địa chỉ và cách quản lý mới là mục tiêu tổng quát."
  }
 },
 {
  "id": "cache13",
  "c": 14,
  "p": 3,
  "t": "Trang bộ nhớ ảo là gì?",
  "o": [
   "Khối địa chỉ ảo có kích thước xác định",
   "Thanh ghi",
   "Chỉ một dòng cache",
   "Một lõi CPU"
  ],
  "a": 0,
  "e": "Trang ảo được ánh xạ tới khung trang vật lý.",
  "ex": "Trang 4 KiB gồm 4096 byte.",
  "d": [
   "Trang ảo được ánh xạ tới khung trang vật lý.",
   "Thanh ghi chứa toán hạng.",
   "Dòng cache thường nhỏ hơn nhiều.",
   "Lõi thực thi lệnh.",
   "Đề đủ dữ kiện để chọn «Khối địa chỉ ảo có kích thước xác định». Trang ảo được ánh xạ tới khung trang vật lý."
  ],
  "ref": "[Computer organization] Chapter 13 - Memory access.docx · Câu 13",
  "lesson": "memory-virtual-translation",
  "study": {
   "prerequisites": [
    "Địa chỉ theo byte gán một số cho mỗi byte.",
    "Trang là một khối trong không gian địa chỉ ảo; khung trang là chỗ cùng kích thước trong RAM để chứa trang hiện diện."
   ],
   "steps": [
    "Trang phải gồm một nhóm địa chỉ ảo có kích thước xác định.",
    "Ví dụ trang 4 KiB gồm 4096 vị trí byte, khác thanh ghi hay lõi xử lý.",
    "Chọn khối địa chỉ ảo có kích thước xác định; khi hiện diện nó được ánh xạ vào một khung vật lý."
   ],
   "check": "Với trang 4096 byte, các địa chỉ 0 đến 4095 cùng thuộc trang 0, địa chỉ 4096 bắt đầu trang 1.",
   "pitfall": "Dòng cache và trang đều là khối nhưng phục vụ mục đích khác nhau và thường có kích thước rất khác."
  }
 },
 {
  "id": "cache14",
  "c": 14,
  "p": 4,
  "t": "Điều nào gây page fault khi đọc một trang hợp lệ chưa hiện diện?",
  "o": [
   "ALU cộng sai",
   "Trang cần dùng chưa ở RAM",
   "Bộ điều khiển cache hỏng",
   "Lệnh sai định dạng"
  ],
  "a": 1,
  "e": "Hệ điều hành nhận ngoại lệ và có thể nạp trang rồi thử lại.",
  "ex": "Mở lại ứng dụng lâu không dùng có thể phải chờ lấy trang.",
  "d": [
   "Lỗi tính toán thuộc nhóm khác.",
   "Hệ điều hành nhận ngoại lệ và có thể nạp trang rồi thử lại.",
   "Cache miss không đồng nghĩa page fault.",
   "Lệnh sai mã có thể gây ngoại lệ lệnh.",
   "Đề đủ dữ kiện để chọn «Trang cần dùng chưa ở RAM». Hệ điều hành nhận ngoại lệ và có thể nạp trang rồi thử lại."
  ],
  "ref": "[Computer organization] Chapter 13 - Memory access.docx · Câu 14",
  "lesson": "memory-virtual-translation",
  "study": {
   "prerequisites": [
    "Trang hợp lệ là trang thuộc vùng tiến trình được phép dùng theo điều kiện đề.",
    "Trang chưa hiện diện là trang chưa có khung RAM sẵn cho truy cập; page fault là ngoại lệ cần hệ điều hành xử lý."
   ],
   "steps": [
    "Đề đã cho thao tác đọc một trang hợp lệ nhưng chưa hiện diện.",
    "Khi dịch địa chỉ, phần cứng phát hiện trang không sẵn trong RAM và báo page fault.",
    "Chọn trang cần dùng chưa ở RAM; hệ điều hành có thể chuẩn bị trang, cập nhật ánh xạ rồi cho thử lại."
   ],
   "check": "Nếu trang đã ở RAM nhưng dữ liệu chưa có trong cache thì chỉ cần nạp khối cache, không có lý do phát sinh page fault vì thiếu trang.",
   "pitfall": "Ngoài phạm vi giả thiết này, vi phạm quyền hoặc địa chỉ không hợp lệ cũng có thể gây ngoại lệ trang; không suy rằng mọi page fault đều cứu được bằng nạp từ đĩa."
  }
 },
 {
  "id": "cache15",
  "c": 14,
  "p": 4,
  "t": "Khối nào hỗ trợ dịch địa chỉ ảo sang vật lý?",
  "o": [
   "ALU",
   "MMU",
   "GPU",
   "PSU"
  ],
  "a": 1,
  "e": "MMU dùng thông tin ánh xạ trang để tìm khung.",
  "ex": "Tra phòng học theo mã lớp trong thời khóa biểu.",
  "d": [
   "ALU có thể tính địa chỉ ảo.",
   "MMU dùng thông tin ánh xạ trang để tìm khung.",
   "GPU xử lý đồ họa.",
   "PSU cấp điện.",
   "Đề đủ dữ kiện để chọn «MMU». MMU dùng thông tin ánh xạ trang để tìm khung."
  ],
  "ref": "[Computer organization] Chapter 13 - Memory access.docx · Câu 15",
  "lesson": "memory-virtual-translation",
  "study": {
   "prerequisites": [
    "Dịch địa chỉ là biến địa chỉ ảo thành địa chỉ vật lý theo ánh xạ trang.",
    "MMU là phần cứng quản lý bộ nhớ, dùng thông tin dịch và quyền; ALU thực hiện phép tính số học và logic."
   ],
   "steps": [
    "Xác định việc đề hỏi là dịch địa chỉ, không phải cộng số hay cấp điện.",
    "MMU lấy ánh xạ số trang ảo sang số khung vật lý và kiểm tra quyền.",
    "Ghép khung với độ dời để truy cập RAM; chọn MMU."
   ],
   "check": "Nếu địa chỉ ảo có trang 2, độ dời 5 và bảng trang cho trang 2 vào khung 9 thì MMU dùng khung 9, vẫn giữ độ dời 5.",
   "pitfall": "ALU có thể tính địa chỉ hiệu dụng của lệnh nhưng không thay chức năng dịch trang của MMU."
  }
 },
 {
  "id": "cache16",
  "c": 14,
  "p": 2,
  "t": "MMU viết đầy đủ là gì?",
  "o": [
   "Memory Management Unit",
   "Main Memory Utility",
   "Memory Mapping User",
   "Machine Management Unit"
  ],
  "a": 0,
  "e": "Tên gọi chỉ đơn vị quản lý bộ nhớ.",
  "ex": "MMU kiểm tra quyền khi dịch địa chỉ.",
  "d": [
   "Tên gọi chỉ đơn vị quản lý bộ nhớ.",
   "Utility gợi chương trình tiện ích.",
   "User là người dùng.",
   "Machine chỉ cả máy.",
   "Đề đủ dữ kiện để chọn «Memory Management Unit». Tên gọi chỉ đơn vị quản lý bộ nhớ."
  ],
  "ref": "[Computer organization] Chapter 13 - Memory access.docx · Câu 16",
  "lesson": "memory-virtual-translation",
  "study": {
   "prerequisites": [
    "Memory nghĩa là bộ nhớ; management nghĩa là quản lý; unit nghĩa là đơn vị hay bộ phận.",
    "MMU là phần cứng hỗ trợ dịch địa chỉ và kiểm tra quyền truy cập bộ nhớ."
   ],
   "steps": [
    "Ghép chữ M đầu với Memory, tức bộ nhớ.",
    "Ghép chữ M thứ hai với Management, tức quản lý.",
    "Ghép U với Unit; chọn tên đầy đủ Memory Management Unit."
   ],
   "check": "Dịch ngược tên thành đơn vị quản lý bộ nhớ khớp việc MMU dịch địa chỉ và kiểm tra quyền của trang.",
   "pitfall": "Main Memory Utility cũng có chữ đầu M M U nhưng utility là tiện ích, không phải tên bộ phận này."
  }
 },
 {
  "id": "cache17",
  "c": 14,
  "p": 4,
  "t": "TLB lưu gì?",
  "o": [
   "Các bản dịch địa chỉ vừa dùng",
   "Tệp cá nhân",
   "Dung lượng bổ sung của cache dữ liệu",
   "Phép cộng"
  ],
  "a": 0,
  "e": "TLB lưu ánh xạ trang tới khung và thông tin quyền.",
  "ex": "Nhớ số phòng sau lần tra đầu tiên.",
  "d": [
   "TLB lưu ánh xạ trang tới khung và thông tin quyền.",
   "Tệp nằm trên thiết bị lưu trữ.",
   "TLB chứa bản dịch thay vì nội dung trang.",
   "ALU tính số học.",
   "Đề đủ dữ kiện để chọn «Các bản dịch địa chỉ vừa dùng». TLB lưu ánh xạ trang tới khung và thông tin quyền."
  ],
  "ref": "[Computer organization] Chapter 13 - Memory access.docx · Câu 17",
  "lesson": "memory-virtual-translation",
  "study": {
   "prerequisites": [
    "Một bản dịch ghi số trang ảo tương ứng số khung vật lý và các quyền liên quan.",
    "TLB là bộ đệm các bản dịch để tránh phải tra bảng trang đầy đủ ở mỗi lần truy cập."
   ],
   "steps": [
    "CPU cần biết trang ảo đang hỏi nằm ở khung vật lý nào.",
    "Nếu bản dịch đã nằm trong TLB, MMU có thể dùng nó thay cho việc đi tra bảng trang.",
    "Vì vậy TLB lưu các bản dịch địa chỉ vừa dùng, không chứa nội dung tệp hay kết quả phép cộng."
   ],
   "check": "Hai địa chỉ 4096 và 4100 với trang 4 KiB có chung số trang ảo 1, nên có thể dùng chung một bản dịch TLB dù đọc hai byte khác vị trí.",
   "pitfall": "TLB miss chỉ thiếu bản dịch trong bộ đệm; trang vẫn có thể đang ở RAM và được tìm thấy bằng bảng trang."
  }
 },
 {
  "id": "cache18",
  "c": 13,
  "p": 4,
  "t": "Tra cache 2 ns, hit 90%, mỗi miss cần thêm 50 ns vào RAM. AMAT bằng bao nhiêu?",
  "o": [
   "5 ns",
   "7 ns",
   "52 ns",
   "50 ns"
  ],
  "a": 1,
  "e": "2 + 0,1 × 50 = 7 ns.",
  "ex": "100 lượt tốn 200 ns kiểm tra và 500 ns phạt.",
  "d": [
   "5 chỉ tính phần phạt.",
   "2 + 0,1 × 50 = 7 ns.",
   "52 là thời gian của một lần trượt.",
   "50 là riêng thời gian RAM.",
   "Đề đủ dữ kiện để chọn «7 ns». 2 + 0,1 × 50 = 7 ns."
  ],
  "ref": "[Computer organization] Chapter 13 - Memory access.docx · Câu 18",
  "lesson": "memory-hit-amat",
  "study": {
   "prerequisites": [
    "AMAT là thời gian truy cập trung bình trên nhiều lượt đọc.",
    "Hit time 2 ns được trả ở mỗi lượt; miss penalty 50 ns là phần chờ thêm chỉ trả khi trượt.",
    "90% viết thành 0,9; phần còn lại là 0,1 tức 10%."
   ],
   "steps": [
    "Tính miss rate=1−0,9=0,1.",
    "Phần chờ thêm trung bình là 0,1×50=5 ns.",
    "Cộng thời gian tra cache ở mọi lượt: AMAT=2+5=7 ns.",
    "Chọn 7 ns; một lượt miss riêng lẻ mất 2+50=52 ns."
   ],
   "check": "Tính độc lập theo hai nhóm: 90 lượt hit mất 90×2=180 ns, 10 lượt miss mất 10×52=520 ns; (180+520)/100=7 ns.",
   "pitfall": "Không dùng 0,9×2+0,1×50 vì 50 ns là phần thêm, còn tổng thời gian một miss là 52 ns."
  }
 },
 {
  "id": "cache19",
  "c": 13,
  "p": 3,
  "t": "Dạng đọc nào tận dụng tốt tính cục bộ không gian?",
  "o": [
   "Duyệt tuần tự mảng liên tiếp",
   "Đọc ngẫu nhiên toàn bộ nhớ",
   "Chỉ đọc một thanh ghi",
   "Lặp đúng một biến"
  ],
  "a": 0,
  "e": "Một khối có thể chứa nhiều phần tử lân cận.",
  "ex": "Nạp A[0] có thể lấy theo A[1].",
  "d": [
   "Một khối có thể chứa nhiều phần tử lân cận.",
   "Ngẫu nhiên dễ nhảy sang khối khác.",
   "Thanh ghi không minh họa khối nhớ.",
   "Lặp một biến minh họa cục bộ thời gian.",
   "Đề đủ dữ kiện để chọn «Duyệt tuần tự mảng liên tiếp». Một khối có thể chứa nhiều phần tử lân cận."
  ],
  "ref": "[Computer organization] Chapter 13 - Memory access.docx · Câu 19",
  "lesson": "memory-hierarchy-locality",
  "study": {
   "prerequisites": [
    "Mảng liên tiếp đặt các phần tử kế nhau trong bộ nhớ.",
    "Một block cache chứa nhiều byte liền nhau; cục bộ không gian tận dụng các địa chỉ gần nhau."
   ],
   "steps": [
    "Duyệt tuần tự đọc A[0] rồi A[1], A[2] nên các địa chỉ ở gần nhau.",
    "Nạp block chứa A[0] có thể đã lấy theo những phần tử kế tiếp, giảm các lần phải xuống tầng dưới.",
    "Chọn duyệt tuần tự mảng liên tiếp; lặp đúng một biến là cục bộ thời gian."
   ],
   "check": "Nếu phần tử 4 byte và block 16 byte, A[0] bắt đầu đúng đầu block thì A[0] đến A[3] cùng nằm trong block đó.",
   "pitfall": "Chỉ đọc ngẫu nhiên nhiều nơi không đảm bảo dùng các byte đã được nạp kèm trong cùng block."
  }
 },
 {
  "id": "cache20",
  "c": 13,
  "p": 3,
  "t": "Hệ phân cấp bộ nhớ có đặc điểm nào?",
  "o": [
   "Tầng nhanh luôn lớn và rẻ hơn",
   "Phối hợp nhiều mức để cân bằng giá, dung lượng và tốc độ",
   "Mọi tầng có cùng độ trễ",
   "RAM luôn nhanh hơn thanh ghi"
  ],
  "a": 1,
  "e": "Dữ liệu hay dùng được giữ ở tầng nhanh, nhỏ và đắt hơn trên mỗi bit.",
  "ex": "L1 nhỏ vẫn hữu ích nếu vòng lặp dùng đi dùng lại vài biến.",
  "d": [
   "SRAM thường đắt hơn DRAM mỗi bit.",
   "Dữ liệu hay dùng được giữ ở tầng nhanh, nhỏ và đắt hơn trên mỗi bit.",
   "Nếu cùng độ trễ sẽ mất lợi thế cache.",
   "Thanh ghi sát ALU hơn RAM.",
   "Đề đủ dữ kiện để chọn «Phối hợp nhiều mức để cân bằng giá, dung lượng và tốc độ». Dữ liệu hay dùng được giữ ở tầng nhanh, nhỏ và đắt hơn trên mỗi bit."
  ],
  "ref": "[Computer organization] Chapter 13 - Memory access.docx · Câu 20",
  "lesson": "memory-hierarchy-locality",
  "study": {
   "prerequisites": [
    "Giá mỗi bit so sánh chi phí cho cùng lượng thông tin, không phải tổng giá một thiết bị.",
    "Tầng nhanh thường nhỏ và đắt mỗi bit; tầng thấp thường lớn hơn và chậm hơn."
   ],
   "steps": [
    "Một tầng vừa lớn, rẻ và nhanh nhất không phải cách bộ nhớ thông thường được xây dựng.",
    "Giữ dữ liệu hay dùng ở tầng nhanh nhỏ, phần lớn dữ liệu ở tầng lớn rẻ hơn.",
    "Chọn phối hợp nhiều mức để cân bằng giá, dung lượng và tốc độ."
   ],
   "check": "Một L1 nhỏ vẫn giúp vòng lặp dùng lại vài biến, trong khi RAM lớn giữ những phần chương trình chưa được dùng tới.",
   "pitfall": "Tổng giá của một thanh RAM lớn có thể cao hơn một cache nhỏ; điều cần so sánh là giá trên mỗi bit."
  }
 },
 {
  "id": "b1-1",
  "c": 1,
  "p": 3,
  "t": "Hệ đếm nào chỉ sử dụng hai chữ số 0 và 1?",
  "o": [
   "Thập phân",
   "Nhị phân",
   "Bát phân",
   "Thập lục phân"
  ],
  "a": 1,
  "e": "Hệ nhị phân có cơ số 2 nên chỉ có hai chữ số hợp lệ: 0 và 1.",
  "ex": "",
  "d": [
   "Có 10 chữ số",
   "Hệ nhị phân có cơ số 2 nên chỉ có hai chữ số hợp lệ: 0 và 1.",
   "Có thêm 2 đến 7",
   "Có cả chữ A đến F",
   "Đề đủ dữ kiện để chọn «Nhị phân». Hệ nhị phân có cơ số 2 nên chỉ có hai chữ số hợp lệ: 0 và 1."
  ],
  "ref": "Chuong_1_Number_Systems_and_Codes.docx · Câu 1",
  "lesson": "numbers-foundation",
  "study": {
   "prerequisites": [
    "Cơ số là số ký hiệu chữ số dùng trong hệ đếm.",
    "Nhị phân là hệ cơ số 2, dùng các chữ số 0 và 1."
   ],
   "steps": [
    "Đề cho đúng hai ký hiệu là 0 và 1.",
    "Đối chiếu: thập phân dùng 0–9, bát phân dùng 0–7, hex dùng 0–9 và A–F.",
    "Chỉ nhị phân dùng đúng tập 0, 1 nên chọn Nhị phân."
   ],
   "check": "Cả 0 và 1 đều hợp lệ trong nhị phân; mọi chữ số từ 2 trở lên đều không hợp lệ.",
   "pitfall": "Thấy các số 0 và 1 cũng xuất hiện trong hệ 10 rồi chọn thập phân, quên từ ‘chỉ’."
  }
 },
 {
  "id": "b1-2",
  "c": 1,
  "p": 3,
  "t": "Cơ số của hệ đếm thập phân là bao nhiêu?",
  "o": [
   "2",
   "8",
   "10",
   "16"
  ],
  "a": 2,
  "e": "Hệ thập phân sử dụng 10 chữ số từ 0 đến 9, vì vậy cơ số là 10.",
  "ex": "",
  "d": [
   "Đây là nhị phân",
   "Đây là bát phân",
   "Hệ thập phân sử dụng 10 chữ số từ 0 đến 9, vì vậy cơ số là 10.",
   "Đây là hex",
   "Đề đủ dữ kiện để chọn «10». Hệ thập phân sử dụng 10 chữ số từ 0 đến 9, vì vậy cơ số là 10."
  ],
  "ref": "Chuong_1_Number_Systems_and_Codes.docx · Câu 2",
  "lesson": "numbers-foundation",
  "study": {
   "prerequisites": [
    "Thập phân là hệ dùng các chữ số 0 đến 9.",
    "Cơ số đếm số ký hiệu hợp lệ, có tính cả chữ số 0."
   ],
   "steps": [
    "Liệt kê chữ số thập phân: 0, 1, 2, 3, 4, 5, 6, 7, 8, 9.",
    "Đếm được 10 ký hiệu khác nhau.",
    "Vì cơ số bằng số ký hiệu nên chọn 10."
   ],
   "check": "Sau 9 phải viết 10, nghĩa là chuyển sang hàng chục; mỗi chục chứa 10 đơn vị.",
   "pitfall": "Chọn 9 vì đó là chữ số lớn nhất, quên rằng 0 cũng là một chữ số."
  }
 },
 {
  "id": "b1-3",
  "c": 1,
  "p": 3,
  "t": "Cơ số của hệ đếm thập lục phân là bao nhiêu?",
  "o": [
   "2",
   "8",
   "10",
   "16"
  ],
  "a": 3,
  "e": "Hệ thập lục phân (hexadecimal) có cơ số 16, dùng 0–9 và A–F.",
  "ex": "",
  "d": [
   "Đây là nhị phân",
   "Đây là bát phân",
   "Đây là thập phân",
   "Hệ thập lục phân (hexadecimal) có cơ số 16, dùng 0–9 và A–F.",
   "Đề đủ dữ kiện để chọn «16». Hệ thập lục phân (hexadecimal) có cơ số 16, dùng 0–9 và A–F."
  ],
  "ref": "Chuong_1_Number_Systems_and_Codes.docx · Câu 3",
  "lesson": "numbers-foundation",
  "study": {
   "prerequisites": [
    "Hex hay thập lục phân là một hệ đếm theo vị trí.",
    "A đến F trong hex biểu diễn sáu giá trị 10 đến 15."
   ],
   "steps": [
    "Nhóm 0 đến 9 có 10 chữ số.",
    "Nhóm A, B, C, D, E, F có 6 chữ số nữa.",
    "Tổng số ký hiệu là 10 + 6 = 16; chọn cơ số 16."
   ],
   "check": "Chữ số lớn nhất F có giá trị 15; cơ số lớn hơn giá trị chữ số lớn nhất một đơn vị: 15 + 1 = 16.",
   "pitfall": "Chọn 10 vì chỉ đếm các ký hiệu dạng số và bỏ sáu chữ cái."
  }
 },
 {
  "id": "b1-4",
  "c": 1,
  "p": 3,
  "t": "Hệ đếm bát phân sử dụng những chữ số nào?",
  "o": [
   "0–7",
   "0–8",
   "0–9",
   "0–15"
  ],
  "a": 0,
  "e": "Cơ số 8 nên các chữ số hợp lệ là 0 đến 7; chữ số 8 không hợp lệ.",
  "ex": "",
  "d": [
   "Cơ số 8 nên các chữ số hợp lệ là 0 đến 7; chữ số 8 không hợp lệ.",
   "8 phải chuyển lên hàng kế",
   "9 đã vượt 7",
   "16 giá trị cần cơ số 16",
   "Đề đủ dữ kiện để chọn «0–7». Cơ số 8 nên các chữ số hợp lệ là 0 đến 7; chữ số 8 không hợp lệ."
  ],
  "ref": "Chuong_1_Number_Systems_and_Codes.docx · Câu 4",
  "lesson": "numbers-foundation",
  "study": {
   "prerequisites": [
    "Bát phân có cơ số 8.",
    "Cơ số b dùng các chữ số có giá trị từ 0 đến b − 1."
   ],
   "steps": [
    "Cơ số 8 cần đúng 8 ký hiệu chữ số.",
    "Bắt đầu từ 0, tám ký hiệu là 0, 1, 2, 3, 4, 5, 6, 7.",
    "Vì vậy chọn 0–7; số 8 phải viết thành 10₈."
   ],
   "check": "Tập 0–7 có 7 − 0 + 1 = 8 phần tử, đúng cơ số.",
   "pitfall": "Chọn 0–8: tập đó có 9 ký hiệu nên không phải bát phân."
  }
 },
 {
  "id": "b1-5",
  "c": 1,
  "p": 3,
  "t": "Số nhị phân 1010 tương ứng với số thập phân nào?",
  "o": [
   "8",
   "10",
   "12",
   "14"
  ],
  "a": 1,
  "e": "1010₂ = 1×8 + 0×4 + 1×2 + 0×1 = 10₁₀.",
  "ex": "",
  "d": [
   "1000 thiếu bit 2",
   "1010₂ = 1×8 + 0×4 + 1×2 + 0×1 = 10₁₀.",
   "1100 dùng 4 thay vì 2",
   "1110 thừa 4",
   "Đề đủ dữ kiện để chọn «10». 1010₂ = 1×8 + 0×4 + 1×2 + 0×1 = 10₁₀."
  ],
  "ref": "Chuong_1_Number_Systems_and_Codes.docx · Câu 5",
  "lesson": "numbers-binary",
  "study": {
   "prerequisites": [
    "Trọng số là giá trị của một vị trí chữ số.",
    "Bốn hàng nhị phân từ trái sang phải có trọng số 8, 4, 2, 1."
   ],
   "steps": [
    "Đặt 1010 trên các hàng 8, 4, 2, 1.",
    "Nhân từng hàng: 1 × 8 = 8; 0 × 4 = 0; 1 × 2 = 2; 0 × 1 = 0.",
    "Cộng 8 + 0 + 2 + 0 = 10; chọn 10."
   ],
   "check": "10 chia 2 liên tiếp có các dư 0, 1, 0, 1; đọc ngược được 1010.",
   "pitfall": "Lấy 8 + 4 = 12 dù bit ở hàng 4 bằng 0."
  }
 },
 {
  "id": "b1-6",
  "c": 1,
  "p": 3,
  "t": "Số nhị phân 1101 tương ứng với số thập phân nào?",
  "o": [
   "11",
   "12",
   "13",
   "14"
  ],
  "a": 2,
  "e": "1101₂ = 8 + 4 + 0 + 1 = 13₁₀.",
  "ex": "",
  "d": [
   "1011 đổi chỗ hai bit giữa",
   "1100 thiếu 1",
   "1101₂ = 8 + 4 + 0 + 1 = 13₁₀.",
   "1110 dùng 2 thay 1",
   "Đề đủ dữ kiện để chọn «13». 1101₂ = 8 + 4 + 0 + 1 = 13₁₀."
  ],
  "ref": "Chuong_1_Number_Systems_and_Codes.docx · Câu 6",
  "lesson": "numbers-binary",
  "study": {
   "prerequisites": [
    "Bit 1 lấy trọng số của hàng, bit 0 không lấy.",
    "1101 là chuỗi nhị phân có các hàng 8, 4, 2, 1."
   ],
   "steps": [
    "Ghép 1101 với các trọng số 8, 4, 2, 1.",
    "Tính 1 × 8 = 8; 1 × 4 = 4; 0 × 2 = 0; 1 × 1 = 1.",
    "8 + 4 + 0 + 1 = 13; chọn 13."
   ],
   "check": "13 − 8 = 5; 5 − 4 = 1; còn 1 nên các bit bật là 8, 4, 1, đúng 1101.",
   "pitfall": "Đổi chỗ hai bit cuối rồi tính 1110 = 14."
  }
 },
 {
  "id": "b1-7",
  "c": 1,
  "p": 3,
  "t": "Số thập phân 15 được biểu diễn dưới dạng nhị phân nào?",
  "o": [
   "1010",
   "1100",
   "1110",
   "1111"
  ],
  "a": 3,
  "e": "15 = 8 + 4 + 2 + 1 nên biểu diễn nhị phân là 1111₂.",
  "ex": "",
  "d": [
   "Chỉ có 8+2=10",
   "8+4=12",
   "Thiếu bit đơn vị nên được 14",
   "15 = 8 + 4 + 2 + 1 nên biểu diễn nhị phân là 1111₂.",
   "Đề đủ dữ kiện để chọn «1111». 15 = 8 + 4 + 2 + 1 nên biểu diễn nhị phân là 1111₂."
  ],
  "ref": "Chuong_1_Number_Systems_and_Codes.docx · Câu 7",
  "lesson": "numbers-binary",
  "study": {
   "prerequisites": [
    "Số nhị phân ghi số bằng các trọng số là lũy thừa của 2.",
    "Một hàng chỉ ghi 0 hoặc 1, tức không lấy hoặc lấy trọng số đó."
   ],
   "steps": [
    "Trọng số lớn nhất không vượt 15 là 8.",
    "15 − 8 = 7; 7 − 4 = 3; 3 − 2 = 1; 1 − 1 = 0.",
    "Đã lấy đủ các hàng 8, 4, 2, 1 nên ghi 1111."
   ],
   "check": "1111₂ = 8 + 4 + 2 + 1 = 15₁₀.",
   "pitfall": "Chọn 1110 vì quên phần dư 1 ở hàng đơn vị."
  }
 },
 {
  "id": "b1-8",
  "c": 1,
  "p": 3,
  "t": "Số thập phân 25 được biểu diễn dưới dạng nhị phân nào?",
  "o": [
   "11001",
   "10101",
   "11100",
   "10011"
  ],
  "a": 0,
  "e": "25 = 16 + 8 + 1 nên biểu diễn nhị phân là 11001₂.",
  "ex": "",
  "d": [
   "25 = 16 + 8 + 1 nên biểu diễn nhị phân là 11001₂.",
   "16+4+1=21",
   "16+8+4=28",
   "16+2+1=19",
   "Đề đủ dữ kiện để chọn «11001». 25 = 16 + 8 + 1 nên biểu diễn nhị phân là 11001₂."
  ],
  "ref": "Chuong_1_Number_Systems_and_Codes.docx · Câu 8",
  "lesson": "numbers-binary",
  "study": {
   "prerequisites": [
    "Các hàng nhị phân tăng gấp đôi từ phải sang trái.",
    "Bit 0 giữa số giữ vị trí cho một hàng không được dùng."
   ],
   "steps": [
    "25 nằm giữa 16 và 32 nên cần các hàng 16, 8, 4, 2, 1.",
    "25 − 16 = 9; 9 − 8 = 1.",
    "Còn 1 nhỏ hơn 4 và 2 nên hai hàng đó bằng 0; lấy hàng 1.",
    "Ghi các bit theo thứ tự 16, 8, 4, 2, 1: 11001."
   ],
   "check": "11001₂ = 16 + 8 + 0 + 0 + 1 = 25.",
   "pitfall": "Ghi 10101 do dùng trọng số 4 thay cho 8; số đó chỉ bằng 21."
  }
 },
 {
  "id": "b1-9",
  "c": 1,
  "p": 3,
  "t": "Số thập phân 10 tương ứng với chữ số thập lục phân nào?",
  "o": [
   "A",
   "B",
   "C",
   "D"
  ],
  "a": 0,
  "e": "Trong hệ 16, A biểu diễn giá trị thập phân 10.",
  "ex": "",
  "d": [
   "Trong hệ 16, A biểu diễn giá trị thập phân 10.",
   "B là 11",
   "C là 12",
   "D là 13",
   "Đề đủ dữ kiện để chọn «A». Trong hệ 16, A biểu diễn giá trị thập phân 10."
  ],
  "ref": "Chuong_1_Number_Systems_and_Codes.docx · Câu 9",
  "lesson": "numbers-foundation",
  "study": {
   "prerequisites": [
    "Hex dùng 16 chữ số, gồm 0–9 và A–F.",
    "A là ký hiệu tiếp sau 9 trong bảng chữ số hex."
   ],
   "steps": [
    "Giá trị 10 vượt chữ số thường lớn nhất là 9.",
    "Hex dùng chữ A để ghi một chữ số có giá trị 10.",
    "Đối chiếu B = 11, C = 12, D = 13 rồi chọn chữ số hex A."
   ],
   "check": "Dãy giá trị 8, 9, 10, 11 được ghi trong hex là 8, 9, A, B.",
   "pitfall": "Viết 10₁₆ cho mười; 10₁₆ có nghĩa là một nhóm mười sáu."
  }
 },
 {
  "id": "b1-10",
  "c": 1,
  "p": 3,
  "t": "Số thập phân 15 được biểu diễn trong hệ thập lục phân như thế nào?",
  "o": [
   "A",
   "E",
   "F",
   "10"
  ],
  "a": 2,
  "e": "Trong hệ 16, F biểu diễn giá trị 15; 10₁₆ mới tương ứng 16₁₀.",
  "ex": "",
  "d": [
   "A là 10",
   "E là 14",
   "Trong hệ 16, F biểu diễn giá trị 15; 10₁₆ mới tương ứng 16₁₀.",
   "10 trong hex sang hàng mới, bằng 16",
   "Đề đủ dữ kiện để chọn «F». Trong hệ 16, F biểu diễn giá trị 15; 10₁₆ mới tương ứng 16₁₀."
  ],
  "ref": "Chuong_1_Number_Systems_and_Codes.docx · Câu 10",
  "lesson": "numbers-foundation",
  "study": {
   "prerequisites": [
    "A, B, C, D, E, F có giá trị lần lượt 10, 11, 12, 13, 14, 15.",
    "10 trong một hệ là một đơn vị ở hàng cơ số và không đơn vị lẻ."
   ],
   "steps": [
    "15 vẫn nhỏ hơn cơ số 16 nên chỉ cần một chữ số hex.",
    "Tra thứ tự chữ số: E ứng với 14 và F ứng với 15.",
    "Chọn F; lựa chọn 10₁₆ đã bằng 16 nên quá lớn."
   ],
   "check": "F là chữ số hex lớn nhất, ngay trước số hai chữ số 10₁₆.",
   "pitfall": "Chọn E do bắt đầu đếm A ở 9 thay vì 10."
  }
 },
 {
  "id": "b1-11",
  "c": 1,
  "p": 3,
  "t": "Số thập lục phân 1A tương ứng với số thập phân nào?",
  "o": [
   "16",
   "20",
   "24",
   "26"
  ],
  "a": 3,
  "e": "1A₁₆ = 1×16 + 10 = 26₁₀.",
  "ex": "",
  "d": [
   "Bỏ mất A",
   "Đã tính A là 4",
   "Đã tính A là 8",
   "1A₁₆ = 1×16 + 10 = 26₁₀.",
   "Đề đủ dữ kiện để chọn «26». 1A₁₆ = 1×16 + 10 = 26₁₀."
  ],
  "ref": "Chuong_1_Number_Systems_and_Codes.docx · Câu 11",
  "lesson": "numbers-octhex",
  "study": {
   "prerequisites": [
    "A trong hex có giá trị thập phân 10.",
    "Hai hàng hex từ phải sang trái có trọng số 1 và 16."
   ],
   "steps": [
    "Trong 1A₁₆, chữ 1 ở hàng 16 và A ở hàng đơn vị.",
    "Tính 1 × 16 = 16 và 10 × 1 = 10.",
    "16 + 10 = 26; chọn 26."
   ],
   "check": "26 = 16 × 1 + 10; dư 10 ghi A, nên đổi ngược được 1A.",
   "pitfall": "Đọc 1A như 1 + 10 và ra 11, bỏ qua trọng số 16."
  }
 },
 {
  "id": "b1-12",
  "c": 1,
  "p": 3,
  "t": "Số thập lục phân 2F tương ứng với số thập phân nào?",
  "o": [
   "35",
   "45",
   "47",
   "49"
  ],
  "a": 2,
  "e": "2F₁₆ = 2×16 + 15 = 47₁₀.",
  "ex": "",
  "d": [
   "Đã cộng 3 thay F",
   "Đã cộng 13 tức D",
   "2F₁₆ = 2×16 + 15 = 47₁₀.",
   "Dư 2, giống 31 hex",
   "Đề đủ dữ kiện để chọn «47». 2F₁₆ = 2×16 + 15 = 47₁₀."
  ],
  "ref": "Chuong_1_Number_Systems_and_Codes.docx · Câu 12",
  "lesson": "numbers-octhex",
  "study": {
   "prerequisites": [
    "F trong hex là một chữ số có giá trị 15.",
    "Chữ số ở hàng thứ hai từ phải của hex được nhân 16."
   ],
   "steps": [
    "Tách 2F₁₆ thành 2 nhóm mười sáu và 15 đơn vị.",
    "2 × 16 = 32; 15 × 1 = 15.",
    "32 + 15 = 47; chọn 47."
   ],
   "check": "47 chia 16 được thương 2 dư 15, đúng các chữ số 2 và F.",
   "pitfall": "Nhầm F với D = 13 sẽ ra 45."
  }
 },
 {
  "id": "b1-13",
  "c": 1,
  "p": 3,
  "t": "Số thập phân 8 được biểu diễn trong hệ bát phân như thế nào?",
  "o": [
   "10",
   "11",
   "12",
   "100"
  ],
  "a": 0,
  "e": "8₁₀ = 10₈ vì 1×8 + 0 = 8.",
  "ex": "",
  "d": [
   "8₁₀ = 10₈ vì 1×8 + 0 = 8.",
   "Một bó tám thêm một là 9",
   "Một bó tám thêm hai là 10",
   "Hàng thứ ba có trọng số 64",
   "Đề đủ dữ kiện để chọn «10». 8₁₀ = 10₈ vì 1×8 + 0 = 8."
  ],
  "ref": "Chuong_1_Number_Systems_and_Codes.docx · Câu 13",
  "lesson": "numbers-octhex",
  "study": {
   "prerequisites": [
    "Bát phân chỉ có chữ số từ 0 đến 7.",
    "Đủ 8 đơn vị thì chuyển 1 sang hàng 8 và để 0 ở hàng đơn vị."
   ],
   "steps": [
    "8 = 8 × 1 + 0 nên có một nhóm tám và không dư.",
    "Ghi số nhóm ở hàng 8 là 1, số dư ở hàng đơn vị là 0.",
    "Kết quả là 10₈; chọn 10."
   ],
   "check": "10₈ = 1 × 8 + 0 × 1 = 8₁₀.",
   "pitfall": "Ghi chữ số 8 trực tiếp dù hệ bát phân không có ký hiệu đó."
  }
 },
 {
  "id": "b1-14",
  "c": 1,
  "p": 3,
  "t": "Số bát phân 17 tương ứng với số thập phân nào?",
  "o": [
   "13",
   "14",
   "15",
   "17"
  ],
  "a": 2,
  "e": "17₈ = 1×8 + 7 = 15₁₀.",
  "ex": "",
  "d": [
   "13 tương ứng 15 bát phân",
   "14 tương ứng 16 bát phân",
   "17₈ = 1×8 + 7 = 15₁₀.",
   "Đã đọc như hệ mười",
   "Đề đủ dữ kiện để chọn «15». 17₈ = 1×8 + 7 = 15₁₀."
  ],
  "ref": "Chuong_1_Number_Systems_and_Codes.docx · Câu 14",
  "lesson": "numbers-octhex",
  "study": {
   "prerequisites": [
    "Trong bát phân, hai hàng đầu có trọng số 8 và 1.",
    "Chữ số 7 trong bát phân vẫn có giá trị bảy ở hàng đơn vị."
   ],
   "steps": [
    "17₈ có chữ 1 ở hàng 8 và chữ 7 ở hàng 1.",
    "Nhân: 1 × 8 = 8; 7 × 1 = 7.",
    "Cộng 8 + 7 = 15; chọn 15."
   ],
   "check": "15 = 8 × 1 + 7; thương 1 dư 7, đổi lại được 17₈.",
   "pitfall": "Chọn 17 do đọc hệ bát phân theo hàng chục thập phân."
  }
 },
 {
  "id": "b1-15",
  "c": 1,
  "p": 3,
  "t": "Số nào sau đây không hợp lệ trong hệ nhị phân?",
  "o": [
   "1010",
   "1101",
   "1001",
   "1021"
  ],
  "a": 3,
  "e": "Hệ nhị phân không có chữ số 2; do đó 1021 không hợp lệ.",
  "ex": "",
  "d": [
   "1010 chỉ chứa bit hợp lệ và bằng 10",
   "1101 hợp lệ và bằng 13",
   "1001 hợp lệ và bằng 9",
   "Hệ nhị phân không có chữ số 2; do đó 1021 không hợp lệ.",
   "Đề đủ dữ kiện để chọn «1021». Hệ nhị phân không có chữ số 2; do đó 1021 không hợp lệ."
  ],
  "ref": "Chuong_1_Number_Systems_and_Codes.docx · Câu 15",
  "lesson": "numbers-foundation",
  "study": {
   "prerequisites": [
    "Một số hợp lệ chỉ được chứa chữ số thuộc hệ đếm đang dùng.",
    "Nhị phân chỉ chấp nhận 0 và 1 ở mọi vị trí."
   ],
   "steps": [
    "Kiểm tra 1010: mọi chữ số đều là 0 hoặc 1 nên hợp lệ.",
    "Kiểm tra 1101 và 1001: cũng chỉ chứa 0 và 1.",
    "1021 có chữ số 2 nên không hợp lệ; chọn 1021."
   ],
   "check": "Không cần tính giá trị: chỉ một chữ số ngoài tập {0, 1} đã đủ loại cả chuỗi.",
   "pitfall": "Cố tính trọng số cho chữ số 2 rồi coi 1021 là một số nhị phân bình thường."
  }
 },
 {
  "id": "b1-16",
  "c": 1,
  "p": 3,
  "t": "Cộng hai số nhị phân không dấu 101₂ + 11₂. Giữ toàn bộ kết quả, kể cả bit nhớ cuối. Tổng là bao nhiêu?",
  "o": [
   "100",
   "111",
   "1000",
   "1010"
  ],
  "a": 2,
  "e": "101₂ = 5 và 11₂ = 3; tổng 8₁₀ = 1000₂.",
  "ex": "",
  "d": [
   "100 là 4, bé hơn số hạng 5",
   "111 là 7, thiếu một đơn vị",
   "101₂ = 5 và 11₂ = 3; tổng 8₁₀ = 1000₂.",
   "1010 là 10, dư hai",
   "Đề đủ dữ kiện để chọn «1000». 101₂ = 5 và 11₂ = 3; tổng 8₁₀ = 1000₂."
  ],
  "ref": "Chuong_1_Number_Systems_and_Codes.docx · Câu 16",
  "lesson": "numbers-arithmetic",
  "study": {
   "prerequisites": [
    "Cộng nhị phân phải căn phải, đặt các hàng đơn vị thẳng nhau.",
    "1 + 1 = 10₂: viết 0 ở cột hiện tại và nhớ 1 sang trái."
   ],
   "steps": [
    "Viết 11 thành 011 để cộng 101 + 011.",
    "Cột cuối: 1 + 1 = 2 = 10₂, viết 0 nhớ 1.",
    "Cột giữa: 0 + 1 + 1 nhớ = 2, viết 0 nhớ 1.",
    "Cột trái: 1 + 0 + 1 nhớ = 2, viết 0 và đưa 1 nhớ ra đầu.",
    "Giữ tổng đầy đủ là 1000₂; chọn 1000."
   ],
   "check": "101₂ = 4 + 1 = 5; 11₂ = 2 + 1 = 3; 5 + 3 = 8 = 1000₂.",
   "pitfall": "Bỏ bit nhớ cuối rồi chỉ giữ 000 dù đề không giới hạn độ rộng kết quả."
  }
 },
 {
  "id": "b1-17",
  "c": 1,
  "p": 3,
  "t": "Cộng hai số nhị phân không dấu 1101₂ + 0011₂. Giữ toàn bộ kết quả, kể cả bit nhớ cuối. Tổng là bao nhiêu?",
  "o": [
   "1110",
   "10000",
   "10001",
   "10100"
  ],
  "a": 1,
  "e": "1101₂ = 13 và 0011₂ = 3; tổng 16₁₀ = 10000₂.",
  "ex": "",
  "d": [
   "1110 là 14, thiếu 2",
   "1101₂ = 13 và 0011₂ = 3; tổng 16₁₀ = 10000₂.",
   "10001 là 17, dư 1",
   "10100 là 20, dư 4",
   "Đề đủ dữ kiện để chọn «10000». 1101₂ = 13 và 0011₂ = 3; tổng 16₁₀ = 10000₂."
  ],
  "ref": "Chuong_1_Number_Systems_and_Codes.docx · Câu 17",
  "lesson": "numbers-arithmetic",
  "study": {
   "prerequisites": [
    "Trong cộng nhị phân, bit nhớ của cột bên phải phải cộng vào cột kế.",
    "Không giới hạn độ rộng nghĩa là được viết thêm bit đầu để giữ tổng chính xác."
   ],
   "steps": [
    "Căn hai số 1101 và 0011 theo bốn cột.",
    "Cột 1: 1 + 1 = 2, viết 0 nhớ 1.",
    "Cột 2: 0 + 1 + 1 = 2, viết 0 nhớ 1.",
    "Cột 4: 1 + 0 + 1 = 2, viết 0 nhớ 1.",
    "Cột 8: 1 + 0 + 1 = 2, viết 0 nhớ 1 ở hàng 16; kết quả 10000."
   ],
   "check": "1101₂ = 8 + 4 + 1 = 13; 0011₂ = 2 + 1 = 3; 13 + 3 = 16 = 10000₂. Nếu chỉ lưu 4 bit không dấu thì 16 vượt 15 và bị tràn.",
   "pitfall": "Đọc 1101 như bù 2 4 bit hoặc chỉ giữ bốn bit, làm thay đổi bài toán tổng không dấu đầy đủ."
  }
 },
 {
  "id": "b1-18",
  "c": 1,
  "p": 3,
  "t": "Chữ số thập lục phân nào biểu diễn giá trị thập phân 12?",
  "o": [
   "A",
   "B",
   "C",
   "D"
  ],
  "a": 2,
  "e": "C trong hệ thập lục phân có giá trị 12.",
  "ex": "",
  "d": [
   "A là 10",
   "B là 11",
   "C trong hệ thập lục phân có giá trị 12.",
   "D là 13",
   "Đề đủ dữ kiện để chọn «C». C trong hệ thập lục phân có giá trị 12."
  ],
  "ref": "Chuong_1_Number_Systems_and_Codes.docx · Câu 18",
  "lesson": "numbers-foundation",
  "study": {
   "prerequisites": [
    "Các chữ cái trong hex là ký hiệu chữ số có giá trị từ 10 đến 15.",
    "Thứ tự các ký hiệu là A, B, C, D, E, F."
   ],
   "steps": [
    "Bắt đầu A = 10.",
    "Tiếp theo B = 11 và C = 12.",
    "Vậy giá trị thập phân 12 được ghi bằng chữ số hex C; chọn chữ số này."
   ],
   "check": "Trong nhóm 4 bit, 12 = 8 + 4 nên là 1100; nhóm 1100 được viết gọn thành C trong hex.",
   "pitfall": "Cho C = 13 do đếm A từ 11."
  }
 },
 {
  "id": "b1-19",
  "c": 1,
  "p": 3,
  "t": "Vì sao hệ thập lục phân thường được sử dụng trong máy tính?",
  "o": [
   "Bảng chữ số hex có ít ký hiệu khác nhau hơn bảng chữ số nhị phân",
   "Mỗi chữ số thập lục phân biểu diễn đúng 4 bit nhị phân",
   "Hệ này luôn nhanh hơn hệ nhị phân",
   "Hệ này chỉ biểu diễn được số dương"
  ],
  "a": 1,
  "e": "16 = 2⁴, vì vậy một chữ số hexadecimal ánh xạ chính xác một nhóm 4 bit (nibble).",
  "ex": "",
  "d": [
   "Hex có 16 ký hiệu, chỉ viết ngắn hơn",
   "16 = 2⁴, vì vậy một chữ số hexadecimal ánh xạ chính xác một nhóm 4 bit (nibble).",
   "Cách ghi không làm tăng xung nhịp",
   "Mã bit số âm cũng viết được bằng hex",
   "Đề đủ dữ kiện để chọn «Mỗi chữ số thập lục phân biểu diễn đúng 4 bit nhị phân». 16 = 2⁴, vì vậy một chữ số hexadecimal ánh xạ chính xác một nhóm 4 bit (nibble)."
  ],
  "ref": "Chuong_1_Number_Systems_and_Codes.docx · Câu 19",
  "lesson": "numbers-octhex",
  "study": {
   "prerequisites": [
    "Một bit có hai khả năng 0 hoặc 1.",
    "Một chữ số hex có 16 khả năng từ 0 đến F.",
    "Nhóm bốn bit được gọi là một nibble, tức nửa byte."
   ],
   "steps": [
    "Bốn bit tạo 2 × 2 × 2 × 2 = 16 mẫu.",
    "Một chữ số hex cũng có đúng 16 giá trị.",
    "Vì vậy ghép được từng mẫu 4 bit với một chữ số hex, ví dụ 1111 ↔ F.",
    "Chọn ‘Mỗi chữ số thập lục phân biểu diễn đúng 4 bit nhị phân’."
   ],
   "check": "Một byte 8 bit chia thành hai nhóm 4 bit nên viết vừa bằng hai chữ số hex, như 11111111₂ = FF₁₆.",
   "pitfall": "Cho rằng đổi cách viết sang hex tự làm bộ xử lý chạy nhanh hơn."
  }
 },
 {
  "id": "b1-20",
  "c": 1,
  "p": 3,
  "t": "Phát biểu nào sau đây là đúng?",
  "o": [
   "1 byte = 4 bit",
   "1 byte = 8 bit",
   "1 byte = 16 bit",
   "1 byte = 32 bit"
  ],
  "a": 1,
  "e": "Một byte chuẩn gồm 8 bit.",
  "ex": "",
  "d": [
   "4 bit là nửa byte",
   "Một byte chuẩn gồm 8 bit.",
   "16 bit là 2 byte",
   "32 bit là 4 byte",
   "Đề đủ dữ kiện để chọn «1 byte = 8 bit». Một byte chuẩn gồm 8 bit."
  ],
  "ref": "Chuong_1_Number_Systems_and_Codes.docx · Câu 20",
  "lesson": "numbers-capacity",
  "study": {
   "prerequisites": [
    "Bit là đơn vị dữ liệu có thể nhận 0 hoặc 1.",
    "Byte là nhóm cố định gồm 8 bit trong quy ước đang học."
   ],
   "steps": [
    "Đề hỏi quan hệ giữa hai đơn vị byte và bit.",
    "Áp dụng định nghĩa một byte gồm tám bit.",
    "Chọn 1 byte = 8 bit; 4 bit mới chỉ là nửa byte."
   ],
   "check": "Hai byte gồm 8 + 8 = 16 bit, nên các lựa chọn 16 hoặc 32 bit đều lớn hơn một byte.",
   "pitfall": "Nhầm số bit trong byte với 256 mẫu giá trị mà một byte có thể chứa."
  }
 },
 {
  "id": "b1-21",
  "c": 1,
  "p": 3,
  "t": "Trong các cách biểu diễn số nguyên có dấu thông dụng, bit nào thường quyết định dấu?",
  "o": [
   "Bit cuối bên phải (LSB)",
   "Bit đầu bên trái (MSB)",
   "Bit ở giữa",
   "Bit nhớ ra ngoài (carry)"
  ],
  "a": 1,
  "e": "Trong các cách biểu diễn số có dấu thông dụng, MSB thường đảm nhiệm vai trò bit dấu hoặc bit quyết định dấu.",
  "ex": "",
  "d": [
   "LSB cho biết chẵn lẻ",
   "Trong các cách biểu diễn số có dấu thông dụng, MSB thường đảm nhiệm vai trò bit dấu hoặc bit quyết định dấu.",
   "Bit giữa góp phần vào giá trị",
   "Carry phát sinh từ phép cộng",
   "Đề đủ dữ kiện để chọn «Bit có trọng số lớn nhất (MSB)». Trong các cách biểu diễn số có dấu thông dụng, MSB thường đảm nhiệm vai trò bit dấu hoặc bit quyết định dấu."
  ],
  "ref": "Chuong_1_Number_Systems_and_Codes.docx · Câu 21",
  "lesson": "numbers-complements",
  "study": {
   "prerequisites": [
    "MSB là bit ở đầu bên trái của chuỗi bit viết theo thứ tự thông thường.",
    "LSB là bit cuối bên phải của chuỗi bit viết theo thứ tự thông thường.",
    "Trong bù 2, MSB mang trọng số âm và quyết định dấu."
   ],
   "steps": [
    "Dấu cần phân biệt giá trị âm với không âm.",
    "Trong dấu–trị tuyệt đối, bù 1 và bù 2, bit đầu bên trái quyết định dấu.",
    "Bit đó gọi là MSB; chọn lựa chọn MSB."
   ],
   "check": "Với bù 2 8 bit, 00000101 = +5 còn 11111011 = −5; nhìn MSB lần lượt là 0 và 1.",
   "pitfall": "Đồng nhất bit nhớ carry của phép cộng với bit dấu nằm trong số được lưu."
  }
 },
 {
  "id": "b1-22",
  "c": 1,
  "p": 3,
  "t": "Trong cách biểu diễn dấu và trị tuyệt đối (sign-magnitude) 8 bit, bit MSB thể hiện thông tin gì?",
  "o": [
   "Độ lớn của số",
   "Tính chẵn lẻ",
   "Dấu của số",
   "Bit nhớ"
  ],
  "a": 2,
  "e": "Trong dấu và trị tuyệt đối 8 bit, MSB = 0 chọn dấu cộng, MSB = 1 chọn dấu trừ; bảy bit còn lại ghi độ lớn. Khi độ lớn bằng 0, hai mã 00000000 và 10000000 biểu diễn +0 và −0.",
  "ex": "",
  "d": [
   "Bảy bit bên phải mới ghi độ lớn; MSB không thuộc phần đó.",
   "Tính chẵn lẻ do bit cuối bên phải của phần độ lớn quyết định.",
   "Trong dấu và trị tuyệt đối 8 bit, MSB = 0 chọn dấu cộng, MSB = 1 chọn dấu trừ; bảy bit còn lại ghi độ lớn. Khi độ lớn bằng 0, hai mã 00000000 và 10000000 biểu diễn +0 và −0.",
   "Bit nhớ carry sinh ra trong phép cộng, khác với MSB của số được lưu.",
   "Đề đủ dữ kiện: trong dấu và trị tuyệt đối, MSB biểu diễn dấu; không chọn X."
  ],
  "ref": "Chuong_1_Number_Systems_and_Codes.docx · Câu 22",
  "lesson": "numbers-complements",
  "study": {
   "prerequisites": [
    "Dấu và trị tuyệt đối tách một bit dấu khỏi các bit ghi độ lớn.",
    "MSB là bit bên trái; trong dạng 8 bit, bảy bit còn lại ghi độ lớn."
   ],
   "steps": [
    "Dạng đề bài là dấu và trị tuyệt đối, không phải bù 2.",
    "Trong dạng này MSB = 0 chọn dấu cộng và MSB = 1 chọn dấu trừ.",
    "Bảy bit còn lại mới cho biết độ lớn; vì vậy chọn ‘Dấu của số’."
   ],
   "check": "00000101 và 10000101 có cùng độ lớn 5 nhưng dấu khác nhau. Nếu bảy bit cuối toàn 0 thì được +0 hoặc −0.",
   "pitfall": "Nói mọi mã có MSB = 1 đều có giá trị nhỏ hơn 0, bỏ sót mã 10000000 biểu diễn −0 trong dạng này."
  }
 },
 {
  "id": "b1-23",
  "c": 1,
  "p": 3,
  "t": "Trong cách biểu diễn dấu và trị tuyệt đối, số âm được biểu diễn như thế nào?",
  "o": [
   "Đặt tất cả các bit bằng 1",
   "Đặt bit dấu bằng 1 và giữ nguyên các bit biểu diễn độ lớn",
   "Cộng thêm 1 vào số nhị phân",
   "Dịch trái tất cả các bit"
  ],
  "a": 1,
  "e": "Giữ phần trị tuyệt đối và đặt bit dấu thành 1. Đây không phải cách tạo số âm bằng bù 2.",
  "ex": "",
  "d": [
   "Chỉ biểu diễn −127 ở 8 bit",
   "Giữ phần trị tuyệt đối và đặt bit dấu thành 1. Đây không phải cách tạo số âm bằng bù 2.",
   "Biến 5 thành 6 chứ chưa tạo −5",
   "Có thể nhân đôi và làm mất bit cao",
   "Đề đủ dữ kiện để chọn «Đặt bit dấu bằng 1 và giữ nguyên các bit biểu diễn độ lớn». Giữ phần trị tuyệt đối và đặt bit dấu thành 1. Đây không phải cách tạo số âm bằng bù 2."
  ],
  "ref": "Chuong_1_Number_Systems_and_Codes.docx · Câu 23",
  "lesson": "numbers-complements",
  "study": {
   "prerequisites": [
    "Trị tuyệt đối là độ lớn của số khi bỏ dấu, ví dụ độ lớn của −5 là 5.",
    "Dạng dấu và trị tuyệt đối dùng MSB = 1 cho dấu trừ, giữ nguyên phần độ lớn."
   ],
   "steps": [
    "Xác định biểu diễn được hỏi là dấu và trị tuyệt đối.",
    "Giữ các bit đang biểu diễn độ lớn của số.",
    "Đặt riêng bit dấu thành 1 để chọn dấu trừ.",
    "Chọn ‘Đặt bit dấu bằng 1 và giữ nguyên các bit biểu diễn độ lớn’."
   ],
   "check": "Trên 8 bit, +5 là 0|0000101; −5 là 1|0000101. Bảy bit độ lớn đều là 0000101.",
   "pitfall": "Đảo toàn bộ bit rồi cộng 1; đó là thao tác của bù 2 và cho mẫu khác."
  }
 },
 {
  "id": "b1-24",
  "c": 1,
  "p": 4,
  "t": "Số bù 1 (one’s complement) của chuỗi bit 10110010 là gì?",
  "o": [
   "01001101",
   "01001110",
   "10110011",
   "11001101"
  ],
  "a": 0,
  "e": "Lấy bù 1 bằng cách đảo từng bit: 1↔0, thu được 01001101.",
  "ex": "",
  "d": [
   "Lấy bù 1 bằng cách đảo từng bit: 1↔0, thu được 01001101.",
   "Đây là bù hai vì đã cộng 1",
   "Đã cộng một vào số ban đầu",
   "Bit đầu vẫn là 1, chưa đảo",
   "Đề đủ dữ kiện để chọn «01001101». Lấy bù 1 bằng cách đảo từng bit: 1↔0, thu được 01001101."
  ],
  "ref": "Chuong_1_Number_Systems_and_Codes.docx · Câu 24",
  "lesson": "numbers-complements",
  "study": {
   "prerequisites": [
    "Bù 1 là phép đảo từng bit: 0 đổi thành 1 và 1 đổi thành 0.",
    "Độ rộng giữ nguyên nghĩa là chuỗi 8 bit vẫn phải có 8 bit sau khi đảo."
   ],
   "steps": [
    "Tách 10110010 thành hai nhóm dễ nhìn: 1011 | 0010.",
    "Đảo nhóm đầu 1011 thành 0100.",
    "Đảo nhóm sau 0010 thành 1101.",
    "Ghép lại 0100 | 1101 = 01001101; chọn chuỗi này."
   ],
   "check": "Đảo 01001101 lần nữa được đúng 10110010. Khi đọc không dấu, 178 + 77 = 255, tức mọi cặp bit đối nhau đều tạo tổng 1.",
   "pitfall": "Cộng thêm 1 thành 01001110 dù đề chỉ hỏi bù 1."
  }
 },
 {
  "id": "b1-25",
  "c": 1,
  "p": 4,
  "t": "Số bù 2 (two’s complement) của chuỗi 8 bit 00000101 là gì?",
  "o": [
   "11111010",
   "11111011",
   "00000110",
   "10000101"
  ],
  "a": 1,
  "e": "Đảo bit 00000101 được 11111010, rồi cộng 1: 11111011.",
  "ex": "",
  "d": [
   "Mới đảo bit, thiếu cộng 1",
   "Đảo bit 00000101 được 11111010, rồi cộng 1: 11111011.",
   "Cộng một trực tiếp ra 6",
   "Chỉ đổi dấu theo sign-magnitude",
   "Đề đủ dữ kiện để chọn «11111011». Đảo bit 00000101 được 11111010, rồi cộng 1: 11111011."
  ],
  "ref": "Chuong_1_Number_Systems_and_Codes.docx · Câu 25",
  "lesson": "numbers-complements",
  "study": {
   "prerequisites": [
    "Bù 2 của một chuỗi là bù 1 cộng 1, giữ đúng độ rộng.",
    "00000101₂ có giá trị không dấu 4 + 1 = 5."
   ],
   "steps": [
    "Giữ đủ 8 bit của chuỗi 00000101.",
    "Đảo từng bit: 00000101 → 11111010.",
    "Cộng 00000001: bit cuối 0 + 1 = 1, các bit còn lại giữ nguyên.",
    "Kết quả là 11111011; chọn chuỗi đó."
   ],
   "check": "11111011 đọc không dấu là 251; 5 + 251 = 256. Chỉ giữ 8 bit của tổng sẽ là 00000000.",
   "pitfall": "Chọn 11111010 vì mới làm bù 1, chưa cộng 1."
  }
 },
 {
  "id": "b1-26",
  "c": 1,
  "p": 4,
  "t": "Sau khi lấy số bù 1, cần thực hiện phép toán nào để thu được số bù 2?",
  "o": [
   "Trừ 1",
   "Cộng 1",
   "Nhân 2",
   "Dịch phải"
  ],
  "a": 1,
  "e": "Quy tắc tạo bù 2: đảo tất cả bit rồi cộng thêm 1.",
  "ex": "",
  "d": [
   "Giảm thay vì tăng sẽ lệch 2",
   "Quy tắc tạo bù 2: đảo tất cả bit rồi cộng thêm 1.",
   "Nhân hai làm dịch trái",
   "Dịch phải sẽ làm mất bit thấp",
   "Đề đủ dữ kiện để chọn «Cộng 1». Quy tắc tạo bù 2: đảo tất cả bit rồi cộng thêm 1."
  ],
  "ref": "Chuong_1_Number_Systems_and_Codes.docx · Câu 26",
  "lesson": "numbers-complements",
  "study": {
   "prerequisites": [
    "Bù 1 có nghĩa là đảo tất cả bit.",
    "Bù 2 được định nghĩa bằng kết quả đảo bit cộng thêm 1 trong cùng độ rộng."
   ],
   "steps": [
    "Đề nói đã hoàn thành bước lấy bù 1.",
    "Theo quy tắc bù 2, bước còn thiếu là cộng một đơn vị vào chuỗi vừa đảo.",
    "Chọn ‘Cộng 1’; nếu xuất hiện bit vượt độ rộng thì bỏ bit vượt đó."
   ],
   "check": "Ví dụ 00000101 đảo thành 11111010, cộng 1 thành 11111011: đúng hai bước tạo bù 2.",
   "pitfall": "Cộng 1 vào chuỗi ban đầu thay vì cộng vào kết quả bù 1."
  }
 },
 {
  "id": "b1-27",
  "c": 1,
  "p": 4,
  "t": "Số thập phân −5 được biểu diễn bằng số bù 2 trên 8 bit như thế nào?",
  "o": [
   "00000101",
   "10000101",
   "11111010",
   "11111011"
  ],
  "a": 3,
  "e": "+5 = 00000101; đảo bit thành 11111010, cộng 1 được 11111011.",
  "ex": "",
  "d": [
   "Đây là +5",
   "Theo bù hai đây là −123",
   "Đây là −6, mới đảo bit",
   "+5 = 00000101; đảo bit thành 11111010, cộng 1 được 11111011.",
   "Đề đủ dữ kiện để chọn «11111011». +5 = 00000101; đảo bit thành 11111010, cộng 1 được 11111011."
  ],
  "ref": "Chuong_1_Number_Systems_and_Codes.docx · Câu 27",
  "lesson": "numbers-complements",
  "study": {
   "prerequisites": [
    "Số âm bù 2 được tạo từ độ lớn dương bằng đảo bit rồi cộng 1.",
    "Độ rộng 8 bit cần giữ cả các số 0 đứng đầu khi viết số dương."
   ],
   "steps": [
    "Viết độ lớn 5 = 4 + 1 thành 00000101.",
    "Đảo đủ 8 bit được 11111010.",
    "Cộng 1: 11111010 + 00000001 = 11111011.",
    "Vậy −5 trên 8 bit bù 2 là 11111011."
   ],
   "check": "Dùng trọng số âm: −128 + 64 + 32 + 16 + 8 + 0 + 2 + 1 = −5.",
   "pitfall": "Chọn 10000101 do chỉ đổi bit dấu; đó là −5 theo dấu–trị tuyệt đối nhưng là −123 theo bù 2."
  }
 },
 {
  "id": "b1-28",
  "c": 1,
  "p": 4,
  "t": "Chuỗi 8 bit 11111111, khi hiểu là số bù 2, có giá trị thập phân bằng bao nhiêu?",
  "o": [
   "−1",
   "0",
   "1",
   "255"
  ],
  "a": 0,
  "e": "Trong bù 2, 11111111 biểu diễn −1.",
  "ex": "",
  "d": [
   "Trong bù 2, 11111111 biểu diễn −1.",
   "0 phải toàn bit 0",
   "1 phải là 00000001",
   "255 là cách đọc không dấu",
   "Đề đủ dữ kiện để chọn «−1». Trong bù 2, 11111111 biểu diễn −1."
  ],
  "ref": "Chuong_1_Number_Systems_and_Codes.docx · Câu 28",
  "lesson": "numbers-complements",
  "study": {
   "prerequisites": [
    "Bù 2 8 bit có trọng số trái nhất là −128.",
    "Khi MSB bằng 1, có thể đọc không dấu rồi trừ 256."
   ],
   "steps": [
    "11111111 có MSB = 1 nên giá trị bù 2 là âm.",
    "Tạm đọc không dấu: 128 + 64 + 32 + 16 + 8 + 4 + 2 + 1 = 255.",
    "Đổi sang bù 2: 255 − 256 = −1; chọn −1."
   ],
   "check": "Đảo 11111111 được 00000000, cộng 1 được 00000001; độ lớn của số âm là 1.",
   "pitfall": "Trả lời 255 dù đề yêu cầu cách hiểu bù 2 có dấu."
  }
 },
 {
  "id": "b1-29",
  "c": 1,
  "p": 4,
  "t": "Chuỗi 8 bit 11111011, khi hiểu là số bù 2, có giá trị thập phân bằng bao nhiêu?",
  "o": [
   "−3",
   "−4",
   "−5",
   "−6"
  ],
  "a": 2,
  "e": "Đảo 11111011 được 00000100, cộng 1 được 00000101 = 5; giá trị ban đầu là −5.",
  "ex": "",
  "d": [
   "−3 là 11111101",
   "−4 là 11111100",
   "Đảo 11111011 được 00000100, cộng 1 được 00000101 = 5; giá trị ban đầu là −5.",
   "−6 là 11111010",
   "Đề đủ dữ kiện để chọn «−5». Đảo 11111011 được 00000100, cộng 1 được 00000101 = 5; giá trị ban đầu là −5."
  ],
  "ref": "Chuong_1_Number_Systems_and_Codes.docx · Câu 29",
  "lesson": "numbers-complements",
  "study": {
   "prerequisites": [
    "MSB = 1 cho biết mã bù 2 đang biểu diễn số âm.",
    "Đảo rồi cộng 1 một số âm bù 2 cho độ lớn dương, trừ trường hợp nhỏ nhất vượt miền dương."
   ],
   "steps": [
    "11111011 bắt đầu bằng 1 nên là số âm trong bù 2 8 bit.",
    "Đảo từng bit: 11111011 → 00000100.",
    "Cộng 1: 00000100 + 00000001 = 00000101.",
    "00000101₂ = 4 + 1 = 5; gắn dấu âm được −5."
   ],
   "check": "Đọc không dấu được 128 + 64 + 32 + 16 + 8 + 2 + 1 = 251; 251 − 256 = −5.",
   "pitfall": "Đảo bit được 4 rồi kết luận −4, quên cộng 1."
  }
 },
 {
  "id": "b1-30",
  "c": 1,
  "p": 4,
  "t": "Khoảng giá trị biểu diễn được bằng số bù 2 trên 8 bit là khoảng nào?",
  "o": [
   "−127 đến +127",
   "−128 đến +127",
   "−128 đến +128",
   "−255 đến +255"
  ],
  "a": 1,
  "e": "Với n bit bù 2, miền giá trị là −2⁽ⁿ⁻¹⁾ đến 2⁽ⁿ⁻¹⁾−1. Với 8 bit: −128 đến +127.",
  "ex": "",
  "d": [
   "Thiếu mẫu 10000000 tức −128",
   "Với n bit bù 2, miền giá trị là −2⁽ⁿ⁻¹⁾ đến 2⁽ⁿ⁻¹⁾−1. Với 8 bit: −128 đến +127.",
   "128 cần thêm bit",
   "Có 511 giá trị nhưng chỉ có 256 mã",
   "Đề đủ dữ kiện để chọn «−128 đến +127». Với n bit bù 2, miền giá trị là −2⁽ⁿ⁻¹⁾ đến 2⁽ⁿ⁻¹⁾−1. Với 8 bit: −128 đến +127."
  ],
  "ref": "Chuong_1_Number_Systems_and_Codes.docx · Câu 30",
  "lesson": "numbers-complements",
  "study": {
   "prerequisites": [
    "Trong bù 2, MSB có trọng số âm còn những hàng còn lại có trọng số dương.",
    "Với 8 bit, các trọng số là −128, 64, 32, 16, 8, 4, 2, 1."
   ],
   "steps": [
    "Giá trị nhỏ nhất bật riêng MSB: 10000000 → −128.",
    "Giá trị lớn nhất tắt MSB và bật bảy bit thấp: 01111111.",
    "Cộng phần dương: 64 + 32 + 16 + 8 + 4 + 2 + 1 = 127.",
    "Vậy miền là −128 đến +127; chọn khoảng đó."
   ],
   "check": "Từ −128 đến −1 có 128 giá trị, từ 0 đến 127 có 128 giá trị; tổng 128 + 128 = 256 = 2⁸ mẫu.",
   "pitfall": "Cho miền đối xứng −128 đến +128; khoảng ấy có 257 giá trị, nhiều hơn 256 mẫu."
  }
 },
 {
  "id": "b1-31",
  "c": 1,
  "p": 4,
  "t": "Ưu điểm chính của cách biểu diễn số bù 2 là gì?",
  "o": [
   "Có hai cách biểu diễn số 0",
   "Đơn giản hóa các phép toán số học nhị phân với số có dấu",
   "Cần thêm một bit riêng cho dấu",
   "Không thể biểu diễn số âm"
  ],
  "a": 1,
  "e": "Bù 2 chỉ có một biểu diễn số 0 và cho phép dùng cùng mạch cộng nhị phân để xử lý nhiều phép toán số có dấu.",
  "ex": "",
  "d": [
   "Hai số 0 là nhược điểm của bù một",
   "Bù 2 chỉ có một biểu diễn số 0 và cho phép dùng cùng mạch cộng nhị phân để xử lý nhiều phép toán số có dấu.",
   "MSB đã nằm trong độ rộng cho trước",
   "MSB mang trọng số âm nên biểu diễn được số âm",
   "Đề đủ dữ kiện để chọn «Đơn giản hóa các phép toán số học nhị phân với số có dấu». Bù 2 chỉ có một biểu diễn số 0 và cho phép dùng cùng mạch cộng nhị phân để xử lý nhiều phép toán số có dấu."
  ],
  "ref": "Chuong_1_Number_Systems_and_Codes.docx · Câu 31",
  "lesson": "numbers-complements",
  "study": {
   "prerequisites": [
    "Bộ cộng nhị phân là mạch thực hiện phép cộng trên các bit.",
    "Bù 2 biểu diễn số âm để phép trừ có thể chuyển thành phép cộng.",
    "Kết quả số có dấu vẫn cần kiểm tra có nằm trong miền biểu diễn không."
   ],
   "steps": [
    "Muốn tính A − B, có thể cộng A với mã bù 2 của B.",
    "Như vậy cùng bộ cộng có thể xử lý cả cộng và trừ, giảm việc xử lý dấu riêng.",
    "Bù 2 còn chỉ có một mẫu biểu diễn 0.",
    "Chọn ưu điểm ‘Đơn giản hóa các phép toán số học nhị phân với số có dấu’."
   ],
   "check": "Trên 8 bit, 3 + (−1) là 00000011 + 11111111 = 1|00000010; bỏ bit ngoài được 2, đúng 3 − 1.",
   "pitfall": "Chọn ‘Có hai cách biểu diễn số 0’; bù 2 chỉ có một số 0."
  }
 },
 {
  "id": "b1-32",
  "c": 1,
  "p": 4,
  "t": "Trong biểu diễn số bù 2, số 0 có bao nhiêu cách biểu diễn?",
  "o": [
   "0",
   "1",
   "2",
   "4"
  ],
  "a": 1,
  "e": "Chỉ có một mẫu bit biểu diễn 0: mọi bit đều bằng 0.",
  "ex": "",
  "d": [
   "Mẫu toàn 0 vẫn hợp lệ",
   "Chỉ có một mẫu bit biểu diễn 0: mọi bit đều bằng 0.",
   "Mẫu toàn 1 bằng −1 chứ không phải −0",
   "Bốn mẫu sẽ lãng phí ba mã",
   "Đề đủ dữ kiện để chọn «1». Chỉ có một mẫu bit biểu diễn 0: mọi bit đều bằng 0."
  ],
  "ref": "Chuong_1_Number_Systems_and_Codes.docx · Câu 32",
  "lesson": "numbers-complements",
  "study": {
   "prerequisites": [
    "Trong bù 2, mẫu toàn 0 có giá trị 0.",
    "Mẫu toàn 1 trong bù 2 có giá trị −1, không phải −0."
   ],
   "steps": [
    "Xét mẫu mọi bit bằng 0: tổng các trọng số được chọn là 0.",
    "Nếu MSB = 0 mà có bit thấp bằng 1 thì giá trị dương, không bằng 0.",
    "Nếu MSB = 1 thì tổng các bit thấp vẫn không bù hết trọng số âm, nên giá trị âm.",
    "Vì vậy chỉ có một mẫu cho 0; chọn 1."
   ],
   "check": "Với 8 bit, phần âm nhỏ nhất về độ lớn là −128 + 127 = −1; không có mẫu MSB = 1 nào ra 0.",
   "pitfall": "Mang quy tắc +0 và −0 của dấu–trị tuyệt đối sang bù 2."
  }
 },
 {
  "id": "b1-33",
  "c": 1,
  "p": 4,
  "t": "Trong các lựa chọn sau, cách biểu diễn nào có cả số 0 dương và số 0 âm?",
  "o": [
   "Số bù 2",
   "Dấu và trị tuyệt đối",
   "Số nhị phân không dấu",
   "Mã Gray"
  ],
  "a": 1,
  "e": "Sign-magnitude có +0 và −0. Lưu ý: biểu diễn bù 1 cũng có hai dạng zero, nhưng không xuất hiện trong các lựa chọn của câu này.",
  "ex": "",
  "d": [
   "Bù hai dùng 10000000 cho −128",
   "Sign-magnitude có +0 và −0. Lưu ý: biểu diễn bù 1 cũng có hai dạng zero, nhưng không xuất hiện trong các lựa chọn của câu này.",
   "Không dấu không có −0",
   "Gray chuẩn chỉ đổi cách sắp mã, không tách dấu",
   "Đề đủ dữ kiện để chọn «Dấu và trị tuyệt đối». Sign-magnitude có +0 và −0. Lưu ý: biểu diễn bù 1 cũng có hai dạng zero, nhưng không xuất hiện trong các lựa chọn của câu này."
  ],
  "ref": "Chuong_1_Number_Systems_and_Codes.docx · Câu 33",
  "lesson": "numbers-complements",
  "study": {
   "prerequisites": [
    "Dấu và trị tuyệt đối tách bit dấu khỏi phần độ lớn.",
    "Độ lớn bằng 0 có thể ghép với dấu cộng hoặc dấu trừ."
   ],
   "steps": [
    "Xét dấu–trị tuyệt đối 8 bit với bảy bit độ lớn toàn 0.",
    "MSB = 0 cho 00000000, gọi là +0; MSB = 1 cho 10000000, gọi là −0.",
    "Vì cả hai mẫu đều có độ lớn 0 nên chọn ‘Dấu và trị tuyệt đối’."
   ],
   "check": "Trong các lựa chọn, bù 2 có một số 0, không dấu không tách dấu và Gray không phải quy tắc dấu–độ lớn. Bù 1 cũng có hai số 0 nhưng không được liệt kê.",
   "pitfall": "Kết luận chỉ dấu–trị tuyệt đối có hai số 0 trong mọi cách mã hóa; bù 1 cũng có đặc điểm ấy."
  }
 },
 {
  "id": "b2-1",
  "c": 2,
  "p": 3,
  "t": "Một biến Boole có thể nhận bao nhiêu giá trị khác nhau?",
  "o": [
   "Một",
   "Hai",
   "Ba",
   "Mười"
  ],
  "a": 1,
  "e": "Biến Boole chỉ nhận 0 hoặc 1 (FALSE hoặc TRUE).",
  "ex": "",
  "d": [
   "Một mức không thể phân biệt đúng sai",
   "Biến Boole chỉ nhận 0 hoặc 1 (FALSE hoặc TRUE).",
   "Ba mức cần logic đa trị",
   "Mười mức thuộc hệ thập phân",
   "Đề đủ dữ kiện để chọn «Hai». Biến Boole chỉ nhận 0 hoặc 1 (FALSE hoặc TRUE)."
  ],
  "ref": "Chuong_2_Boolean_Algebra_and_Boolean_Algebra_Laws.docx · Câu 1",
  "lesson": "logic-notation-truth",
  "study": {
   "prerequisites": [
    "Biến là chỗ giữ một giá trị, ví dụ A.",
    "Biến Boole chỉ nhận trạng thái sai là 0 hoặc đúng là 1."
   ],
   "steps": [
    "Liệt kê các giá trị A được phép nhận: 0 và 1.",
    "Hai giá trị này khác nhau, nên tập {0,1} có 2 phần tử.",
    "Chọn phương án Hai."
   ],
   "check": "Bảng của một đầu vào chỉ có hai hàng A=0 và A=1; không có hàng A=2.",
   "pitfall": "Nhầm một biến với một giá trị: một biến vẫn có thể lần lượt nhận hai giá trị."
  }
 },
 {
  "id": "b2-2",
  "c": 2,
  "p": 3,
  "t": "Hai giá trị thường dùng trong đại số Boole là gì?",
  "o": [
   "0 và 1",
   "1 và 2",
   "−1 và 1",
   "0 và 2"
  ],
  "a": 0,
  "e": "Đại số Boole dùng hai giá trị logic 0 và 1.",
  "ex": "",
  "d": [
   "Đại số Boole dùng hai giá trị logic 0 và 1.",
   "2 không phải mức bit, thiếu 0",
   "Đây là cách mã hóa lưỡng cực",
   "2 vượt miền và thiếu 1",
   "Đề đủ dữ kiện để chọn «0 và 1». Đại số Boole dùng hai giá trị logic 0 và 1."
  ],
  "ref": "Chuong_2_Boolean_Algebra_and_Boolean_Algebra_Laws.docx · Câu 2",
  "lesson": "logic-notation-truth",
  "study": {
   "prerequisites": [
    "Giá trị logic mô tả sai/tắt hoặc đúng/bật.",
    "Quy ước Boole dùng 0 cho sai và 1 cho đúng."
   ],
   "steps": [
    "Đổi trạng thái sai thành ký hiệu 0.",
    "Đổi trạng thái đúng thành ký hiệu 1.",
    "Ghép hai ký hiệu được cặp 0 và 1, chọn 0 và 1."
   ],
   "check": "NOT đổi 0 thành 1 và 1 thành 0, luôn nằm trong đúng cặp giá trị đã chọn.",
   "pitfall": "Cặp −1 và 1 có thể xuất hiện trong cách mã hóa khác, nhưng không phải quy ước Boole của đề."
  }
 },
 {
  "id": "b2-3",
  "c": 2,
  "p": 3,
  "t": "Phép toán Boole nào chỉ cho kết quả 1 khi cả hai đầu vào đều bằng 1?",
  "o": [
   "OR",
   "NOT",
   "AND",
   "XOR"
  ],
  "a": 2,
  "e": "AND chỉ bằng 1 khi A=1 và B=1.",
  "ex": "",
  "d": [
   "OR bật cả khi 10",
   "NOT đảo một ngõ",
   "AND chỉ bằng 1 khi A=1 và B=1.",
   "XOR tắt ở 11",
   "Đề đủ dữ kiện để chọn «AND». AND chỉ bằng 1 khi A=1 và B=1."
  ],
  "ref": "Chuong_2_Boolean_Algebra_and_Boolean_Algebra_Laws.docx · Câu 3",
  "lesson": "logic-notation-truth",
  "study": {
   "prerequisites": [
    "AND nghĩa là cả hai điều kiện đều đúng.",
    "OR nghĩa là ít nhất một điều kiện đúng; XOR hai đầu vào nghĩa là hai giá trị khác nhau."
   ],
   "steps": [
    "Xét lần lượt các cặp 00,01,10,11.",
    "Điều kiện cả hai bằng 1 chỉ đạt ở 11, nên cột kết quả phải là 0,0,0,1.",
    "Cột này là AND, chọn AND."
   ],
   "check": "Hai công tắc nối tiếp chỉ dẫn khi cả hai đóng, đúng điều kiện 11 của AND.",
   "pitfall": "OR còn bật ở 01 và 10; XOR lại tắt ở 11."
  }
 },
 {
  "id": "b2-4",
  "c": 2,
  "p": 3,
  "t": "Kết quả của biểu thức Boole 1·0 là gì?",
  "o": [
   "0",
   "1",
   "10",
   "Không xác định"
  ],
  "a": 0,
  "e": "Phép AND: 1·0=0.",
  "ex": "",
  "d": [
   "Phép AND: 1·0=0.",
   "Một đầu 0 đã ngắt AND",
   "Đây là ghép bit thành chuỗi",
   "Bảng AND có hàng 10 rõ ràng",
   "Đề đủ dữ kiện để chọn «0». Phép AND: 1·0=0."
  ],
  "ref": "Chuong_2_Boolean_Algebra_and_Boolean_Algebra_Laws.docx · Câu 4",
  "lesson": "logic-notation-truth",
  "study": {
   "prerequisites": [
    "Dấu · là phép AND, đầu ra chỉ có một bit.",
    "AND có đầu vào 0 thì kết quả bằng 0."
   ],
   "steps": [
    "Đọc 1·0 là 1 AND 0.",
    "Đầu vào thứ hai bằng 0 nên điều kiện cả hai cùng 1 không đạt.",
    "Kết quả là 0, chọn 0."
   ],
   "check": "Trong cột AND theo 00,01,10,11 là 0,0,0,1; hàng 10 cho 0.",
   "pitfall": "10 là cặp đầu vào viết liền, không phải kết quả của AND."
  }
 },
 {
  "id": "b2-5",
  "c": 2,
  "p": 3,
  "t": "Kết quả của biểu thức Boole 1+0 là gì? Dấu + biểu diễn phép OR.",
  "o": [
   "0",
   "1",
   "10",
   "Không xác định"
  ],
  "a": 1,
  "e": "Phép OR: 1+0=1.",
  "ex": "",
  "d": [
   "OR chỉ tắt ở 00",
   "Phép OR: 1+0=1.",
   "OR không ghép hai bit",
   "Hàng 10 của OR xác định",
   "Đề đủ dữ kiện để chọn «1». Phép OR: 1+0=1."
  ],
  "ref": "Chuong_2_Boolean_Algebra_and_Boolean_Algebra_Laws.docx · Câu 5",
  "lesson": "logic-notation-truth",
  "study": {
   "prerequisites": [
    "Dấu + trong bài này là OR.",
    "OR bằng 1 khi ít nhất một đầu vào là 1."
   ],
   "steps": [
    "Thay dấu + bằng lời OR: 1 OR 0.",
    "Có đầu vào thứ nhất bằng 1 nên OR bật.",
    "Viết kết quả một bit là 1 và chọn 1."
   ],
   "check": "Luật đơn vị X+0=X, thay X=1 được 1+0=1.",
   "pitfall": "Không ghép hai bit đầu vào thành 10; OR chỉ xuất một bit."
  }
 },
 {
  "id": "b2-6",
  "c": 2,
  "p": 3,
  "t": "Rút gọn biểu thức A+1.",
  "o": [
   "A",
   "0",
   "1",
   "A′"
  ],
  "a": 2,
  "e": "Theo luật thống trị: A+1=1 với mọi A.",
  "ex": "",
  "d": [
   "Thử A=0 thì vế trái vẫn bật",
   "OR có 1 không thể tắt",
   "Theo luật thống trị: A+1=1 với mọi A.",
   "Thử A=1 thì A′=0 nhưng tổng bằng 1",
   "Đề đủ dữ kiện để chọn «1». Theo luật thống trị: A+1=1 với mọi A."
  ],
  "ref": "Chuong_2_Boolean_Algebra_and_Boolean_Algebra_Laws.docx · Câu 6",
  "lesson": "logic-laws",
  "study": {
   "prerequisites": [
    "A chỉ có thể bằng 0 hoặc 1.",
    "OR có một đầu vào 1 thì kết quả luôn 1."
   ],
   "steps": [
    "Nếu A=0 thì A+1=0 OR 1=1.",
    "Nếu A=1 thì A+1=1 OR 1=1.",
    "Cả hai trường hợp đều bằng 1 nên rút gọn thành 1."
   ],
   "check": "Luật thống trị A+1=1 cho cùng kết quả, không phụ thuộc A.",
   "pitfall": "Đừng chọn A: khi A=0, biểu thức vẫn bằng 1 chứ không bằng A."
  }
 },
 {
  "id": "b2-7",
  "c": 2,
  "p": 3,
  "t": "Rút gọn biểu thức A·0.",
  "o": [
   "A",
   "0",
   "1",
   "A′"
  ],
  "a": 1,
  "e": "Theo luật thống trị: A·0=0 với mọi A.",
  "ex": "",
  "d": [
   "Thử A=1 thì tích vẫn 0",
   "Theo luật thống trị: A·0=0 với mọi A.",
   "Một ngõ 0 luôn chặn",
   "Thử A=0 thì A′ bật nhưng tích tắt",
   "Đề đủ dữ kiện để chọn «0». Theo luật thống trị: A·0=0 với mọi A."
  ],
  "ref": "Chuong_2_Boolean_Algebra_and_Boolean_Algebra_Laws.docx · Câu 7",
  "lesson": "logic-laws",
  "study": {
   "prerequisites": [
    "AND cần mọi đầu vào cùng 1.",
    "Hằng 0 luôn giữ trạng thái tắt, không đổi theo A."
   ],
   "steps": [
    "Cho A=0: A·0=0·0=0.",
    "Cho A=1: A·0=1·0=0.",
    "Hai giá trị của A đều cho 0, nên biểu thức rút gọn là 0."
   ],
   "check": "Công tắc cố định mở trong một đường nối tiếp ngăn dẫn dù công tắc A đóng hay mở.",
   "pitfall": "Nhầm 0 với phần tử đơn vị của AND; phần tử đơn vị của AND là 1."
  }
 },
 {
  "id": "b2-8",
  "c": 2,
  "p": 3,
  "t": "Đẳng thức nào thể hiện luật phần tử đơn vị (Identity Law)?",
  "o": [
   "A+0=A",
   "A+0=0",
   "A·0=A",
   "A+1=A"
  ],
  "a": 0,
  "e": "0 là phần tử đơn vị của OR: A+0=A. Với AND, phần tử đơn vị là 1: A·1=A.",
  "ex": "",
  "d": [
   "0 là phần tử đơn vị của OR: A+0=A. Với AND, phần tử đơn vị là 1: A·1=A.",
   "A=1 cho tổng 1",
   "Nhân 0 luôn triệt tiêu",
   "OR với 1 luôn bật",
   "Đề đủ dữ kiện để chọn «A+0=A». 0 là phần tử đơn vị của OR: A+0=A. Với AND, phần tử đơn vị là 1: A·1=A."
  ],
  "ref": "Chuong_2_Boolean_Algebra_and_Boolean_Algebra_Laws.docx · Câu 8",
  "lesson": "logic-laws",
  "study": {
   "prerequisites": [
    "Phần tử đơn vị là giá trị ghép vào mà không làm đổi A.",
    "OR với 0 giữ nguyên đầu vào; AND với 1 cũng giữ nguyên đầu vào."
   ],
   "steps": [
    "Kiểm tra A+0=A: A=0 cho 0=0, A=1 cho 1=1.",
    "A+0=0 sai khi A=1; A·0=A cũng sai khi A=1.",
    "A+1=A sai khi A=0, nên chỉ chọn A+0=A."
   ],
   "check": "Cột A+0 theo A=0,1 là 0,1, trùng cột A; đúng ý nghĩa giữ nguyên.",
   "pitfall": "Đơn vị không phải luôn là số 1: OR có đơn vị 0, AND có đơn vị 1."
  }
 },
 {
  "id": "b2-9",
  "c": 2,
  "p": 3,
  "t": "Đẳng thức nào thể hiện luật thống trị (Domination Law)?",
  "o": [
   "A+1=A",
   "A·1=0",
   "A+1=1",
   "A·0=A"
  ],
  "a": 2,
  "e": "A OR 1 luôn bằng 1; tương tự A AND 0 luôn bằng 0.",
  "ex": "",
  "d": [
   "A=0 vẫn cho tổng 1",
   "Nhân 1 giữ nguyên A",
   "A OR 1 luôn bằng 1; tương tự A AND 0 luôn bằng 0.",
   "Nhân 0 cho 0 kể cả khi A=1",
   "Đề đủ dữ kiện để chọn «A+1=1». A OR 1 luôn bằng 1; tương tự A AND 0 luôn bằng 0."
  ],
  "ref": "Chuong_2_Boolean_Algebra_and_Boolean_Algebra_Laws.docx · Câu 9",
  "lesson": "logic-laws",
  "study": {
   "prerequisites": [
    "Luật thống trị dùng một hằng để ép đầu ra không còn phụ thuộc A.",
    "OR với 1 luôn bằng 1; AND với 0 luôn bằng 0."
   ],
   "steps": [
    "Tính A+1 khi A=0 và A=1, đều được 1.",
    "A+1=A sai ở A=0; A·1=0 sai ở A=1.",
    "A·0=A sai ở A=1, nên đẳng thức đúng cần chọn là A+1=1."
   ],
   "check": "Cột OR tại mọi hàng có một đầu vào 1 đều bằng 1, xác nhận hằng 1 thống trị.",
   "pitfall": "A·1=A là đơn vị; thay vế phải bằng 0 làm đẳng thức sai."
  }
 },
 {
  "id": "b2-10",
  "c": 2,
  "p": 3,
  "t": "Theo luật phần bù (Complement Law), đẳng thức nào đúng?",
  "o": [
   "A+A′=0",
   "A+A′=1",
   "A·A′=1",
   "A=A+1"
  ],
  "a": 1,
  "e": "Một biến OR với phần bù của nó luôn bằng 1: A+A′=1.",
  "ex": "",
  "d": [
   "Hai phần bù luôn có một bên bật",
   "Một biến OR với phần bù của nó luôn bằng 1: A+A′=1.",
   "Hai phần bù không cùng bật",
   "A=0 làm hai vế khác nhau",
   "Đề đủ dữ kiện để chọn «A+A′=1». Một biến OR với phần bù của nó luôn bằng 1: A+A′=1."
  ],
  "ref": "Chuong_2_Boolean_Algebra_and_Boolean_Algebra_Laws.docx · Câu 10",
  "lesson": "logic-laws",
  "study": {
   "prerequisites": [
    "A′ là giá trị ngược A: 0′=1 và 1′=0.",
    "Phép OR cần ít nhất một bên bằng 1."
   ],
   "steps": [
    "Nếu A=0 thì A′=1 và A+A′=0+1=1.",
    "Nếu A=1 thì A′=0 và A+A′=1+0=1.",
    "Kết quả luôn 1, chọn A+A′=1."
   ],
   "check": "A và A′ không bao giờ cùng bằng 0, nên OR của chúng không thể bằng 0.",
   "pitfall": "Cặp bù AND với nhau mới bằng 0; không đổi quy tắc AND sang OR."
  }
 },
 {
  "id": "b2-11",
  "c": 2,
  "p": 3,
  "t": "Giá trị của biểu thức A·A′ là gì?",
  "o": [
   "0",
   "1",
   "A",
   "A′"
  ],
  "a": 0,
  "e": "Một biến AND với phần bù của nó luôn bằng 0.",
  "ex": "",
  "d": [
   "Một biến AND với phần bù của nó luôn bằng 0.",
   "Hai điều kiện trái ngược không cùng đúng",
   "A=1 vẫn bị A′ chặn",
   "A′=1 vẫn bị A chặn",
   "Đề đủ dữ kiện để chọn «0». Một biến AND với phần bù của nó luôn bằng 0."
  ],
  "ref": "Chuong_2_Boolean_Algebra_and_Boolean_Algebra_Laws.docx · Câu 11",
  "lesson": "logic-laws",
  "study": {
   "prerequisites": [
    "Phần bù A′ luôn khác A.",
    "AND chỉ bằng 1 khi cả hai thừa số đều 1."
   ],
   "steps": [
    "Với A=0, A′=1 nên A·A′=0·1=0.",
    "Với A=1, A′=0 nên A·A′=1·0=0.",
    "Không còn trường hợp khác, kết luận A·A′=0."
   ],
   "check": "Hai tín hiệu trái nhau không thể cùng bật nên tích không có hàng đầu ra 1.",
   "pitfall": "Không coi A′ là một biến độc lập có thể cùng bằng 1 với A."
  }
 },
 {
  "id": "b2-12",
  "c": 2,
  "p": 3,
  "t": "Theo luật phủ định kép, biểu thức (A′)′ bằng gì?",
  "o": [
   "0",
   "1",
   "A",
   "A′"
  ],
  "a": 2,
  "e": "Phủ định hai lần đưa biến trở về giá trị ban đầu: (A′)′=A.",
  "ex": "",
  "d": [
   "A=1 đảo hai lần vẫn là 1",
   "A=0 đảo hai lần vẫn là 0",
   "Phủ định hai lần đưa biến trở về giá trị ban đầu: (A′)′=A.",
   "Đây mới đảo một lần",
   "Đề đủ dữ kiện để chọn «A». Phủ định hai lần đưa biến trở về giá trị ban đầu: (A′)′=A."
  ],
  "ref": "Chuong_2_Boolean_Algebra_and_Boolean_Algebra_Laws.docx · Câu 12",
  "lesson": "logic-demorgan",
  "study": {
   "prerequisites": [
    "Dấu ′ đổi một bit sang bit còn lại.",
    "Ngoặc (A′)′ yêu cầu đảo A trước, rồi đảo kết quả lần nữa."
   ],
   "steps": [
    "Cho A=0: lần đầu ra 1, lần thứ hai ra 0.",
    "Cho A=1: lần đầu ra 0, lần thứ hai ra 1.",
    "Đầu ra cuối luôn trùng A, chọn A."
   ],
   "check": "Hai NOT mắc nối tiếp có ánh xạ 0→0 và 1→1, đúng chức năng giữ nguyên tín hiệu.",
   "pitfall": "Chỉ bỏ cả cặp dấu đảo; bỏ một dấu sẽ nhầm kết quả thành A′."
  }
 },
 {
  "id": "b2-13",
  "c": 2,
  "p": 3,
  "t": "Rút gọn biểu thức A+AB.",
  "o": [
   "A",
   "B",
   "AB",
   "A+B"
  ],
  "a": 0,
  "e": "Luật hấp thụ: A+AB=A.",
  "ex": "",
  "d": [
   "Luật hấp thụ: A+AB=A.",
   "Thử A=1,B=0 thì B bỏ sót",
   "AB bỏ sót 10",
   "A+B nhận thừa 01",
   "Đề đủ dữ kiện để chọn «A». Luật hấp thụ: A+AB=A."
  ],
  "ref": "Chuong_2_Boolean_Algebra_and_Boolean_Algebra_Laws.docx · Câu 13",
  "lesson": "logic-laws",
  "study": {
   "prerequisites": [
    "AB là A AND B, còn dấu + là OR.",
    "Luật phân phối cho phép đặt A chung: AX+AY=A(X+Y)."
   ],
   "steps": [
    "Viết A+AB=A·1+A·B.",
    "Đặt A chung được A(1+B).",
    "Vì 1+B=1 nên A(1+B)=A·1=A; chọn A."
   ],
   "check": "Ở AB=00,01,10,11, A+AB cho 0,0,1,1, đúng cột A.",
   "pitfall": "A+B nhận thừa hàng 01; AB bỏ sót hàng 10."
  }
 },
 {
  "id": "b2-14",
  "c": 2,
  "p": 4,
  "t": "Đẳng thức nào sau đây thể hiện định luật De Morgan?",
  "o": [
   "(A·B)′=A′+B′",
   "(A·B)′=A′·B′",
   "(A+B)′=A′+B′",
   "(A+B)′=A+B"
  ],
  "a": 0,
  "e": "Định luật De Morgan thứ nhất: phủ định của AND bằng OR các phần bù.",
  "ex": "",
  "d": [
   "Định luật De Morgan thứ nhất: phủ định của AND bằng OR các phần bù.",
   "Cần đổi AND sang OR",
   "Cần đổi OR sang AND",
   "Đã bỏ mất phép đảo, thử 00",
   "Đề đủ dữ kiện để chọn «(A·B)′=A′+B′». Định luật De Morgan thứ nhất: phủ định của AND bằng OR các phần bù."
  ],
  "ref": "Chuong_2_Boolean_Algebra_and_Boolean_Algebra_Laws.docx · Câu 14",
  "lesson": "logic-demorgan",
  "study": {
   "prerequisites": [
    "(AB)′ đảo kết quả của cả phép AND.",
    "De Morgan đổi AND thành OR đồng thời đảo từng thành phần."
   ],
   "steps": [
    "Bắt đầu với phần phủ định tích (A·B)′.",
    "Đổi dấu · bên trong thành + và đổi A,B thành A′,B′.",
    "Được (A·B)′=A′+B′, chọn đẳng thức (A·B)′=A′+B′."
   ],
   "check": "Theo AB=00,01,10,11, cả (AB)′ và A′+B′ đều có cột 1,1,1,0.",
   "pitfall": "Chỉ đảo biến mà giữ AND cho A′B′ sẽ sai ở hàng 01."
  }
 },
 {
  "id": "b2-15",
  "c": 2,
  "p": 4,
  "t": "Theo định luật De Morgan, (A+B)′ tương đương với biểu thức nào?",
  "o": [
   "A+B",
   "A′·B′",
   "A·B",
   "A′+B′"
  ],
  "a": 1,
  "e": "Định luật De Morgan thứ hai: (A+B)′=A′·B′.",
  "ex": "",
  "d": [
   "Thiếu đảo toàn bộ",
   "Định luật De Morgan thứ hai: (A+B)′=A′·B′.",
   "11 cho 1 trong khi NOR cho 0",
   "Đây là NAND, bật cả ở 01",
   "Đề đủ dữ kiện để chọn «A′·B′». Định luật De Morgan thứ hai: (A+B)′=A′·B′."
  ],
  "ref": "Chuong_2_Boolean_Algebra_and_Boolean_Algebra_Laws.docx · Câu 15",
  "lesson": "logic-demorgan",
  "study": {
   "prerequisites": [
    "(A+B)′ là OR xong mới NOT.",
    "Phủ định một OR bằng AND các phần bù."
   ],
   "steps": [
    "Xác định dấu đảo áp dụng cho toàn bộ A+B.",
    "Đổi OR thành AND, đảo A thành A′ và B thành B′.",
    "Viết (A+B)′=A′·B′, chọn A′·B′."
   ],
   "check": "Cả hai biểu thức bằng 1 duy nhất tại 00 và bằng 0 tại 01,10,11.",
   "pitfall": "A′+B′ bật cả ở 01 và 10, trong khi phủ định OR phải tắt ở đó."
  }
 },
 {
  "id": "b2-16",
  "c": 2,
  "p": 3,
  "t": "Với A=1 và B=0, giá trị của A·B là bao nhiêu?",
  "o": [
   "0",
   "1",
   "10",
   "Không xác định"
  ],
  "a": 0,
  "e": "AND cần cả hai đầu vào bằng 1; 1·0=0.",
  "ex": "",
  "d": [
   "AND cần cả hai đầu vào bằng 1; 1·0=0.",
   "1 cần cả A và B bật",
   "10 là chuỗi hai bit",
   "AND đã xác định cho cặp 10",
   "Đề đủ dữ kiện để chọn «0». AND cần cả hai đầu vào bằng 1; 1·0=0."
  ],
  "ref": "Chuong_2_Boolean_Algebra_and_Boolean_Algebra_Laws.docx · Câu 16",
  "lesson": "logic-notation-truth",
  "study": {
   "prerequisites": [
    "Thay giá trị nghĩa là viết 1 vào chỗ A và 0 vào chỗ B.",
    "A·B là AND, chỉ bằng 1 khi A=B=1."
   ],
   "steps": [
    "Thay A=1,B=0 vào A·B được 1·0.",
    "B=0 làm điều kiện cả hai đầu vào cùng 1 không đạt.",
    "Tính được 0, chọn 0."
   ],
   "check": "Dùng luật A·0=0 với A=1 cũng thu được 0.",
   "pitfall": "A=1 riêng lẻ không đủ bật AND nếu B vẫn bằng 0."
  }
 },
 {
  "id": "b2-17",
  "c": 2,
  "p": 3,
  "t": "Với A=1 và B=0, giá trị của A+B là bao nhiêu?",
  "o": [
   "0",
   "1",
   "10",
   "Không xác định"
  ],
  "a": 1,
  "e": "OR bằng 1 nếu ít nhất một đầu vào bằng 1.",
  "ex": "",
  "d": [
   "Có A=1 thì OR bật",
   "OR bằng 1 nếu ít nhất một đầu vào bằng 1.",
   "Phép logic chỉ xuất một bit",
   "OR đã xác định cho cặp 10",
   "Đề đủ dữ kiện để chọn «1». OR bằng 1 nếu ít nhất một đầu vào bằng 1."
  ],
  "ref": "Chuong_2_Boolean_Algebra_and_Boolean_Algebra_Laws.docx · Câu 17",
  "lesson": "logic-notation-truth",
  "study": {
   "prerequisites": [
    "A+B là OR, không phải viết hai bit cạnh nhau.",
    "Ít nhất một có nghĩa là một hoặc cả hai đầu vào bằng 1."
   ],
   "steps": [
    "Thay A=1,B=0 được A+B=1+0.",
    "A đã bằng 1 nên OR có ít nhất một đầu vào bật.",
    "Đầu ra là 1, chọn 1."
   ],
   "check": "Cột OR ở hàng AB=10 là 1; luật A+0=A cũng cho 1.",
   "pitfall": "Không yêu cầu cả hai bit bằng 1; đó là điều kiện AND."
  }
 },
 {
  "id": "b2-18",
  "c": 2,
  "p": 3,
  "t": "Phép XOR cho đầu ra bằng 1 trong trường hợp nào?",
  "o": [
   "Cả hai đầu vào bằng 0",
   "Cả hai đầu vào bằng 1",
   "Hai đầu vào khác nhau",
   "Ít nhất một đầu vào bằng 0"
  ],
  "a": 2,
  "e": "XOR bằng 1 khi hai đầu vào khác nhau.",
  "ex": "",
  "d": [
   "00 là hai bit giống nhau",
   "11 cũng giống nhau",
   "XOR bằng 1 khi hai đầu vào khác nhau.",
   "Điều kiện này nhận thừa 00",
   "Đề đủ dữ kiện để chọn «Hai đầu vào khác nhau». XOR bằng 1 khi hai đầu vào khác nhau."
  ],
  "ref": "Chuong_2_Boolean_Algebra_and_Boolean_Algebra_Laws.docx · Câu 18",
  "lesson": "logic-notation-truth",
  "study": {
   "prerequisites": [
    "XOR hai đầu vào là OR loại trừ.",
    "Hai bit khác nhau chỉ gồm 01 và 10."
   ],
   "steps": [
    "Tính XOR ở 00 và 11: hai bit giống nhau nên được 0.",
    "Tính XOR ở 01 và 10: hai bit khác nhau nên được 1.",
    "Hai hàng cho 1 cùng có điều kiện hai đầu vào khác nhau; chọn điều kiện này."
   ],
   "check": "Công thức A′B+AB′ chỉ bật ở 01 hoặc 10, trùng quy tắc XOR.",
   "pitfall": "Ít nhất một đầu vào bằng 0 còn nhận 00, nhưng XOR(0,0)=0."
  }
 },
 {
  "id": "b2-19",
  "c": 2,
  "p": 3,
  "t": "Với A=1 và B=0, giá trị của A⊕B là bao nhiêu?",
  "o": [
   "0",
   "1",
   "10",
   "Không xác định"
  ],
  "a": 1,
  "e": "Hai đầu vào khác nhau nên 1⊕0=1.",
  "ex": "",
  "d": [
   "0 chỉ khi hai bit bằng nhau",
   "Hai đầu vào khác nhau nên 1⊕0=1.",
   "XOR trả một bit",
   "XOR có quy tắc rõ cho 10",
   "Đề đủ dữ kiện để chọn «1». Hai đầu vào khác nhau nên 1⊕0=1."
  ],
  "ref": "Chuong_2_Boolean_Algebra_and_Boolean_Algebra_Laws.docx · Câu 19",
  "lesson": "logic-notation-truth",
  "study": {
   "prerequisites": [
    "Ký hiệu ⊕ biểu diễn XOR.",
    "XOR hai bit khác nhau cho 1, giống nhau cho 0."
   ],
   "steps": [
    "Thay A=1,B=0 được 1⊕0.",
    "So sánh 1 với 0: chúng khác nhau.",
    "XOR vì vậy bằng 1, chọn 1."
   ],
   "check": "Thay vào A′B+AB′: 0·0+1·1=0+1=1.",
   "pitfall": "Không áp dụng quy tắc AND 1·0=0 cho ký hiệu ⊕."
  }
 },
 {
  "id": "b2-20",
  "c": 2,
  "p": 3,
  "t": "Đèn bật khi A bật hoặc khi cả A và B cùng bật. Có thể thay mạch bằng biểu thức nào?",
  "o": [
   "A",
   "A′B",
   "AB′",
   "A+B+A"
  ],
  "a": 0,
  "e": "Đây cũng là luật hấp thụ: A+AB=A. Câu này trùng dạng với câu 13 trong bộ đại số Boole.",
  "ex": "",
  "d": [
   "Đây cũng là luật hấp thụ: A+AB=A. Câu này trùng dạng với câu 13 trong bộ đại số Boole.",
   "A′B bật ở 01, còn mạch đề bài tắt ở 01.",
   "AB′ tắt ở 11, còn mạch đề bài bật ở 11.",
   "A+B+A=A+B bật ở 01 do có B đứng riêng, còn mạch đề bài tắt ở 01.",
   "Hai trường hợp A=0 và A=1 cho F=0 và F=1 bất kể B, nên biểu thức thay thế đúng là A."
  ],
  "ref": "Chuong_2_Boolean_Algebra_and_Boolean_Algebra_Laws.docx · Câu 20",
  "lesson": "logic-laws",
  "study": {
   "prerequisites": [
    "Từ hoặc giữa hai điều kiện bật được biểu diễn bằng OR.",
    "Điều kiện cả A và B cùng bật viết là AB."
   ],
   "steps": [
    "Dịch câu đèn bật thành F=A+AB.",
    "Nếu A=0 thì cả A và AB bằng 0, nên F=0 dù B thế nào.",
    "Nếu A=1 thì nhánh A đã làm F=1, nên F luôn bằng A; chọn A."
   ],
   "check": "F ở 00,01,10,11 là 0,0,1,1; phương án A+B+A cho 0,1,1,1 nên sai ở 01.",
   "pitfall": "Phương án A+B+A thêm B đứng riêng, khiến đèn bật sai khi A=0,B=1."
  }
 },
 {
  "id": "b2-21",
  "c": 2,
  "p": 3,
  "t": "Đẳng thức A+0=A thể hiện quy luật đại số Boole nào?",
  "o": [
   "Luật phần bù",
   "Luật phần tử đơn vị",
   "Luật hấp thụ",
   "Luật lũy đẳng"
  ],
  "a": 1,
  "e": "A OR 0 vẫn bằng A; 0 là phần tử đơn vị của phép OR.",
  "ex": "",
  "d": [
   "Phần bù cần A′",
   "A OR 0 vẫn bằng A; 0 là phần tử đơn vị của phép OR.",
   "Hấp thụ dạng A+AB",
   "Lũy đẳng lặp A+A",
   "Đề đủ dữ kiện để chọn «Luật phần tử đơn vị». A OR 0 vẫn bằng A; 0 là phần tử đơn vị của phép OR."
  ],
  "ref": "Chuong_2_Boolean_Algebra_and_Boolean_Algebra_Laws.docx · Câu 21",
  "lesson": "logic-laws",
  "study": {
   "prerequisites": [
    "Phần tử đơn vị giữ nguyên toán hạng ban đầu.",
    "Phép OR với 0 không thêm điều kiện bật nào."
   ],
   "steps": [
    "Xét A=0: 0+0=0, giữ nguyên A.",
    "Xét A=1: 1+0=1, cũng giữ nguyên A.",
    "Hằng 0 giữ nguyên A qua OR nên đẳng thức thuộc luật phần tử đơn vị."
   ],
   "check": "Không có A′ để dùng phần bù và không lặp A+A để dùng lũy đẳng; dạng này đúng A+0=A.",
   "pitfall": "Thấy hằng 0 chưa đủ gọi là thống trị: A·0=0 mới ép kết quả về 0."
  }
 },
 {
  "id": "b2-22",
  "c": 2,
  "p": 3,
  "t": "Đẳng thức A·1=A thể hiện quy luật nào?",
  "o": [
   "Luật phần tử đơn vị",
   "Luật phần tử không",
   "Luật phần bù",
   "Luật kết hợp"
  ],
  "a": 0,
  "e": "1 là phần tử đơn vị của phép AND.",
  "ex": "",
  "d": [
   "1 là phần tử đơn vị của phép AND.",
   "Nhân 0 mới triệt tiêu",
   "Phần bù cần A′",
   "Kết hợp thay cách đặt ngoặc",
   "Đề đủ dữ kiện để chọn «Luật phần tử đơn vị». 1 là phần tử đơn vị của phép AND."
  ],
  "ref": "Chuong_2_Boolean_Algebra_and_Boolean_Algebra_Laws.docx · Câu 22",
  "lesson": "logic-laws",
  "study": {
   "prerequisites": [
    "AND với 1 cho kết quả bằng đầu vào còn lại.",
    "Luật đơn vị nói một hằng giữ nguyên giá trị của biến."
   ],
   "steps": [
    "Thử A=0: A·1=0·1=0=A.",
    "Thử A=1: A·1=1·1=1=A.",
    "1 không làm đổi A qua AND nên chọn luật phần tử đơn vị."
   ],
   "check": "Trong đường công tắc nối tiếp, một công tắc luôn đóng cho phép đầu ra phụ thuộc đúng vào công tắc A.",
   "pitfall": "Đừng gọi là phần tử không: AND với 0 mới làm mất ảnh hưởng của A."
  }
 },
 {
  "id": "b2-23",
  "c": 2,
  "p": 3,
  "t": "Kết quả rút gọn của A+1 là gì?",
  "o": [
   "A",
   "0",
   "1",
   "A′"
  ],
  "a": 2,
  "e": "Luật thống trị: A+1=1.",
  "ex": "",
  "d": [
   "A=0 vẫn cho 1",
   "1 đã buộc OR bật",
   "Luật thống trị: A+1=1.",
   "A=1 thì A′ lại tắt",
   "Đề đủ dữ kiện để chọn «1». Luật thống trị: A+1=1."
  ],
  "ref": "Chuong_2_Boolean_Algebra_and_Boolean_Algebra_Laws.docx · Câu 23",
  "lesson": "logic-laws",
  "study": {
   "prerequisites": [
    "Dấu + là OR, trong đó 1+1=1.",
    "Một đầu vào OR cố định 1 làm đầu ra cố định 1."
   ],
   "steps": [
    "Thay A=0 thì A+1=0+1=1.",
    "Thay A=1 thì A+1=1+1=1.",
    "Gộp cả hai trường hợp: biểu thức bằng hằng 1, chọn 1."
   ],
   "check": "Vế phải 1 có cột 1,1 theo A=0,1, trùng chính xác cột A+1.",
   "pitfall": "A′ sai ở A=1 vì A′=0 trong khi A+1=1."
  }
 },
 {
  "id": "b2-24",
  "c": 2,
  "p": 3,
  "t": "Kết quả rút gọn của A·0 là gì?",
  "o": [
   "A",
   "0",
   "1",
   "A′"
  ],
  "a": 1,
  "e": "Luật thống trị: A·0=0.",
  "ex": "",
  "d": [
   "A=1 vẫn cho 0",
   "Luật thống trị: A·0=0.",
   "0 đã buộc AND tắt",
   "A=0 thì A′ lại bật",
   "Đề đủ dữ kiện để chọn «0». Luật thống trị: A·0=0."
  ],
  "ref": "Chuong_2_Boolean_Algebra_and_Boolean_Algebra_Laws.docx · Câu 24",
  "lesson": "logic-laws",
  "study": {
   "prerequisites": [
    "Dấu · biểu diễn AND.",
    "Để AND bằng 1, không được có đầu vào nào bằng 0."
   ],
   "steps": [
    "Nhận ra thừa số thứ hai là hằng 0.",
    "A=0 cho 0·0=0; A=1 cho 1·0=0.",
    "Tích luôn 0 nên chọn 0."
   ],
   "check": "Luật thống trị A·0=0 xác nhận đáp án không thể thay đổi theo A.",
   "pitfall": "Chọn A sẽ sai ngay khi A=1 vì 1·0 vẫn là 0."
  }
 },
 {
  "id": "b2-25",
  "c": 2,
  "p": 3,
  "t": "Đẳng thức A+A=A thể hiện luật nào?",
  "o": [
   "Luật lũy đẳng",
   "Luật phần tử đơn vị",
   "Luật phần bù",
   "Luật phân phối"
  ],
  "a": 0,
  "e": "Luật lũy đẳng: một biến OR với chính nó vẫn là chính nó.",
  "ex": "",
  "d": [
   "Luật lũy đẳng: một biến OR với chính nó vẫn là chính nó.",
   "Đơn vị dùng hằng 0 hoặc 1",
   "Thiếu A′ để thành phần bù",
   "Phân phối cần hai loại phép toán",
   "Đề đủ dữ kiện để chọn «Luật lũy đẳng». Luật lũy đẳng: một biến OR với chính nó vẫn là chính nó."
  ],
  "ref": "Chuong_2_Boolean_Algebra_and_Boolean_Algebra_Laws.docx · Câu 25",
  "lesson": "logic-laws",
  "study": {
   "prerequisites": [
    "Lũy đẳng nghĩa là kết hợp một giá trị với chính nó vẫn giữ nguyên.",
    "OR của 00 bằng 0, OR của 11 bằng 1."
   ],
   "steps": [
    "Khi A=0, A+A=0+0=0.",
    "Khi A=1, A+A=1+1=1.",
    "Đây là OR lặp cùng một biến mà vẫn bằng biến ấy, chọn luật lũy đẳng."
   ],
   "check": "Đưa cùng tín hiệu A vào cả hai đầu OR cho ánh xạ 0→0,1→1, đúng chức năng dây A.",
   "pitfall": "Trong Boole 1+1=1; dùng phép cộng số học sẽ làm hỏng luật này."
  }
 },
 {
  "id": "b2-26",
  "c": 2,
  "p": 3,
  "t": "Đẳng thức A·A=A thể hiện luật nào?",
  "o": [
   "Luật kết hợp",
   "Luật lũy đẳng",
   "Luật hấp thụ",
   "Luật phần tử không"
  ],
  "a": 1,
  "e": "Luật lũy đẳng áp dụng cho AND: A·A=A.",
  "ex": "",
  "d": [
   "Kết hợp đổi cách nhóm",
   "Luật lũy đẳng áp dụng cho AND: A·A=A.",
   "Hấp thụ dạng A(A+B)",
   "Phần tử không cần hằng 0",
   "Đề đủ dữ kiện để chọn «Luật lũy đẳng». Luật lũy đẳng áp dụng cho AND: A·A=A."
  ],
  "ref": "Chuong_2_Boolean_Algebra_and_Boolean_Algebra_Laws.docx · Câu 26",
  "lesson": "logic-laws",
  "study": {
   "prerequisites": [
    "Hai lần xuất hiện A luôn có cùng giá trị.",
    "Luật lũy đẳng áp dụng cho cả AND lẫn OR."
   ],
   "steps": [
    "A=0 thì A·A=0·0=0.",
    "A=1 thì A·A=1·1=1.",
    "Lặp A qua AND vẫn ra A, nên tên luật là lũy đẳng."
   ],
   "check": "Vế A·A có cột 0,1 theo A=0,1, trùng cột A mà không cần hằng 0 hay 1.",
   "pitfall": "Không gọi là kết hợp: đề không đổi ngoặc giữa ba toán hạng."
  }
 },
 {
  "id": "b2-27",
  "c": 2,
  "p": 3,
  "t": "Theo luật phần bù, giá trị của A+A′ là gì?",
  "o": [
   "0",
   "1",
   "A",
   "A′"
  ],
  "a": 1,
  "e": "Một biến và phần bù của nó OR với nhau luôn bằng 1.",
  "ex": "",
  "d": [
   "Phép AND hai phần bù mới ra 0",
   "Một biến và phần bù của nó OR với nhau luôn bằng 1.",
   "Khi A=0 tổng vẫn 1",
   "Khi A=1 tổng vẫn 1",
   "Đề đủ dữ kiện để chọn «1». Một biến và phần bù của nó OR với nhau luôn bằng 1."
  ],
  "ref": "Chuong_2_Boolean_Algebra_and_Boolean_Algebra_Laws.docx · Câu 27",
  "lesson": "logic-laws",
  "study": {
   "prerequisites": [
    "A′ là phần bù, luôn ngược với A.",
    "OR bằng 0 chỉ khi cả hai đầu vào cùng 0."
   ],
   "steps": [
    "A=0 kéo theo A′=1, nên A+A′=0+1=1.",
    "A=1 kéo theo A′=0, nên A+A′=1+0=1.",
    "Cả hai trường hợp đều cho 1, chọn hằng 1."
   ],
   "check": "Vì A và A′ không thể cùng 0, điều kiện duy nhất khiến OR tắt không bao giờ xảy ra.",
   "pitfall": "Không thay dấu + bằng ·; AND của cặp bù có kết quả ngược lại là 0."
  }
 },
 {
  "id": "b2-28",
  "c": 2,
  "p": 3,
  "t": "Theo luật phần bù, giá trị của A·A′ là gì?",
  "o": [
   "0",
   "1",
   "A",
   "A+A′"
  ],
  "a": 0,
  "e": "Một biến và phần bù AND với nhau luôn bằng 0.",
  "ex": "",
  "d": [
   "Một biến và phần bù AND với nhau luôn bằng 0.",
   "OR hai phần bù mới ra 1",
   "Khi A=1 tích vẫn 0",
   "Tổng hai phần bù luôn 1",
   "Đề đủ dữ kiện để chọn «0». Một biến và phần bù AND với nhau luôn bằng 0."
  ],
  "ref": "Chuong_2_Boolean_Algebra_and_Boolean_Algebra_Laws.docx · Câu 28",
  "lesson": "logic-laws",
  "study": {
   "prerequisites": [
    "Nếu A=1 thì A′=0, nếu A=0 thì A′=1.",
    "Một thừa số bằng 0 đủ làm tích AND bằng 0."
   ],
   "steps": [
    "Xét A=0, tích là 0·1=0.",
    "Xét A=1, tích là 1·0=0.",
    "Tích không bao giờ bật, vậy A·A′=0, chọn 0."
   ],
   "check": "Phương án A+A′ luôn bằng 1, nên không thể bằng một tích chưa bao giờ nhận 1.",
   "pitfall": "A và A′ là một cặp ràng buộc, không được chọn cả hai bằng 1."
  }
 },
 {
  "id": "b2-29",
  "c": 2,
  "p": 3,
  "t": "Đẳng thức (A′)′=A thể hiện luật nào?",
  "o": [
   "Luật giao hoán",
   "Luật phủ định kép (involution)",
   "Luật hấp thụ",
   "Luật phân phối"
  ],
  "a": 1,
  "e": "Phủ định của phủ định trả về biến ban đầu.",
  "ex": "",
  "d": [
   "Không đổi thứ tự toán hạng",
   "Phủ định của phủ định trả về biến ban đầu.",
   "Không có nhánh con như AB",
   "Không khai triển tích hay tổng",
   "Đề đủ dữ kiện để chọn «Luật phủ định kép (involution)». Phủ định của phủ định trả về biến ban đầu."
  ],
  "ref": "Chuong_2_Boolean_Algebra_and_Boolean_Algebra_Laws.docx · Câu 29",
  "lesson": "logic-demorgan",
  "study": {
   "prerequisites": [
    "Một phủ định đổi 0↔1.",
    "Phủ định kép nghĩa là đảo liên tiếp hai lần cùng tín hiệu."
   ],
   "steps": [
    "Đọc (A′)′ là NOT của NOT A.",
    "Tính hai đường đi: 0→1→0 và 1→0→1.",
    "Cả hai đều quay về A, nên chọn luật phủ định kép."
   ],
   "check": "Ghép hai cổng NOT cho bảng 0→0,1→1, không có đổi thứ tự biến hoặc phân phối nào.",
   "pitfall": "Không nhầm hai dấu đảo với hai biến có phần bù; đây chỉ là một A được đảo hai lần."
  }
 },
 {
  "id": "b2-30",
  "c": 2,
  "p": 3,
  "t": "Quy luật nào cho phép hoán đổi vị trí các toán hạng, như A+B=B+A?",
  "o": [
   "Luật kết hợp",
   "Luật phân phối",
   "Luật giao hoán",
   "Luật hấp thụ"
  ],
  "a": 2,
  "e": "Luật giao hoán cho phép đổi thứ tự các toán hạng của AND hoặc OR.",
  "ex": "",
  "d": [
   "Không đổi ngoặc",
   "Không nhân qua một tổng",
   "Luật giao hoán cho phép đổi thứ tự các toán hạng của AND hoặc OR.",
   "Không loại nhóm con",
   "Đề đủ dữ kiện để chọn «Luật giao hoán». Luật giao hoán cho phép đổi thứ tự các toán hạng của AND hoặc OR."
  ],
  "ref": "Chuong_2_Boolean_Algebra_and_Boolean_Algebra_Laws.docx · Câu 30",
  "lesson": "logic-laws",
  "study": {
   "prerequisites": [
    "Toán hạng là giá trị đứng hai bên phép toán, ở đây là A và B.",
    "Giao hoán là đổi chỗ toán hạng mà giữ phép toán."
   ],
   "steps": [
    "So A+B với B+A: A,B đổi vị trí nhưng vẫn nối bằng OR.",
    "Ở 00,01,10,11, cả hai thứ tự cho 0,1,1,1.",
    "Đổi thứ tự mà không đổi kết quả là luật giao hoán; chọn luật này."
   ],
   "check": "AND cũng có AB=BA: cả hai chỉ bật ở 11, nên quy tắc đổi chỗ áp dụng cho hai phép cơ bản.",
   "pitfall": "Kết hợp đổi vị trí ngoặc, ví dụ A+(B+C), không chỉ đổi A và B."
  }
 },
 {
  "id": "b2-31",
  "c": 2,
  "p": 3,
  "t": "Đẳng thức A·(B·C)=(A·B)·C thể hiện luật nào?",
  "o": [
   "Luật kết hợp",
   "Luật giao hoán",
   "Luật phần bù",
   "Luật phần tử đơn vị"
  ],
  "a": 0,
  "e": "Luật kết hợp thay đổi cách đặt dấu ngoặc mà không thay đổi thứ tự toán hạng.",
  "ex": "",
  "d": [
   "Luật kết hợp thay đổi cách đặt dấu ngoặc mà không thay đổi thứ tự toán hạng.",
   "Vị trí A,B,C vẫn giữ nguyên",
   "Không xuất hiện A′",
   "Không có hằng đơn vị",
   "Đề đủ dữ kiện để chọn «Luật kết hợp». Luật kết hợp thay đổi cách đặt dấu ngoặc mà không thay đổi thứ tự toán hạng."
  ],
  "ref": "Chuong_2_Boolean_Algebra_and_Boolean_Algebra_Laws.docx · Câu 31",
  "lesson": "logic-laws",
  "study": {
   "prerequisites": [
    "Ngoặc xác định nhóm được tính trước.",
    "AND ba đầu vào bằng 1 chỉ khi A,B,C đều 1."
   ],
   "steps": [
    "Vế trái tính BC trước, vế phải tính AB trước; thứ tự A,B,C giữ nguyên.",
    "Nếu có một bit 0 thì cả hai vế đều bằng 0; nếu 111 thì cả hai bằng 1.",
    "Đẳng thức đổi nhóm tính trước nên thuộc luật kết hợp."
   ],
   "check": "Theo ABC=000 đến 111, cả A(BC) và (AB)C đều có cột 0,0,0,0,0,0,0,1.",
   "pitfall": "Không gọi là giao hoán vì không có toán hạng nào đổi chỗ."
  }
 },
 {
  "id": "b2-32",
  "c": 2,
  "p": 3,
  "t": "Biểu thức nào thể hiện phép AND phân phối đối với phép OR?",
  "o": [
   "A·(B+C)=A·B+A·C",
   "A+B=B+A",
   "A+A=A",
   "A+A′=1"
  ],
  "a": 0,
  "e": "Phân phối AND đối với OR: A(B+C)=AB+AC.",
  "ex": "",
  "d": [
   "Phân phối AND đối với OR: A(B+C)=AB+AC.",
   "Đổi thứ tự là giao hoán",
   "Lặp A là lũy đẳng",
   "A với A′ là phần bù",
   "Đề đủ dữ kiện để chọn «A·(B+C)=A·B+A·C». Phân phối AND đối với OR: A(B+C)=AB+AC."
  ],
  "ref": "Chuong_2_Boolean_Algebra_and_Boolean_Algebra_Laws.docx · Câu 32",
  "lesson": "logic-laws",
  "study": {
   "prerequisites": [
    "Phân phối là đưa phép ngoài ngoặc vào từng thành phần bên trong.",
    "A(B+C) nghĩa là A AND với kết quả B OR C."
   ],
   "steps": [
    "Nhận A là thừa số ngoài ngoặc B+C.",
    "Cho A AND với B được AB, với C được AC, rồi OR hai nhánh: AB+AC.",
    "Chọn A·(B+C)=A·B+A·C."
   ],
   "check": "Nếu A=0 thì hai vế đều 0; nếu A=1 thì hai vế đều B+C, bao quát mọi B,C.",
   "pitfall": "A+B=B+A chỉ đổi thứ tự; không có một AND được đưa vào tổng."
  }
 },
 {
  "id": "b2-33",
  "c": 2,
  "p": 3,
  "t": "Biểu thức nào thể hiện luật phân phối của phép AND đối với phép OR?",
  "o": [
   "A·(B+C)=A·B+A·C",
   "A+B·C=(A+B)(A+C)",
   "A+B=B+A",
   "A·B=B·A"
  ],
  "a": 0,
  "e": "AND được phân phối lên từng số hạng của OR, nên A·(B+C)=A·B+A·C.",
  "ex": "",
  "d": [
   "AND được phân phối lên từng số hạng của OR, nên A·(B+C)=A·B+A·C.",
   "Đây là OR phân phối qua AND, đúng nhưng ngược yêu cầu",
   "Chỉ đổi chỗ trong tổng",
   "Chỉ đổi chỗ trong tích",
   "Đề đủ dữ kiện để chọn «A·(B+C)=A·B+A·C». AND được phân phối lên từng số hạng của OR, nên A·(B+C)=A·B+A·C."
  ],
  "ref": "Chuong_2_Boolean_Algebra_and_Boolean_Algebra_Laws.docx · Câu 33",
  "lesson": "logic-laws",
  "study": {
   "prerequisites": [
    "AND phân phối qua OR có mẫu X(Y+Z)=XY+XZ.",
    "Boole còn có OR phân phối qua AND, nhưng đó là dạng khác."
   ],
   "steps": [
    "Khớp X=A,Y=B,Z=C vào mẫu AND ngoài tổng.",
    "Thu được A(B+C)=AB+AC; chọn đẳng thức A·(B+C)=A·B+A·C.",
    "A+BC=(A+B)(A+C) đặt OR ở ngoài tích nên đúng về toán nhưng không đúng hướng đề yêu cầu."
   ],
   "check": "Theo ABC=000,001,010,011,100,101,110,111, hai vế A(B+C)=AB+AC cùng cho 0,0,0,0,0,1,1,1.",
   "pitfall": "Đề hỏi AND phân phối qua OR; không chọn A+BC=(A+B)(A+C) chỉ vì nó cũng là đẳng thức đúng."
  }
 },
 {
  "id": "b2-34",
  "c": 2,
  "p": 3,
  "t": "Hai nhánh song song lần lượt cho A và A·B. Tín hiệu OR tối giản ở đầu ra là gì?",
  "o": [
   "A",
   "B",
   "AB",
   "A+B"
  ],
  "a": 0,
  "e": "Dùng luật hấp thụ: A+AB=A.",
  "ex": "",
  "d": [
   "Dùng luật hấp thụ: A+AB=A.",
   "B bỏ sót 10",
   "AB cũng bỏ sót 10 vì buộc B bật",
   "A+B nhận thừa 01",
   "Đề đủ dữ kiện để chọn «A». Dùng luật hấp thụ: A+AB=A."
  ],
  "ref": "Chuong_2_Boolean_Algebra_and_Boolean_Algebra_Laws.docx · Câu 34",
  "lesson": "logic-laws",
  "study": {
   "prerequisites": [
    "Hai nhánh đưa vào OR tạo tổng logic các đầu ra nhánh.",
    "Nhánh AB chỉ bật trong các trường hợp A đã bật."
   ],
   "steps": [
    "Viết đầu ra F=A+AB.",
    "Đặt A chung: F=A(1+B).",
    "Rút 1+B=1 rồi A·1=A; chọn A."
   ],
   "check": "Tại 10, F=1 nên B và AB đều sai; tại 01, F=0 nên A+B sai; A khớp đủ bốn hàng.",
   "pitfall": "Nhánh AB là điều kiện chặt hơn A, không tạo thêm trường hợp bật."
  }
 },
 {
  "id": "b2-35",
  "c": 2,
  "p": 3,
  "t": "Luật Boole nào được dùng để rút gọn A+AB=A?",
  "o": [
   "Luật phần tử đơn vị",
   "Luật hấp thụ",
   "Luật phần bù",
   "Luật kết hợp"
  ],
  "a": 1,
  "e": "Đây là luật hấp thụ, vì hạng AB đã được bao hàm trong A.",
  "ex": "",
  "d": [
   "Không có hằng đơn vị viết trực tiếp",
   "Đây là luật hấp thụ, vì hạng AB đã được bao hàm trong A.",
   "Không có biến đảo",
   "Đổi ngoặc không bỏ được AB",
   "Đề đủ dữ kiện để chọn «Luật hấp thụ». Đây là luật hấp thụ, vì hạng AB đã được bao hàm trong A."
  ],
  "ref": "Chuong_2_Boolean_Algebra_and_Boolean_Algebra_Laws.docx · Câu 35",
  "lesson": "logic-laws",
  "study": {
   "prerequisites": [
    "Hấp thụ bỏ nhánh hẹp khi đã có nhánh rộng bao trùm.",
    "AB=1 luôn kéo theo A=1."
   ],
   "steps": [
    "Xét A=0: AB=0 và A+AB=0.",
    "Xét A=1: A+AB=1 dù B là 0 hay 1.",
    "A đã bao trùm nhánh AB nên đẳng thức dùng luật hấp thụ."
   ],
   "check": "Đặt A chung cho A(1+B)=A, chứng minh nhánh AB bị bỏ mà cột 0,0,1,1 không đổi.",
   "pitfall": "Luật kết hợp chỉ chuyển ngoặc, không tự loại được nhánh AB."
  }
 },
 {
  "id": "b2-36",
  "c": 2,
  "p": 3,
  "t": "Rút gọn biểu thức A(A+B).",
  "o": [
   "A",
   "B",
   "AB",
   "A+B"
  ],
  "a": 0,
  "e": "Luật hấp thụ: A(A+B)=A.",
  "ex": "",
  "d": [
   "Luật hấp thụ: A(A+B)=A.",
   "B bỏ sót 10",
   "AB đòi thêm B nên bỏ sót 10",
   "A+B bật cả khi A=0,B=1",
   "Đề đủ dữ kiện để chọn «A». Luật hấp thụ: A(A+B)=A."
  ],
  "ref": "Chuong_2_Boolean_Algebra_and_Boolean_Algebra_Laws.docx · Câu 36",
  "lesson": "logic-laws",
  "study": {
   "prerequisites": [
    "A(A+B) là AND giữa A và một tổng OR.",
    "Luật lũy đẳng cho AA=A; hấp thụ cho A+AB=A."
   ],
   "steps": [
    "Phân phối A(A+B)=AA+AB.",
    "Dùng AA=A được A+AB.",
    "Hấp thụ AB vào A được A, chọn A."
   ],
   "check": "Nếu A=0 thì tích bằng 0; nếu A=1 thì ngoặc 1+B=1 và tích bằng 1, đúng A.",
   "pitfall": "AB sai tại 10 vì biểu thức đề cho 1·(1+0)=1, còn AB=0."
  }
 },
 {
  "id": "b2-37",
  "c": 2,
  "p": 4,
  "t": "Dạng De Morgan nào khai triển phủ định của một tích AND?",
  "o": [
   "(A·B)′=A′·B′",
   "(A·B)′=A′+B′",
   "(A+B)′=A′·B′",
   "(A·B)′=A·B"
  ],
  "a": 1,
  "e": "Phủ định của tích AND bằng tổng OR của từng phần bù: (AB)′=A′+B′.",
  "ex": "",
  "d": [
   "Chưa đổi AND thành OR",
   "Phủ định của tích AND bằng tổng OR của từng phần bù: (AB)′=A′+B′.",
   "Đây là công thức cho phủ định tổng",
   "Bỏ đảo sẽ sai tại 11",
   "Đề đủ dữ kiện để chọn «(A·B)′=A′+B′». Phủ định của tích AND bằng tổng OR của từng phần bù: (AB)′=A′+B′."
  ],
  "ref": "Chuong_2_Boolean_Algebra_and_Boolean_Algebra_Laws.docx · Câu 37",
  "lesson": "logic-demorgan",
  "study": {
   "prerequisites": [
    "Tích AND là biểu thức A·B.",
    "Dấu đảo ngoài một tích cần đổi AND sang OR và đảo từng thừa số."
   ],
   "steps": [
    "Giữ vế trái là phủ định tích: (A·B)′.",
    "Đưa đảo vào: A đổi thành A′, B thành B′, dấu · thành +.",
    "Chọn (A·B)′=A′+B′."
   ],
   "check": "Ở 00,01,10,11, (AB)′ và A′+B′ cùng cho 1,1,1,0; A′B′ chỉ cho 1,0,0,0.",
   "pitfall": "(A+B)′=A′B′ là De Morgan đúng nhưng khai triển phủ định tổng, không phải tích được hỏi."
  }
 },
 {
  "id": "b2-38",
  "c": 2,
  "p": 4,
  "t": "Theo định luật De Morgan thứ hai, đẳng thức nào đúng?",
  "o": [
   "(A+B)′=A′+B′",
   "(A+B)′=A·B",
   "(A+B)′=A′·B′",
   "(A+B)′=A+B"
  ],
  "a": 2,
  "e": "Phủ định của tổng OR bằng tích AND của từng phần bù: (A+B)′=A′B′.",
  "ex": "",
  "d": [
   "Chưa đổi OR thành AND",
   "Thiếu đảo trên từng biến",
   "Phủ định của tổng OR bằng tích AND của từng phần bù: (A+B)′=A′B′.",
   "Đã bỏ phủ định, thử 00",
   "Đề đủ dữ kiện để chọn «(A+B)′=A′·B′». Phủ định của tổng OR bằng tích AND của từng phần bù: (A+B)′=A′B′."
  ],
  "ref": "Chuong_2_Boolean_Algebra_and_Boolean_Algebra_Laws.docx · Câu 38",
  "lesson": "logic-demorgan",
  "study": {
   "prerequisites": [
    "A+B là OR, bật khi có ít nhất một bit 1.",
    "Đảo OR chỉ bật khi cả A,B đều 0."
   ],
   "steps": [
    "Muốn (A+B)′=1 thì cần A+B=0.",
    "OR bằng 0 đòi A=0 và B=0, tương ứng A′=1 và B′=1.",
    "Điều kiện đồng thời này viết A′·B′, chọn (A+B)′=A′·B′."
   ],
   "check": "Cột của cả hai vế theo 00,01,10,11 là 1,0,0,0.",
   "pitfall": "Đảo cả tổng khác giữ nguyên tổng; ở 00, A+B=0 nhưng (A+B)′=1."
  }
 },
 {
  "id": "b2-39",
  "c": 2,
  "p": 3,
  "t": "Có thể dùng luật nào để rút gọn biểu thức A+AB?",
  "o": [
   "Luật phần tử đơn vị",
   "Luật hấp thụ",
   "Luật phần tử không",
   "Luật giao hoán"
  ],
  "a": 1,
  "e": "Luật hấp thụ cho kết quả A+AB=A. Lưu ý: dòng “Simplified result” trong tệp tiếng Anh gốc ghi A+AB=A+B là sai; kết quả đúng là A.",
  "ex": "",
  "d": [
   "Đơn vị cần hằng như A+0",
   "Luật hấp thụ cho kết quả A+AB=A. Lưu ý: dòng “Simplified result” trong tệp tiếng Anh gốc ghi A+AB=A+B là sai; kết quả đúng là A.",
   "Thống trị cần hằng như A+1",
   "Đổi thứ tự chưa làm mất AB",
   "Đề đủ dữ kiện để chọn «Luật hấp thụ». Luật hấp thụ cho kết quả A+AB=A. Lưu ý: dòng “Simplified result” trong tệp tiếng Anh gốc ghi A+AB=A+B là sai; kết quả đúng là A."
  ],
  "ref": "Chuong_2_Boolean_Algebra_and_Boolean_Algebra_Laws.docx · Câu 39",
  "lesson": "logic-laws",
  "study": {
   "prerequisites": [
    "AB chỉ bằng 1 khi A đã bằng 1.",
    "Luật hấp thụ có mẫu X+XY=X."
   ],
   "steps": [
    "Khớp X=A,Y=B vào mẫu A+AB.",
    "Rút gọn được A vì nhánh AB không thêm hàng bật nào.",
    "Chọn luật hấp thụ; kết quả rút gọn là A."
   ],
   "check": "A=0,B=1 cho A+AB=0+0=0, còn A+B=1, bác bỏ dòng A+AB=A+B được nhắc trong lời giải gốc.",
   "pitfall": "Không chép kết quả A+B từ tài liệu nguồn khi một phản ví dụ 01 đã cho thấy nó sai."
  }
 },
 {
  "id": "b2-40",
  "c": 2,
  "p": 3,
  "t": "Phương án nào liệt kê đúng các quy luật cơ bản của đại số Boole?",
  "o": [
   "Luật phần tử đơn vị, phần tử không/thống trị, lũy đẳng, phần bù, giao hoán, kết hợp, phân phối, hấp thụ và De Morgan",
   "Các luật cộng, trừ, nhân, chia và chia lấy dư",
   "Các luật nhị phân, thập phân, bát phân và thập lục phân",
   "Chỉ các luật AND, OR, XOR và NAND"
  ],
  "a": 0,
  "e": "Luật Boole cho phép đổi cách viết mà vẫn giữ kết quả ở mọi hàng của bảng chân trị.",
  "ex": "",
  "d": [
   "Luật Boole cho phép đổi cách viết mà vẫn giữ kết quả ở mọi hàng của bảng chân trị.",
   "Chia lấy dư thuộc số học",
   "Đây là các hệ đếm",
   "Đây là các phép toán và cổng, thiếu luật biến đổi",
   "Đề đủ dữ kiện để chọn «Luật phần tử đơn vị, phần tử không/thống trị, lũy đẳng, phần bù, giao hoán, kết hợp, phân phối, hấp thụ và De Morgan». Luật Boole cho phép đổi cách viết mà vẫn giữ kết quả ở mọi hàng của bảng chân trị."
  ],
  "ref": "Chuong_2_Boolean_Algebra_and_Boolean_Algebra_Laws.docx · Câu 40",
  "lesson": "logic-laws",
  "study": {
   "prerequisites": [
    "Luật Boole là đẳng thức đúng với mọi tổ hợp bit.",
    "Tên phép toán như AND,OR khác tên luật như giao hoán, hấp thụ."
   ],
   "steps": [
    "Kiểm tra ví dụ đơn vị A+0=A và phần bù A+A′=1: đây là các luật đổi biểu thức.",
    "Kiểm tra hấp thụ A+AB=A và De Morgan (AB)′=A′+B′: đây cũng là các luật Boole.",
    "Chọn danh sách luật phần tử đơn vị, phần tử không/thống trị, lũy đẳng, phần bù, giao hoán, kết hợp, phân phối, hấp thụ và De Morgan; các danh sách còn lại nêu phép số học, hệ đếm hoặc tên cổng."
   ],
   "check": "Thay A=0 rồi A=1 vào A+0=A và A+A′=1 đều đúng, minh họa tính đúng mọi đầu vào của luật.",
   "pitfall": "AND,OR,XOR,NAND là phép toán/cổng, không phải một danh sách đầy đủ các luật biến đổi."
  }
 },
 {
  "id": "b3-1",
  "c": 3,
  "p": 3,
  "t": "Cổng logic nào cho đầu ra bằng 1 chỉ khi tất cả các đầu vào đều bằng 1?",
  "o": [
   "OR",
   "AND",
   "NOT",
   "XOR"
  ],
  "a": 1,
  "e": "AND chỉ cho đầu ra 1 khi mọi đầu vào đều bằng 1.",
  "ex": "",
  "d": [
   "OR bật cả ở 01",
   "AND chỉ cho đầu ra 1 khi mọi đầu vào đều bằng 1.",
   "NOT chỉ đảo một bit",
   "XOR tắt ở 11",
   "Đề đủ dữ kiện để chọn «AND». AND chỉ cho đầu ra 1 khi mọi đầu vào đều bằng 1."
  ],
  "ref": "Chuong_3_Logic_Gates_and_Logic_Circuits.docx · Câu 1",
  "lesson": "logic-gates",
  "study": {
   "prerequisites": [
    "Cổng logic biến các bit vào thành bit ra theo quy tắc cố định.",
    "AND chỉ bật khi tất cả điều kiện đầu vào đều đúng."
   ],
   "steps": [
    "Với hai đầu vào, điều kiện đề chỉ cho phép bật ở 11.",
    "Các hàng 00,01,10 phải cho 0, nên cột cần tìm là 0,0,0,1.",
    "Đó là cột AND, chọn AND; nếu có thêm đầu vào thì vẫn phải tất cả cùng 1."
   ],
   "check": "OR bật ở 01 nên không đạt, XOR tắt ở 11 nên không đạt, còn NOT không kết hợp các đầu vào.",
   "pitfall": "Một đầu vào 1 chưa đủ bật AND khi bất kỳ đầu vào khác vẫn là 0."
  }
 },
 {
  "id": "b3-2",
  "c": 3,
  "p": 3,
  "t": "Cổng logic nào cho đầu ra bằng 1 khi có ít nhất một đầu vào bằng 1?",
  "o": [
   "AND",
   "OR",
   "NOT",
   "XNOR"
  ],
  "a": 1,
  "e": "OR bằng 1 khi một hoặc nhiều đầu vào bằng 1.",
  "ex": "",
  "d": [
   "AND tắt ở 01",
   "OR bằng 1 khi một hoặc nhiều đầu vào bằng 1.",
   "NOT chỉ có một đầu vào",
   "XNOR còn bật ở 00",
   "Đề đủ dữ kiện để chọn «OR». OR bằng 1 khi một hoặc nhiều đầu vào bằng 1."
  ],
  "ref": "Chuong_3_Logic_Gates_and_Logic_Circuits.docx · Câu 2",
  "lesson": "logic-gates",
  "study": {
   "prerequisites": [
    "Ít nhất một gồm trường hợp một hoặc nhiều đầu vào bật.",
    "OR chỉ tắt khi mọi đầu vào bằng 0."
   ],
   "steps": [
    "Với hai bit, 00 không có bit 1 nên cho 0.",
    "01,10 và 11 đều có ít nhất một bit 1 nên cùng cho 1.",
    "Cột 0,1,1,1 là OR, chọn OR."
   ],
   "check": "XNOR bật ở 00 còn đề cần tắt; AND tắt ở 01 còn đề cần bật, chỉ OR phù hợp.",
   "pitfall": "Ít nhất một không có nghĩa là đúng một: 11 cũng phải cho đầu ra 1."
  }
 },
 {
  "id": "b3-3",
  "c": 3,
  "p": 3,
  "t": "Chức năng chính của cổng NOT là gì?",
  "o": [
   "Cộng hai đầu vào",
   "Đảo giá trị đầu vào",
   "Nhân hai đầu vào",
   "So sánh hai đầu vào"
  ],
  "a": 1,
  "e": "NOT tạo giá trị đảo: đầu vào 0 thành 1 và đầu vào 1 thành 0.",
  "ex": "",
  "d": [
   "Cộng logic thường ký hiệu OR",
   "NOT tạo giá trị đảo: đầu vào 0 thành 1 và đầu vào 1 thành 0.",
   "Nhân logic là AND",
   "So sánh bằng có thể dùng XNOR",
   "Đề đủ dữ kiện để chọn «Đảo giá trị đầu vào». NOT tạo giá trị đảo: đầu vào 0 thành 1 và đầu vào 1 thành 0."
  ],
  "ref": "Chuong_3_Logic_Gates_and_Logic_Circuits.docx · Câu 3",
  "lesson": "logic-gates",
  "study": {
   "prerequisites": [
    "NOT là cổng một đầu vào.",
    "Đảo giá trị nghĩa là đổi 0 thành 1 và 1 thành 0."
   ],
   "steps": [
    "Đưa 0 vào NOT thì đầu ra bằng 1.",
    "Đưa 1 vào NOT thì đầu ra bằng 0.",
    "Hai ánh xạ đều là đảo đầu vào, nên chọn Đảo giá trị đầu vào."
   ],
   "check": "Đưa kết quả qua một NOT nữa trả 0→1→0 và 1→0→1, đúng tính đảo hai lần.",
   "pitfall": "NOT không cộng hay nhân hai bit vì nó chỉ nhận một đầu vào logic."
  }
 },
 {
  "id": "b3-4",
  "c": 3,
  "p": 3,
  "t": "Nếu đầu vào của cổng NOT bằng 1, đầu ra bằng bao nhiêu?",
  "o": [
   "0",
   "1",
   "10",
   "Không xác định"
  ],
  "a": 0,
  "e": "NOT(1)=0.",
  "ex": "",
  "d": [
   "NOT(1)=0.",
   "Giữ 1 là bộ đệm",
   "NOT chỉ có một bit ra",
   "NOT có quy tắc xác định",
   "Đề đủ dữ kiện để chọn «0». NOT(1)=0."
  ],
  "ref": "Chuong_3_Logic_Gates_and_Logic_Circuits.docx · Câu 4",
  "lesson": "logic-gates",
  "study": {
   "prerequisites": [
    "NOT cho giá trị đối lại của bit nhận vào.",
    "Hai bit logic cho phép chỉ là 0 và 1."
   ],
   "steps": [
    "Gọi đầu vào X=1, đầu ra Y=X′.",
    "Đảo bit 1 thành bit 0 nên Y=1′=0.",
    "Chọn phương án 0."
   ],
   "check": "Luật phần bù X·X′=0 với X=1 đòi X′=0, xác nhận kết quả.",
   "pitfall": "Trả lại 1 là giữ nguyên tín hiệu như bộ đệm, không phải NOT."
  }
 },
 {
  "id": "b3-5",
  "c": 3,
  "p": 3,
  "t": "Đầu ra cổng AND bằng bao nhiêu khi A=1 và B=0?",
  "o": [
   "0",
   "1",
   "10",
   "Không xác định"
  ],
  "a": 0,
  "e": "1 AND 0 = 0.",
  "ex": "",
  "d": [
   "1 AND 0 = 0.",
   "AND cần cả hai ngõ bật",
   "10 là hai bit",
   "AND có kết quả rõ khi 10",
   "Đề đủ dữ kiện để chọn «0». 1 AND 0 = 0."
  ],
  "ref": "Chuong_3_Logic_Gates_and_Logic_Circuits.docx · Câu 5",
  "lesson": "logic-gates",
  "study": {
   "prerequisites": [
    "AND có biểu thức Y=AB.",
    "Chỉ hàng A=1,B=1 mới làm AND bật."
   ],
   "steps": [
    "Ghi hai đầu vào của cổng: A=1 và B=0.",
    "Tính Y=AB=1·0=0 vì có thừa số 0.",
    "Đầu ra một bit là 0, chọn 0."
   ],
   "check": "Tưởng tượng hai công tắc nối tiếp: B mở nên không dẫn dù A đóng.",
   "pitfall": "Không lấy giá trị A=1 làm đầu ra mà bỏ qua B=0."
  }
 },
 {
  "id": "b3-6",
  "c": 3,
  "p": 3,
  "t": "Đầu ra cổng OR bằng bao nhiêu khi A=0 và B=0?",
  "o": [
   "0",
   "1",
   "10",
   "Không xác định"
  ],
  "a": 0,
  "e": "0 OR 0 = 0; chỉ cần ít nhất một đầu vào 1 thì OR mới bằng 1.",
  "ex": "",
  "d": [
   "0 OR 0 = 0; chỉ cần ít nhất một đầu vào 1 thì OR mới bằng 1.",
   "Không có ngõ nào bật",
   "10 là chuỗi hai bit",
   "OR có hàng 00 rõ ràng",
   "Đề đủ dữ kiện để chọn «0». 0 OR 0 = 0; chỉ cần ít nhất một đầu vào 1 thì OR mới bằng 1."
  ],
  "ref": "Chuong_3_Logic_Gates_and_Logic_Circuits.docx · Câu 6",
  "lesson": "logic-gates",
  "study": {
   "prerequisites": [
    "OR có biểu thức Y=A+B.",
    "OR cần ít nhất một bit 1 để cho đầu ra 1."
   ],
   "steps": [
    "Thay A=B=0 vào Y=A+B.",
    "Tính Y=0 OR 0=0 vì không nhánh nào bật.",
    "Chọn 0."
   ],
   "check": "Dùng luật X+0=X với X=0 cũng cho 0+0=0.",
   "pitfall": "NOR mới đảo 00 thành 1; bài này chỉ có OR."
  }
 },
 {
  "id": "b3-7",
  "c": 3,
  "p": 3,
  "t": "Cổng logic nào tương đương với cổng AND theo sau bởi cổng NOT?",
  "o": [
   "XOR",
   "NOR",
   "NAND",
   "XNOR"
  ],
  "a": 2,
  "e": "NAND là phủ định đầu ra AND: (A·B)′.",
  "ex": "",
  "d": [
   "XOR tắt ở 00, NAND bật",
   "NOR đảo OR",
   "NAND là phủ định đầu ra AND: (A·B)′.",
   "XNOR bật ở 11, NAND tắt",
   "Đề đủ dữ kiện để chọn «NAND». NAND là phủ định đầu ra AND: (A·B)′."
  ],
  "ref": "Chuong_3_Logic_Gates_and_Logic_Circuits.docx · Câu 7",
  "lesson": "logic-gates",
  "study": {
   "prerequisites": [
    "AND cho tích AB.",
    "Cổng NOT sau AND đảo cả tích, không chỉ đảo B."
   ],
   "steps": [
    "Đặt X=AB là đầu ra tầng AND.",
    "Sau NOT, Y=X′=(AB)′.",
    "Cổng thực hiện trực tiếp phủ định AND có tên NAND, chọn NAND."
   ],
   "check": "Theo 00,01,10,11, tầng AND là 0,0,0,1; đảo được 1,1,1,0, đúng bảng NAND.",
   "pitfall": "XNOR cũng có dấu đảo trong tên nhưng nó đảo XOR, không đảo AND."
  }
 },
 {
  "id": "b3-8",
  "c": 3,
  "p": 3,
  "t": "Cổng logic nào tương đương với cổng OR theo sau bởi cổng NOT?",
  "o": [
   "NAND",
   "NOR",
   "XOR",
   "AND"
  ],
  "a": 1,
  "e": "NOR là phủ định đầu ra OR: (A+B)′.",
  "ex": "",
  "d": [
   "NAND đảo AND",
   "NOR là phủ định đầu ra OR: (A+B)′.",
   "XOR tắt ở 00, NOR bật",
   "AND bật ở 11, NOR tắt",
   "Đề đủ dữ kiện để chọn «NOR». NOR là phủ định đầu ra OR: (A+B)′."
  ],
  "ref": "Chuong_3_Logic_Gates_and_Logic_Circuits.docx · Câu 8",
  "lesson": "logic-gates",
  "study": {
   "prerequisites": [
    "OR cho tổng logic A+B.",
    "NOT sau một cổng đảo đầu ra của cổng ấy."
   ],
   "steps": [
    "Đặt X=A+B sau tầng OR.",
    "Đảo X được Y=(A+B)′.",
    "Biểu thức phủ định OR là NOR, chọn NOR."
   ],
   "check": "OR có cột 0,1,1,1 theo 00,01,10,11; NOT biến thành 1,0,0,0 là cột NOR.",
   "pitfall": "NAND đảo tích AB, còn mạch đang đảo tổng A+B."
  }
 },
 {
  "id": "b3-9",
  "c": 3,
  "p": 3,
  "t": "Đầu ra cổng NAND bằng bao nhiêu khi A=1 và B=1?",
  "o": [
   "0",
   "1",
   "10",
   "Không xác định"
  ],
  "a": 0,
  "e": "AND của 1 và 1 bằng 1; NAND đảo kết quả thành 0.",
  "ex": "",
  "d": [
   "AND của 1 và 1 bằng 1; NAND đảo kết quả thành 0.",
   "1 là kết quả trước khi đảo",
   "10 là chuỗi hai bit",
   "NAND có hàng 11 rõ ràng",
   "Đề đủ dữ kiện để chọn «0». AND của 1 và 1 bằng 1; NAND đảo kết quả thành 0."
  ],
  "ref": "Chuong_3_Logic_Gates_and_Logic_Circuits.docx · Câu 9",
  "lesson": "logic-gates",
  "study": {
   "prerequisites": [
    "NAND là AND rồi NOT.",
    "1·1=1 và 1′=0."
   ],
   "steps": [
    "Tính tầng AND với A=1,B=1: X=1·1=1.",
    "NAND đảo X: Y=X′=1′=0.",
    "Chọn đầu ra cuối 0."
   ],
   "check": "De Morgan cho Y=A′+B′=0+0=0, khớp cách tính hai tầng.",
   "pitfall": "Đáp án 1 mới là kết quả trung gian AND, chưa thực hiện chữ N của NAND."
  }
 },
 {
  "id": "b3-10",
  "c": 3,
  "p": 3,
  "t": "Đầu ra cổng NOR bằng bao nhiêu khi A=0 và B=0?",
  "o": [
   "0",
   "1",
   "10",
   "Không xác định"
  ],
  "a": 1,
  "e": "OR của 0 và 0 bằng 0; NOR đảo kết quả thành 1.",
  "ex": "",
  "d": [
   "0 là trước khi đảo",
   "OR của 0 và 0 bằng 0; NOR đảo kết quả thành 1.",
   "10 có hai bit",
   "NOR có hàng 00 rõ ràng",
   "Đề đủ dữ kiện để chọn «1». OR của 0 và 0 bằng 0; NOR đảo kết quả thành 1."
  ],
  "ref": "Chuong_3_Logic_Gates_and_Logic_Circuits.docx · Câu 10",
  "lesson": "logic-gates",
  "study": {
   "prerequisites": [
    "NOR là OR rồi NOT.",
    "0+0=0 theo OR, và NOT của 0 bằng 1."
   ],
   "steps": [
    "Tính OR hai đầu vào: X=0+0=0.",
    "Đảo kết quả: Y=X′=0′=1.",
    "Chọn 1."
   ],
   "check": "Viết bằng De Morgan Y=A′B′=1·1=1, trùng kết quả.",
   "pitfall": "Chọn 0 là quên tầng đảo của NOR."
  }
 },
 {
  "id": "b3-11",
  "c": 3,
  "p": 3,
  "t": "Cổng XOR cho đầu ra bằng 1 khi nào?",
  "o": [
   "Cả hai đầu vào bằng 0",
   "Cả hai đầu vào bằng 1",
   "Hai đầu vào khác nhau",
   "Ít nhất một đầu vào bằng 0"
  ],
  "a": 2,
  "e": "XOR thực hiện phép OR loại trừ: đầu ra 1 khi hai đầu vào khác nhau.",
  "ex": "",
  "d": [
   "00 giống nhau nên tắt",
   "11 giống nhau nên tắt",
   "XOR thực hiện phép OR loại trừ: đầu ra 1 khi hai đầu vào khác nhau.",
   "Nhận thừa 00",
   "Đề đủ dữ kiện để chọn «Hai đầu vào khác nhau». XOR thực hiện phép OR loại trừ: đầu ra 1 khi hai đầu vào khác nhau."
  ],
  "ref": "Chuong_3_Logic_Gates_and_Logic_Circuits.docx · Câu 11",
  "lesson": "logic-gates",
  "study": {
   "prerequisites": [
    "XOR hai bit chỉ bật khi hai giá trị khác nhau.",
    "OR thông thường còn bật khi cả hai cùng 1."
   ],
   "steps": [
    "Tính XOR tại 00 và 11 được 0 vì các bit bằng nhau.",
    "Tính tại 01 và 10 được 1 vì các bit khác nhau.",
    "Chọn điều kiện Hai đầu vào khác nhau."
   ],
   "check": "A′B+AB′ có hai hạng lần lượt bắt hàng 01 và 10, đúng hai hàng XOR bật.",
   "pitfall": "Điều kiện ít nhất một đầu vào 0 nhận thừa hàng 00."
  }
 },
 {
  "id": "b3-12",
  "c": 3,
  "p": 3,
  "t": "Đầu ra cổng XOR bằng bao nhiêu khi A=1 và B=1?",
  "o": [
   "0",
   "1",
   "10",
   "Không xác định"
  ],
  "a": 0,
  "e": "Hai đầu vào giống nhau nên XOR bằng 0.",
  "ex": "",
  "d": [
   "Hai đầu vào giống nhau nên XOR bằng 0.",
   "OR mới bật với 11",
   "10 là chuỗi hai bit",
   "Hai bit giống nhau luôn cho XOR 0",
   "Đề đủ dữ kiện để chọn «0». Hai đầu vào giống nhau nên XOR bằng 0."
  ],
  "ref": "Chuong_3_Logic_Gates_and_Logic_Circuits.docx · Câu 12",
  "lesson": "logic-gates",
  "study": {
   "prerequisites": [
    "XOR hai đầu vào là phép kiểm tra khác nhau.",
    "Hai giá trị 1 và 1 là giống nhau."
   ],
   "steps": [
    "Thay A=B=1 vào A⊕B.",
    "Cặp 11 không thỏa điều kiện hai bit khác nhau.",
    "Vì thế 1⊕1=0, chọn 0."
   ],
   "check": "Theo A′B+AB′, thay 11 được 0·1+1·0=0+0=0.",
   "pitfall": "OR(1,1)=1, nhưng đổi XOR thành OR sẽ trả sai câu này."
  }
 },
 {
  "id": "b3-13",
  "c": 3,
  "p": 3,
  "t": "Cổng XNOR cho đầu ra bằng 1 khi nào?",
  "o": [
   "Hai đầu vào khác nhau",
   "Chỉ khi cả hai đầu vào bằng 0",
   "Hai đầu vào giống nhau",
   "Có ít nhất một đầu vào bằng 1"
  ],
  "a": 2,
  "e": "XNOR là phủ định XOR, nên bằng 1 khi hai đầu vào giống nhau.",
  "ex": "",
  "d": [
   "Khác nhau là XOR",
   "Thiếu 11",
   "XNOR là phủ định XOR, nên bằng 1 khi hai đầu vào giống nhau.",
   "Điều kiện OR này nhận thừa 10 và bỏ sót 00",
   "Đề đủ dữ kiện để chọn «Hai đầu vào giống nhau». XNOR là phủ định XOR, nên bằng 1 khi hai đầu vào giống nhau."
  ],
  "ref": "Chuong_3_Logic_Gates_and_Logic_Circuits.docx · Câu 13",
  "lesson": "logic-gates",
  "study": {
   "prerequisites": [
    "XNOR là phủ định đầu ra XOR.",
    "XOR bằng 0 ở hai hàng giống nhau 00 và 11."
   ],
   "steps": [
    "Ở 00 và 11, XOR=0 nên XNOR=1.",
    "Ở 01 và 10, XOR=1 nên XNOR=0.",
    "Hai hàng bật là hai đầu vào giống nhau; chọn điều kiện đó."
   ],
   "check": "Công thức AB+A′B′ bật tại 11 hoặc 00, trùng bảng XNOR.",
   "pitfall": "Chỉ khi cả hai bằng 0 bỏ sót hàng 11, nơi XNOR cũng bằng 1."
  }
 },
 {
  "id": "b3-14",
  "c": 3,
  "p": 3,
  "t": "Đầu ra cổng XNOR bằng bao nhiêu khi A=1 và B=0?",
  "o": [
   "0",
   "1",
   "10",
   "Không xác định"
  ],
  "a": 0,
  "e": "Hai đầu vào khác nhau nên XOR=1 và XNOR=0.",
  "ex": "",
  "d": [
   "Hai đầu vào khác nhau nên XOR=1 và XNOR=0.",
   "1 cần hai ngõ giống nhau",
   "10 là cặp đầu vào",
   "XNOR xác định cho mọi cặp bit",
   "Đề đủ dữ kiện để chọn «0». Hai đầu vào khác nhau nên XOR=1 và XNOR=0."
  ],
  "ref": "Chuong_3_Logic_Gates_and_Logic_Circuits.docx · Câu 14",
  "lesson": "logic-gates",
  "study": {
   "prerequisites": [
    "XNOR kiểm tra hai bit bằng nhau.",
    "XNOR bằng NOT của XOR."
   ],
   "steps": [
    "Với A=1,B=0, hai đầu vào khác nhau nên XOR=1.",
    "Đảo XOR để lấy XNOR: 1′=0.",
    "Kết luận đầu ra là 0, chọn 0."
   ],
   "check": "AB+A′B′=1·0+0·1=0, xác minh bằng công thức riêng của XNOR.",
   "pitfall": "Cặp đầu vào 10 không phải một giá trị đầu ra; đầu ra XNOR chỉ một bit."
  }
 },
 {
  "id": "b3-15",
  "c": 3,
  "p": 3,
  "t": "Cổng nào sau đây được xem là cổng logic vạn năng?",
  "o": [
   "XOR",
   "AND",
   "NAND",
   "Chỉ cổng NOT"
  ],
  "a": 2,
  "e": "NAND là cổng vạn năng; có thể ghép NAND để tạo NOT, AND, OR và mọi hàm Boole.",
  "ex": "",
  "d": [
   "Chỉ XOR không tạo được AND",
   "Chỉ AND không tạo được NOT",
   "NAND là cổng vạn năng; có thể ghép NAND để tạo NOT, AND, OR và mọi hàm Boole.",
   "Chỉ NOT không kết hợp hai biến",
   "Đề đủ dữ kiện để chọn «NAND». NAND là cổng vạn năng; có thể ghép NAND để tạo NOT, AND, OR và mọi hàm Boole."
  ],
  "ref": "Chuong_3_Logic_Gates_and_Logic_Circuits.docx · Câu 15",
  "lesson": "logic-gates",
  "study": {
   "prerequisites": [
    "Vạn năng nghĩa là chỉ dùng nhiều cổng cùng một loại vẫn dựng được mọi hàm Boole.",
    "Có đủ NOT,AND,OR thì dựng được mọi hàm dưới dạng tổng các tích."
   ],
   "steps": [
    "Dùng NAND(A,A)=(AA)′=A′ để dựng NOT.",
    "Đặt X=NAND(A,B), rồi NAND(X,X)=X′=AB để dựng AND.",
    "Dùng NAND(A′,B′)=(A′B′)′=A+B để dựng OR, các dấu đảo cũng lấy từ NAND.",
    "NAND dựng được cả ba phép cơ bản, nên chọn NAND."
   ],
   "check": "Mạch OR bằng NAND vừa dựng cho đầu ra 0,1,1,1 tại 00,01,10,11, xác nhận việc ghép không chỉ tạo được NOT.",
   "pitfall": "Chỉ AND không đảo được A; chỉ NOT không kết hợp được hai tín hiệu."
  }
 },
 {
  "id": "b3-16",
  "c": 3,
  "p": 3,
  "t": "Cặp cổng nào dưới đây đều là cổng logic vạn năng?",
  "o": [
   "Chỉ AND và OR",
   "NAND và NOR",
   "XOR và XNOR",
   "Chỉ OR và XOR"
  ],
  "a": 1,
  "e": "Cả NAND lẫn NOR đều là cổng vạn năng; mỗi loại tự nó cũng đủ để xây dựng mọi hàm logic. Cách hỏi “cặp cổng” có thể khiến người học tưởng phải dùng cả hai cùng lúc.",
  "ex": "",
  "d": [
   "Cả hai riêng lẻ đều thiếu đảo",
   "Cả NAND lẫn NOR đều là cổng vạn năng; mỗi loại tự nó cũng đủ để xây dựng mọi hàm logic. Cách hỏi “cặp cổng” có thể khiến người học tưởng phải dùng cả hai cùng lúc.",
   "Chỉ tạo được hàm affine, thiếu AND",
   "Từng loại riêng không tạo được mọi hàm",
   "Đề đủ dữ kiện để chọn «NAND và NOR». Cả NAND lẫn NOR đều là cổng vạn năng; mỗi loại tự nó cũng đủ để xây dựng mọi hàm logic. Cách hỏi “cặp cổng” có thể khiến người học tưởng phải dùng cả hai cùng lúc."
  ],
  "ref": "Chuong_3_Logic_Gates_and_Logic_Circuits.docx · Câu 16",
  "lesson": "logic-gates",
  "study": {
   "prerequisites": [
    "Một loại cổng vạn năng tự nó có thể dựng NOT,AND,OR.",
    "NAND đảo AND, NOR đảo OR; mỗi loại có thể nối chung hai đầu vào để đảo một bit."
   ],
   "steps": [
    "Với NAND, tạo A′=NAND(A,A), AB bằng đảo lại NAND(A,B), và A+B=NAND(A′,B′).",
    "Với NOR, tạo A′=NOR(A,A), A+B bằng đảo lại NOR(A,B), và AB=NOR(A′,B′).",
    "Mỗi loại riêng đều có đủ ba phép cơ bản; chọn NAND và NOR."
   ],
   "check": "NOR(A′,B′)=(A′+B′)′=AB theo De Morgan; kiểm tra 00,01,10,11 cho 0,0,0,1.",
   "pitfall": "Không hiểu cặp NAND và NOR là bắt buộc dùng chung: từng loại riêng đã vạn năng."
  }
 },
 {
  "id": "b3-17",
  "c": 3,
  "p": 3,
  "t": "Biểu thức logic Y=A·B được thực hiện trực tiếp bằng cổng nào?",
  "o": [
   "OR",
   "AND",
   "NAND",
   "NOR"
  ],
  "a": 1,
  "e": "Dấu nhân biểu diễn AND; đầu ra bằng A AND B.",
  "ex": "",
  "d": [
   "OR bật thừa ở 10",
   "Dấu nhân biểu diễn AND; đầu ra bằng A AND B.",
   "NAND đảo tích",
   "NOR đảo tổng",
   "Đề đủ dữ kiện để chọn «AND». Dấu nhân biểu diễn AND; đầu ra bằng A AND B."
  ],
  "ref": "Chuong_3_Logic_Gates_and_Logic_Circuits.docx · Câu 17",
  "lesson": "logic-gates",
  "study": {
   "prerequisites": [
    "Dấu · và cách viết AB đều biểu diễn AND.",
    "Cổng trực tiếp thực hiện phép toán đang viết, chưa thêm đảo."
   ],
   "steps": [
    "Đọc Y=A·B là Y bằng A AND B.",
    "Biểu thức không có dấu ′ nên không đảo đầu ra.",
    "Cổng trực tiếp là AND, chọn AND."
   ],
   "check": "Y chỉ bật ở AB=11; bảng AND là 0,0,0,1, còn NAND là 1,1,1,0 nên không thể chọn NAND.",
   "pitfall": "Không thêm một NOT khi biểu thức không có dấu phủ định."
  }
 },
 {
  "id": "b3-18",
  "c": 3,
  "p": 3,
  "t": "Biểu thức Y=(A+B)′ được thực hiện trực tiếp bằng cổng nào?",
  "o": [
   "NAND",
   "NOR",
   "XOR",
   "AND"
  ],
  "a": 1,
  "e": "Đây là OR rồi đảo đầu ra, tương ứng cổng NOR.",
  "ex": "",
  "d": [
   "NAND đảo tích",
   "Đây là OR rồi đảo đầu ra, tương ứng cổng NOR.",
   "XOR tắt ở 00",
   "AND chỉ bật ở 11",
   "Đề đủ dữ kiện để chọn «NOR». Đây là OR rồi đảo đầu ra, tương ứng cổng NOR."
  ],
  "ref": "Chuong_3_Logic_Gates_and_Logic_Circuits.docx · Câu 18",
  "lesson": "logic-gates",
  "study": {
   "prerequisites": [
    "Dấu + biểu diễn OR.",
    "Dấu ′ ngoài ngoặc đảo cả kết quả trong ngoặc."
   ],
   "steps": [
    "Tính phần trong ngoặc X=A+B, đó là OR.",
    "Đầu ra Y=X′ nên OR được theo sau bởi NOT.",
    "OR rồi NOT là NOR, chọn NOR."
   ],
   "check": "Y=(A+B)′=A′B′ chỉ bật ở 00, đúng bảng NOR và khác AND chỉ bật ở 11.",
   "pitfall": "Không đọc (A+B)′ thành A+B′; dấu đảo áp dụng cho cả tổng."
  }
 },
 {
  "id": "b3-19",
  "c": 3,
  "p": 3,
  "t": "Mạch gồm một cổng AND theo sau bởi cổng NOT. Nếu A=1 và B=0, đầu ra cuối cùng bằng bao nhiêu?",
  "o": [
   "0",
   "1",
   "10",
   "Không xác định"
  ],
  "a": 1,
  "e": "AND: 1·0=0. Sau đó NOT đảo 0 thành 1.",
  "ex": "",
  "d": [
   "Mới tính AND, thiếu NOT",
   "AND: 1·0=0. Sau đó NOT đảo 0 thành 1.",
   "10 có hai bit",
   "Cả AND và NOT đều xác định",
   "Đề đủ dữ kiện để chọn «1». AND: 1·0=0. Sau đó NOT đảo 0 thành 1."
  ],
  "ref": "Chuong_3_Logic_Gates_and_Logic_Circuits.docx · Câu 19",
  "lesson": "logic-gates",
  "study": {
   "prerequisites": [
    "Mạch nối tầng lấy đầu ra cổng trước làm đầu vào cổng sau.",
    "AND với 0 bằng 0; NOT của 0 bằng 1."
   ],
   "steps": [
    "Đặt X=AB cho dây giữa AND và NOT.",
    "Thay A=1,B=0 được X=1·0=0.",
    "Tính đầu ra cuối Y=X′=0′=1, chọn 1."
   ],
   "check": "Theo De Morgan, Y=A′+B′=0+1=1, xác nhận bằng cách tính khác.",
   "pitfall": "Giá trị dây giữa bằng 0 chưa phải đầu ra cuối cùng của mạch."
  }
 },
 {
  "id": "b3-20",
  "c": 3,
  "p": 3,
  "t": "Mạch logic có biểu thức Y=(A+B)·C. Với A=1, B=0, C=1, Y bằng bao nhiêu?",
  "o": [
   "0",
   "1",
   "10",
   "Không xác định"
  ],
  "a": 1,
  "e": "Tính trong ngoặc trước: A+B=1. Sau đó Y=1·1=1.",
  "ex": "",
  "d": [
   "Nhánh A đã bật và C cũng bật",
   "Tính trong ngoặc trước: A+B=1. Sau đó Y=1·1=1.",
   "Không ghép hai kết quả",
   "Đã có đủ ba đầu vào",
   "Đề đủ dữ kiện để chọn «1». Tính trong ngoặc trước: A+B=1. Sau đó Y=1·1=1."
  ],
  "ref": "Chuong_3_Logic_Gates_and_Logic_Circuits.docx · Câu 20",
  "lesson": "logic-gates",
  "study": {
   "prerequisites": [
    "Ngoặc được tính trước, ở đây là OR giữa A và B.",
    "Tích với C yêu cầu cả kết quả ngoặc và C cùng bằng 1."
   ],
   "steps": [
    "Thay A=1,B=0 vào ngoặc: X=A+B=1+0=1.",
    "C=1 nên Y=X·C=1·1=1.",
    "Chọn giá trị đầu ra 1."
   ],
   "check": "Phân phối Y=AC+BC=1·1+0·1=1+0=1, khớp cách tính trong ngoặc trước.",
   "pitfall": "Không nối giá trị ngoặc và C thành chuỗi 11 hoặc 10; phải tính phép AND cuối."
  }
 },
 {
  "id": "b4-1",
  "c": 4,
  "p": 3,
  "t": "Mục đích chính của bản đồ Karnaugh (K-map) là gì?",
  "o": [
   "Chuyển số thập phân sang nhị phân",
   "Rút gọn biểu thức Boole",
   "Tính phép cộng nhị phân",
   "Thiết kế mạng máy tính"
  ],
  "a": 1,
  "e": "K-map biểu diễn trực quan các minterm/maxterm để tìm nhóm và rút gọn hàm Boole.",
  "ex": "",
  "d": [
   "Đổi cơ số dùng trọng số",
   "K-map biểu diễn trực quan các minterm/maxterm để tìm nhóm và rút gọn hàm Boole.",
   "Cộng số cần xử lý nhớ",
   "Thiết kế mạng không dùng nhóm minterm cho mục đích này",
   "Đề đủ dữ kiện để chọn «Rút gọn biểu thức Boole». K-map biểu diễn trực quan các minterm/maxterm để tìm nhóm và rút gọn hàm Boole."
  ],
  "ref": "Chuong_4_K_Map_Logic_Simplification.docx · Câu 1",
  "lesson": "logic-kmap-groups",
  "study": {
   "prerequisites": [
    "Hàm Boole nhận bit vào và cho bit ra.",
    "K-map sắp các hàng bảng chân trị thành ô để nhìn ra các nhóm có thể ghép."
   ],
   "steps": [
    "Xét hai ô AB=01 và 11 đều bằng 1, tương ứng A′B và AB.",
    "Hai ô chỉ khác A, ghép được A′B+AB=(A′+A)B=B.",
    "Việc ghép biến biểu thức dài thành B cho thấy mục đích K-map là rút gọn biểu thức Boole; chọn đáp án đó."
   ],
   "check": "B bật đúng tại 01 và 11, giữ nguyên hàm ban đầu nhưng ít biến trong biểu thức hơn.",
   "pitfall": "Các số nhị phân dùng làm nhãn ô không biến K-map thành công cụ đổi cơ số."
  }
 },
 {
  "id": "b4-2",
  "c": 4,
  "p": 3,
  "t": "K-map chủ yếu được dùng để rút gọn loại biểu thức nào?",
  "o": [
   "Biểu thức số học",
   "Biểu thức logic Boole",
   "Biểu thức thập phân",
   "Mã lập trình"
  ],
  "a": 1,
  "e": "K-map là công cụ tối giản hàm logic Boole.",
  "ex": "",
  "d": [
   "Số học có phép cộng nhớ",
   "K-map là công cụ tối giản hàm logic Boole.",
   "Thập phân là hệ đếm",
   "K-map không biên dịch mã",
   "Đề đủ dữ kiện để chọn «Biểu thức logic Boole». K-map là công cụ tối giản hàm logic Boole."
  ],
  "ref": "Chuong_4_K_Map_Logic_Simplification.docx · Câu 2",
  "lesson": "logic-kmap-groups",
  "study": {
   "prerequisites": [
    "Biểu thức Boole dùng biến 0/1 và phép AND,OR,NOT.",
    "Rút gọn phải giữ nguyên đầu ra ở mọi tổ hợp đầu vào."
   ],
   "steps": [
    "Lấy hàm F=A′B′+A′B, đầu ra bật ở AB=00 và 01.",
    "Đặt hai ô 1 kề nhau lên K-map, B thay đổi và A giữ 0 nên F=A′.",
    "Đối tượng vừa rút gọn là biểu thức logic Boole, chọn phương án này."
   ],
   "check": "A′ bằng 1 ở 00,01 và bằng 0 ở 10,11; kết quả giữ nguyên bảng logic của F.",
   "pitfall": "Phép + trên K-map là OR, không phải phép cộng số học có nhớ."
  }
 },
 {
  "id": "b4-3",
  "c": 4,
  "p": 3,
  "t": "K-map có 2 biến chứa bao nhiêu ô?",
  "o": [
   "2",
   "4",
   "8",
   "16"
  ],
  "a": 1,
  "e": "Số ô bằng 2ⁿ; với 2 biến có 2²=4 ô.",
  "ex": "",
  "d": [
   "Chỉ đủ một biến",
   "Số ô bằng 2ⁿ; với 2 biến có 2²=4 ô.",
   "Đây là ba biến",
   "Đây là bốn biến",
   "Đề đủ dữ kiện để chọn «4». Số ô bằng 2ⁿ; với 2 biến có 2²=4 ô."
  ],
  "ref": "Chuong_4_K_Map_Logic_Simplification.docx · Câu 3",
  "lesson": "logic-kmap-groups",
  "study": {
   "prerequisites": [
    "Mỗi biến có hai giá trị 0 và 1.",
    "Mỗi ô K-map ứng với một tổ hợp giá trị của tất cả biến."
   ],
   "steps": [
    "Biến A có 2 lựa chọn, với mỗi lựa chọn B lại có 2 lựa chọn.",
    "Nhân 2·2=2²=4 tổ hợp: 00,01,10,11.",
    "Mỗi tổ hợp cần một ô, nên K-map có 4 ô; chọn 4."
   ],
   "check": "Bản đồ 2 hàng theo A và 2 cột theo B có 2·2=4 ô.",
   "pitfall": "Hai biến không có nghĩa là hai ô; còn phải biểu diễn mọi tổ hợp của chúng."
  }
 },
 {
  "id": "b4-4",
  "c": 4,
  "p": 3,
  "t": "K-map có 3 biến chứa bao nhiêu ô?",
  "o": [
   "4",
   "6",
   "8",
   "16"
  ],
  "a": 2,
  "e": "Với 3 biến có 2³=8 ô.",
  "ex": "",
  "d": [
   "Chỉ đủ hai biến",
   "Nhân 3×2 thay vì 2³",
   "Với 3 biến có 2³=8 ô.",
   "Đây là bốn biến",
   "Đề đủ dữ kiện để chọn «8». Với 3 biến có 2³=8 ô."
  ],
  "ref": "Chuong_4_K_Map_Logic_Simplification.docx · Câu 4",
  "lesson": "logic-kmap-groups",
  "study": {
   "prerequisites": [
    "Thêm một biến nhị phân làm số tổ hợp tăng gấp đôi.",
    "K-map n biến có 2ⁿ ô, mỗi ô ứng với một tổ hợp."
   ],
   "steps": [
    "Hai biến đầu có 2²=4 tổ hợp.",
    "Biến thứ ba có hai giá trị cho mỗi tổ hợp cũ, nên có 4·2=8=2³.",
    "Vì vậy bản đồ ba biến có 8 ô, chọn 8."
   ],
   "check": "Dùng A làm 2 hàng và BC làm 4 cột Gray, số ô là 2·4=8.",
   "pitfall": "3·2=6 đếm nhầm số biến nhân hai; phải nhân ba thừa số 2."
  }
 },
 {
  "id": "b4-5",
  "c": 4,
  "p": 3,
  "t": "K-map có 4 biến chứa bao nhiêu ô?",
  "o": [
   "4",
   "8",
   "12",
   "16"
  ],
  "a": 3,
  "e": "Với 4 biến có 2⁴=16 ô.",
  "ex": "",
  "d": [
   "Chỉ đủ hai biến",
   "Chỉ đủ ba biến",
   "Thiếu bốn tổ hợp",
   "Với 4 biến có 2⁴=16 ô.",
   "Đề đủ dữ kiện để chọn «16». Với 4 biến có 2⁴=16 ô."
  ],
  "ref": "Chuong_4_K_Map_Logic_Simplification.docx · Câu 5",
  "lesson": "logic-kmap-groups",
  "study": {
   "prerequisites": [
    "Bốn biến nhị phân chọn giá trị độc lập.",
    "Số ô bằng số tổ hợp đầu vào, không bằng số biến."
   ],
   "steps": [
    "Mỗi A,B,C,D có 2 khả năng.",
    "Nhân 2·2·2·2=2⁴=16 tổ hợp.",
    "Mỗi tổ hợp là một ô, chọn 16."
   ],
   "check": "Hàng AB có 4 mã Gray và cột CD có 4 mã Gray, tạo 4·4=16 ô.",
   "pitfall": "Không dùng 4·2=8; 8 chỉ đủ biểu diễn ba biến."
  }
 },
 {
  "id": "b4-6",
  "c": 4,
  "p": 3,
  "t": "Khi nhóm các ô có giá trị 1 trên K-map, số ô trong một nhóm phải là bao nhiêu?",
  "o": [
   "Bất kỳ số lượng nào",
   "Chỉ số nguyên tố",
   "Lũy thừa của 2",
   "Chỉ số lẻ"
  ],
  "a": 2,
  "e": "Kích thước nhóm hợp lệ là 1, 2, 4, 8, 16, ... tức lũy thừa của 2.",
  "ex": "",
  "d": [
   "Ba ô không tạo nhóm chuẩn",
   "Bốn ô hợp lệ dù không nguyên tố",
   "Kích thước nhóm hợp lệ là 1, 2, 4, 8, 16, ... tức lũy thừa của 2.",
   "Hai ô chẵn vẫn hợp lệ",
   "Đề đủ dữ kiện để chọn «Lũy thừa của 2». Kích thước nhóm hợp lệ là 1, 2, 4, 8, 16, ... tức lũy thừa của 2."
  ],
  "ref": "Chuong_4_K_Map_Logic_Simplification.docx · Câu 6",
  "lesson": "logic-kmap-groups",
  "study": {
   "prerequisites": [
    "Nhóm K-map hợp lệ là hình chữ nhật có thể nối qua mép, chứa ô 1 hoặc ô X được phép dùng.",
    "Mỗi biến được khử làm số tổ hợp trong nhóm tăng gấp đôi."
   ],
   "steps": [
    "Chưa khử biến nào thì một minterm tạo nhóm 1=2⁰ ô.",
    "Khử lần lượt 1,2,3 biến cần 2,4,8 ô tương ứng.",
    "Các kích thước đều là lũy thừa của 2, chọn Lũy thừa của 2."
   ],
   "check": "Hai ô XB′ và XB ghép thành X; bốn ô với hai biến tự do ghép thành một hạng thiếu hai biến, đúng quy tắc nhân đôi.",
   "pitfall": "Kích thước lũy thừa 2 là điều kiện cần; bốn ô hình chữ L vẫn không phải nhóm hợp lệ."
  }
 },
 {
  "id": "b4-7",
  "c": 4,
  "p": 3,
  "t": "Kích thước nào sau đây là kích thước nhóm hợp lệ trên K-map?",
  "o": [
   "3",
   "5",
   "6",
   "8"
  ],
  "a": 3,
  "e": "8=2³ là kích thước cho phép của một nhóm K-map. Để thực sự hợp lệ, 8 ô phải tạo hình chữ nhật theo thứ tự Gray, có thể nối qua mép, và không chứa ô 0 khi đang nhóm các ô 1.",
  "ex": "",
  "d": [
   "3 không là lũy thừa của 2 nên không thể là kích thước một nhóm chuẩn.",
   "5 không là lũy thừa của 2 nên không thể là kích thước một nhóm chuẩn.",
   "6 không là lũy thừa của 2; có thể cần nhiều nhóm khác nhau để phủ sáu ô 1.",
   "8=2³ là kích thước cho phép của một nhóm K-map. Để thực sự hợp lệ, 8 ô phải tạo hình chữ nhật theo thứ tự Gray, có thể nối qua mép, và không chứa ô 0 khi đang nhóm các ô 1.",
   "Chọn 8 về kích thước. Khi vẽ nhóm, phải kiểm tra thêm hình chữ nhật hợp lệ và không chứa ô 0."
  ],
  "ref": "Chuong_4_K_Map_Logic_Simplification.docx · Câu 7",
  "lesson": "logic-kmap-groups",
  "study": {
   "prerequisites": [
    "Kích thước nhóm phải là 1,2,4,8,... .",
    "Ngoài số ô, nhóm còn phải có hình chữ nhật hợp lệ, kể cả khi nối mép."
   ],
   "steps": [
    "Liệt kê lũy thừa 2 gần các đáp án: 2,4,8.",
    "3,5,6 không nằm trong danh sách; 8=2³ nằm trong danh sách.",
    "Chọn 8 là kích thước có thể tạo nhóm hợp lệ, ví dụ một hình chữ nhật 2×4 ô 1."
   ],
   "check": "Trong K-map bốn biến, nhóm A=0 có 8 ô và bỏ được B,C,D, chứng minh kích thước 8 thực sự dùng được.",
   "pitfall": "Tám ô liên thông nhưng ngoằn ngoèo không tự tạo thành một nhóm chuẩn."
  }
 },
 {
  "id": "b4-8",
  "c": 4,
  "p": 3,
  "t": "Trong K-map 4 biến, nhóm nào trong các lựa chọn thường tạo ra số biến còn lại ít nhất?",
  "o": [
   "Nhóm 1 ô",
   "Nhóm 2 ô",
   "Nhóm 4 ô",
   "Nhóm 8 ô"
  ],
  "a": 3,
  "e": "Nhóm càng lớn thì càng nhiều biến bị khử; nhóm 8 ô khử 3 biến trong K-map 4 biến.",
  "ex": "",
  "d": [
   "Một ô còn bốn biến",
   "Hai ô còn ba biến",
   "Bốn ô còn hai biến",
   "Nhóm càng lớn thì càng nhiều biến bị khử; nhóm 8 ô khử 3 biến trong K-map 4 biến.",
   "Đề đủ dữ kiện để chọn «Nhóm 8 ô». Nhóm càng lớn thì càng nhiều biến bị khử; nhóm 8 ô khử 3 biến trong K-map 4 biến."
  ],
  "ref": "Chuong_4_K_Map_Logic_Simplification.docx · Câu 8",
  "lesson": "logic-kmap-groups",
  "study": {
   "prerequisites": [
    "K-map bốn biến bắt đầu với minterm có bốn biến.",
    "Một nhóm hợp lệ 2ᵏ ô bỏ được k biến."
   ],
   "steps": [
    "Nhóm 1=2⁰ ô còn 4−0=4 biến; nhóm 2=2¹ ô còn 3 biến.",
    "Nhóm 4=2² ô còn 4−2=2 biến; nhóm 8=2³ ô còn 4−3=1 biến.",
    "Trong bốn lựa chọn, 1 biến là ít nhất, nên chọn Nhóm 8 ô."
   ],
   "check": "Một nhóm A=1 gồm đủ 8 tổ hợp B,C,D tạo hạng A, thực sự chỉ còn một biến.",
   "pitfall": "Nhóm 8 khử 3 biến, không phải còn 3 biến; nhóm 16 còn ít hơn nhưng không có trong lựa chọn."
  }
 },
 {
  "id": "b4-9",
  "c": 4,
  "p": 3,
  "t": "Vì sao các ô kề nhau được nhóm lại trong K-map?",
  "o": [
   "Để tăng số biến",
   "Để loại bỏ biến khỏi biểu thức Boole",
   "Để đổi nhị phân sang thập phân",
   "Để tăng số minterm"
  ],
  "a": 1,
  "e": "Các biến thay đổi giữa các ô kề nhau được loại khỏi tích/hạng tương ứng.",
  "ex": "",
  "d": [
   "Biến thay đổi được khử",
   "Các biến thay đổi giữa các ô kề nhau được loại khỏi tích/hạng tương ứng.",
   "Đổi cơ số không thay số biến",
   "Hàm giữ nguyên tập minterm bật",
   "Đề đủ dữ kiện để chọn «Để loại bỏ biến khỏi biểu thức Boole». Các biến thay đổi giữa các ô kề nhau được loại khỏi tích/hạng tương ứng."
  ],
  "ref": "Chuong_4_K_Map_Logic_Simplification.docx · Câu 9",
  "lesson": "logic-kmap-groups",
  "study": {
   "prerequisites": [
    "Hai ô kề khác đúng một bit đầu vào.",
    "Biến và phần bù OR với nhau bằng 1."
   ],
   "steps": [
    "Lấy cặp ô AB=10 và 11, tương ứng AB′ và AB.",
    "Gộp hai hạng: AB′+AB=A(B′+B)=A·1=A.",
    "B đã bị loại khỏi hạng, nên mục đích nhóm là loại bỏ biến khỏi biểu thức; chọn đáp án đó."
   ],
   "check": "Hạng A vẫn bật tại 10,11 và tắt tại 00,01, nên khử B không làm đổi hàm.",
   "pitfall": "Nhóm không xóa các trường hợp đầu vào; chỉ xóa ký hiệu biến không cần trong biểu thức rút gọn."
  }
 },
 {
  "id": "b4-10",
  "c": 4,
  "p": 4,
  "t": "Những ô nào được xem là kề nhau trên K-map?",
  "o": [
   "Chỉ các ô chung đường chéo",
   "Chỉ các ô cùng hàng",
   "Các ô có tổ hợp đầu vào khác nhau đúng một biến",
   "Hai ô bất kỳ trên bản đồ"
  ],
  "a": 2,
  "e": "Hai ô kề nhau khi tổ hợp bit chỉ khác đúng một vị trí; các cạnh đối diện của K-map cũng được xem là kề nhau.",
  "ex": "",
  "d": [
   "Đường chéo đổi hai bit",
   "Có thể kề dọc và không phải mọi ô cùng hàng đều kề",
   "Hai ô kề nhau khi tổ hợp bit chỉ khác đúng một vị trí; các cạnh đối diện của K-map cũng được xem là kề nhau.",
   "Hai mã khác nhiều bit không kề",
   "Đề đủ dữ kiện để chọn «Các ô có tổ hợp đầu vào khác nhau đúng một biến». Hai ô kề nhau khi tổ hợp bit chỉ khác đúng một vị trí; các cạnh đối diện của K-map cũng được xem là kề nhau."
  ],
  "ref": "Chuong_4_K_Map_Logic_Simplification.docx · Câu 10",
  "lesson": "logic-kmap-groups",
  "study": {
   "prerequisites": [
    "Nhãn K-map chuẩn đi theo Gray, mỗi bước đổi đúng một bit.",
    "Kề logic xét khác biệt bit, gồm cả cặp ô qua hai mép đối diện."
   ],
   "steps": [
    "So 00 với 01: chỉ B đổi nên đây là một cặp kề.",
    "So 00 với 11: A và B cùng đổi nên không kề.",
    "Quy tắc phù hợp là tổ hợp đầu vào khác nhau đúng một biến, chọn phương án này."
   ],
   "check": "Mép đầu 00 và mép cuối 10 trong dãy Gray 00,01,11,10 chỉ khác bit đầu, xác nhận kề vòng.",
   "pitfall": "Cùng hàng chưa chắc kề: các cột 00 và 11 khác hai bit nên không kề trực tiếp."
  }
 },
 {
  "id": "b4-11",
  "c": 4,
  "p": 4,
  "t": "Cho hàm Boole F(A,B)=Σm(1,3), đánh số minterm theo AB với A là bit cao nhất. Biểu thức rút gọn là gì?",
  "o": [
   "A",
   "B",
   "B′",
   "A+B"
  ],
  "a": 1,
  "e": "Với quy ước A là bit cao và B là bit thấp, minterm 1 và 3 đều có B=1; A thay đổi nên bị khử. F=B.",
  "ex": "",
  "d": [
   "A đổi giữa 01 và 11",
   "Với quy ước A là bit cao và B là bit thấp, minterm 1 và 3 đều có B=1; A thay đổi nên bị khử. F=B.",
   "B′ tắt ở cả hai ô",
   "A+B nhận thừa 10",
   "Đề đủ dữ kiện để chọn «B». Với quy ước A là bit cao và B là bit thấp, minterm 1 và 3 đều có B=1; A thay đổi nên bị khử. F=B."
  ],
  "ref": "Chuong_4_K_Map_Logic_Simplification.docx · Câu 11",
  "lesson": "logic-kmap-minterms",
  "study": {
   "prerequisites": [
    "Σm liệt kê các chỉ số mà hàm bằng 1; các chỉ số còn lại bằng 0.",
    "Theo AB với A là bit cao, chỉ số m=2A+B; bit 0 viết biến đảo."
   ],
   "steps": [
    "Đổi minterm 1 thành AB=01, minterm 3 thành AB=11.",
    "Viết F=A′B+AB và đặt B chung: F=(A′+A)B.",
    "A′+A=1 nên F=B, chọn B."
   ],
   "check": "B bật đúng tại chỉ số 1,3 và tắt tại 0,2; A+B còn bật thừa ở chỉ số 2.",
   "pitfall": "Đảo A thành bit thấp sẽ làm đọc sai các chỉ số; phải giữ thứ tự AB."
  }
 },
 {
  "id": "b4-12",
  "c": 4,
  "p": 4,
  "t": "Cho hàm Boole F(A,B)=Σm(0,1), đánh số minterm theo AB với A là bit cao nhất. Biểu thức rút gọn là gì?",
  "o": [
   "A",
   "B",
   "A′",
   "B′"
  ],
  "a": 2,
  "e": "Minterm 0 và 1 đều có A=0; B thay đổi nên bị khử. F=A′.",
  "ex": "",
  "d": [
   "A bằng 0 ở cả hai ô",
   "B đổi giữa 00 và 01",
   "Minterm 0 và 1 đều có A=0; B thay đổi nên bị khử. F=A′.",
   "B′ bỏ sót 01",
   "Đề đủ dữ kiện để chọn «A′». Minterm 0 và 1 đều có A=0; B thay đổi nên bị khử. F=A′."
  ],
  "ref": "Chuong_4_K_Map_Logic_Simplification.docx · Câu 12",
  "lesson": "logic-kmap-minterms",
  "study": {
   "prerequisites": [
    "Với thứ tự AB, minterm 0 là 00 và minterm 1 là 01.",
    "Biến cố định 0 được viết dạng đảo; biến thay đổi đủ hai giá trị có thể bị khử trong cặp kề."
   ],
   "steps": [
    "Đổi 0,1 sang 00,01: A luôn 0, B lần lượt 0 và 1.",
    "Viết F=A′B′+A′B=A′(B′+B).",
    "Dùng B′+B=1 được F=A′, chọn A′."
   ],
   "check": "A′ có cột 1,1,0,0 theo chỉ số 0,1,2,3, đúng hai minterm đã cho và không thêm ô 1.",
   "pitfall": "B′ bật ở chỉ số 2 và tắt ở chỉ số 1 nên không thể thay cho A′."
  }
 },
 {
  "id": "b4-13",
  "c": 4,
  "p": 4,
  "t": "Cho hàm ba biến F(A,B,C)=Σm(1,3,5,7), đánh số minterm theo ABC với A là bit cao nhất và C là bit thấp nhất. Biểu thức rút gọn là gì?",
  "o": [
   "A",
   "B",
   "C",
   "C′"
  ],
  "a": 2,
  "e": "Các minterm 1,3,5,7 đều có C=1 (A và B thay đổi), nên F=C.",
  "ex": "",
  "d": [
   "A đổi từ 001 sang 101",
   "B đổi từ 001 sang 011",
   "Các minterm 1,3,5,7 đều có C=1 (A và B thay đổi), nên F=C.",
   "C′ chỉ bật ở số chẵn",
   "Đề đủ dữ kiện để chọn «C». Các minterm 1,3,5,7 đều có C=1 (A và B thay đổi), nên F=C."
  ],
  "ref": "Chuong_4_K_Map_Logic_Simplification.docx · Câu 13",
  "lesson": "logic-kmap-minterms",
  "study": {
   "prerequisites": [
    "Theo ABC, chỉ số m=4A+2B+C, C là bit thấp nhất.",
    "Nhóm bốn ô hợp lệ khử hai biến nếu chúng thay đổi đủ bốn tổ hợp."
   ],
   "steps": [
    "Đổi 1,3,5,7 thành 001,011,101,111.",
    "C luôn bằng 1, còn AB chạy đủ 00,01,10,11 nên bốn ô tạo nhóm hợp lệ.",
    "Viết F=C(A′B′+A′B+AB′+AB)=C(A′+A)(B′+B)=C.",
    "Chọn C."
   ],
   "check": "C=1 đúng ở mọi chỉ số lẻ 1,3,5,7 và bằng 0 ở mọi chỉ số chẵn 0,2,4,6.",
   "pitfall": "A và B đều có lúc 0,lúc 1 nên không giữ chúng; C′ lại bật ở chính các chỉ số chẵn ngoài đề."
  }
 },
 {
  "id": "b4-14",
  "c": 4,
  "p": 4,
  "t": "Cho hàm F(A,B,C)=Σm(0,2,4,6), đánh số minterm theo ABC với A là bit cao nhất và C là bit thấp nhất. Biểu thức rút gọn là gì?",
  "o": [
   "A",
   "B",
   "C",
   "C′"
  ],
  "a": 3,
  "e": "Các minterm 0,2,4,6 đều có C=0, nên F=C′.",
  "ex": "",
  "d": [
   "A đổi từ 000 sang 100",
   "B đổi từ 000 sang 010",
   "C chỉ bật ở số lẻ",
   "Các minterm 0,2,4,6 đều có C=0, nên F=C′.",
   "Đề đủ dữ kiện để chọn «C′». Các minterm 0,2,4,6 đều có C=0, nên F=C′."
  ],
  "ref": "Chuong_4_K_Map_Logic_Simplification.docx · Câu 14",
  "lesson": "logic-kmap-minterms",
  "study": {
   "prerequisites": [
    "Theo ABC, các số chẵn có C=0 vì C là bit thấp nhất.",
    "Một biến luôn bằng 0 trong nhóm ô 1 được giữ dưới dạng phần bù."
   ],
   "steps": [
    "Viết 0,2,4,6 thành 000,010,100,110.",
    "AB có đủ bốn tổ hợp trong khi C luôn 0, nên nhóm bốn ô giữ C′.",
    "Đặt C′ chung: F=C′(A′+A)(B′+B)=C′.",
    "Chọn C′."
   ],
   "check": "C′ cho cột 1,0,1,0,1,0,1,0 theo chỉ số 0 đến 7, trùng đúng tập {0,2,4,6}.",
   "pitfall": "C luôn bằng 0 tại ô 1 không có nghĩa là viết hạng C; cần C′ để hạng đó bằng 1."
  }
 },
 {
  "id": "b4-15",
  "c": 4,
  "p": 4,
  "t": "Trong K-map 4 biến, một nhóm hợp lệ gồm 4 ô giá trị 1 tạo hình chữ nhật (có thể nối qua mép) loại bỏ được bao nhiêu biến?",
  "o": [
   "1",
   "2",
   "3",
   "4"
  ],
  "a": 1,
  "e": "Nhóm 4 = 2² ô nên loại được log₂4=2 biến; còn lại 2 biến trong tích.",
  "ex": "",
  "d": [
   "Một biến ứng với hai ô",
   "Nhóm 4 = 2² ô nên loại được log₂4=2 biến; còn lại 2 biến trong tích.",
   "Ba biến cần tám ô",
   "Bốn biến cần mười sáu ô",
   "Đề đủ dữ kiện để chọn «2». Nhóm 4 = 2² ô nên loại được log₂4=2 biến; còn lại 2 biến trong tích."
  ],
  "ref": "Chuong_4_K_Map_Logic_Simplification.docx · Câu 15",
  "lesson": "logic-kmap-groups",
  "study": {
   "prerequisites": [
    "Nhóm K-map hợp lệ có dạng hình chữ nhật, kể cả khi nối qua mép.",
    "Nhóm 2ᵏ ô khử k biến, còn n−k biến trong hạng."
   ],
   "steps": [
    "Nhóm có 4 ô, mà 4=2·2=2².",
    "Hai lần nhân đôi tương ứng hai biến được phép đổi tự do, nên khử 2 biến.",
    "Bản đồ bốn biến còn 4−2=2 biến trong hạng, nhưng đề hỏi số bị khử: chọn 2."
   ],
   "check": "Ví dụ các ô ABCD=0000,0001,0100,0101 giữ A=0,C=0 và cho B,D đổi; hạng còn A′C′, mất đúng B,D.",
   "pitfall": "Bốn ô hình chữ L có thể liên thông nhưng không khử được hai biến thành một hạng; cần nhóm hình chữ nhật hợp lệ."
  }
 },
 {
  "id": "b4-16",
  "c": 4,
  "p": 4,
  "t": "Trong K-map 4 biến, một nhóm hợp lệ gồm 8 ô giá trị 1 tạo hình chữ nhật (có thể nối qua mép) loại bỏ được bao nhiêu biến?",
  "o": [
   "1",
   "2",
   "3",
   "4"
  ],
  "a": 2,
  "e": "Nhóm 8 = 2³ ô nên loại được 3 biến; chỉ còn 1 biến.",
  "ex": "",
  "d": [
   "Một biến ứng với hai ô",
   "Hai biến ứng với bốn ô",
   "Nhóm 8 = 2³ ô nên loại được 3 biến; chỉ còn 1 biến.",
   "Bốn biến cần mười sáu ô",
   "Đề đủ dữ kiện để chọn «3». Nhóm 8 = 2³ ô nên loại được 3 biến; chỉ còn 1 biến."
  ],
  "ref": "Chuong_4_K_Map_Logic_Simplification.docx · Câu 16",
  "lesson": "logic-kmap-groups",
  "study": {
   "prerequisites": [
    "Bốn biến tạo minterm gồm đủ bốn biến trước khi nhóm.",
    "Mỗi lần tăng nhóm gấp đôi bỏ được thêm một biến trong nhóm hợp lệ."
   ],
   "steps": [
    "Phân tích kích thước nhóm: 8=2·2·2=2³.",
    "Ba biến chạy tự do trong nhóm nên loại được 3 biến.",
    "Còn 4−3=1 biến, nhưng đề hỏi số loại bỏ nên chọn 3."
   ],
   "check": "Nhóm mọi ô A=1 gồm BCD=000 đến 111 có 8 ô, rút thành A và bỏ đúng B,C,D.",
   "pitfall": "Đáp án 1 là số biến còn lại, không phải số biến bị loại được hỏi."
  }
 },
 {
  "id": "b4-17",
  "c": 4,
  "p": 4,
  "t": "Phát biểu nào đúng về việc nhóm ô trên K-map?",
  "o": [
   "Nhóm phải có đúng một ô",
   "Nhóm có thể có số ô bất kỳ",
   "Nên tạo các nhóm lớn nhất có thể",
   "Không được phép chồng lấp nhóm"
  ],
  "a": 2,
  "e": "Ưu tiên nhóm lớn để khử nhiều biến. Nhóm có thể chồng lấp khi việc đó giúp tối giản và vẫn bao phủ mọi ô cần thiết.",
  "ex": "",
  "d": [
   "Ô đơn chỉ cần khi không ghép được",
   "Nhóm ba không hợp lệ",
   "Ưu tiên nhóm lớn để khử nhiều biến. Nhóm có thể chồng lấp khi việc đó giúp tối giản và vẫn bao phủ mọi ô cần thiết.",
   "Có thể dùng chung ô để tạo nhóm lớn",
   "Đề đủ dữ kiện để chọn «Nên tạo các nhóm lớn nhất có thể». Ưu tiên nhóm lớn để khử nhiều biến. Nhóm có thể chồng lấp khi việc đó giúp tối giản và vẫn bao phủ mọi ô cần thiết."
  ],
  "ref": "Chuong_4_K_Map_Logic_Simplification.docx · Câu 17",
  "lesson": "logic-kmap-groups",
  "study": {
   "prerequisites": [
    "Nhóm càng lớn càng loại được nhiều biến nếu hình dạng hợp lệ.",
    "Các nhóm có thể dùng chung ô 1 nhưng vẫn phải phủ mọi ô 1 cần thiết."
   ],
   "steps": [
    "So nhóm 2 ô với nhóm 4 ô trong bài ba biến: nhóm 2 còn 2 biến, nhóm 4 chỉ còn 1 biến.",
    "Vì vậy ưu tiên mở rộng thành nhóm lớn nhất hợp lệ thay vì giữ nhiều nhóm nhỏ.",
    "Cho phép chồng lấp khi cần tạo nhóm lớn và phủ ô; chọn Nên tạo các nhóm lớn nhất có thể."
   ],
   "check": "Ví dụ F(A,B,C)=Σm(0,1,2,3,4,5): nhóm 0,1,2,3 cho A′, nhóm 0,1,4,5 cho B′, chồng ở 0,1; F=A′+B′ đúng và chỉ tắt tại 6,7.",
   "pitfall": "Không cấm chồng lấp; sau khi chọn nhóm lớn vẫn cần bỏ nhóm dư, không giữ mọi nhóm lớn một cách máy móc."
  }
 },
 {
  "id": "b4-18",
  "c": 4,
  "p": 4,
  "t": "Một nhóm trên K-map có thể nối vòng qua các cạnh đối diện của bản đồ không?",
  "o": [
   "Không, tuyệt đối không",
   "Có, nếu các ô đó kề nhau về mặt logic",
   "Chỉ với K-map 2 biến",
   "Chỉ khi tất cả các ô đều bằng 1"
  ],
  "a": 1,
  "e": "K-map có tính kề vòng: cạnh trái kề cạnh phải, cạnh trên kề cạnh dưới theo thứ tự Gray.",
  "ex": "",
  "d": [
   "Mã Gray cho phép nối mép",
   "K-map có tính kề vòng: cạnh trái kề cạnh phải, cạnh trên kề cạnh dưới theo thứ tự Gray.",
   "Bốn biến cũng có thể nối mép",
   "Chỉ cần nhóm đang xét hợp lệ",
   "Đề đủ dữ kiện để chọn «Có, nếu các ô đó kề nhau về mặt logic». K-map có tính kề vòng: cạnh trái kề cạnh phải, cạnh trên kề cạnh dưới theo thứ tự Gray."
  ],
  "ref": "Chuong_4_K_Map_Logic_Simplification.docx · Câu 18",
  "lesson": "logic-kmap-groups",
  "study": {
   "prerequisites": [
    "Thứ tự Gray hai bit là 00,01,11,10.",
    "Kề logic nghĩa là hai nhãn đầu vào khác đúng một bit, kể cả qua mép đối diện."
   ],
   "steps": [
    "Đặt cột BC theo 00,01,11,10; cột đầu 00 và cột cuối 10 chỉ khác B.",
    "Giữ hàng A=0, hai ô mép tương ứng ABC=000 và 010 là cặp kề vòng.",
    "Ghép A′B′C′+A′BC′=A′C′, chứng minh nối qua mép có thể hợp lệ.",
    "Chọn Có, nếu các ô đó kề nhau về mặt logic."
   ],
   "check": "Đổi hai minterm 0 và 2 sang nhị phân cho 000 và 010, khác duy nhất B nên việc khử B là đúng.",
   "pitfall": "Không coi mép giấy là ranh giới logic; cũng không nối qua mép nếu nhãn khác nhiều bit."
  }
 },
 {
  "id": "b4-19",
  "c": 4,
  "p": 4,
  "t": "Ưu điểm chính của K-map so với việc chỉ áp dụng trực tiếp các luật đại số Boole là gì?",
  "o": [
   "Tự động đổi nhị phân sang thập phân",
   "Cung cấp cách trực quan để nhận ra phép rút gọn",
   "Làm tăng số cổng logic",
   "Loại bỏ nhu cầu dùng bảng chân trị trong mọi trường hợp"
  ],
  "a": 1,
  "e": "K-map giúp nhìn thấy các nhóm minterm kề nhau và biến có thể loại bỏ.",
  "ex": "",
  "d": [
   "Đổi hệ đếm không phải mục đích",
   "K-map giúp nhìn thấy các nhóm minterm kề nhau và biến có thể loại bỏ.",
   "Thường có thể giảm số cổng",
   "Vẫn cần biết hàm đúng ở các tổ hợp nào",
   "Đề đủ dữ kiện để chọn «Cung cấp cách trực quan để nhận ra phép rút gọn». K-map giúp nhìn thấy các nhóm minterm kề nhau và biến có thể loại bỏ."
  ],
  "ref": "Chuong_4_K_Map_Logic_Simplification.docx · Câu 19",
  "lesson": "logic-kmap-groups",
  "study": {
   "prerequisites": [
    "K-map sắp tổ hợp để ô kề chỉ khác một bit.",
    "Luật đại số và nhóm K-map đều phải giữ nguyên bảng đầu ra của hàm."
   ],
   "steps": [
    "Xét F=A′B′+A′B: trên bản đồ, hai ô 00,01 nằm sát nhau.",
    "Nhìn nhóm hai ô thấy A giữ 0, B đổi, nên đọc ngay F=A′.",
    "Ưu điểm được minh họa là cách trực quan nhận ra phép rút gọn; chọn phương án này."
   ],
   "check": "Dùng đại số riêng được F=A′(B′+B)=A′, xác nhận hình nhóm biểu diễn cùng phép khử B.",
   "pitfall": "K-map vẫn cần đầu ra đúng của hàm ban đầu, nên không loại bỏ nhu cầu xác định bảng chân trị trong mọi trường hợp."
  }
 },
 {
  "id": "b4-20",
  "c": 4,
  "p": 4,
  "t": "Cho hàm F(A,B,C)=Σm(0,1,2,3), đánh số minterm theo ABC với A là bit cao nhất và C là bit thấp nhất. Biểu thức rút gọn là gì?",
  "o": [
   "A",
   "B",
   "A′",
   "B′"
  ],
  "a": 2,
  "e": "Các minterm 0,1,2,3 đều có A=0 trong quy ước A là bit cao; B,C thay đổi, nên F=A′.",
  "ex": "",
  "d": [
   "A=0 ở mọi ô đang xét",
   "B đổi từ 000 sang 010",
   "Các minterm 0,1,2,3 đều có A=0 trong quy ước A là bit cao; B,C thay đổi, nên F=A′.",
   "B′ bỏ sót 010",
   "Đề đủ dữ kiện để chọn «A′». Các minterm 0,1,2,3 đều có A=0 trong quy ước A là bit cao; B,C thay đổi, nên F=A′."
  ],
  "ref": "Chuong_4_K_Map_Logic_Simplification.docx · Câu 20",
  "lesson": "logic-kmap-minterms",
  "study": {
   "prerequisites": [
    "Đánh số theo ABC nghĩa là chỉ số m=4A+2B+C.",
    "Σm(0,1,2,3) cho hàm bằng 1 tại đúng bốn chỉ số đó và bằng 0 ở 4,5,6,7."
   ],
   "steps": [
    "Đổi 0,1,2,3 thành 000,001,010,011 theo ABC.",
    "A luôn bằng 0; BC chạy đủ 00,01,10,11 nên nhóm bốn ô khử B và C.",
    "Giữ A ở dạng đảo vì A=0: F=A′, chọn A′."
   ],
   "check": "Ở các số 4,5,6,7, A=1 nên A′=0; ở 0,1,2,3, A′=1, kiểm tra đủ cả tám hàng.",
   "pitfall": "Đừng nhầm bốn số đầu nghĩa là B=0; số 2 và 3 có B=1, chỉ A giữ nguyên 0."
  }
 },
 {
  "id": "b5-1",
  "c": 5,
  "p": 3,
  "t": "Mạch tổ hợp (combinational circuit) là gì?",
  "o": [
   "Mạch có đầu ra chỉ phụ thuộc vào các đầu vào hiện tại",
   "Mạch có đầu ra phụ thuộc vào đầu vào trước đó",
   "Mạch luôn chứa tín hiệu clock",
   "Mạch lưu dữ liệu vĩnh viễn"
  ],
  "a": 0,
  "e": "Mạch tổ hợp không có trạng thái nhớ; đầu ra là hàm của các đầu vào hiện tại.",
  "ex": "",
  "d": [
   "Mạch tổ hợp không có trạng thái nhớ; đầu ra là hàm của các đầu vào hiện tại.",
   "Phụ thuộc quá khứ cần nhớ",
   "MUX tổ hợp không cần clock",
   "Lưu lâu dài cần bộ nhớ",
   "Đề đủ dữ kiện để chọn «Mạch có đầu ra chỉ phụ thuộc vào các đầu vào hiện tại». Mạch tổ hợp không có trạng thái nhớ; đầu ra là hàm của các đầu vào hiện tại."
  ],
  "ref": "Chuong_5_Combinational_Circuits_and_MSI_Components.docx · Câu 1",
  "lesson": "circuits-combinational",
  "study": {
   "prerequisites": [
    "Đầu vào là các bit đưa vào mạch; đầu ra là bit kết quả mạch tạo ra.",
    "Mạch tổ hợp tính từ các đầu vào hiện tại, không có trạng thái được lưu.",
    "Trễ lan truyền là khoảng chờ từ lúc đầu vào đổi đến lúc đầu ra ổn định."
   ],
   "steps": [
    "Đề hỏi định nghĩa mạch tổ hợp, nên xét việc đầu ra có cần thông tin cũ hay không.",
    "Ví dụ cổng AND có A=1, B=0 thì Y=0, dù trước đó Y từng là 0 hay 1.",
    "Khi A=B=1 và đã qua trễ lan truyền thì Y=1; không cần clock hay dữ liệu quá khứ.",
    "Chọn «Mạch có đầu ra chỉ phụ thuộc vào các đầu vào hiện tại»."
   ],
   "check": "Thử đưa cùng A=B=1 sau hai lịch sử khác nhau: AND đều cho 1 khi ổn định. Đây là phép thử trực tiếp cho việc không lưu trạng thái.",
   "pitfall": "Có trễ không có nghĩa có bộ nhớ: hãy phân biệt khoảng chờ ổn định với khả năng giữ dữ liệu trước đó."
  }
 },
 {
  "id": "b5-2",
  "c": 5,
  "p": 3,
  "t": "Đặc điểm nào sau đây thuộc về mạch tổ hợp?",
  "o": [
   "Có bộ nhớ",
   "Đầu ra phụ thuộc vào giá trị đầu vào hiện tại",
   "Bắt buộc cần xung clock",
   "Lưu các trạng thái trước đó"
  ],
  "a": 1,
  "e": "Mạch tổ hợp không lưu trạng thái; sau trễ lan truyền, đầu ra được xác định bởi các đầu vào hiện tại. Đầu vào đổi có thể làm đầu ra đổi hoặc vẫn giữ nguyên.",
  "ex": "",
  "d": [
   "Có trạng thái được lưu là đặc điểm của mạch tuần tự.",
   "Mạch tổ hợp không lưu trạng thái; sau trễ lan truyền, đầu ra được xác định bởi các đầu vào hiện tại. Đầu vào đổi có thể làm đầu ra đổi hoặc vẫn giữ nguyên.",
   "Cổng AND hoạt động không cần clock.",
   "Lưu trạng thái trước đó đòi hỏi phần tử nhớ.",
   "Chọn «Đầu ra phụ thuộc vào giá trị đầu vào hiện tại». Ví dụ OR chuyển đầu vào 10→11 vẫn cho 1, nhưng cả hai kết quả đều do đầu vào hiện tại quyết định."
  ],
  "ref": "Chuong_5_Combinational_Circuits_and_MSI_Components.docx · Câu 2",
  "lesson": "circuits-combinational",
  "study": {
   "prerequisites": [
    "Trạng thái là thông tin mạch giữ lại để dùng ở lần xử lý sau.",
    "Cổng OR cho 1 khi ít nhất một đầu vào bằng 1.",
    "Đầu ra mạch tổ hợp là hàm của đầu vào hiện tại sau thời gian ổn định."
   ],
   "steps": [
    "Đặc điểm cần tìm là cách quyết định đầu ra, không phải việc mạch có chân clock hay không.",
    "Với OR, A=1, B=0 cho Y=1 từ chính hai bit đang vào.",
    "Đổi B từ 0 thành 1 khi A vẫn là 1 thì Y vẫn bằng 1; không phải mọi thay đổi đầu vào đều làm đầu ra đổi.",
    "Chọn «Đầu ra phụ thuộc vào giá trị đầu vào hiện tại»."
   ],
   "check": "Đối chiếu ba phương án khác: có bộ nhớ và lưu trạng thái là đặc điểm tuần tự; một cổng OR hoạt động mà không cần clock.",
   "pitfall": "Cụm 'đầu vào đổi thì đầu ra đổi' quá mạnh: OR giữ Y=1 khi chuyển 10→11."
  }
 },
 {
  "id": "b5-3",
  "c": 5,
  "p": 3,
  "t": "Mạch nào sau đây là mạch tổ hợp?",
  "o": [
   "Thanh ghi (register)",
   "Bộ đếm (counter)",
   "Bộ dồn kênh (multiplexer)",
   "Flip-flop"
  ],
  "a": 2,
  "e": "Multiplexer là mạch tổ hợp; register, counter và flip-flop là các mạch tuần tự.",
  "ex": "",
  "d": [
   "Thanh ghi giữ từ dữ liệu",
   "Bộ đếm giữ số đang đếm",
   "Multiplexer là mạch tổ hợp; register, counter và flip-flop là các mạch tuần tự.",
   "Flip-flop lưu một bit",
   "Đề đủ dữ kiện để chọn «Bộ dồn kênh (multiplexer)». Multiplexer là mạch tổ hợp; register, counter và flip-flop là các mạch tuần tự."
  ],
  "ref": "Chuong_5_Combinational_Circuits_and_MSI_Components.docx · Câu 3",
  "lesson": "circuits-routing",
  "study": {
   "prerequisites": [
    "MUX chọn một trong nhiều nguồn dữ liệu để đưa tới một đầu ra.",
    "Thanh ghi giữ một nhóm bit; bộ đếm giữ giá trị đang đếm.",
    "Flip-flop là phần tử giữ một bit trạng thái."
   ],
   "steps": [
    "Kiểm tra thanh ghi: muốn giữ mẫu 1010 sau khi nguồn đổi thì phải có nhớ.",
    "Kiểm tra bộ đếm và flip-flop: chúng cần nhớ số đang đếm hoặc bit Q cũ.",
    "MUX 4:1 có mã chọn 10 thì đưa D2 hiện tại ra Y, không cần nhớ D2 của nhịp trước.",
    "Chọn «Bộ dồn kênh (multiplexer)»; ba phần tử còn lại đều lưu trạng thái."
   ],
   "check": "Giữ mã chọn 10 và thay D2 từ 0 sang 1: Y của MUX chuyển theo sau độ trễ, không đợi một lệnh lưu.",
   "pitfall": "Có tên 'bộ' hay nhiều chân không quyết định loại mạch; khả năng lưu trạng thái mới quyết định."
  }
 },
 {
  "id": "b5-4",
  "c": 5,
  "p": 3,
  "t": "Chức năng chính của bộ cộng bán phần (Half Adder) là gì?",
  "o": [
   "Cộng hai bit nhị phân",
   "Cộng ba bit nhị phân",
   "Trừ hai số nhị phân",
   "Lưu một bit nhị phân"
  ],
  "a": 0,
  "e": "Half Adder cộng hai bit A và B, không có ngõ vào carry-in.",
  "ex": "",
  "d": [
   "Half Adder cộng hai bit A và B, không có ngõ vào carry-in.",
   "Ba bit cần Full Adder",
   "Phải dùng bộ trừ",
   "Cần phần tử nhớ",
   "Đề đủ dữ kiện để chọn «Cộng hai bit nhị phân». Half Adder cộng hai bit A và B, không có ngõ vào carry-in."
  ],
  "ref": "Chuong_5_Combinational_Circuits_and_MSI_Components.docx · Câu 4",
  "lesson": "circuits-adders",
  "study": {
   "prerequisites": [
    "Một bit chỉ nhận 0 hoặc 1.",
    "Half Adder là bộ cộng nhận hai bit A, B và không có đầu vào bit nhớ Cin.",
    "Carry là bit nhớ chuyển sang cột cao hơn khi phép cộng tạo đủ hai đơn vị."
   ],
   "steps": [
    "Tên Half Adder chỉ bộ cộng hai đầu vào dữ liệu A và B.",
    "Chẳng hạn A=B=1 thì phép cộng số học 1+1=2=10₂ tạo Sum=0 và Carry=1.",
    "Ba bit A, B, Cin phải dùng Full Adder; phép trừ và lưu bit là nhiệm vụ khác.",
    "Chọn «Cộng hai bit nhị phân»."
   ],
   "check": "Liệt kê các cặp vào 00, 01, 10, 11: tổng lần lượt 0, 1, 1, 2, đủ đúng mọi phép cộng của hai bit.",
   "pitfall": "Hai bit ở đây là hai bit riêng A, B; một Half Adder không tự cộng hai số dài nhiều bit."
  }
 },
 {
  "id": "b5-5",
  "c": 5,
  "p": 3,
  "t": "Bộ cộng bán phần tạo ra hai đầu ra nào?",
  "o": [
   "Tổng (Sum) và nhớ (Carry)",
   "Hiệu (Difference) và mượn (Borrow)",
   "Đầu vào và đầu ra",
   "Chọn (Select) và cho phép (Enable)"
  ],
  "a": 0,
  "e": "Kết quả phép cộng hai bit cần một bit Sum và một bit Carry.",
  "ex": "",
  "d": [
   "Kết quả phép cộng hai bit cần một bit Sum và một bit Carry.",
   "Đây là hai ngõ của bộ trừ",
   "Input là ngõ vào chứ không phải kết quả",
   "Đây là tín hiệu điều khiển chọn và cho phép",
   "Đề đủ dữ kiện để chọn «Tổng (Sum) và nhớ (Carry)». Kết quả phép cộng hai bit cần một bit Sum và một bit Carry."
  ],
  "ref": "Chuong_5_Combinational_Circuits_and_MSI_Components.docx · Câu 5",
  "lesson": "circuits-adders",
  "study": {
   "prerequisites": [
    "Sum là bit kết quả ở cột hiện tại.",
    "Carry là bit chuyển sang cột bên trái có trọng số gấp đôi, không phải phần tử lưu dữ liệu.",
    "Cặp Carry, Sum biểu diễn giá trị số 2×Carry+Sum."
   ],
   "steps": [
    "Hai bit đầu vào có tổng lớn nhất là 1+1=2.",
    "Một bit đầu ra chỉ biểu diễn 0 hoặc 1 nên không đủ biểu diễn kết quả 2.",
    "Dùng hai bit: tổng 2 viết 10₂ gồm Carry=1 ở bên trái và Sum=0 ở bên phải.",
    "Chọn «Tổng (Sum) và nhớ (Carry)»."
   ],
   "check": "Với 0+1, cặp Carry=0, Sum=1 cho 2×0+1=1; với 1+1, cặp 1,0 cho 2×1+0=2.",
   "pitfall": "Từ 'nhớ' trong Carry chỉ bit chuyển cột của phép cộng, không làm Half Adder trở thành mạch có bộ nhớ."
  }
 },
 {
  "id": "b5-6",
  "c": 5,
  "p": 3,
  "t": "Cổng logic nào thường được dùng để tạo đầu ra Sum của Half Adder?",
  "o": [
   "AND",
   "OR",
   "XOR",
   "NAND"
  ],
  "a": 2,
  "e": "Sum=A⊕B; XOR bằng 1 khi hai bit khác nhau.",
  "ex": "",
  "d": [
   "AND tạo Carry",
   "OR tính sai ở 11",
   "Sum=A⊕B; XOR bằng 1 khi hai bit khác nhau.",
   "NAND cho 1 sai ở 00",
   "Đề đủ dữ kiện để chọn «XOR». Sum=A⊕B; XOR bằng 1 khi hai bit khác nhau."
  ],
  "ref": "Chuong_5_Combinational_Circuits_and_MSI_Components.docx · Câu 6",
  "lesson": "circuits-adders",
  "study": {
   "prerequisites": [
    "XOR cho 1 khi hai bit đầu vào khác nhau, và cho 0 khi chúng giống nhau.",
    "Sum là bit thấp của kết quả cộng nhị phân.",
    "Half Adder cộng A với B, tách bit Sum khỏi bit Carry."
   ],
   "steps": [
    "Tính Sum cho AB=00: 0+0=0 nên S=0.",
    "Với 01 hoặc 10, tổng là 1 nên S=1.",
    "Với 11, tổng là 10₂ nên S=0; chuỗi kết quả là 0,1,1,0.",
    "Chuỗi này đúng bằng cổng XOR, nên chọn «XOR»."
   ],
   "check": "Loại các cổng khác bằng phản ví dụ: AND sai ở 01, OR sai ở 11, NAND sai ở 00.",
   "pitfall": "Dùng OR vì thấy 'cộng' sẽ sai tại A=B=1: OR cho 1 nhưng Sum phải là 0."
  }
 },
 {
  "id": "b5-7",
  "c": 5,
  "p": 3,
  "t": "Cổng logic nào thường được dùng để tạo đầu ra Carry của Half Adder?",
  "o": [
   "XOR",
   "AND",
   "OR",
   "NOT"
  ],
  "a": 1,
  "e": "Carry=A·B; chỉ phát sinh nhớ khi cả A và B đều bằng 1.",
  "ex": "",
  "d": [
   "XOR tạo Sum",
   "Carry=A·B; chỉ phát sinh nhớ khi cả A và B đều bằng 1.",
   "OR tạo nhớ thừa khi 01",
   "NOT không xét cả hai bit",
   "Đề đủ dữ kiện để chọn «AND». Carry=A·B; chỉ phát sinh nhớ khi cả A và B đều bằng 1."
  ],
  "ref": "Chuong_5_Combinational_Circuits_and_MSI_Components.docx · Câu 7",
  "lesson": "circuits-adders",
  "study": {
   "prerequisites": [
    "AND chỉ cho 1 khi cả hai đầu vào đều bằng 1.",
    "Carry của Half Adder bằng 1 khi tổng hai bit đạt 2.",
    "Hai bit A, B có bốn trường hợp 00, 01, 10, 11."
   ],
   "steps": [
    "Xét AB=00, 01, 10: tổng lần lượt 0, 1, 1, đều chưa cần nhớ sang cột cao.",
    "Xét AB=11: 1+1=10₂ nên Carry=1.",
    "Đầu ra cần tìm vì thế là 0,0,0,1 theo thứ tự bốn trường hợp.",
    "Cổng AND có đúng bảng giá trị này, nên chọn «AND»."
   ],
   "check": "Kiểm bằng ngưỡng số học: A+B≥2 chỉ xảy ra khi A=B=1, đúng điều kiện A·B=1.",
   "pitfall": "OR cho nhớ thừa ở 01 và 10; XOR cho 0 ở 11 là lúc thực sự cần Carry=1."
  }
 },
 {
  "id": "b5-8",
  "c": 5,
  "p": 3,
  "t": "Với Half Adder, nếu A=1 và B=1 thì Sum và Carry bằng bao nhiêu?",
  "o": [
   "Sum=0, Carry=0",
   "Sum=0, Carry=1",
   "Sum=1, Carry=0",
   "Sum=1, Carry=1"
  ],
  "a": 1,
  "e": "1+1₂=10₂ nên Sum=0 và Carry=1.",
  "ex": "",
  "d": [
   "Giá trị 0 thiếu bit nhớ",
   "1+1₂=10₂ nên Sum=0 và Carry=1.",
   "Giá trị 1 thiếu một đơn vị",
   "Giá trị 3 thừa một đơn vị",
   "Đề đủ dữ kiện để chọn «Sum=0, Carry=1». 1+1₂=10₂ nên Sum=0 và Carry=1."
  ],
  "ref": "Chuong_5_Combinational_Circuits_and_MSI_Components.docx · Câu 8",
  "lesson": "circuits-adders",
  "study": {
   "prerequisites": [
    "Số 10₂ có giá trị thập phân 2, gồm một bit 2 và không bit 1.",
    "Trong kết quả Half Adder, Carry là bit cao và Sum là bit thấp.",
    "Half Adder tuân theo giá trị số A+B=2×Carry+Sum."
   ],
   "steps": [
    "Thay A=1, B=1 vào phép cộng số học: 1+1=2.",
    "Đổi 2 thành nhị phân được 10₂.",
    "Tách bit phải Sum=0 và bit trái Carry=1.",
    "Đối chiếu các lựa chọn, chọn «Sum=0, Carry=1»."
   ],
   "check": "Tính bằng cổng độc lập với đổi cơ số: 1⊕1=0 cho Sum và 1·1=1 cho Carry.",
   "pitfall": "Đề viết Sum trước Carry, nhưng khi ghép số nhị phân phải đặt Carry trước Sum."
  }
 },
 {
  "id": "b5-9",
  "c": 5,
  "p": 3,
  "t": "Khác biệt chính giữa Half Adder và Full Adder là gì?",
  "o": [
   "Full Adder không có đầu ra",
   "Full Adder cộng được ba bit đầu vào, gồm cả carry-in",
   "Half Adder có bộ nhớ",
   "Full Adder cần xung clock"
  ],
  "a": 1,
  "e": "Full Adder nhận A, B và Cin; Half Adder chỉ nhận A và B.",
  "ex": "",
  "d": [
   "Full Adder có Sum và Carry",
   "Full Adder nhận A, B và Cin; Half Adder chỉ nhận A và B.",
   "Half Adder không giữ trạng thái",
   "Cả hai là mạch tổ hợp",
   "Đề đủ dữ kiện để chọn «Full Adder cộng được ba bit đầu vào, gồm cả carry-in». Full Adder nhận A, B và Cin; Half Adder chỉ nhận A và B."
  ],
  "ref": "Chuong_5_Combinational_Circuits_and_MSI_Components.docx · Câu 9",
  "lesson": "circuits-adders",
  "study": {
   "prerequisites": [
    "Cin là bit nhớ đi vào từ cột cộng thấp hơn.",
    "Half Adder chỉ nhận A, B; Full Adder nhận A, B, Cin.",
    "Mạch tổ hợp không lưu kết quả trước đó và không bắt buộc có clock."
   ],
   "steps": [
    "Half Adder nhận hai bit, nên nếu A=B=0 thì kết quả của nó luôn là 0.",
    "Full Adder còn nhận Cin: với A=B=0 và Cin=1 thì tổng thành 1.",
    "Khác biệt thực tế là Full Adder đưa được bit nhớ từ cột trước vào phép cộng.",
    "Chọn «Full Adder cộng được ba bit đầu vào, gồm cả carry-in»; cả hai mạch vẫn có Sum và Carry-out."
   ],
   "check": "Trong phép cộng 01₂+01₂, cột thấp tạo một Carry. Cột cao phải cộng hai bit 0 và Carry=1, minh họa lý do cần ngõ Cin.",
   "pitfall": "Carry-in không phải clock, cũng không chứng tỏ Full Adder tự nhớ trạng thái cũ."
  }
 },
 {
  "id": "b5-10",
  "c": 5,
  "p": 3,
  "t": "Một Full Adder thông thường có bao nhiêu bit đầu vào?",
  "o": [
   "1",
   "2",
   "3",
   "4"
  ],
  "a": 2,
  "e": "Ba đầu vào là A, B và carry-in (Cin).",
  "ex": "",
  "d": [
   "Thiếu cả B và Cin",
   "Mới đủ Half Adder",
   "Ba đầu vào là A, B và carry-in (Cin).",
   "Đã tính thừa một ngõ",
   "Đề đủ dữ kiện để chọn «3». Ba đầu vào là A, B và carry-in (Cin)."
  ],
  "ref": "Chuong_5_Combinational_Circuits_and_MSI_Components.docx · Câu 10",
  "lesson": "circuits-adders",
  "study": {
   "prerequisites": [
    "Đầu vào là giá trị mạch nhận để tính, còn đầu ra là kết quả mạch tạo ra.",
    "Full Adder thực hiện A+B+Cin trên ba bit riêng.",
    "Sum và Carry-out là hai đầu ra, không được tính vào số đầu vào."
   ],
   "steps": [
    "Liệt kê các dữ liệu cần cộng: A là bit thứ nhất và B là bit thứ hai.",
    "Thêm Cin là bit nhớ từ cột thấp hơn, được tính là đầu vào thứ ba.",
    "Không cộng Sum và Cout vào danh sách vì chúng do mạch tạo ra.",
    "Có 3 bit đầu vào, nên chọn «3»."
   ],
   "check": "Ba bit tạo 2³=8 bộ đầu vào từ 000 đến 111; đó chính là tám hàng của bảng chân trị Full Adder.",
   "pitfall": "Chỉ đếm A và B sẽ bỏ mất Cin, làm nhầm Full Adder với Half Adder."
  }
 },
 {
  "id": "b5-11",
  "c": 5,
  "p": 3,
  "t": "Mạch nào chọn một đầu vào từ nhiều đầu vào và đưa đến một đầu ra?",
  "o": [
   "Decoder",
   "Encoder",
   "Multiplexer (MUX)",
   "Demultiplexer (DEMUX)"
  ],
  "a": 2,
  "e": "MUX dùng các đường chọn để chuyển một trong nhiều đầu vào đến một đầu ra.",
  "ex": "",
  "d": [
   "Decoder chọn đường theo mã",
   "Encoder trả mã của dây bật",
   "MUX dùng các đường chọn để chuyển một trong nhiều đầu vào đến một đầu ra.",
   "DEMUX chọn đích thay vì nguồn",
   "Đề đủ dữ kiện để chọn «Multiplexer (MUX)». MUX dùng các đường chọn để chuyển một trong nhiều đầu vào đến một đầu ra."
  ],
  "ref": "Chuong_5_Combinational_Circuits_and_MSI_Components.docx · Câu 11",
  "lesson": "circuits-routing",
  "study": {
   "prerequisites": [
    "MUX là mạch chọn một nguồn trong nhiều đầu vào để đưa ra một đường chung.",
    "DEMUX chuyển dữ liệu của một nguồn đến một đích trong nhiều đầu ra.",
    "Decoder nhận mã để kích hoạt dây tương ứng; encoder nhận một dây được kích hoạt để tạo mã."
   ],
   "steps": [
    "Gạch ý chính: nhiều đầu vào nhưng chỉ một đầu ra.",
    "Ví dụ D0=0, D1=1 và bit chọn S=1 thì cần đưa D1=1 ra đường Y.",
    "Đây là chọn nguồn dữ liệu, đúng nhiệm vụ của multiplexer.",
    "Chọn «Multiplexer (MUX)»."
   ],
   "check": "Đảo hướng sơ đồ nhiều→một thành một→nhiều sẽ thành DEMUX, xác nhận đáp án DEMUX không khớp hướng đề bài.",
   "pitfall": "Decoder cũng có chữ 'chọn' nhưng chọn dây ra theo mã, không chuyển giá trị từ nhiều nguồn về một đường."
  }
 },
 {
  "id": "b5-12",
  "c": 5,
  "p": 3,
  "t": "Một MUX 4-to-1 có cấu hình nào?",
  "o": [
   "4 đầu vào, 1 đầu ra và 2 đường chọn",
   "1 đầu vào, 4 đầu ra và 2 đường chọn",
   "4 đầu vào, 4 đầu ra và 1 đường chọn",
   "2 đầu vào, 4 đầu ra và 4 đường chọn"
  ],
  "a": 0,
  "e": "MUX 4:1 có bốn ngõ dữ liệu, một ngõ ra và log₂4=2 đường chọn.",
  "ex": "",
  "d": [
   "MUX 4:1 có bốn ngõ dữ liệu, một ngõ ra và log₂4=2 đường chọn.",
   "Cấu hình DEMUX",
   "Một bit chọn chỉ phân biệt hai nguồn",
   "Số đầu vào và số đường chọn đều sai",
   "Đề đủ dữ kiện để chọn «4 đầu vào, 1 đầu ra và 2 đường chọn». MUX 4:1 có bốn ngõ dữ liệu, một ngõ ra và log₂4=2 đường chọn."
  ],
  "ref": "Chuong_5_Combinational_Circuits_and_MSI_Components.docx · Câu 12",
  "lesson": "circuits-routing",
  "study": {
   "prerequisites": [
    "MUX 4:1 có bốn đường dữ liệu vào và một đường dữ liệu ra.",
    "Bit chọn là tín hiệu chỉ định nguồn dữ liệu, được đếm riêng với đường dữ liệu.",
    "Hai bit tạo bốn mã 00, 01, 10, 11."
   ],
   "steps": [
    "Đọc 4-to-1 thành 4 đầu vào dữ liệu và 1 đầu ra dữ liệu.",
    "Một bit chọn chỉ có 0,1 nên phân biệt được hai nguồn, chưa đủ cho bốn nguồn.",
    "Hai bit có 00,01,10,11, đủ chọn D0,D1,D2,D3.",
    "Chọn «4 đầu vào, 1 đầu ra và 2 đường chọn»."
   ],
   "check": "Ghép từng mã với một nguồn: 00→D0, 01→D1, 10→D2, 11→D3. Bốn nguồn đều có mã riêng và không cần mã thứ năm.",
   "pitfall": "Không đếm hai đường chọn vào bốn đường dữ liệu; chúng có vai trò điều khiển riêng."
  }
 },
 {
  "id": "b5-13",
  "c": 5,
  "p": 3,
  "t": "Chức năng chính của Demultiplexer (DEMUX) là gì?",
  "o": [
   "Chọn một đầu vào từ nhiều đầu vào",
   "Định tuyến một đầu vào đến một trong nhiều đầu ra",
   "Cộng các số nhị phân",
   "Đổi nhị phân sang thập phân"
  ],
  "a": 1,
  "e": "DEMUX nhận một ngõ dữ liệu và dùng các đường chọn để đưa tín hiệu đến một ngõ ra trong số nhiều ngõ ra.",
  "ex": "",
  "d": [
   "Đây là MUX",
   "DEMUX nhận một ngõ dữ liệu và dùng các đường chọn để đưa tín hiệu đến một ngõ ra trong số nhiều ngõ ra.",
   "Cộng cần Adder",
   "Không đổi hệ đếm của dữ liệu",
   "Đề đủ dữ kiện để chọn «Định tuyến một đầu vào đến một trong nhiều đầu ra». DEMUX nhận một ngõ dữ liệu và dùng các đường chọn để đưa tín hiệu đến một ngõ ra trong số nhiều ngõ ra."
  ],
  "ref": "Chuong_5_Combinational_Circuits_and_MSI_Components.docx · Câu 13",
  "lesson": "circuits-routing",
  "study": {
   "prerequisites": [
    "Định tuyến là đưa tín hiệu từ nguồn đến đích được chỉ định.",
    "DEMUX có một đầu vào dữ liệu và nhiều đầu ra, dùng bit chọn để xác định đích.",
    "Với đầu ra tích cực mức 1, đầu ra không được chọn của DEMUX bằng 0."
   ],
   "steps": [
    "DEMUX cần phân phối một nguồn, nên hướng dữ liệu là một→nhiều.",
    "Ví dụ DEMUX 1:4 có D=1, mã chọn 10 thì Y2 nhận 1 còn Y0,Y1,Y3 bằng 0.",
    "Nếu giữ mã 10 nhưng đổi D=0 thì Y2 cũng thành 0: mạch chuyển dữ liệu chứ không đổi hệ đếm.",
    "Chọn «Định tuyến một đầu vào đến một trong nhiều đầu ra»."
   ],
   "check": "Từ ví dụ, chỉ có một nguồn D, trong khi MUX cần nhiều nguồn để chọn. Cộng nhị phân và đổi cơ số đều không mô tả thao tác này.",
   "pitfall": "Một đích được chọn không có nghĩa đích ấy luôn bằng 1: nó phải nhận đúng giá trị D, kể cả 0."
  }
 },
 {
  "id": "b5-14",
  "c": 5,
  "p": 3,
  "t": "Decoder 2-to-4 có bao nhiêu đường đầu ra?",
  "o": [
   "2",
   "3",
   "4",
   "8"
  ],
  "a": 2,
  "e": "Decoder n-to-2ⁿ có 2ⁿ ngõ ra; với n=2 là 4.",
  "ex": "",
  "d": [
   "Hai là số đường vào",
   "Ba bỏ sót một tổ hợp",
   "Decoder n-to-2ⁿ có 2ⁿ ngõ ra; với n=2 là 4.",
   "Tám cần ba bit",
   "Đề đủ dữ kiện để chọn «4». Decoder n-to-2ⁿ có 2ⁿ ngõ ra; với n=2 là 4."
  ],
  "ref": "Chuong_5_Combinational_Circuits_and_MSI_Components.docx · Câu 14",
  "lesson": "circuits-routing",
  "study": {
   "prerequisites": [
    "Decoder đầy đủ tạo một đường ra tương ứng với mỗi mã đầu vào.",
    "Hai bit có 2×2=4 tổ hợp.",
    "Tên 2-to-4 chỉ hai đường mã vào và bốn đường ra, không phải tỉ số chia."
   ],
   "steps": [
    "Decoder nhận hai bit nên liệt kê được 00,01,10,11.",
    "Mỗi tổ hợp cần một đường ra riêng Y0,Y1,Y2,Y3.",
    "Đếm được 4 đường, cũng bằng 2²=4.",
    "Chọn «4»."
   ],
   "check": "Hai đường ra chỉ có chỗ cho hai lựa chọn kiểu mỗi mã một dây; tám đường tương ứng decoder ba bit, không phải hai bit.",
   "pitfall": "Số 2 là số bit đầu vào; đừng lấy nó làm số đường đầu ra."
  }
 },
 {
  "id": "b5-15",
  "c": 5,
  "p": 3,
  "t": "Chức năng chính của Decoder là gì?",
  "o": [
   "Giải mã n đường đầu vào thành tối đa 2ⁿ đường đầu ra",
   "Cộng hai số nhị phân",
   "Lưu dữ liệu nhị phân",
   "Chọn một đầu vào từ nhiều đầu vào"
  ],
  "a": 0,
  "e": "Khi được cho phép hoạt động, decoder kích hoạt ngõ ra tương ứng với mã nhị phân đầu vào. Decoder đầy đủ n bit có 2ⁿ ngõ ra; mức kích hoạt là 0 hoặc 1 tùy loại.",
  "ex": "",
  "d": [
   "Khi được cho phép hoạt động, decoder kích hoạt ngõ ra tương ứng với mã nhị phân đầu vào. Decoder đầy đủ n bit có 2ⁿ ngõ ra; mức kích hoạt là 0 hoặc 1 tùy loại.",
   "Cộng hai số là nhiệm vụ của bộ cộng, không phải decoder.",
   "Decoder tổ hợp không lưu mã cũ; muốn lưu cần phần tử nhớ.",
   "Chọn một trong nhiều nguồn dữ liệu về một đầu ra là nhiệm vụ của MUX.",
   "Chọn «Giải mã n đường đầu vào thành tối đa 2ⁿ đường đầu ra». Ví dụ decoder 2:4 được cho phép nhận mã 10 thì kích hoạt Y2; kích hoạt có thể là mức 0 hoặc mức 1 tùy linh kiện."
  ],
  "ref": "Chuong_5_Combinational_Circuits_and_MSI_Components.docx · Câu 15",
  "lesson": "circuits-routing",
  "study": {
   "prerequisites": [
    "Mã n bit có tối đa 2ⁿ tổ hợp khác nhau.",
    "Decoder giải mã bằng cách kích hoạt đường đầu ra tương ứng với mã nhận được.",
    "Enable là tín hiệu cho phép; decoder có chân này chỉ hoạt động theo bảng giải mã khi được cho phép."
   ],
   "steps": [
    "Đề hỏi nhiệm vụ giải mã, nên tìm chiều mã nhị phân→đường được chọn.",
    "Ví dụ decoder 2:4 được cho phép nhận mã 10 thì kích hoạt Y2.",
    "Hai bit có bốn mã nên decoder đầy đủ có bốn ngõ ra; tổng quát là n bit và 2ⁿ đường ra.",
    "Chọn «Giải mã n đường đầu vào thành tối đa 2ⁿ đường đầu ra»."
   ],
   "check": "Đưa lần lượt 00,01,10,11 vào decoder 2:4 đang được cho phép: đường được chọn lần lượt là Y0,Y1,Y2,Y3, không tạo tổng hoặc lưu mã trước.",
   "pitfall": "'Kích hoạt' có thể là mức 0 ở linh kiện tích cực mức thấp; cũng không được quên chân Enable nếu có."
  }
 },
 {
  "id": "b5-16",
  "c": 5,
  "p": 3,
  "t": "Với đúng một đầu vào được kích hoạt, chức năng chính của encoder nhị phân thông thường là gì?",
  "o": [
   "Chuyển n đường đầu vào thành 2ⁿ đường đầu ra",
   "Chuyển 2ⁿ đường đầu vào thành n đường đầu ra",
   "Cộng hai số nhị phân",
   "Lưu dữ liệu"
  ],
  "a": 1,
  "e": "Encoder nhị phân thông thường mã hóa một trong 2ⁿ đường vào đang được kích hoạt thành mã chỉ số n bit. Giả sử đúng một đường được kích hoạt; nhiều đường cùng bật cần quy tắc ưu tiên riêng.",
  "ex": "",
  "d": [
   "Chiều n bit mã vào→2ⁿ đường ra là decoder.",
   "Encoder nhị phân thông thường mã hóa một trong 2ⁿ đường vào đang được kích hoạt thành mã chỉ số n bit. Giả sử đúng một đường được kích hoạt; nhiều đường cùng bật cần quy tắc ưu tiên riêng.",
   "Cộng hai số là nhiệm vụ của bộ cộng.",
   "Encoder tổ hợp không lưu dữ liệu; muốn lưu cần phần tử nhớ.",
   "Chọn «Chuyển 2ⁿ đường đầu vào thành n đường đầu ra». Ví dụ encoder 8:3 có đúng D5 bật thì tạo mã 101; nếu nhiều đường cùng bật thì encoder thường không có kết quả hợp lệ được bảo đảm."
  ],
  "ref": "Chuong_5_Combinational_Circuits_and_MSI_Components.docx · Câu 16",
  "lesson": "circuits-routing",
  "study": {
   "prerequisites": [
    "Encoder thông thường nhận đúng một đường vào được kích hoạt rồi tạo mã chỉ số của đường đó.",
    "n bit biểu diễn được 2ⁿ mã khác nhau.",
    "Encoder ưu tiên có thêm quy tắc chọn một đường khi nhiều đường cùng được kích hoạt."
   ],
   "steps": [
    "Xét encoder 8:3 với các ngõ vào D0 đến D7 và đúng D5 được kích hoạt.",
    "Chỉ số 5 viết nhị phân là 101, cần ba bit đầu ra.",
    "Như vậy hướng biến đổi là tám đường vào→ba bit mã, tức 2³→3.",
    "Tổng quát là 2ⁿ đường vào→n đường ra, nên chọn «Chuyển 2ⁿ đường đầu vào thành n đường đầu ra»."
   ],
   "check": "Decoder 3:8 nhận 101 sẽ chọn đường Y5. Encoder làm chiều ngược lại: đường D5 được chọn tạo mã 101.",
   "pitfall": "Không tự áp dụng encoder thường cho hai đầu vào cùng bật; khi ấy phải nêu ưu tiên hoặc coi dữ liệu không hợp lệ."
  }
 },
 {
  "id": "b5-17",
  "c": 5,
  "p": 3,
  "t": "Một Encoder 8-to-3 thông thường có bao nhiêu đường đầu ra?",
  "o": [
   "2",
   "3",
   "8",
   "11"
  ],
  "a": 1,
  "e": "8=2³, do đó mã đầu ra cần 3 bit.",
  "ex": "",
  "d": [
   "Hai bit chỉ mã được bốn đường",
   "8=2³, do đó mã đầu ra cần 3 bit.",
   "Tám là số dây vào",
   "Đã cộng cả hai phía",
   "Đề đủ dữ kiện để chọn «3». 8=2³, do đó mã đầu ra cần 3 bit."
  ],
  "ref": "Chuong_5_Combinational_Circuits_and_MSI_Components.docx · Câu 17",
  "lesson": "circuits-routing",
  "study": {
   "prerequisites": [
    "Encoder tạo mã nhị phân của đường vào được chọn.",
    "Ba bit có 2³=8 tổ hợp từ 000 đến 111.",
    "Tên 8-to-3 chỉ tám đường vào và ba bit mã ra; không cộng hai số trong tên."
   ],
   "steps": [
    "Cần ghi được chỉ số của tám đường D0 đến D7.",
    "Hai bit chỉ có 00,01,10,11, mới mã hóa được bốn chỉ số.",
    "Ba bit có tám mã 000 đến 111, đủ ghi chỉ số 0 đến 7.",
    "Encoder 8:3 có 3 đường mã đầu ra, nên chọn «3»."
   ],
   "check": "Chỉ D7 được kích hoạt thì mã ra phải là 111, cho thấy ba vị trí bit là đủ và hai vị trí là thiếu.",
   "pitfall": "Tám là số đường vào; 11 là tổng hai phía, không phải số đầu ra. Không tính thêm chân báo hợp lệ của linh kiện mở rộng vào mã ba bit."
  }
 },
 {
  "id": "b5-18",
  "c": 5,
  "p": 3,
  "t": "Mạch tổ hợp nào thường được dùng để chọn dữ liệu từ nhiều nguồn?",
  "o": [
   "Multiplexer",
   "Decoder",
   "Half Adder",
   "Encoder"
  ],
  "a": 0,
  "e": "MUX chọn một trong nhiều nguồn dữ liệu và chuyển đến ngõ ra.",
  "ex": "",
  "d": [
   "MUX chọn một trong nhiều nguồn dữ liệu và chuyển đến ngõ ra.",
   "Decoder chỉ kích hoạt đường theo mã",
   "Half Adder tính tổng",
   "Encoder tạo mã thay vì chọn giá trị nguồn",
   "Đề đủ dữ kiện để chọn «Multiplexer». MUX chọn một trong nhiều nguồn dữ liệu và chuyển đến ngõ ra."
  ],
  "ref": "Chuong_5_Combinational_Circuits_and_MSI_Components.docx · Câu 18",
  "lesson": "circuits-routing",
  "study": {
   "prerequisites": [
    "Nguồn dữ liệu là nơi cung cấp bit hoặc nhóm bit cần truyền.",
    "MUX dùng mã chọn để nối một nguồn dữ liệu tới đầu ra.",
    "Encoder tạo mã chỉ số, còn Half Adder tính tổng hai bit."
   ],
   "steps": [
    "Cụm 'chọn dữ liệu từ nhiều nguồn' yêu cầu giữ giá trị của nguồn được chọn.",
    "Ví dụ nguồn D0=0, D1=1; chọn D0 thì Y=0, đổi sang D1 thì Y=1.",
    "MUX làm đúng việc này; decoder tạo đường chọn, encoder tạo mã và Half Adder cộng bit.",
    "Chọn «Multiplexer»."
   ],
   "check": "Giữ lựa chọn D1 và thay D1 từ 1 thành 0: đầu ra phải đi theo thành 0. Đây là truyền dữ liệu, không chỉ báo chỉ số nguồn.",
   "pitfall": "Encoder không thay được MUX: mã 'nguồn số 1' có thể vẫn là 1 dù dữ liệu của nguồn ấy đang bằng 0."
  }
 },
 {
  "id": "b5-19",
  "c": 5,
  "p": 3,
  "t": "Full Adder có A=1, B=1 và Cin=0. Đầu ra là gì?",
  "o": [
   "Sum=0, Carry=1",
   "Sum=1, Carry=0",
   "Sum=1, Carry=1",
   "Sum=0, Carry=0"
  ],
  "a": 0,
  "e": "1+1+0=2=10₂ nên Sum=0, Carry-out=1.",
  "ex": "",
  "d": [
   "1+1+0=2=10₂ nên Sum=0, Carry-out=1.",
   "Giá trị 1 thiếu một đơn vị",
   "Giá trị 3 thừa một đơn vị",
   "Giá trị 0 làm mất cả bit nhớ",
   "Đề đủ dữ kiện để chọn «Sum=0, Carry=1». 1+1+0=2=10₂ nên Sum=0, Carry-out=1."
  ],
  "ref": "Chuong_5_Combinational_Circuits_and_MSI_Components.docx · Câu 19",
  "lesson": "circuits-adders",
  "study": {
   "prerequisites": [
    "Full Adder cộng ba bit A, B và Cin.",
    "Sum là bit thấp, Carry-out là bit cao trong kết quả hai bit.",
    "Số nhị phân 10₂ bằng thập phân 2."
   ],
   "steps": [
    "Cộng các bit đã cho: A+B+Cin=1+1+0=2.",
    "Viết 2 thành 10₂ để tách hai vị trí kết quả.",
    "Bit thấp bằng 0 nên Sum=0; bit cao bằng 1 nên Carry-out=1.",
    "Chọn «Sum=0, Carry=1»."
   ],
   "check": "Công thức cho S=1⊕1⊕0=0; Cout=(1·1) OR (1·0) OR (1·0)=1, trùng kết quả cộng số học.",
   "pitfall": "Cin=0 vẫn là một đầu vào của Full Adder; đừng bỏ Carry-out chỉ vì không có bit nhớ đi vào."
  }
 },
 {
  "id": "b5-20",
  "c": 5,
  "p": 3,
  "t": "Mạch nào sau đây KHÔNG phải là mạch tổ hợp?",
  "o": [
   "Multiplexer",
   "Decoder",
   "Full Adder",
   "Flip-Flop"
  ],
  "a": 3,
  "e": "Flip-flop lưu trạng thái nên là phần tử/mạch tuần tự.",
  "ex": "",
  "d": [
   "MUX chỉ chọn dữ liệu hiện tại",
   "Decoder chỉ giải mã đầu vào hiện tại",
   "Full Adder dùng Cin hiện tại chứ không tự lưu nó",
   "Flip-flop lưu trạng thái nên là phần tử/mạch tuần tự.",
   "Đề đủ dữ kiện để chọn «Flip-Flop». Flip-flop lưu trạng thái nên là phần tử/mạch tuần tự."
  ],
  "ref": "Chuong_5_Combinational_Circuits_and_MSI_Components.docx · Câu 20",
  "lesson": "circuits-combinational",
  "study": {
   "prerequisites": [
    "Mạch tổ hợp không giữ trạng thái qua các lần xử lý.",
    "Flip-flop giữ một bit Q cho đến lần cập nhật thích hợp.",
    "Cin của Full Adder là tín hiệu đầu vào ở hiện tại, không phải bit được nó tự lưu."
   ],
   "steps": [
    "Từ KHÔNG yêu cầu chọn phần tử có bộ nhớ trong bốn lựa chọn.",
    "MUX chọn nguồn hiện tại, decoder giải mã hiện tại, Full Adder tính A+B+Cin hiện tại.",
    "Flip-flop có thể giữ Q=1 dù dữ liệu đầu vào đã đổi về 0 trước cạnh lấy mẫu kế tiếp.",
    "Chọn «Flip-Flop», phần tử tuần tự."
   ],
   "check": "Thử cùng D=0 trước cạnh clock: flip-flop đã lưu 0 vẫn ra 0, flip-flop đã lưu 1 vẫn ra 1. Cùng đầu vào mà kết quả phụ thuộc trạng thái cũ nên không là tổ hợp.",
   "pitfall": "Carry có tên 'nhớ' nhưng Full Adder không giữ trạng thái; đáp án phải là phần tử thực sự lưu Q."
  }
 },
 {
  "id": "b6-1",
  "c": 6,
  "p": 3,
  "t": "Mạch tuần tự (sequential circuit) là gì?",
  "o": [
   "Mạch có đầu ra chỉ phụ thuộc vào đầu vào hiện tại",
   "Mạch có trạng thái được lưu; đầu ra phụ thuộc trạng thái đó và có thể phụ thuộc thêm đầu vào hiện tại",
   "Mạch không sử dụng cổng logic",
   "Mạch không thể lưu thông tin"
  ],
  "a": 1,
  "e": "Mạch tuần tự có trạng thái được lưu. Đầu ra có thể chỉ phụ thuộc trạng thái đó (kiểu Moore), hoặc phụ thuộc thêm đầu vào hiện tại (kiểu Mealy).",
  "ex": "",
  "d": [
   "Chỉ dùng đầu vào hiện tại và không có trạng thái nhớ là mô tả mạch tổ hợp.",
   "Mạch tuần tự có trạng thái được lưu. Đầu ra có thể chỉ phụ thuộc trạng thái đó (kiểu Moore), hoặc phụ thuộc thêm đầu vào hiện tại (kiểu Mealy).",
   "Mạch tuần tự vẫn sử dụng cổng logic cùng các phần tử nhớ.",
   "Khả năng lưu trạng thái chính là đặc điểm của mạch tuần tự.",
   "Chọn phương án nói mạch có trạng thái được lưu. Không bắt buộc mọi đầu ra phụ thuộc trực tiếp đầu vào hiện tại: bộ đếm có thể xuất chính các bit trạng thái đang lưu."
  ],
  "ref": "Chuong_6_Sequential_Circuits.docx · Câu 1",
  "lesson": "circuits-flipflops",
  "study": {
   "prerequisites": [
    "Trạng thái là thông tin mạch đã giữ lại từ các lần hoạt động trước.",
    "Mạch tuần tự dùng trạng thái đang lưu để quyết định hoạt động tiếp theo.",
    "Kiểu Moore có đầu ra chỉ phụ thuộc trạng thái; kiểu Mealy có đầu ra phụ thuộc thêm đầu vào hiện tại."
   ],
   "steps": [
    "Tìm đặc điểm chung là có trạng thái được lưu, không yêu cầu mọi đầu ra đều trực tiếp dùng đầu vào.",
    "Ví dụ D flip-flop đang Q=1 có thể vẫn ra 1 khi D đã đổi thành 0 nhưng chưa đến cạnh lấy mẫu.",
    "Ở cạnh hợp lệ kế tiếp, D=0 được nạp và Q chuyển thành 0 sau độ trễ.",
    "Chọn mô tả mạch có trạng thái được lưu: đầu ra phụ thuộc trạng thái đó và có thể phụ thuộc thêm đầu vào hiện tại."
   ],
   "check": "Một bộ đếm có ngõ ra chính là các bit Q vẫn là mạch tuần tự dù ngõ ra không trực tiếp dùng một đầu vào dữ liệu. Điều này kiểm tra được cả trường hợp Moore.",
   "pitfall": "Đừng yêu cầu đầu ra luôn phụ thuộc đồng thời cả đầu vào hiện tại lẫn trạng thái; yêu cầu ấy loại nhầm các mạch kiểu Moore."
  }
 },
 {
  "id": "b6-2",
  "c": 6,
  "p": 3,
  "t": "Khác biệt chính giữa mạch tổ hợp và mạch tuần tự là gì?",
  "o": [
   "Mạch tuần tự có bộ nhớ/trạng thái",
   "Mạch tuần tự không có đầu vào",
   "Mạch tổ hợp luôn dùng clock",
   "Mạch tổ hợp lưu trạng thái trước đó"
  ],
  "a": 0,
  "e": "Mạch tuần tự có phần tử nhớ; mạch tổ hợp thì không.",
  "ex": "",
  "d": [
   "Mạch tuần tự có phần tử nhớ; mạch tổ hợp thì không.",
   "Vẫn có thể nhận D hay T",
   "MUX không cần clock",
   "Tổ hợp không lưu lịch sử",
   "Đề đủ dữ kiện để chọn «Mạch tuần tự có bộ nhớ/trạng thái». Mạch tuần tự có phần tử nhớ; mạch tổ hợp thì không."
  ],
  "ref": "Chuong_6_Sequential_Circuits.docx · Câu 2",
  "lesson": "circuits-combinational",
  "study": {
   "prerequisites": [
    "Mạch tổ hợp xác định kết quả từ đầu vào hiện tại.",
    "Mạch tuần tự giữ trạng thái để lần xử lý sau còn dùng thông tin cũ.",
    "Clock là mốc thời gian cập nhật, không phải định nghĩa của khả năng lưu."
   ],
   "steps": [
    "So sánh hai mạch cùng đang nhận dữ liệu 0.",
    "Cổng tổ hợp NOT luôn cho 1 khi vào 0, không cần biết lịch sử.",
    "Flip-flop có thể đang giữ Q=0 hoặc Q=1 trước cạnh tiếp theo dù D đều bằng 0, nên phải xét trạng thái.",
    "Chọn «Mạch tuần tự có bộ nhớ/trạng thái»."
   ],
   "check": "Phương án tổ hợp luôn dùng clock bị bác bởi cổng AND; phương án tổ hợp lưu quá khứ trái với việc một bộ đầu vào ổn định chỉ cho một kết quả xác định.",
   "pitfall": "Không chọn dựa riêng vào chữ clock: có mạch tuần tự bất đồng bộ, trong khi mạch tổ hợp không tự lưu lịch sử."
  }
 },
 {
  "id": "b6-3",
  "c": 6,
  "p": 3,
  "t": "Thành phần nào thường được dùng làm phần tử nhớ cơ bản trong mạch tuần tự?",
  "o": [
   "Multiplexer",
   "Decoder",
   "Flip-flop",
   "Encoder"
  ],
  "a": 2,
  "e": "Flip-flop lưu được một bit trạng thái.",
  "ex": "",
  "d": [
   "MUX chọn nguồn",
   "Decoder giải mã",
   "Flip-flop lưu được một bit trạng thái.",
   "Encoder tạo mã",
   "Đề đủ dữ kiện để chọn «Flip-flop». Flip-flop lưu được một bit trạng thái."
  ],
  "ref": "Chuong_6_Sequential_Circuits.docx · Câu 3",
  "lesson": "circuits-flipflops",
  "study": {
   "prerequisites": [
    "Phần tử nhớ giữ được thông tin thay vì chỉ tính kết quả từ đầu vào hiện tại.",
    "Flip-flop giữ một bit trạng thái Q=0 hoặc Q=1.",
    "MUX, decoder và encoder cơ bản là các mạch tổ hợp chọn hoặc đổi dạng tín hiệu."
   ],
   "steps": [
    "Đề cần phần tử làm chỗ lưu trạng thái cho mạch tuần tự.",
    "Flip-flop đang Q=1 giữ bit 1 giữa hai cạnh kích hoạt, ngay cả khi D đổi về 0.",
    "MUX chỉ chuyển nguồn, decoder chọn dây theo mã, encoder tạo mã của dây đang bật; chúng không giữ bit cũ.",
    "Chọn «Flip-flop»."
   ],
   "check": "Ghép bốn flip-flop độc lập có thể giữ mẫu 1010; ghép bốn bộ giải mã tổ hợp không tự tạo khả năng giữ mẫu khi mã vào thay đổi.",
   "pitfall": "Một mạch có nhiều cổng không tự thành bộ nhớ; cần cấu trúc có trạng thái ổn định được giữ."
  }
 },
 {
  "id": "b6-4",
  "c": 6,
  "p": 4,
  "t": "Chức năng chính của tín hiệu clock trong mạch tuần tự đồng bộ là gì?",
  "o": [
   "Cung cấp điện năng",
   "Đồng bộ hóa thời điểm thay đổi trạng thái",
   "Lưu dữ liệu vĩnh viễn",
   "Chuyển tín hiệu tương tự thành số"
  ],
  "a": 1,
  "e": "Clock tạo mốc thời gian để các phần tử tuần tự đồng bộ cập nhật trạng thái.",
  "ex": "",
  "d": [
   "Nguồn điện nằm riêng",
   "Clock tạo mốc thời gian để các phần tử tuần tự đồng bộ cập nhật trạng thái.",
   "Clock không lưu dữ liệu",
   "Cần bộ chuyển đổi ADC",
   "Đề đủ dữ kiện để chọn «Đồng bộ hóa thời điểm thay đổi trạng thái». Clock tạo mốc thời gian để các phần tử tuần tự đồng bộ cập nhật trạng thái."
  ],
  "ref": "Chuong_6_Sequential_Circuits.docx · Câu 4",
  "lesson": "circuits-timing",
  "study": {
   "prerequisites": [
    "Clock là tín hiệu tạo các mốc thời gian lặp lại.",
    "Cạnh kích hoạt là lần chuyển 0→1 hoặc 1→0 mà flip-flop được thiết kế để lấy mẫu.",
    "Trạng thái là các bit mạch đang lưu."
   ],
   "steps": [
    "Đề giới hạn mạch tuần tự đồng bộ nên cần xét mốc cập nhật chung.",
    "Giả sử hai D flip-flop nhận cùng cạnh lên tại 10 ns, chúng lấy mẫu D ở cùng mốc đó.",
    "Đầu ra sẽ cập nhật sau trễ riêng của phần tử; clock điều phối thời điểm lấy mẫu chứ không cấp nguồn.",
    "Chọn «Đồng bộ hóa thời điểm thay đổi trạng thái»."
   ],
   "check": "Nếu các dữ liệu D đổi giữa cạnh 10 ns và 20 ns, flip-flop kích cạnh vẫn giữ Q đã lấy mẫu cho tới cạnh phù hợp tiếp theo, chứng tỏ vai trò định thời của clock.",
   "pitfall": "Cùng mốc lấy mẫu không có nghĩa mọi Q đổi tức thời hoặc có độ trễ giống hệt nhau."
  }
 },
 {
  "id": "b6-5",
  "c": 6,
  "p": 3,
  "t": "Thiết bị nào có thể lưu trữ một bit thông tin?",
  "o": [
   "Multiplexer",
   "Flip-flop",
   "Decoder",
   "Adder"
  ],
  "a": 1,
  "e": "Một flip-flop có hai trạng thái ổn định và lưu được một bit.",
  "ex": "",
  "d": [
   "MUX không giữ nguồn cũ",
   "Một flip-flop có hai trạng thái ổn định và lưu được một bit.",
   "Decoder không giữ mã cũ",
   "Adder không giữ kết quả cũ",
   "Đề đủ dữ kiện để chọn «Flip-flop». Một flip-flop có hai trạng thái ổn định và lưu được một bit."
  ],
  "ref": "Chuong_6_Sequential_Circuits.docx · Câu 5",
  "lesson": "circuits-flipflops",
  "study": {
   "prerequisites": [
    "Một bit là một thông tin có hai giá trị 0 và 1.",
    "Lưu trữ là giữ được giá trị đã nhận để dùng về sau.",
    "Flip-flop có hai trạng thái ổn định tương ứng Q=0, Q=1."
   ],
   "steps": [
    "Muốn lưu một bit cần phân biệt và giữ được hai trạng thái.",
    "Flip-flop được nạp Q=1 có thể giữ 1 đến lần cập nhật tiếp theo; nạp 0 thì giữ 0.",
    "MUX, decoder và adder chỉ xử lý các đầu vào hiện tại, không tự giữ kết quả cũ.",
    "Chọn «Flip-flop»."
   ],
   "check": "Hai trạng thái của flip-flop đủ ánh xạ một-một với hai giá trị của một bit; không thiếu cũng không cần thêm trạng thái thứ ba.",
   "pitfall": "Một đầu ra hiện đang bằng 1 chưa chứng minh mạch đang lưu 1; hãy xem nó có giữ giá trị khi đầu vào thay đổi giữa các lần nạp không."
  }
 },
 {
  "id": "b6-6",
  "c": 6,
  "p": 3,
  "t": "Một flip-flop cơ bản có bao nhiêu trạng thái ổn định?",
  "o": [
   "Một",
   "Hai",
   "Ba",
   "Bốn"
  ],
  "a": 1,
  "e": "Hai trạng thái ổn định thường ký hiệu Q=0 và Q=1.",
  "ex": "",
  "d": [
   "Một trạng thái không lưu được hai giá trị",
   "Hai trạng thái ổn định thường ký hiệu Q=0 và Q=1.",
   "Ba trạng thái cần hơn một bit",
   "Bốn trạng thái cần hai bit",
   "Đề đủ dữ kiện để chọn «Hai». Hai trạng thái ổn định thường ký hiệu Q=0 và Q=1."
  ],
  "ref": "Chuong_6_Sequential_Circuits.docx · Câu 6",
  "lesson": "circuits-flipflops",
  "study": {
   "prerequisites": [
    "Trạng thái ổn định là giá trị mạch có thể giữ khi không có yêu cầu đổi thích hợp.",
    "Flip-flop cơ bản lưu đúng một bit.",
    "Một bit chỉ có hai giá trị 0 và 1."
   ],
   "steps": [
    "Gắn giá trị bit 0 với trạng thái Q=0.",
    "Gắn giá trị bit 1 với trạng thái Q=1.",
    "Đếm hai trạng thái ổn định; trạng thái trung gian trong lúc chuyển không tính thành giá trị lưu thứ ba.",
    "Chọn «Hai»."
   ],
   "check": "Dùng quy tắc số mẫu của n bit: n=1 cho 2¹=2. Bốn trạng thái độc lập sẽ cần hai bit, không phải một flip-flop.",
   "pitfall": "Có cả Q và Q đảo không làm thành bốn trạng thái: hai ngõ ấy không độc lập, một ngõ xác định ngõ kia."
  }
 },
 {
  "id": "b6-7",
  "c": 6,
  "p": 3,
  "t": "Loại flip-flop nào có các đầu vào thường được ký hiệu J và K?",
  "o": [
   "D flip-flop",
   "T flip-flop",
   "JK flip-flop",
   "SR latch"
  ],
  "a": 2,
  "e": "JK flip-flop có hai đầu vào điều khiển J và K.",
  "ex": "",
  "d": [
   "D có một đường dữ liệu",
   "T có một đường đảo",
   "JK flip-flop có hai đầu vào điều khiển J và K.",
   "SR dùng Set và Reset",
   "Đề đủ dữ kiện để chọn «JK flip-flop». JK flip-flop có hai đầu vào điều khiển J và K."
  ],
  "ref": "Chuong_6_Sequential_Circuits.docx · Câu 7",
  "lesson": "circuits-flipflops",
  "study": {
   "prerequisites": [
    "Chân điều khiển là ngõ vào quyết định thao tác đối với bit đang lưu.",
    "JK flip-flop có hai chân J và K điều khiển giữ, xóa, đặt hoặc đảo.",
    "D nhận dữ liệu để nạp, T điều khiển đảo, còn S và R là đặt và xóa."
   ],
   "steps": [
    "Đọc đúng hai ký hiệu chân trong đề là J và K.",
    "Các cặp JK=00,01,10,11 cho lần lượt giữ, xóa 0, đặt 1, đảo.",
    "D chỉ có chân dữ liệu D; T dùng T; SR latch dùng S,R nên không khớp tên chân.",
    "Chọn «JK flip-flop»."
   ],
   "check": "Đặc điểm JK=11 làm Q=0 chuyển thành 1 và Q=1 chuyển thành 0 xác nhận hai chân J,K thuộc loại JK đang học.",
   "pitfall": "Không chọn SR chỉ vì cũng có hai đầu vào; phải đối chiếu đúng ký hiệu và quy tắc hoạt động."
  }
 },
 {
  "id": "b6-8",
  "c": 6,
  "p": 4,
  "t": "Trong JK flip-flop, điều gì xảy ra khi J=1 và K=1 tại cạnh clock kích hoạt?",
  "o": [
   "Đầu ra được reset về 0",
   "Đầu ra được set lên 1",
   "Đầu ra đảo trạng thái (toggle)",
   "Đầu ra giữ nguyên"
  ],
  "a": 2,
  "e": "Ở chế độ J=K=1, JK flip-flop đảo trạng thái hiện tại: Q⁺=Q′.",
  "ex": "",
  "d": [
   "Reset cần J=0,K=1",
   "Set cần J=1,K=0",
   "Ở chế độ J=K=1, JK flip-flop đảo trạng thái hiện tại: Q⁺=Q′.",
   "Giữ cần J=K=0",
   "Đề đủ dữ kiện để chọn «Đầu ra đảo trạng thái (toggle)». Ở chế độ J=K=1, JK flip-flop đảo trạng thái hiện tại: Q⁺=Q′."
  ],
  "ref": "Chuong_6_Sequential_Circuits.docx · Câu 8",
  "lesson": "circuits-flipflops",
  "study": {
   "prerequisites": [
    "Q là trạng thái trước cạnh, Q⁺ là trạng thái sau cập nhật.",
    "Đảo trạng thái nghĩa là đổi 0 thành 1 hoặc 1 thành 0.",
    "JK=11 là chế độ đảo của JK flip-flop tại cạnh kích hoạt."
   ],
   "steps": [
    "Thay J=1 và K=1 vào quy tắc JK: Q⁺=Q′.",
    "Nếu Q cũ=0 thì Q mới=1.",
    "Nếu Q cũ=1 thì Q mới=0, nên không thể nói luôn set hoặc luôn reset.",
    "Chọn «Đầu ra đảo trạng thái (toggle)»."
   ],
   "check": "Dùng phương trình đặc trưng: Q⁺=J·Q′+K′·Q=1·Q′+0·Q=Q′, xác nhận cho cả hai giá trị Q.",
   "pitfall": "JK=11 không phải trường hợp cấm của SR latch; đây là lệnh đảo hợp lệ của JK."
  }
 },
 {
  "id": "b6-9",
  "c": 6,
  "p": 3,
  "t": "Chức năng chính của D flip-flop là gì?",
  "o": [
   "Lưu giá trị đầu vào D tại cạnh clock kích hoạt",
   "Thực hiện phép cộng nhị phân",
   "Chọn một đầu vào từ nhiều đầu vào",
   "Giải mã dữ liệu nhị phân"
  ],
  "a": 0,
  "e": "D flip-flop lấy mẫu D tại cạnh clock được kích hoạt và lưu giá trị đó ở Q.",
  "ex": "",
  "d": [
   "D flip-flop lấy mẫu D tại cạnh clock được kích hoạt và lưu giá trị đó ở Q.",
   "Đây là Adder",
   "Đây là MUX",
   "Đây là Decoder",
   "Đề đủ dữ kiện để chọn «Lưu giá trị đầu vào D tại cạnh clock kích hoạt». D flip-flop lấy mẫu D tại cạnh clock được kích hoạt và lưu giá trị đó ở Q."
  ],
  "ref": "Chuong_6_Sequential_Circuits.docx · Câu 9",
  "lesson": "circuits-flipflops",
  "study": {
   "prerequisites": [
    "D là bit dữ liệu đưa vào D flip-flop.",
    "Lấy mẫu là đọc giá trị dữ liệu tại mốc cạnh clock để lưu lại.",
    "Q giữ giá trị đã lấy mẫu giữa các cạnh, với điều kiện không có điều khiển bất đồng bộ tác động."
   ],
   "steps": [
    "Giả sử D=1 ổn định quanh cạnh kích hoạt thì flip-flop nạp Q=1 sau trễ clock-to-Q.",
    "Nếu sau cạnh D đổi thành 0, Q vẫn giữ 1 đến cạnh nạp tiếp theo.",
    "Đó là chức năng lưu dữ liệu tại cạnh; cộng, chọn nguồn và giải mã thuộc các mạch khác.",
    "Chọn «Lưu giá trị đầu vào D tại cạnh clock kích hoạt»."
   ],
   "check": "Áp dụng Q⁺=D cho hai trường hợp D=0 và D=1: Q mới lần lượt 0 và 1, không phụ thuộc Q cũ.",
   "pitfall": "Đừng coi D flip-flop là dây nối D→Q: Q không chạy theo mọi thay đổi của D giữa các cạnh."
  }
 },
 {
  "id": "b6-10",
  "c": 6,
  "p": 4,
  "t": "Điều gì xảy ra với T flip-flop khi T=1 tại cạnh clock kích hoạt?",
  "o": [
   "Giữ trạng thái hiện tại",
   "Reset về 0",
   "Set lên 1",
   "Đảo trạng thái"
  ],
  "a": 3,
  "e": "T=1 làm T flip-flop toggle; T=0 thì giữ trạng thái.",
  "ex": "",
  "d": [
   "Giữ cần T=0",
   "Từ 0 sẽ lên 1, không luôn reset",
   "Từ 1 sẽ xuống 0, không luôn set",
   "T=1 làm T flip-flop toggle; T=0 thì giữ trạng thái.",
   "Đề đủ dữ kiện để chọn «Đảo trạng thái». T=1 làm T flip-flop toggle; T=0 thì giữ trạng thái."
  ],
  "ref": "Chuong_6_Sequential_Circuits.docx · Câu 10",
  "lesson": "circuits-flipflops",
  "study": {
   "prerequisites": [
    "T là tín hiệu yêu cầu đảo của T flip-flop.",
    "XOR với 1 làm đảo một bit: 0⊕1=1 và 1⊕1=0.",
    "Cạnh kích hoạt là thời điểm quy tắc T được áp dụng để cập nhật trạng thái."
   ],
   "steps": [
    "Thay T=1 vào Q⁺=Q⊕T được Q⁺=Q⊕1.",
    "Nếu Q=0 thì sau cạnh Q⁺=1.",
    "Nếu Q=1 thì sau cạnh Q⁺=0; cả hai trường hợp đều là đảo.",
    "Chọn «Đảo trạng thái»."
   ],
   "check": "Một JK flip-flop buộc J=K=T sẽ có JK=11 khi T=1, cũng thực hiện đảo, khớp quy tắc T.",
   "pitfall": "T=1 không có nghĩa chép số 1 vào Q; khi Q đang bằng 1 thì nó phải chuyển xuống 0."
  }
 },
 {
  "id": "b6-11",
  "c": 6,
  "p": 3,
  "t": "Điều gì xảy ra với T flip-flop khi T=0?",
  "o": [
   "Đảo trạng thái",
   "Giữ trạng thái hiện tại",
   "Reset",
   "Set"
  ],
  "a": 1,
  "e": "T=0 tương ứng chế độ hold, không thay đổi trạng thái.",
  "ex": "",
  "d": [
   "Đảo cần T=1",
   "T=0 tương ứng chế độ hold, không thay đổi trạng thái.",
   "Nếu Q=1 vẫn giữ 1",
   "Nếu Q=0 vẫn giữ 0",
   "Đề đủ dữ kiện để chọn «Giữ trạng thái hiện tại». T=0 tương ứng chế độ hold, không thay đổi trạng thái."
  ],
  "ref": "Chuong_6_Sequential_Circuits.docx · Câu 11",
  "lesson": "circuits-flipflops",
  "study": {
   "prerequisites": [
    "Giữ trạng thái là Q mới bằng Q cũ, dù Q cũ là 0 hay 1.",
    "T flip-flop chỉ đảo ở cạnh kích hoạt khi T=1.",
    "XOR một bit với 0 giữ nguyên bit ấy."
   ],
   "steps": [
    "Thay T=0 vào Q⁺=Q⊕T được Q⁺=Q⊕0=Q.",
    "Nếu trước cạnh Q=0 thì sau cạnh vẫn 0.",
    "Nếu trước cạnh Q=1 thì sau cạnh vẫn 1; do đó không phải lệnh reset hoặc set.",
    "Chọn «Giữ trạng thái hiện tại»."
   ],
   "check": "Buộc J=K=T trong JK: T=0 cho JK=00, chính là chế độ giữ, kiểm tra được quy tắc bằng loại flip-flop khác.",
   "pitfall": "Không đồng nhất T=0 với Q=0. Các quy tắc này giả sử không có chân đặt/xóa bất đồng bộ đang tác động."
  }
 },
 {
  "id": "b6-12",
  "c": 6,
  "p": 3,
  "t": "Mạch tuần tự nào thường được dùng để lưu trữ nhiều bit dữ liệu nhị phân?",
  "o": [
   "Thanh ghi (register)",
   "Decoder",
   "Multiplexer",
   "Cổng logic"
  ],
  "a": 0,
  "e": "Register là tập hợp các flip-flop dùng để lưu một từ dữ liệu nhiều bit.",
  "ex": "",
  "d": [
   "Register là tập hợp các flip-flop dùng để lưu một từ dữ liệu nhiều bit.",
   "Decoder không giữ trạng thái",
   "MUX chỉ chọn nguồn",
   "Một cổng cơ bản không lưu nhiều bit",
   "Đề đủ dữ kiện để chọn «Thanh ghi (register)». Register là tập hợp các flip-flop dùng để lưu một từ dữ liệu nhiều bit."
  ],
  "ref": "Chuong_6_Sequential_Circuits.docx · Câu 12",
  "lesson": "circuits-registers-counters",
  "study": {
   "prerequisites": [
    "Thanh ghi là nhóm phần tử nhớ dùng để giữ một nhóm bit dữ liệu.",
    "Mỗi flip-flop cơ bản giữ một bit.",
    "Từ dữ liệu là nhóm bit được xử lý hoặc lưu cùng nhau, chẳng hạn 1010."
   ],
   "steps": [
    "Đề cần lưu nhiều bit, nên phải có nhiều chỗ nhớ độc lập.",
    "Ví dụ bốn flip-flop giữ lần lượt 1,0,1,0 tạo thành thanh ghi bốn bit.",
    "Decoder và MUX không giữ trạng thái; một cổng logic cơ bản cũng không giữ được cả nhóm dữ liệu.",
    "Chọn «Thanh ghi (register)»."
   ],
   "check": "Bốn bit có 2⁴=16 mẫu như 0000,1010,1111; một thanh ghi bốn bit có thể giữ từng mẫu này, phù hợp yêu cầu nhiều bit.",
   "pitfall": "Đừng trả lời 16 bit vì thấy 16 trạng thái: bốn flip-flop giữ bốn bit nhưng có 16 cách kết hợp."
  }
 },
 {
  "id": "b6-13",
  "c": 6,
  "p": 3,
  "t": "Chức năng chính của bộ đếm (counter) là gì?",
  "o": [
   "Lưu một bit duy nhất",
   "Đếm xung clock hoặc sự kiện",
   "Chuyển đổi tín hiệu tương tự",
   "Chọn dữ liệu đầu vào"
  ],
  "a": 1,
  "e": "Counter thay đổi trạng thái theo các xung clock/sự kiện để đếm.",
  "ex": "",
  "d": [
   "Một bit không mô tả chức năng đếm",
   "Counter thay đổi trạng thái theo các xung clock/sự kiện để đếm.",
   "Chuyển tín hiệu cần ADC",
   "Chọn dữ liệu cần MUX",
   "Đề đủ dữ kiện để chọn «Đếm xung clock hoặc sự kiện». Counter thay đổi trạng thái theo các xung clock/sự kiện để đếm."
  ],
  "ref": "Chuong_6_Sequential_Circuits.docx · Câu 13",
  "lesson": "circuits-registers-counters",
  "study": {
   "prerequisites": [
    "Bộ đếm lưu trạng thái biểu diễn số xung hoặc sự kiện đã xảy ra trong chu trình.",
    "Cạnh clock được chấp nhận làm mốc để bộ đếm chuyển sang trạng thái kế tiếp.",
    "Modulo là số trạng thái của chu trình trước khi quay vòng."
   ],
   "steps": [
    "Xét bộ đếm lên hai bit bắt đầu 00, biểu diễn số 0.",
    "Sau ba cạnh kích hoạt, các trạng thái lần lượt là 01,10,11, biểu diễn 1,2,3.",
    "Mạch vì thế theo dõi số lần xảy ra sự kiện; nó không chỉ chọn nguồn hay đổi tín hiệu tương tự.",
    "Chọn «Đếm xung clock hoặc sự kiện»."
   ],
   "check": "Cạnh thứ tư của bộ đếm modulo 4 đưa 11→00, minh họa vừa khả năng đếm vừa tính quay vòng của chu trình.",
   "pitfall": "Bộ đếm có lưu bit nhưng 'lưu một bit duy nhất' không diễn tả chức năng chính là đi qua dãy số đếm."
  }
 },
 {
  "id": "b6-14",
  "c": 6,
  "p": 4,
  "t": "Loại counter nào có tất cả flip-flop nhận cùng một tín hiệu clock?",
  "o": [
   "Counter bất đồng bộ",
   "Ripple counter",
   "Counter đồng bộ",
   "Chỉ ring counter"
  ],
  "a": 2,
  "e": "Counter đồng bộ cấp cùng clock đến mọi flip-flop; mạch tổ hợp quyết định trạng thái kế tiếp.",
  "ex": "",
  "d": [
   "Bất đồng bộ không cấp clock chung cho mọi tầng",
   "Ripple kích tầng sau từ tầng trước",
   "Counter đồng bộ cấp cùng clock đến mọi flip-flop; mạch tổ hợp quyết định trạng thái kế tiếp.",
   "Không chỉ bộ đếm vòng mới đồng bộ",
   "Đề đủ dữ kiện để chọn «Counter đồng bộ». Counter đồng bộ cấp cùng clock đến mọi flip-flop; mạch tổ hợp quyết định trạng thái kế tiếp."
  ],
  "ref": "Chuong_6_Sequential_Circuits.docx · Câu 14",
  "lesson": "circuits-registers-counters",
  "study": {
   "prerequisites": [
    "Bộ đếm đồng bộ nối mọi chân clock của các flip-flop với cùng tín hiệu clock.",
    "Ripple counter dùng đầu ra tầng trước làm tín hiệu kích cho tầng sau.",
    "Mạch điều khiển tổ hợp quyết định mỗi bit cần giữ hay đổi tại cạnh chung."
   ],
   "steps": [
    "Dấu hiệu quyết định trong đề là mọi flip-flop nhận cùng clock.",
    "Ví dụ bộ đếm ba bit đồng bộ có ba chân clock đều nối CLK, nhận cùng cạnh lên.",
    "Khi đếm 011→100, logic làm các bit đổi theo cùng mốc, dù đầu ra vẫn có trễ thực tế.",
    "Chọn «Counter đồng bộ»."
   ],
   "check": "Lần theo dây clock: nếu CLK nối trực tiếp đến cả ba tầng thì đúng cấu trúc đồng bộ; nếu Q0 kích tầng 1 rồi Q1 kích tầng 2 thì là ripple.",
   "pitfall": "Bộ đếm vòng có thể dùng clock chung nhưng không phải loại duy nhất; điều kiện 'chỉ ring counter' là quá hẹp."
  }
 },
 {
  "id": "b6-15",
  "c": 6,
  "p": 4,
  "t": "Trong counter bất đồng bộ (ripple counter), tín hiệu clock được cấp như thế nào?",
  "o": [
   "Cấp trực tiếp cho mọi flip-flop",
   "Chỉ cấp cho flip-flop đầu tiên; các tầng sau được kích bởi đầu ra tầng trước",
   "Không cần clock",
   "Chỉ cấp cho flip-flop cuối cùng"
  ],
  "a": 1,
  "e": "Xung clock tác động tầng đầu; các tầng kế tiếp nhận tín hiệu chuyển trạng thái từ tầng ngay trước, nên độ trễ lan truyền tích lũy.",
  "ex": "",
  "d": [
   "Đó là đếm đồng bộ",
   "Xung clock tác động tầng đầu; các tầng kế tiếp nhận tín hiệu chuyển trạng thái từ tầng ngay trước, nên độ trễ lan truyền tích lũy.",
   "Tầng đầu vẫn cần xung",
   "Phải bắt đầu ở tầng đầu",
   "Đề đủ dữ kiện để chọn «Chỉ cấp cho flip-flop đầu tiên; các tầng sau được kích bởi đầu ra tầng trước». Xung clock tác động tầng đầu; các tầng kế tiếp nhận tín hiệu chuyển trạng thái từ tầng ngay trước, nên độ trễ lan truyền tích lũy."
  ],
  "ref": "Chuong_6_Sequential_Circuits.docx · Câu 15",
  "lesson": "circuits-registers-counters",
  "study": {
   "prerequisites": [
    "Tầng đầu là flip-flop trực tiếp nhận clock ngoài trong bộ đếm ripple.",
    "Ripple nghĩa là chuyển trạng thái lan từ tầng trước sang tầng sau.",
    "Trễ lan truyền là khoảng thời gian tín hiệu cần để ảnh hưởng tới đầu ra kế tiếp."
   ],
   "steps": [
    "Theo cấu trúc ripple, nối clock ngoài CLK vào tầng đầu FF0.",
    "Đầu ra thích hợp Q hoặc Q đảo của FF0 kích clock FF1; tầng FF1 lại kích tầng FF2.",
    "Ví dụ ba tầng trễ 2 ns mỗi tầng có thể cần khoảng 6 ns để một chuyển đổi lan đủ ba tầng.",
    "Chọn «Chỉ cấp cho flip-flop đầu tiên; các tầng sau được kích bởi đầu ra tầng trước»."
   ],
   "check": "Nếu nối CLK trực tiếp tới mọi tầng thì không còn đường kích lan qua Q của tầng trước; đó chính là cấu trúc đồng bộ, giúp loại lựa chọn «Cấp trực tiếp cho mọi flip-flop».",
   "pitfall": "Không tự khẳng định luôn dùng Q thay vì Q đảo; lựa chọn này tùy cạnh kích hoạt và chiều đếm, nhưng vẫn lấy tín hiệu từ tầng trước."
  }
 },
 {
  "id": "b6-16",
  "c": 6,
  "p": 3,
  "t": "Thanh ghi (register) chủ yếu được dùng để làm gì?",
  "o": [
   "Thực hiện phép OR logic",
   "Lưu trữ và truyền dữ liệu nhị phân",
   "Tạo tín hiệu tương tự",
   "Đổi số thập phân sang nhị phân"
  ],
  "a": 1,
  "e": "Register lưu tạm và chuyển các bit dữ liệu trong CPU/hệ thống số.",
  "ex": "",
  "d": [
   "Đây là cổng OR",
   "Register lưu tạm và chuyển các bit dữ liệu trong CPU/hệ thống số.",
   "Tạo analog cần DAC",
   "Đổi cơ số cần xử lý giá trị",
   "Đề đủ dữ kiện để chọn «Lưu trữ và truyền dữ liệu nhị phân». Register lưu tạm và chuyển các bit dữ liệu trong CPU/hệ thống số."
  ],
  "ref": "Chuong_6_Sequential_Circuits.docx · Câu 16",
  "lesson": "circuits-registers-counters",
  "study": {
   "prerequisites": [
    "Thanh ghi là nhóm bit nhớ để giữ dữ liệu tạm trong hệ thống số.",
    "Truyền dữ liệu là đưa các bit đang giữ tới bộ phận khác theo điều khiển.",
    "Dữ liệu nhị phân là thông tin biểu diễn bằng các bit 0 và 1."
   ],
   "steps": [
    "Ví dụ thanh ghi bốn bit nhận mẫu 1101 và giữ mẫu ấy sau lúc nạp.",
    "Các ngõ Q đưa 1101 tới mạch tính hoặc thanh ghi khác khi hệ thống cần.",
    "Hai việc chính là giữ và chuyển dữ liệu; không có bước nào bắt buộc phải đổi cơ số hoặc tạo tín hiệu tương tự.",
    "Chọn «Lưu trữ và truyền dữ liệu nhị phân»."
   ],
   "check": "Nạp 0010 thay cho 1101 thì cùng thanh ghi giữ mẫu mới; thao tác đổi mẫu không có quy tắc riêng như OR hay đổi thập phân sang nhị phân.",
   "pitfall": "Thanh ghi có thể tham gia mạch dịch hoặc tính toán, nhưng bản thân tên register chủ yếu chỉ chức năng giữ và chuyển bit."
  }
 },
 {
  "id": "b6-17",
  "c": 6,
  "p": 3,
  "t": "Setup time là gì?",
  "o": [
   "Thời gian cần để cấp nguồn cho mạch",
   "Khoảng thời gian tối thiểu dữ liệu phải ổn định trước cạnh clock kích hoạt",
   "Thời gian cần để reset máy tính",
   "Khoảng thời gian giữa hai chu kỳ clock"
  ],
  "a": 1,
  "e": "Setup time là khoảng ổn định tối thiểu trước cạnh clock để dữ liệu được chốt tin cậy.",
  "ex": "",
  "d": [
   "Nguồn không liên quan cửa sổ lấy mẫu",
   "Setup time là khoảng ổn định tối thiểu trước cạnh clock để dữ liệu được chốt tin cậy.",
   "Reset riêng với chốt dữ liệu",
   "Chu kỳ là khoảng giữa hai cạnh cùng loại",
   "Đề đủ dữ kiện để chọn «Khoảng thời gian tối thiểu dữ liệu phải ổn định trước cạnh clock kích hoạt». Setup time là khoảng ổn định tối thiểu trước cạnh clock để dữ liệu được chốt tin cậy."
  ],
  "ref": "Chuong_6_Sequential_Circuits.docx · Câu 17",
  "lesson": "circuits-timing",
  "study": {
   "prerequisites": [
    "Setup time là khoảng dữ liệu phải ổn định trước cạnh lấy mẫu.",
    "Cạnh lấy mẫu là mốc flip-flop nhận dữ liệu mới.",
    "Nanôgiây, viết ns, là đơn vị thời gian bằng một phần tỉ giây."
   ],
   "steps": [
    "Đặt ví dụ cạnh lấy mẫu tại 20 ns và yêu cầu setup bằng 3 ns.",
    "Lùi từ cạnh về 20−3=17 ns: dữ liệu phải ổn định từ mốc này tới cạnh.",
    "Yêu cầu nằm phía trước cạnh, không phải thời gian cấp nguồn hay reset.",
    "Chọn «Khoảng thời gian tối thiểu dữ liệu phải ổn định trước cạnh clock kích hoạt»."
   ],
   "check": "D đổi lần cuối lúc 16 ns có 4 ns chuẩn bị, đạt setup 3 ns; đổi lúc 19 ns chỉ có 1 ns, không đạt. Phép trừ thời gian xác nhận phía trước cạnh.",
   "pitfall": "Đừng lấy khoảng giữa hai cạnh làm setup: khoảng ấy là chu kỳ nếu hai cạnh cùng loại liên tiếp."
  }
 },
 {
  "id": "b6-18",
  "c": 6,
  "p": 3,
  "t": "Hold time là gì?",
  "o": [
   "Khoảng thời gian tối thiểu dữ liệu phải tiếp tục ổn định sau cạnh clock kích hoạt",
   "Thời gian khởi tạo bộ nhớ",
   "Chỉ là độ rộng xung clock",
   "Thời gian tắt mạch"
  ],
  "a": 0,
  "e": "Hold time là khoảng ổn định tối thiểu sau cạnh clock.",
  "ex": "",
  "d": [
   "Hold time là khoảng ổn định tối thiểu sau cạnh clock.",
   "Khởi tạo khác giữ sau cạnh",
   "Độ rộng xung đo thời gian mức cao hoặc thấp",
   "Không liên quan ngắt nguồn",
   "Đề đủ dữ kiện để chọn «Khoảng thời gian tối thiểu dữ liệu phải tiếp tục ổn định sau cạnh clock kích hoạt». Hold time là khoảng ổn định tối thiểu sau cạnh clock."
  ],
  "ref": "Chuong_6_Sequential_Circuits.docx · Câu 18",
  "lesson": "circuits-timing",
  "study": {
   "prerequisites": [
    "Hold time là khoảng dữ liệu phải tiếp tục ổn định sau cạnh lấy mẫu.",
    "Độ rộng mức cao là thời gian clock ở mức 1, khác yêu cầu giữ dữ liệu.",
    "Setup và hold ghép lại thành cửa sổ ổn định quanh cạnh."
   ],
   "steps": [
    "Đặt cạnh lấy mẫu ở 20 ns và yêu cầu hold bằng 2 ns.",
    "Tiến từ cạnh tới 20+2=22 ns: dữ liệu phải giữ nguyên trong đoạn sau cạnh này.",
    "Khoảng 20–22 ns áp dụng cho dữ liệu D, không phải thời gian clock cần ở mức 1.",
    "Chọn «Khoảng thời gian tối thiểu dữ liệu phải tiếp tục ổn định sau cạnh clock kích hoạt»."
   ],
   "check": "Nếu D đổi lúc 21 ns thì chỉ giữ sau cạnh được 1 ns, thiếu hold 2 ns; đổi lúc 23 ns thì giữ được 3 ns và đạt yêu cầu.",
   "pitfall": "Hold nằm sau cạnh; không đo ngược về trước như setup và không nhầm với việc tắt mạch."
  }
 },
 {
  "id": "b6-19",
  "c": 6,
  "p": 3,
  "t": "Phát biểu nào đúng về mạch tuần tự đồng bộ?",
  "o": [
   "Sự thay đổi trạng thái thường được điều phối bởi clock",
   "Chúng không bao giờ dùng flip-flop",
   "Chúng không thể lưu thông tin",
   "Đầu ra chỉ phụ thuộc đầu vào hiện tại"
  ],
  "a": 0,
  "e": "Mạch tuần tự đồng bộ cập nhật trạng thái theo các mốc clock; có thể dùng flip-flop.",
  "ex": "",
  "d": [
   "Mạch tuần tự đồng bộ cập nhật trạng thái theo các mốc clock; có thể dùng flip-flop.",
   "Flip-flop thường dùng để giữ trạng thái",
   "Mạch tuần tự có phần tử nhớ",
   "Bỏ qua trạng thái là mô hình tổ hợp",
   "Đề đủ dữ kiện để chọn «Sự thay đổi trạng thái thường được điều phối bởi clock». Mạch tuần tự đồng bộ cập nhật trạng thái theo các mốc clock; có thể dùng flip-flop."
  ],
  "ref": "Chuong_6_Sequential_Circuits.docx · Câu 19",
  "lesson": "circuits-timing",
  "study": {
   "prerequisites": [
    "Mạch tuần tự có trạng thái được giữ bằng phần tử nhớ.",
    "Đồng bộ nghĩa là việc cập nhật trạng thái được điều phối theo clock chung.",
    "Đầu ra tổ hợp có thể phản ứng giữa các cạnh dù trạng thái lưu chỉ cập nhật theo cạnh."
   ],
   "steps": [
    "Đề hỏi đặc điểm đúng của mạch tuần tự đồng bộ, nên tìm mốc điều khiển trạng thái.",
    "Một thanh ghi có cạnh nạp ở 10 ns rồi 20 ns giữ dữ liệu giữa hai mốc này.",
    "Nó dùng phần tử nhớ như flip-flop, nên các ý không bao giờ dùng flip-flop hoặc không thể lưu đều sai.",
    "Chọn «Sự thay đổi trạng thái thường được điều phối bởi clock»."
   ],
   "check": "Bộ đếm đồng bộ 00→01→10 theo các cạnh clock là một ví dụ đồng thời có nhớ và cập nhật theo clock, đáp ứng đúng phát biểu 1.",
   "pitfall": "Đề nói trạng thái, không khẳng định mọi dây đầu ra trong mạch chỉ có thể đổi đúng ở cạnh clock."
  }
 },
 {
  "id": "b6-20",
  "c": 6,
  "p": 3,
  "t": "Mạch nào sau đây KHÔNG phải là mạch tuần tự?",
  "o": [
   "Thanh ghi (register)",
   "Bộ đếm (counter)",
   "Flip-flop",
   "Multiplexer"
  ],
  "a": 3,
  "e": "MUX là mạch tổ hợp, không lưu trạng thái; register, counter và flip-flop là tuần tự.",
  "ex": "",
  "d": [
   "Thanh ghi giữ dữ liệu qua chu kỳ",
   "Bộ đếm nhớ giá trị cũ",
   "Flip-flop giữ một bit",
   "MUX là mạch tổ hợp, không lưu trạng thái; register, counter và flip-flop là tuần tự.",
   "Đề đủ dữ kiện để chọn «Multiplexer». MUX là mạch tổ hợp, không lưu trạng thái; register, counter và flip-flop là tuần tự."
  ],
  "ref": "Chuong_6_Sequential_Circuits.docx · Câu 20",
  "lesson": "circuits-combinational",
  "study": {
   "prerequisites": [
    "Thanh ghi giữ nhóm bit, bộ đếm giữ số đang đếm, flip-flop giữ một bit.",
    "MUX chỉ chọn một nguồn dữ liệu hiện tại theo mã chọn.",
    "Mạch tuần tự cần trạng thái nhớ, còn mạch tổ hợp không có trạng thái này."
   ],
   "steps": [
    "Từ KHÔNG yêu cầu tìm mạch không có khả năng lưu trạng thái.",
    "Thanh ghi giữ 1010, bộ đếm giữ số 3, flip-flop giữ Q=1 đều là ví dụ có nhớ.",
    "MUX 2:1 chọn S=0 thì Y=D0 hiện tại, không giữ D0 cũ khi dữ liệu đổi.",
    "Chọn «Multiplexer»."
   ],
   "check": "Giữ S=0 và đưa D0=0 sau hai lịch sử bất kỳ: MUX đều cho Y=0 khi ổn định, xác nhận không cần thông tin đã lưu.",
   "pitfall": "Đừng bỏ qua từ KHÔNG rồi chọn flip-flop, vì đó chính là phần tử tuần tự cơ bản."
  }
 },
 {
  "id": "intro1",
  "c": 0,
  "p": 2,
  "t": "Trước khi tính giá trị của 1010, cần biết gì?",
  "o": [
   "Cơ số đang dùng",
   "Màu màn hình",
   "Kích thước bàn phím",
   "Tên người nhập"
  ],
  "a": 0,
  "e": "Cơ số quyết định trọng số của từng vị trí.",
  "ex": "1010₂ là mười còn 1010₁₀ là một nghìn không trăm mười.",
  "d": [
   "Cơ số quyết định trọng số của từng vị trí.",
   "Màu chữ không đổi giá trị.",
   "Phím chỉ giúp nhập ký hiệu.",
   "Quy ước hệ đếm áp dụng cho mọi người.",
   "Đề đủ dữ kiện để chọn «Cơ số đang dùng». Cơ số quyết định trọng số của từng vị trí."
  ],
  "ref": "Bài tự soạn · src/extra.txt · intro1 · Tham khảo Nội dung ôn tập giữa kỳ_TCMT.docx · Phần tổng quan",
  "lesson": "numbers-foundation",
  "study": {
   "prerequisites": [
    "Cơ số quy định giá trị của từng hàng chữ số.",
    "Cùng một chuỗi ký hiệu có thể có giá trị khác nhau trong các hệ đếm."
   ],
   "steps": [
    "Chuỗi 1010 chưa ghi cơ số nên chưa xác định trọng số các hàng.",
    "Nếu dùng hệ 2, các hàng là 8, 4, 2, 1 và số bằng 8 + 2 = 10.",
    "Nếu dùng hệ 10, các hàng là 1000, 100, 10, 1 và số bằng 1000 + 10 = 1010.",
    "Hai kết quả khác nhau nên phải biết cơ số đang dùng."
   ],
   "check": "Màu màn hình, bàn phím hay tên người nhập không quyết định các trọng số của hệ đếm.",
   "pitfall": "Thấy toàn 0 và 1 rồi tự khẳng định đây là nhị phân; chuỗi ấy vẫn hợp lệ trong hệ 10."
  }
 },
 {
  "id": "org1",
  "c": 7,
  "p": 4,
  "t": "Định luật Moore mô tả xu hướng lịch sử nào?",
  "o": [
   "Số transistor tích hợp trên chip tăng gần gấp đôi sau khoảng hai năm",
   "Xung nhịp luôn gấp đôi mỗi năm",
   "RAM tự tăng sau mỗi tháng",
   "Tệp tự giảm một nửa"
  ],
  "a": 0,
  "e": "Đây là quan sát về mức tích hợp transistor qua các thế hệ.",
  "ex": "Từ một triệu lên khoảng hai triệu transistor trong một chu kỳ giả định.",
  "d": [
   "Đây là quan sát về mức tích hợp transistor qua các thế hệ.",
   "Tần số còn phụ thuộc nhiệt và điện.",
   "Máy đang dùng không tự gắn thêm RAM.",
   "Nén tệp cần thuật toán riêng.",
   "Đề đủ dữ kiện để chọn «Số transistor tích hợp trên chip tăng gần gấp đôi sau khoảng hai năm». Đây là quan sát về mức tích hợp transistor qua các thế hệ."
  ],
  "ref": "Bài tự soạn · src/extra.txt · org1 · Tham khảo Chapter 7 - Computer Organisation.pptx · Slide 12, 20",
  "lesson": "performance-architecture",
  "study": {
   "prerequisites": [
    "Transistor là linh kiện điện tử nhỏ dùng làm công tắc hoặc khuếch đại; trong mạch số nó góp phần tạo cổng logic và ô nhớ.",
    "Số transistor tích hợp là số linh kiện transistor nằm trên một chip.",
    "Định luật Moore là quan sát về xu hướng lịch sử tăng số transistor tích hợp gần gấp đôi trong khoảng hai năm, không phải cam kết cho từng chip."
   ],
   "steps": [
    "Xác định đại lượng Moore nói đến là số transistor trên chip qua các thế hệ.",
    "Nếu một thế hệ giả định có một triệu transistor thì mức gấp đôi là khoảng hai triệu ở thế hệ sau trong khoảng hai năm.",
    "Xung nhịp, RAM đang lắp và kích thước tệp không phải đại lượng được phát biểu ở đây. Chọn Số transistor tích hợp trên chip tăng gần gấp đôi sau khoảng hai năm."
   ],
   "check": "Một chip đang dùng không tự mọc thêm transistor sau hai năm; quan sát chỉ so mức tích hợp của các thế hệ chip mới.",
   "pitfall": "Biến xu hướng số transistor thành lời khẳng định xung nhịp hoặc hiệu năng luôn tăng gấp đôi theo đúng lịch."
  }
 },
 {
  "id": "org2",
  "c": 7,
  "p": 4,
  "t": "Đặc trưng của mô hình Von Neumann cổ điển?",
  "o": [
   "Lệnh và dữ liệu dùng chung bộ nhớ",
   "Chỉ lưu dữ liệu",
   "Lệnh và dữ liệu bắt buộc ở hai bộ nhớ tách biệt",
   "Mọi lệnh đều thực hiện cùng lúc"
  ],
  "a": 0,
  "e": "CPU đọc cả lệnh và dữ liệu trong không gian nhớ chung.",
  "ex": "Một quyển vở chứa cả công thức lẫn số cần tính.",
  "d": [
   "CPU đọc cả lệnh và dữ liệu trong không gian nhớ chung.",
   "Không có chỗ giữ chương trình.",
   "Đây là đặc trưng Harvard thuần.",
   "Lệnh có thể phụ thuộc kết quả trước.",
   "Đề đủ dữ kiện để chọn «Lệnh và dữ liệu dùng chung bộ nhớ». CPU đọc cả lệnh và dữ liệu trong không gian nhớ chung."
  ],
  "ref": "Bài tự soạn · src/extra.txt · org2 · Tham khảo Chapter 7 - Computer Organisation.pptx · Slide 12, 20",
  "lesson": "performance-architecture",
  "study": {
   "prerequisites": [
    "Lệnh là chỉ dẫn cho CPU làm gì; dữ liệu là các giá trị mà lệnh đọc hoặc xử lý.",
    "Von Neumann cổ điển dùng chung bộ nhớ cho lệnh và dữ liệu.",
    "Harvard thuần tách bộ nhớ và đường truy cập lệnh khỏi bộ nhớ và đường truy cập dữ liệu."
   ],
   "steps": [
    "Đề hỏi đặc trưng mô hình Von Neumann cổ điển, nên xét nơi chứa lệnh và dữ liệu.",
    "Cả lệnh lẫn dữ liệu đều nằm trong bộ nhớ chung của mô hình này.",
    "Hai bộ nhớ tách biệt là mô tả Harvard thuần; dùng chung bộ nhớ cũng không làm mọi lệnh chạy đồng thời. Chọn Lệnh và dữ liệu dùng chung bộ nhớ."
   ],
   "check": "CPU phải đọc được mã chương trình và các toán hạng từ hệ thống nhớ chung; nếu bắt buộc tách hai bộ nhớ thì đã chuyển sang đặc trưng Harvard.",
   "pitfall": "Thấy CPU hiện đại có cache lệnh và cache dữ liệu riêng rồi suy rằng định nghĩa mô hình Von Neumann cổ điển cũng bắt buộc tách hai bộ nhớ."
  }
 },
 {
  "id": "calc1",
  "c": 8,
  "p": 4,
  "t": "CPU 2,5 GHz có chu kỳ bao nhiêu?",
  "o": [
   "0,4 ns",
   "2,5 ns",
   "4 ns",
   "400 ns"
  ],
  "a": 0,
  "e": "T = 1/f. Lấy 1 chia số GHz để ra ns.",
  "ex": "Mỗi 1 ns có trung bình 2,5 nhịp.",
  "d": [
   "T = 1/f. Lấy 1 chia số GHz để ra ns.",
   "Đã chép tần số sang thời gian.",
   "4 ns là 250 MHz.",
   "400 ns là 2,5 MHz.",
   "Đề đủ dữ kiện để chọn «0,4 ns». T = 1/f. Lấy 1 chia số GHz để ra ns."
  ],
  "ref": "Bài tự soạn · src/extra.txt · calc1 · Tham khảo Chapter 8 - Computer Performance.pptx · Slide 6–16, 28",
  "lesson": "performance-clock",
  "study": {
   "prerequisites": [
    "Chu kỳ T là thời gian của một nhịp; tần số f là số nhịp mỗi giây, nên T = 1/f.",
    "1 GHz = 10^9 Hz và 1 ns = 10^-9 giây, vì vậy lấy 1 chia số GHz sẽ được chu kỳ tính bằng ns."
   ],
   "steps": [
    "Đổi 2,5 GHz = 2,5 × 10^9 chu kỳ/giây.",
    "Tính T = 1/(2,5 × 10^9) = 0,4 × 10^-9 giây.",
    "Đổi sang nano giây được 0,4 ns. Chọn 0,4 ns."
   ],
   "check": "Nhân 2,5 chu kỳ/ns × 0,4 ns/chu kỳ = 1, đúng quan hệ nghịch đảo giữa tần số và chu kỳ.",
   "pitfall": "Chép nguyên 2,5 GHz thành 2,5 ns thay vì lấy nghịch đảo."
  }
 },
 {
  "id": "calc2",
  "c": 8,
  "p": 4,
  "t": "Chương trình chạy 600 triệu lệnh, CPI 2 trên CPU 3 GHz. CPU time?",
  "o": [
   "0,4 s",
   "0,2 s",
   "1,2 s",
   "4 s"
  ],
  "a": 0,
  "e": "600 triệu × 2 / 3 tỷ = 0,4 giây.",
  "ex": "Tổng 1,2 tỷ nhịp bằng 40% số nhịp trong một giây.",
  "d": [
   "600 triệu × 2 / 3 tỷ = 0,4 giây.",
   "Đã bỏ CPI.",
   "1,2 là tỷ nhịp chưa chia tần số.",
   "Dịch sai dấu phẩy một hàng.",
   "Đề đủ dữ kiện để chọn «0,4 s». 600 triệu × 2 / 3 tỷ = 0,4 giây."
  ],
  "ref": "Bài tự soạn · src/extra.txt · calc2 · Tham khảo Chapter 8 - Computer Performance.pptx · Slide 6–16, 28",
  "lesson": "performance-cpu-time",
  "study": {
   "prerequisites": [
    "CPI = 2 nghĩa là trung bình mỗi lệnh cần 2 chu kỳ CPU.",
    "Thời gian CPU bằng tổng chu kỳ chia tần số, với tần số đo bằng chu kỳ/giây.",
    "Một triệu là 10^6 và một GHz là 10^9 chu kỳ/giây."
   ],
   "steps": [
    "Số lệnh N = 600 × 10^6; CPI = 2; f = 3 × 10^9 Hz.",
    "Tổng chu kỳ C = 600 × 10^6 × 2 = 1,2 × 10^9 chu kỳ.",
    "Thời gian t = C/f = (1,2 × 10^9)/(3 × 10^9) = 0,4 giây. Chọn 0,4 s."
   ],
   "check": "Trong 0,4 giây, CPU 3 GHz có 0,4 × 3 tỷ = 1,2 tỷ chu kỳ; chia 2 chu kỳ/lệnh được 600 triệu lệnh.",
   "pitfall": "Lấy 600 triệu chia 3 tỷ được 0,2 giây nhưng bỏ mất CPI = 2."
  }
 },
 {
  "id": "calc3",
  "c": 8,
  "p": 4,
  "t": "80% số lệnh mất 1 nhịp, 20% còn lại mất 4 nhịp. CPI trung bình?",
  "o": [
   "1,6",
   "2,5",
   "5",
   "0,8"
  ],
  "a": 0,
  "e": "CPI là trung bình theo số lần xuất hiện, 0,8×1 + 0,2×4.",
  "ex": "100 lệnh dùng 80+80=160 nhịp.",
  "d": [
   "CPI là trung bình theo số lần xuất hiện, 0,8×1 + 0,2×4.",
   "Chia đều hai nhóm dù tỷ lệ khác.",
   "Cộng cả hai chi phí như mỗi lệnh làm cả hai.",
   "Thiếu đóng góp một nhóm.",
   "Đề đủ dữ kiện để chọn «1,6». CPI là trung bình theo số lần xuất hiện, 0,8×1 + 0,2×4."
  ],
  "ref": "Bài tự soạn · src/extra.txt · calc3 · Tham khảo Chapter 8 - Computer Performance.pptx · Slide 6–16, 28",
  "lesson": "performance-cpu-time",
  "study": {
   "prerequisites": [
    "CPI trung bình bằng tổng chu kỳ của tất cả lệnh chia tổng số lệnh thực thi.",
    "Tỷ lệ số lệnh cho biết mỗi nhóm chiếm bao nhiêu phần trong tổng số lệnh, nên được dùng làm trọng số cho CPI nhóm."
   ],
   "steps": [
    "Lấy nhóm đại diện 100 lệnh: 80 lệnh loại 1 nhịp và 20 lệnh loại 4 nhịp.",
    "Nhóm đầu dùng 80 × 1 = 80 nhịp; nhóm sau dùng 20 × 4 = 80 nhịp.",
    "Cả nhóm dùng 160 nhịp, nên CPI = 160/100 = 1,6. Chọn 1,6."
   ],
   "check": "Tính trực tiếp theo tỷ lệ: 0,8 × 1 + 0,2 × 4 = 0,8 + 0,8 = 1,6 nhịp/lệnh.",
   "pitfall": "Lấy (1 + 4)/2 = 2,5 vì tưởng hai nhóm có số lệnh bằng nhau."
  }
 },
 {
  "id": "calc4",
  "c": 8,
  "p": 4,
  "t": "80% thời gian cũ được tăng tốc 4 lần. Theo Amdahl, toàn chương trình nhanh hơn bao nhiêu?",
  "o": [
   "2,5 lần",
   "4 lần",
   "3,2 lần",
   "5 lần"
  ],
  "a": 0,
  "e": "Tỷ lệ thời gian mới là 0,2 + 0,8/4 = 0,4. Nghịch đảo được 2,5.",
  "ex": "100 giây còn 20 giây cố định và 20 giây đã cải thiện.",
  "d": [
   "Tỷ lệ thời gian mới là 0,2 + 0,8/4 = 0,4. Nghịch đảo được 2,5.",
   "20% tuần tự không nhanh lên.",
   "Nhân tỷ lệ với hệ số là sai chiều thời gian.",
   "5 là giới hạn khi phần cải thiện nhanh vô hạn.",
   "Đề đủ dữ kiện để chọn «2,5 lần». Tỷ lệ thời gian mới là 0,2 + 0,8/4 = 0,4. Nghịch đảo được 2,5."
  ],
  "ref": "Bài tự soạn · src/extra.txt · calc4 · Tham khảo Chapter 8 - Computer Performance.pptx · Slide 6–16, 28",
  "lesson": "performance-speedup",
  "study": {
   "prerequisites": [
    "Hệ số tăng tốc bằng thời gian cũ chia thời gian mới khi thực hiện cùng công việc.",
    "Phần thời gian được cải thiện phải lấy theo thời gian chạy cũ; tăng tốc một phần 4 lần nghĩa là thời gian phần đó chia cho 4.",
    "Định luật Amdahl cộng thời gian phần không đổi với thời gian phần đã tăng tốc để tính thời gian mới toàn chương trình."
   ],
   "steps": [
    "Chọn thời gian cũ là 100 giây để biểu diễn tỷ lệ: phần được cải thiện mất 80 giây, phần giữ nguyên mất 20 giây.",
    "Phần 80 giây được tăng tốc 4 lần nên còn 80/4 = 20 giây.",
    "Thời gian mới = 20 + 20 = 40 giây.",
    "Tăng tốc toàn chương trình = 100/40 = 2,5 lần. Chọn 2,5 lần."
   ],
   "check": "Phần 20 giây không đổi đặt giới hạn tăng tốc dưới 100/20 = 5 lần; kết quả 2,5 cũng nhỏ hơn hệ số 4 lần của phần được cải thiện.",
   "pitfall": "Tính 0,8 × 4 = 3,2 rồi coi là tăng tốc toàn bộ, thay vì chia thời gian của phần 80% cho 4."
  }
 },
 {
  "id": "calc5",
  "c": 8,
  "p": 4,
  "t": "Chạy 6 giây tính toán và 4 giây đợi ổ đĩa, không chồng lấp. Thời gian thực trôi qua?",
  "o": [
   "10 s",
   "6 s",
   "4 s",
   "2 s"
  ],
  "a": 0,
  "e": "Wall time tính cả thời gian chờ.",
  "ex": "Bấm đồng hồ từ lúc mở đến lúc xong là 10 giây.",
  "d": [
   "Wall time tính cả thời gian chờ.",
   "Chỉ tính CPU.",
   "Chỉ tính chờ.",
   "Hai khoảng nối tiếp phải cộng.",
   "Đề đủ dữ kiện để chọn «10 s». Wall time tính cả thời gian chờ."
  ],
  "ref": "Bài tự soạn · src/extra.txt · calc5 · Tham khảo Chapter 8 - Computer Performance.pptx · Slide 6–16, 28",
  "lesson": "performance-measures",
  "study": {
   "prerequisites": [
    "Thời gian thực trôi qua là khoảng từ lúc bắt đầu tới lúc kết thúc, gồm cả xử lý và chờ.",
    "Không chồng lấp nghĩa là các khoảng xảy ra nối tiếp, nên tổng thời gian bằng tổng độ dài các khoảng."
   ],
   "steps": [
    "Tách hai khoảng đã cho: 6 giây tính toán và 4 giây đợi ổ đĩa.",
    "Vì không chồng lấp, khoảng chờ không nằm bên trong 6 giây tính toán.",
    "Thời gian thực = 6 + 4 = 10 giây. Chọn 10 s."
   ],
   "check": "Trên trục thời gian, tính từ giây 0 đến giây 6 rồi chờ từ giây 6 đến giây 10; đồng hồ dừng ở giây 10.",
   "pitfall": "Chỉ lấy 6 giây CPU hoặc lấy giá trị lớn nhất dù đề nói hai khoảng không chồng lấp."
  }
 },
 {
  "id": "fmt1",
  "c": 9,
  "p": 4,
  "t": "Lệnh I-type MIPS32 dành bao nhiêu bit cho immediate?",
  "o": [
   "16",
   "6",
   "5",
   "26"
  ],
  "a": 0,
  "e": "Còn 32−6−5−5=16 bit sau opcode, rs và rt.",
  "ex": "addi dùng hằng có dấu từ −32768 đến 32767.",
  "d": [
   "Còn 32−6−5−5=16 bit sau opcode, rs và rt.",
   "6 là opcode.",
   "5 là một chỉ số thanh ghi.",
   "26 là trường đích J.",
   "Đề đủ dữ kiện để chọn «16». Còn 32−6−5−5=16 bit sau opcode, rs và rt."
  ],
  "ref": "Bài tự soạn · src/extra.txt · fmt1 · Tham khảo Chapter 9.3 - MIPS III - Format & Encoding.pptx · Slide 9–36",
  "lesson": "mips-formats",
  "study": {
   "prerequisites": [
    "Một lệnh MIPS32 dài 32 bit.",
    "I-type dành 6 bit cho opcode, 5 bit cho rs và 5 bit cho rt; phần còn lại là immediate."
   ],
   "steps": [
    "Cộng độ rộng các trường cố định: 6+5+5=16 bit.",
    "Trừ khỏi độ dài lệnh: 32−16=16 bit.",
    "Immediate của I-type rộng 16 bit."
   ],
   "check": "Ghép lại 6+5+5+16=32, vừa một lệnh; 26 bit là trường đích J chứ không khớp I.",
   "pitfall": "Không dùng 5 bit số hiệu thanh ghi làm độ rộng hằng immediate."
  }
 },
 {
  "id": "fmt2",
  "c": 9,
  "p": 4,
  "t": "beq tại PC=100 được lấy nhánh với immediate=3. Địa chỉ đích theo byte?",
  "o": [
   "116",
   "112",
   "107",
   "104"
  ],
  "a": 0,
  "e": "PC + 4 + (3 × 4) = 116. Offset đếm theo lệnh.",
  "ex": "Lấy mốc 104 rồi tiến ba ô 4 byte.",
  "d": [
   "PC + 4 + (3 × 4) = 116. Offset đếm theo lệnh.",
   "Quên cộng 4 vào PC.",
   "Đã coi offset là byte.",
   "Đây là đường tuần tự.",
   "Đề đủ dữ kiện để chọn «116». PC + 4 + (3 × 4) = 116. Offset đếm theo lệnh."
  ],
  "ref": "Bài tự soạn · src/extra.txt · fmt2 · Tham khảo Chapter 9.3 - MIPS III - Format & Encoding.pptx · Slide 9–36",
  "lesson": "mips-formats",
  "study": {
   "prerequisites": [
    "Nhánh MIPS lấy PC+4 làm địa chỉ mốc.",
    "Immediate nhánh có dấu tính theo word; đổi sang byte bằng nhân 4."
   ],
   "steps": [
    "PC=100 nên mốc sau lệnh nhánh là 100+4=104.",
    "Immediate=3 tương ứng 3×4=12 byte tiến lên.",
    "Đích=104+12=116 vì nhánh được lấy.",
    "Kết quả là địa chỉ byte 116."
   ],
   "check": "Tính ngược (116−(100+4))/4=3, khôi phục đúng immediate ban đầu.",
   "pitfall": "112 do cộng 12 vào chính PC; 107 do coi immediate là byte."
  }
 },
 {
  "id": "fmt3",
  "c": 9,
  "p": 4,
  "t": "beq tại PC=100 không lấy nhánh. Bỏ qua delay slot, lệnh kế tiếp ở byte nào?",
  "o": [
   "104",
   "100",
   "108",
   "101"
  ],
  "a": 0,
  "e": "MIPS32 cơ bản có lệnh dài bốn byte.",
  "ex": "Các lệnh nằm ở 100, 104, 108.",
  "d": [
   "MIPS32 cơ bản có lệnh dài bốn byte.",
   "Lặp lại chính lệnh cũ.",
   "Nhảy qua một lệnh.",
   "Tăng một byte sẽ lệch hàng.",
   "Đề đủ dữ kiện để chọn «104». MIPS32 cơ bản có lệnh dài bốn byte."
  ],
  "ref": "Bài tự soạn · src/extra.txt · fmt3 · Tham khảo Chapter 9.3 - MIPS III - Format & Encoding.pptx · Slide 9–36",
  "lesson": "mips-formats",
  "study": {
   "prerequisites": [
    "Lệnh MIPS32 trong mô hình cơ bản dài 4 byte.",
    "Nhánh không lấy đi theo đường tuần tự; đề đã bỏ qua delay slot."
   ],
   "steps": [
    "Lệnh nhánh hiện tại bắt đầu ở byte 100.",
    "Không lấy nhánh nên không dùng offset đích.",
    "Tăng đúng chiều dài một lệnh: 100+4=104."
   ],
   "check": "Lệnh tại 100 chiếm các byte 100–103; byte đầu của lệnh kế tiếp là 104.",
   "pitfall": "108 bỏ qua một lệnh; 101 chỉ tăng một byte và không đúng căn hàng lệnh."
  }
 },
 {
  "id": "fmt4",
  "c": 9,
  "p": 4,
  "t": "Đích J-type được tạo thế nào trong MIPS32 cổ điển?",
  "o": [
   "4 bit cao PC+4, trường 26 bit, rồi 00",
   "Chỉ dùng 26 bit nguyên",
   "Cộng thẳng trường 26 bit vào PC",
   "Mở rộng dấu 16 bit"
  ],
  "a": 0,
  "e": "Ghép 4+26+2=32 bit. Hai bit thấp bằng 0 để căn hàng word.",
  "ex": "Trong cùng vùng 256 MiB, chỉ số đích 3 cho phần thấp 12 byte.",
  "d": [
   "Ghép 4+26+2=32 bit. Hai bit thấp bằng 0 để căn hàng word.",
   "Thiếu sáu bit.",
   "Đây không phải nhánh tương đối.",
   "Immediate 16 bit thuộc I-type.",
   "Đề đủ dữ kiện để chọn «4 bit cao PC+4, trường 26 bit, rồi 00». Ghép 4+26+2=32 bit. Hai bit thấp bằng 0 để căn hàng word."
  ],
  "ref": "Bài tự soạn · src/extra.txt · fmt4 · Tham khảo Chapter 9.3 - MIPS III - Format & Encoding.pptx · Slide 9–36",
  "lesson": "mips-formats",
  "study": {
   "prerequisites": [
    "J-type chứa chỉ số đích 26 bit bên cạnh opcode 6 bit.",
    "Địa chỉ lệnh căn hàng 4 byte có hai bit thấp bằng 00; đích j lấy 4 bit cao từ PC+4."
   ],
   "steps": [
    "Trường đích cung cấp 26 bit giữa của địa chỉ.",
    "Thêm hai bit 00 ở cuối tương đương dịch trái chỉ số 2 bit.",
    "Ghép bốn bit cao của PC+4 ở đầu để đủ 4+26+2=32 bit.",
    "Thứ tự ghép là 4 bit cao PC+4, trường 26 bit, rồi 00."
   ],
   "check": "Nếu PC+4=0x10000004 và index=3, đích=0x10000000 OR 12=0x1000000C: giữ vùng cao, phần thấp chia hết cho 4.",
   "pitfall": "j ghép bit, không cộng trường 26 bit như một offset nhánh tương đối."
  }
 },
 {
  "id": "fmt5",
  "c": 9,
  "p": 4,
  "t": "Offset nhánh có dấu 16 bit cho phép dịch bao nhiêu byte so với PC+4?",
  "o": [
   "−131072 đến +131068, bước 4",
   "−32768 đến +32767, bước 1",
   "0 đến 65535",
   "Luôn tới mọi địa chỉ 32 bit"
  ],
  "a": 0,
  "e": "Miền bù hai 16 bit nhân 4 vì nhánh đếm theo word.",
  "ex": "Offset −1 trỏ lại chính lệnh nhánh.",
  "d": [
   "Miền bù hai 16 bit nhân 4 vì nhánh đếm theo word.",
   "Đây là số word trước khi đổi đơn vị.",
   "Nhánh có thể lùi.",
   "Trường hữu hạn chỉ bao phủ vùng gần.",
   "Đề đủ dữ kiện để chọn «−131072 đến +131068, bước 4». Miền bù hai 16 bit nhân 4 vì nhánh đếm theo word."
  ],
  "ref": "Bài tự soạn · src/extra.txt · fmt5 · Tham khảo Chapter 9.3 - MIPS III - Format & Encoding.pptx · Slide 9–36",
  "lesson": "mips-formats",
  "study": {
   "prerequisites": [
    "Số có dấu bù hai 16 bit nằm từ −2^15 đến 2^15−1.",
    "Độ lệch nhánh theo byte bằng immediate có dấu nhân 4 và được đo từ PC+4."
   ],
   "steps": [
    "Miền immediate là −32768 đến +32767.",
    "Đổi đầu dưới sang byte: −32768×4=−131072.",
    "Đổi đầu trên sang byte: 32767×4=131068.",
    "Kết quả là −131072 đến +131068 byte, bước 4 vì hai immediate liên tiếp cách 1 word."
   ],
   "check": "Số độ lệch là (131068−(−131072))/4+1=65536=2^16, khớp toàn bộ mã immediate.",
   "pitfall": "Đầu trên nhỏ hơn độ lớn đầu dưới 4 byte vì miền có dấu có một mã dành cho 0."
  }
 },
 {
  "id": "ctl1",
  "c": 11,
  "p": 4,
  "t": "Theo bảng slide 28, ALUControl 0110 chọn thao tác nào?",
  "o": [
   "Trừ",
   "Cộng",
   "AND",
   "OR"
  ],
  "a": 0,
  "e": "Bảng mã dùng 4 bit, 0110 là subtract.",
  "ex": "beq có thể dùng phép trừ để kiểm tra Zero.",
  "d": [
   "Bảng mã dùng 4 bit, 0110 là subtract.",
   "Cộng là 0010.",
   "AND là 0000.",
   "OR là 0001.",
   "Đề đủ dữ kiện để chọn «Trừ». Bảng mã dùng 4 bit, 0110 là subtract."
  ],
  "ref": "Bài tự soạn · src/extra.txt · ctl1 · Tham khảo Chapter 11.2 - Processor Control.pptx · Slide 12–16, 28",
  "lesson": "pipeline-control-design",
  "study": {
   "prerequisites": [
    "ALUControl là mã bit điều khiển thao tác cụ thể của ALU.",
    "Một bảng mã là quy ước ghép từng mẫu bit với một chức năng; mẫu bit không tự mang ý nghĩa phép toán nếu chưa biết quy ước."
   ],
   "steps": [
    "Dùng bảng mã 4 bit đang được câu hỏi viện dẫn: AND=0000, OR=0001, cộng=0010, trừ=0110.",
    "Đối chiếu chuỗi 0110 với từng mục: nó khớp mã trừ.",
    "Chọn Trừ; không đổi 0110 sang số thập phân để suy ra tên phép."
   ],
   "check": "Với nguồn 7 và 7, mã trừ 0110 cho kết quả 0 và bật Zero, phù hợp cách beq so sánh bằng nhau trong sơ đồ này.",
   "pitfall": "Mã 0110 không phải chuẩn bắt buộc của mọi ALU; chỉ sử dụng bảng quy ước được đề chỉ định."
  }
 },
 {
  "id": "ctl2",
  "c": 11,
  "p": 4,
  "t": "RegDst = 1 trong sơ đồ MIPS đơn chu kỳ chuẩn chọn đích nào cho add?",
  "o": [
   "rd",
   "rt",
   "rs",
   "PC"
  ],
  "a": 0,
  "e": "MUX đích chọn rd của R-type thay cho rt.",
  "ex": "add $t0, $t1, $t2 ghi rd=$t0.",
  "d": [
   "MUX đích chọn rd của R-type thay cho rt.",
   "rt là nguồn thứ hai của add.",
   "rs là nguồn đầu.",
   "PC chỉ vị trí lệnh.",
   "Đề đủ dữ kiện để chọn «rd». MUX đích chọn rd của R-type thay cho rt."
  ],
  "ref": "Bài tự soạn · src/extra.txt · ctl2 · Tham khảo Chapter 11.2 - Processor Control.pptx · Slide 12–16, 28",
  "lesson": "pipeline-control-signals",
  "study": {
   "prerequisites": [
    "Lệnh R add rd,rs,rt đọc rs và rt, rồi ghi rd.",
    "RegDst chọn trường số hiệu đích: ngõ 0 là rt và ngõ 1 là rd trong sơ đồ MIPS cơ bản đang xét."
   ],
   "steps": [
    "Phân tích add $t0,$t1,$t2: rd=$t0, rs=$t1 và rt=$t2.",
    "RegDst=1 chọn trường rd làm số hiệu thanh ghi được ghi.",
    "Vì vậy chọn rd; phép tính sẽ ghi $t0 khi RegWrite bật."
   ],
   "check": "Nếu chọn rt thay rd, lệnh sẽ ghi đè nguồn $t2 thay vì đích $t0, trái nghĩa add đã cho.",
   "pitfall": "RegDst chọn số hiệu thanh ghi đích, không chọn giá trị tổng đi vào thanh ghi đó; MemToReg chọn nguồn giá trị ghi trả."
  }
 },
 {
  "id": "hazard1",
  "c": 12,
  "p": 4,
  "t": "Sau add ghi $t0, lệnh kế đọc ngay $t0 trước khi kết quả sẵn sàng. Nguy cơ nào?",
  "o": [
   "RAW, đọc sau ghi",
   "Chỉ xung đột cấu trúc",
   "Chỉ nhánh sai",
   "Cache miss bắt buộc"
  ],
  "a": 0,
  "e": "Lệnh sau cần giá trị mới do lệnh trước đang tạo.",
  "ex": "Nếu đọc số dư cũ, hóa đơn sau tính sai.",
  "d": [
   "Lệnh sau cần giá trị mới do lệnh trước đang tạo.",
   "Cấu trúc cần hai yêu cầu cùng tài nguyên.",
   "Đoạn này không có lệnh nhánh.",
   "Hai lệnh có thể chỉ dùng thanh ghi.",
   "Đề đủ dữ kiện để chọn «RAW, đọc sau ghi». Lệnh sau cần giá trị mới do lệnh trước đang tạo."
  ],
  "ref": "Bài tự soạn · src/extra.txt · hazard1 · Tham khảo Chapter 12 - Pipelining.pptx · Slide 48–76",
  "lesson": "pipeline-hazards",
  "study": {
   "prerequisites": [
    "Phụ thuộc dữ liệu xảy ra khi lệnh sau cần kết quả do lệnh trước tạo ra.",
    "RAW, đọc sau ghi, là nguy cơ lệnh sau đọc trước khi giá trị mới của lệnh trước sẵn sàng."
   ],
   "steps": [
    "Add đầu là bên tạo giá trị mới và có đích $t0.",
    "Lệnh kế có nguồn $t0, nên phải dùng kết quả mới của add, không dùng nội dung cũ.",
    "Đề nói kết quả chưa sẵn sàng khi đọc, đúng nguy cơ RAW; chọn RAW, đọc sau ghi."
   ],
   "check": "Thay nguồn của lệnh kế thành một thanh ghi độc lập như $t3 sẽ bỏ liên hệ với đích $t0, trong khi tài nguyên dùng vẫn có thể giữ nguyên; dấu hiệu ở đây là dữ liệu.",
   "pitfall": "RAW gọi theo thứ tự chương trình ghi rồi đọc; nguy cơ xảy ra vì pipeline làm thao tác đọc vật lý tới quá sớm."
  }
 },
 {
  "id": "hazard2",
  "c": 12,
  "p": 4,
  "t": "Forwarding trong pipeline làm gì?",
  "o": [
   "Chuyển kết quả thẳng tới nơi đang cần",
   "Tăng số thanh ghi kiến trúc",
   "Xóa lệnh sinh kết quả",
   "Bảo đảm hết mọi stall"
  ],
  "a": 0,
  "e": "Dùng đường tắt trước lúc ghi trả thông thường.",
  "ex": "Đưa tổng vừa tính cho phép trừ kế tiếp.",
  "d": [
   "Dùng đường tắt trước lúc ghi trả thông thường.",
   "Số thanh ghi thấy được vẫn như cũ.",
   "Xóa phép tính sẽ mất dữ liệu.",
   "Load-use vẫn có thể cần chờ.",
   "Đề đủ dữ kiện để chọn «Chuyển kết quả thẳng tới nơi đang cần». Dùng đường tắt trước lúc ghi trả thông thường."
  ],
  "ref": "Bài tự soạn · src/extra.txt · hazard2 · Tham khảo Chapter 12 - Pipelining.pptx · Slide 48–76",
  "lesson": "pipeline-hazards",
  "study": {
   "prerequisites": [
    "Ghi trả thông thường giữ kết quả vào Register File ở WB.",
    "Forwarding là đường đưa kết quả đã có từ tầng phía sau tới đầu vào nơi cần dùng, trước lần đọc lại thông thường từ thanh ghi."
   ],
   "steps": [
    "Add tạo tổng ở cuối EX nhưng còn chưa tới WB để ghi Register File.",
    "Nếu lệnh kế cần tổng ở EX, đường forwarding có thể lấy tổng từ EX/MEM đưa thẳng tới MUX đầu vào ALU.",
    "Chọn Chuyển kết quả thẳng tới nơi đang cần."
   ],
   "check": "Với lw, dữ liệu chỉ ra cuối MEM; lệnh dùng ngay vẫn phải chờ nếu cần ở EX cùng nhịp đó. Vì vậy forwarding không bảo đảm hết mọi stall.",
   "pitfall": "Đường tắt chỉ chuyển được kết quả đã tồn tại; nó không tạo được dữ liệu tương lai hoặc tăng số thanh ghi kiến trúc."
  }
 },
 {
  "id": "map1",
  "c": 13,
  "p": 4,
  "t": "Cache ánh xạ trực tiếp có 8 dòng đánh số từ 0. Block 19 vào dòng nào?",
  "o": [
   "3",
   "2",
   "7",
   "19"
  ],
  "a": 0,
  "e": "Chỉ số dòng = số block mod 8 = 3.",
  "ex": "Block 3, 11 và 19 cùng tranh dòng 3.",
  "d": [
   "Chỉ số dòng = số block mod 8 = 3.",
   "2 là thương nguyên.",
   "7 là dòng cuối.",
   "Không có dòng số 19.",
   "Đề đủ dữ kiện để chọn «3». Chỉ số dòng = số block mod 8 = 3."
  ],
  "ref": "Bài tự soạn · src/extra.txt · map1 · Tham khảo Chapter 13.1 - Cache Part I.pptx · Slide 24–32 và Chapter 13.2 - Cache Part II.pptx · Slide 8–32",
  "lesson": "memory-cache-mapping",
  "study": {
   "prerequisites": [
    "Ánh xạ trực tiếp buộc mỗi block vào một dòng xác định.",
    "Phép mod lấy số dư chia nguyên; 8 dòng đánh số 0 đến 7."
   ],
   "steps": [
    "Áp dụng dòng=số block mod số dòng=19 mod 8.",
    "Chia 19=2×8+3 nên số dư là 3.",
    "Đặt block 19 vào dòng 3; chọn 3."
   ],
   "check": "Các block 3, 11, 19 cách nhau 8 đều cho số dư 3; và 0≤3<8 nên chỉ số hợp lệ.",
   "pitfall": "Thương 2 là phần tag của số block trong cấu hình này, không phải chỉ số dòng."
  }
 },
 {
  "id": "map2",
  "c": 13,
  "p": 4,
  "t": "Cache dữ liệu 4 KiB, block 16 byte, 2-way. Có mấy tập?",
  "o": [
   "128",
   "256",
   "64",
   "2048"
  ],
  "a": 0,
  "e": "4096/16 = 256 dòng, mỗi tập hai dòng nên có 128 tập.",
  "ex": "Hãy chia 256 cuốn sách vào kệ hai chỗ.",
  "d": [
   "4096/16 = 256 dòng, mỗi tập hai dòng nên có 128 tập.",
   "Đây là số dòng.",
   "Đã chia cho 2 hai lần.",
   "Chưa chia cho kích thước block.",
   "Đề đủ dữ kiện để chọn «128». 4096/16 = 256 dòng, mỗi tập hai dòng nên có 128 tập."
  ],
  "ref": "Bài tự soạn · src/extra.txt · map2 · Tham khảo Chapter 13.1 - Cache Part I.pptx · Slide 24–32 và Chapter 13.2 - Cache Part II.pptx · Slide 8–32",
  "lesson": "memory-cache-mapping",
  "study": {
   "prerequisites": [
    "1 KiB bằng 1024 byte; dung lượng cache dữ liệu không tính tag và bit điều khiển.",
    "Một dòng giữ một block; 2-way nghĩa là mỗi tập có hai dòng."
   ],
   "steps": [
    "Đổi 4 KiB=4×1024=4096 byte dữ liệu.",
    "Chia cho block 16 byte được 4096/16=256 dòng.",
    "Mỗi tập có 2 dòng nên số tập=256/2=128; chọn 128."
   ],
   "check": "Nhân ngược 128 tập×2 dòng/tập×16 byte/dòng=4096 byte, đúng 4 KiB.",
   "pitfall": "256 là số dòng; muốn ra số tập còn phải chia cho số way là 2."
  }
 },
 {
  "id": "map3",
  "c": 13,
  "p": 4,
  "t": "Địa chỉ byte 32 bit, cache trực tiếp 64 dòng, mỗi block 16 byte. Tag rộng bao nhiêu?",
  "o": [
   "22 bit",
   "6 bit",
   "4 bit",
   "26 bit"
  ],
  "a": 0,
  "e": "Offset cần 4 bit, index cần 6, tag còn 32−4−6=22.",
  "ex": "Tách địa chỉ thành nhãn, số ngăn và vị trí trong ngăn.",
  "d": [
   "Offset cần 4 bit, index cần 6, tag còn 32−4−6=22.",
   "6 là index.",
   "4 là offset.",
   "Chưa bỏ offset.",
   "Đề đủ dữ kiện để chọn «22 bit». Offset cần 4 bit, index cần 6, tag còn 32−4−6=22."
  ],
  "ref": "Bài tự soạn · src/extra.txt · map3 · Tham khảo Chapter 13.1 - Cache Part I.pptx · Slide 24–32 và Chapter 13.2 - Cache Part II.pptx · Slide 8–32",
  "lesson": "memory-cache-mapping",
  "study": {
   "prerequisites": [
    "Địa chỉ byte phân biệt từng byte; offset chọn byte trong block.",
    "Index chọn dòng hoặc tập; tag nhận ra block nào đang ở vị trí đó.",
    "k bit chọn được 2^k vị trí, nên 16 vị trí cần 4 bit và 64 vị trí cần 6 bit."
   ],
   "steps": [
    "Block 16 byte=2^4 byte nên offset rộng 4 bit.",
    "Cache trực tiếp 64 dòng=2^6 dòng nên index rộng 6 bit.",
    "Địa chỉ có 32 bit, vì thế tag=32−6−4=22 bit.",
    "Chọn 22 bit, không phải 6 bit index hay 4 bit offset."
   ],
   "check": "Nhân số khả năng của ba trường: 2^22×64×16=2^32, phủ đủ không gian địa chỉ 32 bit.",
   "pitfall": "Chỉ trừ index sẽ ra 26 bit và còn tính nhầm cả offset vào tag."
  }
 },
 {
  "id": "map4",
  "c": 13,
  "p": 4,
  "t": "Trong cache fully associative, một block mới có thể đặt ở đâu?",
  "o": [
   "Bất kỳ dòng nào",
   "Chỉ dòng 0",
   "Chỉ dòng block mod số dòng",
   "Chỉ cùng vị trí với block trước"
  ],
  "a": 0,
  "e": "Không có chỉ số tập bắt buộc ngoài tập duy nhất.",
  "ex": "Giống bãi xe cho chọn mọi ô còn trống.",
  "d": [
   "Không có chỉ số tập bắt buộc ngoài tập duy nhất.",
   "Dồn một ô làm phí chỗ.",
   "Đây là ánh xạ trực tiếp.",
   "Có thể chọn dòng trống hoặc thay dòng khác.",
   "Đề đủ dữ kiện để chọn «Bất kỳ dòng nào». Không có chỉ số tập bắt buộc ngoài tập duy nhất."
  ],
  "ref": "Bài tự soạn · src/extra.txt · map4 · Tham khảo Chapter 13.1 - Cache Part I.pptx · Slide 24–32 và Chapter 13.2 - Cache Part II.pptx · Slide 8–32",
  "lesson": "memory-cache-mapping",
  "study": {
   "prerequisites": [
    "Associative nghĩa là cho phép nhiều vị trí chứa đối với một block.",
    "Fully associative coi cả cache là một tập, nên không buộc block vào một dòng theo phép mod."
   ],
   "steps": [
    "Cache chỉ có một tập chứa toàn bộ các dòng.",
    "Block mới có thể dùng bất kỳ dòng trống nào; nếu đầy thì chính sách thay thế chọn một dòng để lấy chỗ.",
    "Vì quy tắc ánh xạ không hạn chế dòng cụ thể, chọn bất kỳ dòng nào."
   ],
   "check": "Với bốn dòng, hai block 0 và 4 có thể nằm ở hai dòng khác nhau, trong khi cache trực tiếp bốn dòng buộc cả hai vào dòng 0.",
   "pitfall": "Bất kỳ dòng nào mô tả khả năng đặt block; khi cache đầy vẫn phải tuân theo chính sách chọn nạn nhân."
  }
 },
 {
  "id": "vm1",
  "c": 14,
  "p": 4,
  "t": "Ba khung trang rỗng, lần lượt đọc A, B, C, A, D. LRU loại trang nào?",
  "o": [
   "B",
   "A",
   "C",
   "D"
  ],
  "a": 0,
  "e": "Loại trang lâu nhất chưa dùng. A vừa được chạm lại nên B cũ nhất.",
  "ex": "Nhìn từ cuối về trước D, thứ tự vừa dùng là A, C, B.",
  "d": [
   "Loại trang lâu nhất chưa dùng. A vừa được chạm lại nên B cũ nhất.",
   "A vừa dùng lại.",
   "C được dùng sau B.",
   "D là trang cần nạp.",
   "Đề đủ dữ kiện để chọn «B». Loại trang lâu nhất chưa dùng. A vừa được chạm lại nên B cũ nhất."
  ],
  "ref": "Bài tự soạn · src/extra.txt · vm1",
  "lesson": "memory-page-replacement",
  "study": {
   "prerequisites": [
    "Ba khung rỗng chứa tối đa ba trang cùng lúc; trang chưa có làm phát sinh yêu cầu nạp.",
    "LRU loại trang có lần sử dụng gần nhất xa nhất trong quá khứ; một lần đọc trúng cũng làm mới thứ tự dùng."
   ],
   "steps": [
    "Đọc A, B, C lần lượt lấp ba khung; thứ tự từ lâu dùng nhất tới mới dùng nhất là A,B,C.",
    "Đọc lại A là hit, đổi thứ tự gần đây thành B,C,A.",
    "Đọc D là miss khi cả ba khung đã đầy.",
    "Trang đứng đầu thứ tự LRU là B nên loại B; ba trang còn lại là A,C,D."
   ],
   "check": "Ngay trước D, lần dùng cuối của A ở lượt 4, B ở lượt 2, C ở lượt 3; 2 nhỏ nhất nên B lâu chưa dùng nhất.",
   "pitfall": "A vào sớm nhất nhưng vừa dùng ở lượt 4; chọn A là dùng FIFO thay vì LRU."
  }
 },
 {
  "id": "vm2",
  "c": 14,
  "p": 4,
  "t": "Ba khung rỗng đọc A, B, C, A, D. FIFO loại trang nào?",
  "o": [
   "A",
   "B",
   "C",
   "D"
  ],
  "a": 0,
  "e": "Trang vào đầu tiên ra đầu tiên, lần đọc lại không đổi hàng đợi.",
  "ex": "A đến trước B rồi C, dù vừa được hỏi lại.",
  "d": [
   "Trang vào đầu tiên ra đầu tiên, lần đọc lại không đổi hàng đợi.",
   "B sẽ bị loại theo LRU.",
   "C vào cuối trong ba trang đầu.",
   "D mới tới.",
   "Đề đủ dữ kiện để chọn «A». Trang vào đầu tiên ra đầu tiên, lần đọc lại không đổi hàng đợi."
  ],
  "ref": "Bài tự soạn · src/extra.txt · vm2",
  "lesson": "memory-page-replacement",
  "study": {
   "prerequisites": [
    "FIFO loại trang được nạp vào trước nhất trong các trang còn ở RAM.",
    "Hàng đợi FIFO giữ thứ tự vào; đọc lại trang đã có không đổi thời điểm nạp của nó."
   ],
   "steps": [
    "Nạp A rồi B rồi C vào ba khung; hàng đợi từ cũ tới mới là A,B,C.",
    "Đọc lại A không nạp trang mới nên hàng đợi vẫn A,B,C.",
    "D chưa ở RAM, cần thay một trang vì ba khung đầy.",
    "Lấy đầu hàng đợi A ra rồi thêm D vào cuối, được B,C,D; chọn A."
   ],
   "check": "Thời điểm nạp của A,B,C lần lượt là lượt 1,2,3; A có thời điểm nhỏ nhất dù được đọc lại ở lượt 4.",
   "pitfall": "Dời A xuống cuối khi đọc trúng sẽ biến hàng theo lần sử dụng thành LRU, không còn FIFO."
  }
 },
 {
  "id": "vm3",
  "c": 14,
  "p": 4,
  "t": "Trang 4 KiB, địa chỉ theo byte. Độ dời trong trang cần mấy bit?",
  "o": [
   "12",
   "4",
   "10",
   "16"
  ],
  "a": 0,
  "e": "4096 byte = 2¹² vị trí.",
  "ex": "Byte đầu có offset 0, cuối là 4095.",
  "d": [
   "4096 byte = 2¹² vị trí.",
   "4 bit chỉ chọn 16 byte.",
   "10 bit chỉ chọn 1 KiB.",
   "16 bit chọn 64 KiB.",
   "Đề đủ dữ kiện để chọn «12». 4096 byte = 2¹² vị trí."
  ],
  "ref": "Bài tự soạn · src/extra.txt · vm3",
  "lesson": "memory-virtual-translation",
  "study": {
   "prerequisites": [
    "1 KiB=1024 byte và trang 4 KiB chứa 4096 byte.",
    "Offset là độ dời từ đầu trang, bắt đầu tại 0; k bit biểu diễn 2^k vị trí."
   ],
   "steps": [
    "Đổi 4 KiB=4×1024=4096 byte.",
    "Địa chỉ theo byte cần chọn một trong 4096 vị trí từ 0 đến 4095.",
    "Vì 4096=2^12 nên offset cần 12 bit; chọn 12."
   ],
   "check": "Giá trị lớn nhất của 12 bit là 2^12−1=4095, đúng byte cuối trang; 11 bit chỉ tới 2047 là thiếu.",
   "pitfall": "Không dùng con số 4 trong 4 KiB làm số bit; phải đổi toàn bộ kích thước ra byte trước."
  }
 },
 {
  "id": "vm4",
  "c": 14,
  "p": 3,
  "t": "Bus dữ liệu 32 bit truyền đủ độ rộng một lần được bao nhiêu byte?",
  "o": [
   "4",
   "32",
   "8",
   "1"
  ],
  "a": 0,
  "e": "Tám bit tạo một byte, 32/8=4.",
  "ex": "Bốn ký tự ASCII một byte có thể đi cùng một lượt.",
  "d": [
   "Tám bit tạo một byte, 32/8=4.",
   "Nhầm bit với byte.",
   "8 byte cần 64 bit.",
   "1 byte chỉ dùng 8 đường bit.",
   "Đề đủ dữ kiện để chọn «4». Tám bit tạo một byte, 32/8=4."
  ],
  "ref": "Bài tự soạn · src/extra.txt · vm4",
  "lesson": "memory-io-bandwidth",
  "study": {
   "prerequisites": [
    "Bit là một chữ số 0 hoặc 1; một byte gồm đúng 8 bit.",
    "Độ rộng bus dữ liệu là số bit truyền song song trong một lượt dùng đủ các đường dữ liệu."
   ],
   "steps": [
    "Một lượt đầy đủ mang 32 bit theo đề.",
    "Đổi sang byte bằng phép chia 32/8=4.",
    "Chọn 4 byte mỗi lượt; chưa có tần suất truyền nên chưa tính byte mỗi giây."
   ],
   "check": "Đổi ngược 4 byte×8 bit/byte=32 bit, khớp độ rộng bus.",
   "pitfall": "32 bit không phải 32 byte; cũng không thể suy rằng mỗi chu kỳ chỉ có một lượt truyền nếu đề chưa nói."
  }
 },
 {
  "id": "vm5",
  "c": 14,
  "p": 3,
  "t": "Thành phần nào thường vừa nhập vừa xuất thông tin?",
  "o": [
   "Màn hình cảm ứng",
   "Loa thường",
   "Chuột có dây chỉ gửi thao tác",
   "Máy in chỉ in"
  ],
  "a": 0,
  "e": "Hiển thị đưa hình ra, cảm ứng nhận vị trí chạm vào.",
  "ex": "Chạm một phím ảo rồi thấy chữ xuất hiện.",
  "d": [
   "Hiển thị đưa hình ra, cảm ứng nhận vị trí chạm vào.",
   "Loa phát ra âm thanh.",
   "Chuột chỉ gửi dữ liệu thao tác theo giả thiết.",
   "Máy in chỉ đưa nội dung ra giấy.",
   "Đề đủ dữ kiện để chọn «Màn hình cảm ứng». Hiển thị đưa hình ra, cảm ứng nhận vị trí chạm vào."
  ],
  "ref": "Bài tự soạn · src/extra.txt · vm5",
  "lesson": "memory-io-bandwidth",
  "study": {
   "prerequisites": [
    "Nhập là nhận thông tin từ người dùng hay bên ngoài vào máy; xuất là đưa thông tin từ máy ra ngoài.",
    "Một thiết bị có thể kết hợp phần nhập và phần xuất trong cùng vỏ."
   ],
   "steps": [
    "Màn hình cảm ứng hiển thị hình ảnh từ máy cho người nhìn, đó là xuất.",
    "Lớp cảm ứng báo vị trí chạm từ người dùng về máy, đó là nhập.",
    "Thiết bị có đủ hai chiều thông tin nên chọn màn hình cảm ứng; các lựa chọn khác đã được giới hạn chỉ một chức năng."
   ],
   "check": "Khi chạm phím ảo, tọa độ chạm đi vào máy còn chữ được vẽ đi ra màn hình, quan sát được cả hai chiều.",
   "pitfall": "Phân loại theo thông tin của chức năng đã nêu, không theo dây điện hay các tín hiệu điều khiển phụ của giao tiếp."
  }
 },
 {
  "id": "cost1",
  "c": 8,
  "p": 3,
  "t": "Mạch hẹn giờ đếm 500 chu kỳ ở 0,25 kHz. Đèn sáng sau bao lâu?",
  "o": [
   "2 s",
   "0,5 s",
   "20 s",
   "2000 s"
  ],
  "a": 0,
  "e": "0,25 kHz bằng 250 Hz. Chia 500 cho 250 được 2 giây.",
  "ex": "Một giây đi được 250 bước, hai giây đi được 500 bước.",
  "d": [
   "0,25 kHz bằng 250 Hz. Chia 500 cho 250 được 2 giây.",
   "Đã lấy tần số chia số chu kỳ.",
   "Đã coi tần số là 25 Hz.",
   "Quên đổi kHz thành Hz.",
   "Đề đủ dữ kiện để chọn «2 s». 0,25 kHz bằng 250 Hz. Chia 500 cho 250 được 2 giây."
  ],
  "ref": "Bài tự soạn · src/extra.txt · cost1 · Tham khảo Chapter 8 - Computer Performance.pptx · Slide 10–12",
  "lesson": "performance-clock",
  "study": {
   "prerequisites": [
    "kHz là nghìn chu kỳ mỗi giây: 1 kHz = 1000 Hz.",
    "Nếu đếm C chu kỳ ở tần số f thì thời gian đếm là t = C/f."
   ],
   "steps": [
    "Đổi 0,25 kHz = 0,25 × 1000 = 250 chu kỳ/giây.",
    "Mạch cần đủ 500 chu kỳ, nên t = 500/250 = 2 giây.",
    "Đèn sáng sau 2 giây. Chọn 2 s."
   ],
   "check": "Sau 2 giây ở 250 Hz, bộ đếm nhận 2 × 250 = 500 chu kỳ, đúng ngưỡng bật đèn.",
   "pitfall": "Chia 500 cho 0,25 mà quên kHz là nghìn Hz, làm kết quả lớn hơn đúng 1000 lần."
  }
 },
 {
  "id": "cost2",
  "c": 8,
  "p": 4,
  "t": "Đọc một cảm biến cần 720 chu kỳ ở 1,2 MHz. Thời gian đọc?",
  "o": [
   "600 µs",
   "600 ms",
   "864 µs",
   "0,6 µs"
  ],
  "a": 0,
  "e": "1,2 MHz tức 1,2 nhịp mỗi micro giây. Lấy 720 chia 1,2 được 600 µs.",
  "ex": "600 µs cũng là 0,6 ms.",
  "d": [
   "1,2 MHz tức 1,2 nhịp mỗi micro giây. Lấy 720 chia 1,2 được 600 µs.",
   "Nhầm mili với micro.",
   "Đã nhân với 1,2 thay vì chia.",
   "Đã dùng GHz thay MHz.",
   "Đề đủ dữ kiện để chọn «600 µs». 1,2 MHz tức 1,2 nhịp mỗi micro giây. Lấy 720 chia 1,2 được 600 µs."
  ],
  "ref": "Bài tự soạn · src/extra.txt · cost2 · Tham khảo Chapter 8 - Computer Performance.pptx · Slide 10–12",
  "lesson": "performance-clock",
  "study": {
   "prerequisites": [
    "1 MHz = 10^6 chu kỳ/giây, tương đương một chu kỳ trong mỗi micro giây.",
    "1 µs = 10^-6 giây, còn 1 ms = 10^-3 giây = 1000 µs.",
    "Thời gian thực hiện C chu kỳ ở tần số f là C/f."
   ],
   "steps": [
    "Đổi 1,2 MHz thành 1,2 chu kỳ/µs.",
    "Thời gian đọc 720 chu kỳ là 720/1,2 = 600 µs.",
    "Đổi kiểm soát đơn vị: 600 µs = 0,6 ms = 0,0006 giây. Chọn 600 µs."
   ],
   "check": "Nhân 0,0006 giây × 1,2 × 10^6 chu kỳ/giây = 720 chu kỳ, khớp đề.",
   "pitfall": "Đổi micro thành mili sai ba bậc, hoặc nhân 720 với 1,2 thay vì chia."
  }
 },
 {
  "id": "cost3",
  "c": 8,
  "p": 4,
  "t": "Mã hóa âm thanh mất 8 s ở 500 MHz. Bộ xử lý mới cần số nhịp gấp 1,25 lần. Để chạy trong 5 s, cần tần số nào?",
  "o": [
   "1 GHz",
   "500 MHz",
   "625 MHz",
   "800 MHz"
  ],
  "a": 0,
  "e": "Máy cũ cần 4 tỷ nhịp. Máy mới cần 5 tỷ nhịp nên mỗi giây phải có một tỷ nhịp.",
  "ex": "Ở 500 MHz, máy mới mất 10 s. Muốn còn 5 s cần gấp đôi xung.",
  "d": [
   "Máy cũ cần 4 tỷ nhịp. Máy mới cần 5 tỷ nhịp nên mỗi giây phải có một tỷ nhịp.",
   "Chưa cải thiện tốc độ.",
   "Mới bù được 25% nhịp tăng thêm.",
   "Bỏ qua hệ số 1,25.",
   "Đề đủ dữ kiện để chọn «1 GHz». Máy cũ cần 4 tỷ nhịp. Máy mới cần 5 tỷ nhịp nên mỗi giây phải có một tỷ nhịp."
  ],
  "ref": "Bài tự soạn · src/extra.txt · cost3 · Tham khảo Chapter 8 - Computer Performance.pptx · Slide 10–12",
  "lesson": "performance-cpu-time",
  "study": {
   "prerequisites": [
    "Tổng chu kỳ bằng thời gian CPU nhân tần số: C = t × f.",
    "Tần số cần thiết bằng tổng chu kỳ chia thời gian mục tiêu: f = C/t.",
    "Gấp 1,25 lần số nhịp nghĩa là lấy tổng nhịp cũ nhân 1,25; 1000 MHz bằng 1 GHz."
   ],
   "steps": [
    "Máy cũ dùng C_cũ = 8 × 500 triệu = 4000 triệu = 4 tỷ chu kỳ.",
    "Máy mới cần C_mới = 4 tỷ × 1,25 = 5 tỷ chu kỳ.",
    "Muốn hoàn thành trong 5 giây, f_mới = 5 tỷ/5 = 1 tỷ Hz = 1 GHz.",
    "Đối chiếu đáp án, chọn 1 GHz."
   ],
   "check": "Ở 500 MHz máy mới mất 5 tỷ/500 triệu = 10 giây; tăng xung gấp đôi lên 1 GHz giảm đúng còn 5 giây.",
   "pitfall": "Chỉ lấy 500 MHz × 8/5 = 800 MHz, bỏ qua việc bộ xử lý mới phải dùng thêm 25% số chu kỳ."
  }
 },
 {
  "id": "cmp1",
  "c": 8,
  "p": 4,
  "t": "Cùng CPU, ba lớp lệnh tốn 1, 2, 3 nhịp. Bản A có số lệnh từng lớp (2,1,2), B có (4,1,1). Bản nào nhanh hơn?",
  "o": [
   "B, nhanh gấp 10/9 lần",
   "A, vì ít lệnh",
   "Ngang nhau",
   "B, nhanh gấp 2 lần"
  ],
  "a": 0,
  "e": "A dùng 2+2+6=10 nhịp, B dùng 4+2+3=9 nhịp.",
  "ex": "Sáu việc nhẹ có thể xong trước năm việc nặng.",
  "d": [
   "A dùng 2+2+6=10 nhịp, B dùng 4+2+3=9 nhịp.",
   "Đếm lệnh mà bỏ chi phí mỗi lệnh.",
   "Chênh nhau một nhịp.",
   "Nhanh gấp đôi đòi B chỉ mất 5 nhịp.",
   "Đề đủ dữ kiện để chọn «B, nhanh gấp 10/9 lần». A dùng 2+2+6=10 nhịp, B dùng 4+2+3=9 nhịp."
  ],
  "ref": "Bài tự soạn · src/extra.txt · cmp1 · Tham khảo Chapter 8 - Computer Performance.pptx · Slide 19–21",
  "lesson": "performance-cpu-time",
  "study": {
   "prerequisites": [
    "Tổng chu kỳ của một lớp lệnh bằng số lệnh lớp đó nhân số nhịp cho mỗi lệnh.",
    "Trên cùng CPU với cùng chu kỳ đồng hồ, bản dùng ít tổng chu kỳ hơn sẽ mất ít thời gian CPU hơn.",
    "Hệ số nhanh hơn của B so với A bằng thời gian A chia thời gian B."
   ],
   "steps": [
    "Bản A cần 2 × 1 + 1 × 2 + 2 × 3 = 2 + 2 + 6 = 10 nhịp.",
    "Bản B cần 4 × 1 + 1 × 2 + 1 × 3 = 4 + 2 + 3 = 9 nhịp.",
    "Cùng CPU nên thời gian tỷ lệ với số nhịp: B hoàn thành trước vì 9 < 10.",
    "Bản chương trình B nhanh gấp t_A/t_B = 10/9 lần. Chọn kết luận bản B nhanh gấp 10/9 lần bản A."
   ],
   "check": "A có 5 lệnh với CPI = 10/5 = 2; B có 6 lệnh với CPI = 9/6 = 1,5. Nhân số lệnh với CPI thu lại 10 và 9 nhịp.",
   "pitfall": "Thấy A chỉ có 5 lệnh còn B có 6 lệnh rồi kết luận A nhanh hơn mà không cân chi phí từng lớp."
  }
 },
 {
  "id": "cmp2",
  "c": 8,
  "p": 4,
  "t": "4 lệnh tốn 1 nhịp mỗi lệnh, 1 lệnh tốn 2 và 1 lệnh tốn 3. CPI?",
  "o": [
   "1,5",
   "2",
   "9",
   "1,8"
  ],
  "a": 0,
  "e": "9 nhịp cho 6 lệnh nên CPI bằng 1,5.",
  "ex": "Hai lệnh trung bình tiêu tốn 3 nhịp.",
  "d": [
   "9 nhịp cho 6 lệnh nên CPI bằng 1,5.",
   "Đã cho ba lớp trọng số bằng nhau.",
   "9 là tổng nhịp.",
   "Đã chia cho 5 thay vì 6.",
   "Đề đủ dữ kiện để chọn «1,5». 9 nhịp cho 6 lệnh nên CPI bằng 1,5."
  ],
  "ref": "Bài tự soạn · src/extra.txt · cmp2 · Tham khảo Chapter 8 - Computer Performance.pptx · Slide 19–21",
  "lesson": "performance-cpu-time",
  "study": {
   "prerequisites": [
    "CPI là số nhịp trung bình cho một lệnh, bằng tổng nhịp chia tổng lệnh.",
    "Khi số lệnh giữa các lớp khác nhau, mỗi CPI lớp phải được cân theo số lệnh trong lớp."
   ],
   "steps": [
    "Đếm tổng lệnh: 4 + 1 + 1 = 6 lệnh.",
    "Đếm tổng nhịp: 4 × 1 + 1 × 2 + 1 × 3 = 9 nhịp.",
    "CPI = 9/6 = 1,5 nhịp/lệnh. Chọn 1,5."
   ],
   "check": "Dùng trọng số: (4/6) × 1 + (1/6) × 2 + (1/6) × 3 = 9/6 = 1,5.",
   "pitfall": "Lấy trung bình ba giá trị 1, 2, 3 được 2 dù lớp 1 nhịp xuất hiện nhiều hơn hai lớp còn lại."
  }
 },
 {
  "id": "cmp3",
  "c": 8,
  "p": 4,
  "t": "Cùng số lệnh. A có CPI 2, nhịp 10 ns. B có CPI 1,2, nhịp 20 ns. So sánh hiệu năng?",
  "o": [
   "A nhanh gấp 1,2 lần B",
   "B nhanh gấp 1,2 lần A",
   "A nhanh gấp đôi",
   "B nhanh gấp 5/3 lần"
  ],
  "a": 0,
  "e": "A cần 20 ns/lệnh, B cần 24 ns/lệnh. Tốc độ A so với B là 24/20.",
  "ex": "100 lệnh mất lần lượt 2 và 2,4 µs.",
  "d": [
   "A cần 20 ns/lệnh, B cần 24 ns/lệnh. Tốc độ A so với B là 24/20.",
   "Đảo chiều tỷ số.",
   "Chỉ so chu kỳ.",
   "Chỉ so CPI.",
   "Đề đủ dữ kiện để chọn «A nhanh gấp 1,2 lần B». A cần 20 ns/lệnh, B cần 24 ns/lệnh. Tốc độ A so với B là 24/20."
  ],
  "ref": "Bài tự soạn · src/extra.txt · cmp3 · Tham khảo Chapter 8 - Computer Performance.pptx · Slide 19–21",
  "lesson": "performance-speedup",
  "study": {
   "prerequisites": [
    "Thời gian trung bình cho một lệnh bằng CPI nhân thời gian một chu kỳ.",
    "Với cùng số lệnh, máy có thời gian trên mỗi lệnh nhỏ hơn sẽ hoàn thành nhanh hơn.",
    "A nhanh gấp k lần B nghĩa là k = thời gian B / thời gian A cho cùng công việc."
   ],
   "steps": [
    "A dùng trung bình 2 × 10 = 20 ns/lệnh.",
    "B dùng trung bình 1,2 × 20 = 24 ns/lệnh.",
    "Cùng số lệnh nên A nhanh hơn vì 20 < 24.",
    "Hệ số của máy A so với máy B = 24/20 = 1,2 lần. Chọn kết luận máy A nhanh gấp 1,2 lần máy B."
   ],
   "check": "Giả sử cùng 100 lệnh: A mất 2000 ns = 2 µs; B mất 2400 ns = 2,4 µs; 2,4/2 vẫn bằng 1,2.",
   "pitfall": "Chỉ so CPI 2 với 1,2 để kết luận máy B nhanh hơn, hoặc đảo 20/24 khi mô tả máy A nhanh hơn máy B."
  }
 },
 {
  "id": "mixcost1",
  "c": 8,
  "p": 4,
  "t": "Bốn lớp lệnh có tỉ lệ số lượng 3:2:2:1 và CPI tương ứng 1,2,3,4. CPI chung?",
  "o": [
   "2,125",
   "2,5",
   "17",
   "1,625"
  ],
  "a": 0,
  "e": "Mỗi nhóm tám lệnh dùng 3+4+6+4=17 nhịp. Chia cho 8.",
  "ex": "Hai nhóm như vậy dùng 34 nhịp cho 16 lệnh.",
  "d": [
   "Mỗi nhóm tám lệnh dùng 3+4+6+4=17 nhịp. Chia cho 8.",
   "Đã bỏ trọng số.",
   "Đây là tổng của nhóm 8 lệnh.",
   "Đã cho lớp cuối chi phí bằng 0.",
   "Đề đủ dữ kiện để chọn «2,125». Mỗi nhóm tám lệnh dùng 3+4+6+4=17 nhịp. Chia cho 8."
  ],
  "ref": "Bài tự soạn · src/extra.txt · mixcost1 · Tham khảo Chapter 8 - Computer Performance.pptx · Slide 22–25",
  "lesson": "performance-cpu-time",
  "study": {
   "prerequisites": [
    "Tỷ lệ số lượng 3:2:2:1 có thể biểu diễn bằng một nhóm gồm 3, 2, 2 và 1 lệnh tương ứng.",
    "CPI chung bằng tổng số chu kỳ của các lớp chia tổng số lệnh của các lớp."
   ],
   "steps": [
    "Chọn một nhóm đại diện có 3 + 2 + 2 + 1 = 8 lệnh.",
    "Tổng nhịp nhóm = 3 × 1 + 2 × 2 + 2 × 3 + 1 × 4 = 3 + 4 + 6 + 4 = 17.",
    "CPI chung = 17/8 = 2,125 nhịp/lệnh. Chọn 2,125."
   ],
   "check": "Nhân đôi nhóm: 16 lệnh dùng 34 nhịp; 34/16 = 2,125 vẫn giữ nguyên CPI.",
   "pitfall": "Lấy (1 + 2 + 3 + 4)/4 = 2,5 dù tỷ lệ số lệnh bốn lớp không bằng nhau."
  }
 },
 {
  "id": "mixcost2",
  "c": 8,
  "p": 3,
  "t": "Bốn lớp có số lệnh 27,18,18,9 và CPI 2,3,3,2. CPI trung bình?",
  "o": [
   "2,5",
   "2",
   "3",
   "180"
  ],
  "a": 0,
  "e": "Tổng 180 nhịp chia cho 72 lệnh.",
  "ex": "Một nửa số lệnh mất 2 nhịp và nửa còn lại mất 3.",
  "d": [
   "Tổng 180 nhịp chia cho 72 lệnh.",
   "Bỏ nhóm 3 nhịp.",
   "Bỏ nhóm 2 nhịp.",
   "Đây là tổng nhịp.",
   "Đề đủ dữ kiện để chọn «2,5». Tổng 180 nhịp chia cho 72 lệnh."
  ],
  "ref": "Bài tự soạn · src/extra.txt · mixcost2 · Tham khảo Chapter 8 - Computer Performance.pptx · Slide 22–25",
  "lesson": "performance-cpu-time",
  "study": {
   "prerequisites": [
    "Số nhịp của một lớp lệnh bằng số lệnh thực thi nhân CPI của lớp đó.",
    "CPI trung bình phải lấy tổng nhịp chia tổng lệnh, không phải chỉ cộng các CPI lớp."
   ],
   "steps": [
    "Tổng lệnh = 27 + 18 + 18 + 9 = 72.",
    "Tổng nhịp = 27 × 2 + 18 × 3 + 18 × 3 + 9 × 2 = 54 + 54 + 54 + 18 = 180.",
    "CPI = 180/72 = 2,5 nhịp/lệnh. Chọn 2,5."
   ],
   "check": "Gộp hai lớp CPI 2 được 27 + 9 = 36 lệnh; hai lớp CPI 3 cũng có 18 + 18 = 36 lệnh. Hai nửa bằng nhau nên CPI = (2 + 3)/2 = 2,5.",
   "pitfall": "Gọi 180 là CPI dù đó mới là tổng số nhịp; hoặc lấy trung bình các lớp mà không kiểm tra số lượng."
  }
 },
 {
  "id": "mixcost3",
  "c": 8,
  "p": 4,
  "t": "7 lệnh đầu dùng 13 nhịp. Trình dịch loại hẳn lệnh thứ 8. CPI sau tối ưu?",
  "o": [
   "13/7",
   "13/8",
   "8/13",
   "7/13"
  ],
  "a": 0,
  "e": "Lệnh bị xóa không xuất hiện ở mẫu số.",
  "ex": "Nếu còn thực thi lệnh thứ 8 với chi phí 0, CPI mới là 13/8.",
  "d": [
   "Lệnh bị xóa không xuất hiện ở mẫu số.",
   "Vẫn đếm lệnh đã xóa.",
   "Vừa đảo tỷ số vừa đếm thừa.",
   "Là lệnh trên nhịp, tức IPC.",
   "Đề đủ dữ kiện để chọn «13/7». Lệnh bị xóa không xuất hiện ở mẫu số."
  ],
  "ref": "Bài tự soạn · src/extra.txt · mixcost3 · Tham khảo Chapter 8 - Computer Performance.pptx · Slide 22–25",
  "lesson": "performance-cpu-time",
  "study": {
   "prerequisites": [
    "Số lệnh thực thi chỉ đếm những lệnh còn được chạy sau tối ưu.",
    "CPI bằng tổng chu kỳ chia số lệnh thực thi; IPC là tỷ số ngược lại, số lệnh trên mỗi chu kỳ."
   ],
   "steps": [
    "Bảy lệnh đầu còn chạy và dùng tổng 13 nhịp theo đề.",
    "Lệnh thứ tám đã bị loại hẳn, nên số lệnh mới là 7, không phải 8.",
    "CPI mới = 13/7 ≈ 1,857 nhịp/lệnh. Chọn 13/7."
   ],
   "check": "Nhân CPI mới với số lệnh còn lại: (13/7) × 7 = 13 nhịp; chia cho 8 sẽ không khớp số lệnh thực thi còn lại.",
   "pitfall": "Vẫn giữ mẫu số 8 vì nhớ số lệnh trước tối ưu, hoặc đảo tỷ số thành IPC = 7/13."
  }
 },
 {
  "id": "mixcost4",
  "c": 8,
  "p": 3,
  "t": "7 lệnh đầu dùng 13 nhịp, lệnh thứ 8 vẫn thực thi với chi phí thêm 0 nhịp. CPI?",
  "o": [
   "1,625",
   "1,857",
   "13",
   "0"
  ],
  "a": 0,
  "e": "Tổng 13 nhịp cho 8 lệnh.",
  "ex": "Nếu loại lệnh khỏi chương trình thì tổng thời gian vẫn vậy nhưng CPI khác.",
  "d": [
   "Tổng 13 nhịp cho 8 lệnh.",
   "13/7 dùng khi thật sự xóa lệnh.",
   "Chưa chia số lệnh.",
   "Chỉ lệnh cuối miễn phí.",
   "Đề đủ dữ kiện để chọn «1,625». Tổng 13 nhịp cho 8 lệnh."
  ],
  "ref": "Bài tự soạn · src/extra.txt · mixcost4 · Tham khảo Chapter 8 - Computer Performance.pptx · Slide 22–25",
  "lesson": "performance-cpu-time",
  "study": {
   "prerequisites": [
    "Một lệnh vẫn thực thi phải được tính vào số lệnh, kể cả khi đề giả định nó không làm tăng tổng số nhịp.",
    "CPI bằng tổng nhịp chia tổng lệnh, dùng đúng mô hình chi phí đã được đề quy định."
   ],
   "steps": [
    "Bảy lệnh đầu dùng 13 nhịp; lệnh thứ tám đóng góp thêm 0 nhịp.",
    "Tổng nhịp = 13 + 0 = 13, nhưng tổng lệnh vẫn là 7 + 1 = 8.",
    "CPI = 13/8 = 1,625 nhịp/lệnh. Chọn 1,625."
   ],
   "check": "So với xóa hẳn lệnh: cả hai mô hình đều dùng 13 nhịp, nhưng mô hình xóa có 7 lệnh còn đề này có 8, nên CPI phải khác.",
   "pitfall": "Đồng nhất chi phí thêm 0 nhịp với lệnh bị xóa; ở đề này lệnh thứ tám vẫn được đếm."
  }
 },
 {
  "id": "zipcpu1",
  "c": 8,
  "p": 4,
  "t": "CPU 2 GHz chạy 500 phép tính giá 1 nhịp, 150 load/store giá 5 nhịp, 50 nhánh giá 2 nhịp. Mất bao lâu?",
  "o": [
   "675 ns",
   "1350 ns",
   "350 ns",
   "625 ns"
  ],
  "a": 0,
  "e": "500 + 750 + 100 = 1350 nhịp. Mỗi nhịp 0,5 ns.",
  "ex": "Cứ hai nhịp trôi qua một nano giây.",
  "d": [
   "500 + 750 + 100 = 1350 nhịp. Mỗi nhịp 0,5 ns.",
   "Đây là số nhịp.",
   "Cho mỗi lệnh cùng 1 nhịp.",
   "Thiếu 100 nhịp của nhánh.",
   "Đề đủ dữ kiện để chọn «675 ns». 500 + 750 + 100 = 1350 nhịp. Mỗi nhịp 0,5 ns."
  ],
  "ref": "Bài tự soạn · src/extra.txt · zipcpu1 · Tham khảo IT010_HieuSuat.pptx · Slide 22–25 trong bộ Cuối HK",
  "lesson": "performance-cpu-time",
  "study": {
   "prerequisites": [
    "Load/store là nhóm lệnh đọc hoặc ghi dữ liệu giữa bộ xử lý và bộ nhớ; nhánh là lệnh thay đổi hướng thực hiện chương trình.",
    "Tổng chu kỳ bằng tổng của số lệnh mỗi nhóm nhân chi phí mỗi lệnh nhóm đó.",
    "Ở f GHz, mỗi chu kỳ dài 1/f ns; 2 GHz tương ứng 0,5 ns/chu kỳ."
   ],
   "steps": [
    "Nhóm phép tính dùng 500 × 1 = 500 nhịp.",
    "Nhóm load/store dùng 150 × 5 = 750 nhịp; nhóm nhánh dùng 50 × 2 = 100 nhịp.",
    "Cộng đủ ba nhóm: C = 500 + 750 + 100 = 1350 nhịp.",
    "Tại 2 GHz, t = 1350 × 0,5 = 675 ns. Chọn 675 ns."
   ],
   "check": "Đổi 675 ns = 675 × 10^-9 giây; nhân 2 × 10^9 chu kỳ/giây được 1350 chu kỳ, đúng tổng vừa đếm.",
   "pitfall": "Lấy 700 lệnh chia 2 để ra 350 ns vì giả sử mọi lệnh chỉ mất một nhịp, hoặc bỏ nhóm nhánh để ra 625 ns."
  }
 },
 {
  "id": "zipcpu2",
  "c": 8,
  "p": 4,
  "t": "Cùng số lệnh. P1 (2 GHz, CPI 1,5), P2 (1,5 GHz, CPI 1), P3 (3 GHz, CPI 2,5). Máy nào nhanh nhất?",
  "o": [
   "P2",
   "P1",
   "P3",
   "Bằng nhau"
  ],
  "a": 0,
  "e": "Chia GHz cho CPI, lần lượt được 1,33, 1,5 và 1,2 tỷ lệnh mỗi giây.",
  "ex": "P2 hoàn thành 1,5 tỷ lệnh trong một giây.",
  "d": [
   "Chia GHz cho CPI, lần lượt được 1,33, 1,5 và 1,2 tỷ lệnh mỗi giây.",
   "P1 nhanh hơn P3 nhưng vẫn thua P2.",
   "Chỉ nhìn xung cao nhất đã bỏ CPI.",
   "Tỷ lệ tần số trên CPI khác nhau.",
   "Đề đủ dữ kiện để chọn «P2». Chia GHz cho CPI, lần lượt được 1,33, 1,5 và 1,2 tỷ lệnh mỗi giây."
  ],
  "ref": "Bài tự soạn · src/extra.txt · zipcpu2 · Tham khảo IT010_HieuSuat.pptx · Slide 22–25 trong bộ Cuối HK",
  "lesson": "performance-cpu-time",
  "study": {
   "prerequisites": [
    "Tốc độ lệnh trung bình trong mô hình này bằng tần số chia CPI.",
    "Khi ba máy chạy cùng số lệnh, máy hoàn thành nhiều lệnh hơn mỗi giây sẽ có thời gian CPU ngắn nhất."
   ],
   "steps": [
    "P1 có tốc độ 2/1,5 = 4/3 ≈ 1,333 tỷ lệnh/giây.",
    "P2 có tốc độ 1,5/1 = 1,5 tỷ lệnh/giây.",
    "P3 có tốc độ 3/2,5 = 1,2 tỷ lệnh/giây.",
    "So 1,5 > 1,333 > 1,2: P2 nhanh nhất. Chọn P2."
   ],
   "check": "Tính thời gian cho một lệnh: P1 = 1,5/2 = 0,75 ns; P2 = 1/1,5 ≈ 0,667 ns; P3 = 2,5/3 ≈ 0,833 ns. P2 vẫn nhỏ nhất.",
   "pitfall": "Chọn P3 chỉ vì có 3 GHz cao nhất, bỏ qua CPI 2,5 của nó."
  }
 },
 {
  "id": "zipcpu3",
  "c": 8,
  "p": 4,
  "t": "Cùng số lệnh, P1 (2 GHz, CPI 1,5) chạy 10 s. P2 (1,5 GHz, CPI 1) mất khoảng bao lâu?",
  "o": [
   "8,89 s",
   "10 s",
   "11,25 s",
   "6,67 s"
  ],
  "a": 0,
  "e": "Số lệnh là 10 × 2/1,5 tỷ. Chia cho tốc độ P2 là 1,5 tỷ lệnh/s.",
  "ex": "P2 làm được nhiều lệnh hơn mỗi giây nên phải dưới 10 s.",
  "d": [
   "Số lệnh là 10 × 2/1,5 tỷ. Chia cho tốc độ P2 là 1,5 tỷ lệnh/s.",
   "Cùng chương trình chưa chắc cùng thời gian.",
   "Đã đảo tỷ lệ thời gian.",
   "Chỉ tính thay đổi CPI.",
   "Đề đủ dữ kiện để chọn «8,89 s». Số lệnh là 10 × 2/1,5 tỷ. Chia cho tốc độ P2 là 1,5 tỷ lệnh/s."
  ],
  "ref": "Bài tự soạn · src/extra.txt · zipcpu3 · Tham khảo IT010_HieuSuat.pptx · Slide 22–25 trong bộ Cuối HK",
  "lesson": "performance-speedup",
  "study": {
   "prerequisites": [
    "CPI là số chu kỳ trung bình cho mỗi lệnh; chia CPI cho tần số cho thời gian trung bình của một lệnh.",
    "Với cùng số lệnh, tỷ số thời gian hai máy bằng tỷ số các giá trị CPI chia tần số của chúng.",
    "Làm tròn tới hai chữ số sau dấu phẩy nghĩa là chỉ làm tròn kết quả cuối, giữ phân số chính xác trong các bước trước."
   ],
   "steps": [
    "P1 mất trung bình CPI/f = 1,5/2 = 0,75 ns cho một lệnh; P2 mất 1/1,5 = 2/3 ns cho một lệnh.",
    "Cùng số lệnh nên t2/t1 = (2/3)/(3/4) = (2/3) × (4/3) = 8/9.",
    "P1 mất 10 giây nên P2 mất 10 × 8/9 = 80/9 giây ≈ 8,89 giây. Chọn 8,89 s."
   ],
   "check": "P1 hoàn thành 2/1,5 = 4/3 tỷ lệnh/giây; P2 hoàn thành 1,5 tỷ lệnh/giây. P2 nhanh gấp (3/2)/(4/3) = 9/8 lần, nên thời gian phải giảm từ 10 xuống 10/(9/8) = 80/9 giây.",
   "pitfall": "Chỉ giảm theo CPI từ 1,5 xuống 1 để lấy 6,67 giây, quên P2 có tần số thấp hơn P1."
  }
 },
 {
  "id": "zipcpu4",
  "c": 8,
  "p": 4,
  "t": "Chạy ba nhóm 500, 200, 100 lệnh. P1 có CPI từng nhóm 1,2,3 và 1,5 GHz. P2 luôn CPI 2 và 2 GHz. Kết luận?",
  "o": [
   "Cùng mất 800 ns",
   "P1 nhanh hơn vì ít nhịp",
   "P2 nhanh hơn vì GHz cao",
   "Cùng mất 1600 ns"
  ],
  "a": 0,
  "e": "P1 cần 1200/1,5=800 ns. P2 cần 1600/2=800 ns.",
  "ex": "Đi ít bước hơn nhưng mỗi bước lâu hơn vẫn có thể tới cùng lúc.",
  "d": [
   "P1 cần 1200/1,5=800 ns. P2 cần 1600/2=800 ns.",
   "Chưa xét nhịp dài hơn.",
   "P2 cần nhiều nhịp hơn.",
   "1600 là số chu kỳ P2.",
   "Đề đủ dữ kiện để chọn «Cùng mất 800 ns». P1 cần 1200/1,5=800 ns. P2 cần 1600/2=800 ns."
  ],
  "ref": "Bài tự soạn · src/extra.txt · zipcpu4 · Tham khảo IT010_HieuSuat.pptx · Slide 22–25 trong bộ Cuối HK",
  "lesson": "performance-cpu-time",
  "study": {
   "prerequisites": [
    "Tổng chu kỳ trên mỗi máy phải tính theo số lệnh từng nhóm và CPI của chính máy đó.",
    "Với tần số đo bằng GHz, chia tổng chu kỳ cho số GHz sẽ cho thời gian bằng ns.",
    "Hai máy dùng số chu kỳ khác nhau vẫn có thể chạy cùng thời gian nếu độ dài một chu kỳ của chúng khác nhau."
   ],
   "steps": [
    "Tổng số lệnh là 500 + 200 + 100 = 800.",
    "P1 cần 500 × 1 + 200 × 2 + 100 × 3 = 500 + 400 + 300 = 1200 chu kỳ.",
    "P1 chạy ở 1,5 GHz nên t1 = 1200/1,5 = 800 ns.",
    "P2 có CPI luôn bằng 2 nên cần 800 × 2 = 1600 chu kỳ; t2 = 1600/2 = 800 ns.",
    "Hai thời gian bằng nhau. Chọn Cùng mất 800 ns."
   ],
   "check": "CPI trung bình P1 = 1200/800 = 1,5 nên tốc độ = 1,5 GHz/1,5 = 1 tỷ lệnh/giây; P2 = 2 GHz/2 cũng bằng 1 tỷ lệnh/giây.",
   "pitfall": "Chọn P1 chỉ vì 1200 < 1600 chu kỳ hoặc P2 chỉ vì 2 > 1,5 GHz, thay vì tính thời gian của cả hai."
  }
 },
 {
  "id": "isaexp1",
  "c": 10,
  "p": 4,
  "t": "Máy đồ chơi dùng opcode mở rộng không chồng lấn, lệnh 11 bit có một hoặc hai địa chỉ 4 bit; mỗi opcode hỗ trợ mọi địa chỉ của dạng ấy và cả hai dạng phải tồn tại. Tối đa bao nhiêu mã thao tác một địa chỉ?",
  "o": [
   "112",
   "128",
   "16",
   "7"
  ],
  "a": 0,
  "e": "Hai địa chỉ chiếm 8 bit. Dành ít nhất một tiền tố 3 bit cho dạng này. 7 tiền tố còn lại mở rộng thêm 4 bit thành 7 × 16 mã.",
  "ex": "Mỗi nhánh của cây mã còn 16 nhánh con.",
  "d": [
   "Hai địa chỉ chiếm 8 bit. Dành ít nhất một tiền tố 3 bit cho dạng này. 7 tiền tố còn lại mở rộng thêm 4 bit thành 7 × 16 mã.",
   "Không còn chỗ cho dạng hai địa chỉ.",
   "Mới tính một tiền tố mở rộng.",
   "Chưa nhân 16 hậu tố.",
   "Đề đủ dữ kiện để chọn «112». Hai địa chỉ chiếm 8 bit. Dành ít nhất một tiền tố 3 bit cho dạng này. 7 tiền tố còn lại mở rộng thêm 4 bit thành 7 × 16 mã."
  ],
  "ref": "Bài tự soạn · src/extra.txt · isaexp1 · Tham khảo Chapter 10 - Instruction Set Architecture (ISA).pptx · Slide 31–32",
  "lesson": "mips-isa",
  "study": {
   "prerequisites": [
    "Opcode mở rộng dành tiền tố riêng cho từng dạng rồi dùng các bit không còn là toán hạng để tăng số opcode.",
    "Một địa chỉ 4 bit có 16 giá trị; hai địa chỉ chiếm 8 bit trong lệnh 11 bit.",
    "Một opcode phải dùng được mọi tổ hợp địa chỉ của dạng ấy để đếm theo mô hình tiền tố này."
   ],
   "steps": [
    "Dạng hai địa chỉ còn 11−2×4=3 bit opcode, tạo 2^3=8 tiền tố.",
    "Vì phải có dạng hai địa chỉ, dành ít nhất 1 tiền tố cho nó.",
    "Còn nhiều nhất 8−1=7 tiền tố để mở rộng cho dạng một địa chỉ.",
    "Dạng một địa chỉ chỉ dùng 4 bit địa chỉ, nên mỗi tiền tố được thêm 4 bit opcode, tạo 16 thao tác.",
    "Số thao tác một địa chỉ tối đa=7×16=112."
   ],
   "check": "112 thao tác một địa chỉ dùng 112×16=1792 chuỗi bit; một thao tác hai địa chỉ dùng 16×16=256. Tổng 1792+256=2048=2^11, vừa hết không gian mà không chồng lấn.",
   "pitfall": "128 opcode một địa chỉ dùng hết mọi mã và không còn dạng hai địa chỉ như đề yêu cầu."
  }
 },
 {
  "id": "isaexp2",
  "c": 10,
  "p": 4,
  "t": "Máy đồ chơi dùng opcode mở rộng không chồng lấn, lệnh 11 bit có một hoặc hai địa chỉ 4 bit; mỗi opcode hỗ trợ mọi địa chỉ của dạng ấy. Phải có cả hai dạng và dùng hết không gian mã. Tổng số thao tác ít nhất?",
  "o": [
   "23",
   "8",
   "24",
   "128"
  ],
  "a": 0,
  "e": "Dùng 7 tiền tố cho 7 lệnh hai địa chỉ, tiền tố cuối mở rộng thành 16 lệnh một địa chỉ.",
  "ex": "7+16=23 loại thao tác, mỗi loại còn có các toán hạng khác nhau.",
  "d": [
   "Dùng 7 tiền tố cho 7 lệnh hai địa chỉ, tiền tố cuối mở rộng thành 16 lệnh một địa chỉ.",
   "Không còn đủ cả hai dạng khi lấp đầy.",
   "Đã đếm cả tiền tố dành để mở rộng như lệnh riêng.",
   "Tất cả một địa chỉ thì thiếu dạng hai địa chỉ.",
   "Đề đủ dữ kiện để chọn «23». Dùng 7 tiền tố cho 7 lệnh hai địa chỉ, tiền tố cuối mở rộng thành 16 lệnh một địa chỉ."
  ],
  "ref": "Bài tự soạn · src/extra.txt · isaexp2 · Tham khảo Chapter 10 - Instruction Set Architecture (ISA).pptx · Slide 31–32",
  "lesson": "mips-isa",
  "study": {
   "prerequisites": [
    "Một tiền tố hai địa chỉ trong lệnh 11 bit dài 3 bit, để lại 8 bit cho hai địa chỉ.",
    "Mỗi tiền tố dành cho dạng một địa chỉ mở rộng thêm 4 bit opcode, sinh 16 thao tác.",
    "Dùng hết không gian mã nghĩa mọi chuỗi 11 bit đều thuộc một opcode và bộ toán hạng hợp lệ, không chồng lấn."
   ],
   "steps": [
    "Gọi k là số opcode hai địa chỉ, tức số tiền tố 3 bit dành cho dạng đó.",
    "Cả hai dạng tồn tại nên 1≤k≤7 trong tổng 8 tiền tố.",
    "Các tiền tố còn lại cho (8−k)×16 opcode một địa chỉ khi dùng hết mã.",
    "Tổng thao tác T=k+16(8−k)=128−15k giảm khi k tăng.",
    "Chọn k=7 được T=7+16=23, là tổng số thao tác nhỏ nhất."
   ],
   "check": "7 opcode hai địa chỉ dùng 7×256=1792 chuỗi; 16 opcode một địa chỉ dùng 16×16=256. Tổng 2048=2^11, có đủ cả hai dạng.",
   "pitfall": "Không đếm tiền tố cuối dùng để mở rộng như opcode thứ tám của dạng hai địa chỉ; nếu làm vậy sẽ đếm thừa thành 24."
  }
 },
 {
  "id": "bitops1",
  "c": 9,
  "p": 3,
  "t": "Giả sử các phép cộng không tràn. Cộng bốn biến độc lập trong bốn thanh ghi bằng add hai nguồn. Ít nhất cần mấy lệnh add?",
  "o": [
   "3",
   "1",
   "2",
   "4"
  ],
  "a": 0,
  "e": "Mỗi phép cộng giảm số kết quả cần gộp đi một.",
  "ex": "Tính a+b, c+d, rồi cộng hai tổng.",
  "d": [
   "Mỗi phép cộng giảm số kết quả cần gộp đi một.",
   "Một add chỉ nhận hai nguồn.",
   "Sau hai add vẫn còn hai phần.",
   "Đã tính thừa một phép gán khi có thể ghi thẳng đích.",
   "Đề đủ dữ kiện để chọn «3». Mỗi phép cộng giảm số kết quả cần gộp đi một."
  ],
  "ref": "Bài tự soạn · src/extra.txt · bitops1 · Tham khảo Chapter 9.1 - MIPS Introduction.pptx · Slide 34, 41–45",
  "lesson": "mips-instructions",
  "study": {
   "prerequisites": [
    "add chỉ nhận hai thanh ghi nguồn và tạo một tổng.",
    "Gộp hai nhóm số thành một tổng làm số nhóm độc lập giảm đúng một."
   ],
   "steps": [
    "Ban đầu có bốn nhóm a,b,c,d, cuối cùng cần một nhóm a+b+c+d.",
    "Mỗi add chỉ giảm số nhóm đi một nên cần ít nhất 4−1=3 lệnh.",
    "Dựng cách đạt giới hạn: u=a+b, v=c+d, kết quả=u+v.",
    "Có đúng ba add nên số lệnh ít nhất là 3."
   ],
   "check": "Khai triển (a+b)+(c+d) cho đủ cả bốn biến với hệ số 1; sau hai phép gộp vẫn còn ít nhất hai nhóm nên không thể ít hơn ba.",
   "pitfall": "Không tính thêm một lệnh chép nếu add cuối ghi thẳng vào thanh ghi đích."
  }
 },
 {
  "id": "bitops2",
  "c": 9,
  "p": 4,
  "t": "Để lấy 12 bit thấp bằng AND, mặt nạ 32 bit nào đúng?",
  "o": [
   "0x00000FFF",
   "0xFFFFF000",
   "0x000000FF",
   "0x0000FFFF"
  ],
  "a": 0,
  "e": "Mỗi F là bốn bit 1. Ba F thấp giữ 12 bit, các số 0 xóa phần cao.",
  "ex": "0xABCD AND 0x0FFF ra 0x0BCD.",
  "d": [
   "Mỗi F là bốn bit 1. Ba F thấp giữ 12 bit, các số 0 xóa phần cao.",
   "Giữ nhầm phần cao.",
   "Chỉ giữ 8 bit.",
   "Giữ thừa 4 bit.",
   "Đề đủ dữ kiện để chọn «0x00000FFF». Mỗi F là bốn bit 1. Ba F thấp giữ 12 bit, các số 0 xóa phần cao."
  ],
  "ref": "Bài tự soạn · src/extra.txt · bitops2 · Tham khảo Chapter 9.1 - MIPS Introduction.pptx · Slide 34, 41–45",
  "lesson": "mips-bits",
  "study": {
   "prerequisites": [
    "AND với 1 giữ bit, AND với 0 xóa bit.",
    "Một chữ F hệ mười sáu biểu diễn bốn bit 1; mặt nạ là mẫu bit dùng để lọc dữ liệu."
   ],
   "steps": [
    "Cần giữ 12 bit thấp nên đặt 12 bit phải cùng bằng 1.",
    "12/4=3 chữ F ở cuối, phần cao còn 20 bit bằng 0.",
    "Mặt nạ 32 bit là 0x00000FFF."
   ],
   "check": "Thử 0x0000ABCD AND 0x00000FFF = 0x00000BCD; chữ A bị xóa và ba chữ số thấp BCD được giữ.",
   "pitfall": "0xFFFFF000 xóa chính 12 bit thấp; 0x0000FFFF giữ tới 16 bit."
  }
 },
 {
  "id": "bitops3",
  "c": 9,
  "p": 3,
  "t": "XOR một word MIPS32 với giá trị nào để đảo toàn bộ bit?",
  "o": [
   "0xFFFFFFFF",
   "0",
   "1",
   "0x0000FFFF"
  ],
  "a": 0,
  "e": "Một bit XOR 1 sẽ đảo, XOR 0 giữ nguyên.",
  "ex": "0101 XOR 1111 ra 1010 trên bốn bit.",
  "d": [
   "Một bit XOR 1 sẽ đảo, XOR 0 giữ nguyên.",
   "Giữ nguyên cả word.",
   "Chỉ đảo bit thấp nhất.",
   "Chỉ đảo nửa thấp.",
   "Đề đủ dữ kiện để chọn «0xFFFFFFFF». Một bit XOR 1 sẽ đảo, XOR 0 giữ nguyên."
  ],
  "ref": "Bài tự soạn · src/extra.txt · bitops3 · Tham khảo Chapter 9.1 - MIPS Introduction.pptx · Slide 34, 41–45",
  "lesson": "mips-bits",
  "study": {
   "prerequisites": [
    "XOR với 1 đảo một bit: 0 thành 1, 1 thành 0.",
    "Word MIPS32 có 32 bit, tương đương tám chữ số hex."
   ],
   "steps": [
    "Muốn đảo mọi bit, mặt nạ XOR phải có giá trị 1 ở cả 32 vị trí.",
    "Mỗi F chứa bốn bit 1 nên cần 32/4=8 chữ F.",
    "Mặt nạ là 0xFFFFFFFF."
   ],
   "check": "0x12345678 XOR 0xFFFFFFFF = 0xEDCBA987; XOR lần nữa với cùng mặt nạ trả lại 0x12345678.",
   "pitfall": "Hằng 1 chỉ đảo bit 0; 0x0000FFFF chỉ đảo 16 bit thấp."
  }
 },
 {
  "id": "bitops4",
  "c": 9,
  "p": 4,
  "t": "Sau lui $t0, 0xAAAA rồi ori $t0, $t0, 0xF0F0, giá trị $t0 là gì?",
  "o": [
   "0xAAAAF0F0",
   "0xF0F0AAAA",
   "0xAAAA0000",
   "0x0000F0F0"
  ],
  "a": 0,
  "e": "lui đặt nửa cao, ori lấy OR với hằng được thêm 0 phía trên.",
  "ex": "Ghép hai cụm 16 bit thành một word.",
  "d": [
   "lui đặt nửa cao, ori lấy OR với hằng được thêm 0 phía trên.",
   "Đã đổi vị trí hai nửa.",
   "Mới chạy lui.",
   "Làm mất nửa cao khi OR với 0, trong khi OR 0 phải giữ nguyên.",
   "Đề đủ dữ kiện để chọn «0xAAAAF0F0». lui đặt nửa cao, ori lấy OR với hằng được thêm 0 phía trên."
  ],
  "ref": "Bài tự soạn · src/extra.txt · bitops4 · Tham khảo Chapter 9.1 - MIPS Introduction.pptx · Slide 34, 41–45",
  "lesson": "mips-bits",
  "study": {
   "prerequisites": [
    "lui đưa hằng 16 bit vào nửa cao và đặt nửa thấp của đích bằng 0.",
    "ori mở rộng hằng bằng các bit 0 phía cao rồi thực hiện OR từng bit; OR với 0 giữ bit cũ."
   ],
   "steps": [
    "Sau lui $t0,0xAAAA, thanh ghi là 0xAAAA0000.",
    "Hằng ori 0xF0F0 được mở rộng bằng 0 thành 0x0000F0F0.",
    "OR: 0xAAAA0000 OR 0x0000F0F0 = 0xAAAAF0F0.",
    "Giá trị cuối của $t0 là 0xAAAAF0F0."
   ],
   "check": "Tách kết quả: (0xAAAAF0F0 >> 16)=0xAAAA và (0xAAAAF0F0 AND 0xFFFF)=0xF0F0, đúng hai nửa cần ghép.",
   "pitfall": "Không mở rộng dấu 0xF0F0 thành 0xFFFFF0F0; ori dùng mở rộng bằng 0."
  }
 },
 {
  "id": "loops1",
  "c": 9,
  "p": 4,
  "t": "Không delay slot. beq $s1, $s2, Exit rồi add $s0, $zero, $zero ngay trước nhãn Exit. Khi nào lệnh add đặt $s0 về 0?",
  "o": [
   "Khi $s1 khác $s2",
   "Khi hai giá trị bằng nhau",
   "Luôn luôn",
   "Không bao giờ"
  ],
  "a": 0,
  "e": "beq khi bằng nhau sẽ bỏ qua add. Khác nhau mới đi tiếp xuống add.",
  "ex": "Nếu hai nguồn là 2 và 3, add tính 0+0.",
  "d": [
   "beq khi bằng nhau sẽ bỏ qua add. Khác nhau mới đi tiếp xuống add.",
   "Nhánh đúng sẽ bỏ qua lệnh gán.",
   "Hai nguồn bằng nhau là phản ví dụ.",
   "Hai nguồn khác nhau là phản ví dụ.",
   "Đề đủ dữ kiện để chọn «Khi $s1 khác $s2». beq khi bằng nhau sẽ bỏ qua add. Khác nhau mới đi tiếp xuống add."
  ],
  "ref": "Bài tự soạn · src/extra.txt · loops1 · Tham khảo Chapter 9.2 - MIPS II - More Instructions.pptx · Slide 26–40",
  "lesson": "mips-loops",
  "study": {
   "prerequisites": [
    "beq chuyển đến nhãn khi hai nguồn bằng nhau, không lấy nhánh khi khác nhau.",
    "$zero đọc luôn là 0; add $s0,$zero,$zero tính 0+0 và ghi $s0=0.",
    "Không delay slot nghĩa nhánh được lấy có thể bỏ qua ngay lệnh đứng sau nó."
   ],
   "steps": [
    "Nếu $s1=$s2, beq đi thẳng tới Exit, nằm sau lệnh add.",
    "Khi ấy add bị bỏ qua và không đặt lại $s0.",
    "Nếu $s1≠$s2, beq không nhảy và chương trình đi xuống add.",
    "add ghi 0+0=0 vào $s0 khi $s1 khác $s2."
   ],
   "check": "Thử $s0 ban đầu=9: với $s1=$s2=2, $s0 vẫn 9; với $s1=2,$s2=3, $s0 thành 0.",
   "pitfall": "Đừng áp delay slot cổ điển vào đề đã ghi không delay slot; nếu áp sẽ sai kết luận về add."
  }
 },
 {
  "id": "loops2",
  "c": 9,
  "p": 3,
  "t": "Bắt đầu với a=3. Vòng lặp cho i từ 0 đến 9, mỗi lượt cộng 5 vào a. Kết quả?",
  "o": [
   "53",
   "50",
   "48",
   "58"
  ],
  "a": 0,
  "e": "Mười lượt thêm 50 vào giá trị gốc 3.",
  "ex": "Lập bảng giá trị 3, 8, 13,…, 53.",
  "d": [
   "Mười lượt thêm 50 vào giá trị gốc 3.",
   "Quên giá trị đầu.",
   "Chạy thiếu một lượt.",
   "Chạy thừa một lượt.",
   "Đề đủ dữ kiện để chọn «53». Mười lượt thêm 50 vào giá trị gốc 3."
  ],
  "ref": "Bài tự soạn · src/extra.txt · loops2 · Tham khảo Chapter 9.2 - MIPS II - More Instructions.pptx · Slide 26–40",
  "lesson": "mips-loops",
  "study": {
   "prerequisites": [
    "Khoảng số nguyên từ 0 đến 9 kể cả hai đầu có 9−0+1=10 giá trị.",
    "Mỗi lượt cộng 5 làm a tăng đúng 5 so với giá trị trước lượt đó."
   ],
   "steps": [
    "Đếm i=0,1,...,9 được mười lượt.",
    "Tổng phần tăng là 10×5=50.",
    "Cộng giá trị ban đầu a=3: 3+50=53.",
    "Kết quả cuối là a=53."
   ],
   "check": "Sau lượt thứ 9, a=3+9×5=48; lượt cuối i=9 thêm 5 thành 53, khớp tổng mười lượt.",
   "pitfall": "50 quên a ban đầu; 48 chỉ tính chín lượt."
  }
 },
 {
  "id": "loops3",
  "c": 9,
  "p": 4,
  "t": "Mảng 40 word MIPS32 bắt đầu ở địa chỉ 1000. A[39] bắt đầu tại đâu?",
  "o": [
   "1156",
   "1160",
   "1039",
   "1159"
  ],
  "a": 0,
  "e": "Mỗi word chiếm 4 byte, lấy 1000 + 39 × 4.",
  "ex": "Phần tử cuối chiếm byte 1156 đến 1159.",
  "d": [
   "Mỗi word chiếm 4 byte, lấy 1000 + 39 × 4.",
   "Đây là ngay sau mảng.",
   "Đã coi word là byte.",
   "Đây là byte cuối chứ không phải byte đầu.",
   "Đề đủ dữ kiện để chọn «1156». Mỗi word chiếm 4 byte, lấy 1000 + 39 × 4."
  ],
  "ref": "Bài tự soạn · src/extra.txt · loops3 · Tham khảo Chapter 9.2 - MIPS II - More Instructions.pptx · Slide 26–40",
  "lesson": "mips-addressing",
  "study": {
   "prerequisites": [
    "Word MIPS32 dài 32 bit, tương đương 4 byte.",
    "Mảng bắt đầu ở A[0]; địa chỉ đầu A[i] bằng base cộng i lần kích thước phần tử."
   ],
   "steps": [
    "Chỉ số cần lấy là 39; đây là phần tử thứ 40 vì bắt đầu từ 0.",
    "Độ dời từ A[0] là 39×4=156 byte.",
    "Địa chỉ đầu A[39]=1000+156=1156.",
    "Phần tử này bắt đầu ở 1156 và trải tới byte 1159."
   ],
   "check": "Cả mảng chiếm 40×4=160 byte, từ 1000 đến 1159; word cuối bắt đầu bốn byte trước mốc sau mảng 1160, tức 1156.",
   "pitfall": "1160 là địa chỉ ngay sau mảng; 1159 là byte cuối của A[39], không phải địa chỉ bắt đầu."
  }
 },
 {
  "id": "loops4",
  "c": 9,
  "p": 4,
  "t": "$t1=20, $t2=10. Loop cộng 10 vào $t2, giảm $t1 một đơn vị rồi beq $t1, $zero, Loop. Không delay slot. Cuối cùng $t2 bằng?",
  "o": [
   "20",
   "210",
   "10",
   "200"
  ],
  "a": 0,
  "e": "Sau một lượt, $t1=19 khác 0 nên beq không quay lại.",
  "ex": "Đổi beq thành bne mới có 20 lượt.",
  "d": [
   "Sau một lượt, $t1=19 khác 0 nên beq không quay lại.",
   "Đã đọc nhầm beq thành bne.",
   "Bỏ mất lượt đầu.",
   "Đếm sai số lượt và quên giá trị gốc.",
   "Đề đủ dữ kiện để chọn «20». Sau một lượt, $t1=19 khác 0 nên beq không quay lại."
  ],
  "ref": "Bài tự soạn · src/extra.txt · loops4 · Tham khảo Chapter 9.2 - MIPS II - More Instructions.pptx · Slide 26–40",
  "lesson": "mips-loops",
  "study": {
   "prerequisites": [
    "beq chỉ lấy nhánh khi hai giá trị bằng nhau.",
    "Giá trị đem so sánh là giá trị sau các lệnh cập nhật trước nhánh trong cùng lượt."
   ],
   "steps": [
    "Khởi tạo $t1=20,$t2=10 rồi vào thân Loop lần đầu.",
    "Cộng 10 vào $t2: 10+10=20.",
    "Giảm $t1: 20−1=19.",
    "Kiểm tra beq $t1,$zero,Loop: 19≠0 nên không quay lại.",
    "Thoát sau đúng một lượt, $t2=20."
   ],
   "check": "Điều kiện quay lại đã sai ngay lần đầu, nên không có đường thực hiện lượt thứ hai; 210 chỉ có thể xuất hiện nếu đổi điều kiện để chạy đủ 20 lượt.",
   "pitfall": "Tên nhãn Loop không buộc chương trình lặp 20 lần; đọc nhầm beq thành bne sẽ chọn sai 210."
  }
 },
 {
  "id": "loops5",
  "c": 9,
  "p": 4,
  "t": "Bắt đầu i=0, tổng=0. Mỗi vòng cộng i vào tổng rồi tăng i, lặp nếu i khác 4. Tổng cuối?",
  "o": [
   "6",
   "10",
   "4",
   "3"
  ],
  "a": 0,
  "e": "Cộng 0+1+2+3 rồi thoát khi i tăng đến 4.",
  "ex": "Tính tiền bốn món giá 0, 1, 2, 3.",
  "d": [
   "Cộng 0+1+2+3 rồi thoát khi i tăng đến 4.",
   "Đã cộng luôn 4.",
   "Đây là biến đếm lúc thoát.",
   "Đây là số hạng cuối.",
   "Đề đủ dữ kiện để chọn «6». Cộng 0+1+2+3 rồi thoát khi i tăng đến 4."
  ],
  "ref": "Bài tự soạn · src/extra.txt · loops5 · Tham khảo Chapter 9.2 - MIPS II - More Instructions.pptx · Slide 26–40",
  "lesson": "mips-loops",
  "study": {
   "prerequisites": [
    "Một lượt cộng giá trị i hiện tại rồi mới tăng i theo thứ tự đề cho.",
    "Điều kiện i khác 4 được kiểm tra sau khi tăng; khi i=4 thì vòng thoát."
   ],
   "steps": [
    "Bắt đầu i=0,tổng=0; cộng 0 được 0 rồi tăng i=1, tiếp tục.",
    "Lượt i=1 cho tổng=1 rồi i=2; lượt i=2 cho tổng=3 rồi i=3.",
    "Lượt i=3 cho tổng=6 rồi tăng i=4.",
    "Vì 4 không khác 4, vòng thoát trước khi cộng 4; tổng cuối bằng 6."
   ],
   "check": "Tập số hạng là 0,1,2,3; dùng công thức 4×(4−1)/2=6 cho cùng kết quả.",
   "pitfall": "10 là tổng có thêm 4, nhưng 4 chỉ là giá trị bộ đếm lúc thoát."
  }
 },
 {
  "id": "loops6",
  "c": 9,
  "p": 4,
  "t": "Chạy 3 lệnh khởi tạo, sau đó 4 lượt mỗi lượt gồm add, addi, bne. Số lệnh động khi bỏ qua delay slot?",
  "o": [
   "15",
   "6",
   "12",
   "14"
  ],
  "a": 0,
  "e": "3 + 4 × 3 = 15. Nhánh cuối không quay lại nhưng vẫn chạy.",
  "ex": "Đếm từng lần CPU thực hiện lệnh.",
  "d": [
   "3 + 4 × 3 = 15. Nhánh cuối không quay lại nhưng vẫn chạy.",
   "Đây là số dòng mã tĩnh.",
   "Bỏ khởi tạo.",
   "Quên lần kiểm tra cuối.",
   "Đề đủ dữ kiện để chọn «15». 3 + 4 × 3 = 15. Nhánh cuối không quay lại nhưng vẫn chạy."
  ],
  "ref": "Bài tự soạn · src/extra.txt · loops6 · Tham khảo Chapter 9.2 - MIPS II - More Instructions.pptx · Slide 26–40",
  "lesson": "mips-loops",
  "study": {
   "prerequisites": [
    "Số lệnh động đếm từng lần CPU thực hiện lệnh, kể cả cùng một dòng lặp lại.",
    "Một bne cuối vòng vẫn được thực hiện ở lần kiểm tra sai để thoát."
   ],
   "steps": [
    "Ba lệnh khởi tạo chạy một lần nên đóng góp 3.",
    "Mỗi lượt chạy add,addi,bne là 3 lệnh.",
    "Bốn lượt đóng góp 4×3=12 lệnh, bao gồm bne cuối không lấy nhánh.",
    "Tổng số lệnh động là 3+12=15."
   ],
   "check": "Đếm theo loại: 3 khởi tạo + 4 add + 4 addi + 4 bne = 15, khớp cách đếm theo lượt.",
   "pitfall": "14 đã bỏ lần bne cuối; 6 chỉ là số dòng mã tĩnh nếu ba lệnh khởi tạo đều khác dòng."
  }
 },
 {
  "id": "loops7",
  "c": 9,
  "p": 4,
  "t": "Chương trình chạy 11 lệnh một nhịp và 4 lệnh bne bốn nhịp. CPI bao nhiêu?",
  "o": [
   "1,8",
   "2,5",
   "1,4",
   "27"
  ],
  "a": 0,
  "e": "11 + 4 × 4 = 27 chu kỳ cho 15 lệnh.",
  "ex": "Ba lần chạy cùng dữ kiện tốn 81 nhịp cho 45 lệnh.",
  "d": [
   "11 + 4 × 4 = 27 chu kỳ cho 15 lệnh.",
   "Hai lớp không xuất hiện đều nhau.",
   "1,4 chỉ cho 21 nhịp.",
   "Đây là tổng chu kỳ.",
   "Đề đủ dữ kiện để chọn «1,8». 11 + 4 × 4 = 27 chu kỳ cho 15 lệnh."
  ],
  "ref": "Bài tự soạn · src/extra.txt · loops7 · Tham khảo Chapter 9.2 - MIPS II - More Instructions.pptx · Slide 26–40",
  "lesson": "mips-loops",
  "study": {
   "prerequisites": [
    "CPI là tổng số chu kỳ chia tổng số lệnh động.",
    "Các nhóm lệnh đóng góp số chu kỳ bằng số lần thực hiện nhân chu kỳ mỗi lần."
   ],
   "steps": [
    "Tổng số lệnh là 11+4=15.",
    "Nhóm một nhịp tốn 11×1=11 chu kỳ.",
    "Bốn bne tốn 4×4=16 chu kỳ; tổng 11+16=27.",
    "CPI=27/15=1,8."
   ],
   "check": "Mọi lệnh có ít nhất 1 chu kỳ, nền là 15; bốn bne thêm 3 chu kỳ mỗi lệnh nên thêm 12, tổng 27, chia 15 vẫn là 1,8.",
   "pitfall": "(1+4)/2=2,5 coi hai nhóm có cùng số lệnh, trong khi số lượng là 11 và 4."
  }
 },
 {
  "id": "loops8",
  "c": 9,
  "p": 4,
  "t": "Con trỏ bắt đầu tại base+10, mỗi lượt giảm 1 rồi bne so với base để quay lại. Có bao lần chạy bne và bao lần lấy nhánh?",
  "o": [
   "10 lần chạy, 9 lần lấy",
   "9 lần chạy, 9 lần lấy",
   "10 lần chạy, 10 lần lấy",
   "11 lần chạy, 10 lần lấy"
  ],
  "a": 0,
  "e": "Sau khi giảm, độ dời lần lượt là 9, 8,…, 0. Chỉ 0 không thỏa.",
  "ex": "Kiểm tra lần cuối vẫn tiêu tốn tài nguyên.",
  "d": [
   "Sau khi giảm, độ dời lần lượt là 9, 8,…, 0. Chỉ 0 không thỏa.",
   "Thiếu lần kiểm tra cuối.",
   "Nếu vẫn lấy lần thứ mười thì chưa thoát.",
   "Đã kiểm tra thêm trước khi vào thân vòng.",
   "Đề đủ dữ kiện để chọn «10 lần chạy, 9 lần lấy». Sau khi giảm, độ dời lần lượt là 9, 8,…, 0. Chỉ 0 không thỏa."
  ],
  "ref": "Bài tự soạn · src/extra.txt · loops8 · Tham khảo Chapter 9.2 - MIPS II - More Instructions.pptx · Slide 26–40",
  "lesson": "mips-loops",
  "study": {
   "prerequisites": [
    "bne được lấy khi hai giá trị so sánh khác nhau.",
    "Lần kiểm tra không lấy nhánh vẫn được tính là một lần chạy lệnh bne.",
    "Độ dời so với base là hiệu con trỏ trừ base."
   ],
   "steps": [
    "Ban đầu độ dời là 10; mỗi lượt giảm 1 trước khi kiểm tra.",
    "Các độ dời tại bne lần lượt là 9,8,7,6,5,4,3,2,1,0.",
    "Có mười giá trị nên bne được chạy 10 lần.",
    "Chín giá trị 9 đến 1 khác 0 nên lấy nhánh 9 lần; lần cuối 0 thì thoát.",
    "Kết quả là 10 lần chạy, 9 lần lấy nhánh."
   ],
   "check": "Để giảm độ dời từ 10 xuống 0 cần đúng 10 lần giảm; mỗi lần giảm đi kèm một bne, và chỉ bne cuối không quay lại.",
   "pitfall": "Không bỏ lần kiểm tra ở con trỏ=base; cũng không thêm kiểm tra trước lần giảm đầu tiên."
  }
 },
 {
  "id": "loops9",
  "c": 9,
  "p": 4,
  "t": "Hai lệnh khởi tạo, sau đó 10 lượt có ulw, add, addi, bne. Quy ước mỗi dòng là một lệnh, không delay slot. Tổng số lệnh?",
  "o": [
   "42",
   "40",
   "41",
   "6"
  ],
  "a": 0,
  "e": "Hai lệnh ngoài vòng cộng với 4 × 10 trong vòng.",
  "ex": "Nếu dịch giả lệnh thành nhiều lệnh thật, phải đếm lại theo mã máy.",
  "d": [
   "Hai lệnh ngoài vòng cộng với 4 × 10 trong vòng.",
   "Quên phần đầu.",
   "Bỏ lần bne cuối.",
   "Chỉ đếm số dòng tĩnh.",
   "Đề đủ dữ kiện để chọn «42». Hai lệnh ngoài vòng cộng với 4 × 10 trong vòng."
  ],
  "ref": "Bài tự soạn · src/extra.txt · loops9 · Tham khảo Chapter 9.2 - MIPS II - More Instructions.pptx · Slide 26–40",
  "lesson": "mips-loops",
  "study": {
   "prerequisites": [
    "Đề quy ước mỗi dòng, kể cả ulw, được đếm là một lệnh.",
    "Lệnh khởi tạo ngoài vòng chỉ chạy một lần; các dòng trong vòng chạy theo số lượt."
   ],
   "steps": [
    "Hai lệnh khởi tạo đóng góp 2 lần thực hiện.",
    "Mỗi lượt có ulw,add,addi,bne, tức 4 lệnh theo quy ước.",
    "Mười lượt tạo 10×4=40 lần thực hiện, kể cả bne cuối.",
    "Tổng số lệnh là 2+40=42."
   ],
   "check": "Đếm riêng 10 ulw + 10 add + 10 addi + 10 bne + 2 khởi tạo = 42, khớp phép nhân theo lượt.",
   "pitfall": "Không tự khai triển ulw thành nhiều lệnh máy khi đề đã quy ước mỗi dòng là một lệnh; 41 là bỏ bne cuối."
  }
 },
 {
  "id": "loops10",
  "c": 9,
  "p": 4,
  "t": "Mười lần đọc word không căn hàng, địa chỉ bắt đầu từ base+10 lùi từng byte tới base+1. Có bao nhiêu byte khác nhau được đọc?",
  "o": [
   "13",
   "40",
   "10",
   "12"
  ],
  "a": 0,
  "e": "Lần đầu đọc 4 byte, mỗi lần lùi chỉ bổ sung 1 byte mới. Tổng 4+9=13.",
  "ex": "Hợp các đoạn bao phủ từ độ dời 1 tới 13.",
  "d": [
   "Lần đầu đọc 4 byte, mỗi lần lùi chỉ bổ sung 1 byte mới. Tổng 4+9=13.",
   "Đã đếm cả các byte trùng.",
   "Đây là số vị trí bắt đầu.",
   "Trừ hai đầu mút mà chưa cộng 1.",
   "Đề đủ dữ kiện để chọn «13». Lần đầu đọc 4 byte, mỗi lần lùi chỉ bổ sung 1 byte mới. Tổng 4+9=13."
  ],
  "ref": "Bài tự soạn · src/extra.txt · loops10 · Tham khảo Chapter 9.2 - MIPS II - More Instructions.pptx · Slide 26–40",
  "lesson": "mips-addressing",
  "study": {
   "prerequisites": [
    "Mỗi word MIPS32 chiếm bốn byte liên tiếp kể từ địa chỉ đầu.",
    "Byte khác nhau được đếm theo hợp các vùng đọc, mỗi địa chỉ chỉ tính một lần.",
    "Đề cho phép đọc không căn hàng; không thay bằng giả thiết lw chỉ đọc địa chỉ chia hết cho 4."
   ],
   "steps": [
    "Lượt bắt đầu base+10 đọc các độ dời 10,11,12,13.",
    "Lượt sau bắt đầu base+9 đọc 9,10,11,12, chỉ bổ sung byte 9.",
    "Tiếp tục lùi từng byte đến lượt base+1, vùng cuối đọc 1,2,3,4.",
    "Hợp các vùng là mọi độ dời từ 1 đến 13, không có khoảng trống.",
    "Số byte khác nhau=13−1+1=13."
   ],
   "check": "Lần đầu có 4 byte mới, chín lần đọc sau mỗi lần thêm 1 byte thấp hơn: 4+9=13.",
   "pitfall": "10×4=40 là số byte tính cả lần đọc trùng, không phải số địa chỉ byte khác nhau."
  }
 },
 {
  "id": "stages1",
  "c": 12,
  "p": 4,
  "t": "Bốn lệnh độc lập, datapath đơn chu kỳ 100 MHz so với pipeline 5 tầng rỗng 500 MHz không stall. Thời gian tương ứng?",
  "o": [
   "40 ns và 16 ns",
   "40 ns và 8 ns",
   "4 ns và 8 ns",
   "40 ns và 40 ns"
  ],
  "a": 0,
  "e": "Đơn chu kỳ cần 4 × 10 ns. Pipeline cần (5+4−1) × 2 ns.",
  "ex": "Lệnh đầu pipeline xong ở 10 ns, ba lệnh tiếp thêm 6 ns.",
  "d": [
   "Đơn chu kỳ cần 4 × 10 ns. Pipeline cần (5+4−1) × 2 ns.",
   "Quên làm đầy.",
   "Đây là số nhịp chưa đổi thời gian.",
   "Giả sử pipeline không chồng lấp.",
   "Đề đủ dữ kiện để chọn «40 ns và 16 ns». Đơn chu kỳ cần 4 × 10 ns. Pipeline cần (5+4−1) × 2 ns."
  ],
  "ref": "Bài tự soạn · src/extra.txt · stages1 · Tham khảo Chapter 12 - Pipelining.pptx · Slide 46, 53, 63–70, 88",
  "lesson": "pipeline-clock-performance",
  "study": {
   "prerequisites": [
    "MHz là triệu chu kỳ mỗi giây; chu kỳ tính bằng ns bằng 1000 chia tần số MHz.",
    "Datapath đơn chu kỳ hoàn tất một lệnh mỗi chu kỳ dài, còn pipeline rỗng cần thêm số tầng trừ một nhịp để đi hết lượt chạy."
   ],
   "steps": [
    "100 MHz cho chu kỳ 1000/100=10 ns; bốn lệnh đơn chu kỳ cần 4×10=40 ns.",
    "500 MHz cho chu kỳ 1000/500=2 ns.",
    "Pipeline 5 tầng rỗng chạy 4 lệnh cần 5+4−1=8 nhịp, tức 8×2=16 ns.",
    "Chọn 40 ns và 16 ns theo đúng thứ tự hai máy."
   ],
   "check": "Pipeline hoàn tất bốn lệnh ở 10,12,14,16 ns; máy đơn chu kỳ hoàn tất ở 10,20,30,40 ns.",
   "pitfall": "4×2=8 ns chỉ đếm bốn lần đưa lệnh vào pipeline; lệnh cuối chưa tới WB khi nhịp thứ tư kết thúc."
  }
 },
 {
  "id": "stages2",
  "c": 12,
  "p": 3,
  "t": "IF lấy mã lệnh và MEM đọc dữ liệu cùng lúc qua một bộ nhớ chỉ có một cổng. Đây là gì?",
  "o": [
   "Xung đột cấu trúc",
   "RAW",
   "Xung đột điều khiển",
   "Hiện tượng tràn số"
  ],
  "a": 0,
  "e": "Hai yêu cầu cùng cần một tài nguyên không đủ cổng.",
  "ex": "Một cửa phục vụ hai người trong cùng một lượt.",
  "d": [
   "Hai yêu cầu cùng cần một tài nguyên không đủ cổng.",
   "Không hề yêu cầu kết quả của lệnh trước.",
   "Không có quyết định rẽ nhánh.",
   "Chưa thực hiện số học nào.",
   "Đề đủ dữ kiện để chọn «Xung đột cấu trúc». Hai yêu cầu cùng cần một tài nguyên không đủ cổng."
  ],
  "ref": "Bài tự soạn · src/extra.txt · stages2 · Tham khảo Chapter 12 - Pipelining.pptx · Slide 46, 53, 63–70, 88",
  "lesson": "pipeline-hazards",
  "study": {
   "prerequisites": [
    "Một cổng bộ nhớ trong mô hình này chỉ phục vụ một truy cập trong một thời điểm.",
    "Xung đột cấu trúc xảy ra khi các lệnh đồng thời cần chung tài nguyên mà phần cứng không đáp ứng đủ."
   ],
   "steps": [
    "IF yêu cầu đọc mã lệnh và MEM đồng thời yêu cầu đọc dữ liệu.",
    "Cả hai cùng tới một bộ nhớ chỉ có một cổng, nên không thể phục vụ đủ hai truy cập cùng lúc.",
    "Đây là Xung đột cấu trúc; cần chờ hoặc thêm khả năng truy cập như tách đường nhớ."
   ],
   "check": "Nếu có hai cổng độc lập hoặc hai bộ nhớ thích hợp cho hai yêu cầu thì xung đột này biến mất dù hai lệnh và các giá trị thanh ghi không đổi.",
   "pitfall": "Không gọi RAW chỉ vì có hai thao tác đọc: RAW đòi hỏi lệnh sau cần giá trị do lệnh trước ghi."
  }
 },
 {
  "id": "stages3",
  "c": 12,
  "p": 4,
  "t": "5 lệnh qua 5 tầng, lệnh 2 dùng ngay kết quả ALU của lệnh 1. Không forwarding, ghi WB nửa đầu và đọc ID nửa sau cùng nhịp, không nguy cơ khác. Cần mấy nhịp để đi hết 5 tầng?",
  "o": [
   "11",
   "9",
   "10",
   "12"
  ],
  "a": 0,
  "e": "ID của lệnh 2 đáng lẽ ở nhịp 3, phải đợi WB nhịp 5. Thêm 2 vào 9 nhịp lý tưởng.",
  "ex": "Nhịp 5 vừa ghi xong đã có thể đọc.",
  "d": [
   "ID của lệnh 2 đáng lẽ ở nhịp 3, phải đợi WB nhịp 5. Thêm 2 vào 9 nhịp lý tưởng.",
   "9 chưa đợi dữ liệu.",
   "10 chỉ chờ một nhịp.",
   "12 giả định phải đợi tới nhịp sau WB.",
   "Đề đủ dữ kiện để chọn «11». ID của lệnh 2 đáng lẽ ở nhịp 3, phải đợi WB nhịp 5. Thêm 2 vào 9 nhịp lý tưởng."
  ],
  "ref": "Bài tự soạn · src/extra.txt · stages3 · Tham khảo Chapter 12 - Pipelining.pptx · Slide 46, 53, 63–70, 88",
  "lesson": "pipeline-hazards",
  "study": {
   "prerequisites": [
    "Không forwarding nghĩa là lệnh dùng kết quả phải đợi đọc được giá trị mới từ tập thanh ghi.",
    "Ghi WB nửa đầu và đọc ID nửa sau cùng nhịp cho phép ID thấy ngay giá trị vừa được WB ghi trong nhịp đó."
   ],
   "steps": [
    "Lệnh 1 đi IF1, ID2, EX3, MEM4, WB5.",
    "Lệnh 2 đáng lẽ ID3 nhưng phải giữ ở ID trong nhịp 3 và 4, rồi đọc giá trị mới ở nửa sau nhịp 5.",
    "Nó tiếp tục EX6, MEM7, WB8; lịch bị kéo dài thêm 2 nhịp.",
    "Năm lệnh lý tưởng cần 5+5−1=9 nhịp, cộng 2 được 11; chọn 11."
   ],
   "check": "Khi không có nguy cơ khác, lệnh 3,4,5 lần lượt WB ở nhịp 9,10,11 sau WB8 của lệnh 2; mốc cuối xác nhận 11.",
   "pitfall": "Đợi tới ID6 sẽ thêm thừa một nhịp vì đề đã cho phép ghi rồi đọc trong cùng nhịp 5."
  }
 },
 {
  "id": "stages4",
  "c": 12,
  "p": 4,
  "t": "Pipeline rỗng 5 tầng có forwarding từ EX/MEM tới EX. 5 lệnh, chỉ có một phụ thuộc ALU sang ALU liền sau. Cần bao nhiêu nhịp?",
  "o": [
   "9",
   "10",
   "11",
   "25"
  ],
  "a": 0,
  "e": "Kết quả ALU có thể chuyển tới EX của lệnh kế mà không stall. 5+5−1=9.",
  "ex": "Hai bàn tính chuyển giấy trực tiếp cho nhau.",
  "d": [
   "Kết quả ALU có thể chuyển tới EX của lệnh kế mà không stall. 5+5−1=9.",
   "Một nhịp chờ thường gặp với load-use.",
   "Hai nhịp là mô hình không chuyển tiếp đang xét.",
   "Không hề cho lệnh chồng lấp.",
   "Đề đủ dữ kiện để chọn «9». Kết quả ALU có thể chuyển tới EX của lệnh kế mà không stall. 5+5−1=9."
  ],
  "ref": "Bài tự soạn · src/extra.txt · stages4 · Tham khảo Chapter 12 - Pipelining.pptx · Slide 46, 53, 63–70, 88",
  "lesson": "pipeline-hazards",
  "study": {
   "prerequisites": [
    "EX/MEM là thanh ghi pipeline giữ kết quả vừa được EX tạo ra.",
    "Forwarding EX/MEM tới EX đưa kết quả ALU của lệnh trước tới ALU lệnh sau ở chu kỳ kế."
   ],
   "steps": [
    "Với cặp ALU liền nhau, lệnh tạo kết quả ở EX nhịp 3.",
    "Cuối nhịp 3 kết quả được giữ trong EX/MEM; lệnh dùng cần nó ở EX nhịp 4, nên đường forwarding cấp kịp.",
    "Không cần stall cho phụ thuộc duy nhất này.",
    "Năm lệnh qua năm tầng cần 5+5−1=9 nhịp; chọn 9."
   ],
   "check": "Cặp đầu vẫn EX3 và EX4 rồi WB5 và WB6; các lệnh tiếp theo WB7, WB8, WB9, đúng lịch không chờ.",
   "pitfall": "Không áp dụng một nhịp chờ load-use cho cặp này: kết quả ALU có sớm hơn dữ liệu do lw đọc ở MEM."
  }
 },
 {
  "id": "stages5",
  "c": 12,
  "p": 4,
  "t": "Pipeline MIPS 5 tầng chuẩn có forwarding. 5 lệnh, duy nhất một lw ngay trước add dùng kết quả vừa nạp. Dữ liệu chỉ sẵn cuối MEM. Tổng số nhịp?",
  "o": [
   "10",
   "9",
   "11",
   "25"
  ],
  "a": 0,
  "e": "Load-use cần chờ một nhịp để dữ liệu tới EX. 9+1=10.",
  "ex": "Lệnh add cần dữ liệu đầu nhịp mà RAM chỉ trả cuối nhịp.",
  "d": [
   "Load-use cần chờ một nhịp để dữ liệu tới EX. 9+1=10.",
   "Bỏ qua lần chờ.",
   "Thừa một nhịp khi có forwarding đầy đủ.",
   "Đây là chạy nối tiếp.",
   "Đề đủ dữ kiện để chọn «10». Load-use cần chờ một nhịp để dữ liệu tới EX. 9+1=10."
  ],
  "ref": "Bài tự soạn · src/extra.txt · stages5 · Tham khảo Chapter 12 - Pipelining.pptx · Slide 46, 53, 63–70, 88",
  "lesson": "pipeline-hazards",
  "study": {
   "prerequisites": [
    "Load-use là cặp lw rồi lệnh kế dùng ngay giá trị vừa nạp.",
    "Trong MIPS năm tầng chuẩn ở đề, dữ liệu lw chỉ có cuối MEM; forwarding không đưa giá trị về một thời điểm sớm hơn lúc nó được tạo ra."
   ],
   "steps": [
    "Lấy cặp phụ thuộc ở đầu lịch để xét: lw có EX3 và MEM4, nên dữ liệu chỉ có cuối nhịp 4.",
    "Nếu không chờ, add cần dữ liệu ở EX4, quá sớm so với lúc MEM4 trả dữ liệu.",
    "Chèn một bubble để add thực hiện EX5 và nhận dữ liệu đã sẵn qua forwarding.",
    "Năm lệnh cần 9 nhịp lý tưởng cộng 1 nhịp chờ bằng 10; chọn 10."
   ],
   "check": "Ở lịch minh họa, lw WB5, add EX5/MEM6/WB7, các lệnh còn lại WB8,WB9,WB10; dời vị trí cặp trong năm lệnh vẫn chỉ thêm một nhịp.",
   "pitfall": "Có forwarding không đồng nghĩa không chờ: đường truyền không thể đưa dữ liệu cuối nhịp 4 tới đầu nhịp 4."
  }
 },
 {
  "id": "stages6",
  "c": 12,
  "p": 4,
  "t": "Khởi tạo bộ đếm 10 bằng 1 lệnh. Mỗi vòng giảm và bne cho đến khi 0 rồi chạy thêm 1 lệnh. Pipeline 5 tầng, chỉ tính số nhịp lý tưởng trước mọi phạt nhánh. Cần bao nhiêu?",
  "o": [
   "26",
   "22",
   "24",
   "25"
  ],
  "a": 0,
  "e": "1+10 × 2+1=22 lệnh. Thêm 4 nhịp làm đầy.",
  "ex": "Chi phí chờ thực tế sẽ cộng sau khi biết cách xử lý nhánh.",
  "d": [
   "1+10 × 2+1=22 lệnh. Thêm 4 nhịp làm đầy.",
   "Thiếu làm đầy.",
   "Bỏ hai lệnh ngoài vòng.",
   "Thiếu một lần kiểm tra hoặc một lệnh ngoài vòng.",
   "Đề đủ dữ kiện để chọn «26». 1+10 × 2+1=22 lệnh. Thêm 4 nhịp làm đầy."
  ],
  "ref": "Bài tự soạn · src/extra.txt · stages6 · Tham khảo Chapter 12 - Pipelining.pptx · Slide 46, 53, 63–70, 88",
  "lesson": "pipeline-overlap-time",
  "study": {
   "prerequisites": [
    "Lệnh động là mỗi lần một lệnh được thực thi, kể cả khi cùng dòng lệnh được lặp nhiều lần.",
    "Lịch pipeline lý tưởng bỏ các nhịp chờ và phạt nhánh; pipeline rỗng năm tầng thêm bốn nhịp ngoài số lệnh động."
   ],
   "steps": [
    "Khởi tạo từ 10, giảm trước rồi bne: các giá trị sau giảm lần lượt là 9,8,7,6,5,4,3,2,1,0, nên có 10 vòng.",
    "Mỗi vòng thực hiện một lệnh giảm và một bne, tổng 10×2=20 lệnh động trong vòng.",
    "Cộng một lệnh khởi tạo và một lệnh sau vòng: n=1+20+1=22.",
    "Chỉ tính lý tưởng nên số nhịp là 22+5−1=26; chọn 26."
   ],
   "check": "Bne thực hiện 10 lần: 9 lần lấy nhánh và lần cuối không lấy nhánh. Cộng 10 giảm, 10 bne và 2 lệnh ngoài vòng xác nhận 22 lệnh, rồi 4 nhịp đi hết dây chuyền.",
   "pitfall": "Đừng bỏ bne cuối vì nó không lấy nhánh; cũng không cộng phạt nhánh khi đề chưa yêu cầu lịch thực tế."
  }
 },
 {
  "id": "trace1",
  "c": 13,
  "p": 4,
  "t": "Cache trực tiếp 32 byte, block 8 byte, địa chỉ byte 32 bit. Số bit tag, index, offset lần lượt?",
  "o": [
   "27, 2, 3",
   "27, 3, 2",
   "24, 5, 3",
   "29, 0, 3"
  ],
  "a": 0,
  "e": "Có 4 dòng nên cần 2 bit index. 8 byte trong block cần 3 bit offset. Tag còn 27 bit.",
  "ex": "Địa chỉ 36 có tag 1, dòng 0, offset 4.",
  "d": [
   "Có 4 dòng nên cần 2 bit index. 8 byte trong block cần 3 bit offset. Tag còn 27 bit.",
   "Đảo số bit dòng và độ dời.",
   "Dùng số byte cache thay vì số dòng.",
   "Coi như ánh xạ đầy đủ.",
   "Đề đủ dữ kiện để chọn «27, 2, 3». Có 4 dòng nên cần 2 bit index. 8 byte trong block cần 3 bit offset. Tag còn 27 bit."
  ],
  "ref": "Bài tự soạn · src/extra.txt · trace1 · Tham khảo Chapter 13.1 - Cache Part I.pptx · Slide 56–64",
  "lesson": "memory-cache-mapping",
  "study": {
   "prerequisites": [
    "Dung lượng dữ liệu cache chia kích thước block cho số dòng.",
    "Offset chọn byte trong block, index chọn dòng trực tiếp, tag là phần bit địa chỉ còn lại.",
    "Hai vị trí cần 1 bit, bốn vị trí cần 2 bit, tám vị trí cần 3 bit."
   ],
   "steps": [
    "Cache có 32/8=4 dòng.",
    "Mỗi block 8=2^3 byte nên offset cần 3 bit.",
    "Bốn dòng bằng 2^2 nên index cần 2 bit.",
    "Tag=32−2−3=27 bit; theo thứ tự đề hỏi chọn 27,2,3."
   ],
   "check": "Tách địa chỉ 36: block=36//8=4, offset=4, index=4 mod 4=0, tag=4//4=1; ghép (1×4+0)×8+4=36.",
   "pitfall": "Số 32 byte là dung lượng cache, còn 32 bit là độ rộng địa chỉ; lấy log2(32 byte) làm index sẽ bỏ quên block."
  }
 },
 {
  "id": "trace2",
  "c": 13,
  "p": 4,
  "t": "Cache trực tiếp 4 dòng, block 8 byte, đầu tiên rỗng. Đọc địa chỉ byte 4 rồi 0. Kết quả?",
  "o": [
   "Miss rồi hit",
   "Hai miss",
   "Hai hit",
   "Hit rồi miss"
  ],
  "a": 0,
  "e": "Cả hai ở block 0, lần đọc đầu kéo luôn các byte 0–7 vào cache.",
  "ex": "Đọc một trang sách rồi đọc lại dòng phía trên cùng trang.",
  "d": [
   "Cả hai ở block 0, lần đọc đầu kéo luôn các byte 0–7 vào cache.",
   "Hai địa chỉ khác nhau vẫn có thể chung block.",
   "Cache rỗng nên lần đầu phải miss.",
   "Sau lần đầu block vẫn còn.",
   "Đề đủ dữ kiện để chọn «Miss rồi hit». Cả hai ở block 0, lần đọc đầu kéo luôn các byte 0–7 vào cache."
  ],
  "ref": "Bài tự soạn · src/extra.txt · trace2 · Tham khảo Chapter 13.1 - Cache Part I.pptx · Slide 56–64",
  "lesson": "memory-cache-traces",
  "study": {
   "prerequisites": [
    "Block 8 byte gom các địa chỉ 0–7 thành block 0, 8–15 thành block 1, cứ thế tiếp tục.",
    "Cache rỗng có các dòng chưa hợp lệ; lần miss đọc sẽ nạp cả block theo mô hình của đề."
   ],
   "steps": [
    "Địa chỉ 4 có block=4//8=0 và offset=4; cache rỗng nên miss.",
    "Nạp block 0 gồm byte 0–7 vào dòng 0 vì 0 mod 4=0.",
    "Địa chỉ 0 cũng có block=0//8=0, offset=0; dòng 0 vẫn giữ đúng block nên hit.",
    "Chọn kết quả miss rồi hit."
   ],
   "check": "So bằng khoảng địa chỉ: cả 4 lẫn 0 đều nằm trong đoạn 0≤địa chỉ≤7 đã được nạp ở lượt đầu.",
   "pitfall": "Địa chỉ byte khác nhau vẫn có thể dùng chung một block; không tự đếm thành hai miss."
  }
 },
 {
  "id": "trace3",
  "c": 13,
  "p": 4,
  "t": "Cache trực tiếp 4 dòng, block 8 byte, lúc đầu rỗng. Đọc 20, 16, 0, 4, 52, 16, 20 theo địa chỉ byte. Có bao nhiêu hit?",
  "o": [
   "3",
   "2",
   "4",
   "5"
  ],
  "a": 0,
  "e": "Dãy block là 2,2,0,0,6,2,2. Kết quả M H M H M M H. Block 6 đẩy block 2 khỏi dòng 2.",
  "ex": "Đọc lại 16 sau 52 phải nạp lại cả block.",
  "d": [
   "Dãy block là 2,2,0,0,6,2,2. Kết quả M H M H M M H. Block 6 đẩy block 2 khỏi dòng 2.",
   "Bỏ sót hit ở lần cuối.",
   "Đếm nhầm bốn miss thành hit.",
   "Bỏ cả hai lần thay nhau ở dòng 2.",
   "Đề đủ dữ kiện để chọn «3». Dãy block là 2,2,0,0,6,2,2. Kết quả M H M H M M H. Block 6 đẩy block 2 khỏi dòng 2."
  ],
  "ref": "Bài tự soạn · src/extra.txt · trace3 · Tham khảo Chapter 13.1 - Cache Part I.pptx · Slide 56–64",
  "lesson": "memory-cache-traces",
  "study": {
   "prerequisites": [
    "Chia nguyên địa chỉ cho 8 cho số block; lấy block mod 4 cho dòng trực tiếp.",
    "Một dòng chỉ giữ một block; nạp block mới vào dòng đã dùng sẽ thay block cũ.",
    "Hit cần đúng block còn ở cache ngay trước lượt đọc, không chỉ từng xuất hiện trong quá khứ."
   ],
   "steps": [
    "Chia 20,16,0,4,52,16,20 cho 8 lấy phần nguyên, được block 2,2,0,0,6,2,2.",
    "Lượt 1 đọc block 2: miss và nạp dòng 2; lượt 2 đọc lại block 2: hit.",
    "Lượt 3 đọc block 0: miss và nạp dòng 0; lượt 4 đọc lại block 0: hit.",
    "Lượt 5 đọc block 6: 6 mod 4=2, miss và đẩy block 2; lượt 6 cần block 2 nên miss và đẩy block 6.",
    "Lượt 7 đọc block 2 vừa nạp nên hit; toàn dãy M,H,M,H,M,M,H có 3 hit, chọn 3."
   ],
   "check": "Các lượt hit là vị trí 2,4,7; bốn lượt còn lại là miss, nên 3+4=7 lượt. Cuối dãy dòng 0 giữ block 0 và dòng 2 giữ block 2.",
   "pitfall": "Địa chỉ 16 đã đọc ở lượt 2 nhưng block của nó bị 52 đẩy ra ở lượt 5; lượt 6 không được tính hit."
  }
 },
 {
  "id": "trace4",
  "c": 13,
  "p": 4,
  "t": "Cache trực tiếp 4 dòng, block 8 byte. Sau khi cả hai block chứa địa chỉ byte 4 và 36 đã được đọc ít nhất một lần, các lượt đọc luân phiên tiếp tục đẩy nhau dù còn dòng trống. Những miss lặp lại này thuộc loại nào?",
  "o": [
   "Conflict miss",
   "Cold miss",
   "Chỉ do thiếu tổng dung lượng",
   "Page fault"
  ],
  "a": 0,
  "e": "Hai block 0 và 4 cùng vào dòng 0. Những dòng khác không thể chứa chúng theo quy tắc ánh xạ.",
  "ex": "Cho phép hai đường trong cùng tập có thể giữ cả hai.",
  "d": [
   "Hai block 0 và 4 cùng vào dòng 0. Những dòng khác không thể chứa chúng theo quy tắc ánh xạ.",
   "Cold chỉ nói lần gặp block đầu tiên.",
   "Cache có thể chứa bốn block nhưng chỉ cần hai.",
   "Không liên quan trang vắng mặt trong RAM.",
   "Đề đủ dữ kiện để chọn «Conflict miss». Hai block 0 và 4 cùng vào dòng 0. Những dòng khác không thể chứa chúng theo quy tắc ánh xạ."
  ],
  "ref": "Bài tự soạn · src/extra.txt · trace4 · Tham khảo Chapter 13.1 - Cache Part I.pptx · Slide 56–64",
  "lesson": "memory-cache-traces",
  "study": {
   "prerequisites": [
    "Cold miss là lần đầu tiên gặp một block trong vết truy cập.",
    "Conflict miss xảy ra do các block tranh vị trí bắt buộc dù cache đủ tổng chỗ chứa chúng.",
    "Cache trực tiếp bốn dòng đặt block b tại dòng b mod 4."
   ],
   "steps": [
    "Địa chỉ 4 thuộc block 4//8=0; địa chỉ 36 thuộc block 36//8=4.",
    "Hai block đều vào dòng 0 vì 0 mod 4=0 và 4 mod 4=0.",
    "Sau khi mỗi block đã được đọc lần đầu, đọc luân phiên 4,36 tiếp tục thay block 0 bằng 4 rồi thay 4 bằng 0.",
    "Cache chứa được bốn block trong khi chỉ cần giữ hai; nguyên nhân là tranh dòng chứ không thiếu tổng dung lượng.",
    "Chọn conflict miss vì các miss lặp lại do hai block tranh cùng dòng."
   ],
   "check": "Nếu cho phép đặt block ở bất kỳ dòng nào với cùng dung lượng, block 0 và 4 cùng tồn tại sau hai lần nạp và các lượt sau đều hit; sự khác biệt do ánh xạ trực tiếp.",
   "pitfall": "Lần đầu đọc địa chỉ 36 vẫn là cold miss của block 4, dù không phải lần truy cập đầu tiên của toàn dãy."
  }
 },
 {
  "id": "addr1",
  "c": 1,
  "p": 4,
  "t": "Máy dùng 20 bit địa chỉ, mỗi mã chỉ một ô nhớ. Có bao nhiêu ô?",
  "o": [
   "1 048 576",
   "20",
   "1024",
   "1 048 575"
  ],
  "a": 0,
  "e": "Mỗi bit có hai lựa chọn độc lập, nên có 2²⁰ mã.",
  "ex": "Mã nhỏ nhất là 0 và lớn nhất là 1 048 575.",
  "d": [
   "Mỗi bit có hai lựa chọn độc lập, nên có 2²⁰ mã.",
   "20 là độ rộng.",
   "Mới dùng 10 bit.",
   "Đây là địa chỉ lớn nhất, chưa tính ô 0.",
   "Đề đủ dữ kiện để chọn «1 048 576». Mỗi bit có hai lựa chọn độc lập, nên có 2²⁰ mã."
  ],
  "ref": "Bài tự soạn · src/extra.txt · addr1 · Tham khảo Chuong_1_Cac_he_thong_so_dem.pdf · Trang 26, bài 16a",
  "lesson": "numbers-capacity",
  "study": {
   "prerequisites": [
    "Bit địa chỉ là một vị trí 0 hoặc 1 trong mã chọn ô nhớ.",
    "Các bit độc lập tạo 2ⁿ mã khác nhau với n bit.",
    "Số ô đếm cả ô mang địa chỉ 0."
   ],
   "steps": [
    "Có 20 bit, mỗi bit có 2 khả năng nên có 2²⁰ mã.",
    "Tách 2²⁰ = 2¹⁰ × 2¹⁰ = 1024 × 1024.",
    "1024 × 1024 = 1 048 576.",
    "Mỗi mã chọn một ô, vậy có 1 048 576 ô."
   ],
   "check": "Địa chỉ chạy từ 0 đến 1 048 575, số ô là 1 048 575 − 0 + 1 = 1 048 576.",
   "pitfall": "Trả lời 1 048 575 là địa chỉ lớn nhất; hoặc tự gắn đơn vị byte dù chưa biết kích thước một ô."
  }
 },
 {
  "id": "addr2",
  "c": 1,
  "p": 3,
  "t": "Viết đầy đủ địa chỉ 20 bit bằng hex cần mấy chữ số?",
  "o": [
   "5",
   "4",
   "8",
   "20"
  ],
  "a": 0,
  "e": "Mỗi chữ số hex thay được bốn bit. 20/4=5.",
  "ex": "Địa chỉ cao nhất là FFFFF.",
  "d": [
   "Mỗi chữ số hex thay được bốn bit. 20/4=5.",
   "Bốn chữ số chỉ đủ 16 bit.",
   "Tám chữ số đủ 32 bit.",
   "Đây là số chữ số nếu viết nhị phân.",
   "Đề đủ dữ kiện để chọn «5». Mỗi chữ số hex thay được bốn bit. 20/4=5."
  ],
  "ref": "Bài tự soạn · src/extra.txt · addr2 · Tham khảo Chuong_1_Cac_he_thong_so_dem.pdf · Trang 26, bài 16b",
  "lesson": "numbers-octhex",
  "study": {
   "prerequisites": [
    "Một chữ số hex ghi được đúng một nhóm 4 bit.",
    "Viết đầy đủ địa chỉ nghĩa là giữ đủ số hàng kể cả các số 0 đầu."
   ],
   "steps": [
    "Địa chỉ có 20 vị trí nhị phân.",
    "Chia thành nhóm 4 bit: 20 ÷ 4 = 5 nhóm.",
    "Mỗi nhóm viết một chữ số hex nên cần 5 chữ số."
   ],
   "check": "Năm chữ số FFFFF ứng với 5 × 4 = 20 bit toàn 1. Bốn chữ số chỉ có 4 × 4 = 16 bit, thiếu 4 bit.",
   "pitfall": "Lấy 20 ÷ 8 vì nhầm một chữ số hex với một byte."
  }
 },
 {
  "id": "addr3",
  "c": 1,
  "p": 4,
  "t": "Đánh địa chỉ từ 0. Ô thứ 256, tính ô đầu là thứ nhất, có địa chỉ hex nào?",
  "o": [
   "0xFF",
   "0x100",
   "0xFE",
   "0x256"
  ],
  "a": 0,
  "e": "Số thứ tự 256 tương ứng chỉ số 255. 15 × 16+15=255.",
  "ex": "Ô thứ nhất ở 0, ô thứ hai ở 1.",
  "d": [
   "Số thứ tự 256 tương ứng chỉ số 255. 15 × 16+15=255.",
   "Đây là ô thứ 257.",
   "Đây là ô thứ 255.",
   "Đã ghép chữ số thập phân với tiền tố hex.",
   "Đề đủ dữ kiện để chọn «0xFF». Số thứ tự 256 tương ứng chỉ số 255. 15 × 16+15=255."
  ],
  "ref": "Bài tự soạn · src/extra.txt · addr3 · Tham khảo Chuong_1_Cac_he_thong_so_dem.pdf · Trang 26, bài 16c",
  "lesson": "numbers-capacity",
  "study": {
   "prerequisites": [
    "Số thứ tự bắt đầu ở 1 còn địa chỉ trong đề bắt đầu ở 0.",
    "Tiền tố 0x chỉ cách viết hệ 16.",
    "Chữ F trong hex có giá trị 15."
   ],
   "steps": [
    "Ô thứ nhất có địa chỉ 0 nên ô thứ 256 có địa chỉ 256 − 1 = 255.",
    "Chia 255 cho 16: 255 = 16 × 15 + 15.",
    "Thương 15 viết F, dư 15 cũng viết F.",
    "Địa chỉ là FF₁₆ hay 0xFF; chọn 0xFF."
   ],
   "check": "FF₁₆ = 15 × 16 + 15 = 240 + 15 = 255; thêm 1 để lấy số thứ tự được 256.",
   "pitfall": "Chọn 0x100 vì đổi số thứ tự 256 trực tiếp, quên trừ 1 trước."
  }
 },
 {
  "id": "gray1",
  "c": 1,
  "p": 3,
  "t": "Từ Gray phản xạ chuẩn n bit, tạo dãy n+1 bit thế nào?",
  "o": [
   "Thêm 0 trước dãy gốc và thêm 1 trước dãy đảo thứ tự, rồi ghép",
   "Lặp nguyên hai nửa giống nhau",
   "Đếm nhị phân tự nhiên",
   "Chỉ đảo mọi bit của dãy cũ"
  ],
  "a": 0,
  "e": "Hai mã ở chỗ nối chỉ khác tiền tố mới. Trong mỗi nửa, quan hệ kề vẫn giữ.",
  "ex": "Từ 0,1 tạo 00,01,11,10.",
  "d": [
   "Hai mã ở chỗ nối chỉ khác tiền tố mới. Trong mỗi nửa, quan hệ kề vẫn giữ.",
   "Tại chỗ nối có thể đổi nhiều bit.",
   "01 sang 10 đổi hai bit.",
   "Không tăng độ dài mã.",
   "Đề đủ dữ kiện để chọn «Thêm 0 trước dãy gốc và thêm 1 trước dãy đảo thứ tự, rồi ghép». Hai mã ở chỗ nối chỉ khác tiền tố mới. Trong mỗi nửa, quan hệ kề vẫn giữ."
  ],
  "ref": "Bài tự soạn · src/extra.txt · gray1 · Tham khảo Chapter 1.2 - Number systems and Codes.pptx · Slide 55–57",
  "lesson": "numbers-codes",
  "study": {
   "prerequisites": [
    "Gray phản xạ chuẩn có các mã kề nhau chỉ khác một bit.",
    "Tiền tố là bit thêm ở đầu một mã.",
    "Đảo thứ tự dãy là đọc các mã từ cuối về đầu, không phải đảo từng bit."
   ],
   "steps": [
    "Lấy dãy Gray n bit theo thứ tự cũ và thêm 0 trước mỗi mã để tạo nửa đầu.",
    "Đọc dãy n bit theo thứ tự ngược rồi thêm 1 trước mỗi mã để tạo nửa sau.",
    "Ghép nửa đầu với nửa sau để được dãy n + 1 bit.",
    "Ví dụ từ 0, 1: nửa đầu 00, 01; nửa sau 11, 10; ghép 00, 01, 11, 10."
   ],
   "check": "Ở chỗ nối, 01 và 11 có cùng phần đuôi 1 và chỉ khác tiền tố. Trong mỗi nửa, các phần đuôi vẫn là mã kề nhau của dãy cũ.",
   "pitfall": "Đảo từng bit của dãy cũ thay vì đảo thứ tự các phần tử, hoặc quên thêm tiền tố mới."
  }
 },
 {
  "id": "gray2",
  "c": 1,
  "p": 2,
  "t": "Mã Excess-3 của chữ số thập phân 6 là gì?",
  "o": [
   "1001",
   "0110",
   "0011",
   "1100"
  ],
  "a": 0,
  "e": "Cộng 3 trước khi viết nhị phân 4 bit. 6+3=9.",
  "ex": "Đảo 1001 được 0110, là mã Excess-3 của 3, phần bù 9 của 6.",
  "d": [
   "Cộng 3 trước khi viết nhị phân 4 bit. 6+3=9.",
   "Đây là BCD 8421 của 6.",
   "Đây là Excess-3 của 0.",
   "Đây là Excess-3 của 9.",
   "Đề đủ dữ kiện để chọn «1001». Cộng 3 trước khi viết nhị phân 4 bit. 6+3=9."
  ],
  "ref": "Bài tự soạn · src/extra.txt · gray2 · Tham khảo Chapter 1.2 - Number systems and Codes.pptx · Slide 55–57",
  "lesson": "numbers-codes",
  "study": {
   "prerequisites": [
    "Excess-3 mã hóa một chữ số bằng cách cộng 3 rồi viết nhị phân 4 bit.",
    "Bốn trọng số của một nhóm 4 bit là 8, 4, 2, 1."
   ],
   "steps": [
    "Chữ số đề cho là 6, cộng độ lệch 3: 6 + 3 = 9.",
    "Tách 9 = 8 + 1.",
    "Ở các hàng 8, 4, 2, 1, các bit là 1, 0, 0, 1.",
    "Chọn mã Excess-3 là 1001."
   ],
   "check": "Giải mã ngược: 1001₂ = 8 + 1 = 9; 9 − 3 = 6, đúng chữ số ban đầu.",
   "pitfall": "Chọn 0110 vì viết nhị phân của 6 trước khi cộng độ lệch 3."
  }
 },
 {
  "id": "digits1",
  "c": 1,
  "p": 3,
  "t": "Giá trị không dấu lớn nhất với 8 bit là bao nhiêu?",
  "o": [
   "255",
   "256",
   "127",
   "128"
  ],
  "a": 0,
  "e": "2⁸ mã tính cả 0, nên số lớn nhất là 2⁸−1.",
  "ex": "Có 256 ghế đánh số 0 đến 255.",
  "d": [
   "2⁸ mã tính cả 0, nên số lớn nhất là 2⁸−1.",
   "Đây là số mẫu khác nhau.",
   "127 là giới hạn dương nếu dùng bù hai.",
   "128 là giá trị khi chỉ bật bit cao nhất.",
   "Đề đủ dữ kiện để chọn «255». 2⁸ mã tính cả 0, nên số lớn nhất là 2⁸−1."
  ],
  "ref": "Bài tự soạn · src/extra.txt · digits1 · Tham khảo Chuong_1_Cac_he_thong_so_dem.pdf · Trang 25, bài 3",
  "lesson": "numbers-capacity",
  "study": {
   "prerequisites": [
    "8 bit có 2⁸ mẫu khác nhau.",
    "Số không dấu dùng cả 8 bit cho giá trị và bắt đầu từ 0."
   ],
   "steps": [
    "Tính số mẫu: 2⁸ = 256.",
    "Vì số đầu tiên là 0, số lớn nhất bằng số mẫu trừ 1.",
    "256 − 1 = 255; chọn 255."
   ],
   "check": "Bật tất cả 8 bit: 128 + 64 + 32 + 16 + 8 + 4 + 2 + 1 = 255.",
   "pitfall": "Chọn 256 là số lượng mẫu hoặc 127 là giới hạn dương của bù 2."
  }
 },
 {
  "id": "digits2",
  "c": 1,
  "p": 3,
  "t": "Thanh ghi không dấu 16 bit chứa số lớn nhất nào?",
  "o": [
   "65535",
   "65536",
   "32767",
   "255"
  ],
  "a": 0,
  "e": "Lấy 2¹⁶ trừ 1 vì bắt đầu đếm từ 0.",
  "ex": "Viết hex là FFFF.",
  "d": [
   "Lấy 2¹⁶ trừ 1 vì bắt đầu đếm từ 0.",
   "Đây là số lượng mã.",
   "Đây là giới hạn dương của bù hai 16 bit.",
   "Chỉ sử dụng tám bit.",
   "Đề đủ dữ kiện để chọn «65535». Lấy 2¹⁶ trừ 1 vì bắt đầu đếm từ 0."
  ],
  "ref": "Bài tự soạn · src/extra.txt · digits2 · Tham khảo Chuong_1_Cac_he_thong_so_dem.pdf · Trang 25, bài 3",
  "lesson": "numbers-capacity",
  "study": {
   "prerequisites": [
    "Thanh ghi 16 bit chứa đúng 16 chữ số nhị phân.",
    "Giá trị không dấu lớn nhất với n bit là 2ⁿ − 1."
   ],
   "steps": [
    "Số mẫu của 16 bit là 2¹⁶ = 256 × 256 = 65 536.",
    "Dải không dấu bắt đầu ở 0 nên lấy 65 536 − 1.",
    "Kết quả 65 535; chọn 65535."
   ],
   "check": "FFFF₁₆ có 4 × 4 = 16 bit toàn 1; 15 × 4096 + 15 × 256 + 15 × 16 + 15 = 61 440 + 3840 + 240 + 15 = 65 535.",
   "pitfall": "Chọn 32 767 vì tự dành một bit làm dấu dù đề nói không dấu."
  }
 },
 {
  "id": "digits3",
  "c": 1,
  "p": 3,
  "t": "Sau 177 trong hệ bát phân là số nào?",
  "o": [
   "200",
   "178",
   "180",
   "1000"
  ],
  "a": 0,
  "e": "Cộng 1 vào 7 tạo 0 và nhớ 1. Hai hàng 7 đều chuyển nhớ.",
  "ex": "177₈ = 127₁₀, tăng một thành 128₁₀.",
  "d": [
   "Cộng 1 vào 7 tạo 0 và nhớ 1. Hai hàng 7 đều chuyển nhớ.",
   "Không có chữ số 8 trong bát phân.",
   "Hàng thứ hai cũng không thể có 8.",
   "1000₈ bằng 512, vượt quá xa.",
   "Đề đủ dữ kiện để chọn «200». Cộng 1 vào 7 tạo 0 và nhớ 1. Hai hàng 7 đều chuyển nhớ."
  ],
  "ref": "Bài tự soạn · src/extra.txt · digits3 · Tham khảo Chuong_1_Cac_he_thong_so_dem.pdf · Trang 25, bài 8",
  "lesson": "numbers-octhex",
  "study": {
   "prerequisites": [
    "Bát phân không có chữ số 8.",
    "Trong một cột bát phân, 7 + 1 = 10₈ nên viết 0 nhớ 1."
   ],
   "steps": [
    "Cộng 1 vào hàng đơn vị của 177₈: 7 + 1 = 8₁₀, viết 0 nhớ 1.",
    "Hàng 8: 7 + 1 nhớ = 8₁₀, lại viết 0 nhớ 1.",
    "Hàng 64: 1 + 1 nhớ = 2, viết 2.",
    "Ghép được 200₈; chọn 200."
   ],
   "check": "177₈ = 64 + 56 + 7 = 127; 200₈ = 2 × 64 = 128; 128 − 127 = 1.",
   "pitfall": "Viết 178 vì dùng quy tắc chữ số hệ 10 cho hệ 8."
  }
 },
 {
  "id": "digits4",
  "c": 1,
  "p": 3,
  "t": "Cần tối thiểu mấy bit nhị phân không dấu để ghi mọi số từ 0 tới 999?",
  "o": [
   "10",
   "9",
   "12",
   "1000"
  ],
  "a": 0,
  "e": "2⁹ chỉ là 512, còn 2¹⁰ bằng 1024 đủ chỗ.",
  "ex": "Còn dư 24 mã từ 1000 tới 1023.",
  "d": [
   "2⁹ chỉ là 512, còn 2¹⁰ bằng 1024 đủ chỗ.",
   "Chỉ ghi đến 511.",
   "Đủ chỗ nhưng chưa tối thiểu.",
   "Đây là số giá trị, không phải số bit.",
   "Đề đủ dữ kiện để chọn «10». 2⁹ chỉ là 512, còn 2¹⁰ bằng 1024 đủ chỗ."
  ],
  "ref": "Bài tự soạn · src/extra.txt · digits4 · Tham khảo Chuong_1_Cac_he_thong_so_dem.pdf · Trang 26, bài 12a",
  "lesson": "numbers-capacity",
  "study": {
   "prerequisites": [
    "Các số nguyên từ 0 tới 999 có 1000 giá trị.",
    "n bit không dấu tạo được 2ⁿ mẫu, từ 0 đến 2ⁿ − 1."
   ],
   "steps": [
    "Đếm số cần chứa: 999 − 0 + 1 = 1000.",
    "9 bit có 2⁹ = 512 mẫu, chỉ ghi đến 511 nên không đủ.",
    "10 bit có 2¹⁰ = 1024 mẫu, ghi đến 1023 nên chứa được 999.",
    "Vì 9 bit thiếu còn 10 bit đủ, tối thiểu là 10 bit."
   ],
   "check": "1024 − 1000 = 24 mẫu dư, ứng với các số từ 1000 đến 1023.",
   "pitfall": "Chọn 12 theo BCD dù đề hỏi nhị phân không dấu thuần."
  }
 },
 {
  "id": "digits5",
  "c": 1,
  "p": 3,
  "t": "Dùng BCD 8421 cố định cho ba chữ số từ 000 tới 999 cần mấy bit?",
  "o": [
   "12",
   "10",
   "9",
   "16"
  ],
  "a": 0,
  "e": "Bốn bit mỗi chữ số, nhân ba bằng 12.",
  "ex": "999 chuyển thành 1001 1001 1001.",
  "d": [
   "Bốn bit mỗi chữ số, nhân ba bằng 12.",
   "10 bit đủ cho nhị phân thuần.",
   "Ba bit không biểu diễn được chữ số 9.",
   "16 bit đủ chỗ bốn chữ số.",
   "Đề đủ dữ kiện để chọn «12». Bốn bit mỗi chữ số, nhân ba bằng 12."
  ],
  "ref": "Bài tự soạn · src/extra.txt · digits5 · Tham khảo Chuong_1_Cac_he_thong_so_dem.pdf · Trang 26, bài 12b",
  "lesson": "numbers-bcd",
  "study": {
   "prerequisites": [
    "BCD 8421 mã hóa mỗi chữ số thập phân bằng một nhóm 4 bit.",
    "Cố định ba chữ số nghĩa là giữ cả các số 0 đầu như trong 007."
   ],
   "steps": [
    "Các số 000 đến 999 đều được giữ đúng ba vị trí chữ số.",
    "Mỗi vị trí cần 4 bit BCD.",
    "Tổng số bit là 3 × 4 = 12; chọn 12."
   ],
   "check": "999 viết 1001 1001 1001, gồm 3 nhóm, mỗi nhóm 4 bit: 4 + 4 + 4 = 12 bit.",
   "pitfall": "Chọn 10 vì đó là độ rộng tối thiểu của nhị phân thuần cho 1000 giá trị, không phải độ rộng BCD."
  }
 },
 {
  "id": "digits6",
  "c": 1,
  "p": 2,
  "t": "8 byte chứa mấy bit?",
  "o": [
   "64",
   "8",
   "16",
   "256"
  ],
  "a": 0,
  "e": "Mỗi byte gồm 8 bit, lấy 8 × 8.",
  "ex": "Tám hàng, mỗi hàng tám bóng đèn.",
  "d": [
   "Mỗi byte gồm 8 bit, lấy 8 × 8.",
   "8 bit chỉ là một byte.",
   "16 bit là hai byte.",
   "256 là số mẫu của một byte.",
   "Đề đủ dữ kiện để chọn «64». Mỗi byte gồm 8 bit, lấy 8 × 8."
  ],
  "ref": "Bài tự soạn · src/extra.txt · digits6 · Tham khảo Chuong_1_Cac_he_thong_so_dem.pdf · Trang 26, bài 14a",
  "lesson": "numbers-capacity",
  "study": {
   "prerequisites": [
    "Một byte chứa 8 bit.",
    "Đổi byte sang bit là đếm 8 bit cho mỗi byte."
   ],
   "steps": [
    "Dung lượng đề cho là 8 byte.",
    "Mỗi byte gồm 8 bit nên tính 8 byte × 8 bit/byte.",
    "8 × 8 = 64; đơn vị kết quả là bit, chọn 64."
   ],
   "check": "Chia ngược 64 bit ÷ 8 bit/byte = 8 byte, đúng đề.",
   "pitfall": "Trả lời 8 vì giữ nguyên con số mà không đổi đơn vị."
  }
 },
 {
  "id": "digits7",
  "c": 1,
  "p": 3,
  "t": "Bốn byte không dấu có giá trị hex lớn nhất nào?",
  "o": [
   "FFFFFFFF",
   "FFFF",
   "FFFFFFFFFFFFFFFF",
   "100000000"
  ],
  "a": 0,
  "e": "32 bit tương ứng tám chữ số hex, mỗi chữ số tối đa F.",
  "ex": "Một byte FF, bốn byte ghép bốn nhóm FF.",
  "d": [
   "32 bit tương ứng tám chữ số hex, mỗi chữ số tối đa F.",
   "Đây là hai byte.",
   "Đây là tám byte.",
   "Mẫu này cần 33 bit.",
   "Đề đủ dữ kiện để chọn «FFFFFFFF». 32 bit tương ứng tám chữ số hex, mỗi chữ số tối đa F."
  ],
  "ref": "Bài tự soạn · src/extra.txt · digits7 · Tham khảo Chuong_1_Cac_he_thong_so_dem.pdf · Trang 26, bài 14b",
  "lesson": "numbers-capacity",
  "study": {
   "prerequisites": [
    "Một byte gồm 8 bit, tương ứng hai chữ số hex.",
    "Một chữ số hex lớn nhất là F, ứng với nhóm 1111.",
    "Số không dấu lớn nhất có tất cả bit bằng 1."
   ],
   "steps": [
    "Bốn byte có 4 × 8 = 32 bit.",
    "32 bit viết bằng 32 ÷ 4 = 8 chữ số hex.",
    "Để giá trị lớn nhất, cả tám chữ số đều là F.",
    "Ghép FF FF FF FF thành FFFFFFFF; chọn chuỗi này."
   ],
   "check": "FFFFFFFF₁₆ = 2³² − 1 = 4 294 967 295. Số 100000000₁₆ = 2³² cần 33 bit nên vượt bốn byte.",
   "pitfall": "Chọn FFFF do nhầm mỗi byte chỉ ứng với một chữ số hex."
  }
 },
 {
  "id": "digits8",
  "c": 1,
  "p": 3,
  "t": "Ba byte BCD 8421 đóng gói, không bit dấu, chứa số lớn nhất nào?",
  "o": [
   "999999",
   "999",
   "16 777 215",
   "FFFFFF"
  ],
  "a": 0,
  "e": "24 bit chứa sáu nhóm bốn bit. Mỗi nhóm cao nhất là 9.",
  "ex": "Byte 10011001 chứa hai chữ số 9.",
  "d": [
   "24 bit chứa sáu nhóm bốn bit. Mỗi nhóm cao nhất là 9.",
   "Chỉ dùng một chữ số mỗi byte nên lãng phí nửa dung lượng.",
   "Đây là tối đa của nhị phân thuần 24 bit.",
   "F không hợp lệ trong BCD 8421.",
   "Đề đủ dữ kiện để chọn «999999». 24 bit chứa sáu nhóm bốn bit. Mỗi nhóm cao nhất là 9."
  ],
  "ref": "Bài tự soạn · src/extra.txt · digits8 · Tham khảo Chuong_1_Cac_he_thong_so_dem.pdf · Trang 26, bài 14c",
  "lesson": "numbers-bcd",
  "study": {
   "prerequisites": [
    "BCD đóng gói dùng mỗi nhóm 4 bit cho một chữ số, hai chữ số trong một byte.",
    "Chữ số BCD lớn nhất là 9, mã 1001.",
    "Không bit dấu nghĩa là toàn bộ 24 bit đều dùng cho các chữ số."
   ],
   "steps": [
    "Ba byte chứa 3 × 8 = 24 bit.",
    "Chia thành nhóm 4 bit: 24 ÷ 4 = 6 chữ số BCD.",
    "Để số lớn nhất, đặt cả sáu chữ số bằng 9.",
    "Kết quả 999999; chọn 999999."
   ],
   "check": "999999 có mã 1001 1001 1001 1001 1001 1001, đúng 6 × 4 = 24 bit = 3 byte.",
   "pitfall": "Chọn FFFFFF hay 16 777 215 là giới hạn nhị phân thuần 24 bit; F không là chữ số BCD."
  }
 },
 {
  "id": "digits9",
  "c": 1,
  "p": 2,
  "t": "Chuỗi HELLO trong ASCII, viết từng byte theo hệ hex, là gì?",
  "o": [
   "48 45 4C 4C 4F",
   "68 65 6C 6C 6F",
   "48 45 4C 4F",
   "72 69 76 76 79"
  ],
  "a": 0,
  "e": "Chữ H là 0x48, E là 0x45, L là 0x4C và O là 0x4F.",
  "ex": "Hai chữ L liên tiếp nên 4C xuất hiện hai lần.",
  "d": [
   "Chữ H là 0x48, E là 0x45, L là 0x4C và O là 0x4F.",
   "Đây là hello viết thường.",
   "Đã thiếu một chữ L.",
   "Đó là các giá trị thập phân, đề yêu cầu hex.",
   "Đề đủ dữ kiện để chọn «48 45 4C 4C 4F». Chữ H là 0x48, E là 0x45, L là 0x4C và O là 0x4F."
  ],
  "ref": "Bài tự soạn · src/extra.txt · digits9 · Tham khảo Chuong_1_Cac_he_thong_so_dem.pdf · Trang 26, bài 15",
  "lesson": "numbers-codes",
  "study": {
   "prerequisites": [
    "ASCII gán một giá trị số cho mỗi ký tự; chữ hoa khác chữ thường.",
    "Viết từng byte bằng hex dùng hai chữ số hệ 16.",
    "Hai lần xuất hiện cùng ký tự vẫn cần hai byte riêng."
   ],
   "steps": [
    "Tra mã ASCII chữ hoa: H = 72, E = 69, L = 76, O = 79 trong hệ 10.",
    "Đổi H: 72 = 4 × 16 + 8 → 48; E: 69 = 4 × 16 + 5 → 45.",
    "Đổi L: 76 = 4 × 16 + 12 → 4C; O: 79 = 4 × 16 + 15 → 4F.",
    "Giữ thứ tự H, E, L, L, O nên ghi 48 45 4C 4C 4F."
   ],
   "check": "Chuỗi có năm chữ nên kết quả có năm byte; 4C xuất hiện hai lần đúng hai chữ L. Các mã 68 65 6C 6C 6F là hello viết thường.",
   "pitfall": "Chọn 72 69 76 76 79, đúng mã số nhưng vẫn đang ghi hệ 10 thay vì hex."
  }
 },
 {
  "id": "latch1",
  "c": 6,
  "p": 4,
  "t": "Bộ đếm nhị phân từ 0 đến 9 cần tối thiểu mấy flip-flop?",
  "o": [
   "4",
   "3",
   "9",
   "10"
  ],
  "a": 0,
  "e": "Ba bit chỉ cho 8 trạng thái. Bốn bit cho 16 trạng thái, dùng 10 và xử lý 6 trạng thái dư.",
  "ex": "Đồng hồ đếm hàng đơn vị giây từ 0 tới 9.",
  "d": [
   "Ba bit chỉ cho 8 trạng thái. Bốn bit cho 16 trạng thái, dùng 10 và xử lý 6 trạng thái dư.",
   "Ba bit không biểu diễn được 8 và 9.",
   "Chín là giá trị lớn nhất cần đếm, không phải số bit tối thiểu.",
   "Mười là số trạng thái cần dùng, không phải số flip-flop tối thiểu. Mã one-hot có thể dùng 10 flip-flop, mỗi trạng thái ứng với một bit bật.",
   "Chọn «4» vì 2³=8<10≤16=2⁴. Kết quả này dùng mã nhị phân thông thường, với các giá trị từ 0000 đến 1001."
  ],
  "ref": "Bài tự soạn · src/extra.txt · latch1 · Tham khảo chuong5_Mach-tuan-tu_.pdf · Trang 97–98, bài 11–12 và 17–23",
  "lesson": "circuits-registers-counters",
  "study": {
   "prerequisites": [
    "Đếm từ 0 tới 9 bao gồm cả hai đầu nên có 10 trạng thái.",
    "n flip-flop mã hóa nhị phân thông thường chứa tối đa 2ⁿ trạng thái.",
    "Số tối thiểu là số bit nhỏ nhất vẫn biểu diễn đủ mọi trạng thái cần dùng."
   ],
   "steps": [
    "Đếm số trạng thái cần có: 9−0+1=10.",
    "Thử 3 flip-flop: 2³=8, chỉ có mã 000 đến 111, thiếu số 8 và 9.",
    "Thử 4 flip-flop: 2⁴=16, đủ 10 trạng thái và dư 16−10=6 mã.",
    "Chọn «4», tức bốn flip-flop."
   ],
   "check": "Viết mã lớn nhất cần dùng: 9=1001₂ có bốn chữ số nhị phân, trực tiếp chứng tỏ ba bit không đủ và bốn bit đủ.",
   "pitfall": "Không lấy 9 là số bit, cũng không lấy 10 trạng thái thành 10 flip-flop; mã one-hot là một cách mã hóa khác, không phải yêu cầu tối thiểu ở đây."
  }
 },
 {
  "id": "latch2",
  "c": 6,
  "p": 3,
  "t": "Bộ đếm xuống modulo 10 đang ở 0000. Sau xung tiếp theo, mã nhị phân hợp lệ là gì?",
  "o": [
   "1001",
   "1111",
   "0001",
   "1010"
  ],
  "a": 0,
  "e": "Đếm lùi từ 0 sẽ quay về 9 trong chu trình 10 trạng thái.",
  "ex": "Như vòng số cơ, xoay lùi sau số 0 sẽ gặp số 9.",
  "d": [
   "Đếm lùi từ 0 sẽ quay về 9 trong chu trình 10 trạng thái.",
   "Đó là quay vòng theo modulo 16.",
   "Đây là đếm lên.",
   "10 nằm ngoài dãy 0 đến 9.",
   "Đề đủ dữ kiện để chọn «1001». Đếm lùi từ 0 sẽ quay về 9 trong chu trình 10 trạng thái."
  ],
  "ref": "Bài tự soạn · src/extra.txt · latch2 · Tham khảo chuong5_Mach-tuan-tu_.pdf · Trang 97–98, bài 11–12 và 17–23",
  "lesson": "circuits-registers-counters",
  "study": {
   "prerequisites": [
    "Modulo 10 nghĩa là bộ đếm dùng chu trình 10 giá trị từ 0 đến 9.",
    "Đếm xuống giảm một đơn vị và từ 0 quay về giá trị cuối chu trình.",
    "Mã bốn bit b3b2b1b0 có các trọng số 8,4,2,1 từ trái sang phải."
   ],
   "steps": [
    "Đọc mã hiện tại 0000₂=0.",
    "Đếm xuống một lần cho 0−1=−1; quay vòng modulo 10 được −1+10=9.",
    "Đổi 9 thành 8+1, nên mã bốn bit là 1001.",
    "Chọn «1001»."
   ],
   "check": "Viết đoạn chu trình giảm 2→1→0→9→8: trạng thái sau 0 đúng là 9, còn 1111=15 không thuộc chu trình 0–9.",
   "pitfall": "Trừ 1 trên bốn bit rồi lấy 1111 là quay vòng modulo 16; đề yêu cầu modulo 10 nên phải về 1001."
  }
 },
 {
  "id": "latch3",
  "c": 6,
  "p": 3,
  "t": "Bộ đếm lên modulo 8 đang ở 111. Sau một cạnh kích hoạt sẽ thành gì?",
  "o": [
   "000",
   "001",
   "1000",
   "110"
  ],
  "a": 0,
  "e": "Sau 7 quay lại 0. Bộ đếm 3 bit chỉ giữ ba bit thấp.",
  "ex": "Cộng 1 vào 111 được 1000, bỏ bit nhớ ra ngoài.",
  "d": [
   "Sau 7 quay lại 0. Bộ đếm 3 bit chỉ giữ ba bit thấp.",
   "Phải thêm hai nhịp mới đến 1.",
   "Không có bit thứ tư để giữ.",
   "Đây là giảm một.",
   "Đề đủ dữ kiện để chọn «000». Sau 7 quay lại 0. Bộ đếm 3 bit chỉ giữ ba bit thấp."
  ],
  "ref": "Bài tự soạn · src/extra.txt · latch3 · Tham khảo chuong5_Mach-tuan-tu_.pdf · Trang 97–98, bài 11–12 và 17–23",
  "lesson": "circuits-registers-counters",
  "study": {
   "prerequisites": [
    "Modulo 8 có tám trạng thái từ 0 đến 7.",
    "111₂=4+2+1=7.",
    "Thanh trạng thái ba bit chỉ giữ ba vị trí, nên không giữ được bit thứ tư khi tràn."
   ],
   "steps": [
    "Đổi trạng thái 111₂ thành 7.",
    "Đếm lên một lần: 7+1=8.",
    "Lấy modulo 8 được 0; viết bằng đúng ba bit là 000.",
    "Chọn «000»."
   ],
   "check": "Cộng trực tiếp nhị phân 111+1=1000; giữ ba bit thấp cho 000, khớp phép quay vòng số học.",
   "pitfall": "Không chọn 1000 vì bộ đếm chỉ có ba bit trạng thái; bit tràn không tạo thêm flip-flop."
  }
 },
 {
  "id": "latch4",
  "c": 6,
  "p": 3,
  "t": "Bộ đếm nhị phân modulo 5 dùng số bit tối thiểu. Còn dư bao nhiêu trạng thái?",
  "o": [
   "3",
   "2",
   "4",
   "5"
  ],
  "a": 0,
  "e": "Ba bit cho 8 trạng thái, dùng 5 nên còn 3.",
  "ex": "Nếu đếm từ 0 đến 4, các mã 101, 110, 111 chưa dùng.",
  "d": [
   "Ba bit cho 8 trạng thái, dùng 5 nên còn 3.",
   "Hai bit thậm chí không đủ đếm.",
   "Bốn là giá trị cuối trong dãy.",
   "Năm là số trạng thái đã dùng.",
   "Đề đủ dữ kiện để chọn «3». Ba bit cho 8 trạng thái, dùng 5 nên còn 3."
  ],
  "ref": "Bài tự soạn · src/extra.txt · latch4 · Tham khảo chuong5_Mach-tuan-tu_.pdf · Trang 97–98, bài 11–12 và 17–23",
  "lesson": "circuits-registers-counters",
  "study": {
   "prerequisites": [
    "Bộ đếm modulo 5 cần năm trạng thái trong chu trình.",
    "Sức chứa của n bit nhị phân là 2ⁿ trạng thái.",
    "Trạng thái dư là mã có thể biểu diễn nhưng không được dùng trong chu trình mong muốn."
   ],
   "steps": [
    "Hai bit có 2²=4 trạng thái, chưa đủ cho modulo 5.",
    "Ba bit có 2³=8 trạng thái, là số bit tối thiểu đủ dùng.",
    "Lấy sức chứa trừ số dùng: 8−5=3 trạng thái dư.",
    "Chọn «3»."
   ],
   "check": "Nếu dùng các mã 000,001,010,011,100 cho số 0–4 thì còn đúng 101,110,111, đếm được ba mã chưa dùng.",
   "pitfall": "Đề hỏi số trạng thái dư, không hỏi số bit; cả hai tình cờ cùng bằng 3 trong bài này nhưng cách tính khác nhau."
  }
 },
 {
  "id": "latch5",
  "c": 6,
  "p": 4,
  "t": "Thanh ghi dịch phải ba bit ban đầu 000. Nạp vào bên trái lần lượt 1,1,0,0,1. Sau năm nhịp có gì?",
  "o": [
   "100",
   "001",
   "110",
   "011"
  ],
  "a": 0,
  "e": "Trạng thái sau từng nhịp là 100, 110, 011, 001, 100.",
  "ex": "Mỗi nhịp, bit bên phải rời hàng và một bit mới vào bên trái.",
  "d": [
   "Trạng thái sau từng nhịp là 100, 110, 011, 001, 100.",
   "Mới tới nhịp thứ tư.",
   "Đây là sau hai nhịp.",
   "Đây là sau ba nhịp.",
   "Đề đủ dữ kiện để chọn «100». Trạng thái sau từng nhịp là 100, 110, 011, 001, 100."
  ],
  "ref": "Bài tự soạn · src/extra.txt · latch5 · Tham khảo chuong5_Mach-tuan-tu_.pdf · Trang 97–98, bài 11–12 và 17–23",
  "lesson": "circuits-registers-counters",
  "study": {
   "prerequisites": [
    "Thanh ghi ba bit chỉ giữ đúng ba ô bit sau mỗi nhịp.",
    "Dịch phải đẩy bit cũ sang phải, bỏ bit phải nhất và nạp bit mới ở bên trái.",
    "Với mẫu q2q1q0 và bit vào x, mẫu kế tiếp là xq2q1."
   ],
   "steps": [
    "Nhịp 1 nạp 1: 000→100; nhịp 2 nạp 1: 100→110.",
    "Nhịp 3 nạp 0: 110→011, giữ đúng ba bit.",
    "Nhịp 4 nạp 0: 011→001.",
    "Nhịp 5 nạp 1: 001→100; chọn «100»."
   ],
   "check": "Sau ít nhất ba nhịp, ba ô giữ ba bit mới nhất theo thứ tự mới nhất đến cũ hơn. Các bit nhịp 5,4,3 là 1,0,0 nên kết quả 100.",
   "pitfall": "001 mới là kết quả sau bốn nhịp; hãy đánh số đủ năm bit vào, kể cả hai bit 0 liên tiếp."
  }
 },
 {
  "id": "latch6",
  "c": 6,
  "p": 4,
  "t": "Thanh ghi bốn bit bắt đầu 1101. Mỗi lần dịch phải, bit mới vào bên trái. Nạp lần lượt 1,0,1,1. Kết quả?",
  "o": [
   "1101",
   "1011",
   "0111",
   "1110"
  ],
  "a": 0,
  "e": "1101 đi qua 1110, 0111, 1011 rồi trở lại 1101.",
  "ex": "Sau bốn nhịp thì cả bốn bit cũ đã ra khỏi thanh ghi dù mẫu cuối tình cờ giống mẫu đầu.",
  "d": [
   "1101 đi qua 1110, 0111, 1011 rồi trở lại 1101.",
   "Đây là nhịp thứ ba.",
   "Đây là nhịp thứ hai.",
   "Đây là nhịp đầu tiên.",
   "Đề đủ dữ kiện để chọn «1101». 1101 đi qua 1110, 0111, 1011 rồi trở lại 1101."
  ],
  "ref": "Bài tự soạn · src/extra.txt · latch6 · Tham khảo chuong5_Mach-tuan-tu_.pdf · Trang 97–98, bài 11–12 và 17–23",
  "lesson": "circuits-registers-counters",
  "study": {
   "prerequisites": [
    "Thanh ghi bốn bit giữ bốn vị trí, bỏ bit phải nhất mỗi lần dịch phải.",
    "Bit mới đi vào bên trái, nên bit nhận sau sẽ đứng trái bit nhận trước.",
    "Sau bốn nhịp, thanh ghi bốn bit không còn bit dữ liệu ban đầu nào."
   ],
   "steps": [
    "Bắt đầu 1101, nhịp 1 nạp 1: mẫu mới 1110.",
    "Nhịp 2 nạp 0: 1110→0111.",
    "Nhịp 3 nạp 1: 0111→1011.",
    "Nhịp 4 nạp 1: 1011→1101; chọn «1101»."
   ],
   "check": "Bốn bit vào theo thời gian là 1,0,1,1. Đọc từ mới nhất về cũ nhất cho 1,1,0,1, đúng 1101, không cần dùng mẫu ban đầu.",
   "pitfall": "Mẫu cuối giống 1101 ban đầu chỉ là trùng hợp; dữ liệu ban đầu đã rời khỏi thanh ghi sau bốn nhịp."
  }
 },
 {
  "id": "combex1",
  "c": 5,
  "p": 4,
  "t": "Chỉ cho A đi qua khi B=0 và C=1. Các trường hợp khác đầu ra bằng 0. Chọn biểu thức.",
  "o": [
   "A·B′·C",
   "A·B·C",
   "A+B′+C",
   "A·B·C′"
  ],
  "a": 0,
  "e": "Để cho A đi qua, điều kiện cho phép phải bằng 1. Điều kiện ấy là B′·C.",
  "ex": "Thử 101, đầu ra bằng 1. Đổi B thành 1 thì đầu ra bị chặn.",
  "d": [
   "Để cho A đi qua, điều kiện cho phép phải bằng 1. Điều kiện ấy là B′·C.",
   "Nhánh này mở khi B=1.",
   "OR có thể tự bật ngay khi A=0.",
   "Đã đảo hai mức điều khiển.",
   "Đề đủ dữ kiện để chọn «A·B′·C». Để cho A đi qua, điều kiện cho phép phải bằng 1. Điều kiện ấy là B′·C."
  ],
  "ref": "Bài tự soạn · src/extra.txt · combex1 · Tham khảo Chuong-4_Mach-logic-to-hop.pdf · Trang 48, 51–52, bài 9, 10, 19",
  "lesson": "circuits-combinational",
  "study": {
   "prerequisites": [
    "NOT B, viết B′, bằng 1 đúng khi B=0.",
    "AND chỉ cho 1 khi tất cả điều kiện đầu vào cùng đúng.",
    "Cho A đi qua nghĩa là đầu ra bằng A, kể cả lúc A=0."
   ],
   "steps": [
    "Muốn cho phép khi B=0 thì dùng B′; muốn đồng thời C=1 thì dùng tích B′·C.",
    "Ghép dữ liệu A với tín hiệu cho phép được Y=A·B′·C.",
    "Khi B=0,C=1, tích điều khiển là 1 nên Y=A·1=A.",
    "Khi B=1 hoặc C=0, tích điều khiển là 0 nên Y=0; chọn «A·B′·C»."
   ],
   "check": "Kiểm đủ tám bộ ABC: chỉ 101 cho Y=1; 000,001,010,011,100,110,111 đều cho 0. Đó cũng là đầu ra của A·B′·C cho tám bộ.",
   "pitfall": "Dùng OR A+B′+C sẽ tự bật Y khi A=0,B=0,C=1, trong khi yêu cầu phải cho A=0 đi qua thành 0."
  }
 },
 {
  "id": "combex2",
  "c": 5,
  "p": 4,
  "t": "Nếu B=C, Y bằng A. Nếu B khác C, Y luôn bằng 1. Biểu thức đúng?",
  "o": [
   "A+(B⊕C)",
   "A·(B⊕C)",
   "A+(B XNOR C)",
   "A·B·C"
  ],
  "a": 0,
  "e": "B XOR C tạo 1 khi hai tín hiệu khác nhau. OR với A sẽ buộc Y lên 1, còn OR 0 giữ A.",
  "ex": "A=0, B=1, C=0 vẫn phải cho 1.",
  "d": [
   "B XOR C tạo 1 khi hai tín hiệu khác nhau. OR với A sẽ buộc Y lên 1, còn OR 0 giữ A.",
   "AND buộc Y bằng 0 nếu A=0.",
   "XNOR bật khi B=C, ngược điều kiện.",
   "Khi 010 cần 1 nhưng tích cho 0.",
   "Đề đủ dữ kiện để chọn «A+(B⊕C)». B XOR C tạo 1 khi hai tín hiệu khác nhau. OR với A sẽ buộc Y lên 1, còn OR 0 giữ A."
  ],
  "ref": "Bài tự soạn · src/extra.txt · combex2 · Tham khảo Chuong-4_Mach-logic-to-hop.pdf · Trang 48, 51–52, bài 9, 10, 19",
  "lesson": "circuits-combinational",
  "study": {
   "prerequisites": [
    "B⊕C bằng 1 khi B khác C và bằng 0 khi B=C.",
    "OR với 0 giữ nguyên bit: A OR 0=A; OR với 1 buộc kết quả bằng 1.",
    "XNOR bằng 1 khi hai bit giống nhau, ngược với XOR."
   ],
   "steps": [
    "Đặt X=B⊕C để nhận biết trường hợp B khác C.",
    "Nếu B=C thì X=0, yêu cầu Y=A được thực hiện bằng A OR 0.",
    "Nếu B khác C thì X=1, yêu cầu Y=1 được thực hiện bằng A OR 1.",
    "Ghép hai trường hợp thành Y=A+(B⊕C); chọn «A+(B⊕C)»."
   ],
   "check": "Khi A=0, các cặp BC=00,01,10,11 cần đầu ra 0,1,1,0. Khi A=1, cả bốn đầu ra đều là 1. Biểu thức đã chọn khớp đủ tám trường hợp.",
   "pitfall": "A·(B⊕C) sai ngay tại A=0,B=1,C=0 vì cho 0 trong khi đề bắt buộc 1; XNOR lại đảo điều kiện bằng/khác."
  }
 },
 {
  "id": "combex3",
  "c": 5,
  "p": 3,
  "t": "Trong bốn nhóm bit dưới đây, nhóm nào không biểu diễn được một chữ số BCD 8421?",
  "o": [
   "1010",
   "1001",
   "0101",
   "0000"
  ],
  "a": 0,
  "e": "Mỗi nhóm 4 bit chỉ biểu diễn một chữ số từ 0 đến 9. 1010 có giá trị 10.",
  "ex": "Muốn ghi số mười ở BCD, dùng 0001 0000.",
  "d": [
   "Mỗi nhóm 4 bit chỉ biểu diễn một chữ số từ 0 đến 9. 1010 có giá trị 10.",
   "1001 biểu diễn chữ số 9.",
   "0101 biểu diễn chữ số 5.",
   "0000 là số 0 hợp lệ.",
   "Đề đủ dữ kiện để chọn «1010». Mỗi nhóm 4 bit chỉ biểu diễn một chữ số từ 0 đến 9. 1010 có giá trị 10."
  ],
  "ref": "Bài tự soạn · src/extra.txt · combex3 · Tham khảo Chuong-4_Mach-logic-to-hop.pdf · Trang 48, 51–52, bài 9, 10, 19",
  "lesson": "circuits-combinational",
  "study": {
   "prerequisites": [
    "BCD 8421 dùng bốn bit để ghi một chữ số thập phân từ 0 đến 9.",
    "Bốn vị trí từ trái sang phải có trọng số 8,4,2,1.",
    "Mã nhị phân của một số và mã BCD của các chữ số số đó có thể khác nhau."
   ],
   "steps": [
    "Tính 1010: 1×8+0×4+1×2+0×1=10, lớn hơn chữ số tối đa 9.",
    "Tính 1001=8+1=9, hợp lệ.",
    "Tính 0101=4+1=5 và 0000=0, đều hợp lệ.",
    "Chọn «1010» vì mã này không biểu diễn được một chữ số BCD 8421."
   ],
   "check": "Các mã BCD một chữ số liên tiếp là 0000 đến 1001. Mã 1010 nằm ngay sau giới hạn; số thập phân 10 phải dùng hai nhóm 0001 0000.",
   "pitfall": "1010 vẫn là một số nhị phân hợp lệ bằng 10; nó chỉ không hợp lệ khi coi một nhóm bốn bit là một chữ số BCD."
  }
 },
 {
  "id": "base1-0",
  "c": 1,
  "p": 3,
  "t": "Đổi 10110 (cơ số 2) sang hệ cơ số 10. Chọn kết quả không dấu.",
  "o": [
   "22",
   "21",
   "23",
   "24"
  ],
  "a": 0,
  "e": "Tính từ hàng đơn vị bên phải. 1×16 + 1×4 + 1×2 = 22 trong hệ mười.",
  "ex": "Với 22 viên bi, chia theo nhóm 2 được 11 nhóm và dư 0. Chữ số cuối trong hệ 2 phải là 0.",
  "d": [
   "Tính từ hàng đơn vị bên phải. 1×16 + 1×4 + 1×2 = 22 trong hệ mười.",
   "Giá trị này là 21 trong hệ mười, thiếu một đơn vị. Kiểm tra phép nhớ ở hàng cuối.",
   "Đổi ngược được 23, thừa một đơn vị. Nếu đây là chỉ số, bạn sẽ chọn phần tử kế tiếp.",
   "Giá trị 24 dư một nhóm 2. Hàng đơn vị đúng nhưng phần có trọng số 2 đã tăng thêm một.",
   "Đề đủ dữ kiện để chọn «22». Tính từ hàng đơn vị bên phải. 1×16 + 1×4 + 1×2 = 22 trong hệ mười."
  ],
  "ref": "Chuong_1_Cac_he_thong_so_dem.pdf · Trang 24, bài 1a",
  "lesson": "numbers-binary",
  "study": {
   "prerequisites": [
    "Nhị phân không dấu chỉ cộng các trọng số dương.",
    "Năm hàng từ trái qua phải có giá trị 16, 8, 4, 2, 1."
   ],
   "steps": [
    "Đặt 10110 trên các hàng 16, 8, 4, 2, 1.",
    "Các bit 1 lấy 16, 4 và 2; hai bit 0 bỏ các hàng 8 và 1.",
    "16 + 4 + 2 = 22; chọn 22."
   ],
   "check": "22 = 8 × 2 + 6 nên là 26₈; 2 → 010 và 6 → 110, ghép 010110 rồi bỏ 0 đầu được 10110.",
   "pitfall": "Tính 16 + 8 + 2 vì đọc lệch vị trí bit 1 thứ hai."
  }
 },
 {
  "id": "base1-1",
  "c": 1,
  "p": 3,
  "t": "Đổi 10001101 (cơ số 2) sang hệ cơ số 10. Chọn kết quả không dấu.",
  "o": [
   "141",
   "140",
   "142",
   "143"
  ],
  "a": 0,
  "e": "Tính từ hàng đơn vị bên phải. 1×128 + 1×8 + 1×4 + 1×1 = 141 trong hệ mười.",
  "ex": "Với 141 viên bi, chia theo nhóm 2 được 70 nhóm và dư 1. Chữ số cuối trong hệ 2 phải là 1.",
  "d": [
   "Tính từ hàng đơn vị bên phải. 1×128 + 1×8 + 1×4 + 1×1 = 141 trong hệ mười.",
   "Giá trị này là 140 trong hệ mười, thiếu một đơn vị. Kiểm tra phép nhớ ở hàng cuối.",
   "Đổi ngược được 142, thừa một đơn vị. Nếu đây là chỉ số, bạn sẽ chọn phần tử kế tiếp.",
   "Giá trị 143 dư một nhóm 2. Hàng đơn vị đúng nhưng phần có trọng số 2 đã tăng thêm một.",
   "Đề đủ dữ kiện để chọn «141». Tính từ hàng đơn vị bên phải. 1×128 + 1×8 + 1×4 + 1×1 = 141 trong hệ mười."
  ],
  "ref": "Chuong_1_Cac_he_thong_so_dem.pdf · Trang 24, bài 1b",
  "lesson": "numbers-binary",
  "study": {
   "prerequisites": [
    "Tám hàng nhị phân từ phải là 1, 2, 4, 8, 16, 32, 64, 128.",
    "Bit 0 giữ vị trí nhưng đóng góp giá trị bằng 0."
   ],
   "steps": [
    "Đọc 10001101 từ phải: các bit 1 nằm ở hàng 1, 4, 8 và 128.",
    "Các hàng 2, 16, 32, 64 có bit 0 nên không cộng.",
    "128 + 8 = 136; 136 + 4 = 140; 140 + 1 = 141; chọn 141."
   ],
   "check": "Nhóm thành 1000 | 1101 = 8D₁₆; 8 × 16 + 13 = 128 + 13 = 141.",
   "pitfall": "Đọc MSB = 1 như dấu âm, dù đề yêu cầu kết quả không dấu."
  }
 },
 {
  "id": "base1-2",
  "c": 1,
  "p": 3,
  "t": "Đổi 100100001001 (cơ số 2) sang hệ cơ số 10. Chọn kết quả không dấu.",
  "o": [
   "2313",
   "2312",
   "2314",
   "2315"
  ],
  "a": 0,
  "e": "Tính từ hàng đơn vị bên phải. 1×2048 + 1×256 + 1×8 + 1×1 = 2313 trong hệ mười.",
  "ex": "Với 2313 viên bi, chia theo nhóm 2 được 1156 nhóm và dư 1. Chữ số cuối trong hệ 2 phải là 1.",
  "d": [
   "Tính từ hàng đơn vị bên phải. 1×2048 + 1×256 + 1×8 + 1×1 = 2313 trong hệ mười.",
   "Giá trị này là 2312 trong hệ mười, thiếu một đơn vị. Kiểm tra phép nhớ ở hàng cuối.",
   "Đổi ngược được 2314, thừa một đơn vị. Nếu đây là chỉ số, bạn sẽ chọn phần tử kế tiếp.",
   "Giá trị 2315 dư một nhóm 2. Hàng đơn vị đúng nhưng phần có trọng số 2 đã tăng thêm một.",
   "Đề đủ dữ kiện để chọn «2313». Tính từ hàng đơn vị bên phải. 1×2048 + 1×256 + 1×8 + 1×1 = 2313 trong hệ mười."
  ],
  "ref": "Chuong_1_Cac_he_thong_so_dem.pdf · Trang 24, bài 1c",
  "lesson": "numbers-binary",
  "study": {
   "prerequisites": [
    "Trọng số nhị phân nhân đôi mỗi khi dịch sang trái một hàng.",
    "Trong số không dấu, các bit 1 có trọng số dương kể cả bit đầu."
   ],
   "steps": [
    "Đánh các hàng của 100100001001 từ phải, bắt đầu 1 và nhân đôi đến 2048.",
    "Bốn bit 1 nằm ở các trọng số 2048, 256, 8, 1.",
    "2048 + 256 = 2304; 2304 + 8 = 2312; 2312 + 1 = 2313."
   ],
   "check": "Nhóm 1001 | 0000 | 1001 = 909₁₆; 9 × 256 + 0 × 16 + 9 = 2304 + 9 = 2313.",
   "pitfall": "Bỏ nhóm 0000 ở giữa làm 10011001, khiến các hàng bên trái thay đổi."
  }
 },
 {
  "id": "base1-3",
  "c": 1,
  "p": 3,
  "t": "Đổi 01011011 (cơ số 2) sang hệ cơ số 10. Chọn kết quả không dấu.",
  "o": [
   "91",
   "90",
   "92",
   "93"
  ],
  "a": 0,
  "e": "Tính từ hàng đơn vị bên phải. 1×64 + 1×16 + 1×8 + 1×2 + 1×1 = 91 trong hệ mười.",
  "ex": "Với 91 viên bi, chia theo nhóm 2 được 45 nhóm và dư 1. Chữ số cuối trong hệ 2 phải là 1.",
  "d": [
   "Tính từ hàng đơn vị bên phải. 1×64 + 1×16 + 1×8 + 1×2 + 1×1 = 91 trong hệ mười.",
   "Giá trị này là 90 trong hệ mười, thiếu một đơn vị. Kiểm tra phép nhớ ở hàng cuối.",
   "Đổi ngược được 92, thừa một đơn vị. Nếu đây là chỉ số, bạn sẽ chọn phần tử kế tiếp.",
   "Giá trị 93 dư một nhóm 2. Hàng đơn vị đúng nhưng phần có trọng số 2 đã tăng thêm một.",
   "Đề đủ dữ kiện để chọn «91». Tính từ hàng đơn vị bên phải. 1×64 + 1×16 + 1×8 + 1×2 + 1×1 = 91 trong hệ mười."
  ],
  "ref": "Chuong_1_Cac_he_thong_so_dem.pdf · Trang 24, bài 1d",
  "lesson": "numbers-binary",
  "study": {
   "prerequisites": [
    "Số 0 ở đầu số nguyên không đổi giá trị.",
    "Các trọng số trong 8 bit là 128, 64, 32, 16, 8, 4, 2, 1."
   ],
   "steps": [
    "Đặt 01011011 lên tám trọng số; hàng 128 có bit 0.",
    "Các hàng được lấy là 64, 16, 8, 2 và 1.",
    "64 + 16 = 80; 80 + 8 = 88; 88 + 2 + 1 = 91; chọn 91."
   ],
   "check": "0101 | 1011 = 5B₁₆; 5 × 16 + 11 = 80 + 11 = 91.",
   "pitfall": "Dịch các trọng số sang phải vì thấy số 0 đầu, làm hàng 64 bị coi thành 32."
  }
 },
 {
  "id": "base1-4",
  "c": 1,
  "p": 3,
  "t": "Đổi 11111111 (cơ số 2) sang hệ cơ số 10. Chọn kết quả không dấu.",
  "o": [
   "255",
   "254",
   "256",
   "257"
  ],
  "a": 0,
  "e": "Tính từ hàng đơn vị bên phải. 1×128 + 1×64 + 1×32 + 1×16 + 1×8 + 1×4 + 1×2 + 1×1 = 255 trong hệ mười.",
  "ex": "Với 255 viên bi, chia theo nhóm 2 được 127 nhóm và dư 1. Chữ số cuối trong hệ 2 phải là 1.",
  "d": [
   "Tính từ hàng đơn vị bên phải. 1×128 + 1×64 + 1×32 + 1×16 + 1×8 + 1×4 + 1×2 + 1×1 = 255 trong hệ mười.",
   "Giá trị này là 254 trong hệ mười, thiếu một đơn vị. Kiểm tra phép nhớ ở hàng cuối.",
   "Đổi ngược được 256, thừa một đơn vị. Nếu đây là chỉ số, bạn sẽ chọn phần tử kế tiếp.",
   "Giá trị 257 dư một nhóm 2. Hàng đơn vị đúng nhưng phần có trọng số 2 đã tăng thêm một.",
   "Đề đủ dữ kiện để chọn «255». Tính từ hàng đơn vị bên phải. 1×128 + 1×64 + 1×32 + 1×16 + 1×8 + 1×4 + 1×2 + 1×1 = 255 trong hệ mười."
  ],
  "ref": "Chuong_1_Cac_he_thong_so_dem.pdf · Trang 24, bài 1e",
  "lesson": "numbers-binary",
  "study": {
   "prerequisites": [
    "Mỗi bit 1 lấy toàn bộ trọng số của vị trí đó.",
    "Tám bit toàn 1 là mẫu không dấu lớn nhất của 8 bit."
   ],
   "steps": [
    "11111111 có đủ tám hàng 128, 64, 32, 16, 8, 4, 2, 1.",
    "Cộng các hàng lớn: 128 + 64 + 32 + 16 = 240.",
    "Các hàng còn lại là 8 + 4 + 2 + 1 = 15; tổng 240 + 15 = 255."
   ],
   "check": "Có 2⁸ = 256 mẫu từ 0 nên mẫu lớn nhất là 256 − 1 = 255.",
   "pitfall": "Trả lời −1 theo bù 2, trong khi đề đã nói không dấu."
  }
 },
 {
  "id": "base1-5",
  "c": 1,
  "p": 3,
  "t": "Đổi 01110111 (cơ số 2) sang hệ cơ số 10. Chọn kết quả không dấu.",
  "o": [
   "119",
   "118",
   "120",
   "121"
  ],
  "a": 0,
  "e": "Tính từ hàng đơn vị bên phải. 1×64 + 1×32 + 1×16 + 1×4 + 1×2 + 1×1 = 119 trong hệ mười.",
  "ex": "Với 119 viên bi, chia theo nhóm 2 được 59 nhóm và dư 1. Chữ số cuối trong hệ 2 phải là 1.",
  "d": [
   "Tính từ hàng đơn vị bên phải. 1×64 + 1×32 + 1×16 + 1×4 + 1×2 + 1×1 = 119 trong hệ mười.",
   "Giá trị này là 118 trong hệ mười, thiếu một đơn vị. Kiểm tra phép nhớ ở hàng cuối.",
   "Đổi ngược được 120, thừa một đơn vị. Nếu đây là chỉ số, bạn sẽ chọn phần tử kế tiếp.",
   "Giá trị 121 dư một nhóm 2. Hàng đơn vị đúng nhưng phần có trọng số 2 đã tăng thêm một.",
   "Đề đủ dữ kiện để chọn «119». Tính từ hàng đơn vị bên phải. 1×64 + 1×32 + 1×16 + 1×4 + 1×2 + 1×1 = 119 trong hệ mười."
  ],
  "ref": "Chuong_1_Cac_he_thong_so_dem.pdf · Trang 24, bài 1f",
  "lesson": "numbers-binary",
  "study": {
   "prerequisites": [
    "Bit 0 đầu chuỗi không thay đổi giá trị số nguyên.",
    "Bit 1 ở vị trí nào thì lấy trọng số ở vị trí ấy."
   ],
   "steps": [
    "Trong 01110111, các bit 1 lấy 64, 32, 16, 4, 2, 1.",
    "Ba hàng cao cho 64 + 32 + 16 = 112.",
    "Ba hàng thấp cho 4 + 2 + 1 = 7; 112 + 7 = 119."
   ],
   "check": "Nhóm 0111 | 0111 = 77₁₆; 7 × 16 + 7 = 112 + 7 = 119.",
   "pitfall": "Cộng thêm 8 dù bit ở hàng 8 bằng 0; như vậy sẽ ra 127."
  }
 },
 {
  "id": "base1-6",
  "c": 1,
  "p": 3,
  "t": "Đổi 1111010111 (cơ số 2) sang hệ cơ số 10. Chọn kết quả không dấu.",
  "o": [
   "983",
   "982",
   "984",
   "985"
  ],
  "a": 0,
  "e": "Tính từ hàng đơn vị bên phải. 1×512 + 1×256 + 1×128 + 1×64 + 1×16 + 1×4 + 1×2 + 1×1 = 983 trong hệ mười.",
  "ex": "Với 983 viên bi, chia theo nhóm 2 được 491 nhóm và dư 1. Chữ số cuối trong hệ 2 phải là 1.",
  "d": [
   "Tính từ hàng đơn vị bên phải. 1×512 + 1×256 + 1×128 + 1×64 + 1×16 + 1×4 + 1×2 + 1×1 = 983 trong hệ mười.",
   "Giá trị này là 982 trong hệ mười, thiếu một đơn vị. Kiểm tra phép nhớ ở hàng cuối.",
   "Đổi ngược được 984, thừa một đơn vị. Nếu đây là chỉ số, bạn sẽ chọn phần tử kế tiếp.",
   "Giá trị 985 dư một nhóm 2. Hàng đơn vị đúng nhưng phần có trọng số 2 đã tăng thêm một.",
   "Đề đủ dữ kiện để chọn «983». Tính từ hàng đơn vị bên phải. 1×512 + 1×256 + 1×128 + 1×64 + 1×16 + 1×4 + 1×2 + 1×1 = 983 trong hệ mười."
  ],
  "ref": "Chuong_1_Cac_he_thong_so_dem.pdf · Trang 24, bài 1g",
  "lesson": "numbers-binary",
  "study": {
   "prerequisites": [
    "Mười bit nhị phân có hàng cao nhất là 512.",
    "Các bit 0 không được bỏ khỏi giữa chuỗi khi xác định hàng."
   ],
   "steps": [
    "Gắn 1111010111 với các hàng 512, 256, 128, 64, 32, 16, 8, 4, 2, 1.",
    "Bỏ hai hàng có bit 0 là 32 và 8; giữ các hàng còn lại.",
    "512 + 256 + 128 + 64 = 960; 16 + 4 + 2 + 1 = 23.",
    "960 + 23 = 983; chọn 983."
   ],
   "check": "Mười bit toàn 1 bằng 2¹⁰ − 1 = 1023. Chuỗi này tắt hai hàng 32 và 8 nên bằng 1023 − 32 − 8 = 983.",
   "pitfall": "Cho bit đầu của chuỗi 10 bit có trọng số 1024; đúng ra chỉ là 2⁹ = 512."
  }
 },
 {
  "id": "base1-7",
  "c": 1,
  "p": 3,
  "t": "Đổi 10111111 (cơ số 2) sang hệ cơ số 10. Chọn kết quả không dấu.",
  "o": [
   "191",
   "190",
   "192",
   "193"
  ],
  "a": 0,
  "e": "Tính từ hàng đơn vị bên phải. 1×128 + 1×32 + 1×16 + 1×8 + 1×4 + 1×2 + 1×1 = 191 trong hệ mười.",
  "ex": "Với 191 viên bi, chia theo nhóm 2 được 95 nhóm và dư 1. Chữ số cuối trong hệ 2 phải là 1.",
  "d": [
   "Tính từ hàng đơn vị bên phải. 1×128 + 1×32 + 1×16 + 1×8 + 1×4 + 1×2 + 1×1 = 191 trong hệ mười.",
   "Giá trị này là 190 trong hệ mười, thiếu một đơn vị. Kiểm tra phép nhớ ở hàng cuối.",
   "Đổi ngược được 192, thừa một đơn vị. Nếu đây là chỉ số, bạn sẽ chọn phần tử kế tiếp.",
   "Giá trị 193 dư một nhóm 2. Hàng đơn vị đúng nhưng phần có trọng số 2 đã tăng thêm một.",
   "Đề đủ dữ kiện để chọn «191». Tính từ hàng đơn vị bên phải. 1×128 + 1×32 + 1×16 + 1×8 + 1×4 + 1×2 + 1×1 = 191 trong hệ mười."
  ],
  "ref": "Chuong_1_Cac_he_thong_so_dem.pdf · Trang 24, bài 1h",
  "lesson": "numbers-binary",
  "study": {
   "prerequisites": [
    "Tám bit có các trọng số từ 128 xuống 1.",
    "Một bit 0 là không lấy trọng số ở vị trí đó."
   ],
   "steps": [
    "10111111 có bit 0 duy nhất ở hàng 64.",
    "Các bit 1 còn lại lấy 128, 32, 16, 8, 4, 2, 1.",
    "128 + 32 + 16 + 8 = 184; 4 + 2 + 1 = 7; 184 + 7 = 191."
   ],
   "check": "Tám bit toàn 1 là 255; bỏ hàng 64 được 255 − 64 = 191.",
   "pitfall": "Cộng thêm 64 vì nhìn nhầm chuỗi thành 11111111."
  }
 },
 {
  "id": "base2-0",
  "c": 1,
  "p": 3,
  "t": "Đổi 37 (cơ số 10) sang hệ cơ số 2. Chọn kết quả không dấu.",
  "o": [
   "100101",
   "100100",
   "100110",
   "100111"
  ],
  "a": 0,
  "e": "Tính từ hàng đơn vị bên phải. 1×32 + 1×4 + 1×1 = 37 trong hệ mười.",
  "ex": "Với 37 viên bi, chia theo nhóm 2 được 18 nhóm và dư 1. Chữ số cuối trong hệ 2 phải là 1.",
  "d": [
   "Tính từ hàng đơn vị bên phải. 1×32 + 1×4 + 1×1 = 37 trong hệ mười.",
   "Giá trị này là 36 trong hệ mười, thiếu một đơn vị. Kiểm tra phép nhớ ở hàng cuối.",
   "Đổi ngược được 38, thừa một đơn vị. Nếu đây là chỉ số, bạn sẽ chọn phần tử kế tiếp.",
   "Giá trị 39 dư một nhóm 2. Hàng đơn vị đúng nhưng phần có trọng số 2 đã tăng thêm một.",
   "Đề đủ dữ kiện để chọn «100101». Tính từ hàng đơn vị bên phải. 1×32 + 1×4 + 1×1 = 37 trong hệ mười."
  ],
  "ref": "Chuong_1_Cac_he_thong_so_dem.pdf · Trang 25, bài 2a",
  "lesson": "numbers-binary",
  "study": {
   "prerequisites": [
    "Phân tích số thành tổng các trọng số nhị phân giúp tìm các bit 1.",
    "Một trọng số không được lấy phải có bit 0 để giữ chỗ."
   ],
   "steps": [
    "37 nằm giữa 32 và 64 nên dùng các hàng 32, 16, 8, 4, 2, 1.",
    "37 − 32 = 5; 5 nhỏ hơn 16 và 8 nên hai hàng này ghi 0.",
    "5 − 4 = 1; bỏ hàng 2, lấy hàng 1 rồi còn 0.",
    "Các bit lần lượt là 1, 0, 0, 1, 0, 1: chọn 100101."
   ],
   "check": "Chia liên tiếp: 37 = 2 × 18 + 1; 18 = 2 × 9 + 0; 9 = 2 × 4 + 1; 4 = 2 × 2 + 0; 2 = 2 × 1 + 0; 1 = 2 × 0 + 1. Đọc dư ngược là 100101.",
   "pitfall": "Bỏ hai số 0 sau bit đầu sẽ đổi trọng số 32 thành một hàng nhỏ hơn."
  }
 },
 {
  "id": "base2-1",
  "c": 1,
  "p": 3,
  "t": "Đổi 14 (cơ số 10) sang hệ cơ số 2. Chọn kết quả không dấu.",
  "o": [
   "1110",
   "1101",
   "1111",
   "10000"
  ],
  "a": 0,
  "e": "Tính từ hàng đơn vị bên phải. 1×8 + 1×4 + 1×2 = 14 trong hệ mười.",
  "ex": "Với 14 viên bi, chia theo nhóm 2 được 7 nhóm và dư 0. Chữ số cuối trong hệ 2 phải là 0.",
  "d": [
   "Tính từ hàng đơn vị bên phải. 1×8 + 1×4 + 1×2 = 14 trong hệ mười.",
   "Giá trị này là 13 trong hệ mười, thiếu một đơn vị. Kiểm tra phép nhớ ở hàng cuối.",
   "Đổi ngược được 15, thừa một đơn vị. Nếu đây là chỉ số, bạn sẽ chọn phần tử kế tiếp.",
   "Giá trị 16 dư một nhóm 2. Hàng đơn vị đúng nhưng phần có trọng số 2 đã tăng thêm một.",
   "Đề đủ dữ kiện để chọn «1110». Tính từ hàng đơn vị bên phải. 1×8 + 1×4 + 1×2 = 14 trong hệ mười."
  ],
  "ref": "Chuong_1_Cac_he_thong_so_dem.pdf · Trang 25, bài 2b",
  "lesson": "numbers-binary",
  "study": {
   "prerequisites": [
    "Khi chia cho 2, số dư 0 hoặc 1 cho biết bit cuối.",
    "Đọc số dư các phép chia liên tiếp theo thứ tự ngược để có nhị phân."
   ],
   "steps": [
    "14 = 2 × 7 + 0; ghi dư 0.",
    "7 = 2 × 3 + 1; 3 = 2 × 1 + 1.",
    "1 = 2 × 0 + 1; dừng vì thương đã bằng 0.",
    "Đọc dư từ cuối: 1, 1, 1, 0 → 1110."
   ],
   "check": "1110₂ = 8 + 4 + 2 = 14.",
   "pitfall": "Đọc dư theo thứ tự tìm được là 0111, giá trị chỉ bằng 7."
  }
 },
 {
  "id": "base2-2",
  "c": 1,
  "p": 3,
  "t": "Đổi 189 (cơ số 10) sang hệ cơ số 2. Chọn kết quả không dấu.",
  "o": [
   "10111101",
   "10111100",
   "10111110",
   "10111111"
  ],
  "a": 0,
  "e": "Tính từ hàng đơn vị bên phải. 1×128 + 1×32 + 1×16 + 1×8 + 1×4 + 1×1 = 189 trong hệ mười.",
  "ex": "Với 189 viên bi, chia theo nhóm 2 được 94 nhóm và dư 1. Chữ số cuối trong hệ 2 phải là 1.",
  "d": [
   "Tính từ hàng đơn vị bên phải. 1×128 + 1×32 + 1×16 + 1×8 + 1×4 + 1×1 = 189 trong hệ mười.",
   "Giá trị này là 188 trong hệ mười, thiếu một đơn vị. Kiểm tra phép nhớ ở hàng cuối.",
   "Đổi ngược được 190, thừa một đơn vị. Nếu đây là chỉ số, bạn sẽ chọn phần tử kế tiếp.",
   "Giá trị 191 dư một nhóm 2. Hàng đơn vị đúng nhưng phần có trọng số 2 đã tăng thêm một.",
   "Đề đủ dữ kiện để chọn «10111101». Tính từ hàng đơn vị bên phải. 1×128 + 1×32 + 1×16 + 1×8 + 1×4 + 1×1 = 189 trong hệ mười."
  ],
  "ref": "Chuong_1_Cac_he_thong_so_dem.pdf · Trang 25, bài 2c",
  "lesson": "numbers-binary",
  "study": {
   "prerequisites": [
    "Các hàng của 8 bit là 128, 64, 32, 16, 8, 4, 2, 1.",
    "Lấy hàng nào thì ghi bit 1, không lấy thì ghi 0."
   ],
   "steps": [
    "189 − 128 = 61, nên lấy 128 và bỏ 64 vì 61 < 64.",
    "61 − 32 = 29; 29 − 16 = 13; 13 − 8 = 5.",
    "5 − 4 = 1; bỏ hàng 2 rồi 1 − 1 = 0.",
    "Các hàng 128, 64, 32, 16, 8, 4, 2, 1 cho 10111101."
   ],
   "check": "Nhóm 1011 | 1101 thành BD₁₆; 11 × 16 + 13 = 176 + 13 = 189.",
   "pitfall": "Ghi bit hàng 64 là 1 vì vẫn còn dư sau khi lấy 128; số dư 61 chưa đủ 64."
  }
 },
 {
  "id": "base2-3",
  "c": 1,
  "p": 3,
  "t": "Đổi 1024 (cơ số 10) sang hệ cơ số 2. Chọn kết quả không dấu.",
  "o": [
   "10000000000",
   "1111111111",
   "10000000001",
   "10000000010"
  ],
  "a": 0,
  "e": "Tính từ hàng đơn vị bên phải. 1×1024 = 1024 trong hệ mười.",
  "ex": "Với 1024 viên bi, chia theo nhóm 2 được 512 nhóm và dư 0. Chữ số cuối trong hệ 2 phải là 0.",
  "d": [
   "Tính từ hàng đơn vị bên phải. 1×1024 = 1024 trong hệ mười.",
   "Giá trị này là 1023 trong hệ mười, thiếu một đơn vị. Kiểm tra phép nhớ ở hàng cuối.",
   "Đổi ngược được 1025, thừa một đơn vị. Nếu đây là chỉ số, bạn sẽ chọn phần tử kế tiếp.",
   "Giá trị 1026 dư một nhóm 2. Hàng đơn vị đúng nhưng phần có trọng số 2 đã tăng thêm một.",
   "Đề đủ dữ kiện để chọn «10000000000». Tính từ hàng đơn vị bên phải. 1×1024 = 1024 trong hệ mười."
  ],
  "ref": "Chuong_1_Cac_he_thong_so_dem.pdf · Trang 25, bài 2d",
  "lesson": "numbers-binary",
  "study": {
   "prerequisites": [
    "Lũy thừa 2ᵏ tương ứng bit 1 ở hàng k và k số 0 bên phải.",
    "Số 1024 là 2¹⁰ nên cần hàng thứ 11 khi đếm từ hàng đơn vị."
   ],
   "steps": [
    "Nhân đôi từ 512 được 512 × 2 = 1024 = 2¹⁰.",
    "Lấy đúng trọng số 1024 thì số dư là 1024 − 1024 = 0.",
    "Các hàng 512, 256, 128, 64, 32, 16, 8, 4, 2, 1 đều ghi 0.",
    "Viết 1 cùng mười số 0: 10000000000."
   ],
   "check": "Chuỗi có 11 bit, bit đầu mang trọng số 2¹⁰ = 1024 và mọi đóng góp khác bằng 0.",
   "pitfall": "Viết chỉ mười bit, tức 1 cùng chín số 0, sẽ được 512."
  }
 },
 {
  "id": "base2-4",
  "c": 1,
  "p": 3,
  "t": "Đổi 77 (cơ số 10) sang hệ cơ số 2. Chọn kết quả không dấu.",
  "o": [
   "1001101",
   "1001100",
   "1001110",
   "1001111"
  ],
  "a": 0,
  "e": "Tính từ hàng đơn vị bên phải. 1×64 + 1×8 + 1×4 + 1×1 = 77 trong hệ mười.",
  "ex": "Với 77 viên bi, chia theo nhóm 2 được 38 nhóm và dư 1. Chữ số cuối trong hệ 2 phải là 1.",
  "d": [
   "Tính từ hàng đơn vị bên phải. 1×64 + 1×8 + 1×4 + 1×1 = 77 trong hệ mười.",
   "Giá trị này là 76 trong hệ mười, thiếu một đơn vị. Kiểm tra phép nhớ ở hàng cuối.",
   "Đổi ngược được 78, thừa một đơn vị. Nếu đây là chỉ số, bạn sẽ chọn phần tử kế tiếp.",
   "Giá trị 79 dư một nhóm 2. Hàng đơn vị đúng nhưng phần có trọng số 2 đã tăng thêm một.",
   "Đề đủ dữ kiện để chọn «1001101». Tính từ hàng đơn vị bên phải. 1×64 + 1×8 + 1×4 + 1×1 = 77 trong hệ mười."
  ],
  "ref": "Chuong_1_Cac_he_thong_so_dem.pdf · Trang 25, bài 2e",
  "lesson": "numbers-binary",
  "study": {
   "prerequisites": [
    "Một số có thể tách thành tổng các lũy thừa khác nhau của 2.",
    "Thứ tự hàng phải giữ cả các trọng số không dùng."
   ],
   "steps": [
    "77 − 64 = 13; 13 nhỏ hơn 32 và 16 nên hai hàng đó bằng 0.",
    "13 − 8 = 5; 5 − 4 = 1.",
    "Còn 1 nên hàng 2 bằng 0, hàng 1 bằng 1.",
    "Từ hàng 64 xuống 1 được 1, 0, 0, 1, 1, 0, 1 → 1001101."
   ],
   "check": "1001101₂ = 64 + 8 + 4 + 1 = 77. Nhóm bốn bit là 0100 | 1101 = 4D₁₆, cũng bằng 4 × 16 + 13 = 77.",
   "pitfall": "Đổi 13 còn dư thành 1011 thay vì 1101 sẽ ra 75."
  }
 },
 {
  "id": "base2-5",
  "c": 1,
  "p": 3,
  "t": "Đổi 405 (cơ số 10) sang hệ cơ số 2. Chọn kết quả không dấu.",
  "o": [
   "110010101",
   "110010100",
   "110010110",
   "110010111"
  ],
  "a": 0,
  "e": "Tính từ hàng đơn vị bên phải. 1×256 + 1×128 + 1×16 + 1×4 + 1×1 = 405 trong hệ mười.",
  "ex": "Với 405 viên bi, chia theo nhóm 2 được 202 nhóm và dư 1. Chữ số cuối trong hệ 2 phải là 1.",
  "d": [
   "Tính từ hàng đơn vị bên phải. 1×256 + 1×128 + 1×16 + 1×4 + 1×1 = 405 trong hệ mười.",
   "Giá trị này là 404 trong hệ mười, thiếu một đơn vị. Kiểm tra phép nhớ ở hàng cuối.",
   "Đổi ngược được 406, thừa một đơn vị. Nếu đây là chỉ số, bạn sẽ chọn phần tử kế tiếp.",
   "Giá trị 407 dư một nhóm 2. Hàng đơn vị đúng nhưng phần có trọng số 2 đã tăng thêm một.",
   "Đề đủ dữ kiện để chọn «110010101». Tính từ hàng đơn vị bên phải. 1×256 + 1×128 + 1×16 + 1×4 + 1×1 = 405 trong hệ mười."
  ],
  "ref": "Chuong_1_Cac_he_thong_so_dem.pdf · Trang 25, bài 2f",
  "lesson": "numbers-binary",
  "study": {
   "prerequisites": [
    "9 bit có các hàng 256, 128, 64, 32, 16, 8, 4, 2, 1.",
    "Phép trừ trọng số lớn nhất còn vừa xác định được từng bit."
   ],
   "steps": [
    "405 − 256 = 149; 149 − 128 = 21.",
    "21 < 64 và 21 < 32 nên hai hàng đó ghi 0.",
    "21 − 16 = 5; bỏ hàng 8, rồi 5 − 4 = 1.",
    "Bỏ hàng 2 và lấy hàng 1; theo thứ tự hàng được 110010101."
   ],
   "check": "Nhóm 0001 | 1001 | 0101 = 195₁₆; 1 × 256 + 9 × 16 + 5 = 256 + 144 + 5 = 405.",
   "pitfall": "Bỏ hàng 8 khỏi cách viết thay vì ghi bit 0, khiến phần đuôi bị dịch vị trí."
  }
 },
 {
  "id": "base2-6",
  "c": 1,
  "p": 3,
  "t": "Đổi 205 (cơ số 10) sang hệ cơ số 2. Chọn kết quả không dấu.",
  "o": [
   "11001101",
   "11001100",
   "11001110",
   "11001111"
  ],
  "a": 0,
  "e": "Tính từ hàng đơn vị bên phải. 1×128 + 1×64 + 1×8 + 1×4 + 1×1 = 205 trong hệ mười.",
  "ex": "Với 205 viên bi, chia theo nhóm 2 được 102 nhóm và dư 1. Chữ số cuối trong hệ 2 phải là 1.",
  "d": [
   "Tính từ hàng đơn vị bên phải. 1×128 + 1×64 + 1×8 + 1×4 + 1×1 = 205 trong hệ mười.",
   "Giá trị này là 204 trong hệ mười, thiếu một đơn vị. Kiểm tra phép nhớ ở hàng cuối.",
   "Đổi ngược được 206, thừa một đơn vị. Nếu đây là chỉ số, bạn sẽ chọn phần tử kế tiếp.",
   "Giá trị 207 dư một nhóm 2. Hàng đơn vị đúng nhưng phần có trọng số 2 đã tăng thêm một.",
   "Đề đủ dữ kiện để chọn «11001101». Tính từ hàng đơn vị bên phải. 1×128 + 1×64 + 1×8 + 1×4 + 1×1 = 205 trong hệ mười."
  ],
  "ref": "Chuong_1_Cac_he_thong_so_dem.pdf · Trang 25, bài 2g",
  "lesson": "numbers-binary",
  "study": {
   "prerequisites": [
    "Trong nhị phân, mỗi hàng 1, 2, 4, 8... chỉ được dùng tối đa một lần.",
    "Bit 0 ghi rõ một trọng số không được dùng."
   ],
   "steps": [
    "205 − 128 = 77; 77 − 64 = 13.",
    "13 nhỏ hơn 32 và 16 nên bỏ hai hàng đó.",
    "13 − 8 = 5; 5 − 4 = 1; bỏ 2 và lấy 1.",
    "Các bit từ 128 xuống 1 là 1, 1, 0, 0, 1, 1, 0, 1: 11001101."
   ],
   "check": "1100 | 1101 = CD₁₆; 12 × 16 + 13 = 192 + 13 = 205.",
   "pitfall": "Nhầm C = 13 khi kiểm tra, trong khi C = 12 và D = 13."
  }
 },
 {
  "id": "base2-7",
  "c": 1,
  "p": 3,
  "t": "Đổi 2313 (cơ số 10) sang hệ cơ số 2. Chọn kết quả không dấu.",
  "o": [
   "100100001001",
   "100100001000",
   "100100001010",
   "100100001011"
  ],
  "a": 0,
  "e": "Tính từ hàng đơn vị bên phải. 1×2048 + 1×256 + 1×8 + 1×1 = 2313 trong hệ mười.",
  "ex": "Với 2313 viên bi, chia theo nhóm 2 được 1156 nhóm và dư 1. Chữ số cuối trong hệ 2 phải là 1.",
  "d": [
   "Tính từ hàng đơn vị bên phải. 1×2048 + 1×256 + 1×8 + 1×1 = 2313 trong hệ mười.",
   "Giá trị này là 2312 trong hệ mười, thiếu một đơn vị. Kiểm tra phép nhớ ở hàng cuối.",
   "Đổi ngược được 2314, thừa một đơn vị. Nếu đây là chỉ số, bạn sẽ chọn phần tử kế tiếp.",
   "Giá trị 2315 dư một nhóm 2. Hàng đơn vị đúng nhưng phần có trọng số 2 đã tăng thêm một.",
   "Đề đủ dữ kiện để chọn «100100001001». Tính từ hàng đơn vị bên phải. 1×2048 + 1×256 + 1×8 + 1×1 = 2313 trong hệ mười."
  ],
  "ref": "Chuong_1_Cac_he_thong_so_dem.pdf · Trang 25, bài 2h",
  "lesson": "numbers-binary",
  "study": {
   "prerequisites": [
    "Hàng 2048 bằng 2¹¹ nên một số có hàng này cần ít nhất 12 bit.",
    "Các số 0 giữa các hàng được lấy vẫn phải ghi đầy đủ."
   ],
   "steps": [
    "2313 − 2048 = 265; bỏ hàng 1024 và 512.",
    "265 − 256 = 9; các hàng 128, 64, 32, 16 đều không vừa.",
    "9 − 8 = 1; bỏ 4 và 2, rồi lấy 1.",
    "Ghi các hàng từ 2048 xuống 1 thành 1001 0000 1001; bỏ khoảng trắng được 100100001001."
   ],
   "check": "2313 chia 16 được thương 144 dư 9; 144 chia 16 được thương 9 dư 0; 9 chia 16 được thương 0 dư 9. Hex là 909, tương ứng 1001 0000 1001.",
   "pitfall": "Bỏ bốn số 0 ở giữa vì cho chúng không đóng góp giá trị; chúng đang giữ bốn hàng."
  }
 },
 {
  "id": "base2-8",
  "c": 1,
  "p": 3,
  "t": "Đổi 511 (cơ số 10) sang hệ cơ số 2. Chọn kết quả không dấu.",
  "o": [
   "111111111",
   "111111110",
   "1000000000",
   "1000000001"
  ],
  "a": 0,
  "e": "Tính từ hàng đơn vị bên phải. 1×256 + 1×128 + 1×64 + 1×32 + 1×16 + 1×8 + 1×4 + 1×2 + 1×1 = 511 trong hệ mười.",
  "ex": "Với 511 viên bi, chia theo nhóm 2 được 255 nhóm và dư 1. Chữ số cuối trong hệ 2 phải là 1.",
  "d": [
   "Tính từ hàng đơn vị bên phải. 1×256 + 1×128 + 1×64 + 1×32 + 1×16 + 1×8 + 1×4 + 1×2 + 1×1 = 511 trong hệ mười.",
   "Giá trị này là 510 trong hệ mười, thiếu một đơn vị. Kiểm tra phép nhớ ở hàng cuối.",
   "Đổi ngược được 512, thừa một đơn vị. Nếu đây là chỉ số, bạn sẽ chọn phần tử kế tiếp.",
   "Giá trị 513 dư một nhóm 2. Hàng đơn vị đúng nhưng phần có trọng số 2 đã tăng thêm một.",
   "Đề đủ dữ kiện để chọn «111111111». Tính từ hàng đơn vị bên phải. 1×256 + 1×128 + 1×64 + 1×32 + 1×16 + 1×8 + 1×4 + 1×2 + 1×1 = 511 trong hệ mười."
  ],
  "ref": "Chuong_1_Cac_he_thong_so_dem.pdf · Trang 25, bài 2i",
  "lesson": "numbers-binary",
  "study": {
   "prerequisites": [
    "n bit toàn 1 có giá trị không dấu 2ⁿ − 1.",
    "512 bằng 2⁹, nên 511 chỉ thiếu một đơn vị để lên hàng 512."
   ],
   "steps": [
    "Nhận thấy 511 + 1 = 512 = 2⁹.",
    "Vì vậy 511 = 2⁹ − 1, là số lớn nhất chứa trong 9 bit.",
    "Đặt cả 9 bit bằng 1: 111111111; chọn chuỗi đó."
   ],
   "check": "256 + 128 + 64 + 32 + 16 + 8 + 4 + 2 + 1 = 511.",
   "pitfall": "Viết 1000000000, đó là 512 chứ không phải 511."
  }
 },
 {
  "id": "base4-0",
  "c": 1,
  "p": 3,
  "t": "Đổi 743 (cơ số 8) sang hệ cơ số 10. Chọn kết quả không dấu.",
  "o": [
   "483",
   "482",
   "484",
   "491"
  ],
  "a": 0,
  "e": "Tính từ hàng đơn vị bên phải. 7×64 + 4×8 + 3×1 = 483 trong hệ mười.",
  "ex": "Với 483 viên bi, chia theo nhóm 8 được 60 nhóm và dư 3. Chữ số cuối trong hệ 8 phải là 3.",
  "d": [
   "Tính từ hàng đơn vị bên phải. 7×64 + 4×8 + 3×1 = 483 trong hệ mười.",
   "Giá trị này là 482 trong hệ mười, thiếu một đơn vị. Kiểm tra phép nhớ ở hàng cuối.",
   "Đổi ngược được 484, thừa một đơn vị. Nếu đây là chỉ số, bạn sẽ chọn phần tử kế tiếp.",
   "Giá trị 491 dư một nhóm 8. Hàng đơn vị đúng nhưng phần có trọng số 8 đã tăng thêm một.",
   "Đề đủ dữ kiện để chọn «483». Tính từ hàng đơn vị bên phải. 7×64 + 4×8 + 3×1 = 483 trong hệ mười."
  ],
  "ref": "Chuong_1_Cac_he_thong_so_dem.pdf · Trang 25, bài 4a",
  "lesson": "numbers-octhex",
  "study": {
   "prerequisites": [
    "Bát phân có các trọng số 1, 8, 64 từ phải sang trái.",
    "Giá trị số bằng tổng chữ số nhân trọng số tương ứng."
   ],
   "steps": [
    "743₈ có 7 ở hàng 64, 4 ở hàng 8 và 3 ở hàng 1.",
    "Tính 7 × 64 = 448; 4 × 8 = 32; 3 × 1 = 3.",
    "448 + 32 = 480; 480 + 3 = 483; chọn 483."
   ],
   "check": "483 = 8 × 60 + 3; 60 = 8 × 7 + 4; 7 = 8 × 0 + 7. Đọc các dư ngược được 743.",
   "pitfall": "Dùng hàng trăm 100 cho chữ số 7 thay vì hàng 64 của bát phân."
  }
 },
 {
  "id": "base4-1",
  "c": 1,
  "p": 3,
  "t": "Đổi 36 (cơ số 8) sang hệ cơ số 10. Chọn kết quả không dấu.",
  "o": [
   "30",
   "29",
   "31",
   "38"
  ],
  "a": 0,
  "e": "Tính từ hàng đơn vị bên phải. 3×8 + 6×1 = 30 trong hệ mười.",
  "ex": "Với 30 viên bi, chia theo nhóm 8 được 3 nhóm và dư 6. Chữ số cuối trong hệ 8 phải là 6.",
  "d": [
   "Tính từ hàng đơn vị bên phải. 3×8 + 6×1 = 30 trong hệ mười.",
   "Giá trị này là 29 trong hệ mười, thiếu một đơn vị. Kiểm tra phép nhớ ở hàng cuối.",
   "Đổi ngược được 31, thừa một đơn vị. Nếu đây là chỉ số, bạn sẽ chọn phần tử kế tiếp.",
   "Giá trị 38 dư một nhóm 8. Hàng đơn vị đúng nhưng phần có trọng số 8 đã tăng thêm một.",
   "Đề đủ dữ kiện để chọn «30». Tính từ hàng đơn vị bên phải. 3×8 + 6×1 = 30 trong hệ mười."
  ],
  "ref": "Chuong_1_Cac_he_thong_so_dem.pdf · Trang 25, bài 4b",
  "lesson": "numbers-octhex",
  "study": {
   "prerequisites": [
    "Hai chữ số bát phân có trọng số từ trái là 8 và 1.",
    "Chữ số 6 có giá trị sáu đơn vị khi đứng cuối."
   ],
   "steps": [
    "Đọc 36₈ là ba nhóm tám và sáu đơn vị.",
    "Tính 3 × 8 = 24; 6 × 1 = 6.",
    "24 + 6 = 30; chọn 30."
   ],
   "check": "30 chia 8 được thương 3 dư 6, khôi phục đúng 36₈.",
   "pitfall": "Đọc luôn thành ba mươi sáu vì quen hệ 10."
  }
 },
 {
  "id": "base4-2",
  "c": 1,
  "p": 3,
  "t": "Đổi 3777 (cơ số 8) sang hệ cơ số 10. Chọn kết quả không dấu.",
  "o": [
   "2047",
   "2046",
   "2048",
   "2055"
  ],
  "a": 0,
  "e": "Tính từ hàng đơn vị bên phải. 3×512 + 7×64 + 7×8 + 7×1 = 2047 trong hệ mười.",
  "ex": "Với 2047 viên bi, chia theo nhóm 8 được 255 nhóm và dư 7. Chữ số cuối trong hệ 8 phải là 7.",
  "d": [
   "Tính từ hàng đơn vị bên phải. 3×512 + 7×64 + 7×8 + 7×1 = 2047 trong hệ mười.",
   "Giá trị này là 2046 trong hệ mười, thiếu một đơn vị. Kiểm tra phép nhớ ở hàng cuối.",
   "Đổi ngược được 2048, thừa một đơn vị. Nếu đây là chỉ số, bạn sẽ chọn phần tử kế tiếp.",
   "Giá trị 2055 dư một nhóm 8. Hàng đơn vị đúng nhưng phần có trọng số 8 đã tăng thêm một.",
   "Đề đủ dữ kiện để chọn «2047». Tính từ hàng đơn vị bên phải. 3×512 + 7×64 + 7×8 + 7×1 = 2047 trong hệ mười."
  ],
  "ref": "Chuong_1_Cac_he_thong_so_dem.pdf · Trang 25, bài 4c",
  "lesson": "numbers-octhex",
  "study": {
   "prerequisites": [
    "Bốn trọng số bát phân từ phải là 1, 8, 64, 512.",
    "Chữ số ở mỗi hàng phải nhân với đúng trọng số rồi mới cộng."
   ],
   "steps": [
    "Đặt 3777₈ lên các hàng 512, 64, 8, 1.",
    "3 × 512 = 1536; 7 × 64 = 448; 7 × 8 = 56; 7 × 1 = 7.",
    "1536 + 448 = 1984; 1984 + 56 = 2040; 2040 + 7 = 2047."
   ],
   "check": "3777₈ đổi từng chữ số thành 011 | 111 | 111 | 111, tức 11 bit 1 sau khi bỏ 0 đầu; 2¹¹ − 1 = 2048 − 1 = 2047.",
   "pitfall": "Đọc chữ số đầu 3 ở hàng 4096; hàng thứ tư từ phải của cơ số 8 chỉ là 512."
  }
 },
 {
  "id": "base4-3",
  "c": 1,
  "p": 3,
  "t": "Đổi 2000 (cơ số 8) sang hệ cơ số 10. Chọn kết quả không dấu.",
  "o": [
   "1024",
   "1023",
   "1025",
   "1032"
  ],
  "a": 0,
  "e": "Tính từ hàng đơn vị bên phải. 2×512 = 1024 trong hệ mười.",
  "ex": "Với 1024 viên bi, chia theo nhóm 8 được 128 nhóm và dư 0. Chữ số cuối trong hệ 8 phải là 0.",
  "d": [
   "Tính từ hàng đơn vị bên phải. 2×512 = 1024 trong hệ mười.",
   "Giá trị này là 1023 trong hệ mười, thiếu một đơn vị. Kiểm tra phép nhớ ở hàng cuối.",
   "Đổi ngược được 1025, thừa một đơn vị. Nếu đây là chỉ số, bạn sẽ chọn phần tử kế tiếp.",
   "Giá trị 1032 dư một nhóm 8. Hàng đơn vị đúng nhưng phần có trọng số 8 đã tăng thêm một.",
   "Đề đủ dữ kiện để chọn «1024». Tính từ hàng đơn vị bên phải. 2×512 = 1024 trong hệ mười."
  ],
  "ref": "Chuong_1_Cac_he_thong_so_dem.pdf · Trang 25, bài 4d",
  "lesson": "numbers-octhex",
  "study": {
   "prerequisites": [
    "Hàng thứ tư từ phải trong bát phân có trọng số 8³ = 512.",
    "Các chữ số 0 vẫn giữ vị trí hàng của chữ số đứng trước."
   ],
   "steps": [
    "2000₈ có chữ 2 ở hàng 512.",
    "Ba chữ số cuối đều 0 nên đóng góp 0 × 64 + 0 × 8 + 0 × 1 = 0.",
    "2 × 512 = 1024; 1024 + 0 = 1024; chọn 1024."
   ],
   "check": "1024 = 8 × 128 + 0; 128 = 8 × 16 + 0; 16 = 8 × 2 + 0; 2 = 8 × 0 + 2. Dư đọc ngược là 2000.",
   "pitfall": "Cho 2000₈ bằng 2 × 1000 vì áp hàng nghìn hệ 10."
  }
 },
 {
  "id": "base4-4",
  "c": 1,
  "p": 3,
  "t": "Đổi 165 (cơ số 8) sang hệ cơ số 10. Chọn kết quả không dấu.",
  "o": [
   "117",
   "116",
   "118",
   "125"
  ],
  "a": 0,
  "e": "Tính từ hàng đơn vị bên phải. 1×64 + 6×8 + 5×1 = 117 trong hệ mười.",
  "ex": "Với 117 viên bi, chia theo nhóm 8 được 14 nhóm và dư 5. Chữ số cuối trong hệ 8 phải là 5.",
  "d": [
   "Tính từ hàng đơn vị bên phải. 1×64 + 6×8 + 5×1 = 117 trong hệ mười.",
   "Giá trị này là 116 trong hệ mười, thiếu một đơn vị. Kiểm tra phép nhớ ở hàng cuối.",
   "Đổi ngược được 118, thừa một đơn vị. Nếu đây là chỉ số, bạn sẽ chọn phần tử kế tiếp.",
   "Giá trị 125 dư một nhóm 8. Hàng đơn vị đúng nhưng phần có trọng số 8 đã tăng thêm một.",
   "Đề đủ dữ kiện để chọn «117». Tính từ hàng đơn vị bên phải. 1×64 + 6×8 + 5×1 = 117 trong hệ mười."
  ],
  "ref": "Chuong_1_Cac_he_thong_so_dem.pdf · Trang 25, bài 4e",
  "lesson": "numbers-octhex",
  "study": {
   "prerequisites": [
    "Ba hàng bát phân có trọng số 64, 8, 1.",
    "Các chữ số bát phân 1, 6, 5 đều giữ giá trị riêng như trong hệ 10."
   ],
   "steps": [
    "165₈ = 1 × 64 + 6 × 8 + 5 × 1.",
    "Tính các tích: 64, 48 và 5.",
    "64 + 48 = 112; 112 + 5 = 117; chọn 117."
   ],
   "check": "117 chia 8 được 14 dư 5; 14 chia 8 được 1 dư 6; 1 chia 8 được 0 dư 1. Đọc ngược thành 165.",
   "pitfall": "Nhân chữ số 6 với 16 do lẫn bát phân và hex."
  }
 },
 {
  "id": "base4-5",
  "c": 1,
  "p": 3,
  "t": "Đổi 5 (cơ số 8) sang hệ cơ số 10. Chọn kết quả không dấu.",
  "o": [
   "5",
   "4",
   "6",
   "13"
  ],
  "a": 0,
  "e": "Tính từ hàng đơn vị bên phải. 5×1 = 5 trong hệ mười.",
  "ex": "Với 5 viên bi, chia theo nhóm 8 được 0 nhóm và dư 5. Chữ số cuối trong hệ 8 phải là 5.",
  "d": [
   "Tính từ hàng đơn vị bên phải. 5×1 = 5 trong hệ mười.",
   "Giá trị này là 4 trong hệ mười, thiếu một đơn vị. Kiểm tra phép nhớ ở hàng cuối.",
   "Đổi ngược được 6, thừa một đơn vị. Nếu đây là chỉ số, bạn sẽ chọn phần tử kế tiếp.",
   "Giá trị 13 dư một nhóm 8. Hàng đơn vị đúng nhưng phần có trọng số 8 đã tăng thêm một.",
   "Đề đủ dữ kiện để chọn «5». Tính từ hàng đơn vị bên phải. 5×1 = 5 trong hệ mười."
  ],
  "ref": "Chuong_1_Cac_he_thong_so_dem.pdf · Trang 25, bài 4f",
  "lesson": "numbers-foundation",
  "study": {
   "prerequisites": [
    "Hàng đơn vị luôn có trọng số 1 trong các hệ đếm theo vị trí.",
    "Chữ số 5 hợp lệ trong bát phân vì nhỏ hơn 8."
   ],
   "steps": [
    "Số 5₈ chỉ có một chữ số ở hàng đơn vị.",
    "Trọng số hàng đó là 8⁰ = 1.",
    "5 × 1 = 5 nên kết quả hệ 10 vẫn là 5."
   ],
   "check": "5 nhỏ hơn 8 nên không có nhóm tám nào: 5 = 8 × 0 + 5, dư vẫn là 5.",
   "pitfall": "Nhân 5 với 8 dù số chỉ có hàng đơn vị, chưa có hàng tám."
  }
 },
 {
  "id": "base4-6",
  "c": 1,
  "p": 3,
  "t": "Đổi 257 (cơ số 8) sang hệ cơ số 10. Chọn kết quả không dấu.",
  "o": [
   "175",
   "174",
   "176",
   "183"
  ],
  "a": 0,
  "e": "Tính từ hàng đơn vị bên phải. 2×64 + 5×8 + 7×1 = 175 trong hệ mười.",
  "ex": "Với 175 viên bi, chia theo nhóm 8 được 21 nhóm và dư 7. Chữ số cuối trong hệ 8 phải là 7.",
  "d": [
   "Tính từ hàng đơn vị bên phải. 2×64 + 5×8 + 7×1 = 175 trong hệ mười.",
   "Giá trị này là 174 trong hệ mười, thiếu một đơn vị. Kiểm tra phép nhớ ở hàng cuối.",
   "Đổi ngược được 176, thừa một đơn vị. Nếu đây là chỉ số, bạn sẽ chọn phần tử kế tiếp.",
   "Giá trị 183 dư một nhóm 8. Hàng đơn vị đúng nhưng phần có trọng số 8 đã tăng thêm một.",
   "Đề đủ dữ kiện để chọn «175». Tính từ hàng đơn vị bên phải. 2×64 + 5×8 + 7×1 = 175 trong hệ mười."
  ],
  "ref": "Chuong_1_Cac_he_thong_so_dem.pdf · Trang 25, bài 4g",
  "lesson": "numbers-octhex",
  "study": {
   "prerequisites": [
    "Trong số bát phân ba chữ số, hàng trái mang trọng số 64.",
    "Đổi sang hệ 10 là cộng các tích chữ số với trọng số."
   ],
   "steps": [
    "257₈ có các thành phần 2 × 64, 5 × 8 và 7 × 1.",
    "Tính 2 × 64 = 128; 5 × 8 = 40; 7 × 1 = 7.",
    "128 + 40 + 7 = 175; chọn 175."
   ],
   "check": "175 = 8 × 21 + 7; 21 = 8 × 2 + 5; 2 = 8 × 0 + 2. Đọc dư ngược thành 257.",
   "pitfall": "Lấy 2 × 8² thành 2 × 16; 8² là 8 × 8 = 64."
  }
 },
 {
  "id": "base4-7",
  "c": 1,
  "p": 3,
  "t": "Đổi 1204 (cơ số 8) sang hệ cơ số 10. Chọn kết quả không dấu.",
  "o": [
   "644",
   "643",
   "645",
   "652"
  ],
  "a": 0,
  "e": "Tính từ hàng đơn vị bên phải. 1×512 + 2×64 + 4×1 = 644 trong hệ mười.",
  "ex": "Với 644 viên bi, chia theo nhóm 8 được 80 nhóm và dư 4. Chữ số cuối trong hệ 8 phải là 4.",
  "d": [
   "Tính từ hàng đơn vị bên phải. 1×512 + 2×64 + 4×1 = 644 trong hệ mười.",
   "Giá trị này là 643 trong hệ mười, thiếu một đơn vị. Kiểm tra phép nhớ ở hàng cuối.",
   "Đổi ngược được 645, thừa một đơn vị. Nếu đây là chỉ số, bạn sẽ chọn phần tử kế tiếp.",
   "Giá trị 652 dư một nhóm 8. Hàng đơn vị đúng nhưng phần có trọng số 8 đã tăng thêm một.",
   "Đề đủ dữ kiện để chọn «644». Tính từ hàng đơn vị bên phải. 1×512 + 2×64 + 4×1 = 644 trong hệ mười."
  ],
  "ref": "Chuong_1_Cac_he_thong_so_dem.pdf · Trang 25, bài 4h",
  "lesson": "numbers-octhex",
  "study": {
   "prerequisites": [
    "Bốn hàng bát phân từ trái mang trọng số 512, 64, 8, 1.",
    "Số 0 giữa số giữ một hàng không có đóng góp."
   ],
   "steps": [
    "1204₈ = 1 × 512 + 2 × 64 + 0 × 8 + 4 × 1.",
    "Các tích lần lượt bằng 512, 128, 0, 4.",
    "512 + 128 = 640; 640 + 0 + 4 = 644; chọn 644."
   ],
   "check": "644 chia 8 được 80 dư 4; 80 chia 8 được 10 dư 0; 10 chia 8 được 1 dư 2; 1 chia 8 được 0 dư 1. Dư đọc ngược là 1204.",
   "pitfall": "Bỏ chữ số 0 rồi đổi 124₈, làm chữ số 1 và 2 giảm trọng số."
  }
 },
 {
  "id": "base5-0",
  "c": 1,
  "p": 3,
  "t": "Đổi 59 (cơ số 10) sang hệ cơ số 8. Chọn kết quả không dấu.",
  "o": [
   "73",
   "72",
   "74",
   "103"
  ],
  "a": 0,
  "e": "Tính từ hàng đơn vị bên phải. 7×8 + 3×1 = 59 trong hệ mười.",
  "ex": "Với 59 viên bi, chia theo nhóm 8 được 7 nhóm và dư 3. Chữ số cuối trong hệ 8 phải là 3.",
  "d": [
   "Tính từ hàng đơn vị bên phải. 7×8 + 3×1 = 59 trong hệ mười.",
   "Giá trị này là 58 trong hệ mười, thiếu một đơn vị. Kiểm tra phép nhớ ở hàng cuối.",
   "Đổi ngược được 60, thừa một đơn vị. Nếu đây là chỉ số, bạn sẽ chọn phần tử kế tiếp.",
   "Giá trị 67 dư một nhóm 8. Hàng đơn vị đúng nhưng phần có trọng số 8 đã tăng thêm một.",
   "Đề đủ dữ kiện để chọn «73». Tính từ hàng đơn vị bên phải. 7×8 + 3×1 = 59 trong hệ mười."
  ],
  "ref": "Chuong_1_Cac_he_thong_so_dem.pdf · Trang 25, bài 5a",
  "lesson": "numbers-octhex",
  "study": {
   "prerequisites": [
    "Đổi sang bát phân dùng chia liên tiếp cho 8.",
    "Số dư đầu là chữ số cuối; đọc toàn bộ dư từ cuối lên đầu."
   ],
   "steps": [
    "59 = 8 × 7 + 3, ghi dư 3.",
    "7 = 8 × 0 + 7, ghi dư 7 và dừng.",
    "Đọc dư ngược được 73₈; chọn 73."
   ],
   "check": "73₈ = 7 × 8 + 3 = 56 + 3 = 59.",
   "pitfall": "Đọc dư xuôi thành 37₈, chỉ bằng 3 × 8 + 7 = 31."
  }
 },
 {
  "id": "base5-1",
  "c": 1,
  "p": 3,
  "t": "Đổi 372 (cơ số 10) sang hệ cơ số 8. Chọn kết quả không dấu.",
  "o": [
   "564",
   "563",
   "565",
   "574"
  ],
  "a": 0,
  "e": "Tính từ hàng đơn vị bên phải. 5×64 + 6×8 + 4×1 = 372 trong hệ mười.",
  "ex": "Với 372 viên bi, chia theo nhóm 8 được 46 nhóm và dư 4. Chữ số cuối trong hệ 8 phải là 4.",
  "d": [
   "Tính từ hàng đơn vị bên phải. 5×64 + 6×8 + 4×1 = 372 trong hệ mười.",
   "Giá trị này là 371 trong hệ mười, thiếu một đơn vị. Kiểm tra phép nhớ ở hàng cuối.",
   "Đổi ngược được 373, thừa một đơn vị. Nếu đây là chỉ số, bạn sẽ chọn phần tử kế tiếp.",
   "Giá trị 380 dư một nhóm 8. Hàng đơn vị đúng nhưng phần có trọng số 8 đã tăng thêm một.",
   "Đề đủ dữ kiện để chọn «564». Tính từ hàng đơn vị bên phải. 5×64 + 6×8 + 4×1 = 372 trong hệ mười."
  ],
  "ref": "Chuong_1_Cac_he_thong_so_dem.pdf · Trang 25, bài 5b",
  "lesson": "numbers-octhex",
  "study": {
   "prerequisites": [
    "Mỗi phép chia cho 8 tìm một chữ số bát phân từ bên phải.",
    "Phần dư phải nằm từ 0 đến 7."
   ],
   "steps": [
    "372 = 8 × 46 + 4.",
    "46 = 8 × 5 + 6.",
    "5 = 8 × 0 + 5; thương bằng 0 thì dừng.",
    "Đọc dư 5, 6, 4 từ cuối lên: 564₈."
   ],
   "check": "5 × 64 + 6 × 8 + 4 = 320 + 48 + 4 = 372.",
   "pitfall": "Cho 46 chia 8 dư 5; phải là 46 − 8 × 5 = 6."
  }
 },
 {
  "id": "base5-2",
  "c": 1,
  "p": 3,
  "t": "Đổi 919 (cơ số 10) sang hệ cơ số 8. Chọn kết quả không dấu.",
  "o": [
   "1627",
   "1626",
   "1630",
   "1637"
  ],
  "a": 0,
  "e": "Tính từ hàng đơn vị bên phải. 1×512 + 6×64 + 2×8 + 7×1 = 919 trong hệ mười.",
  "ex": "Với 919 viên bi, chia theo nhóm 8 được 114 nhóm và dư 7. Chữ số cuối trong hệ 8 phải là 7.",
  "d": [
   "Tính từ hàng đơn vị bên phải. 1×512 + 6×64 + 2×8 + 7×1 = 919 trong hệ mười.",
   "Giá trị này là 918 trong hệ mười, thiếu một đơn vị. Kiểm tra phép nhớ ở hàng cuối.",
   "Đổi ngược được 920, thừa một đơn vị. Nếu đây là chỉ số, bạn sẽ chọn phần tử kế tiếp.",
   "Giá trị 927 dư một nhóm 8. Hàng đơn vị đúng nhưng phần có trọng số 8 đã tăng thêm một.",
   "Đề đủ dữ kiện để chọn «1627». Tính từ hàng đơn vị bên phải. 1×512 + 6×64 + 2×8 + 7×1 = 919 trong hệ mười."
  ],
  "ref": "Chuong_1_Cac_he_thong_so_dem.pdf · Trang 25, bài 5c",
  "lesson": "numbers-octhex",
  "study": {
   "prerequisites": [
    "Số dư khi chia cho 8 chính là chữ số bát phân ở hàng đang tìm.",
    "Thương được tiếp tục chia cho 8 đến khi bằng 0."
   ],
   "steps": [
    "919 = 8 × 114 + 7.",
    "114 = 8 × 14 + 2.",
    "14 = 8 × 1 + 6; 1 = 8 × 0 + 1.",
    "Đọc các dư từ cuối: 1, 6, 2, 7, nên chọn 1627₈."
   ],
   "check": "1 × 512 + 6 × 64 + 2 × 8 + 7 = 512 + 384 + 16 + 7 = 919.",
   "pitfall": "Đảo sai thứ tự thành 7261; số dư đầu 7 phải nằm cuối kết quả."
  }
 },
 {
  "id": "base5-3",
  "c": 1,
  "p": 3,
  "t": "Đổi 1024 (cơ số 10) sang hệ cơ số 8. Chọn kết quả không dấu.",
  "o": [
   "2000",
   "1777",
   "2001",
   "2010"
  ],
  "a": 0,
  "e": "Tính từ hàng đơn vị bên phải. 2×512 = 1024 trong hệ mười.",
  "ex": "Với 1024 viên bi, chia theo nhóm 8 được 128 nhóm và dư 0. Chữ số cuối trong hệ 8 phải là 0.",
  "d": [
   "Tính từ hàng đơn vị bên phải. 2×512 = 1024 trong hệ mười.",
   "Giá trị này là 1023 trong hệ mười, thiếu một đơn vị. Kiểm tra phép nhớ ở hàng cuối.",
   "Đổi ngược được 1025, thừa một đơn vị. Nếu đây là chỉ số, bạn sẽ chọn phần tử kế tiếp.",
   "Giá trị 1032 dư một nhóm 8. Hàng đơn vị đúng nhưng phần có trọng số 8 đã tăng thêm một.",
   "Đề đủ dữ kiện để chọn «2000». Tính từ hàng đơn vị bên phải. 2×512 = 1024 trong hệ mười."
  ],
  "ref": "Chuong_1_Cac_he_thong_so_dem.pdf · Trang 25, bài 5d",
  "lesson": "numbers-octhex",
  "study": {
   "prerequisites": [
    "Trong bát phân, mỗi chữ số biểu diễn một hàng là lũy thừa của 8.",
    "Số dư bằng 0 vẫn phải được ghi để giữ vị trí."
   ],
   "steps": [
    "1024 = 8 × 128 + 0.",
    "128 = 8 × 16 + 0.",
    "16 = 8 × 2 + 0; 2 = 8 × 0 + 2.",
    "Đọc dư ngược: 2, 0, 0, 0 → 2000₈."
   ],
   "check": "2000₈ = 2 × 8³ = 2 × 512 = 1024.",
   "pitfall": "Bỏ ba dư 0 rồi chỉ viết 2, làm mất các hàng của số."
  }
 },
 {
  "id": "base5-4",
  "c": 1,
  "p": 3,
  "t": "Đổi 771 (cơ số 10) sang hệ cơ số 8. Chọn kết quả không dấu.",
  "o": [
   "1403",
   "1402",
   "1404",
   "1413"
  ],
  "a": 0,
  "e": "Tính từ hàng đơn vị bên phải. 1×512 + 4×64 + 3×1 = 771 trong hệ mười.",
  "ex": "Với 771 viên bi, chia theo nhóm 8 được 96 nhóm và dư 3. Chữ số cuối trong hệ 8 phải là 3.",
  "d": [
   "Tính từ hàng đơn vị bên phải. 1×512 + 4×64 + 3×1 = 771 trong hệ mười.",
   "Giá trị này là 770 trong hệ mười, thiếu một đơn vị. Kiểm tra phép nhớ ở hàng cuối.",
   "Đổi ngược được 772, thừa một đơn vị. Nếu đây là chỉ số, bạn sẽ chọn phần tử kế tiếp.",
   "Giá trị 779 dư một nhóm 8. Hàng đơn vị đúng nhưng phần có trọng số 8 đã tăng thêm một.",
   "Đề đủ dữ kiện để chọn «1403». Tính từ hàng đơn vị bên phải. 1×512 + 4×64 + 3×1 = 771 trong hệ mười."
  ],
  "ref": "Chuong_1_Cac_he_thong_so_dem.pdf · Trang 25, bài 5e",
  "lesson": "numbers-octhex",
  "study": {
   "prerequisites": [
    "Chia có dư nghĩa là số bị chia = 8 × thương + dư khi đổi sang hệ 8.",
    "Mỗi số dư phải giữ lại kể cả khi bằng 0."
   ],
   "steps": [
    "771 = 8 × 96 + 3.",
    "96 = 8 × 12 + 0.",
    "12 = 8 × 1 + 4; 1 = 8 × 0 + 1.",
    "Đọc ngược các dư thành 1403₈; chọn 1403."
   ],
   "check": "1 × 512 + 4 × 64 + 0 × 8 + 3 = 512 + 256 + 3 = 771.",
   "pitfall": "Viết 143 vì bỏ số dư 0 giữa dãy; khi đó kết quả chỉ bằng 99."
  }
 },
 {
  "id": "base5-5",
  "c": 1,
  "p": 3,
  "t": "Đổi 2313 (cơ số 10) sang hệ cơ số 8. Chọn kết quả không dấu.",
  "o": [
   "4411",
   "4410",
   "4412",
   "4421"
  ],
  "a": 0,
  "e": "Tính từ hàng đơn vị bên phải. 4×512 + 4×64 + 1×8 + 1×1 = 2313 trong hệ mười.",
  "ex": "Với 2313 viên bi, chia theo nhóm 8 được 289 nhóm và dư 1. Chữ số cuối trong hệ 8 phải là 1.",
  "d": [
   "Tính từ hàng đơn vị bên phải. 4×512 + 4×64 + 1×8 + 1×1 = 2313 trong hệ mười.",
   "Giá trị này là 2312 trong hệ mười, thiếu một đơn vị. Kiểm tra phép nhớ ở hàng cuối.",
   "Đổi ngược được 2314, thừa một đơn vị. Nếu đây là chỉ số, bạn sẽ chọn phần tử kế tiếp.",
   "Giá trị 2321 dư một nhóm 8. Hàng đơn vị đúng nhưng phần có trọng số 8 đã tăng thêm một.",
   "Đề đủ dữ kiện để chọn «4411». Tính từ hàng đơn vị bên phải. 4×512 + 4×64 + 1×8 + 1×1 = 2313 trong hệ mười."
  ],
  "ref": "Chuong_1_Cac_he_thong_so_dem.pdf · Trang 25, bài 5f",
  "lesson": "numbers-octhex",
  "study": {
   "prerequisites": [
    "Bát phân dùng các chữ số từ 0 đến 7.",
    "Đọc dư phép chia liên tiếp từ cuối về đầu mới giữ đúng trọng số."
   ],
   "steps": [
    "2313 = 8 × 289 + 1.",
    "289 = 8 × 36 + 1.",
    "36 = 8 × 4 + 4; 4 = 8 × 0 + 4.",
    "Đọc các dư theo thứ tự ngược: 4, 4, 1, 1 → 4411₈."
   ],
   "check": "4 × 512 + 4 × 64 + 1 × 8 + 1 = 2048 + 256 + 8 + 1 = 2313.",
   "pitfall": "Ghi 1144 theo thứ tự lấy dư ban đầu thay vì đảo lại."
  }
 },
 {
  "id": "base5-6",
  "c": 1,
  "p": 3,
  "t": "Đổi 65536 (cơ số 10) sang hệ cơ số 8. Chọn kết quả không dấu.",
  "o": [
   "200000",
   "177777",
   "200001",
   "200010"
  ],
  "a": 0,
  "e": "Tính từ hàng đơn vị bên phải. 2×32768 = 65536 trong hệ mười.",
  "ex": "Với 65536 viên bi, chia theo nhóm 8 được 8192 nhóm và dư 0. Chữ số cuối trong hệ 8 phải là 0.",
  "d": [
   "Tính từ hàng đơn vị bên phải. 2×32768 = 65536 trong hệ mười.",
   "Giá trị này là 65535 trong hệ mười, thiếu một đơn vị. Kiểm tra phép nhớ ở hàng cuối.",
   "Đổi ngược được 65537, thừa một đơn vị. Nếu đây là chỉ số, bạn sẽ chọn phần tử kế tiếp.",
   "Giá trị 65544 dư một nhóm 8. Hàng đơn vị đúng nhưng phần có trọng số 8 đã tăng thêm một.",
   "Đề đủ dữ kiện để chọn «200000». Tính từ hàng đơn vị bên phải. 2×32768 = 65536 trong hệ mười."
  ],
  "ref": "Chuong_1_Cac_he_thong_so_dem.pdf · Trang 25, bài 5g",
  "lesson": "numbers-octhex",
  "study": {
   "prerequisites": [
    "Một hàng bát phân tăng gấp 8 so với hàng bên phải.",
    "Các số dư 0 cuối phép chia vẫn là những chữ số cần thiết."
   ],
   "steps": [
    "65 536 = 8 × 8192 + 0; 8192 = 8 × 1024 + 0.",
    "1024 = 8 × 128 + 0; 128 = 8 × 16 + 0.",
    "16 = 8 × 2 + 0; 2 = 8 × 0 + 2.",
    "Có năm dư 0 rồi dư 2; đọc ngược được 200000₈."
   ],
   "check": "200000₈ = 2 × 8⁵; 8⁵ = 32 768 nên 2 × 32 768 = 65 536.",
   "pitfall": "Đếm thiếu một số 0 và viết 20000₈ = 8192."
  }
 },
 {
  "id": "base5-7",
  "c": 1,
  "p": 3,
  "t": "Đổi 255 (cơ số 10) sang hệ cơ số 8. Chọn kết quả không dấu.",
  "o": [
   "377",
   "376",
   "400",
   "407"
  ],
  "a": 0,
  "e": "Tính từ hàng đơn vị bên phải. 3×64 + 7×8 + 7×1 = 255 trong hệ mười.",
  "ex": "Với 255 viên bi, chia theo nhóm 8 được 31 nhóm và dư 7. Chữ số cuối trong hệ 8 phải là 7.",
  "d": [
   "Tính từ hàng đơn vị bên phải. 3×64 + 7×8 + 7×1 = 255 trong hệ mười.",
   "Giá trị này là 254 trong hệ mười, thiếu một đơn vị. Kiểm tra phép nhớ ở hàng cuối.",
   "Đổi ngược được 256, thừa một đơn vị. Nếu đây là chỉ số, bạn sẽ chọn phần tử kế tiếp.",
   "Giá trị 263 dư một nhóm 8. Hàng đơn vị đúng nhưng phần có trọng số 8 đã tăng thêm một.",
   "Đề đủ dữ kiện để chọn «377». Tính từ hàng đơn vị bên phải. 3×64 + 7×8 + 7×1 = 255 trong hệ mười."
  ],
  "ref": "Chuong_1_Cac_he_thong_so_dem.pdf · Trang 25, bài 5h",
  "lesson": "numbers-octhex",
  "study": {
   "prerequisites": [
    "Chia cho 8 tìm các chữ số bát phân, mỗi dư không vượt 7.",
    "Số thập phân ban đầu phải được khôi phục khi đổi ngược."
   ],
   "steps": [
    "255 = 8 × 31 + 7.",
    "31 = 8 × 3 + 7.",
    "3 = 8 × 0 + 3; đọc dư ngược được 377₈."
   ],
   "check": "377₈ = 3 × 64 + 7 × 8 + 7 = 192 + 56 + 7 = 255.",
   "pitfall": "Chọn 400₈ do làm tròn lên 256; bài yêu cầu đổi đúng giá trị, không làm tròn."
  }
 },
 {
  "id": "base6-0",
  "c": 1,
  "p": 3,
  "t": "Đổi 743 (cơ số 8) sang hệ cơ số 2. Chọn kết quả không dấu.",
  "o": [
   "111100011",
   "111100010",
   "111100100",
   "111100101"
  ],
  "a": 0,
  "e": "Tính từ hàng đơn vị bên phải. 7×64 + 4×8 + 3×1 = 483 trong hệ mười. Đổi ngược để kiểm tra, 1×256 + 1×128 + 1×64 + 1×32 + 1×2 + 1×1 = 483.",
  "ex": "Với 483 viên bi, chia theo nhóm 2 được 241 nhóm và dư 1. Chữ số cuối trong hệ 2 phải là 1.",
  "d": [
   "Tính từ hàng đơn vị bên phải. 7×64 + 4×8 + 3×1 = 483 trong hệ mười. Đổi ngược để kiểm tra, 1×256 + 1×128 + 1×64 + 1×32 + 1×2 + 1×1 = 483.",
   "Giá trị này là 482 trong hệ mười, thiếu một đơn vị. Kiểm tra phép nhớ ở hàng cuối.",
   "Đổi ngược được 484, thừa một đơn vị. Nếu đây là chỉ số, bạn sẽ chọn phần tử kế tiếp.",
   "Giá trị 485 dư một nhóm 2. Hàng đơn vị đúng nhưng phần có trọng số 2 đã tăng thêm một.",
   "Đề đủ dữ kiện để chọn «111100011». Tính từ hàng đơn vị bên phải. 7×64 + 4×8 + 3×1 = 483 trong hệ mười. Đổi ngược để kiểm tra, 1×256 + 1×128 + 1×64 + 1×32 + 1×2 + 1×1 = 483."
  ],
  "ref": "Chuong_1_Cac_he_thong_so_dem.pdf · Trang 25, bài 6a",
  "lesson": "numbers-octhex",
  "study": {
   "prerequisites": [
    "Mỗi chữ số bát phân tương ứng một nhóm 3 bit.",
    "Ba bit trong nhóm có trọng số 4, 2, 1.",
    "Giữ đúng thứ tự các chữ số khi ghép nhóm."
   ],
   "steps": [
    "Tách 743₈ thành các chữ số 7, 4, 3.",
    "7 = 4 + 2 + 1 → 111; 4 = 4 → 100; 3 = 2 + 1 → 011.",
    "Ghép 111 | 100 | 011 thành 111100011₂; chọn chuỗi này."
   ],
   "check": "743₈ = 7 × 64 + 4 × 8 + 3 = 448 + 32 + 3 = 483. Nhị phân nhận được bằng 256 + 128 + 64 + 32 + 2 + 1 = 483.",
   "pitfall": "Viết 3 bằng 11 rồi ghép thiếu bit 0 đầu của nhóm cuối, làm các nhóm trước đổi trọng số."
  }
 },
 {
  "id": "base6-1",
  "c": 1,
  "p": 3,
  "t": "Đổi 36 (cơ số 8) sang hệ cơ số 2. Chọn kết quả không dấu.",
  "o": [
   "11110",
   "11101",
   "11111",
   "100000"
  ],
  "a": 0,
  "e": "Tính từ hàng đơn vị bên phải. 3×8 + 6×1 = 30 trong hệ mười. Đổi ngược để kiểm tra, 1×16 + 1×8 + 1×4 + 1×2 = 30.",
  "ex": "Với 30 viên bi, chia theo nhóm 2 được 15 nhóm và dư 0. Chữ số cuối trong hệ 2 phải là 0.",
  "d": [
   "Tính từ hàng đơn vị bên phải. 3×8 + 6×1 = 30 trong hệ mười. Đổi ngược để kiểm tra, 1×16 + 1×8 + 1×4 + 1×2 = 30.",
   "Giá trị này là 29 trong hệ mười, thiếu một đơn vị. Kiểm tra phép nhớ ở hàng cuối.",
   "Đổi ngược được 31, thừa một đơn vị. Nếu đây là chỉ số, bạn sẽ chọn phần tử kế tiếp.",
   "Giá trị 32 dư một nhóm 2. Hàng đơn vị đúng nhưng phần có trọng số 2 đã tăng thêm một.",
   "Đề đủ dữ kiện để chọn «11110». Tính từ hàng đơn vị bên phải. 3×8 + 6×1 = 30 trong hệ mười. Đổi ngược để kiểm tra, 1×16 + 1×8 + 1×4 + 1×2 = 30."
  ],
  "ref": "Chuong_1_Cac_he_thong_so_dem.pdf · Trang 25, bài 6b",
  "lesson": "numbers-octhex",
  "study": {
   "prerequisites": [
    "Một chữ số bát phân cần đủ 3 bit khi ghép trực tiếp.",
    "Các số 0 đứng đầu toàn số nguyên có thể bỏ sau khi ghép."
   ],
   "steps": [
    "Với chữ số 3, tính 3 = 2 + 1 nên viết 011.",
    "Với chữ số 6, tính 6 = 4 + 2 nên viết 110.",
    "Ghép 011 | 110 thành 011110, rồi bỏ đúng số 0 đầu.",
    "Kết quả là 11110₂; chọn 11110."
   ],
   "check": "36₈ = 3 × 8 + 6 = 30; 11110₂ = 16 + 8 + 4 + 2 = 30.",
   "pitfall": "Bỏ số 0 cuối vì tưởng mọi số 0 đều thừa; số 0 cuối đang giữ hàng đơn vị."
  }
 },
 {
  "id": "base6-2",
  "c": 1,
  "p": 3,
  "t": "Đổi 3777 (cơ số 8) sang hệ cơ số 2. Chọn kết quả không dấu.",
  "o": [
   "11111111111",
   "11111111110",
   "100000000000",
   "100000000001"
  ],
  "a": 0,
  "e": "Tính từ hàng đơn vị bên phải. 3×512 + 7×64 + 7×8 + 7×1 = 2047 trong hệ mười. Đổi ngược để kiểm tra, 1×1024 + 1×512 + 1×256 + 1×128 + 1×64 + 1×32 + 1×16 + 1×8 + 1×4 + 1×2 + 1×1 = 2047.",
  "ex": "Với 2047 viên bi, chia theo nhóm 2 được 1023 nhóm và dư 1. Chữ số cuối trong hệ 2 phải là 1.",
  "d": [
   "Tính từ hàng đơn vị bên phải. 3×512 + 7×64 + 7×8 + 7×1 = 2047 trong hệ mười. Đổi ngược để kiểm tra, 1×1024 + 1×512 + 1×256 + 1×128 + 1×64 + 1×32 + 1×16 + 1×8 + 1×4 + 1×2 + 1×1 = 2047.",
   "Giá trị này là 2046 trong hệ mười, thiếu một đơn vị. Kiểm tra phép nhớ ở hàng cuối.",
   "Đổi ngược được 2048, thừa một đơn vị. Nếu đây là chỉ số, bạn sẽ chọn phần tử kế tiếp.",
   "Giá trị 2049 dư một nhóm 2. Hàng đơn vị đúng nhưng phần có trọng số 2 đã tăng thêm một.",
   "Đề đủ dữ kiện để chọn «11111111111». Tính từ hàng đơn vị bên phải. 3×512 + 7×64 + 7×8 + 7×1 = 2047 trong hệ mười. Đổi ngược để kiểm tra, 1×1024 + 1×512 + 1×256 + 1×128 + 1×64 + 1×32 + 1×16 + 1×8 + 1×4 + 1×2 + 1×1 = 2047."
  ],
  "ref": "Chuong_1_Cac_he_thong_so_dem.pdf · Trang 25, bài 6c",
  "lesson": "numbers-octhex",
  "study": {
   "prerequisites": [
    "Mỗi chữ số hệ 8 đổi thành một nhóm đúng 3 bit.",
    "Chữ số 7 là nhóm 111, chữ số 3 là nhóm 011."
   ],
   "steps": [
    "Tách 3777 thành 3, 7, 7, 7.",
    "Đổi từng nhóm: 3 → 011; mỗi chữ số 7 → 111.",
    "Ghép 011 | 111 | 111 | 111.",
    "Bỏ số 0 đầu toàn chuỗi còn 11111111111, tức 11 bit 1."
   ],
   "check": "3777₈ = 3 × 512 + 7 × 64 + 7 × 8 + 7 = 1536 + 448 + 56 + 7 = 2047. Mười một bit 1 bằng 2¹¹ − 1 = 2047.",
   "pitfall": "Giữ 12 bit toàn 1 thay cho nhóm đầu 011; 12 bit 1 sẽ bằng 4095."
  }
 },
 {
  "id": "base6-3",
  "c": 1,
  "p": 3,
  "t": "Đổi 2000 (cơ số 8) sang hệ cơ số 2. Chọn kết quả không dấu.",
  "o": [
   "10000000000",
   "1111111111",
   "10000000001",
   "10000000010"
  ],
  "a": 0,
  "e": "Tính từ hàng đơn vị bên phải. 2×512 = 1024 trong hệ mười. Đổi ngược để kiểm tra, 1×1024 = 1024.",
  "ex": "Với 1024 viên bi, chia theo nhóm 2 được 512 nhóm và dư 0. Chữ số cuối trong hệ 2 phải là 0.",
  "d": [
   "Tính từ hàng đơn vị bên phải. 2×512 = 1024 trong hệ mười. Đổi ngược để kiểm tra, 1×1024 = 1024.",
   "Giá trị này là 1023 trong hệ mười, thiếu một đơn vị. Kiểm tra phép nhớ ở hàng cuối.",
   "Đổi ngược được 1025, thừa một đơn vị. Nếu đây là chỉ số, bạn sẽ chọn phần tử kế tiếp.",
   "Giá trị 1026 dư một nhóm 2. Hàng đơn vị đúng nhưng phần có trọng số 2 đã tăng thêm một.",
   "Đề đủ dữ kiện để chọn «10000000000». Tính từ hàng đơn vị bên phải. 2×512 = 1024 trong hệ mười. Đổi ngược để kiểm tra, 1×1024 = 1024."
  ],
  "ref": "Chuong_1_Cac_he_thong_so_dem.pdf · Trang 25, bài 6d",
  "lesson": "numbers-octhex",
  "study": {
   "prerequisites": [
    "Chữ số bát phân 2 đổi thành nhóm 010.",
    "Chữ số bát phân 0 đổi thành nhóm 000 và vẫn giữ đủ nhóm ở giữa hoặc cuối."
   ],
   "steps": [
    "2000₈ có bốn chữ số: 2, 0, 0, 0.",
    "Đổi thành 010 | 000 | 000 | 000.",
    "Ghép được 010000000000 rồi bỏ một số 0 ở đầu toàn số.",
    "Còn 10000000000₂, một bit 1 với mười bit 0."
   ],
   "check": "2000₈ = 2 × 512 = 1024; bit 1 ở hàng 2¹⁰ của kết quả nhị phân cũng bằng 1024.",
   "pitfall": "Bỏ các nhóm 000 cuối vì cho rằng 0 không có giá trị; như vậy chỉ còn 2 thay vì 1024."
  }
 },
 {
  "id": "base6-4",
  "c": 1,
  "p": 3,
  "t": "Đổi 165 (cơ số 8) sang hệ cơ số 2. Chọn kết quả không dấu.",
  "o": [
   "1110101",
   "1110100",
   "1110110",
   "1110111"
  ],
  "a": 0,
  "e": "Tính từ hàng đơn vị bên phải. 1×64 + 6×8 + 5×1 = 117 trong hệ mười. Đổi ngược để kiểm tra, 1×64 + 1×32 + 1×16 + 1×4 + 1×1 = 117.",
  "ex": "Với 117 viên bi, chia theo nhóm 2 được 58 nhóm và dư 1. Chữ số cuối trong hệ 2 phải là 1.",
  "d": [
   "Tính từ hàng đơn vị bên phải. 1×64 + 6×8 + 5×1 = 117 trong hệ mười. Đổi ngược để kiểm tra, 1×64 + 1×32 + 1×16 + 1×4 + 1×1 = 117.",
   "Giá trị này là 116 trong hệ mười, thiếu một đơn vị. Kiểm tra phép nhớ ở hàng cuối.",
   "Đổi ngược được 118, thừa một đơn vị. Nếu đây là chỉ số, bạn sẽ chọn phần tử kế tiếp.",
   "Giá trị 119 dư một nhóm 2. Hàng đơn vị đúng nhưng phần có trọng số 2 đã tăng thêm một.",
   "Đề đủ dữ kiện để chọn «1110101». Tính từ hàng đơn vị bên phải. 1×64 + 6×8 + 5×1 = 117 trong hệ mười. Đổi ngược để kiểm tra, 1×64 + 1×32 + 1×16 + 1×4 + 1×1 = 117."
  ],
  "ref": "Chuong_1_Cac_he_thong_so_dem.pdf · Trang 25, bài 6e",
  "lesson": "numbers-octhex",
  "study": {
   "prerequisites": [
    "Đổi mỗi chữ số bát phân sang nhị phân dùng nhóm 3 bit.",
    "1, 6, 5 có các nhóm tương ứng 001, 110, 101."
   ],
   "steps": [
    "Tách 165₈ thành ba chữ số 1, 6, 5.",
    "1 = 1 → 001; 6 = 4 + 2 → 110; 5 = 4 + 1 → 101.",
    "Ghép 001 | 110 | 101 thành 001110101.",
    "Bỏ hai số 0 đầu, được 1110101₂."
   ],
   "check": "165₈ = 64 + 48 + 5 = 117; 1110101₂ = 64 + 32 + 16 + 4 + 1 = 117.",
   "pitfall": "Đổi chữ số 6 thành 101 vì lẫn với 5, khiến nhóm giữa sai."
  }
 },
 {
  "id": "base6-5",
  "c": 1,
  "p": 3,
  "t": "Đổi 5 (cơ số 8) sang hệ cơ số 2. Chọn kết quả không dấu.",
  "o": [
   "101",
   "100",
   "110",
   "111"
  ],
  "a": 0,
  "e": "Tính từ hàng đơn vị bên phải. 5×1 = 5 trong hệ mười. Đổi ngược để kiểm tra, 1×4 + 1×1 = 5.",
  "ex": "Với 5 viên bi, chia theo nhóm 2 được 2 nhóm và dư 1. Chữ số cuối trong hệ 2 phải là 1.",
  "d": [
   "Tính từ hàng đơn vị bên phải. 5×1 = 5 trong hệ mười. Đổi ngược để kiểm tra, 1×4 + 1×1 = 5.",
   "Giá trị này là 4 trong hệ mười, thiếu một đơn vị. Kiểm tra phép nhớ ở hàng cuối.",
   "Đổi ngược được 6, thừa một đơn vị. Nếu đây là chỉ số, bạn sẽ chọn phần tử kế tiếp.",
   "Giá trị 7 dư một nhóm 2. Hàng đơn vị đúng nhưng phần có trọng số 2 đã tăng thêm một.",
   "Đề đủ dữ kiện để chọn «101». Tính từ hàng đơn vị bên phải. 5×1 = 5 trong hệ mười. Đổi ngược để kiểm tra, 1×4 + 1×1 = 5."
  ],
  "ref": "Chuong_1_Cac_he_thong_so_dem.pdf · Trang 25, bài 6f",
  "lesson": "numbers-octhex",
  "study": {
   "prerequisites": [
    "Một chữ số 5 trong bát phân có giá trị thập phân là 5.",
    "Nhóm nhị phân 3 bit dùng các trọng số 4, 2, 1."
   ],
   "steps": [
    "Vì chỉ có một chữ số, giá trị của 5₈ là 5 × 1 = 5.",
    "Tách 5 = 4 + 1, không lấy trọng số 2.",
    "Các bit ở hàng 4, 2, 1 là 1, 0, 1; chọn 101₂."
   ],
   "check": "101₂ = 1 × 4 + 0 × 2 + 1 × 1 = 5, khớp với 5₈.",
   "pitfall": "Chọn 110 là 4 + 2 = 6, nhầm bit hàng 2 với hàng 1."
  }
 },
 {
  "id": "base6-6",
  "c": 1,
  "p": 3,
  "t": "Đổi 257 (cơ số 8) sang hệ cơ số 2. Chọn kết quả không dấu.",
  "o": [
   "10101111",
   "10101110",
   "10110000",
   "10110001"
  ],
  "a": 0,
  "e": "Tính từ hàng đơn vị bên phải. 2×64 + 5×8 + 7×1 = 175 trong hệ mười. Đổi ngược để kiểm tra, 1×128 + 1×32 + 1×8 + 1×4 + 1×2 + 1×1 = 175.",
  "ex": "Với 175 viên bi, chia theo nhóm 2 được 87 nhóm và dư 1. Chữ số cuối trong hệ 2 phải là 1.",
  "d": [
   "Tính từ hàng đơn vị bên phải. 2×64 + 5×8 + 7×1 = 175 trong hệ mười. Đổi ngược để kiểm tra, 1×128 + 1×32 + 1×8 + 1×4 + 1×2 + 1×1 = 175.",
   "Giá trị này là 174 trong hệ mười, thiếu một đơn vị. Kiểm tra phép nhớ ở hàng cuối.",
   "Đổi ngược được 176, thừa một đơn vị. Nếu đây là chỉ số, bạn sẽ chọn phần tử kế tiếp.",
   "Giá trị 177 dư một nhóm 2. Hàng đơn vị đúng nhưng phần có trọng số 2 đã tăng thêm một.",
   "Đề đủ dữ kiện để chọn «10101111». Tính từ hàng đơn vị bên phải. 2×64 + 5×8 + 7×1 = 175 trong hệ mười. Đổi ngược để kiểm tra, 1×128 + 1×32 + 1×8 + 1×4 + 1×2 + 1×1 = 175."
  ],
  "ref": "Chuong_1_Cac_he_thong_so_dem.pdf · Trang 25, bài 6g",
  "lesson": "numbers-octhex",
  "study": {
   "prerequisites": [
    "Mỗi nhóm 3 bit nhị phân có thể viết bằng một chữ số bát phân.",
    "Chỉ những số 0 đầu toàn số mới có thể bỏ mà không đổi giá trị."
   ],
   "steps": [
    "2 = 2 → 010; 5 = 4 + 1 → 101; 7 = 4 + 2 + 1 → 111.",
    "Giữ thứ tự 2, 5, 7 và ghép 010 | 101 | 111.",
    "Bỏ số 0 đầu của 010101111, được 10101111₂."
   ],
   "check": "257₈ = 128 + 40 + 7 = 175; 10101111₂ = 128 + 32 + 8 + 4 + 2 + 1 = 175.",
   "pitfall": "Không giữ đủ 3 bit cho chữ số 2, rồi bỏ cả số 0 cuối nhóm 010, làm sai các nhóm kế."
  }
 },
 {
  "id": "base6-7",
  "c": 1,
  "p": 3,
  "t": "Đổi 1204 (cơ số 8) sang hệ cơ số 2. Chọn kết quả không dấu.",
  "o": [
   "1010000100",
   "1010000011",
   "1010000101",
   "1010000110"
  ],
  "a": 0,
  "e": "Tính từ hàng đơn vị bên phải. 1×512 + 2×64 + 4×1 = 644 trong hệ mười. Đổi ngược để kiểm tra, 1×512 + 1×128 + 1×4 = 644.",
  "ex": "Với 644 viên bi, chia theo nhóm 2 được 322 nhóm và dư 0. Chữ số cuối trong hệ 2 phải là 0.",
  "d": [
   "Tính từ hàng đơn vị bên phải. 1×512 + 2×64 + 4×1 = 644 trong hệ mười. Đổi ngược để kiểm tra, 1×512 + 1×128 + 1×4 = 644.",
   "Giá trị này là 643 trong hệ mười, thiếu một đơn vị. Kiểm tra phép nhớ ở hàng cuối.",
   "Đổi ngược được 645, thừa một đơn vị. Nếu đây là chỉ số, bạn sẽ chọn phần tử kế tiếp.",
   "Giá trị 646 dư một nhóm 2. Hàng đơn vị đúng nhưng phần có trọng số 2 đã tăng thêm một.",
   "Đề đủ dữ kiện để chọn «1010000100». Tính từ hàng đơn vị bên phải. 1×512 + 2×64 + 4×1 = 644 trong hệ mười. Đổi ngược để kiểm tra, 1×512 + 1×128 + 1×4 = 644."
  ],
  "ref": "Chuong_1_Cac_he_thong_so_dem.pdf · Trang 25, bài 6h",
  "lesson": "numbers-octhex",
  "study": {
   "prerequisites": [
    "Nhóm 3 bit ứng với một chữ số bát phân.",
    "Số 0 giữa các chữ số phải đổi thành đủ nhóm 000."
   ],
   "steps": [
    "Đổi 1 → 001, 2 → 010, 0 → 000, 4 → 100.",
    "Ghép đúng thứ tự: 001 | 010 | 000 | 100.",
    "Chuỗi đầy đủ là 001010000100; bỏ hai số 0 đầu.",
    "Kết quả 1010000100₂; chọn chuỗi này."
   ],
   "check": "1204₈ = 512 + 128 + 0 + 4 = 644; 1010000100₂ = 512 + 128 + 4 = 644.",
   "pitfall": "Bỏ nhóm 000 của chữ số 0 ở giữa rồi ghép 124₈, làm số nhỏ đi."
  }
 },
 {
  "id": "base7-0",
  "c": 1,
  "p": 3,
  "t": "Đổi 10110 (cơ số 2) sang hệ cơ số 8. Chọn kết quả không dấu.",
  "o": [
   "26",
   "25",
   "27",
   "36"
  ],
  "a": 0,
  "e": "Tính từ hàng đơn vị bên phải. 1×16 + 1×4 + 1×2 = 22 trong hệ mười. Đổi ngược để kiểm tra, 2×8 + 6×1 = 22.",
  "ex": "Với 22 viên bi, chia theo nhóm 8 được 2 nhóm và dư 6. Chữ số cuối trong hệ 8 phải là 6.",
  "d": [
   "Tính từ hàng đơn vị bên phải. 1×16 + 1×4 + 1×2 = 22 trong hệ mười. Đổi ngược để kiểm tra, 2×8 + 6×1 = 22.",
   "Giá trị này là 21 trong hệ mười, thiếu một đơn vị. Kiểm tra phép nhớ ở hàng cuối.",
   "Đổi ngược được 23, thừa một đơn vị. Nếu đây là chỉ số, bạn sẽ chọn phần tử kế tiếp.",
   "Giá trị 30 dư một nhóm 8. Hàng đơn vị đúng nhưng phần có trọng số 8 đã tăng thêm một.",
   "Đề đủ dữ kiện để chọn «26». Tính từ hàng đơn vị bên phải. 1×16 + 1×4 + 1×2 = 22 trong hệ mười. Đổi ngược để kiểm tra, 2×8 + 6×1 = 22."
  ],
  "ref": "Chuong_1_Cac_he_thong_so_dem.pdf · Trang 25, bài 7a",
  "lesson": "numbers-octhex",
  "study": {
   "prerequisites": [
    "Đổi số nguyên nhị phân sang hệ 8 bằng cách nhóm 3 bit từ bên phải.",
    "Nhóm đầu thiếu bit thì thêm 0 ở bên trái."
   ],
   "steps": [
    "Từ phải, chia 10110 thành 10 | 110.",
    "Thêm 0 trước nhóm đầu thành 010 | 110.",
    "010 = 2; 110 = 4 + 2 = 6.",
    "Ghép hai chữ số thành 26₈; chọn 26."
   ],
   "check": "10110₂ = 16 + 4 + 2 = 22; 26₈ = 2 × 8 + 6 = 22.",
   "pitfall": "Nhóm từ trái thành 101 | 10 rồi đọc là 52; phải bắt đầu ở hàng đơn vị bên phải."
  }
 },
 {
  "id": "base7-1",
  "c": 1,
  "p": 3,
  "t": "Đổi 10001101 (cơ số 2) sang hệ cơ số 8. Chọn kết quả không dấu.",
  "o": [
   "215",
   "214",
   "216",
   "225"
  ],
  "a": 0,
  "e": "Tính từ hàng đơn vị bên phải. 1×128 + 1×8 + 1×4 + 1×1 = 141 trong hệ mười. Đổi ngược để kiểm tra, 2×64 + 1×8 + 5×1 = 141.",
  "ex": "Với 141 viên bi, chia theo nhóm 8 được 17 nhóm và dư 5. Chữ số cuối trong hệ 8 phải là 5.",
  "d": [
   "Tính từ hàng đơn vị bên phải. 1×128 + 1×8 + 1×4 + 1×1 = 141 trong hệ mười. Đổi ngược để kiểm tra, 2×64 + 1×8 + 5×1 = 141.",
   "Giá trị này là 140 trong hệ mười, thiếu một đơn vị. Kiểm tra phép nhớ ở hàng cuối.",
   "Đổi ngược được 142, thừa một đơn vị. Nếu đây là chỉ số, bạn sẽ chọn phần tử kế tiếp.",
   "Giá trị 149 dư một nhóm 8. Hàng đơn vị đúng nhưng phần có trọng số 8 đã tăng thêm một.",
   "Đề đủ dữ kiện để chọn «215». Tính từ hàng đơn vị bên phải. 1×128 + 1×8 + 1×4 + 1×1 = 141 trong hệ mười. Đổi ngược để kiểm tra, 2×64 + 1×8 + 5×1 = 141."
  ],
  "ref": "Chuong_1_Cac_he_thong_so_dem.pdf · Trang 25, bài 7b",
  "lesson": "numbers-octhex",
  "study": {
   "prerequisites": [
    "Mỗi ba bit nhị phân tương ứng một chữ số bát phân.",
    "Các trọng số trong một nhóm là 4, 2, 1."
   ],
   "steps": [
    "Nhóm 10001101 từ phải thành 10 | 001 | 101.",
    "Bổ sung nhóm đầu: 010 | 001 | 101.",
    "010 = 2; 001 = 1; 101 = 4 + 1 = 5.",
    "Đọc các chữ số theo thứ tự được 215₈."
   ],
   "check": "215₈ = 2 × 64 + 1 × 8 + 5 = 128 + 8 + 5 = 141; chuỗi nhị phân cũng bằng 128 + 8 + 4 + 1 = 141.",
   "pitfall": "Đọc nhóm giữa 001 thành 0 vì chỉ nhìn bit đầu, thay vì tính cả ba bit."
  }
 },
 {
  "id": "base7-2",
  "c": 1,
  "p": 3,
  "t": "Đổi 100100001001 (cơ số 2) sang hệ cơ số 8. Chọn kết quả không dấu.",
  "o": [
   "4411",
   "4410",
   "4412",
   "4421"
  ],
  "a": 0,
  "e": "Tính từ hàng đơn vị bên phải. 1×2048 + 1×256 + 1×8 + 1×1 = 2313 trong hệ mười. Đổi ngược để kiểm tra, 4×512 + 4×64 + 1×8 + 1×1 = 2313.",
  "ex": "Với 2313 viên bi, chia theo nhóm 8 được 289 nhóm và dư 1. Chữ số cuối trong hệ 8 phải là 1.",
  "d": [
   "Tính từ hàng đơn vị bên phải. 1×2048 + 1×256 + 1×8 + 1×1 = 2313 trong hệ mười. Đổi ngược để kiểm tra, 4×512 + 4×64 + 1×8 + 1×1 = 2313.",
   "Giá trị này là 2312 trong hệ mười, thiếu một đơn vị. Kiểm tra phép nhớ ở hàng cuối.",
   "Đổi ngược được 2314, thừa một đơn vị. Nếu đây là chỉ số, bạn sẽ chọn phần tử kế tiếp.",
   "Giá trị 2321 dư một nhóm 8. Hàng đơn vị đúng nhưng phần có trọng số 8 đã tăng thêm một.",
   "Đề đủ dữ kiện để chọn «4411». Tính từ hàng đơn vị bên phải. 1×2048 + 1×256 + 1×8 + 1×1 = 2313 trong hệ mười. Đổi ngược để kiểm tra, 4×512 + 4×64 + 1×8 + 1×1 = 2313."
  ],
  "ref": "Chuong_1_Cac_he_thong_so_dem.pdf · Trang 25, bài 7c",
  "lesson": "numbers-octhex",
  "study": {
   "prerequisites": [
    "Nhị phân sang bát phân nhóm đúng 3 bit bắt đầu từ phải.",
    "Nhóm 100 có giá trị 4 và nhóm 001 có giá trị 1."
   ],
   "steps": [
    "100100001001 có 12 bit, chia vừa thành bốn nhóm.",
    "Các nhóm từ trái là 100 | 100 | 001 | 001.",
    "Hai nhóm đầu đều bằng 4; hai nhóm cuối đều bằng 1.",
    "Ghép thành 4411₈; chọn 4411."
   ],
   "check": "4 × 512 + 4 × 64 + 1 × 8 + 1 = 2048 + 256 + 8 + 1 = 2313; nhị phân ban đầu bằng 2048 + 256 + 8 + 1 = 2313.",
   "pitfall": "Nhầm nhóm 001 thành 100 do đọc đảo thứ tự bit trong một nhóm."
  }
 },
 {
  "id": "base7-3",
  "c": 1,
  "p": 3,
  "t": "Đổi 01011011 (cơ số 2) sang hệ cơ số 8. Chọn kết quả không dấu.",
  "o": [
   "133",
   "132",
   "134",
   "143"
  ],
  "a": 0,
  "e": "Tính từ hàng đơn vị bên phải. 1×64 + 1×16 + 1×8 + 1×2 + 1×1 = 91 trong hệ mười. Đổi ngược để kiểm tra, 1×64 + 3×8 + 3×1 = 91.",
  "ex": "Với 91 viên bi, chia theo nhóm 8 được 11 nhóm và dư 3. Chữ số cuối trong hệ 8 phải là 3.",
  "d": [
   "Tính từ hàng đơn vị bên phải. 1×64 + 1×16 + 1×8 + 1×2 + 1×1 = 91 trong hệ mười. Đổi ngược để kiểm tra, 1×64 + 3×8 + 3×1 = 91.",
   "Giá trị này là 90 trong hệ mười, thiếu một đơn vị. Kiểm tra phép nhớ ở hàng cuối.",
   "Đổi ngược được 92, thừa một đơn vị. Nếu đây là chỉ số, bạn sẽ chọn phần tử kế tiếp.",
   "Giá trị 99 dư một nhóm 8. Hàng đơn vị đúng nhưng phần có trọng số 8 đã tăng thêm một.",
   "Đề đủ dữ kiện để chọn «133». Tính từ hàng đơn vị bên phải. 1×64 + 1×16 + 1×8 + 1×2 + 1×1 = 91 trong hệ mười. Đổi ngược để kiểm tra, 1×64 + 3×8 + 3×1 = 91."
  ],
  "ref": "Chuong_1_Cac_he_thong_so_dem.pdf · Trang 25, bài 7d",
  "lesson": "numbers-octhex",
  "study": {
   "prerequisites": [
    "Các số 0 đầu được thêm vào chỉ để nhóm đủ bit.",
    "Một nhóm 011 có giá trị 2 + 1 = 3."
   ],
   "steps": [
    "Nhóm từ phải: 01011011 → 01 | 011 | 011.",
    "Thêm 0 trước nhóm đầu: 001 | 011 | 011.",
    "001 = 1; mỗi nhóm 011 = 3.",
    "Được 133₈; chọn 133."
   ],
   "check": "133₈ = 1 × 64 + 3 × 8 + 3 = 64 + 24 + 3 = 91. Chuỗi ban đầu bằng 64 + 16 + 8 + 2 + 1 = 91.",
   "pitfall": "Dùng 4 bit một nhóm rồi cho 5B là kết quả bát phân; 5B thuộc cách viết hex."
  }
 },
 {
  "id": "base7-4",
  "c": 1,
  "p": 3,
  "t": "Đổi 11111111 (cơ số 2) sang hệ cơ số 8. Chọn kết quả không dấu.",
  "o": [
   "377",
   "376",
   "400",
   "407"
  ],
  "a": 0,
  "e": "Tính từ hàng đơn vị bên phải. 1×128 + 1×64 + 1×32 + 1×16 + 1×8 + 1×4 + 1×2 + 1×1 = 255 trong hệ mười. Đổi ngược để kiểm tra, 3×64 + 7×8 + 7×1 = 255.",
  "ex": "Với 255 viên bi, chia theo nhóm 8 được 31 nhóm và dư 7. Chữ số cuối trong hệ 8 phải là 7.",
  "d": [
   "Tính từ hàng đơn vị bên phải. 1×128 + 1×64 + 1×32 + 1×16 + 1×8 + 1×4 + 1×2 + 1×1 = 255 trong hệ mười. Đổi ngược để kiểm tra, 3×64 + 7×8 + 7×1 = 255.",
   "Giá trị này là 254 trong hệ mười, thiếu một đơn vị. Kiểm tra phép nhớ ở hàng cuối.",
   "Đổi ngược được 256, thừa một đơn vị. Nếu đây là chỉ số, bạn sẽ chọn phần tử kế tiếp.",
   "Giá trị 263 dư một nhóm 8. Hàng đơn vị đúng nhưng phần có trọng số 8 đã tăng thêm một.",
   "Đề đủ dữ kiện để chọn «377». Tính từ hàng đơn vị bên phải. 1×128 + 1×64 + 1×32 + 1×16 + 1×8 + 1×4 + 1×2 + 1×1 = 255 trong hệ mười. Đổi ngược để kiểm tra, 3×64 + 7×8 + 7×1 = 255."
  ],
  "ref": "Chuong_1_Cac_he_thong_so_dem.pdf · Trang 25, bài 7e",
  "lesson": "numbers-octhex",
  "study": {
   "prerequisites": [
    "Trong hệ 8, nhóm 111 nhị phân ứng với chữ số 7.",
    "Nhóm đầu bên trái có thể được thêm 0 để đủ 3 bit."
   ],
   "steps": [
    "Chia 11111111 từ phải thành 11 | 111 | 111.",
    "Viết nhóm đầu thành 011; toàn bộ là 011 | 111 | 111.",
    "011 = 2 + 1 = 3; hai nhóm sau đều bằng 7.",
    "Vậy kết quả là 377₈."
   ],
   "check": "377₈ = 192 + 56 + 7 = 255; tám bit 1 có giá trị không dấu 2⁸ − 1 = 255.",
   "pitfall": "Thêm 1 thay vì thêm 0 vào nhóm đầu, làm kết quả thành 777₈ = 511."
  }
 },
 {
  "id": "base7-5",
  "c": 1,
  "p": 3,
  "t": "Đổi 01110111 (cơ số 2) sang hệ cơ số 8. Chọn kết quả không dấu.",
  "o": [
   "167",
   "166",
   "170",
   "177"
  ],
  "a": 0,
  "e": "Tính từ hàng đơn vị bên phải. 1×64 + 1×32 + 1×16 + 1×4 + 1×2 + 1×1 = 119 trong hệ mười. Đổi ngược để kiểm tra, 1×64 + 6×8 + 7×1 = 119.",
  "ex": "Với 119 viên bi, chia theo nhóm 8 được 14 nhóm và dư 7. Chữ số cuối trong hệ 8 phải là 7.",
  "d": [
   "Tính từ hàng đơn vị bên phải. 1×64 + 1×32 + 1×16 + 1×4 + 1×2 + 1×1 = 119 trong hệ mười. Đổi ngược để kiểm tra, 1×64 + 6×8 + 7×1 = 119.",
   "Giá trị này là 118 trong hệ mười, thiếu một đơn vị. Kiểm tra phép nhớ ở hàng cuối.",
   "Đổi ngược được 120, thừa một đơn vị. Nếu đây là chỉ số, bạn sẽ chọn phần tử kế tiếp.",
   "Giá trị 127 dư một nhóm 8. Hàng đơn vị đúng nhưng phần có trọng số 8 đã tăng thêm một.",
   "Đề đủ dữ kiện để chọn «167». Tính từ hàng đơn vị bên phải. 1×64 + 1×32 + 1×16 + 1×4 + 1×2 + 1×1 = 119 trong hệ mười. Đổi ngược để kiểm tra, 1×64 + 6×8 + 7×1 = 119."
  ],
  "ref": "Chuong_1_Cac_he_thong_so_dem.pdf · Trang 25, bài 7f",
  "lesson": "numbers-octhex",
  "study": {
   "prerequisites": [
    "Nhóm nhị phân sang bát phân phải giữ đúng hàng đơn vị ở bên phải.",
    "110 trong một nhóm 3 bit bằng 4 + 2 = 6."
   ],
   "steps": [
    "01110111 chia từ phải thành 01 | 110 | 111.",
    "Thêm 0 đầu để được 001 | 110 | 111.",
    "Đọc lần lượt 001 = 1, 110 = 6, 111 = 7.",
    "Ghép thành 167₈; chọn 167."
   ],
   "check": "167₈ = 1 × 64 + 6 × 8 + 7 = 64 + 48 + 7 = 119. Nhị phân ban đầu bằng 64 + 32 + 16 + 4 + 2 + 1 = 119.",
   "pitfall": "Đọc 110 thành 7 vì nhầm có ba bit 1; bit cuối của nhóm này là 0."
  }
 },
 {
  "id": "base7-6",
  "c": 1,
  "p": 3,
  "t": "Đổi 1111010111 (cơ số 2) sang hệ cơ số 8. Chọn kết quả không dấu.",
  "o": [
   "1727",
   "1726",
   "1730",
   "1737"
  ],
  "a": 0,
  "e": "Tính từ hàng đơn vị bên phải. 1×512 + 1×256 + 1×128 + 1×64 + 1×16 + 1×4 + 1×2 + 1×1 = 983 trong hệ mười. Đổi ngược để kiểm tra, 1×512 + 7×64 + 2×8 + 7×1 = 983.",
  "ex": "Với 983 viên bi, chia theo nhóm 8 được 122 nhóm và dư 7. Chữ số cuối trong hệ 8 phải là 7.",
  "d": [
   "Tính từ hàng đơn vị bên phải. 1×512 + 1×256 + 1×128 + 1×64 + 1×16 + 1×4 + 1×2 + 1×1 = 983 trong hệ mười. Đổi ngược để kiểm tra, 1×512 + 7×64 + 2×8 + 7×1 = 983.",
   "Giá trị này là 982 trong hệ mười, thiếu một đơn vị. Kiểm tra phép nhớ ở hàng cuối.",
   "Đổi ngược được 984, thừa một đơn vị. Nếu đây là chỉ số, bạn sẽ chọn phần tử kế tiếp.",
   "Giá trị 991 dư một nhóm 8. Hàng đơn vị đúng nhưng phần có trọng số 8 đã tăng thêm một.",
   "Đề đủ dữ kiện để chọn «1727». Tính từ hàng đơn vị bên phải. 1×512 + 1×256 + 1×128 + 1×64 + 1×16 + 1×4 + 1×2 + 1×1 = 983 trong hệ mười. Đổi ngược để kiểm tra, 1×512 + 7×64 + 2×8 + 7×1 = 983."
  ],
  "ref": "Chuong_1_Cac_he_thong_so_dem.pdf · Trang 25, bài 7g",
  "lesson": "numbers-octhex",
  "study": {
   "prerequisites": [
    "Cứ ba bit từ bên phải lập một nhóm bát phân.",
    "Một bit 1 đứng riêng ở nhóm đầu phải bổ sung thành 001."
   ],
   "steps": [
    "1111010111 chia từ phải thành 1 | 111 | 010 | 111.",
    "Thêm hai số 0 đầu: 001 | 111 | 010 | 111.",
    "Các nhóm có giá trị 1, 7, 2, 7.",
    "Đọc thành 1727₈; chọn 1727."
   ],
   "check": "1727₈ = 1 × 512 + 7 × 64 + 2 × 8 + 7 = 512 + 448 + 16 + 7 = 983. Nhị phân bằng 1023 − 32 − 8 = 983.",
   "pitfall": "Nhóm từ trái bắt đầu bằng 111 rồi có nhóm cuối thiếu bit; cách này làm lệch mọi trọng số."
  }
 },
 {
  "id": "base7-7",
  "c": 1,
  "p": 3,
  "t": "Đổi 10111111 (cơ số 2) sang hệ cơ số 8. Chọn kết quả không dấu.",
  "o": [
   "277",
   "276",
   "300",
   "307"
  ],
  "a": 0,
  "e": "Tính từ hàng đơn vị bên phải. 1×128 + 1×32 + 1×16 + 1×8 + 1×4 + 1×2 + 1×1 = 191 trong hệ mười. Đổi ngược để kiểm tra, 2×64 + 7×8 + 7×1 = 191.",
  "ex": "Với 191 viên bi, chia theo nhóm 8 được 23 nhóm và dư 7. Chữ số cuối trong hệ 8 phải là 7.",
  "d": [
   "Tính từ hàng đơn vị bên phải. 1×128 + 1×32 + 1×16 + 1×8 + 1×4 + 1×2 + 1×1 = 191 trong hệ mười. Đổi ngược để kiểm tra, 2×64 + 7×8 + 7×1 = 191.",
   "Giá trị này là 190 trong hệ mười, thiếu một đơn vị. Kiểm tra phép nhớ ở hàng cuối.",
   "Đổi ngược được 192, thừa một đơn vị. Nếu đây là chỉ số, bạn sẽ chọn phần tử kế tiếp.",
   "Giá trị 199 dư một nhóm 8. Hàng đơn vị đúng nhưng phần có trọng số 8 đã tăng thêm một.",
   "Đề đủ dữ kiện để chọn «277». Tính từ hàng đơn vị bên phải. 1×128 + 1×32 + 1×16 + 1×8 + 1×4 + 1×2 + 1×1 = 191 trong hệ mười. Đổi ngược để kiểm tra, 2×64 + 7×8 + 7×1 = 191."
  ],
  "ref": "Chuong_1_Cac_he_thong_so_dem.pdf · Trang 25, bài 7h",
  "lesson": "numbers-octhex",
  "study": {
   "prerequisites": [
    "Nhóm ba bit giữ nguyên thứ tự bit và thứ tự nhóm.",
    "010 = 2, 111 = 7 là các giá trị trong nhóm 3 bit."
   ],
   "steps": [
    "Chia 10111111 từ phải thành 10 | 111 | 111.",
    "Bổ sung số 0 trước nhóm đầu thành 010 | 111 | 111.",
    "Đổi từng nhóm thành các chữ số 2, 7, 7.",
    "Kết quả là 277₈; chọn 277."
   ],
   "check": "277₈ = 2 × 64 + 7 × 8 + 7 = 128 + 56 + 7 = 191; 10111111₂ = 255 − 64 = 191.",
   "pitfall": "Đọc hai bit 10 đầu thành số thập phân mười thay vì giá trị nhị phân 2."
  }
 },
 {
  "id": "base9-0",
  "c": 1,
  "p": 3,
  "t": "Đổi 92 (cơ số 16) sang hệ cơ số 10. Chọn kết quả không dấu.",
  "o": [
   "146",
   "145",
   "147",
   "162"
  ],
  "a": 0,
  "e": "Tính từ hàng đơn vị bên phải. 9×16 + 2×1 = 146 trong hệ mười.",
  "ex": "Với 146 viên bi, chia theo nhóm 16 được 9 nhóm và dư 2. Chữ số cuối trong hệ 16 phải là 2.",
  "d": [
   "Tính từ hàng đơn vị bên phải. 9×16 + 2×1 = 146 trong hệ mười.",
   "Giá trị này là 145 trong hệ mười, thiếu một đơn vị. Kiểm tra phép nhớ ở hàng cuối.",
   "Đổi ngược được 147, thừa một đơn vị. Nếu đây là chỉ số, bạn sẽ chọn phần tử kế tiếp.",
   "Giá trị 162 dư một nhóm 16. Hàng đơn vị đúng nhưng phần có trọng số 16 đã tăng thêm một.",
   "Đề đủ dữ kiện để chọn «146». Tính từ hàng đơn vị bên phải. 9×16 + 2×1 = 146 trong hệ mười."
  ],
  "ref": "Chuong_1_Cac_he_thong_so_dem.pdf · Trang 25, bài 9a",
  "lesson": "numbers-octhex",
  "study": {
   "prerequisites": [
    "Hai hàng của một số hex hai chữ số có trọng số 16 và 1.",
    "Các chữ số 0–9 trong hex có giá trị riêng giống hệ 10."
   ],
   "steps": [
    "92₁₆ có 9 ở hàng 16 và 2 ở hàng đơn vị.",
    "Tính 9 × 16 = 144; 2 × 1 = 2.",
    "Cộng 144 + 2 = 146; chọn 146."
   ],
   "check": "146 = 16 × 9 + 2; chia ngược thu được thương 9 dư 2, đúng 92₁₆.",
   "pitfall": "Đọc 92₁₆ như chín mươi hai vì dùng hàng chục thay cho hàng mười sáu."
  }
 },
 {
  "id": "base9-1",
  "c": 1,
  "p": 3,
  "t": "Đổi 1A6 (cơ số 16) sang hệ cơ số 10. Chọn kết quả không dấu.",
  "o": [
   "422",
   "421",
   "423",
   "438"
  ],
  "a": 0,
  "e": "Tính từ hàng đơn vị bên phải. 1×256 + 10×16 + 6×1 = 422 trong hệ mười.",
  "ex": "Với 422 viên bi, chia theo nhóm 16 được 26 nhóm và dư 6. Chữ số cuối trong hệ 16 phải là 6.",
  "d": [
   "Tính từ hàng đơn vị bên phải. 1×256 + 10×16 + 6×1 = 422 trong hệ mười.",
   "Giá trị này là 421 trong hệ mười, thiếu một đơn vị. Kiểm tra phép nhớ ở hàng cuối.",
   "Đổi ngược được 423, thừa một đơn vị. Nếu đây là chỉ số, bạn sẽ chọn phần tử kế tiếp.",
   "Giá trị 438 dư một nhóm 16. Hàng đơn vị đúng nhưng phần có trọng số 16 đã tăng thêm một.",
   "Đề đủ dữ kiện để chọn «422». Tính từ hàng đơn vị bên phải. 1×256 + 10×16 + 6×1 = 422 trong hệ mười."
  ],
  "ref": "Chuong_1_Cac_he_thong_so_dem.pdf · Trang 25, bài 9b",
  "lesson": "numbers-octhex",
  "study": {
   "prerequisites": [
    "A là chữ số hex có giá trị 10.",
    "Ba trọng số hex từ phải là 1, 16, 256."
   ],
   "steps": [
    "Đặt 1A6 trên các hàng 256, 16, 1.",
    "1 × 256 = 256; A × 16 = 10 × 16 = 160; 6 × 1 = 6.",
    "256 + 160 = 416; 416 + 6 = 422."
   ],
   "check": "422 = 16 × 26 + 6; 26 = 16 × 1 + 10; 1 = 16 × 0 + 1. Dư ngược là 1, A, 6.",
   "pitfall": "Dùng A = 11 sẽ cộng thừa 16 ở hàng giữa."
  }
 },
 {
  "id": "base9-2",
  "c": 1,
  "p": 3,
  "t": "Đổi 37FD (cơ số 16) sang hệ cơ số 10. Chọn kết quả không dấu.",
  "o": [
   "14333",
   "14332",
   "14334",
   "14349"
  ],
  "a": 0,
  "e": "Tính từ hàng đơn vị bên phải. 3×4096 + 7×256 + 15×16 + 13×1 = 14333 trong hệ mười.",
  "ex": "Với 14333 viên bi, chia theo nhóm 16 được 895 nhóm và dư 13. Chữ số cuối trong hệ 16 phải là D.",
  "d": [
   "Tính từ hàng đơn vị bên phải. 3×4096 + 7×256 + 15×16 + 13×1 = 14333 trong hệ mười.",
   "Giá trị này là 14332 trong hệ mười, thiếu một đơn vị. Kiểm tra phép nhớ ở hàng cuối.",
   "Đổi ngược được 14334, thừa một đơn vị. Nếu đây là chỉ số, bạn sẽ chọn phần tử kế tiếp.",
   "Giá trị 14349 dư một nhóm 16. Hàng đơn vị đúng nhưng phần có trọng số 16 đã tăng thêm một.",
   "Đề đủ dữ kiện để chọn «14333». Tính từ hàng đơn vị bên phải. 3×4096 + 7×256 + 15×16 + 13×1 = 14333 trong hệ mười."
  ],
  "ref": "Chuong_1_Cac_he_thong_so_dem.pdf · Trang 25, bài 9c",
  "lesson": "numbers-octhex",
  "study": {
   "prerequisites": [
    "F = 15 và D = 13 trong hệ 16.",
    "Bốn trọng số hex từ trái là 4096, 256, 16, 1."
   ],
   "steps": [
    "37FD₁₆ tách thành 3 × 4096 + 7 × 256 + 15 × 16 + 13 × 1.",
    "Các tích là 12 288, 1792, 240 và 13.",
    "12 288 + 1792 = 14 080; 14 080 + 240 = 14 320.",
    "14 320 + 13 = 14 333; chọn 14333."
   ],
   "check": "14 333 = 16 × 895 + 13; 895 = 16 × 55 + 15; 55 = 16 × 3 + 7; 3 = 16 × 0 + 3. Các dư ngược cho 37FD.",
   "pitfall": "Đổi D thành 14 vì nhầm với E, làm kết quả tăng một đơn vị."
  }
 },
 {
  "id": "base9-3",
  "c": 1,
  "p": 3,
  "t": "Đổi ABCD (cơ số 16) sang hệ cơ số 10. Chọn kết quả không dấu.",
  "o": [
   "43981",
   "43980",
   "43982",
   "43997"
  ],
  "a": 0,
  "e": "Tính từ hàng đơn vị bên phải. 10×4096 + 11×256 + 12×16 + 13×1 = 43981 trong hệ mười.",
  "ex": "Với 43981 viên bi, chia theo nhóm 16 được 2748 nhóm và dư 13. Chữ số cuối trong hệ 16 phải là D.",
  "d": [
   "Tính từ hàng đơn vị bên phải. 10×4096 + 11×256 + 12×16 + 13×1 = 43981 trong hệ mười.",
   "Giá trị này là 43980 trong hệ mười, thiếu một đơn vị. Kiểm tra phép nhớ ở hàng cuối.",
   "Đổi ngược được 43982, thừa một đơn vị. Nếu đây là chỉ số, bạn sẽ chọn phần tử kế tiếp.",
   "Giá trị 43997 dư một nhóm 16. Hàng đơn vị đúng nhưng phần có trọng số 16 đã tăng thêm một.",
   "Đề đủ dữ kiện để chọn «43981». Tính từ hàng đơn vị bên phải. 10×4096 + 11×256 + 12×16 + 13×1 = 43981 trong hệ mười."
  ],
  "ref": "Chuong_1_Cac_he_thong_so_dem.pdf · Trang 25, bài 9d",
  "lesson": "numbers-octhex",
  "study": {
   "prerequisites": [
    "A, B, C, D có giá trị 10, 11, 12, 13.",
    "Mỗi bước dịch sang trái trong hex làm trọng số nhân 16."
   ],
   "steps": [
    "ABCD có các hàng 4096, 256, 16, 1.",
    "Tính 10 × 4096 = 40 960; 11 × 256 = 2816; 12 × 16 = 192; 13 × 1 = 13.",
    "40 960 + 2816 = 43 776; 43 776 + 192 = 43 968.",
    "43 968 + 13 = 43 981; chọn 43981."
   ],
   "check": "Dùng cách gộp từ trái: 10 × 16 + 11 = 171; 171 × 16 + 12 = 2748; 2748 × 16 + 13 = 43 981.",
   "pitfall": "Đọc A, B, C, D như biến chưa biết rồi cho rằng thiếu dữ kiện; chúng là chữ số đã được quy ước."
  }
 },
 {
  "id": "base9-4",
  "c": 1,
  "p": 3,
  "t": "Đổi 000F (cơ số 16) sang hệ cơ số 10. Chọn kết quả không dấu.",
  "o": [
   "15",
   "14",
   "16",
   "31"
  ],
  "a": 0,
  "e": "Tính từ hàng đơn vị bên phải. 15×1 = 15 trong hệ mười.",
  "ex": "Với 15 viên bi, chia theo nhóm 16 được 0 nhóm và dư 15. Chữ số cuối trong hệ 16 phải là F.",
  "d": [
   "Tính từ hàng đơn vị bên phải. 15×1 = 15 trong hệ mười.",
   "Giá trị này là 14 trong hệ mười, thiếu một đơn vị. Kiểm tra phép nhớ ở hàng cuối.",
   "Đổi ngược được 16, thừa một đơn vị. Nếu đây là chỉ số, bạn sẽ chọn phần tử kế tiếp.",
   "Giá trị 31 dư một nhóm 16. Hàng đơn vị đúng nhưng phần có trọng số 16 đã tăng thêm một.",
   "Đề đủ dữ kiện để chọn «15». Tính từ hàng đơn vị bên phải. 15×1 = 15 trong hệ mười."
  ],
  "ref": "Chuong_1_Cac_he_thong_so_dem.pdf · Trang 25, bài 9e",
  "lesson": "numbers-foundation",
  "study": {
   "prerequisites": [
    "Các số 0 đầu số nguyên không làm đổi giá trị.",
    "F là chữ số hex có giá trị 15."
   ],
   "steps": [
    "000F₁₆ có ba chữ số 0 ở các hàng 4096, 256, 16.",
    "Đóng góp của chúng là 0 × 4096 + 0 × 256 + 0 × 16 = 0.",
    "F ở hàng đơn vị cho 15 × 1 = 15; tổng 0 + 15 = 15."
   ],
   "check": "Bỏ các số 0 đầu thành F₁₆; bảng chữ số hex cho F = 15.",
   "pitfall": "Cho chuỗi dài bốn chữ số nên phải có giá trị lớn, dù ba hàng cao đều bằng 0."
  }
 },
 {
  "id": "base9-5",
  "c": 1,
  "p": 3,
  "t": "Đổi 55 (cơ số 16) sang hệ cơ số 10. Chọn kết quả không dấu.",
  "o": [
   "85",
   "84",
   "86",
   "101"
  ],
  "a": 0,
  "e": "Tính từ hàng đơn vị bên phải. 5×16 + 5×1 = 85 trong hệ mười.",
  "ex": "Với 85 viên bi, chia theo nhóm 16 được 5 nhóm và dư 5. Chữ số cuối trong hệ 16 phải là 5.",
  "d": [
   "Tính từ hàng đơn vị bên phải. 5×16 + 5×1 = 85 trong hệ mười.",
   "Giá trị này là 84 trong hệ mười, thiếu một đơn vị. Kiểm tra phép nhớ ở hàng cuối.",
   "Đổi ngược được 86, thừa một đơn vị. Nếu đây là chỉ số, bạn sẽ chọn phần tử kế tiếp.",
   "Giá trị 101 dư một nhóm 16. Hàng đơn vị đúng nhưng phần có trọng số 16 đã tăng thêm một.",
   "Đề đủ dữ kiện để chọn «85». Tính từ hàng đơn vị bên phải. 5×16 + 5×1 = 85 trong hệ mười."
  ],
  "ref": "Chuong_1_Cac_he_thong_so_dem.pdf · Trang 25, bài 9f",
  "lesson": "numbers-octhex",
  "study": {
   "prerequisites": [
    "Trọng số hai chữ số hex là 16 và 1.",
    "Cùng chữ số 5 nhưng ở hai vị trí sẽ đóng góp khác nhau."
   ],
   "steps": [
    "Chữ số 5 bên trái trong 55₁₆ ở hàng 16.",
    "Tính 5 × 16 = 80; chữ số 5 bên phải cho 5 × 1 = 5.",
    "80 + 5 = 85; chọn 85."
   ],
   "check": "85 chia 16 được thương 5 dư 5, nên đổi ngược chính xác thành 55₁₆.",
   "pitfall": "Cộng hai chữ số 5 + 5 = 10 mà quên trọng số hàng trái."
  }
 },
 {
  "id": "base9-6",
  "c": 1,
  "p": 3,
  "t": "Đổi 2C0 (cơ số 16) sang hệ cơ số 10. Chọn kết quả không dấu.",
  "o": [
   "704",
   "703",
   "705",
   "720"
  ],
  "a": 0,
  "e": "Tính từ hàng đơn vị bên phải. 2×256 + 12×16 = 704 trong hệ mười.",
  "ex": "Với 704 viên bi, chia theo nhóm 16 được 44 nhóm và dư 0. Chữ số cuối trong hệ 16 phải là 0.",
  "d": [
   "Tính từ hàng đơn vị bên phải. 2×256 + 12×16 = 704 trong hệ mười.",
   "Giá trị này là 703 trong hệ mười, thiếu một đơn vị. Kiểm tra phép nhớ ở hàng cuối.",
   "Đổi ngược được 705, thừa một đơn vị. Nếu đây là chỉ số, bạn sẽ chọn phần tử kế tiếp.",
   "Giá trị 720 dư một nhóm 16. Hàng đơn vị đúng nhưng phần có trọng số 16 đã tăng thêm một.",
   "Đề đủ dữ kiện để chọn «704». Tính từ hàng đơn vị bên phải. 2×256 + 12×16 = 704 trong hệ mười."
  ],
  "ref": "Chuong_1_Cac_he_thong_so_dem.pdf · Trang 25, bài 9g",
  "lesson": "numbers-octhex",
  "study": {
   "prerequisites": [
    "C trong hex có giá trị 12.",
    "Số 0 cuối giữ hàng đơn vị, không được bỏ trước khi xác định trọng số."
   ],
   "steps": [
    "2C0₁₆ có chữ 2 ở hàng 256, C ở hàng 16 và 0 ở hàng 1.",
    "2 × 256 = 512; 12 × 16 = 192; 0 × 1 = 0.",
    "512 + 192 + 0 = 704; chọn 704."
   ],
   "check": "704 = 16 × 44 + 0; 44 = 16 × 2 + 12; 2 = 16 × 0 + 2. Dư ngược là 2, C, 0.",
   "pitfall": "Bỏ số 0 cuối rồi đổi 2C = 44; bỏ số 0 cuối đã chia giá trị cho 16."
  }
 },
 {
  "id": "base9-7",
  "c": 1,
  "p": 3,
  "t": "Đổi 7FF (cơ số 16) sang hệ cơ số 10. Chọn kết quả không dấu.",
  "o": [
   "2047",
   "2046",
   "2048",
   "2063"
  ],
  "a": 0,
  "e": "Tính từ hàng đơn vị bên phải. 7×256 + 15×16 + 15×1 = 2047 trong hệ mười.",
  "ex": "Với 2047 viên bi, chia theo nhóm 16 được 127 nhóm và dư 15. Chữ số cuối trong hệ 16 phải là F.",
  "d": [
   "Tính từ hàng đơn vị bên phải. 7×256 + 15×16 + 15×1 = 2047 trong hệ mười.",
   "Giá trị này là 2046 trong hệ mười, thiếu một đơn vị. Kiểm tra phép nhớ ở hàng cuối.",
   "Đổi ngược được 2048, thừa một đơn vị. Nếu đây là chỉ số, bạn sẽ chọn phần tử kế tiếp.",
   "Giá trị 2063 dư một nhóm 16. Hàng đơn vị đúng nhưng phần có trọng số 16 đã tăng thêm một.",
   "Đề đủ dữ kiện để chọn «2047». Tính từ hàng đơn vị bên phải. 7×256 + 15×16 + 15×1 = 2047 trong hệ mười."
  ],
  "ref": "Chuong_1_Cac_he_thong_so_dem.pdf · Trang 25, bài 9h",
  "lesson": "numbers-octhex",
  "study": {
   "prerequisites": [
    "F có giá trị 15 trong hex.",
    "Ba trọng số của hex là 256, 16, 1."
   ],
   "steps": [
    "7FF₁₆ = 7 × 256 + 15 × 16 + 15 × 1.",
    "Tính 7 × 256 = 1792; 15 × 16 = 240.",
    "1792 + 240 = 2032; 2032 + 15 = 2047."
   ],
   "check": "7FF₁₆ + 1 = 800₁₆ vì hai F đều chuyển nhớ; 800₁₆ = 8 × 256 = 2048, nên 7FF = 2048 − 1 = 2047.",
   "pitfall": "Cho F = 16 nên cộng thừa ở cả hai hàng cuối."
  }
 },
 {
  "id": "base10-0",
  "c": 1,
  "p": 3,
  "t": "Đổi 75 (cơ số 10) sang hệ cơ số 16. Chọn kết quả không dấu.",
  "o": [
   "4B",
   "4A",
   "4C",
   "5B"
  ],
  "a": 0,
  "e": "Tính từ hàng đơn vị bên phải. 4×16 + 11×1 = 75 trong hệ mười.",
  "ex": "Với 75 viên bi, chia theo nhóm 16 được 4 nhóm và dư 11. Chữ số cuối trong hệ 16 phải là B.",
  "d": [
   "Tính từ hàng đơn vị bên phải. 4×16 + 11×1 = 75 trong hệ mười.",
   "Giá trị này là 74 trong hệ mười, thiếu một đơn vị. Kiểm tra phép nhớ ở hàng cuối.",
   "Đổi ngược được 76, thừa một đơn vị. Nếu đây là chỉ số, bạn sẽ chọn phần tử kế tiếp.",
   "Giá trị 91 dư một nhóm 16. Hàng đơn vị đúng nhưng phần có trọng số 16 đã tăng thêm một.",
   "Đề đủ dữ kiện để chọn «4B». Tính từ hàng đơn vị bên phải. 4×16 + 11×1 = 75 trong hệ mười."
  ],
  "ref": "Chuong_1_Cac_he_thong_so_dem.pdf · Trang 25, bài 10a",
  "lesson": "numbers-octhex",
  "study": {
   "prerequisites": [
    "Chia số hệ 10 cho 16 tìm chữ số hex từ phải sang trái.",
    "Dư 11 được ghi bằng chữ B trong hex."
   ],
   "steps": [
    "75 = 16 × 4 + 11.",
    "4 = 16 × 0 + 4; dừng khi thương bằng 0.",
    "Đọc dư ngược: 4 rồi 11; thay 11 bằng B được 4B₁₆."
   ],
   "check": "4B₁₆ = 4 × 16 + 11 = 64 + 11 = 75.",
   "pitfall": "Ghi kết quả 411 thay vì thay giá trị dư 11 bằng một chữ số B."
  }
 },
 {
  "id": "base10-1",
  "c": 1,
  "p": 3,
  "t": "Đổi 314 (cơ số 10) sang hệ cơ số 16. Chọn kết quả không dấu.",
  "o": [
   "13A",
   "139",
   "13B",
   "14A"
  ],
  "a": 0,
  "e": "Tính từ hàng đơn vị bên phải. 1×256 + 3×16 + 10×1 = 314 trong hệ mười.",
  "ex": "Với 314 viên bi, chia theo nhóm 16 được 19 nhóm và dư 10. Chữ số cuối trong hệ 16 phải là A.",
  "d": [
   "Tính từ hàng đơn vị bên phải. 1×256 + 3×16 + 10×1 = 314 trong hệ mười.",
   "Giá trị này là 313 trong hệ mười, thiếu một đơn vị. Kiểm tra phép nhớ ở hàng cuối.",
   "Đổi ngược được 315, thừa một đơn vị. Nếu đây là chỉ số, bạn sẽ chọn phần tử kế tiếp.",
   "Giá trị 330 dư một nhóm 16. Hàng đơn vị đúng nhưng phần có trọng số 16 đã tăng thêm một.",
   "Đề đủ dữ kiện để chọn «13A». Tính từ hàng đơn vị bên phải. 1×256 + 3×16 + 10×1 = 314 trong hệ mười."
  ],
  "ref": "Chuong_1_Cac_he_thong_so_dem.pdf · Trang 25, bài 10b",
  "lesson": "numbers-octhex",
  "study": {
   "prerequisites": [
    "Đọc số dư các phép chia cho 16 từ cuối lên đầu.",
    "Giá trị dư 10 dùng chữ số A."
   ],
   "steps": [
    "314 = 16 × 19 + 10; ghi dư A.",
    "19 = 16 × 1 + 3; ghi dư 3.",
    "1 = 16 × 0 + 1; ghi dư 1 và dừng.",
    "Đọc ngược thành 13A₁₆; chọn 13A."
   ],
   "check": "13A₁₆ = 1 × 256 + 3 × 16 + 10 = 256 + 48 + 10 = 314.",
   "pitfall": "Ghi 19 làm chữ số đầu của kết quả mà không tiếp tục chia, dù một chữ số hex chỉ có giá trị đến 15."
  }
 },
 {
  "id": "base10-2",
  "c": 1,
  "p": 3,
  "t": "Đổi 2048 (cơ số 10) sang hệ cơ số 16. Chọn kết quả không dấu.",
  "o": [
   "800",
   "7FF",
   "801",
   "810"
  ],
  "a": 0,
  "e": "Tính từ hàng đơn vị bên phải. 8×256 = 2048 trong hệ mười.",
  "ex": "Với 2048 viên bi, chia theo nhóm 16 được 128 nhóm và dư 0. Chữ số cuối trong hệ 16 phải là 0.",
  "d": [
   "Tính từ hàng đơn vị bên phải. 8×256 = 2048 trong hệ mười.",
   "Giá trị này là 2047 trong hệ mười, thiếu một đơn vị. Kiểm tra phép nhớ ở hàng cuối.",
   "Đổi ngược được 2049, thừa một đơn vị. Nếu đây là chỉ số, bạn sẽ chọn phần tử kế tiếp.",
   "Giá trị 2064 dư một nhóm 16. Hàng đơn vị đúng nhưng phần có trọng số 16 đã tăng thêm một.",
   "Đề đủ dữ kiện để chọn «800». Tính từ hàng đơn vị bên phải. 8×256 = 2048 trong hệ mười."
  ],
  "ref": "Chuong_1_Cac_he_thong_so_dem.pdf · Trang 25, bài 10c",
  "lesson": "numbers-octhex",
  "study": {
   "prerequisites": [
    "Trong hex, ba hàng có trọng số 256, 16, 1.",
    "Dư bằng 0 vẫn phải được ghi làm chữ số."
   ],
   "steps": [
    "2048 = 16 × 128 + 0.",
    "128 = 16 × 8 + 0.",
    "8 = 16 × 0 + 8; dừng.",
    "Đọc ngược các dư là 8, 0, 0, nên chọn 800₁₆."
   ],
   "check": "800₁₆ = 8 × 256 + 0 × 16 + 0 = 2048.",
   "pitfall": "Chọn 7FF vì nhầm 2048 với số ngay trước nó là 2047."
  }
 },
 {
  "id": "base10-3",
  "c": 1,
  "p": 3,
  "t": "Đổi 14 (cơ số 10) sang hệ cơ số 16. Chọn kết quả không dấu.",
  "o": [
   "E",
   "D",
   "F",
   "1E"
  ],
  "a": 0,
  "e": "Tính từ hàng đơn vị bên phải. 14×1 = 14 trong hệ mười.",
  "ex": "Với 14 viên bi, chia theo nhóm 16 được 0 nhóm và dư 14. Chữ số cuối trong hệ 16 phải là E.",
  "d": [
   "Tính từ hàng đơn vị bên phải. 14×1 = 14 trong hệ mười.",
   "Giá trị này là 13 trong hệ mười, thiếu một đơn vị. Kiểm tra phép nhớ ở hàng cuối.",
   "Đổi ngược được 15, thừa một đơn vị. Nếu đây là chỉ số, bạn sẽ chọn phần tử kế tiếp.",
   "Giá trị 30 dư một nhóm 16. Hàng đơn vị đúng nhưng phần có trọng số 16 đã tăng thêm một.",
   "Đề đủ dữ kiện để chọn «E». Tính từ hàng đơn vị bên phải. 14×1 = 14 trong hệ mười."
  ],
  "ref": "Chuong_1_Cac_he_thong_so_dem.pdf · Trang 25, bài 10d",
  "lesson": "numbers-foundation",
  "study": {
   "prerequisites": [
    "Hex có một chữ số cho mỗi giá trị 0 đến 15.",
    "A đến F ứng với 10 đến 15, trong đó E = 14."
   ],
   "steps": [
    "14 nhỏ hơn cơ số 16 nên viết được bằng một chữ số hex.",
    "Trong bảng, D = 13, E = 14 và F = 15.",
    "Chọn E; không cần thêm chữ số 1 ở đầu."
   ],
   "check": "14 = 16 × 0 + 14; dư 14 viết E, và thương 0 không tạo thêm hàng.",
   "pitfall": "Chọn 1E, có giá trị 16 + 14 = 30, do tự thêm một hàng 16."
  }
 },
 {
  "id": "base10-4",
  "c": 1,
  "p": 3,
  "t": "Đổi 7245 (cơ số 10) sang hệ cơ số 16. Chọn kết quả không dấu.",
  "o": [
   "1C4D",
   "1C4C",
   "1C4E",
   "1C5D"
  ],
  "a": 0,
  "e": "Tính từ hàng đơn vị bên phải. 1×4096 + 12×256 + 4×16 + 13×1 = 7245 trong hệ mười.",
  "ex": "Với 7245 viên bi, chia theo nhóm 16 được 452 nhóm và dư 13. Chữ số cuối trong hệ 16 phải là D.",
  "d": [
   "Tính từ hàng đơn vị bên phải. 1×4096 + 12×256 + 4×16 + 13×1 = 7245 trong hệ mười.",
   "Giá trị này là 7244 trong hệ mười, thiếu một đơn vị. Kiểm tra phép nhớ ở hàng cuối.",
   "Đổi ngược được 7246, thừa một đơn vị. Nếu đây là chỉ số, bạn sẽ chọn phần tử kế tiếp.",
   "Giá trị 7261 dư một nhóm 16. Hàng đơn vị đúng nhưng phần có trọng số 16 đã tăng thêm một.",
   "Đề đủ dữ kiện để chọn «1C4D». Tính từ hàng đơn vị bên phải. 1×4096 + 12×256 + 4×16 + 13×1 = 7245 trong hệ mười."
  ],
  "ref": "Chuong_1_Cac_he_thong_so_dem.pdf · Trang 25, bài 10e",
  "lesson": "numbers-octhex",
  "study": {
   "prerequisites": [
    "Chia liên tiếp cho 16 tìm các chữ số hex.",
    "Dư 12 viết C, dư 13 viết D."
   ],
   "steps": [
    "7245 = 16 × 452 + 13, ghi D.",
    "452 = 16 × 28 + 4, ghi 4.",
    "28 = 16 × 1 + 12, ghi C; 1 = 16 × 0 + 1, ghi 1.",
    "Đọc dư ngược được 1C4D₁₆."
   ],
   "check": "1 × 4096 + 12 × 256 + 4 × 16 + 13 = 4096 + 3072 + 64 + 13 = 7245.",
   "pitfall": "Đọc các dư D, 4, C, 1 theo thứ tự chia rồi viết D4C1 thay vì 1C4D."
  }
 },
 {
  "id": "base10-5",
  "c": 1,
  "p": 3,
  "t": "Đổi 389 (cơ số 10) sang hệ cơ số 16. Chọn kết quả không dấu.",
  "o": [
   "185",
   "184",
   "186",
   "195"
  ],
  "a": 0,
  "e": "Tính từ hàng đơn vị bên phải. 1×256 + 8×16 + 5×1 = 389 trong hệ mười.",
  "ex": "Với 389 viên bi, chia theo nhóm 16 được 24 nhóm và dư 5. Chữ số cuối trong hệ 16 phải là 5.",
  "d": [
   "Tính từ hàng đơn vị bên phải. 1×256 + 8×16 + 5×1 = 389 trong hệ mười.",
   "Giá trị này là 388 trong hệ mười, thiếu một đơn vị. Kiểm tra phép nhớ ở hàng cuối.",
   "Đổi ngược được 390, thừa một đơn vị. Nếu đây là chỉ số, bạn sẽ chọn phần tử kế tiếp.",
   "Giá trị 405 dư một nhóm 16. Hàng đơn vị đúng nhưng phần có trọng số 16 đã tăng thêm một.",
   "Đề đủ dữ kiện để chọn «185». Tính từ hàng đơn vị bên phải. 1×256 + 8×16 + 5×1 = 389 trong hệ mười."
  ],
  "ref": "Chuong_1_Cac_he_thong_so_dem.pdf · Trang 25, bài 10f",
  "lesson": "numbers-octhex",
  "study": {
   "prerequisites": [
    "Mỗi dư trong phép chia cho 16 nằm từ 0 đến 15.",
    "Các số dư được ghép theo thứ tự từ phép chia cuối về đầu."
   ],
   "steps": [
    "389 = 16 × 24 + 5.",
    "24 = 16 × 1 + 8.",
    "1 = 16 × 0 + 1; đọc dư ngược thành 1, 8, 5.",
    "Chọn 185₁₆, dù cả ba chữ số đều được viết bằng ký hiệu số."
   ],
   "check": "185₁₆ = 1 × 256 + 8 × 16 + 5 = 256 + 128 + 5 = 389.",
   "pitfall": "Đọc kết quả 185 theo hệ 10 vì nó không chứa A–F; cơ số vẫn là 16."
  }
 },
 {
  "id": "base10-6",
  "c": 1,
  "p": 3,
  "t": "Đổi 25619 (cơ số 10) sang hệ cơ số 16. Chọn kết quả không dấu.",
  "o": [
   "6413",
   "6412",
   "6414",
   "6423"
  ],
  "a": 0,
  "e": "Tính từ hàng đơn vị bên phải. 6×4096 + 4×256 + 1×16 + 3×1 = 25619 trong hệ mười.",
  "ex": "Với 25619 viên bi, chia theo nhóm 16 được 1601 nhóm và dư 3. Chữ số cuối trong hệ 16 phải là 3.",
  "d": [
   "Tính từ hàng đơn vị bên phải. 6×4096 + 4×256 + 1×16 + 3×1 = 25619 trong hệ mười.",
   "Giá trị này là 25618 trong hệ mười, thiếu một đơn vị. Kiểm tra phép nhớ ở hàng cuối.",
   "Đổi ngược được 25620, thừa một đơn vị. Nếu đây là chỉ số, bạn sẽ chọn phần tử kế tiếp.",
   "Giá trị 25635 dư một nhóm 16. Hàng đơn vị đúng nhưng phần có trọng số 16 đã tăng thêm một.",
   "Đề đủ dữ kiện để chọn «6413». Tính từ hàng đơn vị bên phải. 6×4096 + 4×256 + 1×16 + 3×1 = 25619 trong hệ mười."
  ],
  "ref": "Chuong_1_Cac_he_thong_so_dem.pdf · Trang 25, bài 10g",
  "lesson": "numbers-octhex",
  "study": {
   "prerequisites": [
    "Thương của phép chia trước tiếp tục làm số bị chia cho 16.",
    "Các chữ số 0–9 vẫn dùng được trong hệ 16, nhưng trọng số khác hệ 10."
   ],
   "steps": [
    "25 619 = 16 × 1601 + 3.",
    "1601 = 16 × 100 + 1.",
    "100 = 16 × 6 + 4; 6 = 16 × 0 + 6.",
    "Đọc dư ngược thành 6, 4, 1, 3 → 6413₁₆."
   ],
   "check": "6 × 4096 + 4 × 256 + 1 × 16 + 3 = 24 576 + 1024 + 16 + 3 = 25 619.",
   "pitfall": "Dừng ở thương 100 rồi ghép nó như một chữ số; phải chia tiếp vì 100 lớn hơn 15."
  }
 },
 {
  "id": "base10-7",
  "c": 1,
  "p": 3,
  "t": "Đổi 4095 (cơ số 10) sang hệ cơ số 16. Chọn kết quả không dấu.",
  "o": [
   "FFF",
   "FFE",
   "1000",
   "100F"
  ],
  "a": 0,
  "e": "Tính từ hàng đơn vị bên phải. 15×256 + 15×16 + 15×1 = 4095 trong hệ mười.",
  "ex": "Với 4095 viên bi, chia theo nhóm 16 được 255 nhóm và dư 15. Chữ số cuối trong hệ 16 phải là F.",
  "d": [
   "Tính từ hàng đơn vị bên phải. 15×256 + 15×16 + 15×1 = 4095 trong hệ mười.",
   "Giá trị này là 4094 trong hệ mười, thiếu một đơn vị. Kiểm tra phép nhớ ở hàng cuối.",
   "Đổi ngược được 4096, thừa một đơn vị. Nếu đây là chỉ số, bạn sẽ chọn phần tử kế tiếp.",
   "Giá trị 4111 dư một nhóm 16. Hàng đơn vị đúng nhưng phần có trọng số 16 đã tăng thêm một.",
   "Đề đủ dữ kiện để chọn «FFF». Tính từ hàng đơn vị bên phải. 15×256 + 15×16 + 15×1 = 4095 trong hệ mười."
  ],
  "ref": "Chuong_1_Cac_he_thong_so_dem.pdf · Trang 25, bài 10h",
  "lesson": "numbers-octhex",
  "study": {
   "prerequisites": [
    "Giá trị 15 là chữ số F trong hex.",
    "Ba chữ số hex chứa 12 bit và giá trị lớn nhất là 2¹² − 1."
   ],
   "steps": [
    "4095 = 16 × 255 + 15, ghi F.",
    "255 = 16 × 15 + 15, ghi F.",
    "15 = 16 × 0 + 15, ghi F và dừng.",
    "Đọc ngược cũng là FFF₁₆; chọn FFF."
   ],
   "check": "FFF₁₆ = 15 × 256 + 15 × 16 + 15 = 3840 + 240 + 15 = 4095. Số kế là 1000₁₆ = 4096.",
   "pitfall": "Chọn 1000 vì nhầm 4095 với lũy thừa 16³ = 4096."
  }
 },
 {
  "id": "base11-0",
  "c": 1,
  "p": 3,
  "t": "Đổi 47 (cơ số 10) sang BCD 8421. Chọn kết quả không dấu.",
  "o": [
   "0100 0111",
   "0100 0110",
   "0100 1000",
   "0101 0111"
  ],
  "a": 0,
  "e": "Đọc từng nhóm bốn bit như một chữ số thập phân. 0100 → 4 · 0111 → 7.",
  "ex": "BCD của 12 là 0001 0010. Đọc cả chuỗi như nhị phân thuần sẽ ra 18, sai ngay ở hàng chục.",
  "d": [
   "Đọc từng nhóm bốn bit như một chữ số thập phân. 0100 → 4 · 0111 → 7.",
   "Giá trị này là 46 trong hệ mười, thiếu một đơn vị. Kiểm tra phép nhớ ở hàng cuối.",
   "Đổi ngược được 48, thừa một đơn vị. Nếu đây là chỉ số, bạn sẽ chọn phần tử kế tiếp.",
   "Giá trị 57 dư một nhóm 10. Hàng đơn vị đúng nhưng phần có trọng số 10 đã tăng thêm một.",
   "Đề đủ dữ kiện để chọn «0100 0111». Đọc từng nhóm bốn bit như một chữ số thập phân. 0100 → 4 · 0111 → 7."
  ],
  "ref": "Chuong_1_Cac_he_thong_so_dem.pdf · Trang 25, bài 11a",
  "lesson": "numbers-bcd",
  "study": {
   "prerequisites": [
    "BCD 8421 ghi từng chữ số thập phân bằng đúng 4 bit.",
    "Trong mỗi nhóm, các trọng số từ trái là 8, 4, 2, 1."
   ],
   "steps": [
    "Tách 47 thành chữ số hàng chục 4 và hàng đơn vị 7.",
    "4 chỉ lấy trọng số 4 nên viết 0100.",
    "7 = 4 + 2 + 1 nên viết 0111.",
    "Ghép theo thứ tự 4 rồi 7: 0100 0111."
   ],
   "check": "Đọc 0100 được 4, đọc 0111 được 7; số thập phân là 4 × 10 + 7 = 47. Có 2 × 4 = 8 bit.",
   "pitfall": "Đổi cả 47 sang nhị phân thuần thành 101111; đó không phải mã BCD của hai chữ số."
  }
 },
 {
  "id": "base11-1",
  "c": 1,
  "p": 3,
  "t": "Đổi 962 (cơ số 10) sang BCD 8421. Chọn kết quả không dấu.",
  "o": [
   "1001 0110 0010",
   "1001 0110 0001",
   "1001 0110 0011",
   "1001 0111 0010"
  ],
  "a": 0,
  "e": "Đọc từng nhóm bốn bit như một chữ số thập phân. 1001 → 9 · 0110 → 6 · 0010 → 2.",
  "ex": "BCD của 12 là 0001 0010. Đọc cả chuỗi như nhị phân thuần sẽ ra 18, sai ngay ở hàng chục.",
  "d": [
   "Đọc từng nhóm bốn bit như một chữ số thập phân. 1001 → 9 · 0110 → 6 · 0010 → 2.",
   "Giá trị này là 961 trong hệ mười, thiếu một đơn vị. Kiểm tra phép nhớ ở hàng cuối.",
   "Đổi ngược được 963, thừa một đơn vị. Nếu đây là chỉ số, bạn sẽ chọn phần tử kế tiếp.",
   "Giá trị 972 dư một nhóm 10. Hàng đơn vị đúng nhưng phần có trọng số 10 đã tăng thêm một.",
   "Đề đủ dữ kiện để chọn «1001 0110 0010». Đọc từng nhóm bốn bit như một chữ số thập phân. 1001 → 9 · 0110 → 6 · 0010 → 2."
  ],
  "ref": "Chuong_1_Cac_he_thong_so_dem.pdf · Trang 25, bài 11b",
  "lesson": "numbers-bcd",
  "study": {
   "prerequisites": [
    "Mỗi chữ số của số hệ 10 giữ một nhóm 4 bit BCD riêng.",
    "Nhóm 1001 biểu diễn 9 vì lấy 8 và 1."
   ],
   "steps": [
    "Tách 962 thành ba chữ số 9, 6, 2.",
    "9 = 8 + 1 → 1001; 6 = 4 + 2 → 0110.",
    "2 chỉ lấy trọng số 2 nên viết 0010.",
    "Ghép 1001 0110 0010, giữ thứ tự trăm, chục, đơn vị."
   ],
   "check": "Các nhóm đọc thành 9, 6, 2; 9 × 100 + 6 × 10 + 2 = 900 + 60 + 2 = 962. Tổng cộng 3 × 4 = 12 bit.",
   "pitfall": "Viết chữ số 2 bằng 10 rồi ghép thiếu hai số 0 đầu nhóm cuối."
  }
 },
 {
  "id": "base11-2",
  "c": 1,
  "p": 3,
  "t": "Đổi 187 (cơ số 10) sang BCD 8421. Chọn kết quả không dấu.",
  "o": [
   "0001 1000 0111",
   "0001 1000 0110",
   "0001 1000 1000",
   "0001 1001 0111"
  ],
  "a": 0,
  "e": "Đọc từng nhóm bốn bit như một chữ số thập phân. 0001 → 1 · 1000 → 8 · 0111 → 7.",
  "ex": "BCD của 12 là 0001 0010. Đọc cả chuỗi như nhị phân thuần sẽ ra 18, sai ngay ở hàng chục.",
  "d": [
   "Đọc từng nhóm bốn bit như một chữ số thập phân. 0001 → 1 · 1000 → 8 · 0111 → 7.",
   "Giá trị này là 186 trong hệ mười, thiếu một đơn vị. Kiểm tra phép nhớ ở hàng cuối.",
   "Đổi ngược được 188, thừa một đơn vị. Nếu đây là chỉ số, bạn sẽ chọn phần tử kế tiếp.",
   "Giá trị 197 dư một nhóm 10. Hàng đơn vị đúng nhưng phần có trọng số 10 đã tăng thêm một.",
   "Đề đủ dữ kiện để chọn «0001 1000 0111». Đọc từng nhóm bốn bit như một chữ số thập phân. 0001 → 1 · 1000 → 8 · 0111 → 7."
  ],
  "ref": "Chuong_1_Cac_he_thong_so_dem.pdf · Trang 25, bài 11c",
  "lesson": "numbers-bcd",
  "study": {
   "prerequisites": [
    "BCD không đổi trọng số giữa các nhóm theo hệ 2 mà giữ từng chữ số thập phân.",
    "Mỗi chữ số cần đủ 4 bit kể cả chữ số nhỏ như 1."
   ],
   "steps": [
    "Tách 187 thành 1, 8, 7.",
    "1 → 0001; 8 chỉ lấy hàng 8 → 1000.",
    "7 = 4 + 2 + 1 → 0111.",
    "Ghép 0001 1000 0111; chọn chuỗi này."
   ],
   "check": "Giải mã được 1 × 100 + 8 × 10 + 7 = 100 + 80 + 7 = 187; cả ba nhóm đều có giá trị không quá 9.",
   "pitfall": "Đọc nhóm 1000 như bù 2 4 bit −8; BCD yêu cầu đọc nó là chữ số 8."
  }
 },
 {
  "id": "base11-3",
  "c": 1,
  "p": 3,
  "t": "Đổi 6727 (cơ số 10) sang BCD 8421. Chọn kết quả không dấu.",
  "o": [
   "0110 0111 0010 0111",
   "0110 0111 0010 0110",
   "0110 0111 0010 1000",
   "0110 0111 0011 0111"
  ],
  "a": 0,
  "e": "Đọc từng nhóm bốn bit như một chữ số thập phân. 0110 → 6 · 0111 → 7 · 0010 → 2 · 0111 → 7.",
  "ex": "BCD của 12 là 0001 0010. Đọc cả chuỗi như nhị phân thuần sẽ ra 18, sai ngay ở hàng chục.",
  "d": [
   "Đọc từng nhóm bốn bit như một chữ số thập phân. 0110 → 6 · 0111 → 7 · 0010 → 2 · 0111 → 7.",
   "Giá trị này là 6726 trong hệ mười, thiếu một đơn vị. Kiểm tra phép nhớ ở hàng cuối.",
   "Đổi ngược được 6728, thừa một đơn vị. Nếu đây là chỉ số, bạn sẽ chọn phần tử kế tiếp.",
   "Giá trị 6737 dư một nhóm 10. Hàng đơn vị đúng nhưng phần có trọng số 10 đã tăng thêm một.",
   "Đề đủ dữ kiện để chọn «0110 0111 0010 0111». Đọc từng nhóm bốn bit như một chữ số thập phân. 0110 → 6 · 0111 → 7 · 0010 → 2 · 0111 → 7."
  ],
  "ref": "Chuong_1_Cac_he_thong_so_dem.pdf · Trang 25, bài 11d",
  "lesson": "numbers-bcd",
  "study": {
   "prerequisites": [
    "BCD giữ mỗi chữ số thập phân thành một nhóm độc lập.",
    "Hai chữ số bằng nhau ở hai vị trí vẫn cần hai nhóm giống nhau."
   ],
   "steps": [
    "6727 có bốn chữ số theo thứ tự 6, 7, 2, 7.",
    "6 = 4 + 2 → 0110; 7 = 4 + 2 + 1 → 0111.",
    "2 → 0010; chữ số 7 cuối cũng là 0111.",
    "Ghép đủ bốn nhóm: 0110 0111 0010 0111."
   ],
   "check": "Đọc lại bốn nhóm thành 6, 7, 2, 7; 6 × 1000 + 7 × 100 + 2 × 10 + 7 = 6000 + 700 + 20 + 7 = 6727. Có 4 × 4 = 16 bit.",
   "pitfall": "Chỉ ghi một nhóm cho hai lần xuất hiện của chữ số 7, làm mất một hàng."
  }
 },
 {
  "id": "base11-4",
  "c": 1,
  "p": 3,
  "t": "Đổi 13 (cơ số 10) sang BCD 8421. Chọn kết quả không dấu.",
  "o": [
   "0001 0011",
   "0001 0010",
   "0001 0100",
   "0010 0011"
  ],
  "a": 0,
  "e": "Đọc từng nhóm bốn bit như một chữ số thập phân. 0001 → 1 · 0011 → 3.",
  "ex": "BCD của 12 là 0001 0010. Đọc cả chuỗi như nhị phân thuần sẽ ra 18, sai ngay ở hàng chục.",
  "d": [
   "Đọc từng nhóm bốn bit như một chữ số thập phân. 0001 → 1 · 0011 → 3.",
   "Giá trị này là 12 trong hệ mười, thiếu một đơn vị. Kiểm tra phép nhớ ở hàng cuối.",
   "Đổi ngược được 14, thừa một đơn vị. Nếu đây là chỉ số, bạn sẽ chọn phần tử kế tiếp.",
   "Giá trị 23 dư một nhóm 10. Hàng đơn vị đúng nhưng phần có trọng số 10 đã tăng thêm một.",
   "Đề đủ dữ kiện để chọn «0001 0011». Đọc từng nhóm bốn bit như một chữ số thập phân. 0001 → 1 · 0011 → 3."
  ],
  "ref": "Chuong_1_Cac_he_thong_so_dem.pdf · Trang 25, bài 11e",
  "lesson": "numbers-bcd",
  "study": {
   "prerequisites": [
    "BCD của hai chữ số có hai nhóm 4 bit.",
    "Chữ số 3 bằng 2 + 1 nên nhóm của nó là 0011."
   ],
   "steps": [
    "Tách 13 thành chữ số 1 và chữ số 3.",
    "Viết 1 thành 0001, giữ đủ bốn vị trí.",
    "Viết 3 = 2 + 1 thành 0011.",
    "Ghép thành 0001 0011; chọn chuỗi đó."
   ],
   "check": "0001 đọc là 1 và 0011 đọc là 3; 1 × 10 + 3 = 13. Nếu đọc cả chuỗi như nhị phân thuần sẽ ra 16 + 2 + 1 = 19, sai quy ước mã.",
   "pitfall": "Viết 1101 vì đó là nhị phân thuần của 13, không phải BCD."
  }
 },
 {
  "id": "base11-5",
  "c": 1,
  "p": 3,
  "t": "Đổi 888 (cơ số 10) sang BCD 8421. Chọn kết quả không dấu.",
  "o": [
   "1000 1000 1000",
   "1000 1000 0111",
   "1000 1000 1001",
   "1000 1001 1000"
  ],
  "a": 0,
  "e": "Đọc từng nhóm bốn bit như một chữ số thập phân. 1000 → 8 · 1000 → 8 · 1000 → 8.",
  "ex": "BCD của 12 là 0001 0010. Đọc cả chuỗi như nhị phân thuần sẽ ra 18, sai ngay ở hàng chục.",
  "d": [
   "Đọc từng nhóm bốn bit như một chữ số thập phân. 1000 → 8 · 1000 → 8 · 1000 → 8.",
   "Giá trị này là 887 trong hệ mười, thiếu một đơn vị. Kiểm tra phép nhớ ở hàng cuối.",
   "Đổi ngược được 889, thừa một đơn vị. Nếu đây là chỉ số, bạn sẽ chọn phần tử kế tiếp.",
   "Giá trị 898 dư một nhóm 10. Hàng đơn vị đúng nhưng phần có trọng số 10 đã tăng thêm một.",
   "Đề đủ dữ kiện để chọn «1000 1000 1000». Đọc từng nhóm bốn bit như một chữ số thập phân. 1000 → 8 · 1000 → 8 · 1000 → 8."
  ],
  "ref": "Chuong_1_Cac_he_thong_so_dem.pdf · Trang 25, bài 11f",
  "lesson": "numbers-bcd",
  "study": {
   "prerequisites": [
    "Nhóm 1000 trong BCD có trọng số 8 nên biểu diễn chữ số 8.",
    "Mỗi vị trí chữ số thập phân cần một nhóm riêng, không phụ thuộc các vị trí còn lại."
   ],
   "steps": [
    "888 có ba chữ số, cả ba đều là 8.",
    "Một chữ số 8 lấy hàng 8, bỏ 4, 2, 1 nên có mã 1000.",
    "Lặp nhóm đúng ba lần theo ba chữ số: 1000 1000 1000."
   ],
   "check": "Ba nhóm đều giải mã thành 8; 8 × 100 + 8 × 10 + 8 = 800 + 80 + 8 = 888. Độ dài là 3 × 4 = 12 bit.",
   "pitfall": "Cho 1000 là số âm vì bit đầu bằng 1; mỗi nhóm ở đây là chữ số BCD không dấu."
  }
 },
 {
  "id": "base11-6",
  "c": 1,
  "p": 3,
  "t": "Đổi 42 689 627 (cơ số 10) sang BCD 8421. Chọn kết quả không dấu.",
  "o": [
   "0100 0010 0110 1000 1001 0110 0010 0111",
   "0100 0010 0110 1000 1001 0110 0010 0110",
   "0100 0010 0110 1000 1001 0110 0010 1000",
   "0100 0010 0110 1000 1001 0110 0011 0111"
  ],
  "a": 0,
  "e": "Đọc từng nhóm bốn bit như một chữ số thập phân. 0100 → 4 · 0010 → 2 · 0110 → 6 · 1000 → 8 · 1001 → 9 · 0110 → 6 · 0010 → 2 · 0111 → 7.",
  "ex": "BCD của 12 là 0001 0010. Đọc cả chuỗi như nhị phân thuần sẽ ra 18, sai ngay ở hàng chục.",
  "d": [
   "Đọc từng nhóm bốn bit như một chữ số thập phân. 0100 → 4 · 0010 → 2 · 0110 → 6 · 1000 → 8 · 1001 → 9 · 0110 → 6 · 0010 → 2 · 0111 → 7.",
   "Giá trị này là 42 689 626 trong hệ mười, thiếu một đơn vị. Kiểm tra phép nhớ ở hàng cuối.",
   "Đổi ngược được 42 689 628, thừa một đơn vị. Nếu đây là chỉ số, bạn sẽ chọn phần tử kế tiếp.",
   "Giá trị 42 689 637 dư một nhóm 10. Hàng đơn vị đúng nhưng phần có trọng số 10 đã tăng thêm một.",
   "Đề đủ dữ kiện để chọn «0100 0010 0110 1000 1001 0110 0010 0111». Đọc từng nhóm bốn bit như một chữ số thập phân. 0100 → 4 · 0010 → 2 · 0110 → 6 · 1000 → 8 · 1001 → 9 · 0110 → 6 · 0010 → 2 · 0111 → 7."
  ],
  "ref": "Chuong_1_Cac_he_thong_so_dem.pdf · Trang 26, bài 11g",
  "lesson": "numbers-bcd",
  "study": {
   "prerequisites": [
    "Khoảng trắng trong 42 689 627 chỉ tách nhóm hàng nghìn để dễ đọc.",
    "Một chữ số BCD cần 4 bit, chữ số 9 có mã 1001.",
    "Mã hóa phải giữ nguyên thứ tự và số lần xuất hiện của các chữ số."
   ],
   "steps": [
    "Bỏ khoảng trắng phân cách hàng nghìn, tách thành tám chữ số 4, 2, 6, 8, 9, 6, 2, 7.",
    "Hai chữ số đầu: 4 → 0100; 2 → 0010.",
    "Ba chữ số tiếp: 6 = 4 + 2 → 0110; 8 → 1000; 9 = 8 + 1 → 1001.",
    "Ba chữ số cuối: 6 → 0110; 2 → 0010; 7 = 4 + 2 + 1 → 0111.",
    "Ghép đủ tám nhóm: 0100 0010 0110 1000 1001 0110 0010 0111."
   ],
   "check": "Giải mã tuần tự được 4, 2, 6, 8, 9, 6, 2, 7, đúng 42 689 627. Có 8 × 4 = 32 bit = 4 byte; mọi nhóm đều trong 0000–1001.",
   "pitfall": "Coi các khoảng trắng hàng nghìn là chữ số hoặc bỏ một nhóm của chữ số 6 xuất hiện lần thứ hai."
  }
 },
 {
  "id": "base11-7",
  "c": 1,
  "p": 3,
  "t": "Đổi 1204 (cơ số 10) sang BCD 8421. Chọn kết quả không dấu.",
  "o": [
   "0001 0010 0000 0100",
   "0001 0010 0000 0011",
   "0001 0010 0000 0101",
   "0001 0010 0001 0100"
  ],
  "a": 0,
  "e": "Đọc từng nhóm bốn bit như một chữ số thập phân. 0001 → 1 · 0010 → 2 · 0000 → 0 · 0100 → 4.",
  "ex": "BCD của 12 là 0001 0010. Đọc cả chuỗi như nhị phân thuần sẽ ra 18, sai ngay ở hàng chục.",
  "d": [
   "Đọc từng nhóm bốn bit như một chữ số thập phân. 0001 → 1 · 0010 → 2 · 0000 → 0 · 0100 → 4.",
   "Giá trị này là 1203 trong hệ mười, thiếu một đơn vị. Kiểm tra phép nhớ ở hàng cuối.",
   "Đổi ngược được 1205, thừa một đơn vị. Nếu đây là chỉ số, bạn sẽ chọn phần tử kế tiếp.",
   "Giá trị 1214 dư một nhóm 10. Hàng đơn vị đúng nhưng phần có trọng số 10 đã tăng thêm một.",
   "Đề đủ dữ kiện để chọn «0001 0010 0000 0100». Đọc từng nhóm bốn bit như một chữ số thập phân. 0001 → 1 · 0010 → 2 · 0000 → 0 · 0100 → 4."
  ],
  "ref": "Chuong_1_Cac_he_thong_so_dem.pdf · Trang 26, bài 11h",
  "lesson": "numbers-bcd",
  "study": {
   "prerequisites": [
    "Chữ số 0 trong BCD có mã 0000 và vẫn cần một nhóm.",
    "Các nhóm giữ hàng nghìn, trăm, chục, đơn vị theo đúng thứ tự số ban đầu."
   ],
   "steps": [
    "1204 tách thành 1, 2, 0, 4.",
    "1 → 0001; 2 → 0010.",
    "0 → 0000 để giữ hàng chục; 4 → 0100.",
    "Ghép 0001 0010 0000 0100; chọn chuỗi đó."
   ],
   "check": "Đọc các nhóm cho 1 × 1000 + 2 × 100 + 0 × 10 + 4 = 1000 + 200 + 0 + 4 = 1204. Bốn nhóm cần 4 × 4 = 16 bit.",
   "pitfall": "Bỏ 0000 ở giữa rồi chỉ còn mã của 124."
  }
 },
 {
  "id": "base13-0",
  "c": 1,
  "p": 3,
  "t": "Đổi 1001 0111 0101 0010 (mã BCD 8421) sang hệ cơ số 10. Chọn kết quả không dấu.",
  "o": [
   "9752",
   "9751",
   "9753",
   "9762"
  ],
  "a": 0,
  "e": "Đọc từng nhóm bốn bit như một chữ số thập phân. 1001 → 9 · 0111 → 7 · 0101 → 5 · 0010 → 2.",
  "ex": "BCD của 12 là 0001 0010. Đọc cả chuỗi như nhị phân thuần sẽ ra 18, sai ngay ở hàng chục.",
  "d": [
   "Đọc từng nhóm bốn bit như một chữ số thập phân. 1001 → 9 · 0111 → 7 · 0101 → 5 · 0010 → 2.",
   "Giá trị này là 9751 trong hệ mười, thiếu một đơn vị. Kiểm tra phép nhớ ở hàng cuối.",
   "Đổi ngược được 9753, thừa một đơn vị. Nếu đây là chỉ số, bạn sẽ chọn phần tử kế tiếp.",
   "Giá trị 9762 dư một nhóm 10. Hàng đơn vị đúng nhưng phần có trọng số 10 đã tăng thêm một.",
   "Đề đủ dữ kiện để chọn «9752». Đọc từng nhóm bốn bit như một chữ số thập phân. 1001 → 9 · 0111 → 7 · 0101 → 5 · 0010 → 2."
  ],
  "ref": "Chuong_1_Cac_he_thong_so_dem.pdf · Trang 26, bài 13a",
  "lesson": "numbers-bcd",
  "study": {
   "prerequisites": [
    "Giải mã BCD phải đọc từng nhóm 4 bit thành một chữ số thập phân.",
    "Các trọng số trong một nhóm là 8, 4, 2, 1.",
    "Giữa các nhóm là các hàng nghìn, trăm, chục, đơn vị của hệ 10."
   ],
   "steps": [
    "1001 = 8 + 1 = 9; 0111 = 4 + 2 + 1 = 7.",
    "0101 = 4 + 1 = 5; 0010 = 2.",
    "Ghép chữ số theo thứ tự 9, 7, 5, 2 thành 9752."
   ],
   "check": "Mã hóa ngược 9752: 9 → 1001; 7 → 0111; 5 → 0101; 2 → 0010, trùng đủ bốn nhóm đầu vào.",
   "pitfall": "Đọc cả chuỗi 16 bit theo nhị phân thuần, tạo trọng số 32768 cho bit đầu dù đề ghi mã BCD."
  }
 },
 {
  "id": "base13-1",
  "c": 1,
  "p": 3,
  "t": "Đổi 0001 1000 0100 (mã BCD 8421) sang hệ cơ số 10. Chọn kết quả không dấu.",
  "o": [
   "184",
   "183",
   "185",
   "194"
  ],
  "a": 0,
  "e": "Đọc từng nhóm bốn bit như một chữ số thập phân. 0001 → 1 · 1000 → 8 · 0100 → 4.",
  "ex": "BCD của 12 là 0001 0010. Đọc cả chuỗi như nhị phân thuần sẽ ra 18, sai ngay ở hàng chục.",
  "d": [
   "Đọc từng nhóm bốn bit như một chữ số thập phân. 0001 → 1 · 1000 → 8 · 0100 → 4.",
   "Giá trị này là 183 trong hệ mười, thiếu một đơn vị. Kiểm tra phép nhớ ở hàng cuối.",
   "Đổi ngược được 185, thừa một đơn vị. Nếu đây là chỉ số, bạn sẽ chọn phần tử kế tiếp.",
   "Giá trị 194 dư một nhóm 10. Hàng đơn vị đúng nhưng phần có trọng số 10 đã tăng thêm một.",
   "Đề đủ dữ kiện để chọn «184». Đọc từng nhóm bốn bit như một chữ số thập phân. 0001 → 1 · 1000 → 8 · 0100 → 4."
  ],
  "ref": "Chuong_1_Cac_he_thong_so_dem.pdf · Trang 26, bài 13b",
  "lesson": "numbers-bcd",
  "study": {
   "prerequisites": [
    "Một nhóm BCD hợp lệ biểu diễn một chữ số từ 0 đến 9.",
    "Bit 1 chọn trọng số trong nhóm, còn bit 0 bỏ trọng số đó."
   ],
   "steps": [
    "Nhóm 0001 lấy hàng 1 nên là chữ số 1.",
    "Nhóm 1000 lấy hàng 8 nên là chữ số 8.",
    "Nhóm 0100 lấy hàng 4 nên là chữ số 4.",
    "Ghép 1, 8, 4 thành 184; chọn 184."
   ],
   "check": "Theo các hàng thập phân: 1 × 100 + 8 × 10 + 4 = 100 + 80 + 4 = 184. Mã ngược của từng chữ số là 0001 1000 0100.",
   "pitfall": "Cộng 1 + 8 + 4 = 13 thay vì ghép thành ba chữ số ở ba hàng khác nhau."
  }
 },
 {
  "id": "base13-2",
  "c": 1,
  "p": 3,
  "t": "Đổi 0110 1001 0101 (mã BCD 8421) sang hệ cơ số 10. Chọn kết quả không dấu.",
  "o": [
   "695",
   "694",
   "696",
   "705"
  ],
  "a": 0,
  "e": "Đọc từng nhóm bốn bit như một chữ số thập phân. 0110 → 6 · 1001 → 9 · 0101 → 5.",
  "ex": "BCD của 12 là 0001 0010. Đọc cả chuỗi như nhị phân thuần sẽ ra 18, sai ngay ở hàng chục.",
  "d": [
   "Đọc từng nhóm bốn bit như một chữ số thập phân. 0110 → 6 · 1001 → 9 · 0101 → 5.",
   "Giá trị này là 694 trong hệ mười, thiếu một đơn vị. Kiểm tra phép nhớ ở hàng cuối.",
   "Đổi ngược được 696, thừa một đơn vị. Nếu đây là chỉ số, bạn sẽ chọn phần tử kế tiếp.",
   "Giá trị 705 dư một nhóm 10. Hàng đơn vị đúng nhưng phần có trọng số 10 đã tăng thêm một.",
   "Đề đủ dữ kiện để chọn «695». Đọc từng nhóm bốn bit như một chữ số thập phân. 0110 → 6 · 1001 → 9 · 0101 → 5."
  ],
  "ref": "Chuong_1_Cac_he_thong_so_dem.pdf · Trang 26, bài 13c",
  "lesson": "numbers-bcd",
  "study": {
   "prerequisites": [
    "BCD tách riêng các nhóm bốn bit, không coi cả chuỗi là một số nhị phân.",
    "Nhóm 1001 có giá trị 8 + 1 = 9."
   ],
   "steps": [
    "0110 = 4 + 2 = 6.",
    "1001 = 8 + 1 = 9; 0101 = 4 + 1 = 5.",
    "Giữ thứ tự ba nhóm, được các chữ số 6, 9, 5.",
    "Số thập phân cần chọn là 695."
   ],
   "check": "6 × 100 + 9 × 10 + 5 = 600 + 90 + 5 = 695. Đổi từng chữ số về BCD lần lượt 0110, 1001, 0101.",
   "pitfall": "Nhầm 1001 thành 10 do coi nó như ký hiệu của một chục; nhóm ấy chỉ là chữ số 9."
  }
 },
 {
  "id": "base13-3",
  "c": 1,
  "p": 3,
  "t": "Đổi 0111 0111 0111 0101 (mã BCD 8421) sang hệ cơ số 10. Chọn kết quả không dấu.",
  "o": [
   "7775",
   "7774",
   "7776",
   "7785"
  ],
  "a": 0,
  "e": "Đọc từng nhóm bốn bit như một chữ số thập phân. 0111 → 7 · 0111 → 7 · 0111 → 7 · 0101 → 5.",
  "ex": "BCD của 12 là 0001 0010. Đọc cả chuỗi như nhị phân thuần sẽ ra 18, sai ngay ở hàng chục.",
  "d": [
   "Đọc từng nhóm bốn bit như một chữ số thập phân. 0111 → 7 · 0111 → 7 · 0111 → 7 · 0101 → 5.",
   "Giá trị này là 7774 trong hệ mười, thiếu một đơn vị. Kiểm tra phép nhớ ở hàng cuối.",
   "Đổi ngược được 7776, thừa một đơn vị. Nếu đây là chỉ số, bạn sẽ chọn phần tử kế tiếp.",
   "Giá trị 7785 dư một nhóm 10. Hàng đơn vị đúng nhưng phần có trọng số 10 đã tăng thêm một.",
   "Đề đủ dữ kiện để chọn «7775». Đọc từng nhóm bốn bit như một chữ số thập phân. 0111 → 7 · 0111 → 7 · 0111 → 7 · 0101 → 5."
  ],
  "ref": "Chuong_1_Cac_he_thong_so_dem.pdf · Trang 26, bài 13d",
  "lesson": "numbers-bcd",
  "study": {
   "prerequisites": [
    "Các nhóm BCD giống nhau cho cùng chữ số nhưng vẫn giữ các hàng riêng.",
    "0111 là 0 × 8 + 1 × 4 + 1 × 2 + 1 × 1 = 7."
   ],
   "steps": [
    "Ba nhóm đầu đều là 0111, mỗi nhóm đọc thành chữ số 7.",
    "Nhóm cuối 0101 = 4 + 1 = 5.",
    "Ghép đủ bốn chữ số theo thứ tự: 7, 7, 7, 5 → 7775."
   ],
   "check": "7 × 1000 + 7 × 100 + 7 × 10 + 5 = 7000 + 700 + 70 + 5 = 7775; mã hóa lại từng chữ số cho đúng ba nhóm 0111 và một nhóm 0101.",
   "pitfall": "Rút ba nhóm 0111 giống nhau thành một nhóm rồi kết luận 75, làm mất hai chữ số."
  }
 },
 {
  "id": "base13-4",
  "c": 1,
  "p": 3,
  "t": "Đổi 0100 1001 0010 (mã BCD 8421) sang hệ cơ số 10. Chọn kết quả không dấu.",
  "o": [
   "492",
   "491",
   "493",
   "502"
  ],
  "a": 0,
  "e": "Đọc từng nhóm bốn bit như một chữ số thập phân. 0100 → 4 · 1001 → 9 · 0010 → 2.",
  "ex": "BCD của 12 là 0001 0010. Đọc cả chuỗi như nhị phân thuần sẽ ra 18, sai ngay ở hàng chục.",
  "d": [
   "Đọc từng nhóm bốn bit như một chữ số thập phân. 0100 → 4 · 1001 → 9 · 0010 → 2.",
   "Giá trị này là 491 trong hệ mười, thiếu một đơn vị. Kiểm tra phép nhớ ở hàng cuối.",
   "Đổi ngược được 493, thừa một đơn vị. Nếu đây là chỉ số, bạn sẽ chọn phần tử kế tiếp.",
   "Giá trị 502 dư một nhóm 10. Hàng đơn vị đúng nhưng phần có trọng số 10 đã tăng thêm một.",
   "Đề đủ dữ kiện để chọn «492». Đọc từng nhóm bốn bit như một chữ số thập phân. 0100 → 4 · 1001 → 9 · 0010 → 2."
  ],
  "ref": "Chuong_1_Cac_he_thong_so_dem.pdf · Trang 26, bài 13e",
  "lesson": "numbers-bcd",
  "study": {
   "prerequisites": [
    "Trong BCD, mỗi nhóm 4 bit cần có giá trị không quá 9.",
    "Giá trị cuối cùng ghép các chữ số theo hàng thập phân."
   ],
   "steps": [
    "0100 chỉ có hàng 4 bằng 1 nên đọc là chữ số 4.",
    "1001 lấy 8 và 1 nên đọc là chữ số 9.",
    "0010 lấy hàng 2 nên đọc là chữ số 2.",
    "Ghép thành 492; chọn 492."
   ],
   "check": "4 × 100 + 9 × 10 + 2 = 400 + 90 + 2 = 492. Đổi ngược ba chữ số 4, 9, 2 lần lượt ra 0100 1001 0010.",
   "pitfall": "Đọc cả chuỗi là hex 492 rồi tính theo hàng 256, 16, 1; BCD dùng hàng thập phân giữa các nhóm."
  }
 },
 {
  "id": "base13-5",
  "c": 1,
  "p": 3,
  "t": "Đổi 0101 0101 0101 (mã BCD 8421) sang hệ cơ số 10. Chọn kết quả không dấu.",
  "o": [
   "555",
   "554",
   "556",
   "565"
  ],
  "a": 0,
  "e": "Đọc từng nhóm bốn bit như một chữ số thập phân. 0101 → 5 · 0101 → 5 · 0101 → 5.",
  "ex": "BCD của 12 là 0001 0010. Đọc cả chuỗi như nhị phân thuần sẽ ra 18, sai ngay ở hàng chục.",
  "d": [
   "Đọc từng nhóm bốn bit như một chữ số thập phân. 0101 → 5 · 0101 → 5 · 0101 → 5.",
   "Giá trị này là 554 trong hệ mười, thiếu một đơn vị. Kiểm tra phép nhớ ở hàng cuối.",
   "Đổi ngược được 556, thừa một đơn vị. Nếu đây là chỉ số, bạn sẽ chọn phần tử kế tiếp.",
   "Giá trị 565 dư một nhóm 10. Hàng đơn vị đúng nhưng phần có trọng số 10 đã tăng thêm một.",
   "Đề đủ dữ kiện để chọn «555». Đọc từng nhóm bốn bit như một chữ số thập phân. 0101 → 5 · 0101 → 5 · 0101 → 5."
  ],
  "ref": "Chuong_1_Cac_he_thong_so_dem.pdf · Trang 26, bài 13f",
  "lesson": "numbers-bcd",
  "study": {
   "prerequisites": [
    "Một nhóm BCD 0101 có giá trị 4 + 1 = 5.",
    "Ba nhóm BCD tạo thành ba vị trí chữ số thập phân."
   ],
   "steps": [
    "Nhóm thứ nhất 0101 = 4 + 1 = 5, ở hàng trăm.",
    "Nhóm thứ hai cũng là 0101 nên hàng chục bằng 5.",
    "Nhóm thứ ba 0101 cho hàng đơn vị bằng 5.",
    "Ghép được 555; chọn 555."
   ],
   "check": "5 × 100 + 5 × 10 + 5 = 500 + 50 + 5 = 555. Mã hóa lại 555 bằng ba lần nhóm 0101 khôi phục toàn bộ đầu vào.",
   "pitfall": "Cộng ba nhóm thành 5 + 5 + 5 = 15 thay vì giữ ba hàng để ghi 555."
  }
 }
];
