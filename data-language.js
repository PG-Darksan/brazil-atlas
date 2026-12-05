/* ==========================================================================
   ブラジル語アトラス — 語学データモジュール（発音・フレーズ・会話・動詞活用・単語・クイズ）
   Português do Brasil (PT-BR) — 日本人学習者向けに最適化
   ========================================================================== */

window.BRAZIL_LANG_DATA = {
  todayPhrases: [
    {
      pt: "Tudo bem? — Tudo ótimo!",
      kana: "トゥードゥ・ベイン？ — トゥードゥ・オーチモゥ！",
      ja: "元気？／大丈夫？ — 絶好調だよ！",
      note: "ブラジルで最もよく聞く万能あいさつ。カフェでも道端でも、笑顔で親指を立てて「Tudo bem?」と言えば会話が始まります。"
    },
    {
      pt: "Muito obrigado! / Muito obrigada!",
      kana: "ムイントゥ・オブリガードゥ！ / オブリガーダ！",
      ja: "本当にありがとう！",
      note: "話し手が男性なら「obrigado」、女性なら「obrigada」を使います。相手の性別ではなく自分の性別で決まるのがポイント。"
    },
    {
      pt: "Que saudade de você!",
      kana: "キ・サウダージ・ジ・ヴォセ！",
      ja: "あなたに会いたくてたまらないよ！",
      note: "「saudade（サウダージ）」はポルトガル語特有の美しい言葉。懐かしい人や場所・時間への切なく温かい恋しさを表します。"
    },
    {
      pt: "Um pão de queijo e um cafezinho, por favor.",
      kana: "ウン・パォン・ジ・ケイジュ・イ・ウン・カフェジーニョ、ポゥ・ファヴォー",
      ja: "ポン・ジ・ケイジョ1つとコーヒーを1杯お願いします。",
      note: "語尾に「-zinho」を付けると「ちょっと小さい・親しみのある」ニュアンスに。ブラジルの日常は cafezinho から始まります。"
    },
    {
      pt: "Beleza! A gente se vê amanhã.",
      kana: "ベレーザ！ ア・ジェンチ・シ・ヴェ・アマニャン",
      ja: "オッケー！また明日ね。",
      note: "「A gente（ア・ジェンチ）」はブラジルの日常会話で「私たち」を意味する超定番表現。動詞は3人称単数形を使います。"
    }
  ],

  loanwords: [
    { pt: "pão", ja: "パン", kana: "パォン", note: "16世紀の南蛮貿易で伝来。鼻に抜ける「ão」が特徴。" },
    { pt: "botão", ja: "ボタン", kana: "ボタォン", note: "衣服のボタン。「ão」は日本語で「アン」と受容された。" },
    { pt: "copo", ja: "コップ", kana: "コープゥ", note: "飲み物を入れるグラス・コップ全般を指す。" },
    { pt: "carta", ja: "カルタ", kana: "カゥタ", note: "手紙やカード。日本の「かるた」の語源。" },
    { pt: "confeito", ja: "金平糖", kana: "コンフェイトゥ", note: "砂糖菓子の意。戦国時代に織田信長へ献上された。" },
    { pt: "vidro", ja: "ビードロ", kana: "ヴィードルゥ", note: "ガラスの意。江戸の浮世絵にも残る美しい外来語。" },
    { pt: "balanço", ja: "ブランコ", kana: "バランソゥ", note: "揺れること・遊具のブランコ（諸説あるが有力説）。" },
    { pt: "tabaco", ja: "タバコ", kana: "タバコゥ", note: "ポルトガル経由で16世紀末に日本へ伝わった。" },
    { pt: "capa", ja: "合羽（カッパ）", kana: "カーパ", note: "マントや雨合羽の語源。現在もレインコートは capa de chuva。" },
    { pt: "castela", ja: "カステラ", kana: "カステーラ", note: "イベリア半島の「カスティーリャ地方の菓子」が由来。" }
  ],

  pronunciationRules: [
    {
      id: "r-sound",
      label: "R / RR ＝ ハ行",
      symbol: "R- / -RR- → [h]",
      title: "語頭の R と二重の RR は「ハ行」に近い喉の摩擦音",
      summary:
        "日本人がブラジルポルトガル語を聞いて最初に驚くのが「R」の音です。英語の巻き舌でも、スペイン語の強い巻き舌でもなく、語頭の R や語中の RR は日本語の「ハ・ヒ・フ・ヘ・ホ」に近い息を吐く音（[h]〜[ʁ]）になります。リオデジャネイロは「ヒオ・ジ・ジャネイロ」と発音されます！",
      tip:
        "語中の単独の r（例: caro 高い、para 〜へ）だけは日本語の「ラ行」と同じ弾き音 [ɾ] になります。「carro（車＝カッホ）」と「caro（高い＝カーロ）」の聞き分けが超重要！",
      examples: [
        { word: "Rio de Janeiro", hl: "R", ipa: "[ˈhi.u dʒi ʒaˈnej.ɾu]", kana: "ヒオ・ジ・ジャネイロ", meaning: "リオデジャネイロ", detail: "語頭 R は「ヒ」、語中 r は「ロ」" },
        { word: "carro", hl: "rr", ipa: "[ˈka.hu]", kana: "カッホ", meaning: "車", detail: "RR は喉から息を出す「ホ」" },
        { word: "rua", hl: "r", ipa: "[ˈhu.ɐ]", kana: "フア", meaning: "通り・道", detail: "語頭 R＋u は「フ」に近い" },
        { word: "rápido", hl: "r", ipa: "[ˈha.pi.du]", kana: "ハーピドゥ", meaning: "速い", detail: "語頭 R＋a は「ハ」" },
        { word: "caro", hl: "r", ipa: "[ˈka.ɾu]", kana: "カーロ", meaning: "値段が高い", detail: "母音に挟まれた単独 r はラ行" },
        { word: "amor", hl: "r", ipa: "[aˈmoh]", kana: "アモー（ル）", meaning: "愛", detail: "語末の r は弱く消えることも多い（サンパウロ内陸は米語風 r）" }
      ]
    },
    {
      id: "dt-palatal",
      label: "D / T ＝ ジ・チ",
      symbol: "di / ti / -de / -te → [dʒi] / [tʃi]",
      title: "ブラジル最大の個性！ di・ti（と語末 -de・-te）が「ジ・チ」になる",
      summary:
        "ブラジルの大部分の地域（サンパウロ、リオ、ブラジリアなど）では、D や T の後ろに「イ（i）」の音、または語末で「イ」に弱化する「e」が来ると、口蓋化して日本語の「ジ（dʒi）」「チ（tʃi）」になります。これがブラジルポルトガル語独特の柔らかくリズミカルな響きを生みます。",
      tip:
        "「Bom dia」は「ボン・ディア」ではなく「ボン・ジーア」、「Boa noite」は「ボア・ノイテ」ではなく「ボア・ノイチ」と発音すると一気にネイティブらしくなります！",
      examples: [
        { word: "bom dia", hl: "di", ipa: "[bõ ˈdʒi.ɐ]", kana: "ボン・ジーア", meaning: "おはよう", detail: "di → ジー" },
        { word: "boa noite", hl: "te", ipa: "[ˈbo.ɐ ˈnoj.tʃi]", kana: "ボア・ノイチ", meaning: "こんばんは／おやすみ", detail: "語末 -te → チ" },
        { word: "boa tarde", hl: "de", ipa: "[ˈbo.ɐ ˈtah.dʒi]", kana: "ボア・タゥジ", meaning: "こんにちは（午後）", detail: "語末 -de → ジ" },
        { word: "cidade", hl: "de", ipa: "[siˈda.dʒi]", kana: "シダージ", meaning: "都市・街", detail: "語末 -de → ジ" },
        { word: "tio / tia", hl: "ti", ipa: "[ˈtʃi.u / ˈtʃi.ɐ]", kana: "チーウ / チーア", meaning: "おじさん／おばさん", detail: "ti → チー" },
        { word: "leite", hl: "te", ipa: "[ˈlej.tʃi]", kana: "レイチ", meaning: "牛乳", detail: "語末 -te → チ" }
      ]
    },
    {
      id: "nasal",
      label: "鼻母音 ã / ão / -m",
      symbol: "ã / õ / ão / -m → 鼻に抜ける母音",
      title: "鼻から息を抜く「鼻母音」がポルトガル語の音楽性を作る",
      summary:
        "波線記号「~（チウ / til）」が付いた ã・õ や、音節末の m・n は、口と鼻の両方から息を抜く鼻母音になります。とくに「-ão（アォン）」は超頻出（パン・いいえ・心・サンパウロなど）。語末の -m は唇を閉じず、鼻に抜ける「ン」になる点が英語と違います。",
      tip:
        "日本語の「あん」「おん」を言うとき、舌を上の歯ぐきにつけずに鼻から息を抜く感覚で「アォン」と発音してみましょう。「São Paulo（サン・パウロ）」も語末の ão を鼻母音にします。",
      examples: [
        { word: "não", hl: "ão", ipa: "[nɐ̃w̃]", kana: "ナォン", meaning: "いいえ／〜ない", detail: "最重要の鼻二重母音 ão" },
        { word: "pão", hl: "ão", ipa: "[pɐ̃w̃]", kana: "パォン", meaning: "パン", detail: "複数形は pães（パインス）" },
        { word: "coração", hl: "ão", ipa: "[ko.ɾaˈsɐ̃w̃]", kana: "コラサォン", meaning: "心・心臓", detail: "複数形は corações（コラソインス）" },
        { word: "amanhã", hl: "ã", ipa: "[a.mɐˈɲɐ̃]", kana: "アマニャン", meaning: "明日", detail: "nh（ニャ）＋鼻母音 ã" },
        { word: "tudo bem", hl: "em", ipa: "[ˈtu.du bẽj̃]", kana: "トゥードゥ・ベイン", meaning: "元気・大丈夫", detail: "語末の -em は「エイン」と鼻に抜ける" },
        { word: "bom", hl: "om", ipa: "[bõ]", kana: "ボン", meaning: "良い（男性形）", detail: "唇を閉じない鼻音の「ボン」" }
      ]
    },
    {
      id: "final-vowels",
      label: "語末 -l / -o / -e の変化",
      symbol: "-l → [w]  |  -o → [u]  |  -e → [i]",
      title: "語末の L は「ウ」、アクセントのない語末 O は「ウ」、E は「イ」",
      summary:
        "ブラジルポルトガル語の聞き取りを一気に楽にする3つの法則です。①音節末の L は舌先を付けず「ウ（w）」に発音します（Brasil＝ブラジウ）。②アクセントのない語末の o は「ウ」、③アクセントのない語末の e は「イ」に弱化します。",
      tip:
        "サッカーの「futebol」は「フチボウ」、ブラジルは「ブラジウ」、ありがとう「obrigado」の語末は「ドゥ」に近い「ウ」音で軽く抜けると自然です。",
      examples: [
        { word: "Brasil", hl: "l", ipa: "[bɾaˈziw]", kana: "ブラジウ", meaning: "ブラジル", detail: "語末の l → ウ" },
        { word: "futebol", hl: "l", ipa: "[fu.tʃiˈbɔw]", kana: "フチボウ", meaning: "サッカー", detail: "te → チ、語末 l → ウ" },
        { word: "sol", hl: "l", ipa: "[sɔw]", kana: "ソウ", meaning: "太陽", detail: "語末の l → ウ" },
        { word: "hotel", hl: "l", ipa: "[oˈtɛw]", kana: "オテウ", meaning: "ホテル", detail: "語頭 h は無音、語末 l → ウ" },
        { word: "obrigado", hl: "o", ipa: "[o.bɾiˈɡa.du]", kana: "オブリガードゥ", meaning: "ありがとう", detail: "無強勢の語末 o → ウ" },
        { word: "café / nome", hl: "e", ipa: "[kaˈfɛ / ˈno.mi]", kana: "カフェ / ノーミ", meaning: "コーヒー / 名前", detail: "アクセントのある é は「エ」、無強勢の語末 e は「イ」" }
      ]
    },
    {
      id: "digraphs",
      label: "特殊二重字 lh / nh / ç",
      symbol: "lh / nh / ch / ç / qu",
      title: "2文字で1音を作る組み合わせ＆セジーリャ（ç）",
      summary:
        "ポルトガル語では lh・nh・ch・qu・gu などの2文字セットが固有の音を持ちます。また、c の下にヒゲが付いた「ç（セジーリャ）」は a・o・u の前で必ず「サ行（[s]）」になります。ちなみに語頭の H（hotel, hora など）は常に発音しません（無音）。",
      tip:
        "「lh」は日本語の「リャ行」、「nh」は「ニャ行」にとても近いので日本人には発音しやすい音です！例：caipirinha（カイピリーニャ）、trabalho（トラバーリョ）。",
      examples: [
        { word: "trabalho", hl: "lh", ipa: "[tɾaˈba.ʎu]", kana: "トラバーリョ", meaning: "仕事", detail: "lh ＝ リャ・リュ・リョ" },
        { word: "caipirinha", hl: "nh", ipa: "[kaj.piˈɾi.ɲɐ]", kana: "カイピリーニャ", meaning: "カイピリーニャ", detail: "nh ＝ ニャ・ニュ・ニョ" },
        { word: "chuva", hl: "ch", ipa: "[ˈʃu.vɐ]", kana: "シューヴァ", meaning: "雨", detail: "ch は「チ」ではなく「シャ行」！" },
        { word: "açúcar", hl: "ç", ipa: "[aˈsu.kah]", kana: "アスーカゥ", meaning: "砂糖", detail: "ç は必ず「サ・ス・ソ」の音" },
        { word: "queijo", hl: "qu", ipa: "[ˈkej.ʒu]", kana: "ケイジュ", meaning: "チーズ", detail: "que/qui の u は発音せず「ケ/キ」" },
        { word: "hora", hl: "h", ipa: "[ˈɔ.ɾɐ]", kana: "オーラ", meaning: "時間・〜時", detail: "語頭の H は無音（発音しない）" }
      ]
    },
    {
      id: "accents",
      label: "アクセント記号と強勢",
      symbol: "´  ^  ~  `  （記号が読み方を教えてくれる）",
      title: "アクセント記号は「どこを強く・どう開くか」の親切な地図",
      summary:
        "ポルトガル語のアクセント記号は覚えるのが大変そうに見えますが、実は「発音のルール通りでない場所だけ教えてくれる親切な目印」です。記号がない単語は原則「後ろから2番目の音節（-a/-e/-o/-am/-em終わり）」か「最後の音節（それ以外）」を強く読みます。",
      tip:
        "鋭アクセント「´（アグード）」は口を大きく開く明るい音（é＝エ、ó＝オ）、山型「^（シルクンフレクソ）」は口を狭めたこもった音（ê＝エ、ô＝オ）になります。「avó（祖母＝アヴォー）」と「avô（祖父＝アヴォウ）」はこの記号だけで意味が変わります！",
      examples: [
        { word: "café", hl: "é", ipa: "[kaˈfɛ]", kana: "カフェ（口を開く）", meaning: "コーヒー", detail: "´（アグード）＝ 開いた強い母音" },
        { word: "você", hl: "ê", ipa: "[voˈse]", kana: "ヴォセ（口を狭める）", meaning: "あなた", detail: "^（シルクンフレクソ）＝ 閉じた強い母音" },
        { word: "avó / avô", hl: "ó / ô", ipa: "[aˈvɔ / aˈvo]", kana: "アヴォー / アヴォウ", meaning: "祖母 / 祖父", detail: "記号の違いだけで男女・意味が変化！" },
        { word: "ônibus", hl: "ô", ipa: "[ˈo.ni.bus]", kana: "オーニブス", meaning: "バス", detail: "後ろから3番目に強勢がある語は必ず記号が付く" },
        { word: "açaí", hl: "í", ipa: "[a.saˈi]", kana: "アサイー", meaning: "アサイー", detail: "i に ´ が付き「イー」を強く伸ばす" },
        { word: "sábado", hl: "á", ipa: "[ˈsa.ba.du]", kana: "サーバドゥ", meaning: "土曜日", detail: "後ろから3番目を強く読む" }
      ]
    }
  ],

  phraseCategories: [
    { id: "all", label: "すべて (48)" },
    { id: "greetings", label: "あいさつ・紹介" },
    { id: "food", label: "カフェ・食" },
    { id: "travel", label: "観光・移動" },
    { id: "shopping", label: "買い物・数字" },
    { id: "slang", label: "スラング・応援" },
    { id: "emergency", label: "丁寧・トラブル" }
  ],

  phrases: [
    // Greetings (8)
    { id: "p01", cat: "greetings", pt: "Olá! / Oi!", kana: "オラー！ / オイ！", ja: "こんにちは！／やあ！", note: "「Oi!」はブラジルで最も親しまれるカジュアルな挨拶。時間帯を問わず使える。" },
    { id: "p02", cat: "greetings", pt: "Bom dia!", kana: "ボン・ジーア！", ja: "おはようございます！", note: "朝〜正午まで。店員やすれ違う人にも笑顔で言うのがブラジル流。" },
    { id: "p03", cat: "greetings", pt: "Boa tarde!", kana: "ボア・タゥジ！", ja: "こんにちは！（午後）", note: "正午〜日没（18時頃）まで使用。tarde は女性名詞なので boa になる。" },
    { id: "p04", cat: "greetings", pt: "Boa noite!", kana: "ボア・ノイチ！", ja: "こんばんは！／おやすみ！", note: "日没後から。出会いの挨拶にも別れ際の挨拶にも使える。" },
    { id: "p05", cat: "greetings", pt: "Tudo bem? — Tudo bem, e você?", kana: "トゥードゥ・ベイン？ — トゥードゥ・ベイン、イ・ヴォセ？", ja: "元気ですか？ — 元気です、あなたは？", note: "挨拶とセットでほぼ必ず聞かれる定番やり取り。" },
    { id: "p06", cat: "greetings", pt: "Meu nome é Kenji. Sou do Japão.", kana: "メウ・ノーミ・エ・ケンジ。ソウ・ドゥ・ジャパォン", ja: "私の名前はケンジです。日本から来ました。", note: "国名 Japão は男性名詞なので de + o = do Japão になる。" },
    { id: "p07", cat: "greetings", pt: "Muito prazer!", kana: "ムイントゥ・プラゼー！", ja: "はじめまして！（お会いできて嬉しいです）", note: "初対面の握手のときに笑顔で添える一言。" },
    { id: "p08", cat: "greetings", pt: "Tchau! Até logo!", kana: "チャウ！ アテ・ローグゥ！", ja: "じゃあね！またすぐね！", note: "ブラジルでは別れ際にイタリア語由来の「Tchau!（チャウ）」が圧倒的に人気。" },

    // Food & Cafe (8)
    { id: "p09", cat: "food", pt: "Um cafezinho, por favor.", kana: "ウン・カフェジーニョ、ポゥ・ファヴォー", ja: "コーヒーを1杯お願いします。", note: "ブラジルの小さなカップで出される濃いコーヒー。砂糖たっぷり派も多い。" },
    { id: "p10", cat: "food", pt: "Eu gostaria de um pão de queijo.", kana: "エウ・ゴスタリーア・ジ・ウン・パォン・ジ・ケイジュ", ja: "ポン・ジ・ケイジョを1ついただきたいのですが。", note: "「Eu gostaria de 〜」は丁寧で好印象な注文フレーズ。" },
    { id: "p11", cat: "food", pt: "O cardápio, por favor.", kana: "ウ・カゥダーピウ、ポゥ・ファヴォー", ja: "メニューをお願いします。", note: "レストランで席に着いたらまず使う一言。" },
    { id: "p12", cat: "food", pt: "Água com gás ou sem gás?", kana: "アーグア・コン・ガイス・オウ・セイン・ガイス？", ja: "炭酸入りの水にしますか、炭酸なしにしますか？", note: "水を頼むと必ず聞かれます。炭酸なしなら「Sem gás, por favor」。" },
    { id: "p13", cat: "food", pt: "Está uma delícia!", kana: "イスタ・ウマ・デリーシア！", ja: "すごく美味しいです！", note: "食事の感動を伝える最高の一言。店員さんやホストがとても喜びます。" },
    { id: "p14", cat: "food", pt: "Ao ponto, por favor.", kana: "アオ・ポントゥ、ポゥ・ファヴォー", ja: "（お肉の焼き加減は）ミディアムでお願いします。", note: "シュハスコ店で必須！レア＝mal passado、ウェルダン＝bem passado。" },
    { id: "p15", cat: "food", pt: "A conta, por favor.", kana: "ア・コンタ、ポゥ・ファヴォー", ja: "お会計をお願いします。", note: "ブラジルではテーブル会計が基本。10%のサービス料が含まれていることが多い。" },
    { id: "p16", cat: "food", pt: "Saúde!", kana: "サウージ！", ja: "乾杯！（健康を祈って）", note: "カイピリーニャやキンキンに冷えたビール（cerveja gelada）で乾杯するときに。" },

    // Travel & Navigation (8)
    { id: "p17", cat: "travel", pt: "Onde fica a estação de metrô?", kana: "オンジ・フィーカ・ア・イスタサォン・ジ・メトロ？", ja: "地下鉄の駅はどこにありますか？", note: "場所を尋ねるときは estar ではなく「ficar（〜に位置する）」を使うのが自然！" },
    { id: "p18", cat: "travel", pt: "Onde fica o banheiro?", kana: "オンジ・フィーカ・ウ・バニェイルゥ？", ja: "トイレはどこですか？", note: "旅先で真っ先に覚えておきたい実用フレーズ。" },
    { id: "p19", cat: "travel", pt: "Quero ir para a praia de Copacabana.", kana: "ケーロ・イー・パラ・ア・プライア・ジ・コパカバーナ", ja: "コパカバーナ海岸に行きたいです。", note: "タクシーや配車アプリの運転手に行き先を伝えるときに便利。" },
    { id: "p20", cat: "travel", pt: "Vire à direita / à esquerda.", kana: "ヴィーリ・ア・ジレイタ / ア・イスケゥダ", ja: "右に／左に曲がってください。", note: "まっすぐは「Siga em frente（シーガ・エイン・フレンチ）」。" },
    { id: "p21", cat: "travel", pt: "Tenho uma reserva no nome de Sato.", kana: "テーニョ・ウマ・ヘゼゥヴァ・ヌ・ノーミ・ジ・サトウ", ja: "サトウの名前で予約しています。", note: "ホテルのチェックインや人気レストランで使える定番文。" },
    { id: "p22", cat: "travel", pt: "Pode tirar uma foto nossa?", kana: "ポージ・チラー・ウマ・フォートゥ・ノーサ？", ja: "私たちの写真を撮ってもらえますか？", note: "観光名所でお願いするときに。ただし治安のよい場所・相手を見極めて。" },
    { id: "p23", cat: "travel", pt: "Que horas sai o ônibus?", kana: "キ・オーラス・サイ・ウ・オーニブス？", ja: "バスは何時に出発しますか？", note: "長距離バス（rodoviária）や観光ツアーの出発時刻確認に。" },
    { id: "p24", cat: "travel", pt: "É longe daqui?", kana: "エ・ロンジ・ダキ？", ja: "ここから遠いですか？", note: "近いは「É perto daqui?（エ・ペゥトゥ・ダキ？）」。" },

    // Shopping & Numbers (8)
    { id: "p25", cat: "shopping", pt: "Quanto custa isso?", kana: "クワントゥ・クスタ・イーソゥ？", ja: "これはいくらですか？", note: "市場（feira）やお店で指差しながら使える万能フレーズ。" },
    { id: "p26", cat: "shopping", pt: "Posso pagar com cartão?", kana: "ポーソゥ・パガー・コン・カゥタォン？", ja: "カードで支払えますか？", note: "ブラジルは露店でもクレジットカード決済（crédito / débito）が非常に普及している。" },
    { id: "p27", cat: "shopping", pt: "Só estou dando uma olhada.", kana: "ソー・イストウ・ダンドゥ・ウマ・オリャーダ", ja: "ちょっと見ているだけです。", note: "店員さんに声をかけられたときの柔らかい返し方。" },
    { id: "p28", cat: "shopping", pt: "Tem um tamanho maior / menor?", kana: "テイン・ウン・タマーニョ・マイオー / メノー？", ja: "もう少し大きい／小さいサイズはありますか？", note: "「Tem 〜?（〜はありますか？）」はブラジル会話で超便利な表現。" },
    { id: "p29", cat: "shopping", pt: "Faz um desconto?", kana: "ファイス・ウン・ジスコントゥ？", ja: "少し安くしてもらえますか？", note: "お土産市場や現金払い（à vista）のときに笑顔で聞いてみよう。" },
    { id: "p30", cat: "shopping", pt: "Vou levar este aqui.", kana: "ヴォウ・レヴァー・エスチ・アキ", ja: "これにします（これを買います）。", note: "購入を決めるときの自然な一言。" },
    { id: "p31", cat: "shopping", pt: "Um, dois, três, quatro, cinco.", kana: "ウン、ドイス、トレイス、クワトルゥ、シンコゥ", ja: "1、2、3、4、5", note: "基本の数字。女性名詞の前では 1＝uma、2＝duas に変化する。" },
    { id: "p32", cat: "shopping", pt: "Seis, sete, oito, nove, dez.", kana: "セイス、セーチ、オイトゥ、ノーヴィ、デイス", ja: "6、7、8、9、10", note: "電話番号で「6」を伝えるときは 3（três）と聞き間違えないよう「meia（メイア＝半分）」と言うのがブラジル流！" },

    // Slang & Cheer (8)
    { id: "p33", cat: "slang", pt: "Legal! / Que legal!", kana: "レガウ！ / キ・レガウ！", ja: "いいね！／最高！／クール！", note: "本来は「合法の」だが、ブラジルでは「すごくいいね！」の超定番リアクション。" },
    { id: "p34", cat: "slang", pt: "Beleza!", kana: "ベレーザ！", ja: "了解！／バッチリ！／元気？", note: "「美しさ」が語源。挨拶にも相槌にもOKサイン代わりにも使える万能語。" },
    { id: "p35", cat: "slang", pt: "Valeu!", kana: "ヴァレウ！", ja: "ありがとね！／サンキュー！", note: "友達同士や店員さんに軽くお礼を言うときの超ブラジルらしい表現。" },
    { id: "p36", cat: "slang", pt: "Nossa! / Nossa Senhora!", kana: "ノーサ！", ja: "わあ！／うそでしょ！／すごい！", note: "驚き・感動のときに反射的に出る言葉。英語の Oh my gosh! に近い。" },
    { id: "p37", cat: "slang", pt: "Bora! / Bora lá!", kana: "ボーラ！ / ボーラ・ラー！", ja: "さあ行こう！／やろうぜ！", note: "Vamos embora の短縮形。ブラジルの若者から大人まで日常的に使う。" },
    { id: "p38", cat: "slang", pt: "Tudo joia!", kana: "トゥードゥ・ジョイア！", ja: "すべてバッチリ！（宝石みたいに最高！）", note: "joia＝宝石。親指を立てる「joinha（ジョイーニャ）」と相性抜群。" },
    { id: "p39", cat: "slang", pt: "Vai Brasil! / Gol!", kana: "ヴァイ・ブラジウ！ / ゴウ！", ja: "行けブラジル！／ゴール！", note: "サッカー観戦の定番コール。ブラジル実況は「Goooooool!」と長く叫ぶ。" },
    { id: "p40", cat: "slang", pt: "Saudade", kana: "サウダージ", ja: "郷愁・恋しさ・会いたい気持ち", note: "他言語に一語で訳せないと言われるポルトガル語の魂。「Estou com saudade（恋しい）」で使う。" },

    // Polite & Emergency (8)
    { id: "p41", cat: "emergency", pt: "Com licença.", kana: "コン・リセンサ", ja: "すみません（失礼します・通してください）", note: "人混みを通るときや、店員さんに話しかけるときの丁寧なクッション言葉。" },
    { id: "p42", cat: "emergency", pt: "Desculpa / Desculpe.", kana: "ジスクウパ / ジスクウピ", ja: "ごめんなさい／すみません。", note: "ぶつかったり謝るとき。より丁寧にするなら「Me desculpe」。" },
    { id: "p43", cat: "emergency", pt: "Não entendi. Pode falar mais devagar?", kana: "ナォン・エンテンジー。ポージ・ファラー・マイス・ジヴァガー？", ja: "聞き取れませんでした。もう少しゆっくり話してもらえますか？", note: "語学学習者・旅行者の最強の味方フレーズ！" },
    { id: "p44", cat: "emergency", pt: "Você fala inglês ou japonês?", kana: "ヴォセ・ファーラ・イングレス・オウ・ジャポネイス？", ja: "英語か日本語は話せますか？", note: "サンパウロのリベルダーデ周辺では日本語が通じるお店も多い。" },
    { id: "p45", cat: "emergency", pt: "Preciso de ajuda, por favor!", kana: "プレシーズゥ・ジ・アジューダ、ポゥ・ファヴォー！", ja: "助けが必要です、お願いします！", note: "困ったときに周囲へ助けを求める明確な表現。" },
    { id: "p46", cat: "emergency", pt: "Não estou me sentindo bem.", kana: "ナォン・イストウ・ミ・センチンドゥ・ベイン", ja: "体調がよくありません。", note: "病院や薬局（farmácia）で症状を伝える最初のひと言。" },
    { id: "p47", cat: "emergency", pt: "Perdi meu passaporte.", kana: "ペゥジー・メウ・パサポゥチ", ja: "パスポートをなくしました。", note: "緊急時に警察（polícia）や総領事館へ連絡するときに。" },
    { id: "p48", cat: "emergency", pt: "De nada! / Imagina!", kana: "ジ・ナーダ！ / イマジーナ！", ja: "どういたしまして！／とんでもない！", note: "「Obrigado!」への返し。ブラジルでは「Imagina!（気にしないで！）」もとてもよく使われる。" }
  ],

  dialogues: [
    {
      id: "dlg-cafe",
      title: "実践会話①：リオの街角カフェ（Padaria）で注文する",
      scene: "朝のコパカバーナ近く。焼きたてのポン・ジ・ケイジョとコーヒーを注文します。",
      lines: [
        { role: "A", speaker: "店員", pt: "Bom dia! Tudo bem? O que você vai querer hoje?", kana: "ボン・ジーア！トゥードゥ・ベイン？ オ・キ・ヴォセ・ヴァイ・ケレー・オージ？", ja: "おはようございます！元気？今日は何になさいますか？" },
        { role: "B", speaker: "あなた", pt: "Bom dia! Tudo ótimo. Eu gostaria de dois pães de queijo e um cafezinho.", kana: "ボン・ジーア！トゥードゥ・オーチモゥ。エウ・ゴスタリーア・ジ・ドイス・パインス・ジ・ケイジュ・イ・ウン・カフェジーニョ", ja: "おはようございます！絶好調です。ポン・ジ・ケイジョ2つとコーヒーを1杯お願いします。" },
        { role: "A", speaker: "店員", pt: "Com açúcar ou sem açúcar? Vai comer aqui?", kana: "コン・アスーカゥ・オウ・セイン・アスーカゥ？ ヴァイ・コメー・アキ？", ja: "お砂糖は入れますか、なしですか？店内で召し上がりますか？" },
        { role: "B", speaker: "あなた", pt: "Sem açúcar, por favor. Vou comer aqui mesmo. Posso pagar com cartão?", kana: "セイン・アスーカゥ、ポゥ・ファヴォー。ヴォウ・コメー・アキ・メイズモゥ。ポーソゥ・パガー・コン・カゥタォン？", ja: "砂糖なしでお願いします。ここで食べます。カードで払えますか？" },
        { role: "A", speaker: "店員", pt: "Pode sim! São quinze reais. Aproveite!", kana: "ポージ・シン！ サォン・キンジ・ヘアイス。アプロヴェイチ！", ja: "もちろん！15レアルになります。ごゆっくりどうぞ！" }
      ]
    },
    {
      id: "dlg-liberdade",
      title: "実践会話②：サンパウロ・リベルダーデで道を尋ねる",
      scene: "世界最大の日系人街リベルダーデ（Liberdade）へ地下鉄で行く途中の会話。",
      lines: [
        { role: "B", speaker: "あなた", pt: "Com licença! Onde fica a estação Liberdade?", kana: "コン・リセンサ！ オンジ・フィーカ・ア・イスタサォン・リベゥダージ？", ja: "すみません！リベルダーデ駅はどこにありますか？" },
        { role: "A", speaker: "地元の人", pt: "Oi! É bem pertinho daqui. Siga em frente e vire à direita na segunda rua.", kana: "オイ！ エ・ベイン・ペゥチーニョ・ダキ。シーガ・エイン・フレンチ・イ・ヴィーリ・ア・ジレイタ・ナ・セグンダ・フア", ja: "やあ！ここからすぐ近くだよ。まっすぐ進んで2つ目の通りを右に曲がって。" },
        { role: "B", speaker: "あなた", pt: "Desculpa, pode falar mais devagar? Eu sou do Japão e estou aprendendo português.", kana: "ジスクウパ、ポージ・ファラー・マイス・ジヴァガー？ エウ・ソウ・ドゥ・ジャパォン・イ・イストウ・アプレンデンドゥ・ポゥトゥゲイス", ja: "すみません、もう少しゆっくり話してもらえますか？日本から来て、ポルトガル語を勉強中なんです。" },
        { role: "A", speaker: "地元の人", pt: "Que legal! Você fala muito bem! Dois quarteirões reto, depois direita. Boa viagem!", kana: "キ・レガウ！ ヴォセ・ファーラ・ムイントゥ・ベイン！ ドイス・クワゥテイロインス・ヘットゥ、デポイス・ジレイタ。ボア・ヴィアージェイン！", ja: "いいね！すごく上手に話せてるよ！2ブロックまっすぐ行って、そのあと右ね。良い旅を！" },
        { role: "B", speaker: "あなた", pt: "Muito obrigado! Valeu mesmo!", kana: "ムイントゥ・オブリガードゥ！ ヴァレウ・メイズモゥ！", ja: "本当にありがとうございます！助かりました！" }
      ]
    }
  ],

  verbs: [
    {
      id: "falar",
      infinitive: "falar",
      meaning: "話す（-ar 規則動詞の代表）",
      group: "-ar 規則動詞",
      note: "最も数が多い -ar 動詞の標準パターン。falar português（ポルトガル語を話す）など頻出。",
      tenses: {
        present: [
          { pron: "Eu", sub: "私", form: "falo", kana: "ファーロゥ", ex: "Eu falo um pouco de português.", exJa: "私はポルトガル語を少し話します。" },
          { pron: "Você / Ele / Ela", sub: "あなた / 彼 / 彼女", form: "fala", kana: "ファーラ", ex: "Você fala japonês?", exJa: "あなたは日本語を話しますか？" },
          { pron: "A gente ★", sub: "私たち（ブラジル日常）", form: "fala", kana: "ファーラ", ex: "A gente fala todo dia.", exJa: "私たちは毎日話します。", highlight: true },
          { pron: "Nós", sub: "私たち（丁寧・書き言葉）", form: "falamos", kana: "ファラーモス", ex: "Nós falamos sobre música.", exJa: "私たちは音楽について話します。" },
          { pron: "Vocês / Eles / Elas", sub: "あなたたち / 彼ら", form: "falam", kana: "ファーラォン", ex: "Eles falam muito rápido.", exJa: "彼らはとても速く話します。" }
        ],
        past: [
          { pron: "Eu", sub: "私", form: "falei", kana: "ファレイ", ex: "Eu falei com a Maria ontem.", exJa: "昨日マリアと話しました。" },
          { pron: "Você / Ele / Ela", sub: "あなた / 彼 / 彼女", form: "falou", kana: "ファロウ", ex: "Ele falou a verdade.", exJa: "彼は本当のことを言いました。" },
          { pron: "A gente ★", sub: "私たち（ブラジル日常）", form: "falou", kana: "ファロウ", ex: "A gente falou com o guia.", exJa: "私たちはガイドと話しました。", highlight: true },
          { pron: "Nós", sub: "私たち", form: "falamos", kana: "ファラーモス", ex: "Nós falamos por telefone.", exJa: "私たちは電話で話しました。" },
          { pron: "Vocês / Eles / Elas", sub: "あなたたち / 彼ら", form: "falaram", kana: "ファラーラォン", ex: "Eles falaram sobre o Rio.", exJa: "彼らはリオについて話しました。" }
        ],
        future: [
          { pron: "Eu", sub: "私", form: "vou falar", kana: "ヴォウ・ファラー", ex: "Vou falar com ele amanhã.", exJa: "明日彼と話すつもりです。" },
          { pron: "Você / Ele / Ela", sub: "あなた / 彼 / 彼女", form: "vai falar", kana: "ヴァイ・ファラー", ex: "Ela vai falar na reunião.", exJa: "彼女は会議で話します。" },
          { pron: "A gente ★", sub: "私たち（ブラジル日常）", form: "vai falar", kana: "ヴァイ・ファラー", ex: "A gente vai falar depois.", exJa: "あとで話そうね。", highlight: true },
          { pron: "Nós", sub: "私たち", form: "vamos falar", kana: "ヴァーモス・ファラー", ex: "Vamos falar em português!", exJa: "ポルトガル語で話しましょう！" },
          { pron: "Vocês / Eles / Elas", sub: "あなたたち / 彼ら", form: "vão falar", kana: "ヴァォン・ファラー", ex: "Eles vão falar com você.", exJa: "彼らはあなたと話す予定です。" }
        ],
        progressive: [
          { pron: "Eu", sub: "私", form: "estou falando", kana: "イストウ・ファランドゥ", ex: "Estou falando sério!", exJa: "本気で言ってるんだよ！" },
          { pron: "Você / Ele / Ela", sub: "あなた / 彼 / 彼女", form: "está falando", kana: "イスタ・ファランドゥ", ex: "Com quem você está falando?", exJa: "誰と話しているの？" },
          { pron: "A gente ★", sub: "私たち（ブラジル日常）", form: "está falando", kana: "イスタ・ファランドゥ", ex: "A gente está falando de futebol.", exJa: "今サッカーの話をしています。", highlight: true },
          { pron: "Nós", sub: "私たち", form: "estamos falando", kana: "イスターモス・ファランドゥ", ex: "Estamos falando sobre viagens.", exJa: "私たちは旅行の話をしています。" },
          { pron: "Vocês / Eles / Elas", sub: "あなたたち / 彼ら", form: "estão falando", kana: "イスタォン・ファランドゥ", ex: "Eles estão falando alto.", exJa: "彼らは大きな声で話しています。" }
        ]
      }
    },
    {
      id: "comer",
      infinitive: "comer",
      meaning: "食べる（-er 規則動詞の代表）",
      group: "-er 規則動詞",
      note: "食事シーンで大活躍する -er 規則動詞。beber（飲む）・aprender（学ぶ）も同じ活用！",
      tenses: {
        present: [
          { pron: "Eu", sub: "私", form: "como", kana: "コーモゥ", ex: "Eu como pão de queijo no café.", exJa: "朝食にポン・ジ・ケイジョを食べます。" },
          { pron: "Você / Ele / Ela", sub: "あなた / 彼 / 彼女", form: "come", kana: "コーミ", ex: "Você come carne?", exJa: "お肉は食べますか？" },
          { pron: "A gente ★", sub: "私たち（ブラジル日常）", form: "come", kana: "コーミ", ex: "A gente come feijoada no sábado.", exJa: "土曜日はフェイジョアーダを食べます。", highlight: true },
          { pron: "Nós", sub: "私たち", form: "comemos", kana: "コメーモス", ex: "Nós comemos juntos.", exJa: "私たちは一緒に食べます。" },
          { pron: "Vocês / Eles / Elas", sub: "あなたたち / 彼ら", form: "comem", kana: "コーメイン", ex: "Eles comem muito arroz e feijão.", exJa: "彼らはご飯と豆をよく食べます。" }
        ],
        past: [
          { pron: "Eu", sub: "私", form: "comi", kana: "コミー", ex: "Eu comi churrasco ontem.", exJa: "昨日シュハスコを食べました。" },
          { pron: "Você / Ele / Ela", sub: "あなた / 彼 / 彼女", form: "comeu", kana: "コメウ", ex: "Você já comeu açaí?", exJa: "もうアサイーを食べましたか？" },
          { pron: "A gente ★", sub: "私たち（ブラジル日常）", form: "comeu", kana: "コメウ", ex: "A gente comeu muito bem!", exJa: "すごく美味しく食べました！", highlight: true },
          { pron: "Nós", sub: "私たち", form: "comemos", kana: "コメーモス", ex: "Nós comemos na praia.", exJa: "ビーチで食べました。" },
          { pron: "Vocês / Eles / Elas", sub: "あなたたち / 彼ら", form: "comeram", kana: "コメーラォン", ex: "Eles comeram tudo.", exJa: "彼らは全部食べました。" }
        ],
        future: [
          { pron: "Eu", sub: "私", form: "vou comer", kana: "ヴォウ・コメー", ex: "Vou comer uma coxinha.", exJa: "コシーニャを食べるつもりです。" },
          { pron: "Você / Ele / Ela", sub: "あなた / 彼 / 彼女", form: "vai comer", kana: "ヴァイ・コメー", ex: "O que você vai comer?", exJa: "何を食べますか？" },
          { pron: "A gente ★", sub: "私たち（ブラジル日常）", form: "vai comer", kana: "ヴァイ・コメー", ex: "A gente vai comer na Liberdade.", exJa: "リベルダーデでご飯を食べます。", highlight: true },
          { pron: "Nós", sub: "私たち", form: "vamos comer", kana: "ヴァーモス・コメー", ex: "Vamos comer agora!", exJa: "さあ食べましょう！" },
          { pron: "Vocês / Eles / Elas", sub: "あなたたち / 彼ら", form: "vão comer", kana: "ヴァォン・コメー", ex: "Eles vão comer pizza.", exJa: "彼らはピザを食べます。" }
        ],
        progressive: [
          { pron: "Eu", sub: "私", form: "estou comendo", kana: "イストウ・コメンドゥ", ex: "Estou comendo pastel na feira.", exJa: "朝市でパステウを食べています。" },
          { pron: "Você / Ele / Ela", sub: "あなた / 彼 / 彼女", form: "está comendo", kana: "イスタ・コメンドゥ", ex: "Ela está comendo manga.", exJa: "彼女はマンゴーを食べています。" },
          { pron: "A gente ★", sub: "私たち（ブラジル日常）", form: "está comendo", kana: "イスタ・コメンドゥ", ex: "A gente está comendo agora.", exJa: "今ちょうど食べているところだよ。", highlight: true },
          { pron: "Nós", sub: "私たち", form: "estamos comendo", kana: "イスターモス・コメンドゥ", ex: "Estamos comendo sobremesa.", exJa: "デザートを食べています。" },
          { pron: "Vocês / Eles / Elas", sub: "あなたたち / 彼ら", form: "estão comendo", kana: "イスタォン・コメンドゥ", ex: "Eles estão comendo no restaurante.", exJa: "彼らはレストランで食事中です。" }
        ]
      }
    },
    {
      id: "abrir",
      infinitive: "abrir",
      meaning: "開ける・開く（-ir 規則動詞の代表）",
      group: "-ir 規則動詞",
      note: "partir（出発する）・assistir（観る）・decidir（決める）などと同じ -ir 規則動詞の標準パターン。",
      tenses: {
        present: [
          { pron: "Eu", sub: "私", form: "abro", kana: "アーブロゥ", ex: "Eu abro a janela toda manhã.", exJa: "毎朝窓を開けます。" },
          { pron: "Você / Ele / Ela", sub: "あなた / 彼 / 彼女", form: "abre", kana: "アーブリ", ex: "Que horas abre o museu?", exJa: "美術館は何時に開きますか？" },
          { pron: "A gente ★", sub: "私たち（ブラジル日常）", form: "abre", kana: "アーブリ", ex: "A gente abre a loja às nove.", exJa: "私たちは9時に店を開けます。", highlight: true },
          { pron: "Nós", sub: "私たち", form: "abrimos", kana: "アブリーモス", ex: "Abrimos o mapa juntos.", exJa: "一緒に地図を広げます。" },
          { pron: "Vocês / Eles / Elas", sub: "あなたたち / 彼ら", form: "abrem", kana: "アーブレイン", ex: "Os cafés abrem bem cedo.", exJa: "カフェはとても早く開きます。" }
        ],
        past: [
          { pron: "Eu", sub: "私", form: "abri", kana: "アブリー", ex: "Eu abri a porta.", exJa: "ドアを開けました。" },
          { pron: "Você / Ele / Ela", sub: "あなた / 彼 / 彼女", form: "abriu", kana: "アブリウ", ex: "O mercado abriu hoje.", exJa: "今日市場がオープンしました。" },
          { pron: "A gente ★", sub: "私たち（ブラジル日常）", form: "abriu", kana: "アブリウ", ex: "A gente abriu uma garrafa de água.", exJa: "水のボトルを開けました。", highlight: true },
          { pron: "Nós", sub: "私たち", form: "abrimos", kana: "アブリーモス", ex: "Abrimos o presente.", exJa: "プレゼントを開けました。" },
          { pron: "Vocês / Eles / Elas", sub: "あなたたち / 彼ら", form: "abriram", kana: "アブリーラォン", ex: "Eles abriram um restaurante brasileiro.", exJa: "彼らはブラジル料理店を開きました。" }
        ],
        future: [
          { pron: "Eu", sub: "私", form: "vou abrir", kana: "ヴォウ・アブリー", ex: "Vou abrir a mala agora.", exJa: "今スーツケースを開けます。" },
          { pron: "Você / Ele / Ela", sub: "あなた / 彼 / 彼女", form: "vai abrir", kana: "ヴァイ・アブリー", ex: "A loja vai abrir às dez.", exJa: "お店は10時に開きます。" },
          { pron: "A gente ★", sub: "私たち（ブラジル日常）", form: "vai abrir", kana: "ヴァイ・アブリー", ex: "A gente vai abrir a janela.", exJa: "窓を開けようね。", highlight: true },
          { pron: "Nós", sub: "私たち", form: "vamos abrir", kana: "ヴァーモス・アブリー", ex: "Vamos abrir a conta hoje.", exJa: "今日口座を開設します。" },
          { pron: "Vocês / Eles / Elas", sub: "あなたたち / 彼ら", form: "vão abrir", kana: "ヴァォン・アブリー", ex: "Eles vão abrir os portões às seis.", exJa: "6時にゲートが開きます。" }
        ],
        progressive: [
          { pron: "Eu", sub: "私", form: "estou abrindo", kana: "イストウ・アブリンドゥ", ex: "Estou abrindo o aplicativo agora.", exJa: "今アプリを開いているところです。" },
          { pron: "Você / Ele / Ela", sub: "あなた / 彼 / 彼女", form: "está abrindo", kana: "イスタ・アブリンドゥ", ex: "O sol está abrindo no Rio!", exJa: "リオに青空が広がってきました！" },
          { pron: "A gente ★", sub: "私たち（ブラジル日常）", form: "está abrindo", kana: "イスタ・アブリンドゥ", ex: "A gente está abrindo a loja agora.", exJa: "今ちょうど開店準備中です。", highlight: true },
          { pron: "Nós", sub: "私たち", form: "estamos abrindo", kana: "イスターモス・アブリンドゥ", ex: "Estamos abrindo novos caminhos.", exJa: "新しい道を切り拓いています。" },
          { pron: "Vocês / Eles / Elas", sub: "あなたたち / 彼ら", form: "estão abrindo", kana: "イスタォン・アブリンドゥ", ex: "As flores estão abrindo.", exJa: "花が開いています。" }
        ]
      }
    },
    {
      id: "ser",
      infinitive: "ser",
      meaning: "〜である（本質・国籍・職業・性質）",
      group: "最重要・不規則動詞",
      note: "英語の be 動詞のうち「変わりにくい本質・職業・出身・時刻」を担当。estar との使い分けが鍵！",
      tenses: {
        present: [
          { pron: "Eu", sub: "私", form: "sou", kana: "ソウ", ex: "Eu sou japonês / japonesa.", exJa: "私は日本人です。" },
          { pron: "Você / Ele / Ela", sub: "あなた / 彼 / 彼女", form: "é", kana: "エ", ex: "O Brasil é enorme!", exJa: "ブラジルはとても広大です！" },
          { pron: "A gente ★", sub: "私たち（ブラジル日常）", form: "é", kana: "エ", ex: "A gente é amigo há anos.", exJa: "私たちは何年もの友達です。", highlight: true },
          { pron: "Nós", sub: "私たち", form: "somos", kana: "ソーモス", ex: "Nós somos estudantes.", exJa: "私たちは学生です。" },
          { pron: "Vocês / Eles / Elas", sub: "あなたたち / 彼ら", form: "são", kana: "サォン", ex: "Eles são de Salvador.", exJa: "彼らはサルヴァドール出身です。" }
        ],
        past: [
          { pron: "Eu", sub: "私", form: "fui", kana: "フイ", ex: "Eu fui professor no Japão.", exJa: "私は日本で教師をしていました。" },
          { pron: "Você / Ele / Ela", sub: "あなた / 彼 / 彼女", form: "foi", kana: "フォイ", ex: "A viagem foi incrível!", exJa: "その旅は最高でした！" },
          { pron: "A gente ★", sub: "私たち（ブラジル日常）", form: "foi", kana: "フォイ", ex: "Foi muito divertido!", exJa: "すごく楽しかったね！", highlight: true },
          { pron: "Nós", sub: "私たち", form: "fomos", kana: "フォーモス", ex: "Nós fomos os primeiros.", exJa: "私たちが最初でした。" },
          { pron: "Vocês / Eles / Elas", sub: "あなたたち / 彼ら", form: "foram", kana: "フォーラォン", ex: "Os jogos foram emocionantes.", exJa: "試合は感動的でした。" }
        ],
        future: [
          { pron: "Eu", sub: "私", form: "vou ser", kana: "ヴォウ・セー", ex: "Vou ser fluente em português!", exJa: "ポルトガル語がペラペラになるぞ！" },
          { pron: "Você / Ele / Ela", sub: "あなた / 彼 / 彼女", form: "vai ser", kana: "ヴァイ・セー", ex: "Vai ser um ótimo dia!", exJa: "素晴らしい一日になるよ！" },
          { pron: "A gente ★", sub: "私たち（ブラジル日常）", form: "vai ser", kana: "ヴァイ・セー", ex: "A gente vai ser bem recebido.", exJa: "温かく迎えてもらえるはず。", highlight: true },
          { pron: "Nós", sub: "私たち", form: "vamos ser", kana: "ヴァーモス・セー", ex: "Vamos ser sinceros.", exJa: "正直に話しましょう。" },
          { pron: "Vocês / Eles / Elas", sub: "あなたたち / 彼ら", form: "vão ser", kana: "ヴァォン・セー", ex: "Eles vão ser campeões.", exJa: "彼らは優勝するだろう。" }
        ],
        progressive: [
          { pron: "Eu", sub: "私", form: "estou sendo", kana: "イストウ・センドゥ", ex: "Estou sendo honesto com você.", exJa: "あなたに正直に話しています。" },
          { pron: "Você / Ele / Ela", sub: "あなた / 彼 / 彼女", form: "está sendo", kana: "イスタ・センドゥ", ex: "Está sendo uma experiência única.", exJa: "唯一無二の経験になっています。" },
          { pron: "A gente ★", sub: "私たち（ブラジル日常）", form: "está sendo", kana: "イスタ・センドゥ", ex: "A gente está sendo cuidadoso.", exJa: "私たちは慎重に行動しています。", highlight: true },
          { pron: "Nós", sub: "私たち", form: "estamos sendo", kana: "イスターモス・センドゥ", ex: "Estamos sendo bem atendidos.", exJa: "とても丁寧に対応してもらっています。" },
          { pron: "Vocês / Eles / Elas", sub: "あなたたち / 彼ら", form: "estão sendo", kana: "イスタォン・センドゥ", ex: "Eles estão sendo muito gentis.", exJa: "彼らはとても親切にしてくれています。" }
        ]
      }
    },
    {
      id: "estar",
      infinitive: "estar",
      meaning: "〜の状態にある・〜にいる（一時的状態・現在位置）",
      group: "最重要・不規則動詞",
      note: "会話では語頭の「es-」を省いて tô / tá / tamos / tão と発音するのもブラジルらしさ！",
      tenses: {
        present: [
          { pron: "Eu", sub: "私", form: "estou (tô)", kana: "イストウ（トウ）", ex: "Estou muito feliz hoje!", exJa: "今日はとても幸せです！" },
          { pron: "Você / Ele / Ela", sub: "あなた / 彼 / 彼女", form: "está (tá)", kana: "イスタ（ター）", ex: "O café está quente.", exJa: "コーヒーが熱々です。" },
          { pron: "A gente ★", sub: "私たち（ブラジル日常）", form: "está (tá)", kana: "イスタ（ター）", ex: "A gente está em São Paulo.", exJa: "私たちは今サンパウロにいます。", highlight: true },
          { pron: "Nós", sub: "私たち", form: "estamos", kana: "イスターモス", ex: "Estamos prontos!", exJa: "準備はできています！" },
          { pron: "Vocês / Eles / Elas", sub: "あなたたち / 彼ら", form: "estão (tão)", kana: "イスタォン（タォン）", ex: "Eles estão na praia.", exJa: "彼らはビーチにいます。" }
        ],
        past: [
          { pron: "Eu", sub: "私", form: "estive", kana: "イスチーヴィ", ex: "Estive no Rio no ano passado.", exJa: "去年リオに滞在しました。" },
          { pron: "Você / Ele / Ela", sub: "あなた / 彼 / 彼女", form: "esteve", kana: "イステーヴィ", ex: "Você já esteve em Manaus?", exJa: "マナウスに行ったことはありますか？" },
          { pron: "A gente ★", sub: "私たち（ブラジル日常）", form: "esteve", kana: "イステーヴィ", ex: "A gente esteve lá ontem.", exJa: "昨日そこに行っていました。", highlight: true },
          { pron: "Nós", sub: "私たち", form: "estivemos", kana: "イスチヴェーモス", ex: "Estivemos em Curitiba.", exJa: "クリチバにいました。" },
          { pron: "Vocês / Eles / Elas", sub: "あなたたち / 彼ら", form: "estiveram", kana: "イスチヴェーラォン", ex: "Eles estiveram no carnaval.", exJa: "彼らはカーニバルにいました。" }
        ],
        future: [
          { pron: "Eu", sub: "私", form: "vou estar", kana: "ヴォウ・イスター", ex: "Vou estar no hotel às oito.", exJa: "8時にはホテルにいます。" },
          { pron: "Você / Ele / Ela", sub: "あなた / 彼 / 彼女", form: "vai estar", kana: "ヴァイ・イスター", ex: "Amanhã vai estar sol!", exJa: "明日は晴れるよ！" },
          { pron: "A gente ★", sub: "私たち（ブラジル日常）", form: "vai estar", kana: "ヴァイ・イスター", ex: "A gente vai estar esperando.", exJa: "私たちは待っているね。", highlight: true },
          { pron: "Nós", sub: "私たち", form: "vamos estar", kana: "ヴァーモス・イスター", ex: "Vamos estar juntos no Natal.", exJa: "クリスマスは一緒に過ごします。" },
          { pron: "Vocês / Eles / Elas", sub: "あなたたち / 彼ら", form: "vão estar", kana: "ヴァォン・イスター", ex: "As lojas vão estar abertas.", exJa: "お店は開いているはずです。" }
        ],
        progressive: [
          { pron: "Eu", sub: "私", form: "estou ficando", kana: "イストウ・フィカンドゥ", ex: "Estou ficando cansado.", exJa: "だんだん疲れてきました（状態変化は ficar が自然）。" },
          { pron: "Você / Ele / Ela", sub: "あなた / 彼 / 彼女", form: "está ficando", kana: "イスタ・フィカンドゥ", ex: "O céu está ficando lindo.", exJa: "空がどんどん美しくなっています。" },
          { pron: "A gente ★", sub: "私たち（ブラジル日常）", form: "está ficando", kana: "イスタ・フィカンドゥ", ex: "A gente está ficando em Ipanema.", exJa: "イパネマに滞在中です。", highlight: true },
          { pron: "Nós", sub: "私たち", form: "estamos ficando", kana: "イスターモス・フィカンドゥ", ex: "Estamos ficando craques!", exJa: "だんだん達人になってきた！" },
          { pron: "Vocês / Eles / Elas", sub: "あなたたち / 彼ら", form: "estão ficando", kana: "イスタォン・フィカンドゥ", ex: "Eles estão ficando mais tempo.", exJa: "彼らは滞在を延ばしています。" }
        ]
      }
    },
    {
      id: "ir",
      infinitive: "ir",
      meaning: "行く（＋動詞原形で「〜するつもり」）",
      group: "最重要・不規則動詞",
      note: "移動だけでなく「vou + 動詞原形」でブラジル日常会話の未来表現を作る超重要動詞！",
      tenses: {
        present: [
          { pron: "Eu", sub: "私", form: "vou", kana: "ヴォウ", ex: "Eu vou ao Brasil em julho.", exJa: "7月にブラジルへ行きます。" },
          { pron: "Você / Ele / Ela", sub: "あなた / 彼 / 彼女", form: "vai", kana: "ヴァイ", ex: "Para onde você vai?", exJa: "どこへ行くのですか？" },
          { pron: "A gente ★", sub: "私たち（ブラジル日常）", form: "vai", kana: "ヴァイ", ex: "A gente vai de metrô.", exJa: "地下鉄で行きます。", highlight: true },
          { pron: "Nós", sub: "私たち", form: "vamos", kana: "ヴァーモス", ex: "Vamos à praia!", exJa: "ビーチへ行こう！" },
          { pron: "Vocês / Eles / Elas", sub: "あなたたち / 彼ら", form: "vão", kana: "ヴァォン", ex: "Eles vão ao estádio.", exJa: "彼らはスタジアムへ行きます。" }
        ],
        past: [
          { pron: "Eu", sub: "私", form: "fui", kana: "フイ", ex: "Eu fui às Cataratas do Iguaçu.", exJa: "イグアスの滝へ行きました。" },
          { pron: "Você / Ele / Ela", sub: "あなた / 彼 / 彼女", form: "foi", kana: "フォイ", ex: "Ela foi para Salvador.", exJa: "彼女はサルヴァドールへ行きました。" },
          { pron: "A gente ★", sub: "私たち（ブラジル日常）", form: "foi", kana: "フォイ", ex: "A gente foi ao show de samba.", exJa: "サンバのショーに行きました。", highlight: true },
          { pron: "Nós", sub: "私たち", form: "fomos", kana: "フォーモス", ex: "Fomos ao museu ontem.", exJa: "昨日美術館へ行きました。" },
          { pron: "Vocês / Eles / Elas", sub: "あなたたち / 彼ら", form: "foram", kana: "フォーラォン", ex: "Eles foram cedo.", exJa: "彼らは早く行きました。" }
        ],
        future: [
          { pron: "Eu", sub: "私", form: "vou (ir)", kana: "ヴォウ", ex: "Amanhã eu vou ao mercado.", exJa: "明日市場へ行きます（irの未来は現在形 vou を使うのが自然）。" },
          { pron: "Você / Ele / Ela", sub: "あなた / 彼 / 彼女", form: "vai (ir)", kana: "ヴァイ", ex: "Você vai no fim de semana?", exJa: "週末に行きますか？" },
          { pron: "A gente ★", sub: "私たち（ブラジル日常）", form: "vai (ir)", kana: "ヴァイ", ex: "A gente vai juntos!", exJa: "一緒に行こう！", highlight: true },
          { pron: "Nós", sub: "私たち", form: "vamos", kana: "ヴァーモス", ex: "Vamos viajar no verão.", exJa: "夏に旅行します。" },
          { pron: "Vocês / Eles / Elas", sub: "あなたたち / 彼ら", form: "vão", kana: "ヴァォン", ex: "Eles vão de avião.", exJa: "彼らは飛行機で行きます。" }
        ],
        progressive: [
          { pron: "Eu", sub: "私", form: "estou indo", kana: "イストウ・インドゥ", ex: "Já estou indo!", exJa: "今向かっているよ！" },
          { pron: "Você / Ele / Ela", sub: "あなた / 彼 / 彼女", form: "está indo", kana: "イスタ・インドゥ", ex: "Ele está indo para o aeroporto.", exJa: "彼は空港へ向かっています。" },
          { pron: "A gente ★", sub: "私たち（ブラジル日常）", form: "está indo", kana: "イスタ・インドゥ", ex: "A gente está indo agora.", exJa: "今出発したところです。", highlight: true },
          { pron: "Nós", sub: "私たち", form: "estamos indo", kana: "イスターモス・インドゥ", ex: "Estamos indo bem nos estudos.", exJa: "勉強が順調に進んでいます。" },
          { pron: "Vocês / Eles / Elas", sub: "あなたたち / 彼ら", form: "estão indo", kana: "イスタォン・インドゥ", ex: "Eles estão indo a pé.", exJa: "彼らは歩いて向かっています。" }
        ]
      }
    },
    {
      id: "ter",
      infinitive: "ter",
      meaning: "持つ・ある（ブラジルでは「〜がある」にも多用！）",
      group: "最重要・不規則動詞",
      note: "「Tem café?（コーヒーある？）」「Tem muita gente（人が多い）」のように存在表現でも大活躍！",
      tenses: {
        present: [
          { pron: "Eu", sub: "私", form: "tenho", kana: "テーニョ", ex: "Eu tenho um amigo brasileiro.", exJa: "ブラジル人の友達がいます。" },
          { pron: "Você / Ele / Ela", sub: "あなた / 彼 / 彼女", form: "tem", kana: "テイン", ex: "Tem Wi-Fi aqui?", exJa: "ここにWi-Fiはありますか？" },
          { pron: "A gente ★", sub: "私たち（ブラジル日常）", form: "tem", kana: "テイン", ex: "A gente tem tempo hoje.", exJa: "今日は時間があります。", highlight: true },
          { pron: "Nós", sub: "私たち", form: "temos", kana: "テーモス", ex: "Temos que experimentar feijoada.", exJa: "フェイジョアーダを試さなきゃ。" },
          { pron: "Vocês / Eles / Elas", sub: "あなたたち / 彼ら", form: "têm", kana: "テイン", ex: "Eles têm duas filhas.", exJa: "彼らには娘が2人います。" }
        ],
        past: [
          { pron: "Eu", sub: "私", form: "tive", kana: "チーヴィ", ex: "Eu tive uma ótima ideia!", exJa: "素晴らしいアイデアが浮かんだ！" },
          { pron: "Você / Ele / Ela", sub: "あなた / 彼 / 彼女", form: "teve", kana: "テーヴィ", ex: "Teve música ao vivo ontem.", exJa: "昨日生演奏がありました。" },
          { pron: "A gente ★", sub: "私たち（ブラジル日常）", form: "teve", kana: "テーヴィ", ex: "A gente teve muita sorte!", exJa: "すごく運が良かったよ！", highlight: true },
          { pron: "Nós", sub: "私たち", form: "tivemos", kana: "チヴェーモス", ex: "Tivemos um dia incrível.", exJa: "最高の一日を過ごしました。" },
          { pron: "Vocês / Eles / Elas", sub: "あなたたち / 彼ら", form: "tiveram", kana: "チヴェーラォン", ex: "Eles tiveram tempo livre.", exJa: "彼らには自由時間がありました。" }
        ],
        future: [
          { pron: "Eu", sub: "私", form: "vou ter", kana: "ヴォウ・テー", ex: "Vou ter aula de samba.", exJa: "サンバのレッスンを受けます。" },
          { pron: "Você / Ele / Ela", sub: "あなた / 彼 / 彼女", form: "vai ter", kana: "ヴァイ・テー", ex: "Vai ter festa na praça!", exJa: "広場でパーティーがあるよ！" },
          { pron: "A gente ★", sub: "私たち（ブラジル日常）", form: "vai ter", kana: "ヴァイ・テー", ex: "A gente vai ter que correr.", exJa: "走らないと間に合わないよ。", highlight: true },
          { pron: "Nós", sub: "私たち", form: "vamos ter", kana: "ヴァーモス・テー", ex: "Vamos ter boas lembranças.", exJa: "良い思い出ができるよ。" },
          { pron: "Vocês / Eles / Elas", sub: "あなたたち / 彼ら", form: "vão ter", kana: "ヴァォン・テー", ex: "Eles vão ter sucesso.", exJa: "彼らは成功するでしょう。" }
        ],
        progressive: [
          { pron: "Eu", sub: "私", form: "estou tendo", kana: "イストウ・テンドゥ", ex: "Estou tendo aulas de português.", exJa: "ポルトガル語の授業を受けています。" },
          { pron: "Você / Ele / Ela", sub: "あなた / 彼 / 彼女", form: "está tendo", kana: "イスタ・テンドゥ", ex: "Está tendo um festival agora.", exJa: "今ちょうどお祭りが開かれています。" },
          { pron: "A gente ★", sub: "私たち（ブラジル日常）", form: "está tendo", kana: "イスタ・テンドゥ", ex: "A gente está tendo um ótimo dia.", exJa: "最高の一日を過ごしています。", highlight: true },
          { pron: "Nós", sub: "私たち", form: "estamos tendo", kana: "イスターモス・テンドゥ", ex: "Estamos tendo progresso rápido.", exJa: "どんどん上達しています。" },
          { pron: "Vocês / Eles / Elas", sub: "あなたたち / 彼ら", form: "estão tendo", kana: "イスタォン・テンドゥ", ex: "Eles estão tendo muita diversão.", exJa: "彼らは大いに楽しんでいます。" }
        ]
      }
    },
    {
      id: "gostar",
      infinitive: "gostar de",
      meaning: "〜が好き（必ず前置詞 de とセット！）",
      group: "-ar 規則動詞 ＋ de",
      note: "英語の like と違い、目的語の前に必ず「de」を置きます（de + o = do / de + a = da）。",
      tenses: {
        present: [
          { pron: "Eu", sub: "私", form: "gosto de", kana: "ゴストゥ・ジ", ex: "Eu gosto muito de bossa nova!", exJa: "私はボサノバが大好きです！" },
          { pron: "Você / Ele / Ela", sub: "あなた / 彼 / 彼女", form: "gosta de", kana: "ゴスタ・ジ", ex: "Você gosta de futebol?", exJa: "サッカーは好きですか？" },
          { pron: "A gente ★", sub: "私たち（ブラジル日常）", form: "gosta de", kana: "ゴスタ・ジ", ex: "A gente gosta da cultura brasileira.", exJa: "私たちはブラジル文化が好きです。", highlight: true },
          { pron: "Nós", sub: "私たち", form: "gostamos de", kana: "ゴスターモス・ジ", ex: "Nós gostamos de viajar.", exJa: "私たちは旅行が好きです。" },
          { pron: "Vocês / Eles / Elas", sub: "あなたたち / 彼ら", form: "gostam de", kana: "ゴスタォン・ジ", ex: "Eles gostam de comida japonesa.", exJa: "彼らは日本食が好きです。" }
        ],
        past: [
          { pron: "Eu", sub: "私", form: "gostei de", kana: "ゴステイ・ジ", ex: "Gostei muito do Rio de Janeiro!", exJa: "リオデジャネイロがとても気に入りました！" },
          { pron: "Você / Ele / Ela", sub: "あなた / 彼 / 彼女", form: "gostou de", kana: "ゴストウ・ジ", ex: "Você gostou do açaí?", exJa: "アサイーは気に入りましたか？" },
          { pron: "A gente ★", sub: "私たち（ブラジル日常）", form: "gostou de", kana: "ゴストウ・ジ", ex: "A gente gostou demais da música!", exJa: "あの音楽が最高に気に入ったよ！", highlight: true },
          { pron: "Nós", sub: "私たち", form: "gostamos de", kana: "ゴスターモス・ジ", ex: "Gostamos muito da hospitalidade.", exJa: "温かいおもてなしに感激しました。" },
          { pron: "Vocês / Eles / Elas", sub: "あなたたち / 彼ら", form: "gostaram de", kana: "ゴスターラォン・ジ", ex: "Eles gostaram do presente.", exJa: "彼らはプレゼントを喜びました。" }
        ],
        future: [
          { pron: "Eu", sub: "私", form: "vou gostar de", kana: "ヴォウ・ゴスター・ジ", ex: "Acho que vou gostar de Salvador.", exJa: "サルヴァドールはきっと気に入ると思う。" },
          { pron: "Você / Ele / Ela", sub: "あなた / 彼 / 彼女", form: "vai gostar de", kana: "ヴァイ・ゴスター・ジ", ex: "Você vai gostar desse café!", exJa: "このコーヒー、絶対好きになるよ！" },
          { pron: "A gente ★", sub: "私たち（ブラジル日常）", form: "vai gostar de", kana: "ヴァイ・ゴスター・ジ", ex: "A gente vai gostar do passeio.", exJa: "きっと楽しいツアーになるね。", highlight: true },
          { pron: "Nós", sub: "私たち", form: "vamos gostar de", kana: "ヴァーモス・ゴスター・ジ", ex: "Vamos gostar da praia.", exJa: "あのビーチを気に入るはず。" },
          { pron: "Vocês / Eles / Elas", sub: "あなたたち / 彼ら", form: "vão gostar de", kana: "ヴァォン・ゴスター・ジ", ex: "Eles vão gostar do restaurante.", exJa: "彼らはその店を気に入るよ。" }
        ],
        progressive: [
          { pron: "Eu", sub: "私", form: "estou gostando de", kana: "イストウ・ゴスタンドゥ・ジ", ex: "Estou gostando muito de aprender português!", exJa: "ポルトガル語学習がすごく楽しくなってきました！" },
          { pron: "Você / Ele / Ela", sub: "あなた / 彼 / 彼女", form: "está gostando de", kana: "イスタ・ゴスタンドゥ・ジ", ex: "Você está gostando do Brasil?", exJa: "ブラジルを楽しんでいますか？" },
          { pron: "A gente ★", sub: "私たち（ブラジル日常）", form: "está gostando de", kana: "イスタ・ゴスタンドゥ・ジ", ex: "A gente está gostando da cidade.", exJa: "この街がすごく気に入っています。", highlight: true },
          { pron: "Nós", sub: "私たち", form: "estamos gostando de", kana: "イスターモス・ゴスタンドゥ・ジ", ex: "Estamos gostando da comida local.", exJa: "郷土料理を満喫しています。" },
          { pron: "Vocês / Eles / Elas", sub: "あなたたち / 彼ら", form: "estão gostando de", kana: "イスタォン・ゴスタンドゥ・ジ", ex: "Eles estão gostando do show.", exJa: "彼らはライブを楽しんでいます。" }
        ]
      }
    },
    {
      id: "querer",
      infinitive: "querer",
      meaning: "欲しい・〜したい",
      group: "不規則動詞",
      note: "注文や希望を伝える必須動詞。丁寧に言うときは「gostaria de（〜したいのですが）」を使う。",
      tenses: {
        present: [
          { pron: "Eu", sub: "私", form: "quero", kana: "ケーロゥ", ex: "Eu quero conhecer a Amazônia.", exJa: "アマゾンを訪れてみたいです。" },
          { pron: "Você / Ele / Ela", sub: "あなた / 彼 / 彼女", form: "quer", kana: "ケー", ex: "Você quer um cafezinho?", exJa: "コーヒーはいかがですか？" },
          { pron: "A gente ★", sub: "私たち（ブラジル日常）", form: "quer", kana: "ケー", ex: "A gente quer ver o pôr do sol.", exJa: "夕日を見たいです。", highlight: true },
          { pron: "Nós", sub: "私たち", form: "queremos", kana: "ケレーモス", ex: "Queremos aprender mais.", exJa: "もっと学びたいです。" },
          { pron: "Vocês / Eles / Elas", sub: "あなたたち / 彼ら", form: "querem", kana: "ケーレイン", ex: "Eles querem dançar samba.", exJa: "彼らはサンバを踊りたがっています。" }
        ],
        past: [
          { pron: "Eu", sub: "私", form: "quis", kana: "キス", ex: "Eu sempre quis visitar o Brasil.", exJa: "ずっとブラジルを訪れたかったんです。" },
          { pron: "Você / Ele / Ela", sub: "あなた / 彼 / 彼女", form: "quis", kana: "キス", ex: "Ele quis ajudar.", exJa: "彼は手伝おうとしてくれました。" },
          { pron: "A gente ★", sub: "私たち（ブラジル日常）", form: "quis", kana: "キス", ex: "A gente quis tirar uma foto.", exJa: "写真を撮りたかったんです。", highlight: true },
          { pron: "Nós", sub: "私たち", form: "quisemos", kana: "キゼーモス", ex: "Quisemos experimentar tudo.", exJa: "全部試してみたかったのです。" },
          { pron: "Vocês / Eles / Elas", sub: "あなたたち / 彼ら", form: "quiseram", kana: "キゼーラォン", ex: "Eles quiseram ficar mais um dia.", exJa: "彼らはもう1日滞在したがりました。" }
        ],
        future: [
          { pron: "Eu", sub: "私", form: "vou querer", kana: "ヴォウ・ケレー", ex: "Vou querer um suco de maracujá.", exJa: "パッションフルーツジュースにします。" },
          { pron: "Você / Ele / Ela", sub: "あなた / 彼 / 彼女", form: "vai querer", kana: "ヴァイ・ケレー", ex: "Você vai querer sobremesa?", exJa: "デザートはいかがなさいますか？" },
          { pron: "A gente ★", sub: "私たち（ブラジル日常）", form: "vai querer", kana: "ヴァイ・ケレー", ex: "A gente vai querer voltar!", exJa: "きっとまた来たくなるね！", highlight: true },
          { pron: "Nós", sub: "私たち", form: "vamos querer", kana: "ヴァーモス・ケレー", ex: "Vamos querer mesa na varanda.", exJa: "テラス席をお願いします。" },
          { pron: "Vocês / Eles / Elas", sub: "あなたたち / 彼ら", form: "vão querer", kana: "ヴァォン・ケレー", ex: "Eles vão querer ver as fotos.", exJa: "彼らは写真を見たがるだろうね。" }
        ],
        progressive: [
          { pron: "Eu", sub: "私", form: "estou querendo", kana: "イストウ・ケレンドゥ", ex: "Estou querendo comprar uma camisa.", exJa: "シャツを買おうかと思っているんです。" },
          { pron: "Você / Ele / Ela", sub: "あなた / 彼 / 彼女", form: "está querendo", kana: "イスタ・ケレンドゥ", ex: "Ela está querendo viajar no verão.", exJa: "彼女は夏に旅行したいと考えています。" },
          { pron: "A gente ★", sub: "私たち（ブラジル日常）", form: "está querendo", kana: "イスタ・ケレンドゥ", ex: "A gente está querendo ir à praia.", exJa: "ビーチに行きたいなと思っているところ。", highlight: true },
          { pron: "Nós", sub: "私たち", form: "estamos querendo", kana: "イスターモス・ケレンドゥ", ex: "Estamos querendo praticar mais.", exJa: "もっと練習したいと思っています。" },
          { pron: "Vocês / Eles / Elas", sub: "あなたたち / 彼ら", form: "estão querendo", kana: "イスタォン・ケレンドゥ", ex: "Eles estão querendo conhecer Tóquio.", exJa: "彼らは東京に行ってみたいと思っています。" }
        ]
      }
    },
    {
      id: "fazer",
      infinitive: "fazer",
      meaning: "する・作る（天気・時間経過にも使う）",
      group: "不規則動詞",
      note: "「Faz calor（暑い）」「Faz dois anos（2年になる）」など、多彩な表現を作る超頻出動詞。",
      tenses: {
        present: [
          { pron: "Eu", sub: "私", form: "faço", kana: "ファーソゥ", ex: "Eu faço café toda manhã.", exJa: "毎朝コーヒーを淹れます。" },
          { pron: "Você / Ele / Ela", sub: "あなた / 彼 / 彼女", form: "faz", kana: "ファイス", ex: "Faz muito calor no Rio!", exJa: "リオはとても暑いです！" },
          { pron: "A gente ★", sub: "私たち（ブラジル日常）", form: "faz", kana: "ファイス", ex: "O que a gente faz hoje?", exJa: "今日は何をしようか？", highlight: true },
          { pron: "Nós", sub: "私たち", form: "fazemos", kana: "ファゼーモス", ex: "Fazemos novos amigos facilmente.", exJa: "すぐに新しい友達ができます。" },
          { pron: "Vocês / Eles / Elas", sub: "あなたたち / 彼ら", form: "fazem", kana: "ファーゼイン", ex: "Eles fazem um ótimo pão de queijo.", exJa: "彼らは絶品のポン・ジ・ケイジョを作ります。" }
        ],
        past: [
          { pron: "Eu", sub: "私", form: "fiz", kana: "フィス", ex: "Eu fiz um passeio de barco.", exJa: "ボートツアーに参加しました。" },
          { pron: "Você / Ele / Ela", sub: "あなた / 彼 / 彼女", form: "fez", kana: "フェイス", ex: "Ele fez um gol incrível!", exJa: "彼がすごいゴールを決めた！" },
          { pron: "A gente ★", sub: "私たち（ブラジル日常）", form: "fez", kana: "フェイス", ex: "A gente fez muitas fotos.", exJa: "たくさん写真を撮りました。", highlight: true },
          { pron: "Nós", sub: "私たち", form: "fizemos", kana: "フィゼーモス", ex: "Fizemos a reserva online.", exJa: "オンラインで予約しました。" },
          { pron: "Vocês / Eles / Elas", sub: "あなたたち / 彼ら", form: "fizeram", kana: "フィゼーラォン", ex: "Eles fizeram uma festa.", exJa: "彼らはパーティーを開きました。" }
        ],
        future: [
          { pron: "Eu", sub: "私", form: "vou fazer", kana: "ヴォウ・ファゼー", ex: "Vou fazer caipirinha em casa.", exJa: "家でカイピリーニャを作るよ。" },
          { pron: "Você / Ele / Ela", sub: "あなた / 彼 / 彼女", form: "vai fazer", kana: "ヴァイ・ファゼー", ex: "O que você vai fazer amanhã?", exJa: "明日は何をしますか？" },
          { pron: "A gente ★", sub: "私たち（ブラジル日常）", form: "vai fazer", kana: "ヴァイ・ファゼー", ex: "A gente vai fazer um churrasco!", exJa: "シュハスコパーティーをしよう！", highlight: true },
          { pron: "Nós", sub: "私たち", form: "vamos fazer", kana: "ヴァーモス・ファゼー", ex: "Vamos fazer um passeio.", exJa: "散歩に行きましょう。" },
          { pron: "Vocês / Eles / Elas", sub: "あなたたち / 彼ら", form: "vão fazer", kana: "ヴァォン・ファゼー", ex: "Eles vão fazer o exame.", exJa: "彼らは試験を受けます。" }
        ],
        progressive: [
          { pron: "Eu", sub: "私", form: "estou fazendo", kana: "イストウ・ファゼンドゥ", ex: "Estou fazendo um curso de português.", exJa: "ポルトガル語のコースを受けています。" },
          { pron: "Você / Ele / Ela", sub: "あなた / 彼 / 彼女", form: "está fazendo", kana: "イスタ・ファゼンドゥ", ex: "O que você está fazendo?", exJa: "今何をしているの？" },
          { pron: "A gente ★", sub: "私たち（ブラジル日常）", form: "está fazendo", kana: "イスタ・ファゼンドゥ", ex: "A gente está fazendo o roteiro.", exJa: "旅のルートを計画中です。", highlight: true },
          { pron: "Nós", sub: "私たち", form: "estamos fazendo", kana: "イスターモス・ファゼンドゥ", ex: "Estamos fazendo o jantar.", exJa: "夕食を作っています。" },
          { pron: "Vocês / Eles / Elas", sub: "あなたたち / 彼ら", form: "estão fazendo", kana: "イスタォン・ファゼンドゥ", ex: "Eles estão fazendo capoeira.", exJa: "彼らはカポエイラをしています。" }
        ]
      }
    }
  ],

  flashcards: [
    // basic
    { deck: "basic", tag: "基本", pt: "Obrigado / Obrigada", kana: "オブリガードゥ / オブリガーダ", ja: "ありがとう（男性 / 女性）", ex: "Muito obrigado pela ajuda!（手伝ってくれて本当にありがとう！）" },
    { deck: "basic", tag: "基本", pt: "Por favor", kana: "ポゥ・ファヴォー", ja: "お願いします", ex: "Um copo de água, por favor.（お水を1杯お願いします。）" },
    { deck: "basic", tag: "基本", pt: "Tudo bem", kana: "トゥードゥ・ベイン", ja: "元気・大丈夫・問題ない", ex: "Oi, tudo bem? — Tudo bem!（やあ、元気？ — 元気だよ！）" },
    { deck: "basic", tag: "基本", pt: "Sim / Não", kana: "シン / ナォン", ja: "はい / いいえ", ex: "Sim, eu falo um pouco.（はい、少し話せます。）" },
    { deck: "basic", tag: "基本", pt: "Amigo / Amiga", kana: "アミーグゥ / アミーガ", ja: "友達（男性 / 女性）", ex: "Ele é meu melhor amigo.（彼は私の親友です。）" },
    { deck: "basic", tag: "基本", pt: "Hoje / Amanhã / Ontem", kana: "オージ / アマニャン / オンテイン", ja: "今日 / 明日 / 昨日", ex: "Amanhã vamos à praia.（明日ビーチへ行きます。）" },
    { deck: "basic", tag: "基本", pt: "A gente", kana: "ア・ジェンチ", ja: "私たち（ブラジル日常表現）", ex: "A gente se vê logo!（またすぐ会おうね！）" },
    { deck: "basic", tag: "基本", pt: "Legal", kana: "レガウ", ja: "いいね・カッコいい・最高", ex: "Que ideia legal!（すごくいいアイデアだね！）" },
    // food
    { deck: "food", tag: "食・カフェ", pt: "Café / Cafezinho", kana: "カフェ / カフェジーニョ", ja: "コーヒー", ex: "Aceita um cafezinho?（コーヒー一杯いかが？）" },
    { deck: "food", tag: "食・カフェ", pt: "Pão de queijo", kana: "パォン・ジ・ケイジュ", ja: "チーズパン（モチモチ食感）", ex: "Adoro pão de queijo quentinho!（焼きたてのポン・ジ・ケイジョが大好き！）" },
    { deck: "food", tag: "食・カフェ", pt: "Água", kana: "アーグア", ja: "水", ex: "Água sem gás, por favor.（炭酸なしのお水をお願いします。）" },
    { deck: "food", tag: "食・カフェ", pt: "Churrasco", kana: "シュハスコゥ", ja: "ブラジル式バーベキュー", ex: "Domingo é dia de churrasco!（日曜日はシュハスコの日！）" },
    { deck: "food", tag: "食・カフェ", pt: "Feijoada", kana: "フェイジョアーダ", ja: "黒豆と豚肉の煮込み料理", ex: "A feijoada está deliciosa!（フェイジョアーダが絶品！）" },
    { deck: "food", tag: "食・カフェ", pt: "Suco", kana: "スーコゥ", ja: "フレッシュジュース", ex: "Quero um suco de laranja.（オレンジジュースをください。）" },
    { deck: "food", tag: "食・カフェ", pt: "Açaí", kana: "アサイー", ja: "アマゾン原産のスーパーフルーツ", ex: "Açaí com banana e granola.（バナナとグラノーラ添えアサイー。）" },
    { deck: "food", tag: "食・カフェ", pt: "Conta", kana: "コンタ", ja: "お会計・勘定", ex: "Pode trazer a conta, por favor?（お会計を持ってきてもらえますか？）" },
    // travel
    { deck: "travel", tag: "旅・街歩き", pt: "Praia", kana: "プライア", ja: "ビーチ・海岸", ex: "A praia de Ipanema é linda.（イパネマ海岸は美しい。）" },
    { deck: "travel", tag: "旅・街歩き", pt: "Aeroporto", kana: "アエロポゥトゥ", ja: "空港", ex: "Quanto tempo até o aeroporto?（空港までどのくらいかかりますか？）" },
    { deck: "travel", tag: "旅・街歩き", pt: "Rua", kana: "フア", ja: "通り・道", ex: "Qual é o nome desta rua?（この通りの名前は何ですか？）" },
    { deck: "travel", tag: "旅・街歩き", pt: "Ônibus", kana: "オーニブス", ja: "バス", ex: "Este ônibus vai para o centro?（このバスは中心部へ行きますか？）" },
    { deck: "travel", tag: "旅・街歩き", pt: "Esquerda / Direita", kana: "イスケゥダ / ジレイタ", ja: "左 / 右", ex: "Vire à esquerda na esquina.（角を左に曲がってください。）" },
    { deck: "travel", tag: "旅・街歩き", pt: "Banheiro", kana: "バニェイルゥ", ja: "トイレ・浴室", ex: "Onde fica o banheiro?（トイレはどこですか？）" },
    { deck: "travel", tag: "旅・街歩き", pt: "Dinheiro / Cartão", kana: "ジニェイルゥ / カゥタォン", ja: "現金 / カード", ex: "Aceita cartão de crédito?（クレジットカードは使えますか？）" },
    { deck: "travel", tag: "旅・街歩き", pt: "Perto / Longe", kana: "ペゥトゥ / ロンジ", ja: "近い / 遠い", ex: "O hotel fica perto do metrô.（ホテルは地下鉄の近くです。）" },
    // culture
    { deck: "culture", tag: "文化・感情", pt: "Saudade", kana: "サウダージ", ja: "切ない恋しさ・懐かしさ", ex: "Estou com saudade do Brasil.（ブラジルが恋しいです。）" },
    { deck: "culture", tag: "文化・感情", pt: "Música", kana: "ムージカ", ja: "音楽", ex: "A música brasileira conquista o mundo.（ブラジル音楽は世界を魅了する。）" },
    { deck: "culture", tag: "文化・感情", pt: "Futebol", kana: "フチボウ", ja: "サッカー", ex: "O futebol é uma paixão nacional.（サッカーは国民的情熱です。）" },
    { deck: "culture", tag: "文化・感情", pt: "Festa", kana: "フェスタ", ja: "お祭り・パーティー", ex: "A Festa Junina acontece em junho.（フェスタ・ジュニーナは6月に開かれる。）" },
    { deck: "culture", tag: "文化・感情", pt: "Abraço", kana: "アブラーソゥ", ja: "ハグ・抱擁（手紙の結びにも）", ex: "Um grande abraço!（大きなハグを＝またね！）" },
    { deck: "culture", tag: "文化・感情", pt: "Sol / Chuva", kana: "ソウ / シューヴァ", ja: "太陽 / 雨", ex: "Hoje faz sol no Rio.（今日のリオは晴れです。）" },
    { deck: "culture", tag: "文化・感情", pt: "Floresta", kana: "フロレスタ", ja: "森林・熱帯雨林", ex: "A Floresta Amazônica é vital.（アマゾン熱帯雨林は極めて重要だ。）" },
    { deck: "culture", tag: "文化・感情", pt: "Coragem", kana: "コラージェイン", ja: "勇気", ex: "Muita coragem para começar!（始めるための大きな勇気を！）" }
  ],

  quizzes: {
    language: [
      {
        prompt: "ブラジルポルトガル語で「Bom dia!」の最も自然なブラジル式発音はどれ？",
        audio: "Bom dia!",
        options: ["ボン・ジーア", "ボン・ディア", "ボム・ダイ", "ボン・ディー"],
        answer: 0,
        explain: "ブラジルの多くの地域では d + i が口蓋化して「ジ」になります。また語末の -m は鼻母音になり「ボン・ジーア」と聞こえます。"
      },
      {
        prompt: "女性の話し手が「本当にありがとう！」と言うとき、正しい表現はどれ？",
        audio: "Muito obrigada!",
        options: ["Muito obrigado!", "Muito obrigada!", "Muita obrigado!", "Muito obrigados!"],
        answer: 1,
        explain: "「ありがとう」は相手の性別ではなく「話し手自身の性別」で決まります。女性なら obrigada、男性なら obrigado。副詞の muito は変化しません。"
      },
      {
        prompt: "ブラジル日常会話で「私たち」を表す超定番表現「A gente」を使うとき、動詞 falar（話す）の現在形はどれ？",
        audio: "A gente fala português.",
        options: ["A gente falamos", "A gente falo", "A gente fala", "A gente falam"],
        answer: 2,
        explain: "「A gente（人々＝私たち）」は意味は複数でも、文法的には3人称単数扱い！そのため「A gente fala」と活用します。"
      },
      {
        prompt: "ポルトガル語由来の日本語で「pão（パォン）」が語源となった言葉はどれ？",
        audio: "pão",
        options: ["パンツ", "パン", "パウンド", "パニック"],
        answer: 1,
        explain: "16世紀の南蛮貿易でポルトガル人から「pão」が伝わり、日本語の「パン」になりました。他にも botão（ボタン）、copo（コップ）など多数あります。"
      },
      {
        prompt: "リオデジャネイロの「Rio」や、車の「carro」の R / RR はブラジルでどの音に近く発音される？",
        audio: "Rio de Janeiro, carro",
        options: ["日本語の「ハ行」に近い息の音", "日本語の「サ行」", "英語の「L」の音", "発音せず無音になる"],
        answer: 0,
        explain: "語頭の R や語中の RR は日本語の「ハ・ヒ・フ・ヘ・ホ」に近い喉の摩擦音になります（ヒオ、カッホ）。母音間の単独 r だけはラ行です。"
      },
      {
        prompt: "「私はコーヒーが大好きです」を正しく表す文はどれ？（gostar の使い方に注目！）",
        audio: "Eu gosto muito de café.",
        options: ["Eu gosto muito café.", "Eu gosto muito em café.", "Eu gosto muito de café.", "Eu gosto muito para café."],
        answer: 2,
        explain: "動詞 gostar（好き）は必ず前置詞「de」とセットで「gostar de 〜」と使います！"
      },
      {
        prompt: "ブラジルで友達に「いいね！最高！」とリアクションするときの定番スラングはどれ？",
        audio: "Que legal!",
        options: ["Desculpa!", "Legal!", "Longe!", "Sem gás!"],
        answer: 1,
        explain: "「Legal!（レガウ）」はブラジルで毎日何十回も耳にする「いいね！・クール！」の定番語です。"
      }
    ],
    listening: [
      {
        prompt: "音声を聞いて、正しい日本語訳を選んでください。",
        audio: "Onde fica a estação de metrô?",
        options: ["地下鉄の駅はどこにありますか？", "バスは何時に出発しますか？", "この近くにレストランはありますか？", "空港までいくらですか？"],
        answer: 0,
        explain: "「Onde fica 〜?」＝「〜はどこにありますか？」。estação de metrô は地下鉄の駅です。"
      },
      {
        prompt: "音声を聞いて、注文しているものを選んでください。",
        audio: "Um pão de queijo e um cafezinho, por favor.",
        options: ["シュハスコとビール", "ポン・ジ・ケイジョとコーヒー", "アサイーとオレンジジュース", "フェイジョアーダと炭酸水"],
        answer: 1,
        explain: "「Um pão de queijo e um cafezinho, por favor.（ポン・ジ・ケイジョ1つとコーヒーを1杯お願いします）」でした！"
      },
      {
        prompt: "音声を聞いて、どんな場面の表現か選んでください。",
        audio: "Pode falar mais devagar, por favor?",
        options: ["お会計をお願いしている", "もう少しゆっくり話してほしいと頼んでいる", "値段を交渉している", "写真を撮ってほしいと頼んでいる"],
        answer: 1,
        explain: "「devagar（ジヴァガー）」は「ゆっくり」。語学学習中や旅行中にとても役立つ表現です。"
      },
      {
        prompt: "音声を聞いて、時間帯として正しいものを選んでください。",
        audio: "Boa noite! Tudo bem?",
        options: ["早朝（おはよう）", "正午〜夕方（こんにちは）", "夜（こんばんは）", "食事中（いただきます）"],
        answer: 2,
        explain: "「Boa noite（ボア・ノイチ）」は日没後の挨拶「こんばんは／おやすみ」です。"
      },
      {
        prompt: "音声を聞いて、正しい意味を選んでください。",
        audio: "Quanto custa isso?",
        options: ["これは何ですか？", "これはいくらですか？", "これは美味しいですか？", "カードは使えますか？"],
        answer: 1,
        explain: "「Quanto custa isso?（クワントゥ・クスタ・イーソゥ？）」は買い物で必須の「これはいくらですか？」です。"
      },
      {
        prompt: "音声を聞いて、言われている料理・飲み物を選んでください。",
        audio: "Água sem gás, por favor.",
        options: ["炭酸入りの水", "炭酸なしの水", "砂糖なしのコーヒー", "ライム入りのカイピリーニャ"],
        answer: 1,
        explain: "「sem」は「〜なし」、「com」は「〜入り」。「sem gás」で炭酸なしの水になります。"
      },
      {
        prompt: "音声を聞いて、感情・ニュアンスに最も近いものを選んでください。",
        audio: "Está uma delícia!",
        options: ["とても暑いです！", "とても美味しいです！", "とても遠いです！", "とても遅いです！"],
        answer: 1,
        explain: "「Está uma delícia!（イスタ・ウマ・デリーシア！）」は料理を絶賛するときの定番表現です。"
      }
    ],
    culture: [
      {
        prompt: "ブラジルの連邦首都として1960年に遷都され、上空から見ると「飛行機」の形に設計された世界遺産都市はどこ？",
        audio: "Brasília",
        options: ["サンパウロ", "リオデジャネイロ", "ブラジリア", "サルヴァドール"],
        answer: 2,
        explain: "都市計画家ルシオ・コスタと建築家オスカー・ニーマイヤーによって内陸部に建設された計画都市「ブラジリア」です。"
      },
      {
        prompt: "サンパウロにあり、赤い鳥居や日本食店が並ぶ世界最大級の日系人街の名前は？",
        audio: "Liberdade",
        options: ["コパカバーナ", "リベルダーデ（Liberdade）", "ペロウリーニョ", "イパネマ"],
        answer: 1,
        explain: "「リベルダーデ（自由の意）」は1908年の笠戸丸以降に移民した日系人が築いた街で、毎週日曜の東洋市（Feira da Liberdade）も大人気です。"
      },
      {
        prompt: "ブラジルで絶対にしてはいけない「NGジェスチャー」として有名なのはどれ？",
        audio: "Joinha",
        options: ["親指を立てる（グッド／ジョイーニャ）", "親指と人差し指で輪を作る（OKサイン）", "手を振る", "笑顔でうなずく"],
        answer: 1,
        explain: "親指と人差し指で作る「OKサイン」は、ブラジルでは下品な侮辱ジェスチャーと受け取られることがあります！代わりに親指を立てる「ジョイーニャ」を使いましょう。"
      },
      {
        prompt: "ブラジルの伝統料理「フェイジョアーダ（Feijoada）」の主な材料は？",
        audio: "Feijoada",
        options: ["黒豆と豚肉・ソーセージの煮込み", "白身魚とココナッツミルクのシチュー", "チーズとタピオカ粉の焼きパン", "牛肉の串焼きステーキ"],
        answer: 0,
        explain: "フェイジョアーダは黒インゲン豆（feijão preto）と豚肉をじっくり煮込んだ国民食。ご飯、ファロッファ、ケール炒め、オレンジと一緒に味わいます。"
      },
      {
        prompt: "南米で唯一ブラジルだけが公用語としてポルトガル語を話す歴史的きっかけとなった1494年の条約は？",
        audio: "Tratado de Tordesilhas",
        options: ["ウェストファリア条約", "トルデシリャス条約", "サンフランシスコ条約", "ウィーン議定書"],
        answer: 1,
        explain: "1494年のトルデシリャス条約でスペインとポルトガルが新世界の勢力圏を分けた結果、東側のブラジルがポルトガル領となりました。"
      },
      {
        prompt: "ブラジルの大晦日（レヴェイヨン / Réveillon）に、平和と幸運を願って多くの人が身につける服の色は？",
        audio: "Réveillon",
        options: ["真っ赤な服", "真っ白な服", "黒いスーツ", "緑と黄色のユニフォーム"],
        answer: 1,
        explain: "大晦日の夜、ブラジル人は平和を象徴する「白い服」を着て海辺に集まり、年越し花火とともに7回波を飛び越えて願い事をする習慣があります。"
      },
      {
        prompt: "アマゾン川最大の玄関口都市マナウス（Manaus）で見られる有名な自然現象は？",
        audio: "Encontro das Águas",
        options: ["白い砂丘にエメラルドの湖が出現する", "黒と茶色の2つの大河が混ざらず並行して流れる", "高さ80m超の275本の滝が連なる", "冬に氷河が海に崩落する"],
        answer: 1,
        explain: "黒いネグロ川と茶色いソリモンエス川が水温・流速・密度の違いから数kmにわたって混ざらず並ぶ「二河川合流（Encontro das Águas）」が有名です。"
      }
    ]
  }
};
