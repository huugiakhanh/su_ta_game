// Thoại chương Lê Hoàn. Nội dung đã duyệt 30/11/2026 (docs/SUTA_LH_TASK_00.md
// §4–5) là Source of Truth, chép NGUYÊN VĂN, không tự sửa. Thoại dẫn + thăng chức
// màn 1, 3 NPC màn 2 và cutscene màn 3 đưa vào ở LH-L1/L2/L3.

export const NPC_DIALOGUES = {};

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

// Panel kết chương (LH-00 §5.3, duyệt 30/11/2026).
export const CHAPTER_END = {
  title: 'Hoàn thành chương Lê Hoàn',
  text: score => `Bạn đã cùng Lê Hoàn đánh tan quân Tống và đạt ${score} điểm. `
    + 'Năm 982, vua Lê Hoàn đánh Chiêm Thành. Năm 987, vua xuống ruộng cày trong lễ Tịch điền, còn sư Pháp Thuận làm thơ đón sứ Tống.'
};
