// Kiến thức nền tảng TOPIK I — Cấu trúc đề + Ngữ pháp cốt lõi cấp 1–2 (đợt 1),
// Từ vựng nền tảng + Mẫu câu giao tiếp + Chiến lược từng dạng (đợt 2).
// Dữ liệu thuần, không phụ thuộc DOM: hoc-tieng-han.html đọc window.KR_TOPIK_FOUNDATION.
// Các điểm trùng với trang Ngữ pháp cơ bản (src/data/grammar.ts) dùng chung
// ví dụ + phiên âm; phần nền tảng mở rộng thêm cách dùng/lưu ý và từ để hỏi
// (10 từ) nên không chép nguyên văn toàn bộ. Phiên âm ví dụ/mẫu câu là phiên
// âm Việt gần đúng theo phát âm thật (nối âm, căng hoá); phiên âm từ vựng
// lấy từ kho là roman Latin — UI giải thích rõ hai hệ này.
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
          desc: "Nghe hội thoại ngắn và đoạn hội thoại, chọn đáp án đúng. Audio phát theo lượt cố định của đề và không tua lại được, nên phải tập trung ngay từ câu đầu.",
          types: [
            "Chọn câu trả lời phù hợp với câu hỏi (thường câu 1–4) và câu tiếp nối (câu 5–6)",
            "Xác định địa điểm (thường câu 7–10) và chủ đề hội thoại (câu 11–14)",
            "Chọn hình ảnh / biểu đồ phù hợp (thường câu 15–16)",
            "Chọn câu đúng với nội dung hội thoại (thường câu 17–21) và ý chính của người nói (câu 22–24)",
            "Nghe đoạn dài, trả lời cặp câu hỏi về cùng một đoạn (thường câu 25–30)",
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
            "Câu 31–39 (chủ đề + điền chỗ trống) làm nhanh trong khoảng 12 phút: đây là phần gỡ điểm chắc nhất.",
            "Câu 40–48 (đúng/sai nội dung + ý chính) khoảng 15 phút: đọc câu hỏi và đáp án trước, rồi mới quét đoạn văn tìm từ khóa.",
            "Câu 49–70 (đoạn văn dài, gồm sắp xếp câu 57–58) dành khoảng 30 phút; đoạn nào quá khó thì làm các câu dễ trong đoạn trước, câu khó để cuối.",
            "Giữ lại khoảng 3 phút cuối để kiểm tra đã tô đủ đáp án, không để trống câu nào — đoán vẫn có cơ hội đúng. (12 + 15 + 30 + 3 = 60 phút.)",
          ],
        },
      ],
      order: [
        "Làm theo thứ tự đề: Nghe trước (câu 1–30), Đọc sau (câu 31–70). Phần Nghe phát theo lượt cố định nên không đổi thứ tự được.",
        "Trong phần Đọc, đi từ dễ đến khó theo đúng thứ tự câu; gặp câu bí quá khoảng 1,5 phút thì đánh dấu, chọn tạm một đáp án và đi tiếp.",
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
        desc: "Chủ đề, chủ ngữ, tân ngữ, nơi chốn, thời gian, sở hữu, đi kèm (so sánh 보다 ở nhóm Điều kiện & so sánh)",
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
              { kr: "선생님은 한국 사람이에요.", ro: "xơn-xeng-ni-mưn han-guc xa-ra-mi-e-yo", vi: "Thầy/cô giáo là người Hàn Quốc." },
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
              { kr: "비가 와요.", ro: "bi-ga oa-yo", vi: "Trời mưa." },
              { kr: "가방이 여기 있어요.", ro: "ka-bang-i yơ-gi ít-xơ-yo", vi: "Cái cặp ở đây." },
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
              { kr: "저는 밥을 먹어요.", ro: "chơ-nưn ba-bưl mơ-gơ-yo", vi: "Tôi ăn cơm." },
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
              "Không dùng 에 với 오늘, 어제, 내일, 모레, 그제, 지금, 언제 (nói thẳng: 오늘 가요, 언제 와요?).",
            ],
            examples: [
              { kr: "아침 일곱 시에 일어나요.", ro: "a-chim il-gốp xi-ê i-rơ-na-yo", vi: "Tôi dậy lúc bảy giờ sáng." },
              { kr: "내일 학교에 가요.", ro: "ne-il hac-kyô-ê ka-yo", vi: "Ngày mai tôi đi học (đến trường)." },
              { kr: "고양이가 방에 있어요.", ro: "kô-yang-i-ga bang-ê ít-xơ-yo", vi: "Con mèo ở trong phòng." },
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
            note: "있다/없다 + 에 (ở/có ở đâu). 가다/오다: đích đến + 에 (학교에 가요), điểm xuất phát + 에서 (집에서 가요). Hành động diễn ra ở đâu thì nơi đó + 에서: 도서관에서 공부해요.",
          },
          {
            id: "ege",
            title: "Cho / nhận với người: 에게 · 한테 · 께",
            form: "Người + 에게/한테 · kính ngữ: 께",
            use: [
              "“Cho/gửi/nói với ai”: 친구에게 선물을 줘요.",
              "한테 là dạng văn nói của 에게; 께 dùng khi người nhận là người lớn/bề trên.",
              "Nhận từ ai: 에게서 / 한테서 — 친구한테서 편지를 받았어요.",
            ],
            examples: [
              { kr: "친구에게 생일 선물을 줬어요.", ro: "chin-gu-ê-gê xeng-il xơn-mu-rưl chuơt-xơ-yo", vi: "Tôi đã tặng quà sinh nhật cho bạn." },
              { kr: "선생님께 질문을 했어요.", ro: "xơn-xeng-nim-kê chil-mu-nưl hét-xơ-yo", vi: "Tôi đã hỏi thầy/cô giáo." },
            ],
            note: "에게/한테 chỉ dùng cho người (và động vật). Với đồ vật/nơi chốn thì dùng 에.",
          },
          {
            id: "ui",
            title: "Sở hữu 의",
            form: "Danh từ 1 + 의 + Danh từ 2",
            use: [
              "“Của”: 제 책 (sách của tôi), 친구의 가방 (cặp của bạn).",
              "저의 → 제, 나의 → 내, 너의 → 네 là dạng rút gọn hay dùng nhất. Lưu ý 네 (của bạn) đọc là [니] để phân biệt với 내 (của tôi).",
              "Trong văn nói thường lược bỏ 의: 친구 가방.",
            ],
            examples: [
              { kr: "이것은 제 가방이에요.", ro: "i-gơ-xưn chê ka-bang-i-e-yo", vi: "Đây là cặp của tôi." },
              { kr: "한국의 겨울은 추워요.", ro: "han-gu-gê kyơ-u-rưn chu-uơ-yo", vi: "Mùa đông của Hàn Quốc lạnh." },
            ],
            note: "의 khi là tiểu từ sở hữu đọc được cả [의] lẫn [에]; trong văn nói thường đọc [에] (한국의 [한구게]) nên phiên âm ở đây ghi “han-gu-gê”.",
          },
          {
            id: "do-man",
            title: "Cũng 도 · chỉ 만",
            form: "Danh từ + 도 / 만",
            use: [
              "도 = “cũng”: 저도 학생이에요 (Tôi cũng là học sinh).",
              "만 = “chỉ”: 물만 마셔요 (Tôi chỉ uống nước).",
              "도/만 thường thay thế 은/는, 이/가, 을/를 chứ không đứng chồng lên chúng. Ngoại lệ hay gặp: 만은 nhấn mạnh “chỉ riêng … thì” (커피만은 마셔요).",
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
              { kr: "서울부터 부산까지 기차로 세 시간 걸려요.", ro: "xơ-ul-bu-thơ bu-xan-ca-chi ki-cha-rô xê xi-gan kơl-lyơ-yo", vi: "Từ Seoul đến Busan đi tàu mất ba tiếng." },
            ],
            note: "부터 đi cặp với 까지 (đến). Đừng nhầm với đuôi xác nhận -지요 (… phải không? — xem điểm -지요/-네요): 까지 là tiểu từ chỉ điểm kết thúc, không phải đuôi câu.",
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
              { kr: "이쪽으로 오세요.", ro: "i-chôc-gư-rô ô-xê-yo", vi: "Mời bạn qua phía này." },
            ],
            note: "Danh từ kết thúc bằng ㄹ thì dùng 로: 지하철로 (bằng tàu điện ngầm), không phải 지하철으로.",
          },
          {
            id: "and-with",
            title: "Và / Với 와/과 · 하고 · (이)랑",
            form: "N1 + 와/과 · 하고 · (이)랑 + N2",
            use: [
              "Nối hai danh từ (“và”) hoặc chỉ người cùng làm (“với”).",
              "와/과: lịch sự/trang trọng hơn 하고, dùng cả văn nói lịch sự và văn viết. Có patchim + 과, không patchim + 와.",
              "하고: văn nói thông dụng, dùng cho mọi danh từ.",
              "(이)랑: thân mật. Có patchim + 이랑, không patchim + 랑.",
              "“Cùng với”: thêm 같이 → 친구하고 같이 (cùng với bạn).",
            ],
            examples: [
              { kr: "빵과 우유를 샀어요.", ro: "ppang-goa u-yu-rưl xát-xơ-yo", vi: "Tôi đã mua bánh mì và sữa." },
              { kr: "친구하고 같이 영화를 봐요.", ro: "chin-gu-ha-gô ka-chi yơng-hoa-rưl boa-yo", vi: "Tôi xem phim cùng với bạn." },
              { kr: "엄마랑 시장에 가요.", ro: "ơm-ma-rang xi-chang-ê ka-yo", vi: "Tôi đi chợ với mẹ." },
            ],
            note: "하고 sau danh từ = “với/và”; 고 sau động từ = “và/rồi” (xem nhóm Nối câu).",
          },
        ],
      },
      {
        id: "cau-co-ban",
        name: "Câu cơ bản, số đếm & kính ngữ",
        desc: "Là, có/không, này/kia, số đếm–đơn vị, đuôi lịch sự, kính ngữ cơ bản",
        icon: "message",
        color: "#4a7fb5",
        points: [
          {
            id: "ieyo",
            title: "Là 이에요 / 예요 · 입니다",
            form: "Danh từ + 이에요 (có patchim) / 예요 (không patchim) · 입니다 (mọi danh từ)",
            use: [
              "“Là …”: 학생이에요 (là học sinh), 의사예요 (là bác sĩ).",
              "입니다 là dạng trang trọng dùng cho mọi danh từ (có hay không patchim đều 입니다), hay gặp khi giới thiệu, thuyết trình, văn viết.",
              "Phủ định “không phải là”: 아니에요 / 아닙니다 — 학생이 아니에요. Phân biệt 아니요 (không — trả lời câu hỏi có/không) với 아니에요 (không phải là).",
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
              { kr: "고양이가 방에 있어요.", ro: "kô-yang-i-ga bang-ê ít-xơ-yo", vi: "Con mèo ở trong phòng." },
            ],
            note: "Ở mức sơ cấp, phủ định của 있다 học là 없다 (없어요); tránh nói 안 있어요 trong câu cơ bản. Với người lớn: 계세요 (có mặt/ở) — trang trọng 선생님께서 계세요, thông dụng 선생님이 계세요.",
          },
          {
            id: "this-that",
            title: "Này · Đó · Kia 이 / 그 / 저",
            form: "이 / 그 / 저 + Danh từ",
            use: [
              "이: gần người nói — “này”.",
              "그: gần người nghe, hoặc điều đã nhắc tới — “đó”.",
              "저: xa cả hai người — “kia”.",
              "Cụm cố định cần nhớ với 것 (cái): 이것 (cái này), 그것 (cái đó), 저것 (cái kia). Văn nói: 이거 / 그거 / 저거.",
              "Cụm cố định chỉ nơi: 여기 (đây), 거기 (đó), 저기 (kia); 이곳/그곳/저곳 (nơi này/nơi đó/nơi kia). Đây là cụm thuộc lòng, không ghép tự do với mọi danh từ.",
            ],
            examples: [
              { kr: "이것은 책이에요.", ro: "i-gơ-xưn che-ki-e-yo", vi: "Cái này là quyển sách." },
              { kr: "그 사람은 제 친구예요.", ro: "kư xa-ra-mưn chê chin-gu-yê-yo", vi: "Người đó là bạn tôi." },
              { kr: "저기가 학교예요.", ro: "chơ-gi-ga hac-kyô-yê-yo", vi: "Đằng kia là trường học." },
            ],
            note: "이/그/저 không đứng một mình trước động từ; phải có danh từ theo sau (이 책, 그 사람).",
          },
          {
            id: "numbers",
            title: "Số đếm & đơn vị đếm (명 · 개 · 살 · 시 · 분…)",
            form: "Số thuần Hàn + 명/개/병/잔/살/시/번(lần) · Số Hán + 분/원/층/번(số thứ tự)",
            use: [
              "Số thuần Hàn: 하나 둘 셋 넷 다섯 여섯 일곱 여덟 아홉 열, 스물 (20), 서른 (30)… dùng đếm người, đồ vật, tuổi và giờ (시).",
              "Số Hán Hàn: 일 이 삼 사 오 육 칠 팔 구 십, 백 (100), 천 (1.000), 만 (10.000) dùng cho phút (분), tiền (원), tầng (층), số thứ tự (삼 번 = số 3), ngày tháng, số điện thoại. Riêng 번 nghĩa “lần” dùng số thuần Hàn: 한 번, 두 번.",
              "Đơn vị hay gặp: 명 (người), 개 (cái/quả), 병 (chai), 잔 (ly/cốc), 살 (tuổi), 시 (giờ), 분 (phút), 원 (won), 층 (tầng), 번 (lần/số). Hỏi số lượng: 몇 + đơn vị (몇 명, 몇 개, 몇 시).",
              "Trước đơn vị đếm, 하나 → 한, 둘 → 두, 셋 → 세, 넷 → 네, 스물 → 스무: 한 명, 두 개, 세 시, 네 살, 스무 살.",
              "Giờ dùng số thuần Hàn + 시, phút dùng số Hán + 분: 세 시 십 분 (3 giờ 10 phút); 반 = rưỡi: 세 시 반 (3 giờ rưỡi).",
            ],
            examples: [
              { kr: "사과 세 개 주세요.", ro: "xa-goa xê kê chu-xê-yo", vi: "Cho tôi ba quả táo." },
              { kr: "지금 세 시 십 분이에요.", ro: "chi-gưm xê xi xíp bu-ni-e-yo", vi: "Bây giờ là ba giờ mười phút." },
              { kr: "동생은 열 살이에요.", ro: "tông-xeng-ưn yơl xa-ri-e-yo", vi: "Em tôi mười tuổi." },
            ],
            note: "Đừng trộn hai hệ: 세 시 (giờ, thuần Hàn) nhưng 십 분 (phút, Hán Hàn). Bảng số đầy đủ để tra cứu nằm ở chủ đề Bảng số trong app.",
          },
          {
            id: "ayo",
            title: "Đuôi lịch sự thân mật -아/어요",
            form: "Gốc động/tính từ + 아요 (ㅏ, ㅗ) / 어요 (còn lại); 하다 → 해요",
            use: [
              "Đuôi câu lịch sự thông dụng nhất trong giao tiếp hằng ngày và phần Nghe.",
              "Nguyên âm cuối của gốc là ㅏ/ㅗ → 아요: 가다 → 가요, 오다 → 와요.",
              "Nguyên âm khác → 어요: 먹다 → 먹어요, 마시다 → 마셔요.",
              "Bất quy tắc ㄷ: 듣다 → 들어요, 걷다 → 걸어요. Bất quy tắc ㅂ: 춥다 → 추워요, 덥다 → 더워요. Bất quy tắc 르: 모르다 → 몰라요, 빠르다 → 빨라요.",
              "ㅡ 탈락: 쓰다 → 써요, 바쁘다 → 바빠요 (nên mới có 바빠도). Co nguyên âm: 가다 → 가요, 오다 → 와요, 마시다 → 마셔요, 되다 → 돼요.",
            ],
            examples: [
              { kr: "저는 매일 한국어를 공부해요.", ro: "chơ-nưn me-il han-gu-gơ-rưl kông-bu-he-yo", vi: "Tôi học tiếng Hàn mỗi ngày." },
              { kr: "오늘 날씨가 추워요.", ro: "ô-nưl nal-ssi-ga chu-uơ-yo", vi: "Hôm nay trời lạnh." },
            ],
            note: "Cùng một đuôi -아/어요 dùng cho cả câu kể, câu hỏi (lên giọng) và câu đề nghị nhẹ.",
          },
          {
            id: "seumnida",
            title: "Đuôi trang trọng -(스)ㅂ니다 / -(스)ㅂ니까?",
            form: "Gốc động/tính từ + ㅂ니다 (không patchim) / 습니다 (có patchim); hỏi: ㅂ니까?/습니까?",
            use: [
              "Văn phong trang trọng: giới thiệu, thông báo, bản tin, văn viết.",
              "Tính từ cũng chia đuôi này: 바쁩니다 (bận), 좋습니다 (tốt). Câu hỏi trang trọng theo cùng điều kiện patchim: 갑니까? (không patchim) / 먹습니까? (có patchim).",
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
            title: "Kính ngữ · mời/hãy -(으)세요",
            form: "Gốc động từ + (으)세요 (có patchim + 으세요, không patchim + 세요)",
            use: [
              "Yêu cầu/mời lịch sự: 앉으세요 (mời ngồi), 오세요 (mời đến).",
              "Hai chức năng: (1) mời/yêu cầu lịch sự (앉으세요); (2) kính ngữ trần thuật khi chủ ngữ là người lớn (선생님이 오세요 — thầy/cô đang đến). Câu hỏi kính ngữ cũng dùng dạng này: 어디 가세요? (Anh/chị đi đâu ạ?)",
              "Gốc kết thúc bằng ㄹ bỏ ㄹ: 만들다 → 만드세요.",
            ],
            examples: [
              { kr: "여기에 앉으세요.", ro: "yơ-gi-ê an-chư-xê-yo", vi: "Mời bạn ngồi ở đây." },
              { kr: "선생님이 지금 교실에 계세요.", ro: "xơn-xeng-ni-mi chi-gưm kyô-xi-rê kyê-xê-yo", vi: "Thầy/cô giáo đang ở trong lớp (kính ngữ trần thuật, không phải câu mời)." },
              { kr: "어디 가세요?", ro: "ơ-đi ka-xê-yo?", vi: "Anh/chị đi đâu ạ?" },
            ],
            note: "Đừng dùng -(으)세요 cho chính mình: nói về bản thân dùng -아/어요 (저는 가요).",
          },
          {
            id: "honorific",
            title: "Kính ngữ chủ ngữ -(으)시- · 께서",
            form: "Người lớn + 께서 · gốc động từ + (으)시- (có patchim + 으시-, không patchim + 시-)",
            use: [
              "Khi chủ ngữ là người lớn/bề trên: 께서 thay 이/가, thêm -(으)시- vào động từ.",
              "Từ kính ngữ riêng: 먹다 → 드시다, 자다 → 주무시다, 있다 → 계시다, 말하다 → 말씀하시다. Khiêm nhường (hạ mình): 주다 → 드리다 (dâng/đưa cho người lớn), 만나다 → 뵙다 (gặp người lớn) — nên mới có 처음 뵙겠습니다, 잘 부탁드립니다.",
              "Người nhận kính ngữ dùng 께 thay 에게 (xem nhóm Tiểu từ).",
            ],
            examples: [
              { kr: "할머니께서 주무세요.", ro: "hal-mơ-ni-kê-xơ chu-mu-xê-yo", vi: "Bà đang ngủ." },
              { kr: "아버지께서 신문을 읽으세요.", ro: "a-bơ-chi-kê-xơ xin-mu-nưl il-gư-xê-yo", vi: "Bố đang đọc báo." },
            ],
            note: "Kính ngữ chỉ nâng người khác, không nâng chính mình — đây là lỗi hay gặp trong bài luyện chọn ngữ pháp đúng. Gốc có patchim thêm 으시-: 읽다 → 읽으세요.",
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
              { kr: "한국의 여름은 덥고 비가 많이 와요.", ro: "han-gu-gê yơ-rư-mưn tớp-kkô bi-ga ma-ni oa-yo", vi: "Mùa hè Hàn Quốc nóng và mưa nhiều." },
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
              "이다: có patchim + 이었어요 (학생이었어요), không patchim + 였어요 (의사였어요). 있다 → 있었어요, 없다 → 없었어요.",
              "Bất quy tắc giữ nguyên như -아/어요: 듣다 → 들었어요, 춥다 → 추웠어요, 모르다 → 몰랐어요, 쓰다 → 썼어요.",
            ],
            examples: [
              { kr: "어제 친구하고 영화를 봤어요.", ro: "ơ-chê chin-gu-ha-gô yơng-hoa-rưl boát-xơ-yo", vi: "Hôm qua tôi đã xem phim với bạn." },
              { kr: "작년에 한국에 갔어요.", ro: "chang-nyơ-nê han-gu-gê kát-xơ-yo", vi: "Năm ngoái tôi đã đi Hàn Quốc." },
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
              { kr: "주말에 집에서 쉴 거예요.", ro: "chu-ma-rê chi-bê-xơ xuyl kkơ-yê-yo", vi: "Cuối tuần tôi sẽ nghỉ ở nhà." },
              { kr: "내일 날씨가 좋을 거예요.", ro: "ne-il nal-ssi-ga chô-ưl kkơ-yê-yo", vi: "Ngày mai trời sẽ đẹp." },
            ],
            note: "Đọc là [꺼예요] nên phiên âm ghi “kkơ-yê-yo”. Đừng nhầm với -(으)ㄹ까요? (hỏi ý kiến) và -(으)ㄹ게요 (hứa hẹn) ở nhóm Mong muốn.",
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
            title: "Đang làm -고 있어요 · trạng thái -아/어 있어요",
            form: "Gốc động từ + 고 있어요 (đang làm) · Gốc + 아/어 있어요 (trạng thái kết quả)",
            use: [
              "Hành động đang diễn ra: 지금 밥을 먹고 있어요.",
              "Trạng thái kết quả còn giữ dùng -아/어 있어요: 의자에 앉아 있어요 (đang ngồi trên ghế), 옷을 입고 있어요 (đang mặc áo — kết quả của việc mặc).",
            ],
            examples: [
              { kr: "지금 한국어를 공부하고 있어요.", ro: "chi-gưm han-gu-gơ-rưl kông-bu-ha-gô ít-xơ-yo", vi: "Bây giờ tôi đang học tiếng Hàn." },
              { kr: "동생이 방에서 자고 있어요.", ro: "tông-xeng-i bang-ê-xơ cha-gô ít-xơ-yo", vi: "Em tôi đang ngủ trong phòng." },
              { kr: "의자에 앉아 있어요.", ro: "ưi-cha-ê an-cha ít-xơ-yo", vi: "Tôi đang ngồi trên ghế." },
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
              { kr: "김치를 먹어 봤어요? — 네, 먹어 본 적이 있어요.", ro: "kim-chi-rưl mơ-gơ boát-xơ-yo? — nê, mơ-gơ bôn chơ-gi ít-xơ-yo", vi: "Bạn đã ăn thử kim chi chưa? — Rồi, tôi đã từng ăn." },
              { kr: "이 신발을 신어 보세요.", ro: "i xin-ba-rưl xi-nơ bô-xê-yo", vi: "Bạn đi thử đôi giày này đi." },
            ],
            note: "보다 ở đây không còn nghĩa “xem/nhìn” mà là “thử”; nghĩa này hay gặp trong hội thoại mua sắm của bài luyện.",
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
              { kr: "봄이 되면 날씨가 따뜻해져요.", ro: "bô-mi toe-myơn nal-ssi-ga tta-ttưt-he-chơ-yo", vi: "Đến mùa xuân trời trở nên ấm áp." },
              { kr: "한국어 실력이 좋아졌어요.", ro: "han-gu-gơ xil-lyơ-gi chô-a-chơt-xơ-yo", vi: "Trình độ tiếng Hàn của tôi đã tốt lên." },
            ],
            note: "Tính từ + -아/어지다 = trở nên (추워지다). Động từ + -아/어지다 thường là bị động/kết quả: 만들어지다 (được tạo ra). -게 되다 (trở thành/đi đến chỗ) dùng được cả với tính từ lẫn động từ: 건강하게 되다, 일하게 되다.",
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
              "Danh từ + 하다 tách ra được: 공부 안 해요, 운동 안 해요. Nhưng 하다 là một phần của động/tính từ nguyên khối thì không tách: 안 좋아해요 (không thích), 안 피곤해요 (không mệt) — không nói 좋아 안 해요.",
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
            note: "Ở mức sơ cấp, 있다 phủ định bằng 없어요; dạng 있지 않아요 chỉ nên nhận diện khi gặp trong văn viết, chưa cần dùng.",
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
              { kr: "일이 많아서 오늘은 못 만나요.", ro: "i-ri ma-na-xơ ô-nư-rưn môn man-na-yo", vi: "Vì nhiều việc nên hôm nay tôi không gặp được." },
              { kr: "저는 수영을 못 해요.", ro: "chơ-nưn xu-yơng-ưl mô-the-yo", vi: "Tôi không biết bơi (không bơi được)." },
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
              { kr: "저는 한국어를 조금 할 수 있어요.", ro: "chơ-nưn han-gu-gơ-rưl chô-gưm hal ssu ít-xơ-yo", vi: "Tôi có thể nói một chút tiếng Hàn." },
              { kr: "지금은 바빠서 갈 수 없어요.", ro: "chi-gư-mưn ba-ppa-xơ kal ssu ợp-xơ-yo", vi: "Bây giờ tôi bận nên không đi được." },
            ],
            note: "수 viết tách ra: 할 수 있어요, đừng viết liền 할수있어요. Cấm đoán dùng -(으)면 안 돼요; 찍을 수 없어요 trên biển báo được hiểu là không được chụp vì ngữ cảnh cấm. Biết làm gì: -(으)ㄹ 줄 알다/모르다 (수영할 줄 알아요 — biết bơi).",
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
            form: "Gốc + (으)면 안 돼요 (có patchim + 으면, không patchim/ㄹ + 면: 먹으면 · 가면 · 만들면)",
            use: [
              "Cấm/không được phép: 여기에서 담배를 피우면 안 돼요.",
              "Dùng để nói quy định/cấm đoán ở nơi công cộng, thư viện, bệnh viện: điều này không được phép làm.",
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
              { kr: "내년에 한국에 있는 대학교에 가려고 해요.", ro: "ne-nyơ-nê han-gu-gê ít-nưn đe-hac-kyô-ê ka-ryơ-gô he-yo", vi: "Năm sau tôi định đi học đại học ở Hàn Quốc." },
              { kr: "오늘 저녁에 친구를 만나려고 해요.", ro: "ô-nưl chơ-nyơ-gê chin-gu-rưl man-na-ryơ-gô he-yo", vi: "Tối nay tôi định gặp bạn." },
            ],
            note: "-(으)려고 해요 (định làm) khác -(으)려고 (để mà, chỉ mục đích) ở nhóm Nối câu — nhìn động từ phía sau để phân biệt.",
          },
          {
            id: "eulgeyo",
            title: "Hứa / sẽ làm ngay -(으)ㄹ게요",
            form: "Gốc + (으)ㄹ게요 (có patchim + 을게요: 닫을게요 · không patchim + ㄹ게요: 전화할게요)",
            use: [
              "Người nói hứa hoặc tự nhận việc, đáp lại yêu cầu: 제가 할게요 (để tôi làm).",
              "Chỉ dùng cho ngôi thứ nhất (tôi/chúng tôi).",
            ],
            examples: [
              { kr: "제가 문을 닫을게요.", ro: "chê-ga mu-nưl đa-dưl-kkê-yo", vi: "Để tôi đóng cửa cho." },
              { kr: "내일 전화할게요.", ro: "ne-il chơn-hoa-hal-kkê-yo", vi: "Ngày mai tôi sẽ gọi điện (hứa đấy)." },
            ],
            note: "Viết -(으)ㄹ게요 (게), không phải -(으)ㄹ께요 dù đọc là [께요].",
          },
          {
            id: "eulkkayo",
            title: "Rủ rê / hỏi ý -(으)ㄹ까요?",
            form: "Gốc + (으)ㄹ까요? (có patchim + 을까요: 먹을까요 · không patchim + ㄹ까요: 마실까요)",
            use: [
              "Rủ người nghe cùng làm: 같이 점심을 먹을까요? (Mình ăn trưa cùng nhé?)",
              "Hỏi ý kiến/dự đoán nhẹ: 비가 올까요? (Liệu có mưa không nhỉ?)",
            ],
            examples: [
              { kr: "우리 커피를 마실까요?", ro: "u-ri khơ-phi-rưl ma-xil-kka-yo?", vi: "Mình uống cà phê nhé?" },
              { kr: "몇 시에 만날까요?", ro: "myơt xi-ê man-nal-kka-yo?", vi: "Mấy giờ mình gặp nhau nhỉ?" },
            ],
            note: "Trả lời rủ rê: 좋아요 / 그래요 (ừ, được đấy). Đừng nhầm với -(으)ㄹ 거예요 (kế hoạch chắc chắn).",
          },
          {
            id: "eupsida",
            title: "Cùng làm nào -(으)ㅂ시다",
            form: "Gốc + (으)ㅂ시다 (có patchim + 읍시다, không patchim + ㅂ시다)",
            use: [
              "Đề nghị cùng làm, trang trọng hơn -(으)ㄹ까요?: 갑시다 (đi nào). Gốc kết thúc bằng ㄹ bỏ ㄹ: 만들다 → 만듭시다.",
              "Hay gặp trong khẩu hiệu, thông báo, lớp học.",
            ],
            examples: [
              { kr: "자, 수업을 시작합시다.", ro: "cha, xu-ơ-bưl xi-cha-khap-ssi-đa", vi: "Nào, chúng ta bắt đầu buổi học." },
              { kr: "같이 운동합시다.", ro: "ka-chi un-đông-hap-ssi-đa", vi: "Chúng ta cùng tập thể dục nào." },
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
            form: "Gốc động từ/tính từ + 고",
            use: [
              "Nối hai hành động/trạng thái: “và”, “rồi”.",
              "Gốc động từ + 고, không phân biệt patchim: 먹다 → 먹고, 가다 → 가고.",
              "Liệt kê: “vừa … vừa …”. Thứ tự: “làm A rồi làm B”.",
              "Thì (quá khứ…) chỉ chia ở động từ cuối câu.",
            ],
            examples: [
              { kr: "밥을 먹고 학교에 가요.", ro: "ba-bưl mơc-cô hac-kyô-ê ka-yo", vi: "Tôi ăn cơm rồi đi học." },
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
              { kr: "비가 와서 집에 있었어요.", ro: "bi-ga oa-xơ chi-bê ít-xơt-xơ-yo", vi: "Vì trời mưa nên tôi ở nhà." },
              { kr: "시장에 가서 과일을 샀어요.", ro: "xi-chang-ê ka-xơ goa-i-rưl xát-xơ-yo", vi: "Tôi đi chợ rồi mua trái cây." },
            ],
            note: "-아/어서 không chia quá khứ ở vế trước: 비가 와서 (đúng), 비가 왔어서 (sai trong câu cơ bản).",
          },
          {
            id: "eunikka",
            title: "Vì … nên (lý do chủ quan) -(으)니까",
            form: "Gốc + (으)니까 (có patchim + 으니까, không patchim + 니까) · Danh từ + (이)니까",
            use: [
              "Nêu lý do cho mệnh lệnh/đề nghị/lời hứa ở vế sau: 추우니까 문을 닫으세요.",
              "Lý do người nói tự suy ra: 시간이 없으니까 빨리 갑시다.",
              "Quá khứ chia được ở vế trước: 밥을 먹었으니까 배가 불러요. Gốc kết thúc bằng ㄹ bỏ ㄹ: 알다 → 아니까, 만들다 → 만드니까, 살다 → 사니까. Danh từ: có patchim + 이니까 (시험이니까), không patchim + 니까 (친구니까).",
            ],
            examples: [
              { kr: "날씨가 추우니까 옷을 많이 입으세요.", ro: "nal-ssi-ga chu-u-ni-ca ô-xưl ma-ni i-bư-xê-yo", vi: "Trời lạnh nên bạn hãy mặc nhiều áo vào." },
              { kr: "내일 시험이니까 오늘 공부해야 해요.", ro: "ne-il xi-hơ-mi-ni-ca ô-nưl kông-bu-he-ya he-yo", vi: "Vì mai thi nên hôm nay phải học." },
            ],
            note: "Vế sau là mệnh lệnh/rủ rê/hứa → dùng -(으)니까, không dùng -아/어서 cho nguyên nhân. Đây là điểm hay gặp trong bài luyện ngữ pháp.",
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
            form: "Gốc động/tính từ + (으)면서 (có patchim + 으면서: 들으면서 · không patchim/ㄹ + 면서: 만들면서; cùng một chủ ngữ)",
            use: [
              "Hai hành động cùng lúc: 음악을 들으면서 공부해요. Tính từ cũng dùng được: 예쁘면서 착해요 (vừa xinh vừa hiền).",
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
            form: "Gốc + (으)려고 (để) · Gốc + (으)러 + 가다/오다/다니다 (đi/đến để); có patchim + 으려고/으러, không patchim/ㄹ + 려고/러",
            use: [
              "-(으)려고 + hành động: 한국어를 배우려고 학원에 다녀요 (để học tiếng Hàn nên đi học viện).",
              "-(으)러 chỉ đi với 가다/오다/다니다: 밥을 먹으러 식당에 가요.",
            ],
            examples: [
              { kr: "건강해지려고 매일 운동해요.", ro: "kơn-gang-he-chi-ryơ-gô me-il un-đông-he-yo", vi: "Để khỏe hơn, ngày nào tôi cũng tập thể dục." },
              { kr: "책을 빌리러 도서관에 가요.", ro: "che-gưl bil-li-rơ tô-xơ-goan-ê ka-yo", vi: "Tôi đến thư viện để mượn sách." },
            ],
            note: "-(으)러 phải có 가다/오다/다니다 phía sau; câu không có động từ di chuyển thì dùng -(으)려고.",
          },
          {
            id: "before-after",
            title: "Trước khi · sau khi -기 전에 / -(으)ㄴ 후에",
            form: "Gốc + 기 전에 (trước khi) · Gốc + (으)ㄴ 후에 (sau khi: có patchim + 은 후에 먹은 후에 · không patchim + ㄴ 후에 운동한 후에 · gốc ㄹ: 만든 후에)",
            use: [
              "Trước khi làm A thì B: 자기 전에 이를 닦아요 (trước khi ngủ đánh răng).",
              "Sau khi làm A thì B: 밥을 먹은 후에 커피를 마셔요.",
              "Danh từ + 전에/후에: 식사 전에, 수업 후에.",
            ],
            examples: [
              { kr: "학교에 가기 전에 아침을 먹어요.", ro: "hac-kyô-ê ka-gi chơ-nê a-chi-mưl mơ-gơ-yo", vi: "Trước khi đi học tôi ăn sáng." },
              { kr: "운동한 후에 물을 많이 마셔요.", ro: "un-đông-han hu-ê mu-rưl ma-ni ma-xiơ-yo", vi: "Sau khi tập thể dục tôi uống nhiều nước." },
            ],
            note: "전에 đi với -기, 후에 đi với -(으)ㄴ — cặp này hay bị đảo ngược trong bài luyện. Trong lúc làm gì: -는 동안 (수업하는 동안 — trong lúc học).",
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
              { kr: "이 옷은 비싸도 사고 싶어요.", ro: "i ô-xưn bi-xa-đô xa-gô xi-phơ-yo", vi: "Cái áo này dù đắt tôi vẫn muốn mua." },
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
              "Danh từ + (이)면: 학생이면 (nếu là học sinh), 친구면 (nếu là bạn). Quá khứ -았/었으면 là giả định trái với thực tế, thường kèm tiếc nuối: 일찍 왔으면 좋았을 거예요 (giá mà đến sớm thì tốt).",
            ],
            examples: [
              { kr: "내일 비가 오면 집에 있을 거예요.", ro: "ne-il bi-ga ô-myơn chi-bê ít-xưl kkơ-yê-yo", vi: "Ngày mai nếu mưa tôi sẽ ở nhà." },
              { kr: "돈이 많으면 여행을 가고 싶어요.", ro: "tô-ni ma-nư-myơn yơ-heng-ưl ka-gô xi-phơ-yo", vi: "Nếu có nhiều tiền tôi muốn đi du lịch." },
            ],
            note: "Gốc kết thúc bằng ㄹ dùng 면: 만들면 (nếu làm), không phải 만들으면.",
          },
          {
            id: "boda-deo",
            title: "So sánh hơn 보다 (더)",
            form: "A이/가 B보다 (더) + Tính từ",
            use: [
              "A hơn B về tính chất nào đó: 기차가 버스보다 더 빨라요.",
              "Hỏi so sánh: 어느 것이 더 커요? (Cái nào to hơn?)",
              "Trả lời rút gọn: 이게 더 커요. 더 có thể lược bỏ mà nghĩa không đổi: 오늘이 어제보다 추워요.",
            ],
            examples: [
              { kr: "오늘이 어제보다 더 더워요.", ro: "ô-nư-ri ơ-chê-bô-đa tơ tơ-uơ-yo", vi: "Hôm nay nóng hơn hôm qua." },
              { kr: "사과보다 바나나를 더 좋아해요.", ro: "xa-goa-bô-đa pa-na-na-rưl tơ chô-a-he-yo", vi: "Tôi thích chuối hơn táo." },
              { kr: "형이 저보다 키가 커요.", ro: "hyơng-i chơ-bô-đa khi-ga khơ-yo", vi: "Anh tôi cao hơn tôi (형 chỉ dùng khi người nói là nam; nữ nói 오빠)." },
            ],
            note: "보다 đứng sau đối tượng bị so sánh (cái “thua” hơn); 더 đứng trước tính từ/động từ chính ở cuối câu mới là kết luận.",
          },
          {
            id: "jeil",
            title: "Nhất 제일 / 가장",
            form: "제일 / 가장 + Tính từ/Động từ",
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
              "Điều kiện patchim: quá khứ có patchim + 은 (먹은), không patchim + ㄴ (본); tương lai có patchim + 을 (먹을), không patchim + ㄹ (볼). Gốc ㄹ bỏ ㄹ: 만들다 → 만든/만들. Bất quy tắc: 듣다 → 들은, 춥다 → 추운, 맵다 → 매운 (như ví dụ dưới).",
              "Tính từ dùng -(으)ㄴ: 예쁜 꽃, 큰 집. Riêng 있다/없다 và 맛있다/재미있다 dùng -는: 있는 사람, 없는 시간, 맛있는 음식.",
            ],
            examples: [
              { kr: "어제 본 영화가 재미있었어요.", ro: "ơ-chê bôn yơng-hoa-ga che-mi-ít-xơt-xơ-yo", vi: "Bộ phim tôi xem hôm qua rất thú vị." },
              { kr: "저는 매운 음식을 좋아해요.", ro: "chơ-nưn me-un ưm-xi-gưl chô-a-he-yo", vi: "Tôi thích món ăn cay." },
            ],
            note: "Trong bài luyện sắp xếp câu và điền chỗ trống, hãy chọn -(으)ㄴ/-는/-(으)ㄹ theo mốc thời gian trong câu.",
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
            note: "Phân biệt: -기(를) 좋아해요 = thích làm việc đó (노래 부르기를 좋아해요 — thích hát). -기가 좋아요 = việc đó thì tốt/dễ chịu (운동하기가 좋아요). Thích một vật cụ thể: danh từ + 을/를 좋아해요.",
          },
          {
            id: "neun-geot",
            title: "Việc … -는 것",
            form: "Động từ + 는 것 · Tính từ + (으)ㄴ 것 · Danh từ + 인 것",
            use: [
              "Danh từ hóa trang trọng/văn viết: 한국어를 공부하는 것이 재미있어요.",
              "Văn nói rút gọn 것 → 거: 공부하는 거예요.",
              "Tính từ: 예쁜 것 (cái đẹp); danh từ: 학생인 것 (việc là học sinh). -(으)ㄹ 거예요 (tương lai) cũng từ -(으)ㄹ 것 mà ra.",
            ],
            examples: [
              { kr: "음악을 듣는 것을 좋아해요.", ro: "ư-ma-gưl đưn-nưn kơ-xưl chô-a-he-yo", vi: "Tôi thích nghe nhạc." },
              { kr: "일찍 자는 것이 건강에 좋아요.", ro: "il-chíc cha-nưn kơ-xi kơn-gang-ê chô-a-yo", vi: "Ngủ sớm tốt cho sức khỏe." },
            ],
            note: "-는 것 và -기 đều danh từ hóa; -는 것 hay gặp trong đoạn văn Đọc, -기 hay gặp trong cụm -기 전에/-기 쉽다.",
          },
          {
            id: "eul-ttae",
            title: "Khi … -(으)ㄹ 때",
            form: "Gốc + (으)ㄹ 때 (có patchim + 을 때, không patchim/ㄹ + ㄹ 때) · Danh từ + 때",
            use: [
              "Thời điểm xảy ra việc: 어렸을 때 시골에 살았어요 (hồi nhỏ tôi sống ở quê).",
              "Danh từ thời gian: 방학 때, 식사 때, 아침에 일어날 때.",
              "Việc đã qua/hồi đó dùng -았/었을 때: 어렸을 때 (hồi nhỏ). Việc thường/sắp xảy ra dùng -(으)ㄹ 때: 일어날 때 (khi thức dậy).",
            ],
            examples: [
              { kr: "시간이 있을 때 책을 읽어요.", ro: "xi-ga-ni ít-xưl tte che-gưl il-gơ-yo", vi: "Khi có thời gian tôi đọc sách." },
              { kr: "어렸을 때 꿈은 선생님이었어요.", ro: "ơ-ryơt-xưl tte kku-mưn xơn-xeng-ni-mi-ơt-xơ-yo", vi: "Hồi nhỏ ước mơ của tôi là làm giáo viên." },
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
            form: "Gốc + 아/어 주세요 (ㅏ/ㅗ + 아 주세요, còn lại + 어 주세요; 하다 → 해 주세요)",
            use: [
              "Nhờ vả lịch sự: 문을 열어 주세요 (mở cửa giúp tôi).",
              "Làm cho người khác: 친구에게 책을 빌려 줬어요 (cho bạn mượn sách).",
              "Nhận được giúp đỡ: -아/어 주셔서 감사합니다 (cảm ơn vì đã giúp).",
            ],
            examples: [
              { kr: "사진을 찍어 주세요.", ro: "xa-chi-nưl chi-gơ chu-xê-yo", vi: "Chụp ảnh giúp tôi nhé." },
              { kr: "천천히 말해 주세요.", ro: "chơn-chơn-hi mal-he chu-xê-yo", vi: "Hãy nói chậm giúp tôi." },
            ],
            note: "Bất quy tắc như -아/어요: 찍다 → 찍어 주세요, 말하다 → 말해 주세요. 주세요 một mình là “cho tôi xin …”: 물 주세요. Trạng từ -게 (một cách …): 맵지 않게 해 주세요 (làm không cay).",
          },
          {
            id: "ji-maseyo",
            title: "Đừng làm -지 마세요",
            form: "Gốc động từ + 지 마세요",
            use: [
              "Cấm/nhắc đừng làm, lịch sự: 여기에서 사진을 찍지 마세요.",
              "Thân mật hơn: -지 마 (đừng …) dùng với bạn bè, trẻ em. Chỉ dùng với động từ, không dùng với tính từ (không nói 예쁘지 마세요).",
            ],
            examples: [
              { kr: "수업 시간에 이야기하지 마세요.", ro: "xu-ớp xi-ga-nê i-ya-gi-ha-chi ma-xê-yo", vi: "Đừng nói chuyện trong giờ học." },
              { kr: "걱정하지 마세요. 괜찮을 거예요.", ro: "kơc-chơng-ha-chi ma-xê-yo. koen-cha-nưl kkơ-yê-yo", vi: "Đừng lo. Sẽ ổn thôi." },
            ],
            note: "-지 마세요 là mệnh lệnh phủ định; -(으)면 안 돼요 là quy định chung — hai dạng hay xuất hiện cùng một đoạn thông báo.",
          },
        ],
      },
      {
        id: "hay-ra-de",
        name: "Nghĩa vụ, suy đoán & mẫu khác",
        desc: "Phải làm, xác nhận/cảm thán, có vẻ, vì, mỗi/chỉ, hoặc/khoảng",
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
              { kr: "약을 먹어야 해요.", ro: "ya-gưl mơ-gơ-ya he-yo", vi: "Phải uống thuốc." },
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
              "Quá khứ: -았/었지요, -았/었네요 (맛있었네요 — đã ngon thật đấy). Văn nói rút gọn 지요 → 죠: 그렇죠?",
            ],
            examples: [
              { kr: "오늘 날씨가 좋네요.", ro: "ô-nưl nal-ssi-ga chôn-nê-yo", vi: "Hôm nay trời đẹp thật đấy." },
              { kr: "이 음식은 맵지요?", ro: "i ưm-xi-gưn mep-jji-yo?", vi: "Món này cay phải không?" },
            ],
            note: "Phần Nghe dùng hai đuôi này rất nhiều để thể hiện thái độ; nghe đuôi câu là đoán được ý người nói.",
          },
          {
            id: "geot-gatda",
            title: "Có vẻ như -(으)ㄴ/는/-(으)ㄹ 것 같아요",
            form: "Tính từ + (으)ㄴ 것 같아요 · Động từ + 는 것 같아요 · Tương lai + (으)ㄹ 것 같아요",
            use: [
              "Suy đoán nhẹ nhàng: 비가 오는 것 같아요 (có vẻ trời đang mưa).",
              "Ý kiến mềm: 이 책이 재미있는 것 같아요 (tôi thấy quyển này có vẻ hay).",
              "Quá khứ: -(으)ㄴ 것 같아요 với động từ đã xảy ra: 간 것 같아요 (có vẻ đã đi rồi). Tương lai/dự đoán: -(으)ㄹ 것 같아요 (có patchim + 을 것 같아요, không patchim + ㄹ 것 같아요): 비가 올 것 같아요 (có vẻ trời sắp mưa).",
            ],
            examples: [
              { kr: "밖에 비가 오는 것 같아요.", ro: "pa-kê bi-ga ô-nưn kkơt ka-tha-yo", vi: "Ngoài kia có vẻ trời đang mưa." },
              { kr: "그 사람은 선생님인 것 같아요.", ro: "kư xa-ra-mưn xơn-xeng-ni-min kkơt ka-tha-yo", vi: "Người đó có vẻ là giáo viên." },
            ],
            note: "Danh từ + 인 것 같아요; tính từ + (으)ㄴ 것 같아요; động từ hiện tại + 는 것 같아요.",
          },
          {
            id: "gi-ttaemune",
            title: "Vì / do -기 때문에",
            form: "Gốc + 기 때문에 · Danh từ + 때문에",
            use: [
              "Nguyên nhân rõ ràng, hay gặp trong văn viết/đề Đọc: 비 때문에 못 갔어요.",
              "Động/tính từ: 바쁘기 때문에 만날 수 없어요. Quá khứ: -았/었기 때문에 (비가 왔기 때문에 — vì trời đã mưa).",
              "Vế sau không dùng mệnh lệnh/rủ rê (khi đó dùng -(으)니까).",
            ],
            examples: [
              { kr: "일이 많기 때문에 오늘은 바빠요.", ro: "i-ri man-ki tte-mu-nê ô-nư-rưn ba-ppa-yo", vi: "Vì nhiều việc nên hôm nay tôi bận." },
              { kr: "눈 때문에 길이 미끄러워요.", ro: "nun tte-mu-nê ki-ri mi-kkư-rơ-uơ-yo", vi: "Vì tuyết nên đường trơn." },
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
              { kr: "저는 주말마다 영화를 봐요.", ro: "chơ-nưn chu-mal-ma-đa yơng-hoa-rưl boa-yo", vi: "Cuối tuần nào tôi cũng xem phim." },
              { kr: "시간이 십 분밖에 없어요.", ro: "xi-ga-ni xíp ppun-pa-kê ợp-xơ-yo", vi: "Chỉ còn mười phút thôi." },
            ],
            note: "밖에 thiếu phủ định phía sau là sai; đây là điểm hay gặp trong bài luyện ngữ pháp.",
          },
          {
            id: "ina-jjeum",
            title: "Hoặc · khoảng · đến tận (이)나 · 쯤",
            form: "Danh từ + (이)나 (hoặc/khoảng) · Số + 쯤 (khoảng)",
            use: [
              "Lựa chọn danh từ: 커피나 차를 마셔요 (uống cà phê hoặc trà).",
              "Số lượng/thời gian xấp xỉ: 한 시간쯤 걸려요 (mất khoảng một tiếng), 세 시쯤 만나요.",
              "Nghĩa thứ ba của (이)나 sau số lượng là “đến tận” (nhấn mạnh nhiều hơn dự kiến): 열 명이나 왔어요 = đến tận mười người, KHÔNG phải “khoảng mười người”. Nói “khoảng” dùng 쯤: 열 명쯤 = khoảng mười người.",
            ],
            examples: [
              { kr: "점심에 김밥이나 떡볶이를 먹을까요?", ro: "chơm-xi-mê kim-ba-bi-na ttơc-ppô-ki-rưl mơ-gưl-kka-yo?", vi: "Trưa nay mình ăn kimbap hoặc tokbokki nhé?" },
              { kr: "집까지 삼십 분쯤 걸려요.", ro: "chip-ca-chi xam-xíp bun-chưm kơl-lyơ-yo", vi: "Về đến nhà mất khoảng ba mươi phút." },
            ],
            note: "Có patchim + 이나, không patchim + 나; 쯤 đứng sau số/thời gian để nói “khoảng chừng”.",
          },
        ],
      },
    ],

    // ===== Từ vựng nền tảng theo chủ đề hay ra đề (đợt 2) =====
    // CHỈ tham chiếu [topicId, kr] vào kho từ hiện có (TOPICS trong
    // hoc-tieng-han.html, gồm các file kr-topik-*.js nạp thêm): phiên âm và
    // nghĩa hiển thị lấy trực tiếp từ kho nên không chép/mâu thuẫn dữ liệu.
    // Test topik-foundation kiểm chứng mọi tham chiếu tồn tại thật trong kho.
    vocabThemes: [
      {
        id: "thoi-gian", name: "Thời gian", desc: "Ngày, giờ, thứ, tần suất — hay hỏi trong phần Nghe",
        icon: "clock", color: "#6478ad",
        words: [
          ["thoigian", "오늘"], ["thoigian", "내일"], ["thoigian", "어제"], ["thoigian", "모레"],
          ["thoigian", "지금"], ["thoigian", "아침"], ["thoigian", "점심"], ["thoigian", "저녁"],
          ["thoigian", "밤"], ["thoigian", "오전"], ["thoigian", "오후"], ["thoigian", "주말"],
          ["thoigian", "휴일"], ["thoigian", "시간"], ["thoigian", "매일"], ["thoigian", "자주"],
          ["thoigian", "가끔"], ["thoigian", "항상"], ["thoigian", "먼저"], ["thoigian", "나중에"],
          ["thoigian", "일찍"], ["thoigian", "늦다"], ["thoigian", "걸리다"], ["thoigian", "월요일"],
          ["thoigian", "금요일"], ["thoigian", "토요일"], ["thoigian", "일요일"], ["thoigian", "작년"],
          ["thoigian", "올해"], ["thoigian", "내년"], ["thoigian", "지난주"], ["thoigian", "이번 주"],
          ["thoigian", "화요일"], ["thoigian", "수요일"], ["thoigian", "목요일"], ["thoigian", "그제"],
          ["thoigian", "다음 주"], ["thoigian", "시"], ["thoigian", "분"], ["thoigian", "번"],
        ],
      },
      {
        id: "dia-diem", name: "Địa điểm & vị trí", desc: "Nơi chốn quen thuộc của dạng xác định địa điểm",
        icon: "pin", color: "#4587ad",
        words: [
          ["truonghoc", "학교"], ["sukhoe", "병원"], ["sukhoe", "약국"], ["muasam", "시장"],
          ["muasam", "백화점"], ["quanan", "식당"], ["quanan", "카페"], ["truonghoc", "도서관"],
          ["topik1", "은행"], ["topik1", "우체국"], ["dulich", "공항"], ["dulich", "호텔"],
          ["topik1", "공원"], ["topik1", "영화관"], ["topik1", "편의점"], ["topik1", "서점"],
          ["dilam", "회사"], ["giaothong", "역"], ["giaothong", "지하철역"], ["giaothong", "정류장"],
          ["topik1", "화장실"], ["topik1", "부엌"], ["topik1", "거실"], ["topik1", "침실"],
          ["truonghoc", "교실"], ["truonghoc", "기숙사"], ["topik1", "장소"], ["topik1", "위치"],
          ["topik1", "근처"], ["topik1", "맞은편"], ["topik1", "앞"], ["topik1", "뒤"],
          ["topik1", "옆"], ["topik1", "안"], ["topik1", "밖"], ["topik1", "위"],
          ["topik1", "아래"], ["topik1", "사이"], ["topik1", "여기"], ["topik1", "거기"],
          ["topik1", "저기"],
        ],
      },
      {
        id: "mua-sam-gia-ca", name: "Mua sắm & giá cả", desc: "Hỏi giá, thanh toán, đổi/trả hàng",
        icon: "bag", color: "#9468ad",
        words: [
          ["muasam", "가게"], ["muasam", "시장"], ["muasam", "백화점"], ["muasam", "옷"],
          ["muasam", "가격"], ["muasam", "싸다"], ["muasam", "비싸다"], ["muasam", "할인"],
          ["muasam", "계산대"], ["muasam", "신용카드"], ["muasam", "현금"], ["muasam", "크기"],
          ["muasam", "쇼핑하다"], ["muasam", "환불하다"], ["muasam", "교환하다"], ["muasam", "품절"],
          ["muasam", "신발"], ["muasam", "모자"], ["muasam", "바지"], ["muasam", "치마"],
          ["muasam", "화장품"], ["muasam", "운동화"], ["muasam", "값"], ["muasam", "물건"],
          ["tien", "무료"], ["muasam", "입어 보다"], ["tien", "돈"], ["tien", "원"],
          ["tien", "거스름돈"], ["tien", "세일"], ["quanan", "영수증"], ["mausac", "색깔"],
          ["muasam", "개"],
        ],
      },
      {
        id: "an-uong", name: "Ăn uống & nhà hàng", desc: "Gọi món, vị, món ăn thường gặp trong đề",
        icon: "utensils", color: "#b5546d",
        words: [
          ["quanan", "식당"], ["quanan", "메뉴"], ["quanan", "주문하다"], ["quanan", "종업원"],
          ["quanan", "맛있다"], ["quanan", "계산하다"], ["quanan", "예약하다"], ["quanan", "포장하다"],
          ["quanan", "자리"], ["quanan", "손님"], ["quanan", "배고프다"], ["quanan", "배부르다"],
          ["quanan", "목마르다"], ["quanan", "반찬"], ["quanan", "음료수"], ["quanan", "추천하다"],
          ["doan", "맵다"], ["doan", "달다"], ["doan", "짜다"], ["doan", "밥"],
          ["doan", "김치"], ["doan", "고기"], ["doan", "채소"], ["doan", "과일"],
          ["doan", "생선"], ["doan", "빵"], ["doan", "우유"], ["doan", "커피"],
          ["quanan", "비빔밥"], ["quanan", "김밥"], ["quanan", "떡볶이"], ["quanan", "물"],
          ["tt_muivi", "맛없다"], ["tt_muivi", "시다"], ["doan", "계란"], ["doan", "닭고기"],
          ["doan", "소고기"], ["doan", "돼지고기"], ["quanan", "병"], ["quanan", "잔"],
        ],
      },
      {
        id: "giao-thong", name: "Giao thông & đường đi", desc: "Phương tiện, vé, hướng đi",
        icon: "bus", color: "#47806f",
        words: [
          ["giaothong", "버스"], ["giaothong", "지하철"], ["giaothong", "택시"], ["giaothong", "기차"],
          ["giaothong", "비행기"], ["giaothong", "정류장"], ["giaothong", "길"], ["giaothong", "신호등"],
          ["giaothong", "표"], ["giaothong", "운전하다"], ["giaothong", "교통카드"], ["giaothong", "갈아타다"],
          ["giaothong", "자전거"], ["giaothong", "횡단보도"], ["giaothong", "내리다"], ["giaothong", "주차장"],
          ["giaothong", "자동차"], ["giaothong", "역"], ["giaothong", "터미널"], ["giaothong", "승객"],
          ["giaothong", "출발"], ["giaothong", "도착"], ["topik1", "출발하다"], ["topik1", "도착하다"],
          ["giaothong", "왼쪽"], ["giaothong", "오른쪽"],
          ["giaothong", "방향"], ["giaothong", "거리"], ["giaothong", "길이 막히다"],
        ],
      },
      {
        id: "truong-hoc", name: "Trường học & học tập", desc: "Lớp học, thi cử, bài tập",
        icon: "grad", color: "#4a7fb5",
        words: [
          ["truonghoc", "학교"], ["truonghoc", "선생님"], ["truonghoc", "학생"], ["truonghoc", "교실"],
          ["truonghoc", "책"], ["truonghoc", "공책"], ["truonghoc", "숙제"], ["truonghoc", "시험"],
          ["truonghoc", "공부하다"], ["truonghoc", "질문"], ["truonghoc", "친구"], ["truonghoc", "대학교"],
          ["truonghoc", "수업"], ["truonghoc", "방학"], ["truonghoc", "성적"], ["truonghoc", "합격하다"],
          ["truonghoc", "복습하다"], ["truonghoc", "예습하다"], ["truonghoc", "이해하다"], ["truonghoc", "과제"],
          ["truonghoc", "도서관"], ["truonghoc", "가방"], ["truonghoc", "학년"], ["truonghoc", "시간표"],
          ["truonghoc", "배우다"], ["truonghoc", "학원"], ["truonghoc", "단어"], ["truonghoc", "문법"],
          ["truonghoc", "발음"], ["truonghoc", "문제"], ["truonghoc", "대답"], ["topik1", "과목"],
          ["topik1", "학기"], ["truonghoc", "연필"], ["truonghoc", "사전"], ["truonghoc", "졸업하다"],
          ["truonghoc", "입학하다"], ["truonghoc", "책상"], ["truonghoc", "의자"],
        ],
      },
      {
        id: "cong-viec", name: "Công việc & nghề nghiệp", desc: "Đi làm, họp, nghề thường gặp",
        icon: "briefcase", color: "#5b7a99",
        words: [
          ["dilam", "회사"], ["dilam", "회사원"], ["dilam", "일하다"], ["dilam", "출근하다"],
          ["dilam", "퇴근하다"], ["dilam", "회의"], ["dilam", "동료"], ["dilam", "사장님"],
          ["dilam", "월급"], ["dilam", "바쁘다"], ["dilam", "휴가"], ["dilam", "이메일"],
          ["dilam", "사무실"], ["dilam", "직업"], ["dilam", "면접"], ["dilam", "아르바이트"],
          ["dilam", "상사"], ["dilam", "업무"], ["dilam", "직원"], ["dilam", "전화기"],
          ["dilam", "컴퓨터"], ["dilam", "경찰"], ["dilam", "소방관"], ["dilam", "공무원"],
          ["dilam", "기자"], ["dilam", "가수"], ["dilam", "배우"], ["dilam", "점원"], ["quanan", "요리사"],
        ],
      },
      {
        id: "suc-khoe", name: "Sức khỏe & cơ thể", desc: "Bệnh, triệu chứng, bệnh viện",
        icon: "heart", color: "#bb5566",
        words: [
          ["sukhoe", "병원"], ["sukhoe", "의사"], ["sukhoe", "아프다"], ["sukhoe", "감기"],
          ["sukhoe", "약"], ["sukhoe", "약국"], ["sukhoe", "열"], ["sukhoe", "건강하다"],
          ["sukhoe", "쉬다"], ["sukhoe", "운동하다"], ["sukhoe", "두통"], ["sukhoe", "복통"],
          ["sukhoe", "치통"], ["sukhoe", "어지럽다"], ["sukhoe", "주사"], ["sukhoe", "수술"],
          ["sukhoe", "입원"], ["sukhoe", "퇴원"], ["dongtu", "입원하다"], ["sukhoe", "퇴원하다"],
          ["sukhoe", "응급실"], ["sukhoe", "간호사"], ["topik1", "기침"],
          ["sukhoe", "치과"], ["sukhoe", "환자"], ["cothe", "머리"], ["cothe", "눈"],
          ["cothe", "코"], ["cothe", "입"], ["cothe", "귀"], ["cothe", "목"],
          ["cothe", "배"], ["cothe", "다리"], ["cothe", "팔"], ["cothe", "손"],
          ["cothe", "얼굴"], ["cothe", "발"],
        ],
      },
      {
        id: "thoi-tiet", name: "Thời tiết & mùa", desc: "Chủ đề kinh điển của câu 31–33",
        icon: "cloudSun", color: "#4587ad",
        words: [
          ["thoitiet", "날씨"], ["thoitiet", "덥다"], ["thoitiet", "춥다"], ["thoitiet", "비"],
          ["thoitiet", "눈"], ["thoitiet", "바람"], ["thoitiet", "맑다"], ["thoitiet", "흐리다"],
          ["thoitiet", "봄"], ["thoitiet", "여름"], ["thoitiet", "가을"], ["thoitiet", "겨울"],
          ["thoitiet", "태풍"], ["thoitiet", "안개"], ["thoitiet", "습하다"], ["thoitiet", "건조하다"],
          ["thoitiet", "시원하다"], ["thoitiet", "따뜻하다"], ["thoitiet", "일기예보"], ["thoitiet", "기온"],
          ["thoitiet", "우산"], ["thoitiet", "구름"], ["thoitiet", "소나기"], ["thoitiet", "온도"],
        ],
      },
      {
        id: "cam-xuc", name: "Cảm xúc & trạng thái", desc: "Tâm trạng nhân vật trong hội thoại",
        icon: "smile", color: "#c99322",
        words: [
          ["camxuc", "기쁘다"], ["camxuc", "행복하다"], ["camxuc", "슬프다"], ["camxuc", "화나다"],
          ["camxuc", "무섭다"], ["camxuc", "놀라다"], ["camxuc", "걱정되다"], ["camxuc", "긴장되다"],
          ["camxuc", "지루하다"], ["camxuc", "피곤하다"], ["camxuc", "심심하다"], ["camxuc", "부끄럽다"],
          ["camxuc", "외롭다"], ["camxuc", "편안하다"], ["camxuc", "불안하다"], ["camxuc", "우울하다"],
          ["camxuc", "짜증나다"], ["camxuc", "기쁨"], ["camxuc", "슬픔"], ["camxuc", "사랑"],
          ["camxuc", "희망"], ["camxuc", "감사"], ["camxuc", "미안하다"], ["camxuc", "고맙다"],
          ["camxuc", "반갑다"], ["camxuc", "궁금하다"], ["camxuc", "좋다"], ["tt_tinhcach", "재미있다"],
          ["camxuc", "신나다"], ["dongtu", "걱정하다"],
        ],
      },
      {
        id: "gia-dinh", name: "Gia đình & quan hệ", desc: "Thành viên gia đình, cách gọi người thân",
        icon: "users", color: "#c26a45",
        words: [
          ["giadinh", "가족"], ["giadinh", "아버지"], ["giadinh", "어머니"], ["giadinh", "아빠"],
          ["giadinh", "엄마"], ["giadinh", "형"], ["giadinh", "누나"], ["giadinh", "오빠"],
          ["giadinh", "언니"], ["giadinh", "동생"], ["giadinh", "할아버지"], ["giadinh", "할머니"],
          ["giadinh", "아들"], ["giadinh", "딸"], ["giadinh", "남편"], ["giadinh", "아내"],
          ["giadinh", "부모님"], ["giadinh", "삼촌"], ["giadinh", "이모"], ["giadinh", "사촌"],
          ["giadinh", "아기"], ["giadinh", "어른"], ["giadinh", "어린이"], ["giadinh", "나이"],
          ["giadinh", "생일"], ["giadinh", "결혼하다"], ["giadinh", "명"], ["giadinh", "살"],
        ],
      },
      {
        id: "du-lich-doi-song", name: "Du lịch & đời sống", desc: "Đi lại, sở thích, hẹn hò, sinh hoạt",
        icon: "send", color: "#47806f",
        words: [
          ["dulich", "여행"], ["dulich", "여권"], ["dulich", "호텔"], ["dulich", "공항"],
          ["dulich", "지도"], ["dulich", "짐"], ["dulich", "기념품"], ["dulich", "숙소"],
          ["dulich", "관광객"], ["dulich", "박물관"], ["dulich", "바다"], ["dulich", "산"],
          ["dulich", "강"], ["dulich", "섬"], ["dulich", "축제"], ["topik1", "사진"],
          ["topik1", "전화"], ["topik1", "인터넷"], ["topik1", "휴대폰"], ["topik1", "영화"],
          ["topik1", "노래"], ["topik1", "음식"], ["topik1", "사람"], ["topik1", "남자"],
          ["topik1", "여자"], ["topik1", "이웃"], ["topik1", "모임"], ["topik1", "선물"],
          ["topik1", "약속"], ["topik1", "취미"], ["topik1", "계획"], ["topik1", "신분증"],
        ],
      },
      {
        id: "dong-tu", name: "Động từ thường gặp", desc: "Động từ cốt lõi xuất hiện trong mọi dạng bài",
        icon: "activity", color: "#b04e43",
        words: [
          ["dongtu", "가다"], ["dongtu", "오다"], ["dongtu", "보다"], ["dongtu", "듣다"],
          ["dongtu", "말하다"], ["dongtu", "읽다"], ["dongtu", "쓰다"], ["dongtu", "먹다"],
          ["dongtu", "마시다"], ["dongtu", "자다"], ["dongtu", "일어나다"], ["dongtu", "만들다"],
          ["dongtu", "사다"], ["dongtu", "주다"], ["dongtu", "받다"], ["dongtu", "배우다"],
          ["dongtu", "가르치다"], ["dongtu", "만나다"], ["dongtu", "기다리다"], ["dongtu", "타다"],
          ["dongtu", "알다"], ["dongtu", "모르다"], ["dongtu", "걷다"], ["dongtu", "뛰다"],
          ["dongtu", "앉다"], ["dongtu", "서다"], ["dongtu", "열다"], ["dongtu", "닫다"],
          ["dongtu", "입다"], ["dongtu", "찾다"],
        ],
      },
      {
        id: "nha-o-do-vat", name: "Nhà ở & đồ vật", desc: "Phòng, đồ dùng trong nhà hay ra ở dạng hình ảnh",
        icon: "home", color: "#ad7440",
        words: [
          ["topik1", "가구"], ["topik1", "거실"], ["topik1", "침실"], ["topik1", "부엌"],
          ["topik1", "화장실"], ["topik1", "현관"], ["topik1", "침대"], ["topik1", "소파"],
          ["topik1", "식탁"], ["topik1", "옷장"], ["topik1", "냉장고"], ["topik1", "세탁기"],
          ["topik1", "에어컨"], ["topik1", "선풍기"], ["topik1", "텔레비전"], ["topik1", "거울"],
          ["topik1", "수건"], ["topik1", "칫솔"], ["topik1", "치약"], ["topik1", "비누"],
          ["topik1", "이불"], ["topik1", "베개"], ["topik1", "창문"], ["topik1", "아파트"],
          ["topik1", "열쇠"], ["topik1", "지갑"], ["topik1", "집"], ["topik1", "방"],
          ["topik1", "문"], ["truonghoc", "책상"], ["truonghoc", "의자"], ["topik1", "층"],
        ],
      },
      {
        id: "so-dem-don-vi", name: "Số đếm & đơn vị", desc: "Đếm người, đồ vật, tuổi, giờ, phút, tiền, tầng",
        icon: "hash", color: "#767c45",
        words: [
          ["giadinh", "명"], ["muasam", "개"], ["quanan", "병"], ["quanan", "잔"],
          ["giadinh", "살"], ["thoigian", "시"], ["thoigian", "분"], ["tien", "원"],
          ["topik1", "층"], ["thoigian", "번"], ["thoigian", "시간"], ["tien", "돈"],
          ["giadinh", "나이"], ["thoigian", "오늘"], ["thoigian", "내일"], ["thoigian", "어제"],
          ["thoigian", "월요일"], ["thoigian", "화요일"], ["thoigian", "수요일"], ["thoigian", "목요일"],
          ["thoigian", "금요일"], ["thoigian", "토요일"], ["thoigian", "일요일"],
        ],
      },
    ],

    // ===== Mẫu câu giao tiếp thường gặp (đợt 2) =====
    // Phạm vi cấp 1–2, đuôi lịch sự -아/어요 (trang trọng -ㅂ니다 khi ghi chú).
    // Phiên âm cùng hệ với ví dụ ngữ pháp đợt 1. Mỗi mẫu: { kr, ro, vi, note? }.
    phraseGroups: [
      {
        id: "chao-hoi", name: "Chào hỏi", desc: "Gặp mặt, hỏi thăm, tạm biệt",
        icon: "smile", color: "#c99322",
        phrases: [
          { kr: "안녕하세요?", ro: "an-nyơng-ha-xê-yo?", vi: "Xin chào?", note: "Câu chào lịch sự dùng mọi lúc trong ngày; gặp người lớn nên cúi đầu nhẹ." },
          { kr: "처음 뵙겠습니다.", ro: "chơ-ưm buêp-gét-xưm-ni-đa", vi: "Rất vui được gặp anh/chị lần đầu.", note: "Dạng trang trọng, khiêm nhường (뵙다) khi giới thiệu lần đầu với người lớn/bề trên." },
          { kr: "만나서 반갑습니다.", ro: "man-na-xơ ban-gap-xưm-ni-đa", vi: "Rất vui được gặp bạn." },
          { kr: "잘 지내세요?", ro: "chal chi-ne-xê-yo?", vi: "Dạo này bạn có khỏe không?" },
          { kr: "네, 잘 지내요. 감사합니다.", ro: "nê, chal chi-ne-yo. kam-xa-ham-ni-đa", vi: "Vâng, tôi khỏe. Cảm ơn bạn." },
          { kr: "안녕히 가세요.", ro: "an-nyơng-hi ka-xê-yo", vi: "Tạm biệt (nói với người ra về).", note: "Người ở lại được chào là 안녕히 계세요 (an-nyơng-hi kyê-xê-yo)." },
          { kr: "감사합니다.", ro: "kam-xa-ham-ni-đa", vi: "Cảm ơn anh/chị.", note: "Trang trọng; thân mật hơn: 감사해요 / 고마워요." },
          { kr: "죄송합니다.", ro: "chuê-xông-ham-ni-đa", vi: "Tôi xin lỗi.", note: "Trang trọng; thân mật hơn: 죄송해요 / 미안해요." },
          { kr: "괜찮아요.", ro: "koen-cha-na-yo", vi: "Không sao đâu. / Được ạ." },
          { kr: "또 만나요.", ro: "ttô man-na-yo", vi: "Hẹn gặp lại nhé." },
        ],
      },
      {
        id: "gioi-thieu", name: "Giới thiệu bản thân", desc: "Tên, quê quán, nghề nghiệp, sở thích",
        icon: "person", color: "#4a7fb5",
        phrases: [
          { kr: "저는 ___입니다.", ro: "chơ-nưn ___ im-ni-đa", vi: "Tôi là ___.", note: "입니다 trang trọng; thân mật hơn dùng ___이에요/예요 (i-e-yo/yê-yo)." },
          { kr: "저는 베트남에서 왔어요.", ro: "chơ-nưn bê-thư-nam-ê-xơ oát-xơ-yo", vi: "Tôi đến từ Việt Nam." },
          { kr: "저는 학생이에요.", ro: "chơ-nưn hac-xeng-i-e-yo", vi: "Tôi là học sinh/sinh viên.", note: "Đi làm thì thay bằng 회사원이에요 (hôi-xa-uơn-i-e-yo): tôi là nhân viên công ty." },
          { kr: "한국어를 공부하고 있어요.", ro: "han-gu-gơ-rưl kông-bu-ha-gô ít-xơ-yo", vi: "Tôi đang học tiếng Hàn." },
          { kr: "취미는 음악 듣는 거예요.", ro: "chuy-mi-nưn ư-mac đưn-nưn kơ-yê-yo", vi: "Sở thích của tôi là nghe nhạc." },
          { kr: "이름이 뭐예요?", ro: "i-rư-mi muơ-yê-yo?", vi: "Tên bạn là gì?", note: "Hỏi người lớn lịch sự hơn: 성함이 어떻게 되세요? (xơng-ha-mi ơ-ttơ-kê toe-xê-yo?)" },
          { kr: "한국어를 잘 못해요.", ro: "han-gu-gơ-rưl chal mô-the-yo", vi: "Tôi nói tiếng Hàn chưa giỏi." },
          { kr: "잘 부탁드립니다.", ro: "chal bu-thac-đư-rim-ni-đa", vi: "Mong được bạn giúp đỡ/chiếu cố.", note: "Câu kết giới thiệu hay gặp trong hội thoại Nghe của bài luyện." },
        ],
      },
      {
        id: "hoi-duong", name: "Hỏi đường", desc: "Hỏi địa điểm, khoảng cách, hướng đi",
        icon: "pin", color: "#4587ad",
        phrases: [
          { kr: "실례합니다. ___이 어디예요?", ro: "xil-lyê-ham-ni-đa. ___i ơ-đi-yê-yo?", vi: "Xin lỗi. ___ ở đâu ạ?", note: "Danh từ không có patchim thì dùng 가 thay 이: 학교가 어디예요?" },
          { kr: "지하철역이 어디에 있어요?", ro: "chi-ha-chơl-lyơ-gi ơ-đi-ê ít-xơ-yo?", vi: "Ga tàu điện ngầm ở đâu?" },
          { kr: "여기서 멀어요?", ro: "yơ-gi-xơ mơ-rơ-yo?", vi: "Từ đây có xa không?" },
          { kr: "걸어서 몇 분 걸려요?", ro: "kơ-rơ-xơ myơt bun kơl-lyơ-yo?", vi: "Đi bộ mất mấy phút?" },
          { kr: "오른쪽으로 가세요.", ro: "ô-rưn-chôc-gư-rô ka-xê-yo", vi: "Hãy đi về phía bên phải.", note: "왼쪽으로 (oen-chôc-gư-rô) là phía bên trái; 똑바로 (ttôc-ppa-rô) là đi thẳng." },
          { kr: "이쪽으로 쭉 가세요.", ro: "i-chôc-gư-rô chuc ka-xê-yo", vi: "Cứ đi thẳng về phía này." },
          { kr: "길을 잃어버렸어요.", ro: "ki-rưl i-rơ-bơ-ryơt-xơ-yo", vi: "Tôi bị lạc đường.", note: "-아/어 버리다 nhấn mạnh việc đã lỡ/hoàn toàn xảy ra: 잃어버리다 (làm mất hẳn)." },
        ],
      },
      {
        id: "mua-hang", name: "Mua hàng & hỏi giá", desc: "Hỏi giá, mặc cả, thanh toán",
        icon: "bag", color: "#9468ad",
        phrases: [
          { kr: "이거 얼마예요?", ro: "i-gơ ơl-ma-yê-yo?", vi: "Cái này bao nhiêu tiền?" },
          { kr: "너무 비싸요. 좀 깎아 주세요.", ro: "nơ-mu bi-xa-yo. chôm kka-kka chu-xê-yo", vi: "Đắt quá. Giảm cho tôi một chút nhé.", note: "Mặc cả hợp ở chợ truyền thống; siêu thị/cửa hàng giá cố định thì không." },
          { kr: "다른 색깔이 있어요?", ro: "đa-rưn xéc-kka-ri ít-xơ-yo?", vi: "Có màu khác không?", note: "Văn nói hay lược tiểu từ: 다른 색깔 있어요?" },
          { kr: "입어 봐도 돼요?", ro: "i-bơ poa-đô toe-yo?", vi: "Tôi mặc thử được không?" },
          { kr: "이걸로 주세요.", ro: "i-gơl-lô chu-xê-yo", vi: "Cho tôi cái này." },
          { kr: "카드로 계산해도 돼요?", ro: "kha-đư-rô kyê-xan-he-đô toe-yo?", vi: "Tôi thanh toán bằng thẻ được không?", note: "Hỏi phép dùng -아/어도 돼요 tự nhiên hơn -(으)ㄹ 수 있어요 (khả năng)." },
          { kr: "영수증 주세요.", ro: "yơng-xu-chưng chu-xê-yo", vi: "Cho tôi hóa đơn." },
        ],
      },
      {
        id: "goi-mon", name: "Gọi món & nhà hàng", desc: "Xem thực đơn, gọi món, tính tiền",
        icon: "utensils", color: "#b5546d",
        phrases: [
          { kr: "메뉴판 좀 주세요.", ro: "mê-nyu-phan chôm chu-xê-yo", vi: "Cho tôi xem thực đơn.", note: "Gọi nhân viên: 저기요! (chơ-gi-yo!) — bạn ơi!" },
          { kr: "이거 하나 주세요.", ro: "i-gơ ha-na chu-xê-yo", vi: "Cho tôi một phần/cái này." },
          { kr: "맵지 않게 해 주세요.", ro: "mep-chi an-kê he chu-xê-yo", vi: "Làm không cay giúp tôi." },
          { kr: "물 좀 주세요.", ro: "mul chôm chu-xê-yo", vi: "Cho tôi ít nước." },
          { kr: "맛있어요!", ro: "ma-xít-xơ-yo!", vi: "Ngon quá!" },
          { kr: "포장해 주세요.", ro: "phô-chang-he chu-xê-yo", vi: "Gói mang về giúp tôi." },
          { kr: "계산해 주세요.", ro: "kyê-xan-he chu-xê-yo", vi: "Tính tiền giúp tôi." },
        ],
      },
      {
        id: "dat-hen", name: "Đặt hẹn & rủ rê", desc: "Hẹn thời gian, địa điểm, từ chối khéo",
        icon: "clock", color: "#6478ad",
        phrases: [
          { kr: "내일 시간 있어요?", ro: "ne-il xi-ga-ni ít-xơ-yo?", vi: "Ngày mai bạn có thời gian không?" },
          { kr: "같이 점심을 먹을까요?", ro: "ka-chi chơm-xi-mưl mơ-gưl-kka-yo?", vi: "Mình ăn trưa cùng nhau nhé?", note: "Văn nói hay lược 을/를: 같이 점심 먹을까요?" },
          { kr: "몇 시에 만날까요?", ro: "myơt xi-ê man-nal-kka-yo?", vi: "Mấy giờ mình gặp nhau?" },
          { kr: "어디에서 만날까요?", ro: "ơ-đi-ê-xơ man-nal-kka-yo?", vi: "Gặp nhau ở đâu?" },
          { kr: "토요일은 어때요?", ro: "thô-yô-i-rưn ơ-tte-yo?", vi: "Thứ bảy có được không?", note: "Văn nói hay lược 은/는: 토요일 어때요?" },
          { kr: "좋아요. 그때 만나요.", ro: "chô-a-yo. kư-tte man-na-yo", vi: "Được đấy. Hẹn gặp lúc đó nhé." },
          { kr: "죄송해요. 그날은 약속이 있어요.", ro: "chuê-xông-he-yo. kư-na-rưn yac-ssô-gi ít-xơ-yo", vi: "Xin lỗi. Hôm đó tôi có hẹn rồi." },
        ],
      },
      {
        id: "dien-thoai", name: "Điện thoại", desc: "Nghe máy, xin gặp người, gọi lại",
        icon: "message", color: "#47806f",
        phrases: [
          { kr: "여보세요?", ro: "yơ-bô-xê-yo?", vi: "A lô?", note: "Chỉ dùng khi nghe điện thoại, không dùng để chào trực tiếp." },
          { kr: "___ 씨 계세요?", ro: "___ xi kyê-xê-yo?", vi: "Cho tôi gặp ___ ạ? (___ có ở đó không?)." },
          { kr: "지금 통화해도 돼요?", ro: "chi-gưm thông-hoa-he-đô toe-yo?", vi: "Bây giờ nói chuyện điện thoại được không?", note: "Hỏi phép dùng -아/어도 돼요; -(으)ㄹ 수 있어요 thiên về khả năng." },
          { kr: "나중에 다시 전화할게요.", ro: "na-chung-ê đa-xi chơn-hoa-hal-kkê-yo", vi: "Lát nữa tôi sẽ gọi lại." },
          { kr: "천천히 말해 주세요.", ro: "chơn-chơn-hi mal-he chu-xê-yo", vi: "Hãy nói chậm giúp tôi." },
          { kr: "잘 안 들려요.", ro: "chal an đưl-lyơ-yo", vi: "Tôi nghe không rõ." },
          { kr: "전화번호가 뭐예요?", ro: "chơn-hoa-bơn-hô-ga muơ-yê-yo?", vi: "Số điện thoại của bạn là gì?" },
        ],
      },
      {
        id: "hoi-thoi-gian", name: "Hỏi thời gian", desc: "Giờ, ngày, thời lượng",
        icon: "clock", color: "#5b7a99",
        phrases: [
          { kr: "지금 몇 시예요?", ro: "chi-gưm myơt xi-yê-yo?", vi: "Bây giờ là mấy giờ?" },
          { kr: "세 시 반이에요.", ro: "xê xi ba-ni-e-yo", vi: "Ba giờ rưỡi.", note: "반 là “rưỡi”: 세 시 반 = 3 giờ 30 phút." },
          { kr: "오늘이 몇 월 며칠이에요?", ro: "ô-nư-ri myơt uơl myơ-chi-ri-e-yo?", vi: "Hôm nay là ngày mấy tháng mấy?" },
          { kr: "수업이 몇 시에 시작해요?", ro: "xu-ơ-bi myơt xi-ê xi-cha-khe-yo?", vi: "Buổi học bắt đầu lúc mấy giờ?" },
          { kr: "가게는 몇 시까지 해요?", ro: "ka-gê-nưn myơt xi-ca-chi he-yo?", vi: "Cửa hàng mở đến mấy giờ?" },
          { kr: "시간이 얼마나 걸려요?", ro: "xi-ga-ni ơl-ma-na kơl-lyơ-yo?", vi: "Mất bao nhiêu thời gian?" },
          { kr: "조금 늦을 것 같아요.", ro: "chô-gưm nư-jưl kkơt ka-tha-yo", vi: "Có vẻ tôi sẽ đến muộn một chút." },
        ],
      },
      {
        id: "truong-hoc", name: "Trường học & lớp học", desc: "Hỏi bài, xin phép, lịch thi",
        icon: "grad", color: "#7463ad",
        phrases: [
          { kr: "질문이 있어요.", ro: "chil-mu-ni ít-xơ-yo", vi: "Em/tôi có câu hỏi." },
          { kr: "다시 한번 말해 주세요.", ro: "đa-xi han-bơn mal-he chu-xê-yo", vi: "Thầy/cô nói lại một lần nữa giúp em." },
          { kr: "이 단어는 무슨 뜻이에요?", ro: "i đa-nơ-nưn mu-xưn ttư-xi-e-yo?", vi: "Từ này nghĩa là gì?" },
          { kr: "숙제를 아직 안 했어요.", ro: "xuc-che-rưl a-chíc an hét-xơ-yo", vi: "Em vẫn chưa làm bài tập." },
          { kr: "화장실에 가도 돼요?", ro: "hoa-chang-xi-rê ka-đô toe-yo?", vi: "Em đi vệ sinh được không ạ?" },
          { kr: "시험이 언제예요?", ro: "xi-hơ-mi ơn-chê-yê-yo?", vi: "Khi nào thi ạ?" },
          { kr: "모르겠어요.", ro: "mô-rư-gét-xơ-yo", vi: "Em/tôi không rõ ạ." },
          { kr: "알겠어요.", ro: "al-gét-xơ-yo", vi: "Em/tôi hiểu rồi ạ." },
          { kr: "도와주세요.", ro: "tô-oa-chu-xê-yo", vi: "Giúp tôi với." },
          { kr: "잠시만요.", ro: "cham-xi-man-yo", vi: "Chờ một chút ạ." },
          { kr: "써 주세요.", ro: "xơ chu-xê-yo", vi: "Viết giúp tôi ạ." },
          { kr: "열심히 공부하겠습니다.", ro: "yơl-xim-hi kông-bu-ha-gét-xưm-ni-đa", vi: "Em sẽ học chăm chỉ." },
        ],
      },
      {
        id: "suc-khoe", name: "Sức khỏe & bệnh viện", desc: "Mô tả triệu chứng, lời dặn, chúc mau khỏe",
        icon: "heart", color: "#bb5566",
        phrases: [
          { kr: "어디가 아프세요?", ro: "ơ-đi-ga a-phư-xê-yo?", vi: "Bạn đau ở đâu?", note: "Câu bác sĩ hỏi bệnh nhân, dùng kính ngữ 아프세요." },
          { kr: "머리가 아파요.", ro: "mơ-ri-ga a-pha-yo", vi: "Tôi đau đầu.", note: "배가 아파요 (be-ga a-pha-yo): đau bụng. 목이 아파요 (mô-gi a-pha-yo): đau họng." },
          { kr: "열이 나요.", ro: "yơ-ri na-yo", vi: "Tôi bị sốt." },
          { kr: "감기에 걸렸어요.", ro: "kam-gi-ê kơl-lyơt-xơ-yo", vi: "Tôi bị cảm." },
          { kr: "약을 먹어야 해요.", ro: "ya-gưl mơ-gơ-ya he-yo", vi: "Phải uống thuốc." },
          { kr: "푹 쉬세요.", ro: "phuc xuy-xê-yo", vi: "Hãy nghỉ ngơi thật nhiều." },
          { kr: "빨리 나으세요.", ro: "ppal-li na-ư-xê-yo", vi: "Chúc bạn mau khỏe." },
        ],
      },
    ],

    // ===== Chiến lược từng dạng câu hỏi (đợt 2) =====
    // Chỉ bổ sung nhận diện / trình tự / bẫy / thời gian. Tên dạng, mô tả,
    // khoảng câu và “Mẹo làm nhanh” hiển thị lấy trực tiếp từ dữ liệu gốc
    // window.KR_TOPIK_EXAM của 12 dạng nên không chép/mâu thuẫn với mẹo gốc.
    strategies: [
      {
        examId: "chon-cau-tra-loi",
        recognize: "Phần Nghe câu 1–4 trên đề thật (trong app luyện theo dạng): nghe một câu hỏi/câu nói ngắn, chọn câu đáp lại phù hợp nhất. Câu 5–6 là dạng chọn câu tiếp nối sau một câu chào/cảm ơn/xin lỗi.",
        steps: [
          "Đọc nhanh 4 đáp án trước khi nghe để biết các tình huống có thể xảy ra.",
          "Nghe câu hỏi và bắt từ để hỏi (어디/언제/얼마/왜/누구) hoặc dạng câu hỏi có/không.",
          "Chọn đáp án trả lời đúng đúng thông tin được hỏi; loại đáp án đúng ngữ pháp nhưng lạc đề.",
        ],
        traps: [
          "Đáp án chứa từ vừa nghe nhưng trả lời sai loại thông tin (hỏi “ở đâu” lại đáp “khi nào”).",
          "Câu hỏi có/không: đáp án đúng thường trả lời thẳng vào nội dung và không nhất thiết mở đầu bằng 네/아니요 — đừng loại đáp án chỉ vì thiếu 네/아니요. Ngược lại, đáp án nhiễu có thể bắt đầu bằng 네 nhưng nội dung phía sau không khớp câu hỏi.",
        ],
        time: "Theo nhịp phát của đề Nghe (40 phút/30 câu): chốt đáp án ngay khi câu hỏi dứt, không đắn đo để không lỡ câu sau.",
      },
      {
        examId: "nghe-hoi-thoai-ngan",
        recognize: "Thường ở câu 17–21 (chọn câu đúng với nội dung hội thoại) và 22–24 (ý chính của người nói, hay hỏi về người nữ) trên đề thật; trong app luyện theo dạng hội thoại ngắn hai người.",
        steps: [
          "Đọc câu hỏi trước khi nghe để biết cần bắt thông tin gì.",
          "Nghe và ghi nhớ con số, ngày giờ, địa điểm cùng các từ phủ định 안/못/-지 않다.",
          "Nghe kỹ lượt thoại cuối: quyết định/kết luận thường chốt ở cuối, rồi mới chọn đáp án.",
        ],
        traps: [
          "Đáp án nhiễu đổi một chi tiết nhỏ: số, ngày giờ hoặc biến câu phủ định thành khẳng định.",
          "Chọn ý ở lượt thoại đầu trong khi nhân vật đã đổi ý ở lượt cuối.",
        ],
        time: "Theo nhịp phát của đề: đọc câu hỏi trong lúc đề đọc hướng dẫn, nghe xong chọn ngay.",
      },
      {
        examId: "chon-hinh-anh",
        recognize: "Thường ở câu 15–16 trên đề thật: nghe hội thoại/mô tả ngắn và chọn hình ảnh đúng với nội dung nghe được.",
        steps: [
          "Quét 4 hình trước khi nghe, gọi tên nhanh đồ vật/hành động/thời tiết trong từng hình.",
          "Nghe từ khóa chính: đồ vật, hành động, thời tiết, địa điểm.",
          "Chú ý phủ định và chỗ đổi ý (안/못/그런데): hình đúng là tình huống cuối cùng được chốt.",
        ],
        traps: [
          "Hình chứa đồ vật được nhắc tới nhưng đã bị phủ định hoặc chỉ là ví dụ phụ.",
          "Hai hình gần giống nhau, khác nhau ở một chi tiết bị đổi ý trong hội thoại.",
        ],
        time: "Theo nhịp phát của đề: tận dụng khoảng lặng giữa các câu để quét hình của câu tiếp theo.",
      },
      {
        examId: "xac-dinh-dia-diem",
        recognize: "Thường ở câu 7–10 (địa điểm) và 11–14 (chủ đề) trên đề thật: nghe hội thoại ngắn và xác định địa điểm, thời gian hoặc chủ đề của cuộc nói chuyện.",
        steps: [
          "Xác định câu hỏi thuộc loại nào: địa điểm, thời gian hay chủ đề.",
          "Nếu hỏi địa điểm: suy ra nơi chốn từ hành động đặc trưng, ví dụ 주문하다 gợi nhà hàng, 책을 빌리다 gợi thư viện.",
          "Thời gian: nghe kỹ số giờ/ngày và từ chỉ thời gian (내일/어제/주말). Chủ đề: tìm ý chung cả hội thoại.",
        ],
        traps: [
          "Đáp án nhiễu đổi con số giờ/ngày so với điều vừa nghe.",
          "Chọn chi tiết chỉ xuất hiện một lần làm chủ đề thay vì ý chung của cả hội thoại.",
        ],
        time: "Theo nhịp phát của đề: nghe xong chốt ngay, dành khoảng lặng để chuẩn bị câu kế tiếp.",
      },
      {
        examId: "nghe-tra-loi-cau-hoi",
        recognize: "Thường ở câu 25–30 trên đề thật: mỗi đoạn dài có hai câu hỏi đi cặp (mục đích/chủ đề + chi tiết). Trong app luyện theo dạng hội thoại dài trả lời câu hỏi chi tiết/suy luận.",
        steps: [
          "Trong khoảng lặng trước khi audio phát, xem qua câu hỏi cùng 4 đáp án để định trước thông tin phải bắt (thi thật audio tự phát theo lượt, không bấm nghe).",
          "Phân biệt giọng nam và giọng nữ, ghi nhớ ý của từng người; câu hỏi ý chính thường hỏi về một người cụ thể nên đừng gán ý người này cho người kia.",
          "Chú ý chỗ đổi ý 처음에는... 그런데/하지만... và con số cuối cùng được chốt về giá/giờ/ngày.",
        ],
        traps: [
          "Đáp án đúng với ý ban đầu nhưng nhân vật đã đổi ý ở cuối hội thoại.",
          "Số liệu trong đáp án nhiễu bị đổi so với con số chốt cuối cùng; nhầm ý của người nam với người nữ.",
        ],
        time: "Theo nhịp phát của đề: đây là dạng khó nhất phần Nghe, nghe không ra thì đoán đáp án hợp lý nhất rồi bỏ qua ngay.",
      },
      {
        examId: "dien-cho-trong",
        recognize: "Phần Đọc câu 34–39: 6 câu này chia nhau giữa điền từ vựng và điền ngữ pháp (không phải mỗi dạng 6 câu riêng). Dạng này là các câu điền từ vựng đúng vào chỗ trống.",
        steps: [
          "Đọc cả câu trước và sau chỗ trống rồi mới nhìn đáp án; từ khóa bên cạnh quyết định đáp án.",
          "Xét ngữ cảnh: câu trước nói đói bụng thì chỗ trống là đồ ăn, nói khát nước thì là đồ uống.",
          "Nhìn động từ đi kèm (마시다–đồ uống, 입다–quần áo, 신다–giày) và loại đáp án sai loại từ trước, rồi mới xét nghĩa.",
        ],
        traps: [
          "Từ đúng chủ đề nhưng sai cặp đi kèm với động từ trong câu.",
          "Đáp án sai loại từ (danh từ/động từ/tính từ) dù nghĩa nghe có vẻ liên quan.",
        ],
        time: "Dạng gỡ điểm nhanh: khoảng 1–1,5 phút/câu. Hai dạng điền từ + điền ngữ pháp chia nhau 6 câu 34–39 (khoảng 9 phút), cộng câu 31–33 thành cụm 31–39 khoảng 12 phút.",
      },
      {
        examId: "chon-ngu-phap-dung",
        recognize: "Phần Đọc câu 34–39: cùng 6 câu với dạng điền từ vựng, chia nhau theo từng câu. Dạng này là các câu chọn tiểu từ/ngữ pháp đúng điền vào chỗ trống.",
        steps: [
          "Nhìn chữ cuối trước chỗ trống: có patchim thì 이/을/은, không patchim thì 가/를/는.",
          "Xác định vai trò trong câu: chủ ngữ 이/가, chủ đề 은/는, tân ngữ 을/를, người nhận 에게; nơi diễn ra hành động 에서, đích đến/mốc thời gian 에.",
          "Nhìn thì và cấu trúc đi kèm: 어제–quá khứ, 내일–tương lai, -고 싶다/-지 마세요/-(으)ㄹ 수 있다.",
        ],
        traps: [
          "Nhầm 에 (đích đến, ở) với 에서 (nơi diễn ra hành động) — nhìn động từ phía sau để phân biệt.",
          "Chọn tiểu từ theo nghĩa mà quên kiểm tra patchim của chữ đứng trước chỗ trống.",
        ],
        time: "Khoảng 1–1,5 phút/câu; tính chung với dạng điền từ, cả 6 câu 34–39 khoảng 9 phút và cụm 31–39 khoảng 12 phút. Bí quá khoảng 1,5 phút thì loại trừ theo patchim/vai trò rồi chọn.",
      },
      {
        examId: "chon-chu-de",
        recognize: "Phần Đọc câu 31–33: đọc 2–3 câu ngắn và chọn chủ đề chung của đoạn.",
        steps: [
          "Đọc cả 2–3 câu, tìm ý chung nối các câu lại với nhau.",
          "Đáp án hay là một từ khái quát như 날씨, 가족, 음식, 취미, 학교, 운동, 계절, 교통...",
          "Gạt đáp án chỉ khớp một chi tiết lẻ trong đoạn.",
        ],
        traps: [
          "Chọn từ chỉ xuất hiện trong một câu thay vì chủ đề bao quát cả đoạn.",
          "Đáp án quá rộng, bao gồm cả những điều đoạn văn không nhắc tới.",
        ],
        time: "Câu mở đầu phần Đọc, làm nhanh khoảng 1 phút/câu để dành thời gian cho đoạn văn dài phía sau.",
      },
      {
        examId: "dung-sai-noi-dung",
        recognize: "Phần Đọc câu 40–45: đọc thông báo/tin nhắn/quảng cáo ngắn, chọn câu đúng hoặc sai với nội dung.",
        steps: [
          "Đọc kỹ yêu cầu trước: 맞는 것 (câu đúng) hay 맞지 않는 것 (câu sai).",
          "Gạch chân thông tin chính trong bài đọc: số, ngày, giờ, giá tiền, địa điểm.",
          "Đối chiếu từng đáp án với bài đọc và loại đáp án bị đổi một chi tiết.",
        ],
        traps: [
          "Nhầm yêu cầu đúng/sai là sai cả câu dù đã hiểu bài đọc.",
          "Đáp án nhiễu chỉ đổi một con số, ngày giờ hoặc địa điểm so với bài đọc.",
        ],
        time: "Khoảng 1,5 phút/câu; cụm câu 40–48 nên gói trong khoảng 15 phút theo phân bổ ở phần Cấu trúc đề.",
      },
      {
        examId: "y-chinh",
        recognize: "Phần Đọc câu 46–48: đọc đoạn văn ngắn và chọn ý chính tác giả muốn nói.",
        steps: [
          "Đọc câu cuối trước: ý chính thường nằm ở câu kết luận.",
          "Kiểm tra đáp án có bao quát cả đoạn không, không chỉ một câu.",
          "Loại đáp án là chi tiết nhỏ, đáp án ngược ý bài và đáp án quá rộng không có trong bài.",
        ],
        traps: [
          "Đáp án đúng với một chi tiết thật trong bài nhưng không phải ý chính.",
          "Đáp án nghe hay nhưng bài đọc không hề nói tới.",
        ],
        time: "Khoảng 1,5–2 phút/câu, vẫn nằm trong cụm 40–48 khoảng 15 phút.",
      },
      {
        examId: "sap-xep-thu-tu",
        recognize: "Phần Đọc câu 57–58: sắp xếp 4 câu (가)(나)(다)(라) thành đoạn văn đúng thứ tự. Hai câu này nằm trong cụm đọc hiểu 49–70, không cộng thêm ngoài 70 câu.",
        steps: [
          "Ưu tiên xác định câu mở đầu: câu giới thiệu chung, không mở bằng 그래서/그러나/이·그.",
          "Xếp 그래서 sau vế nguyên nhân; 그러나/그런데 xếp sau ý mà nó đối lập.",
          "Chú ý đại từ 이/그 và từ đã nhắc ở câu trước: câu nhắc lại đứng sau câu giới thiệu, rồi đọc lại cả đoạn để kiểm tra mạch văn.",
        ],
        traps: [
          "Đặt câu bắt đầu bằng 그래서/그러나 lên đầu đoạn.",
          "Câu chứa 이/그 chỉ vật chưa được giới thiệu ở câu nào trước đó.",
        ],
        time: "Khoảng 2 phút/câu trong phần đoạn văn dài 49–70; tìm được câu đầu và cặp nguyên nhân–kết quả là gần xong.",
      },
      {
        examId: "doc-hieu-doan-van",
        recognize: "Phần Đọc câu 49–70: đọc đoạn văn (email, nhật ký, thông báo, bài ngắn) trả lời chi tiết, ý chính, mục đích, suy luận, điền chỗ trống. Trong cụm này có câu 57–58 sắp xếp thứ tự (dạng riêng ở trên) — thời gian của chúng đã tính trong cụm 49–70.",
        steps: [
          "Xem câu hỏi trước để phân loại nhiệm vụ: tìm chi tiết, ý chính, mục đích hay suy luận.",
          "Câu chi tiết: tìm đúng câu chứa thông tin rồi đối chiếu; câu mục đích (이 글을 쓴 목적은 무엇입니까?) nhìn câu đầu và câu cuối.",
          "Câu điền ㉠: đọc câu trước và sau chỗ trống, chọn ý nối mạch văn; đoạn khó thì làm câu dễ trong đoạn trước.",
        ],
        traps: [
          "Đáp án nhiễu đổi số/ngày/người so với đoạn văn.",
          "Sa đà vào một đoạn khó và hết giờ cho các câu dễ phía sau.",
        ],
        time: "Dành khoảng 30 phút cho cụm 49–70 (đã gồm câu sắp xếp 57–58) và giữ khoảng 3 phút cuối kiểm tra đáp án, không để trống câu nào.",
      },
    ],
  };
})();
