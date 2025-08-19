const questions = [
  
  {
    question: "What is the process by which plants make their own food?",
    options: ["Respiration", "Photosynthesis", "Transpiration", "Osmosis"],
    answer: "Photosynthesis"
  },
  {
    question: "Which part of plant is responsible for absorbing water and nutrients from soil?",
    options: ["Stem", "Leaves", "Roots", "Flowers"],
    answer: "Roots"
  },
  {
    question: "What is the main function of stomata in plant leaves?",
    options: ["To release oxygen", "To absorb carbon-dioxide", "To regulate gas exchange and water loss", "To produce chlorophyll"],
    answer: "To regulate gas exchange and water loss"
  },
  {
    question: "Which part of a plant cell is responsible for photosynthesis?",
    options: ["Mitochondria", "Chloroplast", "Nucleus", "Lysosome"],
    answer: "Chloroplast"
  }
];

let currentQuestion = 0;
let score = 0;



const questionEl = document.getElementById("question");
const optionsEl = document.getElementById("options");
const nextBtn = document.getElementById("nextBtn");
const plantImg = document.getElementById("plant");
const resultEl = document.getElementById("result");

function loadQuestion() {
  const q = questions[currentQuestion];
  questionEl.textContent = q.question;
  optionsEl.innerHTML = "";

  q.options.forEach(opt => {
    const btn = document.createElement("button");
    btn.textContent = opt;
    btn.onclick = () => checkAnswer(btn, opt);
    optionsEl.appendChild(btn);
  });

  nextBtn.disabled = true;
}

function checkAnswer(button, selected) {
  const correct = questions[currentQuestion].answer;

  if (selected === correct) {
    button.classList.add("correct");
    score++;
    growPlant();
  } else {
    button.classList.add("wrong");
  }

  Array.from(optionsEl.children).forEach(b => (b.disabled = true));
  nextBtn.disabled = false;
}

function growPlant() {
  if (score <= 5) {
    plantImg.src = `images/stage${score}.png`;
    plantImg.style.transform = "scale(1.1)";
    setTimeout(() => {
      plantImg.style.transform = "scale(1)";
    }, 400);
  }
}

nextBtn.addEventListener("click", () => {
  currentQuestion++;
  if (currentQuestion < questions.length) {
    loadQuestion();
  } else {
    endGame();
  }
});

function endGame() {
  questionEl.textContent = "Quiz Completed!";
  optionsEl.innerHTML = "";
  nextBtn.style.display = "none";
  resultEl.textContent = ` Awesome !!! You answered ${score}/${questions.length} correctly! 🎉`;

  // Simple confetti effect
  for (let i = 0; i < 50; i++) {
    const confetti = document.createElement("div");
    confetti.className = "confetti";
    confetti.style.left = Math.random() * 100 + "vw";
    confetti.style.animationDuration = 2 + Math.random() * 3 + "s";
    document.body.appendChild(confetti);
    setTimeout(() => confetti.remove(), 5000);
  }
}

document.getElementById("startBtn").addEventListener("click", () => {
  document.getElementById("coverPage").style.display = "none";
  document.getElementById("quizContainer").style.display = "block";
  loadQuestion();
});
