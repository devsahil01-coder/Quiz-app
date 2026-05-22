const quizData = [
  {
    question: "Which language is used for styling web pages?",
    options: ["HTML", "CSS", "Python", "Java"],
    correct: 1,
  },
  {
    question: "Which JavaScript method is used to select an element by ID?",
    options: [
      "querySelector()",
      "getElementById()",
      "getElementsByClassName()",
      "selectElement()",
    ],
    correct: 1,
  },
  {
    question: "Which company developed React?",
    options: ["Google", "Microsoft", "Facebook", "Netflix"],
    correct: 2,
  },
  {
    question: "Which HTML tag is used to create a link?",
    options: ["<p>", "<a>", "<div>", "<img>"],
    correct: 1,
  },
  {
    question: "Which keyword is used to declare a variable in JavaScript?",
    options: ["var", "int", "string", "define"],
    correct: 0,
  },
];

const question = document.querySelector(".quiz-question");
const answers = document.querySelector(".answers");
const nextBtn = document.querySelector(".next-btn");
const progress = document.querySelector(".progress");
const quizBox = document.querySelector(".quiz-box");
const resultBox = document.querySelector(".results-box");
const restartBtn = document.querySelector(".restart-btn");

let currentQuestionIndex = 0;
let selectedAnswer = null;
let score = 0;

function loadQuestion() {
  selectedAnswer = null;
  const currentQuestion = quizData[currentQuestionIndex];
  question.textContent = currentQuestion.question;

  progress.textContent = `${currentQuestionIndex + 1}/${quizData.length}`;

  answers.innerHTML = "";

  currentQuestion.options.forEach((answer, index) => {
    const answerbutton = document.createElement("button");
    answerbutton.className = "answers-button";
    answerbutton.textContent = answer;
    answers.append(answerbutton);

    answerbutton.addEventListener("click", () => {
      selecteAnswer(answerbutton, index);
    });
  });
}

function selecteAnswer(clickedAnswer, index) {
  selectedAnswer = index;
  const buttons = document.querySelectorAll(".answers-button");

  buttons.forEach((btn) => btn.classList.remove("selected"));
  clickedAnswer.classList.add("selected");

  nextBtn.style.display = "block";
}

function checkAnswer() {
  const currentQuestion = quizData[currentQuestionIndex];
  const buttons = document.querySelectorAll(".answers-button");

  buttons.forEach((btn) => (btn.disabled = true));
  console.log(currentQuestion.correct);

  if (selectedAnswer === currentQuestion.correct) {
    score++;
    buttons[selectedAnswer].classList.add("correct");
  } else {
    buttons[currentQuestion.correct].classList.add("correct");
    buttons[selectedAnswer].classList.add("wrong");
  }
}

function nextQuestion() {
  checkAnswer();
  currentQuestionIndex++;

  if (currentQuestionIndex < quizData.length) {
    setTimeout(loadQuestion, 1500);
  } else {
    setTimeout(showResult, 1500);
  }
}

function showResult() {
  quizBox.style.display = "none";
  resultBox.style.display = "block";
  const percentage = Math.round((score / quizData.length) * 100);
  document.querySelector(".score-number").textContent =
    `${score} / ${quizData.length}`;
  document.querySelector(".score-percentage").textContent = `${percentage}%`;
}

function restartQuiz() {
  console.log("sahil");
  
  currentQuestionIndex = 0;
  score = 0;
  selectedAnswer = null;

  quizBox.style.display = "block";
  resultBox.style.display = "none";
  loadQuestion();
}

nextBtn.addEventListener("click", nextQuestion);
restartBtn.addEventListener("click", restartQuiz);

loadQuestion();
