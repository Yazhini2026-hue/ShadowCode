"use strict";


class QuizValidationError extends Error {
  constructor(message) {
    super(message);
    this.name = "QuizValidationError";
  }
}


const quizTopics = [
  {
    id: "html-css",
    title: "HTML5 & CSS3",
    description: "Test your knowledge of semantic tags, forms, Flexbox, and CSS Grid.",
    questions: [
      {
        question: "Which HTML5 element is used to define navigation links?",
        options: ["<section>", "<nav>", "<header>", "<aside>"],
        correctIndex: 1
      },
      {
        question: "Which CSS property is used to create a flexible box layout?",
        options: ["display: block", "display: grid", "display: flex", "position: relative"],
        correctIndex: 2
      },
      {
        question: "How do you declare a CSS custom property (variable)?",
        options: ["--main-color: #2563eb;", "$main-color: #2563eb;", "@main-color: #2563eb;", "var(main-color): #2563eb;"],
        correctIndex: 0
      },
      {
        question: "Which HTML attribute stores custom data private to the page?",
        options: ["meta-*", "custom-*", "info-*", "data-*"],
        correctIndex: 3
      },
      {
        question: "Which CSS rule makes a design adapt to different screen widths?",
        options: ["@keyframes", "@media", "@import", "@font-face"],
        correctIndex: 1
      }
    ]
  },
  {
    id: "js-basics",
    title: "JavaScript Fundamentals",
    description: "Variables, functions, scope, arrays, and ES6+ syntax.",
    questions: [
      {
        question: "Which keyword declares a block-scoped variable whose value cannot be reassigned?",
        options: ["var", "let", "const", "static"],
        correctIndex: 2
      },
      {
        question: "What does \"use strict\"; do in JavaScript?",
        options: [
          "Enables stricter parsing and error handling",
          "Loads external CSS files",
          "Converts JavaScript into HTML",
          "Stops all loops from running"
        ],
        correctIndex: 0
      },
      {
        question: "Which syntax is a template literal in ES6?",
        options: ["'Hello ' + name", "\"Hello name\"", "`Hello ${name}`", "(Hello name)"],
        correctIndex: 2
      },
      {
        question: "What is a closure in JavaScript?",
        options: [
          "A loop that never terminates",
          "A function that remembers variables from its outer scope",
          "A method to close the browser tab",
          "An HTML tag without a closing slash"
        ],
        correctIndex: 1
      },
      {
        question: "Which operator checks both value and data type equality?",
        options: ["=", "==", "===", "!="],
        correctIndex: 2
      }
    ]
  },
  {
    id: "oop-js",
    title: "OOP in JavaScript",
    description: "Classes, constructors, inheritance, and prototypes.",
    questions: [
      {
        question: "Which method is automatically called when creating a new ES6 class instance?",
        options: ["init()", "constructor()", "create()", "render()"],
        correctIndex: 1
      },
      {
        question: "Which keyword allows a class to inherit from another class?",
        options: ["inherits", "implements", "extends", "prototype"],
        correctIndex: 2
      },
      {
        question: "In a child class constructor, what function calls the parent class constructor?",
        options: ["parent()", "base()", "this()", "super()"],
        correctIndex: 3
      },
      {
        question: "What OOP concept bundles data and methods together while hiding internal details?",
        options: ["Encapsulation", "Hoisting", "Delegation", "Propagation"],
        correctIndex: 0
      },
      {
        question: "How are shared methods inherited by objects created with a constructor function?",
        options: ["Using the prototype object", "Using the CSS box model", "Using try-catch blocks", "Using HTML forms"],
        correctIndex: 0
      }
    ]
  },
  {
    id: "dom-async",
    title: "DOM & Error Handling",
    description: "Selecting elements, events, try-catch, and async basics.",
    questions: [
      {
        question: "Which method attaches an event handler to a DOM element?",
        options: ["attachEventListener()", "addEventListener()", "bindClick()", "onEvent()"],
        correctIndex: 1
      },
      {
        question: "What is event delegation?",
        options: [
          "Deleting an event from memory",
          "Handling child events using a single listener on a parent element",
          "Blocking all mouse clicks on a page",
          "Running JavaScript before HTML loads"
        ],
        correctIndex: 1
      },
      {
        question: "Which block in try-catch-finally always runs regardless of whether an error occurred?",
        options: ["try", "catch", "finally", "throw"],
        correctIndex: 2
      },
      {
        question: "Which keyword pauses an async function until a Promise settles?",
        options: ["wait", "defer", "pause", "await"],
        correctIndex: 3
      },
      {
        question: "Which built-in browser API is commonly used to make asynchronous HTTP requests?",
        options: ["Fetch API", "Canvas API", "Box Model API", "Style API"],
        correctIndex: 0
      }
    ]
  }
];

/* ES6 Class to manage quiz state and score calculation */
class QuizSession {
  constructor(topic) {
    this.topic = topic;
    this.questions = topic.questions;
    this.currentIndex = 0;
    this.selectedAnswers = [];
    this.score = 0;
  }

  getCurrentQuestion() {
    return this.questions[this.currentIndex];
  }

  recordAnswer(optionIndex) {
    this.selectedAnswers[this.currentIndex] = optionIndex;
  }

  hasNextQuestion() {
    return this.currentIndex < this.questions.length - 1;
  }

  moveToNext() {
    if (this.hasNextQuestion()) {
      this.currentIndex += 1;
      return true;
    }
    return false;
  }

  calculateScore() {
    let total = 0;
    for (let i = 0; i < this.questions.length; i += 1) {
      if (this.selectedAnswers[i] === this.questions[i].correctIndex) {
        total += 1;
      }
    }
    this.score = total;
    return total;
  }
}

/* Closure to hold the active quiz session */
const createQuizController = () => {
  let activeSession = null;

  return {
    start(topic) {
      activeSession = new QuizSession(topic);
      return activeSession;
    },
    getSession() {
      return activeSession;
    },
    reset() {
      activeSession = null;
    }
  };
};

const quizController = createQuizController();

/* DOM Element Selections */
const topicSection = document.getElementById("topic-section");
const quizSection = document.getElementById("quiz-section");
const resultSection = document.getElementById("result-section");

const topicListEl = document.getElementById("topic-list");
const homeBtn = document.getElementById("home-btn");

const activeTopicLabel = document.getElementById("active-topic-label");
const questionCounterEl = document.getElementById("question-counter");
const progressBarEl = document.getElementById("progress-bar");
const questionTextEl = document.getElementById("question-text");
const optionsContainerEl = document.getElementById("options-container");
const errorMessageEl = document.getElementById("error-message");
const nextBtn = document.getElementById("next-btn");

const resultTopicNameEl = document.getElementById("result-topic-name");
const scoreCanvas = document.getElementById("score-canvas");
const scoreTextEl = document.getElementById("score-text");
const feedbackTextEl = document.getElementById("feedback-text");
const reviewListEl = document.getElementById("review-list");
const retryBtn = document.getElementById("retry-btn");
const newTopicBtn = document.getElementById("new-topic-btn");

/* Helper to switch visible screen */
const showSection = (sectionToShow) => {
  topicSection.classList.add("hidden");
  quizSection.classList.add("hidden");
  resultSection.classList.add("hidden");

  sectionToShow.classList.remove("hidden");
  sectionToShow.classList.remove("fade-in");
  // Trigger reflow so animation plays again cleanly
  void sectionToShow.offsetWidth;
  sectionToShow.classList.add("fade-in");

  if (sectionToShow === topicSection) {
    homeBtn.classList.add("hidden");
  } else {
    homeBtn.classList.remove("hidden");
  }

  if (sectionToShow === quizSection) {
    document.body.classList.add("quiz-fullpage");
  } else {
    document.body.classList.remove("quiz-fullpage");
  }
};

/* Render topic cards from the quizTopics array */
const renderTopics = () => {
  topicListEl.innerHTML = "";

  for (let i = 0; i < quizTopics.length; i += 1) {
    const { id, title, description, questions } = quizTopics[i];

    const card = document.createElement("article");
    card.className = "topic-card";
    card.setAttribute("data-topic-id", id);
    card.setAttribute("tabindex", "0");
    card.setAttribute("role", "button");

    const heading = document.createElement("h3");
    heading.textContent = title;

    const desc = document.createElement("p");
    desc.textContent = description;

    const meta = document.createElement("span");
    meta.className = "topic-meta";
    meta.textContent = `${questions.length} Questions \u2192`;

    card.appendChild(heading);
    card.appendChild(desc);
    card.appendChild(meta);
    topicListEl.appendChild(card);
  }
};

/* Render the current question and its answer options */
const renderQuestion = () => {
  const session = quizController.getSession();
  if (!session) {
    return;
  }

  const currentQuestion = session.getCurrentQuestion();
  const { question, options } = currentQuestion;
  const totalQuestions = session.questions.length;
  const currentNumber = session.currentIndex + 1;

  activeTopicLabel.textContent = session.topic.title;
  questionCounterEl.textContent = `Question ${currentNumber} of ${totalQuestions}`;

  const progressPercent = (currentNumber / totalQuestions) * 100;
  progressBarEl.style.width = `${progressPercent}%`;

  questionTextEl.textContent = question;
  errorMessageEl.classList.add("hidden");
  errorMessageEl.textContent = "";

  // Clear previous options
  optionsContainerEl.innerHTML = "";

  for (let i = 0; i < options.length; i += 1) {
    const label = document.createElement("label");
    label.className = "option-label";
    label.setAttribute("data-option-index", String(i));

    const radio = document.createElement("input");
    radio.type = "radio";
    radio.name = "quiz-option";
    radio.value = String(i);

    const textSpan = document.createElement("span");
    textSpan.textContent = options[i];

    label.appendChild(radio);
    label.appendChild(textSpan);
    optionsContainerEl.appendChild(label);
  }

  if (session.hasNextQuestion()) {
    nextBtn.textContent = "Next Question";
  } else {
    nextBtn.textContent = "Finish Quiz";
  }
};

/* Draw circular score indicator on HTML5 Canvas */
const drawScoreCanvas = (score, total) => {
  const ctx = scoreCanvas.getContext("2d");
  if (!ctx) {
    return;
  }

  const width = scoreCanvas.width;
  const height = scoreCanvas.height;
  const centerX = width / 2;
  const centerY = height / 2;
  const radius = 62;
  const percentage = total > 0 ? score / total : 0;

  ctx.clearRect(0, 0, width, height);


  ctx.beginPath();
  ctx.arc(centerX, centerY, radius, 0, Math.PI * 2);
  ctx.strokeStyle = "#e2e8f0";
  ctx.lineWidth = 14;
  ctx.stroke();


  const startAngle = -Math.PI / 2;
  const endAngle = startAngle + Math.PI * 2 * percentage;

  ctx.beginPath();
  ctx.arc(centerX, centerY, radius, startAngle, endAngle);
  ctx.strokeStyle = percentage >= 0.6 ? "#15803d" : "#2563eb";
  ctx.lineWidth = 14;
  ctx.lineCap = "round";
  ctx.stroke();

  // Percentage text in center
  ctx.fillStyle = "#1e293b";
  ctx.font = "bold 24px Segoe UI, sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(`${Math.round(percentage * 100)}%`, centerX, centerY);
};

/* Render final score and answer review */
const renderResults = () => {
  const session = quizController.getSession();
  if (!session) {
    return;
  }

  const finalScore = session.calculateScore();
  const totalQuestions = session.questions.length;
  const percentage = Math.round((finalScore / totalQuestions) * 100);

  resultTopicNameEl.textContent = `Topic: ${session.topic.title}`;
  scoreTextEl.textContent = `Your Score: ${finalScore} / ${totalQuestions}`;

  if (percentage >= 80) {
    feedbackTextEl.textContent = "Excellent work! You have a strong grasp of this topic.";
  } else if (percentage >= 60) {
    feedbackTextEl.textContent = "Good job! Review any missed questions to master it.";
  } else {
    feedbackTextEl.textContent = "Keep practicing! Try the quiz again to improve your score.";
  }

  drawScoreCanvas(finalScore, totalQuestions);


  reviewListEl.innerHTML = "";
  for (let i = 0; i < session.questions.length; i += 1) {
    const q = session.questions[i];
    const userIndex = session.selectedAnswers[i];
    const isCorrect = userIndex === q.correctIndex;

    const item = document.createElement("li");
    item.className = isCorrect ? "review-item correct" : "review-item incorrect";

    const qText = document.createElement("p");
    qText.className = "review-question";
    qText.textContent = `${i + 1}. ${q.question}`;

    const answerDetail = document.createElement("p");
    answerDetail.className = "review-detail";
    const userAnswerText = q.options[userIndex];
    const correctAnswerText = q.options[q.correctIndex];

    if (isCorrect) {
      answerDetail.textContent = `Your answer: ${userAnswerText} (Correct)`;
    } else {
      answerDetail.textContent = `Your answer: ${userAnswerText} | Correct answer: ${correctAnswerText}`;
    }

    item.appendChild(qText);
    item.appendChild(answerDetail);
    reviewListEl.appendChild(item);
  }

  showSection(resultSection);
};


const startQuizByTopicId = (topicId) => {
  let chosenTopic = null;

  for (let i = 0; i < quizTopics.length; i += 1) {
    if (quizTopics[i].id === topicId) {
      chosenTopic = quizTopics[i];
      break;
    }
  }

  if (!chosenTopic) {
    return;
  }

  quizController.start(chosenTopic);
  showSection(quizSection);
  renderQuestion();
};


topicListEl.addEventListener("click", (event) => {
  const card = event.target.closest(".topic-card");
  if (!card) {
    return;
  }
  const topicId = card.dataset.topicId;
  startQuizByTopicId(topicId);
});

topicListEl.addEventListener("keydown", (event) => {
  if (event.key === "Enter" || event.key === " ") {
    const card = event.target.closest(".topic-card");
    if (!card) {
      return;
    }
    event.preventDefault();
    startQuizByTopicId(card.dataset.topicId);
  }
});


optionsContainerEl.addEventListener("change", (event) => {
  if (event.target.type !== "radio") {
    return;
  }

  const allLabels = optionsContainerEl.querySelectorAll(".option-label");
  for (let i = 0; i < allLabels.length; i += 1) {
    allLabels[i].classList.remove("selected");
  }

  const chosenLabel = event.target.closest(".option-label");
  if (chosenLabel) {
    chosenLabel.classList.add("selected");
  }

  errorMessageEl.classList.add("hidden");
});

nextBtn.addEventListener("click", () => {
  const session = quizController.getSession();
  if (!session) {
    return;
  }

  try {
    const checkedRadio = optionsContainerEl.querySelector('input[name="quiz-option"]:checked');
    if (!checkedRadio) {
      throw new QuizValidationError("Please select an answer before continuing.");
    }

    const chosenIndex = Number(checkedRadio.value);
    session.recordAnswer(chosenIndex);

    if (session.hasNextQuestion()) {
      session.moveToNext();
      renderQuestion();
    } else {
      renderResults();
    }
  } catch (error) {
    errorMessageEl.textContent = error.message;
    errorMessageEl.classList.remove("hidden");
  } finally {

    nextBtn.blur();
  }
});


retryBtn.addEventListener("click", () => {
  const session = quizController.getSession();
  if (!session) {
    return;
  }
  startQuizByTopicId(session.topic.id);
});


const returnToTopics = () => {
  quizController.reset();
  showSection(topicSection);
};

newTopicBtn.addEventListener("click", returnToTopics);
homeBtn.addEventListener("click", returnToTopics);


renderTopics();
showSection(topicSection);
