// Luyện đề TOPIK I — Nghe: Xác định địa điểm, thời gian, chủ đề
// Mỗi câu: { script:[{s,t}], q, options[4], answer (0-3), explain }
(function () {
  window.KR_TOPIK_EXAM = window.KR_TOPIK_EXAM || {};
  window.KR_TOPIK_EXAM["xac-dinh-dia-diem"] = {
    id: "xac-dinh-dia-diem",
    name: "Nghe: Địa điểm · Thời gian · Chủ đề",
    range: "Phần Nghe",
    desc: "Nghe hội thoại ngắn và xác định địa điểm, thời gian hoặc chủ đề của cuộc nói chuyện.",
    tip: [
      "Địa điểm: bắt từ khóa nơi chốn và hành động đặc trưng (주문하다 → nhà hàng, 책을 빌리다 → thư viện).",
      "Thời gian: nghe kỹ số giờ/ngày và từ chỉ thời gian (내일, 어제, 주말); đáp án nhiễu hay đổi số.",
      "Chủ đề: tìm ý chung cả hội thoại, đừng chọn chi tiết chỉ xuất hiện một lần."
    ],
    questions: [
      {
        script: [
          { s: "A", t: "여름휴가는 언제예요?" },
          { s: "B", t: "올해 8월에 일주일 쉬어요. 가족과 바다에 갈 거예요." }
        ],
        q: "다음을 듣고 질문에 답하십시오. 여름휴가는 언제입니까?",
        options: ["작년 8월", "올해 7월", "올해 8월", "올해 9월"],
        answer: 2,
        explain: "Kịch bản: A: 여름휴가는 언제예요? (Kỳ nghỉ hè của bạn khi nào?) B: 올해 8월에 일주일 쉬어요. 가족과 바다에 갈 거예요. (Tháng 8 năm nay tôi nghỉ một tuần. Tôi sẽ đi biển với gia đình.) Đáp án ③ 올해 8월 (tháng 8 năm nay). ① 작년 là năm ngoái; ② 7월 tháng 7 và ④ 9월 tháng 9 đều sai tháng. Cụm then chốt: 여름휴가 = kỳ nghỉ hè; 일주일 쉬다 = nghỉ một tuần."
      },
      {
        script: [
          { s: "A", t: "아침마다 길이 너무 막혀요." },
          { s: "B", t: "지하철로 바꾸는 게 어때요?" },
          { s: "A", t: "네, 회사까지 더 빨리 갈 수 있을 것 같아요." }
        ],
        q: "다음을 듣고 질문에 답하십시오. 무엇에 대해 이야기합니까?",
        options: ["날씨", "쇼핑", "출근 방법", "운동"],
        answer: 2,
        explain: "Kịch bản: A: 아침마다 길이 너무 막혀요. (Mỗi sáng đường tắc quá.) B: 지하철로 바꾸는 게 어때요? (Đổi sang tàu điện ngầm thì sao?) A: 네, 회사까지 더 빨리 갈 수 있을 것 같아요. (Ừ, chắc đến công ty nhanh hơn.) Đáp án ③ 출근 방법 (cách đi làm) vì cả đoạn bàn cách đến công ty vào buổi sáng: xe buýt tắc đường nên gợi ý đổi sang tàu điện ngầm. ① 날씨 thời tiết, ② 쇼핑 mua sắm, ④ 운동 thể dục không liên quan. Cụm then chốt: 길이 막히다 [마키다] = tắc đường; 바꾸다 = đổi/thay."
      },
      {
        script: [
          { s: "A", t: "그 영화를 언제 봤어요?" },
          { s: "B", t: "어제 저녁에 친구와 봤어요. 정말 재미있었어요." }
        ],
        q: "다음을 듣고 질문에 답하십시오. 영화를 언제 봤습니까?",
        options: ["오늘 저녁", "내일 저녁", "어제 저녁", "어제 아침"],
        answer: 2,
        explain: "Kịch bản: A: 그 영화를 언제 봤어요? (Bạn xem bộ phim đó khi nào?) B: 어제 저녁에 친구와 봤어요. 정말 재미있었어요. (Tối qua tôi xem với bạn. Rất hay.) Đáp án ③ 어제 저녁 (tối qua). ① 오늘 저녁 tối nay và ② 내일 저녁 tối mai là tương lai, không khớp 봤어요 (đã xem); ④ 어제 아침 sáng qua sai buổi. Cụm then chốt: 어제 저녁 = tối hôm qua; 재미있었어요 = đã rất hay."
      },
      {
        script: [
          { s: "A", t: "여권과 표를 보여 주세요." },
          { s: "B", t: "여기 있어요. 어디로 가야 해요?" },
          { s: "A", t: "12번 탑승구로 가세요. 비행기는 30분 후에 출발해요." }
        ],
        q: "다음을 듣고 질문에 답하십시오. 여기는 어디입니까?",
        options: ["공항", "기차역", "호텔", "시장"],
        answer: 0,
        explain: "Kịch bản: A: 여권과 표를 보여 주세요. (Cho tôi xem hộ chiếu và vé.) B: 여기 있어요. 어디로 가야 해요? (Đây ạ. Tôi phải đi đâu?) A: 12번 탑승구로 가세요. 비행기는 30분 후에 출발해요. (Hãy đến cổng lên máy bay số 12. Máy bay khởi hành sau 30 phút.) Đáp án ① 공항 (sân bay) vì có 여권, 탑승구, 비행기. ② 기차역 ga tàu không dùng 탑승구 máy bay; ③ 호텔 khách sạn; ④ 시장 chợ. Cụm then chốt: 여권 = hộ chiếu; 탑승구 [탑씅구] = cổng lên máy bay."
      },
      {
        script: [
          { s: "A", t: "부모님이 다음 주에 서울에 오세요." },
          { s: "B", t: "동생도 같이 와요?" },
          { s: "A", t: "네, 오랜만에 가족이 모두 모여요." }
        ],
        q: "다음을 듣고 질문에 답하십시오. 무엇에 대해 이야기합니까?",
        options: ["가족", "직장", "취미", "건강"],
        answer: 0,
        explain: "Kịch bản: A: 부모님이 다음 주에 서울에 오세요. (Tuần sau bố mẹ tôi đến Seoul.) B: 동생도 같이 와요? (Em cũng đi cùng à?) A: 네, 오랜만에 가족이 모두 모여요. (Vâng, lâu rồi cả gia đình mới tụ họp.) Đáp án ① 가족 (gia đình) vì nói bố mẹ, em và cả nhà tụ họp. ② 직장 công việc, ③ 취미 sở thích, ④ 건강 sức khỏe không phải ý chính. Cụm then chốt: 부모님 = bố mẹ; 오랜만에 = sau một thời gian dài."
      },
      {
        script: [
          { s: "A", t: "친구 결혼식이 언제예요?" },
          { s: "B", t: "다음 달 18일이에요. 그래서 새 옷을 사야 해요." }
        ],
        q: "다음을 듣고 질문에 답하십시오. 결혼식은 언제입니까?",
        options: ["다음 달 18일", "이번 달 18일", "다음 달 8일", "다음 달 28일"],
        answer: 0,
        explain: "Kịch bản: A: 친구 결혼식이 언제예요? (Đám cưới bạn của bạn khi nào?) B: 다음 달 18일이에요. 그래서 새 옷을 사야 해요. (Ngày 18 tháng sau. Vì vậy tôi phải mua quần áo mới.) Đáp án ① 다음 달 18일 (ngày 18 tháng sau). ② 이번 달 tháng này sai tháng; ③ 8일 ngày 8 và ④ 28일 ngày 28 sai ngày. Cụm then chốt: 결혼식 = lễ cưới; 다음 달 = tháng sau."
      },
      {
        script: [
          { s: "A", t: "수영 수업을 등록하고 싶어요." },
          { s: "B", t: "먼저 회원 카드를 만드세요. 운동복과 수건은 사물함에 넣으세요. 헬스 기구는 2층에 있어요." }
        ],
        q: "다음을 듣고 질문에 답하십시오. 여기는 어디입니까?",
        options: ["공원", "학교", "병원", "체육관"],
        answer: 3,
        explain: "Kịch bản: A: 수영 수업을 등록하고 싶어요. (Tôi muốn đăng ký lớp bơi.) B: 먼저 회원 카드를 만드세요. 운동복과 수건은 사물함에 넣으세요. 헬스 기구는 2층에 있어요. (Trước hết hãy làm thẻ hội viên. Để đồ thể thao và khăn vào tủ đồ. Dụng cụ tập gym ở tầng 2.) Đáp án ④ 체육관 (trung tâm thể thao/phòng gym) vì đăng ký lớp bơi, làm thẻ hội viên, có tủ đồ và 헬스 기구 (dụng cụ tập gym). ① 공원 công viên không đăng ký lớp/thẻ hội viên; ② 학교 trường học không làm 회원 카드 cho người đến tập; ③ 병원 bệnh viện khám chữa bệnh. Cụm then chốt: 등록하다 [등노카다] = đăng ký; 사물함 = tủ để đồ; 헬스 기구 = dụng cụ tập gym."
      },
      {
        script: [
          { s: "A", t: "이 옷이 세일해서 싸요." },
          { s: "B", t: "색깔도 예쁘네요." },
          { s: "A", t: "네, 오늘 사면 가방도 할인해 준대요." }
        ],
        q: "다음을 듣고 질문에 답하십시오. 무엇에 대해 이야기합니까?",
        options: ["건강", "여행", "가족", "쇼핑"],
        answer: 3,
        explain: "Kịch bản: A: 이 옷이 세일해서 싸요. (Bộ quần áo này đang giảm giá nên rẻ.) B: 색깔도 예쁘네요. (Màu cũng đẹp nhỉ.) A: 네, 오늘 사면 가방도 할인해 준대요. (Vâng, nghe nói hôm nay mua thì túi cũng được giảm giá.) Đáp án ④ 쇼핑 (mua sắm) vì nói giảm giá và mua đồ. ① 건강 sức khỏe, ② 여행 du lịch, ③ 가족 gia đình không được nhắc. Cụm then chốt: 세일하다 = giảm giá/khuyến mãi; 할인해 주다 = giảm giá cho."
      },
      {
        script: [
          { s: "A", t: "다음 달에 제주도에 갈 거예요." },
          { s: "B", t: "며칠 동안 있을 거예요?" },
          { s: "A", t: "3일 동안 바다도 보고 맛있는 음식도 먹을 거예요." }
        ],
        q: "다음을 듣고 질문에 답하십시오. 무엇에 대해 이야기합니까?",
        options: ["여행 계획", "날씨", "가족", "취미"],
        answer: 0,
        explain: "Kịch bản: A: 다음 달에 제주도에 갈 거예요. (Tháng sau tôi sẽ đi Jeju.) B: 며칠 동안 있을 거예요? (Bạn sẽ ở mấy ngày?) A: 3일 동안 바다도 보고 맛있는 음식도 먹을 거예요. (Trong 3 ngày tôi sẽ ngắm biển và ăn món ngon.) Đáp án ① 여행 계획 (kế hoạch du lịch) vì nói nơi sẽ đi (제주도), ở bao lâu (3일) và việc sẽ làm. ② 날씨 thời tiết không được nhắc — biển chỉ là nơi sẽ đến; ③ 가족 gia đình không xuất hiện; ④ 취미 sở thích không phải ý chính. Cụm then chốt: 며칠 동안 = trong mấy ngày; -도 ... -도 = vừa... vừa..."
      },
      {
        script: [
          { s: "A", t: "비가 언제 올까요?" },
          { s: "B", t: "내일 오후부터 비가 올 거예요. 우산을 준비하세요." }
        ],
        q: "다음을 듣고 질문에 답하십시오. 비는 언제 옵니까?",
        options: ["오늘 오전", "내일 오전", "오늘 오후", "내일 오후"],
        answer: 3,
        explain: "Kịch bản: A: 비가 언제 올까요? (Khi nào trời mưa?) B: 내일 오후부터 비가 올 거예요. 우산을 준비하세요. (Từ chiều mai trời sẽ mưa. Hãy chuẩn bị ô.) Đáp án ④ 내일 오후 (chiều mai). ① 오늘 오전 sáng nay, ③ 오늘 오후 chiều nay sai ngày; ② 내일 오전 sáng mai sai buổi. Cụm then chốt: -부터 = từ...; 우산을 준비하다 = chuẩn bị ô."
      },
      {
        script: [
          { s: "A", t: "우리 강아지는 산책을 아주 좋아해요." },
          { s: "B", t: "이름이 뭐예요?" },
          { s: "A", t: "코코예요. 매일 저녁 같이 공원에 가요." }
        ],
        q: "다음을 듣고 질문에 답하십시오. 무엇에 대해 이야기합니까?",
        options: ["여행", "쇼핑", "반려동물", "날씨"],
        answer: 2,
        explain: "Kịch bản: A: 우리 강아지는 산책을 아주 좋아해요. (Chó nhà tôi rất thích đi dạo.) B: 이름이 뭐예요? (Tên nó là gì?) A: 코코예요. 매일 저녁 같이 공원에 가요. (Là Coco. Mỗi tối chúng tôi cùng đi công viên.) Đáp án ③ 반려동물 (thú cưng) vì cả đoạn nói về chú chó. ① 여행 du lịch, ② 쇼핑 mua sắm, ④ 날씨 thời tiết không phải chủ đề; 공원 chỉ là nơi đi dạo. Cụm then chốt: 강아지 = chó con/chó nuôi; 반려동물 = thú cưng."
      },
      {
        script: [
          { s: "A", t: "아이스 아메리카노 한 잔 주세요. 얼음은 조금만 넣어 주세요." },
          { s: "B", t: "여기서 드실 거예요?" },
          { s: "A", t: "네, 창가 자리에 앉아서 공부할게요." }
        ],
        q: "다음을 듣고 질문에 답하십시오. 여기는 어디입니까?",
        options: ["서점", "은행", "약국", "카페"],
        answer: 3,
        explain: "Kịch bản: A: 아이스 아메리카노 한 잔 주세요. 얼음은 조금만 넣어 주세요. (Cho tôi một ly Americano đá. Cho ít đá thôi.) B: 여기서 드실 거예요? (Anh/chị dùng ở đây ạ?) A: 네, 창가 자리에 앉아서 공부할게요. (Vâng, tôi sẽ ngồi chỗ cạnh cửa sổ học.) Đáp án ④ 카페 (quán cà phê) vì gọi cà phê và ngồi lại. ① 서점 hiệu sách, ② 은행 ngân hàng không bán cà phê; ③ 약국 hiệu thuốc bán thuốc, không pha cà phê hay có chỗ ngồi học. Cụm then chốt: 한 잔 = một ly; 창가 자리 = chỗ cạnh cửa sổ."
      },
      {
        script: [
          { s: "A", t: "표 두 장 주세요. 뒤쪽 자리로 부탁해요." },
          { s: "B", t: "팝콘도 드릴까요?" },
          { s: "A", t: "네, 영화가 시작하기 전에 주세요." }
        ],
        q: "다음을 듣고 질문에 답하십시오. 여기는 어디입니까?",
        options: ["공연장", "영화관", "도서관", "박물관"],
        answer: 1,
        explain: "Kịch bản: A: 표 두 장 주세요. 뒤쪽 자리로 부탁해요. (Cho tôi hai vé. Chỗ phía sau nhé.) B: 팝콘도 드릴까요? (Anh/chị lấy bỏng ngô nữa không?) A: 네, 영화가 시작하기 전에 주세요. (Có, cho tôi trước khi phim bắt đầu.) Đáp án ② 영화관 (rạp chiếu phim) vì mua vé xem 영화 và 팝콘. ① 공연장 nhà hát biểu diễn trực tiếp, không chiếu 영화; ③ 도서관 thư viện; ④ 박물관 bảo tàng. Cụm then chốt: 뒤쪽 자리 = ghế phía sau; 시작하기 전에 = trước khi bắt đầu."
      },
      {
        script: [
          { s: "A", t: "생일 케이크를 예약하고 싶어요." },
          { s: "B", t: "어떤 케이크로 만들까요?" },
          { s: "A", t: "초콜릿 케이크로 해 주세요. 갓 구운 식빵도 하나 주세요." }
        ],
        q: "다음을 듣고 질문에 답하십시오. 여기는 어디입니까?",
        options: ["편의점", "빵집", "시장", "식당"],
        answer: 1,
        explain: "Kịch bản: A: 생일 케이크를 예약하고 싶어요. (Tôi muốn đặt bánh sinh nhật.) B: 어떤 케이크로 만들까요? (Làm bánh loại nào ạ?) A: 초콜릿 케이크로 해 주세요. 갓 구운 식빵도 하나 주세요. (Làm bánh sô-cô-la nhé. Cho tôi thêm một ổ bánh mì mới nướng.) Đáp án ② 빵집 (tiệm bánh) vì đặt 케이크 và mua 식빵 mới nướng. ① 편의점 cửa hàng tiện lợi bán đồ đóng gói sẵn, không nhận đặt bánh sinh nhật và không nướng 식빵 tại chỗ; ③ 시장 chợ không nhận đặt bánh sinh nhật kiểu này; ④ 식당 nhà hàng phục vụ món ăn. Cụm then chốt: 갓 구운 = mới nướng; 식빵 = bánh mì gối."
      },
      {
        script: [
          { s: "A", t: "이 가게는 몇 시까지 문을 열어요?" },
          { s: "B", t: "밤 아홉 시까지예요. 내일은 쉬어요." }
        ],
        q: "다음을 듣고 질문에 답하십시오. 가게는 몇 시까지 문을 엽니까?",
        options: ["여덟 시", "열한 시", "열 시", "아홉 시"],
        answer: 3,
        explain: "Kịch bản: A: 이 가게는 몇 시까지 문을 열어요? (Cửa hàng này mở đến mấy giờ?) B: 밤 아홉 시까지예요. 내일은 쉬어요. (Đến 9 giờ tối. Ngày mai nghỉ.) Đáp án ④ 아홉 시 (9 giờ), nghe rõ 밤 아홉 시까지 (đến 9 giờ tối). ① 여덟 시 8 giờ, ② 열한 시 11 giờ, ③ 열 시 10 giờ đều đổi số giờ. Chú ý 내일은 쉬어요 (ngày mai nghỉ) là ngày nghỉ, không phải giờ đóng cửa. Cụm then chốt: 몇 시까지 = đến mấy giờ; 문을 열다 = mở cửa."
      },
      {
        script: [
          { s: "A", t: "이 소포를 베트남으로 보내고 싶어요." },
          { s: "B", t: "무게를 재 볼게요. 받는 사람 주소를 여기에 쓰세요." }
        ],
        q: "다음을 듣고 질문에 답하십시오. 여기는 어디입니까?",
        options: ["공항", "우체국", "약국", "도서관"],
        answer: 1,
        explain: "Kịch bản: A: 이 소포를 베트남으로 보내고 싶어요. (Tôi muốn gửi bưu kiện này về Việt Nam.) B: 무게를 재 볼게요. 받는 사람 주소를 여기에 쓰세요. (Tôi cân thử nhé. Hãy viết địa chỉ người nhận vào đây.) Đáp án ② 우체국 (bưu điện) vì gửi 소포 và ghi địa chỉ người nhận. ① 공항 sân bay đi máy bay; ③ 약국 hiệu thuốc; ④ 도서관 thư viện mượn sách. Cụm then chốt: 소포를 보내다 = gửi bưu kiện; 받는 사람 = người nhận."
      },
      {
        script: [
          { s: "A", t: "보통 몇 시에 아침을 먹어요?" },
          { s: "B", t: "아침 일곱 시 반에 먹어요. 그 후에 회사에 가요." }
        ],
        q: "다음을 듣고 질문에 답하십시오. 아침을 몇 시에 먹습니까?",
        options: ["아침 일곱 시 반", "아침 여덟 시 반", "저녁 일곱 시 반", "아침 여섯 시 반"],
        answer: 0,
        explain: "Kịch bản: A: 보통 몇 시에 아침을 먹어요? (Thường bạn ăn sáng lúc mấy giờ?) B: 아침 일곱 시 반에 먹어요. 그 후에 회사에 가요. (Tôi ăn lúc 7 giờ rưỡi sáng. Sau đó đi làm.) Đáp án ① 아침 일곱 시 반 (7:30 sáng). ② 여덟 시 반 8:30 và ④ 여섯 시 반 6:30 sai giờ; ③ 저녁 buổi tối không thể là bữa sáng. Cụm then chốt: 보통 = thường; 아침을 먹다 = ăn sáng."
      },
      {
        script: [
          { s: "A", t: "요즘 재미있는 소설을 읽고 있어요." },
          { s: "B", t: "무슨 내용이에요?" },
          { s: "A", t: "한 가족의 이야기예요. 매일 밤 조금씩 읽어요." }
        ],
        q: "다음을 듣고 질문에 답하십시오. 무엇에 대해 이야기합니까?",
        options: ["영화", "책", "음악", "여행"],
        answer: 1,
        explain: "Kịch bản: A: 요즘 재미있는 소설을 읽고 있어요. (Dạo này tôi đang đọc một cuốn tiểu thuyết hay.) B: 무슨 내용이에요? (Nội dung gì vậy?) A: 한 가족의 이야기예요. 매일 밤 조금씩 읽어요. (Câu chuyện về một gia đình. Mỗi tối tôi đọc một ít.) Đáp án ② 책 (sách) vì 소설 là một loại sách đang đọc. ① 영화 phim để xem; ③ 음악 âm nhạc; ④ 여행 du lịch. Gia đình chỉ là nội dung cuốn sách, không phải chủ đề cuộc nói chuyện. Cụm then chốt: 소설 = tiểu thuyết; 내용 = nội dung."
      },
      {
        script: [
          { s: "A", t: "시험이 언제예요?" },
          { s: "B", t: "다음 주 월요일 오전이에요. 그래서 주말에 열심히 공부할 거예요." }
        ],
        q: "다음을 듣고 질문에 답하십시오. 시험은 언제입니까?",
        options: ["다음 주 월요일 오전", "다음 주 화요일 오전", "이번 주 월요일 오전", "다음 주 월요일 오후"],
        answer: 0,
        explain: "Kịch bản: A: 시험이 언제예요? (Kỳ thi khi nào?) B: 다음 주 월요일 오전이에요. 그래서 주말에 열심히 공부할 거예요. (Sáng thứ Hai tuần sau. Vì vậy cuối tuần tôi sẽ học chăm chỉ.) Đáp án ① 다음 주 월요일 오전 (sáng thứ Hai tuần sau). ② 화요일 thứ Ba sai thứ; ③ 이번 주 tuần này sai tuần; ④ 오후 buổi chiều sai buổi. Cụm then chốt: 오전 = buổi sáng; 열심히 공부하다 = học chăm chỉ."
      },
      {
        script: [
          { s: "A", t: "새 회사 일은 어때요?" },
          { s: "B", t: "바쁘지만 동료들이 친절해요. 회의가 많아서 조금 힘들어요." }
        ],
        q: "다음을 듣고 질문에 답하십시오. 무엇에 대해 이야기합니까?",
        options: ["취미", "직장 생활", "여행", "날씨"],
        answer: 1,
        explain: "Kịch bản: A: 새 회사 일은 어때요? (Công việc ở công ty mới thế nào?) B: 바쁘지만 동료들이 친절해요. 회의가 많아서 조금 힘들어요. (Bận nhưng đồng nghiệp thân thiện. Nhiều cuộc họp nên hơi mệt.) Đáp án ② 직장 생활 (đời sống công việc) vì nói công ty, đồng nghiệp, họp. ① 취미 sở thích, ③ 여행 du lịch, ④ 날씨 thời tiết không phải chủ đề. Cụm then chốt: 동료 = đồng nghiệp; 회의가 많다 = nhiều cuộc họp."
      },
      {
        script: [
          { s: "A", t: "이 바지 중간 사이즈 있어요?" },
          { s: "B", t: "네, 탈의실에서 입어 보세요." },
          { s: "A", t: "조금 큰 것 같아요. 작은 사이즈도 주세요." }
        ],
        q: "다음을 듣고 질문에 답하십시오. 여기는 어디입니까?",
        options: ["신발 가게", "옷 가게", "서점", "은행"],
        answer: 1,
        explain: "Kịch bản: A: 이 바지 중간 사이즈 있어요? (Quần này có cỡ vừa không?) B: 네, 탈의실에서 입어 보세요. (Có, anh/chị vào phòng thử mặc thử nhé.) A: 조금 큰 것 같아요. 작은 사이즈도 주세요. (Hình như hơi rộng. Cho tôi cỡ nhỏ nữa.) Đáp án ② 옷 가게 (tiệm quần áo) vì thử quần và đổi cỡ. ① 신발 가게 tiệm giày bán giày; ③ 서점 hiệu sách; ④ 은행 ngân hàng. Cụm then chốt: 탈의실 [타릐실] = phòng thử đồ; 입어 보다 = mặc thử."
      },
      {
        script: [
          { s: "A", t: "우리 언제 만날까요?" },
          { s: "B", t: "내일 오후 세 시에 학교 앞에서 만나요." },
          { s: "A", t: "좋아요. 늦지 않을게요." }
        ],
        q: "다음을 듣고 질문에 답하십시오. 언제 만나기로 했습니까?",
        options: ["내일 오후 세 시", "오늘 오후 네 시", "내일 오후 네 시", "모레 오후 세 시"],
        answer: 0,
        explain: "Kịch bản: A: 우리 언제 만날까요? (Chúng ta gặp khi nào?) B: 내일 오후 세 시에 학교 앞에서 만나요. (Ngày mai lúc 3 giờ chiều gặp trước trường nhé.) A: 좋아요. 늦지 않을게요. (Được. Tôi sẽ không đến muộn.) Đáp án ① 내일 오후 세 시 (3 giờ chiều mai) đúng cả ngày lẫn giờ. ② sai ngày (오늘 hôm nay) và giờ (네 시 4 giờ); ③ đúng ngày nhưng sai giờ 4 giờ; ④ 모레 là ngày kia, sai ngày. Cụm then chốt: 내일 오후 세 시 = 3 giờ chiều mai; 늦지 않을게요 = tôi sẽ không đến muộn."
      },
      {
        script: [
          { s: "A", t: "우리 반은 축제에서 노래를 부를 거예요." },
          { s: "B", t: "연습은 언제 해요?" },
          { s: "A", t: "수업 후에 강당에서 연습해요. 포스터도 만들었어요." }
        ],
        q: "다음을 듣고 질문에 답하십시오. 무엇에 대해 이야기합니까?",
        options: ["시험", "학교 축제", "졸업식", "방학"],
        answer: 1,
        explain: "Kịch bản: A: 우리 반은 축제에서 노래를 부를 거예요. (Lớp tôi sẽ hát ở lễ hội.) B: 연습은 언제 해요? (Khi nào tập?) A: 수업 후에 강당에서 연습해요. 포스터도 만들었어요. (Sau giờ học tập ở hội trường. Chúng tôi cũng làm áp phích rồi.) Đáp án ② 학교 축제 (lễ hội trường) vì biểu diễn hát, tập luyện, làm poster cho 축제. ① 시험 kỳ thi, ③ 졸업식 lễ tốt nghiệp, ④ 방학 kỳ nghỉ không khớp. Cụm then chốt: 축제 = lễ hội; 강당 = hội trường."
      },
      {
        script: [
          { s: "A", t: "머리를 짧게 자르고 싶어요." },
          { s: "B", t: "앞머리도 자를까요?" },
          { s: "A", t: "네, 염색은 안 할게요." }
        ],
        q: "다음을 듣고 질문에 답하십시오. 여기는 어디입니까?",
        options: ["병원", "미용실", "옷 가게", "약국"],
        answer: 1,
        explain: "Kịch bản: A: 머리를 짧게 자르고 싶어요. (Tôi muốn cắt tóc ngắn.) B: 앞머리도 자를까요? (Cắt cả tóc mái không ạ?) A: 네, 염색은 안 할게요. (Có, tôi không nhuộm đâu.) Đáp án ② 미용실 (tiệm cắt tóc/làm đẹp) vì cắt tóc, tóc mái, nhuộm. ① 병원 bệnh viện, ③ 옷 가게 tiệm quần áo, ④ 약국 hiệu thuốc đều không cắt tóc. Cụm then chốt: 머리를 자르다 = cắt tóc; 앞머리 = tóc mái; 염색하다 = nhuộm tóc."
      },
      {
        script: [
          { s: "A", t: "플라스틱 병은 따로 버려야 해요." },
          { s: "B", t: "종이와 유리도 나누어 버리죠?" },
          { s: "A", t: "네, 재활용하면 환경을 지킬 수 있어요." }
        ],
        q: "다음을 듣고 질문에 답하십시오. 무엇에 대해 이야기합니까?",
        options: ["환경 보호", "날씨", "쇼핑", "여행"],
        answer: 0,
        explain: "Kịch bản: A: 플라스틱 병은 따로 버려야 해요. (Chai nhựa phải bỏ riêng.) B: 종이와 유리도 나누어 버리죠? (Giấy và thủy tinh cũng phân loại bỏ chứ?) A: 네, 재활용하면 환경을 지킬 수 있어요. (Đúng, tái chế thì bảo vệ được môi trường.) Đáp án ① 환경 보호 (bảo vệ môi trường) vì phân loại rác và tái chế. ② 날씨 thời tiết, ③ 쇼핑 mua sắm, ④ 여행 du lịch không phải chủ đề. Cụm then chốt: 따로 버리다 = bỏ riêng; 재활용하다 = tái chế."
      },
      {
        script: [
          { s: "A", t: "파티는 몇 시에 시작해요?" },
          { s: "B", t: "오늘 저녁 여덟 시에 시작해요. 케이크는 제가 가져갈게요." }
        ],
        q: "다음을 듣고 질문에 답하십시오. 파티는 언제 시작합니까?",
        options: ["내일 저녁 여덟 시", "오늘 저녁 여덟 시", "오늘 저녁 일곱 시", "어제 저녁 여덟 시"],
        answer: 1,
        explain: "Kịch bản: A: 파티는 몇 시에 시작해요? (Bữa tiệc bắt đầu lúc mấy giờ?) B: 오늘 저녁 여덟 시에 시작해요. 케이크는 제가 가져갈게요. (Bắt đầu 8 giờ tối nay. Bánh tôi sẽ mang đến.) Đáp án ② 오늘 저녁 여덟 시 (8 giờ tối nay). ① 내일 ngày mai và ④ 어제 hôm qua sai ngày; ③ 일곱 시 7 giờ sai giờ. Cụm then chốt: 오늘 저녁 = tối nay; 가져가다 = mang đi."
      },
      {
        script: [
          { s: "A", t: "한국에 언제 여행했어요?" },
          { s: "B", t: "작년 겨울에 갔어요. 눈이 많이 와서 스키를 탔어요." }
        ],
        q: "다음을 듣고 질문에 답하십시오. 한국에 언제 여행했습니까?",
        options: ["작년 여름", "올해 겨울", "작년 겨울", "재작년 겨울"],
        answer: 2,
        explain: "Kịch bản: A: 한국에 언제 여행했어요? (Bạn đi du lịch Hàn Quốc khi nào?) B: 작년 겨울에 갔어요. 눈이 많이 와서 스키를 탔어요. (Tôi đi mùa đông năm ngoái. Tuyết rơi nhiều nên tôi trượt tuyết.) Đáp án ③ 작년 겨울 (mùa đông năm ngoái). ① 여름 mùa hè trái với tuyết/trượt tuyết; ② 올해 năm nay sai năm; ④ 재작년 năm kia cũng sai. Cụm then chốt: 작년 = năm ngoái; 스키를 타다 = trượt tuyết."
      },
      {
        script: [
          { s: "A", t: "이 버스는 자주 와요?" },
          { s: "B", t: "네, 15분마다 와요. 다음 버스는 곧 올 거예요." }
        ],
        q: "다음을 듣고 질문에 답하십시오. 버스는 몇 분마다 옵니까?",
        options: ["5분마다", "10분마다", "20분마다", "15분마다"],
        answer: 3,
        explain: "Kịch bản: A: 이 버스는 자주 와요? (Xe buýt này có thường xuyên không?) B: 네, 15분마다 와요. 다음 버스는 곧 올 거예요. (Có, cứ 15 phút một chuyến. Chuyến sau sắp đến.) Đáp án ④ 15분마다 (15 phút một lần). ① 5분, ② 10분, ③ 20분 đều sai con số nghe được. Cụm then chốt: -마다 = cứ mỗi...; 자주 = thường xuyên."
      },
      {
        script: [
          { s: "A", t: "어머니 생일에 뭘 드릴까요?" },
          { s: "B", t: "꽃과 편지를 드리면 좋아하실 거예요." },
          { s: "A", t: "좋은 생각이에요. 카드도 쓸게요." }
        ],
        q: "다음을 듣고 질문에 답하십시오. 무엇에 대해 이야기합니까?",
        options: ["생일 선물", "여행 계획", "건강", "직장"],
        answer: 0,
        explain: "Kịch bản: A: 어머니 생일에 뭘 드릴까요? (Sinh nhật mẹ nên tặng gì nhỉ?) B: 꽃과 편지를 드리면 좋아하실 거예요. (Tặng hoa và thư chắc mẹ sẽ thích.) A: 좋은 생각이에요. 카드도 쓸게요. (Ý hay. Tôi sẽ viết thiệp nữa.) Đáp án ① 생일 선물 (quà sinh nhật) vì bàn chọn quà tặng mẹ. ② 여행 계획 kế hoạch du lịch, ③ 건강 sức khỏe, ④ 직장 công việc không liên quan. Cụm then chốt: 뭘 드릴까요? = nên tặng gì?; 좋아하실 거예요 = chắc sẽ thích (kính ngữ)."
      },
      {
        script: [
          { s: "A", t: "메뉴판 좀 보여 주세요." },
          { s: "B", t: "오늘은 비빔밥이 맛있어요." },
          { s: "A", t: "그럼 비빔밥 두 개와 물 주세요. 반찬도 더 주세요." }
        ],
        q: "다음을 듣고 질문에 답하십시오. 여기는 어디입니까?",
        options: ["식당", "카페", "빵집", "시장"],
        answer: 0,
        explain: "Kịch bản: A: 메뉴판 좀 보여 주세요. (Cho tôi xem thực đơn.) B: 오늘은 비빔밥이 맛있어요. (Hôm nay cơm trộn ngon ạ.) A: 그럼 비빔밥 두 개와 물 주세요. 반찬도 더 주세요. (Vậy cho hai phần cơm trộn và nước. Cho thêm món ăn kèm nữa.) Đáp án ① 식당 (nhà hàng/quán ăn) vì xem 메뉴판, gọi món và xin thêm 반찬. ② 카페 quán cà phê bán đồ uống; ③ 빵집 tiệm bánh; ④ 시장 chợ bán nguyên liệu. Cụm then chốt: 메뉴판 = thực đơn; 반찬 = món ăn kèm."
      },
      {
        script: [
          { s: "A", t: "통장을 만들고 싶어요." },
          { s: "B", t: "신분증을 주세요. 여기에 이름과 전화번호를 쓰세요." }
        ],
        q: "다음을 듣고 질문에 답하십시오. 여기는 어디입니까?",
        options: ["서점", "약국", "은행", "호텔"],
        answer: 2,
        explain: "Kịch bản: A: 통장을 만들고 싶어요. (Tôi muốn mở sổ tài khoản.) B: 신분증을 주세요. 여기에 이름과 전화번호를 쓰세요. (Cho tôi xem giấy tờ tùy thân. Hãy viết tên và số điện thoại vào đây.) Đáp án ③ 은행 (ngân hàng) vì 통장 (sổ tài khoản) kèm 신분증 là thủ tục mở tài khoản. ① 서점 hiệu sách bán sách; ② 약국 hiệu thuốc bán thuốc; ④ 호텔 khách sạn nhận phòng, không mở 통장. Cụm then chốt: 통장을 만들다 = mở sổ/tài khoản ngân hàng; 신분증 [신분쯩] = giấy tờ tùy thân."
      },
      {
        script: [
          { s: "A", t: "오늘 일은 몇 시에 끝나요?" },
          { s: "B", t: "오후 여섯 시에 끝나요. 그 후에 친구와 저녁을 먹을 거예요." }
        ],
        q: "다음을 듣고 질문에 답하십시오. 일은 몇 시에 끝납니까?",
        options: ["오후 여섯 시", "오후 다섯 시", "오후 일곱 시", "오전 여섯 시"],
        answer: 0,
        explain: "Kịch bản: A: 오늘 일은 몇 시에 끝나요? (Hôm nay công việc kết thúc lúc mấy giờ?) B: 오후 여섯 시에 끝나요. 그 후에 친구와 저녁을 먹을 거예요. (Kết thúc lúc 6 giờ chiều. Sau đó tôi sẽ ăn tối với bạn.) Đáp án ① 오후 여섯 시 (6 giờ chiều). ② 다섯 시 5 giờ, ③ 일곱 시 7 giờ sai số; ④ 오전 여섯 시 là 6 giờ sáng, sai buổi. Cụm then chốt: 끝나다 = kết thúc; 그 후에 = sau đó."
      },
      {
        script: [
          { s: "A", t: "치과 예약은 언제예요?" },
          { s: "B", t: "금요일 오후 두 시 반이에요. 십 분 일찍 오세요." }
        ],
        q: "다음을 듣고 질문에 답하십시오. 치과 예약은 언제입니까?",
        options: ["목요일 오후 두 시 반", "금요일 오후 세 시 반", "금요일 오후 두 시 반", "토요일 오후 두 시 반"],
        answer: 2,
        explain: "Kịch bản: A: 치과 예약은 언제예요? (Lịch hẹn nha khoa khi nào?) B: 금요일 오후 두 시 반이에요. 십 분 일찍 오세요. (Thứ Sáu lúc 2 giờ rưỡi chiều. Hãy đến sớm 10 phút.) Đáp án ③ 금요일 오후 두 시 반. ① 목요일 thứ Năm và ④ 토요일 thứ Bảy sai ngày; ② 세 시 반 3 giờ rưỡi sai giờ. Cụm then chốt: 예약 = lịch hẹn/đặt chỗ; 일찍 오세요 = hãy đến sớm."
      },
      {
        script: [
          { s: "A", t: "이 책을 빌리고 싶어요. 언제까지 반납해야 해요?" },
          { s: "B", t: "다음 주 금요일까지예요. 늦으면 안 돼요." }
        ],
        q: "다음을 듣고 질문에 답하십시오. 여기는 어디입니까?",
        options: ["서점", "박물관", "도서관", "우체국"],
        answer: 2,
        explain: "Kịch bản: A: 이 책을 빌리고 싶어요. 언제까지 반납해야 해요? (Tôi muốn mượn cuốn sách này. Phải trả trước khi nào?) B: 다음 주 금요일까지예요. 늦으면 안 돼요. (Trước thứ Sáu tuần sau. Không được trả muộn.) Đáp án ③ 도서관 (thư viện) vì có mượn sách và hạn trả sách. ① 서점 là hiệu sách bán sách, không cho mượn rồi trả; ② 박물관 bảo tàng trưng bày hiện vật, không cho mượn sách mang về; ④ 우체국 bưu điện gửi thư/bưu phẩm. Cụm then chốt: 책을 빌리다 [채글 빌리다] = mượn sách; 반납하다 = trả lại (sách)."
      },
      {
        script: [
          { s: "A", t: "음악회는 언제예요?" },
          { s: "B", t: "이번 주 일요일 저녁 일곱 시예요. 표는 벌써 샀어요." }
        ],
        q: "다음을 듣고 질문에 답하십시오. 음악회는 언제입니까?",
        options: ["이번 주 일요일 저녁 일곱 시", "이번 주 토요일 저녁 일곱 시", "다음 주 일요일 저녁 일곱 시", "이번 주 일요일 저녁 여덟 시"],
        answer: 0,
        explain: "Kịch bản: A: 음악회는 언제예요? (Buổi hòa nhạc khi nào?) B: 이번 주 일요일 저녁 일곱 시예요. 표는 벌써 샀어요. (7 giờ tối Chủ nhật tuần này. Tôi đã mua vé rồi.) Đáp án ① 이번 주 일요일 저녁 일곱 시. ② 토요일 thứ Bảy sai thứ; ③ 다음 주 tuần sau sai tuần; ④ 여덟 시 8 giờ sai giờ. Cụm then chốt: 음악회 = buổi hòa nhạc; 벌써 = đã... rồi."
      },
      {
        script: [
          { s: "A", t: "삼각김밥과 우유를 계산해 주세요." },
          { s: "B", t: "봉투 필요하세요?" },
          { s: "A", t: "아니요. 밤늦게까지 문을 열어서 편리해요." }
        ],
        q: "다음을 듣고 질문에 답하십시오. 여기는 어디입니까?",
        options: ["서점", "편의점", "식당", "약국"],
        answer: 1,
        explain: "Kịch bản: A: 삼각김밥과 우유를 계산해 주세요. (Tính tiền cơm nắm tam giác và sữa giúp tôi.) B: 봉투 필요하세요? (Anh/chị cần túi không?) A: 아니요. 밤늦게까지 문을 열어서 편리해요. (Không. Mở cửa đến tận đêm muộn nên tiện.) Đáp án ② 편의점 (cửa hàng tiện lợi) vì bán đồ ăn sẵn, sữa và mở khuya. ① 서점 hiệu sách; ③ 식당 nhà hàng phục vụ tại bàn; ④ 약국 hiệu thuốc. Cụm then chốt: 계산해 주세요 = tính tiền giúp tôi; 밤늦게 = đêm muộn."
      },
      {
        script: [
          { s: "A", t: "생일이 언제예요?" },
          { s: "B", t: "다음 주 토요일이에요. 친구들과 작은 파티를 할 거예요." }
        ],
        q: "다음을 듣고 질문에 답하십시오. 생일은 언제입니까?",
        options: ["이번 주 토요일", "다음 주 일요일", "다음 주 토요일", "지난주 토요일"],
        answer: 2,
        explain: "Kịch bản: A: 생일이 언제예요? (Sinh nhật bạn khi nào?) B: 다음 주 토요일이에요. 친구들과 작은 파티를 할 거예요. (Thứ Bảy tuần sau. Tôi sẽ tổ chức tiệc nhỏ với bạn bè.) Đáp án ③ 다음 주 토요일 (thứ Bảy tuần sau). ① 이번 주 là tuần này, sai; ② 일요일 là Chủ nhật, sai thứ; ④ 지난주 là tuần trước, đã qua. Cụm then chốt: 다음 주 = tuần sau; 지난주 = tuần trước."
      },
      {
        script: [
          { s: "A", t: "감기약을 사려고 하는데요." },
          { s: "B", t: "이 약은 식사 후에 하루 세 번 드세요. 졸릴 수 있으니 운전하지 마세요." }
        ],
        q: "다음을 듣고 질문에 답하십시오. 여기는 어디입니까?",
        options: ["병원", "식당", "서점", "약국"],
        answer: 3,
        explain: "Kịch bản: A: 감기약을 사려고 하는데요. (Tôi định mua thuốc cảm.) B: 이 약은 식사 후에 하루 세 번 드세요. 졸릴 수 있으니 운전하지 마세요. (Thuốc này uống sau bữa ăn, ngày ba lần. Có thể buồn ngủ nên đừng lái xe.) Đáp án ④ 약국 (hiệu thuốc) vì đến mua thuốc (사려고 하는데요) và được hướng dẫn cách uống, không có khám bệnh. ① 병원 bệnh viện là nơi bác sĩ khám, ở đây không ai khám; ② 식당 nhà hàng; ③ 서점 hiệu sách. Cụm then chốt: 감기약 = thuốc cảm; 식사 후에 = sau bữa ăn."
      },
      {
        script: [
          { s: "A", t: "제 휴대폰 화면이 깨졌어요." },
          { s: "B", t: "수리할 수 있어요?" },
          { s: "A", t: "네, 내일 서비스 센터에 갈 거예요. 사진이 많아서 걱정이에요." }
        ],
        q: "다음을 듣고 질문에 답하십시오. 무엇에 대해 이야기합니까?",
        options: ["컴퓨터", "텔레비전", "휴대폰", "시계"],
        answer: 2,
        explain: "Kịch bản: A: 제 휴대폰 화면이 깨졌어요. (Màn hình điện thoại của tôi bị vỡ.) B: 수리할 수 있어요? (Sửa được không?) A: 네, 내일 서비스 센터에 갈 거예요. 사진이 많아서 걱정이에요. (Được, mai tôi đến trung tâm bảo hành. Nhiều ảnh nên tôi lo.) Đáp án ③ 휴대폰 (điện thoại di động). ① 컴퓨터 máy tính, ② 텔레비전 tivi, ④ 시계 đồng hồ không được nhắc. Cụm then chốt: 화면이 깨지다 = màn hình bị vỡ; 수리하다 = sửa chữa."
      },
      {
        script: [
          { s: "A", t: "한국어 발음이 어려워요." },
          { s: "B", t: "매일 큰 소리로 읽어 보세요. 단어도 조금씩 외우면 좋아요." }
        ],
        q: "다음을 듣고 질문에 답하십시오. 무엇에 대해 이야기합니까?",
        options: ["한국어 공부", "한국 음식", "한국 여행", "한국 노래"],
        answer: 0,
        explain: "Kịch bản: A: 한국어 발음이 어려워요. (Phát âm tiếng Hàn khó.) B: 매일 큰 소리로 읽어 보세요. 단어도 조금씩 외우면 좋아요. (Hãy thử đọc to mỗi ngày. Học thuộc từ vựng từng chút cũng tốt.) Đáp án ① 한국어 공부 (học tiếng Hàn) vì nói phát âm và học từ. ② 한국 음식 món Hàn, ③ 한국 여행 du lịch Hàn, ④ 한국 노래 bài hát Hàn đều không phải ý chính. Cụm then chốt: 발음 [바름] = phát âm; 단어를 외우다 = học thuộc từ."
      },
      {
        script: [
          { s: "A", t: "벚꽃이 정말 예쁘네요." },
          { s: "B", t: "네, 요즘 이 공원에 사람이 많아요. 날씨도 따뜻해졌어요." }
        ],
        q: "다음을 듣고 질문에 답하십시오. 지금은 무슨 계절입니까?",
        options: ["여름", "가을", "겨울", "봄"],
        answer: 3,
        explain: "Kịch bản: A: 벚꽃이 정말 예쁘네요. (Hoa anh đào đẹp thật nhỉ.) B: 네, 요즘 이 공원에 사람이 많아요. 날씨도 따뜻해졌어요. (Vâng, dạo này công viên này đông người. Thời tiết cũng ấm lên rồi.) Đáp án ④ 봄 (mùa xuân) vì 벚꽃 (hoa anh đào) đang nở đẹp và trời ấm lên — dấu hiệu đặc trưng của mùa xuân ở Hàn Quốc. ① 여름 mùa hè, ② 가을 mùa thu, ③ 겨울 mùa đông đều trái với 벚꽃 và ấm lên. Cụm then chốt: 벚꽃 [벋꼳] = hoa anh đào; 따뜻해지다 = trở nên ấm."
      },
      {
        script: [
          { s: "A", t: "다음 주에 새 집으로 옮겨요." },
          { s: "B", t: "짐이 많아요?" },
          { s: "A", t: "네, 책과 옷이 많아서 박스가 열 개예요. 방도 청소해야 해요." }
        ],
        q: "다음을 듣고 질문에 답하십시오. 무엇에 대해 이야기합니까?",
        options: ["직장", "여행", "이사", "날씨"],
        answer: 2,
        explain: "Kịch bản: A: 다음 주에 새 집으로 옮겨요. (Tuần sau tôi chuyển sang nhà mới.) B: 짐이 많아요? (Đồ đạc nhiều không?) A: 네, 책과 옷이 많아서 박스가 열 개예요. 방도 청소해야 해요. (Nhiều sách và quần áo nên có mười thùng. Còn phải dọn phòng nữa.) Đáp án ③ 이사 (chuyển nhà) vì chuyển nhà mới, đóng thùng đồ. ① 직장 công việc, ② 여행 du lịch, ④ 날씨 thời tiết không phải chủ đề. Cụm then chốt: 새 집으로 옮기다 = chuyển sang nhà mới; 짐 = đồ đạc/hành lý."
      },
      {
        script: [
          { s: "A", t: "코끼리가 정말 크네요." },
          { s: "B", t: "저쪽에 원숭이도 있어요." },
          { s: "A", t: "동물에게 먹이를 주면 안 된대요." }
        ],
        q: "다음을 듣고 질문에 답하십시오. 여기는 어디입니까?",
        options: ["공원", "박물관", "시장", "동물원"],
        answer: 3,
        explain: "Kịch bản: A: 코끼리가 정말 크네요. (Con voi to thật nhỉ.) B: 저쪽에 원숭이도 있어요. (Đằng kia cũng có khỉ.) A: 동물에게 먹이를 주면 안 된대요. (Nghe nói không được cho động vật ăn.) Đáp án ④ 동물원 (sở thú) vì có voi, khỉ và cấm cho ăn. ① 공원 công viên thường không nuôi voi/khỉ; ② 박물관 bảo tàng trưng bày đồ vật; ③ 시장 chợ. Cụm then chốt: 코끼리 = con voi; 먹이를 주다 = cho ăn."
      },
      {
        script: [
          { s: "A", t: "한국어 수업은 무슨 요일에 있어요?" },
          { s: "B", t: "화요일과 목요일에 있어요. 주말에는 수업이 없어요." }
        ],
        q: "다음을 듣고 질문에 답하십시오. 수업은 무슨 요일에 있습니까?",
        options: ["월요일과 목요일", "화요일과 금요일", "화요일과 목요일", "수요일과 목요일"],
        answer: 2,
        explain: "Kịch bản: A: 한국어 수업은 무슨 요일에 있어요? (Lớp tiếng Hàn vào thứ mấy?) B: 화요일과 목요일에 있어요. 주말에는 수업이 없어요. (Vào thứ Ba và thứ Năm. Cuối tuần không có lớp.) Đáp án ③ 화요일과 목요일 (thứ Ba và thứ Năm). ① 월요일 thứ Hai, ② 금요일 thứ Sáu, ④ 수요일 thứ Tư đều thay một thứ trong cặp. Cụm then chốt: 무슨 요일 = thứ mấy; 주말 = cuối tuần."
      },
      {
        script: [
          { s: "A", t: "김치찌개에 설탕을 조금 넣으면 맛있어요." },
          { s: "B", t: "고기는 언제 넣어요?" },
          { s: "A", t: "먼저 고기를 볶고 물을 넣으세요." }
        ],
        q: "다음을 듣고 질문에 답하십시오. 무엇에 대해 이야기합니까?",
        options: ["날씨", "요리", "여행", "직장"],
        answer: 1,
        explain: "Kịch bản: A: 김치찌개에 설탕을 조금 넣으면 맛있어요. (Cho một chút đường vào canh kim chi sẽ ngon.) B: 고기는 언제 넣어요? (Khi nào cho thịt vào?) A: 먼저 고기를 볶고 물을 넣으세요. (Trước hết xào thịt rồi cho nước vào.) Đáp án ② 요리 (nấu ăn) vì nói cách nấu và thứ tự cho nguyên liệu. ① 날씨 thời tiết, ③ 여행 du lịch, ④ 직장 công việc không liên quan. Cụm then chốt: 넣다 = cho vào; 볶다 = xào."
      },
      {
        script: [
          { s: "A", t: "한국어 수업은 몇 시에 시작해요?" },
          { s: "B", t: "아홉 시에 시작해요. 여덟 시 반까지 교실에 오세요." }
        ],
        q: "다음을 듣고 질문에 답하십시오. 수업은 몇 시에 시작합니까?",
        options: ["여덟 시", "아홉 시", "아홉 시 반", "열 시"],
        answer: 1,
        explain: "Kịch bản: A: 한국어 수업은 몇 시에 시작해요? (Lớp tiếng Hàn bắt đầu lúc mấy giờ?) B: 아홉 시에 시작해요. 여덟 시 반까지 교실에 오세요. (Bắt đầu lúc 9 giờ. Hãy đến lớp trước 8 giờ rưỡi.) Đáp án ② 아홉 시 (9 giờ) là giờ bắt đầu. ① 여덟 시 8 giờ không xuất hiện; ③ 아홉 시 반 9 giờ rưỡi là bẫy đổi số; ④ 열 시 10 giờ sai. Chú ý 여덟 시 반 là giờ phải đến, không phải giờ học. Cụm then chốt: 몇 시에 시작해요? = bắt đầu lúc mấy giờ?; -까지 오세요 = hãy đến trước..."
      },
      {
        script: [
          { s: "A", t: "이 전시회 표는 얼마예요?" },
          { s: "B", t: "오천 원이에요. 안에서는 사진을 찍으면 안 돼요. 옛날 물건을 천천히 구경하세요." }
        ],
        q: "다음을 듣고 질문에 답하십시오. 여기는 어디입니까?",
        options: ["도서관", "영화관", "박물관", "학교"],
        answer: 2,
        explain: "Kịch bản: A: 이 전시회 표는 얼마예요? (Vé triển lãm này bao nhiêu?) B: 오천 원이에요. 안에서는 사진을 찍으면 안 돼요. 옛날 물건을 천천히 구경하세요. (5.000 won. Bên trong không được chụp ảnh. Hãy thong thả ngắm đồ vật xưa.) Đáp án ③ 박물관 (bảo tàng) vì có triển lãm đồ vật xưa và cấm chụp ảnh. ① 도서관 thư viện mượn sách; ② 영화관 rạp phim; ④ 학교 trường học. Cụm then chốt: 전시회 = triển lãm; 사진을 찍으면 안 돼요 = không được chụp ảnh."
      },
      {
        script: [
          { s: "A", t: "어제 본 영화 어땠어요?" },
          { s: "B", t: "배우 연기가 좋고 이야기도 재미있었어요." },
          { s: "A", t: "저도 주말에 보고 싶어요." }
        ],
        q: "다음을 듣고 질문에 답하십시오. 무엇에 대해 이야기합니까?",
        options: ["책", "음악", "운동", "영화"],
        answer: 3,
        explain: "Kịch bản: A: 어제 본 영화 어땠어요? (Bộ phim xem hôm qua thế nào?) B: 배우 연기가 좋고 이야기도 재미있었어요. (Diễn xuất của diễn viên tốt và câu chuyện cũng hay.) A: 저도 주말에 보고 싶어요. (Tôi cũng muốn xem cuối tuần này.) Đáp án ④ 영화 (phim). ① 책 sách, ② 음악 âm nhạc, ③ 운동 thể dục không được nhắc. Cụm then chốt: 배우 = diễn viên; 연기 = diễn xuất."
      },
      {
        script: [
          { s: "A", t: "주말마다 기타를 쳐요." },
          { s: "B", t: "언제부터 배웠어요?" },
          { s: "A", t: "작년부터요. 음악을 들으면 기분이 좋아요." }
        ],
        q: "다음을 듣고 질문에 답하십시오. 무엇에 대해 이야기합니까?",
        options: ["여행", "요리", "운동", "취미"],
        answer: 3,
        explain: "Kịch bản: A: 주말마다 기타를 쳐요. (Cuối tuần nào tôi cũng chơi ghi-ta.) B: 언제부터 배웠어요? (Bạn học từ khi nào?) A: 작년부터요. 음악을 들으면 기분이 좋아요. (Từ năm ngoái. Nghe nhạc tôi thấy vui.) Đáp án ④ 취미 (sở thích) vì cả đoạn nói về việc chơi ghi-ta lúc rảnh. ① 여행 du lịch, ② 요리 nấu ăn, ③ 운동 thể dục đều không được nhắc. Cụm then chốt: 주말마다 = mỗi cuối tuần; 기타를 치다 = chơi ghi-ta."
      },
      {
        script: [
          { s: "A", t: "어제 축구 경기 봤어요?" },
          { s: "B", t: "네, 마지막 골이 정말 멋있었어요." },
          { s: "A", t: "우리 팀이 이겨서 기뻤어요." }
        ],
        q: "다음을 듣고 질문에 답하십시오. 무엇에 대해 이야기합니까?",
        options: ["야구", "농구", "축구", "테니스"],
        answer: 2,
        explain: "Kịch bản: A: 어제 축구 경기 봤어요? (Hôm qua bạn xem trận bóng đá không?) B: 네, 마지막 골이 정말 멋있었어요. (Có, bàn thắng cuối thật tuyệt.) A: 우리 팀이 이겨서 기뻤어요. (Đội của chúng ta thắng nên tôi vui.) Đáp án ③ 축구 (bóng đá) vì người nói nói thẳng 축구 경기 và 골. ① 야구 bóng chày, ② 농구 bóng rổ, ④ 테니스 quần vợt là môn khác. Cụm then chốt: 경기 = trận đấu; 이기다 = thắng."
      },
      {
        script: [
          { s: "A", t: "오늘은 비가 많이 오네요." },
          { s: "B", t: "네, 바람도 강해요. 우산을 꼭 가져가세요." }
        ],
        q: "다음을 듣고 질문에 답하십시오. 무엇에 대해 이야기합니까?",
        options: ["날씨", "건강", "쇼핑", "영화"],
        answer: 0,
        explain: "Kịch bản: A: 오늘은 비가 많이 오네요. (Hôm nay mưa nhiều nhỉ.) B: 네, 바람도 강해요. 우산을 꼭 가져가세요. (Vâng, gió cũng mạnh. Nhất định mang ô theo nhé.) Đáp án ① 날씨 (thời tiết) vì mưa, gió, ô đều thuộc thời tiết. ② 건강 sức khỏe, ③ 쇼핑 mua sắm, ④ 영화 phim không được nhắc. Cụm then chốt: 비가 오다 = trời mưa; 바람이 강하다 = gió mạnh."
      },
      {
        script: [
          { s: "A", t: "선생님, 숙제를 내일 내도 돼요?" },
          { s: "B", t: "네, 수업 전에 교실로 가져오세요. 시험 범위도 확인하세요." }
        ],
        q: "다음을 듣고 질문에 답하십시오. 여기는 어디입니까?",
        options: ["병원", "학교", "도서관", "영화관"],
        answer: 1,
        explain: "Kịch bản: A: 선생님, 숙제를 내일 내도 돼요? (Thưa thầy/cô, mai nộp bài tập được không ạ?) B: 네, 수업 전에 교실로 가져오세요. 시험 범위도 확인하세요. (Được, mang đến lớp trước giờ học. Hãy kiểm tra cả phạm vi thi.) Đáp án ② 학교 (trường học) vì có 선생님, 숙제, 교실, 수업. ① 병원 bệnh viện; ③ 도서관 thư viện mượn sách, không nộp 숙제 cho 선생님; ④ 영화관 rạp phim. Cụm then chốt: 숙제를 내다 = nộp bài tập; 시험 범위 = phạm vi thi."
      },
      {
        script: [
          { s: "A", t: "김민수로 예약했는데요." },
          { s: "B", t: "네, 305호입니다. 아침 식사는 1층에서 일곱 시부터 드실 수 있어요." }
        ],
        q: "다음을 듣고 질문에 답하십시오. 여기는 어디입니까?",
        options: ["식당", "공항", "은행", "호텔"],
        answer: 3,
        explain: "Kịch bản: A: 김민수로 예약했는데요. (Tôi đã đặt phòng dưới tên Kim Minsu.) B: 네, 305호입니다. 아침 식사는 1층에서 일곱 시부터 드실 수 있어요. (Vâng, phòng 305. Bữa sáng dùng ở tầng 1 từ 7 giờ.) Đáp án ④ 호텔 (khách sạn) vì có đặt phòng, số phòng và bữa sáng. ① 식당 nhà hàng không có phòng 305; ② 공항 sân bay; ③ 은행 ngân hàng. Cụm then chốt: 예약하다 = đặt trước; 305호 = phòng 305."
      },
      {
        script: [
          { s: "A", t: "어디가 아프세요?" },
          { s: "B", t: "어제부터 머리가 아프고 열이 나요." },
          { s: "A", t: "먼저 체온을 재고 의사 선생님을 만나세요." }
        ],
        q: "다음을 듣고 질문에 답하십시오. 여기는 어디입니까?",
        options: ["약국", "병원", "은행", "시장"],
        answer: 1,
        explain: "Kịch bản: A: 어디가 아프세요? (Anh/chị đau ở đâu?) B: 어제부터 머리가 아프고 열이 나요. (Từ hôm qua tôi đau đầu và sốt.) A: 먼저 체온을 재고 의사 선생님을 만나세요. (Trước hết hãy đo nhiệt độ rồi gặp bác sĩ.) Đáp án ② 병원 (bệnh viện) vì có bác sĩ khám và đo 체온. ① 약국 hiệu thuốc bán thuốc, không có 의사 khám; ③ 은행 ngân hàng, ④ 시장 chợ đều không liên quan bệnh. Cụm then chốt: 열이 나요 = bị sốt; 체온을 재다 = đo nhiệt độ cơ thể."
      },
      {
        script: [
          { s: "A", t: "부산행 기차는 몇 시에 출발해요?" },
          { s: "B", t: "여섯 시 사십오 분에 출발해요. 지금 역으로 가야 해요." }
        ],
        q: "다음을 듣고 질문에 답하십시오. 기차는 몇 시에 출발합니까?",
        options: ["여섯 시 사십오 분", "일곱 시 사십오 분", "여섯 시 십오 분", "여섯 시 삼십 분"],
        answer: 0,
        explain: "Kịch bản: A: 부산행 기차는 몇 시에 출발해요? (Tàu đi Busan khởi hành lúc mấy giờ?) B: 여섯 시 사십오 분에 출발해요. 지금 역으로 가야 해요. (Khởi hành lúc 6 giờ 45 phút. Bây giờ phải ra ga.) Đáp án ① 여섯 시 사십오 분 (6:45). ② 일곱 시 sai giờ; ③ 십오 분 15 phút và ④ 삼십 분 30 phút sai phút. Cụm then chốt: 부산행 = chuyến đi Busan; 출발하다 = khởi hành."
      },
      {
        script: [
          { s: "A", t: "아주머니, 이 사과 얼마예요?" },
          { s: "B", t: "한 봉지에 오천 원이에요." },
          { s: "A", t: "조금 싸게 해 주세요. 매일 여기서 채소를 사요." }
        ],
        q: "다음을 듣고 질문에 답하십시오. 여기는 어디입니까?",
        options: ["서점", "은행", "시장", "약국"],
        answer: 2,
        explain: "Kịch bản: A: 아주머니, 이 사과 얼마예요? (Cô ơi, táo này bao nhiêu?) B: 한 봉지에 오천 원이에요. (Một túi 5.000 won.) A: 조금 싸게 해 주세요. 매일 여기서 채소를 사요. (Giảm chút đi ạ. Ngày nào cháu cũng mua rau ở đây.) Đáp án ③ 시장 (chợ) vì mua táo, rau và mặc cả với người bán. ① 서점 hiệu sách, ② 은행 ngân hàng, ④ 약국 hiệu thuốc không bán rau/táo kiểu này. Cụm then chốt: 한 봉지 = một túi; 싸게 해 주세요 = giảm giá cho tôi nhé."
      },
      {
        script: [
          { s: "A", t: "부산 가는 KTX 표 한 장 주세요." },
          { s: "B", t: "세 시 기차가 있어요. 5번 승강장으로 가세요." }
        ],
        q: "다음을 듣고 질문에 답하십시오. 여기는 어디입니까?",
        options: ["공항", "버스 정류장", "지하철역", "기차역"],
        answer: 3,
        explain: "Kịch bản: A: 부산 가는 KTX 표 한 장 주세요. (Cho tôi một vé KTX đi Busan.) B: 세 시 기차가 있어요. 5번 승강장으로 가세요. (Có tàu lúc 3 giờ. Hãy đến sân ga số 5.) Đáp án ④ 기차역 (ga tàu hỏa) vì KTX là tàu hỏa liên tỉnh và có 승강장. ① 공항 sân bay đi máy bay; ② 버스 정류장 trạm xe buýt; ③ 지하철역 ga tàu điện ngầm trong thành phố, không bán vé KTX đi Busan. Cụm then chốt: 승강장 = sân ga; 표 한 장 = một vé."
      },
      {
        script: [
          { s: "A", t: "요즘 매일 아침 산책하고 일찍 자요." },
          { s: "B", t: "그래서 얼굴이 좋아 보여요." },
          { s: "A", t: "네, 운동을 하니까 몸이 가벼워요." }
        ],
        q: "다음을 듣고 질문에 답하십시오. 무엇에 대해 이야기합니까?",
        options: ["날씨", "직장", "음식", "건강"],
        answer: 3,
        explain: "Kịch bản: A: 요즘 매일 아침 산책하고 일찍 자요. (Dạo này mỗi sáng tôi đi dạo và ngủ sớm.) B: 그래서 얼굴이 좋아 보여요. (Vì vậy trông bạn khỏe hơn.) A: 네, 운동을 하니까 몸이 가벼워요. (Vâng, vận động nên người nhẹ nhõm.) Đáp án ④ 건강 (sức khỏe) vì đi dạo, ngủ sớm, vận động đều là chăm sóc sức khỏe. ① 날씨 thời tiết, ② 직장 nơi làm việc, ③ 음식 món ăn không phải ý chính. Cụm then chốt: 산책하다 = đi dạo; 몸이 가볍다 = người nhẹ nhõm."
      }
    ]
  };
})();
