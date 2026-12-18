// Kiến thức nền tảng TOPIK I (đợt 1) — Cấu trúc đề + Ngữ pháp cốt lõi cấp 1–2.
// Dữ liệu thuần, không phụ thuộc DOM: hoc-tieng-han.html đọc window.KR_TOPIK_FOUNDATION.
// 8 điểm đầu tiên (은/는, 이/가, 을/를, 와/과·하고·(이)랑, 고, từ để hỏi,
// 이/그/저, 있다/없다) đồng nhất nội dung + phiên âm với trang Ngữ pháp cơ bản
// hiện có (src/data/grammar.ts) để hai nơi không mâu thuẫn nhau.
// Mỗi điểm: { id, title, form, use[], examples[{kr, ro, vi}], note }.
(function () {
  window.KR_TOPIK_FOUNDATION = {
    // ===== Cấu trúc đề TOPIK I =====
    exam: {
      totalScore: 200,
      levels: [
        { level: 1, score: 80, label: "Cấp 1", desc: "Đạt từ 80/200 điểm trở lên" },
        { level: 2, score: 140, label: "Cấp 2", desc: "Đạt từ 140/200 điểm trở lên — mục tiêu của bạn" },
      ],
      sections: [
        {
          id: "listen",
          name: "Phần Nghe",
          questions: 30,
          minutes: 40,
          score: 100,
          range: "Câu 1–30",
          desc: "Nghe hội thoại ngắn và đoạn hội thoại, chọn đáp án đúng. Mỗi câu chỉ phát theo đúng lượt của đề, nên phải tập trung ngay từ câu đầu.",
          types: [
            "Chọn câu trả lời phù hợp với câu hỏi",
            "Nghe hội thoại ngắn, chọn câu tiếp nối",
            "Chọn hình ảnh / biểu đồ phù hợp",
            "Xác định địa điểm, thời gian, chủ đề",
            "Nghe đoạn hội thoại và trả lời câu hỏi",
          ],
        },
        {
          id: "read",
          name: "Phần Đọc",
          questions: 40,
          minutes: 60,
          score: 100,
          range: "Câu 31–70",
          desc: "Đọc câu và đoạn văn ngắn, chọn đáp án đúng. Câu càng về sau đoạn văn càng dài và khó hơn.",
          types: [
            "Chọn chủ đề của đoạn văn (câu 31–33)",
            "Điền từ / ngữ pháp đúng vào chỗ trống (câu 34–39)",
            "Chọn câu đúng với nội dung (câu 40–45)",
            "Ý chính của đoạn văn (câu 46–48)",
            "Đọc hiểu đoạn văn dài (câu 49–70, gồm sắp xếp thứ tự câu)",
          ],
        },
      ],
      // Phân bổ thời gian gợi ý (kinh nghiệm giáo viên, không phải quy định của đề).
      timePlan: [
        {
          title: "Nghe · 40 phút / 30 câu",
          points: [
            "Không tua lại được: câu nào nghe không ra, đoán đáp án hợp lý nhất rồi bỏ qua ngay, đừng để mất câu tiếp theo.",
            "Trong lúc đề đọc hướng dẫn và câu hỏi, tranh thủ đọc trước 4 đáp án của câu sắp nghe để biết mình cần nghe thông tin gì.",
            "Chú ý con số, thời gian, địa điểm và câu cuối của hội thoại — đáp án thường nằm ở đó, kèm một chi tiết gây nhiễu phải loại trừ.",
          ],
        },
        {
          title: "Đọc · 60 phút / 40 câu (≈ 1,5 phút/câu)",
          points: [
            "Câu 31–39 (chủ đề + điền chỗ trống) làm nhanh trong khoảng 12–15 phút: đây là phần gỡ điểm chắc nhất.",
            "Câu 40–48 (đúng/sai nội dung + ý chính) khoảng 15 phút: đọc câu hỏi và đáp án trước, rồi mới quét đoạn văn tìm từ khóa.",
            "Câu 49–70 (đoạn văn dài) dành khoảng 25–28 phút còn lại; đoạn nào quá khó thì làm các câu dễ trong đoạn trước, câu khó để cuối.",
            "Giữ lại 2–3 phút cuối để kiểm tra đã tô đủ đáp án, không để trống câu nào — đoán vẫn có cơ hội đúng.",
          ],
        },
      ],
      order: [
        "Làm theo thứ tự đề: Nghe trước (câu 1–30), Đọc sau (câu 31–70). Phần Nghe phát theo lượt cố định nên không đổi thứ tự được.",
        "Trong phần Đọc, đi từ dễ đến khó theo đúng thứ tự câu; gặp câu bí quá 2 phút thì đánh dấu, chọn tạm một đáp án và đi tiếp.",
        "Mục tiêu cấp 2 (140/200): không cần đúng hết — cần chắc phần dễ/trung bình và không mất điểm oan vì bỏ trống hay sa đà vào một câu khó.",
      ],
      notes: [
        "Toàn bài 70 câu, thang điểm 200 (Nghe 100 + Đọc 100). Cấp 1 từ 80 điểm, cấp 2 từ 140 điểm.",
        "Mỗi câu có 4 đáp án ①②③④ và chỉ một đáp án đúng; trả lời sai không bị trừ điểm.",
        "Từ vựng và ngữ pháp trong đề nằm trong phạm vi sơ cấp (cấp 1–2): chào hỏi, trường học, mua sắm, thời tiết, giao thông, sức khỏe…",
      ],
    },

    // ===== Ngữ pháp cốt lõi cấp 1–2, nhóm theo chức năng =====
    grammarGroups: [
      {
        id: "tieu-tu",
        name: "Tiểu từ",
        desc: "Chủ đề, chủ ngữ, tân ngữ, nơi chốn, thời gian, sở hữu, đi kèm",
        icon: "tag",
        color: "#b5546d",
        points: [
          {
            id: "eun-neun",
            title: "Tiểu từ chủ đề 은 / 는",
            form: "Danh từ + 은 / 는",
            use: [
              "Đánh dấu chủ đề của câu: “Còn về … thì …”.",
              "Danh từ có patchim (phụ âm cuối) + 은. Không có patchim + 는.",
              "Dùng để giới thiệu, nói điều chung, hoặc so sánh/đối chiếu.",
            ],
            examples: [
              { kr: "저는 학생입니다.", ro: "chơ-nưn hac-xeng-im-ni-đa", vi: "Tôi là học sinh." },
              { kr: "선생님은 한국 사람이에요.", ro: "xơn-xeng-ni-mưn han-guc xa-ra-mi-e-yo", vi: "Thầy giáo là người Hàn Quốc." },
              { kr: "커피는 좋아해요. 차는 안 좋아해요.", ro: "khơ-phi-nưn chô-a-he-yo. cha-nưn an chô-a-he-yo", vi: "Cà phê thì tôi thích. Trà thì không." },
            ],
            note: "은/는 nhấn vào chủ đề, thông tin quan trọng nằm ở phía sau. Phân biệt với 이/가 ở điểm tiếp theo.",
          },
          {
            id: "i-ga",
            title: "Tiểu từ chủ ngữ 이 / 가",
            form: "Danh từ + 이 / 가",
            use: [
              "Đánh dấu chủ ngữ — ai/cái gì thực hiện hành động hoặc có trạng thái.",
              "Có patchim + 이. Không có patchim + 가.",
              "Đặc biệt: 저 → 제가, 나 → 내가, 누구 → 누가.",
              "Hay dùng với 있다/없다, 좋다, 아프다, và khi trả lời câu hỏi “ai?”.",
            ],
            examples: [
              { kr: "비가 와요.", ro: "pi-ga oa-yo", vi: "Trời mưa." },
              { kr: "가방이 있어요.", ro: "ka-pang-i ít-xơ-yo", vi: "Có cái cặp." },
              { kr: "누가 왔어요? — 제가 왔어요.", ro: "nu-ga oát-xơ-yo? — chê-ga oát-xơ-yo", vi: "Ai đến vậy? — Tôi đến." },
            ],
            note: "은/는 = thông tin đã biết (chủ đề); 이/가 = thông tin mới, nhấn vào chủ thể. Đề hay hỏi chọn 은/는 hay 이/가 ở chỗ trống đầu câu.",
          },
          {
            id: "eul-reul",
            title: "Tiểu từ tân ngữ 을 / 를",
            form: "Danh từ + 을 / 를 + Động từ",
            use: [
              "Đánh dấu tân ngữ — đối tượng chịu tác động của hành động.",
              "Có patchim + 을. Không có patchim + 를.",
              "Trật tự câu tiếng Hàn: Chủ ngữ – Tân ngữ – Động từ.",
            ],
            examples: [
              { kr: "저는 밥을 먹어요.", ro: "chơ-nưn pa-bưl mơ-gơ-yo", vi: "Tôi ăn cơm." },
              { kr: "친구가 커피를 마셔요.", ro: "chin-gu-ga khơ-phi-rưl ma-xiơ-yo", vi: "Bạn tôi uống cà phê." },
              { kr: "한국어를 공부해요.", ro: "han-gu-gơ-rưl kông-bu-he-yo", vi: "Tôi học tiếng Hàn." },
            ],
            note: "좋아하다 (thích) và 만나다 (gặp) đi với 을/를: 친구를 만나요. Còn 좋다 (tốt/thích) đi với 이/가: 친구가 좋아요.",
          },
          {
            id: "e",
            title: "Thời gian · nơi đến 에",
            form: "Thời gian / Nơi chốn + 에",
            use: [
              "Chỉ thời điểm: “vào lúc/ngày …” — 아침에, 월요일에, 세 시에.",
              "Chỉ nơi đến/nơi ở với 가다, 오다, 있다, 없다: 학교에 가요, 집에 있어요.",
              "Không dùng 에 với 오늘, 어제, 내일, 지금 (nói thẳng: 오늘 가요).",
            ],
            examples: [
              { kr: "아침 일곱 시에 일어나요.", ro: "a-chim il-gốp xi-ê i-rơ-na-yo", vi: "Tôi dậy lúc bảy giờ sáng." },
              { kr: "내일 학교에 가요.", ro: "ne-il hac-kyô-ê ka-yo", vi: "Ngày mai tôi đi học (đến trường)." },
            ],
            note: "에 = điểm đến/điểm ở; 에서 = nơi diễn ra hành động (điểm tiếp theo). Đây là cặp bẫy kinh điển của đề.",
          },
          {
            id: "eseo",
            title: "Nơi diễn ra hành động · điểm xuất phát 에서",
            form: "Nơi chốn + 에서",
            use: [
              "Nơi diễn ra hành động: 도서관에서 공부해요 (học ở thư viện).",
              "Điểm xuất phát “từ …”: 집에서 학교까지 (từ nhà đến trường).",
            ],
            examples: [
              { kr: "도서관에서 책을 읽어요.", ro: "tô-xơ-goan-ê-xơ che-gưl il-gơ-yo", vi: "Tôi đọc sách ở thư viện." },
              { kr: "집에서 회사까지 한 시간 걸려요.", ro: "chi-bê-xơ hôi-xa-ca-chi han xi-gan kơl-lyơ-yo", vi: "Từ nhà đến công ty mất một tiếng." },
            ],
            note: "있다/없다/가다/오다 đi với 에, còn 먹다/공부하다/일하다… (hành động) đi với 에서.",
          },
          {
            id: "ege",
            title: "Cho / nhận với người: 에게 · 한테 · 께",
            form: "Người + 에게 / 한테 (+ 께 kính ngữ)",
            use: [
              "“Cho/gửi/nói với ai”: 친구에게 선물을 줘요.",
              "한테 là dạng văn nói của 에게; 께 dùng khi người nhận là người lớn/bề trên.",
              "Nhận từ ai: 에게서 / 한테서 — 친구한테서 편지를 받았어요.",
            ],
            examples: [
              { kr: "친구에게 생일 선물을 줬어요.", ro: "chin-gu-ê-gê xeng-il xơn-mu-rưl chuốt-xơ-yo", vi: "Tôi đã tặng quà sinh nhật cho bạn." },
              { kr: "선생님께 질문을 했어요.", ro: "xơn-xeng-nim-kê chil-mu-nưl hét-xơ-yo", vi: "Tôi đã hỏi thầy giáo." },
            ],
            note: "에게/한테 chỉ dùng cho người (và động vật). Với đồ vật/nơi chốn thì dùng 에.",
          },
          {
            id: "ui",
            title: "Sở hữu 의",
            form: "Danh từ 1 + 의 + Danh từ 2",
            use: [
              "“Của”: 제 책 (sách của tôi), 친구의 가방 (cặp của bạn).",
              "저의 → 제, 나의 → 내, 너의 → 네 là dạng rút gọn hay dùng nhất.",
              "Trong văn nói thường lược bỏ 의: 친구 가방.",
            ],
            examples: [
              { kr: "이것은 제 가방이에요.", ro: "i-gơ-xưn chê ka-pang-i-e-yo", vi: "Đây là cặp của tôi." },
              { kr: "한국의 겨울은 추워요.", ro: "han-gu-gê kyơ-u-rưn chu-uơ-yo", vi: "Mùa đông của Hàn Quốc lạnh." },
            ],
            note: "의 khi là tiểu từ sở hữu đọc là [에]: 한국의 đọc “han-gu-gê” như phiên âm ở ví dụ.",
          },
          {
            id: "do-man",
            title: "Cũng 도 · chỉ 만",
            form: "Danh từ + 도 / 만",
            use: [
              "도 = “cũng”: 저도 학생이에요 (Tôi cũng là học sinh).",
              "만 = “chỉ”: 물만 마셔요 (Tôi chỉ uống nước).",
              "도/만 thay thế 은/는, 이/가, 을/를 chứ không đứng chồng lên chúng.",
            ],
            examples: [
              { kr: "저도 한국 음식을 좋아해요.", ro: "chơ-đô han-guc ưm-xi-gưl chô-a-he-yo", vi: "Tôi cũng thích đồ ăn Hàn Quốc." },
              { kr: "오늘은 커피만 마셨어요.", ro: "ô-nư-rưn khơ-phi-man ma-xiơt-xơ-yo", vi: "Hôm nay tôi chỉ uống cà phê." },
            ],
            note: "Không nói 저는도 hay 커피를만 — bỏ tiểu từ gốc rồi mới thêm 도/만.",
          },
          {
            id: "buteo-kkaji",
            title: "Từ … đến … 부터 ~ 까지",
            form: "부터 (bắt đầu) ~ 까지 (kết thúc)",
            use: [
              "Thời gian: 월요일부터 금요일까지 (từ thứ hai đến thứ sáu).",
              "Địa điểm: 서울부터 부산까지 (từ Seoul đến Busan).",
              "Với nơi chốn, điểm bắt đầu cũng dùng 에서: 집에서 학교까지.",
            ],
            examples: [
              { kr: "수업은 아홉 시부터 열 시까지예요.", ro: "xu-ơ-bưn a-hốp xi-bu-thơ yơl xi-ca-chi-yê-yo", vi: "Buổi học từ chín giờ đến mười giờ." },
              { kr: "서울부터 부산까지 기차로 세 시간 걸려요.", ro: "xơ-ul-bu-thơ pu-xan-ca-chi ki-cha-rô xê xi-gan kơl-lyơ-yo", vi: "Từ Seoul đến Busan đi tàu mất ba tiếng." },
            ],
            note: "부터 đi cặp với 까지; đừng nhầm 까지 (đến) với 까지요 ở cuối câu hỏi xác nhận.",
          },
          {
            id: "euro",
            title: "Phương hướng · phương tiện (으)로",
            form: "Danh từ + (으)로 (có patchim + 으로, không patchim/ㄹ + 로)",
            use: [
              "Phương tiện/cách thức “bằng”: 버스로 가요 (đi bằng xe buýt), 한국어로 말해요.",
              "Phương hướng “về phía”: 오른쪽으로 가세요 (đi về phía bên phải).",
            ],
            examples: [
              { kr: "학교에 버스로 가요.", ro: "hac-kyô-ê bơ-xư-rô ka-yo", vi: "Tôi đi học bằng xe buýt." },
              { kr: "이쪽으로 오세요.", ro: "i-chô-gư-rô ô-xê-yo", vi: "Mời bạn qua phía này." },
            ],
            note: "Danh từ kết thúc bằng ㄹ thì dùng 로: 지하철로 (bằng tàu điện ngầm), không phải 지하철으로.",
          },
          {
            id: "and-with",
            title: "Và / Với 와/과 · 하고 · (이)랑",
            form: "N1 + 와/과 · 하고 · (이)랑 + N2",
            use: [
              "Nối hai danh từ (“và”) hoặc chỉ người cùng làm (“với”).",
              "와/과: trang trọng, văn viết. Không patchim + 와, có patchim + 과.",
              "하고: văn nói thông dụng, dùng cho mọi danh từ.",
              "(이)랑: thân mật. Không patchim + 랑, có patchim + 이랑.",
              "“Cùng với”: thêm 같이 → 친구하고 같이 (cùng với bạn).",
            ],
            examples: [
              { kr: "빵과 우유를 샀어요.", ro: "ppang-goa u-yu-rưl xát-xơ-yo", vi: "Tôi đã mua bánh mì và sữa." },
              { kr: "친구하고 같이 영화를 봐요.", ro: "chin-gu-ha-gô ka-chi yơng-hoa-rưl poa-yo", vi: "Tôi xem phim cùng với bạn." },
              { kr: "엄마랑 시장에 가요.", ro: "ơm-ma-rang xi-chang-ê ka-yo", vi: "Tôi đi chợ với mẹ." },
            ],
            note: "하고 sau danh từ = “với/và”; 고 sau động từ = “và/rồi” (xem nhóm Nối câu).",
          },
          {
            id: "boda-particle",
            title: "Hơn 보다 (so sánh)",
            form: "Danh từ + 보다 (더) + Tính từ",
            use: [
              "“Hơn …”: 오늘이 어제보다 더 추워요 (Hôm nay lạnh hơn hôm qua).",
              "더 (hơn nữa) có thể lược bỏ mà nghĩa không đổi.",
            ],
            examples: [
              { kr: "버스가 지하철보다 느려요.", ro: "bơ-xư-ga chi-ha-chơl-bô-đa nư-ryơ-yo", vi: "Xe buýt chậm hơn tàu điện ngầm." },
              { kr: "형이 저보다 키가 커요.", ro: "hyơng-i chơ-bô-đa khi-ga khơ-yo", vi: "Anh tôi cao hơn tôi." },
            ],
            note: "보다 đứng sau đối tượng bị so sánh (cái “thua” hơn), tính từ ở cuối câu mới là kết luận.",
          },
        ],
      },
      {
        id: "cau-co-ban",
        name: "Câu cơ bản & kính ngữ",
        desc: "Là, có/không, đuôi câu lịch sự, kính ngữ cơ bản",
        icon: "message",
        color: "#4a7fb5",
        points: [
          {
            id: "ieyo",
            title: "Là 이에요 / 예요 · 입니다",
            form: "Danh từ + 이에요 (có patchim) / 예요 (không patchim)",
            use: [
              "“Là …”: 학생이에요 (là học sinh), 의사예요 (là bác sĩ).",
              "입니다 là dạng trang trọng, dùng khi giới thiệu, thuyết trình, văn viết.",
              "Phủ định “không phải là”: 아니에요 / 아닙니다 — 학생이 아니에요.",
            ],
            examples: [
              { kr: "저는 베트남 사람이에요.", ro: "chơ-nưn bê-thư-nam xa-ra-mi-e-yo", vi: "Tôi là người Việt Nam." },
              { kr: "이것은 책이 아니에요. 공책이에요.", ro: "i-gơ-xưn che-gi a-ni-e-yo. kông-che-ki-e-yo", vi: "Đây không phải là sách. Đây là vở." },
            ],
            note: "아니에요 đi với 이/가: 학생이 아니에요, không nói 학생은 아니에요 trong câu phủ định đơn giản này (은/는 chỉ khi đối chiếu).",
          },
          {
            id: "have",
            title: "Có / Không có 있다 / 없다",
            form: "N이/가 있어요 · N이/가 없어요",
            use: [
              "있어요 = có, ở. 없어요 = không có, không ở.",
              "Chỉ nơi chốn: Nơi + 에 있어요 (ở …).",
              "Câu hỏi: … 있어요? (lên giọng).",
            ],
            examples: [
              { kr: "시간이 있어요?", ro: "xi-ga-ni ít-xơ-yo?", vi: "Bạn có thời gian không?" },
              { kr: "돈이 없어요.", ro: "tô-ni ợp-xơ-yo", vi: "Tôi không có tiền." },
              { kr: "고양이가 방에 있어요.", ro: "kô-yang-i-ga pang-ê ít-xơ-yo", vi: "Con mèo ở trong phòng." },
            ],
            note: "Phủ định của 있다 là 없다 (không dùng 안 있어요). Với người lớn: 계세요 (có mặt/ở) — 선생님이 계세요.",
          },
          {
            id: "this-that",
            title: "Này · Đó · Kia 이 / 그 / 저",
            form: "이 / 그 / 저 + Danh từ",
            use: [
              "이: gần người nói — “này”.",
              "그: gần người nghe, hoặc điều đã nhắc tới — “đó”.",
              "저: xa cả hai người — “kia”.",
              "Ghép với 것 (cái): 이것 (cái này), 그것 (cái đó), 저것 (cái kia). Văn nói: 이거 / 그거 / 저거.",
              "Ghép với 기: 여기 (đây), 거기 (đó), 저기 (kia). Ghép với 곳: 이곳/그곳/저곳 (nơi này/nơi đó/nơi kia).",
            ],
            examples: [
              { kr: "이것은 책이에요.", ro: "i-gơ-xưn che-ki-e-yo", vi: "Cái này là quyển sách." },
              { kr: "그 사람은 제 친구예요.", ro: "kư xa-ra-mưn chê chin-gu-yê-yo", vi: "Người đó là bạn tôi." },
              { kr: "저기가 학교예요.", ro: "chơ-gi-ga hac-kyô-yê-yo", vi: "Đằng kia là trường học." },
            ],
            note: "이/그/저 không đứng một mình trước động từ; phải có danh từ theo sau (이 책, 그 사람).",
          },
          {
            id: "ayo",
            title: "Đuôi lịch sự thân mật -아/어요",
            form: "Gốc động/tính từ + 아요 (ㅏ, ㅗ) / 어요 (còn lại); 하다 → 해요",
            use: [
              "Đuôi câu lịch sự thông dụng nhất trong giao tiếp hằng ngày và phần Nghe.",
              "Nguyên âm cuối của gốc là ㅏ/ㅗ → 아요: 가다 → 가요, 오다 → 와요.",
              "Nguyên âm khác → 어요: 먹다 → 먹어요, 마시다 → 마셔요.",
              "Bất quy tắc hay gặp: 듣다 → 들어요, 춥다 → 추워요, 모르다 → 몰라요.",
            ],
            examples: [
              { kr: "저는 매일 한국어를 공부해요.", ro: "chơ-nưn me-il han-gu-gơ-rưl kông-bu-he-yo", vi: "Tôi học tiếng Hàn mỗi ngày." },
              { kr: "오늘 날씨가 추워요.", ro: "ô-nưl nal-xi-ga chu-uơ-yo", vi: "Hôm nay trời lạnh." },
            ],
            note: "Cùng một đuôi -아/어요 dùng cho cả câu kể, câu hỏi (lên giọng) và câu đề nghị nhẹ.",
          },
          {
            id: "seumnida",
            title: "Đuôi trang trọng -(스)ㅂ니다 / -(스)ㅂ니까?",
            form: "Gốc + ㅂ니다 (không patchim) / 습니다 (có patchim)",
            use: [
              "Văn phong trang trọng: giới thiệu, thông báo, bản tin, văn viết.",
              "Câu hỏi trang trọng: -(스)ㅂ니까? — 어디에 갑니까? (Bạn đi đâu ạ?)",
              "있다 → 있습니다, 없다 → 없습니다, 아니다 → 아닙니다.",
            ],
            examples: [
              { kr: "저는 회사원입니다. 매일 회사에 갑니다.", ro: "chơ-nưn hôi-xa-uơn-im-ni-đa. me-il hôi-xa-ê kam-ni-đa", vi: "Tôi là nhân viên công ty. Tôi đi làm mỗi ngày." },
              { kr: "지금 몇 시입니까?", ro: "chi-gưm myơt xi-im-ni-ca?", vi: "Bây giờ là mấy giờ ạ?" },
            ],
            note: "Đề Đọc (thông báo, quảng cáo, thư) hay dùng đuôi này; phần Nghe giao tiếp thường dùng -아/어요.",
          },
          {
            id: "euseyo",
            title: "Mời / hãy … -(으)세요",
            form: "Gốc động từ + (으)세요 (có patchim + 으세요, không patchim + 세요)",
            use: [
              "Yêu cầu/mời lịch sự: 앉으세요 (mời ngồi), 오세요 (mời đến).",
              "Cũng là dạng kính ngữ của động từ khi chủ ngữ là người lớn: 선생님이 오세요.",
              "Gốc kết thúc bằng ㄹ bỏ ㄹ: 만들다 → 만드세요.",
            ],
            examples: [
              { kr: "여기에 앉으세요.", ro: "yơ-gi-ê an-chư-xê-yo", vi: "Mời bạn ngồi ở đây." },
              { kr: "선생님이 지금 교실에 계세요.", ro: "xơn-xeng-ni-mi chi-gưm kyô-xi-rê kyê-xê-yo", vi: "Thầy giáo đang ở trong lớp." },
            ],
            note: "Đừng dùng -(으)세요 cho chính mình: nói về bản thân dùng -아/어요 (저는 가요).",
          },
          {
            id: "honorific",
            title: "Kính ngữ chủ ngữ -(으)시- · 께서",
            form: "Chủ ngữ (người lớn) + 께서, gốc động từ + (으)시-",
            use: [
              "Khi chủ ngữ là người lớn/bề trên: 께서 thay 이/가, thêm -(으)시- vào động từ.",
              "Từ kính ngữ riêng: 먹다 → 드시다, 자다 → 주무시다, 있다 → 계시다, 말하다 → 말씀하시다.",
              "Người nhận kính ngữ dùng 께 thay 에게 (xem nhóm Tiểu từ).",
            ],
            examples: [
              { kr: "할머니께서 주무세요.", ro: "hal-mơ-ni-kê-xơ chu-mu-xê-yo", vi: "Bà đang ngủ." },
              { kr: "아버지께서 신문을 읽으세요.", ro: "a-bơ-chi-kê-xơ xin-mu-nưl il-gư-xê-yo", vi: "Bố đang đọc báo." },
            ],
            note: "Kính ngữ chỉ nâng người khác, không nâng chính mình — lỗi này đề rất hay gài ở dạng chọn ngữ pháp đúng.",
          },
        ],
      },
      {
        id: "thi",
        name: "Thì & diễn tiến",
        desc: "Hiện tại, quá khứ, tương lai, đang làm, đã từng",
        icon: "clock",
        color: "#6478ad",
        points: [
          {
            id: "present",
            title: "Hiện tại (thói quen · sự thật)",
            form: "Gốc + -아/어요 hoặc -(스)ㅂ니다",
            use: [
              "Thói quen, sự thật chung, lịch trình: 매일 운동해요 (ngày nào tôi cũng tập).",
              "Trạng từ đi kèm: 매일, 보통, 자주, 가끔, 항상.",
            ],
            examples: [
              { kr: "저는 보통 아침에 커피를 마셔요.", ro: "chơ-nưn bô-thông a-chi-mê khơ-phi-rưl ma-xiơ-yo", vi: "Tôi thường uống cà phê vào buổi sáng." },
              { kr: "한국의 여름은 덥고 비가 많이 와요.", ro: "han-gu-gui yơ-rư-mưn tớp-cô pi-ga ma-ni oa-yo", vi: "Mùa hè Hàn Quốc nóng và mưa nhiều." },
            ],
            note: "Hiện tại tiếng Hàn không chia theo chủ ngữ (tôi/bạn/anh ấy đều 가요) — khác hẳn tiếng Anh.",
          },
          {
            id: "past",
            title: "Quá khứ -았/었어요",
            form: "Gốc + 았어요 (ㅏ, ㅗ) / 었어요 (còn lại); 하다 → 했어요",
            use: [
              "Việc đã xảy ra/kết thúc: 어제 영화를 봤어요.",
              "Trạng từ đi kèm: 어제, 지난주, 작년, 아까.",
              "이다 → 이었어요/였어요, 있다 → 있었어요, 없다 → 없었어요.",
            ],
            examples: [
              { kr: "어제 친구하고 영화를 봤어요.", ro: "ơ-chê chin-gu-ha-gô yơng-hoa-rưl poát-xơ-yo", vi: "Hôm qua tôi đã xem phim với bạn." },
              { kr: "작년에 한국에 갔어요.", ro: "cha-nyơ-nê han-gu-gê kát-xơ-yo", vi: "Năm ngoái tôi đã đi Hàn Quốc." },
            ],
            note: "Thì quá khứ chỉ đánh dấu một lần ở động từ cuối câu, các động từ nối bằng 고/-아/어서 giữ nguyên gốc.",
          },
          {
            id: "future",
            title: "Tương lai -(으)ㄹ 거예요",
            form: "Gốc + (으)ㄹ 거예요 (có patchim + 을 거예요, không patchim + ㄹ 거예요)",
            use: [
              "Kế hoạch/dự định của người nói: 내일 친구를 만날 거예요.",
              "Dự đoán về việc sắp xảy ra: 비가 올 거예요 (trời sắp mưa).",
              "Gốc kết thúc bằng ㄹ: 만들다 → 만들 거예요.",
            ],
            examples: [
              { kr: "주말에 집에서 쉴 거예요.", ro: "chu-ma-rê chi-bê-xơ xuil kơ-yê-yo", vi: "Cuối tuần tôi sẽ nghỉ ở nhà." },
              { kr: "내일 날씨가 좋을 거예요.", ro: "ne-il nal-xi-ga chô-ưl kơ-yê-yo", vi: "Ngày mai trời sẽ đẹp." },
            ],
            note: "Đọc là [꺼예요]. Đừng nhầm với -(으)ㄹ까요? (hỏi ý kiến) và -(으)ㄹ게요 (hứa hẹn) ở nhóm Mong muốn.",
          },
          {
            id: "get",
            title: "Ý định · dự đoán nhẹ -겠어요",
            form: "Gốc + 겠어요",
            use: [
              "Ý chí/quyết tâm của người nói: 열심히 공부하겠어요 (tôi sẽ học chăm chỉ).",
              "Dự đoán dựa trên điều vừa thấy: 맛있겠어요! (trông ngon quá, chắc ngon lắm).",
              "Cụm cố định: 알겠어요 (tôi hiểu rồi), 모르겠어요 (tôi không rõ).",
            ],
            examples: [
              { kr: "내일부터 일찍 일어나겠어요.", ro: "ne-il-bu-thơ il-chíc i-rơ-na-gét-xơ-yo", vi: "Từ ngày mai tôi sẽ dậy sớm." },
              { kr: "이 음식은 맵겠어요.", ro: "i ưm-xi-gưn mep-gét-xơ-yo", vi: "Món này chắc cay lắm." },
            ],
            note: "-겠어요 thiên về ý chí/dự đoán tức thời; kế hoạch cụ thể thường dùng -(으)ㄹ 거예요.",
          },
          {
            id: "progressive",
            title: "Đang làm -고 있어요",
            form: "Gốc động từ + 고 있어요",
            use: [
              "Hành động đang diễn ra: 지금 밥을 먹고 있어요.",
              "Trạng thái kết quả còn giữ: 문이 열려 있어요 (cửa đang mở) là dạng -아/어 있어요, gặp ở cấp 2.",
            ],
            examples: [
              { kr: "지금 한국어를 공부하고 있어요.", ro: "chi-gưm han-gu-gơ-rưl kông-bu-ha-gô ít-xơ-yo", vi: "Bây giờ tôi đang học tiếng Hàn." },
              { kr: "동생이 방에서 자고 있어요.", ro: "tông-xeng-i pang-ê-xơ cha-gô ít-xơ-yo", vi: "Em tôi đang ngủ trong phòng." },
            ],
            note: "Chỉ dùng với động từ hành động; tính từ không dùng -고 있어요 (không nói 예쁘고 있어요).",
          },
          {
            id: "experience",
            title: "Thử làm · đã từng -아/어 보다",
            form: "Gốc + 아/어 봐요 (thử) · 아/어 본 적이 있어요 (đã từng)",
            use: [
              "Thử làm gì: 이 옷을 입어 보세요 (mặc thử cái áo này đi).",
              "Kinh nghiệm đã từng: 한국에 가 본 적이 있어요 (tôi đã từng đi Hàn Quốc).",
              "Chưa từng: -아/어 본 적이 없어요.",
            ],
            examples: [
              { kr: "김치를 먹어 봤어요? — 네, 먹어 본 적이 있어요.", ro: "kim-chi-rưl mơ-gơ poát-xơ-yo? — nê, mơ-gơ bôn chơ-gi ít-xơ-yo", vi: "Bạn đã ăn thử kim chi chưa? — Rồi, tôi đã từng ăn." },
              { kr: "이 신발을 신어 보세요.", ro: "i xin-ba-rưl xi-nơ bô-xê-yo", vi: "Bạn đi thử đôi giày này đi." },
            ],
            note: "보다 ở đây không còn nghĩa “xem/nhìn” mà là “thử”; đề hay hỏi nghĩa này trong đoạn hội thoại mua sắm.",
          },
          {
            id: "change",
            title: "Trở nên -아/어지다",
            form: "Gốc tính từ + 아/어져요",
            use: [
              "Thay đổi trạng thái dần dần: 날씨가 추워져요 (trời trở lạnh).",
              "좋다 → 좋아져요 (trở nên tốt hơn), 많다 → 많아져요 (nhiều lên).",
            ],
            examples: [
              { kr: "봄이 되면 날씨가 따뜻해져요.", ro: "bô-mi toe-myơn nal-xi-ga tta-ttư-the-chơ-yo", vi: "Đến mùa xuân trời trở nên ấm áp." },
              { kr: "한국어 실력이 좋아졌어요.", ro: "han-gu-gơ xil-lyơ-gi chô-a-chơt-xơ-yo", vi: "Trình độ tiếng Hàn của tôi đã tốt lên." },
            ],
            note: "-아/어지다 đi với tính từ; với động từ, “trở thành” dùng -(으)ㄹ 수 있게 되다 / -게 되다 ở mức cao hơn.",
          },
        ],
      },
      {
        id: "phu-dinh",
        name: "Phủ định · khả năng · cho phép",
        desc: "Không, không thể, có thể, được phép, không được",
        icon: "x",
        color: "#ad3d45",
        points: [
          {
            id: "an",
            title: "Không 안 + động/tính từ",
            form: "안 + Động từ / Tính từ",
            use: [
              "Phủ định ngắn, văn nói: 안 가요 (không đi), 안 매워요 (không cay).",
              "Động từ 하다: 안 해요; danh từ + 하다 tách ra: 공부 안 해요.",
            ],
            examples: [
              { kr: "오늘은 학교에 안 가요.", ro: "ô-nư-rưn hac-kyô-ê an ka-yo", vi: "Hôm nay tôi không đi học." },
              { kr: "이 음식은 안 매워요.", ro: "i ưm-xi-gưn an me-uơ-yo", vi: "Món này không cay." },
            ],
            note: "안 đứng ngay trước động từ; đừng đặt 안 ở cuối câu.",
          },
          {
            id: "ji-ana",
            title: "Không -지 않아요",
            form: "Gốc + 지 않아요",
            use: [
              "Phủ định dài, lịch sự/văn viết hơn 안: 가지 않아요.",
              "Nghĩa giống 안 + động từ, chọn dạng nào cũng đúng trong đa số trường hợp.",
            ],
            examples: [
              { kr: "저는 술을 마시지 않아요.", ro: "chơ-nưn xu-rưl ma-xi-chi a-na-yo", vi: "Tôi không uống rượu." },
              { kr: "이 책은 어렵지 않아요.", ro: "i che-gưn ơ-ryớp-chi a-na-yo", vi: "Quyển sách này không khó." },
            ],
            note: "있다/없다 không phủ định bằng -지 않아요 theo cách này trong câu cơ bản: 없어요 mới đúng.",
          },
          {
            id: "mot",
            title: "Không thể (vì hoàn cảnh) 못",
            form: "못 + Động từ · -지 못해요",
            use: [
              "Không làm được do hoàn cảnh/khả năng: 오늘은 못 가요 (hôm nay tôi không đi được).",
              "Dạng dài: 가지 못해요.",
              "Chỉ dùng với động từ, không dùng với tính từ.",
            ],
            examples: [
              { kr: "일이 많아서 오늘은 못 만나요.", ro: "i-ri ma-na-xơ ô-nư-rưn mốt man-na-yo", vi: "Vì nhiều việc nên hôm nay tôi không gặp được." },
              { kr: "저는 수영을 못 해요.", ro: "chơ-nưn xu-yơng-ưl mốt he-yo", vi: "Tôi không biết bơi (không bơi được)." },
            ],
            note: "안 = chủ động không làm; 못 = muốn mà không làm được. Đề Nghe hay gài hai từ này trong câu từ chối.",
          },
          {
            id: "su-itda",
            title: "Có thể -(으)ㄹ 수 있어요 / 없어요",
            form: "Gốc + (으)ㄹ 수 있어요 (có thể) · (으)ㄹ 수 없어요 (không thể)",
            use: [
              "Khả năng hoặc điều kiện cho phép làm gì: 한국어를 할 수 있어요.",
              "Gốc có patchim + 을 수, không patchim + ㄹ 수; gốc ㄹ: 만들 수 있어요.",
            ],
            examples: [
              { kr: "저는 한국어를 조금 할 수 있어요.", ro: "chơ-nưn han-gu-gơ-rưl chô-gưm hal xu ít-xơ-yo", vi: "Tôi có thể nói một chút tiếng Hàn." },
              { kr: "여기에서 사진을 찍을 수 없어요.", ro: "yơ-gi-ê-xơ xa-chi-nưl chi-gưl xu ợp-xơ-yo", vi: "Ở đây không được chụp ảnh (không thể chụp)." },
            ],
            note: "수 đọc là [수], viết tách ra: 할 수 있어요. Đừng viết liền 할수있어요 trong bài thi.",
          },
          {
            id: "ado-doeda",
            title: "Được phép -아/어도 돼요",
            form: "Gốc + 아/어도 돼요 (되다 → 돼요)",
            use: [
              "Xin phép/cho phép: 여기에 앉아도 돼요? (Tôi ngồi đây được không?)",
              "Trả lời đồng ý: 네, 돼요 / 괜찮아요.",
            ],
            examples: [
              { kr: "지금 전화해도 돼요?", ro: "chi-gưm chơn-hoa-he-đô toe-yo?", vi: "Bây giờ tôi gọi điện được không?" },
              { kr: "이 책을 빌려도 돼요?", ro: "i che-gưl bil-lyơ-đô toe-yo?", vi: "Tôi mượn quyển sách này được không?" },
            ],
            note: "돼요 là rút gọn của 되어요; viết 되요 là sai chính tả — điểm này hay xuất hiện trong câu chọn đúng.",
          },
          {
            id: "eumyeon-an-doeda",
            title: "Không được làm -(으)면 안 돼요",
            form: "Gốc + (으)면 안 돼요",
            use: [
              "Cấm/không được phép: 여기에서 담배를 피우면 안 돼요.",
              "Nhẹ hơn là nhắc nhở quy định ở nơi công cộng, thư viện, bệnh viện…",
            ],
            examples: [
              { kr: "도서관에서 큰 소리로 말하면 안 돼요.", ro: "tô-xơ-goan-ê-xơ khưn xô-ri-rô mal-ha-myơn an toe-yo", vi: "Trong thư viện không được nói to." },
              { kr: "시험 시간에 휴대폰을 보면 안 돼요.", ro: "xi-hơm xi-ga-nê hyu-de-phô-nưl bô-myơn an toe-yo", vi: "Trong giờ thi không được xem điện thoại." },
            ],
            note: "Cặp đối lập cần nhớ: -아/어도 돼요 (được) ↔ -(으)면 안 돼요 (không được).",
          },
        ],
      },
      {
        id: "mong-muon",
        name: "Mong muốn · ý định · đề nghị",
        desc: "Muốn, định, hứa, rủ rê, cùng làm",
        icon: "heart",
        color: "#bb5566",
        points: [
          {
            id: "go-sipda",
            title: "Muốn làm -고 싶어요",
            form: "Gốc động từ + 고 싶어요",
            use: [
              "Mong muốn của người nói: 한국에 가고 싶어요.",
              "Hỏi người nghe: 뭐 먹고 싶어요? (Bạn muốn ăn gì?)",
              "Nói về người thứ ba dùng -고 싶어 해요: 동생은 놀고 싶어 해요.",
            ],
            examples: [
              { kr: "저는 한국에서 공부하고 싶어요.", ro: "chơ-nưn han-gu-gê-xơ kông-bu-ha-gô xi-phơ-yo", vi: "Tôi muốn học ở Hàn Quốc." },
              { kr: "지금 집에 가고 싶어요.", ro: "chi-gưm chi-bê ka-gô xi-phơ-yo", vi: "Bây giờ tôi muốn về nhà." },
            ],
            note: "싶어요 chỉ dùng cho bản thân (hoặc hỏi người đối diện); kể về người khác phải đổi thành 싶어 해요.",
          },
          {
            id: "euryeogo-hada",
            title: "Định làm -(으)려고 해요",
            form: "Gốc + (으)려고 해요 (có patchim + 으려고, không patchim + 려고)",
            use: [
              "Dự định sắp thực hiện: 주말에 여행을 가려고 해요.",
              "Gốc ㄹ: 만들려고 해요.",
            ],
            examples: [
              { kr: "내년에 한국 대학교에 가려고 해요.", ro: "ne-nyơ-nê han-guc đe-hac-kyô-ê ka-ryơ-gô he-yo", vi: "Năm sau tôi định vào đại học ở Hàn Quốc." },
              { kr: "오늘 저녁에 친구를 만나려고 해요.", ro: "ô-nưl chơ-nyơ-gê chin-gu-rưl man-na-ryơ-gô he-yo", vi: "Tối nay tôi định gặp bạn." },
            ],
            note: "-(으)려고 해요 (định làm) khác -(으)려고 (để mà, chỉ mục đích) ở nhóm Nối câu — nhìn động từ phía sau để phân biệt.",
          },
          {
            id: "eulgeyo",
            title: "Hứa / sẽ làm ngay -(으)ㄹ게요",
            form: "Gốc + (으)ㄹ게요",
            use: [
              "Người nói hứa hoặc tự nhận việc, đáp lại yêu cầu: 제가 할게요 (để tôi làm).",
              "Chỉ dùng cho ngôi thứ nhất (tôi/chúng tôi).",
            ],
            examples: [
              { kr: "제가 문을 닫을게요.", ro: "chê-ga mu-nưl đa-dưl-kê-yo", vi: "Để tôi đóng cửa cho." },
              { kr: "내일 전화할게요.", ro: "ne-il chơn-hoa-hal-kê-yo", vi: "Ngày mai tôi sẽ gọi điện (hứa đấy)." },
            ],
            note: "Viết -(으)ㄹ게요 (게), không phải -(으)ㄹ께요 dù đọc là [께요].",
          },
          {
            id: "eulkkayo",
            title: "Rủ rê / hỏi ý -(으)ㄹ까요?",
            form: "Gốc + (으)ㄹ까요?",
            use: [
              "Rủ người nghe cùng làm: 같이 점심을 먹을까요? (Mình ăn trưa cùng nhé?)",
              "Hỏi ý kiến/dự đoán nhẹ: 비가 올까요? (Liệu có mưa không nhỉ?)",
            ],
            examples: [
              { kr: "우리 커피를 마실까요?", ro: "u-ri khơ-phi-rưl ma-xil-ca-yo?", vi: "Mình uống cà phê nhé?" },
              { kr: "몇 시에 만날까요?", ro: "myơt xi-ê man-nal-ca-yo?", vi: "Mấy giờ mình gặp nhau nhỉ?" },
            ],
            note: "Trả lời rủ rê: 좋아요 / 그래요 (ừ, được đấy). Đừng nhầm với -(으)ㄹ 거예요 (kế hoạch chắc chắn).",
          },
          {
            id: "eupsida",
            title: "Cùng làm nào -(으)ㅂ시다",
            form: "Gốc + (으)ㅂ시다 (có patchim + 읍시다, không patchim + ㅂ시다)",
            use: [
              "Đề nghị cùng làm, trang trọng hơn -(으)ㄹ까요?: 갑시다 (đi nào).",
              "Hay gặp trong khẩu hiệu, thông báo, lớp học.",
            ],
            examples: [
              { kr: "자, 수업을 시작합시다.", ro: "cha, xu-ơ-bưl xi-cha-khap-xi-đa", vi: "Nào, chúng ta bắt đầu buổi học." },
              { kr: "같이 운동합시다.", ro: "ka-chi un-đông-hap-xi-đa", vi: "Chúng ta cùng tập thể dục nào." },
            ],
            note: "Không dùng -(으)ㅂ시다 với người lớn tuổi/bề trên; khi đó dùng -(으)시겠어요? hoặc câu mời nhẹ nhàng hơn.",
          },
        ],
      },
      {
        id: "noi-cau",
        name: "Nối câu · nguyên nhân · mục đích",
        desc: "Và/rồi, vì nên, nhưng, trong khi, hoặc, để mà",
        icon: "link",
        color: "#47806f",
        points: [
          {
            id: "go",
            title: "Và / rồi nối câu bằng -고",
            form: "Động từ / Tính từ (bỏ 다) + 고",
            use: [
              "Nối hai hành động/trạng thái: “và”, “rồi”.",
              "Gốc động từ + 고, không phân biệt patchim: 먹다 → 먹고, 가다 → 가고.",
              "Liệt kê: “vừa … vừa …”. Thứ tự: “làm A rồi làm B”.",
              "Thì (quá khứ…) chỉ chia ở động từ cuối câu.",
            ],
            examples: [
              { kr: "밥을 먹고 학교에 가요.", ro: "pa-bưl mơc-cô hac-kyô-ê ka-yo", vi: "Tôi ăn cơm rồi đi học." },
              { kr: "이 식당은 싸고 맛있어요.", ro: "i xíc-tang-ưn xa-gô ma-xít-xơ-yo", vi: "Quán này vừa rẻ vừa ngon." },
              { kr: "어제 운동하고 잤어요.", ro: "ơ-chê un-đông-ha-gô chát-xơ-yo", vi: "Hôm qua tôi tập thể dục rồi ngủ." },
            ],
            note: "Phân biệt: 하고 sau danh từ = “với/và”; 고 sau động từ = “và/rồi”.",
          },
          {
            id: "aseo",
            title: "Vì … nên / rồi mới -아/어서",
            form: "Gốc + 아서 (ㅏ, ㅗ) / 어서 (còn lại); 하다 → 해서",
            use: [
              "Nguyên nhân – kết quả: 배가 아파서 병원에 갔어요.",
              "Trình tự liên quan chặt: 친구를 만나서 영화를 봤어요 (gặp bạn rồi xem phim).",
              "Mệnh lệnh/đề nghị ở vế sau thì không dùng -아/어서 cho nguyên nhân, phải dùng -(으)니까.",
            ],
            examples: [
              { kr: "비가 와서 집에 있었어요.", ro: "pi-ga oa-xơ chi-bê ít-xơt-xơ-yo", vi: "Vì trời mưa nên tôi ở nhà." },
              { kr: "시장에 가서 과일을 샀어요.", ro: "xi-chang-ê ka-xơ goa-i-rưl xát-xơ-yo", vi: "Tôi đi chợ rồi mua trái cây." },
            ],
            note: "-아/어서 không chia quá khứ ở vế trước: 비가 와서 (đúng), 비가 왔어서 (sai trong câu cơ bản).",
          },
          {
            id: "eunikka",
            title: "Vì … nên (lý do chủ quan) -(으)니까",
            form: "Gốc + (으)니까 (có patchim + 으니까, không patchim + 니까)",
            use: [
              "Nêu lý do cho mệnh lệnh/đề nghị/lời hứa ở vế sau: 추우니까 문을 닫으세요.",
              "Lý do người nói tự suy ra: 시간이 없으니까 빨리 갑시다.",
              "Quá khứ chia được ở vế trước: 밥을 먹었으니까 배가 불러요.",
            ],
            examples: [
              { kr: "날씨가 추우니까 옷을 많이 입으세요.", ro: "nal-xi-ga chu-u-ni-ca ô-xưl ma-ni i-bư-xê-yo", vi: "Trời lạnh nên bạn hãy mặc nhiều áo vào." },
              { kr: "내일 시험이니까 오늘 공부해야 해요.", ro: "ne-il xi-hơ-mi-ni-ca ô-nưl kông-bu-he-ya he-yo", vi: "Vì mai thi nên hôm nay phải học." },
            ],
            note: "Vế sau là mệnh lệnh/rủ rê/hứa → bắt buộc -(으)니까, không dùng -아/어서. Đây là câu hỏi ngữ pháp rất thường gặp.",
          },
          {
            id: "jiman",
            title: "Nhưng -지만",
            form: "Gốc + 지만",
            use: [
              "Đối lập hai vế: 이 옷은 예쁘지만 비싸요.",
              "Quá khứ: -았/었지만 — 어제는 바빴지만 오늘은 괜찮아요.",
            ],
            examples: [
              { kr: "한국어는 어렵지만 재미있어요.", ro: "han-gu-gơ-nưn ơ-ryớp-chi-man che-mi-ít-xơ-yo", vi: "Tiếng Hàn khó nhưng thú vị." },
              { kr: "그 식당은 맛있지만 사람이 많아요.", ro: "kư xíc-tang-ưn ma-xít-chi-man xa-ra-mi ma-na-yo", vi: "Quán đó ngon nhưng đông người." },
            ],
            note: "-지만 nối hai mệnh đề; 그렇지만/하지만 đứng đầu câu mới cũng nghĩa “nhưng”.",
          },
          {
            id: "myeonseo",
            title: "Vừa … vừa … -(으)면서",
            form: "Gốc động từ + (으)면서 (cùng một chủ ngữ)",
            use: [
              "Hai hành động cùng lúc: 음악을 들으면서 공부해요.",
              "Hai vế phải cùng chủ ngữ.",
            ],
            examples: [
              { kr: "저는 노래를 들으면서 운동해요.", ro: "chơ-nưn nô-re-rưl đưl-myơn-xơ un-đông-he-yo", vi: "Tôi vừa nghe nhạc vừa tập thể dục." },
              { kr: "친구와 이야기하면서 커피를 마셨어요.", ro: "chin-gu-oa i-ya-gi-ha-myơn-xơ khơ-phi-rưl ma-xiơt-xơ-yo", vi: "Tôi vừa nói chuyện với bạn vừa uống cà phê." },
            ],
            note: "Khác chủ ngữ thì không dùng -(으)면서; khi đó tách câu hoặc dùng -고.",
          },
          {
            id: "geona",
            title: "Hoặc -거나",
            form: "Gốc động/tính từ + 거나",
            use: [
              "Lựa chọn giữa hai hành động/trạng thái: 주말에는 쉬거나 영화를 봐요.",
              "Danh từ lựa chọn dùng (이)나: 커피나 차 (cà phê hoặc trà).",
            ],
            examples: [
              { kr: "아침에 빵을 먹거나 우유를 마셔요.", ro: "a-chi-mê ppang-ưl mơc-gơ-na u-yu-rưl ma-xiơ-yo", vi: "Buổi sáng tôi ăn bánh mì hoặc uống sữa." },
              { kr: "시간이 있으면 책을 읽거나 음악을 들어요.", ro: "xi-ga-ni ít-xư-myơn che-gưl il-gơ-na ư-ma-gưl đư-rơ-yo", vi: "Khi có thời gian tôi đọc sách hoặc nghe nhạc." },
            ],
            note: "-거나 sau động/tính từ, (이)나 sau danh từ — đừng trộn hai dạng.",
          },
          {
            id: "purpose",
            title: "Mục đích -(으)려고 · -(으)러 가다",
            form: "Gốc + (으)려고 (để) · Gốc + (으)러 + 가다/오다 (đi/đến để)",
            use: [
              "-(으)려고 + hành động: 한국어를 배우려고 학원에 다녀요 (để học tiếng Hàn nên đi học viện).",
              "-(으)러 chỉ đi với 가다/오다/다니다: 밥을 먹으러 식당에 가요.",
            ],
            examples: [
              { kr: "건강해지려고 매일 운동해요.", ro: "kơn-gang-he-chi-ryơ-gô me-il un-đông-he-yo", vi: "Để khỏe hơn, ngày nào tôi cũng tập thể dục." },
              { kr: "책을 빌리러 도서관에 가요.", ro: "che-gưl bil-li-rơ tô-xơ-goan-ê ka-yo", vi: "Tôi đến thư viện để mượn sách." },
            ],
            note: "-(으)러 bắt buộc có 가다/오다 phía sau; câu không có động từ di chuyển thì dùng -(으)려고.",
          },
          {
            id: "before-after",
            title: "Trước khi · sau khi -기 전에 / -(으)ㄴ 후에",
            form: "Gốc + 기 전에 (trước khi) · Gốc + (으)ㄴ 후에 (sau khi)",
            use: [
              "Trước khi làm A thì B: 자기 전에 이를 닦아요 (trước khi ngủ đánh răng).",
              "Sau khi làm A thì B: 밥을 먹은 후에 커피를 마셔요.",
              "Danh từ + 전에/후에: 식사 전에, 수업 후에.",
            ],
            examples: [
              { kr: "학교에 가기 전에 아침을 먹어요.", ro: "hac-kyô-ê ka-gi chơ-nê a-chi-mưl mơ-gơ-yo", vi: "Trước khi đi học tôi ăn sáng." },
              { kr: "운동한 후에 물을 많이 마셔요.", ro: "un-đông-han hu-ê mu-rưl ma-ni ma-xiơ-yo", vi: "Sau khi tập thể dục tôi uống nhiều nước." },
            ],
            note: "전에 đi với -기, 후에 đi với -(으)ㄴ — cặp này đề hay đảo ngược để gài bẫy.",
          },
          {
            id: "ado",
            title: "Dù … vẫn -아/어도",
            form: "Gốc + 아도 (ㅏ, ㅗ) / 어도 (còn lại); 하다 → 해도",
            use: [
              "Nhượng bộ: 비가 와도 갈 거예요 (dù mưa tôi vẫn đi).",
              "아무리 … -아/어도: 아무리 바빠도 운동해요 (dù bận đến đâu vẫn tập).",
            ],
            examples: [
              { kr: "피곤해도 숙제를 해야 해요.", ro: "phi-gôn-he-đô xuc-che-rưl he-ya he-yo", vi: "Dù mệt vẫn phải làm bài tập." },
              { kr: "이 옷은 비싸도 사고 싶어요.", ro: "i ô-xưn pi-xa-đô xa-gô xi-phơ-yo", vi: "Cái áo này dù đắt tôi vẫn muốn mua." },
            ],
            note: "Phân biệt -아/어도 (dù) với -아/어도 돼요 (được phép) — nhìn phần sau 돼요.",
          },
        ],
      },
      {
        id: "dieu-kien-so-sanh",
        name: "Điều kiện & so sánh",
        desc: "Nếu … thì, hơn, nhất, giống như",
        icon: "scale",
        color: "#9468ad",
        points: [
          {
            id: "eumyeon",
            title: "Nếu … thì -(으)면",
            form: "Gốc + (으)면 (có patchim + 으면, không patchim/ㄹ + 면)",
            use: [
              "Điều kiện – kết quả: 시간이 있으면 만나요 (nếu có thời gian thì gặp nhau).",
              "Cũng dùng cho điều kiện lặp lại/thói quen: 봄이 되면 꽃이 펴요.",
              "Quá khứ: -았/었으면 (nếu đã …) gặp ở cuối cấp 2.",
            ],
            examples: [
              { kr: "내일 비가 오면 집에 있을 거예요.", ro: "ne-il pi-ga ô-myơn chi-bê ít-xưl kơ-yê-yo", vi: "Ngày mai nếu mưa tôi sẽ ở nhà." },
              { kr: "돈이 많으면 여행을 가고 싶어요.", ro: "tô-ni ma-nư-myơn yơ-heng-ưl ka-gô xi-phơ-yo", vi: "Nếu có nhiều tiền tôi muốn đi du lịch." },
            ],
            note: "Gốc kết thúc bằng ㄹ dùng 면: 만들면 (nếu làm), không phải 만들으면.",
          },
          {
            id: "boda-deo",
            title: "So sánh hơn …보다 더",
            form: "A이/가 B보다 (더) + Tính từ",
            use: [
              "A hơn B về tính chất nào đó: 기차가 버스보다 더 빨라요.",
              "Hỏi so sánh: 어느 것이 더 커요? (Cái nào to hơn?)",
              "Trả lời rút gọn: 이게 더 커요.",
            ],
            examples: [
              { kr: "오늘이 어제보다 더 더워요.", ro: "ô-nư-ri ơ-chê-bô-đa tơ tơ-uơ-yo", vi: "Hôm nay nóng hơn hôm qua." },
              { kr: "사과보다 바나나를 더 좋아해요.", ro: "xa-goa-bô-đa pa-na-na-rưl tơ chô-a-he-yo", vi: "Tôi thích chuối hơn táo." },
            ],
            note: "더 đứng trước tính từ/động từ chính; 보다 đứng sau đối tượng bị so sánh.",
          },
          {
            id: "jeil",
            title: "Nhất 제일 / 가장",
            form: "제일 / 가장 + Tính từ",
            use: [
              "So sánh nhất trong một nhóm: 우리 반에서 제가 제일 커요.",
              "가장 trang trọng hơn 제일, hay gặp trong văn viết/đề Đọc.",
              "Trong nhóm nào: 중에서 — 과일 중에서 사과를 제일 좋아해요.",
            ],
            examples: [
              { kr: "저는 과일 중에서 수박을 제일 좋아해요.", ro: "chơ-nưn goa-il chung-ê-xơ xu-ba-gưl chê-il chô-a-he-yo", vi: "Trong các loại trái cây, tôi thích dưa hấu nhất." },
              { kr: "이 산이 한국에서 가장 높아요.", ro: "i xa-ni han-gu-gê-xơ ka-jang nô-pha-yo", vi: "Ngọn núi này cao nhất Hàn Quốc." },
            ],
            note: "제일/가장 không đi cùng 보다 trong cùng một câu so sánh nhất.",
          },
          {
            id: "gatda-cheoreom",
            title: "Giống như 같아요 · 처럼",
            form: "Danh từ + 같아요 / 처럼",
            use: [
              "같다 = giống, như: 두 사람은 형제 같아요 (hai người trông như anh em).",
              "처럼 = như, tựa như: 가수처럼 노래를 잘해요 (hát hay như ca sĩ).",
              "-(으)ㄴ/는 것 같아요 = có vẻ như (xem nhóm Mẫu hay ra đề).",
            ],
            examples: [
              { kr: "동생은 가수처럼 노래를 잘해요.", ro: "tông-xeng-ưn ka-xu-chơ-rơm nô-re-rưl chal-he-yo", vi: "Em tôi hát hay như ca sĩ." },
              { kr: "오늘은 여름 같아요. 너무 더워요.", ro: "ô-nư-rưn yơ-rưm ka-tha-yo. nơ-mu tơ-uơ-yo", vi: "Hôm nay như mùa hè vậy. Nóng quá." },
            ],
            note: "처럼 đứng trước động/tính từ để bổ nghĩa cách thức; 같아요 đứng cuối câu làm vị ngữ.",
          },
        ],
      },
      {
        id: "dinh-ngu",
        name: "Định ngữ & danh từ hóa",
        desc: "Bổ nghĩa cho danh từ, khi, việc làm gì",
        icon: "pencil",
        color: "#c26a45",
        points: [
          {
            id: "modifier",
            title: "Định ngữ -(으)ㄴ / -는 / -(으)ㄹ + danh từ",
            form: "Động từ: -(으)ㄴ (đã) · -는 (đang/thường) · -(으)ㄹ (sẽ) + Danh từ",
            use: [
              "Bổ nghĩa cho danh từ phía sau: 어제 본 영화 (bộ phim xem hôm qua).",
              "Hiện tại: 지금 읽는 책 (quyển sách đang đọc); tương lai: 내일 만날 사람 (người sẽ gặp mai).",
              "Tính từ dùng -(으)ㄴ: 예쁜 꽃, 큰 집, 맛있는 음식 (맛있다/재미있다 dùng -는).",
            ],
            examples: [
              { kr: "어제 본 영화가 재미있었어요.", ro: "ơ-chê bôn yơng-hoa-ga che-mi-ít-xơt-xơ-yo", vi: "Bộ phim tôi xem hôm qua rất thú vị." },
              { kr: "저는 매운 음식을 좋아해요.", ro: "chơ-nưn me-un ưm-xi-gưl chô-a-he-yo", vi: "Tôi thích món ăn cay." },
            ],
            note: "Dạng sắp xếp câu và điền chỗ trống rất hay kiểm tra -(으)ㄴ/-는/-(으)ㄹ theo mốc thời gian trong câu.",
          },
          {
            id: "gi",
            title: "Danh từ hóa -기",
            form: "Gốc động từ + 기",
            use: [
              "Biến động từ thành danh từ: 수영하기를 좋아해요 (thích bơi).",
              "Cụm cố định: -기 쉽다 (dễ), -기 어렵다 (khó), -기 전에 (trước khi).",
            ],
            examples: [
              { kr: "저는 노래 부르기를 좋아해요.", ro: "chơ-nưn nô-re bu-rư-gi-rưl chô-a-he-yo", vi: "Tôi thích hát." },
              { kr: "한국어 발음은 배우기 어려워요.", ro: "han-gu-gơ ba-rư-mưn be-u-gi ơ-ryơ-uơ-yo", vi: "Phát âm tiếng Hàn khó học." },
            ],
            note: "-기 좋아요 nói về việc làm nói chung; thích một vật cụ thể dùng danh từ + 을/를 좋아해요.",
          },
          {
            id: "neun-geot",
            title: "Việc … -는 것",
            form: "Gốc động từ + 는 것",
            use: [
              "Danh từ hóa trang trọng/văn viết: 한국어를 공부하는 것이 재미있어요.",
              "Văn nói rút gọn 것 → 거: 공부하는 거예요.",
              "-(으)ㄹ 거예요 (tương lai) cũng từ -(으)ㄹ 것 mà ra.",
            ],
            examples: [
              { kr: "음악을 듣는 것을 좋아해요.", ro: "ư-ma-gưl đưt-nưn gơ-xưl chô-a-he-yo", vi: "Tôi thích nghe nhạc." },
              { kr: "일찍 자는 것이 건강에 좋아요.", ro: "il-chíc cha-nưn gơ-xi kơn-gang-ê chô-a-yo", vi: "Ngủ sớm tốt cho sức khỏe." },
            ],
            note: "-는 것 và -기 đều danh từ hóa; -는 것 hay gặp trong đoạn văn Đọc, -기 hay gặp trong cụm -기 전에/-기 쉽다.",
          },
          {
            id: "eul-ttae",
            title: "Khi … -(으)ㄹ 때",
            form: "Gốc + (으)ㄹ 때 · Danh từ + 때",
            use: [
              "Thời điểm xảy ra việc: 어렸을 때 시골에 살았어요 (hồi nhỏ tôi sống ở quê).",
              "Danh từ thời gian: 방학 때, 식사 때, 아침에 일어날 때.",
              "Quá khứ: -았/었을 때 (khi đã …).",
            ],
            examples: [
              { kr: "시간이 있을 때 책을 읽어요.", ro: "xi-ga-ni ít-xưl te che-gưl il-gơ-yo", vi: "Khi có thời gian tôi đọc sách." },
              { kr: "어렸을 때 꿈은 선생님이었어요.", ro: "ơ-ryơt-xưl te kku-mưn xơn-xeng-ni-mi-ơt-xơ-yo", vi: "Hồi nhỏ ước mơ của tôi là làm giáo viên." },
            ],
            note: "때 là danh từ nên phía trước phải là định ngữ -(으)ㄹ/-았을, không gắn thẳng gốc động từ.",
          },
        ],
      },
      {
        id: "cau-hoi",
        name: "Câu hỏi & yêu cầu",
        desc: "Từ để hỏi, nhờ vả, đừng làm",
        icon: "circleHelp",
        color: "#c99322",
        points: [
          {
            id: "question",
            title: "Từ để hỏi (mở rộng)",
            form: "누구 · 무엇 · 어디 · 언제 · 왜 · 어떻게 · 얼마 · 몇 · 어떤 · 무슨",
            use: [
              "누구 (ai), 무엇/뭐 (cái gì), 어디 (ở đâu), 언제 (khi nào) — 4 từ cơ bản.",
              "왜 (tại sao), 어떻게 (thế nào/bằng cách nào), 얼마 (bao nhiêu tiền), 몇 (mấy + đơn vị đếm).",
              "어떤 (loại nào/thế nào) + danh từ; 무슨 (gì) + danh từ: 무슨 음식, 어떤 영화.",
              "Đặt từ để hỏi vào đúng vị trí của thông tin cần hỏi; đuôi câu lên giọng.",
            ],
            examples: [
              { kr: "이 사람은 누구예요?", ro: "i xa-ra-mưn nu-gu-yê-yo", vi: "Người này là ai?" },
              { kr: "왜 한국어를 공부해요?", ro: "oe han-gu-gơ-rưl kông-bu-he-yo", vi: "Tại sao bạn học tiếng Hàn?" },
              { kr: "이 가방은 얼마예요? 몇 개 있어요?", ro: "i ka-pang-ưn ơl-ma-yê-yo? myơt kê ít-xơ-yo", vi: "Cái cặp này bao nhiêu tiền? Có mấy cái?" },
              { kr: "뭐 먹어요?", ro: "muơ mơ-gơ-yo", vi: "Bạn ăn gì?" },
              { kr: "화장실이 어디예요?", ro: "hoa-chang-xi-ri ơ-đi-yê-yo", vi: "Nhà vệ sinh ở đâu?" },
              { kr: "언제 와요?", ro: "ơn-chê oa-yo", vi: "Khi nào bạn đến?" },
            ],
            note: "몇 luôn đi với đơn vị đếm (몇 명, 몇 시, 몇 개); hỏi giá tiền dùng 얼마, không dùng 몇.",
          },
          {
            id: "a-juseyo",
            title: "Nhờ làm giúp -아/어 주세요",
            form: "Gốc + 아/어 주세요",
            use: [
              "Nhờ vả lịch sự: 문을 열어 주세요 (mở cửa giúp tôi).",
              "Làm cho người khác: 친구에게 책을 빌려 줬어요 (cho bạn mượn sách).",
              "Nhận được giúp đỡ: -아/어 주셔서 감사합니다 (cảm ơn vì đã giúp).",
            ],
            examples: [
              { kr: "사진을 찍어 주세요.", ro: "xa-chi-nưl chi-gơ chu-xê-yo", vi: "Chụp ảnh giúp tôi nhé." },
              { kr: "천천히 말해 주세요.", ro: "chơn-chơn-hi mal-he chu-xê-yo", vi: "Hãy nói chậm giúp tôi." },
            ],
            note: "주세요 một mình là “cho tôi xin …”: 물 주세요 (cho tôi nước). Thêm -아/어 phía trước thành nhờ làm hành động.",
          },
          {
            id: "ji-maseyo",
            title: "Đừng làm -지 마세요",
            form: "Gốc động từ + 지 마세요",
            use: [
              "Cấm/nhắc đừng làm, lịch sự: 여기에서 사진을 찍지 마세요.",
              "Thân mật hơn: -지 마 (đừng …) dùng với bạn bè, trẻ em.",
            ],
            examples: [
              { kr: "수업 시간에 이야기하지 마세요.", ro: "xu-ớp xi-ga-nê i-ya-gi-ha-chi ma-xê-yo", vi: "Đừng nói chuyện trong giờ học." },
              { kr: "걱정하지 마세요. 괜찮을 거예요.", ro: "kơc-chơng-ha-chi ma-xê-yo. koen-cha-nưl kơ-yê-yo", vi: "Đừng lo. Sẽ ổn thôi." },
            ],
            note: "-지 마세요 là mệnh lệnh phủ định; -(으)면 안 돼요 là quy định chung — hai dạng hay xuất hiện cùng một đoạn thông báo.",
          },
        ],
      },
      {
        id: "hay-ra-de",
        name: "Mẫu hay ra đề khác",
        desc: "Phải làm, có vẻ, vì, mỗi/chỉ, hoặc/khoảng",
        icon: "sparkles",
        color: "#57804a",
        points: [
          {
            id: "aya-hada",
            title: "Phải làm -아/어야 해요",
            form: "Gốc + 아야 해요 (ㅏ, ㅗ) / 어야 해요 (còn lại); 하다 → 해야 해요",
            use: [
              "Nghĩa vụ/điều cần thiết: 숙제를 해야 해요 (phải làm bài tập).",
              "Trang trọng: -아/어야 합니다; văn nói: -아/어야 돼요 cũng dùng được.",
            ],
            examples: [
              { kr: "내일 시험이니까 공부해야 해요.", ro: "ne-il xi-hơ-mi-ni-ca kông-bu-he-ya he-yo", vi: "Vì mai thi nên tôi phải học." },
              { kr: "약을 먹어야 해요.", ro: "ya-gưl mơ-gơ-ya he-yo", vi: "Bạn phải uống thuốc." },
            ],
            note: "Không cần làm: -지 않아도 돼요 (không làm cũng được) — cặp đối lập hay bị hỏi chung.",
          },
          {
            id: "jiyo-neyo",
            title: "Xác nhận -지요? · cảm thán -네요",
            form: "Gốc + 지요? (… phải không?) · Gốc + 네요 (… thật đấy!)",
            use: [
              "-지요? hỏi xác nhận điều mình nghĩ là đúng: 한국 사람이지요? (Bạn là người Hàn phải không?)",
              "-네요 cảm thán khi vừa nhận ra: 날씨가 춥네요! (Trời lạnh thật đấy!)",
              "Văn nói rút gọn 지요 → 죠: 그렇죠? (Đúng vậy phải không?)",
            ],
            examples: [
              { kr: "오늘 날씨가 좋네요.", ro: "ô-nưl nal-xi-ga chôn-nê-yo", vi: "Hôm nay trời đẹp thật đấy." },
              { kr: "이 음식은 맵지요?", ro: "i ưm-xi-gưn mep-chi-yo?", vi: "Món này cay phải không?" },
            ],
            note: "Phần Nghe dùng hai đuôi này rất nhiều để thể hiện thái độ; nghe đuôi câu là đoán được ý người nói.",
          },
          {
            id: "geot-gatda",
            title: "Có vẻ như -(으)ㄴ/는 것 같아요",
            form: "Tính từ + (으)ㄴ 것 같아요 · Động từ + 는 것 같아요",
            use: [
              "Suy đoán nhẹ nhàng: 비가 오는 것 같아요 (có vẻ trời đang mưa).",
              "Ý kiến mềm: 이 책이 재미있는 것 같아요 (tôi thấy quyển này có vẻ hay).",
              "Quá khứ: -(으)ㄴ 것 같아요 với động từ đã xảy ra: 간 것 같아요 (có vẻ đã đi rồi).",
            ],
            examples: [
              { kr: "밖에 비가 오는 것 같아요.", ro: "pa-kê pi-ga ô-nưn gơt ka-tha-yo", vi: "Ngoài kia có vẻ trời đang mưa." },
              { kr: "그 사람은 선생님인 것 같아요.", ro: "kư xa-ra-mưn xơn-xeng-ni-min gơt ka-tha-yo", vi: "Người đó có vẻ là giáo viên." },
            ],
            note: "Danh từ + 인 것 같아요; tính từ + (으)ㄴ 것 같아요; động từ hiện tại + 는 것 같아요.",
          },
          {
            id: "gi-ttaemune",
            title: "Vì / do -기 때문에",
            form: "Gốc + 기 때문에 · Danh từ + 때문에",
            use: [
              "Nguyên nhân rõ ràng, hay gặp trong văn viết/đề Đọc: 비 때문에 못 갔어요.",
              "Động/tính từ: 바쁘기 때문에 만날 수 없어요.",
              "Vế sau không dùng mệnh lệnh/rủ rê (khi đó dùng -(으)니까).",
            ],
            examples: [
              { kr: "일이 많기 때문에 오늘은 바빠요.", ro: "i-ri man-ki te-mu-nê ô-nư-rưn pa-ppa-yo", vi: "Vì nhiều việc nên hôm nay tôi bận." },
              { kr: "눈 때문에 길이 미끄러워요.", ro: "nun te-mu-nê ki-ri mi-kkư-rơ-uơ-yo", vi: "Vì tuyết nên đường trơn." },
            ],
            note: "때문에 đứng sau danh từ hoặc -기; đừng gắn thẳng vào gốc động từ (바쁘때문에 là sai).",
          },
          {
            id: "mada-bakke",
            title: "Mỗi …마다 · chỉ …밖에 (+ phủ định)",
            form: "Danh từ + 마다 (mỗi) · Danh từ + 밖에 + phủ định (chỉ)",
            use: [
              "마다 = mỗi, mọi: 날마다 운동해요 (ngày nào cũng tập).",
              "밖에 luôn đi với phủ định, nghĩa “chỉ … mà thôi”: 천 원밖에 없어요 (chỉ có một nghìn won).",
            ],
            examples: [
              { kr: "저는 주말마다 영화를 봐요.", ro: "chơ-nưn chu-mal-ma-đa yơng-hoa-rưl poa-yo", vi: "Cuối tuần nào tôi cũng xem phim." },
              { kr: "시간이 십 분밖에 없어요.", ro: "xi-ga-ni xíp bun-pa-kê ợp-xơ-yo", vi: "Chỉ còn mười phút thôi." },
            ],
            note: "밖에 thiếu phủ định phía sau là sai; đây là điểm ngữ pháp đề kiểm tra gần như mỗi kỳ.",
          },
          {
            id: "ina-jjeum",
            title: "Hoặc / khoảng (이)나 · 쯤",
            form: "Danh từ + (이)나 (hoặc/khoảng) · Số + 쯤 (khoảng)",
            use: [
              "Lựa chọn danh từ: 커피나 차를 마셔요 (uống cà phê hoặc trà).",
              "Số lượng/thời gian xấp xỉ: 한 시간쯤 걸려요 (mất khoảng một tiếng), 세 시쯤 만나요.",
              "(이)나 sau số cũng nghĩa khoảng: 열 명이나 왔어요 (đến tận mười người).",
            ],
            examples: [
              { kr: "점심에 김밥이나 떡볶이를 먹을까요?", ro: "chơm-xi-mê kim-ba-bi-na ttơc-ppô-ki-rưl mơ-gưl-ca-yo?", vi: "Trưa nay mình ăn kimbap hoặc tokbokki nhé?" },
              { kr: "집까지 삼십 분쯤 걸려요.", ro: "chip-ca-chi xam-xíp bun-chưm kơl-lyơ-yo", vi: "Về đến nhà mất khoảng ba mươi phút." },
            ],
            note: "Có patchim + 이나, không patchim + 나; 쯤 đứng sau số/thời gian để nói “khoảng chừng”.",
          },
        ],
      },
    ],

    // Các phần sẽ triển khai ở đợt 2 — UI hiển thị “Sắp có”, không phải nút chết.
    comingSoon: [
      {
        id: "tu-vung",
        name: "Từ vựng nền tảng",
        desc: "Từ vựng cốt lõi cấp 1–2 theo chủ đề hay ra đề",
        icon: "bookOpen",
        color: "#47806f",
      },
      {
        id: "mau-cau",
        name: "Mẫu câu giao tiếp",
        desc: "Mẫu câu chào hỏi, mua sắm, hỏi đường, bệnh viện…",
        icon: "message",
        color: "#4587ad",
      },
      {
        id: "chien-luoc",
        name: "Chiến lược từng dạng",
        desc: "Cách làm và bẫy thường gặp của 12 dạng Nghe + Đọc",
        icon: "target",
        color: "#b04e43",
      },
    ],
  };
})();
