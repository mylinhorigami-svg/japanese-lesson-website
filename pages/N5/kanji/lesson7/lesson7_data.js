const kanjiData = [
    {
        kanji: "去",
        hanViet: "KHỨ",
        meaning: "Quá khứ, rời đi",
        onyomi: "**きょ**、こ",
        kunyomi: "さ",
        strokeCount: 5,
        radical: "Bộ Tư 厶",
        mnemonicImage: "../../../../assets/images/kanji_n5/061.jpg",
        mnemonic: "*Ông tư mũi to nằm dưới đất, đã thuộc về quá khứ.*",
        vocabulary: [
            { word: "去年", reading: "きょねん", meaning: "Năm ngoái" },
            { word: "過去", reading: "かこ", meaning: "Quá khứ" },
            { word: "去る", reading: "さる", meaning: "Rời đi" },
            { word: "消去する", reading: "しょうきょする", meaning: "Xóa bỏ" },
            { word: "除去する", reading: "じょきょする", meaning: "Loại bỏ" }
        ]
    },
    {
        kanji: "毎",
        hanViet: "MỖI",
        meaning: "Mỗi, mọi",
        onyomi: "**まい**",
        kunyomi: "",
        strokeCount: 6,
        radical: "Bộ Mẫu 母",
        mnemonicImage: "../../../../assets/images/kanji_n5/062.jpg",
        mnemonic: "*Mỗi người đều có một người mẹ 母.*",
        vocabulary: [
            { word: "毎日", reading: "まいにち", meaning: "Mỗi ngày" },
            { word: "毎月", reading: "まいつき", meaning: "Mỗi tháng" },
            { word: "毎年", reading: "まいとし／まいねん", meaning: "Mỗi năm" },
            { word: "毎週", reading: "まいしゅう", meaning: "Mỗi tuần" },
            { word: "毎晩", reading: "まいばん", meaning: "Mỗi tối" },
            { word: "毎朝", reading: "まいあさ", meaning: "Mỗi sáng" },
            { word: "毎度", reading: "まいど", meaning: "Mỗi lần" }
        ]
    },
    {
        kanji: "王",
        hanViet: "VƯƠNG",
        meaning: "Vua, nhà vua",
        onyomi: "**おう**",
        kunyomi: "",
        strokeCount: 4,
        radical: "Bộ Ngọc 玉",
        mnemonicImage: "../../../../assets/images/kanji_n5/063.jpg",
        mnemonic: "*Hình ảnh một vị vua đang đứng, trên đầu đội vương miện.*",
        vocabulary: [
            { word: "王", reading: "おう", meaning: "Vua" },
            { word: "国王", reading: "こくおう", meaning: "Quốc vương" },
            { word: "王様", reading: "おうさま", meaning: "Nhà vua" },
            { word: "女王", reading: "じょおう", meaning: "Nữ hoàng" },
            { word: "王女", reading: "おうじょ", meaning: "Công chúa" },
            { word: "王子", reading: "おうじ", meaning: "Hoàng tử" },
            { word: "王国", reading: "おうこく", meaning: "Vương quốc" }
        ]
    },
    {
        kanji: "国",
        hanViet: "QUỐC",
        meaning: "Đất nước, quốc gia",
        onyomi: "**こく**、ごく、こっ",
        kunyomi: "**くに**",
        strokeCount: 8,
        radical: "Bộ Vi 囗",
        mnemonicImage: "../../../../assets/images/kanji_n5/064.jpg",
        mnemonic: "*một quốc gia 国 đều có một vị vua 王 nắm giữ viên ngọc quý, cai trị vùng đất được bao quanh bởi biên giới 囗.*",
        vocabulary: [
            { word: "国", reading: "くに", meaning: "Đất nước" },
            { word: "外国", reading: "がいこく", meaning: "Nước ngoài" },
            { word: "中国", reading: "ちゅうごく", meaning: "Trung Quốc" },
            { word: "韓国", reading: "かんこく", meaning: "Hàn Quốc" },
            { word: "国会", reading: "こっかい", meaning: "Quốc hội" },
            { word: "国際", reading: "こくさい", meaning: "Quốc tế" },
            { word: "国籍", reading: "こくせき", meaning: "Quốc tịch" },
            { word: "国内", reading: "こくない", meaning: "Trong nước, nội địa" }
        ]
    },
    {
        kanji: "見",
        hanViet: "KIẾN",
        meaning: "Nhìn, xem, thấy",
        onyomi: "**けん**",
        kunyomi: "**み**",
        strokeCount: 7,
        radical: "Bộ Kiến 見",
        mnemonicImage: "../../../../assets/images/kanji_n5/065.jpg",
        mnemonic: "*Muốn nhìn thấy nhiều thứ, chúng ta cần có đôi mắt 目 và đôi chân 儿 để đi đến nhiều nơi.*",
        vocabulary: [
            { word: "見ます", reading: "みます", meaning: "Nhìn, xem" },
            { word: "見せる", reading: "みせる", meaning: "Cho xem" },
            { word: "見える", reading: "みえる", meaning: "Nhìn thấy" },
            { word: "花見", reading: "はなみ", meaning: "Ngắm hoa" },
            { word: "意見", reading: "いけん", meaning: "Ý kiến" },
            { word: "見物", reading: "けんぶつ", meaning: "Tham quan, ngắm cảnh" },
            { word: "見本", reading: "みほん", meaning: "Mẫu, hàng mẫu" },
            { word: "見学", reading: "けんがく", meaning: "Tham quan học hỏi" }
        ]
    },
    {
        kanji: "行",
        hanViet: "HÀNH",
        meaning: "Đi, tiến hành",
        onyomi: "**こう**、ぎょう、あん",
        kunyomi: "**い**、ゆ、おこな",
        strokeCount: 6,
        radical: "Bộ Hành 行",
        mnemonicImage: "../../../../assets/images/kanji_n5/066.jpg",
        mnemonic: "*Đứng trước 2 ngã đường, biết chọn hướng đi nào*",
        vocabulary: [
            { word: "行きます", reading: "いきます", meaning: "Đi" },
            { word: "行う", reading: "おこなう", meaning: "Tiến hành, thực hiện" },
            { word: "銀行", reading: "ぎんこう", meaning: "Ngân hàng" },
            { word: "旅行", reading: "りょこう", meaning: "Du lịch" },
            { word: "行動", reading: "こうどう", meaning: "Hành động" },
            { word: "行事", reading: "ぎょうじ", meaning: "Sự kiện" },
            { word: "一行目", reading: "いちぎょうめ", meaning: "Dòng thứ nhất" }
        ]
    },
    {
        kanji: "米",
        hanViet: "MỄ",
        meaning: "Gạo, nước Mỹ",
        onyomi: "**べい**、まい",
        kunyomi: "**こめ**",
        strokeCount: 6,
        radical: "Bộ Mễ 米",
        mnemonicImage: "../../../../assets/images/kanji_n5/067.jpg",
        mnemonic: "*Hình ảnh những cây lúa được bó lại với nhau.*",
        vocabulary: [
            { word: "お米", reading: "おこめ", meaning: "Gạo" },
            { word: "米屋", reading: "こめや", meaning: "Cửa hàng bán gạo" },
            { word: "米国", reading: "べいこく", meaning: "Hoa Kỳ" },
            { word: "欧米", reading: "おうべい", meaning: "Âu Mỹ" },
            { word: "南米", reading: "なんべい", meaning: "Nam Mỹ" },
            { word: "北米", reading: "ほくべい", meaning: "Bắc Mỹ" },
            { word: "新米", reading: "しんまい", meaning: "Gạo mới" }
        ]
    },
    {
        kanji: "来",
        hanViet: "LAI",
        meaning: "Đến, tới",
        onyomi: "**らい**",
        kunyomi: "**く**、**き**、**こ**、きた",
        strokeCount: 7,
        radical: "Bộ Mộc 木",
        mnemonicImage: "../../../../assets/images/kanji_n5/068.jpg",
        mnemonic: "*Khi tháng mười 十 đến, lúa 米 đã chín và có thể thu hoạch.*",
        vocabulary: [
            { word: "来ます", reading: "きます", meaning: "Đến" },
            { word: "来ない", reading: "こない", meaning: "Không đến" },
            { word: "来年", reading: "らいねん", meaning: "Năm sau" },
            { word: "来週", reading: "らいしゅう", meaning: "Tuần sau" },
            { word: "将来", reading: "しょうらい", meaning: "Tương lai" },
            { word: "来学期", reading: "らいがっき", meaning: "Học kỳ sau" },
            { word: "来る", reading: "きたる", meaning: "Sắp tới" }
        ]
    },
    {
        kanji: "良",
        hanViet: "LƯƠNG",
        meaning: "Tốt, tốt đẹp",
        onyomi: "**りょう**",
        kunyomi: "**よ**",
        strokeCount: 7,
        radical: "Bộ Cấn 艮",
        mnemonicImage: "../../../../assets/images/kanji_n5/069.jpg",
        mnemonic: "*Hình ảnh một người đang ngồi vui vẻ, xoa bụng sau khi ăn no. Khi bụng đã no, tâm trạng trở nên tốt hơn.*",
        vocabulary: [
            { word: "良い", reading: "よい", meaning: "Tốt" },
            { word: "良心", reading: "りょうしん", meaning: "Lương tâm" },
            { word: "不良", reading: "ふりょう", meaning: "Không tốt, lỗi, hư hỏng" },
        ]
    },
    {
        kanji: "食",
        hanViet: "THỰC",
        meaning: "Ăn, thức ăn",
        onyomi: "**しょく**、じき",
        kunyomi: "**た**、く",
        strokeCount: 9,
        radical: "Bộ Thực 食",
        mnemonicImage: "../../../../assets/images/kanji_n5/070.jpg",
        mnemonic: "*Dưới mái nhà, một người đang vui vẻ vì được ăn no 良. Một trong những điều tốt đẹp khi ở nhà chính là được ăn uống 食.*",
        vocabulary: [
            { word: "食べます", reading: "たべます", meaning: "Ăn" },
            { word: "食べ物", reading: "たべもの", meaning: "Đồ ăn, thức ăn" },
            { word: "食堂", reading: "しょくどう", meaning: "Nhà ăn, căn tin" },
            { word: "食事", reading: "しょくじ", meaning: "Bữa ăn, việc ăn uống" },
            { word: "昼食", reading: "ちゅうしょく", meaning: "Bữa trưa" },
            { word: "朝食", reading: "ちょうしょく", meaning: "Bữa sáng" },
            { word: "食う", reading: "くう", meaning: "Ăn (cách nói suồng sã)" },
            { word: "断食", reading: "だんじき", meaning: "Nhịn ăn" }
        ]
    }
];
const kanjiPracticeData = {
    reading: {
        title: "Dạng 1: Chọn cách đọc của từ Kanji được gạch chân.",
        shortTitle: "Dạng 1: Chọn cách đọc",
        questions: [
            {
                question: "❶　<u>去年</u>　日本へ　行きました。",
                options: [
                    "らいねん",
                    "きょねん",
                    "ことし",
                    "まいねん"
                ],
                answer: "きょねん"
            },
            {
                question: "❷　<u>毎日</u>　日本語を　べんきょうします。",
                options: [
                    "まいげつ",
                    "まいとし",
                    "まいにち",
                    "まいじつ"
                ],
                answer: "まいにち"
            },
            {
                question: "❸　田中さんは　<u>中国</u>へ　行きます。",
                options: [
                    "ちゅうこく",
                    "ちゅうごく",
                    "なかくに",
                    "ちゅうくに"
                ],
                answer: "ちゅうごく"
            },
            {
                question: "➍　テレビを　<u>見ます</u>。",
                options: [
                    "きます",
                    "みます",
                    "よみます",
                    "いきます"
                ],
                answer: "みます"
            },
            {
                question: "➎　七時に　ごはんを　<u>食べます</u>。",
                options: [
                    "たべます",
                    "のべます",
                    "しょくべます",
                    "くべます"
                ],
                answer: "たべます"
            }
        ]
    },

    writing: {
        title: "Dạng 2: Chọn chữ Kanji của từ Hiragana được gạch chân.",
        shortTitle: "Dạng 2: Chọn chữ Kanji",
        questions: [
            {
                question: "❻　<u>らいねん</u>　日本へ　行きます。",
                options: [
                    "去年",
                    "毎年",
                    "来年",
                    "先年"
                ],
                answer: "来年"
            },
            {
                question: "❼　あした　学校へ　<u>いきます</u>。",
                options: [
                    "来ます",
                    "見ます",
                    "行きます",
                    "食きます"
                ],
                answer: "行きます"
            },
            {
                question: "❽　これは　日本の　お<u>こめ</u>です。",
                options: [
                    "木",
                    "米",
                    "来",
                    "本"
                ],
                answer: "米"
            },
            {
                question: "❾　あの　男の人は　この国の　<u>こくおう</u>です。",
                options: [
                    "国玉",
                    "王国",
                    "国王",
                    "中王"
                ],
                answer: "国王"
            },
            {
                question: "➓　きょうは　てんきが　<u>よい</u>です。",
                options: [
                    "食い",
                    "良い",
                    "長い",
                    "大い"
                ],
                answer: "良い"
            }
        ]
    }
};