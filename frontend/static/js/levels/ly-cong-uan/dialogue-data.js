// Thoại chương Lý Công Uẩn. Nội dung đã duyệt 29/12/2026 (docs/SUTA_LCU_TASK_00.md
// §4–5) là Source of Truth, chép NGUYÊN VĂN, không tự sửa. Đố chữ màn 2 ở config.js
// (WORD_PUZZLES); câu trong trận màn 3 cũng ở đó
// (BATTLE_TEXT).

// Màn 2 — 3 NPC (LCU-00 §4.1–4.3): bỏ ghi chú trong ngoặc và dấu nhấn của tài liệu.
// Đáp án đúng đứng đầu (engine tự xáo khi hiện). Khoá NPC trùng khoá pool câu hỏi.
export const NPC_DIALOGUES = {
  // 4.1 Thiền sư Vạn Hạnh
  vanHanh: {
    name: 'Vạn Hạnh',
    title: 'Thiền sư',
    memorial: false,
    lines: [
      'Vạn Hạnh: Cây gạo làng Diên Uẩn bị sét đánh nứt ra bài thơ sấm truyền chữ Lý sẽ lên thay chữ Lê.',
      'Vạn Hạnh: Vua Lê đang cho người tìm bắt những người mang họ Lý. Con nên làm gì?'
    ],
    question: 'Lý Công Uẩn nên làm gì?',
    answers: [
      'Ẩn nhẫn chờ thời, không khởi binh tạo phản gây đổ máu. Dùng đức độ và sự tận tụy để mọi người tin yêu.',
      'Đem quân đánh vào cung vua ngay.',
      'Bỏ trốn thật xa, mặc kệ mọi người.'
    ],
    hint: 'Nóng vội sẽ làm nhiều người bị thương.',
    why: 'Vạn Hạnh dạy Lý Công Uẩn đạo trị quốc bằng "Từ bi hỷ xả". Nhờ kiên nhẫn và sống tốt, ông được mọi người tin yêu, ngôi vua đổi chủ trong hòa bình.',
    reward: {
      id: 'BUFF_LCU_CHAN_MENH',
      text: 'Chân Mệnh Thiên Tử. Trong chuyến đi, sét, sóng và xoáy nước không làm bạn mất máu.'
    }
  },
  // 4.2 Đào Cam Mộc
  daoCamMoc: {
    name: 'Đào Cam Mộc',
    title: 'Quan Chi hậu',
    memorial: false,
    lines: [
      'Đào Cam Mộc: Vua Lê đã băng hà, ấu chúa còn nhỏ, giặc dã tứ bề.',
      'Đào Cam Mộc: Trăm quan đều hướng về ngài, ngài có nhận chiếc áo long bào này không?'
    ],
    question: 'Lý Công Uẩn nên làm gì?',
    answers: [
      'Thuận theo ý trời, hợp với lòng người. Cởi áo giáp, khoác long bào, tha tội cho dân, bãi bỏ ngục tù, tha thuế để dân yên vui.',
      'Từ chối, để đất nước không có ai lo.',
      'Nhận ngôi rồi thu thật nhiều thuế.'
    ],
    hint: 'Dân đang khổ, cần một vị vua biết thương dân.',
    why: 'Sự ủng hộ của Đào Cam Mộc và bá quan là chìa khóa để Lý Công Uẩn đường hoàng lên ngôi Hoàng đế. Đó là cuối năm 1009.',
    reward: {
      id: 'BUFF_LCU_LONG_DAN',
      text: 'Lòng Dân. Trong chuyến đi, cướp sông chịu thua hay để lại bình máu cho bạn.'
    }
  },
  // 4.3 Nhà sư Lý Khánh Văn — tình huống hư cấu của game (LCU-00 quyết định 8)
  lyKhanhVan: {
    name: 'Lý Khánh Văn',
    title: 'Nhà sư',
    memorial: false,
    lines: [
      'Lý Khánh Văn: Hoa Lư là nơi hiểm yếu, núi non bao bọc, dễ thủ khó đánh.',
      'Lý Khánh Văn: Nay con lên làm vua, vì sao lại muốn rời bỏ nơi an toàn này để ra chốn đồng bằng trống trải?'
    ],
    question: 'Lý Công Uẩn đáp thế nào?',
    answers: [
      'Hoa Lư đất hẹp, chỉ hợp để phòng thủ lúc loạn lạc. Muốn mưu nghiệp lớn muôn đời, con cháu phồn vinh, phải đóng đô ở nơi trung tâm trời đất, rồng cuộn hổ ngồi, giao thông thuận tiện.',
      'Vì con thích đi chơi xa.',
      'Vì ở Hoa Lư có quá nhiều chùa.'
    ],
    hint: 'Kinh đô cần rộng rãi để con cháu đời sau làm ăn, đi lại.',
    why: 'Tầm nhìn chiến lược vĩ đại trong "Chiếu dời đô". Năm 1010, vua dời đô ra Đại La.',
    reward: {
      id: 'SK_LCU_RONG_CUON',
      text: 'Rồng Cuộn. Trong chuyến đi, bấm K để chạy nhanh gấp đôi; gặp thủy quái thì bay lên cùng rồng.'
    }
  }
};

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

// Màn 3: cảnh cuối — LCU-00 §5.2 (duyệt 29/12/2026). Hai câu đầu là lời kể (task card L3 Q2).
export const STORY_LCU_CALM = {
  name: 'Truyện kể',
  lines: ['Thủy quái dịu lại, nhẹ nhàng đẩy thuyền rồng đi tiếp. Mây đen tan hết.']
};
export const STORY_LCU_DRAGON = {
  name: 'Truyện kể',
  lines: ['Truyền thuyết kể rằng khi thuyền vua đến thành Đại La, một con rồng vàng hiện ra.']
};
export const STORY_LCU_KING = {
  name: 'Vua Lý Thái Tổ',
  portrait: 'PORTRAIT_LY_THAI_TO',
  lines: ['Từ nay, thành Đại La có tên là Thăng Long!']
};

// Panel kết chương (LCU-00 §5.3, duyệt 29/12/2026).
export const CHAPTER_END = {
  title: 'Hoàn thành chương Lý Công Uẩn',
  text: score => `Bạn đã cùng Lý Công Uẩn dời đô ra Thăng Long và đạt ${score} điểm. `
    + 'Năm 1010, vua Lý Thái Tổ dời đô từ Hoa Lư ra Thăng Long. Đó chính là thủ đô Hà Nội ngày nay. Bão tố và thủy quái chỉ là chuyện tưởng tượng trong game.'
};
