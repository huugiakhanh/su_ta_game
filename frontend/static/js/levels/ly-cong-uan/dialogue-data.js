// Thoại chương Lý Công Uẩn. Nội dung đã duyệt 29/12/2026 (docs/SUTA_LCU_TASK_00.md
// §4–5) là Source of Truth, chép NGUYÊN VĂN, không tự sửa. 3 NPC + đố chữ màn 2 và
// cutscene màn 3 đưa vào ở LCU-L2/L3.

export const NPC_DIALOGUES = {};

const LY_CONG_UAN_YOUNG = { portrait: 'PORTRAIT_LY_CONG_UAN_YOUNG', memorial: false, name: 'Lý Công Uẩn' };

// Màn 1: Lý Công Uẩn dẫn màn — LCU-00 §5.1.
export const STORY_LCU_INTRO = {
  ...LY_CONG_UAN_YOUNG,
  lines: [
    'Ta là Lý Công Uẩn, học trò của thiền sư Vạn Hạnh.',
    'Thầy dạy: giỏi võ là để bảo vệ người yếu, không phải để hại người. Đi cùng ta nhé!'
  ]
};

// Màn 1: cảnh cuối — duyệt nguyên văn 30/12/2026 (docs/SUTA_LCU_TASK_L1_01.md Q1).
export const STORY_LCU_FINALE = {
  ...LY_CONG_UAN_YOUNG,
  lines: ['Cảm ơn bạn đã đi cùng ta. Từ nay, ta được giao chỉ huy đội quân canh giữ cung vua.']
};

// Panel kết chương (LCU-00 §5.3, duyệt 29/12/2026).
export const CHAPTER_END = {
  title: 'Hoàn thành chương Lý Công Uẩn',
  text: score => `Bạn đã cùng Lý Công Uẩn dời đô ra Thăng Long và đạt ${score} điểm. `
    + 'Năm 1010, vua Lý Thái Tổ dời đô từ Hoa Lư ra Thăng Long. Đó chính là thủ đô Hà Nội ngày nay. Bão tố và thủy quái chỉ là chuyện tưởng tượng trong game.'
};
