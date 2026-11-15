// Thoại chương Đinh Bộ Lĩnh. Nội dung đã duyệt 14/11/2026 (docs/SUTA_DBL_TASK_00.md
// §4–5) là Source of Truth, chép NGUYÊN VĂN, không tự sửa. Thoại màn 1 đã đưa vào
// (DBL-L1); 3 NPC màn 2 (DBL-L2); cutscene màn 3 đưa vào ở DBL-L3.

// Màn 2 — 3 NPC (DBL-00 §4.1–4.3, duyệt nguyên văn 14/11/2026): đáp án đúng đứng đầu
// (engine tự xáo khi hiện). `title` = tiêu đề mục §4 (DBL-L2 Q1). NPC đôi: mỗi câu mở
// đầu bằng tên người nói như §4.3 ghi (Q1). Khoá NPC trùng khoá pool câu hỏi
// (NPC_QUESTION_POOLS). Trần Lãm gặp lúc còn sống — không phải hồi tưởng.
export const NPC_DIALOGUES = {
  // 4.1 Trần Lãm
  tranLam: {
    name: 'Trần Lãm',
    title: 'Sứ quân Bố Hải Khẩu',
    memorial: false,
    lines: [
      'Bộ Lĩnh, ngươi cùng con trai từ Hoa Lư đến nương nhờ ta. Ta có điều muốn hỏi.',
      'Vùng Bố Hải Khẩu (Thái Bình) ta binh hùng tướng mạnh, lương thảo dồi dào nhưng thiếu người thống lĩnh tài ba. Nếu ta trao binh quyền cho ngươi, ngươi sẽ dùng nó để làm gì?'
    ],
    question: 'Đinh Bộ Lĩnh trả lời thế nào?',
    answers: [
      'Lấy Bố Hải Khẩu làm căn cứ vững chắc, dùng đức thu phục lòng người, dùng kỷ luật nghiêm minh để rèn quân, từ đó làm bàn đạp vươn ra dẹp loạn các sứ quân khác, thu non sông về một mối.',
      'Đem quân về Hoa Lư giữ lấy quê nhà, mặc các sứ quân tranh nhau.',
      'Chia binh lực cho các tướng, mỗi người tự giữ một vùng.'
    ],
    hint: 'Binh lực là để dẹp loạn, không phải để giữ riêng một góc.',
    why: 'Đinh Bộ Lĩnh đã nhận Trần Lãm làm cha nuôi, kế thừa binh lực Thái Bình để tạo bước ngoặt lớn trong sự nghiệp.',
    reward: {
      id: 'BUFF_DBL_BO_HAI',
      text: 'Binh Lực Bố Hải. Trong trận đánh, thêm máu và đánh mạnh hơn.'
    }
  },
  // 4.2 Phạm Bạch Hổ (đáp án đúng theo DBL-00 Q3: "ta sẽ trọng dụng ngài làm đại tướng")
  phamBachHo: {
    name: 'Phạm Bạch Hổ',
    title: 'Sứ quân Đằng Châu',
    memorial: false,
    lines: [
      'Ta là Phạm Phòng Át, giữ đất Đằng Châu.',
      'Thành Đằng Châu (Hưng Yên) ta phòng thủ kiên cố, quân ta tinh nhuệ đã quen vùng châu thổ. Cớ sao ta phải quy thuận một kẻ xuất thân cờ lau như ngươi thay vì quyết chiến?'
    ],
    question: 'Đinh Bộ Lĩnh đáp ra sao?',
    answers: [
      'Thiên hạ lầm than vì nạn cát cứ. Nếu quy thuận, ta sẽ trọng dụng ngài làm đại tướng, cùng nhau kết minh bảo vệ dân lành và dựng nghiệp lớn thống nhất đất nước, lưu danh muôn đời.',
      'Ngài không hàng thì ta san phẳng Đằng Châu.',
      'Ngài cứ giữ thành, ta không cần đến ngài.'
    ],
    hint: 'Thu phục được người tài thì hơn một trận thắng.',
    why: 'Chính sách chiêu hàng linh hoạt, bảo toàn lực lượng và kết đồng minh với các sứ quân mạnh đã giúp Đinh Bộ Lĩnh tránh đổ máu không cần thiết. Phạm Bạch Hổ quy thuận, được phong Thân vệ Đại tướng quân.',
    reward: {
      id: 'SK_DBL_DANG_CHAU',
      text: 'Thần Tướng Đằng Châu. Trong trận đánh, bấm K để gọi viện binh chặn hai bên.'
    }
  },
  // 4.3 Đinh Điền & Nguyễn Bặc
  dinhDienNguyenBac: {
    name: 'Đinh Điền & Nguyễn Bặc',
    title: 'Bạn từ thuở cờ lau',
    memorial: false,
    lines: [
      'Nguyễn Bặc: Anh em ta theo anh từ thuở cầm bông lau làm cờ.',
      'Đinh Điền: Các sứ quân khác có thành cao hào sâu, gia thế nhiều đời. Anh em ta từ thuở hàn vi, binh khí thô sơ, lấy gì để địch lại thiên hạ?'
    ],
    question: 'Đinh Bộ Lĩnh dặn hai người thế nào?',
    answers: [
      'Lấy sức mạnh từ sự đoàn kết đồng cam cộng khổ. Dùng mưu trí đánh lẻ tẻ, bẻ đũa từng chiếc. Chỗ nào giặc mạnh thì tránh, giặc yếu thì đánh úp.',
      'Dồn hết quân đánh thẳng vào sứ quân mạnh nhất trước.',
      'Chờ các sứ quân tự đánh nhau đến kiệt sức.'
    ],
    hint: 'Một bó đũa khó bẻ, từng chiếc thì dễ.',
    why: 'Đinh Bộ Lĩnh không dùng sức bạo phu mà dùng chiến thuật bẻ gãy từng sứ quân một, linh hoạt tùy địa hình.',
    reward: {
      id: 'SK_DBL_CO_LAU',
      text: 'Kỵ Binh Cờ Lau. Trong trận đánh, bấm L để chạy nhanh và dễ né đòn trong 4 giây.'
    }
  }
};

// Màn 1 (DBL-00 §5.1, duyệt nguyên văn 14/11/2026). Dòng chú "Tương truyền" của
// người chú đặt cạnh tên người nói (khung cốt truyện không có dòng tiêu đề riêng).
// Đinh Bộ Lĩnh dẫn màn 1.
export const STORY_DBL_INTRO = {
  portrait: 'PORTRAIT_DINH_BO_LINH_YOUNG',
  memorial: false,
  name: 'Đinh Bộ Lĩnh',
  lines: [
    'Ta là Bộ Lĩnh, con quan Thứ sử Hoan Châu. Lũ trẻ chăn trâu đã tôn ta làm trưởng.',
    'Bẻ bông lau làm cờ, theo ta! Trâu dữ thì nhảy lên lưng mà thuần, đừng đánh.'
  ]
};

// Trẻ chăn trâu chịu phục (lần đầu).
export const STORY_DBL_KID = {
  memorial: false,
  name: 'Trẻ chăn trâu',
  lines: ['Phục rồi! Cho bọn ta theo cờ lau với!']
};

// Người chú, mở đầu rượt đuổi.
export const STORY_DBL_UNCLE = {
  portrait: 'PORTRAIT_DBL_UNCLE',
  memorial: false,
  name: 'Người chú · Tương truyền',
  lines: ['Thằng nhãi dám tụ quân ngang với ta! Quân sách Bông, đuổi theo!']
};

// Rồng vàng, kết màn 1.
export const STORY_DBL_DRAGON = {
  memorial: false,
  name: 'Cầu Đàm Gia',
  lines: ['Cầu Đàm Gia gãy, Bộ Lĩnh rơi xuống bùn. Tương truyền có hai con rồng vàng hiện lên che chở, người chú sợ hãi lạy rồi lui quân.']
};

// Cutscene màn 3 (DBL-00 §5.2, nguyên văn, duyệt 14/11/2026). Câu là lời kể nên khung
// ghi "Sử chép", không chân dung (DBL-L3 Q1, người dùng chốt 15/11/2026).
export const STORY_DBL_VICTORY = {
  memorial: false,
  name: 'Sử chép',
  lines: [
    'Kho lương bốc cháy, quân Đỗ Động rối loạn. Sau hơn một năm vây đánh, thành Đỗ Động thất thủ.',
    'Sứ quân Đỗ Cảnh Thạc bị dẹp yên.',
    'Năm 967, các sứ quân đều bị dẹp yên. Đinh Bộ Lĩnh được tôn là Vạn Thắng Vương.'
  ]
};

// Panel kết chương (DBL-00 §5.3, duyệt 14/11/2026).
export const CHAPTER_END = {
  title: 'Hoàn thành chương Đinh Bộ Lĩnh',
  text: score => `Bạn đã cùng Đinh Bộ Lĩnh dẹp loạn 12 sứ quân và đạt ${score} điểm. `
    + 'Năm 968, Đinh Bộ Lĩnh lên ngôi Hoàng đế, đặt quốc hiệu Đại Cồ Việt, đóng đô ở Hoa Lư.'
};
