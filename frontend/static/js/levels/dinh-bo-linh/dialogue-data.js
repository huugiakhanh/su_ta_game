// Thoại chương Đinh Bộ Lĩnh. Nội dung đã duyệt 14/11/2026 (docs/SUTA_DBL_TASK_00.md
// §4–5) là Source of Truth, chép NGUYÊN VĂN, không tự sửa. Thoại màn 1 đã đưa vào
// (DBL-L1); 3 NPC màn 2 và cutscene màn 3 đưa vào ở DBL-L2/L3.

export const NPC_DIALOGUES = {};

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

// Panel kết chương (DBL-00 §5.3, duyệt 14/11/2026).
export const CHAPTER_END = {
  title: 'Hoàn thành chương Đinh Bộ Lĩnh',
  text: score => `Bạn đã cùng Đinh Bộ Lĩnh dẹp loạn 12 sứ quân và đạt ${score} điểm. `
    + 'Năm 968, Đinh Bộ Lĩnh lên ngôi Hoàng đế, đặt quốc hiệu Đại Cồ Việt, đóng đô ở Hoa Lư.'
};
