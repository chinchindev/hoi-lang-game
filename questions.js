const QUESTIONS = [
  // === ĐUỔI HÌNH BẮT CHỮ (SVG TRỰC QUAN) ===
  {
    type: 'svg',
    category: 'Đuổi Hình Bắt Chữ',
    svg: `<svg viewBox="0 0 320 120" width="320" height="120"><rect x="20" y="20" width="110" height="80" rx="10" fill="#fff8e7" stroke="#f5b942" stroke-width="4"/><text x="75" y="55" text-anchor="middle" font-size="18" font-weight="bold" fill="#9e1c14">TIN MỚI</text><line x1="35" y1="70" x2="115" y2="70" stroke="#333" stroke-width="4"/><line x1="35" y1="84" x2="95" y2="84" stroke="#333" stroke-width="4"/><text x="160" y="70" text-anchor="middle" font-size="28" fill="#ffd86b">+</text><circle cx="245" cy="64" r="36" fill="#fff8e7" stroke="#f5b942" stroke-width="4"/><path d="M245 40 L245 64 L263 64" stroke="#9e1c14" stroke-width="5" stroke-linecap="round" fill="none"/><path d="M214 34 L226 24 M276 34 L264 24" stroke="#ffd86b" stroke-width="5" stroke-linecap="round"/></svg>`,
    prompt: 'Tờ báo + Đồng hồ chuông = ?',
    hint: 'Giúp cả nhà dậy đúng giờ mỗi sáng',
    options: ['Báo thức', 'Tin giờ chót', 'Đọc báo sáng', 'Hẹn giờ'],
    answer: 0,
    explanation: 'Tờ Báo + Đồng hồ báo Thức = Báo thức!'
  },
  {
    type: 'svg',
    category: 'Đuổi Hình Bắt Chữ',
    svg: `<svg viewBox="0 0 320 120" width="320" height="120"><path d="M160 105 L160 60 L90 20 M160 60 L230 20 M160 60 L160 15" stroke="#ffd86b" stroke-width="12" stroke-linecap="round" fill="none"/><circle cx="160" cy="60" r="14" fill="#d93829" stroke="#fff" stroke-width="3"/></svg>`,
    prompt: 'Con đường chia làm 3 hướng = ?',
    hint: 'Nơi giao nhau của 3 con đường',
    options: ['Ngã tư', 'Ngã ba', 'Đường cùng', 'Vòng xoay'],
    answer: 1,
    explanation: 'Giao lộ 3 nhánh = Ngã ba!'
  },
  {
    type: 'svg',
    category: 'Đuổi Hình Bắt Chữ',
    svg: `<svg viewBox="0 0 320 120" width="320" height="120"><path d="M90 20 L130 12 L190 12 L230 20 L250 45 L220 55 L210 38 L210 112 L110 112 L110 38 L100 55 L70 45 Z" fill="#d93829" stroke="#ffd86b" stroke-width="4"/><line x1="160" y1="35" x2="160" y2="112" stroke="#ffd86b" stroke-width="3" stroke-dasharray="6,4"/></svg>`,
    prompt: 'Trang phục truyền thống thướt tha của Việt Nam',
    hint: 'Thường mặc dịp Tết, lễ hội',
    options: ['Áo bà ba', 'Áo tứ thân', 'Áo dài', 'Áo gấm'],
    answer: 2,
    explanation: 'Chiếc áo thướt tha truyền thống = Áo dài!'
  },
  {
    type: 'svg',
    category: 'Đuổi Hình Bắt Chữ',
    svg: `<svg viewBox="0 0 320 120" width="320" height="120"><path d="M40 95 A120 80 0 0 1 280 95" fill="none" stroke="#ff4d4d" stroke-width="8"/><path d="M55 95 A105 68 0 0 1 265 95" fill="none" stroke="#ffa500" stroke-width="8"/><path d="M70 95 A90 56 0 0 1 250 95" fill="none" stroke="#ffe600" stroke-width="8"/><path d="M85 95 A75 44 0 0 1 235 95" fill="none" stroke="#28be6e" stroke-width="8"/><path d="M100 95 A60 32 0 0 1 220 95" fill="none" stroke="#358de0" stroke-width="8"/></svg>`,
    prompt: '7 sắc rực rỡ trên bầu trời sau cơn mưa',
    hint: 'Từ gồm 2 tiếng',
    options: ['Mây ngũ sắc', 'Cực quang', 'Ráng chiều', 'Cầu vồng'],
    answer: 3,
    explanation: 'Vòng cung 7 màu = Cầu vồng!'
  },
  {
    type: 'svg',
    category: 'Đuổi Hình Bắt Chữ',
    svg: `<svg viewBox="0 0 320 120" width="320" height="120"><ellipse cx="90" cy="62" rx="45" ry="26" fill="#fff8e7" stroke="#333" stroke-width="4"/><circle cx="90" cy="62" r="14" fill="#358de0"/><circle cx="90" cy="62" r="6" fill="#111"/><text x="165" y="70" text-anchor="middle" font-size="28" fill="#ffd86b">+</text><path d="M235 30 C255 58, 260 85, 235 94 C210 85, 215 58, 235 30 Z" fill="#4fc3f7" stroke="#fff" stroke-width="3"/></svg>`,
    prompt: 'Con mắt + Giọt nước = ?',
    hint: 'Chảy ra khi quá vui hoặc quá buồn',
    options: ['Nước mắt', 'Nhỏ mắt', 'Mắt ướt', 'Khóc nhè'],
    answer: 0,
    explanation: 'Nước + Mắt = Nước mắt!'
  },
  {
    type: 'svg',
    category: 'Đuổi Hình Bắt Chữ',
    svg: `<svg viewBox="0 0 320 120" width="320" height="120"><rect x="30" y="30" width="90" height="60" rx="8" fill="#28be6e" stroke="#ffd86b" stroke-width="4"/><text x="75" y="68" text-anchor="middle" font-size="22" font-weight="bold" fill="#fff">100$</text><text x="155" y="70" text-anchor="middle" font-size="28" fill="#ffd86b">+</text><rect x="200" y="38" width="90" height="50" rx="6" fill="#fff8e7" stroke="#f5b942" stroke-width="4"/><line x1="215" y1="54" x2="275" y2="54" stroke="#9e1c14" stroke-width="4"/><line x1="215" y1="70" x2="255" y2="70" stroke="#9e1c14" stroke-width="4"/></svg>`,
    prompt: 'Tiền + Quyển sổ = ?',
    hint: 'Từ chỉ tiền bạc nói chung trong gia đình',
    options: ['Sổ tiết kiệm', 'Tiền bạc', 'Sổ chi tiêu', 'Ngân sách'],
    answer: 1,
    explanation: 'Tiền + Sổ (bạc/kế toán) → Tiền bạc!'
  },
  {
    type: 'svg',
    category: 'Đuổi Hình Bắt Chữ',
    svg: `<svg viewBox="0 0 320 120" width="320" height="120"><polygon points="60,95 160,20 260,95" fill="none" stroke="#ffd86b" stroke-width="5"/><rect x="115" y="55" width="90" height="40" fill="#d93829" opacity="0.85"/><line x1="160" y1="20" x2="160" y2="95" stroke="#fff8e7" stroke-width="3" stroke-dasharray="5,4"/><circle cx="160" cy="40" r="9" fill="#ffd86b"/></svg>`,
    prompt: 'Ngôi nhà + Ngọn đèn ấm áp bên trong',
    hint: 'Nơi cả gia đình quây quần bên nhau',
    options: ['Nhà lầu', 'Ánh sáng', 'Tổ ấm', 'Đèn nhà'],
    answer: 2,
    explanation: 'Ngôi nhà có ánh lửa ấm áp = Tổ ấm!'
  },
  {
    type: 'svg',
    category: 'Đuổi Hình Bắt Chữ',
    svg: `<svg viewBox="0 0 320 120" width="320" height="120"><rect x="105" y="15" width="110" height="90" rx="12" fill="#28be6e" stroke="#ffd86b" stroke-width="4"/><line x1="142" y1="15" x2="142" y2="105" stroke="#fff8e7" stroke-width="6"/><line x1="178" y1="15" x2="178" y2="105" stroke="#fff8e7" stroke-width="6"/><line x1="105" y1="48" x2="215" y2="48" stroke="#fff8e7" stroke-width="6"/><line x1="105" y1="74" x2="215" y2="74" stroke="#fff8e7" stroke-width="6"/></svg>`,
    prompt: 'Món bánh truyền thống gói lá dong buộc lạt ngày Tết',
    hint: 'Hình vuông tượng trưng cho Đất',
    options: ['Bánh giò', 'Bánh tét', 'Bánh ít', 'Bánh chưng'],
    answer: 3,
    explanation: 'Hình vuông xanh buộc lạt trắng = Bánh chưng!'
  },
  {
    type: 'svg',
    category: 'Đuổi Hình Bắt Chữ',
    svg: `<svg viewBox="0 0 320 120" width="320" height="120"><circle cx="160" cy="58" r="34" fill="#d93829" stroke="#ffd86b" stroke-width="4"/><line x1="160" y1="10" x2="160" y2="24" stroke="#ffd86b" stroke-width="5"/><rect x="142" y="92" width="36" height="8" rx="3" fill="#ffd86b"/><line x1="150" y1="100" x2="150" y2="114" stroke="#ffd86b" stroke-width="3"/><line x1="160" y1="100" x2="160" y2="116" stroke="#ffd86b" stroke-width="3"/><line x1="170" y1="100" x2="170" y2="114" stroke="#ffd86b" stroke-width="3"/></svg>`,
    prompt: 'Vật trang trí treo rực rỡ dịp Trung Thu & Tết',
    hint: 'Đỏ rực có tua rua bên dưới',
    options: ['Đèn lồng', 'Quả cầu', 'Pháo hoa', 'Lì xì'],
    answer: 0,
    explanation: 'Chiếc đèn tròn đỏ có tua = Đèn lồng!'
  },
  {
    type: 'svg',
    category: 'Đuổi Hình Bắt Chữ',
    svg: `<svg viewBox="0 0 320 120" width="320" height="120"><path d="M90 25 L230 25 L172 60 L230 95 L90 95 L148 60 Z" fill="none" stroke="#ffd86b" stroke-width="5"/><polygon points="115,88 205,88 160,66" fill="#ffd86b"/><polygon points="135,34 185,34 160,52" fill="#ffd86b" opacity="0.5"/></svg>`,
    prompt: 'Dụng cụ đo thời gian cổ điển bằng cát chảy',
    hint: 'Từ gồm 3 tiếng',
    options: ['Bình cổ', 'Đồng hồ cát', 'Cái phễu', 'Chén rượu'],
    answer: 1,
    explanation: 'Đồng hồ cát!'
  },

  // === ĐUỔI HÌNH BẮT CHỮ (EMOJI GHÉP CHỮ) ===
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
    hint: 'Câu hỏi vui quay vòng mãi không có hồi kết',
    options: ['Ấp trứng', 'Trứng vịt lộn', 'Con gà và quả trứng', 'Cơm gà'],
    answer: 2,
    explanation: 'Con gà có trước hay quả trứng có trước!'
  },
  {
    type: 'emoji',
    category: 'Đuổi Hình Bắt Chữ',
    prompt: '🐝 + 🍯',
    hint: 'Loài côn trùng chăm chỉ làm mật',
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
    hint: 'Truyện cổ tích Việt Nam nổi tiếng',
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
    prompt: '🌸 + 👂',
    hint: 'Món trang sức đeo hai bên tai',
    options: ['Bông gòn', 'Tai thỏ', 'Nghe nhạc', 'Hoa tai (bông tai)'],
    answer: 3,
    explanation: 'Hoa + Tai = Hoa tai!'
  },
  {
    type: 'emoji',
    category: 'Đuổi Hình Bắt Chữ',
    prompt: '⚽ + 🪨',
    hint: 'Môn thể thao vua',
    options: ['Bóng đá', 'Đá cuội', 'Sân cỏ', 'Bóng chuyền'],
    answer: 0,
    explanation: 'Bóng + Đá = Bóng đá!'
  },
  {
    type: 'emoji',
    category: 'Đuổi Hình Bắt Chữ',
    prompt: '🚗 + 💨',
    hint: 'Chỉ việc đi rất nhanh hoặc khói xe',
    options: ['Đua xe', 'Xe hơi', 'Tắc đường', 'Bụi đường'],
    answer: 1,
    explanation: 'Xe + Hơi = Xe hơi!'
  },
  {
    type: 'emoji',
    category: 'Đuổi Hình Bắt Chữ',
    prompt: '🍦 + 🦷',
    hint: 'Đồ dùng đánh răng hằng ngày',
    options: ['Ăn kem', 'Đau răng', 'Kem đánh răng', 'Nha sĩ'],
    answer: 2,
    explanation: 'Kem + Răng = Kem đánh răng!'
  },
  {
    type: 'emoji',
    category: 'Đuổi Hình Bắt Chữ',
    prompt: '🌞 + 🌻',
    hint: 'Loài hoa luôn quay về phía mặt trời',
    options: ['Hoa cúc', 'Nắng sớm', 'Hoa mai', 'Hoa hướng dương'],
    answer: 3,
    explanation: 'Hướng về Mặt Trời = Hoa hướng dương!'
  },
  {
    type: 'emoji',
    category: 'Đuổi Hình Bắt Chữ',
    prompt: '🐍 + 🦵',
    hint: 'Thành ngữ chỉ việc làm thừa thãi, tự rước rắc rối',
    options: ['Vẽ rắn thêm chân', 'Rắn bò nhanh', 'Chân dài', 'Rắn hổ mang'],
    answer: 0,
    explanation: 'Vẽ rắn thêm chân!'
  },
  {
    type: 'emoji',
    category: 'Đuổi Hình Bắt Chữ',
    prompt: '🐢 + 🐇',
    hint: 'Câu chuyện ngụ ngôn về sự kiên trì và chủ quan',
    options: ['Thú cưng', 'Rùa và Thỏ', 'Đua tốc độ', 'Rừng xanh'],
    answer: 1,
    explanation: 'Truyện ngụ ngôn Rùa và Thỏ!'
  },
  {
    type: 'emoji',
    category: 'Đuổi Hình Bắt Chữ',
    prompt: '🍚 + 🥣',
    hint: 'Món ăn truyền thống của người Việt',
    options: ['Bún chả', 'Cháo trắng', 'Cơm canh', 'Bánh mì'],
    answer: 2,
    explanation: 'Cơm + Canh = Cơm canh!'
  },
  {
    type: 'emoji',
    category: 'Đuổi Hình Bắt Chữ',
    prompt: '🧊 + ⛰️',
    hint: 'Khối băng khổng lồ trôi trên biển (ẩn dụ phần lớn chìm bên dưới)',
    options: ['Núi tuyết', 'Đỉnh Everest', 'Nước đá', 'Tảng băng trôi'],
    answer: 3,
    explanation: 'Phần nổi của tảng băng trôi!'
  },
  {
    type: 'emoji',
    category: 'Đuổi Hình Bắt Chữ',
    prompt: '👨‍👩‍👧‍👦 + ❤️',
    hint: 'Điều quý giá nhất mỗi dịp sum vầy',
    options: ['Hạnh phúc gia đình', 'Đi du lịch', 'Tiệc sinh nhật', 'Họp lớp'],
    answer: 0,
    explanation: 'Hạnh phúc gia đình!'
  },

  // === ĐỐ VUI DÂN GIAN & CA DAO TỤC NGỮ ===
  {
    type: 'riddle',
    category: 'Đố Vui Dân Gian',
    prompt: 'Cây gì không có lá, không có hoa, chỉ có mỗi cái đầu tròn mà thắp sáng cả nhà?',
    hint: 'Đồ vật quen thuộc trong nhà',
    options: ['Cây nến (đèn cầy)', 'Cây tre', 'Cây cột điện', 'Cây diêm'],
    answer: 0,
    explanation: 'Cây nến!'
  },
  {
    type: 'riddle',
    category: 'Đố Vui Dân Gian',
    prompt: 'Con gì ăn no, bụng to mắt híp, mồm kêu ụt ịt, nằm thở phì phò?',
    hint: 'Con vật nuôi quen thuộc ở nông thôn',
    options: ['Con bò', 'Con lợn (heo)', 'Con trâu', 'Con vịt'],
    answer: 1,
    explanation: 'Con lợn (heo)!'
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
    explanation: 'Đôi đũa!'
  },
  {
    type: 'riddle',
    category: 'Đố Vui Dân Gian',
    prompt: 'Càng gọt càng lớn, đó là cái gì?',
    hint: 'Thứ không cầm nắm được bằng tay',
    options: ['Cái lỗ (hố đất)', 'Củ khoai', 'Cây bút chì', 'Quả dưa'],
    answer: 0,
    explanation: 'Cái lỗ / hố đất: càng khoét càng to!'
  },
  {
    type: 'riddle',
    category: 'Ca Dao Tục Ngữ',
    prompt: 'Điền tiếp câu tục ngữ: "Bầu ơi thương lấy bí cùng..."',
    hint: 'Câu nói về tình đoàn kết',
    options: ['Nhà nào cũng có giàn leo xanh rờn', 'Tuy rằng khác giống nhưng chung một giàn', 'Mùa hè nấu canh ăn rất ngon', 'Trồng chung một mảnh vườn nhà'],
    answer: 1,
    explanation: 'Tuy rằng khác giống nhưng chung một giàn!'
  },
  {
    type: 'riddle',
    category: 'Đố Vui Dân Gian',
    prompt: 'Quả gì không ở trên cây, mà lại ở dưới đất, đào lên luộc ăn bùi ngùi?',
    hint: 'Món ăn vặt quen thuộc',
    options: ['Quả xoài', 'Quả dừa', 'Củ lạc (đậu phộng)', 'Quả mít'],
    answer: 2,
    explanation: 'Củ lạc (đậu phộng)!'
  },
  {
    type: 'riddle',
    category: 'Đố Vui Dân Gian',
    prompt: 'Con gì có mũi có lưỡi đàng hoàng, không biết nói năng mà chuyên giúp mẹ cắt vải, cắt giấy?',
    hint: 'Dụng cụ thủ công quen thuộc',
    options: ['Con dao', 'Cái kim', 'Cây thước', 'Cái kéo'],
    answer: 3,
    explanation: 'Cái kéo!'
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
    hint: 'Loài côn trùng hay bay ở mâm cỗ',
    options: ['Con kiến', 'Con muỗi', 'Con ruồi', 'Con ong'],
    answer: 2,
    explanation: 'Con ruồi!'
  },
  {
    type: 'riddle',
    category: 'Đố Vui Dân Gian',
    prompt: 'Không sơn mà đỏ, không gõ mà kêu, không khều mà rụng — là những gì?',
    hint: 'Hiện tượng tự nhiên trên bầu trời',
    options: ['Pháo hoa', 'Cầu vồng', 'Ngọn lửa', 'Mặt trời, tiếng sấm, hạt mưa'],
    answer: 3,
    explanation: 'Mặt trời đỏ, sấm kêu, mưa rụng!'
  },
  {
    type: 'riddle',
    category: 'Đố Vui Dân Gian',
    prompt: 'Cái gì của mình mà người khác dùng nhiều hơn mình?',
    hint: 'Khi gọi nhau ai cũng nhắc tới',
    options: ['Tên của mình', 'Cái điện thoại', 'Đôi dép', 'Chiếc áo'],
    answer: 0,
    explanation: 'Tên của mình!'
  },
  {
    type: 'riddle',
    category: 'Ca Dao Tục Ngữ',
    prompt: 'Điền tiếp: "Nhiễu điều phủ lấy giá gương / Người trong một nước..."',
    hint: 'Tình thương yêu đùm bọc nhau',
    options: ['Đi đâu cũng nhớ quê hương mình', 'Phải thương nhau cùng', 'Cùng chung một mái nhà', 'Chăm lo làm ăn'],
    answer: 1,
    explanation: 'Người trong một nước phải thương nhau cùng!'
  },
  {
    type: 'riddle',
    category: 'Đố Vui Dân Gian',
    prompt: 'Con gì càng to lại càng nhỏ?',
    hint: 'Vật nuôi có 2 càng to',
    options: ['Con voi', 'Con cá voi', 'Con cua', 'Con rùa'],
    answer: 2,
    explanation: 'Con cua (có 2 cái càng to, nhưng thân nó nhỏ)!'
  },
  {
    type: 'riddle',
    category: 'Đố Vui Dân Gian',
    prompt: 'Cây gì một gang tay, không có lá cành, chỉ để người ta đánh răng mỗi ngày?',
    hint: 'Đồ dùng trong phòng tắm',
    options: ['Cây tăm', 'Cây lược', 'Cây khăn', 'Bàn chải đánh răng'],
    answer: 3,
    explanation: 'Bàn chải đánh răng!'
  },
  {
    type: 'riddle',
    category: 'Ca Dao Tục Ngữ',
    prompt: 'Điền tiếp: "Ăn quả nhớ kẻ trồng cây..."',
    hint: 'Lòng biết ơn',
    options: ['Uống nước nhớ nguồn', 'Trồng cây gây rừng', 'Làm nhiều hưởng nhiều', 'Chăm chỉ mỗi ngày'],
    answer: 0,
    explanation: 'Ăn quả nhớ kẻ trồng cây / Uống nước nhớ nguồn!'
  },
  {
    type: 'riddle',
    category: 'Đố Vui Dân Gian',
    prompt: 'Con gì đập thì sống, không đập thì chết?',
    hint: 'Nằm trong lồng ngực',
    options: ['Con muỗi', 'Trái tim', 'Con cá', 'Con chim'],
    answer: 1,
    explanation: 'Trái tim!'
  },
  {
    type: 'riddle',
    category: 'Đố Vui Dân Gian',
    prompt: 'Cái gì đi nằm, đứng nằm, nhưng nằm lại đứng?',
    hint: 'Bộ phận cơ thể giúp ta đi lại',
    options: ['Cái đầu gối', 'Cánh tay', 'Bàn chân', 'Cái lưng'],
    answer: 2,
    explanation: 'Bàn chân (khi ta nằm thì bàn chân dựng đứng lên)!'
  },
  {
    type: 'riddle',
    category: 'Đố Vui Dân Gian',
    prompt: 'Mùa nào rét mướt gió bấc, cả nhà quây quần bên nồi lẩu nóng?',
    hint: 'Một trong bốn mùa',
    options: ['Mùa xuân', 'Mùa hạ', 'Mùa thu', 'Mùa đông'],
    answer: 3,
    explanation: 'Mùa đông!'
  },
  {
    type: 'riddle',
    category: 'Đố Vui Dân Gian',
    prompt: 'Quả gì trong trắng ngoài xanh, bổ ra đỏ thắm hạt đen xếp hàng?',
    hint: 'Loại quả quen thuộc ngày Tết',
    options: ['Quả dưa hấu', 'Quả bưởi', 'Quả thanh long', 'Quả đu đủ'],
    answer: 0,
    explanation: 'Quả dưa hấu!'
  },
  {
    type: 'riddle',
    category: 'Ca Dao Tục Ngữ',
    prompt: 'Điền tiếp: "Đi một ngày đàng..."',
    hint: 'Khuyến khích học hỏi trải nghiệm',
    options: ['Mệt hết cả chân', 'Học một sàng khôn', 'Biết nhiều đường về', 'Gặp nhiều bạn mới'],
    answer: 1,
    explanation: 'Đi một ngày đàng, học một sàng khôn!'
  },
  {
    type: 'riddle',
    category: 'Đố Vui Dân Gian',
    prompt: 'Thân em vừa trắng lại vừa tròn, bảy nổi ba chìm với nước non — là bánh gì?',
    hint: 'Thơ của nữ sĩ Hồ Xuân Hương',
    options: ['Bánh chưng', 'Bánh bao', 'Bánh trôi nước', 'Bánh rán'],
    answer: 2,
    explanation: 'Bánh trôi nước!'
  },
  {
    type: 'riddle',
    category: 'Đố Vui Dân Gian',
    prompt: 'Con gì có cổ mà không có đầu, có hai tay mà không có chân?',
    hint: 'Mặc trên người hằng ngày',
    options: ['Con hươu cao cổ', 'Con rối', 'Con bù nhìn', 'Cái áo'],
    answer: 3,
    explanation: 'Cái áo (có cổ áo, tay áo)!'
  },
  {
    type: 'riddle',
    category: 'Ca Dao Tục Ngữ',
    prompt: 'Điền tiếp: "Tốt gỗ hơn tốt nước sơn / Xấu người đẹp nết..."',
    hint: 'Đánh giá giá trị con người qua tính nết',
    options: ['Còn hơn đẹp người', 'Sống lâu trăm tuổi', 'Ai cũng yêu quý', 'Làm ăn phát đạt'],
    answer: 0,
    explanation: 'Xấu người đẹp nết còn hơn đẹp người!'
  },
  {
    type: 'riddle',
    category: 'Đố Vui Dân Gian',
    prompt: 'Trên đồng cạn, dưới đồng sâu / Chồng cày vợ cấy con trâu đi bừa — nói về nghề gì?',
    hint: 'Nghề truyền thống ở nông thôn Việt Nam',
    options: ['Nghề đánh cá', 'Nghề làm nông', 'Nghề mộc', 'Nghề gốm'],
    answer: 1,
    explanation: 'Nghề làm nông!'
  },
  {
    type: 'riddle',
    category: 'Đố Vui Dân Gian',
    prompt: 'Cái gì có răng mà không bao giờ biết nhai?',
    hint: 'Dùng để chải đầu hoặc kéo khóa',
    options: ['Cái kéo', 'Con cá mập', 'Cái lược', 'Cái cốc'],
    answer: 2,
    explanation: 'Cái lược (có răng lược)!'
  },
  {
    type: 'riddle',
    category: 'Đố Vui Dân Gian',
    prompt: 'Hoa gì chỉ nở vào mùa hè, màu đỏ rực gắn với tuổi học trò?',
    hint: 'Thường nở sân trường tháng 5',
    options: ['Hoa mai', 'Hoa đào', 'Hoa cúc', 'Hoa phượng vĩ'],
    answer: 3,
    explanation: 'Hoa phượng vĩ!'
  },
  {
    type: 'riddle',
    category: 'Ca Dao Tục Ngữ',
    prompt: 'Điền tiếp: "Anh em như thể tay chân..."',
    hint: 'Tình cảm anh chị em trong gia đình',
    options: ['Rách lành đùm bọc, dở hay đỡ đần', 'Đi đâu cũng nhớ về nhà', 'Cùng nhau chia sẻ niềm vui', 'Giúp nhau làm việc mỗi ngày'],
    answer: 0,
    explanation: 'Anh em như thể tay chân / Rách lành đùm bọc, dở hay đỡ đần!'
  },
  {
    type: 'riddle',
    category: 'Đố Vui Dân Gian',
    prompt: 'Trăm con mắt nhỏ trên mình, mặc áo vàng óng thơm lừng mùa hè — là quả gì?',
    hint: 'Quả nhiệt đới có nhiều mắt',
    options: ['Quả xoài', 'Quả dứa (thơm)', 'Quả mít', 'Quả sầu riêng'],
    answer: 1,
    explanation: 'Quả dứa (quả thơm)!'
  }
];

module.exports = { QUESTIONS };
