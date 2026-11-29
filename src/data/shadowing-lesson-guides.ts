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
};

export function getLessonGuide(lessonId: string): LessonGuide | undefined {
  return SHADOWING_LESSON_GUIDES[lessonId];
}
