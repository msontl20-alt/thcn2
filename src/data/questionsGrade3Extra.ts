import type { Question, Subject } from '../types/curriculum';

export const questionsGrade3Extra: Record<Subject, Question[]> = {
  tinhoc: [
    // Bài 1 (0E, 1M, 3H)
    {
      id: 3301,
      semester: 1,
      lesson: 'Bài 1: Thông tin và quyết định',
      difficulty: 'medium',
      type: 'match',
      question: 'Nối mỗi thông tin thu nhận được với quyết định hành động phù hợp nhất:',
      leftItems: ['Thấy bầu trời tối sầm, mây đen', 'Đọc biển báo "Sàn ướt trơn trượt"', 'Nghe tiếng còi xe cứu thương phía sau'],
      rightItems: ['Đi chậm lại và tránh vùng sàn ướt', 'Nhanh chóng nhường đường sang sát lề', 'Mang áo mưa hoặc ở trong nhà'],
      correct: { 0: 2, 1: 0, 2: 1 },
      explanation: 'Thu nhận thông tin đúng qua mắt và tai giúp ta chọn hành động an toàn, hợp lí.'
    },
    {
      id: 3302,
      semester: 1,
      lesson: 'Bài 1: Thông tin và quyết định',
      difficulty: 'hard',
      type: 'mcq',
      question: 'Buổi sáng chuẩn bị đi học, Minh nhìn ra sân thấy trời nắng nhẹ nhưng nghe bản tin dự báo chiều có mưa giông. Quyết định thông minh nhất của Minh là gì?',
      options: [
        'Không cần mang gì vì hiện tại trời đang nắng',
        'Chuẩn bị sẵn áo mưa hoặc ô gọn gàng bỏ vào ba lô trước khi đi học',
        'Nghỉ học ở nhà cả ngày dù trời chưa mưa',
        'Chỉ mang kính râm và không cần áo khoác hay áo mưa'
      ],
      correct: 1,
      explanation: 'Kết hợp cả thông tin hiện tại (nắng) và thông tin dự báo (chiều mưa giông) giúp Minh mang sẵn áo mưa phòng bị.'
    },
    {
      id: 3303,
      semester: 1,
      lesson: 'Bài 1: Thông tin và quyết định',
      difficulty: 'hard',
      type: 'mcq',
      question: 'Tại cổng trường có biển thông báo gồm cả chữ "ĐI CHẬM - KHU VỰC TRƯỜNG HỌC" và hình vẽ hai bạn nhỏ cầm tay nhau. Bảng biển này sử dụng những dạng thông tin nào để nhắc nhở người lái xe?',
      options: [
        'Dạng chữ và dạng âm thanh',
        'Dạng chữ và dạng hình ảnh',
        'Chỉ có dạng âm thanh',
        'Dạng hình ảnh và dạng mùi vị'
      ],
      correct: 1,
      explanation: 'Biển báo kết hợp chữ viết (dạng chữ) và hình vẽ minh họa (dạng hình ảnh) để người đi đường dễ hiểu và giảm tốc độ.'
    },
    {
      id: 3304,
      semester: 1,
      lesson: 'Bài 1: Thông tin và quyết định',
      difficulty: 'hard',
      type: 'mcq',
      question: 'Một bạn vừa đi bộ sang đường vừa đeo tai nghe bật nhạc rất to và cúi nhìn điện thoại. Vì sao hành vi này dễ dẫn đến quyết định sai gây nguy hiểm?',
      options: [
        'Vì bạn đã che mất thính giác và thị giác nên không thu nhận được thông tin còi xe, đèn tín hiệu',
        'Vì tai nghe làm điện thoại hết pin nhanh',
        'Vì âm nhạc luôn làm chân đi chậm lại',
        'Vì đèn giao thông không bật vào ban ngày'
      ],
      correct: 0,
      explanation: 'Khi không thu nhận kịp thời thông tin âm thanh và hình ảnh từ giao thông xung quanh, bộ não không thể đưa ra quyết định né tránh an toàn.'
    },

    // Bài 2 (0E, 1M, 3H)
    {
      id: 3305,
      semester: 1,
      lesson: 'Bài 2: Xử lí thông tin',
      difficulty: 'medium',
      type: 'mcq',
      question: 'Trong quá trình xử lí thông tin của một chiếc ti vi thông minh khi em bấm nút tăng âm lượng (+) trên điều khiển, đâu là thông tin ĐẦU VÀO và KẾT QUẢ?',
      options: [
        'Đầu vào: âm thanh lớn hơn; Kết quả: nút bấm trên điều khiển',
        'Đầu vào: tín hiệu từ nút (+); Kết quả: ti vi xử lí và phát âm thanh to hơn',
        'Đầu vào: màn hình tối lại; Kết quả: tắt nguồn ti vi',
        'Đầu vào: dây điện; Kết quả: ti vi đổi kênh khác'
      ],
      correct: 1,
      explanation: 'Máy móc tiếp nhận tín hiệu bấm nút (đầu vào), mạch xử lí giải mã lệnh và tăng âm lượng phát ra loa (kết quả).'
    },
    {
      id: 3306,
      semester: 1,
      lesson: 'Bài 2: Xử lí thông tin',
      difficulty: 'hard',
      type: 'mcq',
      question: 'Bố đặt nồi canh lên bếp từ rồi chạm liên tiếp 3 lần vào nút dấu "+". Màn hình bếp từ tăng mức công suất từ 1000W lên 1600W và canh sôi nhanh hơn. Điều này chứng tỏ điều gì?',
      options: [
        'Nồi canh tự suy nghĩ để sôi nhanh hơn',
        'Bếp từ biết thu nhận tín hiệu chạm tay, xử lí thông tin và điều chỉnh nhiệt lượng đầu ra',
        'Bếp từ chỉ hoạt động được khi dùng tay ướt',
        'Mọi đồ vật không dùng điện đều tự xử lí thông tin giống máy tính'
      ],
      correct: 1,
      explanation: 'Bếp từ là thiết bị công nghệ tiếp nhận thao tác chạm phím (+) làm đầu vào, xử lí để tăng công suất đun nấu.'
    },
    {
      id: 3307,
      semester: 1,
      lesson: 'Bài 2: Xử lí thông tin',
      difficulty: 'hard',
      type: 'mcq',
      question: 'Sắp xếp đúng trình tự 3 bước xử lí thông tin khi Lan vô tình chạm tay vào cốc nước nóng:',
      options: [
        'Rụt tay lại -> Cảm nhận nóng -> Bộ não nghĩ cần tránh bỏng',
        'Da tay cảm nhận nóng (thu nhận) -> Bộ não nhận biết nguy cơ bỏng (xử lí) -> Ra lệnh rụt tay lại (quyết định)',
        'Bộ não rụt tay trước -> Da tay mới thấy nóng',
        'Nhìn cốc nước -> Không xử lí gì cả'
      ],
      correct: 1,
      explanation: 'Trình tự chuẩn luôn là: Thu nhận thông tin (xúc giác) -> Xử lí thông tin (bộ não) -> Đưa ra quyết định (rụt tay).'
    },
    {
      id: 3308,
      semester: 1,
      lesson: 'Bài 2: Xử lí thông tin',
      difficulty: 'hard',
      type: 'tf',
      question: 'Nhận định: Nếu thông tin thu nhận đầu vào bị sai hoặc thiếu chính xác (như nhìn nhầm giờ đồng hồ), kết quả xử lí và quyết định của bộ não vẫn luôn đúng. ĐÚNG hay SAI?',
      correct: false,
      explanation: 'Sai! Thông tin đầu vào sai lệch sẽ dẫn đến việc xử lí và đưa ra quyết định không chính xác (như đi học muộn hoặc nhầm giờ).'
    },

    // Bài 3 (0E, 1M, 3H)
    {
      id: 3309,
      semester: 1,
      lesson: 'Bài 3: Máy tính và em',
      difficulty: 'medium',
      type: 'match',
      question: 'Nối loại máy tính với cách điều khiển đặc trưng của nó:',
      leftItems: ['Máy tính để bàn', 'Máy tính xách tay (Laptop)', 'Máy tính bảng'],
      rightItems: ['Vùng cảm ứng chuột ngay dưới bàn phím', 'Chạm trực tiếp lên màn hình cảm ứng', 'Dùng chuột rời nối dây hoặc không dây'],
      correct: { 0: 2, 1: 0, 2: 1 },
      explanation: 'Máy bàn dùng chuột rời; laptop tích hợp bàn di chuột (touchpad); máy tính bảng dùng màn hình cảm ứng.'
    },
    {
      id: 3310,
      semester: 1,
      lesson: 'Bài 3: Máy tính và em',
      difficulty: 'hard',
      type: 'mcq',
      question: 'Bàn phím máy tính để bàn nhà Nam bị bám nhiều bụi. Cách vệ sinh nào sau đây AN TOÀN và ĐÚNG CÁCH nhất?',
      options: [
        'Để nguyên máy đang bật điện rồi lấy khăn ướt đẫm nước lau qua',
        'Tắt máy, rút nguồn (có sự giám sát của người lớn) rồi dùng chổi mềm hoặc khăn khô nhẹ nhàng quét sạch bụi',
        'Dùng đầu mũi dao nhọn cạy các phím ra rửa bằng xà phòng khi máy đang chạy',
        'Xịt trực tiếp nước hoa vào khe bàn phím'
      ],
      correct: 1,
      explanation: 'Luôn tắt nguồn và chỉ dùng chổi lông mềm hoặc khăn khô lau thiết bị điện tử, tuyệt đối tránh nước và vật sắc nhọn.'
    },
    {
      id: 3311,
      semester: 1,
      lesson: 'Bài 3: Máy tính và em',
      difficulty: 'hard',
      type: 'mcq',
      question: 'Khi đang học bài trên máy tính bảng, thấy pin báo còn 5%, bạn An cắm sạc rồi tiếp tục vừa cắm sạc vừa chơi suốt 2 tiếng. Hành vi này có nguy cơ gì?',
      options: [
        'Giúp máy tính bảng chạy mát hơn bình thường',
        'Gây nóng pin, chai pin và tiềm ẩn nguy cơ chập cháy, mất an toàn điện',
        'Làm màn hình tự sáng đẹp hơn',
        'Giúp tiết kiệm điện cho gia đình'
      ],
      correct: 1,
      explanation: 'Vừa sạc vừa sử dụng làm thiết bị quá nhiệt, dễ hỏng pin và mất an toàn điện cho người dùng.'
    },
    {
      id: 3312,
      semester: 1,
      lesson: 'Bài 3: Máy tính và em',
      difficulty: 'hard',
      type: 'mcq',
      question: 'Nếu máy tính để bàn đã bật cả công tắc thân máy lẫn công tắc màn hình nhưng không có hình, còn loa lại không cắm vào thân máy. Trước tiên em nên làm gì?',
      options: [
        'Tự tay tháo vỏ thân máy ra sửa mạch điện bên trong',
        'Báo cho thầy cô hoặc bố mẹ kiểm tra dây nguồn và dây kết nối màn hình',
        'Đổ nước vào khe tản nhiệt cho mát',
        'Đập mạnh lên màn hình vài cái'
      ],
      correct: 1,
      explanation: 'Học sinh không tự ý tháo sửa hay tác động mạnh vào thiết bị điện mà phải báo người lớn kiểm tra an toàn.'
    },

    // Bài 4 (1E, 0M, 3H)
    {
      id: 3313,
      semester: 1,
      lesson: 'Bài 4: Làm việc với máy tính',
      difficulty: 'easy',
      type: 'mcq',
      question: 'Trên chuột máy tính, bộ phận hình bánh xe nằm ở chính giữa hai nút trái và phải dùng để làm gì?',
      options: [
        'Thay thế nút nguồn bật máy',
        'Cuộn trang văn bản hoặc trang web lên và xuống',
        'Phát ra âm thanh nhạc',
        'Gõ chữ cái tiếng Việt'
      ],
      correct: 1,
      explanation: 'Nút cuộn (con lăn) giúp người dùng cuộn lên hoặc xuống nhanh chóng khi đọc tài liệu dài.'
    },
    {
      id: 3314,
      semester: 1,
      lesson: 'Bài 4: Làm việc với máy tính',
      difficulty: 'hard',
      type: 'mcq',
      question: 'Khi học xong tiết Tin học, một bạn vội vàng nhấn giữ nút nguồn trên thân máy (hoặc rút phích cắm điện) để tắt máy cho nhanh. Việc làm này gây hậu quả gì?',
      options: [
        'Giúp máy tính khởi động lại nhanh hơn lần sau',
        'Dễ làm mất dữ liệu đang mở, hỏng hệ điều hành và giảm tuổi thọ phần cứng',
        'Làm màn hình nét hơn',
        'Không có ảnh hưởng gì cả'
      ],
      correct: 1,
      explanation: 'Ngắt điện đột ngột bỏ qua quy trình Start -> Power -> Shut down dễ làm hỏng tệp tin đang mở và gây lỗi phần mềm, phần cứng.'
    },
    {
      id: 3315,
      semester: 1,
      lesson: 'Bài 4: Làm việc với máy tính',
      difficulty: 'hard',
      type: 'mcq',
      question: 'Em muốn sắp xếp lại biểu tượng "Bài tập Toán" từ góc trên bên trái màn hình nền sang góc dưới bên phải. Thao tác chuột nào thực hiện việc này?',
      options: [
        'Nháy nút phải chuột 1 lần vào biểu tượng',
        'Kéo thả chuột: nhấn giữ nút trái chuột vào biểu tượng, kéo tới vị trí mới rồi thả tay',
        'Nháy đúp chuột thật nhanh 2 lần',
        'Lăn con lăn chuột xuống dưới'
      ],
      correct: 1,
      explanation: 'Thao tác Kéo thả chuột (Drag and Drop) dùng để di chuyển đối tượng trên màn hình tới vị trí mới.'
    },
    {
      id: 3316,
      semester: 1,
      lesson: 'Bài 4: Làm việc với máy tính',
      difficulty: 'hard',
      type: 'mcq',
      question: 'Bàn học máy tính nhà Hà đặt quay mặt thẳng ra cửa sổ nắng chói chang và Hà ngồi liên tục 2 tiếng không nghỉ. Tình huống này dễ gây ra vấn đề sức khỏe nào?',
      options: [
        'Ánh sáng chói thẳng vào mắt/màn hình kèm ngồi lâu không nghỉ dễ gây mỏi mắt, cận thị và đau cổ vai gáy',
        'Giúp mắt tinh anh hơn nhờ ánh nắng gắt',
        'Chỉ làm bàn phím bị đổi màu',
        'Giúp cột sống dẻo dai hơn'
      ],
      correct: 0,
      explanation: 'Không đặt màn hình ngược sáng chói trực tiếp và cần đứng dậy nghỉ mắt 5–10 phút sau mỗi 30 phút làm việc.'
    },

    // Bài 5 (1E, 1M, 2H)
    {
      id: 3317,
      semester: 1,
      lesson: 'Bài 5: Sử dụng bàn phím',
      difficulty: 'easy',
      type: 'text',
      question: 'Trong phần mềm luyện gõ Kiran’s Typing Tutor, khóa học luyện gõ các phím ở hàng phím cơ sở có tên là ____Keys-Qwerty.',
      correct: 'Home',
      acceptedAnswers: ['home', 'HomeKeys-Qwerty'],
      explanation: 'HomeKeys-Qwerty tương ứng với hàng phím cơ sở (Home Row).'
    },
    {
      id: 3318,
      semester: 1,
      lesson: 'Bài 5: Sử dụng bàn phím',
      difficulty: 'medium',
      type: 'match',
      question: 'Nối chỉ số thống kê trong Kiran’s Typing Tutor với ý nghĩa đúng:',
      leftItems: ['Accuracy', 'Word per Minute (WPM)', 'Time Taken'],
      rightItems: ['Thời gian đã dùng để gõ', 'Tỉ lệ gõ chính xác (%)', 'Tốc độ số từ gõ được trong 1 phút'],
      correct: { 0: 1, 1: 2, 2: 0 },
      explanation: 'Accuracy đo độ chính xác %, WPM đo số từ/phút, Time Taken đo thời gian hoàn thành bài.'
    },
    {
      id: 3319,
      semester: 1,
      lesson: 'Bài 5: Sử dụng bàn phím',
      difficulty: 'hard',
      type: 'mcq',
      question: 'Khi gõ chữ "T" nằm ở hàng phím trên bên trái bàn phím, ngón tay nào đảm nhận việc nhấn phím T và sau khi nhấn xong ngón tay đó phải làm gì?',
      options: [
        'Ngón trỏ tay trái vươn lên nhấn phím T, sau đó thu về đặt lại phím F ở hàng cơ sở',
        'Ngón cái tay phải vươn lên nhấn phím T rồi giữ nguyên ở đó',
        'Ngón út tay trái nhấn phím T rồi chuyển sang phím A',
        'Nhìn xuống bàn phím và dùng một ngón trỏ để mổ cả bài'
      ],
      correct: 0,
      explanation: 'Phím T thuộc phạm vi phụ trách của ngón trỏ trái (F); quy tắc 10 ngón luôn đưa ngón về vị trí xuất phát F sau khi gõ.'
    },
    {
      id: 3320,
      semester: 1,
      lesson: 'Bài 5: Sử dụng bàn phím',
      difficulty: 'hard',
      type: 'mcq',
      question: 'Bạn Hùng luyện gõ trên Kiran’s Typing Tutor đạt tốc độ 30 từ/phút nhưng chỉ số Accuracy chỉ có 55%. Lời khuyên nào tốt nhất cho Hùng?',
      options: [
        'Gõ nhanh hơn nữa không cần quan tâm đúng sai',
        'Giảm tốc độ một chút để tập trung đặt đúng 10 ngón và gõ chính xác các phím trước, tốc độ sẽ tăng dần',
        'Chỉ dùng hai ngón trỏ cho dễ nhớ',
        'Tắt màn hình đi để gõ nhanh hơn'
      ],
      correct: 1,
      explanation: 'Khi luyện gõ 10 ngón, độ chính xác (Accuracy) quan trọng hàng đầu trước khi tăng dần tốc độ gõ.'
    },

    // Bài 6 (0E, 1M, 3H)
    {
      id: 3321,
      semester: 1,
      lesson: 'Bài 6: Khám phá thông tin trên Internet',
      difficulty: 'medium',
      type: 'mcq',
      question: 'Loại thông tin nào sau đây thường PHẢI truy cập Internet mới cập nhật được liên tục vì không có sẵn trong máy tính chưa nối mạng?',
      options: [
        'Các tệp ảnh gia đình đã lưu trong ổ D:',
        'Bản tin dự báo thời tiết ngày mai hoặc tỉ số một trận bóng đá đang diễn ra',
        'Bài vẽ của em đã lưu tuần trước',
        'Đồng hồ hiển thị giờ cài sẵn trên máy'
      ],
      correct: 1,
      explanation: 'Internet cung cấp kho thông tin trực tuyến mới nhất như dự báo thời tiết, tin tức thời sự hằng ngày.'
    },
    {
      id: 3322,
      semester: 1,
      lesson: 'Bài 6: Khám phá thông tin trên Internet',
      difficulty: 'hard',
      type: 'mcq',
      question: 'Khi đang tìm video hướng dẫn gấp hạc giấy trên mạng, bỗng nhiên một cửa sổ quảng cáo lạ hiện ra với chữ "BẤM ĐỂ NHẬN QUÀ TẶNG MIỄN PHÍ" cùng hình ảnh đáng sợ. Em nên làm gì?',
      options: [
        'Bấm ngay vào quảng cáo xem phần thưởng là gì',
        'Đóng trang quảng cáo hoặc dừng xem và báo ngay cho bố mẹ, thầy cô biết',
        'Nhập tên và số điện thoại của mẹ vào ô đăng kí nhận quà',
        'Gửi đường link quảng cáo đó cho cả lớp cùng bấm'
      ],
      correct: 1,
      explanation: 'Không bấm vào quảng cáo lạ hay cung cấp thông tin cá nhân; cần đóng lại và báo cho người lớn.'
    },
    {
      id: 3323,
      semester: 1,
      lesson: 'Bài 6: Khám phá thông tin trên Internet',
      difficulty: 'hard',
      type: 'mcq',
      question: 'Bạn Nam đọc được một mẩu tin trên mạng nói rằng "Uống nước ngọt có ga thay hoàn toàn nước lọc sẽ thông minh hơn". Vì sao Nam không nên tin ngay thông tin này?',
      options: [
        'Vì mọi thông tin có chữ đều sai',
        'Vì không phải thông tin nào trên Internet cũng chính xác và khoa học, cần hỏi người lớn hoặc kiểm chứng từ nguồn đáng tin cậy',
        'Vì Internet chỉ có video chứ không có bài viết khoa học',
        'Vì chỉ sách Toán mới đúng'
      ],
      correct: 1,
      explanation: 'Thông tin trên Internet rất đa dạng nhưng có cả tin sai sự thật, cần chọn lọc và kiểm chứng cùng người lớn.'
    },
    {
      id: 3324,
      semester: 1,
      lesson: 'Bài 6: Khám phá thông tin trên Internet',
      difficulty: 'hard',
      type: 'tf',
      question: 'Nhận định: Em có thể tự ý truy cập mọi trang web trên Internet suốt cả ngày miễn là máy tính vẫn còn pin hoặc nối mạng. ĐÚNG hay SAI?',
      correct: false,
      explanation: 'Sai! Học sinh tiểu học cần xin phép người lớn khi dùng Internet, chọn trang phù hợp lứa tuổi và sử dụng thời gian hợp lí.'
    },

    // Bài 7 (1E, 0M, 3H)
    {
      id: 3325,
      semester: 1,
      lesson: 'Bài 7: Sắp xếp để dễ tìm',
      difficulty: 'easy',
      type: 'tf',
      question: 'Nhận định: Khi đã phân loại sách vào từng ngăn (Sách giáo khoa, Vở viết, Truyện tranh), việc tìm một quyển sách sẽ nhanh hơn nhiều so với để lẫn lộn thành một đống. ĐÚNG hay SAI?',
      correct: true,
      explanation: 'Đúng! Sắp xếp theo nhóm có chung đặc điểm giúp tiết kiệm rất nhiều thời gian tìm kiếm.'
    },
    {
      id: 3326,
      semester: 1,
      lesson: 'Bài 7: Sắp xếp để dễ tìm',
      difficulty: 'hard',
      type: 'mcq',
      question: 'Nhóm bạn Hoa phân loại bộ thẻ các con vật theo nơi sống thành 2 hộp: "Sống trên cạn" và "Sống dưới nước". Thẻ hình con ẾCH (vừa sống dưới nước vừa lên cạn) nên giải quyết thế nào cho hợp lí?',
      options: [
        'Vứt bỏ thẻ con ếch đi vì không xếp được',
        'Tạo thêm một nhóm thứ ba là "Vừa sống dưới nước vừa sống trên cạn" để quy tắc phân loại bao quát đủ mọi trường hợp',
        'Cho con ếch vào hộp "Rau củ"',
        'Trộn lẫn tất cả các thẻ lại như cũ'
      ],
      correct: 1,
      explanation: 'Khi gặp đối tượng mang đặc điểm giao thoa, ta bổ sung thêm nhóm phân loại rõ ràng để mọi thành viên dễ tìm.'
    },
    {
      id: 3327,
      semester: 1,
      lesson: 'Bài 7: Sắp xếp để dễ tìm',
      difficulty: 'hard',
      type: 'mcq',
      question: 'Với cùng một rổ đồ chơi gồm ô tô đỏ, ô tô xanh, máy bay đỏ, máy bay xanh, có thể phân loại chúng thành 2 nhóm theo những cách hợp lí nào?',
      options: [
        'Chỉ có duy nhất 1 cách là xếp theo màu sắc',
        'Có thể phân theo Loại đồ chơi (Ô tô / Máy bay) HOẶC theo Màu sắc (Màu đỏ / Màu xanh)',
        'Không thể phân loại được vì có cả màu và loại khác nhau',
        'Xếp ngẫu nhiên không cần theo đặc điểm chung nào'
      ],
      correct: 1,
      explanation: 'Một tập đồ vật có thể sắp xếp theo nhiều tiêu chí khác nhau miễn là các vật trong cùng nhóm có chung đặc điểm.'
    },
    {
      id: 3328,
      semester: 1,
      lesson: 'Bài 7: Sắp xếp để dễ tìm',
      difficulty: 'hard',
      type: 'mcq',
      question: 'Tại sao sau khi dùng xong một quyển truyện trên giá sách thư viện lớp, học sinh cần đặt lại đúng ngăn "Truyện - Thơ" đã quy định?',
      options: [
        'Vì quyển truyện không thể để nằm ngang',
        'Để giữ nguyên quy tắc sắp xếp chung giúp bạn khác đến sau tìm thấy ngay',
        'Vì cô giáo bắt buộc đọc hết truyện trong 1 phút',
        'Để ngăn sách nặng hơn'
      ],
      correct: 1,
      explanation: 'Tuân thủ quy tắc cất đúng chỗ giúp hệ thống sắp xếp luôn ngăn nắp và hữu ích cho cả tập thể.'
    },

    // Bài 8 (2E, 0M, 2H)
    {
      id: 3329,
      semester: 1,
      lesson: 'Bài 8: Sơ đồ hình cây. Tổ chức thông tin trong máy tính',
      difficulty: 'easy',
      type: 'mcq',
      question: 'Trong máy tính, biểu tượng hình chiếc kẹp giấy (cặp hồ sơ) màu vàng đại diện cho thành phần nào?',
      options: ['Tệp hình ảnh', 'Thư mục (Folder)', 'Thùng rác', 'Màn hình'],
      correct: 1,
      explanation: 'Biểu tượng kẹp giấy màu vàng trong hệ điều hành Windows biểu diễn cho Thư mục.'
    },
    {
      id: 3330,
      semester: 1,
      lesson: 'Bài 8: Sơ đồ hình cây. Tổ chức thông tin trong máy tính',
      difficulty: 'easy',
      type: 'tf',
      question: 'Nhận định: Một thư mục có thể chứa đồng thời cả các tệp và các thư mục con khác ở bên trong nó. ĐÚNG hay SAI?',
      correct: true,
      explanation: 'Đúng! Thư mục đóng vai trò như "ngăn tủ" để chứa tệp và các thư mục con nhiều tầng.'
    },
    {
      id: 3331,
      semester: 1,
      lesson: 'Bài 8: Sơ đồ hình cây. Tổ chức thông tin trong máy tính',
      difficulty: 'hard',
      type: 'mcq',
      question: 'Lan muốn tạo hai thư mục cùng mang tên "BaiTap" ở trong máy tính: một thư mục đặt trong D:\\Toan và một thư mục đặt trong D:\\TinHoc. Hệ điều hành có cho phép không?',
      options: [
        'Không, vì cả hai nằm trên cùng ổ D:',
        'Có, vì hai thư mục này nằm trong hai thư mục mẹ khác nhau (Toan và TinHoc)',
        'Không, vì tên thư mục phải viết có dấu tiếng Việt',
        'Chỉ tạo được nếu đổi đuôi thành .docx'
      ],
      correct: 1,
      explanation: 'Quy tắc cây thư mục chỉ cấm trùng tên khi nằm trực tiếp trong CÙNG một thư mục mẹ.'
    },
    {
      id: 3332,
      semester: 1,
      lesson: 'Bài 8: Sơ đồ hình cây. Tổ chức thông tin trong máy tính',
      difficulty: 'hard',
      type: 'mcq',
      question: 'Cho đường dẫn trên máy tính: D:\\Lop3A\\TinHoc\\ThucHanh.pptx. Trong đường dẫn này, thành phần nào là TỆP và thư mục mẹ trực tiếp của nó là gì?',
      options: [
        'Tệp là Lop3A; thư mục mẹ là D:',
        'Tệp là ThucHanh.pptx; thư mục mẹ trực tiếp của nó là TinHoc',
        'Tệp là TinHoc; thư mục mẹ là ThucHanh.pptx',
        'Tất cả đều là ổ đĩa'
      ],
      correct: 1,
      explanation: 'Theo cấu trúc cây từ trái sang phải: Ổ đĩa D: -> thư mục Lop3A -> thư mục con TinHoc -> tệp ThucHanh.pptx.'
    },

    // Bài 9 (0E, 1M, 3H)
    {
      id: 3333,
      semester: 1,
      lesson: 'Bài 9: Thực hành với tệp và thư mục trong máy tính',
      difficulty: 'medium',
      type: 'match',
      question: 'Nối tên nút lệnh trong dải lệnh Home của cửa sổ This PC với thao tác tương ứng:',
      leftItems: ['New folder', 'Rename', 'Delete'],
      rightItems: ['Đổi tên thư mục hoặc tệp đã chọn', 'Xóa thư mục hoặc tệp đã chọn', 'Tạo một thư mục con mới'],
      correct: { 0: 2, 1: 0, 2: 1 },
      explanation: 'New folder tạo mới, Rename đổi tên và Delete xóa đối tượng đang chọn.'
    },
    {
      id: 3334,
      semester: 1,
      lesson: 'Bài 9: Thực hành với tệp và thư mục trong máy tính',
      difficulty: 'hard',
      type: 'mcq',
      question: 'Trong cửa sổ This PC, An đang mở ổ đĩa D: và nháy nút New folder để tạo thư mục "Lop3B". Nếu An muốn tạo thư mục con "Toan" NẰM BÊN TRONG "Lop3B", bước nào An phải làm trước khi bấm New folder?',
      options: [
        'Đóng cửa sổ This PC lại',
        'Nháy đúp chuột vào thư mục "Lop3B" để mở vào bên trong nó trước rồi mới chọn New folder',
        'Nháy chọn Delete',
        'Xóa ổ đĩa D:'
      ],
      correct: 1,
      explanation: 'Tạo thư mục con bên trong thư mục mẹ nào thì phải mở vào bên trong thư mục mẹ đó trước.'
    },
    {
      id: 3335,
      semester: 1,
      lesson: 'Bài 9: Thực hành với tệp và thư mục trong máy tính',
      difficulty: 'hard',
      type: 'mcq',
      question: 'Khi đổi tên một thư mục trong máy tính của lớp học dùng chung, vì sao em tuyệt đối không được đổi tên hay xóa các thư mục mang tên của các bạn lớp khác?',
      options: [
        'Vì máy tính sẽ không còn phông chữ',
        'Vì làm vậy sẽ khiến các bạn không tìm thấy hoặc bị mất bài làm quan trọng của mình',
        'Vì Rename chỉ dùng được 1 lần trong ngày',
        'Vì bàn phím không gõ được chữ khác'
      ],
      correct: 1,
      explanation: 'Trong phòng máy dùng chung, phải tôn trọng dữ liệu của người khác và chỉ thao tác trong thư mục của mình.'
    },
    {
      id: 3336,
      semester: 1,
      lesson: 'Bài 9: Thực hành với tệp và thư mục trong máy tính',
      difficulty: 'hard',
      type: 'mcq',
      question: 'Khi đang gõ tên cho thư mục mới sau khi nhấn New folder, lỡ gõ nhầm thành "Toan3" thay vì "TinHoc3" và chưa nhấn Enter. Cách sửa nhanh nhất là gì?',
      options: [
        'Tắt máy tính và bật lại',
        'Nhấn phím Backspace để xóa chữ gõ nhầm, gõ lại "TinHoc3" rồi nhấn Enter',
        'Nhấn Delete để xóa toàn bộ ổ đĩa',
        'Bấm chuột vào nút Close (X) góc phải cửa sổ'
      ],
      correct: 1,
      explanation: 'Khi ô tên vẫn đang ở trạng thái nhập, dùng Backspace sửa trực tiếp rồi nhấn Enter để xác nhận.'
    },

    // Bài 10 (0E, 2M, 2H)
    {
      id: 3337,
      semester: 1,
      lesson: 'Bài 10: Bảo vệ thông tin khi dùng máy tính',
      difficulty: 'medium',
      type: 'match',
      question: 'Phân loại thông tin nào CẦN GIỮ BÍ MẬT và thông tin nào có thể chia sẻ công khai khi giới thiệu lớp:',
      leftItems: ['Mật khẩu tài khoản học tập', 'Số điện thoại và địa chỉ nhà riêng', 'Tên trường Tiểu học nơi em học'],
      rightItems: ['Thông tin chung có thể chia sẻ với thầy cô, bạn bè', 'Thông tin cá nhân quan trọng cần bảo mật tuyệt đối'],
      correct: { 0: 1, 1: 1, 2: 0 },
      explanation: 'Mật khẩu, số điện thoại và địa chỉ nhà riêng là thông tin nhạy cảm cần giữ bí mật để tránh rủi ro.'
    },
    {
      id: 3338,
      semester: 1,
      lesson: 'Bài 10: Bảo vệ thông tin khi dùng máy tính',
      difficulty: 'medium',
      type: 'tf',
      question: 'Nhận định: Không nên mở các tệp đính kèm hoặc bấm vào đường dẫn lạ do người không quen biết gửi qua Internet hay USB lạ. ĐÚNG hay SAI?',
      correct: true,
      explanation: 'Đúng! Tệp lạ có thể chứa virus đánh cắp thông tin hoặc gây hại cho máy tính.'
    },
    {
      id: 3339,
      semester: 1,
      lesson: 'Bài 10: Bảo vệ thông tin khi dùng máy tính',
      difficulty: 'hard',
      type: 'mcq',
      question: 'Một tài khoản lạ nhắn tin tự xưng là "người bạn của bố" và hỏi xin ảnh chụp thẻ căn cước của bố kèm mật khẩu máy tính để gửi quà cho gia đình. Em phải xử lí ra sao?',
      options: [
        'Gửi ngay vì thấy người đó xưng là bạn của bố',
        'Tuyệt đối không gửi bất kì thông tin nào và báo ngay cho bố mẹ biết để xử lí',
        'Chỉ gửi ảnh chụp thẻ trước, không gửi mật khẩu',
        'Cho người đó số điện thoại của cô giáo'
      ],
      correct: 1,
      explanation: 'Đây là thủ đoạn mạo danh lừa đảo chiếm đoạt thông tin cá nhân; tuyệt đối từ chối và báo ngay cho bố mẹ.'
    },
    {
      id: 3340,
      semester: 1,
      lesson: 'Bài 10: Bảo vệ thông tin khi dùng máy tính',
      difficulty: 'hard',
      type: 'mcq',
      question: 'Để bảo vệ tài khoản học trực tuyến của mình, cách đặt và giữ mật khẩu nào sau đây là AN TOÀN nhất?',
      options: [
        'Đặt mật khẩu là "123456" cho dễ nhớ và viết dán lên góc màn hình',
        'Đặt mật khẩu đủ mạnh có sự hỗ trợ của bố mẹ, không dùng ngày sinh đơn giản và chỉ giữ bí mật cho riêng mình (cùng bố mẹ)',
        'Cho cả nhóm bạn thân biết mật khẩu để dùng chung',
        'Không cần đặt mật khẩu cho máy tính'
      ],
      correct: 1,
      explanation: 'Mật khẩu mạnh, không dễ đoán và không tiết lộ cho người khác giúp bảo vệ an toàn thông tin cá nhân.'
    },

    // Bài 11 (0E, 0M, 2H)
    {
      id: 3341,
      semester: 2,
      lesson: 'Bài 11: Bài trình chiếu của em',
      difficulty: 'hard',
      type: 'mcq',
      question: 'Trong PowerPoint, khi chèn một bức ảnh vào trang chiếu, An kéo nút tròn ở CẠNH TRÊN của ảnh xuống dưới làm bức ảnh bị bẹp dúm méo hình. Để đổi cỡ ảnh mà giữ nguyên tỉ lệ đẹp mắt, An nên kéo ở đâu?',
      options: [
        'Kéo một trong 4 nút tròn nằm ở GÓC của bức ảnh',
        'Kéo nút tròn ở chính giữa cạnh trái',
        'Nhấn phím Enter nhiều lần',
        'Xóa ảnh đi và gõ lại bằng chữ'
      ],
      correct: 0,
      explanation: 'Kéo các nút tròn ở 4 góc giúp phóng to hoặc thu nhỏ đồng thời cả chiều rộng lẫn chiều cao, ảnh không bị méo.'
    },
    {
      id: 3342,
      semester: 2,
      lesson: 'Bài 11: Bài trình chiếu của em',
      difficulty: 'hard',
      type: 'mcq',
      question: 'Đang bấm F5 trình chiếu toàn màn hình PowerPoint tới trang số 4 thì em phát hiện một lỗi chính tả cần sửa ngay. Trình tự thao tác nhanh nhất là gì?',
      options: [
        'Nhấn phím nguồn tắt máy tính luôn',
        'Nhấn phím Esc để thoát chế độ trình chiếu về màn hình soạn thảo -> Sửa lỗi -> Nhấn File -> Save lưu lại',
        'Giữ nguyên chế độ trình chiếu và gõ thẳng vào màn hình',
        'Đóng PowerPoint không cần lưu'
      ],
      correct: 1,
      explanation: 'Phím Esc thoát nhanh khỏi màn hình trình chiếu để quay lại sửa nội dung và lưu bài.'
    },

    // Bài 12 (1E, 0M, 3H)
    {
      id: 3343,
      semester: 2,
      lesson: 'Bài 12: Tìm hiểu về thế giới tự nhiên',
      difficulty: 'easy',
      type: 'mcq',
      question: 'Trong Hệ Mặt Trời (tìm hiểu qua phần mềm Kids Games Learning Science), có tổng cộng bao nhiêu hành tinh quay quanh Mặt Trời?',
      options: ['4 hành tinh', '6 hành tinh', '8 hành tinh', '12 hành tinh'],
      correct: 2,
      explanation: 'Hệ Mặt Trời có 8 hành tinh quay quanh Mặt Trời: Thủy tinh, Kim tinh, Trái Đất, Hỏa tinh, Mộc tinh, Thổ tinh, Thiên Vương tinh và Hải Vương tinh.'
    },
    {
      id: 3344,
      semester: 2,
      lesson: 'Bài 12: Tìm hiểu về thế giới tự nhiên',
      difficulty: 'hard',
      type: 'mcq',
      question: 'Sắp xếp 4 hành tinh theo đúng thứ tự TỪ GẦN MẶT TRỜI RA XA DẦN:',
      options: [
        'Trái Đất -> Kim tinh -> Thủy tinh -> Hỏa tinh',
        'Thủy tinh -> Kim tinh -> Trái Đất -> Hỏa tinh',
        'Kim tinh -> Thủy tinh -> Hỏa tinh -> Trái Đất',
        'Hỏa tinh -> Trái Đất -> Kim tinh -> Thủy tinh'
      ],
      correct: 1,
      explanation: 'Tính từ Mặt Trời ra ngoài: Thủy tinh (gần nhất) -> Kim tinh -> Trái Đất (thứ 3) -> Hỏa tinh (thứ 4).'
    },
    {
      id: 3345,
      semester: 2,
      lesson: 'Bài 12: Tìm hiểu về thế giới tự nhiên',
      difficulty: 'hard',
      type: 'mcq',
      question: 'Trong mục Life Cycle của phần mềm Kids Games Learning Science, vì sao sâu bướm ăn lá rất nhiều rồi phải chui vào kén (Nhộng) trước khi thành bướm?',
      options: [
        'Vì sâu bướm thích ngủ quên mùa đông',
        'Để tích lũy dinh dưỡng trong giai đoạn Sâu và biến đổi hoàn toàn cơ thể bên trong Nhộng thành Bướm có cánh',
        'Vì bướm sinh ra từ hòn đá',
        'Vì bướm không biết bay khi trưởng thành'
      ],
      correct: 1,
      explanation: 'Vòng đời phát triển của bướm trải qua biến thái hoàn toàn qua 4 giai đoạn: Trứng -> Sâu bướm -> Nhộng -> Bướm.'
    },
    {
      id: 3346,
      semester: 2,
      lesson: 'Bài 12: Tìm hiểu về thế giới tự nhiên',
      difficulty: 'hard',
      type: 'tf',
      question: 'Nhận định: Trong 8 hành tinh của Hệ Mặt Trời, Sao Thủy (Thủy tinh) là hành tinh ở gần Mặt Trời nhất nhưng Sao Kim (Kim tinh) mới là hành tinh nóng nhất và sáng nhất trên bầu trời đêm. ĐÚNG hay SAI?',
      correct: true,
      explanation: 'Đúng! Do bầu khí quyển dày giữ nhiệt cực mạnh, Sao Kim có nhiệt độ bề mặt nóng nhất trong Hệ Mặt Trời.'
    },

    // Bài 13 (1E, 0M, 3H)
    {
      id: 3347,
      semester: 2,
      lesson: 'Bài 13: Luyện tập sử dụng chuột',
      difficulty: 'easy',
      type: 'mcq',
      question: 'Trong phần mềm Basic Mouse Skills, người chơi cần đạt bao nhiêu điểm ở một mức (Stage) để tự động chuyển sang mức tiếp theo?',
      options: ['5 điểm', '10 điểm', '20 điểm', '50 điểm'],
      correct: 1,
      explanation: 'Mỗi mức trong Basic Mouse Skills gồm 10 lượt thực hành (10 điểm) trước khi chuyển sang mức kế tiếp.'
    },
    {
      id: 3348,
      semester: 2,
      lesson: 'Bài 13: Luyện tập sử dụng chuột',
      difficulty: 'hard',
      type: 'mcq',
      question: 'Khi đang ở Mức 2 (Nháy chuột) của Basic Mouse Skills, em muốn nhảy thẳng lên luyện Mức 5 (Kéo thả chuột) cho nhanh thì cần nhấn phím nào trên bàn phím?',
      options: [
        'Nhấn phím F2 ba lần',
        'Nhấn phím N ba lần để chuyển lần lượt qua Mức 3, Mức 4 rồi tới Mức 5',
        'Nhấn phím Q để mở mức 5',
        'Nhấn phím Spacebar 5 lần'
      ],
      correct: 1,
      explanation: 'Phím N chuyển sang mức tiếp theo (Next Stage), còn F2 luyện lại từ đầu và Q là thoát phần mềm.'
    },
    {
      id: 3349,
      semester: 2,
      lesson: 'Bài 13: Luyện tập sử dụng chuột',
      difficulty: 'hard',
      type: 'mcq',
      question: 'Ở Mức 5 của phần mềm Basic Mouse Skills, em cần thực hiện thao tác chuột nào với hình vuông nhỏ và khung cửa sổ nhỏ xuất hiện trên màn hình?',
      options: [
        'Nháy nút phải chuột liên tục 2 lần',
        'Kéo thả hình vuông nhỏ (nhấn giữ nút trái, di chuyển vào khung cửa sổ rồi thả ra)',
        'Chỉ di chuyển con trỏ ngang qua rồi bấm Q',
        'Lăn con lăn chuột xuống dưới'
      ],
      correct: 1,
      explanation: 'Mức 5 luyện kĩ năng Kéo thả chuột — thao tác khó nhất trong 5 thao tác chuột cơ bản.'
    },
    {
      id: 3350,
      semester: 2,
      lesson: 'Bài 13: Luyện tập sử dụng chuột',
      difficulty: 'hard',
      type: 'mcq',
      question: 'Khi lướt đọc một bài truyện dài 5 trang bằng chuột, muốn nhanh chóng QUAY NGƯỢC LẠI trang đầu tiên ở phía trên, em xoay con lăn chuột theo hướng nào?',
      options: [
        'Lăn nút cuộn về phía sau (hướng về phía lòng bàn tay mình)',
        'Lăn nút cuộn về phía trước (hướng ra xa màn hình)',
        'Nháy đúp vào nút phải chuột',
        'Kéo chuột sang trái'
      ],
      correct: 0,
      explanation: 'Lăn nút cuộn về phía trước là cuộn xuống trang sau; lăn về phía sau là cuộn lên trở về trang trước.'
    },

    // Bài 14 (1E, 1M, 2H)
    {
      id: 3351,
      semester: 2,
      lesson: 'Bài 14: Em thực hiện công việc như thế nào?',
      difficulty: 'easy',
      type: 'tf',
      question: 'Nhận định: Chia một công việc lớn thành nhiều việc nhỏ giúp cả nhóm dễ phân công nhiệm vụ và dễ kiểm tra xem bước nào làm chưa đúng. ĐÚNG hay SAI?',
      correct: true,
      explanation: 'Đúng! Chia việc lớn thành các việc nhỏ rõ ràng là tư duy cốt lõi giúp giải quyết vấn đề hiệu quả.'
    },
    {
      id: 3352,
      semester: 2,
      lesson: 'Bài 14: Em thực hiện công việc như thế nào?',
      difficulty: 'medium',
      type: 'mcq',
      question: 'Khi viết hướng dẫn từng bước cho rô-bốt đi qua mê cung trên lưới ô vuông, những câu lệnh cơ bản nào thường được sử dụng?',
      options: [
        'Tiến 1 ô, Quay trái, Quay phải',
        'Nhảy thật cao và đóng cửa sổ',
        'Xóa tệp và đổi tên thư mục',
        'Mở nhạc và tắt nguồn'
      ],
      correct: 0,
      explanation: 'Các lệnh di chuyển từng bước (Tiến 1 ô, Quay trái, Quay phải) giúp chỉ đường chính xác cho rô-bốt.'
    },
    {
      id: 3353,
      semester: 2,
      lesson: 'Bài 14: Em thực hiện công việc như thế nào?',
      difficulty: 'hard',
      type: 'mcq',
      question: 'Một rô-bốt đang đứng ở ô (A) và quay mặt về hướng ĐÔNG. Để đi đến ô (B) nằm phía TRƯỚC 2 bước rồi rẽ lên phía BẮC 1 bước, chuỗi lệnh đúng là gì?',
      options: [
        'Quay phải -> Tiến 2 ô -> Tiến 1 ô',
        'Tiến 1 ô -> Tiến 1 ô -> Quay trái -> Tiến 1 ô',
        'Tiến 1 ô -> Quay phải -> Tiến 2 ô',
        'Quay trái -> Tiến 2 ô -> Quay phải'
      ],
      correct: 1,
      explanation: 'Đang hướng Đông: tiến 2 bước thẳng sang Đông (Tiến 1 ô, Tiến 1 ô), sau đó Quay trái để mặt hướng Bắc rồi Tiến 1 ô.'
    },
    {
      id: 3354,
      semester: 2,
      lesson: 'Bài 14: Em thực hiện công việc như thế nào?',
      difficulty: 'hard',
      type: 'mcq',
      question: 'Trong công việc "Đánh răng buổi sáng", có nhất thiết phải thực hiện bước "Bôi kem đánh răng lên bàn chải" trước bước "Chải răng" không? Vì sao?',
      options: [
        'Không cần, có thể chải răng xong mới bôi kem cũng như nhau',
        'Bắt buộc đúng thứ tự, vì bôi kem trước thì khi chải răng mới có bọt kem làm sạch răng',
        'Có thể bỏ qua luôn bước rửa miệng',
        'Làm bước nào trước cũng được vì không liên quan đến kết quả'
      ],
      correct: 1,
      explanation: 'Nhiều bước trong quy trình có quan hệ phụ thuộc; đảo lộn thứ tự sẽ khiến công việc không đạt kết quả mong muốn.'
    },

    // Bài 15 (0E, 2M, 2H)
    {
      id: 3355,
      semester: 2,
      lesson: 'Bài 15: Công việc được thực hiện theo điều kiện',
      difficulty: 'medium',
      type: 'mcq',
      question: 'Câu nói nào sau đây được diễn đạt đúng theo cấu trúc điều kiện chuẩn trong SGK Tin học 3?',
      options: [
        'Em mặc áo ấm vào mùa hè',
        'Nếu trời lạnh thì em mặc áo ấm',
        'Trời nắng và trời mưa cùng lúc',
        'Em đi ngủ mỗi tối'
      ],
      correct: 1,
      explanation: 'Mẫu câu diễn đạt việc làm theo điều kiện là: "Nếu <điều kiện xảy ra> thì <thực hiện việc>".'
    },
    {
      id: 3356,
      semester: 2,
      lesson: 'Bài 15: Công việc được thực hiện theo điều kiện',
      difficulty: 'medium',
      type: 'match',
      question: 'Nối vế "Nếu <điều kiện>" với hành động "<thì thực hiện việc>" phù hợp:',
      leftItems: ['Nếu đèn giao thông chuyển màu đỏ', 'Nếu gặp cô giáo trong sân trường', 'Nếu thấy bạn làm rơi bút'],
      rightItems: ['thì nhặt lên đưa lại cho bạn', 'thì dừng xe lại trước vạch kẻ', 'thì khoanh tay lễ phép chào cô'],
      correct: { 0: 1, 1: 2, 2: 0 },
      explanation: 'Mỗi điều kiện cụ thể dẫn đến một hành động ứng xử văn minh, an toàn tương ứng.'
    },
    {
      id: 3357,
      semester: 2,
      lesson: 'Bài 15: Công việc được thực hiện theo điều kiện',
      difficulty: 'hard',
      type: 'mcq',
      question: 'Theo quy tắc ở thư viện: "Nếu giữ trật tự và trả sách đúng hạn thì được mượn thêm sách mới". Bạn Tú trả sách đúng hạn nhưng lại nói chuyện ồn ào trong thư viện. Bạn Tú có được mượn thêm sách mới không?',
      options: [
        'Có, vì bạn đã trả sách đúng hạn',
        'Không, vì điều kiện cần thỏa mãn ĐỒNG THỜI cả hai việc (giữ trật tự VÀ trả sách đúng hạn)',
        'Có, nếu bạn mượn truyện tranh',
        'Không xác định được'
      ],
      correct: 1,
      explanation: 'Khi điều kiện có từ "và", phải đáp ứng đủ cả hai yêu cầu thì điều kiện mới được coi là đúng.'
    },
    {
      id: 3358,
      semester: 2,
      lesson: 'Bài 15: Công việc được thực hiện theo điều kiện',
      difficulty: 'hard',
      type: 'mcq',
      question: 'Xét quy tắc điều khiển rô-bốt: "Nếu phía trước có chướng ngại vật thì quay phải, nếu không thì tiến 1 bước". Trước mặt rô-bốt đang là đường trống không có vật cản. Rô-bốt sẽ làm gì?',
      options: [
        'Quay phải ngay tại chỗ',
        'Tiến 1 bước về phía trước',
        'Đứng im không di chuyển',
        'Quay trái 2 lần'
      ],
      correct: 1,
      explanation: 'Vì điều kiện "có chướng ngại vật" là SAI (đường trống), rô-bốt thực hiện nhánh "nếu không thì" là tiến 1 bước.'
    },

    // Bài 16 (2E, 1M, 1H)
    {
      id: 3359,
      semester: 2,
      lesson: 'Bài 16: Công việc của em và sự trợ giúp của máy tính',
      difficulty: 'easy',
      type: 'mcq',
      question: 'Trước khi bắt đầu giải quyết một công việc hoặc dự án, em cần xác định rõ hai yếu tố nào?',
      options: [
        'Giá tiền máy tính và màu vỏ máy',
        'Những gì đã có (dữ liệu ban đầu) và kết quả cần đạt được',
        'Tên của tất cả các bạn trong trường',
        'Số lượng bàn ghế trong lớp'
      ],
      correct: 1,
      explanation: 'Xác định rõ "những gì đã có" và "kết quả cần đạt được" giúp lên kế hoạch thực hiện từng bước chính xác.'
    },
    {
      id: 3360,
      semester: 2,
      lesson: 'Bài 16: Công việc của em và sự trợ giúp của máy tính',
      difficulty: 'easy',
      type: 'tf',
      question: 'Nhận định: Máy tính có thể giúp em tìm ảnh, soạn chữ và làm bài trình chiếu đẹp hơn, nhưng ý tưởng và cách trình bày sáng tạo vẫn do con người quyết định. ĐÚNG hay SAI?',
      correct: true,
      explanation: 'Đúng! Máy tính là công cụ hỗ trợ đắc lực cho tư duy và sáng tạo của con người.'
    },
    {
      id: 3361,
      semester: 2,
      lesson: 'Bài 16: Công việc của em và sự trợ giúp của máy tính',
      difficulty: 'medium',
      type: 'match',
      question: 'Phân công việc nào làm THỦ CÔNG (trực tiếp) và việc nào nhờ MÁY TÍNH trợ giúp trong dự án "Góc xanh lớp em":',
      leftItems: ['Tưới cây và chụp ảnh cây hằng ngày', 'Tìm thông tin cách chăm sóc cây trên Internet', 'Tạo bài trình chiếu PowerPoint giới thiệu cây'],
      rightItems: ['Nhờ máy tính trợ giúp', 'Thực hiện trực tiếp ngoài đời thực'],
      correct: { 0: 1, 1: 0, 2: 0 },
      explanation: 'Chăm sóc cây làm trực tiếp; tìm tài liệu và tạo bài trình chiếu nhờ máy tính hỗ trợ.'
    },
    {
      id: 3362,
      semester: 2,
      lesson: 'Bài 16: Công việc của em và sự trợ giúp của máy tính',
      difficulty: 'hard',
      type: 'mcq',
      question: 'Nhóm em nhận nhiệm vụ tạo bài trình chiếu 6 trang về "Các loài hoa mùa xuân" để thuyết trình trước lớp. Thứ tự 4 bước phối hợp thực hiện hợp lí nhất là gì?',
      options: [
        'Trình chiếu ngay -> Mới bắt đầu lên ý tưởng -> Xóa bài',
        'Lên ý tưởng nội dung 6 trang -> Thu thập bài viết và hình ảnh -> Tạo bài trình chiếu trên PowerPoint -> Chạy thử, chỉnh sửa hoàn thiện',
        'Chỉ tải 100 tấm ảnh về máy rồi không làm gì',
        'Gõ toàn bộ chữ vào 1 trang duy nhất không chia trang'
      ],
      correct: 1,
      explanation: 'Quy trình chuẩn 4 bước: Lên ý tưởng -> Chuẩn bị tư liệu -> Tạo bài trình chiếu -> Kiểm tra và hoàn thiện.'
    }
  ],

  congnghe: [
    // Bài 1 (0E, 1M, 3H)
    {
      id: 3601,
      semester: 1,
      lesson: 'Bài 1: Tự nhiên và công nghệ',
      difficulty: 'medium',
      type: 'mcq',
      question: 'Vì sao chiếc bàn học bằng gỗ được xếp vào nhóm "Sản phẩm công nghệ" dù làm từ gỗ cây tự nhiên?',
      options: [
        'Vì cái cây tự mọc thành hình cái bàn trong rừng',
        'Vì con người đã chế biến gỗ, thiết kế và đóng thành bàn để phục vụ việc học tập',
        'Vì chiếc bàn có thể tự di chuyển',
        'Vì bàn gỗ dùng pin để chạy'
      ],
      correct: 1,
      explanation: 'Sản phẩm công nghệ là những vật dụng do con người tạo ra phục vụ đời sống, kể cả khi làm từ vật liệu tự nhiên.'
    },
    {
      id: 3602,
      semester: 1,
      lesson: 'Bài 1: Tự nhiên và công nghệ',
      difficulty: 'hard',
      type: 'mcq',
      question: 'Cho dãy sự vật: (1) Dòng sông, (2) Cầu vượt sông, (3) Đám mây, (4) Chiếc nón lá, (5) Ngọn núi. Nhóm nào chỉ toàn các SẢN PHẨM CÔNG NGHỆ?',
      options: ['(1), (3), (5)', '(2) và (4)', '(1), (2), (4)', '(3), (4), (5)'],
      correct: 1,
      explanation: 'Cầu vượt sông và chiếc nón lá do con người tạo ra (sản phẩm công nghệ); sông, mây, núi là đối tượng tự nhiên.'
    },
    {
      id: 3603,
      semester: 1,
      lesson: 'Bài 1: Tự nhiên và công nghệ',
      difficulty: 'hard',
      type: 'mcq',
      question: 'Nếu cuộc sống gia đình không có sự xuất hiện của các sản phẩm công nghệ như tủ lạnh, bếp nấu, máy giặt, đèn điện, điều gì sẽ xảy ra?',
      options: [
        'Mọi việc nấu ăn, bảo quản thức ăn, giặt giũ và học tập buổi tối sẽ vất vả và tốn nhiều thời gian hơn rất nhiều',
        'Trái Đất sẽ ngừng quay',
        'Không có ánh sáng mặt trời vào ban ngày',
        'Cây cối trong rừng không mọc được'
      ],
      correct: 0,
      explanation: 'Sản phẩm công nghệ giúp giải phóng sức lao động, tiết kiệm thời gian và nâng cao tiện nghi sinh hoạt cho con người.'
    },
    {
      id: 3604,
      semester: 1,
      lesson: 'Bài 1: Tự nhiên và công nghệ',
      difficulty: 'hard',
      type: 'tf',
      question: 'Nhận định: Tất cả các sản phẩm công nghệ đều phải cắm điện hoặc lắp pin mới được gọi là sản phẩm công nghệ. ĐÚNG hay SAI?',
      correct: false,
      explanation: 'Sai! Những đồ dùng không dùng điện như cây bút, quyển sách, chiếc nón lá, đôi đũa... cũng là sản phẩm công nghệ vì do con người chế tạo.'
    },

    // Bài 2 (1E, 0M, 3H)
    {
      id: 3605,
      semester: 1,
      lesson: 'Bài 2: Sử dụng đèn học',
      difficulty: 'easy',
      type: 'mcq',
      question: 'Bộ phận nào của đèn học có tác dụng tập trung ánh sáng xuống bàn học và che không cho ánh sáng chiếu chói thẳng vào mắt?',
      options: ['Đế đèn', 'Chụp đèn', 'Dây nguồn', 'Công tắc'],
      correct: 1,
      explanation: 'Chụp đèn giúp gom ánh sáng xuống vùng học tập và bảo vệ mắt khỏi bị lóa trực tiếp từ bóng đèn.'
    },
    {
      id: 3606,
      semester: 1,
      lesson: 'Bài 2: Sử dụng đèn học',
      difficulty: 'hard',
      type: 'mcq',
      question: 'Bạn Khoa thuận tay TRÁI. Để bàn tay không tạo bóng đen che mất dòng chữ khi viết bài buổi tối, Khoa nên đặt đèn học ở phía nào trên bàn?',
      options: [
        'Phía bên trái quyển vở',
        'Phía bên phải (phía đối diện với tay thuận) và hơi chếch về phía trước',
        'Đặt ngay dưới gầm bàn',
        'Đặt phía sau lưng'
      ],
      correct: 1,
      explanation: 'Nguyên tắc đặt đèn là đặt ở phía đối diện với tay cầm bút: thuận tay phải đặt bên trái, thuận tay trái đặt bên phải.'
    },
    {
      id: 3607,
      semester: 1,
      lesson: 'Bài 2: Sử dụng đèn học',
      difficulty: 'hard',
      type: 'mcq',
      question: 'Đèn học ở nhà bỗng dưng nhấp nháy liên tục rồi tắt phụt. Khi nhìn thấy bóng đèn vừa tắt xong, em KHÔNG nên làm việc nào sau đây?',
      options: [
        'Tắt công tắc đèn và nhờ bố mẹ kiểm tra giúp',
        'Dùng tay trần chạm ngay vào bóng đèn để thử vặn lại khi đèn còn nóng hoặc chưa rút phích điện',
        'Giữ khoảng cách an toàn với dây nguồn',
        'Bật đèn trần phòng học tạm thời để chờ người lớn sửa'
      ],
      correct: 1,
      explanation: 'Bóng đèn vừa sáng rất nóng dễ gây bỏng và còn nguy hiểm về điện nếu chưa ngắt phích cắm.'
    },
    {
      id: 3608,
      semester: 1,
      lesson: 'Bài 2: Sử dụng đèn học',
      difficulty: 'hard',
      type: 'mcq',
      question: 'Thứ tự 4 bước sử dụng đèn học đúng cách và tiết kiệm điện là gì?',
      options: [
        'Bật công tắc -> Đặt đèn lên bàn -> Tắt đèn -> Chỉnh độ sáng',
        'Đặt đèn đúng vị trí -> Bật công tắc -> Điều chỉnh độ cao, độ sáng, hướng chiếu -> Tắt đèn khi không dùng',
        'Cắm điện -> Chiếu thẳng vào mặt -> Để sáng cả đêm khi đi ngủ',
        'Tháo chụp đèn ra -> Bật công tắc -> Tắt công tắc'
      ],
      correct: 1,
      explanation: 'Quy trình chuẩn gồm 4 bước: Đặt đúng vị trí -> Bật công tắc -> Điều chỉnh hướng và độ sáng -> Tắt khi học xong.'
    },

    // Bài 3 (1E, 1M, 2H)
    {
      id: 3609,
      semester: 1,
      lesson: 'Bài 3: Sử dụng quạt điện',
      difficulty: 'easy',
      type: 'mcq',
      question: 'Quạt điện có công dụng chính là gì trong đời sống hằng ngày?',
      options: [
        'Tạo ra luồng gió giúp làm mát và thông thoáng không khí',
        'Phát sóng tin tức thời sự',
        'Chiếu sáng bàn học ban đêm',
        'Đông đá thực phẩm'
      ],
      correct: 0,
      explanation: 'Quạt điện sử dụng động cơ làm quay cánh quạt tạo gió mát và lưu thông không khí trong phòng.'
    },
    {
      id: 3610,
      semester: 1,
      lesson: 'Bài 3: Sử dụng quạt điện',
      difficulty: 'medium',
      type: 'match',
      question: 'Nối bộ phận của chiếc quạt bàn với tác dụng đúng:',
      leftItems: ['Lồng quạt', 'Tuốc năng', 'Đế quạt'],
      rightItems: ['Giúp quạt đứng vững trên mặt phẳng', 'Bật/tắt chế độ quay đổi hướng gió', 'Bảo vệ an toàn, ngăn tay chạm vào cánh quạt đang quay'],
      correct: { 0: 2, 1: 1, 2: 0 },
      explanation: 'Lồng quạt bảo vệ an toàn, tuốc năng điều khiển quay tỏa gió, đế quạt giữ quạt đứng thăng bằng.'
    },
    {
      id: 3611,
      semester: 1,
      lesson: 'Bài 3: Sử dụng quạt điện',
      difficulty: 'hard',
      type: 'mcq',
      question: 'Em bé 3 tuổi đang chơi gần chiếc quạt cây đặt trên nền nhà. Để phòng tránh tai nạn kẹt tay hoặc đổ quạt, gia đình cần lưu ý điều gì nhất?',
      options: [
        'Tháo bỏ lồng quạt cho gió thổi mạnh hơn',
        'Đặt quạt nơi bằng phẳng vững chắc, dùng lồng quạt có nan khít an toàn và nhắc nhở, trông chừng không để trẻ thọc tay vào lồng quạt',
        'Kê quạt lên trên một chồng sách cao cho khỏi vướng',
        'Bật số mạnh nhất chĩa sát vào mặt em bé đang ngủ'
      ],
      correct: 1,
      explanation: 'Đặt quạt vững chắc, giữ nguyên lồng bảo vệ và không để trẻ nhỏ thọc tay qua lồng quạt là quy tắc an toàn hàng đầu.'
    },
    {
      id: 3612,
      semester: 1,
      lesson: 'Bài 3: Sử dụng quạt điện',
      difficulty: 'hard',
      type: 'mcq',
      question: 'Khi đi học về đang đổ rất nhiều mồ hôi, vì sao không nên ngồi sát trước quạt bật số mạnh nhất thổi thẳng vào mặt và người?',
      options: [
        'Vì ngồi như vậy quạt sẽ quay chậm đi',
        'Vì gió quá mạnh thổi trực tiếp khi đang ra mồ hôi dễ gây cảm lạnh, khô họng và đau đầu',
        'Vì gió quạt làm đổi màu quần áo',
        'Vì quạt sẽ tự chuyển sang chế độ đèn học'
      ],
      correct: 1,
      explanation: 'Nên lau khô mồ hôi, bật quạt chế độ vừa phải và cho quạt quay tỏa gió nhẹ để bảo vệ sức khỏe.'
    },

    // Bài 4 (2E, 1M, 1H)
    {
      id: 3613,
      semester: 1,
      lesson: 'Bài 4: Sử dụng máy thu thanh (Ra-đi-ô)',
      difficulty: 'easy',
      type: 'tf',
      question: 'Nhận định: Đài phát thanh truyền tín hiệu âm thanh qua không gian để máy thu thanh (ra-đi-ô) thu nhận và phát ra loa cho người nghe. ĐÚNG hay SAI?',
      correct: true,
      explanation: 'Đúng! Hệ thống phát thanh gồm đài phát truyền sóng và máy thu thanh thu sóng phát ra âm thanh.'
    },
    {
      id: 3614,
      semester: 1,
      lesson: 'Bài 4: Sử dụng máy thu thanh (Ra-đi-ô)',
      difficulty: 'easy',
      type: 'mcq',
      question: 'Trên máy thu thanh (ra-đi-ô), công tắc có ghi chữ "AM / FM" dùng để làm gì?',
      options: [
        'Tắt nguồn hoàn toàn',
        'Chọn băng tần sóng thu thanh phù hợp với kênh muốn nghe',
        'Chỉnh độ sáng màn hình',
        'Tăng tốc độ quạt gió'
      ],
      correct: 1,
      explanation: 'Các đài phát thanh phát trên hai băng tần quen thuộc là AM và FM.'
    },
    {
      id: 3615,
      semester: 1,
      lesson: 'Bài 4: Sử dụng máy thu thanh (Ra-đi-ô)',
      difficulty: 'medium',
      type: 'mcq',
      question: 'Sắp xếp 4 bước sử dụng máy thu thanh (ra-đi-ô) theo đúng trình tự:',
      options: [
        'Xoay Tuning -> Tắt nguồn -> Bật nguồn -> Vặn Volume',
        'Bật công tắc nguồn (ON) -> Vặn Volume chỉnh âm lượng vừa nghe -> Chọn AM/FM và xoay Tuning dò kênh -> Tắt nguồn khi nghe xong',
        'Kéo ăng-ten -> Tắt nguồn -> Bỏ đi',
        'Tắt nguồn trước khi dò kênh'
      ],
      correct: 1,
      explanation: 'Quy trình chuẩn: Bật nguồn -> Điều chỉnh âm lượng -> Chọn băng tần và dò kênh -> Tắt khi không nghe nữa.'
    },
    {
      id: 3616,
      semester: 1,
      lesson: 'Bài 4: Sử dụng máy thu thanh (Ra-đi-ô)',
      difficulty: 'hard',
      type: 'mcq',
      question: 'Ông nội muốn nghe bản tin VOV Giao thông phát trên tần số FM 91 MHz, nhưng hiện ra-đi-ô đang để ở băng tần AM và vạch kim chỉ ở số 580. Em giúp ông chỉnh thế nào?',
      options: [
        'Vặn Volume lên hết cỡ',
        'Gạt công tắc băng tần sang chế độ FM rồi xoay nhẹ nút Tuning đưa kim chỉ đúng vạch 91 MHz',
        'Bấm nút tắt nguồn',
        'Nhúng ra-đi-ô vào nước cho mát'
      ],
      correct: 1,
      explanation: 'Phải chọn đúng băng tần FM trước rồi mới xoay nút Tuning tới đúng tần số 91 MHz để bắt rõ đài.'
    },

    // Bài 5 (0E, 1M, 3H)
    {
      id: 3617,
      semester: 1,
      lesson: 'Bài 5: Sử dụng máy thu hình (Ti vi)',
      difficulty: 'medium',
      type: 'match',
      question: 'Nối nút trên điều khiển từ xa (Remote) của ti vi với chức năng đúng:',
      leftItems: ['Nút nguồn (màu đỏ)', 'Nút Vol+ / Vol-', 'Nút P+ / P- hoặc phím số'],
      rightItems: ['Tăng hoặc giảm âm lượng', 'Bật hoặc tắt ti vi', 'Chuyển đổi giữa các kênh truyền hình'],
      correct: { 0: 1, 1: 0, 2: 2 },
      explanation: 'Nút đỏ bật/tắt nguồn, Vol+/- chỉnh âm lượng và P+/-/phím số dùng chuyển kênh.'
    },
    {
      id: 3618,
      semester: 1,
      lesson: 'Bài 5: Sử dụng máy thu hình (Ti vi)',
      difficulty: 'hard',
      type: 'mcq',
      question: 'So sánh điểm giống và khác nhau cơ bản giữa Ra-đi-ô và Ti vi trong việc cung cấp thông tin cho người xem/nghe:',
      options: [
        'Cả hai đều chỉ phát ra chữ viết không có tiếng',
        'Giống nhau ở chỗ đều thu tín hiệu từ đài phát; khác nhau là Ra-đi-ô chỉ phát âm thanh, còn Ti vi phát đồng thời cả hình ảnh và âm thanh',
        'Ra-đi-ô phát được cả hình ảnh màu, còn Ti vi chỉ phát tiếng nói',
        'Ti vi không cần tín hiệu truyền hình'
      ],
      correct: 1,
      explanation: 'Máy thu thanh truyền thông tin âm thanh; máy thu hình truyền thông tin đa dạng gồm cả hình ảnh động và âm thanh.'
    },
    {
      id: 3619,
      semester: 1,
      lesson: 'Bài 5: Sử dụng máy thu hình (Ti vi)',
      difficulty: 'hard',
      type: 'mcq',
      question: 'Buổi tối, Hùng tắt hết đèn điện trong phòng khách để xem phim hoạt hình trên ti vi cho "giống rạp chiếu phim" và ngồi cách màn hình chỉ 80 cm. Vì sao thói quen này rất có hại?',
      options: [
        'Vì ánh sáng màn hình quá tương phản với bóng tối xung quanh và khoảng cách quá gần làm mắt điều tiết quá mức, nhanh mỏi và cận thị',
        'Vì ti vi không hoạt động được trong phòng tối',
        'Vì ngồi gần làm âm thanh nhỏ đi',
        'Vì bật đèn phòng sẽ làm hỏng điều khiển từ xa'
      ],
      correct: 0,
      explanation: 'Xem ti vi cần giữ khoảng cách tối thiểu từ 2 m trở lên (tùy cỡ màn hình) và bật đèn sáng dịu vừa phải trong phòng.'
    },
    {
      id: 3620,
      semester: 1,
      lesson: 'Bài 5: Sử dụng máy thu hình (Ti vi)',
      difficulty: 'hard',
      type: 'mcq',
      question: 'Em bấm nút bật nguồn trên điều khiển từ xa nhưng ti vi không sáng đèn, dù phích cắm ti vi vẫn cắm chặt vào ổ điện. Nguyên nhân đơn giản nào em có thể kiểm tra đầu tiên?',
      options: [
        'Tháo nắp sau ti vi ra xem mạch điện',
        'Kiểm tra xem pin trong điều khiển từ xa có bị hết hoặc lắp ngược cực không, hoặc thử bấm nút nguồn trên thân ti vi',
        'Đập điều khiển xuống sàn nhà',
        'Đổ nước lau màn hình ti vi'
      ],
      correct: 1,
      explanation: 'Hết pin hoặc lắp sai chiều pin trong điều khiển từ xa là nguyên nhân phổ biến nhất khiến bấm điều khiển không ăn.'
    },

    // Bài 6 (3E, 0M, 2H)
    {
      id: 3621,
      semester: 1,
      lesson: 'Bài 6: An toàn với môi trường công nghệ trong gia đình',
      difficulty: 'easy',
      type: 'mcq',
      question: 'Trong các tình huống sau, đồ vật nào trong nhà có thể gây nguy hiểm cắt đứt tay nếu em cầm nghịch không cẩn thận?',
      options: ['Gối bông mềm', 'Dao, kéo, mảnh thủy tinh vỡ', 'Cuốn vở ô li', 'Chiếc khăn mặt'],
      correct: 1,
      explanation: 'Dao, kéo và thủy tinh vỡ là vật sắc nhọn dễ gây thương tích, học sinh cần cẩn thận và tránh nghịch.'
    },
    {
      id: 3622,
      semester: 1,
      lesson: 'Bài 6: An toàn với môi trường công nghệ trong gia đình',
      difficulty: 'easy',
      type: 'tf',
      question: 'Nhận định: Không nên cắm quá nhiều thiết bị tiêu thụ điện lớn (như nồi cơm điện, ấm siêu tốc, bàn là) chung vào một ổ cắm điện mỏng vì dễ gây quá tải cháy nổ. ĐÚNG hay SAI?',
      correct: true,
      explanation: 'Đúng! Quá tải ổ cắm là nguyên nhân hàng đầu gây chập cháy điện trong gia đình.'
    },
    {
      id: 3623,
      semester: 1,
      lesson: 'Bài 6: An toàn với môi trường công nghệ trong gia đình',
      difficulty: 'easy',
      type: 'text',
      question: 'Khi phát hiện người bị điện giật trong gia đình và cần gọi xe cấp cứu y tế khẩn cấp sau khi đã ngắt cầu dao điện, em bấm số điện thoại ____ (nhập 3 chữ số).',
      correct: '115',
      explanation: '115 là số điện thoại gọi Cấp cứu y tế khẩn cấp trên toàn quốc; còn 114 là Cảnh sát phòng cháy chữa cháy.'
    },
    {
      id: 3624,
      semester: 1,
      lesson: 'Bài 6: An toàn với môi trường công nghệ trong gia đình',
      difficulty: 'hard',
      type: 'mcq',
      question: 'Bước vào bếp, Nam ngửi thấy mùi khí ga nồng nặc bốc ra từ bếp ga. Hành động nào sau đây CỰC KÌ NGUY HIỂM và TUYỆT ĐỐI CẤM làm?',
      options: [
        'Mở to các cửa sổ cho thoáng khí',
        'Bật công tắc đèn điện, bật bếp lửa hoặc dùng bật lửa để soi tìm chỗ rò ga',
        'Nhờ người lớn khóa van bình ga',
        'Nhanh chóng chạy ra ngoài nơi thoáng khí báo người lớn'
      ],
      correct: 1,
      explanation: 'Tia lửa điện từ công tắc đèn hay bật lửa có thể kích nổ đám khí ga tích tụ ngay lập tức.'
    },
    {
      id: 3625,
      semester: 1,
      lesson: 'Bài 6: An toàn với môi trường công nghệ trong gia đình',
      difficulty: 'hard',
      type: 'mcq',
      question: 'Vì sao khi xảy ra hỏa hoạn có nhiều khói trong phòng, người thoát nạn được hướng dẫn dùng khăn ẩm che mũi miệng và CÚI KHOM NGƯỜI sát mặt sàn để di chuyển?',
      options: [
        'Vì đi khom sẽ nhìn thấy đồ chơi rơi dưới đất',
        'Vì khói nóng và khí độc nhẹ hơn nên bay bốc lên cao, sát mặt sàn không khí trong hơn và khăn ẩm giúp lọc bớt khói độc',
        'Vì lửa chỉ cháy ở bên ngoài cửa sổ',
        'Để tiết kiệm sức chạy thật chậm'
      ],
      correct: 1,
      explanation: 'Khói độc bốc lên trên trần nhà, cúi thấp người và che mũi miệng bằng khăn ẩm giúp tránh ngạt khói khi thoát hiểm.'
    },

    // Bài 7 (0E, 0M, 3H)
    {
      id: 3626,
      semester: 2,
      lesson: 'Bài 7: Dụng cụ và vật liệu làm thủ công',
      difficulty: 'hard',
      type: 'mcq',
      question: 'Phân biệt chính xác đâu là VẬT LIỆU và đâu là DỤNG CỤ trong giờ học thủ công làm hộp đựng bút từ giấy bìa:',
      options: [
        'Vật liệu: kéo, thước kẻ; Dụng cụ: giấy bìa, băng dính',
        'Vật liệu: giấy bìa, hồ dán, dây ruy-băng (nằm lại trong sản phẩm); Dụng cụ: kéo, thước kẻ, bút chì, com-pa (dùng hỗ trợ xong cất giữ)',
        'Cả kéo và hồ dán đều là vật liệu tiêu hao hết',
        'Giấy bìa là dụng cụ còn thước kẻ là vật liệu'
      ],
      correct: 1,
      explanation: 'Vật liệu tạo nên cấu trúc sản phẩm (giấy, hồ dán, bìa); Dụng cụ là phương tiện hỗ trợ đo, vẽ, cắt và được giữ lại dùng nhiều lần.'
    },
    {
      id: 3627,
      semester: 2,
      lesson: 'Bài 7: Dụng cụ và vật liệu làm thủ công',
      difficulty: 'hard',
      type: 'mcq',
      question: 'Khi cắt đường cong của hình tròn trên tờ giấy màu bằng kéo thủ công, kĩ thuật cắt nào giúp đường cắt mịn và tròn đều nhất?',
      options: [
        'Mở rộng mũi kéo hết cỡ và bấm mạnh một nhát',
        'Tay cầm kéo nhấp nhẹ từng nhát đều kết hợp tay kia xoay nhẹ tờ giấy theo đường vẽ',
        'Cố bẻ cong lưỡi kéo',
        'Xé bằng tay rồi mới dùng kéo'
      ],
      correct: 1,
      explanation: 'Xoay nhẹ tờ giấy đều tay theo đường cong khi nhấp kéo giúp đường cắt tròn trơn, không bị góc cạnh.'
    },
    {
      id: 3628,
      semester: 2,
      lesson: 'Bài 7: Dụng cụ và vật liệu làm thủ công',
      difficulty: 'hard',
      type: 'tf',
      question: 'Nhận định: Khi không dùng đến com-pa nữa, nên cất gọn vào hộp có nắp đậy hoặc bọc mũi nhọn để tránh đâm vào tay khi thò tay vào hộp bút. ĐÚNG hay SAI?',
      correct: true,
      explanation: 'Đúng! Mũi kim nhọn của com-pa rất dễ gây thương tích nếu để lộn xộn trong cặp sách.'
    },

    // Bài 8 (1E, 0M, 3H)
    {
      id: 3629,
      semester: 2,
      lesson: 'Bài 8: Làm đồ dùng học tập (Làm thước kẻ)',
      difficulty: 'easy',
      type: 'text',
      question: 'Theo hướng dẫn sách Công nghệ 3, chiếc thước kẻ giấy bìa có chiều dài là ____ cm và chiều rộng là 4 cm.',
      correct: '17',
      acceptedAnswers: ['17 cm', '17cm'],
      explanation: 'Kích thước chuẩn của phôi bìa làm thước kẻ là 17 cm × 4 cm (trong đó chia vạch từ 0 đến 15 cm).'
    },
    {
      id: 3630,
      semester: 2,
      lesson: 'Bài 8: Làm đồ dùng học tập (Làm thước kẻ)',
      difficulty: 'hard',
      type: 'mcq',
      question: 'Vì sao khi làm chiếc thước kẻ đo được 15 cm (từ vạch 0 đến vạch 15), người ta lại cắt tấm bìa dài tới 17 cm thay vì cắt đúng 15 cm?',
      options: [
        'Vì cắt nhầm kích thước',
        'Để chừa khoảng trống 1 cm ở mỗi đầu thước giúp vạch 0 và vạch 15 không bị sát mép dễ mòn rách khi sử dụng',
        'Vì mỗi xăng-ti-mét bằng 2 cm',
        'Để gấp đôi tấm bìa lại'
      ],
      correct: 1,
      explanation: 'Chừa lề khoảng 1 cm ở hai đầu thước giúp bảo vệ vạch số 0 và 15 cm rõ nét, chính xác như thước thật.'
    },
    {
      id: 3631,
      semester: 2,
      lesson: 'Bài 8: Làm đồ dùng học tập (Làm thước kẻ)',
      difficulty: 'hard',
      type: 'mcq',
      question: 'Chiếc thước kẻ của bạn Bình chỉ dán 1 lớp bìa mỏng thay vì dán chập 2 tấm bìa, kết quả thước rất mềm, dễ cong khi kẻ đường thẳng. Giải pháp sửa lại tốt nhất là gì?',
      options: [
        'Bôi thêm một lớp hồ dán dày lên mặt trước cho cứng',
        'Cắt thêm 1 tấm bìa kích thước 17 × 4 cm, phết hồ dán mỏng đều vào mặt sau thước và ép phẳng hai lớp bìa với nhau',
        'Cắt ngắn thước còn 5 cm',
        'Vò nhàu tờ bìa cho dày lên'
      ],
      correct: 1,
      explanation: 'Dán ép 2 tấm bìa kích thước bằng nhau bằng lớp hồ mỏng đều tạo độ cứng vững và giữ mép thước thẳng.'
    },
    {
      id: 3632,
      semester: 2,
      lesson: 'Bài 8: Làm đồ dùng học tập (Làm thước kẻ)',
      difficulty: 'hard',
      type: 'mcq',
      question: 'Khi đặt chiếc thước kẻ giấy bìa vừa làm đè lên vạch của thước nhựa chuẩn, em thấy vạch số 10 trên thước giấy bị lệch sang 10,5 cm của thước nhựa. Lỗi này xảy ra ở bước nào?',
      options: [
        'Ở bước trang trí viền hoa văn',
        'Ở bước đo và kẻ các vạch chia 1 cm chưa đều hoặc đặt vạch 0 không khớp',
        'Ở bước phết hồ dán',
        'Ở bước cất kéo'
      ],
      correct: 1,
      explanation: 'Sai số tích lũy khi đo khoảng cách 1 cm khiến các vạch phía sau bị lệch dần so với thước chuẩn.'
    },

    // Bài 9 (0E, 2M, 2H)
    {
      id: 3633,
      semester: 2,
      lesson: 'Bài 9: Làm biển báo giao thông',
      difficulty: 'medium',
      type: 'mcq',
      question: 'Biển báo giao thông hình tam giác đều, viền đỏ, nền vàng (như cảnh báo đường trơn hoặc giao nhau với đường sắt) thuộc nhóm biển báo nào?',
      options: ['Biển báo cấm', 'Biển báo nguy hiểm', 'Biển chỉ dẫn', 'Biển quảng cáo'],
      correct: 1,
      explanation: 'Hình tam giác đều nền vàng viền đỏ là đặc trưng nhận dạng của nhóm Biển báo nguy hiểm.'
    },
    {
      id: 3634,
      semester: 2,
      lesson: 'Bài 9: Làm biển báo giao thông',
      difficulty: 'medium',
      type: 'mcq',
      question: 'Trong quy trình 4 bước làm mô hình biển báo giao thông, kích thước cột biển bằng giấy cuộn/que tròn thường cao bao nhiêu cm?',
      options: ['Cao 2 cm', 'Cao 15 cm', 'Cao 50 cm', 'Cao 100 cm'],
      correct: 1,
      explanation: 'Theo hướng dẫn thực hành Công nghệ 3, cột mô hình biển báo cao khoảng 15 cm.'
    },
    {
      id: 3635,
      semester: 2,
      lesson: 'Bài 9: Làm biển báo giao thông',
      difficulty: 'hard',
      type: 'mcq',
      question: 'Bạn Trang làm xong mô hình biển báo nhưng vừa đặt xuống bàn thì biển báo bị đổ nghiêng sang một bên. Cách khắc phục hiệu quả nhất là gì?',
      options: [
        'Cắt bỏ phần mặt biển đi',
        'Nặn lại phần chân đế đất nặn to rộng, đáy phẳng hơn và cắm cột biển thẳng đứng ở chính giữa chân đế',
        'Bôi thêm nước vào chân đế đất nặn',
        'Kéo dài cột biển lên thành 40 cm'
      ],
      correct: 1,
      explanation: 'Chân đế rộng, mặt dưới phẳng và cột cắm thẳng tâm giữ cho trọng tâm ổn định, biển báo đứng vững.'
    },
    {
      id: 3636,
      semester: 2,
      lesson: 'Bài 9: Làm biển báo giao thông',
      difficulty: 'hard',
      type: 'mcq',
      question: 'Nếu cần làm 1 biển báo hình tròn đường kính 8 cm và 1 biển báo chỉ dẫn hình chữ nhật 6 × 8 cm, em sử dụng lần lượt những dụng cụ đo vẽ nào cho chính xác?',
      options: [
        'Chỉ dùng kéo cắt ước lượng bằng mắt',
        'Dùng com-pa mở bán kính 4 cm cho biển tròn; dùng thước kẻ có chia vạch cm và bút chì cho biển chữ nhật',
        'Dùng hồ dán để vẽ vòng tròn',
        'Dùng tay gấp nếp ngẫu nhiên'
      ],
      correct: 1,
      explanation: 'Đường kính 8 cm tương ứng bán kính mở com-pa là 4 cm; hình chữ nhật cần thước kẻ chia vạch để đo thẳng vuông góc.'
    },

    // Bài 10 (1E, 2M, 1H)
    {
      id: 3637,
      semester: 2,
      lesson: 'Bài 10: Làm đồ chơi (Làm xe đồ chơi)',
      difficulty: 'easy',
      type: 'mcq',
      question: 'Theo hướng dẫn sách Công nghệ 3, thân chiếc xe đồ chơi làm bằng tấm pho-mếch có kích thước chuẩn là bao nhiêu?',
      options: ['5 cm × 3 cm', '15 cm × 10 cm', '50 cm × 30 cm', '100 cm × 50 cm'],
      correct: 1,
      explanation: 'Thân xe đồ chơi hình chữ nhật kích thước chuẩn là 15 cm × 10 cm, kèm 4 bánh xe đường kính 4 cm.'
    },
    {
      id: 3638,
      semester: 2,
      lesson: 'Bài 10: Làm đồ chơi (Làm xe đồ chơi)',
      difficulty: 'medium',
      type: 'tf',
      question: 'Nhận định: Khi làm xe đồ chơi, chiều dài que tre làm trục bánh xe (18 cm) cần dài hơn đoạn ống hút lồng trục (14 cm) và chiều rộng thân xe (10 cm) để lắp được 2 bánh xe ở hai đầu không cọ vào thân xe. ĐÚNG hay SAI?',
      correct: true,
      explanation: 'Đúng! Trục dài 18 cm vượt ra khỏi ống hút 14 cm và thân xe 10 cm giúp 2 bánh xe quay tự do không bị kẹt vào thân xe.'
    },
    {
      id: 3639,
      semester: 2,
      lesson: 'Bài 10: Làm đồ chơi (Làm xe đồ chơi)',
      difficulty: 'medium',
      type: 'mcq',
      question: 'Hành động nào sau đây VI PHẠM thông điệp "4Đ" khi chơi đồ chơi ở lứa tuổi học sinh?',
      options: [
        'Chơi ô tô đồ chơi cùng bạn tại sân chơi công viên vào cuối tuần',
        'Lôi xe đồ chơi ra giữa lòng đường xe máy đang đi lại để đua xe',
        'Cất gọn đồ chơi khi đến giờ học bài',
        'Chơi theo đúng hướng dẫn, không ném đồ chơi vào người khác'
      ],
      correct: 1,
      explanation: 'Chơi dưới lòng đường là vi phạm nguyên tắc "Đúng chỗ" gây mất an toàn giao thông nghiêm trọng.'
    },
    {
      id: 3640,
      semester: 2,
      lesson: 'Bài 10: Làm đồ chơi (Làm xe đồ chơi)',
      difficulty: 'hard',
      type: 'mcq',
      question: 'Để làm 1 xe đồ chơi, Lan dùng 1 tấm pho-mếch giá 5.000đ, 2 que tre giá 1.000đ/que và 2 ống hút giá 500đ/chiếc. Tổng chi phí vật liệu làm xe của Lan là bao nhiêu?',
      options: ['6.500 đồng', '8.000 đồng', '7.000 đồng', '9.000 đồng'],
      correct: 1,
      explanation: 'Tính từng khoản: Pho-mếch 5.000 + Que tre (2 × 1.000 = 2.000) + Ống hút (2 × 500 = 1.000) = 8.000 đồng.'
    }
  ]
};
