// Luyện đề TOPIK I — Nghe: Nghe đoạn hội thoại và trả lời câu hỏi
// Mỗi câu: { script:[{s,t}], q, options[4], answer (0-3), explain }
// Quy ước người nói: A = 남자 (giọng đọc thấp), B = 여자 (giọng đọc cao).
(function () {
  window.KR_TOPIK_EXAM = window.KR_TOPIK_EXAM || {};
  window.KR_TOPIK_EXAM["nghe-tra-loi-cau-hoi"] = {
    id: "nghe-tra-loi-cau-hoi",
    name: "Nghe: Hội thoại và trả lời câu hỏi",
    range: "Phần Nghe",
    desc: "Nghe đoạn hội thoại dài hơn và trả lời câu hỏi chi tiết, suy luận về nội dung.",
    tip: [
      "Đọc câu hỏi và 4 đáp án trước khi nghe để biết cần bắt thông tin nào.",
      "Chú ý chỗ đổi ý: 처음에는... 그런데/하지만... — đáp án đúng là ý chốt cuối cùng.",
      "Số liệu (giá, giờ, ngày) hay bị đổi trong đáp án nhiễu — nghe và ghi nhớ con số cuối cùng được chốt.",
      "Giọng thấp (người A) là nam, giọng cao (người B) là nữ — xác định đúng người mà câu hỏi nhắc tới."
    ],
    questions: [
      {
        script: [
          { s: "B", t: "내일 제주도에 가려고 했는데 비행기 표를 못 샀어요." },
          { s: "A", t: "그럼 기차로 가요?" },
          { s: "B", t: "아니요. 다음 주 금요일 비행기 표를 샀어요." },
          { s: "A", t: "잘됐네요. 호텔은 예약했어요?" },
          { s: "B", t: "네, 호텔은 벌써 예약했어요." }
        ],
        q: "다음을 듣고 질문에 답하십시오. 여자는 언제 제주도에 갑니까?",
        options: ["내일", "오늘", "다음 주 금요일", "이번 주 금요일"],
        answer: 2,
        explain: "Kịch bản: B: 내일 제주도에 가려고 했는데 비행기 표를 못 샀어요. (Tôi định mai đi Jeju nhưng không mua được vé máy bay.) A: 그럼 기차로 가요? (Vậy đi tàu à?) B: 아니요. 다음 주 금요일 비행기 표를 샀어요. (Không. Tôi đã mua vé máy bay thứ Sáu tuần sau.) A: 잘됐네요. 호텔은 예약했어요? (Tốt rồi. Đặt khách sạn chưa?) B: 네, 호텔은 벌써 예약했어요. (Rồi, tôi đã đặt khách sạn rồi.) → Ngày đi chốt cuối là 다음 주 금요일 (thứ Sáu tuần sau). ① 내일 là kế hoạch cũ đã bỏ vì không mua được vé, ② 오늘 không được nhắc, ④ 이번 주 금요일 đổi tuần. Cụm then chốt: -려고 했는데 = đã định... nhưng; 다음 주 [다음 쭈] = tuần sau."
      },
      {
        script: [
          { s: "A", t: "오늘 회의는 세 시에 시작해요?" },
          { s: "B", t: "처음에는 세 시였는데 두 시로 바뀌었어요." },
          { s: "A", t: "회의실은 그대로예요?" },
          { s: "B", t: "네, 삼 층 회의실이에요. 자료는 제가 준비했어요." }
        ],
        q: "다음을 듣고 질문에 답하십시오. 회의는 몇 시에 시작합니까?",
        options: ["두 시", "세 시", "네 시", "한 시"],
        answer: 0,
        explain: "Kịch bản: A: 오늘 회의는 세 시에 시작해요? (Cuộc họp hôm nay bắt đầu lúc 3 giờ à?) B: 처음에는 세 시였는데 두 시로 바뀌었어요. (Ban đầu là 3 giờ nhưng đã đổi thành 2 giờ.) A: 회의실은 그대로예요? (Phòng họp vẫn vậy chứ?) B: 네, 삼 층 회의실이에요. 자료는 제가 준비했어요. (Vâng, phòng họp tầng 3. Tài liệu tôi đã chuẩn bị.) → Giờ chốt là 두 시 (2 giờ). ② 세 시 là giờ cũ bị đổi, ③④ không được nhắc. Cụm then chốt: -로 바뀌었어요 = đã đổi thành...; 그대로 = vẫn như cũ."
      },
      {
        script: [
          { s: "B", t: "도서관에서 빌린 책을 다 읽었어요?" },
          { s: "A", t: "아직 반밖에 못 읽었어요. 내일이 반납일이에요." },
          { s: "B", t: "그럼 기간을 늘릴 수 있어요?" },
          { s: "A", t: "네, 인터넷으로 일주일 더 빌릴 수 있어요. 지금 신청할 거예요." }
        ],
        q: "다음을 듣고 질문에 답하십시오. 남자는 다음에 무엇을 할 겁니까?",
        options: ["책을 반납할 겁니다", "책을 살 겁니다", "도서관에 갈 겁니다", "책을 더 빌리려고 신청할 겁니다"],
        answer: 3,
        explain: "Kịch bản: B: 도서관에서 빌린 책을 다 읽었어요? (Anh đọc hết sách mượn ở thư viện chưa?) A: 아직 반밖에 못 읽었어요. 내일이 반납일이에요. (Mới đọc được một nửa. Mai là ngày trả.) B: 그럼 기간을 늘릴 수 있어요? (Vậy gia hạn được không?) A: 네, 인터넷으로 일주일 더 빌릴 수 있어요. 지금 신청할 거예요. (Được, qua mạng mượn thêm một tuần nữa. Giờ tôi sẽ đăng ký.) → Việc tiếp theo là 신청 (đăng ký gia hạn). ① mai là hạn trả nhưng anh không trả ngay, ② không mua sách, ③ đăng ký qua mạng, không nói đi thư viện. Cụm then chốt: 반밖에 못 읽었어요 = mới chỉ đọc được một nửa; 반납일 [반나빌] = ngày trả sách."
      },
      {
        script: [
          { s: "B", t: "어제부터 목이 아프고 열이 나요." },
          { s: "A", t: "병원에 가 봤어요?" },
          { s: "B", t: "아직요. 약국에서 약을 사 먹었는데 안 나아요." },
          { s: "A", t: "오늘은 일찍 집에 가서 쉬고 내일 병원에 가세요." },
          { s: "B", t: "네, 그렇게 할게요." }
        ],
        q: "다음을 듣고 질문에 답하십시오. 여자는 왜 병원에 가려고 합니까?",
        options: ["약을 사기 위해서", "약국 약을 먹어도 낫지 않아서", "열이 없어서", "일을 쉬기 위해서"],
        answer: 1,
        explain: "Kịch bản: B: 어제부터 목이 아프고 열이 나요. (Từ hôm qua tôi đau họng và sốt.) A: 병원에 가 봤어요? (Đã đi bệnh viện chưa?) B: 아직요. 약국에서 약을 사 먹었는데 안 나아요. (Chưa. Tôi mua thuốc ở hiệu thuốc uống mà không khỏi.) A: 오늘은 일찍 집에 가서 쉬고 내일 병원에 가세요. (Hôm nay về sớm nghỉ, mai đi bệnh viện nhé.) B: 네, 그렇게 할게요. (Vâng, tôi sẽ làm vậy.) → Lý do là uống thuốc hiệu thuốc vẫn không khỏi. ① thuốc đã mua rồi, ③ cô ấy đang sốt, ④ nghỉ là lời khuyên, không phải lý do đi viện. Cụm then chốt: -는데 안 나아요 = ...mà không khỏi; 열이 나다 = bị sốt."
      },
      {
        script: [
          { s: "B", t: "이 운동화 이백육십 사이즈 있어요?" },
          { s: "A", t: "죄송합니다. 이백육십은 없고 이백육십오만 있어요." },
          { s: "B", t: "그럼 신어 볼게요." },
          { s: "A", t: "네, 여기 있습니다. 오늘 사시면 양말도 드립니다." },
          { s: "B", t: "조금 크지만 괜찮아요. 이걸로 주세요." }
        ],
        q: "다음을 듣고 질문에 답하십시오. 여자는 무엇을 삽니까?",
        options: ["이백육십 운동화", "양말만", "이백육십오 운동화", "다른 색 운동화"],
        answer: 2,
        explain: "Kịch bản: B: 이 운동화 이백육십 사이즈 있어요? (Giày thể thao này có cỡ 260 không?) A: 죄송합니다. 이백육십은 없고 이백육십오만 있어요. (Xin lỗi, không có 260, chỉ có 265.) B: 그럼 신어 볼게요. (Vậy tôi thử nhé.) A: 네, 여기 있습니다. 오늘 사시면 양말도 드립니다. (Vâng, đây ạ. Hôm nay mua sẽ tặng tất.) B: 조금 크지만 괜찮아요. 이걸로 주세요. (Hơi rộng nhưng ổn. Lấy đôi này.) → Cô mua cỡ 265. ① cỡ 260 không có hàng, ② tất chỉ là quà tặng kèm, ④ không nhắc màu khác. Cụm then chốt: 신어 보다 = thử đi (giày); -만 있어요 = chỉ có..."
      },
      {
        script: [
          { s: "A", t: "토요일에 영화 볼까요? 두 시 영화가 있어요." },
          { s: "B", t: "토요일 두 시에는 아르바이트가 있어요." },
          { s: "A", t: "그럼 일요일 저녁은 어때요?" },
          { s: "B", t: "좋아요. 일요일 여섯 시에 극장 앞에서 만나요." },
          { s: "A", t: "좋아요. 그때 봐요." }
        ],
        q: "다음을 듣고 질문에 답하십시오. 두 사람은 언제 만납니까?",
        options: ["토요일 두 시", "토요일 저녁", "일요일 두 시", "일요일 여섯 시"],
        answer: 3,
        explain: "Kịch bản: A: 토요일에 영화 볼까요? 두 시 영화가 있어요. (Thứ Bảy xem phim nhé? Có suất 2 giờ.) B: 토요일 두 시에는 아르바이트가 있어요. (Thứ Bảy 2 giờ tôi đi làm thêm.) A: 그럼 일요일 저녁은 어때요? (Vậy tối Chủ nhật thế nào?) B: 좋아요. 일요일 여섯 시에 극장 앞에서 만나요. (Được. Chủ nhật 6 giờ gặp trước rạp.) A: 좋아요. 그때 봐요. (Được, gặp lúc đó nhé.) → Hẹn chốt là 일요일 여섯 시. ① bị từ chối vì làm thêm, ②③ ghép sai ngày/giờ. Cụm then chốt: 아르바이트 = việc làm thêm; 극장 앞 = trước rạp chiếu phim."
      },
      {
        script: [
          { s: "A", t: "새 집은 학교에서 가까워요?" },
          { s: "B", t: "걸어서 십 분이에요. 그런데 방이 조금 작아요." },
          { s: "A", t: "월세는 얼마예요?" },
          { s: "B", t: "한 달에 사십만 원이에요. 전기 요금은 따로 내야 해요." }
        ],
        q: "다음을 듣고 질문에 답하십시오. 새 집에 대해 알 수 있는 것은 무엇입니까?",
        options: ["학교까지 걸어서 십 분 걸립니다", "방이 아주 큽니다", "월세가 오십만 원입니다", "전기 요금이 월세에 들어 있습니다"],
        answer: 0,
        explain: "Kịch bản: A: 새 집은 학교에서 가까워요? (Nhà mới có gần trường không?) B: 걸어서 십 분이에요. 그런데 방이 조금 작아요. (Đi bộ 10 phút. Nhưng phòng hơi nhỏ.) A: 월세는 얼마예요? (Tiền thuê tháng bao nhiêu?) B: 한 달에 사십만 원이에요. 전기 요금은 따로 내야 해요. (400 nghìn won/tháng. Tiền điện phải trả riêng.) → Đúng là đi bộ 10 phút tới trường. ② phòng nhỏ chứ không lớn, ③ tiền thuê 40만 chứ không phải 50만, ④ tiền điện trả riêng, không gồm trong tiền thuê. Cụm then chốt: 걸어서 = đi bộ; 따로 내다 = trả riêng."
      },
      {
        script: [
          { s: "B", t: "공항에 어떻게 갈 거예요? 버스가 편해요." },
          { s: "A", t: "짐이 많아서 택시를 타려고 했어요." },
          { s: "B", t: "지금 길이 많이 막혀요." },
          { s: "A", t: "그럼 지하철을 탈게요. 지하철이 제일 빠르겠어요." }
        ],
        q: "다음을 듣고 질문에 답하십시오. 남자는 공항에 어떻게 갑니까?",
        options: ["버스로 갑니다", "지하철로 갑니다", "택시로 갑니다", "걸어서 갑니다"],
        answer: 1,
        explain: "Kịch bản: B: 공항에 어떻게 갈 거예요? 버스가 편해요. (Anh đi sân bay bằng gì? Xe buýt tiện đấy.) A: 짐이 많아서 택시를 타려고 했어요. (Nhiều hành lý nên tôi định đi taxi.) B: 지금 길이 많이 막혀요. (Giờ đường đang tắc nhiều.) A: 그럼 지하철을 탈게요. 지하철이 제일 빠르겠어요. (Vậy tôi đi tàu điện ngầm. Chắc nhanh nhất.) → Phương tiện chốt là 지하철. ① xe buýt chỉ là gợi ý, ③ taxi là ý định cũ bỏ vì tắc đường, ④ không nhắc đi bộ. Cụm then chốt: 길이 막히다 [길리 마키다] = tắc đường; -려고 했어요 = đã định..."
      },
      {
        script: [
          { s: "A", t: "한국어 시험 준비는 잘되고 있어요?" },
          { s: "B", t: "읽기는 괜찮은데 듣기가 어려워요." },
          { s: "A", t: "매일 한국 드라마를 보면서 연습해 보세요." },
          { s: "B", t: "좋은 생각이에요. 오늘부터 삼십 분씩 볼게요." }
        ],
        q: "다음을 듣고 질문에 답하십시오. 여자는 무엇이 어렵습니까?",
        options: ["읽기", "듣기", "쓰기", "말하기"],
        answer: 1,
        explain: "Kịch bản: A: 한국어 시험 준비는 잘되고 있어요? (Chuẩn bị thi tiếng Hàn tốt không?) B: 읽기는 괜찮은데 듣기가 어려워요. (Đọc thì ổn nhưng nghe khó.) A: 매일 한국 드라마를 보면서 연습해 보세요. (Mỗi ngày xem phim Hàn mà luyện thử xem.) B: 좋은 생각이에요. 오늘부터 삼십 분씩 볼게요. (Ý hay. Từ hôm nay tôi xem 30 phút mỗi ngày.) → Phần khó là 듣기 (nghe). ① đọc ổn, ③④ không được nhắc. Cụm then chốt: -기는 괜찮은데 = ...thì ổn nhưng; -씩 = mỗi (30 phút mỗi ngày)."
      },
      {
        script: [
          { s: "B", t: "이 컴퓨터는 얼마예요?" },
          { s: "A", t: "원래 백만 원인데 오늘은 팔십만 원입니다." },
          { s: "B", t: "카드로 살 수 있어요?" },
          { s: "A", t: "네, 그리고 가방도 같이 드립니다." },
          { s: "B", t: "좋아요. 이걸로 살게요." }
        ],
        q: "다음을 듣고 질문에 답하십시오. 여자는 컴퓨터를 얼마에 삽니까?",
        options: ["백만 원", "구십만 원", "칠십만 원", "팔십만 원"],
        answer: 3,
        explain: "Kịch bản: B: 이 컴퓨터는 얼마예요? (Máy tính này bao nhiêu?) A: 원래 백만 원인데 오늘은 팔십만 원입니다. (Giá gốc 1 triệu won nhưng hôm nay 800 nghìn.) B: 카드로 살 수 있어요? (Trả thẻ được không?) A: 네, 그리고 가방도 같이 드립니다. (Được, và tặng kèm túi.) B: 좋아요. 이걸로 살게요. (Tốt, tôi mua cái này.) → Giá mua là 팔십만 원 (800 nghìn). ① 백만 là giá gốc, ②③ không xuất hiện. Cụm then chốt: 원래 = vốn/giá gốc; 같이 드립니다 = tặng kèm."
      },
      {
        script: [
          { s: "B", t: "내일 등산 갈까요? 날씨가 좋대요." },
          { s: "A", t: "저는 발을 다쳐서 못 가요." },
          { s: "B", t: "괜찮아요? 병원에 갔어요?" },
          { s: "A", t: "네, 일주일 동안 쉬라고 했어요. 다음 달에 같이 가요." }
        ],
        q: "다음을 듣고 질문에 답하십시오. 남자는 왜 등산을 못 갑니까?",
        options: ["날씨가 나빠서", "일이 많아서", "발을 다쳐서", "병원에서 일해서"],
        answer: 2,
        explain: "Kịch bản: B: 내일 등산 갈까요? 날씨가 좋대요. (Mai leo núi nhé? Nghe nói thời tiết đẹp.) A: 저는 발을 다쳐서 못 가요. (Tôi bị thương ở chân nên không đi được.) B: 괜찮아요? 병원에 갔어요? (Có sao không? Đi bệnh viện chưa?) A: 네, 일주일 동안 쉬라고 했어요. 다음 달에 같이 가요. (Rồi, bác sĩ bảo nghỉ một tuần. Tháng sau đi cùng nhé.) → Lý do là 발을 다쳐서 (bị thương chân). ① thời tiết đẹp, ② không nhắc công việc, ④ anh là bệnh nhân, không làm ở bệnh viện. Cụm then chốt: 다치다 = bị thương; 쉬라고 했어요 = bảo phải nghỉ."
      },
      {
        script: [
          { s: "A", t: "생일 파티는 어디에서 할 거예요?" },
          { s: "B", t: "처음에는 집에서 하려고 했어요." },
          { s: "A", t: "그런데요?" },
          { s: "B", t: "손님이 많아서 식당을 예약했어요. 토요일 저녁이에요." }
        ],
        q: "다음을 듣고 질문에 답하십시오. 생일 파티는 어디에서 합니까?",
        options: ["식당에서 합니다", "집에서 합니다", "학교에서 합니다", "공원에서 합니다"],
        answer: 0,
        explain: "Kịch bản: A: 생일 파티는 어디에서 할 거예요? (Tiệc sinh nhật tổ chức ở đâu?) B: 처음에는 집에서 하려고 했어요. (Ban đầu định làm ở nhà.) A: 그런데요? (Nhưng sao?) B: 손님이 많아서 식당을 예약했어요. 토요일 저녁이에요. (Khách đông nên đã đặt nhà hàng. Tối thứ Bảy.) → Địa điểm chốt là 식당. ② 집 là kế hoạch cũ, ③④ không được nhắc. Cụm then chốt: 처음에는 = ban đầu; 손님 = khách mời."
      },
      {
        script: [
          { s: "A", t: "우체국에 소포를 보내러 가요?" },
          { s: "B", t: "네, 부모님께 김치를 보내려고 해요." },
          { s: "A", t: "무겁지 않아요? 제가 들어 줄게요." },
          { s: "B", t: "고마워요. 그런데 우체국이 오늘 일찍 문을 닫아요. 서둘러야 해요." }
        ],
        q: "다음을 듣고 질문에 답하십시오. 여자는 부모님께 무엇을 보냅니다?",
        options: ["김치", "책", "옷", "과일"],
        answer: 0,
        explain: "Kịch bản: A: 우체국에 소포를 보내러 가요? (Cô đi bưu điện gửi bưu kiện à?) B: 네, 부모님께 김치를 보내려고 해요. (Vâng, tôi định gửi kimchi cho bố mẹ.) A: 무겁지 않아요? 제가 들어 줄게요. (Không nặng à? Tôi xách giúp.) B: 고마워요. 그런데 우체국이 오늘 일찍 문을 닫아요. 서둘러야 해요. (Cảm ơn. Nhưng hôm nay bưu điện đóng cửa sớm, phải nhanh lên.) → Đồ gửi là 김치. ②③④ không được nhắc. Cụm then chốt: 소포 = bưu kiện; 서두르다 = vội, nhanh lên."
      },
      {
        script: [
          { s: "B", t: "새로 산 자전거 어때요?" },
          { s: "A", t: "가볍고 좋아요. 그런데 색깔이 마음에 안 들어요." },
          { s: "B", t: "무슨 색인데요?" },
          { s: "A", t: "빨간색이에요. 저는 파란색을 원했는데 없었어요." }
        ],
        q: "다음을 듣고 질문에 답하십시오. 남자는 자전거의 무엇이 마음에 안 듭니까?",
        options: ["가격", "무게", "색깔", "크기"],
        answer: 2,
        explain: "Kịch bản: B: 새로 산 자전거 어때요? (Xe đạp mới mua thế nào?) A: 가볍고 좋아요. 그런데 색깔이 마음에 안 들어요. (Nhẹ và tốt. Nhưng màu thì không ưng.) B: 무슨 색인데요? (Màu gì?) A: 빨간색이에요. 저는 파란색을 원했는데 없었어요. (Màu đỏ. Tôi muốn màu xanh dương mà không có.) → Điều không ưng là 색깔. ② xe nhẹ nên trọng lượng ổn, ①④ không được nhắc. Cụm then chốt: 마음에 안 들다 = không ưng ý; 원했는데 없었어요 = muốn mà không có."
      },
      {
        script: [
          { s: "A", t: "오늘 점심에 냉면을 먹을까요?" },
          { s: "B", t: "어제 냉면을 먹어서 오늘은 비빔밥이 먹고 싶어요." },
          { s: "A", t: "좋아요. 학교 앞 식당으로 가요." },
          { s: "B", t: "그 식당은 오늘 쉬어요. 시장 쪽 식당으로 가요." }
        ],
        q: "다음을 듣고 질문에 답하십시오. 두 사람은 무엇을 먹을 겁니까?",
        options: ["냉면", "비빔밥", "김치찌개", "불고기"],
        answer: 1,
        explain: "Kịch bản: A: 오늘 점심에 냉면을 먹을까요? (Trưa nay ăn mì lạnh nhé?) B: 어제 냉면을 먹어서 오늘은 비빔밥이 먹고 싶어요. (Hôm qua ăn mì lạnh rồi nên hôm nay muốn ăn cơm trộn.) A: 좋아요. 학교 앞 식당으로 가요. (Được, đi quán trước trường.) B: 그 식당은 오늘 쉬어요. 시장 쪽 식당으로 가요. (Quán đó hôm nay nghỉ. Đi quán phía chợ.) → Món chốt là 비빔밥. ① 냉면 là món hôm qua, bị đổi, ③④ không được nhắc. Cụm then chốt: -어서 = vì... nên; 쉬어요 ở đây = quán nghỉ (không mở cửa)."
      },
      {
        script: [
          { s: "A", t: "도서관 아르바이트는 언제 시작해요?" },
          { s: "B", t: "다음 달부터예요. 월요일과 수요일에 일해요." },
          { s: "A", t: "시간은요?" },
          { s: "B", t: "오후 다섯 시부터 아홉 시까지예요." }
        ],
        q: "다음을 듣고 질문에 답하십시오. 여자는 언제 일합니까?",
        options: ["월요일과 금요일 오후", "화요일과 수요일 오후", "매일 오후", "월요일과 수요일 오후"],
        answer: 3,
        explain: "Kịch bản: A: 도서관 아르바이트는 언제 시작해요? (Việc làm thêm ở thư viện khi nào bắt đầu?) B: 다음 달부터예요. 월요일과 수요일에 일해요. (Từ tháng sau. Tôi làm thứ Hai và thứ Tư.) A: 시간은요? (Giờ giấc?) B: 오후 다섯 시부터 아홉 시까지예요. (Từ 5 giờ đến 9 giờ chiều.) → Ngày làm là 월요일과 수요일, buổi chiều. ①② đổi ngày, ③ không phải mỗi ngày. Cụm then chốt: -부터 -까지 = từ... đến...; 아르바이트 = việc làm thêm."
      },
      {
        script: [
          { s: "B", t: "우산 가져왔어요? 비가 올 것 같아요." },
          { s: "A", t: "아니요, 집에 두고 왔어요." },
          { s: "B", t: "제 우산을 같이 써요. 크니까 괜찮아요." },
          { s: "A", t: "고마워요. 역까지만 같이 가요." }
        ],
        q: "다음을 듣고 질문에 답하십시오. 남자는 왜 우산을 못 썼습니까?",
        options: ["우산을 잃어버려서", "여자의 우산이 작아서", "비가 안 와서", "우산을 집에 두고 와서"],
        answer: 3,
        explain: "Kịch bản: B: 우산 가져왔어요? 비가 올 것 같아요. (Anh mang ô không? Trời sắp mưa.) A: 아니요, 집에 두고 왔어요. (Không, tôi để quên ở nhà.) B: 제 우산을 같이 써요. 크니까 괜찮아요. (Dùng chung ô của tôi đi, ô to mà.) A: 고마워요. 역까지만 같이 가요. (Cảm ơn. Đi cùng tới ga thôi nhé.) → Lý do là để quên ô ở nhà. ① anh không làm mất ô, ô vẫn để ở nhà, ② ô của B to, ③ trời sắp mưa. Cụm then chốt: 두고 오다 = để quên (ở đâu đó rồi đến); 같이 쓰다 = dùng chung."
      },
      {
        script: [
          { s: "A", t: "한국에 온 지 얼마나 됐어요?" },
          { s: "B", t: "작년에 왔으니까 일 년 됐어요." },
          { s: "A", t: "한국 생활은 어때요?" },
          { s: "B", t: "처음에는 힘들었는데 지금은 친구도 많고 재미있어요." }
        ],
        q: "다음을 듣고 질문에 답하십시오. 여자에 대해 알 수 있는 것은 무엇입니까?",
        options: ["한국에 온 지 한 달 됐습니다", "지금 한국 생활이 재미있습니다", "한국에 친구가 없습니다", "올해 한국에 왔습니다"],
        answer: 1,
        explain: "Kịch bản: A: 한국에 온 지 얼마나 됐어요? (Cô đến Hàn được bao lâu rồi?) B: 작년에 왔으니까 일 년 됐어요. (Đến năm ngoái nên được một năm.) A: 한국 생활은 어때요? (Cuộc sống ở Hàn thế nào?) B: 처음에는 힘들었는데 지금은 친구도 많고 재미있어요. (Ban đầu vất vả nhưng giờ nhiều bạn và vui.) → Đúng là hiện tại cuộc sống vui. ① là một năm chứ không phải một tháng, ③ bạn nhiều, ④ đến năm ngoái. Cụm then chốt: -ㄴ 지 얼마나 됐어요 = đã... được bao lâu; 처음에는... 지금은... = ban đầu... còn bây giờ..."
      },
      {
        script: [
          { s: "B", t: "이 가방은 얼마예요?" },
          { s: "A", t: "오만 원입니다. 현금으로 사시면 사만 오천 원이에요." },
          { s: "B", t: "현금이 없어요. 카드로 살게요." },
          { s: "A", t: "네, 알겠습니다." }
        ],
        q: "다음을 듣고 질문에 답하십시오. 여자는 가방을 얼마에 삽니까?",
        options: ["오만 원", "사만 오천 원", "사만 원", "육만 원"],
        answer: 0,
        explain: "Kịch bản: B: 이 가방은 얼마예요? (Túi này bao nhiêu?) A: 오만 원입니다. 현금으로 사시면 사만 오천 원이에요. (50 nghìn won. Trả tiền mặt thì 45 nghìn.) B: 현금이 없어요. 카드로 살게요. (Tôi không có tiền mặt. Trả thẻ.) A: 네, 알겠습니다. (Vâng.) → Trả thẻ nên giá 오만 원. ② 사만 오천 chỉ khi trả tiền mặt, ③④ không xuất hiện. Cụm then chốt: 현금 [현금] = tiền mặt; -으로 사시면 = nếu mua bằng..."
      },
      {
        script: [
          { s: "B", t: "주말에 고향에 내려가요?" },
          { s: "A", t: "아니요, 어머니가 서울에 오세요." },
          { s: "B", t: "어머니와 무엇을 할 거예요?" },
          { s: "A", t: "남산에 가고 맛있는 음식을 먹을 거예요." }
        ],
        q: "다음을 듣고 질문에 답하십시오. 남자는 주말에 무엇을 합니까?",
        options: ["고향에 내려갑니다", "혼자 남산에 갑니다", "어머니와 남산에 갑니다", "어머니와 고향에 갑니다"],
        answer: 2,
        explain: "Kịch bản: B: 주말에 고향에 내려가요? (Cuối tuần anh về quê à?) A: 아니요, 어머니가 서울에 오세요. (Không, mẹ tôi lên Seoul.) B: 어머니와 무엇을 할 거예요? (Anh sẽ làm gì với mẹ?) A: 남산에 가고 맛있는 음식을 먹을 거예요. (Đi Namsan và ăn món ngon.) → Kế hoạch là đi Namsan cùng mẹ. ① bị phủ định ngay, ② không đi một mình, ④ mẹ lên Seoul chứ không về quê. Cụm then chốt: 고향에 내려가다 = về quê; 오세요 = (mẹ) đến, dạng kính ngữ."
      },
      {
        script: [
          { s: "A", t: "시험이 언제예요?" },
          { s: "B", t: "다음 주 화요일이에요. 그래서 요즘 매일 공부해요." },
          { s: "A", t: "몇 시간씩 공부해요?" },
          { s: "B", t: "학교 수업이 끝나고 세 시간씩 해요." }
        ],
        q: "다음을 듣고 질문에 답하십시오. 여자는 하루에 몇 시간 공부합니까?",
        options: ["한 시간", "두 시간", "세 시간", "네 시간"],
        answer: 2,
        explain: "Kịch bản: A: 시험이 언제예요? (Kỳ thi khi nào?) B: 다음 주 화요일이에요. 그래서 요즘 매일 공부해요. (Thứ Ba tuần sau. Nên dạo này ngày nào tôi cũng học.) A: 몇 시간씩 공부해요? (Mỗi ngày học mấy tiếng?) B: 학교 수업이 끝나고 세 시간씩 해요. (Sau giờ học ở trường, học 3 tiếng.) → Mỗi ngày 세 시간. ①②④ là số nhiễu không xuất hiện. Cụm then chốt: 몇 시간씩 = mỗi ngày mấy tiếng; 수업이 끝나고 = sau khi tan học."
      },
      {
        script: [
          { s: "A", t: "이 식당은 왜 사람이 많아요?" },
          { s: "B", t: "음식이 맛있고 가격도 싸요." },
          { s: "A", t: "그럼 여기서 먹을까요? 기다려야 해요?" },
          { s: "B", t: "십 분쯤 기다리면 돼요." }
        ],
        q: "다음을 듣고 질문에 답하십시오. 이 식당에 사람이 많은 이유는 무엇입니까?",
        options: ["음식이 맛있고 싸서", "음식이 비싸서", "자리가 많아서", "학교에서 가까워서"],
        answer: 0,
        explain: "Kịch bản: A: 이 식당은 왜 사람이 많아요? (Sao quán này đông người?) B: 음식이 맛있고 가격도 싸요. (Đồ ăn ngon và giá rẻ.) A: 그럼 여기서 먹을까요? 기다려야 해요? (Vậy ăn ở đây nhé? Phải chờ không?) B: 십 분쯤 기다리면 돼요. (Chờ khoảng 10 phút là được.) → Lý do là ngon và rẻ. ② ngược lại, ③④ không được nhắc. Cụm then chốt: 가격도 싸요 = giá cũng rẻ; -쯤 = khoảng."
      },
      {
        script: [
          { s: "B", t: "휴대폰을 새로 샀어요?" },
          { s: "A", t: "아니요, 형이 쓰던 것을 받았어요." },
          { s: "B", t: "그런데 새것 같아요." },
          { s: "A", t: "형이 일 년밖에 안 썼어요. 사진도 잘 나와요." }
        ],
        q: "다음을 듣고 질문에 답하십시오. 남자의 휴대폰에 대해 알 수 있는 것은 무엇입니까?",
        options: ["새로 산 것입니다", "동생에게 받은 것입니다", "사진이 잘 안 나옵니다", "형에게 받은 것입니다"],
        answer: 3,
        explain: "Kịch bản: B: 휴대폰을 새로 샀어요? (Anh mua điện thoại mới à?) A: 아니요, 형이 쓰던 것을 받았어요. (Không, tôi nhận cái anh trai đã dùng.) B: 그런데 새것 같아요. (Nhưng trông như mới.) A: 형이 일 년밖에 안 썼어요. 사진도 잘 나와요. (Anh tôi mới dùng một năm. Chụp ảnh cũng đẹp.) → Đúng là nhận từ anh trai. ① bị phủ định, ② đổi người (형 anh trai, không phải 동생 em), ③ ảnh đẹp. Cụm then chốt: 쓰던 것 = cái đã dùng; -밖에 안 썼어요 = mới chỉ dùng..."
      },
      {
        script: [
          { s: "A", t: "내일 발표 준비 다 했어요?" },
          { s: "B", t: "자료는 다 만들었는데 연습을 못 했어요." },
          { s: "A", t: "오늘 저녁에 같이 연습할까요?" },
          { s: "B", t: "좋아요. 일곱 시에 도서관 앞에서 만나요." }
        ],
        q: "다음을 듣고 질문에 답하십시오. 발표 준비에서 여자가 아직 하지 못한 것은 무엇입니까?",
        options: ["발표 자료를 만드는 것", "발표 연습을 하는 것", "친구와 연습 약속을 정하는 것", "연습 장소를 정하는 것"],
        answer: 1,
        explain: "Kịch bản: A: 내일 발표 준비 다 했어요? (Chuẩn bị bài thuyết trình ngày mai xong chưa?) B: 자료는 다 만들었는데 연습을 못 했어요. (Tài liệu làm xong nhưng chưa luyện tập.) A: 오늘 저녁에 같이 연습할까요? (Tối nay luyện cùng nhé?) B: 좋아요. 일곱 시에 도서관 앞에서 만나요. (Được. 7 giờ gặp trước thư viện.) → Trong phần chuẩn bị, việc chưa làm là 발표 연습 (luyện thuyết trình). ① tài liệu đã làm xong, ③ đã hẹn luyện cùng bạn tối nay, ④ địa điểm luyện (trước thư viện) cũng đã chốt. Cụm then chốt: 다 만들었는데... 못 했어요 = đã làm xong... nhưng chưa...; 발표 = bài thuyết trình."
      },
      {
        script: [
          { s: "B", t: "감기에 걸렸어요? 목소리가 안 좋아요." },
          { s: "A", t: "네, 어제 비를 맞았어요." },
          { s: "B", t: "따뜻한 물을 많이 마시세요." },
          { s: "A", t: "고마워요. 오늘은 노래방에 못 가겠어요." }
        ],
        q: "다음을 듣고 질문에 답하십시오. 남자는 왜 감기에 걸렸습니까?",
        options: ["물을 많이 마셔서", "비를 맞아서", "노래를 많이 불러서", "잠을 못 자서"],
        answer: 1,
        explain: "Kịch bản: B: 감기에 걸렸어요? 목소리가 안 좋아요. (Anh bị cảm à? Giọng không tốt.) A: 네, 어제 비를 맞았어요. (Vâng, hôm qua tôi bị dính mưa.) B: 따뜻한 물을 많이 마시세요. (Uống nhiều nước ấm nhé.) A: 고마워요. 오늘은 노래방에 못 가겠어요. (Cảm ơn. Hôm nay chắc không đi karaoke được.) → Nguyên nhân là 비를 맞아서. ① uống nước là lời khuyên, ③ karaoke là việc phải bỏ, ④ không nhắc giấc ngủ. Cụm then chốt: 비를 맞다 = bị dính mưa; 감기에 걸리다 = bị cảm."
      },
      {
        script: [
          { s: "B", t: "이번 방학에 한국 회사에서 일해 보고 싶어요." },
          { s: "A", t: "인턴을 신청했어요?" },
          { s: "B", t: "두 곳에 신청했는데 한 곳에서 연락이 왔어요." },
          { s: "A", t: "잘됐네요. 언제부터 일해요?" },
          { s: "B", t: "다음 달부터 두 달 동안 일해요." }
        ],
        q: "다음을 듣고 질문에 답하십시오. 여자는 방학에 무엇을 합니까?",
        options: ["여행을 갑니다", "학교 수업을 듣습니다", "회사에서 일합니다", "집에서 쉽니다"],
        answer: 2,
        explain: "Kịch bản: B: 이번 방학에 한국 회사에서 일해 보고 싶어요. (Kỳ nghỉ này tôi muốn thử làm ở công ty Hàn Quốc.) A: 인턴을 신청했어요? (Đăng ký thực tập chưa?) B: 두 곳에 신청했는데 한 곳에서 연락이 왔어요. (Đăng ký hai nơi, một nơi đã liên lạc.) A: 잘됐네요. 언제부터 일해요? (Tốt rồi. Khi nào bắt đầu?) B: 다음 달부터 두 달 동안 일해요. (Từ tháng sau, làm hai tháng.) → Cô ấy sẽ làm việc ở công ty. ①③④ còn lại không được nhắc; lưu ý đăng ký 2 nơi nhưng chỉ 1 nơi nhận. Cụm then chốt: 인턴 = thực tập sinh; 연락이 오다 [열라기 오다] = có liên lạc/hồi âm."
      },
      {
        script: [
          { s: "B", t: "버스 카드가 없어요. 어떻게 해요?" },
          { s: "A", t: "현금으로 낼 수 있어요." },
          { s: "B", t: "천 원짜리밖에 없어요." },
          { s: "A", t: "괜찮아요. 기사님께 드리면 돼요." }
        ],
        q: "다음을 듣고 질문에 답하십시오. 여자는 버스 요금을 어떻게 냅니까?",
        options: ["현금으로 냅니다", "카드로 냅니다", "친구가 냅니다", "내지 않습니다"],
        answer: 0,
        explain: "Kịch bản: B: 버스 카드가 없어요. 어떻게 해요? (Tôi không có thẻ xe buýt. Làm sao đây?) A: 현금으로 낼 수 있어요. (Trả tiền mặt được.) B: 천 원짜리밖에 없어요. (Tôi chỉ có tờ 1.000 won.) A: 괜찮아요. 기사님께 드리면 돼요. (Không sao, đưa cho bác tài là được.) → Cô trả bằng tiền mặt. ② không có thẻ, ③④ không đúng nội dung. Cụm then chốt: 요금을 내다 = trả tiền vé; -밖에 없어요 = chỉ có..."
      },
      {
        script: [
          { s: "A", t: "어제 본 영화 어땠어요?" },
          { s: "B", t: "처음에는 재미없었는데 끝이 감동적이었어요." },
          { s: "A", t: "저도 보고 싶어요. 아직 극장에서 해요?" },
          { s: "B", t: "네, 이번 주까지만 해요. 빨리 보세요." }
        ],
        q: "다음을 듣고 질문에 답하십시오. 영화에 대해 알 수 있는 것은 무엇입니까?",
        options: ["처음부터 재미있었습니다", "다음 달까지 볼 수 있습니다", "끝이 슬프지 않았습니다", "이번 주까지만 볼 수 있습니다"],
        answer: 3,
        explain: "Kịch bản: A: 어제 본 영화 어땠어요? (Phim hôm qua thế nào?) B: 처음에는 재미없었는데 끝이 감동적이었어요. (Đầu phim chán nhưng đoạn cuối cảm động.) A: 저도 보고 싶어요. 아직 극장에서 해요? (Tôi cũng muốn xem. Rạp còn chiếu không?) B: 네, 이번 주까지만 해요. 빨리 보세요. (Còn, chỉ chiếu đến hết tuần này. Xem nhanh nhé.) → Đúng là chỉ xem được đến hết tuần này. ① đầu phim chán, ② đổi thời gian, ③ đoạn cuối cảm động, không suy ra chắc chắn được là không buồn nên không phải thông tin biết được. Cụm then chốt: 감동적이다 = cảm động; -까지만 = chỉ đến..."
      },
      {
        script: [
          { s: "B", t: "강아지를 키우고 싶어요." },
          { s: "A", t: "집에서 키워도 돼요?" },
          { s: "B", t: "아니요, 주인아주머니가 안 된다고 했어요." },
          { s: "A", t: "그럼 나중에 큰 집으로 이사 가면 키우세요." }
        ],
        q: "다음을 듣고 질문에 답하십시오. 여자는 왜 강아지를 못 키웁니까?",
        options: ["강아지를 싫어해서", "시간이 없어서", "돈이 없어서", "집주인이 안 된다고 해서"],
        answer: 3,
        explain: "Kịch bản: B: 강아지를 키우고 싶어요. (Tôi muốn nuôi chó con.) A: 집에서 키워도 돼요? (Nuôi ở nhà được không?) B: 아니요, 주인아주머니가 안 된다고 했어요. (Không, bà chủ nhà nói không được.) A: 그럼 나중에 큰 집으로 이사 가면 키우세요. (Vậy sau này chuyển nhà lớn rồi nuôi.) → Lý do là chủ nhà không cho. ① cô ấy muốn nuôi, ②③ không được nhắc. Cụm then chốt: 키워도 돼요 = nuôi có được không (xin phép); 안 된다고 했어요 = nói là không được."
      },
      {
        script: [
          { s: "B", t: "내일 아침 일찍 일어나야 해요." },
          { s: "A", t: "왜요? 수업이 몇 시예요?" },
          { s: "B", t: "수업은 아홉 시인데 아르바이트가 일곱 시에 있어요." },
          { s: "A", t: "그럼 오늘 일찍 자세요." }
        ],
        q: "다음을 듣고 질문에 답하십시오. 여자는 왜 일찍 일어나야 합니까?",
        options: ["아르바이트 때문에", "수업 때문에", "여행 때문에", "운동 때문에"],
        answer: 0,
        explain: "Kịch bản: B: 내일 아침 일찍 일어나야 해요. (Mai tôi phải dậy sớm.) A: 왜요? 수업이 몇 시예요? (Sao vậy? Lớp học mấy giờ?) B: 수업은 아홉 시인데 아르바이트가 일곱 시에 있어요. (Lớp 9 giờ nhưng việc làm thêm lúc 7 giờ.) A: 그럼 오늘 일찍 자세요. (Vậy hôm nay ngủ sớm nhé.) → Lý do dậy sớm là việc làm thêm 7 giờ. ② lớp học 9 giờ, không sớm, ③④ không được nhắc. Cụm then chốt: -아야 해요 = phải...; 수업은...인데 = lớp thì... nhưng..."
      },
      {
        script: [
          { s: "A", t: "새 식당이 생겼어요. 같이 가 볼까요?" },
          { s: "B", t: "학교 앞이에요? 무슨 음식이에요?" },
          { s: "A", t: "아니요, 역 앞에 있어요. 베트남 음식을 팔아요." },
          { s: "B", t: "좋아요. 금요일 저녁에 가요." }
        ],
        q: "다음을 듣고 질문에 답하십시오. 새 식당은 어디에 있습니까?",
        options: ["학교 앞", "역 앞", "시장 안", "공원 옆"],
        answer: 1,
        explain: "Kịch bản: A: 새 식당이 생겼어요. 같이 가 볼까요? (Có quán mới mở. Đi thử cùng nhé?) B: 학교 앞이에요? 무슨 음식이에요? (Trước trường à? Món gì?) A: 아니요, 역 앞에 있어요. 베트남 음식을 팔아요. (Không, trước ga. Bán đồ ăn Việt Nam.) B: 좋아요. 금요일 저녁에 가요. (Được. Tối thứ Sáu đi.) → Vị trí là 역 앞 (trước ga). ① 학교 앞 bị phủ định rõ, ③④ không được nhắc. Cụm then chốt: 생기다 = mới xuất hiện/mở; 팔아요 = bán."
      },
      {
        script: [
          { s: "B", t: "운동을 시작했어요?" },
          { s: "A", t: "네, 아침마다 공원에서 달려요." },
          { s: "B", t: "몇 시에 일어나요?" },
          { s: "A", t: "여섯 시에 일어나서 삼십 분 달려요." },
          { s: "B", t: "수영도 해요?" },
          { s: "A", t: "아니요, 달리기만 해요." }
        ],
        q: "다음을 듣고 질문에 답하십시오. 남자는 아침에 무엇을 합니까?",
        options: ["수영을 합니다", "자전거를 탑니다", "공원에서 달립니다", "헬스장에 갑니다"],
        answer: 2,
        explain: "Kịch bản: B: 운동을 시작했어요? (Anh bắt đầu tập thể dục chưa?) A: 네, 아침마다 공원에서 달려요. (Rồi, mỗi sáng tôi chạy ở công viên.) B: 몇 시에 일어나요? (Mấy giờ dậy?) A: 여섯 시에 일어나서 삼십 분 달려요. (Dậy 6 giờ, chạy 30 phút.) B: 수영도 해요? (Anh có bơi không?) A: 아니요, 달리기만 해요. (Không, chỉ chạy thôi.) → Hoạt động là chạy ở công viên. ① bơi bị phủ định rõ, ②④ không được nhắc. Cụm then chốt: 아침마다 = mỗi buổi sáng; 달려요 = chạy (bộ)."
      },
      {
        script: [
          { s: "B", t: "이 옷은 너무 커요. 작은 사이즈 있어요?" },
          { s: "A", t: "죄송합니다. 이 색깔은 작은 사이즈가 없어요." },
          { s: "B", t: "다른 색깔은 있어요?" },
          { s: "A", t: "파란색은 작은 사이즈가 있어요." },
          { s: "B", t: "그럼 파란색으로 주세요." }
        ],
        q: "다음을 듣고 질문에 답하십시오. 여자는 어떤 옷을 삽니까?",
        options: ["작은 파란색 옷", "큰 파란색 옷", "작은 빨간색 옷", "큰 옷"],
        answer: 0,
        explain: "Kịch bản: B: 이 옷은 너무 커요. 작은 사이즈 있어요? (Áo này to quá. Có cỡ nhỏ không?) A: 죄송합니다. 이 색깔은 작은 사이즈가 없어요. (Xin lỗi, màu này không có cỡ nhỏ.) B: 다른 색깔은 있어요? (Màu khác có không?) A: 파란색은 작은 사이즈가 있어요. (Màu xanh dương có cỡ nhỏ.) B: 그럼 파란색으로 주세요. (Vậy lấy màu xanh dương.) → Cô mua áo xanh dương cỡ nhỏ. ② sai cỡ, ③ màu đỏ không hề được nhắc, cô chốt màu xanh dương, ④ áo to bị chê. Cụm then chốt: 너무 커요 = to quá; 다른 색깔 = màu khác."
      },
      {
        script: [
          { s: "A", t: "도서관 자리가 없어요. 어디에서 공부해요?" },
          { s: "B", t: "카페에서 공부하는 건 어때요?" },
          { s: "A", t: "카페는 시끄러워서 집중이 안 돼요." },
          { s: "B", t: "그럼 빈 교실에서 해요. 삼 층에 빈 교실이 있어요." },
          { s: "A", t: "좋아요. 거기로 가요." }
        ],
        q: "다음을 듣고 질문에 답하십시오. 두 사람은 어디에서 공부할 겁니까?",
        options: ["도서관", "카페", "집", "빈 교실"],
        answer: 3,
        explain: "Kịch bản: A: 도서관 자리가 없어요. 어디에서 공부해요? (Thư viện hết chỗ. Học ở đâu đây?) B: 카페에서 공부하는 건 어때요? (Học ở quán cà phê thì sao?) A: 카페는 시끄러워서 집중이 안 돼요. (Quán ồn nên không tập trung được.) B: 그럼 빈 교실에서 해요. 삼 층에 빈 교실이 있어요. (Vậy học ở phòng học trống. Tầng 3 có phòng trống.) A: 좋아요. 거기로 가요. (Được, đến đó đi.) → Địa điểm chốt là 빈 교실. ① thư viện hết chỗ, ② quán cà phê bị từ chối, ③ không nhắc nhà. Cụm then chốt: 자리가 없어요 = hết chỗ; 집중이 안 돼요 = không tập trung được."
      },
      {
        script: [
          { s: "B", t: "한국어를 잘하시네요. 어떻게 공부했어요?" },
          { s: "A", t: "한국 친구들과 자주 이야기했어요." },
          { s: "B", t: "학원에도 다녔어요?" },
          { s: "A", t: "아니요, 혼자 책으로 공부하고 친구들과 연습했어요." }
        ],
        q: "다음을 듣고 질문에 답하십시오. 남자는 한국어를 어떻게 공부했습니까?",
        options: ["학원에서만 공부했습니다", "한국에서 학교를 다녔습니다", "책으로 공부하고 친구들과 연습했습니다", "드라마만 봤습니다"],
        answer: 2,
        explain: "Kịch bản: B: 한국어를 잘하시네요. 어떻게 공부했어요? (Anh giỏi tiếng Hàn quá. Học thế nào vậy?) A: 한국 친구들과 자주 이야기했어요. (Tôi thường nói chuyện với bạn Hàn.) B: 학원에도 다녔어요? (Có đi học trung tâm không?) A: 아니요, 혼자 책으로 공부하고 친구들과 연습했어요. (Không, tôi tự học bằng sách và luyện với bạn.) → Cách học là sách + luyện với bạn. ① bị phủ định, ②④ không được nhắc. Cụm then chốt: 학원에 다니다 = đi học trung tâm; 혼자 = một mình/tự."
      },
      {
        script: [
          { s: "A", t: "내일 비가 온대요. 소풍은 어떻게 해요?" },
          { s: "B", t: "비가 오면 다음 주로 미뤄요." },
          { s: "A", t: "그럼 음식은 준비하지 마세요." },
          { s: "B", t: "네, 오늘 저녁에 다시 연락할게요." }
        ],
        q: "다음을 듣고 질문에 답하십시오. 비가 오면 소풍은 어떻게 됩니까?",
        options: ["내일 합니다", "다음 주로 미룹니다", "취소합니다", "집에서 합니다"],
        answer: 1,
        explain: "Kịch bản: A: 내일 비가 온대요. 소풍은 어떻게 해요? (Nghe nói mai mưa. Buổi dã ngoại sao đây?) B: 비가 오면 다음 주로 미뤄요. (Nếu mưa thì hoãn sang tuần sau.) A: 그럼 음식은 준비하지 마세요. (Vậy đừng chuẩn bị đồ ăn.) B: 네, 오늘 저녁에 다시 연락할게요. (Vâng, tối nay tôi liên lạc lại.) → Nếu mưa thì hoãn sang tuần sau. ① không làm ngày mai nếu mưa, ③ hoãn chứ không hủy, ④ không nhắc ở nhà. Cụm then chốt: 미루다 = hoãn, dời lại; -지 마세요 = đừng..."
      },
      {
        script: [
          { s: "A", t: "이 가게는 몇 시까지 해요?" },
          { s: "B", t: "평일에는 밤 열 시까지, 주말에는 아홉 시까지 해요." },
          { s: "A", t: "오늘은 토요일이니까 아홉 시까지네요." },
          { s: "B", t: "네, 지금 여덟 시니까 빨리 사세요." }
        ],
        q: "다음을 듣고 질문에 답하십시오. 이 가게는 오늘 몇 시까지 합니까?",
        options: ["여덟 시", "열 시", "아홉 시", "열한 시"],
        answer: 2,
        explain: "Kịch bản: A: 이 가게는 몇 시까지 해요? (Cửa hàng này mở đến mấy giờ?) B: 평일에는 밤 열 시까지, 주말에는 아홉 시까지 해요. (Ngày thường đến 10 giờ tối, cuối tuần đến 9 giờ.) A: 오늘은 토요일이니까 아홉 시까지네요. (Hôm nay thứ Bảy nên đến 9 giờ nhỉ.) B: 네, 지금 여덟 시니까 빨리 사세요. (Đúng, giờ 8 giờ rồi, mua nhanh nhé.) → Hôm nay đóng lúc 9 giờ. ① 여덟 시 là giờ hiện tại, ② 열 시 là ngày thường, ④ không xuất hiện. Cụm then chốt: 평일 [평일] = ngày thường; 주말 = cuối tuần."
      },
      {
        script: [
          { s: "B", t: "동생이 한국에 놀러 온대요." },
          { s: "A", t: "언제 와요? 어디에서 자요?" },
          { s: "B", t: "다음 달에 와서 제 집에서 일주일 자요." },
          { s: "A", t: "좋겠네요. 같이 여행도 가요?" },
          { s: "B", t: "네, 경주에 갈 거예요." }
        ],
        q: "다음을 듣고 질문에 답하십시오. 여자의 동생은 한국에서 무엇을 합니까?",
        options: ["한국어를 공부합니다", "여자의 집에서 자고 여행을 갑니다", "호텔에서 잡니다", "일주일 동안 일합니다"],
        answer: 1,
        explain: "Kịch bản: B: 동생이 한국에 놀러 온대요. (Em tôi sắp sang Hàn chơi.) A: 언제 와요? 어디에서 자요? (Khi nào đến? Ngủ ở đâu?) B: 다음 달에 와서 제 집에서 일주일 자요. (Tháng sau đến, ngủ ở nhà tôi một tuần.) A: 좋겠네요. 같이 여행도 가요? (Thích nhé. Có đi du lịch cùng không?) B: 네, 경주에 갈 거예요. (Có, sẽ đi Gyeongju.) → Em ngủ ở nhà chị và đi du lịch. ①④ không được nhắc, ③ ngủ ở nhà chứ không phải khách sạn. Cụm then chốt: 놀러 오다 = đến chơi; -대요 = nghe nói/sắp (tường thuật)."
      },
      {
        script: [
          { s: "B", t: "회의 자료를 이메일로 보냈어요?" },
          { s: "A", t: "아직요. 파일이 너무 커서 안 보내져요." },
          { s: "B", t: "그럼 직접 가져다주세요." },
          { s: "A", t: "네, 점심 먹고 사무실로 갈게요." }
        ],
        q: "다음을 듣고 질문에 답하십시오. 남자는 자료를 어떻게 줄 겁니까?",
        options: ["이메일로 보낼 겁니다", "우편으로 보낼 겁니다", "친구에게 줄 겁니다", "직접 가져다줄 겁니다"],
        answer: 3,
        explain: "Kịch bản: B: 회의 자료를 이메일로 보냈어요? (Gửi tài liệu họp qua email chưa?) A: 아직요. 파일이 너무 커서 안 보내져요. (Chưa. File lớn quá nên không gửi được.) B: 그럼 직접 가져다주세요. (Vậy mang trực tiếp đến nhé.) A: 네, 점심 먹고 사무실로 갈게요. (Vâng, ăn trưa xong tôi đến văn phòng.) → Anh sẽ mang trực tiếp. ① email gửi không được, ②③ không được nhắc. Cụm then chốt: 너무 커서 = vì quá lớn; 직접 = trực tiếp."
      },
      {
        script: [
          { s: "B", t: "이 약은 하루에 몇 번 먹어요?" },
          { s: "A", t: "하루에 세 번, 밥 먹고 드세요." },
          { s: "B", t: "며칠 동안 먹어야 해요?" },
          { s: "A", t: "삼 일 동안 드시고 다시 오세요." }
        ],
        q: "다음을 듣고 질문에 답하십시오. 여자는 약을 어떻게 먹어야 합니까?",
        options: ["하루에 세 번 밥 먹고 먹습니다", "하루에 한 번 먹습니다", "밥 먹기 전에 먹습니다", "일주일 동안 먹습니다"],
        answer: 0,
        explain: "Kịch bản: B: 이 약은 하루에 몇 번 먹어요? (Thuốc này ngày uống mấy lần?) A: 하루에 세 번, 밥 먹고 드세요. (Ngày 3 lần, uống sau bữa ăn.) B: 며칠 동안 먹어야 해요? (Uống mấy ngày?) A: 삼 일 동안 드시고 다시 오세요. (Uống 3 ngày rồi đến lại.) → Đúng là ngày 3 lần sau ăn. ② sai số lần, ③ ngược (sau ăn, không phải trước), ④ 3 ngày chứ không phải một tuần. Cụm then chốt: 밥 먹고 = sau khi ăn cơm; 며칠 동안 = trong mấy ngày."
      },
      {
        script: [
          { s: "B", t: "자전거를 빌릴 수 있어요?" },
          { s: "A", t: "네, 한 시간에 천 원이에요." },
          { s: "B", t: "두 시간 빌릴게요. 신분증이 필요해요?" },
          { s: "A", t: "네, 신분증을 맡기세요." }
        ],
        q: "다음을 듣고 질문에 답하십시오. 여자는 자전거를 얼마에 빌립니까?",
        options: ["천 원", "이천 원", "삼천 원", "오천 원"],
        answer: 1,
        explain: "Kịch bản: B: 자전거를 빌릴 수 있어요? (Thuê xe đạp được không?) A: 네, 한 시간에 천 원이에요. (Được, 1.000 won một giờ.) B: 두 시간 빌릴게요. 신분증이 필요해요? (Tôi thuê 2 giờ. Cần giấy tờ tùy thân không?) A: 네, 신분증을 맡기세요. (Có, gửi lại giấy tờ nhé.) → 2 giờ × 1.000 = 이천 원. ① là giá 1 giờ, ③④ tính sai. Cụm then chốt: 빌리다 = thuê/mượn; 맡기다 = gửi giữ lại."
      },
      {
        script: [
          { s: "B", t: "한국 음식을 만들 수 있어요?" },
          { s: "A", t: "김치찌개는 만들 수 있는데 불고기는 못 만들어요." },
          { s: "B", t: "누구에게 배웠어요?" },
          { s: "A", t: "인터넷 영상을 보고 배웠어요." }
        ],
        q: "다음을 듣고 질문에 답하십시오. 남자는 어떤 음식을 만들 수 있습니까?",
        options: ["김치찌개", "불고기", "비빔밥", "냉면"],
        answer: 0,
        explain: "Kịch bản: B: 한국 음식을 만들 수 있어요? (Anh nấu được món Hàn không?) A: 김치찌개는 만들 수 있는데 불고기는 못 만들어요. (Canh kimchi thì nấu được nhưng bulgogi thì không.) B: 누구에게 배웠어요? (Học từ ai?) A: 인터넷 영상을 보고 배웠어요. (Xem video trên mạng mà học.) → Món nấu được là 김치찌개. ② bị phủ định rõ, ③④ không được nhắc. Cụm then chốt: -ㄹ 수 있는데... 못 = ...thì được nhưng... không; 영상을 보고 = xem video."
      },
      {
        script: [
          { s: "A", t: "시험 결과가 나왔어요?" },
          { s: "B", t: "네, 어제 나왔어요. 합격했어요!" },
          { s: "A", t: "축하해요! 몇 점 받았어요?" },
          { s: "B", t: "백 점 만점에 팔십오 점이에요." }
        ],
        q: "다음을 듣고 질문에 답하십시오. 여자는 시험에서 몇 점을 받았습니까?",
        options: ["백 점", "구십 점", "팔십오 점", "칠십오 점"],
        answer: 2,
        explain: "Kịch bản: A: 시험 결과가 나왔어요? (Kết quả thi có chưa?) B: 네, 어제 나왔어요. 합격했어요! (Có hôm qua rồi. Tôi đỗ!) A: 축하해요! 몇 점 받았어요? (Chúc mừng! Được mấy điểm?) B: 백 점 만점에 팔십오 점이에요. (85 trên 100 điểm.) → Điểm là 팔십오 점. ① 백 점 là điểm tối đa, ②④ là số nhiễu. Cụm then chốt: 합격하다 [합꺼카다] = đỗ; 만점에 = trên thang điểm tối đa."
      },
      {
        script: [
          { s: "B", t: "주말에 봉사 활동을 해요?" },
          { s: "A", t: "네, 노인들을 도와드려요." },
          { s: "B", t: "무슨 일을 해요?" },
          { s: "A", t: "같이 산책하고 이야기를 나눠요." }
        ],
        q: "다음을 듣고 질문에 답하십시오. 남자는 주말에 무엇을 합니까?",
        options: ["아르바이트를 합니다", "혼자 산책을 합니다", "여행을 갑니다", "봉사 활동을 합니다"],
        answer: 3,
        explain: "Kịch bản: B: 주말에 봉사 활동을 해요? (Cuối tuần anh làm tình nguyện à?) A: 네, 노인들을 도와드려요. (Vâng, tôi giúp các cụ già.) B: 무슨 일을 해요? (Làm việc gì?) A: 같이 산책하고 이야기를 나눠요. (Cùng đi dạo và trò chuyện.) → Hoạt động là 봉사 활동. ①③ không được nhắc, ② anh đi dạo cùng các cụ già chứ không đi một mình. Cụm then chốt: 봉사 활동 = hoạt động tình nguyện; 도와드리다 = giúp (kính ngữ)."
      },
      {
        script: [
          { s: "A", t: "새 안경을 맞췄어요?" },
          { s: "B", t: "아니요, 렌즈를 꼈어요." },
          { s: "A", t: "잘 보여요?" },
          { s: "B", t: "네, 그런데 오래 끼면 눈이 아파요." }
        ],
        q: "다음을 듣고 질문에 답하십시오. 여자에 대해 알 수 있는 것은 무엇입니까?",
        options: ["안경을 새로 맞췄습니다", "렌즈를 오래 끼면 눈이 아픕니다", "눈이 안 보입니다", "렌즈를 안 낍니다"],
        answer: 1,
        explain: "Kịch bản: A: 새 안경을 맞췄어요? (Cô cắt kính mới à?) B: 아니요, 렌즈를 꼈어요. (Không, tôi đeo kính áp tròng.) A: 잘 보여요? (Nhìn rõ không?) B: 네, 그런데 오래 끼면 눈이 아파요. (Rõ, nhưng đeo lâu thì đau mắt.) → Đúng là đeo lâu đau mắt. ① bị phủ định, ③ nhìn rõ, ④ cô đang đeo lens. Cụm then chốt: 안경을 맞추다 = cắt kính; 렌즈를 끼다 = đeo kính áp tròng."
      },
      {
        script: [
          { s: "B", t: "기차표는 예매했어요?" },
          { s: "A", t: "네, 아침 여덟 시 기차예요." },
          { s: "B", t: "부산에 몇 시에 도착해요?" },
          { s: "A", t: "열한 시쯤 도착해요. 점심은 부산에서 먹어요." }
        ],
        q: "다음을 듣고 질문에 답하십시오. 남자는 부산에 몇 시쯤 도착합니까?",
        options: ["여덟 시", "열 시", "열한 시", "열두 시"],
        answer: 2,
        explain: "Kịch bản: B: 기차표는 예매했어요? (Đặt vé tàu chưa?) A: 네, 아침 여덟 시 기차예요. (Rồi, tàu 8 giờ sáng.) B: 부산에 몇 시에 도착해요? (Mấy giờ đến Busan?) A: 열한 시쯤 도착해요. 점심은 부산에서 먹어요. (Khoảng 11 giờ đến. Ăn trưa ở Busan.) → Giờ đến là 열한 시쯤. ① 여덟 시 là giờ tàu chạy, ②④ là số nhiễu. Cụm then chốt: 예매하다 = đặt vé trước; 도착하다 [도차카다] = đến nơi."
      },
      {
        script: [
          { s: "B", t: "이 책을 다 읽으면 빌려줄 수 있어요?" },
          { s: "A", t: "네, 내일까지 다 읽을 거예요." },
          { s: "B", t: "그럼 모레 빌려주세요." },
          { s: "A", t: "좋아요. 모레 학교에서 줄게요." }
        ],
        q: "다음을 듣고 질문에 답하십시오. 여자는 책을 언제 받습니까?",
        options: ["모레", "내일", "오늘", "다음 주"],
        answer: 0,
        explain: "Kịch bản: B: 이 책을 다 읽으면 빌려줄 수 있어요? (Đọc xong cuốn này cho tôi mượn được không?) A: 네, 내일까지 다 읽을 거예요. (Được, đến mai tôi đọc xong.) B: 그럼 모레 빌려주세요. (Vậy ngày kia cho mượn nhé.) A: 좋아요. 모레 학교에서 줄게요. (Được. Ngày kia tôi đưa ở trường.) → Ngày nhận sách là 모레. ② 내일 là ngày đọc xong, chưa đưa, ③④ không đúng. Cụm then chốt: 모레 = ngày kia; 빌려주다 = cho mượn."
      },
      {
        script: [
          { s: "B", t: "사진을 찍어 줄 수 있어요?" },
          { s: "A", t: "네, 어디에서 찍을까요?" },
          { s: "B", t: "저기 나무 앞은 사람이 많아요. 꽃 앞에서 찍어 주세요." },
          { s: "A", t: "좋아요. 하나, 둘, 셋!" }
        ],
        q: "다음을 듣고 질문에 답하십시오. 여자는 어디에서 사진을 찍습니까?",
        options: ["나무 앞", "건물 앞", "바다 앞", "꽃 앞"],
        answer: 3,
        explain: "Kịch bản: B: 사진을 찍어 줄 수 있어요? (Chụp ảnh giúp tôi được không?) A: 네, 어디에서 찍을까요? (Được, chụp ở đâu?) B: 저기 나무 앞은 사람이 많아요. 꽃 앞에서 찍어 주세요. (Trước cây đằng kia đông người. Chụp trước chỗ hoa nhé.) A: 좋아요. 하나, 둘, 셋! (Được. Một, hai, ba!) → Vị trí chụp là 꽃 앞. ① trước cây đông người nên bị bỏ, ②③ không được nhắc. Cụm then chốt: 찍어 주세요 = chụp giúp; 저기 = đằng kia."
      },
      {
        script: [
          { s: "B", t: "오늘 수업이 일찍 끝났어요." },
          { s: "A", t: "왜요? 선생님이 안 오셨어요?" },
          { s: "B", t: "아니요, 시험이 있어서 빨리 끝났어요." },
          { s: "A", t: "그럼 지금 집에 가요?" },
          { s: "B", t: "아니요, 도서관에서 공부할 거예요." }
        ],
        q: "다음을 듣고 질문에 답하십시오. 여자는 수업이 끝나고 무엇을 합니까?",
        options: ["도서관에서 공부합니다", "집에 갑니다", "시험을 봅니다", "선생님을 만납니다"],
        answer: 0,
        explain: "Kịch bản: B: 오늘 수업이 일찍 끝났어요. (Hôm nay lớp tan sớm.) A: 왜요? 선생님이 안 오셨어요? (Sao vậy? Thầy không đến à?) B: 아니요, 시험이 있어서 빨리 끝났어요. (Không, có bài kiểm tra nên kết thúc nhanh.) A: 그럼 지금 집에 가요? (Vậy giờ về nhà à?) B: 아니요, 도서관에서 공부할 거예요. (Không, tôi học ở thư viện.) → Sau giờ học cô học ở thư viện. ② bị phủ định, ③ kiểm tra đã xong trong giờ, ④ không nhắc gặp thầy. Cụm then chốt: 일찍 끝나다 = kết thúc sớm; 시험이 있어서 = vì có bài kiểm tra."
      },
      {
        script: [
          { s: "B", t: "한국 드라마를 좋아해요?" },
          { s: "A", t: "네, 매일 봐요. 한국어도 배울 수 있어요." },
          { s: "B", t: "자막으로 봐요?" },
          { s: "A", t: "처음에는 자막을 봤는데 지금은 자막 없이 봐요." }
        ],
        q: "다음을 듣고 질문에 답하십시오. 남자는 지금 드라마를 어떻게 봅니까?",
        options: ["자막으로 봅니다", "자막 없이 봅니다", "가끔 봅니다", "한국어로 안 봅니다"],
        answer: 1,
        explain: "Kịch bản: B: 한국 드라마를 좋아해요? (Anh thích phim Hàn không?) A: 네, 매일 봐요. 한국어도 배울 수 있어요. (Có, xem mỗi ngày. Còn học được tiếng Hàn.) B: 자막으로 봐요? (Xem có phụ đề à?) A: 처음에는 자막을 봤는데 지금은 자막 없이 봐요. (Ban đầu xem phụ đề nhưng giờ xem không phụ đề.) → Hiện tại xem không phụ đề. ① là cách xem ban đầu, ③ xem mỗi ngày, ④ ngược nội dung. Cụm then chốt: 자막 = phụ đề; 없이 = không có/không dùng."
      },
      {
        script: [
          { s: "A", t: "이사 준비는 다 했어요?" },
          { s: "B", t: "짐은 다 쌌는데 청소만 남았어요." },
          { s: "A", t: "제가 도와줄까요?" },
          { s: "B", t: "고마워요. 토요일 오전에 와 주세요." }
        ],
        q: "다음을 듣고 질문에 답하십시오. 이사 준비에서 여자가 아직 하지 않은 것은 무엇입니까?",
        options: ["짐을 싸는 것", "친구에게 고맙다고 말하는 것", "친구와 토요일 약속을 정하는 것", "청소를 하는 것"],
        answer: 3,
        explain: "Kịch bản: A: 이사 준비는 다 했어요? (Chuẩn bị chuyển nhà xong chưa?) B: 짐은 다 쌌는데 청소만 남았어요. (Đồ đóng xong, chỉ còn dọn dẹp.) A: 제가 도와줄까요? (Tôi giúp nhé?) B: 고마워요. 토요일 오전에 와 주세요. (Cảm ơn. Sáng thứ Bảy đến giúp nhé.) → Trong phần chuẩn bị chuyển nhà, việc còn lại duy nhất là 청소 (dọn dẹp): \"청소만 남았어요\". ① đồ đã đóng gói xong, ② cô đã cảm ơn bạn, ③ đã hẹn bạn sáng thứ Bảy đến giúp. Cụm then chốt: 짐을 싸다 = đóng gói đồ; -만 남았어요 = chỉ còn lại..."
      },
      {
        script: [
          { s: "A", t: "회의실 예약했어요?" },
          { s: "B", t: "네, 회의도 두 시부터 네 시까지예요. 회의실도 예약했어요." },
          { s: "A", t: "사람이 몇 명 와요?" },
          { s: "B", t: "열 명쯤 와요. 의자를 더 가져와야 해요." }
        ],
        q: "다음을 듣고 질문에 답하십시오. 회의는 몇 시간 동안 합니까?",
        options: ["한 시간", "세 시간", "두 시간", "네 시간"],
        answer: 2,
        explain: "Kịch bản: A: 회의실 예약했어요? (Đặt phòng họp chưa?) B: 네, 회의도 두 시부터 네 시까지예요. 회의실도 예약했어요. (Rồi, cuộc họp cũng từ 2 giờ đến 4 giờ. Phòng họp cũng đã đặt.) A: 사람이 몇 명 와요? (Mấy người đến?) B: 열 명쯤 와요. 의자를 더 가져와야 해요. (Khoảng 10 người. Phải mang thêm ghế.) → Giờ họp được nói rõ là 2 giờ đến 4 giờ, tức 두 시간 (2 tiếng). ①③④ tính sai khoảng thời gian; chú ý 네 시 là giờ kết thúc, không phải thời lượng. Cụm then chốt: -부터 -까지 = từ... đến...; 몇 시간 동안 = trong mấy tiếng."
      },
      {
        script: [
          { s: "B", t: "한국에서 제일 맛있었던 음식이 뭐예요?" },
          { s: "A", t: "삼겹살이 제일 맛있었어요." },
          { s: "B", t: "매운 음식은 잘 먹어요?" },
          { s: "A", t: "아니요, 매운 건 잘 못 먹어요. 떡볶이는 너무 매웠어요." }
        ],
        q: "다음을 듣고 질문에 답하십시오. 남자에 대해 알 수 있는 것은 무엇입니까?",
        options: ["매운 음식을 좋아합니다", "떡볶이를 제일 좋아합니다", "삼겹살을 맛있게 먹었습니다", "한국 음식을 안 먹었습니다"],
        answer: 2,
        explain: "Kịch bản: B: 한국에서 제일 맛있었던 음식이 뭐예요? (Món ngon nhất ở Hàn là gì?) A: 삼겹살이 제일 맛있었어요. (Thịt ba chỉ nướng ngon nhất.) B: 매운 음식은 잘 먹어요? (Anh ăn cay tốt không?) A: 아니요, 매운 건 잘 못 먹어요. 떡볶이는 너무 매웠어요. (Không, tôi ăn cay kém. Tteokbokki cay quá.) → Đúng là 삼겹살 ngon nhất với anh. ①③ ngược nội dung, ④ anh đã ăn món Hàn. Cụm then chốt: 제일 맛있었어요 = ngon nhất; 잘 못 먹어요 = ăn không tốt/kém."
      },
      {
        script: [
          { s: "B", t: "내일 면접이 있어요. 긴장돼요." },
          { s: "A", t: "준비는 많이 했어요?" },
          { s: "B", t: "네, 친구와 연습도 했어요." },
          { s: "A", t: "그럼 잘할 거예요. 일찍 자고 아침을 꼭 먹으세요." }
        ],
        q: "다음을 듣고 질문에 답하십시오. 여자는 내일 무엇을 합니까?",
        options: ["시험을 봅니다", "친구를 만납니다", "여행을 갑니다", "면접을 봅니다"],
        answer: 3,
        explain: "Kịch bản: B: 내일 면접이 있어요. 긴장돼요. (Mai tôi có buổi phỏng vấn. Hồi hộp quá.) A: 준비는 많이 했어요? (Chuẩn bị nhiều chưa?) B: 네, 친구와 연습도 했어요. (Rồi, còn luyện với bạn nữa.) A: 그럼 잘할 거예요. 일찍 자고 아침을 꼭 먹으세요. (Vậy sẽ làm tốt. Ngủ sớm và nhất định ăn sáng nhé.) → Ngày mai cô đi phỏng vấn. ② bạn là người luyện cùng trước đó, ①③ không được nhắc. Cụm then chốt: 면접 = phỏng vấn; 긴장되다 = hồi hộp, căng thẳng."
      },
      {
        script: [
          { s: "B", t: "이 가방은 무겁지 않아요?" },
          { s: "A", t: "책이 다섯 권 들어 있어요." },
          { s: "B", t: "왜 책을 많이 가져왔어요?" },
          { s: "A", t: "도서관에 반납해야 해요. 오늘까지예요." }
        ],
        q: "다음을 듣고 질문에 답하십시오. 남자는 왜 도서관에 갑니까?",
        options: ["책을 빌리려고", "책을 반납하려고", "공부하려고", "친구를 만나려고"],
        answer: 1,
        explain: "Kịch bản: B: 이 가방은 무겁지 않아요? (Túi này không nặng à?) A: 책이 다섯 권 들어 있어요. (Có 5 cuốn sách trong đó.) B: 왜 책을 많이 가져왔어요? (Sao mang nhiều sách vậy?) A: 도서관에 반납해야 해요. 오늘까지예요. (Phải trả cho thư viện. Hạn đến hôm nay.) → Mục đích là trả sách. ① ngược (trả chứ không mượn), ③④ không được nhắc. Cụm then chốt: 반납해야 해요 = phải trả lại; 오늘까지예요 = hạn đến hôm nay."
      },
      {
        script: [
          { s: "A", t: "주말에 뭐 했어요?" },
          { s: "B", t: "집에서 쉬려고 했는데 친구가 전화했어요." },
          { s: "A", t: "그래서요?" },
          { s: "B", t: "친구와 한강에서 자전거를 탔어요." }
        ],
        q: "다음을 듣고 질문에 답하십시오. 여자는 주말에 무엇을 했습니까?",
        options: ["친구와 자전거를 탔습니다", "집에서 쉬었습니다", "친구에게 먼저 전화했습니다", "한강에서 수영했습니다"],
        answer: 0,
        explain: "Kịch bản: A: 주말에 뭐 했어요? (Cuối tuần cô làm gì?) B: 집에서 쉬려고 했는데 친구가 전화했어요. (Định nghỉ ở nhà nhưng bạn gọi điện.) A: 그래서요? (Rồi sao?) B: 친구와 한강에서 자전거를 탔어요. (Tôi đạp xe với bạn ở sông Hàn.) → Việc đã làm là đạp xe với bạn. ② là ý định cũ bị đổi, ③ bạn là người gọi trước, không phải cô ấy gọi trước, ④ không bơi. Cụm then chốt: -려고 했는데 = định... nhưng; 자전거를 타다 = đạp xe."
      },
      {
        script: [
          { s: "B", t: "새로 생긴 카페에 가 봤어요?" },
          { s: "A", t: "네, 커피는 맛있는데 자리가 좁아요." },
          { s: "B", t: "가격은 어때요?" },
          { s: "A", t: "싸요. 아메리카노가 삼천 원이에요." }
        ],
        q: "다음을 듣고 질문에 답하십시오. 카페에 대해 알 수 있는 것은 무엇입니까?",
        options: ["커피가 맛없습니다", "커피가 싸고 맛있습니다", "자리가 넓습니다", "커피가 비쌉니다"],
        answer: 1,
        explain: "Kịch bản: B: 새로 생긴 카페에 가 봤어요? (Anh đến quán cà phê mới chưa?) A: 네, 커피는 맛있는데 자리가 좁아요. (Rồi, cà phê ngon nhưng chỗ hẹp.) B: 가격은 어때요? (Giá thế nào?) A: 싸요. 아메리카노가 삼천 원이에요. (Rẻ. Americano 3.000 won.) → Đúng là cà phê rẻ và ngon. ①③④ đều ngược nội dung. Cụm then chốt: 자리가 좁아요 = chỗ ngồi hẹp; 새로 생긴 = mới mở."
      },
      {
        script: [
          { s: "A", t: "한국어 수업은 일주일에 몇 번 있어요?" },
          { s: "B", t: "월요일, 수요일, 금요일에 있어요." },
          { s: "A", t: "숙제는 많아요?" },
          { s: "B", t: "네, 매일 숙제가 있어요. 그래서 바빠요." }
        ],
        q: "다음을 듣고 질문에 답하십시오. 한국어 수업은 일주일에 몇 번 있습니까?",
        options: ["두 번", "네 번", "세 번", "다섯 번"],
        answer: 2,
        explain: "Kịch bản: A: 한국어 수업은 일주일에 몇 번 있어요? (Lớp tiếng Hàn một tuần mấy buổi?) B: 월요일, 수요일, 금요일에 있어요. (Thứ Hai, thứ Tư, thứ Sáu.) A: 숙제는 많아요? (Bài tập nhiều không?) B: 네, 매일 숙제가 있어요. 그래서 바빠요. (Có, ngày nào cũng có bài tập. Nên bận.) → Ba ngày học là 세 번. ①②④ đếm sai; chú ý 숙제 매일 (bài tập mỗi ngày) không phải 수업 매일. Cụm then chốt: 일주일에 몇 번 = một tuần mấy lần; 숙제 = bài tập về nhà."
      }
    ]
  };
})();
