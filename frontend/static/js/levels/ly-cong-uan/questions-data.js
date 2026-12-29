// SINH TỰ ĐỘNG bằng tools/make_question_data.py ly-cong-uan — KHÔNG sửa tay.
// Nguồn: assets/question/ly-cong-uan-question.json (Excel của team). Pool + câu loại: docs/SUTA_LCU_TASK_00.md §3.3.
// Câu team loại hẳn: không có.

export const QUESTIONS = {
  1: {stt: 1, question: "Lý Công Uẩn lên làm vua, đời sau gọi ông là gì?", answers: ["Lý Thái Tông", "Lý Thánh Tông", "Lý Thái Tổ", "Lý Nhân Tông"], correct: 2, explain: "Ông là vị vua đầu tiên của nhà Lý nên được gọi là Lý Thái Tổ."},
  2: {stt: 2, question: "Quê của Lý Công Uẩn ở đâu?", answers: ["Lam Sơn (Thanh Hóa)", "Cổ Pháp (Bắc Ninh)", "Hoa Lư (Ninh Bình)", "Phú Xuân (Huế)"], correct: 1, explain: "Ông quê ở châu Cổ Pháp, nay thuộc Từ Sơn, Bắc Ninh."},
  3: {stt: 3, question: "Lý Công Uẩn sinh năm nào?", answers: ["Năm 938", "Năm 974", "Năm 1010", "Năm 1226"], correct: 1, explain: "Ông sinh năm 974, thời vua Đinh Tiên Hoàng."},
  4: {stt: 4, question: "Hồi nhỏ, Lý Công Uẩn được nuôi dạy ở đâu?", answers: ["Trong hoàng cung", "Trên thuyền buôn", "Trong chùa", "Trong doanh trại"], correct: 2, explain: "Khoảng 3 tuổi, ông được mẹ gửi vào chùa cho nhà sư nuôi dạy."},
  5: {stt: 5, question: "Vị thiền sư nào là thầy dạy Lý Công Uẩn?", answers: ["Vạn Hạnh", "Khuông Việt", "Pháp Thuận", "Huyền Quang"], correct: 0, explain: "Thiền sư Vạn Hạnh dạy ông học và khen ông thông minh khác thường."},
  6: {stt: 6, question: "Trước khi làm vua, Lý Công Uẩn làm chức gì ở kinh đô Hoa Lư?", answers: ["Quan coi kho thóc", "Thầy thuốc của vua", "Người lái đò", "Chỉ huy quân bảo vệ nhà vua"], correct: 3, explain: "Ông giữ chức Điện tiền chỉ huy sứ, coi đội quân canh giữ cung vua."},
  7: {stt: 7, question: "Sử cũ kể sét đánh vào cây gì ở làng Diên Uẩn, làm lộ ra một bài thơ lạ?", answers: ["Cây đa", "Cây gạo", "Cây tre", "Cây bồ đề"], correct: 1, explain: "Mọi người đoán bài thơ báo rằng nhà Lý sắp lên thay nhà Lê."},
  8: {stt: 8, question: "Theo sử cũ, vì sao dân không yêu mến vua Lê Long Đĩnh?", answers: ["Vì vua hay phạt người rất nặng", "Vì vua thích trồng hoa", "Vì vua hay đi thuyền", "Vì vua thích nuôi chim"], correct: 0, explain: "Sử cũ chép vua dùng nhiều hình phạt ác, nên lòng dân oán giận."},
  9: {stt: 9, question: "Sử cũ kể vua Lê tìm bắt người họ Lý. Vì sao Lý Công Uẩn vẫn bình an?", answers: ["Vì ông trốn lên núi", "Vì ông đổi sang họ khác", "Vì vua không nghi ngờ ông", "Vì ông đi sang nước khác"], correct: 2, explain: "Lý Công Uẩn làm việc cẩn thận, tận tụy, nên vua không nghi ngờ người ở ngay bên mình."},
  10: {stt: 10, question: "Lý Công Uẩn lên ngôi vua năm nào?", answers: ["Năm 968", "Năm 980", "Năm 1009", "Năm 1028"], correct: 2, explain: "Cuối năm 1009, vua Lê Long Đĩnh mất, ông được các quan mời lên ngôi."},
  11: {stt: 11, question: "Vị quan nào có công lớn thuyết phục mọi người đưa Lý Công Uẩn lên ngôi?", answers: ["Đào Cam Mộc", "Phạm Cự Lượng", "Nguyễn Bặc", "Trần Lãm"], correct: 0, explain: "Đào Cam Mộc bàn với các quan và khuyên Lý Công Uẩn nhận ngôi vua."},
  12: {stt: 12, question: "Lý Công Uẩn lên ngôi bằng cách nào?", answers: ["Đánh một trận thật lớn", "Được các quan cùng mời lên ngôi", "Nhờ quân nước ngoài giúp", "Thắng một cuộc đua ngựa"], correct: 1, explain: "Ông được nhiều người quý mến, nên ngôi vua đổi chủ trong hòa bình."},
  13: {stt: 13, question: "Việc lớn nổi tiếng nhất của vua Lý Thái Tổ là gì?", answers: ["Dời kinh đô từ Hoa Lư ra Đại La", "Đắp thành Cổ Loa", "Đánh quân Nguyên", "Đào kênh ra biển lớn"], correct: 0, explain: "Vua chọn nơi rộng rãi hơn để làm kinh đô cho con cháu muôn đời."},
  14: {stt: 14, question: "Vua Lý Thái Tổ dời đô vào năm nào?", answers: ["Năm 938", "Năm 981", "Năm 1075", "Năm 1010"], correct: 3, explain: "Mùa thu năm 1010, vua cùng mọi người dời ra kinh đô mới."},
  15: {stt: 15, question: "Vì sao vua Lý Thái Tổ muốn rời kinh đô Hoa Lư?", answers: ["Vì Hoa Lư ở giữa biển", "Vì Hoa Lư quá lạnh", "Vì đất Hoa Lư chật hẹp", "Vì Hoa Lư không có núi"], correct: 2, explain: "Hoa Lư nhiều núi, dễ giữ khi có giặc, nhưng chật hẹp, khó mở mang."},
  16: {stt: 16, question: "Chiếu dời đô khen thành Đại La có thế đất như con vật gì?", answers: ["Rùa bơi, cá lặn", "Rồng cuộn, hổ ngồi", "Trâu nằm, ngựa chạy", "Chim bay, bướm lượn"], correct: 1, explain: "Đất Đại La rộng, bằng phẳng, cao ráo, thế đất như rồng cuộn hổ ngồi."},
  17: {stt: 17, question: "Truyền thuyết kể khi thuyền vua đến Đại La, điều kỳ lạ gì xảy ra?", answers: ["Rùa vàng nổi lên", "Ngựa sắt bay qua", "Chim phượng múa", "Rồng vàng hiện ra"], correct: 3, explain: "Vua thấy rồng vàng hiện ra bên thuyền, nên đổi tên thành Đại La là Thăng Long."},
  18: {stt: 18, question: "Vua Lý Thái Tổ đổi tên thành Đại La thành gì?", answers: ["Thăng Long", "Tây Đô", "Đông Đô", "Phú Xuân"], correct: 0, explain: "Thăng Long nghĩa là \"rồng bay lên\"."},
  19: {stt: 19, question: "Thời vua Lý Thái Tổ, nước ta có tên là gì?", answers: ["Vạn Xuân", "Đại Cồ Việt", "Đại Nam", "Văn Lang"], correct: 1, explain: "Vua giữ tên nước Đại Cồ Việt. Đến năm 1054, nước ta mới đổi tên là Đại Việt."},
  20: {stt: 20, question: "Vua Lý Thái Tổ rất quý trọng đạo nào?", answers: ["Đạo Thiên Chúa", "Đạo Hồi", "Đạo Phật", "Đạo Tin Lành"], correct: 2, explain: "Vua lớn lên trong chùa nên rất quý trọng đạo Phật."},
  21: {stt: 21, question: "Vừa lên ngôi, vua Lý Thái Tổ làm gì cho dân vui?", answers: ["Thu thuế gấp đôi", "Bắt dân xây cung điện vàng", "Cấm dân ra khỏi nhà", "Tha tội cho nhiều người"], correct: 3, explain: "Vua tha tội cho nhiều người, bãi bỏ ngục tù, nên dân rất mừng."},
  22: {stt: 22, question: "Vua Lý Thái Tổ chia cả nước thành bao nhiêu lộ?", answers: ["5 lộ", "24 lộ", "63 lộ", "100 lộ"], correct: 1, explain: "Lộ là vùng đất lớn, gần giống như tỉnh ngày nay."},
  23: {stt: 23, question: "Vua Lý Thái Tổ làm gì để kết thân với người đứng đầu vùng núi?", answers: ["Gả con gái cho họ", "Xây tường ngăn lại", "Đuổi họ đi xa", "Bắt họ xuống biển"], correct: 0, explain: "Hai bên thành người một nhà, nên vùng biên giới được yên ổn."},
  24: {stt: 24, question: "Năm 1013, vua Lý Thái Tổ định ra mấy loại thuế?", answers: ["1 loại", "6 loại", "50 loại", "100 loại"], correct: 1, explain: "Có sáu loại thuế rõ ràng, như thuế ruộng ao, thuế bãi dâu, thuế gỗ và hoa quả."},
  25: {stt: 25, question: "Kinh đô Thăng Long có điều gì giúp dân buôn bán dễ dàng?", answers: ["Nhiều sông, thuyền bè đi lại dễ", "Nhiều hang núi để giấu hàng", "Có mỏ vàng rất to", "Nằm trên đảo xa"], correct: 0, explain: "Đồng bằng rộng, nhiều sông, nên trồng lúa và chở hàng đều thuận tiện."},
  26: {stt: 26, question: "Cung điện chính của nhà Lý ở Thăng Long tên là gì?", answers: ["Điện Thái Hòa", "Điện Long Vương", "Điện Càn Nguyên", "Điện Bách Bảo Thiên Tuế"], correct: 2, explain: "Điện Càn Nguyên nằm ở giữa kinh thành Thăng Long."},
  27: {stt: 27, question: "Khi dời đô, vua Lý Thái Tổ đến thành Đại La bằng gì?", answers: ["Bằng xe trâu", "Bằng thuyền", "Bằng voi", "Bằng khinh khí cầu"], correct: 1, explain: "Sử chép đoàn thuyền của vua đỗ ngay dưới chân thành Đại La."},
  28: {stt: 28, question: "Nhà Lý trị vì đất nước khoảng bao lâu?", answers: ["Khoảng 10 năm", "Khoảng 50 năm", "Hơn 200 năm", "Hơn 1000 năm"], correct: 2, explain: "Nhà Lý kéo dài 216 năm, từ năm 1009 đến năm 1225, có 9 đời vua."},
  29: {stt: 29, question: "Trước nhà Lý, vị vua cuối cùng của nhà Tiền Lê là ai?", answers: ["Lê Hoàn", "Lê Long Đĩnh", "Lê Lợi", "Lê Thánh Tông"], correct: 1, explain: "Vua Lê Long Đĩnh mất năm 1009, sau đó nhà Lý lên thay."},
  30: {stt: 30, question: "Thái tử Lý Phật Mã, con vua Lý Thái Tổ, sau này là vị vua nào?", answers: ["Lý Thái Tông", "Lý Nhân Tông", "Trần Thái Tông", "Lê Thái Tổ"], correct: 0, explain: "Lý Phật Mã nối ngôi cha, trở thành vua Lý Thái Tông."},
  31: {stt: 31, question: "Vua Lý Thái Tổ mất năm nào?", answers: ["Năm 1010", "Năm 1028", "Năm 1009", "Năm 1225"], correct: 1, explain: "Ông làm vua khoảng 18 năm, mất năm 1028 ở kinh đô Thăng Long."},
  32: {stt: 32, question: "Khi các hoàng tử tranh ngôi năm 1028, vị tướng nào đứng ra bảo vệ Thái tử?", answers: ["Lê Phụng Hiểu", "Phạm Ngũ Lão", "Trần Quốc Toản", "Yết Kiêu"], correct: 0, explain: "Lê Phụng Hiểu dũng cảm bảo vệ Thái tử Lý Phật Mã, đất nước yên ổn trở lại."},
  33: {stt: 33, question: "Đền Bạch Mã canh giữ hướng nào của kinh thành Thăng Long?", answers: ["Hướng Tây", "Hướng Nam", "Hướng Bắc", "Hướng Đông"], correct: 3, explain: "Thăng Long có bốn đền canh bốn hướng, đền Bạch Mã ở hướng Đông."},
  34: {stt: 34, question: "Sau khi dời đô, Hoa Lư được đổi tên là gì?", answers: ["Thăng Long", "Tràng An", "Cổ Loa", "Đông Đô"], correct: 1, explain: "Vua đổi Hoa Lư thành phủ Tràng An. Nay Tràng An là nơi du lịch nổi tiếng."},
  35: {stt: 35, question: "Đền Đô ở Bắc Ninh thờ ai?", answers: ["Các vua Hùng", "Hai Bà Trưng", "Thánh Gióng", "Tám vị vua nhà Lý"], correct: 3, explain: "Vì thờ tám vị vua nên đền còn được gọi là đền Lý Bát Đế."},
  36: {stt: 36, question: "Đồng tiền gắn với thời vua Lý Thái Tổ tên là gì?", answers: ["Thuận Thiên đại bảo", "Thái Bình hưng bảo", "Thiên Phúc trấn bảo", "Quang Trung thông bảo"], correct: 0, explain: "Tên đồng tiền lấy từ niên hiệu Thuận Thiên của vua."},
  37: {stt: 37, question: "Chiếu dời đô được viết bằng chữ gì?", answers: ["Chữ Anh", "Chữ Pháp", "Chữ Hán", "Chữ quốc ngữ"], correct: 2, explain: "Ngày xưa nước ta dùng chữ Hán để viết giấy tờ của triều đình."},
  38: {stt: 38, question: "Truyền thuyết kể con vật nào chỉ chỗ cho vua Lý Thái Tổ xây thành?", answers: ["Voi chín ngà", "Ngựa trắng", "Gà trống", "Cá chép"], correct: 1, explain: "Vua xây thành theo dấu chân ngựa trắng nên thành không bị đổ nữa."},
  39: {stt: 39, question: "Khu Hoàng thành Thăng Long được UNESCO công nhận năm 2010 là gì?", answers: ["Kỳ quan dưới biển", "Công viên nước", "Di sản văn hóa thế giới", "Vườn thú quốc gia"], correct: 2, explain: "Hoàng thành Thăng Long có từ khi vua Lý Thái Tổ dời đô ra đây năm 1010."},
  40: {stt: 40, question: "Vua Lý Thái Tổ tha thuế cho dân trong mấy năm khi mới làm vua?", answers: ["3 năm", "30 năm", "50 năm", "100 năm"], correct: 0, explain: "Dân được tha thuế 3 năm nên đỡ vất vả, cuộc sống ấm no hơn."},
  41: {stt: 41, question: "Lễ hội Đền Đô nhớ ngày vua Lý lên ngôi diễn ra vào dịp nào?", answers: ["Mùng 1 Tết", "Rằm tháng tám", "Rằm tháng ba âm lịch", "Ngày Giáng sinh"], correct: 2, explain: "Lễ hội kéo dài từ ngày 14 đến ngày 16 tháng ba âm lịch."},
  42: {stt: 42, question: "Thiền sư Vạn Hạnh tu ở chùa nào?", answers: ["Chùa Lục Tổ", "Chùa Thiên Mụ", "Chùa Một Cột", "Chùa Hương"], correct: 0, explain: "Sư Vạn Hạnh tu ở chùa Lục Tổ, nơi Lý Công Uẩn đến học."},
  43: {stt: 43, question: "Vì sao Lý Công Uẩn mang họ Lý?", answers: ["Vì ông thích ăn mận", "Vì vua Lê đặt cho ông", "Vì ông sinh ở làng họ Lý", "Vì ông theo họ của cha nuôi"], correct: 3, explain: "Cha nuôi của ông là nhà sư Lý Khánh Văn."},
  44: {stt: 44, question: "Niên hiệu \"Thuận Thiên\" của vua Lý Thái Tổ nghĩa là gì?", answers: ["Bay lên trời", "Thuận theo ý trời", "Trời nhiều mây", "Đi tìm mặt trời"], correct: 1, explain: "\"Thuận\" là theo, \"Thiên\" là trời."},
  45: {stt: 45, question: "Năm 2010, cả nước tổ chức lễ lớn mừng điều gì?", answers: ["1000 năm Thăng Long - Hà Nội", "1000 năm chiến thắng Bạch Đằng", "1000 năm nhà Đinh", "1000 năm nhà Trần"], correct: 0, explain: "Từ năm 1010 đến năm 2010 là tròn 1000 năm vua Lý dời đô."},
  46: {stt: 46, question: "Con vật nào hay được chạm khắc ở cung điện, chùa tháp thời Lý, thân uốn lượn mềm mại?", answers: ["Con mèo", "Con rồng", "Con thỏ", "Con cua"], correct: 1, explain: "Rồng thời Lý thân dài, uốn lượn mềm mại như sóng nước."},
  47: {stt: 47, question: "Nhà sư nào nhận Lý Công Uẩn làm con nuôi?", answers: ["Lý Khánh Văn", "Pháp Thuận", "Khuông Việt", "Từ Đạo Hạnh"], correct: 0, explain: "Nhà sư Lý Khánh Văn nuôi ông từ khi ông khoảng 3 tuổi."},
  48: {stt: 48, question: "Vua Lý Thái Tổ cho xây nhiều công trình gì ở quê hương Cổ Pháp?", answers: ["Lâu đài", "Chùa", "Sân vận động", "Ngọn hải đăng"], correct: 1, explain: "Vua cho dựng nhiều ngôi chùa ở quê để tỏ lòng biết ơn."},
  49: {stt: 49, question: "Tượng đài vua Lý Thái Tổ ở Hà Nội nằm cạnh hồ nào?", answers: ["Hồ Tây", "Hồ Ba Bể", "Hồ Gươm", "Hồ Xuân Hương"], correct: 2, explain: "Tượng đài đặt ở vườn hoa Lý Thái Tổ, cạnh Hồ Gươm, khánh thành năm 2004."},
  50: {stt: 50, question: "Vua Lý Thái Tổ trị nước bằng cách nào?", answers: ["Phạt thật nặng", "Đóng cửa không gặp ai", "Đi đánh nước khác suốt", "Thương dân, rộng lượng"], correct: 3, explain: "Vua thương dân, rộng lượng, nên ai cũng một lòng theo vua."},
};

// Màn 1: mỗi lượt rút ngẫu nhiên QUIZ.level1Count câu trong bộ này (config.js).
export const LEVEL1_QUESTION_POOL = [1, 2, 3, 4, 14, 17, 18, 19, 20, 22, 23, 24, 25, 26, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 43, 44, 45, 46, 48, 49, 50];

// Màn 2: câu hỏi chặn đường trước mỗi NPC — rút 1 câu trong bộ của NPC đó.
export const NPC_QUESTION_POOLS = {
  vanHanh: [5, 7, 8, 9, 42],
  daoCamMoc: [6, 10, 11, 12, 21],
  lyKhanhVan: [13, 15, 16, 27, 47]
};
