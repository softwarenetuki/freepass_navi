// ==========================================
// 1. フリー切符マスターデータ（関東1都6県＋山梨・福島・宮城 31件）
// durationSortValue: 1（1日・24時間）/ 1.5（1〜2日）/ 2（2日）/ 3（3日）/ 4（4日）
// ==========================================
const ticketsData = [
  {
    id: 1,
    name: "東京メトロ24時間券",
    railways: "東京メトロ全線",
    coveredLines: ["東京メトロ"],
    prefectures: ["東京都"],
    dayCondition: "daily",
    validDurationLabel: "24時間有効",
    durationSortValue: 1,
    style: ["寺社仏閣", "グルメ", "お土産・直売", "レトロ街歩き・歴史散策", "博物館・美術館めぐり"],
    level: "超初心者向け",
    price: "大人 700円 小児 350円",
    catchcopy: "4回乗れば元が取れる都内観光の最強パス",
    good_point: "券売機やQRコードですぐ買えて、使用開始から24時間使えるので1泊2日にも便利。",
    caution: "都営地下鉄（大江戸線・浅草線など）やJR山手線には乗れません。"
  },
  {
    id: 2,
    name: "東京フリーきっぷ",
    railways: "JR線(23区内)・東京メトロ・都営地下鉄・日暮里-舎人ライナー・東京さくらトラム・都営バス",
    coveredLines: ["JR（23区内）", "東京メトロ", "都営地下鉄", "都電荒川線", "日暮里-舎人ライナー", "都営バス"],
    prefectures: ["東京都"],
    dayCondition: "daily",
    validDurationLabel: "1日間有効",
    durationSortValue: 1,
    style: ["寺社仏閣", "グルメ", "景色", "お土産・直売", "レトロ街歩き・歴史散策", "花・季節の絶景", "博物館・美術館めぐり"],
    level: "超初心者向け",
    price: "大人 1,720円 小児 860円",
    catchcopy: "路線図が読めなくても安心！23区内の電車・地下鉄・バスが全部乗れる",
    good_point: "JRも地下鉄も都バスも網羅。乗り換え検索で出てきた路線にそのまま乗れるので改札で迷いません。",
    caution: "1日あたり5〜6回以上乗り降りしないと元が取りにくい少し高めな価格設定。"
  },
  {
    id: 3,
    name: "のんびりホリデーSuicaパス",
    railways: "JR東日本（東京近郊エリアの普通・快速列車）",
    coveredLines: ["JR（23区内）", "JR中央線", "JR横浜線・横須賀線", "JR東海道線（神奈川）", "JR宇都宮線・高崎線", "JR常磐線・水戸線", "JR総武線・内房線・外房線・成田線", "JR両毛線・上越線・吾妻線", "JR中央本線（山梨）", "東京モノレール", "りんかい線"],
    prefectures: ["東京都", "神奈川県", "千葉県", "埼玉県", "茨城県", "栃木県", "群馬県", "山梨県"],
    dayCondition: "weekend_only",
    validDurationLabel: "1日間有効",
    durationSortValue: 1,
    style: ["寺社仏閣", "グルメ", "景色", "酒蔵・ワイナリー", "鉄道・乗り物体験", "レトロ街歩き・歴史散策", "自然・ハイキング", "花・季節の絶景"],
    level: "慣れてきた人向け",
    price: "大人 2,850円 小児 1,420円",
    catchcopy: "手持ちのSuicaがそのまま関東広域パスに変身",
    good_point: "モバイルSuicaや券売機で手持ちのSuicaに搭載可能。鎌倉・高尾山・川越・成田など少し遠くへ行くならこれ。",
    caution: "土日祝・長期休み限定。平日には使えず、新幹線も乗れません。"
  },
  {
    id: 4,
    name: "江の島・鎌倉フリーパス",
    railways: "小田急電鉄・江ノ島電鉄",
    coveredLines: ["小田急線（藤沢〜片瀬江ノ島）", "江ノ島電鉄"],
    prefectures: ["神奈川県"],
    dayCondition: "daily",
    validDurationLabel: "1日間有効",
    durationSortValue: 1,
    style: ["寺社仏閣", "グルメ", "景色", "お土産・直売", "鉄道・乗り物体験", "レトロ街歩き・歴史散策", "花・季節の絶景"],
    level: "超初心者向け",
    price: "発駅により変動\n例：新宿発 大人1,640円 小児430円\n  町田発 大人1,180円 小児430円",
    fareVariants: [{ id: "standard", name: "通常のフリーパス", summary: "小田急線の往復と江ノ電・小田急線フリー区間を利用", area: "小田急線（発駅〜藤沢駅の往復）＋小田急線（藤沢〜片瀬江ノ島）＋江ノ電全線", benefits: ["江ノ電全線が乗り降り自由", "小田急線の藤沢〜片瀬江ノ島間が乗り降り自由", "沿線施設などの優待あり"] }],
    fareStations: [
      { name: "新宿", prices: { standard: { adult: 1640, child: 430 } } },
      { name: "町田", prices: { standard: { adult: 1180, child: 430 } } }
    ],
    fareSource: "https://enokama.jp/feature/4419/",
    catchcopy: "初めての鎌倉・江ノ島ならこれ1枚で完結",
    good_point: "小田急線の往復＋江ノ電全線乗り放題がセット。スマホ（EMot）でも買えて、沿線施設の割引特典も豊富。",
    caution: "特急ロマンスカーに乗る場合は、別途特急券の購入が必要です。"
  },
  {
    id: 5,
    name: "みさきまぐろきっぷ",
    railways: "京浜急行電鉄・京急バス",
    coveredLines: ["京急線（三崎口方面）", "京急バス（三浦・三崎）"],
    prefectures: ["神奈川県"],
    dayCondition: "daily",
    validDurationLabel: "1日間有効",
    durationSortValue: 1,
    style: ["グルメ", "景色", "お土産・直売"],
    level: "超初心者向け",
    price: "発駅・利用日・券種で変動\n（デジタル大人3,650円〜5,150円）",
    fareVariants: [
      { id: "A", name: "デジタル A料金", summary: "利用日によって適用される価格区分", area: "京急線（発駅〜三崎口方面の往復）＋京浜急行バスフリー区間", benefits: ["電車＆バス乗車券", "まぐろまんぷく券", "三浦・三崎おもひで券"] },
      { id: "B", name: "デジタル B料金", summary: "利用日によって適用される価格区分", area: "京急線（発駅〜三崎口方面の往復）＋京浜急行バスフリー区間", benefits: ["電車＆バス乗車券", "まぐろまんぷく券", "三浦・三崎おもひで券"] },
      { id: "C", name: "デジタル C料金", summary: "利用日によって適用される価格区分", area: "京急線（発駅〜三崎口方面の往復）＋京浜急行バスフリー区間", benefits: ["電車＆バス乗車券", "まぐろまんぷく券", "三浦・三崎おもひで券"] },
      { id: "D", name: "デジタル D料金", summary: "利用日によって適用される価格区分", area: "京急線（発駅〜三崎口方面の往復）＋京浜急行バスフリー区間", benefits: ["電車＆バス乗車券", "まぐろまんぷく券", "三浦・三崎おもひで券"] },
      { id: "magnetic", name: "磁気乗車券", summary: "磁気きっぷの発売額", area: "京急線（発駅〜三崎口方面の往復）＋京浜急行バスフリー区間", benefits: ["電車＆バス乗車券", "まぐろまんぷく券", "三浦・三崎おもひで券"] }
    ],
    fareStations: [
      { name: "泉岳寺", prices: { A: { adult: 3850, child: 2950 }, B: { adult: 4100, child: 2950 }, C: { adult: 4500, child: 2950 }, D: { adult: 5000, child: 2950 } } },
      { name: "品川", prices: { A: { adult: 3850, child: 2950 }, B: { adult: 4100, child: 2950 }, C: { adult: 4500, child: 2950 }, D: { adult: 5000, child: 2950 }, magnetic: { adult: 5000, child: 3450 } } },
      { name: "横浜", prices: { A: { adult: 3750, child: 2950 }, B: { adult: 3980, child: 2950 }, C: { adult: 4350, child: 2950 }, D: { adult: 4850, child: 2950 }, magnetic: { adult: 4850, child: 3450 } } },
      { name: "上大岡", prices: { A: { adult: 3700, child: 2950 }, B: { adult: 3890, child: 2950 }, C: { adult: 4170, child: 2950 }, D: { adult: 4670, child: 2950 }, magnetic: { adult: 4670, child: 3450 } } },
      { name: "金沢八景", prices: { A: { adult: 3650, child: 2950 }, B: { adult: 3790, child: 2950 }, C: { adult: 3990, child: 2950 }, D: { adult: 4490, child: 2950 }, magnetic: { adult: 4490, child: 3450 } } }
    ],
    fareSource: "https://newcal.jp/ticket/ja/ticket_shop_products_content.php?ticket_product_code=TP_LB7DB-P_ECKJP",
    catchcopy: "電車＋バス＋まぐろ食事券＋お土産券が全部セット",
    good_point: "手ぶら感覚で三浦半島のグルメ旅が楽しめます。デジタルきっぷなら利用日に応じてお得に購入可能。",
    caution: "人気店はランチ時に混雑し、店舗によって定休日も異なるため候補を2〜3個決めておくのが安心。"
  },
  {
    id: 6,
    name: "箱根フリーパス",
    railways: "小田急電鉄・箱根登山鉄道・箱根登山バス・箱根ロープウェイ・箱根海賊船ほか",
    coveredLines: ["箱根登山鉄道", "箱根ロープウェイ・海賊船", "箱根登山バス"],
    prefectures: ["神奈川県"],
    dayCondition: "daily",
    validDurationLabel: "2日間有効",
    durationSortValue: 2,
    style: ["寺社仏閣", "温泉", "景色", "鉄道・乗り物体験", "花・季節の絶景", "博物館・美術館めぐり"],
    level: "超初心者向け",
    price: "発駅・有効期間で変動\n例：新宿発2日間 大人7,100円 小児1,600円",
    fareVariants: [
      { id: "2day", name: "2日間有効", summary: "2日間の箱根周遊", area: "小田急線（発駅〜小田原駅の往復）＋箱根の指定8交通機関", benefits: ["箱根登山電車・ケーブルカー・ロープウェイ・海賊船など8つの乗り物", "約70施設の優待"] },
      { id: "3day", name: "3日間有効", summary: "3日間の箱根周遊", area: "小田急線（発駅〜小田原駅の往復）＋箱根の指定8交通機関", benefits: ["箱根登山電車・ケーブルカー・ロープウェイ・海賊船など8つの乗り物", "約70施設の優待"] }
    ],
    fareStations: [
      { name: "新宿", prices: { "2day": { adult: 7100, child: 1600 }, "3day": { adult: 7500, child: 1850 } } },
      { name: "代々木上原", prices: { "2day": { adult: 7100, child: 1600 }, "3day": { adult: 7500, child: 1850 } } },
      { name: "町田", prices: { "2day": { adult: 6820, child: 1600 }, "3day": { adult: 7220, child: 1850 } } },
      { name: "小田原", prices: { "2day": { adult: 6000, child: 1500 }, "3day": { adult: 6400, child: 1750 } } },
      { name: "箱根湯本", prices: { "2day": { adult: 6000, child: 1500 }, "3day": { adult: 6400, child: 1750 } } },
      { name: "御殿場", prices: { "2day": { adult: 6000, child: 1500 }, "3day": { adult: 6400, child: 1750 } } },
      { name: "三島", prices: { "2day": { adult: 6000, child: 1500 }, "3day": { adult: 6400, child: 1750 } } }
    ],
    fareSource: "https://www.odakyu-freepass.jp/hakone/buy.html",
    catchcopy: "登山電車・ロープウェイ・海賊船など8種類の乗り物が乗り放題",
    good_point: "箱根ゴールデンコースを回るなら圧倒的にお得。移動そのものがアトラクションになり、約70施設の優待もつきます。",
    caution: "基本は2日間有効（1日券なし）。ロマンスカーは別途特急券が必要で、伊豆箱根バスには乗れません。"
  },
  {
    id: 7,
    name: "秩父フリーきっぷ",
    railways: "西武鉄道",
    coveredLines: ["西武鉄道（秩父方面）"],
    prefectures: ["埼玉県"],
    dayCondition: "daily",
    validDurationLabel: "2日間有効",
    durationSortValue: 2,
    style: ["寺社仏閣", "グルメ", "温泉", "お土産・直売", "酒蔵・ワイナリー", "自然・ハイキング", "花・季節の絶景"],
    level: "超初心者向け",
    price: "発駅で変動\n例：池袋発 大人2,540円 小児1,190円",
    fareVariants: [{ id: "standard", name: "秩父フリーきっぷ", summary: "西武線の発駅により発売額が変わる", area: "西武線各駅〜西武秩父方面の往復＋秩父エリアのフリー区間", benefits: ["西武線の往復乗車", "秩父エリアの対象区間が乗り降り自由"] }],
    fareStations: [
      { name: "池袋", prices: { standard: { adult: 2540, child: 1190 } } },
      { name: "練馬", prices: { standard: { adult: 2480, child: 1170 } } },
      { name: "石神井公園", prices: { standard: { adult: 2440, child: 1150 } } },
      { name: "所沢", prices: { standard: { adult: 2240, child: 1070 } } },
      { name: "小手指", prices: { standard: { adult: 2180, child: 1030 } } },
      { name: "飯能", prices: { standard: { adult: 2000, child: 950 } } },
      { name: "西武新宿", prices: { standard: { adult: 2540, child: 1190 } } },
      { name: "高田馬場", prices: { standard: { adult: 2540, child: 1190 } } },
      { name: "田無", prices: { standard: { adult: 2380, child: 1130 } } },
      { name: "本川越", prices: { standard: { adult: 2480, child: 1170 } } }
    ],
    fareSource: "https://www.seiburailway.jp/file.jsp?en%2Fticket%2Ffile%2Fchichibufree_20260314.pdf=",
    catchcopy: "都心から約1時間半で行ける自然＆パワースポット旅",
    good_point: "西武線の往復と秩父エリア（芦ヶ久保〜西武秩父）の乗り放題が2日間有効。日帰りでも1泊でも使いやすいです。",
    caution: "特急ラビューに乗る場合は別途特急券が必要。長瀞方面（秩父鉄道）へ行く場合は区間を確認。"
  },
  {
    id: 8,
    name: "サンキュー♥ちばフリーパス",
    railways: "JR東日本（千葉県内）・小湊鐵道・いすみ鉄道・銚子電鉄・流鉄・東京湾フェリーほか",
    coveredLines: ["JR総武線・内房線・外房線・成田線", "小湊鐵道", "いすみ鉄道", "銚子電鉄", "流鉄", "東京湾フェリー"],
    prefectures: ["千葉県"],
    dayCondition: "seasonal",
    validDurationLabel: "2日間有効・期間限定",
    durationSortValue: 2,
    dynamicSeasonSchedule: true,
    availablePeriods: sanqChibaSchedule.periods,
    seasonBadgeText: sanqChibaSchedule.badgeText,
    style: ["寺社仏閣", "グルメ", "温泉", "景色", "お土産・直売", "酒蔵・ワイナリー", "鉄道・乗り物体験", "レトロ街歩き・歴史散策", "自然・ハイキング", "花・季節の絶景", "博物館・美術館めぐり"],
    level: "慣れてきた人向け",
    price: "大人 4,170円 小児 2,080円",
    catchcopy: "千葉県内のJR・ローカル線・フェリーまで2日間乗り放題",
    good_point: "房総半島をぐるっと一周したい中級者にも人気。小湊鉄道やいすみ鉄道などのローカル線や東京湾フェリーも対象。",
    caution: "通年販売ではなく期間限定発売（秋や早春など）のため、旅行時期に発売されているか事前確認が必須。"
  },
  {
    id: 9,
    name: "ぐんまワンデーローカルパス",
    railways: "JR東日本（群馬県内）・上毛電気鉄道・上信電鉄・わたらせ渓谷鐵道・東武鉄道一部ほか",
    coveredLines: ["JR両毛線・上越線・吾妻線", "上信電鉄", "上毛電気鉄道", "わたらせ渓谷鐵道"],
    prefectures: ["群馬県"],
    dayCondition: "daily",
    validDurationLabel: "1日間有効",
    durationSortValue: 1,
    style: ["グルメ", "温泉", "お土産・直売", "酒蔵・ワイナリー", "鉄道・乗り物体験", "レトロ街歩き・歴史散策", "自然・ハイキング", "花・季節の絶景", "博物館・美術館めぐり"],
    level: "慣れてきた人向け",
    price: "大人 2,500円 小児 1,250円",
    catchcopy: "群馬県内のJRもローカル私鉄も1日乗り放題の鉄旅パス",
    good_point: "JR線に加え、わたらせ渓谷鐵道・上信電鉄・上毛電鉄などの私鉄や一部バスも対象。スマホ（GunMaaS等）で購入できます。",
    caution: "設定期間内の利用が可能（時期により土日祝限定になる場合あり）。新幹線や特急の特急券は別途必要。"
  },
  {
    id: 10,
    name: "デジタル日光世界遺産フリーパス",
    railways: "東武鉄道・東武バス日光",
    coveredLines: ["東武日光線・鬼怒川線", "東武バス日光（世界遺産）"],
    prefectures: ["栃木県"],
    dayCondition: "daily",
    validDurationLabel: "2日間有効",
    durationSortValue: 2,
    style: ["寺社仏閣", "グルメ", "お土産・直売", "レトロ街歩き・歴史散策"],
    level: "超初心者向け",
    price: "浅草発 大人 3,000円 小児 1,500円",
    catchcopy: "浅草からの往復＋日光の世界遺産めぐりバスが2日間乗り放題",
    good_point: "スマホ画面を見せるだけで東武線の往復と日光エリアの電車・バスに乗車可能。東照宮周辺の観光に最適です。",
    caution: "中禅寺湖・華厳の滝まで足を延ばす場合は、対象範囲が広い「デジタル中禅寺・華厳の滝フリーパス」を検討してください。"
  },
  {
    id: 11,
    name: "デジタル鬼怒川温泉フリーパス",
    railways: "東武鉄道",
    coveredLines: ["東武日光線・鬼怒川線"],
    prefectures: ["栃木県"],
    dayCondition: "daily",
    validDurationLabel: "2日間有効",
    durationSortValue: 2,
    style: ["温泉", "鉄道・乗り物体験", "博物館・美術館めぐり"],
    level: "超初心者向け",
    price: "浅草発 大人 3,000円 小児 1,500円",
    catchcopy: "浅草から鬼怒川温泉へお得に往復！テーマパーク優待も充実",
    good_point: "浅草〜鬼怒川温泉間の往復と下今市〜新藤原間の乗り放題が2日間有効。日光江戸村や東武ワールドスクウェアの割引特典付き。",
    caution: "特急スペーシアXやリバティに乗る場合は別途特急券が必要。路線バスはフリー区間に含まれません。"
  },
  {
    id: 12,
    name: "ときわ路パス",
    railways: "JR東日本（茨城県内）・ひたちなか海浜鉄道・鹿島臨海鉄道・関東鉄道・真岡鐵道",
    coveredLines: ["JR常磐線・水戸線", "ひたちなか海浜鉄道", "鹿島臨海鉄道", "関東鉄道", "真岡鐵道"],
    prefectures: ["茨城県"],
    dayCondition: "weekend_only",
    validDurationLabel: "1日間有効",
    durationSortValue: 1,
    style: ["寺社仏閣", "グルメ", "景色", "お土産・直売", "酒蔵・ワイナリー", "鉄道・乗り物体験", "レトロ街歩き・歴史散策", "花・季節の絶景", "博物館・美術館めぐり"],
    level: "慣れてきた人向け",
    price: "大人 2,430円 小児 650円",
    catchcopy: "茨城県内のJR線＋ローカル私鉄4社が1日乗り放題",
    good_point: "常磐線・水戸線・水郡線に加え、ひたちなか海浜鉄道・鹿島臨海鉄道・関東鉄道・真岡鐵道まで乗れる太っ腹な1日券。",
    caution: "春・秋などの期間限定の土日祝のみ発売・利用可能。都内からの往復分は含まれないためフリーエリア入口までの切符が別途必要。"
  },
  {
    id: 13,
    name: "TX！1日乗り放題きっぷ",
    railways: "つくばエクスプレス全線（秋葉原〜つくば）",
    coveredLines: ["つくばエクスプレス"],
    prefectures: ["東京都", "埼玉県", "千葉県", "茨城県"],
    dayCondition: "daily",
    validDurationLabel: "1日間有効",
    durationSortValue: 1,
    style: ["寺社仏閣", "グルメ", "自然・ハイキング", "博物館・美術館めぐり"],
    level: "超初心者向け",
    price: "大人 2,560円 小児 690円",
    catchcopy: "秋葉原〜つくばの単純往復と同額！途中下車するほどお得",
    good_point: "つくばエクスプレス全線が1日乗り放題。秋葉原からつくばまで往復するだけで元が取れるため、初心者でも計算いらずです。",
    caution: "発売期間が限定（GW・夏休み・年末年始・土日祝の特定キャンペーン時など）されている場合があるため事前に発売状況を確認。"
  },
  {
    id: 14,
    name: "休日おでかけパス",
    railways: "JR東日本（東京近郊フリーエリア）・りんかい線・東京モノレール",
    coveredLines: ["JR（23区内）", "JR中央線", "JR横浜線・横須賀線", "JR東海道線（神奈川）", "JR宇都宮線・高崎線", "JR常磐線・水戸線", "JR総武線・内房線・外房線・成田線", "JR両毛線・上越線・吾妻線", "JR中央本線（山梨）", "東京モノレール", "りんかい線"],
    prefectures: ["東京都", "神奈川県", "千葉県", "埼玉県", "群馬県", "栃木県", "茨城県", "山梨県"],
    dayCondition: "weekend_or_designated",
    validDurationLabel: "1日間有効",
    durationSortValue: 1,
    style: ["寺社仏閣", "グルメ", "景色", "酒蔵・ワイナリー", "鉄道・乗り物体験", "レトロ街歩き・歴史散策", "自然・ハイキング", "博物館・美術館めぐり"],
    level: "慣れてきた人向け",
    price: "大人 2,950円 小児 1,470円",
    catchcopy: "JRの広いフリーエリアに、りんかい線・東京モノレールもプラス",
    good_point: "東京近郊のJR線普通・快速列車の普通車自由席に加え、りんかい線と東京モノレールも1日乗り降り自由。別途特急券等を購入すれば対象エリア内の新幹線・特急も利用できます。",
    caution: "土休日のほか、4/29〜5/5・7/20〜8/31・12/29〜1/3は平日も利用可能。東海道新幹線は対象外で、紙のきっぷのみです。"
  },
  {
    id: 15,
    name: "ヨコハマ・みなとみらいパス",
    railways: "JR京浜東北・根岸線（横浜〜新杉田）・横浜高速鉄道みなとみらい線",
    coveredLines: ["JR根岸線（横浜〜新杉田）", "みなとみらい線"],
    prefectures: ["神奈川県"],
    dayCondition: "daily",
    validDurationLabel: "1日間有効",
    durationSortValue: 1,
    style: ["グルメ", "景色", "お土産・直売", "レトロ街歩き・歴史散策", "博物館・美術館めぐり"],
    level: "超初心者向け",
    price: "大人 560円 小児 280円",
    catchcopy: "横浜・元町・中華街・みなとみらいを1枚で散策",
    good_point: "JR横浜〜新杉田間とみなとみらい線が1日乗り降り自由。横浜中華街、山下公園、赤レンガ倉庫、みなとみらいを巡る街歩きに便利です。",
    caution: "JRのフリー区間は横浜〜新杉田間です。三溪園などへ向かうバスや、エリア外の移動は別料金です。"
  },
  {
    id: 16,
    name: "東急線ワンデーパス",
    railways: "東急電鉄全線（こどもの国線を含む）",
    coveredLines: ["東急線"],
    prefectures: ["東京都", "神奈川県"],
    dayCondition: "daily",
    validDurationLabel: "1日間有効",
    durationSortValue: 1,
    style: ["グルメ", "景色", "レトロ街歩き・歴史散策", "博物館・美術館めぐり"],
    level: "超初心者向け",
    price: "大人 780円 小児 390円\n（Q SKIP限定 大人740円）",
    catchcopy: "渋谷・自由が丘・二子玉川・横浜方面を東急線で周遊",
    good_point: "東急線全線が1日乗り降り自由。沿線のカフェや商店街、街歩きを複数楽しむ日に向いています。",
    caution: "JR線・東京メトロ・横浜市営地下鉄は対象外です。モバイルPASMOやApple PayのPASMOなど、利用できないICカードがあります。"
  },
  {
    id: 17,
    name: "丹沢・大山フリーパス",
    railways: "小田急線（発駅〜本厚木・渋沢間の往復）・神奈川中央交通指定区間・大山ケーブル（Aキップのみ）",
    coveredLines: ["小田急線（厚木・秦野・伊勢原）", "大山ケーブル・神奈中バス"],
    prefectures: ["神奈川県"],
    dayCondition: "daily",
    validDurationLabel: "2日間有効（A・Bキップ）",
    durationSortValue: 2,
    style: ["寺社仏閣", "温泉", "鉄道・乗り物体験", "自然・ハイキング"],
    level: "慣れてきた人向け",
    price: "発駅・券種で変動\n（大人 790〜2,520円 小児 400〜920円）",
    fareVariants: [
      { id: "A", name: "Aキップ", summary: "大山ケーブルカーも利用したい人向け", area: "小田急線（選択した発駅〜本厚木・渋沢間の往復）＋指定区間のバス・鉄道＋大山ケーブルカー", benefits: ["大山ケーブルカーを利用可能", "指定区間のバス・鉄道が利用可能"] },
      { id: "B", name: "Bキップ", summary: "ケーブルカーを利用しない人向け", area: "小田急線（選択した発駅〜本厚木・渋沢間の往復）＋指定区間のバス・鉄道（大山ケーブルカーを除く）", benefits: ["指定区間のバス・鉄道が利用可能", "大山ケーブルカーは含まれない（利用時は別料金）"] }
    ],
    fareStations: [
      { name: "新宿", prices: { A: { adult: 2520, child: 920 }, B: { adult: 1560, child: 400 } } },
      { name: "新百合ヶ丘", prices: { A: { adult: 2180, child: 920 }, B: { adult: 1220, child: 400 } } },
      { name: "町田", prices: { A: { adult: 2060, child: 920 }, B: { adult: 1100, child: 400 } } },
      { name: "大和", prices: { A: { adult: 2120, child: 920 }, B: { adult: 1160, child: 400 } } },
      { name: "藤沢", prices: { A: { adult: 2330, child: 920 }, B: { adult: 1370, child: 400 } } }
    ],
    fareSource: "https://www.kanachu.co.jp/routebus/discount.html",
    catchcopy: "大山ハイキング・阿夫利神社・丹沢エリアの周遊に",
    good_point: "Aキップは大山ケーブルカー付き、Bキップはケーブルカーなし。小田急線の発駅に応じた往復割引と、指定区間のバス・鉄道の周遊を組み合わせられます。",
    caution: "発駅によって料金が変わります。Bキップに大山ケーブルカーは含まれず、ケーブルカーを利用する場合は別料金（割引あり）です。"
  },
  {
    id: 18,
    name: "デジタル中禅寺・華厳の滝フリーパス",
    railways: "東武鉄道・東武バス日光",
    coveredLines: ["東武日光線・鬼怒川線", "東武バス日光（世界遺産）", "東武バス日光（中禅寺・奥日光）"],
    prefectures: ["栃木県"],
    dayCondition: "daily",
    validDurationLabel: "4日間有効",
    durationSortValue: 4,
    style: ["寺社仏閣", "温泉", "景色", "鉄道・乗り物体験", "自然・ハイキング", "花・季節の絶景"],
    level: "慣れてきた人向け",
    price: "浅草発 大人 4,500円 小児 2,250円",
    catchcopy: "日光東照宮だけでなく中禅寺湖・華厳の滝まで足を延ばす旅に",
    good_point: "NIKKO MaaSで購入するデジタルパス。世界遺産エリアから中禅寺湖・華厳の滝方面まで、対象の鉄道・バスを組み合わせて4日間周遊できます。",
    caution: "表示価格は浅草発の目安です。発駅や季節で価格が異なる場合があり、特急・SL・DLは別料金です。購入画面で対象区間を確認してください。"
  },
  {
    id: 19,
    name: "富士山・富士五湖パスポート",
    railways: "富士急バス（河口湖・西湖・鳴沢・精進湖・本栖湖周遊バス、ふじっ湖号ほか）・富士急行線（河口湖〜下吉田間 ※電車セットのみ）",
    coveredLines: ["富士急行線（河口湖〜下吉田）", "河口湖・西湖・本栖湖周遊バス", "ふじっ湖号（忍野・山中湖）"],
    prefectures: ["山梨県"],
    dayCondition: "daily",
    validDurationLabel: "2日間有効",
    durationSortValue: 2,
    style: ["寺社仏閣", "グルメ", "温泉", "景色", "お土産・直売", "鉄道・乗り物体験", "花・季節の絶景", "博物館・美術館めぐり"],
    level: "超初心者向け",
    price: "券種で変動\nバスのみ：大人 3,300円 小児 1,660円\n富士急電車セット：大人 4,700円 小児 2,360円",
    fareVariants: [
      { id: "bus", name: "バスのみ", summary: "富士五湖エリアの周遊バス・対象路線バスが2日間乗り放題", area: "河口湖・西湖・鳴沢・精進湖・本栖湖周遊バス、ふじっ湖号、重複区間の富士急路線バス", benefits: ["富士五湖エリアの対象バスが2日間乗り放題", "河口湖遊覧船・パノラマロープウェイ・美術館など周辺施設の優待特典"] },
      { id: "train_set", name: "富士急電車セット", summary: "対象バス＋富士急行線（河口湖駅〜下吉田駅間）が2日間乗り放題", area: "バスのみの対象区間＋富士急行線（河口湖駅〜下吉田駅間）", benefits: ["対象バス＋富士急行線（河口湖〜下吉田）が2日間乗り放題", "周辺観光施設の割引・優待特典"] }
    ],
    fareStations: [
      { name: "河口湖駅・富士山駅・大月駅（共通価格）", prices: { bus: { adult: 3300, child: 1660 }, train_set: { adult: 4700, child: 2360 } } }
    ],
    fareSource: "https://www.fujikyu-railway.jp/ticket/ticket17.php",
    catchcopy: "1泊2日で富士五湖・忍野八海・新倉山浅間公園を網羅する定番パス",
    good_point: "河口湖・山中湖・忍野八海など富士五湖の主要スポットを結ぶ周遊バスに2日間乗り放題。電車セットなら下吉田駅（新倉山浅間公園最寄り）への移動もスムーズです。",
    caution: "富士登山バス・高速バス・富士吉田市内コミュニティバス（タウンスニーカー）は対象外です。大月〜下吉田間の電車運賃は含まれません。"
  },
  {
    id: 20,
    name: "富士山まるごときっぷ",
    railways: "富士急行線（河口湖〜下吉田）・富士急バス（河口湖・西湖・本栖湖周遊バス、ふじっ湖号ほか）",
    coveredLines: ["富士急行線（河口湖〜下吉田）", "河口湖・西湖・本栖湖周遊バス", "ふじっ湖号（忍野・山中湖）"],
    prefectures: ["山梨県"],
    dayCondition: "daily",
    validDurationLabel: "1日間有効",
    durationSortValue: 1,
    style: ["グルメ", "景色", "お土産・直売", "鉄道・乗り物体験", "花・季節の絶景"],
    level: "超初心者向け",
    price: "大人 3,000円 小児 2,000円",
    catchcopy: "電車＆周遊バス乗り放題＋沿線グルメ・お土産引換券つき1日パス",
    good_point: "河口湖〜下吉田間の電車と富士五湖エリアの周遊バスが1日乗り放題なうえ、提携店舗で使えるお食事・体験・お土産引換券がセットになっています。",
    caution: "発売日当日のみ有効（前売りなし）。富士山ビュー特急やフジサン特急などの特急列車に乗る場合は別途料金が必要です。"
  },
  {
    id: 21,
    name: "河口湖・西湖・本栖湖エリアPASS",
    railways: "富士急バス（河口湖周遊バス・西湖周遊バス・鳴沢・精進湖・本栖湖周遊バスほか）",
    coveredLines: ["河口湖・西湖・本栖湖周遊バス"],
    prefectures: ["山梨県"],
    dayCondition: "daily",
    validDurationLabel: "1日間／2日間有効",
    durationSortValue: 1.5,
    style: ["温泉", "景色", "鉄道・乗り物体験", "自然・ハイキング", "花・季節の絶景", "博物館・美術館めぐり"],
    level: "超初心者向け",
    price: "期間・プランで変動\n1日券：大人 1,500円 小児 750円\n2日券：大人 2,000円 小児 1,000円",
    fareVariants: [
      { id: "1day", name: "1日券", summary: "河口湖・西湖・精進湖・本栖湖エリアの周遊バスが1日乗り放題", area: "河口湖周遊バス（レッドライン）、西湖周遊バス（グリーンライン）、鳴沢・精進湖・本栖湖周遊バス（ブルーライン）ほか", benefits: ["河口湖・西湖・本栖湖方面の周遊バスが1日乗り降り自由"] },
      { id: "2day", name: "2日券", summary: "河口湖・西湖・精進湖・本栖湖エリアの周遊バスが2日間乗り放題", area: "河口湖周遊バス（レッドライン）、西湖周遊バス（グリーンライン）、鳴沢・精進湖・本栖湖周遊バス（ブルーライン）ほか", benefits: ["河口湖・西湖・本栖湖方面の周遊バスが連続2日間乗り降り自由"] },
      { id: "r_coupon", name: "Rクーポン（河口湖周遊パス／2日券）", summary: "2日券＋パノラマロープウェイ往復＋河口湖遊覧船乗船券つき", area: "2日券のバス対象区間＋富士山パノラマロープウェイ＋河口湖遊覧船「天晴」", benefits: ["対象バス2日間乗り放題", "富士山パノラマロープウェイ往復乗車券", "河口湖遊覧船「天晴」乗船券"] }
    ],
    fareStations: [
      { name: "河口湖駅（共通価格）", prices: { "1day": { adult: 1500, child: 750 }, "2day": { adult: 2000, child: 1000 }, r_coupon: { adult: 3300, child: 1650 } } }
    ],
    fareSource: "https://www.fujikyubus.co.jp/shuyu",
    catchcopy: "河口湖美術館・大石公園・富岳風穴・鳴沢氷穴を手軽に巡るバスパス",
    good_point: "河口湖を中心に西湖・精進湖・本栖湖方面へ伸びる周遊バス（レッド・グリーン・ブルーライン）に特化しており、必要なエリアだけ無駄なく回れます。",
    caution: "山中湖・忍野八海方面へ行く「ふじっ湖号」や、富士急行線（電車）には乗車できません。"
  },
  {
    id: 22,
    name: "富士吉田・忍野・山中湖エリア共通フリークーポン",
    railways: "富士急バス（ふじっ湖号・重複区間の富士急路線バス）",
    coveredLines: ["ふじっ湖号（忍野・山中湖）"],
    prefectures: ["山梨県"],
    dayCondition: "daily",
    validDurationLabel: "1日間／2日間有効",
    durationSortValue: 1.5,
    style: ["寺社仏閣", "グルメ", "景色", "お土産・直売", "鉄道・乗り物体験", "花・季節の絶景"],
    level: "超初心者向け",
    price: "期間・プランで変動\n1日券：大人 1,800円 小児 900円\n2日券：大人 2,200円 小児 1,100円",
    fareVariants: [
      { id: "1day", name: "1日券", summary: "河口湖駅〜忍野八海〜山中湖エリアのバスが1日乗り放題", area: "ふじっ湖号全区間（河口湖駅・富士山駅・忍野八海・山中湖周辺）および重複区間の路線バス", benefits: ["ふじっ湖号および重複区間の路線バスが1日乗り降り自由", "沿線観光施設の割引特典"] },
      { id: "2day", name: "2日券", summary: "河口湖駅〜忍野八海〜山中湖エリアのバスが2日間乗り放題", area: "ふじっ湖号全区間（河口湖駅・富士山駅・忍野八海・山中湖周辺）および重複区間の路線バス", benefits: ["ふじっ湖号および重複区間の路線バスが連続2日間乗り降り自由", "沿線観光施設の割引特典"] },
      { id: "s_coupon", name: "Sクーポン（忍野＆山中湖周遊パス／1日券）", summary: "1日券＋山中湖遊覧船乗船券＋忍野しのびの里入園券つき", area: "1日券の対象バス区間＋山中湖遊覧船「白鳥の湖号」＋忍野しのびの里", benefits: ["対象バス1日乗り放題", "山中湖遊覧船「白鳥の湖号」乗船券", "忍野しのびの里日本庭園入園券"] }
    ],
    fareStations: [
      { name: "河口湖駅・富士山駅・旭日丘（共通価格）", prices: { "1day": { adult: 1800, child: 900 }, "2day": { adult: 2200, child: 1100 }, s_coupon: { adult: 3200, child: 1600 } } }
    ],
    fareSource: "https://www.fujikyubus.co.jp/fujikko",
    catchcopy: "忍野八海と山中湖をメインに楽しむならコスパ抜群の周遊バス券",
    good_point: "河口湖駅・富士山駅から忍野八海や山中湖へ行く際に便利。遊覧船や忍野しのびの里の入場券がセットになったプランも選べます。",
    caution: "西湖・本栖湖方面や河口湖北岸（大石公園方面）の周遊バスには乗れません。"
  },
  {
    id: 23,
    name: "富士吉田お出かけフリーきっぷ",
    railways: "富士急行線（発駅〜下吉田・月江寺・富士山間の往復＋3駅間乗り放題）・タウンスニーカー",
    coveredLines: ["富士急行線（河口湖〜下吉田）", "タウンスニーカー（富士吉田）"],
    prefectures: ["山梨県"],
    dayCondition: "daily",
    validDurationLabel: "1日間有効",
    durationSortValue: 1,
    style: ["寺社仏閣", "グルメ", "景色", "お土産・直売", "レトロ街歩き・歴史散策", "花・季節の絶景"],
    level: "超初心者向け",
    price: "発駅により変動\n（大人 510円〜1,850円 小児 360円〜1,020円）",
    fareVariants: [
      { id: "standard", name: "富士吉田お出かけフリーきっぷ", summary: "発駅からの往復＋下吉田〜富士山駅間の電車・市内循環バス乗り放題", area: "富士急行線（発駅〜フリー区間の往復＋下吉田・月江寺・富士山駅間）＋富士吉田市内循環バス「タウンスニーカー」", benefits: ["下吉田・月江寺・富士山駅間の電車が1日乗り降り自由", "富士吉田市内循環バス「タウンスニーカー」が1日乗り降り自由"] }
    ],
    fareStations: [
      { name: "大月・上大月", prices: { standard: { adult: 1850, child: 1020 } } },
      { name: "都留市・谷村町", prices: { standard: { adult: 1230, child: 720 } } },
      { name: "都留文科大学前・十日市場", prices: { standard: { adult: 1130, child: 670 } } },
      { name: "富士山・下吉田・富士急ハイランド", prices: { standard: { adult: 510, child: 360 } } },
      { name: "河口湖", prices: { standard: { adult: 560, child: 390 } } }
    ],
    fareSource: "https://www.fujikyu-railway.jp/ticket/ticket07.php",
    catchcopy: "新倉山浅間公園・本町通り・吉田のうどん巡りに最適な格安きっぷ",
    good_point: "新倉山浅間公園（忠霊塔）やレトロな本町通り、北口本宮冨士浅間神社など富士吉田市内の街歩き・うどん巡りがワンコイン台から楽しめます。",
    caution: "利用日当日のみ発売。特急列車に乗る場合は別途特急券が必要です。"
  },
  {
    id: 24,
    name: "JR東海 休日乗り放題きっぷ",
    railways: "JR東海（身延線 富士〜甲府間・東海道線 熱海〜豊橋間・御殿場線 国府津〜沼津間）",
    coveredLines: ["JR身延線", "JR東海道線（熱海〜沼津）", "JR御殿場線"],
    prefectures: ["山梨県", "神奈川県"],
    dayCondition: "jr_central_holiday",
    validDurationLabel: "1日間有効",
    durationSortValue: 1,
    seasonBadgeText: "土休日・年末年始（12/30〜1/3）",
    style: ["寺社仏閣", "温泉", "景色", "鉄道・乗り物体験", "自然・ハイキング"],
    level: "慣れてきた人向け",
    price: "大人 2,720円 小児 1,360円",
    catchcopy: "JR身延線で甲府・下部温泉・身延山エリアを1日乗り放題",
    good_point: "山梨県内のJR身延線（甲府〜十島間）全線に加え、静岡・神奈川方面の東海道線・御殿場線も1日乗り放題。特急券を買い足せば特急「ふじかわ」にも乗れます。",
    caution: "土休日および年末年始（12/30〜1/3）限定。JR東日本の中央本線（甲府〜大月・新宿方面）には乗車できません。"
  },
  {
    id: 25,
    name: "会津ぐるっとカード",
    railways: "JR東日本（会津エリア）・会津鉄道・磐梯東都バス・会津バス・まちなか周遊バス",
    coveredLines: ["JR磐越西線（会津）", "JR只見線", "会津鉄道", "会津バス（市内・喜多方）", "磐梯東都バス"],
    prefectures: ["福島県"],
    dayCondition: "daily",
    validDurationLabel: "2日間有効",
    durationSortValue: 2,
    style: ["寺社仏閣", "グルメ", "温泉", "景色", "お土産・直売", "酒蔵・ワイナリー", "鉄道・乗り物体験", "レトロ街歩き・歴史散策", "自然・ハイキング", "博物館・美術館めぐり"],
    level: "慣れてきた人向け",
    price: "大人 3,040円 小児 1,520円",
    catchcopy: "会津若松・喜多方・大内宿・裏磐梯を2日間で巡る定番パス",
    good_point: "JR線に加えて会津鉄道や路線バス・周遊バスまでカバー。引換券の期限など公式条件を確認のうえ使うと便利です。",
    caution: "引換券の有効期限や対象外バス路線があるため、購入・利用前に公式案内をご確認ください。"
  },
  {
    id: 26,
    name: "福島交通 飯坂線 1日フリーきっぷ",
    railways: "福島交通（飯坂線全線：福島〜飯坂温泉）",
    coveredLines: ["福島交通飯坂線"],
    prefectures: ["福島県"],
    dayCondition: "daily",
    validDurationLabel: "1日間有効",
    durationSortValue: 1,
    style: ["温泉", "鉄道・乗り物体験", "花・季節の絶景"],
    level: "超初心者向け",
    price: "1,000円（家族等セット表記あり・券種要確認）",
    catchcopy: "福島駅〜飯坂温泉駅が1日乗り降り自由のローカル線パス",
    good_point: "飯坂温泉の共同浴場や街歩きと相性が良いローカル線フリーきっぷ。入浴券付きプランなど別券種も確認可能。",
    caution: "セット券・対象人数条件や最新料金は発売窓口・公式サイトで必ずご確認ください。"
  },
  {
    id: 27,
    name: "阿武隈急行（阿武急の日 フリー乗車券）",
    railways: "阿武隈急行（福島〜槻木全線）",
    coveredLines: ["阿武隈急行"],
    prefectures: ["福島県", "宮城県"],
    dayCondition: "specific_days",
    validDurationLabel: "1日間有効",
    durationSortValue: 1,
    seasonBadgeText: "特定日限定（第1日曜・元日・鉄道の日など）",
    style: ["鉄道・乗り物体験", "花・季節の絶景", "レトロ街歩き・歴史散策"],
    level: "慣れてきた人向け",
    price: "大人 600円 小児 300円",
    catchcopy: "福島〜宮城を結ぶローカル線「阿武急」の特定日フリー券",
    good_point: "ワンコイン台でローカル線の旅を楽しめる企画乗車券。桜シーズンや沿線散策と好相性。",
    caution: "毎日利用できる切符ではありません。設定日（毎月第1日曜・元日・鉄道の日等）を事前確認してください。"
  },
  {
    id: 28,
    name: "仙台まるごとパス",
    railways: "JR東日本（仙台エリア）・仙台市地下鉄・仙台空港鉄道・阿武隈急行（槻木〜角田）・るーぷる仙台ほか",
    coveredLines: ["JR東北本線（仙台）", "JR仙石線", "JR仙山線", "仙台市地下鉄", "仙台空港鉄道", "阿武隈急行", "るーぷる仙台"],
    prefectures: ["宮城県"],
    dayCondition: "daily",
    validDurationLabel: "2日間有効",
    durationSortValue: 2,
    style: ["寺社仏閣", "グルメ", "温泉", "景色", "お土産・直売", "酒蔵・ワイナリー", "鉄道・乗り物体験", "レトロ街歩き・歴史散策", "自然・ハイキング", "花・季節の絶景", "博物館・美術館めぐり"],
    level: "超初心者向け",
    price: "大人 2,930円 小児 1,470円",
    catchcopy: "仙台市内＋松島＋秋保・作並＋仙台空港まで2日間網羅",
    good_point: "JR・地下鉄・空港アクセス線・観光バスまで1枚でカバーでき、初めての宮城旅行でもルートを組みやすいです。",
    caution: "デジタル版は購入から使用開始操作までの期限条件があるため、事前に注意事項をご確認ください。"
  },
  {
    id: 29,
    name: "仙台市地下鉄 一日乗車券",
    railways: "仙台市地下鉄（南北線・東西線全線）",
    coveredLines: ["仙台市地下鉄"],
    prefectures: ["宮城県"],
    dayCondition: "daily",
    validDurationLabel: "1日間有効",
    durationSortValue: 1,
    style: ["グルメ", "お土産・直売", "博物館・美術館めぐり", "レトロ街歩き・歴史散策"],
    level: "超初心者向け",
    price: "全日用：大人 840円 小児 420円\n土日祝・年末年始用：大人 620円 小児 310円",
    catchcopy: "仙台市内のグルメ・美術館・街歩きを地下鉄でテンポ良く周遊",
    good_point: "土日祝・年末年始用の割引設定があり、仙台駅周辺のショッピングや国際センター・博物館めぐりに便利。",
    caution: "JR線や「るーぷる仙台」バスには乗車できません。"
  },
  {
    id: 30,
    name: "るーぷる仙台 一日乗車券",
    railways: "仙台市交通局（観光シティループバス るーぷる仙台）",
    coveredLines: ["るーぷる仙台"],
    prefectures: ["宮城県"],
    dayCondition: "daily",
    validDurationLabel: "1日間有効",
    durationSortValue: 1,
    style: ["寺社仏閣", "レトロ街歩き・歴史散策", "博物館・美術館めぐり"],
    level: "超初心者向け",
    price: "大人 700円 小児 350円（※改定案内・資料表記差あり要確認）",
    catchcopy: "瑞鳳殿・仙台城跡・大崎八幡宮をぐるっと回る観光バス券",
    good_point: "乗り換えに迷いやすい仙台の歴史スポットを循環バスで効率よく巡れます。",
    caution: "運賃改定の案内と資料で表記差が確認されているため、購入前に最新の公式案内をご確認ください。"
  },
  {
    id: 31,
    name: "小江戸川越フリークーポン",
    railways: "東武鉄道・西武鉄道（エリア確認要）",
    coveredLines: ["JR宇都宮線・高崎線", "西武鉄道（秩父方面）"],
    prefectures: ["埼玉県"],
    dayCondition: "daily",
    validDurationLabel: "1日間有効",
    durationSortValue: 1,
    style: ["寺社仏閣", "グルメ", "お土産・直売", "レトロ街歩き・歴史散策"],
    level: "超初心者向け",
    price: "発駅により変動（公式案内要確認）",
    catchcopy: "蔵造りの町並みや菓子屋横丁を歩く川越散策向け",
    good_point: "歴史ある街並みと食べ歩きを1日で組み合わせやすいです。",
    caution: "対象路線・発売窓口・最新料金は公式サイトで事前にご確認ください。"
  }
];

// カードごとの詳細料金選択状態（ticketId -> { stationName, variantId, open, showTable }）
const fareDetailState = {};
// カードごとの「行きたい場所」開閉状態（ticketId -> boolean）
const spotsPanelState = {};
// カードごとの選択済みスポット名リスト（ticketId -> string[]）
const selectedSpotsByTicket = {};

// ==========================================
// 2. フィルター描画・操作
// ==========================================
function renderFilters() {
  const areaWrap = document.getElementById("filter-area");
  if (areaWrap) {
    areaWrap.innerHTML = filterOptions.area
      .map((pref) => {
        const active = currentFilters.area.includes(pref);
        return `
          <button
            type="button"
            onclick="toggleArrayFilter('area', '${escapeHtml(pref)}')"
            class="px-3 py-1.5 rounded-full text-xs border transition-all cursor-pointer ${
              active ? "pill-selected" : "pill-unselected"
            }"
          >
            ${escapeHtml(pref)}
          </button>
        `;
      })
      .join("");
  }

  const durWrap = document.getElementById("filter-duration");
  if (durWrap) {
    durWrap.innerHTML = filterOptions.duration
      .map((opt) => {
        const active = currentFilters.duration === opt.value;
        return `
          <button
            type="button"
            onclick="setDurationFilter('${opt.value}')"
            class="px-3 py-1.5 rounded-full text-xs border transition-all cursor-pointer ${
              active ? "pill-selected" : "pill-unselected"
            }"
          >
            ${escapeHtml(opt.label)}
          </button>
        `;
      })
      .join("");
  }

  const styleWrap = document.getElementById("filter-style");
  if (styleWrap) {
    styleWrap.innerHTML = filterOptions.style
      .map((st) => {
        const active = currentFilters.style.includes(st);
        return `
          <button
            type="button"
            onclick="toggleArrayFilter('style', '${escapeHtml(st)}')"
            class="px-3 py-1.5 rounded-full text-xs border transition-all cursor-pointer ${
              active ? "pill-selected" : "pill-unselected"
            }"
          >
            ${escapeHtml(st)}
          </button>
        `;
      })
      .join("");
  }
}

function toggleArrayFilter(key, value) {
  const arr = currentFilters[key];
  const idx = arr.indexOf(value);
  if (idx >= 0) arr.splice(idx, 1);
  else arr.push(value);
  renderFilters();
  runDiagnosis();
}

function setDurationFilter(value) {
  currentFilters.duration = value;
  renderFilters();
  runDiagnosis();
}

function handleDateOrDurationChange() {
  const input = document.getElementById("start-date-input");
  currentFilters.startDate = input ? input.value : "";
  runDiagnosis();
}

function resetFilters() {
  currentFilters.area = [];
  currentFilters.startDate = getTodayDateString();
  currentFilters.duration = "any";
  currentFilters.style = [];
  currentFilters.spotQuery = "";

  const dateInput = document.getElementById("start-date-input");
  if (dateInput) dateInput.value = currentFilters.startDate;

  const spotInput = document.getElementById("spot-search-input");
  if (spotInput) spotInput.value = "";

  const excludedToggle = document.getElementById("show-excluded-toggle");
  if (excludedToggle) excludedToggle.checked = false;

  renderFilters();
  runDiagnosis();
  showToast("条件をリセットしました");
}

// ==========================================
// 3. 診断・日程適合判定
// ==========================================
function evaluateTicketEligibility(ticket) {
  const reasons = [];
  const startDate = currentFilters.startDate;
  const duration = currentFilters.duration;
  const schedule = analyzeSchedule(startDate, duration);

  const durReason = getDurationMismatchReason(ticket, duration);
  if (durReason) reasons.push(durReason);

  if (schedule.valid) {
    if (!isWithinTicketPeriod(ticket, startDate, duration)) {
      reasons.push("選択した利用日には発売・利用期間外の可能性があります。");
    }
    if (ticket.dayCondition === "weekend_only" && schedule.hasWeekday) {
      reasons.push("土日祝・特定日限定のため、選択期間に平日が含まれています。");
    }
    if (ticket.dayCondition === "weekday_only" && schedule.hasWeekendOrHoliday) {
      reasons.push("平日限定のため、選択期間に土日祝が含まれています。");
    }
    if (ticket.dayCondition === "weekend_or_designated" && !isHolidayOdekakePassValid(startDate, duration)) {
      reasons.push("休日おでかけパスの対象日外が含まれています。");
    }
    if (ticket.dayCondition === "jr_central_holiday" && !isJrCentralHolidayPassValid(startDate, duration)) {
      reasons.push("JR東海 休日乗り放題きっぷの対象日外が含まれています。");
    }
  }

  return { eligible: reasons.length === 0, reasons };
}

function runDiagnosis() {
  const showExcluded = Boolean(document.getElementById("show-excluded-toggle")?.checked);
  const spotQuery = (currentFilters.spotQuery || "").trim();
  const matchingSpots = spotQuery ? getMatchingSpotsForQuery(spotQuery) : [];

  let candidates = ticketsData.slice();

  if (currentFilters.area.length > 0) {
    candidates = candidates.filter((t) =>
      t.prefectures.some((p) => currentFilters.area.includes(p))
    );
  }

  const matchedTicketsBySpot = new Set();
  if (spotQuery) {
    candidates.forEach((t) => {
      const hitSpots = getMatchedSpotsForTicketByQuery(t, matchingSpots);
      if (hitSpots.length > 0) matchedTicketsBySpot.add(t.id);
    });
    candidates = candidates.filter((t) => matchedTicketsBySpot.has(t.id));
  }

  const evaluated = candidates.map((t) => ({
    ticket: t,
    eligibility: evaluateTicketEligibility(t)
  }));

  const visible = showExcluded
    ? evaluated
    : evaluated.filter((item) => item.eligibility.eligible);

  visible.sort((a, b) => {
    if (a.eligibility.eligible !== b.eligibility.eligible) {
      return a.eligibility.eligible ? -1 : 1;
    }
    const scoreA = currentFilters.style.filter((s) => a.ticket.style.includes(s)).length;
    const scoreB = currentFilters.style.filter((s) => b.ticket.style.includes(s)).length;
    if (scoreB !== scoreA) return scoreB - scoreA;
    return a.ticket.id - b.ticket.id;
  });

  updateSpotSearchUI(matchingSpots.length, matchedTicketsBySpot.size);
  renderTicketCards(visible, matchingSpots);
}

// ==========================================
// 4. カード描画・詳細料金・券種連動・スポット選択・メモコピー
// ==========================================
function ensureFareState(ticket) {
  if (fareDetailState[ticket.id]) return fareDetailState[ticket.id];

  const variants = ticket.fareVariants || [];
  fareDetailState[ticket.id] = {
    stationName: "",
    variantId: variants[0]?.id || "",
    open: false,
    showTable: false
  };
  return fareDetailState[ticket.id];
}

function toggleSpotsPanel(ticketId) {
  spotsPanelState[ticketId] = !spotsPanelState[ticketId];
  runDiagnosis();
}

function toggleSpotSelection(ticketId, spotName) {
  if (!selectedSpotsByTicket[ticketId]) {
    selectedSpotsByTicket[ticketId] = [];
  }
  const list = selectedSpotsByTicket[ticketId];
  const idx = list.indexOf(spotName);
  if (idx >= 0) {
    list.splice(idx, 1);
  } else {
    list.push(spotName);
  }
  runDiagnosis();
}

function hasDetailedFareData(ticket) {
  return (
    (Array.isArray(ticket.fareStations) && ticket.fareStations.length > 0) ||
    (Array.isArray(ticket.fareVariants) && ticket.fareVariants.length > 0)
  );
}

function buildFareDetailHtml(ticket) {
  const state = ensureFareState(ticket);
  const stations = Array.isArray(ticket.fareStations) ? ticket.fareStations : [];
  const variants = Array.isArray(ticket.fareVariants) ? ticket.fareVariants : [];

  const activeVariant = variants.find((v) => v.id === state.variantId) || variants[0] || null;
  const typedName = (state.stationName || "").trim();
  const matchedStation = typedName
    ? stations.find(
        (st) =>
          st.name === typedName ||
          st.name.replace(/\s+/g, "").toLowerCase() === typedName.replace(/\s+/g, "").toLowerCase()
      )
    : null;
  const activePrice =
    matchedStation && activeVariant ? matchedStation.prices?.[activeVariant.id] : null;

  // 2カラムの券種選択カード
  const variantCardsHtml = variants.length
    ? `
      <div>
        <div class="text-sm font-bold text-slate-900">券種を選択</div>
        <p class="text-xs text-slate-500 mt-0.5 mb-3">料金だけでなく、利用できる範囲・特典も確認して選びましょう。</p>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          ${variants
            .map((v) => {
              const isSelected = activeVariant && v.id === activeVariant.id;
              return `
                <button
                  type="button"
                  onclick="selectFareVariant(${ticket.id}, '${escapeHtml(v.id)}')"
                  class="text-left rounded-xl p-3 border transition-all cursor-pointer ${
                    isSelected
                      ? "bg-sky-50 border-sky-300 ring-1 ring-sky-200"
                      : "bg-white border-slate-200 hover:border-slate-300 hover:bg-slate-50"
                  }"
                >
                  <div class="text-xs sm:text-sm font-bold text-slate-900">${escapeHtml(v.name)}</div>
                  <div class="text-[11px] sm:text-xs text-slate-600 mt-1 leading-snug">${escapeHtml(v.summary || "")}</div>
                </button>
              `;
            })
            .join("")}
        </div>
      </div>
    `
    : "";

  // 選択中の券種の内容ボックス
  const variantContentHtml = activeVariant
    ? `
      <div class="bg-slate-50/80 border border-slate-200/90 rounded-xl p-3.5 space-y-2 text-xs">
        <div class="text-sm font-bold text-slate-900">${escapeHtml(activeVariant.name)}の内容</div>
        ${
          activeVariant.area
            ? `<div>
                 <div class="font-bold text-slate-600 mb-0.5">利用できるエリア・区間</div>
                 <p class="text-slate-700 leading-relaxed">${escapeHtml(activeVariant.area)}</p>
               </div>`
            : ""
        }
        ${
          Array.isArray(activeVariant.benefits) && activeVariant.benefits.length > 0
            ? `<div>
                 <div class="font-bold text-slate-600 mb-0.5">特典・含まれるサービス</div>
                 <ul class="list-disc list-inside text-slate-700 space-y-0.5">
                   ${activeVariant.benefits.map((b) => `<li>${escapeHtml(b)}</li>`).join("")}
                 </ul>
               </div>`
            : ""
        }
      </div>
    `
    : "";

  // 発駅入力の候補リスト
  const datalistId = `fare-stations-list-${ticket.id}`;
  const datalistOptions = stations
    .map((st) => `<option value="${escapeHtml(st.name)}"></option>`)
    .join("");

  // 発駅のクイック選択ボタン
  const quickStationsHtml = stations.length
    ? `
      <div class="flex flex-wrap gap-1.5 mt-2">
        ${stations
          .map((st) => {
            const isSelected = matchedStation && matchedStation.name === st.name;
            return `
              <button
                type="button"
                onclick="selectFareStationName(${ticket.id}, '${escapeHtml(st.name)}')"
                class="text-[11px] px-2.5 py-1 rounded-full border transition-all cursor-pointer ${
                  isSelected
                    ? "pill-selected"
                    : "bg-white text-slate-600 border-slate-300 hover:bg-slate-50"
                }"
              >
                ${escapeHtml(st.name)}
              </button>
            `;
          })
          .join("")}
      </div>
    `
    : "";

  // 料金表示ボックス（未入力・未登録時は破線枠）
  const fareResultHtml = activePrice
    ? `
      <div class="bg-sky-50/70 border border-sky-200 rounded-xl p-3.5 text-center space-y-1">
        <div class="text-xs text-slate-600">${escapeHtml(matchedStation.name)}発 / ${escapeHtml(activeVariant.name)}</div>
        <div class="text-base sm:text-lg font-bold text-slate-900">
          大人 <span class="theme-icon-color">${activePrice.adult.toLocaleString()}円</span>
          <span class="mx-2 text-slate-300">|</span>
          小児 <span class="theme-icon-color">${activePrice.child.toLocaleString()}円</span>
        </div>
      </div>
    `
    : `
      <div class="border border-dashed border-slate-300 bg-slate-50/60 rounded-xl p-3.5 text-xs text-slate-500 leading-relaxed">
        ${
          typedName
            ? `「${escapeHtml(typedName)}」のこの券種の料金データはまだ登録されていません。下の「発駅別料金を一覧で見る」または公式サイトでご確認ください。`
            : `この発駅・券種の料金データはまだ登録されていません。駅名を入力または候補から選ぶと、ここに大人・小児料金が表示されます。`
        }
      </div>
    `;

  // 発駅別料金一覧テーブル（開閉式）
  const tableHtml =
    state.showTable && stations.length > 0
      ? `
        <div class="overflow-x-auto border border-slate-200 rounded-xl mt-2">
          <table class="w-full text-[11px] sm:text-xs text-left border-collapse">
            <thead class="bg-slate-100 text-slate-700">
              <tr>
                <th class="px-3 py-2 border-b border-slate-200 font-bold whitespace-nowrap">発駅</th>
                ${variants
                  .map(
                    (v) =>
                      `<th class="px-3 py-2 border-b border-slate-200 font-bold whitespace-nowrap">${escapeHtml(v.name)}</th>`
                  )
                  .join("")}
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-100 bg-white">
              ${stations
                .map(
                  (st) => `
                  <tr>
                    <td class="px-3 py-2 font-bold text-slate-800 whitespace-nowrap">${escapeHtml(st.name)}</td>
                    ${variants
                      .map((v) => {
                        const pr = st.prices?.[v.id];
                        return `<td class="px-3 py-2 text-slate-700 whitespace-nowrap">${
                          pr
                            ? `大人 ${pr.adult.toLocaleString()}円 / 小児 ${pr.child.toLocaleString()}円`
                            : "設定なし"
                        }</td>`;
                      })
                      .join("")}
                  </tr>
                `
                )
                .join("")}
            </tbody>
          </table>
        </div>
      `
      : "";

  const sourceLinkHtml = ticket.fareSource
    ? `<div class="text-xs text-slate-500">
         料金出典：<a href="${escapeHtml(ticket.fareSource)}" target="_blank" rel="noopener noreferrer" class="underline theme-icon-color font-semibold">公式サイトの料金情報を確認</a>
       </div>`
    : "";

  return `
    <div class="space-y-4">
      ${variantCardsHtml}
      ${variantContentHtml}

      <div class="space-y-2.5 pt-1">
        <div class="text-sm font-bold text-slate-900">発駅別の料金</div>
        <div>
          <label class="block text-xs font-bold text-slate-600 mb-1.5">料金計算上の発駅</label>
          <input
            type="text"
            list="${datalistId}"
            value="${escapeHtml(state.stationName)}"
            oninput="handleFareStationInput(${ticket.id}, this.value)"
            placeholder="駅名を入力、または候補から選択"
            class="w-full bg-white border border-slate-300 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-500/30"
          />
          <datalist id="${datalistId}">${datalistOptions}</datalist>
          <p class="mt-1.5 text-[11px] text-slate-500 leading-relaxed">
            発駅は料金を決める項目です。旅行の出発駅と同じである必要はありません。候補にない駅名も入力できます。
          </p>
          ${quickStationsHtml}
        </div>

        <div id="fare-result-${ticket.id}">${fareResultHtml}</div>

        <div>
          <button
            type="button"
            onclick="toggleFareTable(${ticket.id})"
            class="text-xs font-bold theme-icon-color underline cursor-pointer"
          >
            ${state.showTable ? "発駅別料金の一覧を閉じる" : "発駅別料金を一覧で見る"}
          </button>
          ${tableHtml}
        </div>

        ${sourceLinkHtml}

        <p class="text-[11px] text-slate-500 leading-relaxed">
          ※発駅は販売価格を決めるための条件です。旅行者が実際に乗車を始める駅を指定するものではありません。旅行の出発駅が発駅と異なる場合でも、利用条件を満たせば候補になります。購入前に公式の発売条件をご確認ください。
        </p>
      </div>
    </div>
  `;
}

function renderTicketCards(items, matchingSpots) {
  const container = document.getElementById("ticket-cards-container");
  const countBtn = document.getElementById("result-count-btn");
  const badgeCount = document.getElementById("result-badge-count");

  if (countBtn) countBtn.textContent = String(items.length);
  if (badgeCount) badgeCount.textContent = `${items.length}件`;

  if (!container) return;

  if (items.length === 0) {
    container.innerHTML = `
      <div class="bg-white rounded-2xl border border-slate-200 p-8 text-center space-y-3">
        <i class="fa-solid fa-train-subway text-3xl text-slate-300"></i>
        <p class="text-sm font-bold text-slate-700">条件に一致するフリー切符が見つかりませんでした</p>
        <p class="text-xs text-slate-500">「日程・日数条件に合わない切符も参考表示する」をオンにするか、条件をリセットしてみてください。</p>
      </div>
    `;
    return;
  }

  container.innerHTML = items
    .map(({ ticket, eligibility }) => {
      const state = ensureFareState(ticket);
      const isSpotsOpen = Boolean(spotsPanelState[ticket.id]);
      const selectedSpots = selectedSpotsByTicket[ticket.id] || [];
      const hasFareDetail = hasDetailedFareData(ticket);

      const prefBadges = ticket.prefectures
        .map(
          (p) =>
            `<span class="text-xs font-bold px-2.5 py-0.5 rounded-md border ${getPrefectureBadgeClass(p)}">${escapeHtml(p)}</span>`
        )
        .join("");

      const levelBadgeClass =
        ticket.level === "超初心者向け"
          ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
          : "bg-indigo-50 text-indigo-700 border border-indigo-200";

      const styleTags = (ticket.style || [])
        .map(
          (st) =>
            `<span class="text-xs font-medium bg-slate-100 text-slate-600 px-2.5 py-1 rounded-full"># ${escapeHtml(st)}</span>`
        )
        .join("");

      const spots =
        (currentFilters.spotQuery || "").trim()
          ? getMatchedSpotsForTicketByQuery(ticket, matchingSpots)
          : getRecommendedSpotsForTicket(ticket);

      const priceLinesHtml = String(ticket.price || "")
        .split("\n")
        .filter(Boolean)
        .map((line) => `<div>${escapeHtml(line)}</div>`)
        .join("");

      const cautionBanner = !eligibility.eligible
        ? `<div class="mb-3 bg-amber-50 border border-amber-200 text-amber-900 text-xs rounded-xl px-3 py-2">
             <i class="fa-solid fa-triangle-exclamation mr-1"></i>${escapeHtml(eligibility.reasons.join(" / "))}
           </div>`
        : "";

      const fareDetailSectionHtml = hasFareDetail
        ? `
          <p class="mt-2 text-[11px] text-slate-600">
            ※発駅・券種・利用条件によって変わる場合があります。詳細を開いて確認できます。
          </p>
          <button
            type="button"
            onclick="toggleFareDetail(${ticket.id})"
            class="mt-3.5 w-full bg-white border border-slate-200/90 hover:border-slate-300 rounded-xl px-4 py-3 flex items-center justify-between gap-3 text-left shadow-2xs transition-colors cursor-pointer"
          >
            <div>
              <div class="text-sm font-bold theme-icon-color">券種・料金を詳しく確認</div>
              <div class="text-xs text-slate-500 mt-0.5">発駅を入力・候補から選択して料金を確認できます</div>
            </div>
            <i class="fa-solid ${state.open ? "fa-minus" : "fa-plus"} theme-icon-color text-base shrink-0"></i>
          </button>
          <div id="fare-detail-${ticket.id}" class="${state.open ? "" : "hidden"} mt-3 bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 text-left">
            ${state.open ? buildFareDetailHtml(ticket) : ""}
          </div>
        `
        : "";

      const spotsExpandedHtml = isSpotsOpen
        ? `
          <div class="mt-4 pt-3 border-t border-slate-200/80 space-y-3">
            <div class="text-sm font-bold text-slate-900">
              テーマに合う周辺スポット（クリックで選択：${selectedSpots.length}件選択中）
            </div>
            ${
              spots.length > 0
                ? `<div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                     ${spots
                       .map((s) => {
                         const isSelected = selectedSpots.includes(s.name);
                         const matchedLines = (s.lines || []).filter((ln) =>
                           (ticket.coveredLines || []).includes(ln)
                         );
                         const safeName = escapeHtml(s.name).replace(/'/g, "&#039;");
                         return `
                           <button
                             type="button"
                             onclick="toggleSpotSelection(${ticket.id}, '${safeName}')"
                             class="text-left rounded-2xl p-3.5 border transition-all cursor-pointer flex items-start justify-between gap-2.5 ${
                               isSelected
                                 ? "bg-sky-50/70 border-sky-400 ring-1 ring-sky-200"
                                 : "bg-white border-slate-200 hover:border-slate-300"
                             }"
                           >
                             <div class="min-w-0 flex-1 space-y-2">
                               <div class="flex flex-wrap items-center gap-1.5">
                                 <span class="text-[11px] font-bold bg-slate-100 text-slate-600 px-2 py-0.5 rounded-md">${escapeHtml(s.pref)}</span>
                                 <span class="text-[11px] font-bold bg-sky-50 text-sky-700 border border-sky-200 px-2 py-0.5 rounded-md">${escapeHtml(s.theme)}</span>
                                 ${matchedLines
                                   .map(
                                     (ln) =>
                                       `<span class="inline-flex items-center gap-1 text-[11px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200 px-2 py-0.5 rounded-md"><i class="fa-solid fa-train text-[10px]"></i>${escapeHtml(ln)}</span>`
                                   )
                                   .join("")}
                               </div>
                               <div>
                                 <div class="text-sm font-bold text-slate-900 leading-snug">${escapeHtml(s.name)}</div>
                                 <p class="text-xs text-slate-500 mt-1 leading-relaxed">${escapeHtml(s.note || "")}${s.access ? `（${escapeHtml(s.access)}）` : ""}</p>
                               </div>
                             </div>
                             <span class="mt-0.5 w-4 h-4 rounded shrink-0 flex items-center justify-center border ${
                               isSelected
                                 ? "bg-sky-600 border-sky-600 text-white"
                                 : "bg-slate-200 border-slate-300"
                             }">
                               ${isSelected ? '<i class="fa-solid fa-check text-[10px]"></i>' : ""}
                             </span>
                           </button>
                         `;
                       })
                       .join("")}
                   </div>`
                : `<p class="text-xs text-slate-600">該当する登録スポットはありません。</p>`
            }
            <div class="flex justify-end pt-1">
              <button
                type="button"
                onclick="copyTripMemo(${ticket.id})"
                class="inline-flex items-center gap-2 text-xs sm:text-sm font-bold px-5 py-2.5 rounded-full theme-btn-primary cursor-pointer"
              >
                <i class="fa-regular fa-copy"></i>
                <span>選んだスポットと切符情報をコピー</span>
              </button>
            </div>
          </div>
        `
        : "";

      return `
        <article class="bg-white rounded-2xl shadow-sm border border-slate-200/90 overflow-hidden animate-fade-in">
          <div class="theme-card-top-bar"></div>
          <div class="p-5 sm:p-6 space-y-4">
            ${cautionBanner}

            <!-- 1. バッジ群 & タイトル -->
            <div>
              <div class="flex flex-wrap items-center gap-1.5 mb-2">
                ${getDayConditionBadgeHtml(ticket.dayCondition)}
                <span class="bg-slate-100 text-slate-700 border border-slate-200 text-xs font-semibold px-2.5 py-0.5 rounded-md">${escapeHtml(ticket.validDurationLabel)}</span>
                <span class="${levelBadgeClass} text-xs font-bold px-2.5 py-0.5 rounded-md">${escapeHtml(ticket.level)}</span>
                ${prefBadges}
              </div>
              <h4 class="text-lg sm:text-xl font-bold text-slate-900 leading-snug">${escapeHtml(ticket.name)}</h4>
            </div>

            <!-- 2. 利用可能路線 -->
            <div class="bg-slate-50/80 border border-slate-200/90 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-slate-700 flex items-start gap-2">
              <i class="fa-solid fa-train theme-icon-color mt-0.5 shrink-0"></i>
              <span><strong class="text-slate-900">利用可能路線：</strong>${escapeHtml(ticket.railways)}</span>
            </div>

            <!-- 3. キャッチコピー帯 -->
            <div class="theme-accent-border-l border-l-4 px-4 py-2.5 text-sm sm:text-[15px] font-bold text-slate-800">
              「${escapeHtml(ticket.catchcopy)}」
            </div>

            <!-- 4. 料金目安ボックス -->
            <div class="theme-soft-box border rounded-2xl p-4 sm:p-5 text-center">
              <div class="text-xs font-bold mb-2">料金目安</div>
              <div class="text-sm sm:text-base font-bold text-slate-900 leading-relaxed space-y-0.5">
                ${priceLinesHtml}
              </div>
              ${fareDetailSectionHtml}
            </div>

            <!-- 5. テーマタグ -->
            <div class="flex flex-wrap gap-1.5">
              ${styleTags}
            </div>

            <!-- 6. 初心者安心ポイント -->
            <div class="bg-emerald-50/80 border border-emerald-200 rounded-xl px-4 py-3.5">
              <div class="text-xs sm:text-sm font-bold text-emerald-700 flex items-center gap-1.5 mb-1">
                <i class="fa-solid fa-circle-check"></i>
                <span>初心者安心ポイント</span>
              </div>
              <p class="text-xs sm:text-sm text-slate-700 leading-relaxed">${escapeHtml(ticket.good_point)}</p>
            </div>

            <!-- 7. ここだけ注意！（罠の回避） -->
            <div class="bg-amber-50/90 border border-amber-200 rounded-xl px-4 py-3.5">
              <div class="text-xs sm:text-sm font-bold text-amber-800 flex items-center gap-1.5 mb-1">
                <i class="fa-solid fa-triangle-exclamation text-amber-600"></i>
                <span>ここだけ注意！（罠の回避）</span>
              </div>
              <p class="text-xs sm:text-sm text-slate-700 leading-relaxed">${escapeHtml(ticket.caution)}</p>
            </div>

            <!-- 8. 行きたい場所をピックアップ（開閉アコーディオン） -->
            <div>
              <div class="theme-soft-box border rounded-xl px-4 py-3">
                <button
                  type="button"
                  onclick="toggleSpotsPanel(${ticket.id})"
                  class="w-full flex items-center justify-between gap-3 text-left cursor-pointer"
                >
                  <div>
                    <div class="text-sm font-bold flex items-center gap-1.5">
                      <i class="fa-solid fa-map-location-dot"></i>
                      <span>${isSpotsOpen ? "行きたい場所の選択を閉じる" : "行きたい場所をピックアップ"}</span>
                    </div>
                    <div class="text-xs text-slate-600 mt-0.5 leading-snug">
                      この切符の対象路線で行ける観光スポットを表示（Q3選択時はテーマで絞り込み）・メモ保存できます
                    </div>
                  </div>
                  <i class="fa-solid ${isSpotsOpen ? "fa-minus" : "fa-plus"} text-base shrink-0"></i>
                </button>
              </div>
              ${spotsExpandedHtml}
            </div>
          </div>
        </article>
      `;
    })
    .join("");
}

function refreshFareDetailBox(ticketId) {
  const box = document.getElementById(`fare-detail-${ticketId}`);
  const ticket = ticketsData.find((t) => t.id === ticketId);
  if (!box || !ticket) return;
  box.innerHTML = buildFareDetailHtml(ticket);
  box.classList.remove("hidden");
}

function toggleFareDetail(ticketId) {
  const ticket = ticketsData.find((t) => t.id === ticketId);
  if (!ticket) return;
  const state = ensureFareState(ticket);
  state.open = !state.open;
  runDiagnosis();
}

function toggleFareTable(ticketId) {
  const ticket = ticketsData.find((t) => t.id === ticketId);
  if (!ticket) return;
  const state = ensureFareState(ticket);
  state.showTable = !state.showTable;
  refreshFareDetailBox(ticketId);
}

function selectFareStationName(ticketId, stationName) {
  const ticket = ticketsData.find((t) => t.id === ticketId);
  if (!ticket) return;
  const state = ensureFareState(ticket);
  state.stationName = stationName;
  state.open = true;
  refreshFareDetailBox(ticketId);
}

function handleFareStationInput(ticketId, value) {
  const ticket = ticketsData.find((t) => t.id === ticketId);
  if (!ticket) return;
  const state = ensureFareState(ticket);
  state.stationName = value;

  const resultBox = document.getElementById(`fare-result-${ticketId}`);
  if (!resultBox) return;

  const stations = Array.isArray(ticket.fareStations) ? ticket.fareStations : [];
  const variants = Array.isArray(ticket.fareVariants) ? ticket.fareVariants : [];
  const activeVariant = variants.find((v) => v.id === state.variantId) || variants[0] || null;
  const typedName = (value || "").trim();
  const matchedStation = typedName
    ? stations.find(
        (st) =>
          st.name === typedName ||
          st.name.replace(/\s+/g, "").toLowerCase() === typedName.replace(/\s+/g, "").toLowerCase()
      )
    : null;
  const activePrice =
    matchedStation && activeVariant ? matchedStation.prices?.[activeVariant.id] : null;

  resultBox.innerHTML = activePrice
    ? `
      <div class="bg-sky-50/70 border border-sky-200 rounded-xl p-3.5 text-center space-y-1">
        <div class="text-xs text-slate-600">${escapeHtml(matchedStation.name)}発 / ${escapeHtml(activeVariant.name)}</div>
        <div class="text-base sm:text-lg font-bold text-slate-900">
          大人 <span class="theme-icon-color">${activePrice.adult.toLocaleString()}円</span>
          <span class="mx-2 text-slate-300">|</span>
          小児 <span class="theme-icon-color">${activePrice.child.toLocaleString()}円</span>
        </div>
      </div>
    `
    : `
      <div class="border border-dashed border-slate-300 bg-slate-50/60 rounded-xl p-3.5 text-xs text-slate-500 leading-relaxed">
        ${
          typedName
            ? `「${escapeHtml(typedName)}」のこの券種の料金データはまだ登録されていません。下の「発駅別料金を一覧で見る」または公式サイトでご確認ください。`
            : `この発駅・券種の料金データはまだ登録されていません。駅名を入力または候補から選ぶと、ここに大人・小児料金が表示されます。`
        }
      </div>
    `;
}

function selectFareVariant(ticketId, variantId) {
  const ticket = ticketsData.find((t) => t.id === ticketId);
  if (!ticket) return;
  const state = ensureFareState(ticket);
  state.variantId = variantId;
  state.open = true;
  refreshFareDetailBox(ticketId);
}

function copyTripMemo(ticketId) {
  const ticket = ticketsData.find((t) => t.id === ticketId);
  if (!ticket) return;

  const state = ensureFareState(ticket);
  const stations = ticket.fareStations || [];
  const variants = ticket.fareVariants || [];
  const selectedSpots = selectedSpotsByTicket[ticket.id] || [];
  let priceLine = `料金目安：${ticket.price.replace(/\n/g, " / ")}`;
  let extraLines = [];

  if (stations.length > 0 && state.stationName) {
    const matchedStation = stations.find((st) => st.name === state.stationName.trim());
    const variant = variants.find((v) => v.id === state.variantId) || variants[0];
    const p = matchedStation && variant ? matchedStation.prices?.[variant.id] : null;
    if (p) {
      priceLine = `選択料金（${matchedStation.name}発 / ${variant.name}）：大人${p.adult.toLocaleString()}円／小児${p.child.toLocaleString()}円`;
    }
    if (variant?.area) extraLines.push(`対象区間：${variant.area}`);
    if (variant?.benefits?.length) extraLines.push(`特典：${variant.benefits.join("、")}`);
  }

  if (selectedSpots.length > 0) {
    extraLines.push(`行きたい場所：${selectedSpots.join("、")}`);
  }

  const memo = [
    `【ぱすたび メモ】${ticket.name}`,
    `エリア：${ticket.prefectures.join("・")}`,
    `有効期間：${ticket.validDurationLabel}`,
    priceLine,
    ...extraLines,
    `注意点：${ticket.caution}`
  ].join("\n");

  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(memo).then(() => showToast("選んだスポットと切符情報をコピーしました"));
  } else {
    showToast("クリップボード非対応の環境です");
  }
}

// ==========================================
// 5. 初期起動
// ==========================================
document.addEventListener("DOMContentLoaded", () => {
  applyColorTheme(currentThemeId);

  const dateInput = document.getElementById("start-date-input");
  if (dateInput) {
    dateInput.value = currentFilters.startDate;
  }

  renderFilters();
  populateSpotsDatalist();
  runDiagnosis();
});