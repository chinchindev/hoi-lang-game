const QUESTIONS = [
  {
    type: 'emoji',
    category: 'Đuổi Hình Bắt Chữ',
    prompt: '🌙 + 🍯',
    hint: 'Chuyến đi ngọt ngào sau đám cưới',
    options: ['Trăng mật', 'Bánh trung thu', 'Đêm ngọt ngào', 'Mật ong rừng'],
    answer: 0,
    explanation: 'Trăng + Mật = Trăng mật!'
  },
  {
    type: 'emoji',
    category: 'Đuổi Hình Bắt Chữ',
    prompt: '🏔️ + 🔥',
    hint: 'Hiện tượng thiên nhiên phun trào dung nham',
    options: ['Cháy rừng', 'Núi lửa', 'Đỉnh nóng', 'Đá nung'],
    answer: 1,
    explanation: 'Núi + Lửa = Núi lửa!'
  },
  {
    type: 'emoji',
    category: 'Đuổi Hình Bắt Chữ',
    prompt: '🐘 + 🌲',
    hint: 'Loài động vật lớn sống ở Tây Nguyên',
    options: ['Gỗ quý', 'Rừng rậm', 'Voi rừng', 'Cây cổ thụ'],
    answer: 2,
    explanation: 'Voi + Rừng = Voi rừng!'
  },
  {
    type: 'emoji',
    category: 'Đuổi Hình Bắt Chữ',
    prompt: '☔ + 🌈',
    hint: 'Thành ngữ chỉ thời tiết lúc nắng lúc mưa hoặc sau cơn mưa trời lại sáng',
    options: ['Mưa rào', 'Cầu vồng', 'Mưa nắng', 'Nắng sau mưa'],
    answer: 3,
    explanation: 'Mưa xong xuất hiện cầu vồng → Nắng sau mưa!'
  },
  {
    type: 'emoji',
    category: 'Đuổi Hình Bắt Chữ',
    prompt: '🐎 + 🛣️',
    hint: 'Thành ngữ: "... mới biết ngựa hay"',
    options: ['Đường dài', 'Chạy nhanh', 'Ngựa đua', 'Đường xa'],
    answer: 0,
    explanation: 'Đường dài mới biết ngựa hay!'
  },
  {
    type: 'emoji',
    category: 'Đuổi Hình Bắt Chữ',
    prompt: '🐟 + 💧',
    hint: 'Thành ngữ chỉ sự hợp nhau, gặp môi trường thuận lợi',
    options: ['Nước ngọt', 'Cá gặp nước', 'Bơi lội', 'Sông sâu'],
    answer: 1,
    explanation: 'Như cá gặp nước!'
  },
  {
    type: 'emoji',
    category: 'Đuổi Hình Bắt Chữ',
    prompt: '🐔 + 🥚',
    hint: 'Câu nói vui chỉ sự quay vòng mãi không biết cái nào có trước',
    options: ['Ấp trứng', 'Trứng vịt lộn', 'Con gà và quả trứng', 'Cơm gà'],
    answer: 2,
    explanation: 'Con gà có trước hay quả trứng có trước!'
  },
  {
    type: 'emoji',
    category: 'Đuổi Hình Bắt Chữ',
    prompt: '🐝 + 🍯',
    hint: 'Thành ngữ: "Nói ngọt như..." hoặc loài côn trùng chăm chỉ',
    options: ['Hoa thơm', 'Mật ngọt', 'Bướm hoa', 'Ong mật'],
    answer: 3,
    explanation: 'Ong + Mật = Ong mật!'
  },
  {
    type: 'emoji',
    category: 'Đuổi Hình Bắt Chữ',
    prompt: '🌊 + ⛵',
    hint: 'Lời chúc hay dùng dịp năm mới, khai trương',
    options: ['Thuận buồm xuôi gió', 'Vượt biển lớn', 'Sóng thần', 'Đánh cá'],
    answer: 0,
    explanation: 'Thuận buồm xuôi gió!'
  },
  {
    type: 'emoji',
    category: 'Đuổi Hình Bắt Chữ',
    prompt: '🌳 + 🍎 + 💰',
    hint: 'Cây cổ tích trong truyện "Ăn khế trả vàng"',
    options: ['Cây táo vàng', 'Ăn khế trả vàng', 'Vườn trái cây', 'Cây tiền'],
    answer: 1,
    explanation: 'Truyện cổ tích Ăn khế trả vàng!'
  },
  {
    type: 'emoji',
    category: 'Đuổi Hình Bắt Chữ',
    prompt: '🐸 + 🕳️',
    hint: 'Thành ngữ chê người hiểu biết hạn hẹp nhưng hay tự cao',
    options: ['Ếch nhảy cao', 'Hang sâu', 'Ếch ngồi đáy giếng', 'Bắt ếch'],
    answer: 2,
    explanation: 'Ếch ngồi đáy giếng!'
  },
  {
    type: 'emoji',
    category: 'Đuổi Hình Bắt Chữ',
    prompt: '🦁 + ⛰️',
    hint: 'Loài hoa / động vật biển hay tên gọi vui...',
    options: ['Chúa sơn lâm', 'Sư tử Hà Đông', 'Núi cao', 'Sư tử đá'],
    answer: 0,
    explanation: 'Sư tử trên núi rừng = Chúa sơn lâm!'
  },
  {
    type: 'riddle',
    category: 'Đố Vui Dân Gian',
    prompt: 'Cây gì không có lá, không có hoa, chỉ có mỗi cái đầu tròn mà thắp sáng cả nhà?',
    hint: 'Đồ vật quen thuộc trong nhà',
    options: ['Cây nến (đèn cầy)', 'Cây tre', 'Cây cột điện', 'Cây diêm'],
    answer: 0,
    explanation: 'Cây nến (hoặc cây đèn)!'
  },
  {
    type: 'riddle',
    category: 'Đố Vui Dân Gian',
    prompt: 'Con gì ăn no, bụng to mắt híp, mồm kêu ụt ịt, nằm thở phì phò?',
    hint: 'Con vật nuôi quen thuộc ở nông thôn',
    options: ['Con bò', 'Con lợn (heo)', 'Con trâu', 'Con vịt'],
    answer: 1,
    explanation: 'Con lợn (con heo)!'
  },
  {
    type: 'riddle',
    category: 'Ca Dao Tục Ngữ',
    prompt: 'Điền tiếp câu ca dao: "Công cha như núi Thái Sơn / Nghĩa mẹ như..."',
    hint: 'Câu ca dao quen thuộc về công ơn cha mẹ',
    options: ['Biển rộng mênh mông', 'Trời cao đất dày', 'Nước trong nguồn chảy ra', 'Sông dài biển rộng'],
    answer: 2,
    explanation: 'Nghĩa mẹ như nước trong nguồn chảy ra!'
  },
  {
    type: 'riddle',
    category: 'Đố Vui Dân Gian',
    prompt: 'Bốn anh em ở chung một nhà, đầu trọc lóc, hễ ai đụng vào là chạy mất?',
    hint: 'Đồ dùng khi ăn cơm hằng ngày',
    options: ['Cái thìa', 'Cái bát', 'Cái mâm', 'Đôi đũa'],
    answer: 3,
    explanation: 'Đôi đũa (hay đi cùng nhau trên mâm cơm)!'
  },
  {
    type: 'riddle',
    category: 'Đố Vui Dân Gian',
    prompt: 'Càng gọt càng lớn, đó là cái gì?',
    hint: 'Thứ không cầm nắm được bằng tay',
    options: ['Cái lỗ (hố đất)', 'Củ khoai', 'Cây bút chì', 'Quả dưa'],
    answer: 0,
    explanation: 'Cái lỗ / cái hố: càng khoét càng to!'
  },
  {
    type: 'riddle',
    category: 'Ca Dao Tục Ngữ',
    prompt: 'Điền tiếp câu tục ngữ: "Bầu ơi thương lấy bí cùng..."',
    hint: 'Câu nói về tình đoàn kết dân tộc',
    options: ['Nhà nào cũng có giàn leo xanh rờn', 'Tuy rằng khác giống nhưng chung một giàn', 'Mùa hè nấu canh ăn rất ngon', 'Trồng chung một mảnh vườn nhà'],
    answer: 1,
    explanation: 'Tuy rằng khác giống nhưng chung một giàn!'
  },
  {
    type: 'riddle',
    category: 'Đố Vui Dân Gian',
    prompt: 'Quả gì không ở trên cây, mà lại ở dưới đất, đào lên luộc ăn bùi ngùi?',
    hint: 'Món ăn vặt quen thuộc ngày Tết / mùa đông',
    options: ['Quả xoài', 'Quả dừa', 'Củ lạc (đậu phộng)', 'Quả mít'],
    answer: 2,
    explanation: 'Củ lạc (đậu phộng) mọc dưới đất!'
  },
  {
    type: 'riddle',
    category: 'Đố Vui Dân Gian',
    prompt: 'Con gì có mũi có lưỡi đàng hoàng, không biết nói năng mà chuyên giúp mẹ cắt vải, cắt giấy?',
    hint: 'Dụng cụ thủ công quen thuộc',
    options: ['Con dao', 'Cái kim', 'Cây thước', 'Cái kéo'],
    answer: 3,
    explanation: 'Cái kéo (có mũi kéo, lưỡi kéo)!'
  },
  {
    type: 'riddle',
    category: 'Ca Dao Tục Ngữ',
    prompt: 'Điền tiếp: "Một cây làm chẳng nên non..."',
    hint: 'Tinh thần đoàn kết gia đình',
    options: ['Ba cây chụm lại nên hòn núi cao', 'Hai cây đứng cạnh cũng cao hơn nhiều', 'Cả rừng cây mới che rợp bóng mát', 'Trăm cây mọc thẳng lên trời'],
    answer: 0,
    explanation: 'Ba cây chụm lại nên hòn núi cao!'
  },
  {
    type: 'riddle',
    category: 'Đố Vui Dân Gian',
    prompt: 'Sáng đi bằng 4 chân, trưa đi bằng 2 chân, tối đi bằng 3 chân — là con gì?',
    hint: 'Câu đố kinh điển về vòng đời',
    options: ['Con khỉ', 'Con người', 'Con gấu', 'Con cua'],
    answer: 1,
    explanation: 'Con người: nhỏ bò 4 chân, lớn đi 2 chân, già chống gậy 3 chân!'
  },
  {
    type: 'riddle',
    category: 'Đố Vui Dân Gian',
    prompt: 'Vừa bằng hạt đỗ, ăn giỗ cả làng — là con gì?',
    hint: 'Loài côn trùng hay bay vo ve ở mâm cỗ',
    options: ['Con kiến', 'Con muỗi', 'Con ruồi', 'Con ong'],
    answer: 2,
    explanation: 'Con ruồi!'
  },
  {
    type: 'riddle',
    category: 'Đố Vui Dân Gian',
    prompt: 'Không sơn mà đỏ, không gõ mà kêu, không khều mà rụng — là những gì?',
    hint: 'Hiện tượng tự nhiên (Mặt trời, sấm, lá/mưa)',
    options: ['Pháo hoa', 'Cầu vồng', 'Ngọn lửa', 'Mặt trời, tiếng sấm, hạt mưa'],
    answer: 3,
    explanation: 'Mặt trời đỏ, sấm kêu, mưa rụng!'
  }
];

module.exports = { QUESTIONS };
