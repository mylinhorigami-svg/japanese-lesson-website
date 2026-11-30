const kanjiData = [
    {
        kanji: "後",
        hanViet: "HẬU",
        meaning: "Sau, phía sau",
        onyomi: "**ご**、こう",
        kunyomi: "**うし**、**あと**、のち、おく",
        strokeCount: 9,
        radical: "Bộ Xích 彳",
        mnemonicImage: "../../../../assets/images/kanji_n5/041.jpg",
        mnemonic: "*Một người đi lùi lại phía sau con đường*.",
        vocabulary: [
            { word: "後ろ", reading: "うしろ", meaning: "Phía sau" },
            { word: "後で", reading: "あとで", meaning: "Sau đó, lát nữa" },
            { word: "午後", reading: "ごご", meaning: "Buổi chiều, sau 12 giờ trưa" },
            { word: "最後", reading: "さいご", meaning: "Cuối cùng" },
            { word: "後半", reading: "こうはん", meaning: "Nửa sau" },
            { word: "後ほど", reading: "のちほど", meaning: "Lát nữa, sau đó" },
            { word: "後れる", reading: "おくれる", meaning: "Chậm hơn, tụt lại phía sau" }
        ]
    },
    {
        kanji: "午",
        hanViet: "NGỌ",
        meaning: "Buổi trưa",
        onyomi: "**ご**",
        kunyomi: "",
        strokeCount: 4,
        radical: "Bộ Thập 十",
        mnemonicImage: "../../../../assets/images/kanji_n5/042.jpg",
        mnemonic: "*Chữ 午 có thể liên tưởng đến sự kết hợp của số mười 十 và số hai 二. Mười hai giờ là thời điểm giữa trưa*.",
        vocabulary: [
            { word: "午前", reading: "ごぜん", meaning: "Buổi sáng, trước 12 giờ trưa" },
            { word: "午後", reading: "ごご", meaning: "Buổi chiều, sau 12 giờ trưa" },
            { word: "午前中", reading: "ごぜんちゅう", meaning: "Trong buổi sáng" },
            { word: "正午", reading: "しょうご", meaning: "Đúng 12 giờ trưa" }
        ]
    },
    {
        kanji: "門",
        hanViet: "MÔN",
        meaning: "Cổng, cửa",
        onyomi: "**もん**",
        kunyomi: "かど",
        strokeCount: 8,
        radical: "Bộ Môn 門",
        mnemonicImage: "../../../../assets/images/kanji_n5/043.jpg",
        mnemonic: "*Chữ 門 mô phỏng hình dạng của một chiếc cổng có hai cánh cửa*.",
        vocabulary: [
            { word: "門", reading: "もん", meaning: "Cổng" },
            { word: "専門", reading: "せんもん", meaning: "Chuyên môn, chuyên ngành" },
            { word: "正門", reading: "せいもん", meaning: "Cổng chính" },
            { word: "部門", reading: "ぶもん", meaning: "Bộ phận, ban ngành" },
            { word: "入門", reading: "にゅうもん", meaning: "Nhập môn" },
            { word: "門松", reading: "かどまつ", meaning: "Cây thông trang trí trước cổng vào dịp năm mới" },
            { word: "名門", reading: "めいもん", meaning: "Danh môn, gia đình danh giá" }
        ]
    },
    {
        kanji: "間",
        hanViet: "GIAN",
        meaning: "Khoảng giữa, khoảng thời gian",
        onyomi: "**かん**、げん、けん",
        kunyomi: "**あいだ**、**ま**",
        strokeCount: 12,
        radical: "Bộ Môn 門",
        mnemonicImage: "../../../../assets/images/kanji_n5/044.jpg",
        mnemonic: "*Nhìn thấy mặt trời 日 qua khoảng trống giữa hai cánh cổng 門*.",
        vocabulary: [
            { word: "間", reading: "あいだ", meaning: "Khoảng giữa" },
            { word: "時間", reading: "じかん", meaning: "Thời gian" },
            { word: "二時間", reading: "にじかん", meaning: "Hai tiếng" },
            { word: "一週間", reading: "いっしゅうかん", meaning: "Một tuần" },
            { word: "間に合う", reading: "まにあう", meaning: "Kịp giờ, kịp lúc" },
            { word: "間違い", reading: "まちがい", meaning: "Sai sót, nhầm lẫn" },
            { word: "人間", reading: "にんげん", meaning: "Con người" },
            { word: "世間", reading: "せけん", meaning: "Thế gian, xã hội" }
        ]
    },
    {
        kanji: "東",
        hanViet: "ĐÔNG",
        meaning: "Phía đông",
        onyomi: "**とう**",
        kunyomi: "**ひがし**",
        strokeCount: 8,
        radical: "Bộ Mộc 木",
        mnemonicImage: "../../../../assets/images/kanji_n5/045.jpg",
        mnemonic: "*Mặt trời 日 mọc sau 1 cái cây ở hướng đông*.",
        vocabulary: [
            { word: "東", reading: "ひがし", meaning: "Phía đông" },
            { word: "東口", reading: "ひがしぐち", meaning: "Cửa đông" },
            { word: "中東", reading: "ちゅうとう", meaning: "Trung Đông" },
            { word: "東京", reading: "とうきょう", meaning: "Tokyo" },
            { word: "東洋", reading: "とうよう", meaning: "Phương Đông" },
        ]
    },
    {
        kanji: "西",
        hanViet: "TÂY",
        meaning: "Phía tây",
        onyomi: "**せい**、**さい**、ざい",
        kunyomi: "**にし**",
        strokeCount: 6,
        radical: "Bộ Tây 西",
        mnemonicImage: "../../../../assets/images/kanji_n5/046.jpg",
        mnemonic: "*Hướng tây là một 一 trong bốn 四 hướng.*",
        vocabulary: [
            { word: "西", reading: "にし", meaning: "Phía tây" },
            { word: "西口", reading: "にしぐち", meaning: "Lối ra phía tây" },
            { word: "北西", reading: "ほくせい", meaning: "Tây bắc" },
            { word: "南西", reading: "なんせい", meaning: "Tây nam" },
            { word: "西洋", reading: "せいよう", meaning: "Phương Tây" },
            { word: "東西", reading: "とうざい", meaning: "Đông và tây" },
            { word: "大西洋", reading: "たいせいよう", meaning: "Đại Tây Dương" }
        ]
    },
    {
        kanji: "南",
        hanViet: "NAM",
        meaning: "Phía nam",
        onyomi: "**なん**、な",
        kunyomi: "**みなみ**",
        strokeCount: 9,
        radical: "Bộ Thập 十",
        mnemonicImage: "../../../../assets/images/kanji_n5/047.jpg",
        mnemonic: "*Hướng nam là hướng có ánh nắng tốt nên có nhiều cây phát triển.*.",
        vocabulary: [
            { word: "南", reading: "みなみ", meaning: "Phía nam" },
            { word: "南口", reading: "みなみぐち", meaning: "Lối ra phía nam" },
            { word: "東南アジア", reading: "とうなんアジア", meaning: "Đông Nam Á" },
            { word: "南東", reading: "なんとう", meaning: "Đông nam" },
            { word: "南北", reading: "なんぼく", meaning: "Nam và bắc" },
            { word: "南米", reading: "なんべい", meaning: "Nam Mỹ" },
            { word: "南極", reading: "なんきょく", meaning: "Nam Cực" }
        ]
    },
    {
        kanji: "北",
        hanViet: "BẮC",
        meaning: "Phía bắc",
        onyomi: "**ほく**、ほっ、ぼく",
        kunyomi: "**きた**",
        strokeCount: 5,
        radical: "Bộ Chủy 匕",
        mnemonicImage: "../../../../assets/images/kanji_n5/048.jpg",
        mnemonic: "*Vì phía bắc rất lạnh nên hai người ngồi tựa lưng vào nhau để giữ ấm*.",
        vocabulary: [
            { word: "北", reading: "きた", meaning: "Phía bắc" },
            { word: "北口", reading: "きたぐち", meaning: "Lối ra phía bắc" },
            { word: "北東", reading: "ほくとう", meaning: "Đông bắc" },
            { word: "北海道", reading: "ほっかいどう", meaning: "Hokkaido" },
            { word: "南北", reading: "なんぼく", meaning: "Nam và bắc" },
            { word: "北極", reading: "ほっきょく", meaning: "Bắc Cực" }
        ]
    },
    {
        kanji: "田",
        hanViet: "ĐIỀN",
        meaning: "Ruộng, vườn",
        onyomi: "でん",
        kunyomi: "**た**、だ",
        strokeCount: 5,
        radical: "Bộ Điền 田",
        mnemonicImage: "../../../../assets/images/kanji_n5/049.jpg",
        mnemonic: "*Chữ 田 mô phỏng hình ảnh một cánh đồng lúa nhìn từ trên cao, được chia thành bốn ô ruộng nhỏ*.",
        vocabulary: [
            { word: "田中さん", reading: "たなかさん", meaning: "Anh/chị Tanaka" },
            { word: "山田さん", reading: "やまださん", meaning: "Anh/chị Yamada" },
            { word: "田舎", reading: "いなか", meaning: "Nông thôn, miền quê" },
            { word: "田んぼ", reading: "たんぼ", meaning: "Ruộng lúa" },
            { word: "田植え", reading: "たうえ", meaning: "Việc cấy lúa" },
            { word: "水田", reading: "すいでん", meaning: "Ruộng lúa nước" },
            { word: "田園", reading: "でんえん", meaning: "Đồng quê, vùng nông thôn" }
        ]
    },
    {
        kanji: "力",
        hanViet: "LỰC",
        meaning: "Sức mạnh, sức lực",
        onyomi: "**りょく**、りき",
        kunyomi: "**ちから**",
        strokeCount: 2,
        radical: "Bộ Lực 力",
        mnemonicImage: "../../../../assets/images/kanji_n5/050.jpg",
        mnemonic: "*Hình ảnh một người đàn ông có cơ bắp cuồn cuộn đang gồng cánh tay để thể hiện sức lực.*.",
        vocabulary: [
            { word: "力", reading: "ちから", meaning: "Sức mạnh, sức lực" },
            { word: "学力", reading: "がくりょく", meaning: "Năng lực học tập" },
            { word: "電力", reading: "でんりょく", meaning: "Điện năng, công suất điện" },
            { word: "重力", reading: "じゅうりょく", meaning: "Trọng lực" },
            { word: "協力する", reading: "きょうりょくする", meaning: "Hợp tác" },
            { word: "努力", reading: "どりょく", meaning: "Nỗ lực, cố gắng" },
            { word: "力学", reading: "りきがく", meaning: "Cơ học" },
            { word: "視力", reading: "しりょく", meaning: "Thị lực" }
        ]
    }
];
const kanjiPracticeData = {
    reading: {
        title: "Chọn cách đọc đúng",

        questions: [
            {
                question: "❶　<u>午後</u>　三時半に　友達[ともだち]と　会[あ]います。",
                options: [
                    "ごぜん", "ごご",
                    "こうご", "ごこう"
                ],
                answer: "ごご"
            },
            {
                question: "❷　毎日[まいにち]　<u>二時間</u>　日本語[にほんご]を　勉強[べんきょう]します。",
                options: [
                    "にじかん", "にじけん",
                    "にじま", "にじはん"
                ],
                answer: "にじかん"
            },
            {
                question: "❸　駅[えき]の　<u>東口</u>で　会[あ]いましょう。",
                options: [
                    "にしぐち", "とうぐち",
                    "ひがしぐち", "きたぐち"
                ],
                answer: "ひがしぐち"
            },
            {
                question: "❹　学校[がっこう]の　<u>門</u>の　前に　バスが　あります。",
                options: [
                    "ま", "かん",
                    "げん", "もん"
                ],
                answer: "もん"
            },
            {
                question: "❺　<u>田中</u>さんは　日本人です。",
                options: [
                    "たなか", "だなか",
                    "でんなか", "たちゅう"
                ],
                answer: "たなか"
            }
        ]
    },

    writing: {
        title: "Chọn chữ Kanji đúng",

        questions: [
            {
                question: "❻　太陽[たいよう]は　<u>にし</u>に　沈[しず]みます。",
                options: [
                    "東", "西",
                    "南", "北"
                ],
                answer: "西"
            },
            {
                question: "❼　ベトナムは　<u>とうなん</u>アジアに　あります。",
                options: [
                    "東北", "西南",
                    "東南", "南東"
                ],
                answer: "東南"
            },
            {
                question: "❽　駅[えき]の　<u>きたぐち</u>に　タクシーが　あります。",
                options: [
                    "南口", "東口",
                    "西口", "北口"
                ],
                answer: "北口"
            },
            {
                question: "❾　<u>ごぜん</u>　七時に　起[お]きます。",
                options: [
                    "午前", "午後",
                    "前午", "後午"
                ],
                answer: "午前"
            },
            {
                question: "❿　あの人は　<u>ちから</u>が　あります。",
                options: [
                    "刀", "万",
                    "力", "方"
                ],
                answer: "力"
            }
        ]
    }
};