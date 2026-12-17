// Luyện đề TOPIK I — Nghe: Chọn câu trả lời phù hợp
// Mỗi câu: { script:[{s,t}], q, options[4], answer (0-3), explain }
(function () {
  window.KR_TOPIK_EXAM = window.KR_TOPIK_EXAM || {};
  window.KR_TOPIK_EXAM["chon-cau-tra-loi"] = {
    id: "chon-cau-tra-loi",
    name: "Nghe: Chọn câu trả lời phù hợp",
    range: "Phần Nghe",
    desc: "Nghe câu hỏi/câu nói ngắn và chọn câu trả lời phù hợp nhất.",
    tip: [
      "Nghe từ để hỏi trước: 어디 (ở đâu), 언제 (khi nào), 얼마 (bao nhiêu), 왜 (vì sao), 누구 (ai) — đáp án phải trả lời đúng từ để hỏi đó.",
      "Câu hỏi có 네/아니요 thì đáp án thường bắt đầu bằng 네 hoặc 아니요.",
      "Loại đáp án không liên quan đến nội dung câu hỏi, dù câu đó đúng ngữ pháp."
    ],
    questions: [
      {
        script: [{ s: "A", t: "언제 한국에 왔어요?" }],
        q: "다음을 듣고 알맞은 대답을 고르십시오.",
        options: ["서울에 살고 있어요.", "작년 가을에 왔어요.", "한국 음식을 좋아해요.", "친구와 같이 왔어요."],
        answer: 1,
        explain: "Kịch bản: 언제 한국에 왔어요? = Bạn đến Hàn Quốc khi nào? Hỏi thời gian (언제) nên trả lời thời gian: ② Tôi đến vào mùa thu năm ngoái. ① nói nơi ở, ③ nói sở thích ăn uống, ④ nói đi cùng ai — đều không trả lời 'khi nào'. Cụm then chốt: 언제 = khi nào; 작년 가을 = mùa thu năm ngoái."
      },
      {
        script: [{ s: "A", t: "이 가방은 얼마예요?" }],
        q: "다음을 듣고 알맞은 대답을 고르십시오.",
        options: ["가방이 아주 가벼워요.", "검은색 가방을 주세요.", "가방 안에 책이 있어요.", "삼만 원이에요."],
        answer: 3,
        explain: "Kịch bản: 이 가방은 얼마예요? = Cái túi này bao nhiêu tiền? Hỏi giá (얼마) nên trả lời giá: ④ 30.000 won. ① nói túi nhẹ, ② yêu cầu túi màu đen, ③ nói trong túi có sách — không phải giá tiền. Cụm then chốt: 얼마예요? = bao nhiêu tiền; 삼만 원 = 30.000 won."
      },
      {
        script: [{ s: "A", t: "주말에 뭐 했어요?" }],
        q: "다음을 듣고 알맞은 대답을 고르십시오.",
        options: ["친구와 영화를 봤어요.", "내일 영화를 볼 거예요.", "영화관이 집 근처에 있어요.", "영화 표가 비싸요."],
        answer: 0,
        explain: "Kịch bản: 주말에 뭐 했어요? = Cuối tuần bạn đã làm gì? Hỏi việc đã làm trong quá khứ: ① Tôi đã xem phim với bạn. ② là việc ngày mai, ③ nói vị trí rạp phim, ④ nói giá vé — không trả lời đã làm gì. Cụm then chốt: 주말 = cuối tuần; 뭐 했어요? = đã làm gì."
      },
      {
        script: [{ s: "A", t: "왜 오늘 늦었어요?" }],
        q: "다음을 듣고 알맞은 대답을 고르십시오.",
        options: ["수업이 아홉 시에 시작해요.", "내일은 일찍 올 거예요.", "길이 막혀서 버스가 늦었어요.", "학교 앞에 카페가 있어요."],
        answer: 2,
        explain: "Kịch bản: 왜 오늘 늦었어요? = Vì sao hôm nay bạn đến muộn? Hỏi lý do (왜): ③ Đường tắc nên xe buýt đến muộn. ① nói giờ bắt đầu học, ② hứa ngày mai đến sớm, ④ nói trước trường có quán cà phê — không phải lý do đến muộn hôm nay. Cụm then chốt: 왜 = vì sao; 길이 막혀서 = vì đường tắc."
      },
      {
        script: [{ s: "A", t: "누구하고 점심을 먹었어요?" }],
        q: "다음을 듣고 알맞은 대답을 고르십시오.",
        options: ["김밥을 먹었어요.", "동생하고 먹었어요.", "식당에서 먹었어요.", "맛있게 먹었어요."],
        answer: 1,
        explain: "Kịch bản: 누구하고 점심을 먹었어요? = Bạn ăn trưa với ai? Hỏi người (누구): ② Tôi ăn với em. ① nói món ăn, ③ nói địa điểm, ④ nói ăn ngon — không trả lời 'với ai'. Cụm then chốt: 누구하고 = với ai; 동생 = em."
      },
      {
        script: [{ s: "A", t: "지금 몇 시예요?" }],
        q: "다음을 듣고 알맞은 대답을 고르십시오.",
        options: ["두 시간 공부했어요.", "두 시 반이에요.", "두 시에 만나요.", "시계가 비싸요."],
        answer: 1,
        explain: "Kịch bản: 지금 몇 시예요? = Bây giờ là mấy giờ? Trả lời giờ hiện tại: ② Hai giờ rưỡi. ① nói đã học hai tiếng, ③ hẹn gặp lúc hai giờ, ④ khen đồng hồ đắt — không cho biết giờ bây giờ. Cụm then chốt: 지금 몇 시예요? = bây giờ mấy giờ; 두 시 반 = hai giờ rưỡi."
      },
      {
        script: [{ s: "A", t: "오늘 날씨가 어때요?" }],
        q: "다음을 듣고 알맞은 대답을 고르십시오.",
        options: ["내일 여행을 갈 거예요.", "겨울 옷을 샀어요.", "봄을 제일 좋아해요.", "비가 오고 추워요."],
        answer: 3,
        explain: "Kịch bản: 오늘 날씨가 어때요? = Thời tiết hôm nay thế nào? Trả lời tình trạng thời tiết: ④ Trời mưa và lạnh. ① nói kế hoạch ngày mai, ② nói đã mua quần áo mùa đông, ③ nói thích mùa xuân — không mô tả thời tiết hôm nay. Cụm then chốt: 날씨가 어때요? = thời tiết thế nào; 비가 오고 추워요 = trời mưa và lạnh."
      },
      {
        script: [{ s: "A", t: "어디에서 한국어를 배워요?" }],
        q: "다음을 듣고 알맞은 대답을 고르십시오.",
        options: ["한국어를 잘하고 싶어요.", "매일 두 시간 공부해요.", "학교에서 배워요.", "한국어 책을 샀어요."],
        answer: 2,
        explain: "Kịch bản: 어디에서 한국어를 배워요? = Bạn học tiếng Hàn ở đâu? Hỏi địa điểm (어디): ③ Tôi học ở trường. ① nói mong muốn, ② nói thời lượng học, ④ nói đã mua sách — không trả lời nơi học. Cụm then chốt: 어디에서 = ở đâu; 배우다 = học."
      },
      {
        script: [{ s: "A", t: "무슨 음식을 제일 좋아해요?" }],
        q: "다음을 듣고 알맞은 대답을 고르십시오.",
        options: ["김치찌개를 제일 좋아해요.", "음식이 조금 매워요.", "어제 식당에 갔어요.", "요리를 잘 못해요."],
        answer: 0,
        explain: "Kịch bản: 무슨 음식을 제일 좋아해요? = Bạn thích món ăn nào nhất? Trả lời tên món: ① Tôi thích nhất canh kim chi. ② nói món ăn hơi cay, ③ nói hôm qua đi nhà hàng, ④ nói nấu ăn không giỏi — không nêu món thích nhất. Cụm then chốt: 무슨 음식 = món ăn nào; 제일 좋아해요 = thích nhất."
      },
      {
        script: [{ s: "A", t: "내일 시간 있어요? 같이 쇼핑할까요?" }],
        q: "다음을 듣고 알맞은 대답을 고르십시오.",
        options: ["네, 오후에 시간 있어요.", "어제 쇼핑을 했어요.", "쇼핑몰이 커요.", "새 옷을 입었어요."],
        answer: 0,
        explain: "Kịch bản: 내일 시간 있어요? 같이 쇼핑할까요? = Ngày mai bạn có thời gian không? Cùng đi mua sắm nhé? Cần đáp lại lời rủ: ① Vâng, buổi chiều tôi có thời gian. ② nói việc hôm qua, ③ tả trung tâm mua sắm, ④ nói đã mặc đồ mới — không đáp lại lời rủ. Cụm then chốt: 시간 있어요? = có thời gian không; 같이 쇼핑할까요? = cùng đi mua sắm nhé."
      },
      {
        script: [{ s: "A", t: "몇 층에 살아요?" }],
        q: "다음을 듣고 알맞은 대답을 고르십시오.",
        options: ["집이 조용해요.", "가족과 살아요.", "엘리베이터가 있어요.", "오층에 살아요."],
        answer: 3,
        explain: "Kịch bản: 몇 층에 살아요? = Bạn sống ở tầng mấy? Trả lời số tầng: ④ Tôi sống ở tầng năm. ① nói nhà yên tĩnh, ② nói sống cùng gia đình, ③ nói có thang máy — không cho biết tầng. Cụm then chốt: 몇 층 [몇층] = tầng mấy; 오층 = tầng năm."
      },
      {
        script: [{ s: "A", t: "회사에 어떻게 가요?" }],
        q: "다음을 듣고 알맞은 대답을 고르십시오.",
        options: ["회사 일이 많아요.", "아침 일찍 출발해요.", "지하철로 가요.", "회사가 강남에 있어요."],
        answer: 2,
        explain: "Kịch bản: 회사에 어떻게 가요? = Bạn đi đến công ty bằng cách nào? Hỏi phương tiện/cách đi (어떻게): ③ Tôi đi bằng tàu điện ngầm. ① nói nhiều việc, ② nói giờ xuất phát, ④ nói vị trí công ty — không trả lời cách đi. Cụm then chốt: 어떻게 가요? = đi bằng cách nào; 지하철로 = bằng tàu điện ngầm."
      },
      {
        script: [{ s: "A", t: "취미가 뭐예요?" }],
        q: "다음을 듣고 알맞은 대답을 고르십시오.",
        options: ["오늘은 쉬는 날이에요.", "사진 찍는 것을 좋아해요.", "카메라가 비싸요.", "친구가 사진을 보냈어요."],
        answer: 1,
        explain: "Kịch bản: 취미가 뭐예요? = Sở thích của bạn là gì? Trả lời sở thích: ② Tôi thích chụp ảnh. ① nói hôm nay là ngày nghỉ, ③ nói máy ảnh đắt, ④ nói bạn gửi ảnh — không nêu sở thích. Cụm then chốt: 취미 = sở thích; 사진 찍는 것 = việc chụp ảnh."
      },
      {
        script: [{ s: "A", t: "어제 왜 학교에 안 왔어요?" }],
        q: "다음을 듣고 알맞은 대답을 고르십시오.",
        options: ["아파서 집에서 쉬었어요.", "학교 수업이 재미있어요.", "내일 학교에 갈 거예요.", "교실이 삼층에 있어요."],
        answer: 0,
        explain: "Kịch bản: 어제 왜 학교에 안 왔어요? = Vì sao hôm qua bạn không đến trường? Hỏi lý do (왜): ① Tôi bị ốm nên nghỉ ở nhà. ② nói bài học thú vị, ③ nói ngày mai sẽ đi, ④ nói vị trí lớp học — không phải lý do vắng mặt. Cụm then chốt: 왜 안 왔어요? = vì sao không đến; 아파서 쉬었어요 = vì ốm nên nghỉ."
      },
      {
        script: [{ s: "A", t: "이 옷을 한번 입어 보세요." }, { s: "B", t: "어때요? 저한테 잘 맞아요?" }],
        q: "다음을 듣고 알맞은 대답을 고르십시오.",
        options: ["옷이 세일 중이에요.", "다른 색도 있어요.", "탈의실이 저쪽에 있어요.", "네, 사이즈가 잘 맞아요."],
        answer: 3,
        explain: "Kịch bản: 이 옷을 한번 입어 보세요. 어때요? 저한테 잘 맞아요? = Hãy mặc thử bộ này. Thế nào? Mặc lên người tôi có vừa không? Trả lời về độ vừa: ④ Vâng, kích cỡ rất vừa. ① nói đang giảm giá, ② nói có màu khác, ③ chỉ phòng thử đồ — không trả lời có vừa không. Cụm then chốt: 입어 보세요 = hãy mặc thử; 잘 맞아요 = vừa (kích cỡ)."
      },
      {
        script: [{ s: "A", t: "도서관은 몇 시에 문을 닫아요?" }],
        q: "다음을 듣고 알맞은 대답을 고르십시오.",
        options: ["도서관에서 책을 빌렸어요.", "밤 열 시에 닫아요.", "도서관이 조용해요.", "학생들이 많이 와요."],
        answer: 1,
        explain: "Kịch bản: 도서관은 몇 시에 문을 닫아요? = Thư viện đóng cửa lúc mấy giờ? Trả lời giờ đóng cửa: ② Đóng cửa lúc mười giờ tối. ① nói đã mượn sách, ③ nói thư viện yên tĩnh, ④ nói nhiều học sinh đến — không cho biết giờ. Cụm then chốt: 몇 시에 문을 닫아요? = đóng cửa lúc mấy giờ; 밤 열 시 [밤 열씨] = mười giờ tối."
      },
      {
        script: [{ s: "A", t: "이 가방은 누구 거예요?" }],
        q: "다음을 듣고 알맞은 대답을 고르십시오.",
        options: ["가방이 무거워요.", "가방 안에 지갑이 있어요.", "제 가방이에요.", "새 가방을 사고 싶어요."],
        answer: 2,
        explain: "Kịch bản: 이 가방은 누구 거예요? = Cái túi này của ai? Hỏi chủ sở hữu (누구): ③ Là túi của tôi. ① nói túi nặng, ② nói trong túi có ví, ④ nói muốn mua túi mới — không trả lời của ai. Cụm then chốt: 누구 거예요? = của ai; 제 가방 = túi của tôi."
      },
      {
        script: [{ s: "A", t: "아침 먹었어요?" }],
        q: "다음을 듣고 알맞은 대답을 고르십시오.",
        options: ["네, 빵을 먹었어요.", "점심 메뉴가 뭐예요?", "식당이 문을 열었어요.", "아침 날씨가 추워요."],
        answer: 0,
        explain: "Kịch bản: 아침 먹었어요? = Bạn đã ăn sáng chưa? Câu hỏi có/không, trả lời: ① Vâng, tôi đã ăn bánh mì. ② hỏi thực đơn trưa, ③ nói nhà hàng đã mở, ④ nói thời tiết buổi sáng lạnh — không trả lời đã ăn sáng hay chưa. Cụm then chốt: 아침 먹었어요? = đã ăn sáng chưa; 빵 = bánh mì."
      },
      {
        script: [{ s: "A", t: "내일 어디에서 만날까요?" }],
        q: "다음을 듣고 알맞은 대답을 고르십시오.",
        options: ["내일 날씨가 좋을 거예요.", "두 시에 만나요.", "친구를 오래 못 봤어요.", "역 앞에서 만나요."],
        answer: 3,
        explain: "Kịch bản: 내일 어디에서 만날까요? = Ngày mai gặp nhau ở đâu nhé? Hỏi địa điểm (어디): ④ Gặp nhau trước ga nhé. ① nói thời tiết, ② trả lời giờ gặp, ③ nói lâu không gặp bạn — không trả lời gặp ở đâu. Cụm then chốt: 어디에서 만날까요? = gặp ở đâu nhé; 역 앞 = trước ga."
      },
      {
        script: [{ s: "A", t: "영화가 몇 시에 시작해요?" }],
        q: "다음을 듣고 알맞은 대답을 고르십시오.",
        options: ["영화가 재미있을 것 같아요.", "영화관에 사람이 많아요.", "표를 두 장 샀어요.", "일곱 시에 시작해요."],
        answer: 3,
        explain: "Kịch bản: 영화가 몇 시에 시작해요? = Phim bắt đầu lúc mấy giờ? Trả lời giờ bắt đầu: ④ Bắt đầu lúc bảy giờ. ① dự đoán phim hay, ③ nói đã mua hai vé, ② nói rạp đông người — không cho biết giờ chiếu. Cụm then chốt: 몇 시에 시작해요? = bắt đầu lúc mấy giờ; 일곱 시 = bảy giờ."
      },
      {
        script: [{ s: "A", t: "왜 한국어를 공부해요?" }],
        q: "다음을 듣고 알맞은 대답을 고르십시오.",
        options: ["한국어가 조금 어려워요.", "매일 단어를 외워요.", "한국 회사에서 일하고 싶어서요.", "한국어 책이 많아요."],
        answer: 2,
        explain: "Kịch bản: 왜 한국어를 공부해요? = Vì sao bạn học tiếng Hàn? Hỏi lý do (왜): ③ Vì tôi muốn làm việc ở công ty Hàn Quốc. ① nói tiếng Hàn hơi khó, ② nói cách học hằng ngày, ④ nói có nhiều sách tiếng Hàn — không phải lý do học. Cụm then chốt: 왜 공부해요? = vì sao học; 일하고 싶어서요 = vì muốn làm việc."
      },
      {
        script: [{ s: "A", t: "무슨 색을 좋아해요?" }],
        q: "다음을 듣고 알맞은 대답을 고르십시오.",
        options: ["파란색을 좋아해요.", "옷이 잘 어울려요.", "색깔이 여러 가지예요.", "새 신발을 신었어요."],
        answer: 0,
        explain: "Kịch bản: 무슨 색을 좋아해요? = Bạn thích màu gì? Trả lời tên màu: ① Tôi thích màu xanh dương. ② khen mặc đẹp, ③ nói có nhiều màu, ④ nói đã đi giày mới — không nêu màu thích. Cụm then chốt: 무슨 색 = màu gì; 파란색 = màu xanh dương."
      },
      {
        script: [{ s: "A", t: "지금 뭐 하고 있어요?" }],
        q: "다음을 듣고 알맞은 대답을 고르십시오.",
        options: ["어제 숙제를 했어요.", "숙제를 하고 있어요.", "숙제가 많아요.", "내일 숙제를 낼 거예요."],
        answer: 1,
        explain: "Kịch bản: 지금 뭐 하고 있어요? = Bây giờ bạn đang làm gì? Trả lời việc đang làm: ② Tôi đang làm bài tập. ① là việc hôm qua, ③ nói bài tập nhiều, ④ là việc ngày mai — không phải việc đang làm bây giờ. Cụm then chốt: 지금 뭐 하고 있어요? = bây giờ đang làm gì; 숙제를 하고 있어요 = đang làm bài tập."
      },
      {
        script: [{ s: "A", t: "주말에 어디에 갈 거예요?" }],
        q: "다음을 듣고 알맞은 대답을 고르십시오.",
        options: ["주말에 집에서 쉬었어요.", "바다에 갈 거예요.", "기차 표가 비싸요.", "여행 가방을 샀어요."],
        answer: 1,
        explain: "Kịch bản: 주말에 어디에 갈 거예요? = Cuối tuần bạn sẽ đi đâu? Hỏi nơi sẽ đi (어디): ② Tôi sẽ đi biển. ① nói việc đã qua, ④ nói đã mua vali, ③ nói giá vé tàu — không trả lời sẽ đi đâu. Cụm then chốt: 어디에 갈 거예요? = sẽ đi đâu; 바다 = biển."
      },
      {
        script: [{ s: "A", t: "이 책 재미있어요?" }],
        q: "다음을 듣고 알맞은 대답을 고르십시오.",
        options: ["책이 두꺼워요.", "도서관에서 빌렸어요.", "네, 아주 재미있어요.", "책상 위에 책이 있어요."],
        answer: 2,
        explain: "Kịch bản: 이 책 재미있어요? = Quyển sách này có hay không? Trả lời có/không kèm cảm nhận: ③ Vâng, rất hay. ① nói sách dày, ② nói mượn ở thư viện, ④ nói sách trên bàn — không trả lời sách hay hay không. Cụm then chốt: 재미있어요? = có hay không; 아주 재미있어요 = rất hay."
      },
      {
        script: [{ s: "A", t: "오늘 모임에 몇 명이 왔어요?" }],
        q: "다음을 듣고 알맞은 대답을 고르십시오.",
        options: ["세 명이 왔어요.", "모임이 재미있었어요.", "카페에서 만났어요.", "친구가 늦게 왔어요."],
        answer: 0,
        explain: "Kịch bản: 오늘 모임에 몇 명이 왔어요? = Hôm nay buổi họp mặt có mấy người đến? Trả lời số người: ① Có ba người đến. ② nói buổi gặp vui, ③ nói địa điểm gặp, ④ nói bạn đến muộn — không cho biết số người. Cụm then chốt: 몇 명 = mấy người; 세 명 = ba người."
      },
      {
        script: [{ s: "A", t: "어디가 아프세요?" }],
        q: "다음을 듣고 알맞은 대답을 고르십시오.",
        options: ["병원에 갈 거예요.", "약을 먹었어요.", "어제부터 아팠어요.", "목이 아파요."],
        answer: 3,
        explain: "Kịch bản: 어디가 아프세요? = Anh/chị đau ở đâu ạ? Hỏi bộ phận bị đau (어디): ④ Tôi đau họng. ① nói sẽ đi bệnh viện, ② nói đã uống thuốc, ③ nói đau từ hôm qua — không nêu chỗ đau. Cụm then chốt: 어디가 아프세요? = đau ở đâu ạ; 목이 아파요 = đau họng."
      },
      {
        script: [{ s: "A", t: "커피 드릴까요?" }],
        q: "다음을 듣고 알맞은 대답을 고르십시오.",
        options: ["커피숍이 근처에 있어요.", "네, 따뜻한 커피 주세요.", "커피숍이 문을 닫았어요.", "컵이 깨끗해요."],
        answer: 1,
        explain: "Kịch bản: 커피 드릴까요? = Tôi mời bạn cà phê nhé? / Bạn dùng cà phê không? Đáp lại lời mời: ② Vâng, cho tôi cà phê nóng. ① nói vị trí quán, ③ nói quán cà phê đã đóng cửa, ④ khen cốc sạch — không đáp lại lời mời. Cụm then chốt: 커피 드릴까요? = anh/chị dùng cà phê không; 따뜻한 커피 = cà phê nóng."
      },
      {
        script: [{ s: "A", t: "생일이 언제예요?" }],
        q: "다음을 듣고 알맞은 대답을 고르십시오.",
        options: ["오월 십일이에요.", "생일 파티를 했어요.", "케이크를 샀어요.", "친구들이 축하해 줬어요."],
        answer: 0,
        explain: "Kịch bản: 생일이 언제예요? = Sinh nhật của bạn là khi nào? Trả lời ngày tháng: ① Ngày 10 tháng 5. ② nói đã tổ chức tiệc, ③ nói đã mua bánh, ④ nói bạn bè chúc mừng — không cho biết ngày sinh nhật. Cụm then chốt: 생일 = sinh nhật; 오월 십일 [오월 시빌] = ngày 10 tháng 5."
      },
      {
        script: [{ s: "A", t: "안녕하세요? 요즘 어떻게 지내세요?" }],
        q: "다음을 듣고 알맞은 대답을 고르십시오.",
        options: ["저는 학생이에요.", "날씨가 따뜻해졌어요.", "잘 지내요. 감사합니다.", "다음에 또 만나요."],
        answer: 2,
        explain: "Kịch bản: 안녕하세요? 요즘 어떻게 지내세요? = Xin chào? Dạo này anh/chị thế nào? Trả lời tình hình của mình: ③ Tôi vẫn khỏe. Cảm ơn anh/chị. ① giới thiệu mình là học sinh, ② nói thời tiết, ④ là câu hẹn gặp lại — không trả lời dạo này thế nào. Cụm then chốt: 요즘 어떻게 지내세요? = dạo này thế nào ạ; 잘 지내요 = vẫn khỏe/tốt."
      },
      {
        script: [{ s: "A", t: "실례합니다. 이 근처에 약국이 있어요?" }],
        q: "다음을 듣고 알맞은 대답을 고르십시오.",
        options: ["약값이 비싸요.", "약을 사야 해요.", "병원이 멀어요.", "네, 병원 옆에 있어요."],
        answer: 3,
        explain: "Kịch bản: 실례합니다. 이 근처에 약국이 있어요? = Xin lỗi, gần đây có hiệu thuốc không? Trả lời có và chỉ vị trí: ④ Có, ở cạnh bệnh viện. ① nói giá thuốc, ② nói cần mua thuốc, ③ nói bệnh viện xa — không trả lời có hiệu thuốc hay không. Cụm then chốt: 이 근처에 = gần đây; 약국 = hiệu thuốc; 병원 옆 = cạnh bệnh viện."
      },
      {
        script: [{ s: "A", t: "무슨 운동을 해요?" }],
        q: "다음을 듣고 알맞은 대답을 고르십시오.",
        options: ["운동화가 편해요.", "매일 아침 수영해요.", "운동을 하면 건강해져요.", "체육관이 새로 생겼어요."],
        answer: 1,
        explain: "Kịch bản: 무슨 운동을 해요? = Bạn tập môn thể thao nào? Trả lời tên môn: ② Mỗi sáng tôi bơi. ① khen giày thể thao thoải mái, ③ nói lợi ích của thể thao, ④ nói có phòng tập mới — không nêu môn mình tập. Cụm then chốt: 무슨 운동 = môn thể thao nào; 수영해요 = bơi."
      },
      {
        script: [{ s: "A", t: "왜 우산을 가져왔어요?" }],
        q: "다음을 듣고 알맞은 대답을 고르십시오.",
        options: ["비가 그쳤어요.", "우산이 예뻐요.", "우산을 잃어버렸어요.", "오후에 비가 온다고 했어요."],
        answer: 3,
        explain: "Kịch bản: 왜 우산을 가져왔어요? = Vì sao bạn mang ô theo? Hỏi lý do (왜): ④ Vì nghe nói chiều nay trời sẽ mưa. ② khen ô đẹp, ③ nói đã mất ô, ① nói mưa đã tạnh — không phải lý do mang ô. Cụm then chốt: 왜 가져왔어요? = vì sao mang theo; 비가 온다고 했어요 = nghe nói trời sẽ mưa."
      },
      {
        script: [{ s: "A", t: "아까 누구에게 전화했어요?" }],
        q: "다음을 듣고 알맞은 대답을 고르십시오.",
        options: ["전화기가 고장 났어요.", "전화를 오래 했어요.", "어머니에게 전화했어요.", "전화번호를 바꿨어요."],
        answer: 2,
        explain: "Kịch bản: 아까 누구에게 전화했어요? = Lúc nãy bạn gọi điện cho ai? Hỏi người nhận cuộc gọi (누구): ③ Tôi gọi cho mẹ. ① nói điện thoại hỏng, ② nói gọi lâu, ④ nói đã đổi số — không trả lời gọi cho ai. Cụm then chốt: 누구에게 전화했어요? = gọi điện cho ai; 어머니에게 = cho mẹ."
      },
      {
        script: [{ s: "A", t: "어제 시험 어땠어요?" }],
        q: "다음을 듣고 알맞은 대답을 고르십시오.",
        options: ["시험이 내일 있어요.", "조금 어려웠어요.", "공부를 많이 했어요.", "교실에서 시험을 봤어요."],
        answer: 1,
        explain: "Kịch bản: 어제 시험 어땠어요? = Bài kiểm tra hôm qua thế nào? Trả lời cảm nhận về đề: ② Hơi khó một chút. ① nói kỳ thi ngày mai, ③ nói đã học nhiều, ④ nói địa điểm thi — không trả lời đề thế nào. Cụm then chốt: 시험 어땠어요? = bài kiểm tra thế nào; 어려웠어요 = đã khó."
      },
      {
        script: [{ s: "A", t: "집에서 학교까지 얼마나 걸려요?" }],
        q: "다음을 듣고 알맞은 대답을 고르십시오.",
        options: ["삼십 분 걸려요.", "걸어서 학교에 가요.", "아침 여덟 시에 출발해요.", "학교가 커요."],
        answer: 0,
        explain: "Kịch bản: 집에서 학교까지 얼마나 걸려요? = Từ nhà đến trường mất bao lâu? Trả lời khoảng thời gian: ① Mất ba mươi phút. ④ nói trường lớn, ② nói đi bộ đến trường, ③ nói giờ xuất phát — không cho biết mất bao lâu. Cụm then chốt: 얼마나 걸려요? = mất bao lâu; 삼십 분 [삼십뿐] = ba mươi phút."
      },
      {
        script: [{ s: "A", t: "무엇을 사려고 해요?" }],
        q: "다음을 듣고 알맞은 대답을 고르십시오.",
        options: ["새 신발을 사려고 해요.", "가게가 문을 닫았어요.", "물건 값이 올랐어요.", "어제 시장에 갔어요."],
        answer: 0,
        explain: "Kịch bản: 무엇을 사려고 해요? = Bạn định mua cái gì? Trả lời vật định mua: ① Tôi định mua giày mới. ② nói cửa hàng đóng cửa, ③ nói giá hàng tăng, ④ nói hôm qua đi chợ — không nêu thứ định mua. Cụm then chốt: 무엇을 사려고 해요? = định mua gì; 새 신발 = giày mới."
      },
      {
        script: [{ s: "A", t: "언제 고향에 돌아가요?" }],
        q: "다음을 듣고 알맞은 대답을 고르십시오.",
        options: ["고향 음식이 그리워요.", "비행기 표를 샀어요.", "다음 달에 돌아가요.", "가족이 고향에 살아요."],
        answer: 2,
        explain: "Kịch bản: 언제 고향에 돌아가요? = Khi nào bạn về quê? Hỏi thời gian (언제): ③ Tháng sau tôi về. ① nói nhớ món quê, ② nói đã mua vé máy bay, ④ nói gia đình sống ở quê — không trả lời khi nào về. Cụm then chốt: 언제 돌아가요? = khi nào về; 다음 달 = tháng sau."
      },
      {
        script: [{ s: "A", t: "한국 음식을 먹을 수 있어요?" }],
        q: "다음을 듣고 알맞은 대답을 고르십시오.",
        options: ["한국 식당이 많아요.", "네, 매운 음식도 잘 먹어요.", "김치를 만들었어요.", "음식 값이 싸요."],
        answer: 1,
        explain: "Kịch bản: 한국 음식을 먹을 수 있어요? = Bạn có ăn được món Hàn không? Trả lời khả năng: ② Vâng, món cay tôi cũng ăn tốt. ① nói nhiều nhà hàng Hàn, ③ nói đã làm kim chi, ④ nói giá đồ ăn rẻ — không trả lời ăn được hay không. Cụm then chốt: 먹을 수 있어요? = ăn được không; 매운 음식도 잘 먹어요 = món cay cũng ăn tốt."
      },
      {
        script: [{ s: "A", t: "어디에서 태어났어요?" }],
        q: "다음을 듣고 알맞은 대답을 고르십시오.",
        options: ["지금 서울에 살아요.", "고향이 그립습니다.", "가족과 함께 살아요.", "부산에서 태어났어요."],
        answer: 3,
        explain: "Kịch bản: 어디에서 태어났어요? = Bạn sinh ra ở đâu? Hỏi nơi sinh (어디): ④ Tôi sinh ra ở Busan. ① nói nơi đang sống, ② nói nhớ quê, ③ nói sống cùng gia đình — không trả lời nơi sinh. Cụm then chốt: 어디에서 태어났어요? = sinh ra ở đâu; 부산에서 = ở Busan."
      },
      {
        script: [{ s: "A", t: "왜 창문을 열었어요?" }],
        q: "다음을 듣고 알맞은 대답을 고르십시오.",
        options: ["방이 더워서 열었어요.", "창문이 커요.", "밖이 시끄러워요.", "창문을 닦았어요."],
        answer: 0,
        explain: "Kịch bản: 왜 창문을 열었어요? = Vì sao bạn mở cửa sổ? Hỏi lý do (왜): ① Phòng nóng nên tôi mở. ② nói cửa sổ to, ③ nói bên ngoài ồn (lý do đóng cửa), ④ nói đã lau cửa sổ — không phải lý do mở. Cụm then chốt: 왜 열었어요? = vì sao mở; 더워서 = vì nóng."
      },
      {
        script: [{ s: "A", t: "올해 몇 살이에요?" }],
        q: "다음을 듣고 알맞은 대답을 고르십시오.",
        options: ["생일이 지났어요.", "동생보다 나이가 많아요.", "스물세 살이에요.", "대학교에 다녀요."],
        answer: 2,
        explain: "Kịch bản: 올해 몇 살이에요? = Năm nay bạn bao nhiêu tuổi? Trả lời số tuổi: ③ Tôi hai mươi ba tuổi. ① nói sinh nhật đã qua, ② nói lớn tuổi hơn em, ④ nói đang học đại học — không cho biết tuổi cụ thể. Cụm then chốt: 몇 살 = bao nhiêu tuổi; 스물세 살 = hai mươi ba tuổi."
      },
      {
        script: [{ s: "A", t: "이 우산은 누구 거예요?" }],
        q: "다음을 듣고 알맞은 대답을 고르십시오.",
        options: ["우산이 젖었어요.", "비가 많이 와요.", "우산을 빌렸어요.", "민수 씨 거예요."],
        answer: 3,
        explain: "Kịch bản: 이 우산은 누구 거예요? = Cái ô này của ai? Hỏi chủ sở hữu (누구): ④ Là của anh Minsu. ① nói ô bị ướt, ② nói trời mưa nhiều, ③ nói đã mượn ô — không trả lời của ai. Cụm then chốt: 누구 거예요? = của ai; 민수 씨 거 = của anh Minsu."
      },
      {
        script: [{ s: "A", t: "오늘 저녁에 뭐 먹을 거예요?" }],
        q: "다음을 듣고 알맞은 대답을 고르십시오.",
        options: ["비빔밥을 먹을 거예요.", "어제 저녁을 늦게 먹었어요.", "식당이 붐벼요.", "요리하는 것을 좋아해요."],
        answer: 0,
        explain: "Kịch bản: 오늘 저녁에 뭐 먹을 거예요? = Tối nay bạn sẽ ăn gì? Trả lời món sẽ ăn: ① Tôi sẽ ăn cơm trộn bibimbap. ② nói bữa tối hôm qua, ③ nói nhà hàng đông, ④ nói thích nấu ăn — không nêu món tối nay. Cụm then chốt: 뭐 먹을 거예요? = sẽ ăn gì; 비빔밥 = cơm trộn bibimbap."
      },
      {
        script: [{ s: "A", t: "어디에 가고 싶어요?" }],
        q: "다음을 듣고 알맞은 대답을 고르십시오.",
        options: ["제주도에 가고 싶어요.", "여행을 자주 가요.", "사진을 많이 찍었어요.", "비행기를 타 봤어요."],
        answer: 0,
        explain: "Kịch bản: 어디에 가고 싶어요? = Bạn muốn đi đâu? Hỏi địa điểm mong muốn (어디): ① Tôi muốn đi đảo Jeju. ② nói hay đi du lịch, ③ nói đã chụp nhiều ảnh, ④ nói đã từng đi máy bay — không nêu nơi muốn đến. Cụm then chốt: 어디에 가고 싶어요? = muốn đi đâu; 제주도 = đảo Jeju."
      },
      {
        script: [{ s: "A", t: "오늘 왜 기분이 좋아요?" }],
        q: "다음을 듣고 알맞은 대답을 고르십시오.",
        options: ["친구가 기분이 좋아요.", "음악 소리가 커요.", "시험을 잘 봤어요.", "날씨를 확인했어요."],
        answer: 2,
        explain: "Kịch bản: 오늘 왜 기분이 좋아요? = Hôm nay vì sao bạn vui thế? Hỏi lý do (왜): ③ Tôi làm bài kiểm tra tốt. ① nói bạn của mình vui, ② nói tiếng nhạc lớn, ④ nói đã kiểm tra thời tiết — không phải lý do bản thân vui; chỉ ③ nêu kết quả tốt khiến tâm trạng vui. Cụm then chốt: 왜 기분이 좋아요? = vì sao vui; 시험을 잘 봤어요 = làm bài kiểm tra tốt."
      },
      {
        script: [{ s: "A", t: "이 컴퓨터를 사용해도 돼요?" }],
        q: "다음을 듣고 알맞은 대답을 고르십시오.",
        options: ["컴퓨터를 새로 샀어요.", "네, 사용해도 돼요.", "컴퓨터로 영화를 봐요.", "책상 위에 컴퓨터가 있어요."],
        answer: 1,
        explain: "Kịch bản: 이 컴퓨터를 사용해도 돼요? = Tôi dùng máy tính này được không? Trả lời cho phép: ② Vâng, bạn dùng được. ① nói máy mới mua, ③ nói dùng máy xem phim, ④ nói vị trí máy — không trả lời được dùng hay không. Cụm then chốt: 사용해도 돼요? = dùng được không (xin phép); 네, 사용해도 돼요 = vâng, dùng được."
      },
      {
        script: [{ s: "A", t: "언제부터 한국에 살았어요?" }],
        q: "다음을 듣고 알맞은 대답을 고르십시오.",
        options: ["한국 생활이 편해요.", "집이 역 근처예요.", "한국 친구가 많아요.", "이 년 전부터 살았어요."],
        answer: 3,
        explain: "Kịch bản: 언제부터 한국에 살았어요? = Bạn sống ở Hàn Quốc từ khi nào? Trả lời mốc thời gian bắt đầu: ④ Tôi sống từ hai năm trước. ① nói cuộc sống tiện, ② nói vị trí nhà, ③ nói nhiều bạn Hàn — không trả lời từ khi nào. Cụm then chốt: 언제부터 = từ khi nào; 이 년 전부터 = từ hai năm trước."
      },
      {
        script: [{ s: "A", t: "무슨 일을 하세요?" }],
        q: "다음을 듣고 알맞은 대답을 고르십시오.",
        options: ["일이 바빠요.", "학교에서 학생들을 가르쳐요.", "아침에 회사에 가요.", "주말에 쉽니다."],
        answer: 1,
        explain: "Kịch bản: 무슨 일을 하세요? = Anh/chị làm nghề gì ạ? Trả lời công việc: ② Tôi dạy học sinh ở trường. ① nói công việc bận, ③ nói sáng đi làm, ④ nói cuối tuần nghỉ — không nêu nghề nghiệp. Cụm then chốt: 무슨 일을 하세요? = làm nghề gì ạ; 가르쳐요 = dạy."
      },
      {
        script: [{ s: "A", t: "이 식당을 어떻게 알았어요?" }],
        q: "다음을 듣고 알맞은 대답을 고르십시오.",
        options: ["음식이 맛있어요.", "식당이 넓고 깨끗해요.", "친구가 소개해 줬어요.", "자주 오는 식당이에요."],
        answer: 2,
        explain: "Kịch bản: 이 식당을 어떻게 알았어요? = Bạn biết nhà hàng này bằng cách nào? Hỏi cách biết đến (어떻게): ③ Bạn tôi giới thiệu cho. ① khen món ngon, ② khen nhà hàng rộng và sạch, ④ nói hay đến đây — không trả lời biết bằng cách nào. Cụm then chốt: 어떻게 알았어요? = biết bằng cách nào; 소개해 줬어요 = đã giới thiệu cho."
      },
      {
        script: [{ s: "A", t: "내일 비가 올까요?" }],
        q: "다음을 듣고 알맞은 대답을 고르십시오.",
        options: ["창문을 닫았어요.", "네, 오후부터 비가 올 거예요.", "비가 그쳤어요.", "날씨가 추워졌어요."],
        answer: 1,
        explain: "Kịch bản: 내일 비가 올까요? = Ngày mai trời có mưa không nhỉ? Trả lời dự báo: ② Vâng, từ chiều mai trời sẽ mưa. ① nói đã đóng cửa sổ, ③ nói mưa đã tạnh (hiện tại), ④ nói trời lạnh hơn — không trả lời dự báo ngày mai. Cụm then chốt: 비가 올까요? = trời có mưa không nhỉ; 오후부터 = từ buổi chiều."
      },
      {
        script: [{ s: "A", t: "이 옷 어디에서 샀어요?" }],
        q: "다음을 듣고 알맞은 대답을 고르십시오.",
        options: ["옷이 잘 맞아요.", "어제 샀어요.", "백화점에서 샀어요.", "값이 싸요."],
        answer: 2,
        explain: "Kịch bản: 이 옷 어디에서 샀어요? = Bạn mua bộ đồ này ở đâu? Hỏi địa điểm mua (어디): ③ Tôi mua ở trung tâm thương mại. ① nói đồ vừa, ② trả lời thời gian mua, ④ nói giá rẻ — không trả lời mua ở đâu. Cụm then chốt: 어디에서 샀어요? = mua ở đâu; 백화점 = trung tâm thương mại."
      },
      {
        script: [{ s: "A", t: "왜 전화를 안 받았어요?" }],
        q: "다음을 듣고 알맞은 대답을 고르십시오.",
        options: ["전화기가 책상 위에 있어요.", "전화를 걸었어요.", "회의 중이어서 못 받았어요.", "전화기가 예뻐요."],
        answer: 2,
        explain: "Kịch bản: 왜 전화를 안 받았어요? = Vì sao bạn không nghe điện thoại? Hỏi lý do (왜): ③ Vì đang họp nên tôi không nghe được. ① nói điện thoại ở trên bàn, ② nói đã gọi điện, ④ khen điện thoại đẹp — không phải lý do không nghe máy. Cụm then chốt: 왜 안 받았어요? = vì sao không nghe máy; 회의 중이어서 = vì đang họp."
      },
      {
        script: [{ s: "A", t: "보통 몇 시에 일어나요?" }],
        q: "다음을 듣고 알맞은 대답을 고르십시오.",
        options: ["아침 여섯 시에 일어나요.", "일찍 자는 편이에요.", "알람을 맞췄어요.", "아침을 꼭 먹어요."],
        answer: 0,
        explain: "Kịch bản: 보통 몇 시에 일어나요? = Thường bạn dậy lúc mấy giờ? Trả lời giờ thức dậy: ① Tôi dậy lúc sáu giờ sáng. ② nói thói quen ngủ sớm, ③ nói đã đặt báo thức, ④ nói luôn ăn sáng — không cho biết giờ dậy. Cụm then chốt: 보통 몇 시에 일어나요? = thường dậy lúc mấy giờ; 여섯 시 = sáu giờ."
      },
      {
        script: [{ s: "A", t: "누구와 여행을 가요?" }],
        q: "다음을 듣고 알맞은 대답을 고르십시오.",
        options: ["기차로 여행해요.", "가족과 함께 가요.", "여행 가방을 쌌어요.", "사진을 찍을 거예요."],
        answer: 1,
        explain: "Kịch bản: 누구와 여행을 가요? = Bạn đi du lịch với ai? Hỏi người đi cùng (누구): ② Tôi đi cùng gia đình. ① nói phương tiện, ③ nói đã xếp vali, ④ nói sẽ chụp ảnh — không trả lời đi với ai. Cụm then chốt: 누구와 = với ai; 가족과 함께 = cùng gia đình."
      },
      {
        script: [{ s: "A", t: "이 문제를 이해했어요?" }],
        q: "다음을 듣고 알맞은 대답을 고르십시오.",
        options: ["문제가 많아요.", "책을 읽었어요.", "선생님께 물어봤어요.", "네, 이제 이해했어요."],
        answer: 3,
        explain: "Kịch bản: 이 문제를 이해했어요? = Bạn đã hiểu bài này chưa? Trả lời có/không về việc hiểu: ④ Vâng, giờ tôi hiểu rồi. ① nói nhiều bài tập, ② nói đã đọc sách, ③ nói đã hỏi giáo viên — không trả lời đã hiểu hay chưa. Cụm then chốt: 이해했어요? = đã hiểu chưa; 이제 이해했어요 = giờ đã hiểu rồi."
      },
      {
        script: [{ s: "A", t: "어디에 앉을까요?" }],
        q: "다음을 듣고 알맞은 대답을 고르십시오.",
        options: ["의자가 편해요.", "사람이 많아요.", "메뉴를 봤어요.", "창가 자리에 앉읍시다."],
        answer: 3,
        explain: "Kịch bản: 어디에 앉을까요? = Chúng ta ngồi ở đâu nhé? Hỏi địa điểm ngồi (어디): ④ Chúng ta ngồi chỗ cạnh cửa sổ nhé. ① khen ghế thoải mái, ② nói đông người, ③ nói đã xem thực đơn — không trả lời ngồi ở đâu. Cụm then chốt: 어디에 앉을까요? = ngồi ở đâu nhé; 창가 자리 = chỗ cạnh cửa sổ; 앉읍시다 = chúng ta ngồi nhé."
      },
      {
        script: [{ s: "A", t: "왜 한국 음식을 좋아해요?" }],
        q: "다음을 듣고 알맞은 대답을 고르십시오.",
        options: ["맛있고 건강에 좋아서요.", "한국 식당에 자주 가요.", "김치를 잘 먹어요.", "요리를 배우고 싶어요."],
        answer: 0,
        explain: "Kịch bản: 왜 한국 음식을 좋아해요? = Vì sao bạn thích món Hàn? Hỏi lý do (왜): ① Vì ngon và tốt cho sức khỏe. ② nói hay đến nhà hàng Hàn, ③ nói ăn kim chi tốt, ④ nói muốn học nấu ăn — không phải lý do thích món Hàn. Cụm then chốt: 왜 좋아해요? = vì sao thích; 건강에 좋아서요 = vì tốt cho sức khỏe."
      }
    ]
  };
})();
