import type { Question, Subject } from '../types/curriculum';

export const questionsGrade4Extra: Record<Subject, Question[]> = {
  tinhoc: [
    // Bài 1 (0E, 1M, 3H)
    {
      id: 4301,
      semester: 1,
      lesson: 'Bài 1: Phần cứng và phần mềm',
      difficulty: 'medium',
      type: 'match',
      question: 'Phân loại các đối tượng sau thành nhóm Phần cứng hoặc Phần mềm:',
      leftItems: ['Hệ điều hành Windows', 'Màn hình và bàn phím', 'Phần mềm Scratch 3', 'Thân máy tính'],
      rightItems: ['Phần cứng (Hardware)', 'Phần mềm (Software)'],
      correct: { 0: 1, 1: 0, 2: 1, 3: 0 },
      explanation: 'Thiết bị vật lí sờ nắm được là phần cứng; chương trình chạy bên trong là phần mềm.'
    },
    {
      id: 4302,
      semester: 1,
      lesson: 'Bài 1: Phần cứng và phần mềm',
      difficulty: 'hard',
      type: 'mcq',
      question: 'Nếu một chiếc máy tính có đầy đủ màn hình, thân máy, bàn phím, chuột còn mới tinh nhưng trong ổ cứng CHƯA CÀI ĐẶT hệ điều hành và bất kì phần mềm nào, khi bật nguồn điều gì xảy ra?',
      options: [
        'Máy vẫn tự mở Word để em gõ văn bản bình thường',
        'Phần cứng không thể làm việc để soạn thảo hay giải trí nếu thiếu phần mềm điều khiển',
        'Chuột tự động vẽ tranh trên màn hình',
        'Loa tự phát bài hát'
      ],
      correct: 1,
      explanation: 'Phần cứng và phần mềm luôn gắn bó mật thiết: không có phần mềm điều khiển thì phần cứng không thực hiện được công việc.'
    },
    {
      id: 4303,
      semester: 1,
      lesson: 'Bài 1: Phần cứng và phần mềm',
      difficulty: 'hard',
      type: 'mcq',
      question: 'Thói quen tắt máy tính bằng cách rút thẳng phích cắm điện khi phần mềm đang chạy dễ gây ra thiệt hại nào sau đây?',
      options: [
        'Chỉ làm hỏng phần mềm chứ không bao giờ ảnh hưởng phần cứng',
        'Vừa có thể làm lỗi phần mềm, mất tệp đang soạn, vừa làm giảm tuổi thọ phần cứng như ổ đĩa và nguồn điện',
        'Giúp phần mềm tự cập nhật phiên bản mới',
        'Không có tác hại nào'
      ],
      correct: 1,
      explanation: 'Ngắt nguồn đột ngột có thể gây hại đồng thời cho cả phần cứng lẫn phần mềm trong máy tính.'
    },
    {
      id: 4304,
      semester: 1,
      lesson: 'Bài 1: Phần cứng và phần mềm',
      difficulty: 'hard',
      type: 'tf',
      question: 'Nhận định: Một tệp văn bản hay phần mềm trò chơi có thể chạy độc lập bên ngoài không cần bất kì thiết bị phần cứng nào chứa và xử lí nó. ĐÚNG hay SAI?',
      correct: false,
      explanation: 'Sai! Phần mềm bắt buộc phải được lưu trữ và thực thi trên phần cứng máy tính.'
    },

    // Bài 2 (1E, 0M, 3H)
    {
      id: 4305,
      semester: 1,
      lesson: 'Bài 2: Gõ bàn phím đúng cách',
      difficulty: 'easy',
      type: 'mcq',
      question: 'Khi gõ bàn phím bằng 10 ngón, hai ngón tay cái của em có nhiệm vụ nhấn phím nào?',
      options: ['Phím Enter', 'Phím dấu cách (Spacebar)', 'Phím Shift', 'Phím Backspace'],
      correct: 1,
      explanation: 'Hai ngón cái đặt nhẹ trên phím dài nhất là phím dấu cách (Spacebar).'
    },
    {
      id: 4306,
      semester: 1,
      lesson: 'Bài 2: Gõ bàn phím đúng cách',
      difficulty: 'hard',
      type: 'mcq',
      question: 'Để gõ dấu chấm hỏi (?) nằm ở phía trên phím gạch chéo (/) bên khu vực tay PHẢI bằng 10 ngón chuẩn xác, em phối hợp hai tay như thế nào?',
      options: [
        'Dùng ngón út tay phải nhấn cả phím Shift phải và phím ? cùng lúc',
        'Dùng ngón út tay TRÁI nhấn giữ phím Shift trái, đồng thời ngón út tay PHẢI nhấn phím /',
        'Bật Caps Lock lên để gõ dấu ?',
        'Nhấn phím Ctrl + phím /'
      ],
      correct: 1,
      explanation: 'Quy tắc gõ Shift: kí tự trên nằm bên tay phải thì dùng ngón út tay đối diện (tay trái) giữ phím Shift.'
    },
    {
      id: 4307,
      semester: 1,
      lesson: 'Bài 2: Gõ bàn phím đúng cách',
      difficulty: 'hard',
      type: 'mcq',
      question: 'Theo phân công 10 ngón cho hàng phím số từ 1 đến 0, bàn tay TRÁI phụ trách vùng số nào?',
      options: ['Từ phím 1 đến phím 5', 'Từ phím 6 đến phím 0', 'Chỉ phím 1 và phím 0', 'Cả 10 phím số'],
      correct: 0,
      explanation: 'Tay trái phụ trách nửa trái hàng phím số (1, 2, 3, 4, 5); tay phải phụ trách nửa phải (6, 7, 8, 9, 0).'
    },
    {
      id: 4308,
      semester: 1,
      lesson: 'Bài 2: Gõ bàn phím đúng cách',
      difficulty: 'hard',
      type: 'mcq',
      question: 'Vì sao người gõ bàn phím thành thạo bằng 10 ngón ít bị mỏi cổ và mỏi mắt hơn người thường xuyên mổ cò 2 ngón?',
      options: [
        'Vì bàn phím tự phát sáng',
        'Vì không cần cúi gập cổ nhìn liên tục xuống bàn phím rồi ngước lên nhìn màn hình nhiều lần',
        'Vì tốc độ mạng Internet nhanh hơn',
        'Vì màn hình tự phóng to chữ'
      ],
      correct: 1,
      explanation: 'Gõ 10 ngón không cần nhìn phím giúp giữ tư thế đầu cổ thẳng nhìn ngang màn hình, giảm mỏi mắt và cổ vai.'
    },

    // Bài 3 (1E, 0M, 3H)
    {
      id: 4309,
      semester: 1,
      lesson: 'Bài 3: Thông tin trên trang web',
      difficulty: 'easy',
      type: 'mcq',
      question: 'Khi di chuyển con trỏ chuột đến một siêu liên kết (Hyperlink) trên trang web, hình dạng con trỏ chuột thường biến đổi thành hình gì?',
      options: ['Hình đồng hồ cát', 'Hình bàn tay chỉ ngón trỏ', 'Hình chiếc kéo', 'Hình ngôi sao'],
      correct: 1,
      explanation: 'Con trỏ chuột chuyển sang hình bàn tay báo hiệu vị trí đó có thể nháy để mở trang liên kết.'
    },
    {
      id: 4310,
      semester: 1,
      lesson: 'Bài 3: Thông tin trên trang web',
      difficulty: 'hard',
      type: 'mcq',
      question: 'Trang web báo Nhi Đồng vừa có bài viết, vừa có tranh minh họa, bài hát và các đường dẫn chuyển sang chuyên mục khác. Vì sao trang web được gọi là "siêu văn bản"?',
      options: [
        'Vì chữ trên trang web luôn có cỡ rất khổng lồ',
        'Vì trang web tích hợp nhiều dạng thông tin (chữ, ảnh, âm thanh, video) và chứa các siêu liên kết kết nối tới trang khác',
        'Vì chỉ người lớn mới mở được',
        'Vì trang web không thể lưu vào máy tính'
      ],
      correct: 1,
      explanation: 'Siêu văn bản là văn bản đa phương tiện có gắn các siêu liên kết (Hyperlink) liên thông với nhau.'
    },
    {
      id: 4311,
      semester: 1,
      lesson: 'Bài 3: Thông tin trên trang web',
      difficulty: 'hard',
      type: 'mcq',
      question: 'Bạn Minh nháy vào một hình ảnh trên trang web học tiếng Anh thì tự động mở ra một bài nghe mới, còn nháy vào tấm ảnh khác thì không có gì xảy ra. Sự khác biệt là gì?',
      options: [
        'Chuột của Minh bị hỏng nút trái',
        'Hình ảnh đầu tiên có gắn siêu liên kết (Hyperlink), còn hình ảnh thứ hai chỉ là ảnh minh họa thông thường',
        'Tấm ảnh thứ hai bị mất màu',
        'Máy tính hết pin'
      ],
      correct: 1,
      explanation: 'Không phải mọi chữ hay ảnh trên trang web đều là siêu liên kết; chỉ phần tử được gắn liên kết mới đổi trỏ thành bàn tay và mở trang mới.'
    },
    {
      id: 4312,
      semester: 1,
      lesson: 'Bài 3: Thông tin trên trang web',
      difficulty: 'hard',
      type: 'mcq',
      question: 'Hậu quả nào KHÔNG phải do việc xem tin tức giả mạo, độc hại trên trang web không lành mạnh gây ra?',
      options: [
        'Bị tiêm nhiễm suy nghĩ sai lệch, bạo lực',
        'Có nguy cơ bị lừa đảo hoặc đánh cắp thông tin cá nhân',
        'Giúp học sinh đạt điểm cao môn Toán một cách tự nhiên',
        'Lãng phí thời gian học tập và ảnh hưởng sức khỏe tinh thần'
      ],
      correct: 2,
      explanation: 'Trang web độc hại gây suy nghĩ lệch lạc, nguy cơ bị lừa đảo và ảnh hưởng xấu đến việc học tập, sức khỏe.'
    },

    // Bài 4 (1E, 0M, 3H)
    {
      id: 4313,
      semester: 1,
      lesson: 'Bài 4: Tìm kiếm thông tin trên Internet',
      difficulty: 'easy',
      type: 'mcq',
      question: 'Công cụ nào sau đây là một máy tìm kiếm (Search Engine) phổ biến dùng để tìm kiếm thông tin trên Internet?',
      options: ['Microsoft Paint', 'Google (google.com) hoặc Bing (bing.com)', 'Windows Media Player', 'Unikey'],
      correct: 1,
      explanation: 'Google và Bing là các máy tìm kiếm quen thuộc trên trình duyệt web.'
    },
    {
      id: 4314,
      semester: 1,
      lesson: 'Bài 4: Tìm kiếm thông tin trên Internet',
      difficulty: 'hard',
      type: 'mcq',
      question: 'Em muốn tìm thông tin về cách chăm sóc hoa hồng trồng chậu. Từ khóa nào gõ vào ô tìm kiếm sẽ cho kết quả CHÍNH XÁC và ít kết quả rác nhất?',
      options: [
        'hoa',
        'cách chăm sóc hoa hồng trong chậu',
        'làm sao để trồng cây gì đó thật đẹp ở nhà mình',
        'cái chậu'
      ],
      correct: 1,
      explanation: 'Từ khóa ngắn gọn, đủ ý và sát trọng tâm ("cách chăm sóc hoa hồng trong chậu") giúp máy tìm kiếm trả về kết quả đúng nhất.'
    },
    {
      id: 4315,
      semester: 1,
      lesson: 'Bài 4: Tìm kiếm thông tin trên Internet',
      difficulty: 'hard',
      type: 'mcq',
      question: 'Khi nhập từ khóa tìm kiếm trên Google và nhận được hàng triệu kết quả, em nên chọn mở những liên kết như thế nào?',
      options: [
        'Bấm ngay vào bất kì dòng chữ quảng cáo nào màu sắc sặc sỡ',
        'Đọc kĩ tiêu đề, đoạn mô tả và địa chỉ trang web, ưu tiên các trang giáo dục, báo chí chính thống đáng tin cậy',
        'Chỉ mở trang cuối cùng ở trang số 100',
        'Bấm ngẫu nhiên nhắm mắt chọn đại một trang'
      ],
      correct: 1,
      explanation: 'Đọc tiêu đề, mô tả và tên miền uy tín giúp chọn đúng trang thông tin chính xác và an toàn.'
    },
    {
      id: 4316,
      semester: 1,
      lesson: 'Bài 4: Tìm kiếm thông tin trên Internet',
      difficulty: 'hard',
      type: 'tf',
      question: 'Nhận định: Nếu gõ từ khóa quá chung chung (ví dụ chỉ gõ chữ "máy"), máy tìm kiếm sẽ trả về quá nhiều kết quả lan man không đúng trọng tâm em cần tìm. ĐÚNG hay SAI?',
      correct: true,
      explanation: 'Đúng! Từ khóa càng cụ thể, máy tìm kiếm càng thu hẹp đúng phạm vi thông tin cần thiết.'
    },

    // Bài 5 (2E, 1M, 1H)
    {
      id: 4317,
      semester: 1,
      lesson: 'Bài 5: Thao tác với tệp và thư mục',
      difficulty: 'easy',
      type: 'mcq',
      question: 'Khi đổi tên một tệp hoặc thư mục đang được chọn trong cửa sổ This PC, em có thể nhấn phím chức năng nào trên bàn phím cho nhanh?',
      options: ['Phím F2', 'Phím F5', 'Phím Spacebar', 'Phím Esc'],
      correct: 0,
      explanation: 'Phím F2 (hoặc lệnh Rename) dùng để đổi tên nhanh tệp hoặc thư mục đang chọn.'
    },
    {
      id: 4318,
      semester: 1,
      lesson: 'Bài 5: Thao tác với tệp và thư mục',
      difficulty: 'easy',
      type: 'tf',
      question: 'Nhận định: Khi thực hiện sao chép (Copy -> Paste) một tệp sang thư mục khác, tệp gốc ở thư mục ban đầu vẫn được giữ nguyên. ĐÚNG hay SAI?',
      correct: true,
      explanation: 'Đúng! Sao chép tạo ra bản sao mới mà vẫn giữ lại tệp ở vị trí cũ.'
    },
    {
      id: 4319,
      semester: 1,
      lesson: 'Bài 5: Thao tác với tệp và thư mục',
      difficulty: 'medium',
      type: 'match',
      question: 'Nối tổ hợp phím tắt quản lí tệp với chức năng tương ứng:',
      leftItems: ['Ctrl + C', 'Ctrl + X', 'Ctrl + V'],
      rightItems: ['Cắt (di chuyển) tệp hoặc thư mục', 'Dán tệp hoặc thư mục vào vị trí mới', 'Sao chép tệp hoặc thư mục'],
      correct: { 0: 2, 1: 0, 2: 1 },
      explanation: 'Ctrl+C là Copy (sao chép), Ctrl+X là Cut (cắt để di chuyển), Ctrl+V là Paste (dán).'
    },
    {
      id: 4320,
      semester: 1,
      lesson: 'Bài 5: Thao tác với tệp và thư mục',
      difficulty: 'hard',
      type: 'mcq',
      question: 'Trong thư mục D:\\AnhDep có 20 bức ảnh. Em muốn chọn 4 bức ảnh KHÔNG NẰM LIỀN KỀ nhau (ảnh số 1, 5, 9, 14) để sao chép sang USB. Em giữ phím nào trong lúc nháy chuột chọn từng ảnh?',
      options: ['Giữ phím Ctrl', 'Giữ phím Shift', 'Giữ phím Enter', 'Giữ phím Backspace'],
      correct: 0,
      explanation: 'Giữ phím Ctrl để chọn nhiều tệp rời rạc; giữ phím Shift để chọn một dãy tệp liên tiếp.'
    },

    // Bài 6 (1E, 1M, 2H)
    {
      id: 4321,
      semester: 1,
      lesson: 'Bài 6: Sử dụng phần mềm khi được phép',
      difficulty: 'easy',
      type: 'mcq',
      question: 'Trong các phần mềm sau đây, phần mềm nào là PHẦN MỀM MIỄN PHÍ được phép sử dụng tự do mà không phải trả phí bản quyền?',
      options: [
        'Phần mềm gõ tiếng Việt Unikey và Scratch 3',
        'Phần mềm bẻ khóa trái phép tải từ trang web lạ',
        'Phần mềm tính phí nhưng bị sao chép lậu',
        'Tệp chương trình không rõ nguồn gốc'
      ],
      correct: 0,
      explanation: 'Unikey, Scratch 3, Kiran’s Typing Tutor hay Microsoft Edge là những phần mềm miễn phí hợp pháp.'
    },
    {
      id: 4322,
      semester: 1,
      lesson: 'Bài 6: Sử dụng phần mềm khi được phép',
      difficulty: 'medium',
      type: 'tf',
      question: 'Nhận định: Dùng phần mềm trả phí đã bị bẻ khóa (crack) trên mạng có nguy cơ cao làm máy tính bị nhiễm virus, mất cắp dữ liệu và vi phạm bản quyền. ĐÚNG hay SAI?',
      correct: true,
      explanation: 'Đúng! Phần mềm bẻ khóa thường bị chèn mã độc và vi phạm quyền sở hữu trí tuệ của tác giả.'
    },
    {
      id: 4323,
      semester: 1,
      lesson: 'Bài 6: Sử dụng phần mềm khi được phép',
      difficulty: 'hard',
      type: 'mcq',
      question: 'Máy tính ở nhà chưa mua bản quyền Microsoft Office nên chưa có PowerPoint, nhưng tuần sau An cần làm bài trình chiếu cho lớp. Giải pháp hợp pháp và an toàn nhất là gì?',
      options: [
        'Tải bản bẻ khóa miễn phí trôi nổi về tự cài',
        'Hỏi bố mẹ để mua bản quyền hợp pháp hoặc dùng các công cụ trình chiếu miễn phí hợp pháp (như LibreOffice Impress, Google Trang trình bày hoặc bản web được phép)',
        'Chép trộm tệp cài đặt lậu từ máy người khác',
        'Bỏ luôn không làm bài tập'
      ],
      correct: 1,
      explanation: 'Luôn dùng phần mềm có bản quyền hợp pháp hoặc lựa chọn phần mềm miễn phí thay thế uy tín.'
    },
    {
      id: 4324,
      semester: 1,
      lesson: 'Bài 6: Sử dụng phần mềm khi được phép',
      difficulty: 'hard',
      type: 'mcq',
      question: 'Việc mua và sử dụng phần mềm có bản quyền hợp pháp mang lại lợi ích trực tiếp nào cho cả người dùng lẫn tác giả tạo ra phần mềm?',
      options: [
        'Người dùng được cập nhật tính năng, hỗ trợ kĩ thuật an toàn; tác giả được tôn trọng công sức và có kinh phí phát triển phần mềm tốt hơn',
        'Chỉ làm tốn tiền vô ích',
        'Máy tính không bao giờ cần cắm điện',
        'Phần mềm tự chạy không cần chuột'
      ],
      correct: 0,
      explanation: 'Tôn trọng bản quyền giúp hệ sinh thái phần mềm an toàn, ổn định và phát triển bền vững.'
    },

    // Bài 7 (1E, 0M, 3H)
    {
      id: 4325,
      semester: 2,
      lesson: 'Bài 7: Tạo bài trình chiếu',
      difficulty: 'easy',
      type: 'mcq',
      question: 'Trên thanh tác vụ của Windows, để biết phần mềm Unikey đang bật chế độ gõ TIẾNG VIỆT có dấu, em quan sát thấy biểu tượng nào?',
      options: ['Chữ E màu xanh', 'Chữ V màu đỏ', 'Hình chiếc loa', 'Hình quả cầu'],
      correct: 1,
      explanation: 'Chữ V màu đỏ là đang gõ tiếng Việt; chữ E màu xanh là chế độ tiếng Anh.'
    },
    {
      id: 4326,
      semester: 2,
      lesson: 'Bài 7: Tạo bài trình chiếu',
      difficulty: 'hard',
      type: 'mcq',
      question: 'Khi mở Unikey gõ kiểu TELEX với bảng mã Unicode, để gõ chính xác từ "trường học", em gõ dãy phím nào sau đây?',
      options: [
        'truwowngf hocj',
        'truongw f hoc5',
        'truwowng2 hocj',
        'trươngf hoccj'
      ],
      correct: 0,
      explanation: 'Trong Telex: uw=ư, ow=ơ, f=dấu huyền ("truwowngf" = trường) và j=dấu nặng ("hocj" = học).'
    },
    {
      id: 4327,
      semester: 2,
      lesson: 'Bài 7: Tạo bài trình chiếu',
      difficulty: 'hard',
      type: 'mcq',
      question: 'Nếu lỡ gõ chữ "học" thành "hóc" trong khi đang dùng kiểu gõ TELEX, muốn XÓA DẤU SẮC nhanh mà không cần xóa cả từ, em gõ thêm phím nào?',
      options: ['Phím z rồi gõ j', 'Phím 0', 'Phím w', 'Phím dd'],
      correct: 0,
      explanation: 'Trong Telex, phím z xóa dấu thanh vừa gõ; trong VNI thì phím 0 xóa dấu.'
    },
    {
      id: 4328,
      semester: 2,
      lesson: 'Bài 7: Tạo bài trình chiếu',
      difficulty: 'hard',
      type: 'mcq',
      question: 'An gõ chữ trên PowerPoint bị ra các kí tự loằng ngoằng như "Cộng hòa" thành "C?ng hßa" dù đã bật chữ V màu đỏ. Em kiểm tra mục nào trong Unikey để sửa?',
      options: [
        'Đổi bảng mã từ TCVN3 hoặc VNI Windows sang đúng bảng mã chuẩn Unicode',
        'Tắt màn hình bật lại',
        'Chuyển từ chữ V sang chữ E',
        'Đổi bàn phím máy tính mới'
      ],
      correct: 0,
      explanation: 'Lỗi font chữ tiếng Việt phổ biến nhất là do chưa chọn đúng Bảng mã Unicode trong Unikey khi dùng các phông chữ chuẩn.'
    },

    // Bài 8 (1E, 0M, 3H)
    {
      id: 4329,
      semester: 2,
      lesson: 'Bài 8: Định dạng văn bản trên trang chiếu',
      difficulty: 'easy',
      type: 'mcq',
      question: 'Trong thẻ Home của PowerPoint, nút lệnh có chữ "U" gạch dưới nằm trong nhóm Font dùng để làm gì?',
      options: ['In đậm chữ', 'In nghiêng chữ', 'Gạch chân chữ', 'Đổi màu nền trang'],
      correct: 2,
      explanation: 'B = Bold (in đậm), I = Italic (in nghiêng), U = Underline (gạch chân).'
    },
    {
      id: 4330,
      semester: 2,
      lesson: 'Bài 8: Định dạng văn bản trên trang chiếu',
      difficulty: 'hard',
      type: 'mcq',
      question: 'Một bạn chọn nền trang chiếu màu XANH DƯƠNG ĐẬM rồi đặt màu chữ là XANH TÍM THAN cỡ chữ 14. Khi chiếu lên bảng lớp, các bạn ngồi bàn cuối không đọc được. Em khuyên bạn sửa thế nào?',
      options: [
        'Tăng độ tương phản: chọn màu chữ sáng (như trắng hoặc vàng nhạt) trên nền đậm và tăng cỡ chữ lớn rõ ràng hơn',
        'Đổi nền thành màu đen và chữ màu xám đậm',
        'Giảm cỡ chữ xuống còn 10',
        'Tắt đèn cả lớp đi'
      ],
      correct: 0,
      explanation: 'Trang chiếu cần độ tương phản màu chữ/nền cao và cỡ chữ đủ lớn (thường >= 24pt) để cả lớp dễ quan sát.'
    },
    {
      id: 4331,
      semester: 2,
      lesson: 'Bài 8: Định dạng văn bản trên trang chiếu',
      difficulty: 'hard',
      type: 'mcq',
      question: 'Trong nhóm lệnh Paragraph trên thẻ Home của PowerPoint, nút lệnh Bullets (các dấu chấm đầu dòng) có tác dụng gì giúp trang chiếu đẹp và dễ theo dõi hơn?',
      options: [
        'Làm chữ tự động bay nhảy khắp màn hình',
        'Tạo các dấu đầu dòng gọn gàng giúp tách rõ từng ý liệt kê ngắn gọn trên trang chiếu',
        'Chèn thêm 10 bức ảnh cùng lúc',
        'Lưu tệp thành dạng video'
      ],
      correct: 1,
      explanation: 'Danh sách đầu dòng (Bullets) giúp cấu trúc ý chính rõ ràng, khoa học khi thuyết trình.'
    },
    {
      id: 4332,
      semester: 2,
      lesson: 'Bài 8: Định dạng văn bản trên trang chiếu',
      difficulty: 'hard',
      type: 'tf',
      question: 'Nhận định: Nếu muốn định dạng cỡ chữ và màu sắc cho tiêu đề trang chiếu, nhưng em chỉ nháy chuột đặt ở một chỗ mà KHÔNG bôi đen (chọn) đoạn tiêu đề đó thì cả dòng tiêu đề tự động đổi cỡ ngay. ĐÚNG hay SAI?',
      correct: false,
      explanation: 'Sai! Cần kéo chọn (bôi đen) toàn bộ đoạn văn bản hoặc chọn khung chứa văn bản trước khi áp dụng định dạng Font.'
    },

    // Bài 9 (1E, 1M, 2H)
    {
      id: 4333,
      semester: 2,
      lesson: 'Bài 9: Hiệu ứng chuyển trang chiếu',
      difficulty: 'easy',
      type: 'mcq',
      question: 'Trong PowerPoint, muốn thiết lập hiệu ứng chuyển tiếp từ trang chiếu này sang trang chiếu khác, em mở thẻ lệnh nào trên dải lệnh?',
      options: ['Insert', 'Transitions', 'Design', 'View'],
      correct: 1,
      explanation: 'Thẻ Transitions chứa toàn bộ các hiệu ứng chuyển trang chiếu.'
    },
    {
      id: 4334,
      semester: 2,
      lesson: 'Bài 9: Hiệu ứng chuyển trang chiếu',
      difficulty: 'medium',
      type: 'mcq',
      question: 'Sau khi chọn hiệu ứng chuyển trang ở thẻ Transitions, nút lệnh Effect Options bên cạnh cho phép em làm gì?',
      options: [
        'Xóa trang chiếu',
        'Thay đổi hướng hoặc kiểu chuyển động chi tiết của hiệu ứng vừa chọn (ví dụ từ trái sang, từ trên xuống)',
        'Đổi tên tệp trình chiếu',
        'Tăng cỡ chữ tiêu đề'
      ],
      correct: 1,
      explanation: 'Effect Options tùy chỉnh hướng chạy hoặc biến thể của hiệu ứng chuyển trang đang chọn.'
    },
    {
      id: 4335,
      semester: 2,
      lesson: 'Bài 9: Hiệu ứng chuyển trang chiếu',
      difficulty: 'hard',
      type: 'mcq',
      question: 'Hoa tạo bài trình chiếu 5 trang và gắn 5 kiểu hiệu ứng chuyển trang hoàn toàn khác nhau, nhiều hiệu ứng xoay lật rất chậm (mỗi lần chuyển mất 5 giây). Điều gì sẽ xảy ra khi Hoa thuyết trình?',
      options: [
        'Bài thuyết trình càng thêm chuyên nghiệp',
        'Khán giả dễ bị rối mắt, mất tập trung vào nội dung chính và mất thời gian chờ trang chuyển xong',
        'PowerPoint không cho phép chạy F5',
        'Ảnh trên trang sẽ tự biến mất'
      ],
      correct: 1,
      explanation: 'Nên chọn hiệu ứng chuyển trang nhẹ nhàng, thống nhất và tốc độ vừa phải để tôn nội dung thuyết trình.'
    },
    {
      id: 4336,
      semester: 2,
      lesson: 'Bài 9: Hiệu ứng chuyển trang chiếu',
      difficulty: 'hard',
      type: 'mcq',
      question: 'Nếu muốn BỎ hiệu ứng chuyển trang đã lỡ gán cho trang chiếu số 2 (đưa về trạng thái chuyển trang bình thường không hiệu ứng), em chọn mục nào trong thẻ Transitions?',
      options: ['Chọn Push', 'Chọn None', 'Chọn Split', 'Chọn Wipe'],
      correct: 1,
      explanation: 'Chọn None trong nhóm Transition to This Slide sẽ xóa hiệu ứng chuyển trang của trang đang chọn.'
    },

    // Bài 10 (0E, 1M, 3H)
    {
      id: 4337,
      semester: 2,
      lesson: 'Bài 10: Phần mềm soạn thảo văn bản',
      difficulty: 'medium',
      type: 'match',
      question: 'Nối phím soạn thảo trên Word với đúng tác dụng của nó:',
      leftItems: ['Enter', 'Backspace', 'Delete'],
      rightItems: ['Xóa kí tự đứng bên PHẢI con trỏ', 'Xuống dòng bắt đầu đoạn văn bản mới', 'Xóa kí tự đứng bên TRÁI con trỏ'],
      correct: { 0: 1, 1: 2, 2: 0 },
      explanation: 'Enter xuống đoạn mới; Backspace xóa bên trái; Delete xóa bên phải con trỏ soạn thảo.'
    },
    {
      id: 4338,
      semester: 2,
      lesson: 'Bài 10: Phần mềm soạn thảo văn bản',
      difficulty: 'hard',
      type: 'mcq',
      question: 'Trên màn hình Word đang có chữ "Tin h|oc" (vạch đứng | là con trỏ soạn thảo nằm giữa chữ "h" và chữ "o"). Nếu em nhấn phím BACKSPACE 1 lần thì chữ trên màn hình trở thành gì?',
      options: ['Tin oc', 'Tin hc', 'Tin hoc', 'Ti hoc'],
      correct: 0,
      explanation: 'Backspace xóa kí tự ngay bên TRÁI con trỏ (chữ "h"), nên "Tin h|oc" trở thành "Tin |oc".'
    },
    {
      id: 4339,
      semester: 2,
      lesson: 'Bài 10: Phần mềm soạn thảo văn bản',
      difficulty: 'hard',
      type: 'mcq',
      question: 'Cũng với dòng chữ "Tin h|oc" (con trỏ | nằm giữa "h" và "o"), nếu em nhấn phím DELETE 1 lần thì kết quả trên màn hình là gì?',
      options: ['Tin oc', 'Tin hc', 'Tinhoc', 'Tin h'],
      correct: 1,
      explanation: 'Delete xóa kí tự ngay bên PHẢI con trỏ (chữ "o"), nên "Tin h|oc" trở thành "Tin h|c".'
    },
    {
      id: 4340,
      semester: 2,
      lesson: 'Bài 10: Phần mềm soạn thảo văn bản',
      difficulty: 'hard',
      type: 'mcq',
      question: 'Cách đặt dấu câu nào dưới đây ĐÚNG quy tắc chuẩn khi soạn thảo văn bản tiếng Việt trên máy tính?',
      options: [
        'Hôm nay , trời nắng đẹp .',
        'Hôm nay, trời nắng đẹp.',
        'Hôm nay,trời nắng đẹp.',
        'Hôm   nay,   trời nắng   đẹp.'
      ],
      correct: 1,
      explanation: 'Quy tắc chuẩn: dấu phẩy/chấm đặt sát chữ đứng trước rồi mới gõ 1 khoảng trắng; giữa hai từ chỉ dùng đúng 1 khoảng trắng.'
    },

    // Bài 11 (1E, 0M, 3H)
    {
      id: 4341,
      semester: 2,
      lesson: 'Bài 11: Chỉnh sửa văn bản',
      difficulty: 'easy',
      type: 'mcq',
      question: 'Để chèn một bức ảnh đã lưu trong máy tính vào văn bản Word, em chọn thẻ lệnh và nút nào?',
      options: ['Home -> Copy', 'Insert -> Pictures', 'File -> Open', 'View -> Zoom'],
      correct: 1,
      explanation: 'Chọn thẻ Insert -> Pictures để chèn tệp hình ảnh minh họa vào tài liệu Word.'
    },
    {
      id: 4342,
      semester: 2,
      lesson: 'Bài 11: Chỉnh sửa văn bản',
      difficulty: 'hard',
      type: 'mcq',
      question: 'Trong bài văn đã soạn trên Word, đoạn văn thứ 2 bị gõ nhầm xuống tận cuối trang. Em muốn CHUYỂN HẲN đoạn đó lên trên mà không để lại bản thừa ở cuối trang thì dùng cặp phím nào?',
      options: [
        'Chọn đoạn văn -> Ctrl + C -> đặt trỏ lên trên -> Ctrl + V',
        'Chọn đoạn văn -> Ctrl + X (Cut) -> đặt trỏ lên trên -> Ctrl + V (Paste)',
        'Chọn đoạn văn -> Delete -> tắt máy',
        'Nhấn Ctrl + S'
      ],
      correct: 1,
      explanation: 'Cut (Ctrl+X) kết hợp Paste (Ctrl+V) dùng để di chuyển văn bản sang vị trí mới và xóa ở chỗ cũ.'
    },
    {
      id: 4343,
      semester: 2,
      lesson: 'Bài 11: Chỉnh sửa văn bản',
      difficulty: 'hard',
      type: 'mcq',
      question: 'Em đang mở tệp "BaiThoMau.docx", muốn sửa lại nội dung rồi lưu thành một tệp MỚI có tên "BaiThoCuaEm.docx" mà vẫn giữ nguyên tệp gốc ban đầu. Em chọn lệnh nào?',
      options: [
        'File -> Save',
        'File -> Save As (rồi đặt tên mới BaiThoCuaEm)',
        'File -> Close',
        'Nhấn Ctrl + X'
      ],
      correct: 1,
      explanation: 'Save As cho phép lưu thành bản sao với tên hoặc vị trí mới mà không ghi đè lên tệp gốc.'
    },
    {
      id: 4344,
      semester: 2,
      lesson: 'Bài 11: Chỉnh sửa văn bản',
      difficulty: 'hard',
      type: 'mcq',
      question: 'Trong Word, nếu em lỡ tay xóa nhầm cả một đoạn văn vừa gõ xong, thao tác nhanh nhất để khôi phục ngay đoạn văn đó là gì?',
      options: [
        'Đóng Word và gõ lại từ đầu',
        'Nhấn nút Undo (mũi tên quay ngược lại góc trên trái) hoặc tổ hợp phím Ctrl + Z',
        'Nhấn phím Delete thêm lần nữa',
        'Nhấn F5'
      ],
      correct: 1,
      explanation: 'Lệnh Undo (Ctrl + Z) hoàn tác nhanh thao tác vừa thực hiện.'
    },

    // Bài 12A (1E, 0M, 3H)
    {
      id: 4345,
      semester: 2,
      lesson: 'Bài 12A: Thực hành đa phương tiện',
      difficulty: 'easy',
      type: 'mcq',
      question: 'Loại tệp nào sau đây thuộc nhóm tệp đa phương tiện phát được bằng Windows Media Player?',
      options: ['Tệp âm thanh (.mp3, .wav) và tệp video (.mp4, .avi)', 'Tệp trình chiếu (.pptx)', 'Tệp văn bản (.txt)', 'Thư mục rỗng'],
      correct: 0,
      explanation: 'Windows Media Player là phần mềm phát nhạc và video đa phương tiện.'
    },
    {
      id: 4346,
      semester: 2,
      lesson: 'Bài 12A: Thực hành đa phương tiện',
      difficulty: 'hard',
      type: 'mcq',
      question: 'Khi mở một video bài học bằng Windows Media Player, em muốn phóng to hình ảnh video ra toàn màn hình để nhìn cho rõ chi tiết thì bấm nút nào (hoặc tổ hợp phím nào)?',
      options: [
        'Nút Repeat (mũi tên vòng tròn)',
        'Nút Full screen (mở rộng toàn màn hình ở góc dưới phải trình phát)',
        'Nút Mute (tắt tiếng)',
        'Nút Stop (hình vuông)'
      ],
      correct: 1,
      explanation: 'Nút Full screen phóng to khung phát video hết màn hình (nhấn Esc để thu nhỏ lại).'
    },
    {
      id: 4347,
      semester: 2,
      lesson: 'Bài 12A: Thực hành đa phương tiện',
      difficulty: 'hard',
      type: 'mcq',
      question: 'Em mở tệp video nhưng thấy hình ảnh vẫn chạy bình thường trên thanh tiến trình mà KHÔNG NGHE THẤY TIẾNG. Những điều đầu tiên em cần kiểm tra là gì?',
      options: [
        'Xóa tệp video đi tải lại ngay',
        'Kiểm tra nút Mute/Volume trong Windows Media Player xem có đang tắt tiếng không và kiểm tra loa máy tính đã bật chưa',
        'Đổi tên tệp video thành .docx',
        'Phóng to màn hình'
      ],
      correct: 1,
      explanation: 'Kiểm tra nút tắt tiếng (Mute), mức âm lượng trên trình phát và loa ngoài là cách xử lí chuẩn khi video bị mất tiếng.'
    },
    {
      id: 4348,
      semester: 2,
      lesson: 'Bài 12A: Thực hành đa phương tiện',
      difficulty: 'hard',
      type: 'mcq',
      question: 'Để nghe lại một câu hát tiếng Anh ở phút thứ 01:20 trong bản nhạc MP3 dài 4 phút trên Windows Media Player mà không phải nghe lại từ 00:00, em dùng cách nào?',
      options: [
        'Nháy kéo chấm tròn trên thanh tiến trình (Timeline) lùi về đúng vị trí 01:20',
        'Tắt phần mềm mở lại từ đầu',
        'Bấm nút Mute rồi bật lại',
        'Bấm nút Full screen'
      ],
      correct: 0,
      explanation: 'Kéo hoặc nháy trực tiếp trên thanh tiến trình giúp tua nhanh tới bất kì mốc thời gian nào của bài hát/video.'
    },

    // Bài 12B (1E, 0M, 3H)
    {
      id: 4349,
      semester: 2,
      lesson: 'Bài 12B: Phần mềm luyện gõ bàn phím',
      difficulty: 'easy',
      type: 'mcq',
      question: 'Trong mục Kids Typing của phần mềm Kiran’s Typing Tutor, chủ đề nào giúp em luyện gõ tên các màu sắc bằng tiếng Anh?',
      options: ['Capitals', 'Colours', 'Words', 'NumericKeys'],
      correct: 1,
      explanation: 'Kids Typing có 3 mục: Capitals (chữ hoa), Words (từ đơn giản) và Colours (tên các màu sắc).'
    },
    {
      id: 4350,
      semester: 2,
      lesson: 'Bài 12B: Phần mềm luyện gõ bàn phím',
      difficulty: 'hard',
      type: 'mcq',
      question: 'Để gõ được dấu chấm than (!) nằm phía trên phím số 1 (khu vực tay trái) đúng kĩ thuật 10 ngón, em thao tác thế nào?',
      options: [
        'Dùng ngón út tay trái vừa giữ Shift vừa nhấn số 1',
        'Dùng ngón út tay PHẢI giữ phím Shift phải, đồng thời dùng ngón út tay TRÁI nhấn phím số 1',
        'Nhấn phím Caps Lock rồi nhấn số 1',
        'Nhấn phím Spacebar cùng lúc với số 1'
      ],
      correct: 1,
      explanation: 'Phím số 1 thuộc tay trái nên ngón út tay đối diện (tay phải) giữ phím Shift, không phụ thuộc Caps Lock.'
    },
    {
      id: 4351,
      semester: 2,
      lesson: 'Bài 12B: Phần mềm luyện gõ bàn phím',
      difficulty: 'hard',
      type: 'mcq',
      question: 'Trong Kiran’s Typing Tutor, nếu em muốn luyện gõ các kí tự nằm trên hàng phím số và kí hiệu đặc biệt, em chọn khóa học nào trong Typing Practice?',
      options: [
        'HomeKeys-Qwerty (từ bài 1)',
        'NumericKeys-Qwerty (từ bài học số 31 trở đi)',
        'UpperKeys-Qwerty',
        'LowerKeys-Qwerty'
      ],
      correct: 1,
      explanation: 'NumericKeys-Qwerty (từ bài 31) chuyên luyện hàng phím số và các kí hiệu đặc biệt.'
    },
    {
      id: 4352,
      semester: 2,
      lesson: 'Bài 12B: Phần mềm luyện gõ bàn phím',
      difficulty: 'hard',
      type: 'tf',
      question: 'Nhận định: Bật phím Caps Lock chỉ biến các chữ cái thành chữ IN HOA chứ KHÔNG tạo ra các kí hiệu phía trên phím số (như @, #, $, %). Để gõ được các kí hiệu đó bắt buộc phải giữ phím Shift. ĐÚNG hay SAI?',
      correct: true,
      explanation: 'Đúng! Caps Lock chỉ tác động lên chữ cái A–Z; còn muốn gõ kí tự trên của phím số phải dùng phím Shift.'
    },

    // Bài 13 (0E, 3M, 3H)
    {
      id: 4353,
      semester: 2,
      lesson: 'Bài 13: Chơi với máy tính (Làm quen với Scratch)',
      difficulty: 'medium',
      type: 'match',
      question: 'Nối biểu tượng nút điều khiển trong Scratch với chức năng đúng:',
      leftItems: ['Lá cờ xanh', 'Nút hình tròn màu đỏ', 'Biểu tượng Quả cầu'],
      rightItems: ['Đổi ngôn ngữ giao diện sang Tiếng Việt', 'Dừng chạy chương trình đang thực hiện', 'Bắt đầu chạy chương trình'],
      correct: { 0: 2, 1: 1, 2: 0 },
      explanation: 'Lá cờ xanh chạy chương trình, nút tròn đỏ dừng lại, biểu tượng quả cầu đổi ngôn ngữ giao diện.'
    },
    {
      id: 4354,
      semester: 2,
      lesson: 'Bài 13: Chơi với máy tính (Làm quen với Scratch)',
      difficulty: 'medium',
      type: 'mcq',
      question: 'Để mở một tệp dự án Scratch có sẵn đã lưu trên máy tính, em chọn menu nào trên thanh công cụ?',
      options: ['Tập tin -> Mở từ máy tính', 'Chỉnh sửa -> Bật chế độ nhanh', 'Trợ giúp -> Thoát', 'Âm thanh -> Thu âm'],
      correct: 0,
      explanation: 'Menu Tập tin -> Mở từ máy tính (File -> Load from your computer) dùng để mở dự án .sb3 có sẵn.'
    },
    {
      id: 4355,
      semester: 2,
      lesson: 'Bài 13: Chơi với máy tính (Làm quen với Scratch)',
      difficulty: 'medium',
      type: 'mcq',
      question: 'Trong giao diện Scratch, vùng nào là nơi nhân vật di chuyển và biểu diễn câu chuyện/trò chơi?',
      options: ['Sân khấu (Stage)', 'Bảng khối lệnh', 'Thanh menu Tập tin', 'Thùng rác'],
      correct: 0,
      explanation: 'Sân khấu (Stage) hiển thị nhân vật, phông nền và kết quả hoạt động của chương trình.'
    },
    {
      id: 4356,
      semester: 2,
      lesson: 'Bài 13: Chơi với máy tính (Làm quen với Scratch)',
      difficulty: 'hard',
      type: 'mcq',
      question: 'Em đang chạy thử một trò chơi trong Scratch làm nhân vật di chuyển liên tục trên Sân khấu. Khi muốn dừng ngay lập tức để chỉnh sửa lại khối lệnh, em bấm vào đâu?',
      options: [
        'Bấm vào nút hình tròn màu đỏ nằm cạnh lá cờ xanh',
        'Kéo rút dây cắm điện màn hình',
        'Xóa nhân vật khỏi khu vực nhân vật',
        'Đổi ngôn ngữ sang tiếng Anh'
      ],
      correct: 0,
      explanation: 'Nút tròn đỏ (Stop) dừng mọi đoạn lệnh đang chạy để em kiểm tra hoặc chỉnh sửa chương trình.'
    },
    {
      id: 4357,
      semester: 2,
      lesson: 'Bài 13: Chơi với máy tính (Làm quen với Scratch)',
      difficulty: 'hard',
      type: 'mcq',
      question: 'Một chương trình Scratch ghép sẵn khối "Khi bấm vào lá cờ xanh" nối với 3 lệnh nhưng khi bấm lá cờ xanh nhân vật chỉ đứng yên. Khả năng cao nhất nguyên nhân là gì?',
      options: [
        'Các khối lệnh đặt rời rạc chưa ghép khít với khối mũ "Khi bấm vào lá cờ xanh"',
        'Chú mèo Scratch bị mệt',
        'Chưa phóng to sân khấu',
        'Giao diện đang là Tiếng Việt'
      ],
      correct: 0,
      explanation: 'Các khối lệnh trong Scratch phải ghép khớp nối trực tiếp với khối sự kiện khởi đầu mới tự động chạy khi bấm cờ xanh.'
    },
    {
      id: 4358,
      semester: 2,
      lesson: 'Bài 13: Chơi với máy tính (Làm quen với Scratch)',
      difficulty: 'hard',
      type: 'tf',
      question: 'Nhận định: Khi bấm nút đóng (X) để thoát phần mềm Scratch lúc chưa kịp lưu bài, hộp thoại hỏi có muốn rời khỏi ("Leave" hay "Stay") xuất hiện giúp em tránh mất bài vừa làm. ĐÚNG hay SAI?',
      correct: true,
      explanation: 'Đúng! Chọn Stay để ở lại lưu bài trước, chỉ chọn Leave khi đã chắc chắn muốn thoát.'
    },

    // Bài 14 (2E, 0M, 2H)
    {
      id: 4359,
      semester: 2,
      lesson: 'Bài 14: Khám phá môi trường lập trình trực quan',
      difficulty: 'easy',
      type: 'mcq',
      question: 'Trong Scratch, nhóm lệnh "Chuyển động" (Motion) có màu đặc trưng là màu gì?',
      options: ['Màu vàng', 'Màu xanh dương', 'Màu tím', 'Màu đỏ'],
      correct: 1,
      explanation: 'Chuyển động có màu xanh dương; Hiển thị màu tím; Sự kiện màu vàng; Điều khiển màu cam.'
    },
    {
      id: 4360,
      semester: 2,
      lesson: 'Bài 14: Khám phá môi trường lập trình trực quan',
      difficulty: 'easy',
      type: 'mcq',
      question: 'Muốn xóa một khối lệnh đã kéo nhầm vào vùng lập trình Scratch, em thực hiện thao tác nào nhanh nhất?',
      options: [
        'Kéo khối lệnh đó thả ngược trở về vùng Bảng lệnh bên trái',
        'Tắt máy tính bật lại',
        'Bấm lá cờ xanh 5 lần',
        'Thêm phông nền mới'
      ],
      correct: 0,
      explanation: 'Kéo khối lệnh thả lại sang vùng danh sách lệnh là cách xóa khối lệnh nhanh nhất trong Scratch.'
    },
    {
      id: 4361,
      semester: 2,
      lesson: 'Bài 14: Khám phá môi trường lập trình trực quan',
      difficulty: 'hard',
      type: 'mcq',
      question: 'Khi dùng nhóm lệnh mở rộng Bút vẽ (Pen) để nhân vật vẽ một đường thẳng trên sân khấu, nhưng nhân vật chạy qua mà KHÔNG THẤY VẾT MỰC NÀO, em đã quên khối lệnh nào?',
      options: [
        'Khối "nhấc bút"',
        'Khối "đặt bút" (Pen down) trước khi di chuyển',
        'Khối "ẩn nhân vật"',
        'Khối "dừng tất cả"'
      ],
      correct: 1,
      explanation: 'Nhân vật chỉ vẽ lại đường đi khi đã thực hiện lệnh "đặt bút" trước bước di chuyển.'
    },
    {
      id: 4362,
      semester: 2,
      lesson: 'Bài 14: Khám phá môi trường lập trình trực quan',
      difficulty: 'hard',
      type: 'mcq',
      question: 'Nhân vật con cá bơi tới mép phải sân khấu rồi bật quay ngược lại nhưng bị... LỘN NGƯỢC BỤNG LÊN TRỜI. Để con cá quay đầu tự nhiên sang trái - phải, em thêm khối lệnh nào?',
      options: [
        'Đặt kiểu xoay "trái - phải" (left-right)',
        'Đặt kiểu xoay "xoay xung quanh"',
        'Xóa tất cả nét vẽ',
        'Ẩn nhân vật đi'
      ],
      correct: 0,
      explanation: 'Khối "đặt kiểu xoay trái - phải" giữ nhân vật luôn đứng thẳng khi đổi hướng trái/phải.'
    },

    // Bài 15 (1E, 0M, 3H)
    {
      id: 4363,
      semester: 2,
      lesson: 'Bài 15: Tạo chương trình máy tính để diễn tả ý tưởng',
      difficulty: 'easy',
      type: 'mcq',
      question: 'Trong Scratch, muốn thay đổi bức ảnh cảnh nền cho Sân khấu (ví dụ cảnh rừng cây, bầu trời đêm, sân bóng), em bấm vào nút nào?',
      options: ['Chọn một phông nền (Choose a Backdrop)', 'Chọn một âm thanh', 'Bật lưới Bút vẽ', 'Xóa nhân vật'],
      correct: 0,
      explanation: 'Nút Chọn một phông nền ở góc dưới bên phải giúp thay đổi bối cảnh Sân khấu.'
    },
    {
      id: 4364,
      semester: 2,
      lesson: 'Bài 15: Tạo chương trình máy tính để diễn tả ý tưởng',
      difficulty: 'hard',
      type: 'mcq',
      question: 'Em lập trình cuộc hội thoại giữa Mèo và Chó: Mèo nói "Chào bạn!" trong 2 giây, còn Chó cần trả lời "Chào Mèo nhé!" NGAY SAU KHI Mèo nói xong. Nhân vật Chó cần ghép thêm lệnh nào ở đầu?',
      options: [
        'Khối "đợi 2 giây" trước khi dùng khối "nói [Chào Mèo nhé!] trong 2 giây"',
        'Nói cùng lúc 0 giây đợi',
        'Xóa nhân vật Mèo',
        'Chạy lệnh "bật lại nếu chạm cạnh"'
      ],
      correct: 0,
      explanation: 'Lệnh "đợi 2 giây" giúp Chó chờ Mèo nói hết câu rồi mới đáp lại đúng nhịp hội thoại.'
    },
    {
      id: 4365,
      semester: 2,
      lesson: 'Bài 15: Tạo chương trình máy tính để diễn tả ý tưởng',
      difficulty: 'hard',
      type: 'mcq',
      question: 'Trong chương trình kể chuyện, nhân vật Chim bay đi chỗ khác và chạm mép sân khấu rồi biến mất một nửa thân ra ngoài. Em thêm khối lệnh nào để chim luôn ở trong sân khấu?',
      options: [
        'Bật lại nếu chạm cạnh',
        'Phát âm thanh đến hết',
        'Xóa tất cả',
        'Đợi 10 giây'
      ],
      correct: 0,
      explanation: 'Khối "bật lại nếu chạm cạnh" (nhóm Chuyển động) giúp nhân vật tự quay lại khi đụng mép sân khấu.'
    },
    {
      id: 4366,
      semester: 2,
      lesson: 'Bài 15: Tạo chương trình máy tính để diễn tả ý tưởng',
      difficulty: 'hard',
      type: 'mcq',
      question: 'Vì sao khi ghép âm thanh tiếng sủa cho nhân vật Chó ở cuối một hành động, người ta hay dùng khối "phát âm thanh ... đến hết" thay vì "bắt đầu âm thanh ..." rồi dừng ngay?',
      options: [
        'Vì "phát âm thanh ... đến hết" đảm bảo tiếng kêu phát trọn vẹn hết đoạn âm thanh rồi mới chuyển sang lệnh tiếp theo',
        'Vì "bắt đầu âm thanh" không có tiếng',
        'Vì khối "đến hết" làm tăng âm lượng loa',
        'Không có khác biệt gì'
      ],
      correct: 0,
      explanation: 'Khối "phát âm thanh ... đến hết" chờ âm thanh chạy xong hoàn chỉnh trước khi thực hiện bước sau.'
    },

    // Bài 16 (2E, 1M, 1H)
    {
      id: 4367,
      semester: 2,
      lesson: 'Bài 16: Chương trình của em',
      difficulty: 'easy',
      type: 'tf',
      question: 'Nhận định: Trong một chương trình Scratch có nhiều nhân vật, mỗi nhân vật sẽ có khu vực lập trình riêng để điều khiển hành động của chính nó. ĐÚNG hay SAI?',
      correct: true,
      explanation: 'Đúng! Khi bấm chọn từng nhân vật ở khu vực quản lí nhân vật, ta sẽ viết các đoạn lệnh tương ứng cho nhân vật đó.'
    },
    {
      id: 4368,
      semester: 2,
      lesson: 'Bài 16: Chương trình của em',
      difficulty: 'easy',
      type: 'mcq',
      question: 'Để điều khiển nhân vật đi lùi về phía sau trong Scratch, em nhập giá trị gì vào ô số bước của khối lệnh "di chuyển ... bước"?',
      options: ['Số 0', 'Một số âm (ví dụ -10)', 'Một chữ cái', 'Số 1000'],
      correct: 1,
      explanation: 'Số bước âm (như -10) làm nhân vật đi lùi theo hướng ngược lại với hướng đang quay.'
    },
    {
      id: 4369,
      semester: 2,
      lesson: 'Bài 16: Chương trình của em',
      difficulty: 'medium',
      type: 'mcq',
      question: 'So sánh sự khác nhau giữa khối lệnh "đi tới [vị trí ngẫu nhiên]" và khối lệnh "lướt trong 1 giây tới [vị trí ngẫu nhiên]":',
      options: [
        '"Đi tới" khiến nhân vật xuất hiện tức thì tại điểm mới, còn "lướt trong 1 giây" giúp nhìn rõ quá trình nhân vật di chuyển mượt mà tới điểm đó',
        'Cả hai đều làm nhân vật đứng im tại chỗ',
        '"Lướt" làm nhân vật biến mất khỏi sân khấu',
        '"Đi tới" chỉ dùng cho âm thanh'
      ],
      correct: 0,
      explanation: 'Khối "lướt trong ... giây" tạo hiệu ứng chuyển động mượt nhìn thấy đường đi của nhân vật.'
    },
    {
      id: 4370,
      semester: 2,
      lesson: 'Bài 16: Chương trình của em',
      difficulty: 'hard',
      type: 'mcq',
      question: 'Trong trò chơi đuổi bắt giữa Mèo và Chuột, muốn nhân vật Mèo luôn chạy về phía con Chuột đang di chuyển, em sử dụng cặp lệnh nào cho nhân vật Mèo?',
      options: [
        'Hướng về phía [Mouse1] rồi di chuyển 10 bước',
        'Đi tới [vị trí ngẫu nhiên] rồi ẩn đi',
        'Phát âm thanh meo rồi dừng lại',
        'Di chuyển -10 bước và nhấc bút'
      ],
      correct: 0,
      explanation: 'Khối "hướng về phía [tên nhân vật]" giúp Mèo xoay mặt đúng hướng của Chuột trước khi tiến bước đuổi theo.'
    }
  ],

  congnghe: [
    // Bài 1 (2E, 0M, 2H)
    {
      id: 4601,
      semester: 1,
      lesson: 'Bài 1: Lợi ích của hoa và cây cảnh đối với đời sống',
      difficulty: 'easy',
      type: 'mcq',
      question: 'Vào các dịp lễ như Ngày Nhà giáo Việt Nam 20-11, Ngày Quốc tế Phụ nữ 8-3, hoa tươi thường mang lại giá trị gì?',
      options: [
        'Thể hiện tình cảm biết ơn, chúc mừng và mang lại niềm vui tinh thần',
        'Làm chật lớp học',
        'Thay thế hoàn toàn sách vở',
        'Làm không khí nóng hơn'
      ],
      correct: 0,
      explanation: 'Hoa tươi là món quà ý nghĩa thể hiện tình cảm trân trọng, chúc mừng trong cuộc sống.'
    },
    {
      id: 4602,
      semester: 1,
      lesson: 'Bài 1: Lợi ích của hoa và cây cảnh đối với đời sống',
      difficulty: 'easy',
      type: 'tf',
      question: 'Nhận định: Trồng cây cảnh như lưỡi hổ, lan ý, kim tiền, nha đam trong nhà hoặc lớp học giúp giữ bụi, lọc bớt khí độc và tạo không gian xanh mát. ĐÚNG hay SAI?',
      correct: true,
      explanation: 'Đúng! Nhiều loại cây cảnh có khả năng lọc không khí và tạo cảm giác thư giãn dễ chịu.'
    },
    {
      id: 4603,
      semester: 1,
      lesson: 'Bài 1: Lợi ích của hoa và cây cảnh đối với đời sống',
      difficulty: 'hard',
      type: 'mcq',
      question: 'Bố muốn mua 6 chậu cây xanh rậm lá đặt kín xung quanh giường trong phòng ngủ nhỏ đóng kín cửa bật điều hòa ban đêm. Em khuyên bố thế nào cho đúng khoa học?',
      options: [
        'Ủng hộ ngay vì càng nhiều cây trong phòng ngủ ban đêm càng nhả nhiều ô-xi',
        'Không nên đặt nhiều cây xanh trong phòng ngủ đóng kín vì ban đêm cây hô hấp hút O₂ và thải CO₂, dễ gây ngột ngạt thiếu không khí',
        'Đặt thêm 10 chậu nữa cho kín phòng',
        'Tưới nước sôi cho cây vào ban đêm'
      ],
      correct: 1,
      explanation: 'Ban đêm không có ánh sáng mặt trời, cây ngừng quang hợp và chỉ hô hấp (hút O₂, thải CO₂) nên không đặt nhiều cây trong phòng ngủ kín.'
    },
    {
      id: 4604,
      semester: 1,
      lesson: 'Bài 1: Lợi ích của hoa và cây cảnh đối với đời sống',
      difficulty: 'hard',
      type: 'mcq',
      question: 'Ngoài tác dụng trang trí và làm sạch không khí, hoa và cây cảnh (như hoa hồng, hoa cúc, hoa nhài, cây sả) còn mang lại giá trị kinh tế gì?',
      options: [
        'Chỉ để ngắm một ngày rồi bỏ',
        'Làm nguyên liệu chế biến tinh dầu, nước hoa, trà thảo mộc và dược liệu mang lại thu nhập cho người trồng',
        'Dùng làm linh kiện máy tính',
        'Thay thế gạch xây nhà'
      ],
      correct: 1,
      explanation: 'Nhiều loài hoa và cây cảnh được chế biến thành tinh dầu, trà hoa, hương liệu và vị thuốc quý.'
    },

    // Bài 2 (0E, 1M, 3H)
    {
      id: 4605,
      semester: 1,
      lesson: 'Bài 2: Một số loại hoa và cây cảnh phổ biến',
      difficulty: 'medium',
      type: 'match',
      question: 'Nối tên loài hoa/cây cảnh với đặc điểm nhận biết nổi bật:',
      leftItems: ['Hoa hồng', 'Hoa sen', 'Cây xương rồng'],
      rightItems: ['Sống dưới nước ở ao đầm, lá to tròn, nở mùa hè', 'Thân mọng nước, lá biến thành gai chịu hạn tốt', 'Thân cành có gai, lá mép răng cưa, hoa thơm nhiều màu'],
      correct: { 0: 2, 1: 0, 2: 1 },
      explanation: 'Hoa hồng thân gai mép lá răng cưa; hoa sen sống dưới nước lá tròn; xương rồng mọng nước chịu khô hạn.'
    },
    {
      id: 4606,
      semester: 1,
      lesson: 'Bài 2: Một số loại hoa và cây cảnh phổ biến',
      difficulty: 'hard',
      type: 'mcq',
      question: 'Bàn học của Lan gần cửa sổ nắng nhiều và Lan hay quên tưới nước mỗi ngày. Loài cây cảnh nào sau đây thích nghi tốt nhất với điều kiện khô hạn này?',
      options: ['Cây hoa sen trồng chậu ngập nước', 'Cây xương rồng hoặc sen đá có thân lá mọng nước giữ nước tốt', 'Cây súng thủy sinh', 'Cây lúa nước'],
      correct: 1,
      explanation: 'Xương rồng có thân mọng nước và lá tiêu biến thành gai giảm thoát hơi nước nên chịu khô hạn rất tốt.'
    },
    {
      id: 4607,
      semester: 1,
      lesson: 'Bài 2: Một số loại hoa và cây cảnh phổ biến',
      difficulty: 'hard',
      type: 'mcq',
      question: 'So sánh đặc điểm nở hoa và phân bố truyền thống dịp Tết Nguyên đán giữa hoa đào và hoa mai ở nước ta:',
      options: [
        'Cả hai đều chỉ mọc dưới ao hồ',
        'Hoa đào cánh hồng/đỏ/trắng phổ biến ở miền Bắc chịu lạnh tốt; hoa mai 5 cánh vàng rực rỡ phổ biến ở miền Nam ưa khí hậu ấm áp',
        'Hoa mai màu đỏ nở mùa thu, hoa đào màu vàng nở mùa hè',
        'Hai loài hoa này có màu sắc giống hệt nhau'
      ],
      correct: 1,
      explanation: 'Hoa đào và hoa mai đều nở dịp Tết nhưng phù hợp khí hậu hai miền Bắc – Nam khác nhau.'
    },
    {
      id: 4608,
      semester: 1,
      lesson: 'Bài 2: Một số loại hoa và cây cảnh phổ biến',
      difficulty: 'hard',
      type: 'tf',
      question: 'Nhận định: Cây sống đời (cây lá bỏng) có đặc điểm đặc biệt là những cây con nhỏ có thể mọc ra ngay từ phần mép lá. ĐÚNG hay SAI?',
      correct: true,
      explanation: 'Đúng! Cây sống đời dễ trồng và có thể nhân giống sinh dưỡng từ mép lá.'
    },

    // Bài 3 (0E, 2M, 3H)
    {
      id: 4609,
      semester: 1,
      lesson: 'Bài 3: Vật liệu và dụng cụ trồng hoa, cây cảnh trong chậu',
      difficulty: 'medium',
      type: 'mcq',
      question: 'Giá thể trồng hoa, cây cảnh trong chậu thường gồm những vật liệu nào trộn lại để vừa giữ ẩm vừa thoáng khí?',
      options: [
        'Đá sỏi to hoàn toàn không có đất',
        'Đất thịt tơi xốp, xơ dừa, trấu hun, mùn cưa hoặc than bùn',
        'Cát mịn đổ bê tông và xi măng',
        'Vụn nhựa và mảnh thủy tinh'
      ],
      correct: 1,
      explanation: 'Giá thể là hỗn hợp hữu cơ tơi xốp giúp giữ ẩm, cung cấp dinh dưỡng và thoáng khí cho bộ rễ.'
    },
    {
      id: 4610,
      semester: 1,
      lesson: 'Bài 3: Vật liệu và dụng cụ trồng hoa, cây cảnh trong chậu',
      difficulty: 'medium',
      type: 'tf',
      question: 'Nhận định: Khi xúc đất, trộn giá thể hoặc nhổ cỏ gai quanh chậu hoa, đeo găng tay làm vườn giúp giữ vệ sinh tay và phòng tránh trầy xước, dị ứng. ĐÚNG hay SAI?',
      correct: true,
      explanation: 'Đúng! Găng tay bảo vệ da tay khỏi đất bẩn, vi khuẩn và gai nhọn từ cây/cành.'
    },
    {
      id: 4611,
      semester: 1,
      lesson: 'Bài 3: Vật liệu và dụng cụ trồng hoa, cây cảnh trong chậu',
      difficulty: 'hard',
      type: 'mcq',
      question: 'Hoa mua một chiếc chậu gốm trang trí rất đẹp nhưng đáy chậu lại KHÔNG CÓ LỖ thoát nước. Nếu cứ giữ nguyên trồng cây hoa hồng vào đó và tưới hằng ngày, điều gì sẽ xảy ra?',
      options: [
        'Cây ra nhiều hoa hơn bình thường',
        'Nước thừa tích tụ dưới đáy làm ngập úng, rễ cây thiếu không khí để thở nên bị thối rễ và cây chết',
        'Giá thể tự động khô ráo nhanh hơn',
        'Chậu tự mọc thêm rễ'
      ],
      correct: 1,
      explanation: 'Lỗ thoát nước ở đáy chậu là điều kiện bắt buộc để thoát nước dư thừa, chống thối rễ cho cây trồng chậu.'
    },
    {
      id: 4612,
      semester: 1,
      lesson: 'Bài 3: Vật liệu và dụng cụ trồng hoa, cây cảnh trong chậu',
      difficulty: 'hard',
      type: 'mcq',
      question: 'Vì sao khi tưới hạt giống mới gieo hoặc cây hoa nhỏ mỏng manh, ta nên dùng bình xịt PHUN SƯƠNG thay vì đổ ào một gáo nước lớn?',
      options: [
        'Vì tia nước mịn từ bình phun sương giữ ẩm đều nhẹ nhàng mà không làm trôi hạt hay gãy dập thân cây non',
        'Vì bình phun sương làm nước nóng lên',
        'Vì gáo nước không múc được nước sạch',
        'Để hạt giống trôi tuột xuống đáy chậu'
      ],
      correct: 0,
      explanation: 'Dòng nước mạnh xối trực tiếp làm xói trôi hạt giống, nén chặt giá thể và dập nát mầm non.'
    },
    {
      id: 4613,
      semester: 1,
      lesson: 'Bài 3: Vật liệu và dụng cụ trồng hoa, cây cảnh trong chậu',
      difficulty: 'hard',
      type: 'mcq',
      question: 'Khi tận dụng vỏ chai nhựa lớn tái chế làm chậu trồng hoa treo ban công, bước kĩ thuật nào KHÔNG THỂ QUÊN trước khi cho giá thể vào chai?',
      options: [
        'Đổ đầy nước ngọt vào chai',
        'Nhờ người lớn dùng vật nhọn hơ nóng đục vài lỗ thoát nước đều dưới đáy chai và rửa sạch chai',
        'Dán kín mọi kẽ hở bằng keo nến',
        'Bỏ nắp chai vào giữa giá thể'
      ],
      correct: 1,
      explanation: 'Mọi chậu tái chế đều cần rửa sạch và có lỗ thoát nước ở đáy mới trồng cây khỏe mạnh.'
    },

    // Bài 4 (2E, 1M, 1H)
    {
      id: 4614,
      semester: 1,
      lesson: 'Bài 4: Gieo hạt hoa, cây cảnh trong chậu',
      difficulty: 'easy',
      type: 'mcq',
      question: 'Sau khi gieo hạt giống hoa vào chậu xong, nên đặt chậu ở vị trí nào trong những ngày đầu chờ hạt nảy mầm?',
      options: ['Nơi râm mát, thoáng gió', 'Giữa sân bê tông nắng gắt 40°C', 'Trong ngăn đá tủ lạnh', 'Trong phòng tối kín mít không có gió'],
      correct: 0,
      explanation: 'Vị trí râm mát, thoáng gió giúp giữ độ ẩm ổn định cho hạt nhanh nảy mầm.'
    },
    {
      id: 4615,
      semester: 1,
      lesson: 'Bài 4: Gieo hạt hoa, cây cảnh trong chậu',
      difficulty: 'easy',
      type: 'tf',
      question: 'Nhận định: Trước khi gieo hạt hoa có lớp vỏ dày cứng, việc ngâm hạt trong nước ấm (2 sôi : 3 lạnh) từ 2 – 5 giờ giúp vỏ hạt mềm ra và hạt nảy mầm nhanh, đều hơn. ĐÚNG hay SAI?',
      correct: true,
      explanation: 'Đúng! Ngâm nước ấm kích thích phôi hạt hút nước và nảy mầm thuận lợi.'
    },
    {
      id: 4616,
      semester: 1,
      lesson: 'Bài 4: Gieo hạt hoa, cây cảnh trong chậu',
      difficulty: 'medium',
      type: 'mcq',
      question: 'Khi gieo hạt vào chậu đã có sẵn giá thể cách miệng chậu 2–5 cm, vì sao chỉ nên rải đều hạt rồi phủ một lớp giá thể MỎNG vừa kín hạt thay vì lấp thật dày 10 cm?',
      options: [
        'Để tiết kiệm thời gian',
        'Nếu lấp quá sâu và dày, mầm non yếu ớt khó vươn đội đất lên mặt chậu và dễ bị thiếu ô-xi',
        'Vì hạt không cần độ ẩm',
        'Để chim dễ nhìn thấy ăn hạt'
      ],
      correct: 1,
      explanation: 'Phủ lớp giá thể mỏng vừa đủ che kín hạt giữ ẩm mà không cản trở mầm non mọc lên.'
    },
    {
      id: 4617,
      semester: 1,
      lesson: 'Bài 4: Gieo hạt hoa, cây cảnh trong chậu',
      difficulty: 'hard',
      type: 'mcq',
      question: 'Nếu pha nước ngâm hạt hoa bằng 100% nước vừa đun sôi 100°C thay vì pha đúng tỉ lệ 2 phần sôi : 3 phần lạnh, kết quả gieo hạt sẽ ra sao?',
      options: [
        'Hạt nảy mầm trong 5 phút',
        'Nhiệt độ quá cao làm chết phôi sống bên trong hạt khiến hạt không thể nảy mầm',
        'Cây nở hoa ngay lập tức',
        'Hạt biến thành viên sỏi'
      ],
      correct: 1,
      explanation: 'Nước quá nóng làm hỏng phôi hạt; chỉ dùng nước ấm vừa phải tỉ lệ 2 sôi : 3 lạnh.'
    },

    // Bài 5 (3E, 0M, 2H)
    {
      id: 4618,
      semester: 1,
      lesson: 'Bài 5: Trồng hoa, cây cảnh trong chậu',
      difficulty: 'easy',
      type: 'mcq',
      question: 'Khi chọn cây con đem trồng vào chậu, em nên chọn cây giống có đặc điểm nào?',
      options: [
        'Cây khỏe mạnh, thân cứng cáp, lá xanh tươi, không sâu bệnh và còn nguyên rễ',
        'Cây bị gãy thân, rễ bị thối đen',
        'Cây có nhiều lá vàng úa và sâu ăn lá',
        'Cây héo rũ mất hết rễ'
      ],
      correct: 0,
      explanation: 'Cây giống khỏe mạnh không sâu bệnh giúp tỉ lệ sống cao và nhanh phát triển sau khi trồng.'
    },
    {
      id: 4619,
      semester: 1,
      lesson: 'Bài 5: Trồng hoa, cây cảnh trong chậu',
      difficulty: 'easy',
      type: 'mcq',
      question: 'Khi đặt cây hoa vào chậu để trồng, ta nên đặt thân cây ở vị trí nào và tư thế nào?',
      options: [
        'Đặt nằm ngang sát thành chậu',
        'Đặt thẳng đứng ở chính giữa chậu',
        'Chổng ngược ngọn xuống đáy chậu',
        'Đặt chéo ra hẳn bên ngoài miệng chậu'
      ],
      correct: 1,
      explanation: 'Đặt cây thẳng đứng ngay giữa chậu giúp rễ phát triển cân đối và chậu cây cân xứng đẹp mắt.'
    },
    {
      id: 4620,
      semester: 1,
      lesson: 'Bài 5: Trồng hoa, cây cảnh trong chậu',
      difficulty: 'easy',
      type: 'tf',
      question: 'Nhận định: Sau khi trồng cây cảnh vào chậu và tưới ẩm nhẹ quanh gốc, nên đặt chậu ở nơi râm mát vài ngày đầu để cây hồi sức rồi mới đưa ra nắng phù hợp. ĐÚNG hay SAI?',
      correct: true,
      explanation: 'Đúng! Cây mới trồng rễ còn yếu, để nơi râm mát vài ngày đầu giúp cây tránh mất nước và nhanh bén rễ.'
    },
    {
      id: 4621,
      semester: 1,
      lesson: 'Bài 5: Trồng hoa, cây cảnh trong chậu',
      difficulty: 'hard',
      type: 'mcq',
      question: 'Khi lấp giá thể kín gốc rễ xong, nếu ấn nén quá mạnh đến mức giá thể cứng đơ như gạch thì gây tác hại gì cho cây vừa trồng?',
      options: [
        'Cây lớn nhanh gấp đôi',
        'Giá thể bị bí chặt thiếu độ tơi xốp thoáng khí làm rễ non khó thở và khó phát triển lan rộng, thoát nước kém',
        'Chậu sẽ nhẹ đi một nửa',
        'Không có tác hại nào'
      ],
      correct: 1,
      explanation: 'Chỉ ấn NHẸ vừa đủ cố định gốc cây đứng vững, vẫn phải giữ độ tơi xốp cho rễ hô hấp.'
    },
    {
      id: 4622,
      semester: 1,
      lesson: 'Bài 5: Trồng hoa, cây cảnh trong chậu',
      difficulty: 'hard',
      type: 'mcq',
      question: 'Sắp xếp đúng trình tự 5 bước trồng hoa, cây cảnh vào chậu theo sách Công nghệ 4:',
      options: [
        'Tưới nước -> Đặt sỏi che lỗ -> Đặt cây -> Cho giá thể',
        'Chuẩn bị cây, chậu, giá thể -> Che lỗ thoát nước bằng lưới/sỏi -> Cho giá thể vào nửa chậu -> Đặt cây giữa chậu, thêm giá thể lấp gốc ấn nhẹ -> Tưới nước nhẹ quanh gốc',
        'Đổ đầy giá thể tràn miệng -> Mới nhổ cây cắm lên trên cùng',
        'Đặt cây vào chậu rỗng -> Tưới nước -> Không cần giá thể'
      ],
      correct: 1,
      explanation: 'Quy trình 5 bước chuẩn giúp cây đứng vững, rễ bám đều vào giá thể tơi xốp và thoát nước tốt.'
    },

    // Bài 6 (2E, 0M, 2H)
    {
      id: 4623,
      semester: 1,
      lesson: 'Bài 6: Chăm sóc hoa, cây cảnh trong chậu',
      difficulty: 'easy',
      type: 'mcq',
      question: 'Thời điểm nào trong ngày thích hợp nhất để tưới nước cho hoa và cây cảnh trồng trong chậu?',
      options: ['12 giờ trưa nắng gắt', 'Sáng sớm hoặc chiều mát', 'Đúng lúc trời đang mưa bão to', 'Chỉ tưới mỗi tháng 1 lần'],
      correct: 1,
      explanation: 'Tưới vào sáng sớm hoặc chiều mát giúp cây hấp thụ nước tốt và tránh bị sốc nhiệt hay cháy lá.'
    },
    {
      id: 4624,
      semester: 1,
      lesson: 'Bài 6: Chăm sóc hoa, cây cảnh trong chậu',
      difficulty: 'easy',
      type: 'tf',
      question: 'Nhận định: Việc cắt tỉa bớt lá vàng héo, hoa tàn và lau sạch bụi trên các lá cây to giúp cây tập trung dinh dưỡng nuôi chồi khỏe và quang hợp tốt hơn. ĐÚNG hay SAI?',
      correct: true,
      explanation: 'Đúng! Tỉa bỏ bộ phận héo úa vừa phòng sâu bệnh vừa làm chậu cây đẹp và thông thoáng.'
    },
    {
      id: 4625,
      semester: 1,
      lesson: 'Bài 6: Chăm sóc hoa, cây cảnh trong chậu',
      difficulty: 'hard',
      type: 'mcq',
      question: 'Khi bón phân dạng hạt cho chậu cây hoa nhỏ, vì sao không nên rắc tập trung sát trực tiếp vào sát gốc thân cây và cần tưới nhẹ lại sau đó?',
      options: [
        'Vì nồng độ phân quá cao áp sát gốc có thể gây "xót rễ" làm cháy thối rễ; rắc quanh mép tán và tưới nhẹ giúp phân tan đều ngấm xuống đất an toàn',
        'Vì rắc sát gốc phân sẽ bay mất',
        'Vì thân cây sợ màu của hạt phân',
        'Không cần tưới nước cả tuần sau khi bón'
      ],
      correct: 0,
      explanation: 'Bón phân đúng kĩ thuật (rắc cách gốc, liều lượng vừa đủ và tưới ẩm nhẹ) giúp cây hấp thụ an toàn không bị cháy rễ.'
    },
    {
      id: 4626,
      semester: 1,
      lesson: 'Bài 6: Chăm sóc hoa, cây cảnh trong chậu',
      difficulty: 'hard',
      type: 'mcq',
      question: 'Chậu cây cảnh nhà Tuấn lá bỗng rũ mềm, sờ vào đáy chậu thấy nước ngập lênh láng bốc mùi hôi vì đĩa lót chậu đọng đầy nước suốt nhiều ngày. Tuấn nên làm gì?',
      options: [
        'Tưới thêm thật nhiều nước nữa cho cây tươi lại',
        'Đổ hết nước đọng trong đĩa lót, kiểm tra thông lỗ thoát nước ở đáy chậu và tạm ngưng tưới đến khi giá thể se ráo',
        'Đem chậu vào tủ lạnh',
        'Bón thật nhiều phân hóa học'
      ],
      correct: 1,
      explanation: 'Cây bị ngập úng cần thoát hết nước ứ đọng ngay, thông thoáng rễ và điều chỉnh lượng nước tưới vừa đủ.'
    },

    // Bài 7 (0E, 2M, 2H)
    {
      id: 4627,
      semester: 2,
      lesson: 'Bài 7: Bộ lắp ghép mô hình kĩ thuật',
      difficulty: 'medium',
      type: 'match',
      question: 'Phân loại các chi tiết trong Bộ lắp ghép mô hình kĩ thuật lớp 4 vào đúng nhóm:',
      leftItems: ['Tấm lớn, tấm chữ L', 'Thanh thẳng nhiều lỗ, thanh chữ U', 'Bánh xe, ròng rọc (bánh đai)', 'Vít, đai ốc, vòng hãm'],
      rightItems: ['Nhóm chi tiết chuyển động', 'Nhóm chi tiết kết nối', 'Nhóm chi tiết hình tấm', 'Nhóm chi tiết hình thanh'],
      correct: { 0: 2, 1: 3, 2: 0, 3: 1 },
      explanation: 'Bộ lắp ghép lớp 4 gồm 4 nhóm: Hình tấm (10), Hình thanh (12), Chuyển động (4) và Kết nối (9).'
    },
    {
      id: 4628,
      semester: 2,
      lesson: 'Bài 7: Bộ lắp ghép mô hình kĩ thuật',
      difficulty: 'medium',
      type: 'mcq',
      question: 'Trình tự 4 bước chung để lắp ghép một mô hình kĩ thuật hoàn chỉnh là gì?',
      options: [
        'Lắp bừa không cần mẫu -> Tháo ra -> Chọn chi tiết',
        'Tìm hiểu sản phẩm mẫu -> Chọn đúng chi tiết và dụng cụ -> Lắp ghép từng bộ phận rồi ghép hoàn chỉnh -> Kiểm tra hoạt động và tháo xếp gọn',
        'Cất hết chi tiết vào hộp trước khi tìm hiểu mẫu',
        'Chỉ dùng tua-vít không cần vít'
      ],
      correct: 1,
      explanation: 'Quy trình 4 bước: Tìm hiểu mẫu -> Chọn chi tiết dụng cụ -> Lắp ghép bộ phận và lắp hoàn chỉnh -> Kiểm tra & bảo quản.'
    },
    {
      id: 4629,
      semester: 2,
      lesson: 'Bài 7: Bộ lắp ghép mô hình kĩ thuật',
      difficulty: 'hard',
      type: 'mcq',
      question: 'Khi vặn chặt một con vít và đai ốc (ê-cu) để nối hai thanh thẳng lại với nhau, nếu em chỉ dùng tua-vít vặn vít mà KHÔNG dùng cờ-lê giữ đai ốc phía dưới thì chuyện gì thường xảy ra?',
      options: [
        'Mối ghép chặt hơn gấp đôi',
        'Đai ốc xoay tròn theo con vít làm mối ghép không siết chặt lại được',
        'Con vít tự gãy làm đôi',
        'Thanh thẳng đổi màu'
      ],
      correct: 1,
      explanation: 'Phải dùng cờ-lê giữ chặt đai ốc cố định một bên, tay kia dùng tua-vít xoay vít theo chiều kim đồng hồ để siết chặt.'
    },
    {
      id: 4630,
      semester: 2,
      lesson: 'Bài 7: Bộ lắp ghép mô hình kĩ thuật',
      difficulty: 'hard',
      type: 'mcq',
      question: 'Khi tháo rời mô hình đã lắp để cất vào hộp, vì sao phải xếp từng loại vít, đai ốc, vòng hãm vào đúng ngăn quy định chứ không đổ chung lẫn lộn?',
      options: [
        'Để tránh rơi mất các chi tiết nhỏ và giúp lần học sau tìm nhanh, đếm đủ số lượng chính xác',
        'Vì nhựa và sắt tự dính vào nhau nếu để chung',
        'Để làm hộp nặng hơn',
        'Vì cờ-lê không vừa ngăn lớn'
      ],
      correct: 0,
      explanation: 'Phân loại gọn gàng giúp bảo quản đủ 35 loại chi tiết, không thất lạc và tiết kiệm thời gian cho buổi thực hành sau.'
    },

    // Bài 8 (2E, 0M, 2H)
    {
      id: 4631,
      semester: 2,
      lesson: 'Bài 8: Lắp ghép mô hình bập bênh',
      difficulty: 'easy',
      type: 'mcq',
      question: 'Mô hình cái bập bênh gồm 3 bộ phận chính nào?',
      options: [
        'Chân đế (giá đỡ), Trục quay và Thanh đòn kèm ghế ngồi',
        'Cánh quạt, dây điện và pin',
        'Đầu, thân và 4 bánh xe',
        'Chậu nhựa, giá thể và sỏi'
      ],
      correct: 0,
      explanation: 'Mô hình bập bênh có 3 phần: Chân đế vững chắc, Trục quay ở giữa và Thanh đòn có ghế ngồi hai đầu.'
    },
    {
      id: 4632,
      semester: 2,
      lesson: 'Bài 8: Lắp ghép mô hình bập bênh',
      difficulty: 'easy',
      type: 'tf',
      question: 'Nhận định: Khi đặt lên mặt bàn và ấn nhẹ vào một đầu ghế ngồi, mô hình bập bênh đạt yêu cầu phải nâng lên hạ xuống nhẹ nhàng và đứng vững chắc trên chân đế. ĐÚNG hay SAI?',
      correct: true,
      explanation: 'Đúng! Thanh đòn phải chuyển động bập bênh linh hoạt mà không tuột trục hay đổ chân đế.'
    },
    {
      id: 4633,
      semester: 2,
      lesson: 'Bài 8: Lắp ghép mô hình bập bênh',
      difficulty: 'hard',
      type: 'mcq',
      question: 'Trong trục quay của mô hình bập bênh, ngoài trục thẳng ngắn, người ta lắp 4 vòng hãm (2 vòng ở ngoài giá đỡ và 2 vòng giữ thanh đòn ở giữa) nhằm mục đích gì?',
      options: [
        'Để trục quay không thể xoay được',
        'Để định vị thanh đòn luôn nằm cân đối chính giữa hai giá đỡ và không bị trượt tuột ra khỏi trục khi bập bênh',
        'Để trang trí cho đẹp là chính',
        'Để thay thế chiếc cờ-lê'
      ],
      correct: 1,
      explanation: 'Các vòng hãm giữ chặt thanh đòn và trục đúng vị trí trung tâm, vừa giữ cân bằng vừa không làm kẹt trục.'
    },
    {
      id: 4634,
      semester: 2,
      lesson: 'Bài 8: Lắp ghép mô hình bập bênh',
      difficulty: 'hard',
      type: 'mcq',
      question: 'Nam lắp xong mô hình bập bênh nhưng khi ấn một đầu ghế xuống thì thanh đòn... ĐỨNG CỨNG ĐƠ không bập bênh được. Nguyên nhân và cách sửa đúng nhất là gì?',
      options: [
        'Do các vòng hãm hoặc vít ở khớp trục quay bị ép quá sát chặt vào giá đỡ; cần nới nhẹ ra một chút cho trục xoay trơn',
        'Do thanh đòn quá nhẹ, cần buộc thêm cục đá',
        'Do chân đế đặt trên bàn phẳng',
        'Cần bôi hồ dán vào trục quay'
      ],
      correct: 0,
      explanation: 'Khớp trục quay cần khe hở hợp lí, nếu ép vòng hãm quá khít sẽ tạo ma sát làm kẹt thanh đòn.'
    },

    // Bài 9 (2E, 1M, 1H)
    {
      id: 4635,
      semester: 2,
      lesson: 'Bài 9: Lắp ghép mô hình rô-bốt',
      difficulty: 'easy',
      type: 'mcq',
      question: 'Mô hình rô-bốt lắp ghép trong sách Công nghệ 4 gồm 3 bộ phận chính nào?',
      options: [
        'Đầu rô-bốt, Thân rô-bốt (gắn hai tay) và Chân rô-bốt (gắn 4 bánh xe)',
        'Chân đế, Trục quay và Ghế ngồi',
        'Cánh, Thân và Mỏ nhọn',
        'Nắp đèn, Dây đeo và Núm vặn'
      ],
      correct: 0,
      explanation: 'Ba bộ phận của rô-bốt gồm Đầu, Thân và Chân (lắp bánh xe để di chuyển).'
    },
    {
      id: 4636,
      semester: 2,
      lesson: 'Bài 9: Lắp ghép mô hình rô-bốt',
      difficulty: 'easy',
      type: 'tf',
      question: 'Nhận định: Trước khi lắp ghép thành con rô-bốt hoàn chỉnh, ta nên lắp hoàn thiện riêng từng bộ phận Đầu, Thân, Chân rồi mới ghép nối chúng lại với nhau. ĐÚNG hay SAI?',
      correct: true,
      explanation: 'Đúng! Lắp từng bộ phận riêng biệt giúp dễ thao tác tua-vít/cờ-lê và tránh nhầm chi tiết.'
    },
    {
      id: 4637,
      semester: 2,
      lesson: 'Bài 9: Lắp ghép mô hình rô-bốt',
      difficulty: 'medium',
      type: 'mcq',
      question: 'Chân mô hình rô-bốt lắp ghép thường gắn thêm 4 chi tiết nào ở phía dưới để rô-bốt có thể đẩy chạy lăn trên mặt bàn?',
      options: ['4 thanh chữ L', '4 bánh xe và trục bánh xe', '4 tấm nhỏ vuông', '4 sợi dây đai'],
      correct: 1,
      explanation: 'Lắp 4 bánh xe ở chân giúp mô hình rô-bốt di chuyển linh hoạt.'
    },
    {
      id: 4638,
      semester: 2,
      lesson: 'Bài 9: Lắp ghép mô hình rô-bốt',
      difficulty: 'hard',
      type: 'mcq',
      question: 'Khi đặt mô hình rô-bốt vừa lắp xong lên mặt bàn đẩy nhẹ thì một bánh xe phía sau KHÔNG CHẠM BÀN và các bánh còn lại bị kẹt không lăn được. Em kiểm tra sửa lại thế nào?',
      options: [
        'Siết chặt thêm 4 bánh xe cho cứng đơ',
        'Kiểm tra căn chỉnh lại vị trí lỗ lắp trục hai chân rô-bốt cho ngang bằng nhau và nới vừa ốc vít khớp bánh xe để bánh lăn trơn',
        'Tháo bỏ hết cả 4 bánh xe',
        'Bẻ cong đầu rô-bốt xuống'
      ],
      correct: 1,
      explanation: 'Hai chân phải lắp cân đối cùng độ cao lỗ và khớp bánh xe không được siết kẹt mới giúp xe lăn êm cả 4 bánh.'
    },

    // Bài 10 (1E, 0M, 3H)
    {
      id: 4639,
      semester: 2,
      lesson: 'Bài 10: Đồ chơi dân gian',
      difficulty: 'easy',
      type: 'mcq',
      question: 'Trong các đồ chơi dưới đây, món nào KHÔNG phải là đồ chơi dân gian truyền thống Việt Nam?',
      options: ['Tò he', 'Đèn ông sao', 'Ô tô điều khiển bằng điện thoại thông minh', 'Chuồn chuồn tre'],
      correct: 2,
      explanation: 'Tò he, đèn ông sao, chuồn chuồn tre là đồ chơi dân gian truyền thống; ô tô điều khiển qua điện thoại là đồ chơi công nghệ hiện đại.'
    },
    {
      id: 4640,
      semester: 2,
      lesson: 'Bài 10: Đồ chơi dân gian',
      difficulty: 'hard',
      type: 'mcq',
      question: 'Vì sao đồ chơi dân gian như tò he, đèn ông sao, chuồn chuồn tre thường được đánh giá là thân thiện với môi trường hơn đồ chơi nhựa dùng pin?',
      options: [
        'Vì chúng có màu đen hết',
        'Vì được làm từ nguyên liệu tự nhiên dễ phân hủy (tre, giấy, bột gạo, gỗ...) và không thải pin độc hại ra môi trường',
        'Vì chúng nặng hơn rất nhiều',
        'Vì chúng có giá đắt gấp 10 lần'
      ],
      correct: 1,
      explanation: 'Nguyên liệu tự nhiên dễ tái chế hoặc phân hủy sinh học, ít gây ô nhiễm rác thải nhựa và pin.'
    },
    {
      id: 4641,
      semester: 2,
      lesson: 'Bài 10: Đồ chơi dân gian',
      difficulty: 'hard',
      type: 'mcq',
      question: 'Khi tham gia trò chơi dân gian như đánh cù (con quay), ném còn hoặc đi cà kheo cùng bạn ở sân trường, quy tắc an toàn nào cần đặt lên hàng đầu?',
      options: [
        'Chơi ngay giữa hành lang lớp học đông người qua lại',
        'Chọn khoảng sân rộng thoáng, giữ khoảng cách an toàn tránh văng quay hay que vào bạn xung quanh',
        'Ném mạnh con quay vào tường kính lớp học',
        'Tranh giành đồ chơi với bạn'
      ],
      correct: 1,
      explanation: 'Chơi ở sân rộng thoáng và giữ khoảng cách giúp phát huy tinh thần vui khỏe của trò chơi dân gian mà vẫn an toàn.'
    },
    {
      id: 4642,
      semester: 2,
      lesson: 'Bài 10: Đồ chơi dân gian',
      difficulty: 'hard',
      type: 'tf',
      question: 'Nhận định: Các nghệ nhân làm tò he làng Xuân La thường pha màu sắc cho bột gạo từ các nguyên liệu thực vật tự nhiên như gấc, lá dứa, củ nghệ, hoa dành dành. ĐÚNG hay SAI?',
      correct: true,
      explanation: 'Đúng! Màu thực vật tự nhiên tạo nên vẻ đẹp truyền thống và an toàn cho trẻ em.'
    },

    // Bài 11 (1E, 1M, 2H)
    {
      id: 4643,
      semester: 2,
      lesson: 'Bài 11: Làm đèn lồng',
      difficulty: 'easy',
      type: 'tf',
      question: 'Nhận định: Khi cắt các nan thân đèn lồng giấy, phải chừa lại một khoảng lề ở mép trên để KHÔNG cắt đứt rời từng nan giấy ra khỏi nhau. ĐÚNG hay SAI?',
      correct: true,
      explanation: 'Đúng! Chừa khoảng lề hai đầu giúp giữ liền các nan khi mở tờ giấy cuộn thành dáng đèn lồng.'
    },
    {
      id: 4644,
      semester: 2,
      lesson: 'Bài 11: Làm đèn lồng',
      difficulty: 'medium',
      type: 'mcq',
      question: 'Trên tờ giấy bìa làm đèn lồng kích thước 22 × 15 cm đã gấp đôi theo chiều dọc, khoảng cách giữa các đường kẻ cắt nan song song chuẩn là bao nhiêu?',
      options: ['0,2 cm', '1 cm', '5 cm', '10 cm'],
      correct: 1,
      explanation: 'Kẻ các nan đều nhau cách 1 cm giúp thân đèn phồng tròn mềm mại và cân đối.'
    },
    {
      id: 4645,
      semester: 2,
      lesson: 'Bài 11: Làm đèn lồng',
      difficulty: 'hard',
      type: 'mcq',
      question: 'Nếu học sinh làm đèn lồng bằng tờ giấy A4 MỎNG thay vì giấy bìa cứng vừa phải, đèn khi treo dễ bị xẹp xuống. Còn nếu lỡ cắt đứt rời hết một vài nan ở giữa thì khắc phục thế nào?',
      options: [
        'Cắt một mẩu giấy nhỏ mặt trong dán nối lại chỗ nan bị đứt rời rồi kiểm tra độ phồng đều của nan',
        'Vứt bỏ toàn bộ không sửa được nữa',
        'Nhúng ướt toàn bộ đèn lồng',
        'Cắt đứt luôn tất cả các nan còn lại'
      ],
      correct: 0,
      explanation: 'Dán nối khéo léo phía mặt trong bằng mẩu giấy nhỏ hoặc băng dính trong giúp giữ liên kết nan bền đẹp.'
    },
    {
      id: 4646,
      semester: 2,
      lesson: 'Bài 11: Làm đèn lồng',
      difficulty: 'hard',
      type: 'mcq',
      question: 'Khi làm đèn lồng giấy tặng bạn nhân dịp Tết Trung thu, vì sao tuyệt đối KHÔNG đặt nến đang cháy thật vào bên trong chiếc đèn lồng giấy tự làm?',
      options: [
        'Vì nến không phát ra ánh sáng',
        'Vì giấy rất dễ bén lửa gây cháy bỏng nguy hiểm; nên dùng đèn LED chạy pin nhỏ nếu muốn thắp sáng',
        'Vì nến làm đèn lồng nặng 10 kg',
        'Vì đèn lồng giấy chỉ treo ban ngày'
      ],
      correct: 1,
      explanation: 'Giấy bìa rất dễ bắt lửa; sử dụng đèn LED pin an toàn tuyệt đối khi vui chơi Trung thu.'
    },

    // Bài 12 (1E, 0M, 3H)
    {
      id: 4647,
      semester: 2,
      lesson: 'Bài 12: Làm chuồn chuồn thăng bằng',
      difficulty: 'easy',
      type: 'mcq',
      question: 'Trên mô hình chuồn chuồn giấy thăng bằng, hai viên đất nặn nhỏ được gắn vào vị trí nào?',
      options: [
        'Trên hai đầu mút cánh (phía dưới mặt cánh)',
        'Ở tận chóp đuôi chuồn chuồn',
        'Trên đỉnh đầu chuồn chuồn',
        'Ở giữa thân'
      ],
      correct: 0,
      explanation: 'Gắn đất nặn ở mặt dưới hai đầu mút cánh hướng ra phía trước giúp kéo trọng tâm về đúng điểm tựa đầu mỏ.'
    },
    {
      id: 4648,
      semester: 2,
      lesson: 'Bài 12: Làm chuồn chuồn thăng bằng',
      difficulty: 'hard',
      type: 'mcq',
      question: 'Khi đặt chú chuồn chuồn giấy vừa làm lên đầu ngón tay, chú bị NGHIÊNG HẲN sang bên cánh PHẢI rồi rơi xuống. Nguyên nhân và cách chỉnh sửa hợp lí nhất là gì?',
      options: [
        'Cắt bỏ luôn cánh phải',
        'Khối lượng bên cánh phải đang nặng hơn (hoặc đầu cánh phải vươn xa hơn); cân chỉnh lại hai viên đất nặn cho đều nhau hoặc dịch nhẹ đất nặn cánh trái/phải đến khi thăng bằng',
        'Gắn thêm đất nặn thật nặng vào đuôi',
        'Dán keo chặt chuồn chuồn lên ngón tay'
      ],
      correct: 1,
      explanation: 'Hai bên cánh phải đối xứng và hai viên đất nặn có khối lượng cân bằng mới giữ chuồn chuồn thăng bằng ngang.'
    },
    {
      id: 4649,
      semester: 2,
      lesson: 'Bài 12: Làm chuồn chuồn thăng bằng',
      difficulty: 'hard',
      type: 'mcq',
      question: 'Nếu cắt đôi cánh của chuồn chuồn giấy ngửa hẳn VỀ PHÍA ĐUÔI thay vì uốn hướng về phía trước đầu mỏ, liệu chú chuồn chuồn có đậu thăng bằng được trên đầu mỏ không?',
      options: [
        'Có, đậu vững hơn nữa',
        'Không, vì trọng tâm bị kéo lùi ra sau điểm tựa ở đầu mỏ khiến chuồn chuồn ngửa ra sau và rơi ngay',
        'Chuồn chuồn sẽ tự bay lên trần nhà',
        'Không ảnh hưởng gì'
      ],
      correct: 1,
      explanation: 'Nguyên lí cân bằng đòi hỏi trọng tâm rơi đúng dưới/ngay tại điểm tựa đầu mỏ, nên hai cánh phải hướng ra phía trước.'
    },
    {
      id: 4650,
      semester: 2,
      lesson: 'Bài 12: Làm chuồn chuồn thăng bằng',
      difficulty: 'hard',
      type: 'mcq',
      question: 'Nếu đặt một chú chuồn chuồn bằng giấy bìa quá mỏng lên đầu bút chì nhưng thấy thân chuồn chuồn cứ bị gập cong xuống ở phần đuôi, em làm thế nào cho thân cứng thẳng?',
      options: [
        'Gắn thêm nẹp giấy bìa cứng hoặc dán ép 2 lớp bìa cho phần thân chuồn chuồn',
        'Nhúng nước cho mềm thêm',
        'Cắt cụt hết phần đuôi',
        'Gắn 10 viên đất nặn lên lưng'
      ],
      correct: 0,
      explanation: 'Gia cố phần thân bằng bìa dày hoặc dán 2 lớp giúp thân thẳng đẹp không bị cong oằn.'
    }
  ]
};
