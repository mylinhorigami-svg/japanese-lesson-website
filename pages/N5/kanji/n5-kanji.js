// ==================================================
// 1. CẤU HÌNH CHUNG
// ==================================================

let currentKanjiIndex = 0;

const KANJI_SVG_PATH = "../../../../assets/animCJK/svgsJa/";


// ==================================================
// 2. KHỞI TẠO TRANG
// ==================================================

document.addEventListener("DOMContentLoaded", () => {

    if (typeof kanjiData === "undefined") return;

    renderKanjiList();

    renderLessonNavigation();

});


// ==================================================
// ĐỊNH DẠNG VĂN BẢN VÀ FURIGANA
// ==================================================

function formatText(text = "") {

    return String(text ?? "")

        // BẢO VỆ KÝ TỰ HTML

        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")


        // FURIGANA: 漢字[かんじ]

        .replace(
            /([\p{Script=Han}々]+)\[([^\[\]\r\n]+)\]/gu,
            "<ruby>$1<rt>$2</rt></ruby>"
        )


        // GẠCH CHÂN

        .replace(/&lt;u&gt;/g, "<u>")
        .replace(/&lt;\/u&gt;/g, "</u>")


        // CHỮ IN ĐẬM

        .replace(/\*\*([\s\S]+?)\*\*/g, "<strong>$1</strong>")


        // CHỮ IN NGHIÊNG

        .replace(/\*([^*\r\n]+)\*/g, "<em>$1</em>")


        // XUỐNG DÒNG

        .replace(/\r\n|\r|\n/g, "<br>");

}



// ==================================================
// 4. TỰ ĐỘNG LẤY ĐƯỜNG DẪN SVG
// ==================================================

function getKanjiSVG(kanji) {

    const unicode = kanji.codePointAt(0);

    return `${KANJI_SVG_PATH}${unicode}.svg`;

}


// ==================================================
// 5. HIỂN THỊ DANH SÁCH 10 CHỮ KANJI
// ==================================================

function renderKanjiList() {

    const container = document.getElementById("kanji-list");

    container.innerHTML = kanjiData.map((item, index) => `

        <button type="button"
                class="kanji-item-card"
                onclick="showKanjiDetail(${index})">

            <div class="kanji-character"
                 lang="ja"
                 data-kanji="${item.kanji}">

                ${item.kanji}

            </div>

            <div class="kanji-hanviet">
                ${formatText(item.hanViet)}
            </div>

            

        </button>

    `).join("");

    // Hiển thị SVG tĩnh, không chạy hiệu ứng
    loadStaticKanji();

    document.getElementById("kanji-list-view").hidden = false;
    document.getElementById("kanji-detail-view").hidden = true;

    window.scrollTo(0, 0);

}


// ==================================================
// 6. HIỂN THỊ CHI TIẾT KANJI
// ==================================================

function showKanjiDetail(index) {

    if (index < 0 || index >= kanjiData.length) return;

    currentKanjiIndex = index;

    const item = kanjiData[index];

    const container = document.getElementById("kanji-detail");

    container.innerHTML = `

        <!-- THÔNG TIN CHỮ KANJI -->

        <div class="kanji-detail-main">

            <!-- BÊN TRÁI: HIỆU ỨNG VIẾT KANJI -->

            <div class="kanji-writing-block">

                <div class="kanji-writing-box"
                     id="kanji-writing-box"
                     onclick="playStrokeAnimation()"
                     title="Bấm để xem lại cách viết"
                     role="button"
                     tabindex="0"
                     onkeydown="if(event.key === 'Enter' || event.key === ' ') {
                         event.preventDefault();
                         playStrokeAnimation();
                     }">

                    <img src="${getKanjiSVG(item.kanji)}?t=${Date.now()}"
                         id="kanji-stroke-image"
                         class="kanji-stroke-image"
                         alt="${item.kanji}">

                </div>

                <div class="kanji-stroke-count">
                    Số nét: ${formatText(item.strokeCount)}
                </div>

            </div>


            <!-- BÊN PHẢI: THÔNG TIN KANJI -->

            <div class="kanji-info-block">

                <div class="kanji-info-row">

                    <strong>Hán Việt:</strong>

                    <span class="kanji-hanviet">
                        ${formatText(item.hanViet)}
                    </span>

                </div>

                <div class="kanji-info-row">

                    <strong>Ý nghĩa:</strong>

                    <span>
                        ${formatText(item.meaning)}
                    </span>

                </div>

                <div class="kanji-info-row">

                    <strong>Onyomi (Âm On):</strong>

                    <span class="kanji-onyomi" lang="ja">
                        ${formatText(item.onyomi || "―")}
                    </span>

                </div>

                <div class="kanji-info-row">

                    <strong>Kunyomi (Âm Kun):</strong>

                    <span class="kanji-kunyomi" lang="ja">
                        ${formatText(item.kunyomi || "―")}
                    </span>

                </div>

                ${item.radical ? `

                    <div class="kanji-info-row">

                        <strong>Bộ thủ:</strong>

                        <span lang="ja">
                            ${formatText(item.radical)}
                        </span>

                    </div>

                ` : ""}

            </div>

        </div>


        <!-- GỢI Ý GHI NHỚ -->

        <section class="kanji-mnemonic-block">

            <h2>💡Gợi ý ghi nhớ</h2>

            ${item.mnemonicImage ? `

                <img src="${item.mnemonicImage}"
                     class="kanji-mnemonic-image"
                     alt="Cách ghi nhớ chữ ${item.kanji}">

            ` : ""}

            <div class="kanji-mnemonic-content">

                ${formatText(item.mnemonic)}

            </div>

        </section>


        <!-- TỪ THƯỜNG GẶP -->

        <section class="kanji-vocabulary-block">

            <h2>🔍Từ thường gặp</h2>

            ${renderKanjiVocabulary(item.vocabulary)}

        </section>


        <!-- CHUYỂN ĐỔI GIỮA CÁC CHỮ KANJI -->

        <div class="kanji-navigation">

            <button type="button"
                    class="kanji-prev-btn"
                    onclick="previousKanji()"
                    ${index === 0 ? "disabled" : ""}>

                ←

            </button>

            <span class="kanji-progress">

                ${index + 1} / ${kanjiData.length}

            </span>

            <button type="button"
                    class="kanji-next-btn"
                    onclick="nextKanji()"
                    ${index === kanjiData.length - 1 ? "disabled" : ""}>

                →

            </button>

        </div>


        <!-- QUAY LẠI DANH SÁCH -->

        <div class="kanji-back-list">

            <button type="button"
                    onclick="renderKanjiList()">

                Quay lại

            </button>

        </div>


        <!-- NGUỒN DỮ LIỆU NÉT VIẾT -->

        <div class="kanji-credit">

            <a href="https://github.com/parsimonhi/animCJK"
               target="_blank"
               rel="noopener noreferrer">

            </a>

        </div>

    `;

    document.getElementById("kanji-list-view").hidden = true;
    document.getElementById("kanji-detail-view").hidden = false;

    window.scrollTo(0, 0);

}


// ==================================================
// 7. HIỂN THỊ TỪ VỰNG THƯỜNG GẶP
// ==================================================

function renderKanjiVocabulary(vocabulary = []) {

    return `

        <table class="kanji-vocabulary-table">

            <thead>

                <tr>

                    <th>Từ vựng</th>
                    <th>Cách đọc</th>
                    <th>Nghĩa</th>

                </tr>

            </thead>

            <tbody>

                ${vocabulary.map(word => `

                    <tr>

                        <td class="kanji-vocab-word" lang="ja">

                            ${formatText(word.word)}

                        </td>

                        <td class="kanji-vocab-reading" lang="ja">

                            ${formatText(word.reading)}

                        </td>

                        <td class="kanji-vocab-meaning">

                            ${formatText(word.meaning)}

                        </td>

                    </tr>

                `).join("")}

            </tbody>

        </table>

    `;

}


// ==================================================
// 8. PHÁT LẠI HIỆU ỨNG VIẾT KANJI
// ==================================================

function playStrokeAnimation() {

    const item = kanjiData[currentKanjiIndex];

    const image = document.getElementById("kanji-stroke-image");

    if (!image) return;

    image.src = `${getKanjiSVG(item.kanji)}?t=${Date.now()}`;

}


// ==================================================
// 9. CHỮ KANJI TRƯỚC
// ==================================================

function previousKanji() {

    if (currentKanjiIndex > 0) {

        showKanjiDetail(currentKanjiIndex - 1);

    }

}


// ==================================================
// 10. CHỮ KANJI TIẾP THEO
// ==================================================

function nextKanji() {

    if (currentKanjiIndex < kanjiData.length - 1) {

        showKanjiDetail(currentKanjiIndex + 1);

    }

}


// ==================================================
// 11. HIỂN THỊ KANJI TĨNH TRONG TRANG DANH SÁCH
// ==================================================

async function loadStaticKanji() {

    const elements = document.querySelectorAll(
        "#kanji-list .kanji-character, " +
        "#kanji-flashcard-view .flashcard-character"
    );

    await Promise.all(Array.from(elements, async element => {

        const kanji = element.dataset.kanji;

        try {

            const response = await fetch(getKanjiSVG(kanji));

            if (!response.ok) return;

            const svgText = await response.text();

            const parser = new DOMParser();

            const svgDoc = parser.parseFromString(
                svgText,
                "image/svg+xml"
            );

            const svg = svgDoc.documentElement;


            // Kiểm tra SVG hợp lệ

            if (svg.localName !== "svg") return;


            // Xóa hiệu ứng CSS và các nét chuyển động

            svg.querySelectorAll(
                "style, animate, animateTransform, animateMotion, path[clip-path]"
            ).forEach(node => node.remove());


            // Xóa các thành phần phục vụ hiệu ứng

            svg.querySelectorAll("defs, clipPath")
                .forEach(node => node.remove());


            // Hiển thị toàn bộ nét chữ bằng màu đen

            svg.querySelectorAll("path").forEach(path => {

                path.removeAttribute("style");

                path.setAttribute("fill", "#222222");

                path.setAttribute("stroke", "none");

                path.setAttribute("opacity", "1");

            });


            // Xóa kích thước cố định của SVG

            svg.removeAttribute("id");
            svg.removeAttribute("width");
            svg.removeAttribute("height");


            // Thêm class CSS

            svg.classList.add("kanji-list-image");


            // Đưa SVG tĩnh vào trang danh sách

            element.replaceChildren(svg);

        } catch (error) {

            console.error("Không thể tải SVG:", kanji, error);

        }

    }));

}


// ==================================================
// 12. ĐIỀU HƯỚNG GIỮA CÁC BÀI HỌC KANJI
// ==================================================

function renderLessonNavigation() {

    const totalLessons = 20;

    // Tự động xác định số bài học từ URL

    const match = window.location.pathname.match(
        /\/lesson(\d+)\/lesson\d+\.html$/
    );

    if (!match) return;

    const currentLesson = Number(match[1]);

    if (currentLesson < 1 || currentLesson > totalLessons) return;


    // Lấy tiêu đề bài học

    const title = document.querySelector(".kanji-title");

    if (!title) return;


    // Tạo nút chuyển bài ở hai bên tiêu đề

    title.innerHTML = `

        ${currentLesson > 1 ? `

            <a href="../lesson${currentLesson - 1}/lesson${currentLesson - 1}.html"
               class="kanji-lesson-arrow"
               title="Bài trước"
               aria-label="Chuyển đến bài trước">

                &lt;&lt;

            </a>

        ` : `

            <span class="kanji-lesson-arrow disabled">

                &lt;&lt;

            </span>

        `}


        <!-- TIÊU ĐỀ BÀI HỌC -->

        <span class="kanji-lesson-title">

            KANJI N5 - BÀI ${currentLesson}

        </span>


        <!-- NÚT BÀI TIẾP THEO -->

        ${currentLesson < totalLessons ? `

            <a href="../lesson${currentLesson + 1}/lesson${currentLesson + 1}.html"
               class="kanji-lesson-arrow"
               title="Bài tiếp theo"
               aria-label="Chuyển đến bài tiếp theo">

                &gt;&gt;

            </a>

        ` : `

            <span class="kanji-lesson-arrow disabled">

                &gt;&gt;

            </span>

        `}

    `;

}
// ==================================================
// 12. XÁO TRỘN DỮ LIỆU
// ==================================================

function shuffleKanjiData(data) {

    const shuffled = [...data];

    for (let i = shuffled.length - 1; i > 0; i--) {

        const j = Math.floor(Math.random() * (i + 1));

        [shuffled[i], shuffled[j]] =
            [shuffled[j], shuffled[i]];

    }

    return shuffled;

}


// ==================================================
// 13. CHUYỂN ĐỔI GIAO DIỆN
// ==================================================

function showKanjiStudyView(viewId) {

    const views = [
        "kanji-list-view",
        "kanji-detail-view",
        "kanji-flashcard-view",
        "kanji-practice-view"
    ];

    views.forEach(id => {

        const element = document.getElementById(id);

        if (element) {

            element.hidden = id !== viewId;

        }

    });

    window.scrollTo(0, 0);

}


// QUAY LẠI DANH SÁCH KANJI

function backToKanjiList() {

    showKanjiStudyView("kanji-list-view");

    renderKanjiList();

}


// ==================================================
// 14. FLASHCARD - KHAI BÁO BIẾN
// ==================================================

let flashcardData = [];
let flashcardIndex = 0;
let flashcardFlipped = false;


// ==================================================
// 15. BẮT ĐẦU FLASHCARD
// ==================================================

function startKanjiFlashcard() {

    if (
        typeof kanjiData === "undefined" ||
        !kanjiData.length
    ) {
        return;
    }

    let shuffled = shuffleKanjiData(kanjiData);


    // So sánh thứ tự hai danh sách

    const sameOrder = (a, b) =>

        a.length === b.length &&
        a.every((item, index) => item === b[index]);


    // Xáo trộn lại nếu trùng với thứ tự gốc
    // hoặc thứ tự của lần học trước

    for (let attempt = 0; attempt < 50; attempt++) {

        if (
            !sameOrder(shuffled, kanjiData) &&
            !sameOrder(shuffled, flashcardData)
        ) {
            break;
        }

        shuffled = shuffleKanjiData(kanjiData);

    }


    // Đảm bảo không trùng thứ tự gốc

    if (
        shuffled.length > 1 &&
        sameOrder(shuffled, kanjiData)
    ) {

        shuffled.push(shuffled.shift());

    }


    // Đảm bảo không trùng lượt học trước

    if (
        shuffled.length > 2 &&
        sameOrder(shuffled, flashcardData)
    ) {

        shuffled.push(shuffled.shift());

        if (sameOrder(shuffled, kanjiData)) {

            shuffled.push(shuffled.shift());

        }

    }


    flashcardData = shuffled;
    flashcardIndex = 0;
    flashcardFlipped = false;

    showKanjiStudyView("kanji-flashcard-view");

    renderKanjiFlashcard();

}


// ==================================================
// 16. HIỂN THỊ FLASHCARD
// ==================================================

function renderKanjiFlashcard() {

    const item = flashcardData[flashcardIndex];

    if (!item) return;

    const container = document.getElementById(
        "kanji-flashcard-view"
    );

    if (!container) return;

    container.innerHTML = `

        <!-- TIÊU ĐỀ -->

        <div class="flashcard-header">

            <h2>FLASHCARD</h2>

        </div>


        <!-- KHUNG FLASHCARD -->

        <button type="button"
                class="kanji-flashcard
                       ${flashcardFlipped ? "is-flipped" : ""}"
                onclick="flipKanjiFlashcard()">


            ${flashcardFlipped ? `

                <!-- MẶT SAU -->

                <div class="flashcard-back-content">


                    <!-- KANJI BÊN TRÁI -->

                    <div class="flashcard-character"
                         lang="ja"
                         data-kanji="${item.kanji}">

                        ${item.kanji}

                    </div>


                    <!-- THÔNG TIN BÊN PHẢI -->

                    <div class="flashcard-answer">

                        <div class="flashcard-hanviet">

                            ${formatText(item.hanViet || "―")}

                        </div>


                        <div class="flashcard-meaning">

                            ${formatText(item.meaning || "―")}

                        </div>


                        <div class="flashcard-reading">

                            <span class="flashcard-label">

                                Onyomi (Âm On):

                            </span>

                            <span class="kanji-onyomi" lang="ja">

                                ${formatText(item.onyomi || "―")}

                            </span>

                        </div>


                        <div class="flashcard-reading">

                            <span class="flashcard-label">

                                Kunyomi (Âm Kun):

                            </span>

                            <span class="kanji-kunyomi" lang="ja">

                                ${formatText(item.kunyomi || "―")}

                            </span>

                        </div>

                    </div>

                </div>

            ` : `

                <!-- MẶT TRƯỚC -->

                <div class="flashcard-character"
                     lang="ja"
                     data-kanji="${item.kanji}">

                    ${item.kanji}

                </div>

            `}


            <!-- HƯỚNG DẪN LẬT THẺ -->

            <div class="flashcard-hint">

                ${flashcardFlipped

                    ? "Bấm vào thẻ để lật"

                    : "Bấm vào thẻ để lật"}

            </div>

        </button>


        <!-- ĐIỀU HƯỚNG -->

        <div class="kanji-navigation">

            <button type="button"
                    class="kanji-prev-btn"
                    onclick="previousFlashcard()"
                    ${flashcardIndex === 0 ? "disabled" : ""}>

                ←

            </button>


            <span class="kanji-progress">

                ${flashcardIndex + 1} / ${flashcardData.length}

            </span>


            <button type="button"
                    class="kanji-next-btn"
                    onclick="nextFlashcard()"
                    ${flashcardIndex === flashcardData.length - 1
                        ? "disabled"
                        : ""}>

                →

            </button>

        </div>


        <!-- QUAY LẠI DANH SÁCH -->

        <button type="button"
                class="flashcard-back-btn"
                onclick="backToKanjiList()">

            Quay lại

        </button>

    `;


    // TẢI SVG ANIMCJK Ở CẢ HAI MẶT

    loadStaticKanji();

}


// ==================================================
// 17. LẬT FLASHCARD
// ==================================================

function flipKanjiFlashcard() {

    flashcardFlipped = !flashcardFlipped;

    renderKanjiFlashcard();

}


// ==================================================
// 18. FLASHCARD TRƯỚC
// ==================================================

function previousFlashcard() {

    if (flashcardIndex > 0) {

        flashcardIndex--;

        flashcardFlipped = false;

        renderKanjiFlashcard();

    }

}


// ==================================================
// 19. FLASHCARD TIẾP THEO
// ==================================================

function nextFlashcard() {

    if (flashcardIndex < flashcardData.length - 1) {

        flashcardIndex++;

        flashcardFlipped = false;

        renderKanjiFlashcard();

    }

}


// ==================================================
// 20. LUYỆN TẬP - KHAI BÁO BIẾN
// ==================================================

let practiceData = [];
let practiceSections = [];
let practiceResults = [];
let practiceScore = 0;


/// ==================================================
// 21. KHỞI ĐỘNG LUYỆN TẬP
// ==================================================

function startKanjiPractice() {

    if (
        typeof kanjiPracticeData === "undefined" ||
        !kanjiPracticeData
    ) {

        alert("Bài học chưa có dữ liệu luyện tập.");
        return;

    }

    practiceData = [];
    practiceSections = [];
    practiceResults = [];
    practiceScore = 0;


    // LẤY DỮ LIỆU CÁC DẠNG BÀI

    const sections = Object.entries(kanjiPracticeData);


    // KIỂM TRA DỮ LIỆU

    const invalidData = sections.some(([type, section]) => {

        if (
            !section ||
            typeof section.title !== "string" ||
            !Array.isArray(section.questions)
        ) {

            return true;

        }

        return section.questions.some(item =>

            !item ||
            typeof item.question !== "string" ||
            !item.question.trim() ||
            !Array.isArray(item.options) ||
            item.options.length !== 4 ||
            item.options.some(option =>
                typeof option !== "string" ||
                !option.trim()
            ) ||
            new Set(item.options).size !== 4 ||
            !item.options.includes(item.answer)

        );

    });


    if (invalidData) {

        alert("Dữ liệu câu hỏi hoặc đáp án chưa hợp lệ.");
        return;

    }


    // GIỮ NGUYÊN THỨ TỰ CÂU HỎI VÀ ĐÁP ÁN

    sections.forEach(([type, section]) => {

        if (!section.questions.length) return;

        practiceSections.push({

            type,

            title: section.title,

            shortTitle: section.shortTitle || section.title

        });


        const questions = section.questions.map(item => ({

            ...item,

            type,

            options: [...item.options]

        }));


        practiceData.push(...questions);

    });


    if (!practiceData.length) {

        alert("Bài học chưa có câu hỏi luyện tập.");
        return;

    }


    // HIỂN THỊ GIAO DIỆN LUYỆN TẬP

    showKanjiStudyView("kanji-practice-view");

    renderKanjiPractice();

}


// ==================================================
// 22. HIỂN THỊ BÀI LUYỆN TẬP
// ==================================================

function renderKanjiPractice() {

    const container = document.getElementById(
        "kanji-practice-view"
    );

    if (!container) return;


    container.innerHTML = `

        <div class="kanji-practice-content">

            ${practiceSections.map(section => `

                <div class="practice-section">


                    <!-- TIÊU ĐỀ DẠNG BÀI -->

                    <div class="practice-instruction">

                        ${formatText(section.title)}

                    </div>


                    <!-- DANH SÁCH CÂU HỎI -->

                    ${practiceData.map((item, index) => {

                        if (item.type !== section.type) {
                            return "";
                        }

                        return `

                            <div class="practice-question-item">


                                <!-- NỘI DUNG CÂU HỎI -->

                                <div class="practice-sentence"
                                     lang="ja">

                                    ${formatText(item.question)}

                                </div>


                                <!-- DANH SÁCH ĐÁP ÁN -->

                                <div class="practice-options">

                                    ${item.options.map((option, i) => `

                                        <label class="practice-option">

                                            <input
                                                type="radio"
                                                name="kanji-question-${index}"
                                                value="${i}"
                                                onchange="updatePracticeProgress()"
                                            >

                                            <span class="practice-option-letter">

                                                ${String.fromCharCode(65 + i)}.

                                            </span>

                                            <span class="practice-option-text"
                                                  lang="ja">

                                                ${formatText(option)}

                                            </span>

                                        </label>

                                    `).join("")}

                                </div>

                            </div>

                        `;

                    }).join("")}

                </div>

            `).join("")}


            <!-- TIẾN ĐỘ LÀM BÀI -->

            <div id="practice-progress-count"
                 class="practice-progress-count">

                Đã trả lời 0 / ${practiceData.length} câu

            </div>


            <!-- NÚT KIỂM TRA ĐÁP ÁN -->

            <div class="practice-navigation">

                <button
                    type="button"
                    class="practice-answer-btn"
                    onclick="submitKanjiPractice()"
                >

                    Đáp án

                </button>

            </div>


            <!-- QUAY LẠI DANH SÁCH KANJI -->

            <div class="practice-back">

                <button
                    type="button"
                    class="flashcard-back-btn"
                    onclick="exitKanjiPractice()"
                >

                    Quay lại

                </button>

            </div>

        </div>

    `;

}


// ==================================================
// 23. CẬP NHẬT TIẾN ĐỘ LÀM BÀI
// ==================================================

function updatePracticeProgress() {

    const answered = document.querySelectorAll(

        '#kanji-practice-view input[type="radio"]:checked'

    ).length;

    const progress = document.getElementById(
        "practice-progress-count"
    );

    if (progress) {

        progress.textContent =

            `Đã trả lời ${answered} / ${practiceData.length} câu`;

    }

}


// ==================================================
// 24. KIỂM TRA ĐÁP ÁN TRỰC TIẾP
// ==================================================

function submitKanjiPractice() {

    const container = document.getElementById(
        "kanji-practice-view"
    );

    if (!container) return;

    practiceScore = 0;
    practiceResults = [];


    // KIỂM TRA TỪNG CÂU HỎI

    practiceData.forEach((item, index) => {

        const radios = container.querySelectorAll(
            `input[name="kanji-question-${index}"]`
        );

        if (!radios.length) return;


        // LẤY ĐÁP ÁN NGƯỜI HỌC ĐÃ CHỌN

        const selected = Array.from(radios).find(
            radio => radio.checked
        );

        const selectedAnswer = selected
            ? item.options[Number(selected.value)]
            : null;

        const isCorrect = selectedAnswer === item.answer;


        // TÍNH SỐ CÂU TRẢ LỜI ĐÚNG

        if (isCorrect) {
            practiceScore++;
        }


        // ĐÁNH DẤU TỪNG ĐÁP ÁN

        radios.forEach(radio => {

            const option = radio.closest(".practice-option");

            if (!option) return;

            const answer = item.options[Number(radio.value)];

            const letter = option.querySelector(
                ".practice-option-letter"
            );

            const text = option.querySelector(
                ".practice-option-text"
            );

            let color = "";
            let symbol = "";


            // XÓA TRẠNG THÁI CŨ

            option.classList.remove(
                "option-correct",
                "option-incorrect"
            );

            option.querySelectorAll(".practice-answer-icon")
                .forEach(icon => icon.remove());


            // ĐÁP ÁN ĐÚNG - MÀU XANH

            if (answer === item.answer) {

                option.classList.add("option-correct");

                color = "#258442";
                symbol = "✓";

            }


            // ĐÁP ÁN CHỌN SAI - MÀU ĐỎ

            else if (radio.checked) {

                option.classList.add("option-incorrect");

                color = "#d34c4c";
                symbol = "✗";

            }


            // ÁP DỤNG MÀU SẮC CHO ĐÁP ÁN

            if (color) {

                option.style.setProperty(
                    "color", color, "important"
                );

                if (letter) {

                    letter.style.setProperty(
                        "color", color, "important"
                    );

                    letter.style.setProperty(
                        "font-weight", "600", "important"
                    );

                }

                if (text) {

                    text.style.setProperty(
                        "color", color, "important"
                    );

                    text.style.setProperty(
                        "font-weight", "600", "important"
                    );

                }

                radio.style.setProperty(
                    "border-color", color, "important"
                );


                // TẠO BIỂU TƯỢNG ĐÚNG / SAI

                const icon = document.createElement("span");

                icon.className = "practice-answer-icon";
                icon.textContent = symbol;

                icon.style.setProperty(
                    "color", color, "important"
                );


                // ĐẶT BIỂU TƯỢNG TRƯỚC NÚT RADIO

                option.insertBefore(icon, radio);

            }


            // KHÓA ĐÁP ÁN SAU KHI KIỂM TRA

            radio.disabled = true;

            radio.style.opacity = "1";

            option.style.cursor = "default";

        });


        // LƯU KẾT QUẢ

        practiceResults.push({

            questionNumber: index + 1,

            question: item.question,

            type: item.type,

            selected: selectedAnswer,

            answer: item.answer,

            correct: isCorrect

        });

    });


    // ẨN DÒNG TIẾN ĐỘ LÀM BÀI

    const progress = document.getElementById(
        "practice-progress-count"
    );

    if (progress) {

        progress.hidden = true;

    }


    // HIỂN THỊ SỐ CÂU TRẢ LỜI ĐÚNG
    // THAY THẾ NÚT ĐÁP ÁN

    const navigation = container.querySelector(
        ".practice-navigation"
    );

    if (navigation) {

        navigation.innerHTML = `

            <div class="practice-final-score">

                Bạn đã làm đúng
                <strong>${practiceScore}/${practiceData.length}</strong>
                câu.

            </div>

        `;

    }

}


// ==================================================
// 25. THOÁT KHỎI LUYỆN TẬP
// ==================================================

function exitKanjiPractice() {

    const answered = document.querySelectorAll(
        '#kanji-practice-view input[type="radio"]:checked'
    ).length;

    const hasResult = practiceResults.length > 0;


    // XÁC NHẬN NẾU CHƯA KIỂM TRA ĐÁP ÁN

    if (answered > 0 && !hasResult) {

        const confirmed = confirm(
            "Bạn có muốn thoát khỏi bài luyện tập không?"
        );

        if (!confirmed) return;

    }


    // QUAY LẠI DANH SÁCH KANJI

    backToKanjiList();

}