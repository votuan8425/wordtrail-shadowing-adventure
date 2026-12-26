// Tách mục cụm ghép thành từng từ riêng (user yêu cầu 26/12/2026, vd
// 돈을 바꾸다 -> 돈 "tiền" + 바꾸다 "đổi"): rà soát 294 mục chứa dấu cách
// trong kho 5.042 mục. Tách 123 cụm gồm hai từ nội dung độc lập; giữ 171
// mục là biểu thức số/thời gian (107), mẫu ngữ pháp (41), cụm cố định/
// thành ngữ (18) và hợp chất đã thành một từ (5) — danh sách keep ở cuối.
// remove: [mặt chữ, nghĩa] của cụm bị gỡ khỏi mọi topic.
// components: cụm -> các từ thành phần [mặt chữ, nghĩa] (dùng chuyển đổi
// tiến độ đã học/từ khó và nút + ở luyện đề/gloss/đồng nghĩa trỏ tới cụm cũ).
// newWords: từ thành phần chưa có trong kho, mục đầy đủ kèm ví dụ, theo topic.
// addRefs: [topicId, mặt chữ, nghĩa] tham chiếu từ thành phần vào topic
// (cùng object từ gốc, không nhân bản dữ liệu).
window.KR_PHRASE_SPLIT = {
 "remove": [
  [
   "생일 선물",
   "quà sinh nhật"
  ],
  [
   "생일 파티",
   "tiệc sinh nhật"
  ],
  [
   "수업을 듣다",
   "tham gia học/nghe giảng"
  ],
  [
   "쉬는 시간",
   "giờ giải lao"
  ],
  [
   "강의를 듣다",
   "nghe giảng"
  ],
  [
   "수업 시간",
   "giờ học, thời gian học"
  ],
  [
   "수업을 받다",
   "học, nhận tiết học"
  ],
  [
   "같은 반",
   "cùng lớp"
  ],
  [
   "대출 기간",
   "thời hạn mượn"
  ],
  [
   "방과 후",
   "sau giờ học"
  ],
  [
   "보충 수업",
   "buổi học bù"
  ],
  [
   "빈 교실",
   "phòng học trống"
  ],
  [
   "사진 동아리",
   "câu lạc bộ nhiếp ảnh"
  ],
  [
   "수업 자료",
   "tài liệu buổi học"
  ],
  [
   "시험 범위",
   "phạm vi thi, nội dung thi"
  ],
  [
   "언어 교환",
   "trao đổi ngôn ngữ"
  ],
  [
   "온라인 수업",
   "lớp học trực tuyến"
  ],
  [
   "요리 교실",
   "lớp học nấu ăn"
  ],
  [
   "요리 수업",
   "lớp nấu ăn"
  ],
  [
   "책 대출",
   "mượn sách"
  ],
  [
   "책을 빌리다",
   "mượn sách"
  ],
  [
   "학교 앞",
   "trước trường"
  ],
  [
   "학교 축제",
   "lễ hội trường"
  ],
  [
   "학생 식당",
   "nhà ăn sinh viên"
  ],
  [
   "한국어 말하기 대회",
   "cuộc thi nói tiếng Hàn"
  ],
  [
   "한국어 수업",
   "lớp tiếng Hàn"
  ],
  [
   "나눠 먹다",
   "ăn chung/chia sẻ đồ ăn"
  ],
  [
   "창가 자리",
   "chỗ ngồi gần cửa sổ"
  ],
  [
   "양이 많다",
   "phần ăn nhiều"
  ],
  [
   "양이 적다",
   "phần ăn ít"
  ],
  [
   "예약을 취소하다",
   "hủy đặt chỗ"
  ],
  [
   "예약을 변경하다",
   "đổi lịch đặt chỗ"
  ],
  [
   "포장 용기",
   "hộp đựng mang về"
  ],
  [
   "배달 앱",
   "ứng dụng đặt đồ ăn"
  ],
  [
   "코스 요리",
   "món ăn theo set nhiều món"
  ],
  [
   "기본 안주",
   "đồ nhắm cơ bản (đi kèm)"
  ],
  [
   "단품 요리",
   "món ăn riêng lẻ"
  ],
  [
   "배달 어플",
   "ứng dụng giao hàng, giao đồ ăn"
  ],
  [
   "음식을 나르다",
   "bưng bê đồ ăn"
  ],
  [
   "첫 손님",
   "khách đầu tiên"
  ],
  [
   "세트 메뉴",
   "thực đơn theo set, phần ăn theo bộ"
  ],
  [
   "같이 먹다",
   "ăn cùng nhau"
  ],
  [
   "더 주다",
   "cho thêm"
  ],
  [
   "혼자 먹다",
   "ăn một mình"
  ],
  [
   "베트남 음식",
   "món ăn Việt Nam"
  ],
  [
   "생일 케이크",
   "bánh sinh nhật"
  ],
  [
   "아침 식사",
   "bữa sáng"
  ],
  [
   "오렌지 주스",
   "nước cam"
  ],
  [
   "저녁을 먹다",
   "ăn tối"
  ],
  [
   "한국 음식",
   "món ăn Hàn Quốc"
  ],
  [
   "휴게 시간",
   "giờ nghỉ"
  ],
  [
   "직장 생활",
   "đời sống công sở"
  ],
  [
   "출근 방법",
   "cách đi làm"
  ],
  [
   "회의 중",
   "đang họp"
  ],
  [
   "온라인 쇼핑",
   "mua sắm trực tuyến"
  ],
  [
   "무료 배송",
   "giao hàng miễn phí"
  ],
  [
   "새 옷",
   "quần áo mới"
  ],
  [
   "옷 가게",
   "cửa hàng quần áo"
  ],
  [
   "작은 사이즈",
   "cỡ nhỏ"
  ],
  [
   "회원 카드",
   "thẻ hội viên"
  ],
  [
   "날씨 예보",
   "dự báo thời tiết"
  ],
  [
   "비가 오다",
   "trời mưa"
  ],
  [
   "비를 맞다",
   "bị dính mưa"
  ],
  [
   "교통이 혼잡하다",
   "giao thông ùn tắc"
  ],
  [
   "길이 뚫리다",
   "đường thông thoáng"
  ],
  [
   "두고 내리다",
   "để quên khi xuống xe"
  ],
  [
   "반대 방향",
   "hướng ngược lại"
  ],
  [
   "버스 카드",
   "thẻ xe buýt"
  ],
  [
   "역 앞",
   "trước ga"
  ],
  [
   "자전거를 타다",
   "đạp xe"
  ],
  [
   "지하 주차장",
   "bãi đỗ xe tầng hầm"
  ],
  [
   "건강 검진",
   "khám sức khỏe"
  ],
  [
   "정기 검진",
   "khám định kỳ"
  ],
  [
   "준비 운동",
   "khởi động"
  ],
  [
   "헬스 기구",
   "dụng cụ tập gym"
  ],
  [
   "사진을 찍다",
   "chụp ảnh"
  ],
  [
   "등산 모임",
   "nhóm leo núi"
  ],
  [
   "미술 전시",
   "triển lãm mỹ thuật"
  ],
  [
   "불꽃 축제",
   "lễ hội pháo hoa"
  ],
  [
   "비행기 표",
   "vé máy bay"
  ],
  [
   "여행 가방",
   "vali du lịch"
  ],
  [
   "여행 계획",
   "kế hoạch du lịch"
  ],
  [
   "짐을 싸다",
   "đóng gói đồ"
  ],
  [
   "출국 심사",
   "thủ tục xuất cảnh"
  ],
  [
   "가지고 가다",
   "mang theo đi"
  ],
  [
   "가지고 다니다",
   "mang theo, mang theo bên mình"
  ],
  [
   "기타를 치다",
   "chơi ghi-ta"
  ],
  [
   "노래를 부르다",
   "hát"
  ],
  [
   "놀러 오다",
   "đến chơi"
  ],
  [
   "머리를 자르다",
   "cắt tóc"
  ],
  [
   "문을 열다",
   "mở cửa"
  ],
  [
   "스키를 타다",
   "trượt tuyết"
  ],
  [
   "시켜 먹다",
   "gọi đồ ăn về ăn"
  ],
  [
   "일찍 끝나다",
   "kết thúc sớm"
  ],
  [
   "일찍 일어나다",
   "dậy sớm"
  ],
  [
   "일찍 자다",
   "ngủ sớm"
  ],
  [
   "잘 먹다",
   "ăn được, ăn ngon miệng"
  ],
  [
   "쉬는 날",
   "ngày nghỉ"
  ],
  [
   "휴식 시간",
   "thời gian nghỉ ngơi"
  ],
  [
   "어릴 때",
   "hồi nhỏ, khi còn nhỏ"
  ],
  [
   "돈을 넣다",
   "bỏ tiền vào"
  ],
  [
   "돈을 바꾸다",
   "đổi tiền"
  ],
  [
   "돈을 보내다",
   "gửi tiền"
  ],
  [
   "돈을 찾다",
   "rút tiền"
  ],
  [
   "전기 요금",
   "tiền điện"
  ],
  [
   "미소 짓다",
   "mỉm cười"
  ],
  [
   "개인 컵",
   "cốc cá nhân"
  ],
  [
   "관리 사무소",
   "ban quản lý"
  ],
  [
   "노래 대회",
   "cuộc thi hát"
  ],
  [
   "받는 사람",
   "người nhận"
  ],
  [
   "보조 배터리",
   "pin dự phòng"
  ],
  [
   "봉사 활동",
   "hoạt động tình nguyện"
  ],
  [
   "새 집",
   "nhà mới"
  ],
  [
   "서비스 센터",
   "trung tâm dịch vụ, bảo hành"
  ],
  [
   "옛날 물건",
   "đồ vật ngày xưa"
  ],
  [
   "음식물 쓰레기",
   "rác thức ăn"
  ],
  [
   "청소 서비스",
   "dịch vụ vệ sinh"
  ],
  [
   "큰 소리",
   "giọng to"
  ],
  [
   "큰 집",
   "nhà lớn"
  ],
  [
   "필요 없다",
   "không cần"
  ],
  [
   "할 일",
   "việc phải làm"
  ],
  [
   "환경 보호",
   "bảo vệ môi trường"
  ],
  [
   "안 맵다",
   "không cay"
  ]
 ],
 "components": {
  "생일 선물": [
   [
    "생일",
    "sinh nhật"
   ],
   [
    "선물",
    "quà tặng"
   ]
  ],
  "생일 파티": [
   [
    "생일",
    "sinh nhật"
   ],
   [
    "파티",
    "bữa tiệc"
   ]
  ],
  "수업을 듣다": [
   [
    "수업",
    "tiết học/buổi học"
   ],
   [
    "듣다",
    "nghe"
   ]
  ],
  "쉬는 시간": [
   [
    "쉬다",
    "nghỉ ngơi"
   ],
   [
    "시간",
    "thời gian/giờ (khoảng)"
   ]
  ],
  "강의를 듣다": [
   [
    "강의",
    "bài giảng, giờ giảng"
   ],
   [
    "듣다",
    "nghe"
   ]
  ],
  "수업 시간": [
   [
    "수업",
    "tiết học/buổi học"
   ],
   [
    "시간",
    "thời gian/giờ (khoảng)"
   ]
  ],
  "수업을 받다": [
   [
    "수업",
    "tiết học/buổi học"
   ],
   [
    "받다",
    "nhận"
   ]
  ],
  "같은 반": [
   [
    "같다",
    "giống, như"
   ],
   [
    "반",
    "lớp (nhóm học)"
   ]
  ],
  "대출 기간": [
   [
    "대출",
    "khoản vay"
   ],
   [
    "기간",
    "thời hạn, khoảng thời gian"
   ]
  ],
  "방과 후": [
   [
    "방과",
    "lúc tan học, sau giờ học"
   ],
   [
    "후",
    "sau (thời điểm)"
   ]
  ],
  "보충 수업": [
   [
    "보충",
    "sự bổ sung; buổi học bù"
   ],
   [
    "수업",
    "tiết học/buổi học"
   ]
  ],
  "빈 교실": [
   [
    "비다",
    "trống, rỗng"
   ],
   [
    "교실",
    "lớp học"
   ]
  ],
  "사진 동아리": [
   [
    "사진",
    "ảnh, bức ảnh"
   ],
   [
    "동아리",
    "câu lạc bộ (trong trường)"
   ]
  ],
  "수업 자료": [
   [
    "수업",
    "tiết học/buổi học"
   ],
   [
    "자료",
    "tài liệu"
   ]
  ],
  "시험 범위": [
   [
    "시험",
    "kỳ thi"
   ],
   [
    "범위",
    "phạm vi"
   ]
  ],
  "언어 교환": [
   [
    "언어",
    "ngôn ngữ"
   ],
   [
    "교환",
    "đổi hàng; trao đổi"
   ]
  ],
  "온라인 수업": [
   [
    "온라인",
    "trực tuyến, online"
   ],
   [
    "수업",
    "tiết học/buổi học"
   ]
  ],
  "요리 교실": [
   [
    "요리",
    "món ăn; việc nấu ăn"
   ],
   [
    "교실",
    "lớp học"
   ]
  ],
  "요리 수업": [
   [
    "요리",
    "món ăn; việc nấu ăn"
   ],
   [
    "수업",
    "tiết học/buổi học"
   ]
  ],
  "책 대출": [
   [
    "책",
    "sách"
   ],
   [
    "대출",
    "khoản vay"
   ]
  ],
  "책을 빌리다": [
   [
    "책",
    "sách"
   ],
   [
    "빌리다",
    "vay, mượn"
   ]
  ],
  "학교 앞": [
   [
    "학교",
    "trường học"
   ],
   [
    "앞",
    "phía trước"
   ]
  ],
  "학교 축제": [
   [
    "학교",
    "trường học"
   ],
   [
    "축제",
    "lễ hội"
   ]
  ],
  "학생 식당": [
   [
    "학생",
    "học sinh"
   ],
   [
    "식당",
    "quán ăn/nhà hàng"
   ]
  ],
  "한국어 말하기 대회": [
   [
    "한국어",
    "tiếng Hàn"
   ],
   [
    "말하기",
    "kỹ năng nói"
   ],
   [
    "대회",
    "đại hội/cuộc thi"
   ]
  ],
  "한국어 수업": [
   [
    "한국어",
    "tiếng Hàn"
   ],
   [
    "수업",
    "tiết học/buổi học"
   ]
  ],
  "나눠 먹다": [
   [
    "나누다",
    "chia sẻ"
   ],
   [
    "먹다",
    "ăn"
   ]
  ],
  "창가 자리": [
   [
    "창가",
    "cạnh cửa sổ"
   ],
   [
    "자리",
    "chỗ ngồi"
   ]
  ],
  "양이 많다": [
   [
    "양",
    "lượng, phần (ăn)"
   ],
   [
    "많다",
    "nhiều"
   ]
  ],
  "양이 적다": [
   [
    "양",
    "lượng, phần (ăn)"
   ],
   [
    "적다",
    "ít"
   ]
  ],
  "예약을 취소하다": [
   [
    "예약",
    "đặt trước, đặt chỗ"
   ],
   [
    "취소하다",
    "hủy"
   ]
  ],
  "예약을 변경하다": [
   [
    "예약",
    "đặt trước, đặt chỗ"
   ],
   [
    "변경하다",
    "thay đổi"
   ]
  ],
  "포장 용기": [
   [
    "포장",
    "đóng gói, mang về"
   ],
   [
    "용기",
    "hộp đựng, đồ chứa"
   ]
  ],
  "배달 앱": [
   [
    "배달",
    "giao hàng (đồ ăn)"
   ],
   [
    "앱",
    "ứng dụng (app)"
   ]
  ],
  "코스 요리": [
   [
    "코스",
    "suất ăn theo món; khóa học"
   ],
   [
    "요리",
    "món ăn; việc nấu ăn"
   ]
  ],
  "기본 안주": [
   [
    "기본",
    "cơ bản, căn bản"
   ],
   [
    "안주",
    "đồ nhắm"
   ]
  ],
  "단품 요리": [
   [
    "단품",
    "món lẻ (không theo suất)"
   ],
   [
    "요리",
    "món ăn; việc nấu ăn"
   ]
  ],
  "배달 어플": [
   [
    "배달",
    "giao hàng (đồ ăn)"
   ],
   [
    "어플",
    "ứng dụng (app)"
   ]
  ],
  "음식을 나르다": [
   [
    "음식",
    "món ăn, thức ăn"
   ],
   [
    "나르다",
    "bưng bê, chuyển (đồ)"
   ]
  ],
  "첫 손님": [
   [
    "첫",
    "đầu tiên"
   ],
   [
    "손님",
    "khách hàng"
   ]
  ],
  "세트 메뉴": [
   [
    "세트",
    "phần ăn theo bộ (set)"
   ],
   [
    "메뉴",
    "thực đơn"
   ]
  ],
  "같이 먹다": [
   [
    "같이",
    "cùng nhau, cùng với"
   ],
   [
    "먹다",
    "ăn"
   ]
  ],
  "더 주다": [
   [
    "더",
    "thêm; hơn"
   ],
   [
    "주다",
    "cho, tặng"
   ]
  ],
  "혼자 먹다": [
   [
    "혼자",
    "một mình"
   ],
   [
    "먹다",
    "ăn"
   ]
  ],
  "베트남 음식": [
   [
    "베트남",
    "Việt Nam"
   ],
   [
    "음식",
    "món ăn, thức ăn"
   ]
  ],
  "생일 케이크": [
   [
    "생일",
    "sinh nhật"
   ],
   [
    "케이크",
    "bánh kem"
   ]
  ],
  "아침 식사": [
   [
    "아침",
    "buổi sáng"
   ],
   [
    "식사",
    "bữa ăn, việc ăn uống"
   ]
  ],
  "오렌지 주스": [
   [
    "오렌지",
    "cam"
   ],
   [
    "주스",
    "nước ép"
   ]
  ],
  "저녁을 먹다": [
   [
    "저녁",
    "buổi tối/bữa tối"
   ],
   [
    "먹다",
    "ăn"
   ]
  ],
  "한국 음식": [
   [
    "한국",
    "Hàn Quốc"
   ],
   [
    "음식",
    "món ăn, thức ăn"
   ]
  ],
  "휴게 시간": [
   [
    "휴게",
    "nghỉ ngơi, giải lao"
   ],
   [
    "시간",
    "thời gian/giờ (khoảng)"
   ]
  ],
  "직장 생활": [
   [
    "직장",
    "nơi làm việc"
   ],
   [
    "생활",
    "cuộc sống, sinh hoạt"
   ]
  ],
  "출근 방법": [
   [
    "출근",
    "đi làm (đến công ty)"
   ],
   [
    "방법",
    "phương pháp/cách thức"
   ]
  ],
  "회의 중": [
   [
    "회의",
    "cuộc họp"
   ],
   [
    "중",
    "trong lúc, đang; trong số"
   ]
  ],
  "온라인 쇼핑": [
   [
    "온라인",
    "trực tuyến, online"
   ],
   [
    "쇼핑",
    "mua sắm"
   ]
  ],
  "무료 배송": [
   [
    "무료",
    "miễn phí (thân mật hơn là 공짜)"
   ],
   [
    "배송",
    "giao hàng"
   ]
  ],
  "새 옷": [
   [
    "새",
    "mới (đứng trước danh từ)"
   ],
   [
    "옷",
    "quần áo"
   ]
  ],
  "옷 가게": [
   [
    "옷",
    "quần áo"
   ],
   [
    "가게",
    "cửa hàng"
   ]
  ],
  "작은 사이즈": [
   [
    "작다",
    "nhỏ, bé"
   ],
   [
    "사이즈",
    "kích cỡ, size"
   ]
  ],
  "회원 카드": [
   [
    "회원",
    "hội viên, thành viên"
   ],
   [
    "카드",
    "thẻ"
   ]
  ],
  "날씨 예보": [
   [
    "날씨",
    "thời tiết"
   ],
   [
    "예보",
    "dự báo"
   ]
  ],
  "비가 오다": [
   [
    "비",
    "mưa"
   ],
   [
    "오다",
    "đến"
   ]
  ],
  "비를 맞다": [
   [
    "비",
    "mưa"
   ],
   [
    "맞다",
    "đúng; vừa, hợp; bị (đánh, mưa…)"
   ]
  ],
  "교통이 혼잡하다": [
   [
    "교통",
    "giao thông"
   ],
   [
    "혼잡하다",
    "đông đúc, ùn tắc"
   ]
  ],
  "길이 뚫리다": [
   [
    "길",
    "con đường"
   ],
   [
    "뚫리다",
    "được thông, thông thoáng"
   ]
  ],
  "두고 내리다": [
   [
    "두다",
    "đặt, để"
   ],
   [
    "내리다",
    "xuống xe, đi xuống"
   ]
  ],
  "반대 방향": [
   [
    "반대",
    "ngược lại, phía đối diện"
   ],
   [
    "방향",
    "hướng, phương hướng"
   ]
  ],
  "버스 카드": [
   [
    "버스",
    "xe buýt"
   ],
   [
    "카드",
    "thẻ"
   ]
  ],
  "역 앞": [
   [
    "역",
    "ga (tàu)"
   ],
   [
    "앞",
    "phía trước"
   ]
  ],
  "자전거를 타다": [
   [
    "자전거",
    "xe đạp"
   ],
   [
    "타다",
    "đi (phương tiện), cưỡi"
   ]
  ],
  "지하 주차장": [
   [
    "지하",
    "dưới lòng đất, tầng hầm"
   ],
   [
    "주차장",
    "bãi đỗ xe"
   ]
  ],
  "건강 검진": [
   [
    "건강",
    "sức khỏe"
   ],
   [
    "검진",
    "khám sức khỏe"
   ]
  ],
  "정기 검진": [
   [
    "정기",
    "định kỳ"
   ],
   [
    "검진",
    "khám sức khỏe"
   ]
  ],
  "준비 운동": [
   [
    "준비",
    "sự chuẩn bị"
   ],
   [
    "운동",
    "thể dục, vận động"
   ]
  ],
  "헬스 기구": [
   [
    "헬스",
    "tập gym, thể hình"
   ],
   [
    "기구",
    "dụng cụ, thiết bị"
   ]
  ],
  "사진을 찍다": [
   [
    "사진",
    "ảnh, bức ảnh"
   ],
   [
    "찍다",
    "chụp (ảnh); chấm (nước sốt)"
   ]
  ],
  "등산 모임": [
   [
    "등산",
    "leo núi"
   ],
   [
    "모임",
    "buổi họp, buổi tụ họp"
   ]
  ],
  "미술 전시": [
   [
    "미술",
    "mỹ thuật; môn mỹ thuật"
   ],
   [
    "전시",
    "triển lãm"
   ]
  ],
  "불꽃 축제": [
   [
    "불꽃",
    "pháo hoa"
   ],
   [
    "축제",
    "lễ hội"
   ]
  ],
  "비행기 표": [
   [
    "비행기",
    "máy bay"
   ],
   [
    "표",
    "vé"
   ]
  ],
  "여행 가방": [
   [
    "여행",
    "du lịch (danh từ)"
   ],
   [
    "가방",
    "cặp sách"
   ]
  ],
  "여행 계획": [
   [
    "여행",
    "du lịch (danh từ)"
   ],
   [
    "계획",
    "kế hoạch"
   ]
  ],
  "짐을 싸다": [
   [
    "짐",
    "hành lý"
   ],
   [
    "싸다",
    "đóng gói, gói lại"
   ]
  ],
  "출국 심사": [
   [
    "출국",
    "xuất cảnh"
   ],
   [
    "심사",
    "việc kiểm tra, xét duyệt (xuất nhập cảnh)"
   ]
  ],
  "가지고 가다": [
   [
    "가지다",
    "có, sở hữu; mang theo"
   ],
   [
    "가다",
    "đi"
   ]
  ],
  "가지고 다니다": [
   [
    "가지다",
    "có, sở hữu; mang theo"
   ],
   [
    "다니다",
    "đi lại thường xuyên; theo học/làm việc ở"
   ]
  ],
  "기타를 치다": [
   [
    "기타",
    "đàn guitar"
   ],
   [
    "치다",
    "đánh, chơi (nhạc cụ) / (sét) đánh"
   ]
  ],
  "노래를 부르다": [
   [
    "노래",
    "bài hát"
   ],
   [
    "부르다",
    "hát; gọi"
   ]
  ],
  "놀러 오다": [
   [
    "놀다",
    "chơi"
   ],
   [
    "오다",
    "đến"
   ]
  ],
  "머리를 자르다": [
   [
    "머리",
    "đầu"
   ],
   [
    "자르다",
    "cắt"
   ]
  ],
  "문을 열다": [
   [
    "문",
    "cửa"
   ],
   [
    "열다",
    "mở"
   ]
  ],
  "스키를 타다": [
   [
    "스키",
    "môn trượt tuyết, ván trượt tuyết"
   ],
   [
    "타다",
    "đi (phương tiện), cưỡi"
   ]
  ],
  "시켜 먹다": [
   [
    "시키다",
    "gọi (món ăn), đặt"
   ],
   [
    "먹다",
    "ăn"
   ]
  ],
  "일찍 끝나다": [
   [
    "일찍",
    "sớm"
   ],
   [
    "끝나다",
    "kết thúc (tự nó)"
   ]
  ],
  "일찍 일어나다": [
   [
    "일찍",
    "sớm"
   ],
   [
    "일어나다",
    "dậy, đứng dậy"
   ]
  ],
  "일찍 자다": [
   [
    "일찍",
    "sớm"
   ],
   [
    "자다",
    "ngủ"
   ]
  ],
  "잘 먹다": [
   [
    "잘",
    "tốt, giỏi"
   ],
   [
    "먹다",
    "ăn"
   ]
  ],
  "쉬는 날": [
   [
    "쉬다",
    "nghỉ ngơi"
   ],
   [
    "날",
    "ngày"
   ]
  ],
  "휴식 시간": [
   [
    "휴식",
    "sự nghỉ ngơi"
   ],
   [
    "시간",
    "thời gian/giờ (khoảng)"
   ]
  ],
  "어릴 때": [
   [
    "어리다",
    "nhỏ tuổi, còn nhỏ"
   ],
   [
    "때",
    "khi, lúc; thời điểm"
   ]
  ],
  "돈을 넣다": [
   [
    "돈",
    "tiền"
   ],
   [
    "넣다",
    "cho vào, bỏ vào"
   ]
  ],
  "돈을 바꾸다": [
   [
    "돈",
    "tiền"
   ],
   [
    "바꾸다",
    "đổi, thay đổi"
   ]
  ],
  "돈을 보내다": [
   [
    "돈",
    "tiền"
   ],
   [
    "보내다",
    "gửi"
   ]
  ],
  "돈을 찾다": [
   [
    "돈",
    "tiền"
   ],
   [
    "찾다",
    "tìm"
   ]
  ],
  "전기 요금": [
   [
    "전기",
    "điện"
   ],
   [
    "요금",
    "phí; cước phí"
   ]
  ],
  "미소 짓다": [
   [
    "미소",
    "nụ cười mỉm"
   ],
   [
    "짓다",
    "xây, làm, nấu (cơm)"
   ]
  ],
  "개인 컵": [
   [
    "개인",
    "cá nhân"
   ],
   [
    "컵",
    "cốc/ly"
   ]
  ],
  "관리 사무소": [
   [
    "관리",
    "quản lý, chăm sóc"
   ],
   [
    "사무소",
    "văn phòng, ban quản lý"
   ]
  ],
  "노래 대회": [
   [
    "노래",
    "bài hát"
   ],
   [
    "대회",
    "đại hội/cuộc thi"
   ]
  ],
  "받는 사람": [
   [
    "받다",
    "nhận"
   ],
   [
    "사람",
    "người"
   ]
  ],
  "보조 배터리": [
   [
    "보조",
    "dự phòng, bổ trợ"
   ],
   [
    "배터리",
    "pin"
   ]
  ],
  "봉사 활동": [
   [
    "봉사",
    "tình nguyện, phục vụ cộng đồng"
   ],
   [
    "활동",
    "hoạt động"
   ]
  ],
  "새 집": [
   [
    "새",
    "mới (đứng trước danh từ)"
   ],
   [
    "집",
    "nhà"
   ]
  ],
  "서비스 센터": [
   [
    "서비스",
    "dịch vụ"
   ],
   [
    "센터",
    "trung tâm"
   ]
  ],
  "옛날 물건": [
   [
    "옛날",
    "ngày xưa"
   ],
   [
    "물건",
    "đồ vật, hàng hóa"
   ]
  ],
  "음식물 쓰레기": [
   [
    "음식물",
    "thức ăn, thực phẩm"
   ],
   [
    "쓰레기",
    "rác"
   ]
  ],
  "청소 서비스": [
   [
    "청소",
    "việc dọn dẹp, vệ sinh"
   ],
   [
    "서비스",
    "dịch vụ"
   ]
  ],
  "큰 소리": [
   [
    "크다",
    "to, lớn"
   ],
   [
    "소리",
    "tiếng, âm thanh"
   ]
  ],
  "큰 집": [
   [
    "크다",
    "to, lớn"
   ],
   [
    "집",
    "nhà"
   ]
  ],
  "필요 없다": [
   [
    "필요",
    "nhu cầu, sự cần thiết"
   ],
   [
    "없다",
    "không có, không ở"
   ]
  ],
  "할 일": [
   [
    "하다",
    "làm"
   ],
   [
    "일",
    "việc, công việc"
   ]
  ],
  "환경 보호": [
   [
    "환경",
    "môi trường"
   ],
   [
    "보호",
    "sự bảo vệ"
   ]
  ],
  "안 맵다": [
   [
    "안",
    "không (phó từ phủ định)"
   ],
   [
    "맵다",
    "cay"
   ]
  ]
 },
 "newWords": {
  "truonghoc": [
   [
    "방과",
    "bang-gwa",
    "lúc tan học, sau giờ học",
    "방과 후에 친구와 도서관에 가요.",
    "Sau giờ học tôi đi thư viện với bạn.",
    "bang-goa hu-e chin-gu-oa do-so-gwan-e ga-yo.",
    "방과: lúc tan học, sau giờ học. 후: sau. 친구: bạn. 도서관: thư viện. 가다: đi."
   ],
   [
    "보충",
    "bo-chung",
    "sự bổ sung; buổi học bù",
    "오늘 보충 수업을 들었어요.",
    "Hôm nay tôi đã học buổi học bù.",
    "ô-nưl bô-chung su-ơ-bưl đư-rơ-ssơ-yo.",
    "오늘: hôm nay. 보충: sự bổ sung, học bù. 수업: tiết học/buổi học. 듣다: nghe, học (nghe giảng)."
   ],
   [
    "언어",
    "eon-eo",
    "ngôn ngữ",
    "한국어는 재미있는 언어예요.",
    "Tiếng Hàn là một ngôn ngữ thú vị.",
    "han-gu-gơ-nưn che-mi-in-nưn ơ-nơ-ye-yo.",
    "한국어: tiếng Hàn. 재미있다: thú vị. 언어: ngôn ngữ."
   ]
  ],
  "tt_trangthai": [
   [
    "적다",
    "jeok-da",
    "ít",
    "오늘은 손님이 적어요.",
    "Hôm nay khách ít.",
    "ô-nư-rưn son-ni-mi chơ-gơ-yo.",
    "오늘: hôm nay. 손님: khách. 적다: ít."
   ]
  ],
  "quanan": [
   [
    "용기",
    "yong-gi",
    "hộp đựng, đồ chứa",
    "음식을 용기에 담아 주세요.",
    "Hãy cho thức ăn vào hộp đựng giúp tôi.",
    "ưm-si-gưl yong-gi-e đa-ma chu-se-yo.",
    "음식: thức ăn. 용기: hộp đựng. 담다: đựng, cho vào. 주다: cho (trong -아/어 주세요: hãy làm giúp)."
   ]
  ],
  "topik1": [
   [
    "반대",
    "ban-dae",
    "ngược lại, phía đối diện",
    "반대쪽에 은행이 있어요.",
    "Ở phía đối diện có ngân hàng.",
    "ban-đe-jjo-ge ưn-heng-i i-ssơ-yo.",
    "반대: ngược lại, phía đối diện. 쪽: phía. 은행: ngân hàng. 있다: có."
   ],
   [
    "사무소",
    "sa-mu-so",
    "văn phòng, ban quản lý",
    "관리 사무소는 어디에 있어요?",
    "Ban quản lý ở đâu?",
    "goan-li sa-mu-so-nưn ơ-đi-ê i-ssơ-yo.",
    "관리: quản lý. 사무소: văn phòng, ban quản lý. 어디: đâu. 있다: có, ở."
   ],
   [
    "보조",
    "bo-jo",
    "dự phòng, bổ trợ",
    "보조 배터리를 가지고 왔어요.",
    "Tôi đã mang theo pin dự phòng.",
    "bô-jô be-tơ-ri-rưl ga-ji-gô oa-ssơ-yo.",
    "보조: dự phòng, bổ trợ. 배터리: pin. 가지다: mang theo, có. 오다: đến."
   ],
   [
    "서비스",
    "seo-bi-seu",
    "dịch vụ",
    "청소 서비스를 신청했어요.",
    "Tôi đã đăng ký dịch vụ vệ sinh.",
    "chơng-sô sơ-bi-sư-rưl sin-chơng-he-ssơ-yo.",
    "청소: việc dọn dẹp, vệ sinh. 서비스: dịch vụ. 신청하다: đăng ký."
   ],
   [
    "센터",
    "sen-teo",
    "trung tâm",
    "서비스 센터에 전화했어요.",
    "Tôi đã gọi điện đến trung tâm dịch vụ.",
    "sơ-bi-sư sen-tơ-ê chơn-hoa-he-ssơ-yo.",
    "서비스: dịch vụ. 센터: trung tâm. 전화하다: gọi điện."
   ],
   [
    "안",
    "an",
    "không (phó từ phủ định)",
    "이 음식은 안 매워요.",
    "Món ăn này không cay.",
    "i ưm-si-gưn an me-ơ-yo.",
    "이: này. 음식: món ăn, thức ăn. 안: không. 맵다: cay."
   ]
  ],
  "sukhoe": [
   [
    "헬스",
    "hel-seu",
    "tập gym, thể hình",
    "저는 매일 헬스를 해요.",
    "Tôi tập gym mỗi ngày.",
    "chơ-nưn me-il hel-sư-rưl he-yo.",
    "저: tôi. 매일: mỗi ngày. 헬스: tập gym. 하다: làm, tập."
   ],
   [
    "기구",
    "gi-gu",
    "dụng cụ, thiết bị",
    "이 기구는 무거워요.",
    "Dụng cụ này nặng.",
    "i gi-gu-nưn mu-gơ-oơ-yo.",
    "이: này. 기구: dụng cụ. 무겁다: nặng."
   ],
   [
    "서비스",
    "seo-bi-seu",
    "giao bóng (thể thao)",
    "테니스 경기에서 서비스를 잘해야 해요.",
    "Trong trận tennis phải giao bóng tốt.",
    "the-ni-sư kyơng-gi-e-sơ sơ-bi-sư-rưl cha-re-ya he-yo.",
    "테니스: tennis. 경기: trận đấu. 서비스: giao bóng. 잘하다: làm tốt."
   ]
  ],
  "dulich": [
   [
    "불꽃",
    "bul-kkot",
    "pháo hoa",
    "밤에 불꽃이 아름다워요.",
    "Ban đêm pháo hoa rất đẹp.",
    "bam-e bul-ko-chi a-rưm-ta-wo-yo.",
    "밤: đêm. 불꽃: pháo hoa. 아름답다: đẹp."
   ]
  ],
  "dongtu": [
   [
    "싸다",
    "ssa-da",
    "đóng gói, gói lại",
    "여행 전에 짐을 쌌어요.",
    "Trước chuyến du lịch tôi đã đóng gói hành lý.",
    "yơ-heng chơ-ne chi-mưl ssa-ssơ-yo.",
    "여행: du lịch. 전: trước. 짐: hành lý. 싸다: đóng gói, gói lại."
   ]
  ],
  "dilam": [
   [
    "일",
    "il",
    "việc, công việc",
    "오늘 할 일이 많아요.",
    "Hôm nay tôi có nhiều việc phải làm.",
    "ô-nưl hal i-ri ma-na-yo.",
    "오늘: hôm nay. 하다: làm. 일: việc, công việc. 많다: nhiều."
   ]
  ],
  "bangso": [
   [
    "일",
    "il",
    "một (số Hán)",
    "일 년 동안 한국어를 공부했어요.",
    "Tôi đã học tiếng Hàn trong một năm.",
    "il nyơn đong-an han-gu-gơ-rưl kong-bu-he-ssơ-yo.",
    "일: một (số Hán). 년: năm. 동안: trong khoảng. 한국어: tiếng Hàn. 공부하다: học."
   ]
  ]
 },
 "addRefs": [
  [
   "dilam",
   "방법",
   "phương pháp/cách thức"
  ],
  [
   "dilam",
   "생활",
   "cuộc sống, sinh hoạt"
  ],
  [
   "dilam",
   "시간",
   "thời gian/giờ (khoảng)"
  ],
  [
   "dilam",
   "일",
   "việc, công việc"
  ],
  [
   "dilam",
   "중",
   "trong lúc, đang; trong số"
  ],
  [
   "doan",
   "베트남",
   "Việt Nam"
  ],
  [
   "doan",
   "생일",
   "sinh nhật"
  ],
  [
   "doan",
   "식사",
   "bữa ăn, việc ăn uống"
  ],
  [
   "doan",
   "아침",
   "buổi sáng"
  ],
  [
   "doan",
   "음식",
   "món ăn, thức ăn"
  ],
  [
   "doan",
   "저녁",
   "buổi tối/bữa tối"
  ],
  [
   "doan",
   "한국",
   "Hàn Quốc"
  ],
  [
   "dongtu",
   "기타",
   "đàn guitar"
  ],
  [
   "dongtu",
   "노래",
   "bài hát"
  ],
  [
   "dongtu",
   "머리",
   "đầu"
  ],
  [
   "dongtu",
   "문",
   "cửa"
  ],
  [
   "dongtu",
   "스키",
   "môn trượt tuyết, ván trượt tuyết"
  ],
  [
   "dongtu",
   "싸다",
   "đóng gói, gói lại"
  ],
  [
   "dongtu",
   "일찍",
   "sớm"
  ],
  [
   "dongtu",
   "잘",
   "tốt, giỏi"
  ],
  [
   "dulich",
   "가방",
   "cặp sách"
  ],
  [
   "dulich",
   "계획",
   "kế hoạch"
  ],
  [
   "dulich",
   "등산",
   "leo núi"
  ],
  [
   "dulich",
   "모임",
   "buổi họp, buổi tụ họp"
  ],
  [
   "dulich",
   "미술",
   "mỹ thuật; môn mỹ thuật"
  ],
  [
   "dulich",
   "불꽃",
   "pháo hoa"
  ],
  [
   "dulich",
   "비행기",
   "máy bay"
  ],
  [
   "dulich",
   "사진",
   "ảnh, bức ảnh"
  ],
  [
   "dulich",
   "심사",
   "việc kiểm tra, xét duyệt (xuất nhập cảnh)"
  ],
  [
   "dulich",
   "전시",
   "triển lãm"
  ],
  [
   "dulich",
   "표",
   "vé"
  ],
  [
   "giadinh",
   "선물",
   "quà tặng"
  ],
  [
   "giadinh",
   "파티",
   "bữa tiệc"
  ],
  [
   "giaothong",
   "반대",
   "ngược lại, phía đối diện"
  ],
  [
   "giaothong",
   "앞",
   "phía trước"
  ],
  [
   "giaothong",
   "카드",
   "thẻ"
  ],
  [
   "muasam",
   "무료",
   "miễn phí (thân mật hơn là 공짜)"
  ],
  [
   "muasam",
   "배송",
   "giao hàng"
  ],
  [
   "muasam",
   "새",
   "mới (đứng trước danh từ)"
  ],
  [
   "muasam",
   "카드",
   "thẻ"
  ],
  [
   "muasam",
   "회원",
   "hội viên, thành viên"
  ],
  [
   "quanan",
   "같이",
   "cùng nhau, cùng với"
  ],
  [
   "quanan",
   "기본",
   "cơ bản, căn bản"
  ],
  [
   "quanan",
   "더",
   "thêm; hơn"
  ],
  [
   "quanan",
   "앱",
   "ứng dụng (app)"
  ],
  [
   "quanan",
   "양",
   "lượng, phần (ăn)"
  ],
  [
   "quanan",
   "어플",
   "ứng dụng (app)"
  ],
  [
   "quanan",
   "예약",
   "đặt trước, đặt chỗ"
  ],
  [
   "quanan",
   "요리",
   "món ăn; việc nấu ăn"
  ],
  [
   "quanan",
   "용기",
   "hộp đựng, đồ chứa"
  ],
  [
   "quanan",
   "음식",
   "món ăn, thức ăn"
  ],
  [
   "quanan",
   "창가",
   "cạnh cửa sổ"
  ],
  [
   "quanan",
   "첫",
   "đầu tiên"
  ],
  [
   "quanan",
   "혼자",
   "một mình"
  ],
  [
   "sukhoe",
   "기구",
   "dụng cụ, thiết bị"
  ],
  [
   "sukhoe",
   "정기",
   "định kỳ"
  ],
  [
   "sukhoe",
   "준비",
   "sự chuẩn bị"
  ],
  [
   "sukhoe",
   "헬스",
   "tập gym, thể hình"
  ],
  [
   "thoigian",
   "휴식",
   "sự nghỉ ngơi"
  ],
  [
   "tien",
   "전기",
   "điện"
  ],
  [
   "topik1",
   "검진",
   "khám sức khỏe"
  ],
  [
   "topik1",
   "교환",
   "đổi hàng; trao đổi"
  ],
  [
   "topik1",
   "기구",
   "dụng cụ, thiết bị"
  ],
  [
   "topik1",
   "나르다",
   "bưng bê, chuyển (đồ)"
  ],
  [
   "topik1",
   "단품",
   "món lẻ (không theo suất)"
  ],
  [
   "topik1",
   "대출",
   "khoản vay"
  ],
  [
   "topik1",
   "동아리",
   "câu lạc bộ (trong trường)"
  ],
  [
   "topik1",
   "뚫리다",
   "được thông, thông thoáng"
  ],
  [
   "topik1",
   "말하기",
   "kỹ năng nói"
  ],
  [
   "topik1",
   "미술",
   "mỹ thuật; môn mỹ thuật"
  ],
  [
   "topik1",
   "반대",
   "ngược lại, phía đối diện"
  ],
  [
   "topik1",
   "방과",
   "lúc tan học, sau giờ học"
  ],
  [
   "topik1",
   "보조",
   "dự phòng, bổ trợ"
  ],
  [
   "topik1",
   "보충",
   "sự bổ sung; buổi học bù"
  ],
  [
   "topik1",
   "불꽃",
   "pháo hoa"
  ],
  [
   "topik1",
   "사무소",
   "văn phòng, ban quản lý"
  ],
  [
   "topik1",
   "서비스",
   "dịch vụ"
  ],
  [
   "topik1",
   "세트",
   "phần ăn theo bộ (set)"
  ],
  [
   "topik1",
   "센터",
   "trung tâm"
  ],
  [
   "topik1",
   "시키다",
   "gọi (món ăn), đặt"
  ],
  [
   "topik1",
   "심사",
   "việc kiểm tra, xét duyệt (xuất nhập cảnh)"
  ],
  [
   "topik1",
   "싸다",
   "đóng gói, gói lại"
  ],
  [
   "topik1",
   "안",
   "không (phó từ phủ định)"
  ],
  [
   "topik1",
   "안주",
   "đồ nhắm"
  ],
  [
   "topik1",
   "언어",
   "ngôn ngữ"
  ],
  [
   "topik1",
   "옛날",
   "ngày xưa"
  ],
  [
   "topik1",
   "오렌지",
   "cam"
  ],
  [
   "topik1",
   "용기",
   "hộp đựng, đồ chứa"
  ],
  [
   "topik1",
   "음식물",
   "thức ăn, thực phẩm"
  ],
  [
   "topik1",
   "일",
   "một (số Hán)"
  ],
  [
   "topik1",
   "일",
   "việc, công việc"
  ],
  [
   "topik1",
   "적다",
   "ít"
  ],
  [
   "topik1",
   "주스",
   "nước ép"
  ],
  [
   "topik1",
   "지하",
   "dưới lòng đất, tầng hầm"
  ],
  [
   "topik1",
   "짓다",
   "xây, làm, nấu (cơm)"
  ],
  [
   "topik1",
   "청소",
   "việc dọn dẹp, vệ sinh"
  ],
  [
   "topik1",
   "출국",
   "xuất cảnh"
  ],
  [
   "topik1",
   "출근",
   "đi làm (đến công ty)"
  ],
  [
   "topik1",
   "코스",
   "suất ăn theo món; khóa học"
  ],
  [
   "topik1",
   "포장",
   "đóng gói, mang về"
  ],
  [
   "topik1",
   "헬스",
   "tập gym, thể hình"
  ],
  [
   "topik1",
   "후",
   "sau (thời điểm)"
  ],
  [
   "topik1",
   "휴게",
   "nghỉ ngơi, giải lao"
  ],
  [
   "truonghoc",
   "강의",
   "bài giảng, giờ giảng"
  ],
  [
   "truonghoc",
   "교환",
   "đổi hàng; trao đổi"
  ],
  [
   "truonghoc",
   "기간",
   "thời hạn, khoảng thời gian"
  ],
  [
   "truonghoc",
   "대출",
   "khoản vay"
  ],
  [
   "truonghoc",
   "대회",
   "đại hội/cuộc thi"
  ],
  [
   "truonghoc",
   "방과",
   "lúc tan học, sau giờ học"
  ],
  [
   "truonghoc",
   "범위",
   "phạm vi"
  ],
  [
   "truonghoc",
   "보충",
   "sự bổ sung; buổi học bù"
  ],
  [
   "truonghoc",
   "사진",
   "ảnh, bức ảnh"
  ],
  [
   "truonghoc",
   "시간",
   "thời gian/giờ (khoảng)"
  ],
  [
   "truonghoc",
   "식당",
   "quán ăn/nhà hàng"
  ],
  [
   "truonghoc",
   "앞",
   "phía trước"
  ],
  [
   "truonghoc",
   "언어",
   "ngôn ngữ"
  ],
  [
   "truonghoc",
   "온라인",
   "trực tuyến, online"
  ],
  [
   "truonghoc",
   "요리",
   "món ăn; việc nấu ăn"
  ],
  [
   "truonghoc",
   "축제",
   "lễ hội"
  ],
  [
   "truonghoc",
   "후",
   "sau (thời điểm)"
  ],
  [
   "tt_trangthai",
   "적다",
   "ít"
  ]
 ],
 "keep": [
  [
   "아이를 가지다",
   "mang thai, có thai",
   "fixed"
  ],
  [
   "교장 선생님",
   "hiệu trưởng",
   "lexicalized"
  ],
  [
   "몇 학년",
   "khối lớp mấy, học lớp mấy",
   "number-time"
  ],
  [
   "백 점",
   "100 điểm",
   "number-time"
  ],
  [
   "잘 보다",
   "làm bài thi tốt",
   "fixed"
  ],
  [
   "맵지 않다",
   "không cay",
   "grammar"
  ],
  [
   "영업 시간",
   "giờ mở cửa (biển hiệu hay viết liền 영업시간)",
   "lexicalized"
  ],
  [
   "입맛에 맞다",
   "hợp khẩu vị",
   "fixed"
  ],
  [
   "줄을 서다",
   "xếp hàng",
   "fixed"
  ],
  [
   "브레이크 타임",
   "giờ nghỉ giữa ca của quán",
   "lexicalized"
  ],
  [
   "먹어 보다",
   "ăn thử",
   "grammar"
  ],
  [
   "아이스 아메리카노",
   "americano đá",
   "lexicalized"
  ],
  [
   "마실 것",
   "đồ uống, thứ để uống",
   "grammar"
  ],
  [
   "입맛에 안 맞다",
   "không hợp khẩu vị",
   "fixed"
  ],
  [
   "입어 보다",
   "mặc thử",
   "grammar"
  ],
  [
   "장을 보다",
   "đi chợ mua đồ",
   "fixed"
  ],
  [
   "길이 막히다",
   "tắc đường",
   "fixed"
  ],
  [
   "갈증 나다",
   "khát nước",
   "fixed"
  ],
  [
   "감기에 걸리다",
   "bị cảm",
   "fixed"
  ],
  [
   "목이 마르다",
   "khát nước",
   "fixed"
  ],
  [
   "열이 나다",
   "bị sốt",
   "fixed"
  ],
  [
   "머무를 곳",
   "nơi dừng chân, chỗ ở lại",
   "grammar"
  ],
  [
   "구십 점",
   "90 điểm",
   "number-time"
  ],
  [
   "네 개",
   "bốn cái",
   "number-time"
  ],
  [
   "네 명",
   "bốn người",
   "number-time"
  ],
  [
   "네 번",
   "bốn lần",
   "number-time"
  ],
  [
   "다섯 개",
   "năm cái",
   "number-time"
  ],
  [
   "다섯 명",
   "năm người",
   "number-time"
  ],
  [
   "다섯 번",
   "năm lần",
   "number-time"
  ],
  [
   "두 개",
   "hai cái",
   "number-time"
  ],
  [
   "두 곳",
   "hai nơi",
   "number-time"
  ],
  [
   "두 명",
   "hai người",
   "number-time"
  ],
  [
   "두 번",
   "hai lần",
   "number-time"
  ],
  [
   "두 사람",
   "hai người",
   "number-time"
  ],
  [
   "두 살",
   "hai tuổi",
   "number-time"
  ],
  [
   "두 장",
   "hai tờ, hai tấm, hai vé",
   "number-time"
  ],
  [
   "두 줄",
   "hai hàng, hai dòng",
   "number-time"
  ],
  [
   "몇 도",
   "mấy độ",
   "number-time"
  ],
  [
   "몇 명",
   "mấy người",
   "number-time"
  ],
  [
   "몇 번",
   "mấy lần",
   "number-time"
  ],
  [
   "몇 살",
   "bao nhiêu tuổi",
   "number-time"
  ],
  [
   "몇 층",
   "tầng mấy",
   "number-time"
  ],
  [
   "삼 층",
   "tầng ba",
   "number-time"
  ],
  [
   "세 개",
   "ba cái",
   "number-time"
  ],
  [
   "세 명",
   "ba người",
   "number-time"
  ],
  [
   "세 번",
   "ba lần",
   "number-time"
  ],
  [
   "스물세 살",
   "hai mươi ba tuổi",
   "number-time"
  ],
  [
   "열 명",
   "mười người",
   "number-time"
  ],
  [
   "열 살",
   "mười tuổi",
   "number-time"
  ],
  [
   "칠십오 점",
   "75 điểm",
   "number-time"
  ],
  [
   "팔십오 점",
   "85 điểm",
   "number-time"
  ],
  [
   "표 한 장",
   "một vé",
   "number-time"
  ],
  [
   "한 개",
   "một cái",
   "number-time"
  ],
  [
   "한 곳",
   "một nơi",
   "number-time"
  ],
  [
   "한 권",
   "một quyển",
   "number-time"
  ],
  [
   "한 마리",
   "một con",
   "number-time"
  ],
  [
   "한 명",
   "một người",
   "number-time"
  ],
  [
   "한 번",
   "một lần",
   "number-time"
  ],
  [
   "한 병",
   "một chai",
   "number-time"
  ],
  [
   "한 잔",
   "một ly/cốc",
   "number-time"
  ],
  [
   "한 장",
   "một tờ, một tấm",
   "number-time"
  ],
  [
   "가져다 주다",
   "mang đến cho",
   "grammar"
  ],
  [
   "갖다 주다",
   "mang đến cho (văn nói)",
   "grammar"
  ],
  [
   "고장 나다",
   "bị hỏng, hỏng",
   "fixed"
  ],
  [
   "두고 오다",
   "để quên (rồi đến)",
   "fixed"
  ],
  [
   "말을 걸다",
   "bắt chuyện",
   "fixed"
  ],
  [
   "반겨 주다",
   "mừng rỡ đón chào",
   "grammar"
  ],
  [
   "받아 두다",
   "hứng trữ sẵn",
   "grammar"
  ],
  [
   "신어 보다",
   "thử đi (giày)",
   "grammar"
  ],
  [
   "알려 주다",
   "cho biết, chỉ cho",
   "grammar"
  ],
  [
   "잘 지내다",
   "sống tốt, vẫn khỏe",
   "fixed"
  ],
  [
   "이번 주",
   "tuần này",
   "number-time"
  ],
  [
   "이번 달",
   "tháng này",
   "number-time"
  ],
  [
   "다음 주",
   "tuần sau",
   "number-time"
  ],
  [
   "다음 달",
   "tháng sau",
   "number-time"
  ],
  [
   "다음 해",
   "năm sau",
   "number-time"
  ],
  [
   "밤 열두 시",
   "12 giờ đêm",
   "number-time"
  ],
  [
   "그 후",
   "sau đó",
   "number-time"
  ],
  [
   "그리고 나서",
   "sau đó, rồi",
   "grammar"
  ],
  [
   "내일 오후",
   "chiều mai",
   "number-time"
  ],
  [
   "네 시",
   "bốn giờ",
   "number-time"
  ],
  [
   "네 시간",
   "bốn tiếng",
   "number-time"
  ],
  [
   "다섯 시",
   "năm giờ",
   "number-time"
  ],
  [
   "다음 날",
   "ngày hôm sau",
   "number-time"
  ],
  [
   "다음 주 금요일",
   "thứ Sáu tuần sau",
   "number-time"
  ],
  [
   "다음 주말",
   "cuối tuần sau",
   "number-time"
  ],
  [
   "두 달",
   "hai tháng",
   "number-time"
  ],
  [
   "두 시",
   "hai giờ",
   "number-time"
  ],
  [
   "두 시 반",
   "hai giờ rưỡi",
   "number-time"
  ],
  [
   "두 시간",
   "hai tiếng",
   "number-time"
  ],
  [
   "몇 시",
   "mấy giờ",
   "number-time"
  ],
  [
   "몇 월",
   "tháng mấy",
   "number-time"
  ],
  [
   "사십오 분",
   "bốn mươi lăm phút",
   "number-time"
  ],
  [
   "삼 월",
   "tháng ba",
   "number-time"
  ],
  [
   "삼 일",
   "ba ngày",
   "number-time"
  ],
  [
   "삼십 분",
   "ba mươi phút",
   "number-time"
  ],
  [
   "세 시",
   "ba giờ",
   "number-time"
  ],
  [
   "세 시간",
   "ba tiếng, ba giờ (khoảng thời gian)",
   "number-time"
  ],
  [
   "식사 전",
   "trước bữa ăn",
   "number-time"
  ],
  [
   "십 분",
   "mười phút",
   "number-time"
  ],
  [
   "아홉 시",
   "chín giờ",
   "number-time"
  ],
  [
   "여덟 시",
   "tám giờ",
   "number-time"
  ],
  [
   "여섯 시",
   "sáu giờ",
   "number-time"
  ],
  [
   "열 시",
   "mười giờ",
   "number-time"
  ],
  [
   "열두 시",
   "mười hai giờ",
   "number-time"
  ],
  [
   "열한 시",
   "mười một giờ",
   "number-time"
  ],
  [
   "오 일",
   "năm ngày",
   "number-time"
  ],
  [
   "오늘 저녁",
   "tối nay",
   "number-time"
  ],
  [
   "오후 여섯 시",
   "sáu giờ chiều",
   "number-time"
  ],
  [
   "이 년",
   "hai năm",
   "number-time"
  ],
  [
   "이번 주말",
   "cuối tuần này",
   "number-time"
  ],
  [
   "일 년",
   "một năm",
   "number-time"
  ],
  [
   "일곱 시",
   "bảy giờ",
   "number-time"
  ],
  [
   "일곱 시 반",
   "bảy giờ rưỡi",
   "number-time"
  ],
  [
   "하루 종일",
   "cả ngày",
   "number-time"
  ],
  [
   "한 달",
   "một tháng",
   "number-time"
  ],
  [
   "한 시",
   "một giờ",
   "number-time"
  ],
  [
   "한 시간",
   "một tiếng (khoảng thời gian)",
   "number-time"
  ],
  [
   "한 주",
   "một tuần",
   "number-time"
  ],
  [
   "삼 년",
   "ba năm",
   "number-time"
  ],
  [
   "구십만 원",
   "900.000 won",
   "number-time"
  ],
  [
   "만 원",
   "mười nghìn won",
   "number-time"
  ],
  [
   "백 원",
   "trăm won",
   "number-time"
  ],
  [
   "백만 원",
   "1.000.000 won",
   "number-time"
  ],
  [
   "사만 오천 원",
   "45.000 won",
   "number-time"
  ],
  [
   "사만 원",
   "40.000 won",
   "number-time"
  ],
  [
   "사십만 원",
   "400.000 won",
   "number-time"
  ],
  [
   "삼만 원",
   "30.000 won",
   "number-time"
  ],
  [
   "삼천 원",
   "3.000 won",
   "number-time"
  ],
  [
   "오만 원",
   "năm mươi nghìn won",
   "number-time"
  ],
  [
   "오십만 원",
   "500.000 won",
   "number-time"
  ],
  [
   "오천 원",
   "5.000 won",
   "number-time"
  ],
  [
   "육만 원",
   "60.000 won",
   "number-time"
  ],
  [
   "이천 원",
   "2.000 won",
   "number-time"
  ],
  [
   "천 원",
   "một nghìn won",
   "number-time"
  ],
  [
   "천 원짜리",
   "tờ 1.000 won",
   "number-time"
  ],
  [
   "칠십만 원",
   "700.000 won",
   "number-time"
  ],
  [
   "팔십만 원",
   "800.000 won",
   "number-time"
  ],
  [
   "보고 싶다",
   "nhớ, muốn gặp",
   "grammar"
  ],
  [
   "마음에 들다",
   "ưng ý, hài lòng",
   "fixed"
  ],
  [
   "-(으)ㄴ 후에",
   "sau khi ...",
   "grammar"
  ],
  [
   "-(으)ㄹ 겁니다",
   "sẽ ... (tương lai)",
   "grammar"
  ],
  [
   "-(으)ㄹ 것 같다",
   "hình như sẽ ... (dự đoán)",
   "grammar"
  ],
  [
   "-(으)ㄹ 때",
   "khi, lúc ...",
   "grammar"
  ],
  [
   "-(으)ㄹ 수 있다",
   "có thể ...",
   "grammar"
  ],
  [
   "-(으)ㄹ 줄 알다",
   "biết (làm) ...",
   "grammar"
  ],
  [
   "-(으)려고 하다",
   "định ...",
   "grammar"
  ],
  [
   "-고 계시다",
   "đang ... (kính ngữ)",
   "grammar"
  ],
  [
   "-고 싶다",
   "muốn ...",
   "grammar"
  ],
  [
   "-기 시작하다",
   "bắt đầu ...",
   "grammar"
  ],
  [
   "-기 전에",
   "trước khi ...",
   "grammar"
  ],
  [
   "-기로 하다",
   "quyết định ...",
   "grammar"
  ],
  [
   "-기에 좋다",
   "tiện, tốt cho việc ...",
   "grammar"
  ],
  [
   "-는 중에",
   "trong lúc đang ...",
   "grammar"
  ],
  [
   "-아/어 달라고 하다",
   "xin hãy, nhờ (làm cho mình)",
   "grammar"
  ],
  [
   "-아/어 보니까",
   "thử ... thì thấy ...",
   "grammar"
  ],
  [
   "-아/어 본 적이 있다",
   "đã từng ...",
   "grammar"
  ],
  [
   "-아/어 있다",
   "đang ở trạng thái ...",
   "grammar"
  ],
  [
   "-아/어 주세요",
   "hãy ... giúp (nhờ vả)",
   "grammar"
  ],
  [
   "-아/어야 하다",
   "phải ...",
   "grammar"
  ],
  [
   "-지 마세요",
   "đừng ...",
   "grammar"
  ],
  [
   "먹을 수 있다",
   "có thể ăn, ăn được",
   "grammar"
  ],
  [
   "부터 ... 까지",
   "từ ... đến ... (thời gian)",
   "grammar"
  ],
  [
   "사용해도 되다",
   "được phép sử dụng",
   "grammar"
  ],
  [
   "수 있다",
   "có thể",
   "grammar"
  ],
  [
   "에서 ... 까지",
   "từ ... đến ...",
   "grammar"
  ],
  [
   "휴대 전화",
   "điện thoại di động",
   "lexicalized"
  ],
  [
   "-고 나다",
   "sau khi làm xong",
   "grammar"
  ],
  [
   "-다고 하다",
   "dẫn lại lời nói (nói rằng...)",
   "grammar"
  ],
  [
   "키가 크다",
   "cao (người)",
   "fixed"
  ],
  [
   "키가 작다",
   "thấp (người)",
   "fixed"
  ]
 ]
};
