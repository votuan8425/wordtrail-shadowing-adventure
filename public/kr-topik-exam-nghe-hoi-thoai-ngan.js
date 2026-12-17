// Luyện đề TOPIK I — Nghe: Nghe hội thoại ngắn
// Mỗi câu: { script:[{s,t}], q, options[4], answer (0-3), explain }
(function () {
  window.KR_TOPIK_EXAM = window.KR_TOPIK_EXAM || {};
  window.KR_TOPIK_EXAM["nghe-hoi-thoai-ngan"] = {
    id: "nghe-hoi-thoai-ngan",
    name: "Nghe: Hội thoại ngắn",
    range: "Phần Nghe",
    desc: "Nghe hội thoại ngắn của hai người và trả lời câu hỏi về nội dung.",
    tip: [
      "Đọc câu hỏi trước khi nghe để biết cần bắt thông tin gì: ai, ở đâu, khi nào, bao nhiêu.",
      "Chú ý con số, ngày giờ và từ phủ định (안, 못, -지 않다) — đáp án nhiễu hay đổi các chi tiết này.",
      "Nghe lượt thoại cuối kỹ nhất: quyết định/kết luận thường nằm ở cuối."
    ],
    questions: [
      {
        script: [
          { s: "A", t: "카페 아르바이트는 언제 해요?" },
          { s: "B", t: "주말에만 해요. 토요일하고 일요일 오후예요." },
          { s: "A", t: "평일에는 수업이 많아서 그렇죠?" }
        ],
        q: "다음을 듣고 질문에 답하십시오. 아르바이트는 언제 합니까?",
        options: ["평일 오후", "주말 오후", "평일 오전", "주말 오전"],
        answer: 1,
        explain: "Kịch bản: A: 카페 아르바이트는 언제 해요? (Bạn làm thêm ở quán cà phê khi nào?) B: 주말에만 해요. 토요일하고 일요일 오후예요. (Chỉ cuối tuần thôi. Chiều thứ Bảy và Chủ nhật.) A: 평일에는 수업이 많아서 그렇죠? (Ngày thường nhiều tiết học nên vậy đúng không?) → Đáp án ② 주말 오후. ① 평일 오후, ③ 평일 오전 đều sai vì chỉ làm 주말 (주말에만), không làm 평일 (ngày thường); ④ 주말 오전 sai buổi (chiều 오후, không phải sáng 오전). Cụm then chốt: 주말에만 = chỉ vào cuối tuần."
      },
      {
        script: [
          { s: "A", t: "강아지는 오늘 저녁에 누가 산책시켜요?" },
          { s: "B", t: "저는 회의가 늦게 끝나요. 오빠가 산책시켜 줄 수 있어요?" },
          { s: "A", t: "네, 제가 일곱 시에 산책시킬게요." }
        ],
        q: "다음을 듣고 질문에 답하십시오. 강아지는 누가 산책시킵니까?",
        options: ["오빠", "여자", "두 사람 같이", "아무도 안 시킵니다"],
        answer: 0,
        explain: "Kịch bản: A: 강아지는 오늘 저녁에 누가 산책시켜요? (Tối nay ai dắt chó đi dạo?) B: 저는 회의가 늦게 끝나요. 오빠가 산책시켜 줄 수 있어요? (Em họp kết thúc muộn. Anh dắt giúp được không?) A: 네, 제가 일곱 시에 산책시킬게요. (Được, 7 giờ anh dắt.) → Đáp án ① 오빠. ② 여자 bận họp kết thúc muộn nên không dắt được; ③ 두 사람 같이, ④ 아무도 안 시킵니다 đều không đúng với kịch bản. Cụm then chốt: 산책시키다 = dắt (chó) đi dạo; 늦게 끝나다 = kết thúc muộn."
      },
      {
        script: [
          { s: "A", t: "오늘 날씨가 어때요? 반팔을 입어도 돼요?" },
          { s: "B", t: "아침에는 추워요. 낮에는 따뜻해요." },
          { s: "A", t: "그럼 반팔 위에 얇은 점퍼를 입을게요." }
        ],
        q: "다음을 듣고 질문에 답하십시오. 무엇을 입기로 했습니까?",
        options: ["두꺼운 코트", "반팔과 얇은 점퍼", "긴팔만", "반팔만"],
        answer: 1,
        explain: "Kịch bản: A: 오늘 날씨가 어때요? 반팔을 입어도 돼요? (Thời tiết hôm nay thế nào? Mặc áo ngắn tay được không?) B: 아침에는 추워요. 낮에는 따뜻해요. (Sáng lạnh. Ban ngày ấm.) A: 그럼 반팔 위에 얇은 점퍼를 입을게요. (Vậy tôi mặc áo ngắn tay, khoác thêm áo jumper mỏng.) → Đáp án ② 반팔과 얇은 점퍼. ④ 반팔만 thiếu áo khoác; ① 두꺼운 코트, ③ 긴팔만 đều không được nhắc đến. Cụm then chốt: 얇은 = mỏng; 위에 입다 = mặc khoác bên ngoài."
      },
      {
        script: [
          { s: "A", t: "내일 소풍에 도시락은 누가 준비해요?" },
          { s: "B", t: "제가 김밥을 만들게요. 민수 씨는 과일을 가져오세요." },
          { s: "A", t: "네, 제가 사과하고 바나나를 가져갈게요." }
        ],
        q: "다음을 듣고 질문에 답하십시오. 민수 씨는 무엇을 가져갑니까?",
        options: ["김밥", "과일", "음료수", "과자"],
        answer: 1,
        explain: "Kịch bản: A: 내일 소풍에 도시락은 누가 준비해요? (Mai đi dã ngoại ai chuẩn bị cơm hộp?) B: 제가 김밥을 만들게요. 민수 씨는 과일을 가져오세요. (Tôi làm kimbap. Minsu mang trái cây nhé.) A: 네, 제가 사과하고 바나나를 가져갈게요. (Vâng, tôi mang táo và chuối.) → Đáp án ② 과일. ① 김밥 là phần của người nói B; ③ 음료수, ④ 과자 đều không được nhắc đến. Cụm then chốt: 준비하다 = chuẩn bị; 가져오다 = mang đến."
      },
      {
        script: [
          { s: "A", t: "한국어 수업은 몇 시에 시작해요?" },
          { s: "B", t: "오전 수업은 아홉 시, 오후 수업은 두 시에 시작해요." },
          { s: "A", t: "저는 오후 수업을 들을게요. 두 시 수업이요." }
        ],
        q: "다음을 듣고 질문에 답하십시오. 몇 시 수업을 듣기로 했습니까?",
        options: ["오후 두 시", "오전 아홉 시", "오후 아홉 시", "오전 두 시"],
        answer: 0,
        explain: "Kịch bản: A: 한국어 수업은 몇 시에 시작해요? (Lớp tiếng Hàn bắt đầu mấy giờ?) B: 오전 수업은 아홉 시, 오후 수업은 두 시에 시작해요. (Lớp sáng 9 giờ, lớp chiều 2 giờ.) A: 저는 오후 수업을 들을게요. 두 시 수업이요. (Tôi học lớp chiều, lớp 2 giờ.) → Đáp án ① 오후 두 시. ② 오전 아홉 시 là lớp sáng không chọn; ③ 오후 아홉 시, ④ 오전 두 시 đều ghép sai buổi/giờ. Cụm then chốt: 수업을 듣다 = học/ tham dự lớp."
      },
      {
        script: [
          { s: "A", t: "선생님께 꽃을 드릴까요, 책을 드릴까요?" },
          { s: "B", t: "선생님은 꽃가루 알레르기가 있어요. 책이 좋겠어요." },
          { s: "A", t: "그럼 예쁜 책을 살게요." }
        ],
        q: "다음을 듣고 질문에 답하십시오. 두 사람은 선생님께 무엇을 드립니까?",
        options: ["꽃", "케이크", "편지", "책"],
        answer: 3,
        explain: "Kịch bản: A: 선생님께 꽃을 드릴까요, 책을 드릴까요? (Tặng cô hoa hay sách?) B: 선생님은 꽃가루 알레르기가 있어요. 책이 좋겠어요. (Cô bị dị ứng phấn hoa. Sách thì tốt hơn.) A: 그럼 예쁜 책을 살게요. (Vậy tôi sẽ mua một cuốn sách đẹp.) → Đáp án ④ 책. ① 꽃 bị loại vì dị ứng phấn hoa; ② 케이크, ③ 편지 đều không được nhắc đến. Cụm then chốt: 알레르기가 있다 = bị dị ứng; 드리다 = tặng (kính ngữ)."
      },
      {
        script: [
          { s: "A", t: "민지 씨가 감기에 걸렸대요. 병문안 갈까요?" },
          { s: "B", t: "네. 과일을 사서 같이 가요. 꽃은 향이 강해서 안 좋아요." },
          { s: "A", t: "그럼 배하고 사과를 사요." }
        ],
        q: "다음을 듣고 질문에 답하십시오. 두 사람은 민지 씨에게 무엇을 사 갑니까?",
        options: ["꽃", "과일", "케이크", "책"],
        answer: 1,
        explain: "Kịch bản: A: 민지 씨가 감기에 걸렸대요. 병문안 갈까요? (Nghe nói Minji bị cảm. Đi thăm nhé?) B: 네. 과일을 사서 같이 가요. 꽃은 향이 강해서 안 좋아요. (Ừ. Mua trái cây cùng đi. Hoa mùi nồng nên không tốt.) A: 그럼 배하고 사과를 사요. (Vậy mua lê và táo nhé.) → Đáp án ② 과일. ① 꽃 bị loại vì 향이 강해서 (mùi nồng); ③ 케이크, ④ 책 đều không được nhắc đến. Cụm then chốt: 감기에 걸리다 = bị cảm; 병문안 = thăm người ốm."
      },
      {
        script: [
          { s: "A", t: "김치찌개 하나 주세요. 맵지 않게 해 주세요." },
          { s: "B", t: "네. 밥은 두 공기 드릴까요?" },
          { s: "A", t: "아니요, 밥은 한 공기만 주세요." }
        ],
        q: "다음을 듣고 질문에 답하십시오. 밥은 몇 공기 주문했습니까?",
        options: ["밥 두 공기", "밥 세 공기", "밥 네 공기", "밥 한 공기"],
        answer: 3,
        explain: "Kịch bản: A: 김치찌개 하나 주세요. 맵지 않게 해 주세요. (Cho tôi một canh kimchi, làm đừng cay nhé.) B: 네. 밥은 두 공기 드릴까요? (Vâng. Cơm lấy hai bát nhé?) A: 아니요, 밥은 한 공기만 주세요. (Không, cơm chỉ một bát thôi.) → Đáp án ④ 밥 한 공기 (공기 = bát cơm, lượng từ đúng cho cơm). ① 밥 두 공기 là lời đề nghị của nhân viên bị từ chối bằng 아니요; ② 밥 세 공기, ③ 밥 네 공기 đều không được nhắc đến. Cụm then chốt: 맵지 않게 = đừng cay / không cay."
      },
      {
        script: [
          { s: "A", t: "박물관은 월요일에 열어요?" },
          { s: "B", t: "아니요, 월요일은 쉬는 날이에요. 화요일부터 열어요." },
          { s: "A", t: "그럼 화요일에 갈게요." }
        ],
        q: "다음을 듣고 질문에 답하십시오. 박물관에는 언제 갑니까?",
        options: ["월요일", "화요일", "수요일", "일요일"],
        answer: 1,
        explain: "Kịch bản: A: 박물관은 월요일에 열어요? (Bảo tàng thứ Hai có mở không?) B: 아니요, 월요일은 쉬는 날이에요. 화요일부터 열어요. (Không, thứ Hai là ngày nghỉ. Mở từ thứ Ba.) A: 그럼 화요일에 갈게요. (Vậy tôi đi thứ Ba.) → Đáp án ② 화요일. ① 월요일 là ngày đóng cửa (쉬는 날); ③ 수요일, ④ 일요일 đều không được nhắc đến. Cụm then chốt: 쉬는 날 = ngày nghỉ/đóng cửa."
      },
      {
        script: [
          { s: "A", t: "이가 아파서 내일 치과에 가려고 해요." },
          { s: "B", t: "예약했어요? 그 치과는 사람이 많아요." },
          { s: "A", t: "네, 내일 오전 열 시로 예약했어요." }
        ],
        q: "다음을 듣고 질문에 답하십시오. 내일 어디에 갑니까?",
        options: ["약국", "미용실", "치과", "학교"],
        answer: 2,
        explain: "Kịch bản: A: 이가 아파서 내일 치과에 가려고 해요. (Tôi đau răng nên định mai đi nha khoa.) B: 예약했어요? 그 치과는 사람이 많아요. (Bạn đặt hẹn chưa? Nha khoa đó đông người lắm.) A: 네, 내일 오전 열 시로 예약했어요. (Rồi, tôi hẹn 10 giờ sáng mai.) → Đáp án ③ 치과 (nha khoa). ① 약국 (hiệu thuốc) gần chủ đề sức khỏe nhưng không được nhắc; ② 미용실 (tiệm tóc) và ④ 학교 (trường học) không liên quan. Cụm then chốt: 이가 아프다 = đau răng; 예약하다 = đặt hẹn."
      },
      {
        script: [
          { s: "A", t: "수영장에 갈 때 수건을 가져가야 해요?" },
          { s: "B", t: "수건은 거기에서 빌릴 수 있어요. 수영복만 가져오세요." },
          { s: "A", t: "네, 수영복만 챙길게요." }
        ],
        q: "다음을 듣고 질문에 답하십시오. 무엇을 가져가기로 했습니까?",
        options: ["수영복", "수건", "수영복과 수건", "아무것도 안 가져갑니다"],
        answer: 0,
        explain: "Kịch bản: A: 수영장에 갈 때 수건을 가져가야 해요? (Đi bể bơi có cần mang khăn không?) B: 수건은 거기에서 빌릴 수 있어요. 수영복만 가져오세요. (Khăn thuê được ở đó. Chỉ mang đồ bơi thôi.) A: 네, 수영복만 챙길게요. (Vâng, tôi chỉ mang đồ bơi.) → Đáp án ① 수영복. ② 수건, ③ 수영복과 수건 đều sai vì khăn thuê tại chỗ; ④ 아무것도 안 가져갑니다 sai vì vẫn mang đồ bơi. Cụm then chốt: 챙기다 = chuẩn bị mang theo; -만 = chỉ."
      },
      {
        script: [
          { s: "A", t: "자전거를 빌리고 싶어요. 한 시간에 얼마예요?" },
          { s: "B", t: "한 시간에 삼천 원이에요. 신분증이 필요해요." },
          { s: "A", t: "두 시간 빌릴게요. 여기 신분증이요." }
        ],
        q: "다음을 듣고 질문에 답하십시오. 얼마를 내야 합니까?",
        options: ["삼천 원", "사천 원", "오천 원", "육천 원"],
        answer: 3,
        explain: "Kịch bản: A: 자전거를 빌리고 싶어요. 한 시간에 얼마예요? (Tôi muốn thuê xe đạp. Một giờ bao nhiêu?) B: 한 시간에 삼천 원이에요. 신분증이 필요해요. (Một giờ 3.000 won. Cần giấy tờ tùy thân.) A: 두 시간 빌릴게요. 여기 신분증이요. (Tôi thuê hai giờ. Giấy tờ đây ạ.) → Đáp án ④ 육천 원 — 3.000 × 2 giờ. ① 삼천 원 là giá một giờ; ② 사천 원, ③ 오천 원 đều tính sai. Cụm then chốt: 빌리다 = thuê/mượn; 신분증 = giấy tờ tùy thân."
      },
      {
        script: [
          { s: "A", t: "공항까지 버스로 갈까요, 지하철로 갈까요?" },
          { s: "B", t: "지금 길이 막혀서 버스는 느려요. 지하철이 빨라요." },
          { s: "A", t: "그럼 지하철을 탑시다." }
        ],
        q: "다음을 듣고 질문에 답하십시오. 두 사람은 무엇으로 공항에 갑니까?",
        options: ["지하철", "버스", "택시", "기차"],
        answer: 0,
        explain: "Kịch bản: A: 공항까지 버스로 갈까요, 지하철로 갈까요? (Đến sân bay đi xe buýt hay tàu điện ngầm?) B: 지금 길이 막혀서 버스는 느려요. 지하철이 빨라요. (Giờ đường tắc nên xe buýt chậm. Tàu điện ngầm nhanh hơn.) A: 그럼 지하철을 탑시다. (Vậy đi tàu điện ngầm thôi.) → Đáp án ① 지하철. ② 버스 bị loại vì 길이 막혀서 (đường tắc); ③ 택시, ④ 기차 đều không được nhắc đến. Cụm then chốt: 길이 막히다 = đường bị tắc."
      },
      {
        script: [
          { s: "A", t: "오늘 부엌 청소는 누가 해요?" },
          { s: "B", t: "민준 씨, 제가 어제 했으니까 오늘은 민준 씨가 해 주세요." },
          { s: "A", t: "알겠어요. 저녁 먹고 바로 할게요." }
        ],
        q: "다음을 듣고 질문에 답하십시오. 오늘 부엌 청소는 누가 합니까?",
        options: ["민준 씨", "어제 청소한 사람", "두 사람 같이", "아무도 안 합니다"],
        answer: 0,
        explain: "Kịch bản: A: 오늘 부엌 청소는 누가 해요? (Hôm nay ai dọn bếp?) B: 민준 씨, 제가 어제 했으니까 오늘은 민준 씨가 해 주세요. (Minjun, hôm qua tôi làm rồi nên hôm nay Minjun làm nhé.) A: 알겠어요. 저녁 먹고 바로 할게요. (Được. Ăn tối xong tôi làm ngay.) → Đáp án ① 민준 씨. ② 어제 청소한 사람 là người nói B, hôm nay không làm nữa (어제 했으니까 = vì hôm qua đã làm); ③ 두 사람 같이, ④ 아무도 안 합니다 đều không đúng với kịch bản. Cụm then chốt: -니까 = vì... nên. 부엌 đọc là [부억]."
      },
      {
        script: [
          { s: "A", t: "봉사 활동은 어디에서 해요?" },
          { s: "B", t: "작년에는 도서관에서 했는데 올해는 양로원에서 해요." },
          { s: "A", t: "그럼 올해는 양로원으로 가면 돼요?" }
        ],
        q: "다음을 듣고 질문에 답하십시오. 올해 봉사 활동은 어디에서 합니까?",
        options: ["도서관", "병원", "학교", "양로원"],
        answer: 3,
        explain: "Kịch bản: A: 봉사 활동은 어디에서 해요? (Hoạt động tình nguyện ở đâu?) B: 작년에는 도서관에서 했는데 올해는 양로원에서 해요. (Năm ngoái ở thư viện, năm nay ở viện dưỡng lão.) A: 그럼 올해는 양로원으로 가면 돼요? (Vậy năm nay đến viện dưỡng lão là được à?) → Đáp án ④ 양로원. ① 도서관 là địa điểm năm ngoái (작년); ② 병원, ③ 학교 đều không được nhắc đến. Cụm then chốt: 작년 ≠ 올해 (năm ngoái ≠ năm nay); 봉사 활동 = hoạt động tình nguyện."
      },
      {
        script: [
          { s: "A", t: "콘서트 표가 얼마예요?" },
          { s: "B", t: "원래 육만 원인데 학생은 만 원 더 싸요." },
          { s: "A", t: "저는 학생이에요. 학생 표 한 장 주세요." }
        ],
        q: "다음을 듣고 질문에 답하십시오. 표는 얼마에 삽니까?",
        options: ["사만 원", "육만 원", "오만 원", "칠만 원"],
        answer: 2,
        explain: "Kịch bản: A: 콘서트 표가 얼마예요? (Vé hòa nhạc bao nhiêu?) B: 원래 육만 원인데 학생은 만 원 더 싸요. (Vốn 60.000 won nhưng học sinh rẻ hơn 10.000.) A: 저는 학생이에요. 학생 표 한 장 주세요. (Tôi là học sinh. Cho tôi một vé học sinh.) → Đáp án ③ 오만 원 — kịch bản không nói thẳng giá cuối, phải tự tính 60.000 − 10.000 = 50.000. ② 육만 원 là giá gốc chưa giảm; ① 사만 원, ④ 칠만 원 đều tính sai. Cụm then chốt: 만 원 더 싸요 = rẻ hơn 10.000 won."
      },
      {
        script: [
          { s: "A", t: "회의는 몇 층에서 해요?" },
          { s: "B", t: "원래 삼 층이었는데 오늘은 오 층 회의실로 바뀌었어요." },
          { s: "A", t: "알겠어요. 오 층으로 갈게요." }
        ],
        q: "다음을 듣고 질문에 답하십시오. 오늘 회의는 어디에서 합니까?",
        options: ["이 층 회의실", "삼 층 회의실", "사 층 회의실", "오 층 회의실"],
        answer: 3,
        explain: "Kịch bản: A: 회의는 몇 층에서 해요? (Cuộc họp ở tầng mấy?) B: 원래 삼 층이었는데 오늘은 오 층 회의실로 바뀌었어요. (Vốn ở tầng 3 nhưng hôm nay đổi sang phòng họp tầng 5.) A: 알겠어요. 오 층으로 갈게요. (Tôi hiểu rồi. Tôi sẽ lên tầng 5.) → Đáp án ④ 오 층 회의실. ② 삼 층 회의실 là địa điểm cũ đã bị đổi (바뀌었어요); ① 이 층 회의실, ③ 사 층 회의실 đều không được nhắc đến. Cụm then chốt: 원래 = vốn dĩ, ban đầu; 바뀌다 = thay đổi."
      },
      {
        script: [
          { s: "A", t: "주말에 이사하는데 도와줄 수 있어요?" },
          { s: "B", t: "토요일은 회사에 가요. 일요일 오전은 시간이 있어요." },
          { s: "A", t: "그럼 일요일 오전에 와 주세요." }
        ],
        q: "다음을 듣고 질문에 답하십시오. 언제 도와주기로 했습니까?",
        options: ["토요일 오전", "토요일 오후", "일요일 오전", "일요일 오후"],
        answer: 2,
        explain: "Kịch bản: A: 주말에 이사하는데 도와줄 수 있어요? (Cuối tuần tôi chuyển nhà, bạn giúp được không?) B: 토요일은 회사에 가요. 일요일 오전은 시간이 있어요. (Thứ Bảy tôi đi làm. Sáng Chủ nhật tôi rảnh.) A: 그럼 일요일 오전에 와 주세요. (Vậy sáng Chủ nhật đến nhé.) → Đáp án ③ 일요일 오전. ① 토요일 오전, ② 토요일 오후 đều là thứ Bảy, ngày bận công ty; ④ 일요일 오후 sai buổi (rảnh sáng 오전). Cụm then chốt: 이사하다 = chuyển nhà; 도와주다 = giúp đỡ."
      },
      {
        script: [
          { s: "A", t: "오늘 축구 경기는 해요? 비가 많이 와요." },
          { s: "B", t: "오늘 경기는 취소됐어요. 다음 주 토요일에 해요." },
          { s: "A", t: "아쉽네요. 다음 주에 만나요." }
        ],
        q: "다음을 듣고 질문에 답하십시오. 축구 경기는 언제 합니까?",
        options: ["오늘", "내일", "이번 주 토요일", "다음 주 토요일"],
        answer: 3,
        explain: "Kịch bản: A: 오늘 축구 경기는 해요? 비가 많이 와요. (Hôm nay có đá bóng không? Mưa nhiều quá.) B: 오늘 경기는 취소됐어요. 다음 주 토요일에 해요. (Trận hôm nay bị hủy. Đá vào thứ Bảy tuần sau.) A: 아쉽네요. 다음 주에 만나요. (Tiếc thật. Tuần sau gặp nhé.) → Đáp án ④ 다음 주 토요일. ① 오늘 bị 취소됐어요 (hủy); ③ 이번 주 토요일 sai tuần; ② 내일 không được nhắc đến. Cụm then chốt: 취소되다 = bị hủy; 아쉽다 = tiếc."
      },
      {
        script: [
          { s: "A", t: "수진 씨 생일에 뭘 선물할까요?" },
          { s: "B", t: "수진 씨는 책을 좋아해요. 소설책 어때요?" },
          { s: "A", t: "좋아요. 내일 서점에서 같이 사요." }
        ],
        q: "다음을 듣고 질문에 답하십시오. 두 사람은 수진 씨에게 무엇을 선물합니까?",
        options: ["소설책", "꽃", "케이크", "가방"],
        answer: 0,
        explain: "Kịch bản: A: 수진 씨 생일에 뭘 선물할까요? (Sinh nhật Sujin tặng gì nhỉ?) B: 수진 씨는 책을 좋아해요. 소설책 어때요? (Sujin thích sách. Sách tiểu thuyết thì sao?) A: 좋아요. 내일 서점에서 같이 사요. (Được. Mai cùng mua ở hiệu sách nhé.) → Đáp án ① 소설책. ② 꽃, ③ 케이크, ④ 가방 là quà sinh nhật thường gặp nhưng không được nhắc. Cụm then chốt: 선물하다 = tặng quà; 서점 = hiệu sách."
      },
      {
        script: [
          { s: "A", t: "내일 등산 갈 때 뭘 신을 거예요?" },
          { s: "B", t: "운동화는 미끄러워요. 등산화를 신을 거예요." },
          { s: "A", t: "물도 꼭 가져가세요." }
        ],
        q: "다음을 듣고 질문에 답하십시오. 무엇을 신기로 했습니까?",
        options: ["등산화", "운동화", "구두", "샌들"],
        answer: 0,
        explain: "Kịch bản: A: 내일 등산 갈 때 뭘 신을 거예요? (Mai leo núi bạn đi giày gì?) B: 운동화는 미끄러워요. 등산화를 신을 거예요. (Giày thể thao trơn. Tôi đi giày leo núi.) A: 물도 꼭 가져가세요. (Nhớ mang nước nữa nhé.) → Đáp án ① 등산화. ② 운동화 bị loại vì 미끄러워요 (trơn); ③ 구두, ④ 샌들 đều không được nhắc đến. Cụm then chốt: 등산 = leo núi; 미끄럽다 = trơn."
      },
      {
        script: [
          { s: "A", t: "저녁에 떡볶이를 만들까요? 떡이 있어요?" },
          { s: "B", t: "떡은 있는데 고추장이 없어요." },
          { s: "A", t: "그럼 제가 마트에서 고추장을 사 올게요." }
        ],
        q: "다음을 듣고 질문에 답하십시오. 마트에서 무엇을 사 오기로 했습니까?",
        options: ["떡", "양파", "계란", "고추장"],
        answer: 3,
        explain: "Kịch bản: A: 저녁에 떡볶이를 만들까요? 떡이 있어요? (Tối làm tteokbokki nhé? Có bánh gạo không?) B: 떡은 있는데 고추장이 없어요. (Bánh gạo thì có nhưng không có tương ớt.) A: 그럼 제가 마트에서 고추장을 사 올게요. (Vậy tôi đi siêu thị mua tương ớt.) → Đáp án ④ 고추장. ① 떡 đã có ở nhà (있는데); ② 양파, ③ 계란 đều không được nhắc đến. Cụm then chốt: -은/는 있는데 -이/가 없어요 = có... nhưng không có..."
      },
      {
        script: [
          { s: "A", t: "베트남으로 소포를 보내고 싶어요." },
          { s: "B", t: "빠른 우편은 사흘 걸리고 보통 우편은 일주일 걸려요." },
          { s: "A", t: "급해서 빠른 우편으로 보낼게요." }
        ],
        q: "다음을 듣고 질문에 답하십시오. 소포는 며칠 걸립니까?",
        options: ["하루", "이틀", "사흘", "일주일"],
        answer: 2,
        explain: "Kịch bản: A: 베트남으로 소포를 보내고 싶어요. (Tôi muốn gửi bưu kiện về Việt Nam.) B: 빠른 우편은 사흘 걸리고 보통 우편은 일주일 걸려요. (Thư nhanh mất 3 ngày, thư thường mất một tuần.) A: 급해서 빠른 우편으로 보낼게요. (Gấp nên tôi gửi thư nhanh.) → Đáp án ③ 사흘. ④ 일주일 là thư thường không chọn; ① 하루, ② 이틀 đều không được nhắc đến. Cụm then chốt: 급하다 = gấp; 소포 = bưu kiện."
      },
      {
        script: [
          { s: "A", t: "밖에 비가 와요? 우산을 가져가야 해요?" },
          { s: "B", t: "지금은 안 와요. 하지만 오후에 비가 올 거예요." },
          { s: "A", t: "그럼 작은 우산을 가방에 넣을게요." }
        ],
        q: "다음을 듣고 질문에 답하십시오. 왜 우산을 가져가기로 했습니까?",
        options: ["지금 비가 와서", "오후에 비가 올 거라서", "우산이 작아서", "가방이 무거워서"],
        answer: 1,
        explain: "Kịch bản: A: 밖에 비가 와요? 우산을 가져가야 해요? (Ngoài trời có mưa không? Có cần mang ô không?) B: 지금은 안 와요. 하지만 오후에 비가 올 거예요. (Bây giờ không mưa. Nhưng chiều sẽ mưa.) A: 그럼 작은 우산을 가방에 넣을게요. (Vậy tôi bỏ ô nhỏ vào túi.) → Đáp án ② vì chiều sẽ mưa. ① 지금 비가 와서 sai vì 지금은 안 와요 (bây giờ không mưa); ③ 우산이 작아서, ④ 가방이 무거워서 đều là chi tiết phụ, không phải lý do. Cụm then chốt: -ㄹ 거예요 = sẽ..."
      },
      {
        script: [
          { s: "A", t: "지연 씨, 오늘 세 시에 도서관에서 같이 공부할까요?" },
          { s: "B", t: "세 시에는 수업이 있어요. 네 시 반은 어때요?" },
          { s: "A", t: "좋아요. 네 시 반에 도서관 앞에서 만나요." }
        ],
        q: "다음을 듣고 질문에 답하십시오. 두 사람은 몇 시에 만납니까?",
        options: ["세 시", "네 시", "네 시 반", "다섯 시 반"],
        answer: 2,
        explain: "Kịch bản: A: 지연 씨, 오늘 세 시에 도서관에서 같이 공부할까요? (Jiyeon, hôm nay 3 giờ cùng học ở thư viện nhé?) B: 세 시에는 수업이 있어요. 네 시 반은 어때요? (3 giờ tôi có tiết học. 4 giờ rưỡi thì sao?) A: 좋아요. 네 시 반에 도서관 앞에서 만나요. (Được. Gặp nhau lúc 4 giờ rưỡi trước thư viện nhé.) → Đáp án ③ 네 시 반. ① 세 시 là giờ A đề nghị nhưng B bận học; ② 네 시, ④ 다섯 시 반 đều không được nhắc đến. Cụm then chốt: 수업이 있어요 = có tiết học. 같이 đọc là [가치]."
      },
      {
        script: [
          { s: "A", t: "신발은 몇 층에서 팔아요?" },
          { s: "B", t: "신발은 이 층, 옷은 삼 층에서 팔아요." },
          { s: "A", t: "저는 신발을 사야 하니까 이 층으로 갈게요." }
        ],
        q: "다음을 듣고 질문에 답하십시오. 몇 층으로 갑니까?",
        options: ["이 층", "삼 층", "일 층", "사 층"],
        answer: 0,
        explain: "Kịch bản: A: 신발은 몇 층에서 팔아요? (Giày bán ở tầng mấy?) B: 신발은 이 층, 옷은 삼 층에서 팔아요. (Giày bán ở tầng 2, quần áo ở tầng 3.) A: 저는 신발을 사야 하니까 이 층으로 갈게요. (Tôi phải mua giày nên lên tầng 2.) → Đáp án ① 이 층. ② 삼 층 là tầng quần áo; ③ 일 층, ④ 사 층 đều không được nhắc đến. Cụm then chốt: -니까 = vì... nên (lý do)."
      },
      {
        script: [
          { s: "A", t: "이 운동화 검은색 있어요?" },
          { s: "B", t: "죄송합니다. 검은색은 없고 흰색만 있어요." },
          { s: "A", t: "그럼 흰색으로 주세요. 이백사십 사이즈요." }
        ],
        q: "다음을 듣고 질문에 답하십시오. 무엇을 사기로 했습니까?",
        options: ["흰색 운동화", "검은색 운동화", "흰색 구두", "검은색 가방"],
        answer: 0,
        explain: "Kịch bản: A: 이 운동화 검은색 있어요? (Đôi giày thể thao này có màu đen không?) B: 죄송합니다. 검은색은 없고 흰색만 있어요. (Xin lỗi, không có màu đen, chỉ có màu trắng.) A: 그럼 흰색으로 주세요. 이백사십 사이즈요. (Vậy cho tôi màu trắng, cỡ 240.) → Đáp án ① 흰색 운동화. ② 검은색 운동화 là màu bị phủ định (없고 = không có); ③ 흰색 구두, ④ 검은색 가방 đều đổi đồ vật. Cụm then chốt: -만 있어요 = chỉ có..."
      },
      {
        script: [
          { s: "A", t: "시험공부는 어디에서 해요? 집에서 해요?" },
          { s: "B", t: "집에서는 졸려요. 그래서 도서관에서 해요." },
          { s: "A", t: "저도 내일부터 도서관에 갈게요." }
        ],
        q: "다음을 듣고 질문에 답하십시오. 어디에서 시험공부를 합니까?",
        options: ["집", "카페", "도서관", "학교 교실"],
        answer: 2,
        explain: "Kịch bản: A: 시험공부는 어디에서 해요? 집에서 해요? (Bạn ôn thi ở đâu? Ở nhà à?) B: 집에서는 졸려요. 그래서 도서관에서 해요. (Ở nhà thì buồn ngủ. Nên tôi học ở thư viện.) A: 저도 내일부터 도서관에 갈게요. (Mai tôi cũng đến thư viện.) → Đáp án ③ 도서관. ① 집 là nơi bị loại vì 졸려요 (buồn ngủ); ② 카페, ④ 학교 교실 đều không được nhắc đến. Cụm then chốt: 그래서 = vì vậy, nên."
      },
      {
        script: [
          { s: "A", t: "부산에 기차로 가요? 몇 시 기차예요?" },
          { s: "B", t: "아침 일곱 시 기차예요. 그래서 일찍 일어나야 해요." },
          { s: "A", t: "그럼 오늘 밤 일찍 자세요." }
        ],
        q: "다음을 듣고 질문에 답하십시오. 몇 시 기차를 탑니까?",
        options: ["오전 여섯 시", "오전 일곱 시", "오전 여덟 시", "오후 일곱 시"],
        answer: 1,
        explain: "Kịch bản: A: 부산에 기차로 가요? 몇 시 기차예요? (Bạn đi Busan bằng tàu à? Tàu mấy giờ?) B: 아침 일곱 시 기차예요. 그래서 일찍 일어나야 해요. (Tàu 7 giờ sáng. Nên tôi phải dậy sớm.) A: 그럼 오늘 밤 일찍 자세요. (Vậy tối nay ngủ sớm nhé.) → Đáp án ② 오전 일곱 시 (7 giờ sáng). ① 오전 여섯 시, ③ 오전 여덟 시 đều đổi số giờ; ④ 오후 일곱 시 sai buổi vì 아침 = buổi sáng. Cụm then chốt: 일찍 일어나야 해요 = phải dậy sớm."
      },
      {
        script: [
          { s: "A", t: "제 우산을 못 찾겠어요. 어제 어디에 뒀을까요?" },
          { s: "B", t: "어제 식당에서 밥 먹을 때 의자 옆에 뒀어요." },
          { s: "A", t: "아, 맞아요. 식당에 전화해 볼게요." }
        ],
        q: "다음을 듣고 질문에 답하십시오. 우산은 어디에 두고 왔습니까?",
        options: ["집", "사무실", "식당", "버스"],
        answer: 2,
        explain: "Kịch bản: A: 제 우산을 못 찾겠어요. 어제 어디에 뒀을까요? (Tôi không tìm thấy ô. Hôm qua để ở đâu nhỉ?) B: 어제 식당에서 밥 먹을 때 의자 옆에 뒀어요. (Hôm qua lúc ăn ở nhà hàng bạn để cạnh ghế.) A: 아, 맞아요. 식당에 전화해 볼게요. (À đúng rồi. Tôi sẽ gọi cho nhà hàng.) → Đáp án ③ 식당. ① 집, ② 사무실, ④ 버스 đều không được nhắc đến. Cụm then chốt: 못 찾겠어요 = không tìm thấy; -ㄹ 때 = khi..."
      },
      {
        script: [
          { s: "A", t: "새 휴대폰은 무슨 색으로 살 거예요?" },
          { s: "B", t: "파란색이 예쁜데 재고가 없어요. 그래서 은색으로 살 거예요." },
          { s: "A", t: "은색도 깨끗해 보여요." }
        ],
        q: "다음을 듣고 질문에 답하십시오. 무슨 색 휴대폰을 사기로 했습니까?",
        options: ["파란색", "은색", "검은색", "흰색"],
        answer: 1,
        explain: "Kịch bản: A: 새 휴대폰은 무슨 색으로 살 거예요? (Điện thoại mới bạn mua màu gì?) B: 파란색이 예쁜데 재고가 없어요. 그래서 은색으로 살 거예요. (Màu xanh đẹp nhưng hết hàng. Nên tôi mua màu bạc.) A: 은색도 깨끗해 보여요. (Màu bạc trông cũng sạch đẹp.) → Đáp án ② 은색. ① 파란색 hết hàng (재고가 없어요); ③ 검은색, ④ 흰색 đều không được nhắc đến. Cụm then chốt: 재고 = hàng tồn kho."
      },
      {
        script: [
          { s: "A", t: "면접은 몇 시예요? 늦지 않게 가세요." },
          { s: "B", t: "오후 두 시예요. 한 시간 전에 출발할게요." },
          { s: "A", t: "좋아요. 옷은 정장을 입으세요." }
        ],
        q: "다음을 듣고 질문에 답하십시오. 몇 시에 출발하기로 했습니까?",
        options: ["오후 두 시", "오후 세 시", "오전 한 시", "오후 한 시"],
        answer: 3,
        explain: "Kịch bản: A: 면접은 몇 시예요? 늦지 않게 가세요. (Phỏng vấn mấy giờ? Đừng đi muộn nhé.) B: 오후 두 시예요. 한 시간 전에 출발할게요. (2 giờ chiều. Tôi xuất phát trước một tiếng.) A: 좋아요. 옷은 정장을 입으세요. (Tốt. Mặc vest nhé.) → Đáp án ④ 오후 한 시 — 2 giờ trừ 1 tiếng. ① 오후 두 시 là giờ phỏng vấn, không phải giờ xuất phát; ② 오후 세 시, ③ 오전 한 시 đều tính/ghép sai. Cụm then chốt: 면접 = phỏng vấn; 출발하다 = xuất phát."
      },
      {
        script: [
          { s: "A", t: "이 약은 하루에 몇 번 먹어요?" },
          { s: "B", t: "하루에 세 번, 밥 먹고 드세요." },
          { s: "A", t: "네, 아침 점심 저녁에 먹을게요." }
        ],
        q: "다음을 듣고 질문에 답하십시오. 약은 하루에 몇 번 먹습니까?",
        options: ["세 번", "한 번", "두 번", "네 번"],
        answer: 0,
        explain: "Kịch bản: A: 이 약은 하루에 몇 번 먹어요? (Thuốc này uống mấy lần một ngày?) B: 하루에 세 번, 밥 먹고 드세요. (Ba lần một ngày, uống sau khi ăn.) A: 네, 아침 점심 저녁에 먹을게요. (Vâng, tôi uống sáng, trưa, tối.) → Đáp án ① 세 번 — khớp ba bữa sáng/trưa/tối. ② 한 번, ③ 두 번, ④ 네 번 đều đổi số lần. Cụm then chốt: 밥 먹고 = sau khi ăn cơm."
      },
      {
        script: [
          { s: "A", t: "시청에 가는 버스는 어디에서 타요?" },
          { s: "B", t: "길 건너편 정류장에서 타세요. 이쪽 정류장은 반대 방향이에요." },
          { s: "A", t: "그럼 길을 건너갈게요." }
        ],
        q: "다음을 듣고 질문에 답하십시오. 어디에서 버스를 타기로 했습니까?",
        options: ["길 건너편 정류장", "이쪽 정류장", "시청 앞", "지하철역"],
        answer: 0,
        explain: "Kịch bản: A: 시청에 가는 버스는 어디에서 타요? (Xe buýt đến tòa thị chính đón ở đâu?) B: 길 건너편 정류장에서 타세요. 이쪽 정류장은 반대 방향이에요. (Đón ở trạm bên kia đường. Trạm bên này ngược hướng.) A: 그럼 길을 건너갈게요. (Vậy tôi sang đường.) → Đáp án ① 길 건너편 정류장. ② 이쪽 정류장 là hướng ngược lại (반대 방향); ③ 시청 앞, ④ 지하철역 đều không được nhắc đến. Cụm then chốt: 건너편 = phía bên kia; 반대 방향 = hướng ngược lại."
      },
      {
        script: [
          { s: "A", t: "숙제는 언제까지 내야 해요?" },
          { s: "B", t: "금요일까지예요. 목요일에 여행을 가니까 수요일에 미리 낼게요." },
          { s: "A", t: "잘 생각했어요." }
        ],
        q: "다음을 듣고 질문에 답하십시오. 숙제는 언제 내기로 했습니까?",
        options: ["목요일", "금요일", "수요일", "토요일"],
        answer: 2,
        explain: "Kịch bản: A: 숙제는 언제까지 내야 해요? (Bài tập phải nộp đến khi nào?) B: 금요일까지예요. 목요일에 여행을 가니까 수요일에 미리 낼게요. (Đến thứ Sáu. Vì thứ Năm tôi đi du lịch nên tôi sẽ nộp trước vào thứ Tư.) A: 잘 생각했어요. (Nghĩ vậy là đúng đấy.) → Đáp án ③ 수요일 — chính người nói B quyết định nộp thứ Tư. ② 금요일 là hạn chót chung, không phải ngày nộp; ① 목요일 là ngày đi du lịch; ④ 토요일 không được nhắc đến. Cụm then chốt: 미리 = trước, sớm; -까지 = đến (hạn)."
      },
      {
        script: [
          { s: "A", t: "호텔 방을 예약하고 싶어요. 금요일부터 일요일까지요." },
          { s: "B", t: "이 박 삼 일 맞지요? 아침 식사는 포함할까요?" },
          { s: "A", t: "네, 이 박 삼 일이고 아침 식사도 포함해 주세요." }
        ],
        q: "다음을 듣고 질문에 답하십시오. 호텔에서 몇 박 합니까?",
        options: ["이 박", "일 박", "삼 박", "사 박"],
        answer: 0,
        explain: "Kịch bản: A: 호텔 방을 예약하고 싶어요. 금요일부터 일요일까지요. (Tôi muốn đặt phòng khách sạn, từ thứ Sáu đến Chủ nhật.) B: 이 박 삼 일 맞지요? 아침 식사는 포함할까요? (2 đêm 3 ngày đúng không? Có gồm bữa sáng không?) A: 네, 이 박 삼 일이고 아침 식사도 포함해 주세요. (Đúng, 2 đêm 3 ngày và gồm bữa sáng nhé.) → Đáp án ① 이 박 (2 đêm). ③ 삼 박 lấy số ngày (삼 일) làm số đêm — bẫy đếm 박/일; ② 일 박 và ④ 사 박 đều đếm sai số đêm (thứ Sáu → Chủ nhật là 2 đêm). Cụm then chốt: 포함하다 = bao gồm."
      },
      {
        script: [
          { s: "A", t: "편의점 아르바이트는 하루에 몇 시간 해요?" },
          { s: "B", t: "저녁 여섯 시부터 열 시까지 해요." },
          { s: "A", t: "저녁에 일하네요." }
        ],
        q: "다음을 듣고 질문에 답하십시오. 하루에 몇 시간 일합니까?",
        options: ["두 시간", "세 시간", "네 시간", "다섯 시간"],
        answer: 2,
        explain: "Kịch bản: A: 편의점 아르바이트는 하루에 몇 시간 해요? (Làm thêm ở cửa hàng tiện lợi mấy tiếng một ngày?) B: 저녁 여섯 시부터 열 시까지 해요. (Từ 6 giờ tối đến 10 giờ.) A: 저녁에 일하네요. (Vậy bạn làm buổi tối nhỉ.) → Đáp án ③ 네 시간 — kịch bản không nói thẳng số giờ, phải tự tính 10 − 6 = 4. ① 두 시간, ② 세 시간, ④ 다섯 시간 đều tính sai. Cụm then chốt: -부터 -까지 = từ... đến..."
      },
      {
        script: [
          { s: "A", t: "내일 공항에 몇 시까지 가야 해요?" },
          { s: "B", t: "비행기가 열한 시예요. 두 시간 전에 도착하세요." },
          { s: "A", t: "그럼 일찍 출발할게요." }
        ],
        q: "다음을 듣고 질문에 답하십시오. 공항에 몇 시까지 가야 합니까?",
        options: ["여덟 시", "아홉 시", "열 시", "열한 시"],
        answer: 1,
        explain: "Kịch bản: A: 내일 공항에 몇 시까지 가야 해요? (Mai phải đến sân bay trước mấy giờ?) B: 비행기가 열한 시예요. 두 시간 전에 도착하세요. (Máy bay 11 giờ. Hãy đến trước hai tiếng.) A: 그럼 일찍 출발할게요. (Vậy tôi sẽ khởi hành sớm.) → Đáp án ② 아홉 시 — kịch bản không nói thẳng giờ đến, phải tự tính 11 giờ trừ 2 tiếng = 9 giờ. ④ 열한 시 là giờ bay; ① 여덟 시, ③ 열 시 đều tính sai. Cụm then chốt: 두 시간 전에 = trước hai tiếng; 도착하다 = đến nơi."
      },
      {
        script: [
          { s: "A", t: "이 책 언제까지 빌릴 수 있어요?" },
          { s: "B", t: "다음 주 화요일까지예요. 더 읽고 싶으면 연장할 수 있어요." },
          { s: "A", t: "그럼 화요일까지 읽고 반납할게요." }
        ],
        q: "다음을 듣고 질문에 답하십시오. 책은 언제까지 반납하기로 했습니까?",
        options: ["이번 주 화요일", "다음 주 월요일", "다음 주 화요일", "다음 주 수요일"],
        answer: 2,
        explain: "Kịch bản: A: 이 책 언제까지 빌릴 수 있어요? (Cuốn sách này mượn được đến khi nào?) B: 다음 주 화요일까지예요. 더 읽고 싶으면 연장할 수 있어요. (Đến thứ Ba tuần sau. Muốn đọc thêm thì gia hạn được.) A: 그럼 화요일까지 읽고 반납할게요. (Vậy tôi đọc rồi trả trước thứ Ba.) → Đáp án ③ 다음 주 화요일. ① 이번 주 화요일 sai tuần (다음 주 = tuần sau); ② 다음 주 월요일, ④ 다음 주 수요일 đều đổi thứ. Cụm then chốt: 반납하다 = trả lại (sách); 연장하다 = gia hạn."
      },
      {
        script: [
          { s: "A", t: "이번 주말에 부모님 댁에 가요?" },
          { s: "B", t: "아니요, 다음 주말에 가요. 이번 주말에는 시험공부를 해요." },
          { s: "A", t: "시험이 다음 주 월요일이죠?" }
        ],
        q: "다음을 듣고 질문에 답하십시오. 이번 주말에 무엇을 합니까?",
        options: ["부모님 댁에 갑니다", "여행을 갑니다", "친구를 만납니다", "시험공부를 합니다"],
        answer: 3,
        explain: "Kịch bản: A: 이번 주말에 부모님 댁에 가요? (Cuối tuần này bạn về nhà bố mẹ à?) B: 아니요, 다음 주말에 가요. 이번 주말에는 시험공부를 해요. (Không, cuối tuần sau tôi mới đi. Cuối tuần này tôi ôn thi.) A: 시험이 다음 주 월요일이죠? (Kỳ thi là thứ Hai tuần sau đúng không?) → Đáp án ④ 시험공부를 합니다. ① 부모님 댁에 갑니다 là kế hoạch cuối tuần sau (다음 주말), bị phủ định cho tuần này; ② 여행을 갑니다, ③ 친구를 만납니다 đều không được nhắc đến. Cụm then chốt: 이번 주말 ≠ 다음 주말 (cuối tuần này ≠ cuối tuần sau)."
      },
      {
        script: [
          { s: "A", t: "점심에 비빔밥 먹을래요, 냉면 먹을래요?" },
          { s: "B", t: "오늘은 더워서 시원한 냉면이 먹고 싶어요." },
          { s: "A", t: "좋아요. 냉면집으로 가요." }
        ],
        q: "다음을 듣고 질문에 답하십시오. 두 사람은 점심에 무엇을 먹습니까?",
        options: ["비빔밥", "냉면", "김치찌개", "삼계탕"],
        answer: 1,
        explain: "Kịch bản: A: 점심에 비빔밥 먹을래요, 냉면 먹을래요? (Trưa ăn bibimbap hay mì lạnh?) B: 오늘은 더워서 시원한 냉면이 먹고 싶어요. (Hôm nay nóng nên tôi muốn ăn mì lạnh mát.) A: 좋아요. 냉면집으로 가요. (Được. Đến quán mì lạnh thôi.) → Đáp án ② 냉면. ① 비빔밥 là lựa chọn không được chọn; ③ 김치찌개, ④ 삼계탕 đều không được nhắc đến. Cụm then chốt: 시원하다 = mát, sảng khoái (đồ ăn/thời tiết)."
      },
      {
        script: [
          { s: "A", t: "불꽃 축제는 어디에서 해요?" },
          { s: "B", t: "작년에는 강변에서 했는데 올해는 바닷가에서 해요." },
          { s: "A", t: "바닷가에서 보면 더 예쁘겠네요." }
        ],
        q: "다음을 듣고 질문에 답하십시오. 올해 불꽃 축제는 어디에서 합니까?",
        options: ["강변", "바닷가", "공원", "산"],
        answer: 1,
        explain: "Kịch bản: A: 불꽃 축제는 어디에서 해요? (Lễ hội pháo hoa tổ chức ở đâu?) B: 작년에는 강변에서 했는데 올해는 바닷가에서 해요. (Năm ngoái ở bờ sông, năm nay ở bờ biển.) A: 바닷가에서 보면 더 예쁘겠네요. (Xem ở bờ biển chắc đẹp hơn.) → Đáp án ② 바닷가. ① 강변 là địa điểm năm ngoái; ③ 공원, ④ 산 đều không được nhắc đến. Cụm then chốt: 불꽃 축제 = lễ hội pháo hoa; 강변 = bờ sông."
      },
      {
        script: [
          { s: "A", t: "프린터에 종이가 없어요. 종이는 어디에 있어요?" },
          { s: "B", t: "책상 서랍 안에 있어요. 잉크도 같이 확인해 주세요." },
          { s: "A", t: "네, 종이를 넣고 잉크도 확인할게요." }
        ],
        q: "다음을 듣고 질문에 답하십시오. 종이는 어디에 있습니까?",
        options: ["프린터 위", "책상 위", "책상 서랍 안", "회의실"],
        answer: 2,
        explain: "Kịch bản: A: 프린터에 종이가 없어요. 종이는 어디에 있어요? (Máy in hết giấy. Giấy ở đâu?) B: 책상 서랍 안에 있어요. 잉크도 같이 확인해 주세요. (Trong ngăn kéo bàn. Kiểm tra mực luôn nhé.) A: 네, 종이를 넣고 잉크도 확인할게요. (Vâng, tôi cho giấy vào và kiểm tra mực.) → Đáp án ③ 책상 서랍 안. ① 프린터 위, ② 책상 위, ④ 회의실 đều không được nhắc đến. Cụm then chốt: 서랍 = ngăn kéo; 확인하다 = kiểm tra."
      },
      {
        script: [
          { s: "A", t: "커피에 설탕 넣어 드릴까요?" },
          { s: "B", t: "아니요, 설탕은 넣지 마세요. 우유만 넣어 주세요." },
          { s: "A", t: "네, 우유만 넣을게요." }
        ],
        q: "다음을 듣고 질문에 답하십시오. 커피에는 무엇을 넣기로 했습니까?",
        options: ["설탕만", "설탕과 우유", "아무것도 안 넣습니다", "우유만"],
        answer: 3,
        explain: "Kịch bản: A: 커피에 설탕 넣어 드릴까요? (Tôi cho đường vào cà phê nhé?) B: 아니요, 설탕은 넣지 마세요. 우유만 넣어 주세요. (Không, đừng cho đường. Chỉ cho sữa thôi.) A: 네, 우유만 넣을게요. (Vâng, tôi chỉ cho sữa.) → Đáp án ④ 우유만. ① 설탕만, ② 설탕과 우유 đều sai vì 설탕은 넣지 마세요 (đừng cho đường); ③ 아무것도 안 넣습니다 sai vì vẫn cho sữa. Cụm then chốt: -지 마세요 = đừng làm..."
      },
      {
        script: [
          { s: "A", t: "언어 교환 친구를 만났어요? 어느 나라 사람이에요?" },
          { s: "B", t: "네, 일본 사람이에요. 매주 목요일에 카페에서 만나요." },
          { s: "A", t: "좋네요. 일본어를 연습할 수 있겠어요." }
        ],
        q: "다음을 듣고 질문에 답하십시오. 언어 교환 친구와 어디에서 만납니까?",
        options: ["카페", "도서관", "학교", "공원"],
        answer: 0,
        explain: "Kịch bản: A: 언어 교환 친구를 만났어요? 어느 나라 사람이에요? (Bạn gặp bạn trao đổi ngôn ngữ chưa? Người nước nào?) B: 네, 일본 사람이에요. 매주 목요일에 카페에서 만나요. (Rồi, người Nhật. Mỗi thứ Năm gặp ở quán cà phê.) A: 좋네요. 일본어를 연습할 수 있겠어요. (Hay quá. Bạn luyện được tiếng Nhật rồi.) → Đáp án ① 카페. ② 도서관, ③ 학교, ④ 공원 đều không được nhắc đến; 일본 사람 là quốc tịch, không phải địa điểm. Cụm then chốt: 매주 = mỗi tuần; 연습하다 = luyện tập."
      },
      {
        script: [
          { s: "A", t: "기차 자리는 창가로 할까요, 복도 쪽으로 할까요?" },
          { s: "B", t: "저는 창밖을 보고 싶어요. 창가 자리로 해 주세요." },
          { s: "A", t: "네, 창가 자리로 예약했어요." }
        ],
        q: "다음을 듣고 질문에 답하십시오. 어떤 자리로 예약했습니까?",
        options: ["복도 쪽 자리", "두 자리", "창가 자리", "앞자리"],
        answer: 2,
        explain: "Kịch bản: A: 기차 자리는 창가로 할까요, 복도 쪽으로 할까요? (Ghế tàu cạnh cửa sổ hay phía lối đi?) B: 저는 창밖을 보고 싶어요. 창가 자리로 해 주세요. (Tôi muốn ngắm ngoài cửa sổ. Cho tôi ghế cạnh cửa sổ.) A: 네, 창가 자리로 예약했어요. (Vâng, đã đặt ghế cạnh cửa sổ.) → Đáp án ③ 창가 자리. ① 복도 쪽 자리 là lựa chọn bị loại; ② 두 자리, ④ 앞자리 đều không được nhắc đến. Cụm then chốt: 창가 = cạnh cửa sổ; 복도 = lối đi/hành lang."
      },
      {
        script: [
          { s: "A", t: "컴퓨터 수리는 며칠 걸려요?" },
          { s: "B", t: "부품이 없어서 사흘 걸려요. 비용은 오만 원이에요." },
          { s: "A", t: "네, 사흘 뒤에 찾으러 올게요." }
        ],
        q: "다음을 듣고 질문에 답하십시오. 컴퓨터 수리는 며칠 걸립니까?",
        options: ["사흘", "하루", "이틀", "나흘"],
        answer: 0,
        explain: "Kịch bản: A: 컴퓨터 수리는 며칠 걸려요? (Sửa máy tính mất mấy ngày?) B: 부품이 없어서 사흘 걸려요. 비용은 오만 원이에요. (Không có linh kiện nên mất ba ngày. Chi phí 50.000 won.) A: 네, 사흘 뒤에 찾으러 올게요. (Vâng, ba ngày sau tôi đến lấy.) → Đáp án ① 사흘 (3 ngày). ② 하루 = 1 ngày, ③ 이틀 = 2 ngày, ④ 나흘 = 4 ngày — cần nhớ từ đếm ngày thuần Hàn. Cụm then chốt: -이/가 걸리다 = mất (thời gian)."
      },
      {
        script: [
          { s: "A", t: "오늘 아이를 학교에서 누가 데려와요?" },
          { s: "B", t: "저는 야근이 있어요. 할머니가 데려오실 거예요." },
          { s: "A", t: "그럼 할머니께 전화드릴게요." }
        ],
        q: "다음을 듣고 질문에 답하십시오. 아이는 누가 데려옵니까?",
        options: ["엄마", "할머니", "아빠", "선생님"],
        answer: 1,
        explain: "Kịch bản: A: 오늘 아이를 학교에서 누가 데려와요? (Hôm nay ai đón con ở trường?) B: 저는 야근이 있어요. 할머니가 데려오실 거예요. (Tôi phải tăng ca. Bà sẽ đón.) A: 그럼 할머니께 전화드릴게요. (Vậy tôi gọi cho bà nhé.) → Đáp án ② 할머니. ① 엄마, ③ 아빠, ④ 선생님 đều không phải người đón — người nói B bận 야근 (tăng ca) nên bà đón thay. Cụm then chốt: 데려오다 = đón/mang (người) về."
      },
      {
        script: [
          { s: "A", t: "기숙사 세탁실은 몇 시까지 써요?" },
          { s: "B", t: "밤 열한 시까지예요. 그 뒤에는 문이 잠겨요." },
          { s: "A", t: "그럼 열 시에 빨래를 할게요." }
        ],
        q: "다음을 듣고 질문에 답하십시오. 몇 시에 빨래를 하기로 했습니까?",
        options: ["밤 아홉 시", "밤 열한 시", "밤 열두 시", "밤 열 시"],
        answer: 3,
        explain: "Kịch bản: A: 기숙사 세탁실은 몇 시까지 써요? (Phòng giặt ký túc xá dùng đến mấy giờ?) B: 밤 열한 시까지예요. 그 뒤에는 문이 잠겨요. (Đến 11 giờ đêm. Sau đó cửa khóa.) A: 그럼 열 시에 빨래를 할게요. (Vậy tôi giặt lúc 10 giờ.) → Đáp án ④ 밤 열 시. ② 밤 열한 시 là giờ đóng cửa, không phải giờ giặt; ① 밤 아홉 시, ③ 밤 열두 시 đều không được nhắc đến. Cụm then chốt: 잠기다 = bị khóa; 빨래를 하다 = giặt đồ."
      },
      {
        script: [
          { s: "A", t: "요리 수업에서 이번 주에는 뭘 만들어요?" },
          { s: "B", t: "지난주에는 김치를 만들었고 이번 주에는 불고기를 만들어요." },
          { s: "A", t: "불고기를 배우고 싶었어요." }
        ],
        q: "다음을 듣고 질문에 답하십시오. 이번 주 요리 수업에서 무엇을 만듭니까?",
        options: ["김치", "비빔밥", "불고기", "떡볶이"],
        answer: 2,
        explain: "Kịch bản: A: 요리 수업에서 이번 주에는 뭘 만들어요? (Lớp nấu ăn tuần này làm món gì?) B: 지난주에는 김치를 만들었고 이번 주에는 불고기를 만들어요. (Tuần trước làm kimchi, tuần này làm bulgogi.) A: 불고기를 배우고 싶었어요. (Tôi muốn học bulgogi lắm.) → Đáp án ③ 불고기. ① 김치 là món tuần trước (지난주); ② 비빔밥, ④ 떡볶이 đều không được nhắc đến. Cụm then chốt: 지난주 ≠ 이번 주 (tuần trước ≠ tuần này)."
      },
      {
        script: [
          { s: "A", t: "도서관 컴퓨터를 쓰고 싶어요. 몇 번 자리가 비었어요?" },
          { s: "B", t: "삼 번하고 칠 번 자리가 비었어요." },
          { s: "A", t: "창가에 있는 칠 번 자리로 할게요." }
        ],
        q: "다음을 듣고 질문에 답하십시오. 몇 번 자리를 쓰기로 했습니까?",
        options: ["삼 번 자리", "오 번 자리", "육 번 자리", "칠 번 자리"],
        answer: 3,
        explain: "Kịch bản: A: 도서관 컴퓨터를 쓰고 싶어요. 몇 번 자리가 비었어요? (Tôi muốn dùng máy tính thư viện. Chỗ số mấy còn trống?) B: 삼 번하고 칠 번 자리가 비었어요. (Chỗ số 3 và số 7 còn trống.) A: 창가에 있는 칠 번 자리로 할게요. (Tôi lấy chỗ số 7 cạnh cửa sổ.) → Đáp án ④ 칠 번 자리. ① 삼 번 자리 cũng trống nhưng không được chọn; ② 오 번 자리, ③ 육 번 자리 đều không được nhắc đến. Cụm then chốt: 비다 = trống (chỗ ngồi)."
      },
      {
        script: [
          { s: "A", t: "영화 표 두 장 예매했어요?" },
          { s: "B", t: "동생도 같이 가고 싶대요. 그래서 세 장 예매했어요." },
          { s: "A", t: "잘했어요. 동생이 좋아하겠네요." }
        ],
        q: "다음을 듣고 질문에 답하십시오. 영화 표를 몇 장 예매했습니까?",
        options: ["한 장", "두 장", "세 장", "네 장"],
        answer: 2,
        explain: "Kịch bản: A: 영화 표 두 장 예매했어요? (Bạn đặt hai vé phim rồi à?) B: 동생도 같이 가고 싶대요. 그래서 세 장 예매했어요. (Em tôi cũng muốn đi cùng. Nên tôi đặt ba vé.) A: 잘했어요. 동생이 좋아하겠네요. (Tốt quá. Em bạn sẽ thích đấy.) → Đáp án ③ 세 장. ② 두 장 là con số ban đầu đã thay đổi vì thêm em; ① 한 장, ④ 네 장 đều không được nhắc đến. Cụm then chốt: 예매하다 = đặt vé trước; -고 싶대요 = nói là muốn..."
      },
      {
        script: [
          { s: "A", t: "머리를 어떻게 잘라 드릴까요?" },
          { s: "B", t: "너무 짧지 않게 조금만 잘라 주세요." },
          { s: "A", t: "네, 조금만 자를게요." }
        ],
        q: "다음을 듣고 질문에 답하십시오. 머리를 어떻게 잘라 달라고 했습니까?",
        options: ["아주 짧게", "파마를 합니다", "조금만 자릅니다", "염색을 합니다"],
        answer: 2,
        explain: "Kịch bản: A: 머리를 어떻게 잘라 드릴까요? (Tôi cắt tóc cho bạn thế nào?) B: 너무 짧지 않게 조금만 잘라 주세요. (Cắt một chút thôi, đừng ngắn quá.) A: 네, 조금만 자를게요. (Vâng, tôi cắt một chút.) → Đáp án ③ 조금만 자릅니다. ① 아주 짧게 sai vì 너무 짧지 않게 (đừng quá ngắn); ② 파마를 합니다 (uốn tóc) và ④ 염색을 합니다 (nhuộm tóc) đều không được nhắc đến. Cụm then chốt: 조금만 = chỉ một chút."
      },
      {
        script: [
          { s: "A", t: "휴가에 제주도에 갈 거예요. 누구하고 가요?" },
          { s: "B", t: "친구하고 가려고 했는데 친구가 바빠서 혼자 가요." },
          { s: "A", t: "혼자 여행도 재미있을 거예요." }
        ],
        q: "다음을 듣고 질문에 답하십시오. 제주도에 누구하고 갑니까?",
        options: ["혼자 갑니다", "친구하고 갑니다", "가족하고 갑니다", "동생하고 갑니다"],
        answer: 0,
        explain: "Kịch bản: A: 휴가에 제주도에 갈 거예요. 누구하고 가요? (Kỳ nghỉ bạn đi Jeju à? Đi với ai?) B: 친구하고 가려고 했는데 친구가 바빠서 혼자 가요. (Tôi định đi với bạn nhưng bạn bận nên đi một mình.) A: 혼자 여행도 재미있을 거예요. (Đi một mình cũng thú vị đấy.) → Đáp án ① 혼자 갑니다. ② 친구하고 갑니다 là kế hoạch cũ đã hủy vì 친구가 바빠서 (bạn bận); ③ 가족하고 갑니다, ④ 동생하고 갑니다 đều không được nhắc đến. Cụm then chốt: -려고 했는데 = đã định... nhưng; 혼자 = một mình."
      },
      {
        script: [
          { s: "A", t: "수영은 일주일에 몇 번 배워요?" },
          { s: "B", t: "월요일하고 수요일, 금요일에 배워요." },
          { s: "A", t: "자주 배우네요. 열심히 하네요." }
        ],
        q: "다음을 듣고 질문에 답하십시오. 수영을 일주일에 몇 번 배웁니까?",
        options: ["두 번", "세 번", "네 번", "다섯 번"],
        answer: 1,
        explain: "Kịch bản: A: 수영은 일주일에 몇 번 배워요? (Bạn học bơi mấy lần một tuần?) B: 월요일하고 수요일, 금요일에 배워요. (Tôi học thứ Hai, thứ Tư và thứ Sáu.) A: 자주 배우네요. 열심히 하네요. (Bạn học thường xuyên nhỉ. Chăm chỉ thật.) → Đáp án ② 세 번 — phải tự đếm 3 ngày được liệt kê (월·수·금). ① 두 번, ③ 네 번, ④ 다섯 번 đều đổi số lần. Cụm then chốt: 일주일에 몇 번 = mấy lần một tuần."
      },
      {
        script: [
          { s: "A", t: "사과 다섯 개에 얼마예요?" },
          { s: "B", t: "다섯 개에 오천 원이에요. 열 개는 팔천 원이에요." },
          { s: "A", t: "그럼 열 개 주세요." }
        ],
        q: "다음을 듣고 질문에 답하십시오. 얼마를 내야 합니까?",
        options: ["오천 원", "육천 원", "칠천 원", "팔천 원"],
        answer: 3,
        explain: "Kịch bản: A: 사과 다섯 개에 얼마예요? (Năm quả táo bao nhiêu?) B: 다섯 개에 오천 원이에요. 열 개는 팔천 원이에요. (Năm quả 5.000 won. Mười quả 8.000 won.) A: 그럼 열 개 주세요. (Vậy cho tôi mười quả.) → Người mua chọn 10 quả nên trả ④ 팔천 원 (8.000 won). ① 오천 원 là giá 5 quả không chọn; ② 육천 원, ③ 칠천 원 đều không được nhắc đến. Cụm then chốt: -에 얼마예요 = ... giá bao nhiêu."
      },
      {
        script: [
          { s: "A", t: "휴대폰 배터리가 없어요. 충전기 있어요?" },
          { s: "B", t: "충전기는 집에 있어요. 보조 배터리는 가방에 있어요." },
          { s: "A", t: "그럼 보조 배터리를 빌려주세요." }
        ],
        q: "다음을 듣고 질문에 답하십시오. 무엇을 빌리기로 했습니까?",
        options: ["충전기", "보조 배터리", "휴대폰", "가방"],
        answer: 1,
        explain: "Kịch bản: A: 휴대폰 배터리가 없어요. 충전기 있어요? (Điện thoại hết pin. Bạn có sạc không?) B: 충전기는 집에 있어요. 보조 배터리는 가방에 있어요. (Sạc ở nhà. Pin dự phòng thì trong túi.) A: 그럼 보조 배터리를 빌려주세요. (Vậy cho tôi mượn pin dự phòng nhé.) → Đáp án ② 보조 배터리. ① 충전기 ở nhà nên không mượn được; ③ 휴대폰, ④ 가방 đều không phải vật mượn. Cụm then chốt: 빌려주세요 = cho tôi mượn nhé."
      },
      {
        script: [
          { s: "A", t: "지갑을 잃어버렸어요. 카드도 안에 있었어요." },
          { s: "B", t: "먼저 은행에 전화해서 카드를 막으세요." },
          { s: "A", t: "네, 지금 바로 전화할게요." }
        ],
        q: "다음을 듣고 질문에 답하십시오. 먼저 무엇을 하기로 했습니까?",
        options: ["새 지갑을 삽니다", "경찰서에 갑니다", "집에 갑니다", "은행에 전화합니다"],
        answer: 3,
        explain: "Kịch bản: A: 지갑을 잃어버렸어요. 카드도 안에 있었어요. (Tôi làm mất ví. Thẻ cũng ở trong đó.) B: 먼저 은행에 전화해서 카드를 막으세요. (Trước tiên gọi cho ngân hàng khóa thẻ đi.) A: 네, 지금 바로 전화할게요. (Vâng, tôi gọi ngay bây giờ.) → Đáp án ④ 은행에 전화합니다. ① 새 지갑을 삽니다, ② 경찰서에 갑니다, ③ 집에 갑니다 là việc có thể làm sau nhưng không được nhắc; từ khóa 먼저 = trước tiên. Cụm then chốt: 잃어버리다 = làm mất; 카드를 막다 = khóa thẻ."
      }
    ]
  };
})();
