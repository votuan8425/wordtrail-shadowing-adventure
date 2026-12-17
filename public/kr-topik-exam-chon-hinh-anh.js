// Luyện đề TOPIK I — Nghe: Chọn hình ảnh phù hợp
// Mỗi câu: { script:[{s,t}], q, options[4] (emoji), answer (0-3), explain }
(function () {
  window.KR_TOPIK_EXAM = window.KR_TOPIK_EXAM || {};
  window.KR_TOPIK_EXAM["chon-hinh-anh"] = {
    id: "chon-hinh-anh",
    name: "Nghe: Chọn hình ảnh phù hợp",
    range: "Phần Nghe",
    desc: "Nghe hội thoại/mô tả ngắn và chọn hình đúng với nội dung nghe.",
    tip: [
      "Nghe từ khóa chính: đồ vật, hành động, thời tiết, địa điểm — hình đúng chứa đúng từ khóa đó.",
      "Chú ý phủ định và thay đổi ý (안, 못, 그런데): hình đúng là tình huống cuối cùng được chốt.",
      "Loại hình chứa đồ vật được nhắc nhưng bị phủ định hoặc chỉ là ví dụ phụ."
    ],
    questions: [
      {
        script: [
          { s: "A", t: "오늘 눈이 많이 와요." },
          { s: "B", t: "아이들이 밖에서 눈사람을 만들어요." }
        ],
        q: "다음을 듣고 알맞은 그림을 고르십시오.",
        options: ["☀️", "🌧️", "❄️", "🌈"],
        answer: 2,
        explain: "Kịch bản: A: 오늘 눈이 많이 와요. (Hôm nay tuyết rơi nhiều.) B: 아이들이 밖에서 눈사람을 만들어요. (Bọn trẻ làm người tuyết ở ngoài.) → hình tuyết ❄️. ☀️ nắng, 🌧️ mưa, 🌈 cầu vồng — không khớp 눈 (tuyết). Cụm then chốt: 눈이 오다 = tuyết rơi; 눈사람 = người tuyết. Lưu ý nghe: 눈 ở đây là tuyết (đi với 오다 và 눈사람), không phải 눈 = mắt."
      },
      {
        script: [
          { s: "A", t: "사과를 먹을래요?" },
          { s: "B", t: "아니요, 사과 말고 바나나를 먹을래요." }
        ],
        q: "다음을 듣고 알맞은 그림을 고르십시오.",
        options: ["🍌", "🍎", "🍇", "🍊"],
        answer: 0,
        explain: "Kịch bản: A: 사과를 먹을래요? (Bạn ăn táo nhé?) B: 아니요, 사과 말고 바나나를 먹을래요. (Không, tôi muốn ăn chuối chứ không phải táo.) → hình chuối 🍌, vì táo bị phủ định bằng 말고. 🍎 táo là món bị từ chối, 🍇 nho và 🍊 cam không được nhắc. Cụm then chốt: A 말고 B = không phải A mà là B."
      },
      {
        script: [
          { s: "A", t: "공원에 어떻게 가요?" },
          { s: "B", t: "자전거를 타고 가요." }
        ],
        q: "다음을 듣고 알맞은 그림을 고르십시오.",
        options: ["🚌", "🚗", "✈️", "🚲"],
        answer: 3,
        explain: "Kịch bản: A: 공원에 어떻게 가요? (Bạn đi công viên bằng gì?) B: 자전거를 타고 가요. (Tôi đạp xe đạp đi.) → hình xe đạp 🚲. 🚌 xe buýt, 🚗 ô tô, ✈️ máy bay đều không phải 자전거. Cụm then chốt: 자전거를 타다 = đạp/đi xe đạp."
      },
      {
        script: [
          { s: "A", t: "주말에 뭐 해요?" },
          { s: "B", t: "수영장에 가서 수영을 해요." }
        ],
        q: "다음을 듣고 알맞은 그림을 고르십시오.",
        options: ["🏃", "🏊", "🚴", "🧘"],
        answer: 1,
        explain: "Kịch bản: A: 주말에 뭐 해요? (Cuối tuần bạn làm gì?) B: 수영장에 가서 수영을 해요. (Tôi đến bể bơi để bơi.) → hình bơi 🏊. 🏃 chạy bộ, 🚴 đạp xe, 🧘 yoga đều là vận động nhưng không phải 수영 (bơi). Cụm then chốt: 수영장 = bể bơi; 수영을 하다 = bơi."
      },
      {
        script: [
          { s: "A", t: "몸이 안 좋아요?" },
          { s: "B", t: "네, 열이 나요. 병원에 가야 해요." }
        ],
        q: "다음을 듣고 알맞은 그림을 고르십시오.",
        options: ["🏫", "🏥", "🏦", "🏪"],
        answer: 1,
        explain: "Kịch bản: A: 몸이 안 좋아요? (Bạn thấy không khỏe à?) B: 네, 열이 나요. 병원에 가야 해요. (Vâng, tôi bị sốt. Tôi phải đi bệnh viện.) → hình bệnh viện 🏥. 🏫 trường học, 🏦 ngân hàng, 🏪 cửa hàng tiện lợi không phải nơi khám bệnh. Cụm then chốt: 열이 나다 = bị sốt; 병원에 가다 = đi bệnh viện."
      },
      {
        script: [
          { s: "A", t: "우리 고양이는 창가에서 자요." },
          { s: "B", t: "정말 귀여워요." }
        ],
        q: "다음을 듣고 알맞은 그림을 고르십시오.",
        options: ["🐶", "🐰", "🐷", "🐱"],
        answer: 3,
        explain: "Kịch bản: A: 우리 고양이는 창가에서 자요. (Mèo nhà tôi ngủ bên cửa sổ.) B: 정말 귀여워요. (Dễ thương thật.) → hình mèo 🐱. 🐶 chó, 🐰 thỏ, 🐷 lợn không phải 고양이. Cụm then chốt: 고양이 = mèo; 창가 = bên cửa sổ."
      },
      {
        script: [
          { s: "A", t: "커피를 마실래요?" },
          { s: "B", t: "저는 커피를 안 마셔요. 따뜻한 차를 마실래요." }
        ],
        q: "다음을 듣고 알맞은 그림을 고르십시오.",
        options: ["🍵", "☕", "🥛", "🧃"],
        answer: 0,
        explain: "Kịch bản: A: 커피를 마실래요? (Bạn uống cà phê nhé?) B: 저는 커피를 안 마셔요. 따뜻한 차를 마실래요. (Tôi không uống cà phê. Tôi muốn uống trà nóng.) → hình tách trà xanh 🍵. ☕ tách cà phê nâu bị phủ định bằng 안 마셔요, 🥛 sữa và 🧃 nước ép không được nhắc. Cụm then chốt: 안 마시다 = không uống; 차 = trà."
      },
      {
        script: [
          { s: "A", t: "도서관에서 뭐 해요?" },
          { s: "B", t: "책을 읽어요." }
        ],
        q: "다음을 듣고 알맞은 그림을 고르십시오.",
        options: ["📺", "🎮", "📖", "🎵"],
        answer: 2,
        explain: "Kịch bản: A: 도서관에서 뭐 해요? (Bạn làm gì ở thư viện?) B: 책을 읽어요. (Tôi đọc sách.) → hình sách đang mở 📖. 📺 xem ti vi, 🎮 chơi game, 🎵 nghe nhạc không khớp 책을 읽다. Cụm then chốt: 도서관 = thư viện; 책을 읽다 = đọc sách."
      },
      {
        script: [
          { s: "A", t: "오늘 너무 더워요. 땀이 나요." },
          { s: "B", t: "에어컨을 켜세요." }
        ],
        q: "다음을 듣고 알맞은 그림을 고르십시오.",
        options: ["🥵", "🥶", "😴", "🤧"],
        answer: 0,
        explain: "Kịch bản: A: 오늘 너무 더워요. 땀이 나요. (Hôm nay nóng quá. Tôi đổ mồ hôi.) B: 에어컨을 켜세요. (Hãy bật điều hòa đi.) → hình mặt nóng 🥵. 🥶 lạnh là ngược lại, 😴 buồn ngủ và 🤧 hắt hơi không liên quan. Cụm then chốt: 덥다 = nóng; 땀이 나다 = đổ mồ hôi."
      },
      {
        script: [
          { s: "A", t: "오늘 오후에 뭐 해요?" },
          { s: "B", t: "친구들과 축구를 해요." }
        ],
        q: "다음을 듣고 알맞은 그림을 고르십시오.",
        options: ["🏀", "🎾", "⚽", "🏐"],
        answer: 2,
        explain: "Kịch bản: A: 오늘 오후에 뭐 해요? (Chiều nay bạn làm gì?) B: 친구들과 축구를 해요. (Tôi đá bóng với bạn bè.) → hình bóng đá ⚽. 🏀 bóng rổ, 🎾 quần vợt, 🏐 bóng chuyền là môn khác. Cụm then chốt: 축구를 하다 = đá bóng."
      },
      {
        script: [
          { s: "A", t: "부산에 버스로 가요?" },
          { s: "B", t: "아니요, 버스 말고 기차로 가요." }
        ],
        q: "다음을 듣고 알맞은 그림을 고르십시오.",
        options: ["🚌", "🚆", "✈️", "🚢"],
        answer: 1,
        explain: "Kịch bản: A: 부산에 버스로 가요? (Bạn đi Busan bằng xe buýt à?) B: 아니요, 버스 말고 기차로 가요. (Không, tôi đi tàu hỏa chứ không phải xe buýt.) → hình tàu hỏa 🚆. 🚌 xe buýt bị phủ định, ✈️ máy bay và 🚢 tàu thủy không được nhắc. Cụm then chốt: 기차로 가다 = đi bằng tàu hỏa."
      },
      {
        script: [
          { s: "A", t: "무슨 악기를 배워요?" },
          { s: "B", t: "피아노를 배워요. 매일 연습해요." }
        ],
        q: "다음을 듣고 알맞은 그림을 고르십시오.",
        options: ["🎸", "🎻", "🥁", "🎹"],
        answer: 3,
        explain: "Kịch bản: A: 무슨 악기를 배워요? (Bạn học nhạc cụ gì?) B: 피아노를 배워요. 매일 연습해요. (Tôi học piano. Tôi luyện tập mỗi ngày.) → hình phím đàn piano 🎹. 🎸 guitar, 🎻 vĩ cầm, 🥁 trống là nhạc cụ khác. Cụm then chốt: 악기 = nhạc cụ; 피아노 = piano."
      },
      {
        script: [
          { s: "A", t: "아침에 뭘 먹어요?" },
          { s: "B", t: "빵을 사 먹어요." }
        ],
        q: "다음을 듣고 알맞은 그림을 고르십시오.",
        options: ["🍚", "🍜", "🍕", "🍞"],
        answer: 3,
        explain: "Kịch bản: A: 아침에 뭘 먹어요? (Buổi sáng bạn ăn gì?) B: 빵을 사 먹어요. (Tôi mua bánh mì ăn.) → hình bánh mì 🍞. 🍚 cơm, 🍜 mì, 🍕 pizza không phải 빵. Cụm then chốt: 빵 = bánh mì; 사 먹다 = mua ăn."
      },
      {
        script: [
          { s: "A", t: "저녁에 강아지와 산책해요." },
          { s: "B", t: "강아지가 정말 좋아하겠어요." }
        ],
        q: "다음을 듣고 알맞은 그림을 고르십시오.",
        options: ["🐱", "🐶", "🐰", "🦆"],
        answer: 1,
        explain: "Kịch bản: A: 저녁에 강아지와 산책해요. (Buổi tối tôi đi dạo với chó con.) B: 강아지가 정말 좋아하겠어요. (Chắc chó con thích lắm.) → hình chó 🐶. 🐱 mèo, 🐰 thỏ, 🦆 vịt không phải 강아지. Cụm then chốt: 강아지 = chó con; 산책하다 = đi dạo."
      },
      {
        script: [
          { s: "A", t: "지금 뭐 해요?" },
          { s: "B", t: "엄마에게 전화해요." }
        ],
        q: "다음을 듣고 알맞은 그림을 고르십시오.",
        options: ["💻", "📺", "📞", "📷"],
        answer: 2,
        explain: "Kịch bản: A: 지금 뭐 해요? (Bây giờ bạn đang làm gì?) B: 엄마에게 전화해요. (Tôi đang gọi điện cho mẹ.) → hình điện thoại gọi 📞. 💻 máy tính, 📺 ti vi, 📷 máy ảnh không khớp 전화하다. Cụm then chốt: 전화하다 = gọi điện."
      },
      {
        script: [
          { s: "A", t: "오늘은 제 생일이에요." },
          { s: "B", t: "축하해요! 케이크 촛불을 끄세요." }
        ],
        q: "다음을 듣고 알맞은 그림을 고르십시오.",
        options: ["🎂", "🎁", "🎈", "💐"],
        answer: 0,
        explain: "Kịch bản: A: 오늘은 제 생일이에요. (Hôm nay là sinh nhật tôi.) B: 축하해요! 케이크 촛불을 끄세요. (Chúc mừng! Hãy thổi nến trên bánh đi.) → hình bánh sinh nhật 🎂. 🎁 hộp quà, 🎈 bóng bay, 💐 bó hoa không có 촛불 (nến). Cụm then chốt: 생일 = sinh nhật; 촛불을 끄다 = thổi tắt nến."
      },
      {
        script: [
          { s: "A", t: "일요일에 산에 올라가요." },
          { s: "B", t: "정상에서 경치가 정말 좋아요." }
        ],
        q: "다음을 듣고 알맞은 그림을 고르십시오.",
        options: ["🏖️", "🏝️", "⛰️", "🌋"],
        answer: 2,
        explain: "Kịch bản: A: 일요일에 산에 올라가요. (Chủ nhật tôi leo núi.) B: 정상에서 경치가 정말 좋아요. (Cảnh từ đỉnh núi đẹp lắm.) → hình núi ⛰️. 🏖️ bãi biển, 🏝️ đảo, 🌋 núi lửa không khớp 산에 올라가다. Cụm then chốt: 산 = núi; 정상 = đỉnh núi."
      },
      {
        script: [
          { s: "A", t: "강에서 뭐 해요?" },
          { s: "B", t: "낚시를 해요. 물고기를 잡아요." }
        ],
        q: "다음을 듣고 알맞은 그림을 고르십시오.",
        options: ["🏊", "🚣", "🏄", "🎣"],
        answer: 3,
        explain: "Kịch bản: A: 강에서 뭐 해요? (Bạn làm gì ở sông?) B: 낚시를 해요. 물고기를 잡아요. (Tôi câu cá. Tôi bắt cá.) → hình câu cá 🎣. 🏊 bơi, 🚣 chèo thuyền, 🏄 lướt sóng không phải 낚시. Cụm then chốt: 낚시를 하다 = câu cá; 물고기 = cá."
      },
      {
        script: [
          { s: "A", t: "저녁에 뭘 먹을래요?" },
          { s: "B", t: "치킨을 배달시켜 먹어요." }
        ],
        q: "다음을 듣고 알맞은 그림을 고르십시오.",
        options: ["🍔", "🍗", "🍕", "🌭"],
        answer: 1,
        explain: "Kịch bản: A: 저녁에 뭘 먹을래요? (Tối nay bạn muốn ăn gì?) B: 치킨을 배달시켜 먹어요. (Gọi gà rán giao đến ăn.) → hình đùi gà 🍗. 🍔 hamburger, 🍕 pizza, 🌭 hotdog không phải 치킨. Cụm then chốt: 배달시키다 = gọi giao đồ ăn đến; 치킨 = gà rán."
      },
      {
        script: [
          { s: "A", t: "안경을 잃어버렸어요." },
          { s: "B", t: "그래서 글자가 잘 안 보여요?" }
        ],
        q: "다음을 듣고 알맞은 그림을 고르십시오.",
        options: ["👓", "⌚", "🎧", "🧢"],
        answer: 0,
        explain: "Kịch bản: A: 안경을 잃어버렸어요. (Tôi làm mất kính rồi.) B: 그래서 글자가 잘 안 보여요? (Vậy nên chữ nhìn không rõ à?) → hình kính mắt 👓. ⌚ đồng hồ, 🎧 tai nghe, 🧢 mũ không liên quan đến việc nhìn chữ. Cụm then chốt: 안경 = kính mắt; 잃어버리다 = làm mất."
      }
,
      {
        script: [
          { s: "A", t: "지금 몇 시예요?" },
          { s: "B", t: "세 시예요. 세 시에 회의가 시작돼요." }
        ],
        q: "다음을 듣고 알맞은 그림을 고르십시오.",
        options: ["🕒", "🕐", "🕕", "🕘"],
        answer: 0,
        explain: "Kịch bản: A: 지금 몇 시예요? (Bây giờ mấy giờ?) B: 세 시예요. 세 시에 회의가 시작돼요. (Ba giờ. Ba giờ cuộc họp bắt đầu.) → đồng hồ chỉ 3 giờ 🕒 (kim ngắn chỉ số 3, kim dài chỉ số 12). 🕐 là 1 giờ, 🕕 là 6 giờ, 🕘 là 9 giờ — nhìn vị trí kim ngắn để phân biệt. Cụm then chốt: 세 시 = ba giờ; 회의 = cuộc họp."
      },
      {
        script: [
          { s: "A", t: "어머니께 무슨 꽃을 드릴 거예요?" },
          { s: "B", t: "장미꽃을 드릴 거예요." }
        ],
        q: "다음을 듣고 알맞은 그림을 고르십시오.",
        options: ["🌻", "🌹", "🌷", "🌸"],
        answer: 1,
        explain: "Kịch bản: A: 어머니께 무슨 꽃을 드릴 거예요? (Bạn sẽ tặng mẹ hoa gì?) B: 장미꽃을 드릴 거예요. (Tôi sẽ tặng hoa hồng.) → hình hoa hồng 🌹. 🌻 hoa hướng dương, 🌷 hoa tulip, 🌸 hoa anh đào không phải 장미. Cụm then chốt: 장미꽃 = hoa hồng; 드리다 = tặng/biếu (kính ngữ)."
      },
      {
        script: [
          { s: "A", t: "제주도까지 어떻게 가요?" },
          { s: "B", t: "비행기를 타고 가요." }
        ],
        q: "다음을 듣고 알맞은 그림을 고르십시오.",
        options: ["🚆", "🚌", "🚢", "✈️"],
        answer: 3,
        explain: "Kịch bản: A: 제주도까지 어떻게 가요? (Bạn đi đến đảo Jeju bằng gì?) B: 비행기를 타고 가요. (Tôi đi máy bay.) → hình máy bay ✈️. 🚆 tàu hỏa, 🚌 xe buýt, 🚢 tàu thủy không phải 비행기. Cụm then chốt: 비행기를 타다 = đi máy bay."
      },
      {
        script: [
          { s: "A", t: "오늘 많이 피곤해요." },
          { s: "B", t: "그럼 일찍 자세요." }
        ],
        q: "다음을 듣고 알맞은 그림을 고르십시오.",
        options: ["😊", "😢", "😴", "😡"],
        answer: 2,
        explain: "Kịch bản: A: 오늘 많이 피곤해요. (Hôm nay tôi mệt lắm.) B: 그럼 일찍 자세요. (Vậy hãy ngủ sớm đi.) → hình buồn ngủ 😴. 😊 vui, 😢 buồn khóc, 😡 tức giận không khớp 피곤해서 자다. Cụm then chốt: 피곤하다 = mệt; 일찍 자다 = ngủ sớm."
      },
      {
        script: [
          { s: "A", t: "저녁에 뭘 만들어요?" },
          { s: "B", t: "김치찌개를 끓여요." }
        ],
        q: "다음을 듣고 알맞은 그림을 고르십시오.",
        options: ["🍣", "🍲", "🍔", "🥗"],
        answer: 1,
        explain: "Kịch bản: A: 저녁에 뭘 만들어요? (Tối nay bạn nấu gì?) B: 김치찌개를 끓여요. (Tôi nấu canh kim chi.) → hình nồi canh bốc hơi 🍲. 🍣 sushi, 🍔 hamburger, 🥗 salad không phải món canh 끓이다. Cụm then chốt: 찌개를 끓이다 = nấu canh (hầm)."
      },
      {
        script: [
          { s: "A", t: "취미가 뭐예요?" },
          { s: "B", t: "그림을 그려요. 색칠하는 것을 좋아해요." }
        ],
        q: "다음을 듣고 알맞은 그림을 고르십시오.",
        options: ["🎨", "📷", "🎵", "📚"],
        answer: 0,
        explain: "Kịch bản: A: 취미가 뭐예요? (Sở thích của bạn là gì?) B: 그림을 그려요. 색칠하는 것을 좋아해요. (Tôi vẽ tranh. Tôi thích tô màu.) → hình bảng màu vẽ 🎨. 📷 chụp ảnh, 🎵 âm nhạc, 📚 đọc sách không khớp 그림을 그리다. Cụm then chốt: 그림을 그리다 = vẽ tranh; 색칠하다 = tô màu."
      },
      {
        script: [
          { s: "A", t: "모자를 살 거예요?" },
          { s: "B", t: "아니요, 모자 말고 신발을 살 거예요." }
        ],
        q: "다음을 듣고 알맞은 그림을 고르십시오.",
        options: ["👕", "👗", "👟", "🧢"],
        answer: 2,
        explain: "Kịch bản: A: 모자를 살 거예요? (Bạn sẽ mua mũ à?) B: 아니요, 모자 말고 신발을 살 거예요. (Không, tôi sẽ mua giày chứ không phải mũ.) → hình giày 👟. 🧢 mũ bị phủ định, 👕 áo và 👗 váy không được nhắc. Cụm then chốt: 신발 = giày; A 말고 B = không phải A mà là B."
      },
      {
        script: [
          { s: "A", t: "여름에 무슨 과일을 좋아해요?" },
          { s: "B", t: "수박을 좋아해요. 시원하고 달아요." }
        ],
        q: "다음을 듣고 알맞은 그림을 고르십시오.",
        options: ["🍎", "🍇", "🍓", "🍉"],
        answer: 3,
        explain: "Kịch bản: A: 여름에 무슨 과일을 좋아해요? (Mùa hè bạn thích trái cây gì?) B: 수박을 좋아해요. 시원하고 달아요. (Tôi thích dưa hấu. Nó mát và ngọt.) → hình dưa hấu 🍉. 🍎 táo, 🍇 nho, 🍓 dâu không phải 수박. Cụm then chốt: 수박 = dưa hấu; 달다 = ngọt."
      },
      {
        script: [
          { s: "A", t: "주말에 운동해요?" },
          { s: "B", t: "네, 친구와 테니스를 쳐요." }
        ],
        q: "다음을 듣고 알맞은 그림을 고르십시오.",
        options: ["⚽", "🏀", "🏓", "🎾"],
        answer: 3,
        explain: "Kịch bản: A: 주말에 운동해요? (Cuối tuần bạn có tập thể thao không?) B: 네, 친구와 테니스를 쳐요. (Có, tôi chơi quần vợt với bạn.) → hình bóng quần vợt vàng-xanh 🎾. ⚽ bóng đá, 🏀 bóng rổ, 🏓 bóng bàn (vợt nhỏ, bóng trắng) là môn khác. Cụm then chốt: 테니스를 치다 = chơi quần vợt."
      },
      {
        script: [
          { s: "A", t: "음악을 들으면서 뭐 해요?" },
          { s: "B", t: "춤을 춰요." }
        ],
        q: "다음을 듣고 알맞은 그림을 고르십시오.",
        options: ["🎤", "🎸", "💃", "🏃"],
        answer: 2,
        explain: "Kịch bản: A: 음악을 들으면서 뭐 해요? (Vừa nghe nhạc bạn vừa làm gì?) B: 춤을 춰요. (Tôi nhảy.) → hình nhảy múa 💃. 🎤 hát, 🎸 chơi guitar, 🏃 chạy bộ không khớp 춤을 추다. Cụm then chốt: 춤을 추다 = nhảy/múa; -(으)면서 = vừa... vừa..."
      },
      {
        script: [
          { s: "A", t: "저 사람은 무슨 일을 해요?" },
          { s: "B", t: "의사예요. 병원에서 환자를 치료해요." }
        ],
        q: "다음을 듣고 알맞은 그림을 고르십시오.",
        options: ["👨‍⚕️", "👩‍🏫", "👨‍🍳", "👮"],
        answer: 0,
        explain: "Kịch bản: A: 저 사람은 무슨 일을 해요? (Người kia làm nghề gì?) B: 의사예요. 병원에서 환자를 치료해요. (Là bác sĩ. Anh ấy chữa bệnh cho bệnh nhân ở bệnh viện.) → hình bác sĩ 👨‍⚕️. 👩‍🏫 giáo viên, 👨‍🍳 đầu bếp, 👮 cảnh sát là nghề khác. Cụm then chốt: 의사 = bác sĩ; 환자를 치료하다 = chữa bệnh cho bệnh nhân."
      },
      {
        script: [
          { s: "A", t: "선생님이 교실에서 뭐 하세요?" },
          { s: "B", t: "칠판에 단어를 쓰면서 가르치세요." }
        ],
        q: "다음을 듣고 알맞은 그림을 고르십시오.",
        options: ["👨‍⚕️", "👩‍🏫", "👨‍🍳", "👮"],
        answer: 1,
        explain: "Kịch bản: A: 선생님이 교실에서 뭐 하세요? (Giáo viên làm gì trong lớp?) B: 칠판에 단어를 쓰면서 가르치세요. (Cô viết từ lên bảng và dạy.) → hình giáo viên 👩‍🏫. 👨‍⚕️ bác sĩ, 👨‍🍳 đầu bếp, 👮 cảnh sát không dạy ở 칠판. Cụm then chốt: 칠판 = bảng; 가르치다 = dạy."
      },
      {
        script: [
          { s: "A", t: "이 식당 요리사는 어때요?" },
          { s: "B", t: "음식을 맛있게 만들어요." }
        ],
        q: "다음을 듣고 알맞은 그림을 고르십시오.",
        options: ["👩‍🏫", "👮", "👨‍🍳", "👨‍🚒"],
        answer: 2,
        explain: "Kịch bản: A: 이 식당 요리사는 어때요? (Đầu bếp nhà hàng này thế nào?) B: 음식을 맛있게 만들어요. (Anh ấy nấu ăn ngon.) → hình đầu bếp 👨‍🍳. 👩‍🏫 giáo viên, 👮 cảnh sát, 👨‍🚒 lính cứu hỏa không phải 요리사. Cụm then chốt: 요리사 = đầu bếp; 음식을 만들다 = nấu món ăn."
      },
      {
        script: [
          { s: "A", t: "길을 몰라요. 누구에게 물어봐요?" },
          { s: "B", t: "경찰에게 물어보세요. 길을 안내해 줄 거예요." }
        ],
        q: "다음을 듣고 알맞은 그림을 고르십시오.",
        options: ["👨‍🚒", "👮", "👩‍🏫", "👨‍🍳"],
        answer: 1,
        explain: "Kịch bản: A: 길을 몰라요. 누구에게 물어봐요? (Tôi không biết đường. Hỏi ai đây?) B: 경찰에게 물어보세요. 길을 안내해 줄 거예요. (Hãy hỏi cảnh sát. Anh ấy sẽ chỉ đường.) → hình cảnh sát 👮. 👨‍🚒 lính cứu hỏa, 👩‍🏫 giáo viên, 👨‍🍳 đầu bếp không phải 경찰. Cụm then chốt: 경찰 = cảnh sát; 길을 안내하다 = chỉ đường."
      },
      {
        script: [
          { s: "A", t: "저 건물에 불이 났어요!" },
          { s: "B", t: "소방관이 와서 불을 꺼요." }
        ],
        q: "다음을 듣고 알맞은 그림을 고르십시오.",
        options: ["👮", "👩‍🏫", "👨‍🍳", "👨‍🚒"],
        answer: 3,
        explain: "Kịch bản: A: 저 건물에 불이 났어요! (Tòa nhà kia cháy rồi!) B: 소방관이 와서 불을 꺼요. (Lính cứu hỏa đến dập lửa.) → hình lính cứu hỏa 👨‍🚒. 👮 cảnh sát, 👩‍🏫 giáo viên, 👨‍🍳 đầu bếp không dập lửa. Cụm then chốt: 불이 나다 = cháy; 불을 끄다 = dập lửa; 소방관 = lính cứu hỏa."
      },
      {
        script: [
          { s: "A", t: "가을에는 단풍이 아름다워요." },
          { s: "B", t: "나뭇잎이 떨어져서 길도 예뻐요." }
        ],
        q: "다음을 듣고 알맞은 그림을 고르십시오.",
        options: ["🍂", "🌸", "☀️", "❄️"],
        answer: 0,
        explain: "Kịch bản: A: 가을에는 단풍이 아름다워요. (Mùa thu lá đỏ đẹp.) B: 나뭇잎이 떨어져서 길도 예뻐요. (Lá cây rụng nên con đường cũng đẹp.) → hình lá rụng mùa thu 🍂. 🌸 hoa xuân, ☀️ nắng hè, ❄️ tuyết đông là mùa khác. Cụm then chốt: 가을 = mùa thu; 단풍 = lá đỏ mùa thu; 나뭇잎이 떨어지다 = lá rụng."
      },
      {
        script: [
          { s: "A", t: "여름 휴가에 어디에 가요?" },
          { s: "B", t: "바다에 가요. 모래사장에서 조개를 주워요." }
        ],
        q: "다음을 듣고 알맞은 그림을 고르십시오.",
        options: ["⛰️", "🏖️", "🌋", "🏜️"],
        answer: 1,
        explain: "Kịch bản: A: 여름 휴가에 어디에 가요? (Kỳ nghỉ hè bạn đi đâu?) B: 바다에 가요. 모래사장에서 조개를 주워요. (Tôi đi biển. Tôi nhặt vỏ sò trên bãi cát.) → hình bãi biển 🏖️. ⛰️ núi, 🌋 núi lửa, 🏜️ sa mạc không có 바다 và 조개. Cụm then chốt: 바다 = biển; 모래사장 = bãi cát; 조개 = vỏ sò."
      },
      {
        script: [
          { s: "A", t: "주말에 캠핑을 가요." },
          { s: "B", t: "텐트를 치고 밖에서 자요?" }
        ],
        q: "다음을 듣고 알맞은 그림을 고르십시오.",
        options: ["🏨", "🏠", "🏫", "⛺"],
        answer: 3,
        explain: "Kịch bản: A: 주말에 캠핑을 가요. (Cuối tuần tôi đi cắm trại.) B: 텐트를 치고 밖에서 자요? (Bạn dựng lều ngủ ngoài trời à?) → hình lều cắm trại ⛺. 🏨 khách sạn, 🏠 nhà, 🏫 trường học không phải 텐트. Cụm then chốt: 캠핑 = cắm trại; 텐트를 치다 = dựng lều."
      },
      {
        script: [
          { s: "A", t: "오늘 저녁에 뭐 해요?" },
          { s: "B", t: "영화관에서 영화를 봐요." }
        ],
        q: "다음을 듣고 알맞은 그림을 고르십시오.",
        options: ["📚", "🎵", "🎬", "🎮"],
        answer: 2,
        explain: "Kịch bản: A: 오늘 저녁에 뭐 해요? (Tối nay bạn làm gì?) B: 영화관에서 영화를 봐요. (Tôi xem phim ở rạp chiếu phim.) → hình bảng quay phim 🎬. 📚 đọc sách, 🎵 âm nhạc, 🎮 chơi game không khớp 영화를 보다. Cụm then chốt: 영화관 = rạp chiếu phim; 영화를 보다 = xem phim."
      },
      {
        script: [
          { s: "A", t: "노래방에서 뭐 해요?" },
          { s: "B", t: "마이크를 들고 노래를 불러요." }
        ],
        q: "다음을 듣고 알맞은 그림을 고르십시오.",
        options: ["🎤", "💃", "🎸", "📖"],
        answer: 0,
        explain: "Kịch bản: A: 노래방에서 뭐 해요? (Bạn làm gì ở phòng karaoke?) B: 마이크를 들고 노래를 불러요. (Tôi cầm mic hát.) → hình mic 🎤. 💃 nhảy, 🎸 chơi guitar, 📖 đọc sách không khớp 노래를 부르다. Cụm then chốt: 노래를 부르다 = hát; 마이크 = mic."
      }
,
      {
        script: [
          { s: "A", t: "무슨 악기를 쳐요?" },
          { s: "B", t: "기타를 쳐요." }
        ],
        q: "다음을 듣고 알맞은 그림을 고르십시오.",
        options: ["🎸", "🎹", "🎻", "🥁"],
        answer: 0,
        explain: "Kịch bản: A: 무슨 악기를 쳐요? (Bạn chơi nhạc cụ gì?) B: 기타를 쳐요. (Tôi chơi guitar.) → hình guitar 🎸. 🎹 piano, 🎻 vĩ cầm, 🥁 trống là nhạc cụ khác. Cụm then chốt: 기타를 치다 = chơi guitar."
      },
      {
        script: [
          { s: "A", t: "집에서 뭐 하면서 놀아요?" },
          { s: "B", t: "컴퓨터 게임을 해요." }
        ],
        q: "다음을 듣고 알맞은 그림을 고르십시오.",
        options: ["📺", "📚", "🎵", "🎮"],
        answer: 3,
        explain: "Kịch bản: A: 집에서 뭐 하면서 놀아요? (Ở nhà bạn chơi gì?) B: 컴퓨터 게임을 해요. (Tôi chơi game máy tính.) → hình tay cầm game 🎮. 📺 xem ti vi, 📚 đọc sách, 🎵 nghe nhạc không khớp 게임. Cụm then chốt: 컴퓨터 게임 = game máy tính."
      },
      {
        script: [
          { s: "A", t: "여행 가서 뭐 해요?" },
          { s: "B", t: "카메라로 사진을 많이 찍어요." }
        ],
        q: "다음을 듣고 알맞은 그림을 고르십시오.",
        options: ["🎨", "📷", "✉️", "🎤"],
        answer: 1,
        explain: "Kịch bản: A: 여행 가서 뭐 해요? (Đi du lịch bạn làm gì?) B: 카메라로 사진을 많이 찍어요. (Tôi chụp nhiều ảnh bằng máy ảnh.) → hình máy ảnh 📷. 🎨 vẽ tranh, ✉️ thư, 🎤 hát không khớp 사진을 찍다. Cụm then chốt: 사진을 찍다 = chụp ảnh; 카메라 = máy ảnh."
      },
      {
        script: [
          { s: "A", t: "부모님께 편지를 썼어요." },
          { s: "B", t: "우체국에서 보낼 거예요?" }
        ],
        q: "다음을 듣고 알맞은 그림을 고르십시오.",
        options: ["🎁", "💐", "✉️", "📷"],
        answer: 2,
        explain: "Kịch bản: A: 부모님께 편지를 썼어요. (Tôi đã viết thư cho bố mẹ.) B: 우체국에서 보낼 거예요? (Bạn sẽ gửi ở bưu điện à?) → hình phong thư ✉️. 🎁 hộp quà, 💐 bó hoa, 📷 máy ảnh không phải 편지. Cụm then chốt: 편지를 쓰다 = viết thư; 우체국 = bưu điện."
      },
      {
        script: [
          { s: "A", t: "친구에게 줄 선물을 샀어요." },
          { s: "B", t: "예쁜 상자에 포장하세요." }
        ],
        q: "다음을 듣고 알맞은 그림을 고르십시오.",
        options: ["🎂", "🎈", "🎁", "💐"],
        answer: 2,
        explain: "Kịch bản: A: 친구에게 줄 선물을 샀어요. (Tôi đã mua quà tặng bạn.) B: 예쁜 상자에 포장하세요. (Hãy gói vào hộp đẹp nhé.) → hình hộp quà 🎁. 🎂 bánh sinh nhật, 🎈 bóng bay, 💐 bó hoa không phải 선물 상자. Cụm then chốt: 선물 = quà tặng; 포장하다 = gói (quà)."
      },
      {
        script: [
          { s: "A", t: "월급을 받으면 뭐 해요?" },
          { s: "B", t: "은행에 가서 돈을 저금해요." }
        ],
        q: "다음을 듣고 알맞은 그림을 고르십시오.",
        options: ["🏦", "🏫", "🏥", "🏪"],
        answer: 0,
        explain: "Kịch bản: A: 월급을 받으면 뭐 해요? (Nhận lương bạn làm gì?) B: 은행에 가서 돈을 저금해요. (Tôi đến ngân hàng tiết kiệm tiền.) → hình ngân hàng 🏦. 🏫 trường học, 🏥 bệnh viện, 🏪 cửa hàng tiện lợi không phải nơi 저금. Cụm then chốt: 은행 = ngân hàng; 저금하다 = tiết kiệm/gửi tiền."
      },
      {
        script: [
          { s: "A", t: "감기에 걸렸어요." },
          { s: "B", t: "밥을 먹고 약을 먹으세요." }
        ],
        q: "다음을 듣고 알맞은 그림을 고르십시오.",
        options: ["🍬", "🍪", "🍫", "💊"],
        answer: 3,
        explain: "Kịch bản: A: 감기에 걸렸어요. (Tôi bị cảm rồi.) B: 밥을 먹고 약을 먹으세요. (Hãy ăn cơm rồi uống thuốc.) → hình thuốc 💊. 🍬 kẹo, 🍪 bánh quy, 🍫 sô cô la là đồ ngọt, không phải 약. Cụm then chốt: 감기에 걸리다 = bị cảm; 약을 먹다 = uống thuốc."
      },
      {
        script: [
          { s: "A", t: "주스를 마실래요?" },
          { s: "B", t: "아니요, 주스 말고 우유를 마실래요." }
        ],
        q: "다음을 듣고 알맞은 그림을 고르십시오.",
        options: ["🧃", "🥛", "☕", "🍵"],
        answer: 1,
        explain: "Kịch bản: A: 주스를 마실래요? (Bạn uống nước ép nhé?) B: 아니요, 주스 말고 우유를 마실래요. (Không, tôi muốn uống sữa chứ không phải nước ép.) → hình sữa 🥛. 🧃 nước ép bị phủ định, ☕ cà phê và 🍵 trà không được nhắc. Cụm then chốt: 우유 = sữa; A 말고 B = không phải A mà là B."
      },
      {
        script: [
          { s: "A", t: "날씨가 더워서 시원한 것을 먹고 싶어요." },
          { s: "B", t: "아이스크림을 먹어 보세요." }
        ],
        q: "다음을 듣고 알맞은 그림을 고르십시오.",
        options: ["🍰", "🍦", "🍩", "🍪"],
        answer: 1,
        explain: "Kịch bản: A: 날씨가 더워서 시원한 것을 먹고 싶어요. (Trời nóng nên tôi muốn ăn đồ mát.) B: 아이스크림을 먹어 보세요. (Hãy ăn thử kem đi.) → hình kem 🍦. 🍰 bánh ngọt, 🍩 bánh donut, 🍪 bánh quy không mát lạnh như 아이스크림. Cụm then chốt: 아이스크림 = kem; 시원하다 = mát."
      },
      {
        script: [
          { s: "A", t: "점심에 피자를 먹을래요?" },
          { s: "B", t: "아니요, 피자 말고 햄버거를 먹을래요." }
        ],
        q: "다음을 듣고 알맞은 그림을 고르십시오.",
        options: ["🍕", "🌭", "🍔", "🍣"],
        answer: 2,
        explain: "Kịch bản: A: 점심에 피자를 먹을래요? (Trưa nay ăn pizza nhé?) B: 아니요, 피자 말고 햄버거를 먹을래요. (Không, tôi muốn ăn hamburger chứ không phải pizza.) → hình hamburger 🍔. 🍕 pizza bị phủ định, 🌭 hotdog và 🍣 sushi không được nhắc. Cụm then chốt: 햄버거 = hamburger."
      },
      {
        script: [
          { s: "A", t: "배가 고파요. 뭘 끓여요?" },
          { s: "B", t: "라면을 끓여요." }
        ],
        q: "다음을 듣고 알맞은 그림을 고르십시오.",
        options: ["🍜", "🍚", "🍞", "🍝"],
        answer: 0,
        explain: "Kịch bản: A: 배가 고파요. 뭘 끓여요? (Tôi đói. Bạn nấu món gì?) B: 라면을 끓여요. (Tôi nấu mì gói.) → hình bát mì nước có đũa 🍜. 🍚 cơm, 🍞 bánh mì không phải mì; 🍝 là đĩa mì Ý khô sốt cà chua, không phải bát 라면 nấu nước. Cụm then chốt: 라면을 끓이다 = nấu mì gói; 배가 고프다 = đói (배 ở đây là bụng)."
      },
      {
        script: [
          { s: "A", t: "매일 아침 운동해요?" },
          { s: "B", t: "네, 공원에서 달려요." }
        ],
        q: "다음을 듣고 알맞은 그림을 고르십시오.",
        options: ["🏊", "🚴", "🧘", "🏃"],
        answer: 3,
        explain: "Kịch bản: A: 매일 아침 운동해요? (Mỗi sáng bạn có tập thể dục không?) B: 네, 공원에서 달려요. (Có, tôi chạy bộ ở công viên.) → hình chạy bộ 🏃. 🏊 bơi, 🚴 đạp xe, 🧘 yoga là môn khác. Cụm then chốt: 달리다 = chạy."
      },
      {
        script: [
          { s: "A", t: "운동을 하고 싶어요." },
          { s: "B", t: "요가를 해 보세요. 몸이 편해져요." }
        ],
        q: "다음을 듣고 알맞은 그림을 고르십시오.",
        options: ["🏃", "🏊", "🏋️", "🧘"],
        answer: 3,
        explain: "Kịch bản: A: 운동을 하고 싶어요. (Tôi muốn tập thể dục.) B: 요가를 해 보세요. 몸이 편해져요. (Hãy thử tập yoga. Người sẽ thoải mái hơn.) → hình yoga 🧘. 🏃 chạy bộ, 🏊 bơi, 🏋️ cử tạ không phải 요가. Cụm then chốt: 요가를 하다 = tập yoga."
      },
      {
        script: [
          { s: "A", t: "겨울 방학에 뭐 해요?" },
          { s: "B", t: "산에서 스키를 타요." }
        ],
        q: "다음을 듣고 알맞은 그림을 고르십시오.",
        options: ["⛷️", "🏊", "🚴", "🏄"],
        answer: 0,
        explain: "Kịch bản: A: 겨울 방학에 뭐 해요? (Kỳ nghỉ đông bạn làm gì?) B: 산에서 스키를 타요. (Tôi trượt tuyết trên núi.) → hình trượt tuyết ⛷️. 🏊 bơi, 🚴 đạp xe, 🏄 lướt sóng không làm trên tuyết mùa đông. Cụm then chốt: 스키를 타다 = trượt tuyết; 겨울 = mùa đông."
      },
      {
        script: [
          { s: "A", t: "무슨 운동을 좋아해요?" },
          { s: "B", t: "탁구를 쳐요. 작은 공을 쳐요." }
        ],
        q: "다음을 듣고 알맞은 그림을 고르십시오.",
        options: ["🎾", "🏓", "⚽", "🏀"],
        answer: 1,
        explain: "Kịch bản: A: 무슨 운동을 좋아해요? (Bạn thích môn thể thao nào?) B: 탁구를 쳐요. 작은 공을 쳐요. (Tôi chơi bóng bàn. Tôi đánh quả bóng nhỏ.) → hình bóng bàn 🏓, từ khóa quyết định là 탁구. 🎾 quần vợt cũng dùng vợt nhưng bóng vàng-xanh to hơn và sân lớn; ⚽ bóng đá, 🏀 bóng rổ là môn bóng lớn khác. Cụm then chốt: 탁구를 치다 = chơi bóng bàn; 작은 공 = quả bóng nhỏ."
      },
      {
        script: [
          { s: "A", t: "테니스를 칠래요?" },
          { s: "B", t: "테니스도 좋아요. 그런데 오늘은 농구를 할래요." }
        ],
        q: "다음을 듣고 알맞은 그림을 고르십시오.",
        options: ["⚽", "🎾", "🏀", "🏐"],
        answer: 2,
        explain: "Kịch bản: A: 테니스를 칠래요? (Chơi quần vợt nhé?) B: 테니스도 좋아요. 그런데 오늘은 농구를 할래요. (Quần vợt cũng thích. Nhưng hôm nay tôi muốn chơi bóng rổ.) → hình bóng rổ 🏀, vì ý chốt cuối sau 그런데 là 농구. 🎾 quần vợt chỉ là ý đầu đã đổi, ⚽ bóng đá và 🏐 bóng chuyền không được nhắc. Cụm then chốt: 그런데 = nhưng/tuy nhiên (đổi ý); 농구를 하다 = chơi bóng rổ."
      },
      {
        script: [
          { s: "A", t: "토끼가 당근을 먹어요." },
          { s: "B", t: "귀가 길고 귀여워요." }
        ],
        q: "다음을 듣고 알맞은 그림을 고르십시오.",
        options: ["🐰", "🐶", "🐱", "🐷"],
        answer: 0,
        explain: "Kịch bản: A: 토끼가 당근을 먹어요. (Thỏ đang ăn cà rốt.) B: 귀가 길고 귀여워요. (Tai dài và dễ thương.) → hình thỏ 🐰. 🐶 chó, 🐱 mèo, 🐷 lợn không có tai dài như 토끼. Cụm then chốt: 토끼 = thỏ; 당근 = cà rốt."
      },
      {
        script: [
          { s: "A", t: "새가 하늘을 날아요." },
          { s: "B", t: "노래도 해요. 소리가 예뻐요." }
        ],
        q: "다음을 듣고 알맞은 그림을 고르십시오.",
        options: ["🐶", "🐱", "🐦", "🐠"],
        answer: 2,
        explain: "Kịch bản: A: 새가 하늘을 날아요. (Chim bay trên bầu trời.) B: 노래도 해요. 소리가 예뻐요. (Nó còn hót nữa. Tiếng hay lắm.) → hình chim 🐦. 🐶 chó, 🐱 mèo, 🐠 cá không bay trên 하늘. Cụm then chốt: 새 = chim; 날다 = bay; 하늘 = bầu trời."
      }
    ]
  };
})();
