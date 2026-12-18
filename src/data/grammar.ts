export type GrammarExample = { kr: string; ro: string; vi: string };
export type GrammarPoint = {
  id: string;
  title: string;
  form: string;
  rules: string[];
  table?: [kr: string, ro: string, vi: string][];
  examples: GrammarExample[];
  tip?: string;
};

export const GRAMMAR_POINTS: GrammarPoint[] = [
  {
    "id": "eun-neun",
    "title": "Tiểu từ chủ đề 은 / 는",
    "form": "Danh từ + 은 / 는",
    "rules": [
      "Đánh dấu chủ đề của câu: “Còn về … thì …”.",
      "Danh từ có patchim (phụ âm cuối) + 은. Không có patchim + 는.",
      "Dùng để giới thiệu, nói điều chung, hoặc so sánh/đối chiếu."
    ],
    "examples": [
      {
        "kr": "저는 학생입니다.",
        "ro": "chơ-nưn hac-xeng-im-ni-đa",
        "vi": "Tôi là học sinh."
      },
      {
        "kr": "선생님은 한국 사람이에요.",
        "ro": "xơn-xeng-ni-mưn han-guc xa-ra-mi-e-yo",
        "vi": "Thầy/cô giáo là người Hàn Quốc."
      },
      {
        "kr": "커피는 좋아해요. 차는 안 좋아해요.",
        "ro": "khơ-phi-nưn chô-a-he-yo. cha-nưn an chô-a-he-yo",
        "vi": "Cà phê thì tôi thích. Trà thì không."
      }
    ],
    "tip": "Mẹo: 은/는 nhấn vào “chủ đề”, thông tin quan trọng nằm ở phía sau."
  },
  {
    "id": "ieyo",
    "title": "Là 이에요 / 예요 · 입니다",
    "form": "Danh từ + 이에요 (có patchim) / 예요 (không patchim) · 입니다 (mọi danh từ)",
    "rules": [
      "“Là …”: 학생이에요 (là học sinh), 의사예요 (là bác sĩ).",
      "입니다 là dạng trang trọng dùng cho mọi danh từ, hay gặp khi giới thiệu.",
      "Phủ định “không phải là”: 아니에요 / 아닙니다 — 학생이 아니에요. Phân biệt 아니요 (không — trả lời có/không) với 아니에요 (không phải là)."
    ],
    "examples": [
      {
        "kr": "저는 베트남 사람이에요.",
        "ro": "chơ-nưn bê-thư-nam xa-ra-mi-e-yo",
        "vi": "Tôi là người Việt Nam."
      },
      {
        "kr": "이것은 책이 아니에요. 공책이에요.",
        "ro": "i-gơ-xưn che-gi a-ni-e-yo. kông-che-ki-e-yo",
        "vi": "Đây không phải là sách. Đây là vở."
      }
    ],
    "tip": "Đuôi 이에요/예요/입니다 xuất hiện trong ví dụ của các điểm khác — học điểm này trước để đọc được mọi câu ví dụ."
  },
  {
    "id": "i-ga",
    "title": "Tiểu từ chủ ngữ 이 / 가",
    "form": "Danh từ + 이 / 가",
    "rules": [
      "Đánh dấu chủ ngữ — ai/cái gì thực hiện hành động hoặc có trạng thái.",
      "Có patchim + 이. Không có patchim + 가.",
      "Đặc biệt: 저 → 제가, 나 → 내가, 누구 → 누가.",
      "Hay dùng với 있다/없다, 좋다, 아프다, và khi trả lời câu hỏi “ai?”."
    ],
    "examples": [
      {
        "kr": "비가 와요.",
        "ro": "bi-ga oa-yo",
        "vi": "Trời mưa."
      },
      {
        "kr": "가방이 여기 있어요.",
        "ro": "ka-bang-i yơ-gi ít-xơ-yo",
        "vi": "Cái cặp ở đây."
      },
      {
        "kr": "누가 왔어요? — 제가 왔어요.",
        "ro": "nu-ga oát-xơ-yo? — chê-ga oát-xơ-yo",
        "vi": "Ai đến vậy? — Tôi đến."
      }
    ],
    "tip": "So sánh: 은/는 = thông tin đã biết (chủ đề); 이/가 = thông tin mới, nhấn vào chủ thể."
  },
  {
    "id": "eul-reul",
    "title": "Tiểu từ tân ngữ 을 / 를",
    "form": "Danh từ + 을 / 를 + Động từ",
    "rules": [
      "Đánh dấu tân ngữ — đối tượng chịu tác động của hành động.",
      "Có patchim + 을. Không có patchim + 를.",
      "Trật tự câu tiếng Hàn: Chủ ngữ – Tân ngữ – Động từ."
    ],
    "examples": [
      {
        "kr": "저는 밥을 먹어요.",
        "ro": "chơ-nưn ba-bưl mơ-gơ-yo",
        "vi": "Tôi ăn cơm."
      },
      {
        "kr": "친구가 커피를 마셔요.",
        "ro": "chin-gu-ga khơ-phi-rưl ma-xiơ-yo",
        "vi": "Bạn tôi uống cà phê."
      },
      {
        "kr": "한국어를 공부해요.",
        "ro": "han-gu-gơ-rưl kông-bu-he-yo",
        "vi": "Tôi học tiếng Hàn."
      }
    ]
  },
  {
    "id": "and-with",
    "title": "Và / Với (와/과 · 하고 · (이)랑)",
    "form": "N1 + 와/과 · 하고 · (이)랑 + N2",
    "rules": [
      "Nối hai danh từ (“và”) hoặc chỉ người cùng làm (“với”).",
      "와/과: lịch sự/trang trọng hơn 하고, dùng cả văn nói lịch sự và văn viết. Có patchim + 과, không patchim + 와.",
      "하고: văn nói thông dụng, dùng cho mọi danh từ.",
      "(이)랑: thân mật. Có patchim + 이랑, không patchim + 랑.",
      "“Cùng với”: thêm 같이 → 친구하고 같이 (cùng với bạn)."
    ],
    "examples": [
      {
        "kr": "빵과 우유를 샀어요.",
        "ro": "ppang-goa u-yu-rưl xát-xơ-yo",
        "vi": "Tôi đã mua bánh mì và sữa."
      },
      {
        "kr": "친구하고 같이 영화를 봐요.",
        "ro": "chin-gu-ha-gô ka-chi yơng-hoa-rưl boa-yo",
        "vi": "Tôi xem phim cùng với bạn."
      },
      {
        "kr": "엄마랑 시장에 가요.",
        "ro": "ơm-ma-rang xi-chang-ê ka-yo",
        "vi": "Tôi đi chợ với mẹ."
      }
    ]
  },
  {
    "id": "go",
    "title": "Và / rồi nối câu bằng -고",
    "form": "Gốc động từ/tính từ + 고",
    "rules": [
      "Nối hai hành động/trạng thái: “và”, “rồi”.",
      "Gốc động từ + 고, không phân biệt patchim: 먹다 → 먹고, 가다 → 가고.",
      "Liệt kê: “vừa … vừa …”. Thứ tự: “làm A rồi làm B”.",
      "Thì (quá khứ…) chỉ chia ở động từ cuối câu."
    ],
    "examples": [
      {
        "kr": "밥을 먹고 학교에 가요.",
        "ro": "ba-bưl mơc-cô hac-kyô-ê ka-yo",
        "vi": "Tôi ăn cơm rồi đi học."
      },
      {
        "kr": "이 식당은 싸고 맛있어요.",
        "ro": "i xíc-tang-ưn xa-gô ma-xít-xơ-yo",
        "vi": "Quán này vừa rẻ vừa ngon."
      },
      {
        "kr": "어제 운동하고 잤어요.",
        "ro": "ơ-chê un-đông-ha-gô chát-xơ-yo",
        "vi": "Hôm qua tôi tập thể dục rồi ngủ."
      }
    ],
    "tip": "Phân biệt: 하고 sau danh từ = “với/và”; 고 sau động từ = “và/rồi”."
  },
  {
    "id": "this-that",
    "title": "Này · Đó · Kia (이 / 그 / 저)",
    "form": "이 / 그 / 저 + Danh từ",
    "rules": [
      "이: gần người nói — “này”.",
      "그: gần người nghe, hoặc điều đã nhắc tới — “đó”.",
      "저: xa cả hai người — “kia”.",
      "Cụm cố định cần nhớ với 것 (cái): 이것 (cái này), 그것 (cái đó), 저것 (cái kia). Văn nói: 이거 / 그거 / 저거.",
      "Cụm cố định chỉ nơi: 여기 (đây), 거기 (đó), 저기 (kia); 이곳/그곳/저곳 (nơi này/nơi đó/nơi kia). Đây là cụm thuộc lòng, không ghép tự do với mọi danh từ."
    ],
    "examples": [
      {
        "kr": "이것은 책이에요.",
        "ro": "i-gơ-xưn che-ki-e-yo",
        "vi": "Cái này là quyển sách."
      },
      {
        "kr": "그 사람은 제 친구예요.",
        "ro": "kư xa-ra-mưn chê chin-gu-yê-yo",
        "vi": "Người đó là bạn tôi."
      },
      {
        "kr": "저기가 학교예요.",
        "ro": "chơ-gi-ga hac-kyô-yê-yo",
        "vi": "Đằng kia là trường học."
      }
    ]
  },
  {
    "id": "have",
    "title": "Có / Không có (있다 / 없다)",
    "form": "N이/가 있어요 · N이/가 없어요",
    "rules": [
      "있어요 = có, ở. 없어요 = không có, không ở.",
      "Chỉ nơi chốn: Nơi + 에 있어요 (ở …).",
      "Câu hỏi: … 있어요? (lên giọng)."
    ],
    "examples": [
      {
        "kr": "시간이 있어요?",
        "ro": "xi-ga-ni ít-xơ-yo?",
        "vi": "Bạn có thời gian không?"
      },
      {
        "kr": "돈이 없어요.",
        "ro": "tô-ni ợp-xơ-yo",
        "vi": "Tôi không có tiền."
      },
      {
        "kr": "고양이가 방에 있어요.",
        "ro": "kô-yang-i-ga bang-ê ít-xơ-yo",
        "vi": "Con mèo ở trong phòng."
      }
    ],
    "tip": "Phủ định thường dùng 안 + động/tính từ (안 가요, 안 매워요) hoặc -지 않아요; riêng 있다 phủ định bằng 없어요 ở mức sơ cấp."
  },
  {
    "id": "question",
    "title": "Từ để hỏi (4 từ cơ bản)",
    "form": "누구 · 무엇(뭐) · 어디 · 언제",
    "rules": [
      "Đặt từ để hỏi vào đúng vị trí của thông tin cần hỏi; đuôi câu lên giọng."
    ],
    "table": [
      [
        "누구",
        "nu-gu",
        "Ai"
      ],
      [
        "무엇 / 뭐",
        "mu-ơt / muơ",
        "Cái gì"
      ],
      [
        "어디",
        "ơ-đi",
        "Ở đâu"
      ],
      [
        "언제",
        "ơn-chê",
        "Khi nào"
      ]
    ],
    "examples": [
      {
        "kr": "이 사람은 누구예요?",
        "ro": "i xa-ra-mưn nu-gu-yê-yo",
        "vi": "Người này là ai?"
      },
      {
        "kr": "뭐 먹어요?",
        "ro": "muơ mơ-gơ-yo",
        "vi": "Bạn ăn gì?"
      },
      {
        "kr": "화장실이 어디예요?",
        "ro": "hoa-chang-xi-ri ơ-đi-yê-yo",
        "vi": "Nhà vệ sinh ở đâu?"
      },
      {
        "kr": "언제 와요?",
        "ro": "ơn-chê oa-yo",
        "vi": "Khi nào bạn đến?"
      }
    ]
  }
];
