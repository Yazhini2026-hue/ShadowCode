"use strict";

const topics = [
  {
    title: "HTML5 & CSS3",
    desc: "Semantic tags, forms, Flexbox, Grid, and media queries.",
    questions: [
      { q: "Which HTML5 element defines navigation links?", options: ["<section>", "<nav>", "<header>", "<aside>"], ans: 1 },
      { q: "Which CSS property creates a flexible box layout?", options: ["display: block", "display: grid", "display: flex", "position: relative"], ans: 2 },
      { q: "How do you declare a CSS custom property?", options: ["--color: red;", "$color: red;", "@color: red;", "var(color): red;"], ans: 0 },
      { q: "Which HTML attribute stores custom page data?", options: ["meta-*", "custom-*", "info-*", "data-*"], ans: 3 },
      { q: "Which CSS rule adapts styles to screen sizes?", options: ["@keyframes", "@media", "@import", "@font-face"], ans: 1 }
    ]
  },
  {
    title: "JavaScript Fundamentals",
    desc: "Variables, strict mode, closures, operators, and ES6.",
    questions: [
      { q: "Which keyword declares a constant variable?", options: ["var", "let", "const", "static"], ans: 2 },
      { q: "What does \"use strict\"; enable?", options: ["Stricter error checking", "External CSS loading", "HTML conversion", "Loop pausing"], ans: 0 },
      { q: "Which syntax is a template literal?", options: ["'Hi ' + name", "\"Hi name\"", "`Hi ${name}`", "(Hi name)"], ans: 2 },
      { q: "Which operator checks both value and type?", options: ["=", "==", "===", "!="], ans: 2 },
      { q: "What is a closure in JavaScript?", options: ["An infinite loop", "A function remembering its outer scope", "A tab close method", "A self-closing tag"], ans: 1 }
    ]
  },
  {
    title: "OOP in JavaScript",
    desc: "Classes, constructors, inheritance, and prototypes.",
    questions: [
      { q: "Which method runs when creating a class instance?", options: ["init()", "constructor()", "create()", "render()"], ans: 1 },
      { q: "Which keyword inherits from another class?", options: ["inherits", "implements", "extends", "prototype"], ans: 2 },
      { q: "Which function calls the parent constructor?", options: ["parent()", "base()", "this()", "super()"], ans: 3 },
      { q: "How do constructor functions share methods?", options: ["Via prototype", "Via CSS grid", "Via try-catch", "Via forms"], ans: 0 },
      { q: "Which OOP concept hides internal object details?", options: ["Encapsulation", "Hoisting", "Delegation", "Propagation"], ans: 0 }
    ]
  },
  {
    title: "DOM & Error Handling",
    desc: "Events, delegation, try-catch-finally, and async JS.",
    questions: [
      { q: "Which method attaches an event listener?", options: ["attachEvent()", "addEventListener()", "bindClick()", "onEvent()"], ans: 1 },
      { q: "Which block always runs in try-catch-finally?", options: ["try", "catch", "finally", "throw"], ans: 2 },
      { q: "Which keyword waits for a Promise in async functions?", options: ["wait", "defer", "pause", "await"], ans: 3 },
      { q: "Which built-in API makes async HTTP requests?", options: ["Fetch API", "Canvas API", "Box API", "Style API"], ans: 0 },
      { q: "What is event delegation?", options: ["Deleting an event", "Handling child events on a parent", "Blocking mouse clicks", "Pausing scripts"], ans: 1 }
    ]
  }
];

let selectedTopic = null;
let questionIndex = 0;
let userAnswers = [];

const topicScreen = document.getElementById("topic-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");
const homeBtn = document.getElementById("home-btn");
const nextBtn = document.getElementById("next-btn");
const errorMsg = document.getElementById("error-msg");

function showTopics() {
  const list = document.getElementById("topic-list");
  list.innerHTML = "";
  for (let i = 0; i < topics.length; i++) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "topic-btn";
    btn.innerHTML = `<h3>${topics[i].title}</h3><p>${topics[i].desc} (${topics[i].questions.length} Questions)</p>`;
    btn.addEventListener("click", function () {
      startQuiz(i);
    });
    list.appendChild(btn);
  }
}

function switchScreen(screen) {
  topicScreen.classList.add("hidden");
  quizScreen.classList.add("hidden");
  resultScreen.classList.add("hidden");
  screen.classList.remove("hidden");

  if (screen === topicScreen) {
    homeBtn.classList.add("hidden");
  } else {
    homeBtn.classList.remove("hidden");
  }
}

function startQuiz(topicIndex) {
  selectedTopic = topics[topicIndex];
  questionIndex = 0;
  userAnswers = [];
  switchScreen(quizScreen);
  showQuestion();
}

function showQuestion() {
  const item = selectedTopic.questions[questionIndex];
  const total = selectedTopic.questions.length;

  document.getElementById("topic-name").textContent = selectedTopic.title;
  document.getElementById("question-count").textContent = `Question ${questionIndex + 1} of ${total}`;
  document.getElementById("question-text").textContent = item.q;
  errorMsg.classList.add("hidden");

  const optionsBox = document.getElementById("options-box");
  optionsBox.innerHTML = "";

  for (let i = 0; i < item.options.length; i++) {
    const label = document.createElement("label");
    label.className = "option-item";

    const radio = document.createElement("input");
    radio.type = "radio";
    radio.name = "answer";
    radio.value = i;

    const text = document.createElement("span");
    text.textContent = item.options[i];

    label.appendChild(radio);
    label.appendChild(text);
    optionsBox.appendChild(label);
  }

  nextBtn.textContent = questionIndex === total - 1 ? "Finish Quiz" : "Next";
}

function drawScore(score, total) {
  const canvas = document.getElementById("score-canvas");
  const ctx = canvas.getContext("2d");
  const percent = score / total;

  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.lineWidth = 10;

  ctx.beginPath();
  ctx.arc(70, 70, 50, 0, Math.PI * 2);
  ctx.strokeStyle = "#dddddd";
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(70, 70, 50, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * percent);
  ctx.strokeStyle = "#0056b3";
  ctx.stroke();

  ctx.fillStyle = "#222222";
  ctx.font = 'bold 20px "Times New Roman", serif';
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(Math.round(percent * 100) + "%", 70, 70);
}

function showResult() {
  const questions = selectedTopic.questions;
  const reviewList = document.getElementById("review-list");
  let score = 0;
  reviewList.innerHTML = "";

  for (let i = 0; i < questions.length; i++) {
    const q = questions[i];
    const isCorrect = userAnswers[i] === q.ans;
    if (isCorrect) {
      score++;
    }

    const li = document.createElement("li");
    li.className = isCorrect ? "review-item correct" : "review-item incorrect";

    const qPara = document.createElement("p");
    qPara.textContent = `${i + 1}. ${q.q}`;

    const ansPara = document.createElement("p");
    if (isCorrect) {
      ansPara.textContent = `Your answer: ${q.options[userAnswers[i]]} (Correct)`;
    } else {
      ansPara.textContent = `Your answer: ${q.options[userAnswers[i]]} | Correct answer: ${q.options[q.ans]}`;
    }

    li.appendChild(qPara);
    li.appendChild(ansPara);
    reviewList.appendChild(li);
  }

  document.getElementById("result-topic").textContent = "Topic: " + selectedTopic.title;
  document.getElementById("score-text").textContent = `Score: ${score} / ${questions.length}`;

  if (score >= 4) {
    document.getElementById("feedback-text").textContent = "Well done!";
  } else if (score >= 3) {
    document.getElementById("feedback-text").textContent = "Good try!";
  } else {
    document.getElementById("feedback-text").textContent = "Keep practicing!";
  }

  drawScore(score, questions.length);
  switchScreen(resultScreen);
}

nextBtn.addEventListener("click", function () {
  try {
    const selected = document.querySelector('input[name="answer"]:checked');
    if (!selected) {
      throw new Error("Please select an option.");
    }
    userAnswers[questionIndex] = Number(selected.value);
    if (questionIndex < selectedTopic.questions.length - 1) {
      questionIndex++;
      showQuestion();
    } else {
      showResult();
    }
  } catch (err) {
    errorMsg.textContent = err.message;
    errorMsg.classList.remove("hidden");
  }
});

homeBtn.addEventListener("click", function () {
  switchScreen(topicScreen);
});

document.getElementById("back-btn").addEventListener("click", function () {
  switchScreen(topicScreen);
});

document.getElementById("retry-btn").addEventListener("click", function () {
  startQuiz(topics.indexOf(selectedTopic));
});

showTopics();
switchScreen(topicScreen);
