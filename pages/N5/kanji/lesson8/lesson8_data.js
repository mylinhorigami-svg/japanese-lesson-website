const kanjiData = [
    {
        kanji: "飲",
        hanViet: "ẨM",
        meaning: "Uống",
        onyomi: "**いん**",
        kunyomi: "**の**",
        strokeCount: 12,
        radical: "Bộ Thực 食",
        mnemonicImage: "../../../../assets/images/kanji_n5/071.jpg",
        mnemonic: "*Một người đang ăn 食, bên cạnh là một người đang há miệng uống nước 欠.*",
        vocabulary: [
            { word: "飲む", reading: "のみます", meaning: "Uống" },
            { word: "飲み物", reading: "のみもの", meaning: "Đồ uống" },
            { word: "飲み屋", reading: "のみや", meaning: "Quán rượu" },
            { word: "飲み薬", reading: "のみぐすり", meaning: "Thuốc uống" },
            { word: "飲食店", reading: "いんしょくてん", meaning: "Quán ăn, nhà hàng" },
            { word: "飲酒運転", reading: "いんしゅうんてん", meaning: "Lái xe sau khi uống rượu" },
            { word: "飲料水", reading: "いんりょうすい", meaning: "Nước uống" }
        ]
    },
    {
        kanji: "会",
        hanViet: "HỘI",
        meaning: "Gặp gỡ, hội họp",
        onyomi: "**かい**、え",
        kunyomi: "**あ**",
        strokeCount: 6,
        radical: "Bộ Nhân 人",
        mnemonicImage: "../../../../assets/images/kanji_n5/072.jpg",
        mnemonic: "*Dưới mái nhà có hai người 二 gặp nhau. Trong đó có 1 người mũi to.*",
        vocabulary: [
            { word: "会う", reading: "あいます", meaning: "Gặp gỡ" },
            { word: "会話", reading: "かいわ", meaning: "Hội thoại" },
            { word: "会社", reading: "かいしゃ", meaning: "Công ty" },
            { word: "会社員", reading: "かいしゃいん", meaning: "Nhân viên công ty" },
            { word: "会議", reading: "かいぎ", meaning: "Cuộc họp" },
            { word: "会場", reading: "かいじょう", meaning: "Địa điểm tổ chức" },
            { word: "国会", reading: "こっかい", meaning: "Quốc hội" },
            { word: "会釈", reading: "えしゃく", meaning: "Cúi đầu chào nhẹ" }
        ]
    },
    {
        kanji: "耳",
        hanViet: "NHĨ",
        meaning: "Tai",
        onyomi: "じ",
        kunyomi: "**みみ**",
        strokeCount: 6,
        radical: "Bộ Nhĩ 耳",
        mnemonicImage: "../../../../assets/images/kanji_n5/073.jpg",
        mnemonic: "*Chữ 耳 được mô phỏng từ hình dáng của một chiếc tai người.*",
        vocabulary: [
            { word: "耳", reading: "みみ", meaning: "Tai" },
            { word: "初耳", reading: "はつみみ", meaning: "Điều lần đầu tiên nghe thấy" },
            { word: "耳かき", reading: "みみかき", meaning: "Dụng cụ lấy ráy tai" },
            { word: "耳鳴り", reading: "みみなり", meaning: "Ù tai" },
            { word: "耳鼻科", reading: "じびか", meaning: "Khoa tai mũi họng" }
        ]
    },
    {
        kanji: "聞",
        hanViet: "VĂN",
        meaning: "Nghe, hỏi",
        onyomi: "**ぶん**、もん",
        kunyomi: "**き**",
        strokeCount: 14,
        radical: "Bộ Nhĩ 耳",
        mnemonicImage: "../../../../assets/images/kanji_n5/074.jpg",
        mnemonic: "*Một người áp tai 耳 vào cánh cổng 門 để nghe những âm thanh từ bên trong. Cổng 門 kết hợp với tai 耳 tạo thành chữ 聞.*",
        vocabulary: [
            { word: "聞く", reading: "きく", meaning: "Nghe, hỏi" },
            { word: "聞こえる", reading: "きこえる", meaning: "Nghe thấy" },
            { word: "新聞", reading: "しんぶん", meaning: "Báo, báo chí" },
            { word: "聞き取る", reading: "ききとる", meaning: "Nghe và hiểu được" },
            { word: "前代未聞", reading: "ぜんだいみもん", meaning: "Chuyện chưa từng nghe thấy trước đây" }
        ]
    },
    {
        kanji: "言",
        hanViet: "NGÔN",
        meaning: "Nói, lời nói",
        onyomi: "ごん、げん",
        kunyomi: "**い**、こと",
        strokeCount: 7,
        radical: "Bộ Ngôn 言",
        mnemonicImage: "../../../../assets/images/kanji_n5/075.jpg",
        mnemonic: "*Phía dưới là cái miệng 口, phía trên là những lời nói phát ra từ miệng. Hình ảnh này giúp ghi nhớ chữ 言 mang ý nghĩa nói.*",
        vocabulary: [
            { word: "言う", reading: "いう", meaning: "Nói" },
            { word: "言葉", reading: "ことば", meaning: "Từ ngữ, ngôn từ" },
            { word: "一言", reading: "ひとこと", meaning: "Một lời" },
            { word: "伝言", reading: "でんごん", meaning: "Lời nhắn" },
            { word: "方言", reading: "ほうげん", meaning: "Phương ngữ" },
            { word: "予言", reading: "よげん", meaning: "Lời tiên đoán" },
            { word: "言語学", reading: "げんごがく", meaning: "Ngôn ngữ học" },
            { word: "言い訳", reading: "いいわけ", meaning: "Lời biện minh, lời bào chữa" }
        ]
    },
    {
        kanji: "話",
        hanViet: "THOẠI",
        meaning: "Nói chuyện, câu chuyện",
        onyomi: "**わ**",
        kunyomi: "**はな**、**はなし**",
        strokeCount: 13,
        radical: "Bộ Ngôn 言",
        mnemonicImage: "../../../../assets/images/kanji_n5/076.jpg",
        mnemonic: "*Miệng người sử dụng hàng nghìn 千 ngôn từ 言 để nói chuyện với nhau.*",
        vocabulary: [
            { word: "話す", reading: "はなす", meaning: "Nói, nói chuyện" },
            { word: "話", reading: "はなし", meaning: "Câu chuyện" },
            { word: "会話", reading: "かいわ", meaning: "Hội thoại" },
            { word: "電話", reading: "でんわ", meaning: "Điện thoại" },
            { word: "世話", reading: "せわ", meaning: "Chăm sóc, giúp đỡ" },
            { word: "話題", reading: "わだい", meaning: "Chủ đề trò chuyện" },
            { word: "話し合う", reading: "はなしあう", meaning: "Thảo luận, trao đổi" },
            { word: "手話", reading: "しゅわ", meaning: "Ngôn ngữ ký hiệu" }
        ]
    },
    {
        kanji: "立",
        hanViet: "LẬP",
        meaning: "Đứng, dựng lên",
        onyomi: "りつ、りっ、りゅう",
        kunyomi: "**た**、だ",
        strokeCount: 5,
        radical: "Bộ Lập 立",
        mnemonicImage: "../../../../assets/images/kanji_n5/077.jpg",
        mnemonic: "*Hình ảnh một người dang hai tay, đứng vững bằng hai chân trên mặt đất. *",
        vocabulary: [
            { word: "立つ", reading: "たつ", meaning: "Đứng" },
            { word: "役に立つ", reading: "やくにたつ", meaning: "Có ích, hữu ích" },
            { word: "目立つ", reading: "めだつ", meaning: "Nổi bật" },
            { word: "国立大学", reading: "こくりつだいがく", meaning: "Đại học quốc lập" },
            { word: "立派", reading: "りっぱ", meaning: "Tuyệt vời, đáng khâm phục" },
            { word: "建立", reading: "こんりゅう", meaning: "Xây dựng, dựng chùa hoặc đền" }
        ]
    },
    {
        kanji: "待",
        hanViet: "ĐÃI",
        meaning: "Chờ, đợi",
        onyomi: "たい",
        kunyomi: "**ま**",
        strokeCount: 9,
        radical: "Bộ Xích 彳",
        mnemonicImage: "../../../../assets/images/kanji_n5/078.jpg",
        mnemonic: "*Lên chùa đợi em.*",
        vocabulary: [
            { word: "待つ", reading: "まつ", meaning: "Chờ, đợi" },
            { word: "招待する", reading: "しょうたいする", meaning: "Mời" },
            { word: "待合室", reading: "まちあいしつ", meaning: "Phòng chờ" },
            { word: "待ち合わせる", reading: "まちあわせる", meaning: "Hẹn gặp nhau" },
            { word: "期待する", reading: "きたいする", meaning: "Kỳ vọng, mong đợi" },
            { word: "待望", reading: "たいぼう", meaning: "Mong chờ từ lâu" }
        ]
    },
    {
        kanji: "周",
        hanViet: "CHU",
        meaning: "Xung quanh, vòng quanh, chu kỳ",
        onyomi: "**しゅう**",
        kunyomi: "まわ",
        strokeCount: 8,
        radical: "Bộ Khẩu 口",
        mnemonicImage: "../../../../assets/images/kanji_n5/079.jpg",
        mnemonic: "*Bên trong khung rào chắn xung quanh, có đất đai trồng trọt nuôi sống những miệng ăn*",
        vocabulary: [
            { word: "周り", reading: "まわり", meaning: "Xung quanh" },
            { word: "周辺", reading: "しゅうへん", meaning: "Khu vực xung quanh" },
            { word: "周期", reading: "しゅうき", meaning: "Chu kỳ" },
            { word: "世界一周", reading: "せかいいっしゅう", meaning: "Một vòng quanh thế giới" },
        ]
    },
    {
        kanji: "週",
        hanViet: "TUẦN",
        meaning: "Tuần lễ",
        onyomi: "**しゅう**",
        kunyomi: "",
        strokeCount: 11,
        radical: "Bộ Sước 辶",
        mnemonicImage: "../../../../assets/images/kanji_n5/080.jpg",
        mnemonic: "*Đi hết một vòng 周 trên con đường 辶 mất đúng một tuần 週.*",
        vocabulary: [
            { word: "今週", reading: "こんしゅう", meaning: "Tuần này" },
            { word: "来週", reading: "らいしゅう", meaning: "Tuần sau" },
            { word: "先週", reading: "せんしゅう", meaning: "Tuần trước" },
            { word: "毎週", reading: "まいしゅう", meaning: "Mỗi tuần" },
            { word: "一週間", reading: "いっしゅうかん", meaning: "Một tuần" },
            { word: "週末", reading: "しゅうまつ", meaning: "Cuối tuần" },
        ]
    }
];
const kanjiPracticeData = {
    reading: {
        title: "Dạng 1: Chọn cách đọc đúng.",
        shortTitle: "Dạng 1: Chọn cách đọc",
        questions: [
            {
                question: "毎朝[まいあさ]　コーヒーを　<u>飲みます</u>。",
                options: [
                    "のみます",
                    "よみます",
                    "たべます",
                    "みます"
                ],
                answer: "のみます"
            },
            {
                question: "きのう　先生に　<u>会いました</u>。",
                options: [
                    "いいました",
                    "あいました",
                    "ききました",
                    "まちました"
                ],
                answer: "あいました"
            },
            {
                question: "毎日　おんがくを　<u>聞きます</u>。",
                options: [
                    "いきます",
                    "かきます",
                    "ききます",
                    "はなします"
                ],
                answer: "ききます"
            },
            {
                question: "先生と　日本ごで　<u>話します</u>。",
                options: [
                    "はなします",
                    "はなしします",
                    "わします",
                    "いいます"
                ],
                answer: "はなします"
            },
            {
                question: "<u>来週</u>　日本へ　行きます。",
                options: [
                    "らいねん",
                    "せんしゅう",
                    "こんしゅう",
                    "らいしゅう"
                ],
                answer: "らいしゅう"
            }
        ]
    },

    writing: {
        title: "Dạng 2: Chọn chữ Kanji đúng.",
        shortTitle: "Dạng 2: Chọn chữ Kanji",
        questions: [
            {
                question: "<u>みみ</u>が　いたいです。",
                options: [
                    "目",
                    "口",
                    "耳",
                    "手"
                ],
                answer: "耳"
            },
            {
                question: "先生は　「おはよう」と　<u>いいます</u>。",
                options: [
                    "話います",
                    "言います",
                    "会います",
                    "聞います"
                ],
                answer: "言います"
            },
            {
                question: "いすの　となりに　<u>たちます</u>。",
                options: [
                    "待ちます",
                    "立ちます",
                    "行ちます",
                    "来ちます"
                ],
                answer: "立ちます"
            },
            {
                question: "えきの　前で　ともだちを　<u>まちます</u>。",
                options: [
                    "立ちます",
                    "待ちます",
                    "持ちます",
                    "行きます"
                ],
                answer: "待ちます"
            },
            {
                question: "学校[がっこう]の　<u>まわり</u>に　木が　たくさん　あります。",
                options: [
                    "周り",
                    "週り",
                    "国り",
                    "間り"
                ],
                answer: "周り"
            }
        ]
    }
};