// "Học kiến thức" guides for shadowing lessons: the most useful / key
// sentences of each lesson, with vocabulary, the main verb and usage notes.
//
// RULES (the user is a Korean teacher and checks accuracy):
// - Every guide sentence's kr + vi must be copied CHARACTER FOR CHARACTER
//   from one line of that lesson in src/data/shadowing-lessons.ts. Never
//   re-translate, never invent a sentence, never guess a meaning.
// - Every vocab word must be an exact substring of that sentence's kr.
// - The verb is the dictionary (base) form + meaning; omit it when the
//   sentence has no clear main verb (e.g. a copula -이에요 sentence).
// - usage is 1–2 lines of Vietnamese: when to use it, which grammar
//   pattern, how polite it is.

export interface GuideVocab {
  word: string;
  meaning: string;
}

export interface GuideVerb {
  form: string;
  meaning: string;
}

export interface GuideSentence {
  kr: string;
  vi: string;
  vocab: GuideVocab[];
  verb?: GuideVerb;
  usage: string;
}

export interface LessonGuide {
  lessonId: string;
  sentences: GuideSentence[];
}

export const SHADOWING_LESSON_GUIDES: Record<string, LessonGuide> = {
  "di-cho": {
    lessonId: "di-cho",
    sentences: [
      {
        kr: "저는 편의점에 가요",
        vi: "Tôi đi cửa hàng tiện lợi.",
        vocab: [{ word: "편의점", meaning: "cửa hàng tiện lợi" }],
        verb: { form: "가다", meaning: "đi" },
        usage:
          "Dùng khi nói mình đi đâu: nơi chốn + -에 + 가다. Đuôi -아요/-어요 (해요체), lịch sự thân mật, dùng với người quen.",
      },
      {
        kr: "저는 편의점을 제일 좋아해요",
        vi: "Tôi thích cửa hàng tiện lợi nhất.",
        vocab: [
          { word: "편의점", meaning: "cửa hàng tiện lợi" },
          { word: "제일", meaning: "nhất, hơn cả" },
        ],
        verb: { form: "좋아하다", meaning: "thích" },
        usage:
          "Mẫu N-을/를 제일 좋아하다: nói thứ mình thích nhất. 제일 = nhất, hơn cả. Đuôi -아요/-어요, lịch sự thân mật.",
      },
      {
        kr: "토마토가 1kg에 5,000원이에요.",
        vi: "Cà chua có giá 5.000 won một kilôgam.",
        vocab: [
          { word: "토마토", meaning: "cà chua" },
          { word: "1kg", meaning: "1 kilôgam" },
          { word: "원", meaning: "won (đơn vị tiền Hàn Quốc)" },
        ],
        usage:
          "Mẫu nói giá ở chợ: món đồ + số lượng-에 + giá + -이에요. Ví dụ: 1kg에 5,000원이에요 = 1 kg giá 5.000 won.",
      },
      {
        kr: "시장에 도착했어요. 시장이에요.",
        vi: "Tôi đã đến chợ. Đây là chợ.",
        vocab: [{ word: "시장", meaning: "chợ" }],
        verb: { form: "도착하다", meaning: "đến, tới (một nơi)" },
        usage:
          "Mẫu N-에 도착하다: đến (nơi nào đó). Dạng quá khứ -았어요/-었어요: 도착했어요 = đã đến. Dùng khi vừa tới chợ, báo cho người đi cùng.",
      },
      {
        kr: "저는 보통 일요일에 장을 봐요.",
        vi: "Mình thường đi chợ mua thực phẩm vào Chủ nhật.",
        vocab: [
          { word: "보통", meaning: "thường, thông thường" },
          { word: "일요일", meaning: "Chủ nhật" },
        ],
        verb: { form: "보다", meaning: "đi chợ mua thực phẩm (trong cụm “장을 보다”)" },
        usage:
          "장을 보다 là cụm cố định: đi chợ mua thực phẩm. Nói về thói quen: 보통 + thời gian-에 + 장을 봐요.",
      },
      {
        kr: "가끔 마트나 시장에 직접 사러 가요.",
        vi: "thỉnh thoảng trực tiếp đến siêu thị hoặc chợ để mua.",
        vocab: [
          { word: "가끔", meaning: "thỉnh thoảng" },
          { word: "마트", meaning: "siêu thị" },
          { word: "시장", meaning: "chợ" },
          { word: "직접", meaning: "trực tiếp" },
        ],
        verb: { form: "가다", meaning: "đi" },
        usage:
          "Mẫu -러 가다: đi để làm gì (사러 가다 = đi để mua). 가끔 = thỉnh thoảng; -나 = hoặc. Dùng khi nói thỉnh thoảng tự mình đi mua đồ.",
      },
      {
        kr: "전통시장에 갈 거예요.",
        vi: "Mình sẽ đến chợ truyền thống.",
        vocab: [{ word: "전통시장", meaning: "chợ truyền thống" }],
        verb: { form: "가다", meaning: "đi" },
        usage:
          "Thì tương lai -ㄹ 거예요: sẽ làm gì (갈 거예요 = sẽ đi). Dùng khi nói kế hoạch sắp tới, lịch sự thân mật.",
      },
      {
        kr: "저 이거 1kg만 주세요.",
        vi: "Cho tôi chỉ 1 kg cái này thôi ạ.",
        vocab: [
          { word: "이거", meaning: "cái này" },
          { word: "1kg", meaning: "1 kilôgam" },
        ],
        verb: { form: "주다", meaning: "cho, đưa" },
        usage:
          "Câu xin mua hàng ở chợ: món đồ + số lượng-만 + 주세요 (chỉ lấy chừng này, xin cho tôi). 주세요 rất lịch sự, dùng với người bán.",
      },
      {
        kr: "현금으로 계산해요.",
        vi: "Mình thanh toán bằng tiền mặt.",
        vocab: [{ word: "현금", meaning: "tiền mặt" }],
        verb: { form: "계산하다", meaning: "thanh toán, tính tiền" },
        usage:
          "N-(으)로: bằng, bằng cách thức nào đó (현금으로 = bằng tiền mặt). 계산하다 = thanh toán. Dùng khi trả tiền ở quầy.",
      },
      {
        kr: "4개는 너무 많아서 2개만 사요.",
        vi: "Bốn quả thì nhiều quá nên mình chỉ mua hai quả.",
        vocab: [
          { word: "너무", meaning: "quá, lắm" },
          { word: "4개", meaning: "4 cái/quả (số + đơn vị đếm 개)" },
        ],
        verb: { form: "사다", meaning: "mua" },
        usage:
          "Mẫu -아서/어서: vì... nên... (많아서 = vì nhiều quá nên...). -만 = chỉ. Dùng khi giải thích chỉ mua ít vì nhiều quá.",
      },
    ],
  },
  "shopping-10": {
    lessonId: "shopping-10",
    sentences: [
      {
        kr: "안녕하세요. 이 도시락 하나 주세요.",
        vi: "Xin chào. Cho tôi một hộp cơm này.",
        vocab: [{ word: "도시락", meaning: "hộp cơm" }, { word: "하나", meaning: "một (cái)" }],
        verb: { form: "주다", meaning: "cho, đưa" },
        usage: "Mẫu -아/어 주세요 dùng để nhờ người bán lấy đồ cho mình, lịch sự thông thường (해요체). Câu mở đầu quen thuộc khi gọi món, mua hàng ở cửa hàng tiện lợi.",
      },
      {
        kr: "네, 어서 오세요. 음료도 같이 계산할까요?",
        vi: "Vâng, chào mừng quý khách. Có tính luôn đồ uống không ạ?",
        vocab: [{ word: "음료", meaning: "đồ uống" }, { word: "같이", meaning: "cùng nhau, luôn" }],
        verb: { form: "계산하다", meaning: "tính tiền" },
        usage: "Nhân viên hỏi khách có muốn tính chung thêm món khác không. Mẫu -(으)ㄹ까요? dùng để đề nghị, hỏi ý đối phương; 해요체 lịch sự.",
      },
      {
        kr: "네, 이 차도 같이 주세요.",
        vi: "Vâng, cho tôi luôn chai trà này.",
        vocab: [{ word: "차", meaning: "trà" }, { word: "같이", meaning: "cùng nhau, luôn" }],
        verb: { form: "주다", meaning: "cho, đưa" },
        usage: "Dùng -도 같이 주세요 để nhờ lấy thêm một món nữa tính chung. Mẫu rất thường dùng khi mua nhiều món ở cửa hàng; 해요체 lịch sự.",
      },
      {
        kr: "네, 모두 팔천 원입니다.",
        vi: "Vâng, tổng cộng là 8.000 won ạ.",
        vocab: [{ word: "모두", meaning: "tất cả, tổng cộng" }, { word: "팔천", meaning: "tám nghìn" }, { word: "원", meaning: "won (đơn vị tiền Hàn Quốc)" }],
        usage: "Nhân viên báo tổng số tiền phải trả. 모두 + số tiền + -입니다 là mẫu câu báo giá chuẩn ở quầy tính tiền; 해요체 lịch sự.",
      },
      {
        kr: "휴대폰으로 결제할게요. 여기 대면 되나요?",
        vi: "Tôi sẽ thanh toán bằng điện thoại. Chạm vào đây là được phải không?",
        vocab: [{ word: "휴대폰", meaning: "điện thoại di động" }, { word: "여기", meaning: "ở đây, chỗ này" }],
        verb: { form: "결제하다", meaning: "thanh toán" },
        usage: "Nói phương thức thanh toán của mình rồi hỏi xác nhận cách làm. -(으)면 되나요? dùng để hỏi 'làm như vậy có được không'; -ㄹ게요 diễn đạt ý định của người nói; 해요체 lịch sự.",
      },
      {
        kr: "어? 사과는 할인 중 아닌가요?",
        vi: "Ơ? Táo không phải đang giảm giá sao ạ?",
        vocab: [{ word: "사과", meaning: "quả táo" }, { word: "할인", meaning: "giảm giá" }],
        verb: { form: "아니다", meaning: "không phải (là)" },
        usage: "Hỏi lại khi thấy giá tính khác với giá ghi trên kệ. Mẫu -은/는 ... 아닌가요? diễn đạt sự ngạc nhiên, ngờ vực một cách lịch sự; 해요체.",
      },
      {
        kr: "그러면 회원 번호를 알려 주세요.",
        vi: "Vậy chị cho tôi xin số hội viên ạ.",
        vocab: [{ word: "회원", meaning: "hội viên, thành viên" }, { word: "번호", meaning: "số (điện thoại, hội viên...)" }],
        verb: { form: "알리다", meaning: "cho biết, báo cho" },
        usage: "Nhân viên nhờ khách cho biết số hội viên để áp dụng giảm giá. Mẫu -아/어 주세요 dùng để nhờ vả lịch sự; 해요체.",
      },
      {
        kr: "피부에 바르는 크림을 사고 싶어요.",
        vi: "Tôi muốn mua kem dưỡng bôi lên da.",
        vocab: [{ word: "피부", meaning: "da" }, { word: "크림", meaning: "kem (dưỡng da)" }],
        verb: { form: "사다", meaning: "mua" },
        usage: "Nói rõ mình muốn mua loại sản phẩm nào, với -는 (바르는) bổ nghĩa cho danh từ 크림. Mẫu -고 싶어요 diễn đạt mong muốn của người nói; 해요체 lịch sự.",
      },
      {
        kr: "예쁘네요. 입어봐도 될까요?",
        vi: "Đẹp đấy. Tôi thử được không ạ?",
        vocab: [{ word: "입어봐도", meaning: "thử mặc (xem sao)" }],
        verb: { form: "입다", meaning: "mặc (quần áo)" },
        usage: "Khen đồ đẹp rồi xin phép thử đồ. Mẫu -아/어 봐도 될까요? dùng để xin phép làm thử việc gì đó; -네요 diễn đạt cảm thán; 해요체 lịch sự.",
      },
      {
        kr: "혹시 나중에 교환할 수 있어요?",
        vi: "Cho hỏi sau này có thể đổi được không ạ?",
        vocab: [{ word: "나중에", meaning: "sau này, lúc sau" }, { word: "교환", meaning: "sự đổi (hàng)" }],
        verb: { form: "교환하다", meaning: "đổi (hàng)" },
        usage: "Hỏi chính sách đổi hàng trước khi mua. Mẫu -(으)ㄹ 수 있어요? hỏi về khả năng; 혹시 làm câu hỏi mềm mại, lịch sự hơn; 해요체.",
      },
    ],
  },
  "ac-store": {
    lessonId: "ac-store",
    sentences: [
      {
        kr: "여기 에어컨 종류가 생각보다 많네.",
        vi: "Ở đây nhiều loại điều hòa hơn mình tưởng nhỉ.",
        vocab: [{ word: "에어컨", meaning: "điều hòa, máy lạnh" }, { word: "종류", meaning: "loại, chủng loại" }, { word: "생각보다", meaning: "hơn (mình) tưởng, hơn dự tính" }],
        usage: "Cảm thán khi thấy nhiều mẫu hơn dự kiến. -네 là đuôi câu cảm thán, thân mật (반말) — câu này hai người đi cùng nói với nhau, không phải nói với nhân viên.",
      },
      {
        kr: "벽걸이로 살까, 스탠드형으로 살까?",
        vi: "Mua loại treo tường hay loại đứng nhỉ?",
        vocab: [{ word: "벽걸이", meaning: "loại treo tường" }, { word: "스탠드형", meaning: "loại đứng (dạng cây đứng)" }],
        verb: { form: "사다", meaning: "mua" },
        usage: "Tự hỏi, bàn bạc giữa hai người đi cùng khi phân vân chọn loại nào. Mẫu -(으)ㄹ까? diễn đạt sự đắn đo, tự hỏi; 반말 thân mật.",
      },
      {
        kr: "안녕하세요, 찾으시는 제품 있으세요?",
        vi: "Xin chào ạ, anh/chị đang tìm sản phẩm nào ạ?",
        vocab: [{ word: "제품", meaning: "sản phẩm" }],
        verb: { form: "찾다", meaning: "tìm" },
        usage: "Câu chào hỏi quen thuộc của nhân viên khi khách bước vào cửa hàng. 찾으시는 là dạng kính ngữ của 찾다; 해요체 lịch sự.",
      },
      {
        kr: "네, 에어컨 보고 있는데요.",
        vi: "Vâng, chúng tôi đang xem điều hòa ạ.",
        vocab: [{ word: "에어컨", meaning: "điều hòa, máy lạnh" }],
        verb: { form: "보다", meaning: "xem" },
        usage: "Trả lời nhân viên rằng mình đang xem hàng. Mẫu -고 있는데요 dùng để nêu tình huống hiện tại, mở đầu cho câu chuyện tiếp theo; 해요체 lịch sự.",
      },
      {
        kr: "스탠드형이랑 차이가 많이 나요?",
        vi: "Khác nhiều so với loại đứng không ạ?",
        vocab: [{ word: "스탠드형", meaning: "loại đứng (dạng cây đứng)" }, { word: "차이", meaning: "sự khác biệt, chênh lệch" }],
        verb: { form: "나다", meaning: "xảy ra, có (sự khác biệt)" },
        usage: "Hỏi so sánh giữa hai loại sản phẩm. Mẫu 차이가 나다 nghĩa là 'có sự khác biệt'; -이랑 là 'với, và' trong khẩu ngữ; 해요체 lịch sự.",
      },
      {
        kr: "저희는 전기세가 좀 걱정돼요.",
        vi: "Chúng tôi hơi lo về tiền điện ạ.",
        vocab: [{ word: "전기세", meaning: "tiền điện" }, { word: "걱정", meaning: "sự lo lắng" }],
        verb: { form: "걱정하다", meaning: "lo lắng" },
        usage: "Nêu mối lo ngại của mình để nhân viên tư vấn mẫu tiết kiệm điện. 걱정돼요 là dạng rút gọn của 걱정되어요, rất thường dùng trong khẩu ngữ; 해요체 lịch sự.",
      },
      {
        kr: "필터 청소는 쉬워요?",
        vi: "Vệ sinh bộ lọc có dễ không ạ?",
        vocab: [{ word: "필터", meaning: "bộ lọc" }, { word: "청소", meaning: "sự vệ sinh, dọn dẹp" }],
        usage: "Hỏi về việc bảo trì, vệ sinh sản phẩm trước khi mua. Câu hỏi với tính từ 쉽다 (dễ); 해요체 lịch sự, dùng khi hỏi nhân viên bán hàng.",
      },
      {
        kr: "예산은 어느 정도 생각하고 계세요?",
        vi: "Anh/chị dự tính ngân sách khoảng bao nhiêu ạ?",
        vocab: [{ word: "예산", meaning: "ngân sách" }, { word: "정도", meaning: "khoảng, mức độ" }],
        verb: { form: "생각하다", meaning: "nghĩ, dự tính" },
        usage: "Nhân viên hỏi ngân sách dự kiến của khách để tư vấn mẫu phù hợp. -고 계세요 là dạng kính ngữ của -고 있어요 (đang...); 해요체 lịch sự.",
      },
      {
        kr: "설치는 언제 가능해요?",
        vi: "Khi nào thì lắp đặt được ạ?",
        vocab: [{ word: "설치", meaning: "sự lắp đặt" }, { word: "언제", meaning: "khi nào" }],
        usage: "Hỏi thời gian có thể lắp đặt sau khi mua. 가능해요 dùng để hỏi tính khả thi, thời điểm có thể làm việc gì đó; 해요체 lịch sự.",
      },
      {
        kr: "추가 비용이 생길 수도 있나요?",
        vi: "Có thể phát sinh thêm chi phí không ạ?",
        vocab: [{ word: "추가", meaning: "thêm, bổ sung" }, { word: "비용", meaning: "chi phí" }],
        verb: { form: "생기다", meaning: "phát sinh, xuất hiện" },
        usage: "Hỏi trước về chi phí phát sinh khi lắp đặt. Mẫu -(으)ㄹ 수도 있다 diễn đạt khả năng có thể xảy ra; 해요체 lịch sự.",
      },
    ],
  },
  "self-checkout": {
    lessonId: "self-checkout",
    sentences: [
      {
        kr: "저기요, 이 기계로 계산하는 거 맞아요?",
        vi: "Cho hỏi, tính tiền bằng máy này đúng không ạ?",
        vocab: [{ word: "기계", meaning: "máy (móc)" }],
        verb: { form: "맞다", meaning: "đúng" },
        usage: "Gọi nhân viên (저기요) rồi hỏi xác nhận cách dùng máy tự thanh toán. Mẫu -는 거 맞아요? dùng để xác nhận điều mình nghĩ có đúng không; 해요체 lịch sự.",
      },
      {
        kr: "제가 처음 써 봐서 조금 어려워요.",
        vi: "Tôi dùng lần đầu nên hơi khó ạ.",
        vocab: [{ word: "처음", meaning: "lần đầu" }, { word: "써", meaning: "dùng (dạng rút gọn của 써서)" }],
        verb: { form: "쓰다", meaning: "dùng, sử dụng" },
        usage: "Giải thích mình dùng lần đầu nên chưa quen. Mẫu -아/어 봐서 nêu lý do từ trải nghiệm đã thử; -아/어 보다 nghĩa là 'thử làm'; 해요체 lịch sự.",
      },
      {
        kr: "네, 그리고 상품을 하나씩 스캔하시면 돼요.",
        vi: "Vâng, rồi anh/chị quét từng sản phẩm một ạ.",
        vocab: [{ word: "상품", meaning: "sản phẩm, hàng hóa" }, { word: "하나씩", meaning: "từng cái một" }],
        verb: { form: "스캔하다", meaning: "quét (mã vạch)" },
        usage: "Nhân viên hướng dẫn từng bước dùng máy tự thanh toán. Mẫu -(으)면 돼요 diễn đạt 'làm như vậy là được'; -시- là kính ngữ; 해요체.",
      },
      {
        kr: "기계가 상품 무게를 확인해요.",
        vi: "Máy sẽ kiểm tra trọng lượng sản phẩm ạ.",
        vocab: [{ word: "기계", meaning: "máy (móc)" }, { word: "무게", meaning: "trọng lượng, cân nặng" }],
        verb: { form: "확인하다", meaning: "kiểm tra, xác nhận" },
        usage: "Giải thích vì sao phải đặt hàng đã quét sang bên phải: máy kiểm tra cân nặng để đối chiếu. Câu giải thích nguyên tắc hoạt động của máy; 해요체 lịch sự.",
      },
      {
        kr: "이 채소는 바코드가 없어요.",
        vi: "Rau này không có mã vạch ạ.",
        vocab: [{ word: "채소", meaning: "rau (củ)" }, { word: "바코드", meaning: "mã vạch" }],
        verb: { form: "없다", meaning: "không có" },
        usage: "Báo vấn đề gặp phải khi tự thanh toán: rau tươi không có mã vạch để quét. Mẫu -이/가 없어요 diễn đạt sự không có; 해요체 lịch sự.",
      },
      {
        kr: "채소는 화면에서 직접 찾으셔야 해요.",
        vi: "Rau thì anh/chị phải tìm trực tiếp trên màn hình ạ.",
        vocab: [{ word: "화면", meaning: "màn hình" }, { word: "직접", meaning: "trực tiếp" }],
        verb: { form: "찾다", meaning: "tìm" },
        usage: "Nhân viên hướng dẫn cách xử lý hàng không có mã vạch. Mẫu -셔야 해요 là dạng kính ngữ của -야 해요, diễn đạt điều bắt buộc phải làm; 해요체.",
      },
      {
        kr: "어, 화면에 오류가 나왔어요.",
        vi: "Ơ, màn hình báo lỗi ạ.",
        vocab: [{ word: "화면", meaning: "màn hình" }, { word: "오류", meaning: "lỗi" }],
        verb: { form: "나오다", meaning: "hiện ra, xuất hiện" },
        usage: "Báo cho nhân viên khi máy báo lỗi. Mẫu -이/가 나왔어요 diễn đạt việc gì đó xuất hiện trên màn hình; 어 là thán từ ngạc nhiên; 해요체.",
      },
      {
        kr: "일반 할인은 자동으로 적용돼요.",
        vi: "Giảm giá thường thì tự động áp dụng ạ.",
        vocab: [{ word: "할인", meaning: "giảm giá" }, { word: "자동으로", meaning: "một cách tự động" }],
        verb: { form: "적용되다", meaning: "được áp dụng" },
        usage: "Nhân viên giải thích: giảm giá thường thì máy tự trừ, không cần thao tác thêm. -이/가 적용돼요 là thể bị động của 적용하다; 해요체 lịch sự.",
      },
      {
        kr: "그럼 결제를 누르면 되나요?",
        vi: "Vậy tôi bấm thanh toán là được ạ?",
        vocab: [{ word: "결제", meaning: "sự thanh toán" }],
        verb: { form: "누르다", meaning: "bấm, nhấn (nút)" },
        usage: "Hỏi xác nhận bước tiếp theo sau khi quét xong hết hàng. Mẫu -(으)면 되나요? hỏi 'làm như vậy có được không'; 해요체 lịch sự.",
      },
      {
        kr: "처음에는 긴장했는데 생각보다 어렵지 않네요.",
        vi: "Lúc đầu tôi hồi hộp mà hóa ra không khó như tưởng ạ.",
        vocab: [{ word: "처음에는", meaning: "lúc đầu, ban đầu" }, { word: "생각보다", meaning: "hơn (mình) tưởng" }],
        verb: { form: "긴장하다", meaning: "hồi hộp, căng thẳng" },
        usage: "Cảm thán sau khi đã làm xong: lúc đầu lo lắng nhưng thực ra không khó. Mẫu -았/었는데 diễn đạt sự tương phản với vế sau; -네요 là đuôi cảm thán; 해요체.",
      },
    ],
  },
  "nau-an-o-nha": {
    lessonId: "nau-an-o-nha",
    sentences: [
      {
        kr: "냉장고에 먹을 게 거의 없어요.",
        vi: "Trong tủ lạnh gần như không còn gì ăn ạ.",
        vocab: [{ word: "냉장고", meaning: "tủ lạnh" }, { word: "먹을 게", meaning: "đồ ăn" }, { word: "거의", meaning: "gần như" }],
        verb: { form: "없다", meaning: "không có" },
        usage: "Dùng khi nói trong tủ lạnh không còn đồ ăn. Câu phủ định với 없다, đuôi -어요 (해요체, lịch sự thông thường).",
      },
      {
        kr: "오늘 장을 봐야겠어요.",
        vi: "Hôm nay phải đi chợ ạ.",
        vocab: [{ word: "오늘", meaning: "hôm nay" }, { word: "장", meaning: "chợ" }],
        verb: { form: "보다", meaning: "đi chợ" },
        usage: "Cụm 장을 보다 nghĩa là \"đi chợ\". -야겠다 diễn tả quyết định/dự định (\"phải đi chợ thôi\"). 해요체.",
      },
      {
        kr: "계란하고 우유를 사고 싶어요.",
        vi: "Em muốn mua trứng và sữa ạ.",
        vocab: [{ word: "계란", meaning: "trứng" }, { word: "우유", meaning: "sữa" }],
        verb: { form: "사다", meaning: "mua" },
        usage: "Dùng khi nói muốn mua gì ở chợ/siêu thị. Mẫu -고 싶다: muốn làm gì. 하고 nối hai danh từ (\"và\"). 해요체.",
      },
      {
        kr: "장을 보고 저녁도 같이 만들어요.",
        vi: "Đi chợ xong mình cùng nấu bữa tối ạ.",
        vocab: [{ word: "장", meaning: "chợ" }, { word: "저녁", meaning: "bữa tối" }, { word: "같이", meaning: "cùng nhau" }],
        verb: { form: "만들다", meaning: "làm, nấu" },
        usage: "Đề nghị cùng nấu bữa tối sau khi đi chợ. -고 nối hai hành động theo thứ tự (\"đi chợ xong rồi...\"). 해요체.",
      },
      {
        kr: "볶음밥을 만들고 싶어요.",
        vi: "Em muốn làm cơm chiên ạ.",
        vocab: [{ word: "볶음밥", meaning: "cơm chiên" }],
        verb: { form: "만들다", meaning: "làm, nấu" },
        usage: "Nói món mình muốn nấu. Mẫu -고 싶다: muốn làm gì. 볶음밥 là món cơm chiên. 해요체.",
      },
      {
        kr: "제가 채소를 씻을게요.",
        vi: "Em rửa rau ạ.",
        vocab: [{ word: "채소", meaning: "rau" }],
        verb: { form: "씻다", meaning: "rửa" },
        usage: "Phân công việc trong bếp: \"để tôi rửa rau\". -ㄹ게요 diễn tả ý định của người nói. 해요체.",
      },
      {
        kr: "먼저 기름을 조금 넣어요.",
        vi: "Cho một ít dầu vào trước ạ.",
        vocab: [{ word: "먼저", meaning: "trước hết" }, { word: "기름", meaning: "dầu ăn" }, { word: "조금", meaning: "một ít" }],
        verb: { form: "넣다", meaning: "cho vào, bỏ vào" },
        usage: "Hướng dẫn từng bước nấu ăn: cho dầu vào trước. 먼저 = trước hết. 해요체.",
      },
      {
        kr: "계란이 익으면 넣어요.",
        vi: "Khi trứng chín thì cho vào ạ.",
        vocab: [{ word: "계란", meaning: "trứng" }],
        verb: { form: "익다", meaning: "chín" },
        usage: "Hỏi/đáp về thời điểm cho nguyên liệu vào: \"khi trứng chín thì cho vào\". Mẫu -(으)면: khi/nếu. 해요체.",
      },
      {
        kr: "밥, 채소, 계란, 고추장이 필요해요.",
        vi: "Cần cơm, rau, trứng và tương ớt gochujang ạ.",
        vocab: [{ word: "밥", meaning: "cơm" }, { word: "채소", meaning: "rau" }, { word: "계란", meaning: "trứng" }, { word: "고추장", meaning: "tương ớt gochujang" }],
        usage: "Liệt kê nguyên liệu cần có để nấu một món. Mẫu N이/가 필요하다: cần cái gì. 해요체.",
      },
      {
        kr: "다음에는 소금을 조심해요.",
        vi: "Lần sau cẩn thận với muối nhé ạ.",
        vocab: [{ word: "다음에는", meaning: "lần sau" }, { word: "소금", meaning: "muối" }],
        verb: { form: "조심하다", meaning: "cẩn thận, để ý" },
        usage: "Rút kinh nghiệm sau khi nấu bị mặn: lần sau cẩn thận với muối. 다음에는 = lần sau thì. 해요체.",
      },
    ],
  },
  "nau-mon-han-com-thit": {
    lessonId: "nau-mon-han-com-thit",
    sentences: [
      {
        kr: "네, 김치볶음밥 만들까요?",
        vi: "Vâng, mình làm cơm rang kim chi nhé?",
        vocab: [{ word: "김치볶음밥", meaning: "cơm chiên kimchi" }, { word: "김치", meaning: "kimchi" }],
        verb: { form: "만들다", meaning: "làm, nấu" },
        usage: "Đề nghị cùng làm món cơm chiên kimchi. -(으)ㄹ까요? dùng để rủ/rủ rê người nghe. 해요체.",
      },
      {
        kr: "근데 저는 만들 줄 몰라요.",
        vi: "Nhưng tôi không biết làm ạ.",
        vocab: [{ word: "만들 줄 몰라요", meaning: "không biết làm" }],
        verb: { form: "만들다", meaning: "làm" },
        usage: "Nói mình không biết làm việc gì đó. Mẫu -(으)ㄹ 줄 모르다: không biết làm gì. 해요체.",
      },
      {
        kr: "먼저 김치를 꺼내 주세요.",
        vi: "Trước tiên, bạn lấy kim chi ra giúp tôi nhé.",
        vocab: [{ word: "먼저", meaning: "trước hết" }, { word: "김치", meaning: "kimchi" }],
        verb: { form: "꺼내다", meaning: "lấy ra" },
        usage: "Hướng dẫn bước đầu tiên khi nấu: lấy kimchi ra. -아/어 주세요 là cách nhờ vả lịch sự. 해요체.",
      },
      {
        kr: "팬에 기름을 조금 넣어 주세요.",
        vi: "Bạn cho một ít dầu vào chảo giúp tôi nhé.",
        vocab: [{ word: "팬", meaning: "chảo" }, { word: "기름", meaning: "dầu ăn" }, { word: "조금", meaning: "một ít" }],
        verb: { form: "넣다", meaning: "cho vào, bỏ vào" },
        usage: "Hướng dẫn nấu ăn: cho một ít dầu vào chảo. 팬 là từ mượn từ tiếng Anh \"pan\". 해요체.",
      },
      {
        kr: "김치볶음밥은 쉽게 안 망해요.",
        vi: "Cơm rang kim chi khó hỏng lắm ạ.",
        vocab: [{ word: "김치볶음밥", meaning: "cơm chiên kimchi" }, { word: "쉽게", meaning: "dễ dàng" }],
        verb: { form: "망하다", meaning: "hỏng, thất bại" },
        usage: "Trấn an người mới nấu: món cơm chiên kimchi khó làm hỏng. 쉽게 안 망해요 = không dễ hỏng đâu. 해요체.",
      },
      {
        kr: "네, 그래서 김밥을 싸려고요.",
        vi: "Vâng, nên tôi định gói kimbap ạ.",
        vocab: [{ word: "김밥", meaning: "kimbap" }, { word: "싸려고요", meaning: "định cuốn" }],
        verb: { form: "싸다", meaning: "cuốn, gói" },
        usage: "Nói mục đích: cuốn kimbap để mang đi dã ngoại. -(으)려고요 diễn tả ý định, dự định. 해요체.",
      },
      {
        kr: "먼저 밥에 소금이랑 참기름을 조금 넣어요.",
        vi: "Trước tiên, cho một chút muối và dầu mè vào cơm ạ.",
        vocab: [{ word: "소금", meaning: "muối" }, { word: "참기름", meaning: "dầu mè" }, { word: "조금", meaning: "một ít" }],
        verb: { form: "넣다", meaning: "cho vào, bỏ vào" },
        usage: "Hướng dẫn trộn cơm làm kimbap: cho muối và dầu mè vào cơm. 소금이랑 = muối và... 해요체.",
      },
      {
        kr: "이제 김밥을 말아 볼까요?",
        vi: "Giờ mình thử cuộn kimbap nhé?",
        vocab: [{ word: "김밥", meaning: "kimbap" }],
        verb: { form: "말다", meaning: "cuộn" },
        usage: "Đề nghị bắt đầu cuộn kimbap. -(으)ㄹ까요? dùng để rủ người nghe cùng làm. 해요체.",
      },
      {
        kr: "오늘 불고기 만들어 볼 거예요.",
        vi: "Hôm nay mình sẽ thử làm thịt bò xào bulgogi ạ.",
        vocab: [{ word: "불고기", meaning: "bulgogi" }],
        verb: { form: "만들다", meaning: "làm, nấu" },
        usage: "Nói món sẽ nấu hôm nay: làm bulgogi. -(으)ㄹ 거예요 diễn tả dự định tương lai. 해요체.",
      },
      {
        kr: "양념이 잘 배고 빨리 익어요.",
        vi: "Thịt thấm gia vị tốt và nhanh chín ạ.",
        vocab: [{ word: "양념", meaning: "gia vị ướp" }, { word: "빨리", meaning: "nhanh" }],
        verb: { form: "배다", meaning: "ngấm (gia vị)" },
        usage: "Giải thích vì sao dùng thịt thái mỏng: gia vị ngấm nhanh và thịt chín nhanh. 양념이 잘 배다 = gia vị ngấm đều. 해요체.",
      },
    ],
  },
  "nau-mon-han-canh-cay": {
    lessonId: "nau-mon-han-canh-cay",
    sentences: [
      {
        kr: "그럼 오늘 떡볶이 만들어 볼까요?",
        vi: "Vậy hôm nay mình thử làm bánh gạo cay tteokbokki nhé?",
        vocab: [{ word: "떡볶이", meaning: "bánh gạo cay tteokbokki" }],
        verb: { form: "만들다", meaning: "làm, nấu" },
        usage: "Đề nghị cùng làm tteokbokki. -(으)ㄹ까요? dùng để rủ người nghe cùng làm. 해요체.",
      },
      {
        kr: "먼저 떡을 물에 조금 담가 주세요.",
        vi: "Trước tiên, bạn ngâm bánh gạo vào nước một chút giúp tôi nhé.",
        vocab: [{ word: "먼저", meaning: "trước hết" }, { word: "떡", meaning: "bánh gạo" }, { word: "물", meaning: "nước" }],
        verb: { form: "담그다", meaning: "ngâm" },
        usage: "Bước đầu làm tteokbokki: ngâm bánh gạo trong nước cho mềm. -아/어 주세요 là cách nhờ vả lịch sự. 해요체.",
      },
      {
        kr: "네, 고추장을 먼저 넣어요.",
        vi: "Vâng, cho tương ớt gochujang vào trước ạ.",
        vocab: [{ word: "고추장", meaning: "tương ớt gochujang" }, { word: "먼저", meaning: "trước hết" }],
        verb: { form: "넣다", meaning: "cho vào, bỏ vào" },
        usage: "Hướng dẫn làm nước sốt: cho tương ớt vào trước. 먼저 = trước hết. 해요체.",
      },
      {
        kr: "그래서 맵고 달아요?",
        vi: "Nên vừa cay vừa ngọt ạ?",
        vocab: [{ word: "맵고", meaning: "cay và" }, { word: "달아요", meaning: "ngọt" }],
        verb: { form: "맵다", meaning: "cay" },
        usage: "Hỏi về vị của món: vừa cay vừa ngọt à? -고 nối hai tính từ (\"vừa... vừa...\"). 해요체.",
      },
      {
        kr: "중간에 계속 저어 줘야 해요.",
        vi: "Thỉnh thoảng phải đảo đều ạ.",
        vocab: [{ word: "중간에", meaning: "giữa chừng" }, { word: "계속", meaning: "liên tục" }],
        verb: { form: "젓다", meaning: "khuấy, đảo" },
        usage: "Dặn khi nấu tteokbokki: phải khuấy liên tục giữa chừng kẻo bánh dính nồi. -아/어 줘야 해요: phải làm gì. 해요체.",
      },
      {
        kr: "네, 된장찌개 만들어 볼 거예요.",
        vi: "Vâng, mình sẽ thử nấu canh tương đậu ạ.",
        vocab: [{ word: "된장찌개", meaning: "canh tương đậu doenjang-jjigae" }],
        verb: { form: "만들다", meaning: "làm, nấu" },
        usage: "Nói món sẽ nấu: làm canh tương đậu. -(으)ㄹ 거예요 diễn tả dự định tương lai. 해요체.",
      },
      {
        kr: "먼저 애호박을 잘라 주세요.",
        vi: "Trước tiên, bạn cắt bí ngòi giúp tôi nhé.",
        vocab: [{ word: "먼저", meaning: "trước hết" }, { word: "애호박", meaning: "bí ngòi" }],
        verb: { form: "자르다", meaning: "cắt, thái" },
        usage: "Hướng dẫn sơ chế: cắt bí ngòi trước. -아/어 주세요 là cách nhờ vả lịch sự. 해요체.",
      },
      {
        kr: "된장찌개는 밥이랑 잘 어울려요.",
        vi: "Canh tương đậu rất hợp với cơm ạ.",
        vocab: [{ word: "된장찌개", meaning: "canh tương đậu doenjang-jjigae" }, { word: "밥", meaning: "cơm" }],
        verb: { form: "어울리다", meaning: "hợp, hợp với" },
        usage: "Nói món canh hợp ăn với cơm. N이/가 N랑 잘 어울리다: cái gì hợp với cái gì. 해요체.",
      },
      {
        kr: "네, 오늘 이걸로 김치찌개 만들까요?",
        vi: "Vâng, hôm nay mình nấu canh kim chi bằng cái này nhé?",
        vocab: [{ word: "김치찌개", meaning: "canh kimchi" }],
        verb: { form: "만들다", meaning: "làm, nấu" },
        usage: "Đề nghị dùng kimchi đã chín kỹ để nấu canh kimchi. -(으)ㄹ까요? dùng để rủ người nghe. 해요체.",
      },
      {
        kr: "저는 너무 매운 건 잘 못 먹어요.",
        vi: "Tôi ăn cay lắm không giỏi ạ.",
        vocab: [{ word: "너무", meaning: "quá" }, { word: "매운", meaning: "cay" }],
        verb: { form: "먹다", meaning: "ăn" },
        usage: "Nói mình ăn cay không giỏi: \"món quá cay thì tôi ăn không được\". Mẫu N은/는 잘 못 먹어요. 해요체.",
      },
    ],
  },
  "an-uong-ngoai": {
    lessonId: "an-uong-ngoai",
    sentences: [
      {
        kr: "한국 식당에서 직원을 부를 때는 저기요라는 말을 많이 사용해요.",
        vi: "Ở nhà hàng Hàn Quốc, khi gọi nhân viên, người ta thường nói “저기요” (xin gọi một chút ạ).",
        vocab: [{ word: "직원", meaning: "nhân viên" }, { word: "저기요", meaning: "xin gọi một chút ạ" }],
        verb: { form: "부르다", meaning: "gọi" },
        usage: "Giải thích cách gọi nhân viên ở nhà hàng Hàn Quốc: nói 저기요. Dùng khi cần gọi phục vụ. Câu trần thuật 해요체.",
      },
      {
        kr: "직원에게 주문할 때는 먹고 싶은 음식 이름을 말하고 주세요를 말해요.",
        vi: "Khi gọi món với nhân viên, nói tên món muốn ăn rồi thêm “주세요” (cho tôi… ạ).",
        vocab: [{ word: "음식", meaning: "món ăn" }, { word: "주세요", meaning: "cho tôi... ạ" }],
        verb: { form: "말하다", meaning: "nói" },
        usage: "Giải thích cách gọi món: nói tên món rồi thêm 주세요. Mẫu N 주세요 là mẫu câu gọi món cơ bản nhất. 해요체.",
      },
      {
        kr: "감사합니다. 뭐가 맛있어요? 추천해주세요.",
        vi: "Cảm ơn. Món gì ngon vậy? Hãy giới thiệu cho tôi với.",
        vocab: [{ word: "맛있어요", meaning: "ngon" }, { word: "추천해주세요", meaning: "hãy giới thiệu cho tôi" }],
        verb: { form: "추천하다", meaning: "giới thiệu, gợi ý" },
        usage: "Hỏi nhân viên món nào ngon và nhờ giới thiệu. 추천해주세요 là cách nhờ gợi ý lịch sự. 해요체.",
      },
      {
        kr: "음, 불고기는 맵지 않아요. 비빔밥은 고추장을 조금 넣으면 매워요.",
        vi: "Ừm, bulgogi không cay. Còn bibimbap thì nếu cho một ít tương ớt vào sẽ cay.",
        vocab: [{ word: "불고기", meaning: "bulgogi" }, { word: "비빔밥", meaning: "cơm trộn bibimbap" }, { word: "고추장", meaning: "tương ớt gochujang" }],
        verb: { form: "맵다", meaning: "cay" },
        usage: "Nhân viên giải thích độ cay của món: bulgogi không cay, bibimbap cho ít tương ớt thì cay. -(으)면: nếu. 해요체.",
      },
      {
        kr: "음, 물은 무료예요?",
        vi: "Ừm, nước lọc có miễn phí không?",
        vocab: [{ word: "물", meaning: "nước" }, { word: "무료", meaning: "miễn phí" }],
        usage: "Hỏi nước lọc có miễn phí không. Mẫu N은/는 무료예요? rất hữu ích khi đi ăn ở Hàn Quốc. 해요체.",
      },
      {
        kr: "비빔밥은 밥 위에 여러 가지 나물, 고기, 계란, 고추장을 넣고 비벼서 먹는 음식이에요.",
        vi: "Bibimbap là món cơm có thêm các loại rau chế biến sẵn, thịt, trứng và tương ớt Hàn Quốc lên trên, rồi trộn đều để ăn.",
        vocab: [{ word: "나물", meaning: "rau nộm, rau luộc/xào" }, { word: "고추장", meaning: "tương ớt gochujang" }, { word: "비벼서", meaning: "trộn" }],
        verb: { form: "먹다", meaning: "ăn" },
        usage: "Giải thích bibimbap là gì: cơm trộn rau, thịt, trứng, tương ớt. Câu định nghĩa dạng N은/는 ... 음식이에요. 해요체.",
      },
      {
        kr: "하지만 고추장을 적게 넣으면 덜 매워요.",
        vi: "Nhưng nếu cho ít tương ớt Hàn Quốc thì sẽ bớt cay.",
        vocab: [{ word: "고추장", meaning: "tương ớt gochujang" }, { word: "적게", meaning: "ít" }, { word: "덜", meaning: "ít hơn" }],
        verb: { form: "넣다", meaning: "cho vào, bỏ vào" },
        usage: "Mẹo giảm độ cay: cho ít tương ớt thì sẽ ít cay hơn. -(으)면: nếu; 덜 = ít hơn. 해요체.",
      },
      {
        kr: "한국 식당은 보통 반찬 리필이 무료래요.",
        vi: "Nghe nói ở các quán ăn Hàn Quốc, xin thêm món ăn kèm thường là miễn phí đấy.",
        vocab: [{ word: "반찬", meaning: "món ăn kèm" }, { word: "리필", meaning: "lấy thêm" }, { word: "무료", meaning: "miễn phí" }],
        usage: "Nói ở nhà hàng Hàn Quốc thường được lấy thêm món ăn kèm miễn phí. -래요 trích dẫn lời nghe được (\"nghe nói là...\"). 해요체.",
      },
      {
        kr: "여기요, 계산해 주세요.",
        vi: "Anh/chị ơi, cho tôi thanh toán ạ.",
        vocab: [{ word: "여기요", meaning: "cho tôi... (gọi phục vụ)" }, { word: "계산해 주세요", meaning: "tính tiền giúp tôi" }],
        verb: { form: "계산하다", meaning: "thanh toán, tính tiền" },
        usage: "Gọi tính tiền ở nhà hàng: \"여기요, 계산해 주세요\". Đây là mẫu câu thanh toán cơ bản nhất. 해요체.",
      },
      {
        kr: "네, 조금만 덜 맵게 해 주세요.",
        vi: "Vâng, làm bớt cay một chút giúp tôi nhé.",
        vocab: [{ word: "조금만", meaning: "chỉ một chút thôi" }, { word: "덜 맵게", meaning: "ít cay hơn" }],
        verb: { form: "하다", meaning: "làm" },
        usage: "Nhờ làm món ít cay hơn một chút (ở quán tteokbokki). Mẫu N을/를 덜 맵게 해 주세요. 해요체.",
      },
    ],
  },
  "o-quan-ca-phe": {
    lessonId: "o-quan-ca-phe",
    sentences: [
      {
        kr: "아메리카노 한 잔 주세요.",
        vi: "Cho tôi một ly Americano ạ.",
        vocab: [{ word: "아메리카노", meaning: "Americano" }, { word: "한 잔", meaning: "một ly" }],
        verb: { form: "주다", meaning: "cho" },
        usage: "Gọi cà phê ở quán: \"Cho tôi một ly Americano ạ\". Mẫu N 한 잔 주세요 là mẫu gọi đồ uống cơ bản. 해요체.",
      },
      {
        kr: "아이스로 주세요.",
        vi: "Cho tôi uống đá ạ.",
        vocab: [{ word: "아이스로", meaning: "uống đá" }],
        verb: { form: "주다", meaning: "cho" },
        usage: "Chọn uống đá thay vì uống nóng. 아이스로 = dạng đá, uống lạnh. Trả lời câu hỏi 따뜻하게요? 아이스로요? 해요체.",
      },
      {
        kr: "그럼, 미디엄으로 주세요.",
        vi: "Vậy cho tôi cỡ vừa ạ.",
        vocab: [{ word: "미디엄", meaning: "cỡ vừa" }],
        verb: { form: "주다", meaning: "cho" },
        usage: "Chọn cỡ vừa khi gọi đồ uống. -으로: bằng, theo cỡ đó. Các cỡ: 스몰/미디엄/라지. 해요체.",
      },
      {
        kr: "시럽 넣을 수 있어요?",
        vi: "Có thể cho thêm si-rô không ạ?",
        vocab: [{ word: "시럽", meaning: "si-rô" }],
        verb: { form: "넣다", meaning: "cho vào, bỏ vào" },
        usage: "Hỏi có thể cho thêm si-rô không. Mẫu N 넣을 수 있어요? = có thể cho thêm... không? 해요체.",
      },
      {
        kr: "카드 돼요?",
        vi: "Trả bằng thẻ được không ạ?",
        vocab: [{ word: "카드", meaning: "thẻ" }],
        verb: { form: "되다", meaning: "được" },
        usage: "Hỏi có trả bằng thẻ được không. 카드 돼요? là cách hỏi ngắn gọn, rất hay dùng ở quán. 해요체.",
      },
      {
        kr: "벨이 울리면 카운터로 가지러 오세요.",
        vi: "Khi chuông reo, anh/chị đến quầy lấy nhé.",
        vocab: [{ word: "벨", meaning: "chuông" }, { word: "카운터", meaning: "quầy" }],
        verb: { form: "울리다", meaning: "reo, kêu" },
        usage: "Nhân viên dặn: khi chuông rung thì đến quầy lấy đồ. Mẫu -(으)면: khi/nếu. 진동벨 là chuông rung ở quán cà phê Hàn Quốc. 해요체.",
      },
      {
        kr: "혹시 콘센트 있는 자리 있어요?",
        vi: "Cho hỏi có chỗ ngồi nào có ổ cắm không ạ?",
        vocab: [{ word: "콘센트", meaning: "ổ cắm" }, { word: "자리", meaning: "chỗ ngồi" }],
        verb: { form: "있다", meaning: "có" },
        usage: "Hỏi có chỗ ngồi nào có ổ cắm không (để sạc laptop/điện thoại). Mẫu N 있는 자리 있어요? 해요체.",
      },
      {
        kr: "라떼는 우유가 많이 들어가고 거품이 적어요.",
        vi: "Latte có nhiều sữa và ít bọt ạ.",
        vocab: [{ word: "라떼", meaning: "latte" }, { word: "우유", meaning: "sữa" }, { word: "거품", meaning: "bọt" }],
        verb: { form: "들어가다", meaning: "có trong, cho vào" },
        usage: "Giải thích latte khác cappuccino: nhiều sữa, ít bọt. N이/가 많이 들어가다: có nhiều... trong đó. 해요체.",
      },
      {
        kr: "귀리 우유로 바꿀 수 있어요?",
        vi: "Tôi có thể đổi sang sữa yến mạch được không ạ?",
        vocab: [{ word: "귀리 우유", meaning: "sữa yến mạch" }, { word: "바꿀 수 있어요", meaning: "có thể đổi" }],
        verb: { form: "바꾸다", meaning: "đổi, thay" },
        usage: "Hỏi có thể đổi sang sữa yến mạch không. Mẫu N으로 바꿀 수 있어요? = có thể đổi thành... không? 해요체.",
      },
      {
        kr: "포장도 되나요?",
        vi: "Có gói mang về được không ạ?",
        vocab: [{ word: "포장", meaning: "gói mang về" }],
        verb: { form: "되다", meaning: "được" },
        usage: "Hỏi có gói mang về được không. 포장도 되나요? dùng khi mua bánh/món mang đi. 해요체.",
      },
    ],
  },
  "restaurant-reservation": {
    lessonId: "restaurant-reservation",
    sentences: [
      {
        kr: "예약하고 싶어요.",
        vi: "Tôi muốn đặt bàn ạ.",
        vocab: [{ word: "예약", meaning: "đặt bàn, đặt trước" }],
        verb: { form: "예약하다", meaning: "đặt bàn, đặt trước" },
        usage: "Nói muốn đặt bàn ở nhà hàng. Mẫu N하고 싶어요: muốn làm gì. Đây là câu mở đầu khi gọi điện đặt bàn. 해요체.",
      },
      {
        kr: "오늘 저녁 7시에 가능해요?",
        vi: "Tối nay lúc 7 giờ có được không ạ?",
        vocab: [{ word: "오늘 저녁", meaning: "tối nay" }, { word: "7시", meaning: "7 giờ" }],
        usage: "Hỏi tối nay lúc 7 giờ có bàn trống không. Mẫu N에 가능해요? = vào lúc... có được không? 해요체.",
      },
      {
        kr: "혹시 창가자리 있어요?",
        vi: "Cho hỏi có bàn cạnh cửa sổ không ạ?",
        vocab: [{ word: "혹시", meaning: "cho hỏi, nhân tiện" }, { word: "창가자리", meaning: "bàn cạnh cửa sổ" }],
        verb: { form: "있다", meaning: "có" },
        usage: "Hỏi có bàn cạnh cửa sổ không. 혹시 ở đầu câu làm câu hỏi lịch sự, nhẹ nhàng hơn. 해요체.",
      },
      {
        kr: "에어컨 켜주실 수 있어요?",
        vi: "Anh/chị có thể bật điều hòa giúp tôi không ạ?",
        vocab: [{ word: "에어컨", meaning: "điều hòa" }],
        verb: { form: "켜다", meaning: "bật" },
        usage: "Nhờ bật điều hòa vì hơi nóng. Mẫu N 켜주실 수 있어요? là cách nhờ vả rất lịch sự. 해요체.",
      },
      {
        kr: "혹시 이 메뉴에 땅콩이 들어가요?",
        vi: "Cho hỏi món này có lạc không ạ?",
        vocab: [{ word: "메뉴", meaning: "thực đơn, món" }, { word: "땅콩", meaning: "lạc, đậu phộng" }],
        verb: { form: "들어가다", meaning: "có trong" },
        usage: "Hỏi món này có chứa lạc không (khi bị dị ứng). Mẫu N에 N이 들어가요? = trong món có... không? 해요체.",
      },
      {
        kr: "저는 땅콩 알레르기가 있어요.",
        vi: "Tôi bị dị ứng lạc ạ.",
        vocab: [{ word: "땅콩", meaning: "lạc, đậu phộng" }, { word: "알레르기", meaning: "dị ứng" }],
        verb: { form: "있다", meaning: "có" },
        usage: "Nói mình bị dị ứng lạc. Mẫu N 알레르기가 있어요: bị dị ứng với... Câu quan trọng khi đi ăn ngoài. 해요체.",
      },
      {
        kr: "비빔밥 하나랑 된장찌개 하나 주세요.",
        vi: "Cho một bibimbap và một canh tương đậu ạ.",
        vocab: [{ word: "비빔밥", meaning: "cơm trộn bibimbap" }, { word: "된장찌개", meaning: "canh tương đậu" }],
        verb: { form: "주다", meaning: "cho" },
        usage: "Gọi hai món cùng lúc: một bibimbap và một canh tương đậu. N 하나랑 N 하나 주세요. 해요체.",
      },
      {
        kr: "안 맵게 해 주세요.",
        vi: "Làm cho tôi không cay nhé.",
        vocab: [{ word: "안 맵게", meaning: "không cay" }, { word: "해 주세요", meaning: "làm giúp tôi" }],
        verb: { form: "하다", meaning: "làm" },
        usage: "Nhờ làm món không cay. Mẫu 안 맵게 해 주세요: làm cho không cay giúp tôi. 해요체.",
      },
      {
        kr: "반찬은 리필 돼요?",
        vi: "Món ăn kèm có được lấy thêm không ạ?",
        vocab: [{ word: "반찬", meaning: "món ăn kèm" }, { word: "리필", meaning: "lấy thêm" }],
        verb: { form: "되다", meaning: "được" },
        usage: "Hỏi món ăn kèm có được lấy thêm không. Ở nhà hàng Hàn Quốc banchan thường được refill miễn phí. 해요체.",
      },
      {
        kr: "계산해주세요.",
        vi: "Cho tôi thanh toán ạ.",
        vocab: [{ word: "계산해주세요", meaning: "cho tôi thanh toán" }],
        verb: { form: "계산하다", meaning: "thanh toán, tính tiền" },
        usage: "Gọi tính tiền sau khi ăn xong. 계산해주세요 là mẫu câu thanh toán cơ bản nhất ở nhà hàng. 해요체.",
      },
    ],
  },
  "restaurant-last-dish": {
    lessonId: "restaurant-last-dish",
    sentences: [
      {
        kr: "이거 마지막 거 먹어요.",
        vi: "Bạn ăn miếng cuối cùng này đi ạ.",
        vocab: [{ word: "마지막", meaning: "cuối cùng" }],
        verb: { form: "먹다", meaning: "ăn" },
        usage: "Nhường miếng cuối cùng cho bạn: \"Bạn ăn miếng cuối cùng này đi\". Tình huống rất đặc trưng trong văn hóa ăn chung ở Hàn Quốc. 해요체.",
      },
      {
        kr: "저 배불러요.",
        vi: "Mình no rồi ạ.",
        vocab: [{ word: "배불러요", meaning: "no rồi" }],
        usage: "Từ chối vì đã no. 저 배불러요 = tôi no rồi. Câu ngắn, rất hay dùng sau bữa ăn. 해요체.",
      },
      {
        kr: "버리기는 아깝잖아요.",
        vi: "Bỏ đi thì phí lắm ạ.",
        vocab: [{ word: "버리기는", meaning: "vứt đi thì" }, { word: "아깝잖아요", meaning: "phí lắm" }],
        verb: { form: "버리다", meaning: "vứt bỏ, bỏ đi" },
        usage: "Nói bỏ đi thì phí: không muốn lãng phí miếng cuối. -기는...-잖아요 diễn tả lý do hiển nhiên. 해요체.",
      },
      {
        kr: "한 조각 정도는 괜찮지 않아요?",
        vi: "Một miếng thì không sao chứ ạ?",
        vocab: [{ word: "한 조각", meaning: "một miếng" }, { word: "정도", meaning: "khoảng, chừng" }],
        usage: "Thuyết phục bạn ăn: \"Một miếng thì không sao chứ?\". 한 조각 정도는 = chỉ một miếng thôi mà. Câu hỏi đuôi -지 않아요? 해요체.",
      },
      {
        kr: "마지막 거 먹는 사람이 항상 제일 미안해 하잖아요.",
        vi: "Người ăn miếng cuối cùng lúc nào cũng thấy áy náy nhất mà ạ.",
        vocab: [{ word: "마지막", meaning: "cuối cùng" }, { word: "항상", meaning: "lúc nào cũng" }, { word: "미안해", meaning: "áy náy, ngại" }],
        verb: { form: "먹다", meaning: "ăn" },
        usage: "Nói đùa về tâm lý chung: người ăn miếng cuối lúc nào cũng thấy áy náy nhất. -는 사람이...-잖아요. 해요체.",
      },
      {
        kr: "그럼 반으로 나눌까요?",
        vi: "Vậy chia đôi nhé ạ?",
        vocab: [{ word: "반으로", meaning: "thành một nửa" }, { word: "나눌까요", meaning: "chia nhé" }],
        verb: { form: "나누다", meaning: "chia" },
        usage: "Đề nghị chia đôi miếng cuối cho công bằng. -(으)ㄹ까요? dùng để đề nghị. 해요체.",
      },
      {
        kr: "네, 공평하게 반씩 먹어요.",
        vi: "Vâng, chia đều mỗi người một nửa ạ.",
        vocab: [{ word: "공평하게", meaning: "công bằng" }, { word: "반씩", meaning: "mỗi người một nửa" }],
        verb: { form: "먹다", meaning: "ăn" },
        usage: "Đồng ý chia đều mỗi người một nửa. 공평하게 반씩 = công bằng, mỗi người một nửa. 해요체.",
      },
      {
        kr: "그냥 가위바위보 할까요?",
        vi: "Chơi oẳn tù tì đi ạ?",
        vocab: [{ word: "그냥", meaning: "cứ, đơn giản là" }, { word: "가위바위보", meaning: "oẳn tù tì" }],
        verb: { form: "하다", meaning: "chơi, làm" },
        usage: "Đề nghị chơi oẳn tù tì để quyết định ai ăn miếng cuối. 그냥...-(으)ㄹ까요? = hay là cứ... nhé? 해요체.",
      },
      {
        kr: "지금 보니까 조금 먹을 수 있을 것 같아요.",
        vi: "Giờ nhìn lại thì mình nghĩ mình ăn thêm một chút được ạ.",
        vocab: [{ word: "조금", meaning: "một chút" }, { word: "먹을 수", meaning: "có thể ăn" }],
        verb: { form: "먹다", meaning: "ăn" },
        usage: "Thay đổi ý: nhìn lại thì ăn thêm một chút được. Mẫu -(으)ㄹ 수 있다: có thể làm gì. 해요체.",
      },
      {
        kr: "다음에는 마지막 거 바로 먹을게요.",
        vi: "Lần sau mình sẽ ăn miếng cuối cùng ngay ạ.",
        vocab: [{ word: "다음에는", meaning: "lần sau" }, { word: "바로", meaning: "ngay" }],
        verb: { form: "먹다", meaning: "ăn" },
        usage: "Kết luận sau màn nhường nhau: lần sau sẽ ăn miếng cuối ngay. -ㄹ게요 diễn tả quyết tâm của người nói. 해요체.",
      },
    ],
  },
  "friends-dinner-dakgalbi": {
    lessonId: "friends-dinner-dakgalbi",
    sentences: [
      {
        kr: "배 많이 고프지?",
        vi: "Đói lắm đúng không?",
        vocab: [{ word: "배", meaning: "bụng" }, { word: "많이", meaning: "nhiều, lắm" }, { word: "고프지", meaning: "đói phải không" }],
        usage: "Hỏi bạn có đói lắm không khi gặp nhau đi ăn. 반말 (nói với bạn thân). 고프지? = đói phải không?",
      },
      {
        kr: "여기 닭갈비가 유명하대.",
        vi: "Nghe nói dakgalbi ở đây nổi tiếng lắm.",
        vocab: [{ word: "닭갈비", meaning: "dakgalbi, gà xào cay" }, { word: "유명하대", meaning: "nghe nói là nổi tiếng" }],
        usage: "Nói nghe đồn dakgalbi ở quán này nổi tiếng. -대 trích dẫn lời nghe được (\"nghe nói là...\"). 반말.",
      },
      {
        kr: "매운 맛은 어느 정도로 주문했어?",
        vi: "Cậu gọi độ cay cỡ nào?",
        vocab: [{ word: "매운 맛", meaning: "vị cay" }, { word: "어느 정도", meaning: "cỡ nào" }, { word: "주문했어", meaning: "đã gọi" }],
        verb: { form: "주문하다", meaning: "gọi món, đặt món" },
        usage: "Hỏi bạn đã gọi độ cay cỡ nào. 어느 정도로 = ở mức độ nào. 반말.",
      },
      {
        kr: "나는 너무 매운 건 못 먹어.",
        vi: "Mình không ăn được quá cay.",
        vocab: [{ word: "너무", meaning: "quá" }, { word: "매운", meaning: "cay" }],
        verb: { form: "먹다", meaning: "ăn" },
        usage: "Nói mình không ăn được món quá cay. Mẫu N은/는 못 먹어: không ăn được... 반말.",
      },
      {
        kr: "너 한국에 처음 왔을 때 닭갈비 먹어 봤어?",
        vi: "Lần đầu đến Hàn Quốc cậu đã ăn dakgalbi chưa?",
        vocab: [{ word: "처음", meaning: "lần đầu" }, { word: "먹어 봤어", meaning: "đã từng ăn thử" }],
        verb: { form: "먹다", meaning: "ăn" },
        usage: "Hỏi bạn lần đầu đến Hàn Quốc đã ăn dakgalbi chưa. Mẫu -아/어 봤어: đã từng làm gì chưa. 반말.",
      },
      {
        kr: "한국 생활에 많이 익숙해졌네.",
        vi: "Cậu quen với cuộc sống ở Hàn Quốc nhiều rồi nhỉ.",
        vocab: [{ word: "한국 생활", meaning: "cuộc sống ở Hàn Quốc" }, { word: "익숙해졌네", meaning: "đã quen rồi" }],
        verb: { form: "익숙해지다", meaning: "quen dần, trở nên quen" },
        usage: "Nhận xét bạn đã quen với cuộc sống ở Hàn Quốc. -아/어졌네 diễn tả nhận ra sự thay đổi. 반말.",
      },
      {
        kr: "응, 생각보다 안 맵고 맛있어.",
        vi: "Ừ, không cay như tưởng mà ngon.",
        vocab: [{ word: "생각보다", meaning: "hơn tưởng" }, { word: "안 맵고", meaning: "không cay và" }],
        verb: { form: "맵다", meaning: "cay" },
        usage: "Nhận xét món ăn: không cay như tưởng mà ngon. 생각보다 = hơn so với tưởng tượng. 반말.",
      },
      {
        kr: "응, 다음에도 또 오고 싶어.",
        vi: "Ừ, lần sau mình muốn đến nữa.",
        vocab: [{ word: "다음에도", meaning: "lần sau cũng" }, { word: "오고 싶어", meaning: "muốn đến" }],
        verb: { form: "오다", meaning: "đến" },
        usage: "Nói lần sau cũng muốn quay lại quán này. -고 싶어: muốn làm gì (반말 của -고 싶어요). 반말.",
      },
      {
        kr: "볶음밥도 먹어야 하는데 조금 남겨야 해.",
        vi: "Còn phải ăn cơm chiên nữa nên phải để dành một chút.",
        vocab: [{ word: "볶음밥", meaning: "cơm chiên" }, { word: "남겨야 해", meaning: "phải để dành" }],
        verb: { form: "남기다", meaning: "để lại, để dành" },
        usage: "Nhắc phải để bụng ăn cơm chiên nữa: món tráng miệng sau dakgalbi. -아/어야 해: phải làm gì. 반말.",
      },
      {
        kr: "우리 앞으로는 더 자주 보자.",
        vi: "Từ giờ chúng mình gặp nhau thường xuyên hơn nhé.",
        vocab: [{ word: "앞으로는", meaning: "từ giờ" }, { word: "자주", meaning: "thường xuyên" }, { word: "보자", meaning: "gặp nhau nhé" }],
        verb: { form: "보다", meaning: "gặp" },
        usage: "Hẹn gặp nhau thường xuyên hơn từ giờ. -자 là đuôi rủ rê trong 반말 (\"nhé\"). 반말.",
      },
    ],
  },
};

export function getLessonGuide(lessonId: string): LessonGuide | undefined {
  return SHADOWING_LESSON_GUIDES[lessonId];
}
