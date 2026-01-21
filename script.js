const quizData = [
    { question: "What is the most popular sport in the world?", options: ["Soccer", "Basketball", "Cricket", "Badminton"], correct: 0 },
    { question: "Which country won the 2018 FIFA World Cup?", options: ["Brazil", "France", "Germany", "Argentina"], correct: 1 },
    { question: "How many players are on a basketball team?", options: ["4", "5", "6", "7"], correct: 1 },
    { question: "Which sport uses the term 'Love'?", options: ["Cricket", "Tennis", "Football", "Hockey"], correct: 1 },
    { question: "Olympics are held every how many years?", options: ["2", "3", "4", "5"], correct: 2 },
    { question: "Which country hosts Wimbledon?", options: ["USA", "Australia", "England", "France"], correct: 2 },
    { question: "How long is a football match?", options: ["60", "70", "90", "100"], correct: 2 },
    { question: "Which sport has a Super Bowl?", options: ["Basketball", "Baseball", "American Football", "Hockey"], correct: 2 },
    { question: "What card means sending off in football?", options: ["Yellow", "Green", "Red", "Blue"], correct: 2 },
    { question: "Michael Jordan is famous for?", options: ["Baseball", "Basketball", "Tennis", "Golf"], correct: 1 }
];

let currentQuestion = 0;
let score = 0;
let timeLeft = 10;
let timerInterval;

const startScreen = document.getElementById("startScreen");
const quizScreen = document.getElementById("quizScreen");
const resultScreen = document.getElementById("resultScreen");
const questionEl = document.getElementById("question");
const answersEl = document.getElementById("answers");
const nextBtn = document.getElementById("nextBtn");

function startQuiz() {
    startScreen.classList.add("hidden");
    quizScreen.classList.remove("hidden");
    loadQuestion();
}

function loadQuestion() {
    clearInterval(timerInterval);
    timeLeft = 10;
    answersEl.innerHTML = "";
    nextBtn.disabled = true;

    const q = quizData[currentQuestion];
    questionEl.textContent = q.question;

    document.getElementById("questionNo").textContent = `QUESTION NO. ${currentQuestion + 1}`;
    document.getElementById("timer").textContent = `⏱ ${timeLeft}s`;
    document.getElementById("progressFill").style.width =
        `${((currentQuestion + 1) / quizData.length) * 100}%`;

    startTimer();

    q.options.forEach((opt, i) => {
        const btn = document.createElement("button");
        btn.textContent = opt;
        btn.onclick = () => selectAnswer(btn, i);
        answersEl.appendChild(btn);
    });
}

function startTimer() {
    timerInterval = setInterval(() => {
        timeLeft--;
        document.getElementById("timer").textContent = `⏱ ${timeLeft}s`;
        if (timeLeft === 0) {
            clearInterval(timerInterval);
            autoReveal();
        }
    }, 1000);
}

function selectAnswer(btn, index) {
    clearInterval(timerInterval);
    revealAnswer(index);
}

function autoReveal() {
    revealAnswer(-1);
}

function revealAnswer(selected) {
    const correct = quizData[currentQuestion].correct;
    const buttons = answersEl.querySelectorAll("button");

    buttons.forEach((b, i) => {
        b.disabled = true;
        if (i === correct) b.classList.add("correct");
        if (i === selected && i !== correct) b.classList.add("wrong");
    });

    if (selected === correct) score++;
    nextBtn.disabled = false;
}

nextBtn.onclick = () => {
    currentQuestion++;
    if (currentQuestion < quizData.length) loadQuestion();
    else showResult();
};

function showResult() {
    quizScreen.classList.add("hidden");
    resultScreen.classList.remove("hidden");
    document.getElementById("finalScore").textContent =
        `Your Score: ${score} / ${quizData.length}`;
    showStars();
}

function showStars() {
    const starsEl = document.getElementById("stars");
    starsEl.innerHTML = "";
    const count = Math.round((score / quizData.length) * 5);
    for (let i = 0; i < 5; i++) {
        const star = document.createElement("span");
        star.className = "star" + (i < count ? " filled" : "");
        star.textContent = "★";
        starsEl.appendChild(star);
    }
}

function restartQuiz() {
    currentQuestion = 0;
    score = 0;
    resultScreen.classList.add("hidden");
    startScreen.classList.remove("hidden");
}
