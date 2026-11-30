const kanjiData = [
    {
        kanji: "刀",
        hanViet: "ĐAO",
        meaning: "Dao, kiếm",
        onyomi: "**とう**",
        kunyomi: "**かたな**",
        strokeCount: 2,
        radical: "Bộ Đao 刀",
        mnemonicImage: "../../../../assets/images/kanji_n5/031.jpg",
        mnemonic: "*Chữ 刀 mô phỏng hình dạng của một con dao có lưỡi sắc*.",
        vocabulary: [
            { word: "刀", reading: "かたな", meaning: "Dao, kiếm" },
            { word: "日本刀", reading: "にほんとう", meaning: "Kiếm Nhật" },
            { word: "短刀", reading: "たんとう", meaning: "Dao găm, kiếm ngắn" }
        ]
    },
    {
        kanji: "分",
        hanViet: "PHÂN",
        meaning: "Phút, phân chia",
        onyomi: "**ふん**、**ぷん**、ぶん",
        kunyomi: "**わ**",
        strokeCount: 4,
        radical: "Bộ Đao 刀",
        mnemonicImage: "../../../../assets/images/kanji_n5/032.jpg",
        mnemonic: "*Dùng một con dao 刀 để phân chia khúc gỗ thành 2 phần*.",
        vocabulary: [
            { word: "五分", reading: "ごふん", meaning: "Năm phút" },
            { word: "十分", reading: "じゅっぷん", meaning: "Mười phút" },
            { word: "半分", reading: "はんぶん", meaning: "Một nửa" },
            { word: "分かります", reading: "わかります", meaning: "Hiểu" },
            { word: "自分", reading: "じぶん", meaning: "Bản thân" },
            { word: "気分", reading: "きぶん", meaning: "Tâm trạng, cảm giác" },
            { word: "分けります", reading: "わけります", meaning: "Chia, phân chia" }
        ]
    },
    {
        kanji: "上",
        hanViet: "THƯỢNG",
        meaning: "Trên, lên",
        onyomi: "**じょう**、しょう",
        kunyomi: "**うえ**、**あ**、うわ、かみ、のぼ",
        strokeCount: 3,
        radical: "Bộ Nhất 一",
        mnemonicImage: "../../../../assets/images/kanji_n5/033.jpg",
        mnemonic: "*Đây là ở trên*.",
        vocabulary: [
            { word: "上", reading: "うえ", meaning: "Trên, phía trên" },
            { word: "上げる", reading: "あげる", meaning: "Nâng lên" },
            { word: "上手な", reading: "じょうずな", meaning: "Giỏi, khéo léo" },
            { word: "上着", reading: "うわぎ", meaning: "Áo khoác ngoài" },
            { word: "屋上", reading: "おくじょう", meaning: "Sân thượng" },
            { word: "上る", reading: "のぼる", meaning: "Đi lên, leo lên" }
        ]
    },
    {
        kanji: "下",
        hanViet: "HẠ",
        meaning: "Dưới, xuống",
        onyomi: "**か**、げ",
        kunyomi: "**した**、**さ**、くだ、お、しも、もと",
        strokeCount: 3,
        radical: "Bộ Nhất 一",
        mnemonicImage: "../../../../assets/images/kanji_n5/034.jpg",
        mnemonic: "*Đây là ở dưới*.",
        vocabulary: [
            { word: "下", reading: "した", meaning: "Dưới, phía dưới" },
            { word: "下げる", reading: "さげる", meaning: "Hạ xuống" },
            { word: "下さい", reading: "ください", meaning: "Xin hãy cho tôi" },
            { word: "地下鉄", reading: "ちかてつ", meaning: "Tàu điện ngầm" },
            { word: "下手な", reading: "へたな", meaning: "Kém, không giỏi" },
            { word: "上下", reading: "じょうげ", meaning: "Trên dưới, lên xuống" },
            { word: "下ろす", reading: "おろす", meaning: "Hạ xuống, đặt xuống" },
        ]
    },
    {
        kanji: "中",
        hanViet: "TRUNG",
        meaning: "Giữa, bên trong",
        onyomi: "**ちゅう**、じゅう",
        kunyomi: "**なか**",
        strokeCount: 4,
        radical: "Bộ Cổn 丨",
        mnemonicImage: "../../../../assets/images/kanji_n5/035.jpg",
        mnemonic: "*Dùng đũa cắm vào giữa chiếc bánh*.",
        vocabulary: [
            { word: "中", reading: "なか", meaning: "Bên trong, ở giữa" },
            { word: "中国", reading: "ちゅうごく", meaning: "Trung Quốc" },
            { word: "一年中", reading: "いちねんじゅう", meaning: "Suốt cả năm" },
            { word: "中学校", reading: "ちゅうがっこう", meaning: "Trường trung học cơ sở" },
            { word: "世界中", reading: "せかいじゅう", meaning: "Khắp thế giới" },
            { word: "背中", reading: "せなか", meaning: "Lưng" },
            { word: "中止", reading: "ちゅうし", meaning: "Đình chỉ, hủy bỏ" },
            { word: "中級", reading: "ちゅうきゅう", meaning: "Trung cấp" }
        ]
    },
    {
        kanji: "外",
        hanViet: "NGOẠI",
        meaning: "Ngoài",
        onyomi: "**がい**、げ",
        kunyomi: "**そと**、ほか、はず",
        strokeCount: 5,
        radical: "Bộ Tịch 夕",
        mnemonicImage: "../../../../assets/images/kanji_n5/036.jpg",
        mnemonic: "*Anh **Tato** đang hút thuốc ở **bên ngoài** *.",
        vocabulary: [
            { word: "外", reading: "そと", meaning: "Bên ngoài" },
            { word: "外国", reading: "がいこく", meaning: "Nước ngoài" },
            { word: "外国人", reading: "がいこくじん", meaning: "Người nước ngoài" },
            { word: "外の", reading: "ほかの", meaning: "Khác, cái khác" },
            { word: "海外", reading: "かいがい", meaning: "Hải ngoại, nước ngoài" },
            { word: "意外な", reading: "いがいな", meaning: "Bất ngờ, ngoài dự đoán" },
            { word: "外す", reading: "はずす", meaning: "Tháo ra, gỡ bỏ" },
            { word: "外科", reading: "げか", meaning: "Khoa ngoại" }
        ]
    },
    {
        kanji: "右",
        hanViet: "HỮU",
        meaning: "Phải, bên phải",
        onyomi: "ゆう、う",
        kunyomi: "**みぎ**",
        strokeCount: 5,
        radical: "Bộ Khẩu 口",
        mnemonicImage: "../../../../assets/images/kanji_n5/037.jpg",
        mnemonic: "*Cho bánh vào miệng bằng tay phải*.",
        vocabulary: [
            { word: "右", reading: "みぎ", meaning: "Bên phải" },
            { word: "右手", reading: "みぎて", meaning: "Tay phải" },
            { word: "右足", reading: "みぎあし", meaning: "Chân phải" },
            { word: "右側", reading: "みぎがわ", meaning: "Phía bên phải" },
            { word: "左右", reading: "さゆう", meaning: "Trái phải" },
            { word: "右翼", reading: "うよく", meaning: "Cánh phải, phe cánh hữu" }
        ]
    },
    {
        kanji: "工",
        hanViet: "CÔNG",
        meaning: "Công nghiệp, công trường, thủ công",
        onyomi: "**こう**、く",
        kunyomi: "",
        strokeCount: 3,
        radical: "Bộ Công 工",
        mnemonicImage: "../../../../assets/images/kanji_n5/038.jpg",
        mnemonic: "*Đây là cây thước của thợ thủ công*.",
        vocabulary: [
            { word: "工場", reading: "こうじょう", meaning: "Nhà máy, công xưởng" },
            { word: "工業", reading: "こうぎょう", meaning: "Công nghiệp" },
            { word: "工事", reading: "こうじ", meaning: "Thi công, công trình xây dựng" },
            { word: "大工", reading: "だいく", meaning: "Thợ mộc" },
            { word: "工夫", reading: "くふう", meaning: "Công phu, tỉ mĩ" },
            { word: "工学", reading: "こうがく", meaning: "Kỹ thuật, ngành kỹ thuật" },
            { word: "細工", reading: "さいく", meaning: "Chế tác, gia công thủ công" },
            { word: "人工的", reading: "じんこうてき", meaning: "Nhân tạo" }
        ]
    },
    {
        kanji: "左",
        hanViet: "TẢ",
        meaning: "Trái, bên trái",
        onyomi: "さ",
        kunyomi: "**ひだり**",
        strokeCount: 5,
        radical: "Bộ Công 工",
        mnemonicImage: "../../../../assets/images/kanji_n5/039.jpg",
        mnemonic: "*Anh thợ thủ công cầm thước bằng tay trái*.",
        vocabulary: [
            { word: "左", reading: "ひだり", meaning: "Bên trái" },
            { word: "左手", reading: "ひだりて", meaning: "Tay trái" },
            { word: "左側", reading: "ひだりがわ", meaning: "Phía bên trái" },
            { word: "左右", reading: "さゆう", meaning: "Trái phải" },
            { word: "左利き", reading: "ひだりきき", meaning: "Thuận tay trái" }
        ]
    },
    {
        kanji: "前",
        hanViet: "TIỀN",
        meaning: "Trước, phía trước",
        onyomi: "**ぜん**",
        kunyomi: "**まえ**",
        strokeCount: 9,
        radical: "Bộ Đao 刂",
        mnemonicImage: "../../../../assets/images/kanji_n5/040.jpg",
        mnemonic: "*Trước khi chị nguyệt đến thì cắt đôi cây xúc xích trên thớt bằng đao*.",
        vocabulary: [
            { word: "前", reading: "まえ", meaning: "Trước, phía trước" },
            { word: "午前", reading: "ごぜん", meaning: "Buổi sáng, trước 12 giờ trưa" },
            { word: "午前中", reading: "ごぜんちゅう", meaning: "Trong buổi sáng" },
            { word: "名前", reading: "なまえ", meaning: "Tên" },
            { word: "三年前", reading: "さんねんまえ", meaning: "Ba năm trước" },
            { word: "前半", reading: "ぜんはん", meaning: "Nửa đầu" }
        ]
    }
];
const kanjiPracticeData = {
    reading: {
        title: "Chọn cách đọc đúng",

        questions: [
            {
                question: "❶　毎朝[まいあさ]　七時に　<u>工</u>場[じょう]へ　行[い]きます。",
                options: [
                    "こう", "くう",
                    "ごう", "く"
                ],
                answer: "こう"
            },
            {
                question: "❷　わたしは　日本語が　あまり　<u>上手</u>じゃありません。",
                options: [
                    "うえず", "じょず",
                    "じょうず", "うわず"
                ],
                answer: "じょうず"
            },
            {
                question: "❸　つくえの　<u>下</u>に　かばんが　あります。",
                options: [
                    "うえ", "なか",
                    "そと", "した"
                ],
                answer: "した"
            },
            {
                question: "❹　<u>外こく人</u>の　友達[ともだち]が　います。",
                options: [
                    "がいこくにん", "がいこくじん",
                    "げこくじん", "かいこくじん"
                ],
                answer: "がいこくじん"
            },
            {
                question: "❺　毎日[まいにち]　七時<u>十五分</u>に　家[いえ]を　出[で]ます。",
                options: [
                    "じゅうごぷん", "じゅうごぶん",
                    "じゅうごふん", "じゅごふん"
                ],
                answer: "じゅうごふん"
            }
        ]
    },

    writing: {
        title: "Chọn chữ Kanji đúng",

        questions: [
            {
                question: "❻　わたしは　<u>みぎ</u>手[て]で　ごはんを　食[た]べます。",
                options: [
                    "左", "右",
                    "上", "下"
                ],
                answer: "右"
            },
            {
                question: "❼　かばんの　<u>なか</u>に　本が　三冊[さんさつ]　あります。",
                options: [
                    "外", "口",
                    "目", "中"
                ],
                answer: "中"
            },
            {
                question: "❽　銀行[ぎんこう]は　郵便局[ゆうびんきょく]の　<u>ひだり</u>に　あります。",
                options: [
                    "左", "右",
                    "前", "外"
                ],
                answer: "左"
            },
            {
                question: "❾　毎朝[まいあさ]　<u>ごぜん</u>六時半に　起[お]きます。",
                options: [
                    "午分", "半下",
                    "午前", "午上"
                ],
                answer: "午前"
            },
            {
                question: "❿　日本の　<u>かたな</u>は　有名[ゆうめい]です。",
                options: [
                    "力", "刀",
                    "分", "万"
                ],
                answer: "刀"
            }
        ]
    }
};