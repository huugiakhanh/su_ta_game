// Thoại chương Lê Hoàn. Nội dung đã duyệt 30/11/2026 (docs/SUTA_LH_TASK_00.md
// §4–5) là Source of Truth, chép NGUYÊN VĂN, không tự sửa. Thoại dẫn + thăng chức
// màn 1 (LH-L1), 3 NPC màn 2 (LH-L2), cutscene màn 3 (LH-L3).

// Màn 2 — 3 NPC (LH-00 §4.1–4.3, duyệt nguyên văn 30/11/2026; LH-L2 Q4, Q7 duyệt
// 09/12/2026): đáp án đúng đứng đầu (engine tự xáo khi hiện). Bỏ các ghi chú trong
// ngoặc của LH-00. Mỗi dòng giữ tên người nói ở đầu (Q4). Thoại Dương Vân Nga đổi địa
// danh theo Q7. NPC đôi: dòng `{ text, portrait }` đổi chân dung theo người nói (E3).
// Khoá NPC trùng khoá pool câu hỏi (NPC_QUESTION_POOLS).
export const NPC_DIALOGUES = {
  // 4.1 Phạm Cự Lượng
  phamCuLuong: {
    name: 'Phạm Cự Lượng',
    title: 'Đại tướng quân',
    memorial: false,
    lines: [
      'Phạm Cự Lượng: Thập đạo tướng quân, quân Tống sắp tràn sang rồi!',
      'Phạm Cự Lượng: Nhà Đinh rối ren, vua còn quá nhỏ. Thập vạn đại quân Tống đang áp sát biên giới. Ta phận làm tôi, nay binh sĩ cất tiếng oán thán muốn suy tôn ngài làm chủ, ngài chọn trung với họ Đinh hay cứu muôn dân?'
    ],
    question: 'Lê Hoàn nên làm gì?',
    answers: [
      'Đặt vận nước lên trên rào cản quân thần. Khoác áo long bào, chính danh lên ngôi Hoàng đế để quy tụ nhân tâm, thống nhất chỉ huy chống giặc.',
      'Lui về quê, mặc triều đình tự lo.',
      'Chờ vua Đinh Toàn lớn lên rồi mới đánh giặc.'
    ],
    hint: 'Giặc sắp đến, quân cần một người chỉ huy.',
    why: 'Sự dứt khoát lên ngôi của Lê Hoàn là bước ngoặt cứu vãn Đại Cồ Việt khỏi họa mất nước. Năm 980, Thái hậu Dương Vân Nga khoác áo long bào cho ông trước ba quân.',
    reward: {
      id: 'BUFF_LH_CHI_KHI',
      text: 'Gia Tăng Chí Khí. Trong trận đánh, mỗi nhát chém mạnh hơn.'
    }
  },
  // 4.2 Thái hậu Dương Vân Nga
  duongVanNga: {
    name: 'Thái hậu Dương Vân Nga',
    title: 'Thái hậu',
    memorial: false,
    lines: [
      'Dương Vân Nga: Đánh giặc phải có đủ người, đủ lương.',
      'Dương Vân Nga: Ngài cần huy động lượng lớn đinh tráng và lương thảo từ các vùng châu thổ trù phú. Làm sao để dân chúng tại Đằng Châu, Khoái Châu hay Bố Hải Khẩu (nay thuộc Hưng Yên) tự nguyện đóng góp sức người sức của?'
    ],
    question: 'Lê Hoàn đáp thế nào?',
    answers: [
      'Thương dân, không bắt dân đóng góp quá sức. Vua lo cho dân no ấm thì dân ắt dốc lòng dốc sức vì nước.',
      'Sai lính đến từng nhà lấy hết thóc gạo.',
      'Không cần lương thảo, đánh nhanh là thắng.'
    ],
    hint: 'Dân có thương vua thì mới góp sức.',
    why: 'Sự đồng lòng của hậu phương vững chắc ở vùng đồng bằng châu thổ sông Hồng đã nuôi sống đại quân.',
    reward: {
      id: 'BUFF_LH_LUONG_THAO',
      text: 'Lương Thảo Dồi Dào. Trong trận đánh, máu tự hồi dần.'
    }
  },
  // 4.3 Thiền sư Khuông Việt & Pháp Thuận
  khuongViet: {
    name: 'Khuông Việt & Pháp Thuận',
    title: 'Thiền sư',
    memorial: false,
    lines: [
      { text: 'Khuông Việt: Vua Tống vừa gửi thư sang, lời lẽ rất ngạo mạn.', portrait: 'PORTRAIT_KHUONG_VIET' },
      { text: 'Pháp Thuận: Chúng đòi ta khuất phục. Ta nên quỳ lạy, hay đánh ngay khi quân chưa sẵn sàng?', portrait: 'PORTRAIT_PHAP_THUAN' }
    ],
    question: 'Lê Hoàn nên làm gì?',
    answers: [
      'Không quỳ lạy, cũng chưa vội đánh. Gửi thư lời lẽ mềm mỏng để kéo dài thời gian, trong lúc gấp rút luyện quân, bày binh bố trận.',
      'Quỳ lạy xin hàng cho yên chuyện.',
      'Đem hết quân đánh sang đất Tống ngay.'
    ],
    hint: 'Có lúc phải mềm mỏng để có thời gian chuẩn bị.',
    why: 'Năm 980, Lê Hoàn gửi thư sang Tống để hoãn binh, có thêm thời gian chuẩn bị. Nhà Tống không nghe, nhưng quân ta đã sẵn sàng đón đánh.',
    reward: {
      id: 'SK_LH_TAM_LY',
      text: 'Đánh Đòn Tâm Lý. Trong trận đánh, bấm K để giặc đứng im 3 giây.'
    }
  }
};

// Màn 1 (LH-L1): Lê Hoàn dẫn màn — LH-00 §5.1.
export const STORY_LH_INTRO = {
  portrait: 'PORTRAIT_LE_HOAN_YOUNG',
  memorial: false,
  name: 'Lê Hoàn',
  lines: [
    'Ta là Lê Hoàn, theo Nam Việt Vương Đinh Liễn đi dẹp loạn sứ quân.',
    'Rừng nhiều sói dữ, gió lại thổi ngược. Theo sát ta!'
  ]
};

// Màn 1: 3 bảng thăng chức — LH-00 §5.1 (Q3). Tiêu đề trước dấu "—" là dòng đầu.
const rankStory = (title, text) => ({
  portrait: 'PORTRAIT_LE_HOAN_YOUNG', memorial: false, name: 'Thăng chức', lines: [title, text]
});
export const STORY_LH_RANKS = [
  rankStory('Thăng chức: Thuộc tướng của Đinh Liễn', 'Lê Hoàn theo Đinh Liễn lập được nhiều công.'),
  rankStory('Thăng chức: Chỉ huy 1.000 quân', 'Lê Hoàn tài giỏi, được giao cai quản một nghìn quân.'),
  rankStory('Thăng chức: Thập đạo tướng quân', 'Năm 971, Lê Hoàn được giao chỉ huy cả mười đạo quân.')
];
// Tên bậc cho `title`/`aria-label` của huy hiệu HUD.
export const RANK_NAMES = ['Thuộc tướng của Đinh Liễn', 'Chỉ huy 1.000 quân', 'Thập đạo tướng quân'];

// Màn 3 — 3 câu cutscene LH-00 §5.2. Lời kể ngôi thứ ba: khung "Sử chép", không chân
// dung (LH-L3 Q4). Câu 1 sau trận Bạch Đằng, câu 2–3 khi kết trận Chi Lăng.
export const STORY_LH_BACH_DANG = {
  memorial: false,
  name: 'Sử chép',
  lines: ['Thủy quân Tống bị chặn ở cửa sông, không tiến sâu được.']
};
export const STORY_LH_VICTORY = {
  memorial: false,
  name: 'Sử chép',
  lines: [
    'Ở Chi Lăng, quân ta giả thua, dụ Hầu Nhân Bảo vào trận mai phục. Hầu Nhân Bảo tử trận, quân Tống tan vỡ.',
    'Năm 981, Lê Hoàn đánh tan quân Tống, giữ vững nền độc lập của Đại Cồ Việt.'
  ]
};

// Panel kết chương (LH-00 §5.3, duyệt 30/11/2026).
export const CHAPTER_END = {
  title: 'Hoàn thành chương Lê Hoàn',
  text: score => `Bạn đã cùng Lê Hoàn đánh tan quân Tống và đạt ${score} điểm. `
    + 'Năm 982, vua Lê Hoàn đánh Chiêm Thành. Năm 987, vua xuống ruộng cày trong lễ Tịch điền, còn sư Pháp Thuận làm thơ đón sứ Tống.'
};
