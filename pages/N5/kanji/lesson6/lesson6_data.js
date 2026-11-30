const kanjiData = [
    {
        kanji: "男",
        hanViet: "NAM",
        meaning: "Đàn ông, nam giới",
        onyomi: "**だん**、なん",
        kunyomi: "**おとこ**",
        strokeCount: 7,
        radical: "Bộ Điền 田",
        mnemonicImage: "../../../../assets/images/kanji_n5/051.jpg",
        mnemonic: "*Người đàn ông vừa có lực 力 vừa có ruộng 田 là người đàn ông tốt*.",
        vocabulary: [
            { word: "男の子", reading: "おとこのこ", meaning: "Con trai, bé trai" },
            { word: "男の人", reading: "おとこのひと", meaning: "Người đàn ông" },
            { word: "男性", reading: "だんせい", meaning: "Nam giới" },
            { word: "男子学生", reading: "だんしがくせい", meaning: "Nam sinh" },
            { word: "長男", reading: "ちょうなん", meaning: "Con trai trưởng" }
        ]
    },
    {
        kanji: "女",
        hanViet: "NỮ",
        meaning: "Phụ nữ, nữ giới",
        onyomi: "**じょ**、にょう、にょ",
        kunyomi: "**おんな**、め",
        strokeCount: 3,
        radical: "Bộ Nữ 女",
        mnemonicImage: "../../../../assets/images/kanji_n5/052.jpg",
        mnemonic: "*Hình ảnh một người phụ nữ đang tạo dáng*.",
        vocabulary: [
            { word: "女の子", reading: "おんなのこ", meaning: "Con gái, bé gái" },
            { word: "女の人", reading: "おんなのひと", meaning: "Người phụ nữ" },
            { word: "女性", reading: "じょせい", meaning: "Nữ giới" },
            { word: "長女", reading: "ちょうじょ", meaning: "Con gái trưởng" },
            { word: "少女", reading: "しょうじょ", meaning: "Thiếu nữ" },
            { word: "彼女", reading: "かのじょ", meaning: "Cô ấy, bạn gái" },
            { word: "女神", reading: "めがみ", meaning: "Nữ thần" }
        ]
    },
    {
        kanji: "子",
        hanViet: "TỬ",
        meaning: "Con, trẻ em",
        onyomi: "**し**、す",
        kunyomi: "**こ**",
        strokeCount: 3,
        radical: "Bộ Tử 子",
        mnemonicImage: "../../../../assets/images/kanji_n5/053.jpg",
        mnemonic: "*Hình ảnh 1 đứa trẻ*.",
        vocabulary: [
            { word: "女の子", reading: "おんなのこ", meaning: "Bé gái" },
            { word: "男の子", reading: "おとこのこ", meaning: "Bé trai" },
            { word: "子供", reading: "こども", meaning: "Con, Trẻ em" },
            { word: "電子", reading: "でんし", meaning: "Điện tử" },
            { word: "女子学生", reading: "じょしがくせい", meaning: "Nữ sinh" },
            { word: "男子学生", reading: "だんしがくせい", meaning: "Nam sinh" },
            { word: "様子", reading: "ようす", meaning: "Tình trạng, dáng vẻ" }
        ]
    },
    {
        kanji: "学",
        hanViet: "HỌC",
        meaning: "Học, học tập",
        onyomi: "**がく**、がっ",
        kunyomi: "まな",
        strokeCount: 8,
        radical: "Bộ Tử 子",
        mnemonicImage: "../../../../assets/images/kanji_n5/054.jpg",
        mnemonic: "*Hình ảnh một đứa trẻ 子 đang học tập dưới mái trường.*.",
        vocabulary: [
            { word: "学生", reading: "がくせい", meaning: "Học sinh, sinh viên" },
            { word: "大学", reading: "だいがく", meaning: "Trường đại học" },
            { word: "学校", reading: "がっこう", meaning: "Trường học" },
            { word: "学習", reading: "がくしゅう", meaning: "Học tập" },
            { word: "学者", reading: "がくしゃ", meaning: "Học giả" },
            { word: "文学", reading: "ぶんがく", meaning: "Văn học" },
            { word: "学ぶ", reading: "まなぶ", meaning: "Học, học hỏi" }
        ]
    },
    {
        kanji: "生",
        hanViet: "SINH",
        meaning: "Sinh ra, sống, tươi sống",
        onyomi: "**せい**、じょう、しょう",
        kunyomi: "**う**、**い**、**なま**、き、お、は",
        strokeCount: 5,
        radical: "Bộ Sinh 生",
        mnemonicImage: "../../../../assets/images/kanji_n5/055.jpg",
        mnemonic: "*Một cây non được sinh ra từ mặt đất 土*.",
        vocabulary: [
            { word: "学生", reading: "がくせい", meaning: "Học sinh, sinh viên" },
            { word: "先生", reading: "せんせい", meaning: "Giáo viên, thầy cô" },
            { word: "生まれる", reading: "うまれる", meaning: "Được sinh ra" },
            { word: "生きる", reading: "いきる", meaning: "Sống" },
            { word: "誕生日", reading: "たんじょうび", meaning: "Sinh nhật" },
            { word: "生える", reading: "はえる", meaning: "Mọc, mọc lên" },
            { word: "生", reading: "なま", meaning: "Sống, chưa qua chế biến" },
            { word: "一生", reading: "いっしょう", meaning: "Cả đời, suốt đời" }
        ]
    },
    {
        kanji: "先",
        hanViet: "TIÊN",
        meaning: "Trước, đi trước",
        onyomi: "**せん**",
        kunyomi: "**さき**",
        strokeCount: 6,
        radical: "Bộ Nhân 儿",
        mnemonicImage: "../../../../assets/images/kanji_n5/056.jpg",
        mnemonic: "*Thầy chạy trước, các con ở lại nhé*.",
        vocabulary: [
            { word: "先生", reading: "せんせい", meaning: "Giáo viên, thầy cô" },
            { word: "先月", reading: "せんげつ", meaning: "Tháng trước" },
            { word: "先週", reading: "せんしゅう", meaning: "Tuần trước" },
            { word: "先輩", reading: "せんぱい", meaning: "Tiền bối, đàn anh, đàn chị" },
            { word: "先日", reading: "せんじつ", meaning: "Hôm trước" },
            { word: "先祖", reading: "せんぞ", meaning: "Tổ tiên" },
            { word: "先に", reading: "さきに", meaning: "Trước, trước tiên" }
        ]
    },
    {
        kanji: "何",
        hanViet: "HÀ",
        meaning: "Gì, cái gì, mấy",
        onyomi: "か",
        kunyomi: "**なに**、**なん**",
        strokeCount: 7,
        radical: "Bộ Nhân đứng 亻",
        mnemonicImage: "../../../../assets/images/kanji_n5/057.jpg",
        mnemonic: "*Một người 亻 đang dùng đòn gánh để mang một vật gì đó. Nhìn thấy người ấy, chúng ta tự hỏi: Đó là cái gì?*",
        vocabulary: [
            { word: "何", reading: "なに／なん", meaning: "Cái gì" },
            { word: "何か", reading: "なにか", meaning: "Cái gì đó" },
            { word: "何人", reading: "なんにん", meaning: "Bao nhiêu người" },
            { word: "何時", reading: "なんじ", meaning: "Mấy giờ" },
            { word: "何でも", reading: "なんでも", meaning: "Bất cứ thứ gì" },
            { word: "何度", reading: "なんど", meaning: "Mấy lần, mấy độ" },
        ]
    },
    {
        kanji: "父",
        hanViet: "PHỤ",
        meaning: "Cha, bố",
        onyomi: "ふ",
        kunyomi: "**ちち**",
        strokeCount: 4,
        radical: "Bộ Phụ 父",
        mnemonicImage: "../../../../assets/images/kanji_n5/058.jpg",
        mnemonic: "*Bố tôi là người đan ông có râu*.",
        vocabulary: [
            { word: "父", reading: "ちち", meaning: "Bố của mình" },
            { word: "お父さん", reading: "おとうさん", meaning: "Bố, cha" },
            { word: "父の日", reading: "ちちのひ", meaning: "Ngày của Cha" },
            { word: "祖父", reading: "そふ", meaning: "Ông" },
            { word: "父母", reading: "ふぼ", meaning: "Cha mẹ" },
            { word: "祖父母", reading: "そふぼ", meaning: "Ông bà" },
        ]
    },
    {
        kanji: "母",
        hanViet: "MẪU",
        meaning: "Mẹ",
        onyomi: "ぼ",
        kunyomi: "**はは**",
        strokeCount: 5,
        radical: "Bộ Mẫu 母",
        mnemonicImage: "../../../../assets/images/kanji_n5/059.jpg",
        mnemonic: "*Hình ảnh một người mẹ đang ngồi ôm con nhỏ trong lòng, tượng trưng cho tình yêu thương và sự chăm sóc của người mẹ*.",
        vocabulary: [
            { word: "母", reading: "はは", meaning: "Mẹ của mình" },
            { word: "お母さん", reading: "おかあさん", meaning: "Mẹ" },
            { word: "母の日", reading: "ははのひ", meaning: "Ngày của Mẹ" },
            { word: "祖母", reading: "そぼ", meaning: "Bà" },
            { word: "父母", reading: "ふぼ", meaning: "Cha mẹ" },
            { word: "祖父母", reading: "そふぼ", meaning: "Ông bà" },
            { word: "母語", reading: "ぼご", meaning: "Tiếng mẹ đẻ" },
        ]
    },
    {
        kanji: "年",
        hanViet: "NIÊN",
        meaning: "Năm, tuổi",
        onyomi: "**ねん**",
        kunyomi: "**とし**",
        strokeCount: 6,
        radical: "Bộ Can 干",
        mnemonicImage: "../../../../assets/images/kanji_n5/060.jpg",
        mnemonic: "*Năm nay lúa mất mùa*.",
        vocabulary: [
            { word: "三年生", reading: "さんねんせい", meaning: "Học sinh, sinh viên năm thứ ba" },
            { word: "一年", reading: "いちねん", meaning: "Một năm" },
            { word: "今年", reading: "ことし", meaning: "Năm nay" },
            { word: "去年", reading: "きょねん", meaning: "Năm ngoái" },
            { word: "毎年", reading: "まいとし／まいねん", meaning: "Hằng năm" },
            { word: "年", reading: "とし", meaning: "Năm, tuổi" },
            { word: "来年", reading: "らいねん", meaning: "Năm sau" },
            { word: "青少年", reading: "せいしょうねん", meaning: "Thanh thiếu niên" },
            { word: "中年", reading: "ちゅうねん", meaning: "Trung niên" }
        ]
    }
];
const kanjiPracticeData = {
    reading: {
        title: "Chọn cách đọc đúng",

        questions: [
            {
                question: "❶　あの　<u>男の人</u>は　田中さんです。",
                options: [
                    "おんなのひと",
                    "おとこのひと",
                    "おとこのこ",
                    "おんなのこ"
                ],
                answer: "おとこのひと"
            },
            {
                question: "❷　あそこに　<u>女の子</u>が　います。",
                options: [
                    "おんなのひと",
                    "おとこのこ",
                    "おんなのこ",
                    "おとこのひと"
                ],
                answer: "おんなのこ"
            },
            {
                question: "❸　山田[やまだ]さんは　大学[だいがく]の　<u>先生</u>です。",
                options: [
                    "せんせい",
                    "せんしょう",
                    "せいせん",
                    "せんじょう"
                ],
                answer: "せんせい"
            },
            {
                question: "❹　毎朝[まいあさ]　<u>何時</u>に　起[お]きますか。",
                options: [
                    "なにじ",
                    "なんぷん",
                    "なんじ",
                    "かじ"
                ],
                answer: "なんじ"
            },
            {
                question: "❺　<u>今年</u>は　日本へ　行[い]きます。",
                options: [
                    "きょねん",
                    "こんねん",
                    "まいとし",
                    "ことし"
                ],
                answer: "ことし"
            }
        ]
    },

    writing: {
        title: "Chọn chữ Kanji đúng",

        questions: [
            {
                question: "❻　わたしは　だいがくの　<u>がくせい</u>です。",
                options: [
                    "大学",
                    "大生",
                    "大学生",
                    "大子"
                ],
                answer: "大学"
            },
            {
                question: "❼　<u>ちち</u>は　日本の　会社[かいしゃ]で　働[はたら]いています。",
                options: [
                    "母",
                    "男",
                    "父",
                    "先"
                ],
                answer: "父"
            },
            {
                question: "❽　<u>はは</u>は　毎日[まいにち]　料理[りょうり]を　作[つく]ります。",
                options: [
                    "女",
                    "母",
                    "父",
                    "子"
                ],
                answer: "母"
            },
            {
                question: "❾　<u>せんげつ</u>　日本へ　行[い]きました。",
                options: [
                    "本日",
                    "前月",
                    "先月",
                    "先年"
                ],
                answer: "先月"
            },
            {
                question: "❿　妹[いもうと]は　大学の　<u>さんねんせい</u>です。",
                options: [
                    "三年先",
                    "三年生",
                    "三月生",
                    "三学生"
                ],
                answer: "三年生"
            }
        ]
    }
};