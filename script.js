const questions = [
  {
    question: "What does HTML stand for?",
    answers: [
      { text: "Hyper Text Markup Language", correct: true },
      { text: "Home Tool Markup Language", correct: false },
      { text: "Hyperlinks and Text Markup Language", correct: false },
      { text: "Hyper Tool Multi Language", correct: false }
    ]
  },
  {
    question: "What does CSS stand for?",
    answers: [
      { text: "Creative Style System", correct: false },
      { text: "Colorful Style Sheets", correct: false },
      { text: "Cascading Style Sheets", correct: true },
      { text: "Computer Style Sheets", correct: false }
    ]
  },
  {
    question: "Which HTML element is used to create a hyperlink?",
    answers: [
      { text: "<link>", correct: false },
      { text: "<a>", correct: true },
      { text: "<href>", correct: false },
      { text: "<button>", correct: false }
    ]
  },
  {
    question: "What does JS stand for?",
    answers: [
      { text: "JavaSource", correct: false },
      { text: "JavaScript", correct: true },
      { text: "JustScript", correct: false },
      { text: "JoinScript", correct: false }
    ]
  },
  {
    question: "Which CSS property is used to change text color?",
    answers: [
      { text: "text-color", correct: false },
      { text: "font-color", correct: false },
      { text: "color", correct: true },
      { text: "text-style", correct: false }
    ]
  },
  {
    question: "Which HTML tag is used for the largest heading?",
    answers: [
      { text: "<heading>", correct: false },
      { text: "<h6>", correct: false },
      { text: "<head>", correct: false },
      { text: "<h1>", correct: true }
    ]
  },
  {
    question: "How do you insert a comment in JavaScript?",
    answers: [
      { text: "<!-- This is a comment -->", correct: false },
      { text: "// This is a comment", correct: true },
      { text: "' This is a comment", correct: false },
      { text: "# This is a comment", correct: false }
    ]
  },
  {
    question: "Which symbol is used for IDs in CSS?",
    answers: [
      { text: ".", correct: false },
      { text: "#", correct: true },
      { text: "*", correct: false },
      { text: "@", correct: false }
    ]
  },
  {
    question: "What is the correct HTML element for inserting a line break?",
    answers: [
      { text: "<break>", correct: false },
      { text: "<lb>", correct: false },
      { text: "<br>", correct: true },
      { text: "<newline>", correct: false }
    ]
  },
  {
    question: "Which property is used to change the background color in CSS?",
    answers: [
      { text: "bgcolor", correct: false },
      { text: "background-color", correct: true },
      { text: "color-background", correct: false },
      { text: "bg-color", correct: false }
    ]
  }
];
const startButton = document.getElementById("start-btn");
const questionContainer = document.getElementById("question-container");
const questionElement = document.getElementById("question");
const answerButtons = document.getElementById("answer-buttons");
const nextButton = document.getElementById("next-btn");
const resultContainer = document.getElementById("result");
let currentQuestionIndex = 0;
let score = 0;
startButton.addEventListener("click", startQuiz);
function startQuiz() {
  startButton.classList.add("hide");
  questionContainer.classList.remove("hide");
  resultContainer.innerHTML = "";
  currentQuestionIndex = 0;
  score = 0;
  nextButton.innerHTML = "Next";
  showQuestion();
}
function showQuestion() {
  resetState();
  let currentQuestion = questions[currentQuestionIndex];
  questionElement.textContent = currentQuestion.question;
  currentQuestion.answers.forEach(answer => {
    const button = document.createElement("button");
    button.textContent = answer.text; 
    button.classList.add("btn");
    answerButtons.appendChild(button);
    button.addEventListener("click", () => selectAnswer(answer));
  });
}
function resetState() {
  nextButton.style.display = "none";
  while (answerButtons.firstChild) {
    answerButtons.removeChild(answerButtons.firstChild);
  }
}
function selectAnswer(answer) {
  const correct = answer.correct;
  if (correct) score++;
  Array.from(answerButtons.children).forEach(button => {
    button.disabled = true;
    if (button.textContent === answer.text && correct) {
      button.style.backgroundColor = "#4CAF50";
      button.style.color = "white";
    } else if (button.textContent === answer.text && !correct) {
      button.style.backgroundColor = "#f44336";
      button.style.color = "white";
    }
  });

  nextButton.style.display = "block";
}

nextButton.addEventListener("click", () => {
  currentQuestionIndex++;
  if (currentQuestionIndex < questions.length) {
    showQuestion();
  } else {
    showScore();
  }
}
);

function showScore() {
  resetState();
  questionElement.textContent = `You scored ${score} out of ${questions.length}!`;
  nextButton.style.display = "none";
  startButton.textContent = "Restart";
  startButton.classList.remove("hide");
}
