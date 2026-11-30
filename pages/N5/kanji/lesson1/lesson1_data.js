const kanjiData = [
    {
        kanji: "一",
        hanViet: "NHẤT",
        meaning: "Một",
        onyomi: "**いち**、いつ、いっ",
        kunyomi: "**ひと**",
        strokeCount: 1,
        radical: "Bộ Nhất 一",
        mnemonicImage: "../../../../assets/images/kanji_n5/001.jpg",
        mnemonic: "*Số một được biểu thị bằng một ngón tay*.",
        vocabulary: [
            { word: "一", reading: "いち", meaning: "Một" },
            { word: "一つ", reading: "ひとつ", meaning: "Một cái" },
            { word: "一人", reading: "ひとり", meaning: "Một người" },
            { word: "一月", reading: "いちがつ", meaning: "Tháng một" },
            { word: "一年", reading: "いちねん", meaning: "Một năm" }
        ]
    },
    {
        kanji: "二",
        hanViet: "NHỊ",
        meaning: "Hai",
        onyomi: "**に**",
        kunyomi: "**ふた**",
        strokeCount: 2,
        radical: "Bộ nhị 二",
        mnemonicImage: "../../../../assets/images/kanji_n5/002.jpg",
        mnemonic: "*Số hai được biểu thị bằng hai ngón tay*.",
        vocabulary: [
            { word: "二", reading: "に", meaning: "Hai" },
            { word: "二つ", reading: "ふたつ", meaning: "Hai cái" },
            { word: "二人", reading: "ふたり", meaning: "Hai người" },
            { word: "二月", reading: "にがつ", meaning: "Tháng hai" },
            { word: "二年", reading: "にねん", meaning: "Hai năm" }
        ]
    },
    {
        kanji: "三",
        hanViet: "TAM",
        meaning: "Ba",
        onyomi: "**さん**",
        kunyomi: "**みっ**、み",
        strokeCount: 3,
        radical: "Bộ nhất 一",
        mnemonicImage: "../../../../assets/images/kanji_n5/003.jpg",
        mnemonic: "*Số ba được biểu thị bằng ba ngón tay*",
        vocabulary: [
            { word: "三", reading: "さん", meaning: "Ba" },
            { word: "三つ", reading: "みっつ", meaning: "Ba cái" },
            { word: "三人", reading: "さんにん", meaning: "Ba người" },
            { word: "三月", reading: "さんがつ", meaning: "Tháng ba" },
            { word: "三日", reading: "みっか", meaning: "Ngày mùng ba" }
        ]
    },
    {
        kanji: "四",
        hanViet: "TỨ",
        meaning: "Bốn",
        onyomi: "**し**",
        kunyomi: "**よ、よん、よっ**",
        strokeCount: 5,
        radical: "Bộ vi 囗 ; Bộ nhân đứng 儿",
        mnemonicImage: "../../../../assets/images/kanji_n5/004.jpg",
        mnemonic: "*Hình chữ nhật có 4 góc, viết tượng trưng 2 góc*.",
        vocabulary: [
            { word: "四", reading: "し、よん", meaning: "Bốn" },
            { word: "四つ", reading: "よっつ", meaning: "Bốn cái" },
            { word: "四人", reading: "よにん", meaning: "Bốn người" },
            { word: "四月", reading: "しがつ", meaning: "Tháng tư" },
            { word: "四日", reading: "よっか", meaning: "Ngày mùng bốn, bốn ngày" }
        ]
    },
    {
        kanji: "五",
        hanViet: "NGŨ",
        meaning: "Năm",
        onyomi: "**ご**",
        kunyomi: "**いつ**",
        strokeCount: 4,
        radical: "Bộ nhị 二",
        mnemonicImage: "../../../../assets/images/kanji_n5/005.jpg",
        mnemonic: "*Xếp chữ ngũ 五 bằng 5 que diêm.*",
        vocabulary: [
            { word: "五", reading: "ご", meaning: "Năm" },
            { word: "五つ", reading: "いつつ", meaning: "Năm cái" },
            { word: "五人", reading: "ごにん", meaning: "Năm người" },
            { word: "五月", reading: "ごがつ", meaning: "Tháng năm" },
            { word: "五日", reading: "いつか", meaning: "Ngày mùng năm, năm ngày" }
        ]
    },
    {
        kanji: "六",
        hanViet: "LỤC",
        meaning: "Sáu",
        onyomi: "**ろく**、ろっ",
        kunyomi: "**むっ**、む、むい",
        strokeCount: 4,
        radical: "Bộ bát 八",
        mnemonicImage: "../../../../assets/images/kanji_n5/006.jpg",
        mnemonic: "*Một người đứng chân chữ bát tập thể dục lúc 6 giờ*.",
        vocabulary: [
            { word: "六", reading: "ろく", meaning: "Sáu" },
            { word: "六つ", reading: "むっつ", meaning: "Sáu cái" },
            { word: "六人", reading: "ろくにん", meaning: "Sáu người" },
            { word: "六月", reading: "ろくがつ", meaning: "Tháng sáu" },
            { word: "六日", reading: "むいか", meaning: "Ngày mùng sáu" }
        ]
    },
    {
        kanji: "七",
        hanViet: "THẤT",
        meaning: "Bảy",
        onyomi: "**しち**",
        kunyomi: "**なな**、なの",
        strokeCount: 2,
        radical: "Bộ nhất 一",
        mnemonicImage: "../../../../assets/images/kanji_n5/007.jpg",
        mnemonic: "*Số 7 viết ngược (2 + 5 = 7)*",
        vocabulary: [
            { word: "七", reading: "しち、なな", meaning: "Bảy" },
            { word: "七つ", reading: "ななつ", meaning: "Bảy cái" },
            { word: "七人", reading: "しちにん", meaning: "Bảy người" },
            { word: "七月", reading: "しちがつ", meaning: "Tháng bảy" },
            { word: "七日", reading: "なのか", meaning: "Ngày mùng bảy, bảy ngày" }
        ]
    },
    {
        kanji: "八",
        hanViet: "BÁT",
        meaning: "Tám",
        onyomi: "**はち**、はっ",
        kunyomi: "**やっ**、よう、や",
        strokeCount: 2,
        radical: "Bộ bát 八",
        mnemonicImage: "../../../../assets/images/kanji_n5/008.jpg",
        mnemonic: "*Giống chữ HA trong Katakana*",
        vocabulary: [
            { word: "八", reading: "はち", meaning: "Tám" },
            { word: "八つ", reading: "やっつ", meaning: "Tám cái" },
            { word: "八人", reading: "はちにん", meaning: "Tám người" },
            { word: "八月", reading: "はちがつ", meaning: "Tháng tám" },
            { word: "八日", reading: "ようか", meaning: "Ngày mùng tám, tám ngày" }
        ]
    },
    {
        kanji: "九",
        hanViet: "CỬU",
        meaning: "Chín",
        onyomi: "**きゅう、く**",
        kunyomi: "**ここの**",
        strokeCount: 2,
        radical: "Bộ ất 乙",
        mnemonicImage: "../../../../assets/images/kanji_n5/009.jpg",
        mnemonic: "*Một người chống đẩy (hít đất) 9 cái*",
        vocabulary: [
            { word: "九", reading: "きゅう、く", meaning: "Chín" },
            { word: "九つ", reading: "ここのつ", meaning: "Chín cái" },
            { word: "九人", reading: "きゅうにん", meaning: "Chín người" },
            { word: "九月", reading: "くがつ", meaning: "Tháng chín" },
            { word: "九日", reading: "ここのか", meaning: "Ngày mùng chín, chín ngày" }
        ]
    },
    {
        kanji: "十",
        hanViet: "THẬP",
        meaning: "Mười",
        onyomi: "**じゅう、じゅっ**",
        kunyomi: "**とお**、と",
        strokeCount: 2,
        radical: "Bộ thập 十",
        mnemonicImage: "../../../../assets/images/kanji_n5/010.jpg",
        mnemonic: "*Dấu cộng trong hội chữ thập đỏ*",
        vocabulary: [
            { word: "十", reading: "じゅう", meaning: "Mười" },
            { word: "十人", reading: "じゅうにん", meaning: "Mười người" },
            { word: "十月", reading: "じゅうがつ", meaning: "Tháng mười" },
            { word: "十日", reading: "とおか", meaning: "Ngày mùng mười, mười ngày" },
            { word: "十分", reading: "じゅっぷん、じっぷん", meaning: "Mười phút" }
        ]
    }
];
const kanjiPracticeData = {

    // ==============================================
    // DẠNG 1
    // ==============================================

    reading: {

        title: "Chọn cách đọc đúng",

        questions: [

            {
                question: "❶　いーさんは　なんさいですか。\n　　　..... <u>二十</u>さいです。",
                options: [
                    "にじゅう",
                    "にじゅ",
                    "さんつ",
                    "みち"
                ],
                answer: "にじゅう"
            },

            {
                question: "❷　きょうは　<u>四</u>がつ<u>十一</u>にちです。",
                options: [
                    "よん、じゅういち",
                    "し、じゅういち",
                    "し、じゅうひと",
                    "よん、じゅうひと"
                ],
                answer: "し、じゅういち"
            },

            {
                question: "➌　わたしは　<u>八</u>じから　ごご<u>五</u>じまで　はたらきます。",
                options: [
                    "はち、いつ",
                    "や、 ご",
                    "はち、ご",
                    "や、いつ"
                ],
                answer: "はち、ご"
            },
            {
                question: "➍　まいにち　<u>六</u>じに　おきます。",
                options: [
                    "む",
                    "ろく",
                    "りく",
                    "ろっ"
                ],
                answer: "ろく"
            },
            {
                question: "❺　わたしの　かぞくは　<u>三</u>にんです。",
                options: [
                    "み",
                    "さん",
                    "さ",
                    "みっ"
                ],
                answer: "さん"
            },

        ]

    },


    // ==============================================
    // DẠNG 2
    // ==============================================

    writing: {

        title: "Chọn chữ kanji đúng",

        questions: [

            {
                question: "❻　まいあさ　<u>しちじはん</u>に　ごはんを　たべます。",
                options: [
                    "六じはん",
                    "七じはん",
                    "八じはん",
                    "九じはん"
                ],
                answer: "七じはん"
            },

            {
                question: "❼　りんごを　<u>ふたつ</u>　かいました。",
                options: [
                    "一つ",
                    "三つ",
                    "二つ",
                    "五つ"
                ],
                answer: "二つ"
            },

            {
                question: "❽　まいばん　<u>じゅういちじ</u>に　ねます。",
                options: [
                    "十一じ",
                    "一十じ",
                    "九一じ",
                    "一九じ"
                ],
                answer: "十一じ"
            },
            {
                question: "❼　きょねんの　<u>くがつ</u>に　にほんへ　きました。",
                options: [
                    "七がつ",
                    "八がつ",
                    "九がつ",
                    "十がつ"
                ],
                answer: "九がつ"
            },
            {
                question: "➓　にほんでは　<u>しがつ</u>に　さくらが　とても　きれいです。",
                options: [
                    "三がつ",
                    "五がつ",
                    "四がつ",
                    "六がつ"
                ],
                answer: "四がつ"
            },
        ]

    }

};