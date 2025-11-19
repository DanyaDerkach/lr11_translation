$(document).ready(function () {
    const words = [
        { en: "achievement", ua: "досягнення" },
        { en: "convenient", ua: "зручний" },
        { en: "explore", ua: "досліджувати" },
        { en: "opportunity", ua: "можливість" },
        { en: "responsible", ua: "відповідальний" },
        { en: "benefit", ua: "вигода" },
        { en: "challenge", ua: "виклик" },
        { en: "determine", ua: "визначати" },
        { en: "environment", ua: "довкілля" },
        { en: "essential", ua: "суттєвий, необхідний" },
        { en: "feature", ua: "особливість" },
        { en: "global", ua: "глобальний" },
        { en: "indicate", ua: "вказувати" },
        { en: "majority", ua: "більшість" },
        { en: "observe", ua: "спостерігати" },
        { en: "process", ua: "процес" },
        { en: "resource", ua: "ресурс" },
        { en: "solution", ua: "рішення" },
        { en: "suggest", ua: "пропонувати" },
        { en: "variety", ua: "розмаїття, різноманітність" }
    ];

    let used = [];
    let correct = 0;
    let incorrect = 0;

    function nextWord() {
        if (used.length >= 10) {
            finishTest();
            return;
        }

        let randomIndex;
        do {
            randomIndex = Math.floor(Math.random() * words.length);
        } while (used.includes(randomIndex));

        used.push(randomIndex);

        $("#word").text(words[randomIndex].en); 
        $("#count").text(used.length + "/10");
        $("#inputWord").val("").focus();
    }

    $("button").on("click", function () {
        const currentIndex = used[used.length - 1];
        const correctAnswer = words[currentIndex].ua.toLowerCase();
        const userAnswer = $("#inputWord").val().trim().toLowerCase();

        if (userAnswer === correctAnswer) {
            correct++;
            $("#correctCount").text("Правильних: " + correct);
        } else {
            incorrect++;
            $("#incorrectCount").text("Неправильних: " + incorrect);
        }

        nextWord();
    });

    function finishTest() {
        const total = correct + incorrect;
        const percent = (correct / total) * 100;
        let level;

        if (percent >= 90) level = "C1 — Високий рівень!";
        else if (percent >= 75) level = "B2 — Вище середнього!";
        else if (percent >= 60) level = "B1 — Середній рівень";
        else if (percent >= 40) level = "A2 — Початковий рівень";
        else level = "A1 — Базовий рівень";

        alert("Ваш рівень: " + level);

        used = [];
        correct = 0;
        incorrect = 0;
        $("#correctCount").text("Правильних: 0");
        $("#incorrectCount").text("Неправильних: 0");
        nextWord();
    }

    nextWord();
});
