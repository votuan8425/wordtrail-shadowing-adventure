// Chủ đề "Tính từ", chia theo nhóm. Mỗi nhóm là một chủ đề con (parent:"tinhtu").
// Một số tính từ trùng với topic chính là chủ đích: ôn lại theo nhóm tính từ, ví dụ khác ngữ cảnh.
// Dòng: [từ, phiên âm, nghĩa, câu ví dụ, dịch, giải thích]
(function(){
  var G = [
  ["tt_thoitiet","Thời tiết","🌦️",[
    ["맑다","mak-tta","trong, quang đãng","오늘은 하늘이 맑아요.","Hôm nay trời quang đãng.","하늘이: bầu trời (chủ ngữ). 맑아요: trong xanh (맑다 → 맑아요). 오늘: hôm nay."],
    ["흐리다","heu-ri-da","âm u, nhiều mây","날씨가 흐려요.","Trời âm u.","날씨가: thời tiết. 흐려요: âm u (흐리다 + 어요 → 흐려요)."],
    ["따뜻하다","tta-tteu-ta-da","ấm áp","봄은 따뜻해요.","Mùa xuân ấm áp.","봄은: mùa xuân (은 chủ đề). 따뜻해요: ấm (하다 → 해요)."],
    ["시원하다","si-won-ha-da","mát mẻ","물이 시원해요.","Nước mát.","물이: nước. 시원해요: mát mẻ."],
    ["쌀쌀하다","ssal-ssal-ha-da","se lạnh","아침에는 좀 쌀쌀해요.","Buổi sáng hơi se lạnh.","아침에는: vào buổi sáng. 좀: hơi. 쌀쌀해요: se lạnh."],
    ["습하다","seu-pa-da","ẩm ướt","여름에는 정말 습해요.","Mùa hè thật sự ẩm.","여름에는: vào mùa hè. 정말: thật sự. 습해요: ẩm."],
    ["건조하다","geon-jo-ha-da","khô hanh","겨울에는 공기가 건조해요.","Mùa đông không khí khô.","공기가: không khí. 건조해요: khô hanh. 겨울: mùa đông."],
    ["포근하다","po-geun-ha-da","ấm dịu","오늘 날씨가 포근하네요.","Hôm nay trời ấm dịu nhỉ.","포근하네요: ấm dịu (네요 — cảm thán khi nhận ra). 오늘: hôm nay. 날씨: thời tiết."],
    ["무덥다","mu-deop-da","oi bức","무더운 여름이에요.","Mùa hè oi bức.","무더운: oi bức (무덥다 → 무더운, định ngữ bất quy tắc ㅂ). 여름이에요: là mùa hè."],
    ["화창하다","hwa-chang-ha-da","nắng đẹp","화창한 날에 소풍 가요.","Ngày nắng đẹp thì đi dã ngoại.","화창한 날에: vào ngày nắng đẹp. 소풍 가요: đi dã ngoại."],
    ["선선하다","seon-seon-ha-da","mát dịu","가을 바람이 선선해요.","Gió thu mát dịu.","가을 바람이: gió mùa thu. 선선해요: mát dịu."],
    ["눅눅하다","nung-nu-ka-da","ẩm thấp, ỉu","장마철에는 방이 눅눅해요.","Mùa mưa phòng ẩm thấp.","장마철에는: vào mùa mưa. 방이: căn phòng. 눅눅해요: ẩm thấp."]
  ]],
  ["tt_tinhcach","Tính cách","🧑‍🤝‍🧑",[
    ["친절하다","chin-jeol-ha-da","tử tế, thân thiện","선생님이 친절해요.","Giáo viên tử tế.","선생님이: thầy/cô. 친절해요: tử tế."],
    ["착하다","cha-ka-da","hiền, tốt bụng","제 동생은 착해요.","Em tôi hiền lành.","제 동생은: em của tôi. 착해요: hiền."],
    ["부지런하다","bu-ji-reon-ha-da","chăm chỉ","그는 아주 부지런해요.","Anh ấy rất chăm chỉ.","그는: anh ấy. 부지런해요: chăm chỉ. 아주: rất."],
    ["게으르다","ge-eu-reu-da","lười biếng","주말에는 게을러요.","Cuối tuần tôi lười.","게을러요: lười (게으르다 → 게을러요, bất quy tắc 르). 주말: cuối tuần."],
    ["활발하다","hwal-bal-ha-da","hoạt bát","아이들이 활발해요.","Bọn trẻ hoạt bát.","아이들이: bọn trẻ. 활발해요: hoạt bát."],
    ["조용하다","jo-yong-ha-da","trầm, yên lặng","제 친구는 조용한 편이에요.","Bạn tôi thuộc kiểu trầm tính.","조용한 편이에요: thuộc kiểu yên lặng (A-ㄴ 편이다: thuộc loại…). 제: của tôi. 친구: bạn."],
    ["솔직하다","sol-ji-ka-da","thẳng thắn","솔직하게 말해 주세요.","Hãy nói thẳng thắn với tôi.","솔직하게: một cách thẳng thắn (솔직하다 → 솔직하게, trạng từ -게). 말해 주세요: hãy nói cho tôi."],
    ["성실하다","seong-sil-ha-da","chăm chỉ, tận tâm, nghiêm túc","성실한 사람을 좋아해요.","Tôi thích người chăm chỉ, tận tâm.","성실한 사람: người chăm chỉ, tận tâm (định ngữ). 좋아해요: thích."],
    ["재미있다","jae-mi-it-da","thú vị, hay; (người) vui tính","그 사람은 재미있어요.","Người đó vui tính.","그 사람은: người đó. 재미있어요: vui tính (nói về người)."],
    ["까다롭다","kka-da-rop-da","khó tính","우리 사장님은 까다로워요.","Sếp tôi khó tính.","사장님은: giám đốc. 까다로워요: khó tính (bất quy tắc ㅂ). 우리: của tôi/chúng tôi (cách nói thân thuộc)."],
    ["겸손하다","gyeom-son-ha-da","khiêm tốn","그는 늘 겸손해요.","Anh ấy luôn khiêm tốn.","늘: luôn luôn. 겸손해요: khiêm tốn. 그는: anh ấy."],
    ["용감하다","yong-gam-ha-da","dũng cảm","소방관은 용감해요.","Lính cứu hỏa dũng cảm.","소방관은: lính cứu hỏa. 용감해요: dũng cảm."],
    ["이기적이다","i-gi-jeo-gi-da","ích kỷ","이기적인 행동은 싫어요.","Tôi ghét hành động ích kỷ.","이기적인 행동: hành động ích kỷ. 싫어요: ghét."]
  ]],
  ["tt_ngoaihinh","Ngoại hình","💁",[
    ["예쁘다","ye-ppeu-da","đẹp, xinh","옷이 정말 예뻐요.","Bộ đồ thật đẹp.","옷이: quần áo. 예뻐요: đẹp (예쁘다 → 예뻐요, rụng 으). 정말: thật."],
    ["잘생기다","jal-saeng-gi-da","đẹp trai","그 배우는 잘생겼어요.","Diễn viên đó đẹp trai.","잘생겼어요: đẹp trai (thường dùng dạng -았/었어요 chỉ trạng thái; định ngữ: 잘생긴). 그: đó. 배우: diễn viên."],
    ["귀엽다","gwi-yeop-da","dễ thương","강아지가 귀여워요.","Cún con dễ thương.","강아지가: cún con. 귀여워요: dễ thương (bất quy tắc ㅂ)."],
    ["키가 크다","ki-ga keu-da","cao (người)","형은 키가 커요.","Anh tôi cao.","키가 커요: cao (크다 → 커요). 형: anh trai."],
    ["키가 작다","ki-ga jak-da","thấp (người)","저는 키가 작아요.","Tôi thấp.","키가 작아요: dáng thấp. 저는: tôi (chủ đề)."],
    ["날씬하다","nal-ssin-ha-da","thon thả","언니는 날씬해요.","Chị tôi thon thả.","언니는: chị gái. 날씬해요: thon thả."],
    ["뚱뚱하다","ttung-ttung-ha-da","mập","고양이가 좀 뚱뚱해요.","Con mèo hơi mập.","고양이가: con mèo. 좀: hơi. 뚱뚱해요: mập."],
    ["마르다","ma-reu-da","gầy","요즘 많이 말랐어요.","Dạo này gầy đi nhiều.","말랐어요: đã gầy (bất quy tắc 르, quá khứ chỉ trạng thái). 요즘: dạo này. 많이: nhiều."],
    ["멋있다","meo-sit-da","phong độ, ngầu","그 정장 멋있어요.","Bộ vest đó ngầu.","그 정장: bộ vest đó (lược tiểu từ 이 trong văn nói). 멋있어요: ngầu."],
    ["아름답다","a-reum-dap-da","đẹp đẽ","경치가 아름다워요.","Phong cảnh đẹp.","경치가: phong cảnh. 아름다워요: đẹp (bất quy tắc ㅂ)."],
    ["젊다","jeom-da","trẻ","우리 엄마는 젊어 보여요.","Mẹ tôi trông trẻ.","젊어 보여요: trông trẻ (A-아/어 보이다: trông có vẻ). 우리: của tôi, của chúng tôi (dùng thân thuộc cho người nhà). 엄마: mẹ."],
    ["늙다","neuk-da","già đi, lão hóa","할아버지가 많이 늙으셨어요.","Ông đã già đi nhiều.","늙으셨어요: đã già đi (늙다 + -(으)시- + -었어요). 할아버지: ông. 많이: nhiều."]
  ]],
  ["tt_kichthuoc","Kích thước & Hình dạng","📏",[
    ["크다","keu-da","to, lớn","이 가방은 커요.","Cái túi này to.","가방은: túi. 커요: to (크다 rụng 으). 이: này."],
    ["작다","jak-da","nhỏ","방이 너무 작아요.","Phòng quá nhỏ.","너무: quá. 작아요: nhỏ. 방: phòng."],
    ["길다","gil-da","dài","머리가 길어요.","Tóc dài.","머리가: tóc. 길어요: dài."],
    ["짧다","jjal-da","ngắn","바지가 짧아요.","Quần ngắn.","바지가: quần. 짧아요: ngắn."],
    ["넓다","neol-da","rộng","거실이 넓어요.","Phòng khách rộng.","거실이: phòng khách. 넓어요: rộng."],
    ["좁다","jop-da","hẹp","길이 좁아요.","Đường hẹp.","길이: con đường. 좁아요: hẹp."],
    ["높다","nop-da","cao","산이 높아요.","Núi cao.","산이: núi. 높아요: cao."],
    ["낮다","nat-ta","thấp","책상이 낮아요.","Bàn thấp.","책상이: bàn học. 낮아요: thấp."],
    ["두껍다","du-kkeop-da","dày","이 책은 두꺼워요.","Quyển sách này dày.","두꺼워요: dày (bất quy tắc ㅂ). 이: này. 책: sách."],
    ["얇다","yal-da","mỏng","얇은 옷을 입었어요.","Tôi mặc quần áo mỏng.","얇은 옷: quần áo mỏng. 입었어요: đã mặc."],
    ["무겁다","mu-geop-da","nặng","짐이 무거워요.","Hành lý nặng.","짐이: hành lý. 무거워요: nặng."],
    ["가볍다","ga-byeop-da","nhẹ","노트북이 가벼워요.","Laptop nhẹ.","노트북이: laptop. 가벼워요: nhẹ."],
    ["둥글다","dung-geul-da","tròn","달이 둥글어요.","Mặt trăng tròn.","달이: mặt trăng. 둥글어요: tròn."],
    ["깊다","gip-da","sâu","바다가 깊어요.","Biển sâu.","바다가: biển. 깊어요: sâu."]
  ]],
  ["tt_muivi","Mùi vị","😋",[
    ["맛있다","ma-sit-da","ngon","이 김치 맛있어요.","Kim chi này ngon.","이 김치: kim chi này (lược tiểu từ 가 trong văn nói). 맛있어요: ngon."],
    ["맛없다","ma-deop-da","dở","음식이 맛없어요.","Đồ ăn dở.","음식이: đồ ăn. 맛없어요: không ngon."],
    ["맵다","maep-da","cay","떡볶이가 매워요.","Tteokbokki cay.","매워요: cay (bất quy tắc ㅂ). 떡볶이: bánh gạo cay."],
    ["달다","dal-da","ngọt","케이크가 너무 달아요.","Bánh quá ngọt.","케이크가: bánh kem. 달아요: ngọt. 너무: quá."],
    ["짜다","jja-da","mặn","국이 좀 짜요.","Canh hơi mặn.","국이: canh. 짜요: mặn. 좀: hơi."],
    ["시다","si-da","chua","레몬이 셔요.","Chanh chua.","셔요: chua (시다 + 어요 → 셔요). 레몬: chanh."],
    ["쓰다","sseu-da","đắng","약이 써요.","Thuốc đắng.","약이: thuốc. 써요: đắng (rụng 으)."],
    ["싱겁다","sing-geop-da","nhạt","찌개가 싱거워요.","Món canh hầm nhạt.","찌개가: món canh hầm. 싱거워요: nhạt."],
    ["고소하다","go-so-ha-da","bùi, thơm béo","깨가 고소해요.","Vừng thơm bùi.","깨: vừng/mè. 고소해요: thơm bùi."],
    ["느끼하다","neu-kki-ha-da","ngấy","피자가 좀 느끼해요.","Pizza hơi ngấy.","느끼해요: ngấy (nhiều dầu mỡ). 피자: pizza. 좀: hơi."],
    ["담백하다","dam-bae-ka-da","thanh đạm","이 국은 담백해요.","Canh này thanh đạm.","담백해요: thanh, không béo. 이: này. 국: canh."],
    ["바삭하다","ba-sa-ka-da","giòn","치킨이 바삭해요.","Gà rán giòn.","치킨이: gà rán. 바삭해요: giòn."]
  ]],
  ["tt_trangthai","Trạng thái & Cảm giác","🙂",[
    ["피곤하다","pi-gon-ha-da","mệt mỏi","눈이 피곤해요.","Mắt mỏi.","눈이: mắt. 피곤해요: mệt, mỏi."],
    ["바쁘다","ba-ppeu-da","bận","요즘 일 때문에 바빠요.","Dạo này tôi bận vì công việc.","요즘: dạo này. 일 때문에: vì công việc. 바빠요: bận (바쁘다 → 바빠요, rụng 으)."],
    ["한가하다","han-ga-ha-da","rảnh rỗi","주말에 한가해요?","Cuối tuần bạn rảnh không?","주말에: vào cuối tuần. 한가해요?: rảnh không?"],
    ["배고프다","bae-go-peu-da","đói","배고파요. 밥 먹어요.","Tôi đói. Tôi ăn cơm.","배고파요: đói (rụng 으). 밥 먹어요: ăn cơm."],
    ["배부르다","bae-bu-reu-da","no","밥을 많이 먹어서 배가 불러요.","Ăn nhiều cơm nên bụng no.","밥을: cơm (밥 + 을). 많이: nhiều. 먹어서: vì ăn nên (먹다 + 아/어서). 배가 불러요: bụng no (배부르다 bất quy tắc 르)."],
    ["졸리다","jol-li-da","buồn ngủ","수업 시간에 졸려요.","Trong giờ học buồn ngủ.","수업 시간에: trong giờ học. 졸려요: buồn ngủ."],
    ["아프다","a-peu-da","đau, ốm","다리가 아파요.","Tôi đau chân.","다리가: chân. 아파요: đau."],
    ["편하다","pyeon-ha-da","thoải mái, tiện","이 신발은 편해요.","Đôi giày này thoải mái.","신발은: giày. 편해요: thoải mái. 이: này."],
    ["불편하다","bul-pyeon-ha-da","bất tiện, khó chịu","의자가 불편해요.","Cái ghế ngồi không thoải mái.","의자가: ghế. 불편해요: không thoải mái."],
    ["시끄럽다","si-kkeu-reop-da","ồn ào","밖이 시끄러워요.","Bên ngoài ồn ào.","밖이: bên ngoài. 시끄러워요: ồn (bất quy tắc ㅂ)."],
    ["깨끗하다","kkae-kkeu-ta-da","sạch sẽ","방이 깨끗해요.","Phòng sạch sẽ.","방이: phòng. 깨끗해요: sạch."],
    ["더럽다","deo-reop-da","bẩn","신발이 더러워요.","Giày bẩn.","신발이: giày. 더러워요: bẩn (bất quy tắc ㅂ)."],
    ["심심하다","sim-sim-ha-da","buồn chán","집에 혼자 있어서 심심해요.","Ở nhà một mình nên chán.","혼자 있어서: vì ở một mình. 심심해요: chán. 집: nhà."]
  ]],
  ["tt_dovat","Đồ vật & Giá cả","🏷️",[
    ["비싸다","bi-ssa-da","đắt","이 시계는 비싸요.","Đồng hồ này đắt.","시계는: đồng hồ. 비싸요: đắt. 이: này."],
    ["싸다","ssa-da","rẻ","시장 과일이 싸요.","Trái cây ở chợ rẻ.","시장 과일: trái cây chợ. 싸요: rẻ."],
    ["새롭다","sae-rop-da","mới mẻ","새로운 휴대폰을 샀어요.","Tôi đã mua một chiếc điện thoại mới (mẫu mới).","새로운: mới mẻ/mẫu mới (định ngữ, bất quy tắc ㅂ; điện thoại mới mua là 새 휴대폰). 샀어요: đã mua. 휴대폰: điện thoại di động."],
    ["낡다","nak-da","cũ kỹ","가방이 낡았어요.","Cái túi đã cũ.","낡았어요: cũ (dạng quá khứ chỉ trạng thái). 가방: túi."],
    ["튼튼하다","teun-teun-ha-da","chắc chắn (kết cấu), bền","이 책상은 튼튼해요.","Bàn này chắc chắn.","튼튼해요: chắc chắn (kết cấu), bền. 이: này. 책상: bàn."],
    ["부드럽다","bu-deu-reop-da","mềm mại","이 수건은 부드러워요.","Khăn này mềm.","수건은: khăn. 부드러워요: mềm. 이: này."],
    ["딱딱하다","ttak-tta-ka-da","cứng","빵이 딱딱해요.","Bánh mì cứng.","빵이: bánh mì. 딱딱해요: cứng."],
    ["편리하다","pyeol-li-ha-da","tiện lợi","지하철이 편리해요.","Tàu điện ngầm tiện lợi.","지하철이: tàu điện ngầm. 편리해요: tiện lợi."],
    ["뜨겁다","tteu-geop-da","nóng (vật)","커피가 뜨거워요.","Cà phê nóng.","뜨거워요: nóng (đồ vật), bất quy tắc ㅂ. 커피: cà phê."],
    ["차갑다","cha-gap-da","lạnh (vật)","손이 차가워요.","Tay lạnh.","손이: tay. 차가워요: lạnh."],
    ["밝다","bak-da","sáng","방이 밝아요.","Phòng sáng.","밝아요: sáng. 방: phòng."],
    ["어둡다","eo-dup-da","tối","밖이 어두워요.","Bên ngoài tối.","어두워요: tối (bất quy tắc ㅂ). 밖: bên ngoài."]
  ]]
  ];
  window.KR_ADJ_TOPICS = G.map(function(g){
    return {id:g[0], name:g[1], emoji:g[2], parent:"tinhtu", words:g[3].map(function(r){
      return {kr:r[0], roman:r[1], vi:r[2], ex:[{kr:r[3], vi:r[4], g:r[5]}]};
    })};
  });
})();
