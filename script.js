const questionElement = document.getElementById('question');
const answersList = document.getElementById('answers');
const nextButton = document.getElementById('next-btn');
const scoreElement = document.getElementById('score');

let currentQuestion = 0;
let questions = [];
let score = 0;

// Fetch Questions from Open Trivia API
async function fetchQuestions() {
  const res = await fetch('https://opentdb.com/api.php?amount=5&type=multiple');
  const data = await res.json();
  questions = data.results;
  showQuestion();
}

function showQuestion() {
  resetState();
  const q = questions[currentQuestion];
  questionElement.innerHTML = decodeHTML(q.question);

  const answers = [...q.incorrect_answers];
  const correctIndex = Math.floor(Math.random() * 4);
  answers.splice(correctIndex, 0, q.correct_answer);

  answers.forEach(answer => {
    const button = document.createElement('button');
    button.innerText = decodeHTML(answer);
    button.addEventListener('click', () => selectAnswer(button, answer === q.correct_answer));
    const li = document.createElement('li');
    li.appendChild(button);
    answersList.appendChild(li);
  });
}

function selectAnswer(button, isCorrect) {
  const allButtons = document.querySelectorAll('#answers button');
  allButtons.forEach(btn => btn.disabled = true);

  if (isCorrect) {
    button.style.backgroundColor = 'green';
    score++;
  } else {
    button.style.backgroundColor = 'red';
  }

  nextButton.disabled = false;
}

function resetState() {
  answersList.innerHTML = '';
  nextButton.disabled = true;
  scoreElement.textContent = `Score: ${score}/${currentQuestion}`;
}

nextButton.addEventListener('click', () => {
  currentQuestion++;
  if (currentQuestion < questions.length) {
    showQuestion();
  } else {
    questionElement.textContent = "Quiz Complete!";
    answersList.innerHTML = '';
    nextButton.style.display = 'none';
    scoreElement.textContent = `Final Score: ${score}/${questions.length}`;
  }
});

function decodeHTML(html) {
  const txt = document.createElement("textarea");
  txt.innerHTML = html;
  return txt.value;
}

// Initialize Quiz
fetchQuestions();
