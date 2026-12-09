import type { Question, Subject } from '../types/curriculum';

export const questionsGrade5Extra: Record<Subject, Question[]> = {
  tinhoc: [
    // Bài 1 (0E, 2M, 3H)
    {
      id: 5301,
      semester: 1,
      lesson: 'Bài 1: Em có thể làm gì với máy tính?',
      difficulty: 'medium',
      type: 'match',
      question: 'Nối phần mềm máy tính với lợi ích học tập - sáng tạo tương ứng:',
      leftItems: ['Google Meet / Zoom', 'Scratch 3', 'Word / PowerPoint'],
      rightItems: ['Lập trình tạo trò chơi, câu chuyện tương tác', 'Soạn văn bản, tạo bài trình chiếu đẹp mắt', 'Học trực tuyến và thảo luận nhóm từ xa'],
      correct: { 0: 2, 1: 0, 2: 1 },
      explanation: 'Mỗi nhóm phần mềm hỗ trợ đắc lực cho các hoạt động học tập, giao tiếp và sáng tạo sản phẩm số.'
    },
    {
      id: 5302,
      semester: 1,
      lesson: 'Bài 1: Em có thể làm gì với máy tính?',
      difficulty: 'medium',
      type: 'tf',
      question: 'Nhận định: Nhờ máy tính kết nối Internet, học sinh có thể tra cứu từ điển, dịch ngôn ngữ và hợp tác làm bài tập nhóm dù đang ở nhà. ĐÚNG hay SAI?',
      correct: true,
      explanation: 'Đúng! Học tập, giải trí lành mạnh, giao tiếp hợp tác và tạo sản phẩm số là 4 nhóm ứng dụng tiêu biểu của máy tính.'
    },
    {
      id: 5303,
      semester: 1,
      lesson: 'Bài 1: Em có thể làm gì với máy tính?',
      difficulty: 'hard',
      type: 'mcq',
      question: 'Nhóm của An muốn vừa sưu tầm tư liệu ảnh, viết lời giới thiệu và thiết kế bài thuyết trình chung từ xa vào cuối tuần. Cách phối hợp nào phát huy tốt nhất sức mạnh của máy tính?',
      options: [
        'Mỗi bạn tự vẽ trên giấy riêng rồi không trao đổi với ai',
        'Họp nhóm qua Zoom/Google Meet phân công nhiệm vụ, tìm tư liệu tin cậy trên mạng và dùng Word/PowerPoint tổng hợp sản phẩm',
        'Chỉ chơi trò chơi điện tử suốt buổi họp',
        'Dùng máy tính để chép nguyên bài của lớp khác'
      ],
      correct: 1,
      explanation: 'Kết hợp giao tiếp trực tuyến, tìm kiếm thông tin và công cụ văn phòng giúp làm việc nhóm từ xa hiệu quả.'
    },
    {
      id: 5304,
      semester: 1,
      lesson: 'Bài 1: Em có thể làm gì với máy tính?',
      difficulty: 'hard',
      type: 'mcq',
      question: 'Trong trò chơi Mê cung trên Scratch, vì sao dùng 3 ngón tay phải đặt lên 4 phím mũi tên giúp điều khiển nhân vật nhanh nhạy hơn so với dùng 1 ngón mổ từng phím?',
      options: [
        'Vì 3 ngón (trỏ: Trái, giữa: Lên/Xuống, áp út: Phải) luôn túc trực sẵn trên các phím hướng nên phản ứng chuyển hướng tức thì',
        'Vì bàn phím tự chạy bằng pin',
        'Vì Scratch không nhận thao tác của 1 ngón',
        'Vì phím mũi tên nằm ở hàng phím số'
      ],
      correct: 0,
      explanation: 'Phân công đúng 3 ngón tay trên cụm phím mũi tên giúp phản xạ điều khiển nhân vật mượt mà và chính xác.'
    },
    {
      id: 5305,
      semester: 1,
      lesson: 'Bài 1: Em có thể làm gì với máy tính?',
      difficulty: 'hard',
      type: 'mcq',
      question: 'Việc sử dụng công cụ dịch trực tuyến như Google Translate mang lại tiện ích gì và cần lưu ý điều gì khi học tiếng Anh?',
      options: [
        'Giúp dịch nhanh từ/câu để tham khảo nghĩa và nghe phát âm, nhưng cần kiểm tra lại ngữ cảnh vì máy dịch đôi khi chưa sát nghĩa hoàn toàn',
        'Luôn dịch đúng 100% mọi bài thơ tiếng Việt sang tiếng Anh',
        'Thay thế hoàn toàn việc học từ vựng trên lớp',
        'Chỉ dịch được chữ số'
      ],
      correct: 0,
      explanation: 'Công cụ dịch rất hữu ích để tra cứu nhanh và nghe phát âm, song học sinh vẫn cần tự suy nghĩ, kiểm tra lại.'
    },

    // Bài 2 (1E, 1M, 2H)
    {
      id: 5306,
      semester: 1,
      lesson: 'Bài 2: Tìm kiếm thông tin trên website',
      difficulty: 'easy',
      type: 'mcq',
      question: 'Để lưu một bức ảnh đẹp tìm được trên trang web về thư mục trong máy tính, em nháy nút phải chuột vào ảnh rồi chọn lệnh nào?',
      options: ['Open link in new tab', 'Save image as...', 'Reload', 'Delete'],
      correct: 1,
      explanation: 'Lệnh Save image as... cho phép chọn thư mục và đặt tên để lưu bức ảnh từ website về máy.'
    },
    {
      id: 5307,
      semester: 1,
      lesson: 'Bài 2: Tìm kiếm thông tin trên website',
      difficulty: 'medium',
      type: 'mcq',
      question: 'Khi đang xem một website có nhiều chuyên mục lớn ở thanh menu phía trên, muốn tìm nhanh một bài viết cụ thể nằm sâu trong website đó mà không phải mở từng mục, em dùng nút biểu tượng nào?',
      options: ['Biểu tượng kính lúp (ô tìm kiếm trên website)', 'Biểu tượng thùng rác', 'Nút tắt máy tính', 'Nút phóng to phông chữ'],
      correct: 0,
      explanation: 'Ô tìm kiếm (biểu tượng kính lúp) giúp lọc và tìm nhanh bài viết theo từ khóa ngay trong website.'
    },
    {
      id: 5308,
      semester: 1,
      lesson: 'Bài 2: Tìm kiếm thông tin trên website',
      difficulty: 'hard',
      type: 'mcq',
      question: 'Sau khi chép bài trình chiếu vào USB trên máy tính phòng thực hành, bạn Hùng rút thẳng tay chiếc USB ra mà KHÔNG bấm lệnh Eject. Hậu quả nào dễ xảy ra?',
      options: [
        'Tệp vừa chép có thể bị lỗi, không mở được hoặc hỏng dữ liệu trong USB nếu máy vẫn đang ghi dở',
        'USB tự tăng dung lượng lên gấp đôi',
        'Chuột máy tính bị đảo ngược nút',
        'Không bao giờ ảnh hưởng gì'
      ],
      correct: 0,
      explanation: 'Luôn thực hiện Eject và chờ thông báo "Safe To Remove Hardware" để đảm bảo quá trình đọc/ghi dữ liệu trên USB đã kết thúc an toàn.'
    },
    {
      id: 5309,
      semester: 1,
      lesson: 'Bài 2: Tìm kiếm thông tin trên website',
      difficulty: 'hard',
      type: 'mcq',
      question: 'Đang đọc một bài viết hay nằm sâu trong trang con của website Thiếu niên Tiền phong, em muốn quay ngay về trang đầu tiên của website đó để xem các chuyên mục khác. Cách nhanh nhất là gì?',
      options: [
        'Đóng trình duyệt web mở lại',
        'Nháy vào biểu tượng ngôi nhà (Trang chủ / Home) hoặc logo chính của website ở góc trên',
        'Nhấn phím Backspace 20 lần',
        'Tắt Wi-Fi'
      ],
      correct: 1,
      explanation: 'Logo website hoặc biểu tượng ngôi nhà luôn dẫn trực tiếp về Trang chủ (Homepage).'
    },

    // Bài 3 (2E, 0M, 2H)
    {
      id: 5310,
      semester: 1,
      lesson: 'Bài 3: Tìm kiếm thông tin trong giải quyết vấn đề',
      difficulty: 'easy',
      type: 'mcq',
      question: 'Để chuẩn bị quần áo phù hợp cho chuyến du lịch Đà Lạt hoặc Sa Pa sắp tới cùng gia đình, thông tin nào em cần tìm kiếm nhất trên mạng?',
      options: [
        'Dự báo thời tiết, nhiệt độ tại nơi đến trong những ngày đi du lịch',
        'Giá bán máy giặt ở thành phố khác',
        'Lịch thi đấu bóng đá năm ngoái',
        'Tên các hành tinh Hệ Mặt Trời'
      ],
      correct: 0,
      explanation: 'Nắm được nhiệt độ và thời tiết giúp chuẩn bị trang phục ấm hay mát hợp lí.'
    },
    {
      id: 5311,
      semester: 1,
      lesson: 'Bài 3: Tìm kiếm thông tin trong giải quyết vấn đề',
      difficulty: 'easy',
      type: 'tf',
      question: 'Nhận định: Thông tin tìm được càng chính xác, đầy đủ và từ nguồn uy tín thì quyết định giải quyết vấn đề của em càng đúng đắn và hiệu quả. ĐÚNG hay SAI?',
      correct: true,
      explanation: 'Đúng! Chất lượng thông tin đầu vào quyết định trực tiếp chất lượng giải pháp.'
    },
    {
      id: 5312,
      semester: 1,
      lesson: 'Bài 3: Tìm kiếm thông tin trong giải quyết vấn đề',
      difficulty: 'hard',
      type: 'mcq',
      question: 'Chuẩn bị kế hoạch đi tham quan bảo tàng cho cả tổ 8 bạn, thông tin nào KHÔNG thật sự cần thiết phải tìm kiếm khi lập kế hoạch di chuyển và tham quan?',
      options: [
        'Giờ mở cửa và giá vé tham quan bảo tàng',
        'Địa chỉ, khoảng cách đường đi và phương tiện phù hợp',
        'Màu sơn cửa sổ nhà riêng của tất cả khách du lịch từng đến đó',
        'Nội quy cần lưu ý khi vào tham quan bảo tàng'
      ],
      correct: 2,
      explanation: 'Cần chọn lọc thông tin liên quan trực tiếp đến mục tiêu giải quyết vấn đề, tránh mất thời gian vào thông tin thừa.'
    },
    {
      id: 5313,
      semester: 1,
      lesson: 'Bài 3: Tìm kiếm thông tin trong giải quyết vấn đề',
      difficulty: 'hard',
      type: 'mcq',
      question: 'Trong nhóm 4 bạn chuẩn bị bài thuyết trình về "Bảo vệ động vật quý hiếm", cách phân công nào thể hiện sự hợp tác thông minh và công bằng nhất?',
      options: [
        'Giao hết việc cho một bạn giỏi nhất làm một mình',
        'Cả nhóm cùng thảo luận dàn ý rồi phân việc theo thế mạnh từng bạn (tìm tin, tìm ảnh, soạn chữ, kiểm tra lỗi) và có hạn hoàn thành chung',
        'Cả 4 bạn đều chỉ tìm cùng một tấm ảnh',
        'Không ai nhận việc gì cho đến sát giờ nộp'
      ],
      correct: 1,
      explanation: 'Thảo luận thống nhất mục tiêu chung và phân công đúng sở trường giúp cả nhóm hoàn thành công việc nhanh và chất lượng.'
    },

    // Bài 4 (1E, 0M, 3H)
    {
      id: 5314,
      semester: 1,
      lesson: 'Bài 4: Cây thư mục',
      difficulty: 'easy',
      type: 'mcq',
      question: 'Khi đặt tên cho thư mục và tệp trong máy tính, cách đặt tên nào giúp em dễ nhận biết nội dung nhất?',
      options: [
        'Đặt tên chung chung như "New folder 1", "abc", "123"',
        'Đặt tên ngắn gọn, rõ nghĩa, gợi nhớ đúng nội dung (ví dụ: "BaiTapToan", "AnhDaLat")',
        'Đặt tên dài 100 chữ cái không có nghĩa',
        'Đặt mọi tệp cùng một tên giống hệt nhau'
      ],
      correct: 1,
      explanation: 'Tên ngắn gọn, nhất quán và gợi nhớ nội dung giúp quản lí cây thư mục khoa học.'
    },
    {
      id: 5315,
      semester: 1,
      lesson: 'Bài 4: Cây thư mục',
      difficulty: 'hard',
      type: 'mcq',
      question: 'Lan lưu một tệp ảnh tên là "HoaDaoTet.jpg" tuần trước nhưng quên mất đã cất ở thư mục nào trong ổ D:. Sau khi gõ "HoaDaoTet" vào ô Search thấy kết quả hiện ra, làm sao biết tệp đang nằm ở thư mục nào?',
      options: [
        'Nháy nút phải chuột vào kết quả tìm được -> chọn Open file location',
        'Nháy nút Delete xóa đi làm lại',
        'Đổi tên ổ đĩa D:',
        'Mở phần mềm Paint tìm trong bảng màu'
      ],
      correct: 0,
      explanation: 'Lệnh Open file location mở trực tiếp thư mục mẹ đang chứa tệp tìm thấy trong kết quả tìm kiếm.'
    },
    {
      id: 5316,
      semester: 1,
      lesson: 'Bài 4: Cây thư mục',
      difficulty: 'hard',
      type: 'mcq',
      question: 'Nam cần lưu bài học cả năm lớp 5 của 3 môn (Toán, Tiếng Việt, Tin học), mỗi môn gồm bài tập Học kì 1 và Học kì 2. Cách tổ chức cây thư mục nào KHOA HỌC nhất?',
      options: [
        'Tất cả 100 tệp đổ chung vào màn hình Desktop',
        'D:\\Lop5 -> các thư mục con Toan, TiengViet, TinHoc -> trong mỗi môn có thư mục con HK1 và HK2',
        'Tạo 100 thư mục nằm ngang hàng ngoài ổ C:',
        'Đặt tên mọi thư mục là "Moi"'
      ],
      correct: 1,
      explanation: 'Phân tầng rõ từ Lớp -> Môn học -> Học kì giúp lưu trữ gọn gàng, nhất quán và tìm lại cực nhanh.'
    },
    {
      id: 5317,
      semester: 1,
      lesson: 'Bài 4: Cây thư mục',
      difficulty: 'hard',
      type: 'mcq',
      question: 'Nếu trong cửa sổ File Explorer, em gõ từ khóa ".pptx" vào ô Search ở ổ đĩa D:, máy tính sẽ tìm cho em những tệp nào?',
      options: [
        'Tất cả các tệp âm thanh MP3',
        'Tất cả các tệp bài trình chiếu PowerPoint (có phần mở rộng .pptx) nằm trong ổ đĩa D:',
        'Các thư mục rỗng',
        'Chỉ tìm được tệp có tên là "pptx.docx"'
      ],
      correct: 1,
      explanation: 'Tìm kiếm theo phần mở rộng (như .pptx, .docx, .jpg) là mẹo rất hay để lọc nhanh toàn bộ tệp cùng loại.'
    },

    // Bài 5 (1E, 1M, 2H)
    {
      id: 5318,
      semester: 1,
      lesson: 'Bài 5: Bản quyền nội dung thông tin',
      difficulty: 'easy',
      type: 'mcq',
      question: 'Khi em dùng một bức ảnh tải trên mạng (trong phạm vi được phép chia sẻ) để minh họa vào bài báo tường của lớp, em cần làm gì dưới bức ảnh?',
      options: [
        'Ghi tên mình là người chụp bức ảnh đó',
        'Ghi rõ nguồn trích dẫn hoặc tên tác giả (hoặc ghi "Sưu tầm" nếu không rõ tên tác giả)',
        'Xóa hết thông tin tác giả đi',
        'Không cần ghi chú gì cả'
      ],
      correct: 1,
      explanation: 'Ghi rõ nguồn trích dẫn thể hiện sự tôn trọng bản quyền tác giả và trung thực trong học tập.'
    },
    {
      id: 5319,
      semester: 1,
      lesson: 'Bài 5: Bản quyền nội dung thông tin',
      difficulty: 'medium',
      type: 'mcq',
      question: 'Hành động nào sau đây thể hiện sự TÔN TRỌNG QUYỀN RIÊNG TƯ của bạn bè và người thân khi dùng máy tính?',
      options: [
        'Lén đọc tin nhắn, email hoặc nhật kí trên máy tính khi bạn quên tắt màn hình',
        'Không tự ý xem trộm thư mục riêng tư, tin nhắn của người khác và nhắc bạn đăng xuất/khóa màn hình khi rời máy',
        'Chụp ảnh nhật kí của bạn rồi gửi lên nhóm lớp',
        'Đổi mật khẩu tài khoản của bạn cho vui'
      ],
      correct: 1,
      explanation: 'Tôn trọng sự riêng tư là đạo đức quan trọng trong môi trường số và đời sống.'
    },
    {
      id: 5320,
      semester: 1,
      lesson: 'Bài 5: Bản quyền nội dung thông tin',
      difficulty: 'hard',
      type: 'mcq',
      question: 'Minh tự sáng tác một bài thơ hay gõ trên Word để dự thi viết báo tường tuần tới. Trước ngày nộp bài, Minh nên làm gì để bảo vệ quyền tác giả cho tác phẩm của mình?',
      options: [
        'Đăng công khai tệp gốc chưa có tên lên khắp mọi nơi cho mọi người tải về sửa',
        'Ghi rõ tên tác giả của mình dưới bài thơ (có thể thêm kí hiệu ©), lưu giữ bản gốc cẩn thận và chưa chia sẻ rộng rãi khi chưa công bố',
        'Nhờ bạn khác đứng tên hộ',
        'Xóa tên tác giả đi'
      ],
      correct: 1,
      explanation: 'Ghi tên tác giả lên sản phẩm và giữ bí mật bản đang hoàn thiện giúp bảo vệ quyền tác giả.'
    },
    {
      id: 5321,
      semester: 1,
      lesson: 'Bài 5: Bản quyền nội dung thông tin',
      difficulty: 'hard',
      type: 'tf',
      question: 'Nhận định: Nếu một tác giả ghi rõ trên website rằng "Không cho phép sao chép hoặc đăng lại hình ảnh khi chưa có sự đồng ý", ta vẫn có thể lấy dùng tự do miễn là ghi tên tác giả. ĐÚNG hay SAI?',
      correct: false,
      explanation: 'Sai! Tác giả có quyền quyết định cho phép hay không cho phép sử dụng tác phẩm; khi tác giả không cho phép, ta không được tự ý lấy dùng.'
    },

    // Bài 6 (1E, 0M, 3H)
    {
      id: 5322,
      semester: 1,
      lesson: 'Bài 6: Định dạng kí tự và bố trí hình ảnh trong văn bản',
      difficulty: 'easy',
      type: 'mcq',
      question: 'Khi mới chèn một bức ảnh vào giữa đoạn văn bản trong Microsoft Word, mặc định bức ảnh nằm ở chế độ bố trí nào?',
      options: ['Square', 'In Line with Text (cùng dòng với văn bản)', 'Tight', 'Top and Bottom'],
      correct: 1,
      explanation: 'Mặc định ảnh mới chèn ở chế độ In Line with Text nên chiếm một dòng cao bằng chiều cao ảnh.'
    },
    {
      id: 5323,
      semester: 1,
      lesson: 'Bài 6: Định dạng kí tự và bố trí hình ảnh trong văn bản',
      difficulty: 'hard',
      type: 'mcq',
      question: 'Sau khi chèn ảnh minh họa vào bài báo tường trong Word, em muốn các dòng chữ tự động DÀN ĐỀU ÔM XUNG QUANH KHUNG VUÔNG CỦA ẢNH cho gọn đẹp và kéo di chuyển ảnh tự do. Em chọn kiểu nào trong Layout Options?',
      options: [
        'Giữ nguyên In Line with Text',
        'Chọn Square (hoặc Tight) trong nhóm With Text Wrapping',
        'Chọn cỡ chữ nhỏ lại còn 5',
        'Xóa văn bản đi để mỗi ảnh'
      ],
      correct: 1,
      explanation: 'Kiểu Square thuộc nhóm With Text Wrapping giúp văn bản chảy gọn quanh khung hình ảnh và dễ kéo đặt vị trí ảnh.'
    },
    {
      id: 5324,
      semester: 1,
      lesson: 'Bài 6: Định dạng kí tự và bố trí hình ảnh trong văn bản',
      difficulty: 'hard',
      type: 'mcq',
      question: 'Để tạo sự phân cấp rõ ràng, trang trọng cho một bài thơ trình bày trên Word, cách định dạng nhóm Font nào hợp lí nhất?',
      options: [
        'Tiêu đề, nội dung thơ và tên tác giả để cỡ chữ và kiểu chữ y hệt nhau',
        'Tiêu đề cỡ chữ lớn hơn, in ĐẬM (B) nổi bật; nội dung bài thơ rõ ràng cân đối; tên tác giả đặt ở dưới, cỡ vừa và in NGHIÊNG (I)',
        'Mỗi chữ cái một màu và một phông chữ khác nhau',
        'Gạch chân toàn bộ cả bài thơ'
      ],
      correct: 1,
      explanation: 'Phân cấp kiểu chữ (đậm cho tiêu đề, nghiêng cho tác giả/nguồn) giúp văn bản hài hòa, dễ đọc và thẩm mĩ.'
    },
    {
      id: 5325,
      semester: 1,
      lesson: 'Bài 6: Định dạng kí tự và bố trí hình ảnh trong văn bản',
      difficulty: 'hard',
      type: 'mcq',
      question: 'Em mở tài liệu Word nhưng KHÔNG THẤY nút Layout Options (hình cầu vồng góc trên phải ảnh) xuất hiện đâu cả. Vì sao?',
      options: [
        'Vì Word bị hỏng hoàn toàn',
        'Vì em chưa nháy chuột chọn trực tiếp vào bức ảnh đó',
        'Vì ảnh màu trắng đen không có Layout Options',
        'Vì chưa nhấn F5'
      ],
      correct: 1,
      explanation: 'Biểu tượng Layout Options chỉ hiện ra ở góc trên phải khung ảnh khi bức ảnh đang được nháy chọn.'
    },

    // Bài 7 (1E, 0M, 3H)
    {
      id: 5326,
      semester: 1,
      lesson: 'Bài 7: Thực hành soạn thảo văn bản',
      difficulty: 'easy',
      type: 'tf',
      question: 'Nhận định: Trước khi nộp bài thực hành soạn thảo văn bản, em nên đọc lại toàn bộ bài để soát lỗi chính tả, khoảng trắng và lưu bài bằng File -> Save. ĐÚNG hay SAI?',
      correct: true,
      explanation: 'Đúng! Rà soát lỗi chính tả và trình bày giúp văn bản hoàn chỉnh, sạch đẹp.'
    },
    {
      id: 5327,
      semester: 1,
      lesson: 'Bài 7: Thực hành soạn thảo văn bản',
      difficulty: 'hard',
      type: 'mcq',
      question: 'Khi gõ bài thơ có 4 khổ trong đó câu điệp khúc "Việt Nam quê hương em" lặp lại ở cuối cả 4 khổ, cách làm nào vừa nhanh vừa đảm bảo không gõ sai chính tả?',
      options: [
        'Gõ lại từng chữ cả 4 lần cho chắc',
        'Gõ đúng chuẩn 1 lần ở khổ đầu, bôi đen nhấn Ctrl+C rồi dán (Ctrl+V) vào cuối các khổ còn lại',
        'Chèn 4 bức ảnh thay cho chữ',
        'Chỉ gõ ở khổ 1 rồi bỏ trống 3 khổ sau'
      ],
      correct: 1,
      explanation: 'Vận dụng Copy (Ctrl+C) và Paste (Ctrl+V) giúp tiết kiệm thời gian và đảm bảo nhất quán cho các phần lặp lại.'
    },
    {
      id: 5328,
      semester: 1,
      lesson: 'Bài 7: Thực hành soạn thảo văn bản',
      difficulty: 'hard',
      type: 'mcq',
      question: 'Khi chọn một bức ảnh sưu tầm trên Internet chèn vào bài văn bản Word thực hành, hai thao tác nào em nên làm thêm để bài vừa đẹp vừa đúng quy định bản quyền?',
      options: [
        'Đổi kiểu bố trí ảnh (Square/Top and Bottom) cho hài hòa với chữ VÀ ghi chú thích kèm nguồn ảnh ở bên dưới',
        'Kéo giãn méo ảnh kín trang và xóa hết tên tác giả',
        'Tô đen toàn bộ ảnh',
        'Chèn thêm 10 trang trống'
      ],
      correct: 0,
      explanation: 'Bố trí ảnh hợp lí kèm chú thích và ghi nguồn thể hiện kĩ năng soạn thảo thành thạo và văn hóa tôn trọng bản quyền.'
    },
    {
      id: 5329,
      semester: 1,
      lesson: 'Bài 7: Thực hành soạn thảo văn bản',
      difficulty: 'hard',
      type: 'mcq',
      question: 'Khi kéo dời một bức ảnh đã chọn kiểu Square sang bên phải đoạn văn bản nhưng lỡ che mất 1 dòng chữ bên dưới hoặc đẩy dòng lung tung, em cần kiểm tra điều gì?',
      options: [
        'Kiểm tra xem kiểu Layout Options đã chọn thuộc nhóm With Text Wrapping (như Square) chưa và căn chỉnh kích thước ảnh vừa phải bằng nút góc',
        'Xóa đoạn văn đó đi',
        'Đóng Word không lưu',
        'Nhấn Ctrl + A rồi Delete'
      ],
      correct: 0,
      explanation: 'Đảm bảo đúng chế độ ngắt chữ (Square/Tight) và kích thước ảnh cân đối giúp chữ dàn gọn bên cạnh ảnh.'
    },

    // Bài 8A (1E, 1M, 2H)
    {
      id: 5330,
      semester: 1,
      lesson: 'Bài 8A: Làm quen với phần mềm đồ họa',
      difficulty: 'easy',
      type: 'mcq',
      question: 'Trong phần mềm vẽ Paint, công cụ hình chiếc xô đổ sơn (Fill with color) dùng để làm gì?',
      options: ['Tô màu kín vào bên trong một vùng khép kín', 'Viết chữ lên tranh', 'Cắt một phần hình ảnh', 'Lật ngược hình'],
      correct: 0,
      explanation: 'Fill with color dùng để đổ màu nhanh cho vùng hình khép kín.'
    },
    {
      id: 5331,
      semester: 1,
      lesson: 'Bài 8A: Làm quen với phần mềm đồ họa',
      difficulty: 'medium',
      type: 'mcq',
      question: 'Trong hộp màu của phần mềm Paint, sự khác nhau giữa Color 1 và Color 2 là gì?',
      options: [
        'Color 1 quy định màu nét vẽ và màu tô chính (nháy chuột trái); Color 2 quy định màu nền và màu cục tẩy Eraser (nháy chuột phải)',
        'Color 1 chỉ dùng để tẩy; Color 2 không có tác dụng',
        'Cả hai đều chỉ tô được màu đen',
        'Color 2 dùng để gõ chữ'
      ],
      correct: 0,
      explanation: 'Ghi nhớ: Color 1 là màu vẽ (foreground), Color 2 là màu nền/tẩy (background).'
    },
    {
      id: 5332,
      semester: 1,
      lesson: 'Bài 8A: Làm quen với phần mềm đồ họa',
      difficulty: 'hard',
      type: 'mcq',
      question: 'An vẽ một bông hoa trên nền trắng rồi dùng Select kéo ghép lên nền bầu trời xanh, nhưng quanh bông hoa lại dính theo một ô vuông màu trắng che mất bầu trời. An cần bật tùy chọn nào trong Select?',
      options: [
        'Bật tùy chọn Transparent selection (chọn trong suốt) và đảm bảo Color 2 đang là màu trắng',
        'Bấm Invert color',
        'Chọn công cụ Eraser xóa bầu trời',
        'Phóng to tranh 800%'
      ],
      correct: 0,
      explanation: 'Transparent selection biến vùng màu Color 2 (nền trắng) thành trong suốt khi di chuyển hoặc sao chép hình.'
    },
    {
      id: 5333,
      semester: 1,
      lesson: 'Bài 8A: Làm quen với phần mềm đồ họa',
      difficulty: 'hard',
      type: 'mcq',
      question: 'Em đổ màu xanh vào một bông hoa vừa vẽ bằng bút chì trong Paint, nhưng ngay lập tức... TOÀN BỘ MÀN HÌNH TRANG VẼ BỊ NHUỘM XANH HẾT! Nguyên nhân lỗi này là gì?',
      options: [
        'Đường viền cánh hoa bị hở (chưa khép kín hoàn toàn) nên màu tràn qua khe hở ra toàn trang',
        'Chuột máy tính bị hỏng',
        'Color 1 không dùng được màu xanh',
        'Cỡ nét vẽ quá đậm'
      ],
      correct: 0,
      explanation: 'Khi đổ màu bằng Fill with color, vùng hình phải khép kín hoàn toàn nếu không màu sẽ tràn ra ngoài. Nhấn Ctrl+Z hoàn tác và nối kín viền trước khi tô.'
    },

    // Bài 9A (1E, 1M, 2H)
    {
      id: 5334,
      semester: 1,
      lesson: 'Bài 9A: Sử dụng phần mềm đồ họa tạo sản phẩm số',
      difficulty: 'easy',
      type: 'mcq',
      question: 'Để viết dòng chữ "Chúc mừng ngày 20-11" lên tấm thiệp thiết kế bằng Paint, em chọn công cụ nào trong nhóm Tools?',
      options: ['Biểu tượng chữ A (Text)', 'Cục tẩy (Eraser)', 'Kính lúp (Magnifier)', 'Ống hút màu (Color picker)'],
      correct: 0,
      explanation: 'Công cụ Text (chữ A) dùng để nhập và định dạng văn bản trực tiếp trên trang vẽ Paint.'
    },
    {
      id: 5335,
      semester: 1,
      lesson: 'Bài 9A: Sử dụng phần mềm đồ họa tạo sản phẩm số',
      difficulty: 'medium',
      type: 'mcq',
      question: 'Muốn tạo một chùm 5 quả bóng bay giống nhau nhiều màu sắc trên tấm thiệp trong Paint mà không phải vẽ lại từng quả từ đầu, cách làm nhanh nhất là gì?',
      options: [
        'Vẽ 1 quả bóng chuẩn -> dùng Select (bật Transparent selection) -> Copy/Paste thành nhiều quả rồi dùng Fill with color đổi màu từng quả',
        'Vẽ bằng tay từng quả rồi xóa đi',
        'Tắt Paint mở Word',
        'Nhấn phím Enter 5 lần'
      ],
      correct: 0,
      explanation: 'Nhân bản bằng Select + Copy/Paste với Transparent selection giúp tiết kiệm thời gian và tạo hình đồng đều.'
    },
    {
      id: 5336,
      semester: 1,
      lesson: 'Bài 9A: Sử dụng phần mềm đồ họa tạo sản phẩm số',
      difficulty: 'hard',
      type: 'mcq',
      question: 'Em vừa vẽ xong một chú chim quay mỏ sang PHẢI để trang trí thiệp, giờ muốn tạo thêm một chú chim đối xứng quay mỏ sang TRÁI chụm đầu vào nhau. Em thao tác thế nào trong Paint?',
      options: [
        'Chọn chú chim -> Copy & Paste -> vào Rotate -> chọn Flip horizontal (lật ngang)',
        'Vào Rotate -> chọn Rotate 180° (chú chim sẽ bị lộn ngược chân lên trời)',
        'Xóa chú chim đi',
        'Dùng cục tẩy xóa mỏ chim'
      ],
      correct: 0,
      explanation: 'Flip horizontal lật đối xứng theo chiều ngang giữ nguyên đầu ở trên, còn Rotate 180° làm hình lộn ngược.'
    },
    {
      id: 5337,
      semester: 1,
      lesson: 'Bài 9A: Sử dụng phần mềm đồ họa tạo sản phẩm số',
      difficulty: 'hard',
      type: 'tf',
      question: 'Nhận định: Sau khi dùng công cụ Text gõ lời chúc trong Paint và nháy chuột ra ngoài khung chữ để cố định chữ thành nét vẽ, em vẫn có thể nháy vào lại dòng chữ đó để sửa phông chữ như trong Word. ĐÚNG hay SAI?',
      correct: false,
      explanation: 'Sai! Trong Paint, khi đã nháy ra ngoài khung Text, chữ biến thành hình ảnh trên trang vẽ không thể sửa lại phông/cỡ chữ được nữa (chỉ có thể nhấn Ctrl+Z hoàn tác).'
    },

    // Bài 8B (0E, 1M, 3H)
    {
      id: 5338,
      semester: 1,
      lesson: 'Bài 8B: Làm sản phẩm thủ công theo video hướng dẫn',
      difficulty: 'medium',
      type: 'match',
      question: 'Nối nút điều khiển trên trình phát video với tác dụng giúp em tự học làm sản phẩm thủ công:',
      leftItems: ['Nút Tạm dừng (Pause)', 'Thanh tiến trình (tua lùi)', 'Nút Toàn màn hình (Full screen)'],
      rightItems: ['Xem lại ngay đoạn thao tác khó vừa lướt qua', 'Phóng to video nhìn rõ từng nếp gấp nhỏ', 'Dừng hình để tay mình gấp kịp theo hướng dẫn'],
      correct: { 0: 2, 1: 0, 2: 1 },
      explanation: 'Tạm dừng, tua lại và phóng to toàn màn hình là 3 thao tác quan trọng khi học qua video.'
    },
    {
      id: 5339,
      semester: 1,
      lesson: 'Bài 8B: Làm sản phẩm thủ công theo video hướng dẫn',
      difficulty: 'hard',
      type: 'mcq',
      question: 'Khi xem video hướng dẫn gấp hạc giấy Origami, ở phút thứ 02:15 người hướng dẫn gấp nếp cánh rất nhanh khiến em làm chưa kịp. Cách học hiệu quả nhất lúc này là gì?',
      options: [
        'Bỏ qua đoạn đó và gấp bừa cho xong',
        'Bấm Pause (Tạm dừng), kéo thanh tiến trình lùi lại 02:10 để xem kĩ lại thao tác rồi mới gấp tiếp',
        'Tắt hẳn máy tính không làm nữa',
        'Tăng tốc độ phát video lên 2x'
      ],
      correct: 1,
      explanation: 'Chủ động tạm dừng và tua lại đoạn khó giúp nắm chắc kĩ thuật trước khi chuyển sang bước sau.'
    },
    {
      id: 5340,
      semester: 1,
      lesson: 'Bài 8B: Làm sản phẩm thủ công theo video hướng dẫn',
      difficulty: 'hard',
      type: 'mcq',
      question: 'Trong khi tìm kiếm video hướng dẫn gấp giấy thủ công trên Internet, nếu kết quả tìm kiếm hiện ra các video có tiêu đề giật gân hoặc nội dung không phù hợp lứa tuổi học sinh, em cần làm gì?',
      options: [
        'Mở xem thử cho biết',
        'Tuyệt đối không mở xem, đóng lại và báo cho bố mẹ hoặc thầy cô chọn giúp nguồn video uy tín',
        'Chia sẻ cho các bạn cùng xem',
        'Lưu về máy tính'
      ],
      correct: 1,
      explanation: 'Chọn lọc video phù hợp lứa tuổi dưới sự hướng dẫn của người lớn giúp học tập an toàn trên mạng.'
    },
    {
      id: 5341,
      semester: 1,
      lesson: 'Bài 8B: Làm sản phẩm thủ công theo video hướng dẫn',
      difficulty: 'hard',
      type: 'tf',
      question: 'Nhận định: Nếu một tờ giấy thủ công hình chữ nhật muốn dùng để gấp hạc giấy theo kiểu Origami đòi hỏi giấy hình vuông, em phải cắt bớt cho 4 cạnh bằng nhau trước khi bắt đầu các bước gấp. ĐÚNG hay SAI?',
      correct: true,
      explanation: 'Đúng! Các mẫu Origami truyền thống như hạc giấy thường bắt đầu từ mảnh giấy hình vuông chuẩn.'
    },

    // Bài 9B (0E, 1M, 3H)
    {
      id: 5342,
      semester: 1,
      lesson: 'Bài 9B: Thực hành tạo đồ dùng gia đình theo video hướng dẫn',
      difficulty: 'medium',
      type: 'mcq',
      question: 'Những vật liệu tái chế nào sau đây thích hợp và dễ tìm nhất để làm hộp đựng bút hoặc hộp đựng rác mini để bàn theo video hướng dẫn?',
      options: [
        'Bìa các-tông sạch, vỏ hộp sữa/hộp giấy, lõi giấy vệ sinh, chai nhựa sạch',
        'Mảnh thủy tinh vỡ nhọn',
        'Pin cũ chảy nước axit',
        'Bóng đèn huỳnh quang vỡ'
      ],
      correct: 0,
      explanation: 'Giấy bìa, hộp sữa rửa sạch và chai nhựa sạch là vật liệu tái chế an toàn, thân thiện với môi trường.'
    },
    {
      id: 5343,
      semester: 1,
      lesson: 'Bài 9B: Thực hành tạo đồ dùng gia đình theo video hướng dẫn',
      difficulty: 'hard',
      type: 'mcq',
      question: 'Khi làm ống cắm bút từ chai nhựa theo video, sau khi cắt ngang thân chai bằng dao dọc giấy hoặc kéo sắc, mép cắt nhựa rất sắc dễ cứa đứt tay. Em nên xử lí thế nào cho an toàn và đẹp?',
      options: [
        'Để nguyên mép nhựa sắc nhọn như vậy',
        'Nhờ người lớn cắt hộ bước khó, sau đó dán viền băng dính màu, dây ruy-băng hoặc giấy bọc kín mép cắt',
        'Dùng tay cào cho mòn mép nhựa',
        'Vứt bỏ chai nhựa'
      ],
      correct: 1,
      explanation: 'Nhờ người lớn hỗ trợ cắt vật liệu cứng và bọc viền trang trí mép cắt vừa tăng thẩm mĩ vừa bảo vệ tay an toàn.'
    },
    {
      id: 5344,
      semester: 1,
      lesson: 'Bài 9B: Thực hành tạo đồ dùng gia đình theo video hướng dẫn',
      difficulty: 'hard',
      type: 'mcq',
      question: 'Tại sao nếu chọn video hướng dẫn làm khung ảnh quá dài 40 phút với nhiều dụng cụ máy móc phức tạp (như máy khoan, súng bắn keo công nghiệp), học sinh lớp 5 KHÔNG nên chọn làm theo?',
      options: [
        'Vì cần chọn video có mức độ phù hợp khả năng, sử dụng vật liệu và dụng cụ đơn giản an toàn với lứa tuổi tiểu học',
        'Vì video 40 phút không bật được nút Pause',
        'Vì khung ảnh không treo được',
        'Vì máy tính không phát được video dài'
      ],
      correct: 0,
      explanation: 'Lựa chọn video phù hợp năng lực và đảm bảo an toàn dụng cụ là bước quan trọng trước khi thực hành.'
    },
    {
      id: 5345,
      semester: 1,
      lesson: 'Bài 9B: Thực hành tạo đồ dùng gia đình theo video hướng dẫn',
      difficulty: 'hard',
      type: 'mcq',
      question: 'Lan muốn làm hộp đựng đồ dùng học tập bằng bìa các-tông theo video nhưng đang làm đến nửa chừng mới phát hiện nhà không có keo nến mà chỉ có băng dính hai mặt. Đáng lẽ Lan nên làm gì ngay từ bước đầu?',
      options: [
        'Xem lướt tổng thể toàn bộ video ngay từ đầu để lập danh sách kiểm tra đủ vật liệu, dụng cụ rồi mới bắt tay làm',
        'Tắt video đi ngủ',
        'Dùng nước lọc để dán bìa các-tông',
        'Xé bỏ hộp bìa đã cắt'
      ],
      correct: 0,
      explanation: 'Xem tổng quan video trước giúp chuẩn bị đầy đủ vật liệu hoặc tìm giải pháp thay thế phù hợp ngay từ đầu.'
    },

    // Bài 10 (0E, 1M, 3H)
    {
      id: 5346,
      semester: 2,
      lesson: 'Bài 10: Cấu trúc tuần tự',
      difficulty: 'medium',
      type: 'mcq',
      question: 'Trong lập trình Scratch, một đoạn chương trình sử dụng CẤU TRÚC TUẦN TỰ sẽ được máy tính thực hiện theo quy tắc nào?',
      options: [
        'Thực hiện ngẫu nhiên khối nào màu đẹp trước',
        'Thực hiện lần lượt từng lệnh một theo đúng thứ tự từ trên xuống dưới',
        'Thực hiện từ lệnh dưới cùng ngược lên trên',
        'Chỉ thực hiện lệnh đầu tiên và bỏ qua các lệnh sau'
      ],
      correct: 1,
      explanation: 'Cấu trúc tuần tự chạy các câu lệnh tuần tự từ trên xuống dưới, lệnh trước xong mới đến lệnh sau.'
    },
    {
      id: 5347,
      semester: 2,
      lesson: 'Bài 10: Cấu trúc tuần tự',
      difficulty: 'hard',
      type: 'mcq',
      question: 'Xét hai đoạn lệnh Scratch:\nĐoạn A: "đi tới x:0 y:0" -> "đặt bút" -> "di chuyển 100 bước".\nĐoạn B: "đặt bút" -> "đi tới x:0 y:0" -> "di chuyển 100 bước".\nNếu ban đầu nhân vật đang đứng ở góc sân khấu (x:150, y:100), kết quả vẽ trên sân khấu khác nhau thế nào?',
      options: [
        'Giống hệt nhau hoàn toàn',
        'Đoạn A chỉ vẽ 1 đoạn thẳng 100 bước từ (0,0); còn Đoạn B vẽ thừa thêm một nét xiên từ góc (150,100) kéo về (0,0) trước khi vẽ đoạn 100 bước',
        'Đoạn A không vẽ gì cả',
        'Đoạn B tự xóa màn hình'
      ],
      correct: 1,
      explanation: 'Thứ tự lệnh trong cấu trúc tuần tự rất quan trọng: "đặt bút" trước "đi tới (0,0)" sẽ để lại vệt mực thừa trên đường về gốc tọa độ.'
    },
    {
      id: 5348,
      semester: 2,
      lesson: 'Bài 10: Cấu trúc tuần tự',
      difficulty: 'hard',
      type: 'mcq',
      question: 'Trong chương trình "Xin chào!", Minh ghép liên tiếp 4 khối: "trang phục kế tiếp" -> "trang phục kế tiếp" -> "trang phục kế tiếp" -> "trang phục kế tiếp" mà KHÔNG ghép khối "đợi ... giây" ở giữa. Khi bấm cờ xanh, mắt thường thấy gì?',
      options: [
        'Nhân vật vẫy tay rất chậm trong 4 giây',
        'Máy tính chạy 4 lệnh đổi trang phục quá nhanh trong tích tắc nên mắt gần như chỉ thấy hình dáng cuối cùng',
        'Chương trình báo lỗi đứng máy',
        'Nhân vật biến mất'
      ],
      correct: 1,
      explanation: 'Máy tính thực thi các lệnh tuần tự cực nhanh; phải thêm khối "đợi 0.5 giây" xen giữa mới nhìn thấy từng chuyển động rõ nét.'
    },
    {
      id: 5349,
      semester: 2,
      lesson: 'Bài 10: Cấu trúc tuần tự',
      difficulty: 'hard',
      type: 'mcq',
      question: 'Một nhân vật đang ở vị trí x = 0. Em chạy lần lượt đoạn lệnh tuần tự: (1) di chuyển 50 bước -> (2) nói "Xong!" trong 2 giây -> (3) di chuyển -20 bước. Sau khi chạy hết đoạn lệnh, nhân vật đang đứng ở x bằng bao nhiêu?',
      options: ['x = 50', 'x = 30', 'x = 70', 'x = -20'],
      correct: 1,
      explanation: 'Bắt đầu ở 0, tiến +50 tới 50, sau đó lùi -20 bước nên kết thúc tại vị trí x = 30.'
    },

    // Bài 11 (1E, 1M, 2H)
    {
      id: 5350,
      semester: 2,
      lesson: 'Bài 11: Cấu trúc lặp',
      difficulty: 'easy',
      type: 'mcq',
      question: 'Trong Scratch, nhóm lệnh nào chứa các khối lệnh lặp như "lặp lại 10 lần", "liên tục" và "lặp lại cho đến khi..."?',
      options: ['Chuyển động (Xanh dương)', 'Điều khiển (Cam)', 'Hiển thị (Tím)', 'Âm thanh (Hồng)'],
      correct: 1,
      explanation: 'Tất cả 3 cấu trúc vòng lặp đều nằm trong nhóm Điều khiển (Control) màu cam.'
    },
    {
      id: 5351,
      semester: 2,
      lesson: 'Bài 11: Cấu trúc lặp',
      difficulty: 'medium',
      type: 'match',
      question: 'Nối 3 khối lệnh lặp trong Scratch với tình huống sử dụng phù hợp nhất:',
      leftItems: ['lặp lại [4] lần', 'liên tục', 'lặp lại cho đến khi <đang chạm cạnh?>'],
      rightItems: ['Vòng lặp vô hạn chạy suốt trò chơi đến khi bấm Dừng', 'Lặp lại với số lần biết trước (ví dụ vẽ hình vuông 4 cạnh)', 'Lặp có điều kiện dừng chưa biết trước số bước'],
      correct: { 0: 1, 1: 0, 2: 2 },
      explanation: 'Biết trước số lần dùng "lặp lại N lần"; chạy mãi dùng "liên tục"; dừng theo điều kiện dùng "lặp lại cho đến khi".'
    },
    {
      id: 5352,
      semester: 2,
      lesson: 'Bài 11: Cấu trúc lặp',
      difficulty: 'hard',
      type: 'mcq',
      question: 'Để nhân vật vẽ một hình vuông cạnh dài 100 bước bằng nhóm lệnh Bút vẽ, thay vì ghép lặp lại thủ công 8 khối lệnh, dùng vòng lặp nào là tối ưu và gọn nhất?',
      options: [
        'liên tục [di chuyển 100 bước; xoay phải 90 độ]',
        'lặp lại [4] lần [di chuyển 100 bước; xoay phải 90 độ]',
        'lặp lại [3] lần [di chuyển 100 bước; xoay phải 90 độ]',
        'lặp lại [4] lần [di chuyển 100 bước; xoay phải 45 độ]'
      ],
      correct: 1,
      explanation: 'Hình vuông có 4 cạnh bằng nhau và 4 góc vuông 90° nên lặp lại đúng 4 lần cặp lệnh tiến 100 và xoay 90°.'
    },
    {
      id: 5353,
      semester: 2,
      lesson: 'Bài 11: Cấu trúc lặp',
      difficulty: 'hard',
      type: 'mcq',
      question: 'Bạn Nam ghép khối lệnh: Khi bấm cờ xanh -> liên tục [di chuyển 10 bước] -> (bên ngoài dưới khối liên tục) nói "Hoàn thành!". Chuyện gì xảy ra với câu nói "Hoàn thành!"?',
      options: [
        'Nhân vật nói ngay sau 1 giây',
        'Không bao giờ thực hiện được lệnh nói "Hoàn thành!" vì khối "liên tục" lặp mãi không có đáy nối tiếp ở ngoài',
        'Nhân vật vừa đi vừa nói liên tục',
        'Scratch tự động xóa khối liên tục'
      ],
      correct: 1,
      explanation: 'Khối "liên tục" lặp vô tận (phần đáy phẳng không có khớp nối) nên mọi lệnh đặt bên dưới nó đều không thể ghép tiếp được.'
    },

    // Bài 12 (0E, 1M, 3H)
    {
      id: 5354,
      semester: 2,
      lesson: 'Bài 12: Thực hành sử dụng lệnh lặp',
      difficulty: 'medium',
      type: 'mcq',
      question: 'Khi chạy vòng lặp "lặp lại cho đến khi <chuột được nhấn?> [di chuyển 10 bước; trang phục kế tiếp; đợi 0.2 giây]", chú vẹt sẽ dừng bay khi nào?',
      options: [
        'Khi chú vẹt bay đủ 10 bước',
        'Ngay khi người chơi nhấn giữ nút chuột trên sân khấu (làm điều kiện <chuột được nhấn?> trở thành Đúng)',
        'Khi bàn phím bấm phím Enter',
        'Chú vẹt không bao giờ dừng'
      ],
      correct: 1,
      explanation: 'Vòng lặp "lặp lại cho đến khi" dừng ngay khi điều kiện đặt trong ô lục giác đạt giá trị Đúng.'
    },
    {
      id: 5355,
      semester: 2,
      lesson: 'Bài 12: Thực hành sử dụng lệnh lặp',
      difficulty: 'hard',
      type: 'mcq',
      question: 'Trong bài thực hành "Vẹt bay", nếu quên KHÔNG thêm khối "bật lại nếu chạm cạnh" vào bên trong vòng lặp "liên tục [di chuyển 10 bước]", hiện tượng gì sẽ xảy ra sau vài giây?',
      options: [
        'Chú vẹt tự quay đầu bay ngược lại',
        'Chú vẹt bay thẳng tới mép sân khấu rồi bị kẹt dính luôn ở rìa màn hình không quay lại được',
        'Chú vẹt biến thành chú mèo',
        'Sân khấu tự mở rộng mãi'
      ],
      correct: 1,
      explanation: 'Không có lệnh "bật lại nếu chạm cạnh", nhân vật đi chạm biên sẽ dừng kẹt ở mép sân khấu.'
    },
    {
      id: 5356,
      semester: 2,
      lesson: 'Bài 12: Thực hành sử dụng lệnh lặp',
      difficulty: 'hard',
      type: 'mcq',
      question: 'Trong chương trình "Vẹt bay", nhân vật Vẹt có 2 trang phục là vẹt vươn cánh lên và vẹt hạ cánh xuống. Nếu muốn chú vẹt vỗ cánh NHANH HƠN nữa mà vẫn thấy rõ chuyển động, em điều chỉnh thông số nào?',
      options: [
        'Đổi "đợi 0.5 giây" thành "đợi 0.1 giây" hoặc "đợi 0.15 giây"',
        'Đổi "đợi 0.2 giây" thành "đợi 5 giây"',
        'Xóa bớt lệnh "trang phục kế tiếp"',
        'Giảm số bước xuống 0'
      ],
      correct: 0,
      explanation: 'Giảm nhẹ thời gian chờ giữa mỗi lần chuyển trang phục làm nhịp vỗ cánh nhanh hơn.'
    },
    {
      id: 5357,
      semester: 2,
      lesson: 'Bài 12: Thực hành sử dụng lệnh lặp',
      difficulty: 'hard',
      type: 'tf',
      question: 'Nhận định: Nếu lỡ đặt khối lệnh "đặt kiểu xoay [trái - phải]" ra SAU hoặc bỏ quên ngoài vòng lặp, chỉ cần chạy nó 1 lần lúc bắt đầu (ngay dưới Khi bấm cờ xanh) thì thuộc tính kiểu xoay của nhân vật vẫn được áp dụng cho cả vòng lặp sau đó. ĐÚNG hay SAI?',
      correct: true,
      explanation: 'Đúng! Thiết lập kiểu xoay chỉ cần đặt một lần khi khởi tạo chương trình là có hiệu lực suốt quá trình chạy.'
    },

    // Bài 13 (1E, 0M, 3H)
    {
      id: 5358,
      semester: 2,
      lesson: 'Bài 13: Cấu trúc rẽ nhánh',
      difficulty: 'easy',
      type: 'mcq',
      question: 'Cấu trúc rẽ nhánh dạng ĐỦ trong Scratch có mẫu câu lệnh như thế nào?',
      options: [
        'lặp lại ... lần',
        'nếu <điều kiện> thì ... nếu không thì ...',
        'nếu <điều kiện> thì ...',
        'đợi cho đến khi ...'
      ],
      correct: 1,
      explanation: 'Rẽ nhánh dạng đủ có đủ cả hai nhánh thực hiện: nhánh Đúng (thì) và nhánh Sai (nếu không thì).'
    },
    {
      id: 5359,
      semester: 2,
      lesson: 'Bài 13: Cấu trúc rẽ nhánh',
      difficulty: 'hard',
      type: 'mcq',
      question: 'Trong dự án "Mèo đổi màu" (dùng vòng lặp liên tục bên ngoài cấu trúc rẽ nhánh dạng đủ): khi người dùng ĐƯA CON TRỎ CHUỘT RA NGOÀI không chạm vào chú mèo nữa, nhánh nào giúp chú mèo trở về màu cam nguyên bản?',
      options: [
        'Nhánh "nếu không thì [bỏ các hiệu ứng đồ họa]"',
        'Nhánh "thì [thay đổi hiệu ứng màu một lượng 25]"',
        'Lệnh "ẩn nhân vật"',
        'Lệnh "dừng tất cả"'
      ],
      correct: 0,
      explanation: 'Khi cảm biến <đang chạm con trỏ chuột?> trả về Sai, nhánh "nếu không thì" chạy lệnh "bỏ các hiệu ứng đồ họa" đưa mèo về màu ban đầu.'
    },
    {
      id: 5360,
      semester: 2,
      lesson: 'Bài 13: Cấu trúc rẽ nhánh',
      difficulty: 'hard',
      type: 'mcq',
      question: 'Trong một trò chơi kiểm tra điểm: "nếu <Điểm > 5> thì [nói Thắng!] nếu không thì [nói Thử lại nhé!]". Khi kết thúc trò chơi, biến Điểm bằng ĐÚNG 5. Nhân vật sẽ nói câu gì?',
      options: ['Thắng!', 'Thử lại nhé!', 'Không nói gì cả', 'Nói cả hai câu cùng lúc'],
      correct: 1,
      explanation: 'Với phép so sánh chặt "5 > 5" cho kết quả SAI, nên chương trình đi vào nhánh "nếu không thì" và nói "Thử lại nhé!".'
    },
    {
      id: 5361,
      semester: 2,
      lesson: 'Bài 13: Cấu trúc rẽ nhánh',
      difficulty: 'hard',
      type: 'mcq',
      question: 'Nếu bạn An chỉ ghép khối rẽ nhánh "nếu <phím trắng được nhấn?> thì [nhảy lên]" trực tiếp dưới khối "Khi bấm vào lá cờ xanh" mà KHÔNG bọc vòng lặp "liên tục" ở ngoài, điều gì xảy ra?',
      options: [
        'Máy tính chỉ kiểm tra phím trắng duy nhất 1 tích tắc ngay lúc mới bấm cờ xanh rồi kết thúc chương trình, bấm sau đó không có tác dụng',
        'Nhân vật nhảy lên mãi mãi',
        'Phím trắng bị khóa không gõ được',
        'Chương trình vẫn đợi người chơi bấm cả tiếng sau'
      ],
      correct: 0,
      explanation: 'Muốn chương trình luôn lắng nghe điều kiện suốt thời gian chơi, khối rẽ nhánh phải đặt bên trong vòng lặp "liên tục".'
    },

    // Bài 14 (1E, 0M, 3H)
    {
      id: 5362,
      semester: 2,
      lesson: 'Bài 14: Sử dụng biến trong chương trình',
      difficulty: 'easy',
      type: 'mcq',
      question: 'Trong Scratch, khi chạy khối lệnh "hỏi [Tên bạn là gì?] và đợi" (nhóm Cảm biến), dữ liệu mà người chơi gõ từ bàn phím tự động được lưu vào biến có sẵn nào?',
      options: ['Biến "trả lời" (answer)', 'Biến "tên tôi"', 'Biến "tọa độ x"', 'Biến "âm lượng"'],
      correct: 0,
      explanation: 'Biến hình tròn "trả lời" trong nhóm Cảm biến tự động lưu câu trả lời vừa nhập từ khối lệnh "hỏi ... và đợi".'
    },
    {
      id: 5363,
      semester: 2,
      lesson: 'Bài 14: Sử dụng biến trong chương trình',
      difficulty: 'hard',
      type: 'mcq',
      question: 'Xét đoạn lệnh: "đặt [Điểm] thành [10]" -> "thay đổi [Điểm] một lượng [-3]" -> "thay đổi [Điểm] một lượng [5]". Giá trị cuối cùng của biến Điểm là bao nhiêu?',
      options: ['2', '12', '15', '8'],
      correct: 1,
      explanation: 'Khởi tạo Điểm = 10; giảm -3 còn 7; tăng +5 thành 12.'
    },
    {
      id: 5364,
      semester: 2,
      lesson: 'Bài 14: Sử dụng biến trong chương trình',
      difficulty: 'hard',
      type: 'mcq',
      question: 'Phân biệt sự khác nhau giữa hai khối lệnh: "đặt [Điểm] thành [1]" và "thay đổi [Điểm] một lượng [1]" khi biến Điểm đang có giá trị bằng 5:',
      options: [
        '"Đặt thành 1" biến Điểm thành 1 (ghi đè giá trị mới); còn "thay đổi một lượng 1" cộng thêm 1 giúp Điểm tăng thành 6',
        'Cả hai đều biến Điểm thành 6',
        'Cả hai đều biến Điểm thành 1',
        '"Thay đổi một lượng 1" sẽ xóa biến Điểm'
      ],
      correct: 0,
      explanation: 'Lệnh "đặt thành" gán giá trị mới cố định; lệnh "thay đổi một lượng" cộng thêm (hoặc trừ bớt nếu số âm) vào giá trị hiện tại.'
    },
    {
      id: 5365,
      semester: 2,
      lesson: 'Bài 14: Sử dụng biến trong chương trình',
      difficulty: 'hard',
      type: 'mcq',
      question: 'Nếu người chơi nhập tên "Minh" vào lệnh "hỏi [Bạn tên gì?] và đợi", để nhân vật nói lời chào đầy đủ là "Xin chào bạn Minh!" có dấu cách chuẩn xác, em ghép khối nào trong nhóm Các phép toán?',
      options: [
        'kết hợp [Xin chào bạn ] với [trả lời]',
        'kết hợp [Xin chào bạn] với [hỏi]',
        'nói [Xin chào bạn] trong 2 giây rồi nói [Điểm]',
        '10 + [trả lời]'
      ],
      correct: 0,
      explanation: 'Dùng khối "kết hợp ... ..." ghép chuỗi "Xin chào bạn " (nhớ khoảng trắng cuối) với biến "trả lời".'
    },

    // Bài 15 (2E, 1M, 1H)
    {
      id: 5366,
      semester: 2,
      lesson: 'Bài 15: Sử dụng biểu thức trong chương trình',
      difficulty: 'easy',
      type: 'mcq',
      question: 'Trong Scratch, khối lệnh biểu thức "lấy ngẫu nhiên từ [1] đến [6]" thuộc nhóm lệnh màu gì và dùng để mô phỏng trò chơi nào rất hay?',
      options: [
        'Nhóm Các phép toán (màu xanh lá) — mô phỏng tung xúc xắc 6 mặt',
        'Nhóm Chuyển động (xanh dương)',
        'Nhóm Hiển thị (tím)',
        'Nhóm Sự kiện (vàng)'
      ],
      correct: 0,
      explanation: 'Khối lấy ngẫu nhiên nằm trong nhóm Các phép toán màu xanh lá.'
    },
    {
      id: 5367,
      semester: 2,
      lesson: 'Bài 15: Sử dụng biểu thức trong chương trình',
      difficulty: 'easy',
      type: 'tf',
      question: 'Nhận định: Biểu thức điều kiện dùng các phép so sánh (<, =, >) hoặc phép logic (và, hoặc, không phải) có hai đầu nhọn hình lục giác để lắp vừa vào các khối rẽ nhánh và lặp. ĐÚNG hay SAI?',
      correct: true,
      explanation: 'Đúng! Hình dạng khối lục giác trong Scratch biểu thị biểu thức logic trả về Đúng hoặc Sai.'
    },
    {
      id: 5368,
      semester: 2,
      lesson: 'Bài 15: Sử dụng biểu thức trong chương trình',
      difficulty: 'medium',
      type: 'mcq',
      question: 'Khi muốn tính diện tích hình tam giác (a * h / 2) với a = 6, h = 4 trong Scratch không có dấu ngoặc đơn, kết quả phép tính ghép lồng "[ [a] * [h] ] / 2" bằng bao nhiêu?',
      options: ['12', '24', '10', '6'],
      correct: 0,
      explanation: 'Thực hiện khối nằm trong trước: 6 * 4 = 24, sau đó chia ngoài: 24 / 2 = 12.'
    },
    {
      id: 5369,
      semester: 2,
      lesson: 'Bài 15: Sử dụng biểu thức trong chương trình',
      difficulty: 'hard',
      type: 'mcq',
      question: 'Cho biểu thức lồng nhau trong Scratch: "[ [10] - [ [2] + [3] ] ]". Theo quy tắc thực hiện từ trong ra ngoài, giá trị của biểu thức này bằng bao nhiêu?',
      options: ['11', '5', '15', '9'],
      correct: 1,
      explanation: 'Khối nằm sâu bên trong là (2 + 3) = 5 được tính trước, sau đó khối bên ngoài tính 10 - 5 = 5.'
    },

    // Bài 16 (0E, 2M, 2H)
    {
      id: 5370,
      semester: 2,
      lesson: 'Bài 16: Từ kịch bản đến chương trình',
      difficulty: 'medium',
      type: 'mcq',
      question: 'Khi lập bản kịch bản chi tiết trước khi viết chương trình trò chơi hoặc hoạt hình Scratch, em cần xác định rõ 3 nội dung chính nào?',
      options: [
        'Nhân vật có những ai, Bối cảnh sân khấu ra sao và Hoạt động tương tác của các nhân vật thế nào',
        'Giá tiền máy tính, hãng màn hình và kích thước bàn học',
        'Chỉ cần chọn tên tệp lưu',
        'Chỉ cần chọn âm thanh trống'
      ],
      correct: 0,
      explanation: 'Kịch bản đầy đủ cần nêu rõ Nhân vật, Bối cảnh và Hoạt động của từng nhân vật.'
    },
    {
      id: 5371,
      semester: 2,
      lesson: 'Bài 16: Từ kịch bản đến chương trình',
      difficulty: 'medium',
      type: 'tf',
      question: 'Nhận định: Sau khi lắp ghép xong chương trình theo kịch bản, việc chạy thử nghiệm và sửa lỗi (Debug) giúp phát hiện những tình huống bất ngờ (như quên đặt lại Điểm = 0 hoặc nhân vật kẹt ở mép). ĐÚNG hay SAI?',
      correct: true,
      explanation: 'Đúng! Chạy thử và kiểm tra lỗi là bước hoàn thiện không thể thiếu của lập trình.'
    },
    {
      id: 5372,
      semester: 2,
      lesson: 'Bài 16: Từ kịch bản đến chương trình',
      difficulty: 'hard',
      type: 'mcq',
      question: 'Trong trò chơi "Mèo bắt bóng", khi Mèo chạm vào quả bóng (Beachball), ngoài việc cộng Điểm một lượng 1, quả bóng lập tức lướt đi tiếp nhưng Mèo đứng yên trên bóng khiến điểm cộng vọt lên 15 điểm trong 1 giây. Cách sửa lỗi hợp lí nhất là gì?',
      options: [
        'Khi chạm vào Mèo (hoặc bóng chạm Mèo), cho quả bóng ngay lập tức "đi tới vị trí ngẫu nhiên" hoặc thêm lệnh "đợi 0.5 giây" sau khi cộng 1 điểm',
        'Xóa luôn biến Điểm',
        'Ẩn luôn nhân vật Mèo suốt ván chơi',
        'Đổi màu sân khấu sang màu đen'
      ],
      correct: 0,
      explanation: 'Di chuyển quả bóng sang vị trí khác ngay khi bị chạm (hoặc thêm độ trễ) tránh việc vòng lặp liên tục cộng nhiều điểm trong cùng một lần chạm.'
    },
    {
      id: 5373,
      semester: 2,
      lesson: 'Bài 16: Từ kịch bản đến chương trình',
      difficulty: 'hard',
      type: 'mcq',
      question: 'Nếu muốn nâng cấp trò chơi "Mèo bắt bóng" thành thử thách "Bắt đủ 10 quả bóng thì Chiến thắng!", em thêm cấu trúc lệnh nào vào nhân vật Mèo (hoặc Bóng)?',
      options: [
        'Kiểm tra "nếu <Điểm = 10> thì [nói Chúc mừng bạn đã thắng!; dừng lại tất cả]" đặt trong vòng lặp',
        'Đặt Điểm thành 10 ngay khi bấm cờ xanh',
        'Bỏ vòng lặp "liên tục"',
        'Đổi biến Điểm thành biến tên'
      ],
      correct: 0,
      explanation: 'Kiểm tra điều kiện Điểm = 10 bên trong vòng lặp để thông báo chiến thắng và kết thúc trò chơi đúng luật.'
    }
  ],

  congnghe: [
    // Bài 1 (0E, 1M, 3H)
    {
      id: 5601,
      semester: 1,
      lesson: 'Bài 1: Vai trò của công nghệ',
      difficulty: 'medium',
      type: 'match',
      question: 'Nối sản phẩm công nghệ với vai trò tích cực mà nó mang lại cho đời sống:',
      leftItems: ['Máy gặt đập liên hợp', 'Máy lọc không khí / nước sạch', 'Tàu hỏa, máy bay, ô tô'],
      rightItems: ['Giúp đi lại nhanh chóng, rút ngắn khoảng cách', 'Bảo vệ sức khỏe và cải thiện chất lượng môi trường sống', 'Tăng năng suất và giải phóng sức lao động nặng nhọc'],
      correct: { 0: 2, 1: 1, 2: 0 },
      explanation: 'Công nghệ mang lại tiện nghi đi lại, tăng năng suất lao động và chăm sóc sức khỏe - môi trường.'
    },
    {
      id: 5602,
      semester: 1,
      lesson: 'Bài 1: Vai trò của công nghệ',
      difficulty: 'hard',
      type: 'mcq',
      question: 'Trong quy trình sản xuất giấy công nghiệp hiện đại giúp tạo ra rất nhiều sách vở đẹp, mặt trái môi trường nào dễ xảy ra nếu nhà máy không xử lí đạt chuẩn?',
      options: [
        'Nước thải công nghiệp chứa hóa chất xả thẳng gây ô nhiễm sông ngòi và chặt phá nhiều cây rừng',
        'Giấy không viết được bằng bút chì',
        'Sách vở tự phát sáng ban đêm',
        'Không có bất kì tác động nào tới môi trường'
      ],
      correct: 0,
      explanation: 'Phát triển công nghệ cần đi đôi với công nghệ xử lí chất thải để hạn chế ô nhiễm môi trường.'
    },
    {
      id: 5603,
      semester: 1,
      lesson: 'Bài 1: Vai trò của công nghệ',
      difficulty: 'hard',
      type: 'mcq',
      question: 'Hiện tượng cả nhà ngồi chung một bàn ăn tối nhưng mỗi người lại chăm chú nhìn điện thoại riêng mà không trò chuyện với nhau phản ánh mặt trái nào của công nghệ?',
      options: [
        'Làm tăng năng suất làm việc nhà',
        'Hạn chế giao tiếp trực tiếp, làm giảm sự gắn kết tình cảm giữa các thành viên',
        'Giúp mắt khỏe hơn khi nhìn màn hình lúc ăn',
        'Giúp thức ăn ngon hơn'
      ],
      correct: 1,
      explanation: 'Lệ thuộc quá mức vào thiết bị số làm giảm giao tiếp mặt đối mặt trong gia đình và cộng đồng.'
    },
    {
      id: 5604,
      semester: 1,
      lesson: 'Bài 1: Vai trò của công nghệ',
      difficulty: 'hard',
      type: 'mcq',
      question: 'Để tận dụng mặt tích cực và phòng tránh mặt trái khi học tập với máy tính bảng hằng ngày, học sinh lớp 5 nên thực hiện nguyên tắc nào?',
      options: [
        'Dùng phần mềm tra cứu khi gặp bài khó thay vì lệ thuộc chép đáp án có sẵn; giới hạn thời gian nhìn màn hình và tăng vận động, giao lưu bạn bè',
        'Chép nguyên lời giải trên mạng vào vở không cần hiểu',
        'Thức đến 12 giờ đêm chơi game trên máy tính bảng',
        'Từ chối không bao giờ dùng bất kì thiết bị công nghệ nào'
      ],
      correct: 0,
      explanation: 'Sử dụng công nghệ thông minh, có kiểm soát thời gian và giữ sự chủ động tư duy là thái độ đúng đắn.'
    },

    // Bài 2 (1E, 0M, 2H)
    {
      id: 5605,
      semester: 1,
      lesson: 'Bài 2: Nhà sáng chế',
      difficulty: 'easy',
      type: 'mcq',
      question: 'Ai là nhà sáng chế đã chế tạo thành công chiếc ô tô chạy bằng động cơ xăng đầu tiên vào năm 1886?',
      options: ['James Watt', 'Karl Benz', 'Thomas Edison', 'Alexander Graham Bell'],
      correct: 1,
      explanation: 'Karl Benz là kĩ sư người Đức chế tạo chiếc ô tô chạy động cơ xăng đầu tiên năm 1886.'
    },
    {
      id: 5606,
      semester: 1,
      lesson: 'Bài 2: Nhà sáng chế',
      difficulty: 'hard',
      type: 'mcq',
      question: 'Trong quá trình chế tạo bóng đèn sợi đốt năm 1879, Thomas Edison đã thử nghiệm thất bại hàng nghìn loại vật liệu dây tóc trước khi thành công. Câu chuyện đó chứng tỏ đức tính cốt lõi nào của nhà sáng chế?',
      options: [
        'Sự nóng vội muốn thành công ngay trong một lần thử',
        'Lòng kiên trì bền bỉ, không nản lòng trước thất bại và tinh thần ham học hỏi tìm tòi',
        'Chỉ làm theo may mắn ngẫu nhiên',
        'Bỏ cuộc ngay khi gặp khó khăn đầu tiên'
      ],
      correct: 1,
      explanation: 'Kiên trì, tò mò quan sát và không ngại thất bại là những phẩm chất làm nên các nhà sáng chế vĩ đại.'
    },
    {
      id: 5607,
      semester: 1,
      lesson: 'Bài 2: Nhà sáng chế',
      difficulty: 'hard',
      type: 'mcq',
      question: 'So sánh chiếc máy tính điện tử đa năng ENIAC (1943–1946) với máy tính bảng hoặc laptop em dùng ngày nay, công nghệ máy tính đã thay đổi ấn tượng nhất ở điểm nào?',
      options: [
        'ENIAC to nặng bằng cả căn phòng lớn và tốn điện khổng lồ, còn máy tính ngày nay thu gọn nhẹ mang theo được mà tốc độ xử lí mạnh mẽ hơn gấp hàng triệu lần',
        'ENIAC nhẹ hơn điện thoại bây giờ',
        'Máy tính ngày nay không thực hiện được phép cộng',
        'ENIAC có màn hình cảm ứng màu'
      ],
      correct: 0,
      explanation: 'Từ cỗ máy khổng lồ nặng hàng chục tấn, các nhà sáng chế đã cải tiến công nghệ không ngừng để tạo ra máy tính nhỏ gọn, mạnh mẽ ngày nay.'
    },

    // Bài 3 (2E, 0M, 3H)
    {
      id: 5608,
      semester: 1,
      lesson: 'Bài 3: Tìm hiểu thiết kế',
      difficulty: 'easy',
      type: 'mcq',
      question: 'Trong vòng đời của một sản phẩm công nghệ (Thiết kế -> Sản xuất -> Sử dụng -> Bảo dưỡng, sửa chữa), khâu nào diễn ra ĐẦU TIÊN?',
      options: ['Sản xuất hàng loạt', 'Thiết kế sản phẩm', 'Sửa chữa hư hỏng', 'Đóng gói bán hàng'],
      correct: 1,
      explanation: 'Thiết kế là khâu khởi đầu để hình thành ý tưởng, bản vẽ và giải pháp trước khi sản xuất.'
    },
    {
      id: 5609,
      semester: 1,
      lesson: 'Bài 3: Tìm hiểu thiết kế',
      difficulty: 'easy',
      type: 'mcq',
      question: 'Bước thứ hai trong quy trình 4 bước thiết kế một sản phẩm là làm gì ngay sau khi đã hình thành ý tưởng?',
      options: [
        'Vẽ phác thảo sản phẩm và lựa chọn vật liệu, dụng cụ phù hợp',
        'Đánh giá hoàn thiện sản phẩm ngay khi chưa làm gì',
        'Mang đi bảo dưỡng',
        'Vứt bỏ ý tưởng'
      ],
      correct: 0,
      explanation: '4 bước thiết kế: (1) Hình thành ý tưởng -> (2) Vẽ phác thảo & chọn vật liệu, dụng cụ -> (3) Làm sản phẩm mẫu -> (4) Đánh giá và hoàn thiện.'
    },
    {
      id: 5610,
      semester: 1,
      lesson: 'Bài 3: Tìm hiểu thiết kế',
      difficulty: 'hard',
      type: 'mcq',
      question: 'Một nhóm học sinh làm ngay sản phẩm hộp đựng bút bằng bìa mà KHÔNG vẽ phác thảo hay dự trù kích thước trước, dẫn tới cắt tấm đáy quá bé không vừa thân hộp và phải bỏ đi làm lại 3 lần. Sai sót này chứng minh vai trò của bước nào?',
      options: [
        'Bước vẽ phác thảo và lựa chọn vật liệu, dụng cụ giúp tính toán chuẩn hình dáng, kích thước và tránh lãng phí khi làm mẫu',
        'Bước quảng cáo sản phẩm',
        'Bước mua thêm thật nhiều keo dán',
        'Không cần bước phác thảo'
      ],
      correct: 0,
      explanation: 'Bản phác thảo giúp hình dung rõ cấu tạo, kích thước từng bộ phận trước khi cắt vật liệu thật.'
    },
    {
      id: 5611,
      semester: 1,
      lesson: 'Bài 3: Tìm hiểu thiết kế',
      difficulty: 'hard',
      type: 'mcq',
      question: 'Trong bước 4 của quy trình thiết kế (Đánh giá và hoàn thiện sản phẩm), nếu phát hiện sản phẩm mẫu còn chưa đạt một tiêu chí đã đặt ra (ví dụ chưa chắc chắn), người thiết kế nên làm gì?',
      options: [
        'Cứ giữ nguyên không sửa',
        'Tìm nguyên nhân trên bản phác thảo/sản phẩm mẫu để gia cố, điều chỉnh cho đạt đủ yêu cầu rồi mới hoàn thiện',
        'Thay đổi tiêu chí cho dễ đi',
        'Đem cất giấu sản phẩm'
      ],
      correct: 1,
      explanation: 'Mục tiêu của đánh giá là phát hiện hạn chế để cải tiến và hoàn thiện sản phẩm tốt hơn.'
    },
    {
      id: 5612,
      semester: 1,
      lesson: 'Bài 3: Tìm hiểu thiết kế',
      difficulty: 'hard',
      type: 'tf',
      question: 'Nhận định: Thiết kế không chỉ dành cho việc tạo ra sản phẩm hoàn toàn mới mà còn giúp cải tiến những đồ dùng quen thuộc (như thiết kế lại cặp sách nhẹ hơn, chống gù lưng cho học sinh). ĐÚNG hay SAI?',
      correct: true,
      explanation: 'Đúng! Cải tiến sản phẩm cũ cho tiện ích, an toàn và thân thiện hơn cũng là hoạt động thiết kế quan trọng.'
    },

    // Bài 4 (1E, 0M, 3H)
    {
      id: 5613,
      semester: 1,
      lesson: 'Bài 4: Thiết kế sản phẩm',
      difficulty: 'easy',
      type: 'mcq',
      question: 'Khi đánh giá sản phẩm đồng hồ đồ chơi bằng Phiếu đánh giá ở Bài 4, người ta thường kiểm tra theo 3 tiêu chí chính nào?',
      options: [
        'Đúng hình dạng cấu tạo, độ chắc chắn và tính thẩm mĩ',
        'Chạy bằng xăng, nặng trên 5 kg và phát nhạc to',
        'Chịu được lửa đốt và thả rơi từ tầng 5',
        'Chỉ cần có màu đỏ'
      ],
      correct: 0,
      explanation: 'Ba tiêu chí đánh giá đồng hồ đồ chơi thủ công là: đúng hình dạng, chắc chắn và đẹp mắt (thẩm mĩ).'
    },
    {
      id: 5614,
      semester: 1,
      lesson: 'Bài 4: Thiết kế sản phẩm',
      difficulty: 'hard',
      type: 'mcq',
      question: 'Khi làm mặt số cho đồng hồ đồ chơi đeo tay bằng giấy bìa, bạn Lan vẽ số 12 ở trên cùng, số 3 bên phải, số 6 ở dưới và số 9 bên trái rồi mới điền tiếp các số xen kẽ. Cách làm này có ích lợi gì?',
      options: [
        'Giúp chia đều 12 vạch giờ cân đối 4 góc, mặt đồng hồ không bị lệch dồn chữ về một bên',
        'Chỉ để viết nhanh hơn không cần thước',
        'Làm đồng hồ quay nhanh hơn',
        'Không có tác dụng gì'
      ],
      correct: 0,
      explanation: 'Đánh dấu 4 mốc vuông góc 12 – 3 – 6 – 9 trước là kĩ thuật chia mặt đồng hồ chuẩn xác và cân đối.'
    },
    {
      id: 5615,
      semester: 1,
      lesson: 'Bài 4: Thiết kế sản phẩm',
      difficulty: 'hard',
      type: 'mcq',
      question: 'Em muốn gắn hai chiếc kim giờ (ngắn) và kim phút (dài) lên tâm mặt đồng hồ bìa sao cho kim CÓ THỂ XOAY ĐƯỢC để học xem giờ chứ không dán dính cứng một chỗ. Em dùng cách nào?',
      options: [
        'Phết thật nhiều hồ dán đè kín cả kim lẫn mặt số',
        'Dùng ghim cài giấy/chốt bấm hoặc mẩu tăm gỗ xỏ xuyên qua lỗ tâm kim và mặt đồng hồ rồi cố định nhẹ phía sau',
        'Dán băng dính kín toàn bộ mặt đồng hồ',
        'Cắt bỏ hai chiếc kim'
      ],
      correct: 1,
      explanation: 'Tạo khớp trục xoay bằng ghim cài bấm hoặc chốt xoay giúp điều chỉnh được vị trí kim đồng hồ linh hoạt.'
    },
    {
      id: 5616,
      semester: 1,
      lesson: 'Bài 4: Thiết kế sản phẩm',
      difficulty: 'hard',
      type: 'mcq',
      question: 'Khi thử đeo chiếc đồng hồ đồ chơi vừa làm vào cổ tay, thấy dây đeo hơi chật không cài vừa, bạn Minh nên điều chỉnh ở bộ phận nào để hoàn thiện sản phẩm?',
      options: [
        'Vứt bỏ mặt đồng hồ làm lại từ đầu',
        'Nới dài hoặc nối thêm đoạn dải giấy dây đeo cho vừa chu vi cổ tay người dùng mà vẫn đảm bảo chắc chắn',
        'Cắt ngắn kim phút đi',
        'Vẽ lại số trên mặt đồng hồ'
      ],
      correct: 1,
      explanation: 'Dựa trên kết quả thử nghiệm và đánh giá thực tế, chỉnh sửa lại phần dây đeo sẽ hoàn thiện sản phẩm phù hợp sử dụng.'
    },

    // Bài 5 (0E, 2M, 3H)
    {
      id: 5617,
      semester: 1,
      lesson: 'Bài 5: Sử dụng điện thoại',
      difficulty: 'medium',
      type: 'match',
      question: 'Nối số điện thoại khẩn cấp tại Việt Nam với cơ quan tiếp nhận tương ứng:',
      leftItems: ['113', '114', '115'],
      rightItems: ['Cảnh sát phòng cháy, chữa cháy và cứu nạn cứu hộ', 'Cấp cứu y tế', 'Cảnh sát phản ứng nhanh (Công an)'],
      correct: { 0: 2, 1: 0, 2: 1 },
      explanation: 'Ghi nhớ chuẩn: 111 Bảo vệ trẻ em, 112 Tìm kiếm cứu nạn, 113 Công an, 114 Cứu hỏa, 115 Cấp cứu y tế.'
    },
    {
      id: 5618,
      semester: 1,
      lesson: 'Bài 5: Sử dụng điện thoại',
      difficulty: 'medium',
      type: 'mcq',
      question: 'Biểu tượng hình chiếc máy bay trên thanh trạng thái màn hình điện thoại di động báo hiệu điều gì?',
      options: [
        'Máy đang bật Chế độ máy bay (tạm ngắt các kết nối sóng di động, Wi-Fi)',
        'Điện thoại sắp hết pin',
        'Máy ảnh đang quay video',
        'Đang có cuộc gọi đến'
      ],
      correct: 0,
      explanation: 'Chế độ máy bay (Airplane mode) ngắt phát thu sóng di động theo quy định an toàn bay hoặc khi cần tập trung.'
    },
    {
      id: 5619,
      semester: 1,
      lesson: 'Bài 5: Sử dụng điện thoại',
      difficulty: 'hard',
      type: 'mcq',
      question: 'Khi thấy có số điện thoại lạ gọi đến máy của bố mẹ nói "Cháu đọc mã OTP gửi qua tin nhắn để nhận quà trúng thưởng của trường", em xử lí thế nào?',
      options: [
        'Đọc ngay mã số trong tin nhắn cho người lạ',
        'Không đọc bất kì mã số hay thông tin nào, lịch sự từ chối kết thúc cuộc gọi và báo ngay cho bố mẹ',
        'Hỏi người đó muốn lấy thêm mật khẩu nào nữa không',
        'Chụp ảnh cả nhà gửi qua tin nhắn'
      ],
      correct: 1,
      explanation: 'Bảo mật thông tin cá nhân và mã xác thực (OTP) giúp gia đình tránh bẫy lừa đảo qua điện thoại.'
    },
    {
      id: 5620,
      semester: 1,
      lesson: 'Bài 5: Sử dụng điện thoại',
      difficulty: 'hard',
      type: 'mcq',
      question: 'Tại sao tại các cây xăng hoặc khu vực ngoài trời đang có giông sét đánh mạnh, người ta khuyến cáo KHÔNG sử dụng điện thoại di động?',
      options: [
        'Vì màn hình điện thoại sẽ tự tối đen',
        'Để phòng tránh nguy cơ phát sinh tia lửa điện gây cháy nổ ở trạm xăng hoặc thu hút nguy hiểm khi trời sấm sét',
        'Vì cước gọi điện đắt gấp 10 lần',
        'Vì sóng di động làm hỏng lốp xe'
      ],
      correct: 1,
      explanation: 'Tuân thủ không dùng điện thoại ở trạm xăng và khi trời sấm sét giúp phòng tránh tai nạn cháy nổ, sét đánh.'
    },
    {
      id: 5621,
      semester: 1,
      lesson: 'Bài 5: Sử dụng điện thoại',
      difficulty: 'hard',
      type: 'tf',
      question: 'Nhận định: Các số điện thoại khẩn cấp 111, 112, 113, 114, 115 chỉ được gọi khi có tình huống khẩn cấp thật sự, tuyệt đối không gọi đùa nghịch làm cản trở việc cứu người khác. ĐÚNG hay SAI?',
      correct: true,
      explanation: 'Đúng! Gọi trêu đùa số khẩn cấp là hành vi sai trái gây tắc nghẽn đường dây cứu hộ khi có người gặp nguy hiểm thật.'
    },

    // Bài 6 (2E, 0M, 2H)
    {
      id: 5622,
      semester: 1,
      lesson: 'Bài 6: Sử dụng tủ lạnh',
      difficulty: 'easy',
      type: 'mcq',
      question: 'Tủ lạnh giúp bảo quản thực phẩm tươi ngon lâu hơn nhờ tác dụng chính nào?',
      options: [
        'Duy trì nhiệt độ thấp làm chậm sự phát triển của vi khuẩn gây ôi thiu và biến chất thực phẩm',
        'Nấu chín thực phẩm bên trong tủ',
        'Tăng thêm trọng lượng thực phẩm',
        'Chiếu tia nắng mặt trời vào rau củ'
      ],
      correct: 0,
      explanation: 'Nhiệt độ lạnh ức chế hoạt động của vi khuẩn, kéo dài thời gian sử dụng an toàn của thực phẩm.'
    },
    {
      id: 5623,
      semester: 1,
      lesson: 'Bài 6: Sử dụng tủ lạnh',
      difficulty: 'easy',
      type: 'tf',
      question: 'Nhận định: Khi muốn lấy đồ trong tủ lạnh, cần xác định trước món cần lấy rồi mở cửa nhanh và đóng kín lại ngay để tránh thất thoát hơi lạnh gây tốn điện. ĐÚNG hay SAI?',
      correct: true,
      explanation: 'Đúng! Hạn chế mở cửa tủ lâu giúp ổn định nhiệt độ bảo quản và tiết kiệm điện năng.'
    },
    {
      id: 5624,
      semester: 1,
      lesson: 'Bài 6: Sử dụng tủ lạnh',
      difficulty: 'hard',
      type: 'mcq',
      question: 'Mẹ vừa nấu xong một nồi canh còn đang bốc hơi nóng hổi 90°C. Nếu cho ngay nồi canh nóng này vào ngăn mát tủ lạnh đang chạy thì gây ra những tác hại gì?',
      options: [
        'Tủ lạnh làm nguội nhanh hơn mà không tốn thêm điện',
        'Hơi nóng làm nhiệt độ trong tủ tăng đột ngột, máy nén phải chạy hết công suất gây tốn điện, đọng nước và ảnh hưởng chất lượng thực phẩm xung quanh',
        'Nồi canh tự biến thành kem',
        'Tủ lạnh chuyển thành ngăn đá toàn bộ'
      ],
      correct: 1,
      explanation: 'Luôn để thức ăn nấu chín nguội hẳn về nhiệt độ phòng rồi mới đậy kín cho vào tủ lạnh.'
    },
    {
      id: 5625,
      semester: 1,
      lesson: 'Bài 6: Sử dụng tủ lạnh',
      difficulty: 'hard',
      type: 'mcq',
      question: 'Nếu nhồi nhét thực phẩm chật cứng kín hết các khe hở trên kệ tủ lạnh thì chuyện gì xảy ra với việc làm lạnh?',
      options: [
        'Thực phẩm lạnh đều nhanh hơn',
        'Luồng khí lạnh bị bịt kín không lưu thông được đến mọi vị trí, khiến một số chỗ không đủ lạnh làm thức ăn nhanh hỏng và tủ tốn điện',
        'Tủ lạnh tự động mở rộng kích thước',
        'Không có ảnh hưởng gì'
      ],
      correct: 1,
      explanation: 'Cần sắp xếp gọn gàng có khoảng hở giữa các hộp đồ để không khí lạnh tuần hoàn đều khắp khoang tủ.'
    },

    // Bài 7 (1E, 0M, 1H)
    {
      id: 5626,
      semester: 2,
      lesson: 'Bài 7: Lắp ráp mô hình xe điện chạy bằng pin',
      difficulty: 'easy',
      type: 'mcq',
      question: 'Mô hình xe điện chạy bằng pin trong sách Công nghệ 5 gồm 4 bộ phận chính nào?',
      options: [
        'Khung xe, Trục và 4 bánh xe, Động cơ và hệ truyền động, Nguồn điện (giá pin + công tắc)',
        'Chân đế, Trục quay, Thanh đòn và Ghế ngồi',
        'Tấm pin mặt trời, Giá đỡ và Đèn LED',
        'Mặt đồng hồ, Kim và Dây đeo'
      ],
      correct: 0,
      explanation: '4 bộ phận của mô hình xe điện gồm Khung xe, Bánh xe/trục, Động cơ + truyền động và Giá pin có công tắc.'
    },
    {
      id: 5627,
      semester: 2,
      lesson: 'Bài 7: Lắp ráp mô hình xe điện chạy bằng pin',
      difficulty: 'hard',
      type: 'mcq',
      question: 'Khi chạy thử mô hình xe điện, thấy động cơ (mô-tơ) kêu rè rè quay rất nhanh nhưng 4 bánh xe của xe lại ĐỨNG IM không lăn. Nguyên nhân nào dễ xảy ra nhất ở hệ truyền động?',
      options: [
        'Pin lắp hết sạch điện',
        'Dây đai truyền bị tuột khỏi bánh đai (puli) hoặc bánh đai gắn lỏng vào trục bánh xe',
        'Công tắc đang tắt',
        'Chiều hai cực pin bị đảo'
      ],
      correct: 1,
      explanation: 'Mô-tơ vẫn quay chứng tỏ mạch điện và pin bình thường; lỗi nằm ở khâu truyền chuyển động (tuột dây đai hoặc trượt trục).'
    },

    // Bài 8 (1E, 1M, 2H)
    {
      id: 5628,
      semester: 2,
      lesson: 'Bài 8: Mô hình máy phát điện gió',
      difficulty: 'easy',
      type: 'mcq',
      question: 'Bộ phận nào trong mô hình máy phát điện gió có nhiệm vụ phát sáng để chứng minh đã tạo ra dòng điện khi cánh quạt quay?',
      options: ['Đèn LED', 'Giá đỡ nhựa', 'Cánh quạt', 'Thanh chữ U'],
      correct: 0,
      explanation: 'Đèn LED phát sáng khi nhận được dòng điện do máy phát điện gió sinh ra.'
    },
    {
      id: 5629,
      semester: 2,
      lesson: 'Bài 8: Mô hình máy phát điện gió',
      difficulty: 'medium',
      type: 'mcq',
      question: 'Sắp xếp đúng trình tự 4 bước lắp ráp mô hình máy phát điện gió:',
      options: [
        'Đấu đèn LED -> Lắp khung -> Chuẩn bị',
        'Chuẩn bị chi tiết, dụng cụ -> Lắp khung giá đỡ -> Gắn máy phát điện và cánh quạt lên giá -> Đấu nối dây dẫn với đèn LED đúng cực',
        'Gắn cánh quạt trước khi lắp khung -> Tháo dây điện',
        'Cắm trực tiếp đèn LED vào ổ điện tường'
      ],
      correct: 1,
      explanation: 'Quy trình chuẩn: Chuẩn bị -> Lắp giá đỡ -> Lắp máy phát và cánh quạt -> Đấu nối mạch đèn LED.'
    },
    {
      id: 5630,
      semester: 2,
      lesson: 'Bài 8: Mô hình máy phát điện gió',
      difficulty: 'hard',
      type: 'mcq',
      question: 'Khi đặt mô hình máy phát điện gió trước chiếc quạt điện đang chạy mạnh, cánh quạt mô hình quay tít nhưng ĐÈN LED KHÔNG SÁNG. Kiểm tra phát hiện dây đỏ đang nối vào chân NGẮN và dây đen nối chân DÀI của đèn LED. Em sửa thế nào?',
      options: [
        'Đảo lại đúng cực: nối dây ĐỎ vào chân DÀI (+) và dây ĐEN vào chân NGẮN (-) của đèn LED',
        'Quay ngược chiều quạt điện lại rồi thổi từ phía sau',
        'Cắt bỏ bớt một dây dẫn',
        'Thay cánh quạt bằng giấy mỏng'
      ],
      correct: 0,
      explanation: 'Đèn LED chỉ cho dòng điện đi qua theo một chiều xác định: cực dương (+) chân dài nối dây đỏ, cực âm (-) chân ngắn nối dây đen.'
    },
    {
      id: 5631,
      semester: 2,
      lesson: 'Bài 8: Mô hình máy phát điện gió',
      difficulty: 'hard',
      type: 'mcq',
      question: 'Trong thực tế, vì sao người ta thường xây dựng các trụ tuabin điện gió rất cao đặt ngoài bờ biển hoặc trên đồi trống thoáng gió?',
      options: [
        'Vì ở đó có luồng gió thổi mạnh, ổn định và ít bị nhà cửa che chắn nên tạo ra nhiều điện năng nhất',
        'Vì ngoài biển không có cá',
        'Vì ở nơi kín gió cánh quạt dễ quay hơn',
        'Để tránh ánh nắng mặt trời'
      ],
      correct: 0,
      explanation: 'Tốc độ gió lớn và ổn định tạo ra công suất phát điện cao hơn hẳn nơi khuất gió.'
    },

    // Bài 9 (1E, 0M, 1H)
    {
      id: 5632,
      semester: 2,
      lesson: 'Bài 9: Mô hình điện mặt trời',
      difficulty: 'easy',
      type: 'mcq',
      question: 'Trong mô hình điện mặt trời, khi đặt tấm pin dưới ánh nắng trực tiếp buổi trưa, bộ phận nào tiếp nhận ánh sáng để tạo ra dòng điện?',
      options: ['Tấm pin mặt trời', 'Khung giá đỡ thanh chữ U', 'Vít và đai ốc', 'Vỏ hộp đựng chi tiết'],
      correct: 0,
      explanation: 'Tấm pin mặt trời biến đổi trực tiếp quang năng từ ánh sáng thành điện năng.'
    },
    {
      id: 5633,
      semester: 2,
      lesson: 'Bài 9: Mô hình điện mặt trời',
      difficulty: 'hard',
      type: 'mcq',
      question: 'Nhóm bạn Nam thử nghiệm mô hình điện mặt trời dưới nắng nhưng đặt tấm pin ÚP NGƯỢC MẶT KÍNH xuống bàn (hoặc để bóng râm che kín nửa tấm pin), kết quả đèn LED tắt hẳn. Em giải thích và điều chỉnh thế nào?',
      options: [
        'Xoay mặt thu sáng của tấm pin hướng thẳng về phía ánh nắng không bị vật gì che khuất để hấp thụ tối đa quang năng',
        'Tưới nước lạnh lên mặt tấm pin',
        'Đưa mô hình vào ngăn mát tủ lạnh',
        'Tháo bỏ khung giá đỡ'
      ],
      correct: 0,
      explanation: 'Tấm pin mặt trời cần mặt thu quang năng hướng trực diện nguồn sáng và không bị che bóng mới tạo đủ điện làm sáng đèn LED.'
    }
  ]
};
