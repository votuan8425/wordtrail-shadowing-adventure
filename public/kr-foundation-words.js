// Từ nền tảng bổ sung cho Kiến thức nền tảng TOPIK I: vị trí, nhà ở cơ bản,
// đơn vị đếm và vài từ cốt lõi còn thiếu trong kho. Gộp vào đúng topic gốc
// trong hoc-tieng-han.html (window.KR_FOUNDATION_WORDS: topicId -> words).
// Mỗi từ có ví dụ + phiên âm ví dụ (hệ Việt) + giải thích từng cụm.
(function () {
  window.KR_FOUNDATION_WORDS = {
    thoigian: [
      { kr: "다음 주", roman: "da-eum ju", vi: "tuần sau", ex: [
        { kr: "다음 주에 시험이 있어요.", vi: "Tuần sau có kỳ thi.", roman: "đa-ưm chu-e si-hơ-mi i-ssơ-yo.", g: "다음 주에: vào tuần sau (다음 주 + 에). 시험이: kỳ thi (시험 + 이). 있어요: có." },
      ] },
      { kr: "번", roman: "beon", vi: "lần (đi với số thuần Hàn: 두 번); số thứ tự (đi với số Hán: 삼 번)", ex: [
        { kr: "두 번 읽었어요.", vi: "Tôi đã đọc hai lần.", roman: "đu bơn il-kơ-ssơ-yo.", g: "두 번: hai lần (두 'hai' + 번 'lần'). 읽었어요: đã đọc (읽다 → 읽었어요)." },
      ] },
    ],
    topik1: [
      { kr: "앞", roman: "ap", vi: "phía trước", ex: [
        { kr: "학교 앞에 은행이 있어요.", vi: "Trước trường có ngân hàng.", roman: "hac-kyo a-phe ưn-heng-i i-ssơ-yo.", g: "학교 앞에: phía trước trường (학교 + 앞 + 에). 은행이: ngân hàng (은행 + 이). 있어요: có." },
      ] },
      { kr: "뒤", roman: "dwi", vi: "phía sau", ex: [
        { kr: "집 뒤에 공원이 있어요.", vi: "Sau nhà có công viên.", roman: "chip đwi-e kong-wơ-ni i-ssơ-yo.", g: "집 뒤에: phía sau nhà (집 + 뒤 + 에). 공원이: công viên (공원 + 이). 있어요: có." },
      ] },
      { kr: "옆", roman: "yeop", vi: "bên cạnh", ex: [
        { kr: "은행 옆에 약국이 있어요.", vi: "Bên cạnh ngân hàng có hiệu thuốc.", roman: "ưn-heng yơ-phe yac-ku-ki i-ssơ-yo.", g: "은행 옆에: bên cạnh ngân hàng (은행 + 옆 + 에). 약국이: hiệu thuốc (약국 + 이). 있어요: có." },
      ] },
      { kr: "안", roman: "an", vi: "bên trong", ex: [
        { kr: "가방 안에 책이 있어요.", vi: "Trong cặp có sách.", roman: "ka-bang a-ne che-ki i-ssơ-yo.", g: "가방 안에: bên trong cặp (가방 + 안 + 에). 책이: sách (책 + 이). 있어요: có." },
      ] },
      { kr: "밖", roman: "bak", vi: "bên ngoài", ex: [
        { kr: "밖에 비가 와요.", vi: "Ngoài trời đang mưa.", roman: "ba-kke bi-ka wa-yo.", g: "밖에: bên ngoài (밖 + 에). 비가: mưa (비 + 가). 와요: đến/rơi (오다 → 와요)." },
      ] },
      { kr: "위", roman: "wi", vi: "phía trên, trên", ex: [
        { kr: "책상 위에 책이 있어요.", vi: "Trên bàn có sách.", roman: "chec-sang wi-e che-ki i-ssơ-yo.", g: "책상 위에: trên bàn (책상 + 위 + 에). 책이: sách (책 + 이). 있어요: có." },
      ] },
      { kr: "아래", roman: "a-rae", vi: "phía dưới, dưới", ex: [
        { kr: "의자 아래에 가방이 있어요.", vi: "Dưới ghế có cặp.", roman: "ưi-cha a-re-e ka-bang-i i-ssơ-yo.", g: "의자 아래에: phía dưới ghế (의자 + 아래 + 에). 가방이: cặp (가방 + 이). 있어요: có." },
      ] },
      { kr: "사이", roman: "sa-i", vi: "ở giữa (hai vật/người)", ex: [
        { kr: "은행과 약국 사이에 카페가 있어요.", vi: "Giữa ngân hàng và hiệu thuốc có quán cà phê.", roman: "ưn-heng-kwa yac-kuc sa-i-e kha-phe-ka i-ssơ-yo.", g: "은행과 약국 사이에: giữa ngân hàng và hiệu thuốc (은행 + 과 + 약국 + 사이 + 에). 카페가: quán cà phê (카페 + 가). 있어요: có." },
      ] },
      { kr: "여기", roman: "yeo-gi", vi: "ở đây (gần người nói)", ex: [
        { kr: "여기에 앉으세요.", vi: "Mời ngồi ở đây.", roman: "yơ-gi-e an-jư-se-yo.", g: "여기에: ở đây (여기 + 에). 앉으세요: mời ngồi (앉다 + 으세요)." },
      ] },
      { kr: "거기", roman: "geo-gi", vi: "ở đó (gần người nghe)", ex: [
        { kr: "거기에 누가 있어요?", vi: "Ở đó có ai vậy?", roman: "kơ-ki-e nu-ka i-ssơ-yo?", g: "거기에: ở đó (거기 + 에). 누가: ai (누구 → 누가). 있어요: có." },
      ] },
      { kr: "저기", roman: "jeo-gi", vi: "ở đằng kia (xa cả hai)", ex: [
        { kr: "저기가 학교예요.", vi: "Đằng kia là trường học.", roman: "chơ-ki-ka hac-kyo-ye-yo.", g: "저기가: đằng kia (저기 + 가). 학교예요: là trường học (학교 + 예요)." },
      ] },
      { kr: "집", roman: "jip", vi: "nhà", ex: [
        { kr: "저는 집에 가요.", vi: "Tôi đi về nhà.", roman: "chơ-nưn chi-be ka-yo.", g: "저는: tôi (저 + 는). 집에: đến/về nhà (집 + 에, đích đến; về nhà khi là nhà mình). 가요: đi (가다 → 가요)." },
      ] },
      { kr: "방", roman: "bang", vi: "phòng", ex: [
        { kr: "방이 커요.", vi: "Phòng to.", roman: "bang-i khơ-yo.", g: "방이: phòng (방 + 이). 커요: to (크다 → 커요; rộng là 넓어요)." },
      ] },
    ],
    giadinh: [
      { kr: "명", roman: "myeong", vi: "người (đơn vị đếm người, đi với số thuần Hàn)", ex: [
        { kr: "우리 가족은 네 명이에요.", vi: "Gia đình tôi có bốn người.", roman: "u-ri ka-cho-kưn ne myơng-i-e-yo.", g: "우리 가족은: gia đình tôi (우리 + 가족 + 은). 네 명이에요: là bốn người (네 'bốn' + 명 'người' + 이에요)." },
      ] },
      { kr: "살", roman: "sal", vi: "tuổi (đơn vị đếm tuổi, đi với số thuần Hàn)", ex: [
        { kr: "동생은 열 살이에요.", vi: "Em tôi mười tuổi.", roman: "đong-seng-ưn yơl sa-ri-e-yo.", g: "동생은: em tôi (동생 + 은). 열 살이에요: mười tuổi (열 'mười' + 살 'tuổi' + 이에요)." },
      ] },
    ],
    muasam: [
      { kr: "개", roman: "gae", vi: "cái, quả (đơn vị đếm đồ vật, đi với số thuần Hàn)", ex: [
        { kr: "사과 세 개 주세요.", vi: "Cho tôi ba quả táo.", roman: "sa-kwa se ke chu-se-yo.", g: "사과: táo. 세 개: ba quả (세 'ba' + 개 'quả'). 주세요: cho tôi xin." },
      ] },
    ],
    quanan: [
      { kr: "잔", roman: "jan", vi: "ly, cốc (đơn vị đếm ly/cốc)", ex: [
        { kr: "커피 한 잔 주세요.", vi: "Cho tôi một ly cà phê.", roman: "khơ-phi han chan chu-se-yo.", g: "커피: cà phê. 한 잔: một ly (한 'một' + 잔 'ly'). 주세요: cho tôi xin." },
      ] },
    ],
    camxuc: [
      { kr: "좋다", roman: "jo-ta", vi: "tốt, đẹp; thích (đi với 이/가)", ex: [
        { kr: "오늘 날씨가 좋아요.", vi: "Hôm nay thời tiết đẹp.", roman: "o-nưl nal-ssi-ka cho-a-yo.", g: "오늘: hôm nay. 날씨가: thời tiết (날씨 + 가). 좋아요: đẹp/tốt (좋다 → 좋아요)." },
        { kr: "저는 커피가 좋아요.", vi: "Tôi thích cà phê.", roman: "chơ-nưn khơ-phi-ka cho-a-yo.", g: "저는: tôi (저 + 는, chủ đề). 커피가: cà phê (커피 + 가). 좋아요: thích (좋다 → 좋아요, đi với 이/가)." },
      ] },
    ],
    sukhoe: [
      { kr: "퇴원하다", roman: "toe-won-ha-da", vi: "xuất viện", ex: [
        { kr: "내일 퇴원해요.", vi: "Ngày mai tôi xuất viện.", roman: "ne-il thwe-wơn-he-yo.", g: "내일: ngày mai. 퇴원해요: xuất viện (퇴원하다 → 퇴원해요)." },
      ] },
    ],
  };
})();
