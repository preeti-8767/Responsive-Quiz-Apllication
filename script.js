document.addEventListener("DOMContentLoaded", function () {

    const questions = [
        {
            question: "Which language is used for web apps?",
            answers: [
                { text: "Python", correct: false },
                { text: "JavaScript", correct: true },
                { text: "C++", correct: false },
                { text: "Java", correct: false }
            ]
        },
        {
            question: "What does CSS stand for?",
            answers: [
                { text: "Computer Style Sheets", correct: false },
                { text: "Creative Style Sheets", correct: false },
                { text: "Cascading Style Sheets", correct: true },
                { text: "Colorful Style Sheets", correct: false }
            ]
        },
        {
            question: "Which HTML tag is used for JavaScript?",
            answers: [
                { text: "<script>", correct: true },
                { text: "<js>", correct: false },
                { text: "<javascript>", correct: false },
                { text: "<code>", correct: false }
            ]
        },
        {
            question: "Which company developed JavaScript?",
            answers: [
                { text: "Microsoft", correct: false },
                { text: "Netscape", correct: true },
                { text: "Google", correct: false },
                { text: "IBM", correct: false }
            ]
        },
        {
            question: "Which method is used to print in console in JavaScript?",
            answers: [
                { text: "print()", correct: false },
                { text: "console.log()", correct: true },
                { text: "echo()", correct: false },
                { text: "log.console()", correct: false }
            ]
        }
    ];

    let currentQuestionIndex = 0;
    let score = 0;

    const questionElement = document.getElementById("question");
    const answerButtons = document.getElementById("answer-buttons");
    const nextButton = document.getElementById("next-btn");
    const resultContainer = document.getElementById("result");
    const quizContainer = document.getElementById("quiz");
    const scoreElement = document.getElementById("score");
    const progressBar = document.getElementById("progress-bar");

    function startQuiz() {
        currentQuestionIndex = 0;
        score = 0;
        nextButton.innerText = "Next";
        showQuestion();
    }

    function showQuestion() {
        resetState();

        let currentQuestion = questions[currentQuestionIndex];
        questionElement.innerText = currentQuestion.question;

        currentQuestion.answers.forEach(answer => {
            const button = document.createElement("button");
            button.classList.add("btn", "btn-outline-secondary");
            button.innerText = answer.text;

            button.addEventListener("click", () => selectAnswer(answer.correct, button));
            answerButtons.appendChild(button);
        });

        updateProgressBar();
    }

    function resetState() {
        nextButton.style.display = "none";
        answerButtons.innerHTML = "";
    }

    function selectAnswer(correct, button) {

        if (correct) {
            button.classList.remove("btn-outline-secondary");
            button.classList.add("btn-success");
            score++;
        } else {
            button.classList.remove("btn-outline-secondary");
            button.classList.add("btn-danger");
        }

        Array.from(answerButtons.children).forEach(btn => {
            btn.disabled = true;
        });

        nextButton.style.display = "block";
    }

    nextButton.addEventListener("click", function () {
        currentQuestionIndex++;

        if (currentQuestionIndex < questions.length) {
            showQuestion();
        } else {
            showResult();
        }
    });

    function showResult() {
        quizContainer.classList.add("d-none");
        resultContainer.classList.remove("d-none");

        scoreElement.innerText = score + " / " + questions.length;

        progressBar.style.width = "100%";
    }

    window.restartQuiz = function () {
        resultContainer.classList.add("d-none");
        quizContainer.classList.remove("d-none");
        startQuiz();
    };

    function updateProgressBar() {
        const progressPercent = ((currentQuestionIndex) / questions.length) * 100;
        progressBar.style.width = progressPercent + "%";
    }

    startQuiz();
});
