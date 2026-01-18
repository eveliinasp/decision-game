const questions = [
  {
    question: "A client says they 'don’t like the design' but can’t explain why. What do you do?",
    options: [
      "Redo everything immediately",
      "Ask structured questions to understand the issue",
      "Defend the design aggressively"
    ],
    result: "Best choice: Asking structured questions helps uncover real feedback and builds trust."
  },
  {
    question: "Your deadline is tight, but the design doesn’t feel finished. What do you choose?",
    options: [
      "Ship it as is",
      "Ask for a deadline extension",
      "Add random details to make it look finished"
    ],
    result: "Best choice: Asking for an extension shows professionalism and respect for quality."
  },
  {
    question: "A client asks you to copy another brand’s exact style. What do you do?",
    options: [
      "Copy it exactly",
      "Explain originality concerns and propose an inspired alternative",
      "Refuse the project immediately"
    ],
    result: "Best choice: Proposing an inspired alternative protects ethics and creativity."
  }
];

let currentQuestion = 0;

const questionText = document.getElementById("question");
const buttons = document.querySelectorAll(".buttons button");
const resultBox = document.getElementById("result-box");
const questionBox = document.getElementById("question-box");
const resultText = document.getElementById("result-text");

function loadQuestion() {
  const q = questions[currentQuestion];
  questionText.innerText = q.question;

  buttons.forEach((button, index) => {
    button.innerText = q.options[index];
  });
}

function chooseOption(index) {
  resultText.innerText = questions[currentQuestion].result;
  questionBox.classList.add("hidden");
  resultBox.classList.remove("hidden");
}

function nextQuestion() {
  currentQuestion++;

  if (currentQuestion < questions.length) {
    questionBox.classList.remove("hidden");
    resultBox.classList.add("hidden");
    loadQuestion();
  } else {
    questionText.innerText = "Game complete! 🎉";
    document.querySelector(".buttons").style.display = "none";
    resultText.innerText = "You’ve completed all design scenarios.";
  }
}

loadQuestion();
