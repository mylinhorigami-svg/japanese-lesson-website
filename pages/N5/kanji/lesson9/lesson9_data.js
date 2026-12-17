const kanjiData = [
    {
        kanji: "大",
        hanViet: "ĐẠI",
        meaning: "To, lớn",
        onyomi: "**だい**、**たい**",
        kunyomi: "**おお**",
        strokeCount: 3,
        radical: "Bộ Đại 大",
        mnemonicImage: "../../../../assets/images/kanji_n5/081.jpg",
        mnemonic: "*Một người dang rộng hai tay và hai chân, làm cho cơ thể trông thật to lớn.*",
        vocabulary: [
            { word: "大きい", reading: "おおきい", meaning: "To, lớn" },
            { word: "大学", reading: "だいがく", meaning: "Trường đại học" },
            { word: "大学生", reading: "だいがくせい", meaning: "Sinh viên đại học" },
            { word: "大人", reading: "おとな", meaning: "Người lớn" },
            { word: "大好きな", reading: "だいすきな", meaning: "Rất yêu thích" },
            { word: "大使館", reading: "たいしかん", meaning: "Đại sứ quán" },
            { word: "大切な", reading: "たいせつな", meaning: "Quan trọng, quý giá" },
            { word: "大家", reading: "おおや", meaning: "Chủ nhà cho thuê" }
        ]
    },
    {
        kanji: "小",
        hanViet: "TIỂU",
        meaning: "Nhỏ, bé",
        onyomi: "**しょう**",
        kunyomi: "**ちい**、こ、お",
        strokeCount: 3,
        radical: "Bộ Tiểu 小",
        mnemonicImage: "../../../../assets/images/kanji_n5/082.jpg",
        mnemonic: "*Một người co hai tay và hai chân sát vào cơ thể, làm cho mình trông nhỏ bé hơn.*",
        vocabulary: [
            { word: "小さい", reading: "ちいさい", meaning: "Nhỏ, bé" },
            { word: "小学生", reading: "しょうがくせい", meaning: "Học sinh tiểu học" },
            { word: "小学校", reading: "しょうがっこう", meaning: "Trường tiểu học" },
            { word: "小説", reading: "しょうせつ", meaning: "Tiểu thuyết" },
            { word: "小包", reading: "こづつみ", meaning: "Bưu kiện" },
            { word: "小麦", reading: "こむぎ", meaning: "Lúa mì" },
            { word: "小川", reading: "おがわ", meaning: "Dòng suối nhỏ" }
        ]
    },
    {
        kanji: "高",
        hanViet: "CAO",
        meaning: "Cao, đắt",
        onyomi: "**こう**",
        kunyomi: "**たか**、だか",
        strokeCount: 10,
        radical: "Bộ Cao 高",
        mnemonicImage: "../../../../assets/images/kanji_n5/083.jpg",
        mnemonic: "*Trên nóc một tòa nhà có một ngọn tháp cao vút.*",
        vocabulary: [
            { word: "高い", reading: "たかい", meaning: "Cao, đắt tiền" },
            { word: "高校", reading: "こうこう", meaning: "Trường trung học phổ thông" },
            { word: "高校生", reading: "こうこうせい", meaning: "Học sinh trung học phổ thông" },
            { word: "最高", reading: "さいこう", meaning: "Cao nhất, tuyệt vời nhất" },
            { word: "高級", reading: "こうきゅう", meaning: "Cao cấp" },
            { word: "高める", reading: "たかめる", meaning: "Nâng cao" },
            { word: "円高", reading: "えんだか", meaning: "Đồng yên tăng giá" },
            { word: "残高", reading: "ざんだか", meaning: "Số dư tài khoản" }
        ]
    },
    {
        kanji: "安",
        hanViet: "AN",
        meaning: "Rẻ, an toàn, yên tâm",
        onyomi: "**あん**",
        kunyomi: "**やす**",
        strokeCount: 6,
        radical: "Bộ Miên 宀",
        mnemonicImage: "../../../../assets/images/kanji_n5/084.jpg",
        mnemonic: "*Một người phụ nữ 女 ở dưới mái nhà 宀 cảm thấy bình yên và an toàn.*",
        vocabulary: [
            { word: "安い", reading: "やすい", meaning: "Rẻ" },
            { word: "安心する", reading: "あんしんする", meaning: "Yên tâm" },
            { word: "安全", reading: "あんぜん", meaning: "An toàn" },
            { word: "不安な", reading: "ふあんな", meaning: "Bất an, lo lắng" },
            { word: "安定", reading: "あんてい", meaning: "Ổn định" },
            { word: "安易な", reading: "あんいな", meaning: "Dễ dãi, đơn giản hóa" },
            { word: "目安", reading: "めやす", meaning: "Mốc tham khảo, tiêu chuẩn ước lượng" },
            { word: "円安", reading: "えんやす", meaning: "Đồng yên giảm giá" }
        ]
    },
    {
        kanji: "新",
        hanViet: "TÂN",
        meaning: "Mới",
        onyomi: "**しん**",
        kunyomi: "**あたら**、あら、にい",
        strokeCount: 13,
        radical: "Bộ Cân 斤",
        mnemonicImage: "../../../../assets/images/kanji_n5/085.jpg",
        mnemonic: "*Một người đứng 立 lên, dùng chiếc rìu 斤 chặt cây 木 để mở ra một con đường mới.*",
        vocabulary: [
            { word: "新しい", reading: "あたらしい", meaning: "Mới" },
            { word: "新聞", reading: "しんぶん", meaning: "Báo, báo chí" },
            { word: "新幹線", reading: "しんかんせん", meaning: "Tàu cao tốc Shinkansen" },
            { word: "新年", reading: "しんねん", meaning: "Năm mới" },
            { word: "新鮮な", reading: "しんせんな", meaning: "Tươi, tươi mới" },
            { word: "新たな", reading: "あらたな", meaning: "Mới, mới mẻ" },
            { word: "新潟", reading: "にいがた", meaning: "Niigata" }
        ]
    },
    {
        kanji: "古",
        hanViet: "CỔ",
        meaning: "Cũ, cổ xưa",
        onyomi: "**こ**",
        kunyomi: "**ふる**",
        strokeCount: 5,
        radical: "Bộ Khẩu 口",
        mnemonicImage: "../../../../assets/images/kanji_n5/086.jpg",
        mnemonic: "*Một cái miệng 口 kể đi kể lại cùng một câu chuyện đến mười 十 lần. Nghe nhiều lần, câu chuyện trở nên cũ.*",
        vocabulary: [
            { word: "古い", reading: "ふるい", meaning: "Cũ" },
            { word: "中古", reading: "ちゅうこ", meaning: "Đồ đã qua sử dụng" },
            { word: "古本", reading: "ふるほん", meaning: "Sách cũ" },
            { word: "使い古す", reading: "つかいふるす", meaning: "Dùng đến cũ mòn" },
            { word: "考古学", reading: "こうこがく", meaning: "Khảo cổ học" },
            { word: "古代", reading: "こだい", meaning: "Thời cổ đại" },
            { word: "古都", reading: "こと", meaning: "Cố đô" }
        ]
    },
    {
        kanji: "元",
        hanViet: "NGUYÊN",
        meaning: "Nguồn gốc, ban đầu",
        onyomi: "**げん**、がん",
        kunyomi: "もと",
        strokeCount: 4,
        radical: "Bộ Nhân 儿",
        mnemonicImage: "../../../../assets/images/kanji_n5/087.jpg",
        mnemonic: "*Hai người 二 cùng nhau chạy bộ bằng đôi chân 儿, trở nên khỏe mạnh và tràn đầy năng lượng.*",
        vocabulary: [
            { word: "元気な", reading: "げんきな", meaning: "Khỏe mạnh, tràn đầy sức sống" },
            { word: "元日", reading: "がんじつ", meaning: "Ngày đầu năm mới" },
            { word: "足元", reading: "あしもと", meaning: "Dưới chân, chỗ đặt chân" },
            { word: "地元", reading: "じもと", meaning: "Địa phương, quê nhà" },
            { word: "三次元", reading: "さんじげん", meaning: "Ba chiều" },
            { word: "元", reading: "げん", meaning: "Đồng nhân dân tệ" },
            { word: "紀元前", reading: "きげんぜん", meaning: "Trước Công nguyên" }
        ]
    },
    {
        kanji: "気",
        hanViet: "KHÍ",
        meaning: "Không khí, tinh thần, khí chất",
        onyomi: "**き**、け",
        kunyomi: "",
        strokeCount: 6,
        radical: "Bộ Khí 气",
        mnemonicImage: "../../../../assets/images/kanji_n5/088.jpg",
        mnemonic: "*Một người đang ngửa mặt và thở ra thật mạnh. Hơi thở thoát ra khỏi cơ thể tượng trưng cho khí và tinh thần của con người.*",
        vocabulary: [
            { word: "元気な", reading: "げんきな", meaning: "Khỏe mạnh, năng động" },
            { word: "気をつける", reading: "きをつける", meaning: "Chú ý, cẩn thận" },
            { word: "天気", reading: "てんき", meaning: "Thời tiết" },
            { word: "電気", reading: "でんき", meaning: "Điện" },
            { word: "気持ち", reading: "きもち", meaning: "Cảm giác, tâm trạng" },
            { word: "人気", reading: "にんき", meaning: "Sự yêu thích, nổi tiếng" },
            { word: "気に入る", reading: "きにいる", meaning: "Ưa thích, vừa ý" },
            { word: "気配", reading: "けはい", meaning: "Dấu hiệu, sự hiện diện" }
        ]
    },
    {
        kanji: "多",
        hanViet: "ĐA",
        meaning: "Nhiều",
        onyomi: "**た**",
        kunyomi: "**おお**",
        strokeCount: 6,
        radical: "Bộ Tịch 夕",
        mnemonicImage: "../../../../assets/images/kanji_n5/089.jpg",
        mnemonic: "*Có rất nhiều chữ 夕 xuất hiện cùng nhau. Hai chữ 夕 xếp chồng lên nhau tạo thành chữ 多, mang ý nghĩa nhiều.*",
        vocabulary: [
            { word: "多い", reading: "おおい", meaning: "Nhiều" },
            { word: "多分", reading: "たぶん", meaning: "Có lẽ" },
            { word: "多少", reading: "たしょう", meaning: "Ít nhiều, đôi chút" },
            { word: "滅多に", reading: "めったに", meaning: "Hiếm khi" },
            { word: "多数決", reading: "たすうけつ", meaning: "Quyết định theo đa số" },
            { word: "多数", reading: "たすう", meaning: "Đa số, số lượng lớn" },
            { word: "多量", reading: "たりょう", meaning: "Lượng lớn" }
        ]
    },
    {
        kanji: "少",
        hanViet: "THIỂU",
        meaning: "Ít, một chút",
        onyomi: "**しょう**",
        kunyomi: "**すこ**、**すく**",
        strokeCount: 4,
        radical: "Bộ Tiểu 小",
        mnemonicImage: "../../../../assets/images/kanji_n5/090.jpg",
        mnemonic: "*Một vật vốn đã nhỏ 小 lại bị cắt bớt đi bằng một nhát dao ノ, nên chỉ còn lại một chút.*",
        vocabulary: [
            { word: "少し", reading: "すこし", meaning: "Một chút" },
            { word: "少ない", reading: "すくない", meaning: "Ít" },
            { word: "少年", reading: "しょうねん", meaning: "Thiếu niên, bé trai" },
            { word: "少女", reading: "しょうじょ", meaning: "Thiếu nữ, bé gái" },
            { word: "少々", reading: "しょうしょう", meaning: "Một chút, một lát" },
            { word: "減少", reading: "げんしょう", meaning: "Giảm, suy giảm" },
            { word: "少量", reading: "しょうりょう", meaning: "Lượng nhỏ" }
        ]
    }
];
const kanjiPracticeData = {
    reading: {
        title: "Dạng 1: Chọn cách đọc của từ Kanji được gạch chân.",
        shortTitle: "Dạng 1: Chọn cách đọc",
        questions: [
            {
                question: "兄は　<u>大学生</u>です。",
                options: ["たいがくせい", "だいがくせい", "だいがくしょう", "たいがくしょう"],
                answer: "だいがくせい"
            },
            {
                question: "この　かばんは　<u>高い</u>です。",
                options: ["やすい", "ひくい", "たかい", "おおきい"],
                answer: "たかい"
            },
            {
                question: "<u>新しい</u>　くるまを　かいました。",
                options: ["あたらしい", "たのしい", "ただしい", "めずらしい"],
                answer: "あたらしい"
            },
            {
                question: "これは　<u>古い</u>　とけいです。",
                options: ["ほそい", "ふるい", "ひろい", "くろい"],
                answer: "ふるい"
            },
            {
                question: "今日の　<u>天気</u>は　いいです。",
                options: ["でんき", "げんき", "てんき", "てんけ"],
                answer: "てんき"
            }
        ]
    },

    writing: {
        title: "Dạng 2: Chọn chữ Kanji của từ Hiragana được gạch chân.",
        shortTitle: "Dạng 2: Chọn chữ Kanji",
        questions: [
            {
                question: "わたしの　へやは　<u>ちいさい</u>です。",
                options: ["大きい", "少ない", "小さい", "古い"],
                answer: "小さい"
            },
            {
                question: "この　みせの　食べ物は　<u>やすい</u>です。",
                options: ["高い", "安い", "新しい", "多い"],
                answer: "安い"
            },
            {
                question: "お母さんは　<u>げんき</u>ですか。",
                options: ["天気", "電気", "元気", "人気"],
                answer: "元気"
            },
            {
                question: "この　まちは　人が　<u>おおい</u>です。",
                options: ["大い", "多い", "少い", "小い"],
                answer: "多い"
            },
            {
                question: "日本ごが　<u>すこし</u>　わかります。",
                options: ["小し", "多し", "大し", "少し"],
                answer: "少し"
            }
        ]
    }
};