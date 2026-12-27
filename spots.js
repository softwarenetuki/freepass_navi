// ==========================================
// 観光スポットデータ（関東1都6県＋山梨・福島・宮城 × 11テーマ）
// ==========================================
const spotsByPrefecture = {
  "東京都": [
    { name: "浅草寺・仲見世通り", theme: "寺社仏閣", lines: ["東京メトロ", "都営地下鉄", "東武日光線・鬼怒川線", "つくばエクスプレス"], access: "浅草駅徒歩3分", note: "雷門から続く下町散策の定番スポット" },
    { name: "築地場外市場", theme: "グルメ", lines: ["東京メトロ", "都営地下鉄"], access: "築地駅・築地市場駅すぐ", note: "海鮮丼や食べ歩きグルメが充実" },
    { name: "高尾山（ケーブルカー・山頂）", theme: "自然・ハイキング", lines: ["JR中央線"], access: "高尾山口駅すぐ（JR高尾駅乗換）", note: "初心者でも登りやすい整備された登山道" },
    { name: "上野恩賜公園・東京国立博物館", theme: "博物館・美術館めぐり", lines: ["JR（23区内）", "東京メトロ"], access: "上野駅徒歩5分", note: "美術館・博物館が集まる文化エリア" },
    { name: "谷中銀座・根津神社", theme: "レトロ街歩き・歴史散策", lines: ["JR（23区内）", "東京メトロ"], access: "日暮里駅・根津駅徒歩5分", note: "昭和の商店街とつつじの名所" },
    { name: "お台場海浜公園・レインボーブリッジ", theme: "景色", lines: ["りんかい線", "都営バス"], access: "東京テレポート駅・お台場海浜公園駅徒歩圏", note: "東京湾の夜景と海風を楽しめるエリア" },
    { name: "日本橋老舗街・アンテナショップ巡り", theme: "お土産・直売", lines: ["東京メトロ", "都営地下鉄", "JR（23区内）"], access: "日本橋駅・東京駅すぐ", note: "各地の特産品や伝統和菓子が揃う" },
    { name: "澤乃井園（小澤酒造）", theme: "酒蔵・ワイナリー", lines: ["JR中央線"], access: "青梅線 沢井駅徒歩5分", note: "多摩川渓谷を眺めながら利き酒体験" },
    { name: "都電荒川線（東京さくらトラム）沿線", theme: "鉄道・乗り物体験", lines: ["都電荒川線", "JR（23区内）", "東京メトロ"], access: "三ノ輪橋〜早稲田間", note: "下町を走る路面電車の旅" },
    { name: "昭和記念公園", theme: "花・季節の絶景", lines: ["JR中央線"], access: "西立川駅徒歩2分", note: "チューリップやコスモスなど四季の花畑" },
    { name: "自由が丘・二子玉川カフェ＆雑貨巡り", theme: "グルメ", lines: ["東急線"], access: "自由が丘駅・二子玉川駅すぐ", note: "おしゃれなスイーツ店や水辺のテラスが充実" },
    { name: "等々力渓谷・豪徳寺散策", theme: "レトロ街歩き・歴史散策", lines: ["東急線"], access: "等々力駅・宮の坂駅徒歩圏", note: "都心の緑豊かな渓谷と招き猫の古刹" }
  ],
  "神奈川県": [
    { name: "鶴岡八幡宮・小町通り", theme: "寺社仏閣", lines: ["JR横浜線・横須賀線", "江ノ島電鉄"], access: "鎌倉駅徒歩10分", note: "古都鎌倉のシンボルと食べ歩き通り" },
    { name: "横浜中華街・元町", theme: "グルメ", lines: ["JR根岸線（横浜〜新杉田）", "みなとみらい線", "JR横浜線・横須賀線"], access: "元町・中華街駅・石川町駅徒歩圏", note: "点心食べ歩きから本格中華まで" },
    { name: "箱根湯本温泉・強羅温泉", theme: "温泉", lines: ["箱根登山鉄道", "箱根登山バス"], access: "箱根湯本駅・強羅駅周辺", note: "日帰り入浴から老舗旅館まで豊富" },
    { name: "江の島シーキャンドル・稚児ヶ淵", theme: "景色", lines: ["小田急線（藤沢〜片瀬江ノ島）", "江ノ島電鉄"], access: "片瀬江ノ島駅・江ノ島駅徒歩15分", note: "相模湾と富士山を望む絶景スポット" },
    { name: "うらりマルシェ（三崎港）", theme: "お土産・直売", lines: ["京急線（三崎口方面）", "京急バス（三浦・三崎）"], access: "三崎口駅から京急バス約15分", note: "三崎マグロや三浦野菜の産直センター" },
    { name: "三崎港まぐろグルメ＆城ヶ島散策", theme: "グルメ", lines: ["京急線（三崎口方面）", "京急バス（三浦・三崎）"], access: "三崎口駅から京急バス", note: "まぐろまんぷく券で味わう絶品海鮮丼" },
    { name: "江ノ島電鉄（鎌倉高校前〜稲村ヶ崎）", theme: "鉄道・乗り物体験", lines: ["江ノ島電鉄", "小田急線（藤沢〜片瀬江ノ島）"], access: "江ノ電各駅", note: "海沿いと民家の間を走る人気ローカル線" },
    { name: "箱根ロープウェイ・大涌谷・芦ノ湖海賊船", theme: "鉄道・乗り物体験", lines: ["箱根登山鉄道", "箱根ロープウェイ・海賊船"], access: "強羅駅〜早雲山〜桃源台", note: "8種類の乗り物を乗り継ぐ箱根ゴールデンコース" },
    { name: "横浜赤レンガ倉庫・山下公園", theme: "レトロ街歩き・歴史散策", lines: ["JR根岸線（横浜〜新杉田）", "みなとみらい線", "東急線"], access: "馬車道駅・日本大通り駅徒歩6分", note: "港町ヨコハマの近代建築めぐり" },
    { name: "大山阿夫利神社・大山ケーブル", theme: "自然・ハイキング", lines: ["小田急線（厚木・秦野・伊勢原）", "大山ケーブル・神奈中バス"], access: "伊勢原駅からバス＋ケーブル", note: "ミシュラン掲載の眺望と参道ハイク" },
    { name: "鶴巻温泉・七沢温泉", theme: "温泉", lines: ["小田急線（厚木・秦野・伊勢原）", "大山ケーブル・神奈中バス"], access: "鶴巻温泉駅・伊勢原駅からバス", note: "丹沢の麓でハイキング帰りに立ち寄れる名湯" },
    { name: "長谷寺（あじさい・紅葉）", theme: "花・季節の絶景", lines: ["江ノ島電鉄", "小田急線（藤沢〜片瀬江ノ島）"], access: "長谷駅徒歩5分", note: "四季折々の花と由比ヶ浜の眺望" },
    { name: "彫刻の森美術館・ポーラ美術館", theme: "博物館・美術館めぐり", lines: ["箱根登山鉄道", "箱根登山バス"], access: "彫刻の森駅・強羅駅周辺", note: "箱根の自然とアートを同時に満喫" }
  ],
  "千葉県": [
    { name: "成田山新勝寺・表参道", theme: "寺社仏閣", lines: ["JR総武線・内房線・外房線・成田線"], access: "成田駅徒歩10分", note: "うなぎ料理が並ぶ参道歩きも人気" },
    { name: "銚子港・ウォッセ21", theme: "グルメ", lines: ["JR総武線・内房線・外房線・成田線", "銚子電鉄"], access: "銚子駅からバス・銚子電鉄", note: "水揚げ日本一クラスの旬の地魚料理" },
    { name: "養老渓谷温泉郷", theme: "温泉", lines: ["小湊鐵道"], access: "小湊鐵道 養老渓谷駅", note: "黒湯の天然温泉と渓谷散策" },
    { name: "鋸山（地獄のぞき）", theme: "景色", lines: ["JR総武線・内房線・外房線・成田線", "東京湾フェリー"], access: "浜金谷駅徒歩＋ロープウェー", note: "東京湾を一望するスリル満点の展望台" },
    { name: "道の駅 保田小学校・とみうら枇杷倶楽部", theme: "お土産・直売", lines: ["JR総武線・内房線・外房線・成田線"], access: "保田駅・富浦駅徒歩圏", note: "房総のびわ製品や新鮮野菜が充実" },
    { name: "いすみ鉄道・小湊鐵道・銚子電鉄", theme: "鉄道・乗り物体験", lines: ["小湊鐵道", "いすみ鉄道", "銚子電鉄"], access: "大原駅・五井駅・銚子駅", note: "レトロ気動車とローカル線の聖地" },
    { name: "佐原の町並み（小野川沿い）", theme: "レトロ街歩き・歴史散策", lines: ["JR総武線・内房線・外房線・成田線"], access: "佐原駅徒歩10分", note: "江戸情緒が残る水郷の重要伝統的建造物群" },
    { name: "寺田本家・飯沼本家（酒々井）", theme: "酒蔵・ワイナリー", lines: ["JR総武線・内房線・外房線・成田線"], access: "下総神崎駅・南酒々井駅", note: "自然酒蔵や酒蔵カフェでの試飲体験" },
    { name: "マザー牧場・東京ドイツ村", theme: "花・季節の絶景", lines: ["JR総武線・内房線・外房線・成田線"], access: "君津駅・袖ケ浦駅からバス", note: "春の菜の花やネモフィラが一面に広がる" },
    { name: "流山おおたかの森・柏の葉キャンパス散策", theme: "グルメ", lines: ["つくばエクスプレス", "流鉄"], access: "流山おおたかの森駅すぐ", note: "緑豊かな街並みとベーカリー・カフェ巡り" }
  ],
  "埼玉県": [
    { name: "秩父神社・三峯神社・宝登山神社", theme: "寺社仏閣", lines: ["西武鉄道（秩父方面）"], access: "西武秩父駅周辺", note: "秩父三社めぐりのパワースポット" },
    { name: "わらじかつ丼・みそポテト（秩父）", theme: "グルメ", lines: ["西武鉄道（秩父方面）"], access: "西武秩父駅周辺", note: "ボリューム満点の秩父名物ご当地グルメ" },
    { name: "西武秩父駅前温泉 祭の湯", theme: "温泉", lines: ["西武鉄道（秩父方面）"], access: "西武秩父駅直結", note: "電車に乗る直前まで楽しめる駅ナカ温泉" },
    { name: "小江戸川越（時の鐘・蔵造りの町並み）", theme: "レトロ街歩き・歴史散策", lines: ["JR宇都宮線・高崎線", "西武鉄道（秩父方面）"], access: "本川越駅・川越駅徒歩圏", note: "江戸の面影を残す蔵造りと菓子屋横丁" },
    { name: "長瀞渓谷・岩畳ラインくだり", theme: "自然・ハイキング", lines: ["JR宇都宮線・高崎線"], access: "熊谷駅から秩父鉄道乗換", note: "荒川の清流と天然記念物の岩畳" },
    { name: "羊山公園（芝桜の丘）", theme: "花・季節の絶景", lines: ["西武鉄道（秩父方面）"], access: "西武秩父駅徒歩20分", note: "4月中旬〜5月上旬の芝桜の絨毯が圧巻" },
    { name: "武甲酒造・秩父麦酒・兎田ワイナリー", theme: "酒蔵・ワイナリー", lines: ["西武鉄道（秩父方面）"], access: "西武秩父駅周辺", note: "秩父の湧水で仕込む地酒・クラフトビール" },
    { name: "鉄道博物館（大宮）", theme: "博物館・美術館めぐり", lines: ["JR宇都宮線・高崎線"], access: "大宮駅からニューシャトル1駅", note: "実物車両展示とシミュレータが大人気" }
  ],
  "茨城県": [
    { name: "鹿島神宮・笠間稲荷神社", theme: "寺社仏閣", lines: ["JR常磐線・水戸線", "鹿島臨海鉄道"], access: "鹿島神宮駅・笠間駅徒歩圏", note: "関東屈指の古社と日本三大稲荷" },
    { name: "那珂湊おさかな市場", theme: "グルメ", lines: ["ひたちなか海浜鉄道"], access: "ひたちなか海浜鉄道 那珂湊駅徒歩10分", note: "新鮮な海の幸と回転寿司・浜焼き" },
    { name: "大洗磯前神社（神磯の鳥居）", theme: "景色", lines: ["鹿島臨海鉄道", "JR常磐線・水戸線"], access: "大洗駅からバス・レンタサイクル", note: "太平洋の荒波に立つ絶景の鳥居" },
    { name: "ひたちなか海浜鉄道 湊線", theme: "鉄道・乗り物体験", lines: ["ひたちなか海浜鉄道"], access: "勝田駅〜阿字ヶ浦駅", note: "ユニークな駅名標と地元愛あふれるローカル線" },
    { name: "国営ひたち海浜公園", theme: "花・季節の絶景", lines: ["JR常磐線・水戸線", "ひたちなか海浜鉄道"], access: "勝田駅・阿字ヶ浦駅からバス", note: "春のネモフィラ・秋のコキアの絶景の丘" },
    { name: "須藤本家・木内酒造（常陸野ネスト）", theme: "酒蔵・ワイナリー", lines: ["JR常磐線・水戸線"], access: "笠間駅・常陸鴻巣駅周辺", note: "日本最古級の酒蔵やクラフトビール醸造所" },
    { name: "JAXA筑波宇宙センター", theme: "博物館・美術館めぐり", lines: ["つくばエクスプレス"], access: "つくば駅からバス約10分", note: "実物大ロケット展示と宇宙開発ツアー" },
    { name: "筑波山ハイキング・つくばグルメ", theme: "自然・ハイキング", lines: ["つくばエクスプレス"], access: "つくば駅からシャトルバス", note: "関東平野を一望する百名山ハイク" }
  ],
  "栃木県": [
    { name: "日光東照宮・二荒山神社・輪王寺", theme: "寺社仏閣", lines: ["東武日光線・鬼怒川線", "東武バス日光（世界遺産）"], access: "東武日光駅からバス約10分", note: "世界遺産「日光の社寺」の豪華絢爛な建築" },
    { name: "日光ゆば料理・揚げゆばまんじゅう", theme: "グルメ", lines: ["東武日光線・鬼怒川線", "東武バス日光（世界遺産）"], access: "東武日光駅〜神橋周辺", note: "日光名物の引き上げゆばと門前スイーツ" },
    { name: "鬼怒川温泉・鬼怒楯岩大吊橋", theme: "温泉", lines: ["東武日光線・鬼怒川線"], access: "鬼怒川温泉駅徒歩圏", note: "渓谷沿いの大型温泉街と絶景の吊橋" },
    { name: "華厳の滝・中禅寺湖・明智平", theme: "景色", lines: ["東武バス日光（中禅寺・奥日光）"], access: "東武日光駅から中禅寺温泉方面バス", note: "日本三名瀑のひとつと奥日光の湖畔絶景" },
    { name: "東武ワールドスクウェア・日光江戸村", theme: "レトロ街歩き・歴史散策", lines: ["東武日光線・鬼怒川線"], access: "東武ワールドスクウェア駅すぐ", note: "精巧なミニチュア建築や江戸の町並み体験" },
    { name: "戦場ヶ原・小田代ヶ原ハイキング", theme: "自然・ハイキング", lines: ["東武バス日光（中禅寺・奥日光）"], access: "赤沼バス停すぐ", note: "木道が整備された湿原の爽快トレッキング" },
    { name: "SL大樹（下今市〜鬼怒川温泉）", theme: "鉄道・乗り物体験", lines: ["東武日光線・鬼怒川線"], access: "下今市駅・鬼怒川温泉駅", note: "レトロな客車と迫力の蒸気機関車旅" }
  ],
  "群馬県": [
    { name: "草津温泉・伊香保温泉（バス接続）", theme: "温泉", lines: ["JR両毛線・上越線・吾妻線"], access: "長野原草津口駅・渋川駅からバス", note: "日本三名泉と365段の風情ある石段街" },
    { name: "水沢うどん・高崎パスタ・焼きまんじゅう", theme: "グルメ", lines: ["JR両毛線・上越線・吾妻線"], access: "高崎駅・渋川駅周辺", note: "日本三大うどんのひとつと群馬粉もの文化" },
    { name: "富岡製糸場（世界遺産）", theme: "レトロ街歩き・歴史散策", lines: ["上信電鉄"], access: "上信電鉄 上州富岡駅徒歩15分", note: "明治期のレンガ造り倉庫群が残る産業遺産" },
    { name: "わたらせ渓谷鐵道（トロッコ列車）", theme: "鉄道・乗り物体験", lines: ["わたらせ渓谷鐵道"], access: "桐生駅〜間藤駅", note: "渡良瀬川の渓谷美を走る開放感抜群のトロッコ" },
    { name: "尾瀬ヶ原・谷川岳ロープウェイ", theme: "自然・ハイキング", lines: ["JR両毛線・上越線・吾妻線"], access: "沼田駅・水上駅からバス", note: "ミズバショウの湿原や雄大な山岳パノラマ" },
    { name: "永井酒造（水芭蕉）・土田酒造", theme: "酒蔵・ワイナリー", lines: ["JR両毛線・上越線・吾妻線"], access: "沼田駅・後閑駅からバス", note: "武尊山の伏流水で醸す群馬の地酒蔵" }
  ],
  "山梨県": [
    { name: "北口本宮冨士浅間神社", theme: "寺社仏閣", lines: ["富士急行線（河口湖〜下吉田）", "タウンスニーカー（富士吉田）", "ふじっ湖号（忍野・山中湖）"], access: "富士山駅からバス・タウンスニーカー", note: "富士山信仰の起点となる荘厳な古社" },
    { name: "武田神社・甲斐善光寺", theme: "寺社仏閣", lines: ["JR中央本線（山梨）", "JR身延線"], access: "甲府駅からバス約8分", note: "戦国名将・武田信玄公ゆかりの神社" },
    { name: "吉田のうどん食べ歩き（富士吉田市内）", theme: "グルメ", lines: ["富士急行線（河口湖〜下吉田）", "タウンスニーカー（富士吉田）"], access: "下吉田駅・月江寺駅・富士山駅周辺", note: "コシの強い極太うどんと特製すりだね" },
    { name: "河口湖ほうとう・湖畔カフェ", theme: "グルメ", lines: ["河口湖・西湖・本栖湖周遊バス", "富士急行線（河口湖〜下吉田）"], access: "河口湖駅・河口湖周遊バス沿線", note: "富士山を眺めながら味わう郷土料理" },
    { name: "ほったらかし温泉・石和温泉", theme: "温泉", lines: ["JR中央本線（山梨）"], access: "山梨市駅・石和温泉駅周辺", note: "富士山と甲府盆地を望む絶景露天風呂" },
    { name: "下部温泉郷（身延線沿線）", theme: "温泉", lines: ["JR身延線"], access: "JR身延線 下部温泉駅徒歩圏", note: "武田信玄の隠し湯として知られる静かな温泉地" },
    { name: "新倉山浅間公園（忠霊塔）・本町通り", theme: "景色", lines: ["富士急行線（河口湖〜下吉田）", "タウンスニーカー（富士吉田）"], access: "下吉田駅徒歩15〜20分", note: "五重塔と富士山、レトロな商店街の絶景" },
    { name: "大石公園・富岳風穴・鳴沢氷穴", theme: "景色", lines: ["河口湖・西湖・本栖湖周遊バス"], access: "河口湖・西湖・本栖湖周遊バス停すぐ", note: "逆さ富士と神秘の溶岩洞窟めぐり" },
    { name: "勝沼ぶどう郷ワイナリーめぐり", theme: "酒蔵・ワイナリー", lines: ["JR中央本線（山梨）"], access: "勝沼ぶどう郷駅徒歩圏", note: "日本ワイン発祥の地でテイスティング" },
    { name: "富士山パノラマロープウェイ・遊覧船天晴", theme: "鉄道・乗り物体験", lines: ["河口湖・西湖・本栖湖周遊バス"], access: "河口湖周遊バス 遊覧船・ロープウェイ入口", note: "湖上と山頂から富士山を立体的に体感" },
    { name: "忍野八海・山中湖花の都公園", theme: "花・季節の絶景", lines: ["ふじっ湖号（忍野・山中湖）"], access: "ふじっ湖号バス停すぐ", note: "富士の湧水池と季節の花畑のコラボレーション" },
    { name: "久保田一竹美術館・河口湖美術館", theme: "博物館・美術館めぐり", lines: ["河口湖・西湖・本栖湖周遊バス"], access: "河口湖周遊バス停すぐ", note: "富士北麓の自然と調和した美術館群" }
  ],
  "福島県": [
    { name: "鶴ヶ城（若松城）・七日町通り", theme: "レトロ街歩き・歴史散策", lines: ["JR磐越西線（会津）", "会津鉄道", "会津バス（市内・喜多方）"], access: "会津若松駅から周遊バス", note: "赤瓦の天守と大正ロマンの街並み" },
    { name: "喜多方ラーメン食べ歩き", theme: "グルメ", lines: ["JR磐越西線（会津）", "会津バス（市内・喜多方）"], access: "喜多方駅徒歩圏", note: "朝から楽しめる日本三大ラーメンの街" },
    { name: "大内宿（茅葺き屋根の宿場町）", theme: "レトロ街歩き・歴史散策", lines: ["会津鉄道"], access: "湯野上温泉駅からバス", note: "名物ねぎそばと江戸時代の宿場風景" },
    { name: "飯坂温泉（鯖湖湯・旧堀切邸）", theme: "温泉", lines: ["福島交通飯坂線"], access: "飯坂温泉駅徒歩圏", note: "歴史ある共同浴場と足湯めぐり" },
    { name: "五色沼湖沼群（裏磐梯）", theme: "自然・ハイキング", lines: ["磐梯東都バス"], access: "猪苗代駅からバス", note: "エメラルドグリーンの神秘的な沼めぐり" },
    { name: "塔のへつり・芦ノ牧温泉", theme: "景色", lines: ["会津鉄道"], access: "塔のへつり駅・芦ノ牧温泉駅", note: "奇岩の渓谷美と温泉" },
    { name: "末廣酒造（嘉永蔵）・ほまれ酒造", theme: "酒蔵・ワイナリー", lines: ["JR磐越西線（会津）", "会津バス（市内・喜多方）"], access: "会津若松・喜多方", note: "酒蔵見学と会津地酒の試飲体験" },
    { name: "野口英世記念館・猪苗代湖", theme: "博物館・美術館めぐり", lines: ["JR磐越西線（会津）", "磐梯東都バス"], access: "猪苗代駅からバス", note: "偉人の生涯展示と湖畔散策" },
    { name: "JR只見線（第一只見川橋梁ビューポイント）", theme: "鉄道・乗り物体験", lines: ["JR只見線", "会津鉄道"], access: "会津川口・会津宮下方面", note: "絶景ローカル線の象徴" },
    { name: "花見山公園", theme: "花・季節の絶景", lines: ["福島交通飯坂線", "阿武隈急行"], access: "福島駅発着バス（桜の時期）", note: "桃源郷と呼ばれる花の名所" },
    { name: "道の駅 猪苗代・会津物産館", theme: "お土産・直売", lines: ["JR磐越西線（会津）", "磐梯東都バス"], access: "猪苗代・会津若松周辺", note: "赤べこ・地酒・会津の郷土土産が揃う" },
    { name: "あぶくま洞・梁川エリア散策", theme: "寺社仏閣", lines: ["阿武隈急行"], access: "阿武隈急行沿線", note: "ローカル線沿線の歴史散策と名所" }
  ],
  "宮城県": [
    { name: "瑞巌寺・五大堂（松島）", theme: "寺社仏閣", lines: ["JR仙石線", "JR東北本線（仙台）"], access: "松島海岸駅徒歩5分", note: "日本三景・松島の国宝寺院" },
    { name: "牛たん通り・松島かき小屋", theme: "グルメ", lines: ["JR東北本線（仙台）", "JR仙石線", "仙台市地下鉄"], access: "仙台駅構内・松島海岸駅周辺", note: "名物牛たんと三陸の牡蠣" },
    { name: "秋保温泉・作並温泉", theme: "温泉", lines: ["JR仙山線", "仙台市地下鉄"], access: "愛子駅・作並駅・仙台駅からバス", note: "仙台の奥座敷" },
    { name: "松島湾島めぐり遊覧船・西行戻しの松公園", theme: "景色", lines: ["JR仙石線"], access: "松島海岸駅徒歩圏", note: "260余りの島々と海を望む絶景" },
    { name: "仙台朝市・S-PAL仙台（お土産）", theme: "お土産・直売", lines: ["JR東北本線（仙台）", "仙台市地下鉄"], access: "仙台駅徒歩圏", note: "ずんだ餅・笹かまぼこ・萩の月" },
    { name: "ニッカウヰスキー宮城峡蒸溜所", theme: "酒蔵・ワイナリー", lines: ["JR仙山線"], access: "作並駅からバス", note: "緑に囲まれた蒸溜所見学とテイスティング" },
    { name: "仙台城跡（青葉城址）・瑞鳳殿", theme: "レトロ街歩き・歴史散策", lines: ["るーぷる仙台", "仙台市地下鉄"], access: "るーぷる仙台バス停すぐ", note: "伊達政宗公ゆかりの地と市街地一望" },
    { name: "仙台市博物館・宮城県美術館", theme: "博物館・美術館めぐり", lines: ["仙台市地下鉄", "るーぷる仙台"], access: "国際センター駅・るーぷる仙台沿線", note: "伊達家ゆかりの資料とアート鑑賞" },
    { name: "仙台空港アクセス線・空港展望デッキ", theme: "鉄道・乗り物体験", lines: ["仙台空港鉄道"], access: "仙台空港駅直結", note: "飛行機の離着陸と空港グルメ" },
    { name: "大崎八幡宮・鹽竈神社", theme: "寺社仏閣", lines: ["るーぷる仙台", "JR仙石線"], access: "るーぷる仙台・本塩釜駅周辺", note: "国宝の社殿と港町塩竈の古社" },
    { name: "一目千本桜（船岡城址公園）", theme: "花・季節の絶景", lines: ["JR東北本線（仙台）", "阿武隈急行"], access: "大河原駅・船岡駅・槻木駅", note: "残雪の蔵王と桜並木" },
    { name: "秋保大滝・磊々峡（らいらいきょう）", theme: "自然・ハイキング", lines: ["JR東北本線（仙台）"], access: "仙台駅からバス（秋保方面）", note: "日本三名瀑のひとつと渓谷" }
  ],
  "岩手県": [
    { name: "盛岡城跡公園（岩手公園）", theme: "レトロ街歩き・歴史散策", lines: ["JR東北本線（岩手）", "IGRいわて銀河鉄道"], access: "盛岡駅から徒歩約15分", note: "石垣と桜が映える城跡公園" },
    { name: "岩手銀行赤レンガ館", theme: "博物館・美術館めぐり", lines: ["JR東北本線（岩手）", "IGRいわて銀河鉄道"], access: "盛岡駅から徒歩約10分", note: "辰野金吾設計の明治期レンガ建築" },
    { name: "盛岡八幡宮", theme: "寺社仏閣", lines: ["JR東北本線（岩手）", "IGRいわて銀河鉄道"], access: "盛岡駅からバス", note: "南部氏ゆかりの盛岡を代表する神社" },
    { name: "石割桜", theme: "花・季節の絶景", lines: ["JR東北本線（岩手）"], access: "盛岡駅からバス", note: "巨岩を割って咲く国の天然記念物" },
    { name: "小岩井農場", theme: "自然・ハイキング", lines: ["JR東北本線（岩手）"], access: "盛岡駅からバス", note: "岩手山を望む牧場・グルメ体験" },
    { name: "つなぎ温泉・鶯宿温泉", theme: "温泉", lines: ["JR東北本線（岩手）"], access: "盛岡駅からバス", note: "御所湖周辺や歴史ある温泉地" },
    { name: "中尊寺（金色堂）", theme: "寺社仏閣", lines: ["JR東北本線（岩手）", "岩手県交通バス（一関・平泉）", "平泉町巡回バス"], access: "平泉駅からバス", note: "世界遺産「平泉」の中心寺院" },
    { name: "毛越寺", theme: "寺社仏閣", lines: ["JR東北本線（岩手）", "岩手県交通バス（一関・平泉）", "平泉町巡回バス"], access: "平泉駅から徒歩約10分", note: "浄土庭園が美しい世界遺産の寺院" },
    { name: "達谷窟毘沙門堂", theme: "寺社仏閣", lines: ["JR東北本線（岩手）", "岩手県交通バス（一関・平泉）"], access: "平泉駅からバス", note: "岩窟に寄り添う歴史あるお堂" },
    { name: "歴史公園えさし藤原の郷", theme: "レトロ街歩き・歴史散策", lines: ["JR東北本線（岩手）"], access: "水沢江刺駅からバス・タクシー", note: "奥州藤原氏の歴史を体験できるテーマパーク" },
    { name: "厳美渓", theme: "景色", lines: ["JR東北本線（岩手）", "岩手県交通バス（一関・平泉）"], access: "一ノ関駅からバス", note: "渓谷美と「かっこうだんご」が名物" },
    { name: "猊鼻渓", theme: "鉄道・乗り物体験", lines: ["JR大船渡線BRT", "岩手県交通バス（一関・平泉）"], access: "猊鼻渓駅から徒歩約5分", note: "断崖を巡る舟下りが楽しめる渓谷" },
    { name: "宮沢賢治記念館・童話村", theme: "博物館・美術館めぐり", lines: ["JR釜石線"], access: "新花巻駅・花巻駅からバス", note: "賢治の世界観に触れる施設群" },
    { name: "花巻温泉郷", theme: "温泉", lines: ["JR東北本線（岩手）"], access: "花巻駅からバス", note: "湯めぐりやバラ園が楽しめる温泉地" },
    { name: "遠野ふるさと村・カッパ淵", theme: "レトロ街歩き・歴史散策", lines: ["JR釜石線"], access: "遠野駅からバス", note: "曲り家や民話の風景が残るエリア" },
    { name: "北上展勝地", theme: "花・季節の絶景", lines: ["JR東北本線（岩手）", "JR北上線"], access: "北上駅からバス・徒歩", note: "桜並木で知られる北上川の公園" },
    { name: "浄土ヶ浜", theme: "景色", lines: ["JR山田線", "三陸鉄道", "106急行バス", "宮古エリア路線バス"], access: "宮古駅からバス", note: "白い流紋岩と海のコントラストが魅力" },
    { name: "龍泉洞", theme: "自然・ハイキング", lines: ["106急行バス"], access: "龍泉洞前バス停すぐ", note: "透明度の高い地底湖を持つ鍾乳洞" },
    { name: "北山崎展望台", theme: "景色", lines: ["三陸鉄道"], access: "田野畑駅からバス・タクシー", note: "高さ約200mの断崖が続く景勝地" },
    { name: "釜石大観音・橋野鉄鉱山", theme: "寺社仏閣", lines: ["JR釜石線", "三陸鉄道"], access: "釜石駅からバス・タクシー", note: "港を見守る観音像と世界遺産の製鉄跡" },
    { name: "八幡平", theme: "自然・ハイキング", lines: ["JR花輪線"], access: "八幡平駅・盛岡駅からバス", note: "高原トレッキングや紅葉の名所" },
    { name: "安比高原・松川温泉", theme: "温泉", lines: ["JR花輪線"], access: "安比高原駅からシャトルバス", note: "リゾートと山間の湯治を楽しめるエリア" }
  ],
  "山形県": [
    { name: "山寺（立石寺）", theme: "寺社仏閣", lines: ["JR仙山線"], access: "山寺駅から徒歩約10分", note: "岩肌に建つお堂と渓谷の眺望が魅力の定番スポット。" },
    { name: "銀山温泉", theme: "温泉", lines: ["JR奥羽本線（山形線）"], access: "大石田駅からバスで約40分", note: "大正ロマン漂う木造旅館街とガス灯の夜景が楽しめる。" },
    { name: "蔵王温泉・樹氷エリア", theme: "景色", lines: ["JR奥羽本線（山形線）"], access: "山形駅からバスで約45分", note: "温泉街散策とロープウェイからの景色が楽しめる高原エリア。" },
    { name: "最上川舟下り", theme: "自然・ハイキング", lines: ["JR陸羽西線"], access: "古口駅・高屋駅周辺から乗船", note: "船頭歌を聞きながら峡谷美を味わう水上アクティビティ。" },
    { name: "霞城公園・山形城跡", theme: "レトロ街歩き・歴史散策", lines: ["JR奥羽本線（山形線）", "JR仙山線"], access: "山形駅から徒歩約10分", note: "駅近で立ち寄りやすく、季節の花や城跡散策を手軽に楽しめる。" }
  ],
  "秋田県": [
    { name: "角館武家屋敷通り", theme: "レトロ街歩き・歴史散策", lines: ["JR田沢湖線", "秋田内陸縦貫鉄道"], access: "角館駅から徒歩約15〜20分", note: "黒板塀と桜・紅葉のコントラストが美しい城下町。" },
    { name: "乳頭温泉郷", theme: "温泉", lines: ["JR田沢湖線"], access: "田沢湖駅からバスで約50分", note: "ブナ林に囲まれた秘湯が点在する人気温泉郷。" },
    { name: "男鹿半島・入道崎", theme: "景色", lines: ["JR男鹿線"], access: "男鹿駅からバスで約45分", note: "日本海を見渡す灯台とダイナミックな海岸線が魅力。" },
    { name: "千秋公園・久保田城跡", theme: "自然・ハイキング", lines: ["JR奥羽本線", "JR羽越本線"], access: "秋田駅から徒歩約10分", note: "駅チカで四季の花や城跡散策ができる都市公園。" },
    { name: "白神山地・十二湖エリア", theme: "景色", lines: ["JR五能線"], access: "十二湖駅からバスで約15分", note: "青池をはじめとする湖沼群が魅力。五能線のダイヤ・観光列車は事前確認を推奨。" },
    { name: "十和田湖・大館方面", theme: "自然・ハイキング", lines: ["JR花輪線", "JR奥羽本線"], access: "大館駅・鹿角花輪駅などからバス連絡", note: "花輪線や北東北エリアの広域移動と組み合わせやすい方面。" }
  ]
};

function getAllSpotsList() {
  const list = [];
  Object.entries(spotsByPrefecture).forEach(([pref, spots]) => {
    spots.forEach((spot) => {
      list.push({ ...spot, pref });
    });
  });
  return list;
}

function populateSpotsDatalist() {
  const datalist = document.getElementById("all-spots-datalist");
  if (!datalist) return;
  datalist.innerHTML = getAllSpotsList()
    .map((s) => `<option value="${escapeHtml(s.name)}">${escapeHtml(s.pref)} / ${escapeHtml(s.theme)}</option>`)
    .join("");
}

function getMatchingSpotsForQuery(query) {
  const normalized = (query || "").trim().toLowerCase();
  if (!normalized) return [];
  const terms = normalized.split(/[\s ]+/).filter(Boolean);
  return getAllSpotsList().filter((spot) => {
    const target = [
      spot.name,
      spot.pref,
      spot.theme,
      spot.access || "",
      spot.note || "",
      ...(spot.lines || [])
    ].join(" ").toLowerCase();
    return terms.every((t) => target.includes(t));
  });
}

function isSpotReachableByTicket(spot, ticket) {
  if (!Array.isArray(spot.lines) || !Array.isArray(ticket.coveredLines)) return false;
  return spot.lines.some((line) => ticket.coveredLines.includes(line));
}

function getMatchedSpotsForTicketByQuery(ticket, matchingSpots) {
  return matchingSpots.filter(
    (spot) =>
      ticket.prefectures.includes(spot.pref) &&
      isSpotReachableByTicket(spot, ticket)
  );
}

function handleSpotSearchInput(val) {
  currentFilters.spotQuery = val;
  runDiagnosis();
}

function submitSpotSearch(shouldScroll = true) {
  const input = document.getElementById("spot-search-input");
  const val = input ? input.value : currentFilters.spotQuery;
  currentFilters.spotQuery = val || "";

  if (gtmMissingSpotTimer) {
    clearTimeout(gtmMissingSpotTimer);
    gtmMissingSpotTimer = null;
  }

  runDiagnosis();

  const trimmedQuery = (currentFilters.spotQuery || "").trim();
  if (trimmedQuery.length >= 2) {
    const matchingSpots = getMatchingSpotsForQuery(trimmedQuery);
    if (matchingSpots.length === 0) {
      pushMissingSpotToDataLayer(trimmedQuery);
    }
  }

  if (shouldScroll) {
    scrollToResults();
  }
}

function clearSpotSearch() {
  currentFilters.spotQuery = "";
  if (gtmMissingSpotTimer) {
    clearTimeout(gtmMissingSpotTimer);
    gtmMissingSpotTimer = null;
  }
  const input = document.getElementById("spot-search-input");
  if (input) {
    input.value = "";
    input.focus();
  }
  runDiagnosis();
}

function updateSpotSearchUI(matchedSpotCount, matchedTicketCount) {
  const clearBtn = document.getElementById("spot-search-clear-btn");
  const statusEl = document.getElementById("spot-search-status");
  const hasQuery = Boolean((currentFilters.spotQuery || "").trim());

  if (clearBtn) {
    clearBtn.classList.toggle("hidden", !hasQuery);
  }
  if (!statusEl) return;

  if (!hasQuery) {
    statusEl.classList.add("hidden");
    statusEl.innerHTML = "";
    return;
  }

  statusEl.classList.remove("hidden");
  const trimmedQuery = currentFilters.spotQuery.trim();
  if (matchedSpotCount === 0) {
    statusEl.innerHTML = `<span class="text-rose-700 font-medium"><i class="fa-solid fa-circle-info mr-1"></i>「${escapeHtml(trimmedQuery)}」に一致する登録スポットが見つかりませんでした。別の地名やキーワードでお試しください。</span>`;
  } else {
    statusEl.innerHTML = `<span class="theme-icon-color font-bold"><i class="fa-solid fa-location-dot mr-1"></i>${matchedSpotCount}件のスポットがヒット</span>（利用可能な切符：<strong class="text-slate-900">${matchedTicketCount}件</strong>）`;
  }
}

function getRecommendedSpotsForTicket(ticket) {
  const targetPrefs =
    currentFilters.area.length > 0
      ? ticket.prefectures.filter((p) => currentFilters.area.includes(p))
      : ticket.prefectures;

  const activeThemes = currentFilters.style.length > 0 ? currentFilters.style : ticket.style;

  const results = [];
  targetPrefs.forEach((pref) => {
    const list = spotsByPrefecture[pref] || [];
    list.forEach((spot) => {
      if (isSpotReachableByTicket(spot, ticket) && activeThemes.includes(spot.theme)) {
        const matchedLines = spot.lines.filter((line) => ticket.coveredLines.includes(line));
        results.push({ ...spot, pref, matchedLines });
      }
    });
  });

  return results.slice(0, 12);
}