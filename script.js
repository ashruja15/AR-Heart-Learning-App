let score = 0;
let currentQuestion = 0;
let answered = false;

const questions = [
  {
    question: "Which organ pumps blood in the human body?",
    options: ["Brain", "Heart", "Lungs", "Kidney"],
    answer: "Heart"
  },
  {
    question: "Which side shows oxygen-rich blood in this prototype?",
    options: ["Blue side", "Red side", "Black side", "Green side"],
    answer: "Red side"
  },
  {
    question: "What does the blue color represent?",
    options: [
      "Oxygen-rich blood",
      "Oxygen-poor blood",
      "Food digestion",
      "Nerve signal"
    ],
    answer: "Oxygen-poor blood"
  },
  {
    question: "What is the main use of AR in this project?",
    options: [
      "Playing music",
      "Showing 3D practical learning",
      "Sending messages",
      "Editing photos"
    ],
    answer: "Showing 3D practical learning"
  },
  {
    question: "Why is this useful for students?",
    options: [
      "It replaces all teachers",
      "It helps visualize practical concepts",
      "It is only for games",
      "It works without learning"
    ],
    answer: "It helps visualize practical concepts"
  }
];

function showStep(step) {
  const stepText = document.getElementById("stepText");

  if (step === 1) {
    stepText.innerText =
      "Step 1: Scan the heart marker using your camera. The AR model appears on the marker.";
  } 
  else if (step === 2) {
    stepText.innerText =
      "Step 2: Observe the AR heart model. Red represents oxygen-rich blood and blue represents oxygen-poor blood.";
  } 
  else if (step === 3) {
    stepText.innerText =
      "Step 3: Learn the concept and answer the quiz to test your understanding.";
  }
}

function showQuiz() {
  document.getElementById("quizBox").classList.remove("hidden");
  score = 0;
  currentQuestion = 0;
  answered = false;
  loadQuestion();
}

function loadQuestion() {
  answered = false;

  document.getElementById("result").innerText = "";
  document.getElementById("nextBtn").classList.add("hidden");
  document.getElementById("restartBtn").classList.add("hidden");

  const q = questions[currentQuestion];

  document.getElementById("question").innerText =
    "Q" + (currentQuestion + 1) + ". " + q.question;

  const optionsDiv = document.getElementById("options");
  optionsDiv.innerHTML = "";

  q.options.forEach(option => {
    const btn = document.createElement("button");
    btn.innerText = option;
    btn.className = "optionBtn";
    btn.onclick = function () {
      checkAnswer(option);
    };
    optionsDiv.appendChild(btn);
  });
}

function checkAnswer(selectedOption) {
  if (answered) return;

  answered = true;

  const correctAnswer = questions[currentQuestion].answer;
  const result = document.getElementById("result");

  if (selectedOption === correctAnswer) {
    score++;
    result.innerText = "Correct! Current Score: " + score;
    result.style.color = "green";
  } else {
    result.innerText =
      "Wrong! Correct answer is: " + correctAnswer + ". Current Score: " + score;
    result.style.color = "red";
  }

  if (currentQuestion < questions.length - 1) {
    document.getElementById("nextBtn").classList.remove("hidden");
  } else {
    result.innerText += " | Final Score: " + score + "/" + questions.length;
    document.getElementById("restartBtn").classList.remove("hidden");
  }
}

function nextQuestion() {
  currentQuestion++;
  loadQuestion();
}

function restartQuiz() {
  score = 0;
  currentQuestion = 0;
  answered = false;
  loadQuestion();
}