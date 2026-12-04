"use strict";

class QuizError extends Error {
  constructor(message) {
    super(message);
    this.name = "QuizError";
  }
}

const quizTopics = [
  {
    id: "html-css",
    title: "HTML5 & CSS3",
    description: "Semantic tags, forms, Flexbox, CSS Grid, and media queries.",
    questions: [
      { question: "Which HTML5 element is used to define navigation links?", options: ["<section>", "<nav>", "<header>", "<aside>"], correctIndex: 1 },
      { question: "Which CSS property is used to create a flexible box layout?", options: ["display: block", "display: grid", "display: flex", "position: relative"], correctIndex: 2 },
      { question: "How do you declare a CSS custom property (variable)?", options: ["--main-color: #0f766e;", "$main-color: #0f766e;", "@main-color: #0f766e;", "var(main-color): #0f766e;"], correctIndex: 0 },
      { question: "Which HTML attribute stores custom data private to the page?", options: ["meta-*", "custom-*", "info-*", "data-*"], correctIndex: 3 },
      { question: "Which CSS rule makes a design adapt to different screen widths?", options: ["@keyframes", "@media", "@import", "@font-face"], correctIndex: 1 }
    ]
  },
  {
    id: "js-basics",
    title: "JavaScript Fundamentals",
    description: "Variables, strict mode, closures, operators, and ES6 syntax.",
    questions: [
      { question: "Which keyword declares a block-scoped variable whose value cannot be reassigned?", options: ["var", "let", "const", "static"], correctIndex: 2 },
      { question: "What does \"use strict\"; do in JavaScript?", options: ["Enables stricter parsing and error handling", "Loads external CSS files", "Converts JavaScript into HTML", "Stops all loops from running"], correctIndex: 0 },
      { question: "Which syntax is a template literal in ES6?", options: ["'Hello ' + name", "\"Hello name\"", "`Hello ${name}`", "(Hello name)"], correctIndex: 2 },
      { question: "What is a closure in JavaScript?", options: ["A loop that never terminates", "A function that remembers variables from its outer scope", "A method to close the browser tab", "An HTML tag without a closing slash"], correctIndex: 1 },
      { question: "Which operator checks both value and data type equality?", options: ["=", "==", "===", "!="], correctIndex: 2 }
    ]
  },
  {
    id: "oop-js",
    title: "OOP in JavaScript",
    description: "Classes, constructors, inheritance, encapsulation, and prototypes.",
    questions: [
      { question: "Which method is automatically called when creating a new ES6 class instance?", options: ["init()", "constructor()", "create()", "render()"], correctIndex: 1 },
      { question: "Which keyword allows a class to inherit from another class?", options: ["inherits", "implements", "extends", "prototype"], correctIndex: 2 },
      { question: "In a child class constructor, what function calls the parent class constructor?", options: ["parent()", "base()", "this()", "super()"], correctIndex: 3 },
      { question: "What OOP concept bundles data and methods together while hiding internal details?", options: ["Encapsulation", "Hoisting", "Delegation", "Propagation"], correctIndex: 0 },
      { question: "How are shared methods inherited by objects created with a constructor function?", options: ["Using the prototype object", "Using the CSS box model", "Using try-catch blocks", "Using HTML forms"], correctIndex: 0 }
    ]
  },
  {
    id: "dom-async",
    title: "DOM & Error Handling",
    description: "DOM events, delegation, try-catch-finally, and async JS.",
    questions: [
      { question: "Which method attaches an event handler to a DOM element?", options: ["attachEventListener()", "addEventListener()", "bindClick()", "onEvent()"], correctIndex: 1 },
      { question: "What is event delegation?", options: ["Deleting an event from memory", "Handling child events using a single listener on a parent element", "Blocking all mouse clicks on a page", "Running JavaScript before HTML loads"], correctIndex: 1 },
      { question: "Which block in try-catch-finally always runs regardless of whether an error occurred?", options: ["try", "catch", "finally", "throw"], correctIndex: 2 },
      { question: "Which keyword pauses an async function until a Promise settles?", options: ["wait", "defer", "pause", "await"], correctIndex: 3 },
      { question: "Which built-in browser API is commonly used to make asynchronous HTTP requests?", options: ["Fetch API", "Canvas API", "Box Model API", "Style API"], correctIndex: 0 }
    ]
  }
];

class Quiz {
  constructor(topic) {
    this.topic = topic;
    this.questions = topic.questions;
    this.index = 0;
    this.answers = [];
  }

  current() {
    return this.questions[this.index];
  }

  hasNext() {
    return this.index < this.questions.length - 1;
  }

  calculateScore() {
    let score = 0;
    for (let i = 0; i < this.questions.length; i += 1) {
      if (this.answers[i] === this.questions[i].correctIndex) {
        score += 1;
      }
    }
    return score;
  }
}

const byId = (id) => document.getElementById(id);

const makeEl = (tag, className, text) => {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
};

let activeQuiz = null;
const topicSection = byId("topic-section");
const quizSection = byId("quiz-section");
const resultSection = byId("result-section");
const topicListEl = byId("topic-list");
const optionsEl = byId("options-container");
const errorEl = byId("error-message");
const homeBtn = byId("home-btn");
const nextBtn = byId("next-btn");

const showSection = (target) => {
  topicSection.classList.add("hidden");
  quizSection.classList.add("hidden");
  resultSection.classList.add("hidden");
  target.classList.remove("hidden", "fade-in");
  void target.offsetWidth;
  target.classList.add("fade-in");
  homeBtn.classList.toggle("hidden", target === topicSection);
  document.body.classList.toggle("quiz-fullpage", target === quizSection);
};

const renderTopics = () => {
  topicListEl.innerHTML = "";
  for (let i = 0; i < quizTopics.length; i += 1) {
    const { id, title, description, questions } = quizTopics[i];
    const card = makeEl("article", "topic-card");
    card.dataset.topicId = id;
    card.tabIndex = 0;
    card.setAttribute("role", "button");
    card.append(
      makeEl("h3", "", title),
      makeEl("p", "", description),
      makeEl("span", "topic-meta", `${questions.length} Questions`)
    );
    topicListEl.appendChild(card);
  }
};

const renderQuestion = () => {
  const { question, options } = activeQuiz.current();
  const total = activeQuiz.questions.length;
  const num = activeQuiz.index + 1;

  byId("active-topic-label").textContent = activeQuiz.topic.title;
  byId("question-counter").textContent = `Question ${num} of ${total}`;
  byId("progress-bar").style.width = `${(num / total) * 100}%`;
  byId("question-text").textContent = question;
  errorEl.classList.add("hidden");
  optionsEl.innerHTML = "";

  for (let i = 0; i < options.length; i += 1) {
    const label = makeEl("label", "option-label");
    const radio = makeEl("input");
    radio.type = "radio";
    radio.name = "quiz-option";
    radio.value = String(i);
    label.append(radio, makeEl("span", "", options[i]));
    optionsEl.appendChild(label);
  }

  nextBtn.textContent = activeQuiz.hasNext() ? "Next Question" : "Finish Quiz";
};

const drawScoreCanvas = (score, total) => {
  const canvas = byId("score-canvas");
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const cx = canvas.width / 2;
  const cy = canvas.height / 2;
  const ratio = total > 0 ? score / total : 0;

  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.lineWidth = 14;

  ctx.beginPath();
  ctx.arc(cx, cy, 62, 0, Math.PI * 2);
  ctx.strokeStyle = "#e7e5e4";
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(cx, cy, 62, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * ratio);
  ctx.strokeStyle = ratio >= 0.6 ? "#15803d" : "#0f766e";
  ctx.lineCap = "round";
  ctx.stroke();

  ctx.fillStyle = "#1c1917";
  ctx.font = "bold 24px Georgia, serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(`${Math.round(ratio * 100)}%`, cx, cy);
};

const renderResults = () => {
  const score = activeQuiz.calculateScore();
  const total = activeQuiz.questions.length;
  const pct = Math.round((score / total) * 100);
  const reviewList = byId("review-list");

  byId("result-topic-name").textContent = `Topic: ${activeQuiz.topic.title}`;
  byId("score-text").textContent = `Score: ${score} / ${total}`;
  byId("feedback-text").textContent = pct >= 80
    ? "Great score! You got most of these right."
    : pct >= 60
      ? "Good effort. Check the missed answers below."
      : "Keep practicing and try this topic again.";

  drawScoreCanvas(score, total);
  reviewList.innerHTML = "";

  for (let i = 0; i < total; i += 1) {
    const q = activeQuiz.questions[i];
    const picked = activeQuiz.answers[i];
    const ok = picked === q.correctIndex;
    const item = makeEl("li", `review-item ${ok ? "correct" : "incorrect"}`);
    const detail = ok
      ? `Your answer: ${q.options[picked]} (Correct)`
      : `Your answer: ${q.options[picked]} | Correct answer: ${q.options[q.correctIndex]}`;
    item.append(makeEl("p", "review-question", `${i + 1}. ${q.question}`), makeEl("p", "review-detail", detail));
    reviewList.appendChild(item);
  }

  showSection(resultSection);
};

const startQuiz = (topicId) => {
  const topic = quizTopics.find((item) => item.id === topicId);
  if (!topic) return;
  activeQuiz = new Quiz(topic);
  showSection(quizSection);
  renderQuestion();
};

topicListEl.addEventListener("click", (event) => {
  const card = event.target.closest(".topic-card");
  if (card) startQuiz(card.dataset.topicId);
});

topicListEl.addEventListener("keydown", (event) => {
  const card = event.target.closest(".topic-card");
  if (card && (event.key === "Enter" || event.key === " ")) {
    event.preventDefault();
    startQuiz(card.dataset.topicId);
  }
});

optionsEl.addEventListener("change", (event) => {
  if (event.target.type !== "radio") return;
  optionsEl.querySelectorAll(".option-label").forEach((el) => el.classList.remove("selected"));
  event.target.closest(".option-label").classList.add("selected");
  errorEl.classList.add("hidden");
});

nextBtn.addEventListener("click", () => {
  if (!activeQuiz) return;
  try {
    const checked = optionsEl.querySelector('input[name="quiz-option"]:checked');
    if (!checked) throw new QuizError("Please choose an answer first.");
    activeQuiz.answers[activeQuiz.index] = Number(checked.value);
    if (activeQuiz.hasNext()) {
      activeQuiz.index += 1;
      renderQuestion();
    } else {
      renderResults();
    }
  } catch (error) {
    errorEl.textContent = error.message;
    errorEl.classList.remove("hidden");
  } finally {
    nextBtn.blur();
  }
});

const goHome = () => {
  activeQuiz = null;
  showSection(topicSection);
};

byId("retry-btn").addEventListener("click", () => activeQuiz && startQuiz(activeQuiz.topic.id));
byId("new-topic-btn").addEventListener("click", goHome);
homeBtn.addEventListener("click", goHome);

renderTopics();
showSection(topicSection);
