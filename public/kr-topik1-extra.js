// Bổ sung vào topic TOPIK I: 540 từ TOPIK cấp 1–2 thường gặp đã có
// trong các topic khác của app (chọn theo mức độ hay gặp: từ vựng nền tảng
// Kiến thức nền tảng + tần suất xuất hiện trong 696 câu Luyện đề + chủ đề cốt lõi).
// Chỉ là THAM CHIẾU [topicId, kr] tới từ gốc — nghĩa/phiên âm/ví dụ dùng chung
// một bản duy nhất, và trạng thái "đã học" đồng bộ xuyên topic theo định danh từ.
// Không thêm từ mới hoàn toàn; kho từ duy nhất không đổi.
(function () {
  window.KR_TOPIK1_EXTRA = [
    // Gia đình: 32 từ
    ["giadinh", "가족"], ["giadinh", "동생"], ["giadinh", "부모님"], ["giadinh", "어머니"], ["giadinh", "생일"], ["giadinh", "어린이"],
    ["giadinh", "할머니"], ["giadinh", "명"], ["giadinh", "어른"], ["giadinh", "형"], ["giadinh", "나이"], ["giadinh", "아버지"],
    ["giadinh", "엄마"], ["giadinh", "오빠"], ["giadinh", "할아버지"], ["giadinh", "결혼하다"], ["giadinh", "남편"], ["giadinh", "누나"],
    ["giadinh", "딸"], ["giadinh", "사촌"], ["giadinh", "살"], ["giadinh", "삼촌"], ["giadinh", "아기"], ["giadinh", "아내"],
    ["giadinh", "아들"], ["giadinh", "아빠"], ["giadinh", "언니"], ["giadinh", "이모"], ["giadinh", "아이"], ["giadinh", "키우다"],
    ["giadinh", "도와주다"], ["giadinh", "그립다"],
    // Trường học: 49 từ
    ["truonghoc", "가방"], ["truonghoc", "공부하다"], ["truonghoc", "교실"], ["truonghoc", "단어"], ["truonghoc", "도서관"], ["truonghoc", "선생님"],
    ["truonghoc", "수업"], ["truonghoc", "숙제"], ["truonghoc", "시험"], ["truonghoc", "책"], ["truonghoc", "친구"], ["truonghoc", "학교"],
    ["truonghoc", "학생"], ["truonghoc", "책상"], ["truonghoc", "질문"], ["truonghoc", "방학"], ["truonghoc", "의자"], ["truonghoc", "이해하다"],
    ["truonghoc", "학원"], ["truonghoc", "기숙사"], ["truonghoc", "대학교"], ["truonghoc", "문제"], ["truonghoc", "발음"], ["truonghoc", "문법"],
    ["truonghoc", "복습하다"], ["truonghoc", "사전"], ["truonghoc", "연필"], ["truonghoc", "합격하다"], ["truonghoc", "공책"], ["truonghoc", "과제"],
    ["truonghoc", "대답"], ["truonghoc", "성적"], ["truonghoc", "시간표"], ["truonghoc", "예습하다"], ["truonghoc", "입학하다"], ["truonghoc", "졸업하다"],
    ["truonghoc", "학년"], ["truonghoc", "외우다"], ["truonghoc", "음악"], ["truonghoc", "종이"], ["truonghoc", "반"], ["truonghoc", "수업료"],
    ["truonghoc", "연습"], ["truonghoc", "운동장"], ["truonghoc", "가위"], ["truonghoc", "문장"], ["truonghoc", "수학"], ["truonghoc", "신청"],
    ["truonghoc", "칠판"],
    // Quán ăn: 30 từ
    ["quanan", "맛있다"], ["quanan", "식당"], ["quanan", "예약하다"], ["quanan", "자리"], ["quanan", "카페"], ["quanan", "비빔밥"],
    ["quanan", "잔"], ["quanan", "떡볶이"], ["quanan", "메뉴"], ["quanan", "물"], ["quanan", "병"], ["quanan", "손님"],
    ["quanan", "계산하다"], ["quanan", "김밥"], ["quanan", "목마르다"], ["quanan", "주문하다"], ["quanan", "반찬"], ["quanan", "요리사"],
    ["quanan", "포장하다"], ["quanan", "배고프다"], ["quanan", "배부르다"], ["quanan", "영수증"], ["quanan", "음료수"], ["quanan", "종업원"],
    ["quanan", "추천하다"], ["quanan", "식사"], ["quanan", "맛"], ["quanan", "배달"], ["quanan", "주문"], ["quanan", "컵"],
    // Đồ ăn: 29 từ
    ["doan", "과일"], ["doan", "맵다"], ["doan", "밥"], ["doan", "커피"], ["doan", "채소"], ["doan", "달다"],
    ["doan", "우유"], ["doan", "김치"], ["doan", "빵"], ["doan", "짜다"], ["doan", "생선"], ["doan", "계란"],
    ["doan", "고기"], ["doan", "닭고기"], ["doan", "돼지고기"], ["doan", "소고기"], ["doan", "김치찌개"], ["doan", "사과"],
    ["doan", "케이크"], ["doan", "설탕"], ["doan", "불고기"], ["doan", "고추장"], ["doan", "냉면"], ["doan", "도시락"],
    ["doan", "된장찌개"], ["doan", "소금"], ["doan", "아이스크림"], ["doan", "조개"], ["doan", "피자"],
    // Đi làm: 32 từ
    ["dilam", "아르바이트"], ["dilam", "컴퓨터"], ["dilam", "회사"], ["dilam", "회의"], ["dilam", "바쁘다"], ["dilam", "사무실"],
    ["dilam", "월급"], ["dilam", "이메일"], ["dilam", "일하다"], ["dilam", "경찰"], ["dilam", "면접"], ["dilam", "배우"],
    ["dilam", "출근하다"], ["dilam", "휴가"], ["dilam", "동료"], ["dilam", "소방관"], ["dilam", "직업"], ["dilam", "직원"],
    ["dilam", "가수"], ["dilam", "공무원"], ["dilam", "기자"], ["dilam", "사장님"], ["dilam", "상사"], ["dilam", "업무"],
    ["dilam", "전화기"], ["dilam", "점원"], ["dilam", "퇴근하다"], ["dilam", "회사원"], ["dilam", "회의실"], ["dilam", "확인하다"],
    ["dilam", "문자"], ["dilam", "연락"],
    // Mua sắm: 32 từ
    ["muasam", "가격"], ["muasam", "시장"], ["muasam", "신발"], ["muasam", "싸다"], ["muasam", "옷"], ["muasam", "가게"],
    ["muasam", "비싸다"], ["muasam", "물건"], ["muasam", "운동화"], ["muasam", "백화점"], ["muasam", "현금"], ["muasam", "개"],
    ["muasam", "모자"], ["muasam", "할인"], ["muasam", "값"], ["muasam", "입어 보다"], ["muasam", "계산대"], ["muasam", "바지"],
    ["muasam", "쇼핑하다"], ["muasam", "교환하다"], ["muasam", "신용카드"], ["muasam", "치마"], ["muasam", "크기"], ["muasam", "품절"],
    ["muasam", "화장품"], ["muasam", "환불하다"], ["muasam", "장갑"], ["muasam", "마트"], ["muasam", "목도리"], ["muasam", "봉투"],
    ["muasam", "빵집"], ["muasam", "탈의실"],
    // Thời tiết & thiên nhiên: 28 từ
    ["thoitiet", "날씨"], ["thoitiet", "눈"], ["thoitiet", "따뜻하다"], ["thoitiet", "비"], ["thoitiet", "우산"], ["thoitiet", "춥다"],
    ["thoitiet", "겨울"], ["thoitiet", "시원하다"], ["thoitiet", "덥다"], ["thoitiet", "바람"], ["thoitiet", "가을"], ["thoitiet", "봄"],
    ["thoitiet", "여름"], ["thoitiet", "맑다"], ["thoitiet", "구름"], ["thoitiet", "건조하다"], ["thoitiet", "기온"], ["thoitiet", "소나기"],
    ["thoitiet", "습하다"], ["thoitiet", "안개"], ["thoitiet", "온도"], ["thoitiet", "일기예보"], ["thoitiet", "태풍"], ["thoitiet", "흐리다"],
    ["thoitiet", "환경"], ["thoitiet", "공기"], ["thoitiet", "그치다"], ["thoitiet", "단풍"],
    // Giao thông: 30 từ
    ["giaothong", "버스"], ["giaothong", "자전거"], ["giaothong", "지하철"], ["giaothong", "표"], ["giaothong", "기차"], ["giaothong", "길"],
    ["giaothong", "역"], ["giaothong", "비행기"], ["giaothong", "지하철역"], ["giaothong", "택시"], ["giaothong", "운전하다"], ["giaothong", "주차장"],
    ["giaothong", "길이 막히다"], ["giaothong", "내리다"], ["giaothong", "신호등"], ["giaothong", "자동차"], ["giaothong", "정류장"], ["giaothong", "도착"],
    ["giaothong", "출발"], ["giaothong", "횡단보도"], ["giaothong", "갈아타다"], ["giaothong", "거리"], ["giaothong", "교통카드"], ["giaothong", "방향"],
    ["giaothong", "승객"], ["giaothong", "오른쪽"], ["giaothong", "왼쪽"], ["giaothong", "터미널"], ["giaothong", "건너다"], ["giaothong", "첫차"],
    // Sức khỏe: 26 từ
    ["sukhoe", "병원"], ["sukhoe", "쉬다"], ["sukhoe", "아프다"], ["sukhoe", "약"], ["sukhoe", "의사"], ["sukhoe", "약국"],
    ["sukhoe", "열"], ["sukhoe", "감기"], ["sukhoe", "치과"], ["sukhoe", "운동하다"], ["sukhoe", "환자"], ["sukhoe", "간호사"],
    ["sukhoe", "어지럽다"], ["sukhoe", "건강하다"], ["sukhoe", "두통"], ["sukhoe", "복통"], ["sukhoe", "수술"], ["sukhoe", "응급실"],
    ["sukhoe", "입원"], ["sukhoe", "주사"], ["sukhoe", "치통"], ["sukhoe", "퇴원"], ["sukhoe", "퇴원하다"], ["sukhoe", "비타민"],
    ["sukhoe", "스트레스"], ["sukhoe", "안경"],
    // Du lịch: 23 từ
    ["dulich", "바다"], ["dulich", "여행"], ["dulich", "호텔"], ["dulich", "공항"], ["dulich", "산"], ["dulich", "박물관"],
    ["dulich", "짐"], ["dulich", "축제"], ["dulich", "여권"], ["dulich", "강"], ["dulich", "관광객"], ["dulich", "기념품"],
    ["dulich", "섬"], ["dulich", "숙소"], ["dulich", "지도"], ["dulich", "수영장"], ["dulich", "예약"], ["dulich", "즐겁다"],
    ["dulich", "경치"], ["dulich", "동물원"], ["dulich", "벚꽃"], ["dulich", "안내"], ["dulich", "캠핑"],
    // Động từ: 108 từ
    ["dongtu", "가다"], ["dongtu", "만나다"], ["dongtu", "만들다"], ["dongtu", "먹다"], ["dongtu", "받다"], ["dongtu", "배우다"],
    ["dongtu", "보다"], ["dongtu", "사다"], ["dongtu", "쓰다"], ["dongtu", "열다"], ["dongtu", "오다"], ["dongtu", "일어나다"],
    ["dongtu", "읽다"], ["dongtu", "자다"], ["dongtu", "타다"], ["dongtu", "찾다"], ["dongtu", "걷다"], ["dongtu", "마시다"],
    ["dongtu", "모르다"], ["dongtu", "입다"], ["dongtu", "주다"], ["dongtu", "가르치다"], ["dongtu", "듣다"], ["dongtu", "앉다"],
    ["dongtu", "기다리다"], ["dongtu", "알다"], ["dongtu", "말하다"], ["dongtu", "닫다"], ["dongtu", "뛰다"], ["dongtu", "서다"],
    ["dongtu", "걱정하다"], ["dongtu", "입원하다"], ["dongtu", "넣다"], ["dongtu", "보내다"], ["dongtu", "시작하다"], ["dongtu", "연습하다"],
    ["dongtu", "좋아하다"], ["dongtu", "준비하다"], ["dongtu", "신다"], ["dongtu", "하다"], ["dongtu", "끓이다"], ["dongtu", "지키다"],
    ["dongtu", "감사하다"], ["dongtu", "살다"], ["dongtu", "전화하다"], ["dongtu", "끄다"], ["dongtu", "나오다"], ["dongtu", "바뀌다"],
    ["dongtu", "버리다"], ["dongtu", "생기다"], ["dongtu", "씻다"], ["dongtu", "있다"], ["dongtu", "그리다"], ["dongtu", "끝나다"],
    ["dongtu", "나누다"], ["dongtu", "돕다"], ["dongtu", "모으다"], ["dongtu", "바꾸다"], ["dongtu", "열리다"], ["dongtu", "이사하다"],
    ["dongtu", "자르다"], ["dongtu", "청소하다"], ["dongtu", "켜다"], ["dongtu", "가져가다"], ["dongtu", "걸다"], ["dongtu", "굽다"],
    ["dongtu", "남다"], ["dongtu", "내려가다"], ["dongtu", "노력하다"], ["dongtu", "두다"], ["dongtu", "들다"], ["dongtu", "들어가다"],
    ["dongtu", "들어오다"], ["dongtu", "볶다"], ["dongtu", "붙이다"], ["dongtu", "없다"], ["dongtu", "여행하다"], ["dongtu", "오르다"],
    ["dongtu", "옮기다"], ["dongtu", "웃다"], ["dongtu", "이기다"], ["dongtu", "줍다"], ["dongtu", "계속하다"], ["dongtu", "고치다"],
    ["dongtu", "권하다"], ["dongtu", "꺼내다"], ["dongtu", "끼다"], ["dongtu", "노래하다"], ["dongtu", "느끼다"], ["dongtu", "다치다"],
    ["dongtu", "데려오다"], ["dongtu", "돌아가다"], ["dongtu", "돌아오다"], ["dongtu", "드시다"], ["dongtu", "들리다"], ["dongtu", "보이다"],
    ["dongtu", "빌다"], ["dongtu", "사과하다"], ["dongtu", "생각하다"], ["dongtu", "세수하다"], ["dongtu", "수영하다"], ["dongtu", "썰다"],
    ["dongtu", "씹다"], ["dongtu", "올라가다"], ["dongtu", "잊다"], ["dongtu", "잠들다"], ["dongtu", "잡다"], ["dongtu", "즐기다"],
    // Thời gian: 54 từ
    ["thoigian", "걸리다"], ["thoigian", "내일"], ["thoigian", "늦다"], ["thoigian", "매일"], ["thoigian", "먼저"], ["thoigian", "시간"],
    ["thoigian", "아침"], ["thoigian", "어제"], ["thoigian", "오후"], ["thoigian", "일찍"], ["thoigian", "저녁"], ["thoigian", "점심"],
    ["thoigian", "주말"], ["thoigian", "다음 주"], ["thoigian", "밤"], ["thoigian", "일요일"], ["thoigian", "토요일"], ["thoigian", "월요일"],
    ["thoigian", "자주"], ["thoigian", "금요일"], ["thoigian", "오늘"], ["thoigian", "오전"], ["thoigian", "올해"], ["thoigian", "작년"],
    ["thoigian", "지금"], ["thoigian", "번"], ["thoigian", "수요일"], ["thoigian", "시"], ["thoigian", "화요일"], ["thoigian", "내년"],
    ["thoigian", "분"], ["thoigian", "이번 주"], ["thoigian", "지난주"], ["thoigian", "가끔"], ["thoigian", "모레"], ["thoigian", "목요일"],
    ["thoigian", "항상"], ["thoigian", "그제"], ["thoigian", "나중에"], ["thoigian", "휴일"], ["thoigian", "처음"], ["thoigian", "일주일"],
    ["thoigian", "평일"], ["thoigian", "하루"], ["thoigian", "일"], ["thoigian", "마지막으로"], ["thoigian", "계절"], ["thoigian", "반"],
    ["thoigian", "기간"], ["thoigian", "마지막"], ["thoigian", "매주"], ["thoigian", "미루다"], ["thoigian", "사흘"], ["thoigian", "오래"],
    // Tiền & tài sản: 9 từ
    ["tien", "돈"], ["tien", "무료"], ["tien", "세일"], ["tien", "거스름돈"], ["tien", "원"], ["tien", "빌리다"],
    ["tien", "요금"], ["tien", "건물"], ["tien", "월세"],
    // Màu sắc: 3 từ
    ["mausac", "색깔"], ["mausac", "파란색"], ["mausac", "검은색"],
    // Cảm xúc: 28 từ
    ["camxuc", "피곤하다"], ["camxuc", "좋다"], ["camxuc", "감사"], ["camxuc", "기쁨"], ["camxuc", "고맙다"], ["camxuc", "긴장되다"],
    ["camxuc", "무섭다"], ["camxuc", "사랑"], ["camxuc", "지루하다"], ["camxuc", "편안하다"], ["camxuc", "행복하다"], ["camxuc", "걱정되다"],
    ["camxuc", "궁금하다"], ["camxuc", "기쁘다"], ["camxuc", "놀라다"], ["camxuc", "미안하다"], ["camxuc", "반갑다"], ["camxuc", "부끄럽다"],
    ["camxuc", "불안하다"], ["camxuc", "슬프다"], ["camxuc", "슬픔"], ["camxuc", "신나다"], ["camxuc", "심심하다"], ["camxuc", "외롭다"],
    ["camxuc", "우울하다"], ["camxuc", "짜증나다"], ["camxuc", "화나다"], ["camxuc", "희망"],
    // Cơ thể người: 13 từ
    ["cothe", "눈"], ["cothe", "배"], ["cothe", "목"], ["cothe", "머리"], ["cothe", "손"], ["cothe", "다리"],
    ["cothe", "발"], ["cothe", "귀"], ["cothe", "얼굴"], ["cothe", "입"], ["cothe", "코"], ["cothe", "팔"],
    ["cothe", "눈물"],
    // Tính cách: 2 từ
    ["tt_tinhcach", "재미있다"], ["tt_tinhcach", "친절하다"],
    // Ngoại hình: 1 từ
    ["tt_ngoaihinh", "아름답다"],
    // Kích thước & Hình dạng: 2 từ
    ["tt_kichthuoc", "크다"], ["tt_kichthuoc", "두껍다"],
    // Mùi vị: 3 từ
    ["tt_muivi", "쓰다"], ["tt_muivi", "맛없다"], ["tt_muivi", "시다"],
    // Trạng thái & Cảm giác: 5 từ
    ["tt_trangthai", "편하다"], ["tt_trangthai", "필요하다"], ["tt_trangthai", "깨끗하다"], ["tt_trangthai", "시끄럽다"], ["tt_trangthai", "졸리다"],
    // Đồ vật & Giá cả: 1 từ
    ["tt_dovat", "편리하다"],
    // Bổ sung 19/12/2026 từ kr-gloss-words.js: 455 từ TOPIK cấp 1–2
    // (từ gốc TỪ VỰNG MỚI) nằm ở topic khác, tham chiếu sang TOPIK I.
    // Gia đình: 19 từ
    ["giadinh", "고향"], ["giadinh", "남동생"], ["giadinh", "성인"], ["giadinh", "손주"], ["giadinh", "여동생"], ["giadinh", "연세"],
    ["giadinh", "자식"], ["giadinh", "결혼"], ["giadinh", "뵙다"], ["giadinh", "빨래"], ["giadinh", "어르신"], ["giadinh", "옆집"],
    ["giadinh", "인형"], ["giadinh", "자녀"], ["giadinh", "장난감"], ["giadinh", "집주인"], ["giadinh", "초인종"], ["giadinh", "커튼"],
    ["giadinh", "프라이팬"],
    // Trường học: 21 từ
    ["truonghoc", "한국어"], ["truonghoc", "공부"], ["truonghoc", "노트"], ["truonghoc", "교사"], ["truonghoc", "글씨"], ["truonghoc", "대학"],
    ["truonghoc", "소설"], ["truonghoc", "수첩"], ["truonghoc", "암기하다"], ["truonghoc", "자료"], ["truonghoc", "테스트"], ["truonghoc", "펜"],
    ["truonghoc", "학생들"], ["truonghoc", "1급"], ["truonghoc", "발표"], ["truonghoc", "자기소개"], ["truonghoc", "점"], ["truonghoc", "초등학생"],
    ["truonghoc", "강의를 듣다"], ["truonghoc", "수업 시간"], ["truonghoc", "수업을 받다"],
    // Quán ăn: 23 từ
    ["quanan", "인분"], ["quanan", "밥집"], ["quanan", "식사하다"], ["quanan", "웨이터"], ["quanan", "음식점"], ["quanan", "일인분"],
    ["quanan", "주인"], ["quanan", "커피숍"], ["quanan", "2인분"], ["quanan", "배달 어플"], ["quanan", "배달시키다"], ["quanan", "외식하다"],
    ["quanan", "인석"], ["quanan", "차림표"], ["quanan", "창가석"], ["quanan", "첫 손님"], ["quanan", "팬"], ["quanan", "휴무"],
    ["quanan", "세트 메뉴"], ["quanan", "같이 먹다"], ["quanan", "더 주다"], ["quanan", "먹어 보다"], ["quanan", "혼자 먹다"],
    // Đồ ăn: 33 từ
    ["doan", "국"], ["doan", "요리"], ["doan", "게"], ["doan", "물고기"], ["doan", "면"], ["doan", "야채"],
    ["doan", "양"], ["doan", "재료"], ["doan", "요리하다"], ["doan", "음료"], ["doan", "칼"], ["doan", "끓다"],
    ["doan", "땅콩"], ["doan", "상하다"], ["doan", "순한맛"], ["doan", "술"], ["doan", "와사비"], ["doan", "감자튀김"],
    ["doan", "떡국"], ["doan", "마실 것"], ["doan", "밥그릇"], ["doan", "삼각김밥"], ["doan", "수프"], ["doan", "식빵"],
    ["doan", "입맛"], ["doan", "입맛에 안 맞다"], ["doan", "자장면"], ["doan", "짠맛"], ["doan", "짬뽕"], ["doan", "초밥"],
    ["doan", "탕"], ["doan", "통닭"], ["doan", "회"],
    // Đi làm: 21 từ
    ["dilam", "근무하다"], ["dilam", "메일"], ["dilam", "미팅"], ["dilam", "보고"], ["dilam", "보고하다"], ["dilam", "사원"],
    ["dilam", "야근하다"], ["dilam", "직장"], ["dilam", "직장인"], ["dilam", "담당자"], ["dilam", "복사하다"], ["dilam", "사업"],
    ["dilam", "운영하다"], ["dilam", "인쇄하다"], ["dilam", "입사하다"], ["dilam", "전문가"], ["dilam", "진로"], ["dilam", "취업하다"],
    ["dilam", "퇴사"], ["dilam", "프로젝트"], ["dilam", "휴게 시간"],
    // Mua sắm: 20 từ
    ["muasam", "팔다"], ["muasam", "사이즈"], ["muasam", "셔츠"], ["muasam", "온라인"], ["muasam", "쇼핑"], ["muasam", "코트"],
    ["muasam", "구두"], ["muasam", "반지"], ["muasam", "소"], ["muasam", "영업"], ["muasam", "책방"], ["muasam", "티셔츠"],
    ["muasam", "겉옷"], ["muasam", "결제"], ["muasam", "단추"], ["muasam", "소매"], ["muasam", "전단지"], ["muasam", "정장"],
    ["muasam", "할인받다"], ["muasam", "장보다"],
    // Thời tiết & thiên nhiên: 8 từ
    ["thoitiet", "불다"], ["thoitiet", "도"], ["thoitiet", "날씨 예보"], ["thoitiet", "영상"], ["thoitiet", "예보"], ["thoitiet", "천둥소리"],
    ["thoitiet", "추워지다"], ["thoitiet", "추위"],
    // Giao thông: 18 từ
    ["giaothong", "차"], ["giaothong", "교통"], ["giaothong", "열차"], ["giaothong", "환승하다"], ["giaothong", "걸어가다"], ["giaothong", "신호"],
    ["giaothong", "전철"], ["giaothong", "정거장"], ["giaothong", "호선"], ["giaothong", "교통이 혼잡하다"], ["giaothong", "돌다"], ["giaothong", "비행"],
    ["giaothong", "선"], ["giaothong", "일반석"], ["giaothong", "차량"], ["giaothong", "택시비"], ["giaothong", "항공권"], ["giaothong", "환승역"],
    // Sức khỏe: 10 từ
    ["sukhoe", "건강"], ["sukhoe", "잠"], ["sukhoe", "운동"], ["sukhoe", "산책하다"], ["sukhoe", "샤워"], ["sukhoe", "바이러스"],
    ["sukhoe", "병실"], ["sukhoe", "부상"], ["sukhoe", "예방하다"], ["sukhoe", "임신"],
    // Du lịch: 26 từ
    ["dulich", "서울"], ["dulich", "시골"], ["dulich", "부산"], ["dulich", "배낭"], ["dulich", "베트남"], ["dulich", "수하물"],
    ["dulich", "여행객"], ["dulich", "제주도"], ["dulich", "티켓"], ["dulich", "한복"], ["dulich", "관광하다"], ["dulich", "구경"],
    ["dulich", "머무르다"], ["dulich", "바닷가"], ["dulich", "서울시"], ["dulich", "숙박비"], ["dulich", "스키"], ["dulich", "시내"],
    ["dulich", "연극"], ["dulich", "전통"], ["dulich", "절"], ["dulich", "체험"], ["dulich", "파도"], ["dulich", "프랑스"],
    ["dulich", "한강"], ["dulich", "해외"],
    // Bảng số: 33 từ
    ["bangso", "두"], ["bangso", "한"], ["bangso", "세"], ["bangso", "몇"], ["bangso", "하나"], ["bangso", "아홉"],
    ["bangso", "삼십"], ["bangso", "다섯"], ["bangso", "대"], ["bangso", "오"], ["bangso", "권"], ["bangso", "네"],
    ["bangso", "십"], ["bangso", "일곱"], ["bangso", "장"], ["bangso", "둘"], ["bangso", "만"], ["bangso", "삼"],
    ["bangso", "여덟"], ["bangso", "여섯"], ["bangso", "마리"], ["bangso", "백"], ["bangso", "숫자"], ["bangso", "십오"],
    ["bangso", "열다섯"], ["bangso", "열두"], ["bangso", "열한"], ["bangso", "오천"], ["bangso", "이십"], ["bangso", "이십오"],
    ["bangso", "절반"], ["bangso", "킬로그램"], ["bangso", "퍼센트"],
    // Động từ: 106 từ
    ["dongtu", "되다"], ["dongtu", "나다"], ["dongtu", "내다"], ["dongtu", "찍다"], ["dongtu", "드리다"], ["dongtu", "놀다"],
    ["dongtu", "다니다"], ["dongtu", "맞다"], ["dongtu", "잘하다"], ["dongtu", "늘다"], ["dongtu", "감다"], ["dongtu", "부르다"],
    ["dongtu", "가지다"], ["dongtu", "시작되다"], ["dongtu", "잊어버리다"], ["dongtu", "붙다"], ["dongtu", "알리다"], ["dongtu", "이야기하다"],
    ["dongtu", "챙기다"], ["dongtu", "구하다"], ["dongtu", "깨다"], ["dongtu", "달리다"], ["dongtu", "물어보다"], ["dongtu", "어울리다"],
    ["dongtu", "계시다"], ["dongtu", "예매하다"], ["dongtu", "정리하다"], ["dongtu", "통화하다"], ["dongtu", "피다"], ["dongtu", "눕다"],
    ["dongtu", "돌려주다"], ["dongtu", "모이다"], ["dongtu", "보호하다"], ["dongtu", "붓다"], ["dongtu", "상담하다"], ["dongtu", "서명하다"],
    ["dongtu", "선물하다"], ["dongtu", "선택하다"], ["dongtu", "알아듣다"], ["dongtu", "오해하다"], ["dongtu", "울리다"], ["dongtu", "일어서다"],
    ["dongtu", "잃다"], ["dongtu", "재다"], ["dongtu", "절약하다"], ["dongtu", "좋아지다"], ["dongtu", "주의하다"], ["dongtu", "줄다"],
    ["dongtu", "줄이다"], ["dongtu", "지내다"], ["dongtu", "지우다"], ["dongtu", "지치다"], ["dongtu", "치다"], ["dongtu", "풀다"],
    ["dongtu", "피우다"], ["dongtu", "휴식하다"], ["dongtu", "가보다"], ["dongtu", "가져다 주다"], ["dongtu", "갖다 주다"], ["dongtu", "깨지다"],
    ["dongtu", "꿈꾸다"], ["dongtu", "끝내다"], ["dongtu", "나빠지다"], ["dongtu", "대화하다"], ["dongtu", "덮다"], ["dongtu", "데리다"],
    ["dongtu", "등록하다"], ["dongtu", "말씀하다"], ["dongtu", "맡기다"], ["dongtu", "맡다"], ["dongtu", "매다"], ["dongtu", "모자라다"],
    ["dongtu", "목욕하다"], ["dongtu", "묶다"], ["dongtu", "반납하다"], ["dongtu", "벌리다"], ["dongtu", "비다"], ["dongtu", "뽑다"],
    ["dongtu", "신고하다"], ["dongtu", "실수하다"], ["dongtu", "안내하다"], ["dongtu", "안심되다"], ["dongtu", "어기다"], ["dongtu", "유행하다"],
    ["dongtu", "응원하다"], ["dongtu", "의하다"], ["dongtu", "이루다"], ["dongtu", "인사드리다"], ["dongtu", "인정하다"], ["dongtu", "자라다"],
    ["dongtu", "재활용하다"], ["dongtu", "저장하다"], ["dongtu", "전하다"], ["dongtu", "정해지다"], ["dongtu", "조용해지다"], ["dongtu", "존중하다"],
    ["dongtu", "주시다"], ["dongtu", "진행하다"], ["dongtu", "찌다"], ["dongtu", "참가하다"], ["dongtu", "추다"], ["dongtu", "취소되다"],
    ["dongtu", "틀다"], ["dongtu", "표시하다"], ["dongtu", "헤엄치다"], ["dongtu", "효도하다"],
    // Thời gian: 47 từ
    ["thoigian", "아까"], ["thoigian", "다음"], ["thoigian", "이번"], ["thoigian", "때"], ["thoigian", "후에"], ["thoigian", "달"],
    ["thoigian", "날"], ["thoigian", "곧"], ["thoigian", "낮"], ["thoigian", "늦게"], ["thoigian", "전에"], ["thoigian", "중"],
    ["thoigian", "전"], ["thoigian", "늘"], ["thoigian", "매월"], ["thoigian", "오랜"], ["thoigian", "오랜만"], ["thoigian", "오랫동안"],
    ["thoigian", "이제"], ["thoigian", "일정표"], ["thoigian", "잠시"], ["thoigian", "주중"], ["thoigian", "지난해"], ["thoigian", "그때"],
    ["thoigian", "그저께"], ["thoigian", "기한"], ["thoigian", "내내"], ["thoigian", "다음 달"], ["thoigian", "다음 해"], ["thoigian", "때때로"],
    ["thoigian", "밤 열두 시"], ["thoigian", "쉬는 날"], ["thoigian", "알람"], ["thoigian", "어린이날"], ["thoigian", "예전에"], ["thoigian", "이따가"],
    ["thoigian", "정시"], ["thoigian", "제시간"], ["thoigian", "첫날"], ["thoigian", "한번"], ["thoigian", "휴식 시간"], ["thoigian", "끝으로"],
    ["thoigian", "날마다"], ["thoigian", "달마다"], ["thoigian", "주일마다"], ["thoigian", "처음으로"], ["thoigian", "해마다"],
    // Tiền & tài sản: 15 từ
    ["tien", "카드"], ["tien", "얼마"], ["tien", "예금하다"], ["tien", "이체하다"], ["tien", "인출하다"], ["tien", "저축하다"],
    ["tien", "계좌번호"], ["tien", "물건값"], ["tien", "일시불"], ["tien", "잔액"], ["tien", "출금"], ["tien", "돈을 넣다"],
    ["tien", "돈을 바꾸다"], ["tien", "돈을 보내다"], ["tien", "돈을 찾다"],
    // Màu sắc: 11 từ
    ["mausac", "색"], ["mausac", "노랑"], ["mausac", "빨갛다"], ["mausac", "초록"], ["mausac", "파랑"], ["mausac", "까만색"],
    ["mausac", "녹색"], ["mausac", "분홍"], ["mausac", "오렌지색"], ["mausac", "핑크색"], ["mausac", "흰색"],
    // Cảm xúc: 15 từ
    ["camxuc", "화"], ["camxuc", "싫다"], ["camxuc", "기뻐하다"], ["camxuc", "안심하다"], ["camxuc", "긴장하다"], ["camxuc", "만족하다"],
    ["camxuc", "미소"], ["camxuc", "미소 짓다"], ["camxuc", "보고 싶다"], ["camxuc", "실망하다"], ["camxuc", "안심"], ["camxuc", "열정"],
    ["camxuc", "외로움"], ["camxuc", "이별"], ["camxuc", "마음에 들다"],
    // Cơ thể người: 5 từ
    ["cothe", "몸"], ["cothe", "키"], ["cothe", "몸무게"], ["cothe", "고개"], ["cothe", "목소리"],
    // Tính từ · Tính cách: 2 từ
    ["tt_tinhcach", "자연스럽다"], ["tt_tinhcach", "조심스럽다"],
    // Tính từ · Ngoại hình: 1 từ
    ["tt_ngoaihinh", "어리다"],
    // Tính từ · Kích thước & Hình dạng: 1 từ
    ["tt_kichthuoc", "가깝다"],
    // Tính từ · Mùi vị: 1 từ
    ["tt_muivi", "안 맵다"],
    // Tính từ · Trạng thái & Cảm giác: 16 từ
    ["tt_trangthai", "많다"], ["tt_trangthai", "힘들다"], ["tt_trangthai", "강하다"], ["tt_trangthai", "같다"], ["tt_trangthai", "급하다"], ["tt_trangthai", "심하다"],
    ["tt_trangthai", "약하다"], ["tt_trangthai", "충분하다"], ["tt_trangthai", "적당하다"], ["tt_trangthai", "고프다"], ["tt_trangthai", "괜찮다"], ["tt_trangthai", "똑같다"],
    ["tt_trangthai", "이상하다"], ["tt_trangthai", "자유롭다"], ["tt_trangthai", "재미없다"], ["tt_trangthai", "혼잡하다"],
    // Tính từ · Đồ vật & Giá cả: 3 từ
    ["tt_dovat", "미끄럽다"], ["tt_dovat", "파랗다"], ["tt_dovat", "하얗다"],
    // Đợt đồng/trái nghĩa 19/12/2026: 17 từ mới TOPIK 1–2
    ["tien", "물가"],
    ["giaothong", "사고"],
    ["muasam", "휴지통"],
    ["dulich", "노래방"],
    ["dongtu", "적어지다"],
    ["dongtu", "많아지다"],
    ["tt_kichthuoc", "얕다"],
    ["dongtu", "실패하다"],
    ["dongtu", "화해하다"],
    ["dilam", "수출하다"],
    ["thoitiet", "더위"],
    ["muasam", "오프라인"],
    ["tt_tinhcach", "어색하다"],
    ["camxuc", "만남"],
    ["truonghoc", "불합격"],
    ["dulich", "국내"],
    ["tt_tinhcach", "거만하다"],
  ];
})();
