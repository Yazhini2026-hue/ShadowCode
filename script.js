"use strict";

const quizTopics = [
  {
    id: "html-css",
    title: "HTML5 & CSS3",
    description: "Semantic tags, forms, Flexbox, CSS Grid, and media queries.",
    questions: [
      { question: "Which HTML5 element defines navigation links?", options: ["<section>", "<nav>", "<header>", "<aside>"], answer: 1 },
      { question: "Which CSS property creates a flexible box layout?", options: ["display: block", "display: grid", "display: flex", "position: relative"], answer: 2 },
      { question: "How do you declare a CSS custom property?", options: ["--color: #0f766e;", "$color: #0f766e;", "@color: #0f766e;", "var(color): #0f766e;"], answer: 0 },
      { question: "Which HTML attribute stores custom page data?", options: ["meta-*", "custom-*", "info-*", "data-*"], answer: 3 },
      { question: "Which CSS rule adapts styles to screen sizes?", options: ["@keyframes", "@media", "@import", "@font-face"], answer: 1 }
    ]
  },
  {
    id: "js-basics",
    title: "JavaScript Fundamentals",
    description: "Variables, strict mode, closures, operators, and ES6.",
    questions: [
      { question: "Which keyword declares a constant variable?", options: ["var", "let", "const", "static"], answer: 2 },
      { question: "What does \"use strict\"; enable?", options: ["Stricter error checking", "External CSS loading", "HTML conversion", "Loop pausing"], answer: 0 },
      { question: "Which syntax is a template literal?", options: ["'Hi ' + name", "\"Hi name\"", "`Hi ${name}`", "(Hi name)"], answer: 2 },
      { question: "Which operator checks both value and type?", options: ["=", "==", "===", "!="], answer: 2 },
      { question: "What is a closure in JavaScript?", options: ["An infinite loop", "A function remembering its outer scope", "A browser tab close method", "A self-closing HTML tag"], answer: 1 }
    ]
  },
  {
    id: "oop-js",
    title: "OOP in JavaScript",
    description: "Classes, constructors, inheritance, and prototypes.",
    questions: [
      { question: "Which method runs when creating a class instance?", options: ["init()", "constructor()", "create()", "render()"], answer: 1 },
      { question: "Which keyword inherits from another class?", options: ["inherits", "implements", "extends", "prototype"], answer: 2 },
      { question: "Which function calls the parent constructor?", options: ["parent()", "base()", "this()", "super()"], answer: 3 },
      { question: "How do constructor functions share methods?", options: ["Via prototype", "Via CSS grid", "Via try-catch", "Via forms"], answer: 0 },
      { question: "Which OOP concept hides internal object details?", options: ["Encapsulation", "Hoisting", "Delegation", "Propagation"], answer: 0 }
    ]
  },
  {
    id: "dom-async",
    title: "DOM & Error Handling",
    description: "Events, delegation, try-catch-finally, and async JS.",
    questions: [
      { question: "Which method attaches an event listener?", options: ["attachEvent()", "addEventListener()", "bindClick()", "onEvent()"], answer: 1 },
      { question: "Which block always runs in try-catch-finally?", options: ["try", "catch", "finally", "throw"], answer: 2 },
      { question: "Which keyword waits for a Promise in async functions?", options: ["wait", "defer", "pause", "await"], answer: 3 },
      { question: "Which built-in API makes async HTTP requests?", options: ["Fetch API", "Canvas API", "Box API", "Style API"], answer: 0 },
      { question: "What is event delegation?", options: ["Deleting an event", "Handling child events on a parent", "Blocking mouse clicks", "Pausing scripts"], answer: 1 }
    ]
  }
];

let currentTopic = null;
let currentIndex = 0;
let userAnswers = [];

const getEl = (id) => document.getElementById(id);
const topicSection = getEl("topic-section");
const quizSection = getEl("quiz-section");
const resultSection = getEl("result-section");
const topicList = getEl("topic-list");
const optionsList = getEl("options-container");
const errorMsg = getEl("error-message");
const homeBtn = getEl("home-btn");
const nextBtn = getEl("next-btn");

const showView = (section) => {
  topicSection.classList.add("hidden");
  quizSection.classList.add("hidden");
  resultSection.classList.add("hidden");
  section.classList.remove("hidden");
  homeBtn.classList.toggle("hidden", section === topicSection);
  document.body.classList.toggle("quiz-fullpage", section === quizSection);
};

const renderTopics = () => {
  topicList.innerHTML = "";
  for (let i = 0; i < quizTopics.length; i += 1) {
    const t = quizTopics[i];
    const card = document.createElement("article");
    card.className = "topic-card";
    card.dataset.id = t.id;
    card.innerHTML = `<h3>${t.title}</h3><p>${t.description}</p><span class="topic-meta">${t.questions.length} Questions</span>`;
    topicList.appendChild(card);
  }
};

const renderQuestion = () => {
  const q = currentTopic.questions[currentIndex];
  const total = currentTopic.questions.length;
  getEl("topic-label").textContent = currentTopic.title;
  getEl("question-counter").textContent = `Question ${currentIndex + 1} of ${total}`;
  getEl("progress-bar").style.width = `${((currentIndex + 1) / total) * 100}%`;
  getEl("question-text").textContent = q.question;
  errorMsg.classList.add("hidden");
  optionsList.innerHTML = "";

  for (let i = 0; i < q.options.length; i += 1) {
    const label = document.createElement("label");
    label.className = "option-label";
    const radio = document.createElement("input");
    radio.type = "radio";
    radio.name = "quiz-option";
    radio.value = String(i);
    const span = document.createElement("span");
    span.textContent = q.options[i];
    label.append(radio, span);
    optionsList.appendChild(label);
  }
  nextBtn.textContent = currentIndex < total - 1 ? "Next Question" : "Finish Quiz";
};

const drawScore = (score, total) => {
  const canvas = getEl("score-canvas");
  const ctx = canvas.getContext("2d");
  const ratio = score / total;
  const cx = canvas.width / 2;
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.lineWidth = 12;

  ctx.beginPath();
  ctx.arc(cx, cx, 54, 0, Math.PI * 2);
  ctx.strokeStyle = "#e7e5e4";
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(cx, cx, 54, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * ratio);
  ctx.strokeStyle = ratio >= 0.6 ? "#15803d" : "#0f766e";
  ctx.stroke();

  ctx.fillStyle = "#1c1917";
  ctx.font = "bold 22px Georgia, serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(`${Math.round(ratio * 100)}%`, cx, cx);
};

const showResults = () => {
  let score = 0;
  const questions = currentTopic.questions;
  const reviewList = getEl("review-list");
  reviewList.innerHTML = "";

  for (let i = 0; i < questions.length; i += 1) {
    const q = questions[i];
    const ok = userAnswers[i] === q.answer;
    if (ok) score += 1;
    const item = document.createElement("li");
    item.className = `review-item ${ok ? "correct" : "incorrect"}`;
    const title = document.createElement("p");
    title.className = "review-question";
    title.textContent = `${i + 1}. ${q.question}`;
    const info = document.createElement("p");
    info.textContent = ok
      ? `Your answer: ${q.options[userAnswers[i]]} (Correct)`
      : `Your answer: ${q.options[userAnswers[i]]} | Correct: ${q.options[q.answer]}`;
    item.append(title, info);
    reviewList.appendChild(item);
  }

  const pct = Math.round((score / questions.length) * 100);
  getEl("result-topic").textContent = `Topic: ${currentTopic.title}`;
  getEl("score-text").textContent = `Score: ${score} / ${questions.length}`;
  getEl("feedback-text").textContent = pct >= 75 ? "Great score!" : pct >= 50 ? "Good effort!" : "Keep practicing!";
  drawScore(score, questions.length);
  showView(resultSection);
};

const startQuiz = (id) => {
  currentTopic = quizTopics.find((t) => t.id === id);
  if (!currentTopic) return;
  currentIndex = 0;
  userAnswers = [];
  showView(quizSection);
  renderQuestion();
};

topicList.addEventListener("click", (e) => {
  const card = e.target.closest(".topic-card");
  if (card) startQuiz(card.dataset.id);
});

optionsList.addEventListener("change", (e) => {
  if (e.target.type !== "radio") return;
  optionsList.querySelectorAll(".option-label").forEach((el) => el.classList.remove("selected"));
  e.target.closest(".option-label").classList.add("selected");
  errorMsg.classList.add("hidden");
});

nextBtn.addEventListener("click", () => {
  try {
    const checked = optionsList.querySelector('input[name="quiz-option"]:checked');
    if (!checked) throw new Error("Please choose an answer first.");
    userAnswers[currentIndex] = Number(checked.value);
    if (currentIndex < currentTopic.questions.length - 1) {
      currentIndex += 1;
      renderQuestion();
    } else {
      showResults();
    }
  } catch (err) {
    errorMsg.textContent = err.message;
    errorMsg.classList.remove("hidden");
  }
});

const goHome = () => { currentTopic = null; showView(topicSection); };
getEl("retry-btn").addEventListener("click", () => currentTopic && startQuiz(currentTopic.id));
getEl("new-topic-btn").addEventListener("click", goHome);
homeBtn.addEventListener("click", goHome);

renderTopics();
showView(topicSection);
