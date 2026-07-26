import "./style.css";
import "@fortawesome/fontawesome-free/css/all.min.css";
const programEl = document.querySelector("#Programming");
const mathematicsEl = document.querySelector("#Mathematics");
const question5 = document.querySelector("#Question5");
const question10 = document.querySelector("#Question10");
const question15 = document.querySelector("#Question15");
const question20 = document.querySelector("#Question20");
const question25 = document.querySelector("#Question25");
const startQuiz = document.querySelector("#Start");
const timer = document.querySelector("#countdown");
const configPage = document.querySelector("#configpage");
const quizPage = document.querySelector("#quizpage");
const questionEl = document.querySelector("#Question");
const progress = document.querySelector("#progress");
const resultPage = document.querySelector("#resultPage");
const scoreEl = document.querySelector("#score");
const totalQuestionsEl = document.querySelector("#totalQuestions");
const tryAgain = document.querySelector("#tryAgain");
let score = 0;
let quizQuestions = [];
let currentQuestion = 0;
const option1 = document.querySelector("#option1");
const option2 = document.querySelector("#option2");
const option3 = document.querySelector("#option3");
const option4 = document.querySelector("#option4");
let category = "programming";
let questionNumbers = 10;
let countDown = 15;
timer.innerText = countDown;

const interval = setInterval(() => {
  countDown--;
  timer.innerText = countDown;

  if (countDown === 0) {
    clearInterval(interval);
  }
}, 1000);

programEl.addEventListener("click", () => {
  category = "programming";
  programEl.classList.add("bg-violet-200");
  programEl.classList.add("text-violet-600");
  mathematicsEl.classList.remove("bg-violet-200");
  mathematicsEl.classList.remove("text-violet-600");
});

mathematicsEl.addEventListener("click", () => {
  category = "mathematics";
  programEl.classList.remove("bg-violet-100");
  programEl.classList.remove("text-violet-700");
  mathematicsEl.classList.add("bg-violet-200");
  mathematicsEl.classList.add("text-violet-600");
});


const buttons = [question5, question10, question15, question20, question25];

buttons.forEach((btn) => {
  btn.addEventListener("click", () => {
    questionNumbers = Number(btn.innerText);
    console.log(questionNumbers);
    buttons.forEach((b) => {
      b.classList.remove("bg-violet-200", "text-violet-600");
    });

    btn.classList.add("bg-violet-200", "text-violet-600");

  });
});

function showQuestion() {
  const question = quizQuestions[currentQuestion];

  answered = false;
  nextBtn.disabled = true;

  questionEl.innerText = question.question;

  progress.innerText = `${currentQuestion + 1} of ${quizQuestions.length} Questions`;

  options.forEach((btn, index) => {
    btn.innerHTML = question.options[index];

    btn.className =
      "border border-violet-300 rounded-lg text-left px-5 py-4 hover:bg-violet-100 transition";

    btn.disabled = false;

    btn.onclick = () => checkAnswer(index);
  });
}
startQuiz.addEventListener("click", () => {
  configPage.classList.add("hidden");
  quizPage.classList.remove("hidden");

  const selectedCategory = questions.find((item) => item.category === category);

  console.log(category);
  console.log(questionNumbers);
  console.log(selectedCategory);

  quizQuestions = selectedCategory.questions.slice(0, questionNumbers);

  console.log(quizQuestions);

  currentQuestion = 0;
  showQuestion();
});
const nextBtn = document.querySelector("#nextBtn");
nextBtn.addEventListener("click", () => {
  if (!answered) return;

  currentQuestion++;

  if (currentQuestion < quizQuestions.length) {
    showQuestion();
  } else {
    quizPage.classList.add("hidden");
    resultPage.classList.remove("hidden");

    scoreEl.innerText = score;
    totalQuestionsEl.innerText = quizQuestions.length;
  }
});
tryAgain.addEventListener("click", () => {
  location.reload();
  if (selectedOption === question.correctAnswer) {
    score++;
  }
});
let answered = false;

answered = false;
nextBtn.disabled = true;

const options = [option1, option2, option3, option4];
function checkAnswer(index) {
  if (answered) return;

  answered = true;
  nextBtn.disabled = false;

  const question = quizQuestions[currentQuestion];

  options.forEach((btn) => (btn.disabled = true));

  if (index === question.correctAnswer) {
    score++;

    options[index].classList.add(
      "bg-green-100",
      "border-green-500",
      "text-green-700",
    );

    options[index].innerHTML +=
      ' <i class="fa-solid fa-circle-check float-right"></i>';
  } else {
    options[index].classList.add(
      "bg-red-100",
      "border-red-500",
      "text-red-700",
    );

    options[index].innerHTML +=
      ' <i class="fa-solid fa-circle-xmark float-right"></i>';

    options[question.correctAnswer].classList.add(
      "bg-green-100",
      "border-green-500",
      "text-green-700",
    );

    options[question.correctAnswer].innerHTML +=
      ' <i class="fa-solid fa-circle-check float-right"></i>';
  }
}

const questions = [
  {
    category: "programming",
    questions: [
      {
        question: "What does HTML stand for?",
        options: [
          "Hyper Text Pre Processor",
          "Hyper Text Markup Language",
          "Hyper Text Multiple Language",
          "Hyper Tool Multi Language",
        ],
        correctAnswer: 1,
      },
      {
        question:
          "Which of the following is a correct way to declare a variable in JavaScript?",
        options: [
          "var x = 10;",
          "variable x = 10;",
          "int x = 10;",
          "let 10 = x;",
        ],
        correctAnswer: 0,
      },
      {
        question: "How do you write comment in Python?",
        options: [
          "// This is a comment",
          "# This is a comment",
          "/* This is a comment */",
          "<!-- This is a comment -->",
        ],
        correctAnswer: 1,
      },
      {
        question: "What does CSS stand for?",
        options: [
          "Cascading Style Sheets",
          "Colorful Style Sheets",
          "Computer Style Sheets",
          "Cascading Simple Sheets",
        ],
        correctAnswer: 0,
      },
      {
        question: "In JavaScript, how do you create a function?",
        options: [
          "create function myFunction()",
          "def function myFunction()",
          "func myFunction()",
          "function myFunction()",
        ],
        correctAnswer: 3,
      },
      {
        question: "What does the 'typeof' operator do in JavaScript?",
        options: [
          "Checks the type of a variable",
          "Declares a variable",
          "Assigns a value to a variable",
          "Converts a variable to another type",
        ],
        correctAnswer: 0,
      },
      {
        question: "In C, how do you define a function?",
        options: [
          "function myFunction()",
          "def myFunction()",
          "void myFunction()",
          "func myFunction()",
        ],
        correctAnswer: 2,
      },
      {
        question: "Which of the following is a characteristic of Python?",
        options: [
          "Compiled language",
          "Dynamic typing",
          "Low-level language",
          "Static typing",
        ],
        correctAnswer: 1,
      },
      {
        question: "Which language is used for Android development?",
        options: ["Python", "Java", "JavaScript", "C++"],
        correctAnswer: 1,
      },
      {
        question:
          "What is the purpose of the 'forEach()' method in JavaScript?",
        options: [
          "Removes duplicate elements from an array",
          "Filters elements in an array",
          "Sorts an array",
          "Iterates through each element in an array",
        ],
        correctAnswer: 3,
      },
      {
        question: "What does the 'return' keyword do in a function?",
        options: [
          "Ends the function and returns a value",
          "Continues the function",
          "Exits the function without value",
          "Ends the program execution",
        ],
        correctAnswer: 0,
      },
      {
        question: "Which of the following is NOT a semantic HTML element?",
        options: ["<header>", "<footer>", "<div>", "<article>"],
        correctAnswer: 2,
      },
      {
        question: "What is the primary purpose of a 'for' loop in programming?",
        options: [
          "Repeat code for a specified number of times",
          "Repeat code until a condition is true",
          "Define a function",
          "Evaluate conditions in the loop",
        ],
        correctAnswer: 0,
      },
      {
        question: "Which data structure is ideal for LIFO (Last In First Out)?",
        options: ["Queue", "Stack", "Linked list", "Array"],
        correctAnswer: 1,
      },
      {
        question:
          "Which command is used in Git to store changes in the repository?",
        options: ["git commit", "git push", "git pull", "git add"],
        correctAnswer: 0,
      },
      {
        question: "What does the 'map()' function do in JavaScript?",
        options: [
          "Sorts an array",
          "Filters out items",
          "Creates a new array",
          "Modifies the original array",
        ],
        correctAnswer: 2,
      },
      {
        question: "What is an IDE?",
        options: [
          "An Integrated Development Environment",
          "A function for code execution",
          "An interpreter",
          "An input method for writing code",
        ],
        correctAnswer: 0,
      },
      {
        question:
          "Which of the following is a feature of object-oriented programming?",
        options: [
          "Encapsulation",
          "Modularity",
          "Recursion",
          "Memory Management",
        ],
        correctAnswer: 0,
      },
      {
        question: "What does SQL stand for?",
        options: [
          "Simple Question Language",
          "Systematic Query Language",
          "Standard Question Language",
          "Structured Query Language",
        ],
        correctAnswer: 3,
      },
      {
        question: "Which of these is an example of a non-relational database?",
        options: ["MongoDB", "MySQL", "PostgreSQL", "Oracle"],
        correctAnswer: 0,
      },
      {
        question: "How do you write comment in CSS?",
        options: [
          "// This is a comment",
          "/* This is a comment */",
          "# This is a comment",
          "<!-- This is a comment -->",
        ],
        correctAnswer: 1,
      },
      {
        question:
          "Which of the following algorithms is used to sort an array by comparing elements?",
        options: ["Bubble sort", "Insertion sort", "Quick sort", "Merge sort"],
        correctAnswer: 0,
      },
      {
        question: "What does the 'finally' block in Java do?",
        options: [
          "Handles all exceptions",
          "Attempts to handle runtime exceptions",
          "Executes code after try-catch",
          "Defines execution start point",
        ],
        correctAnswer: 2,
      },
      {
        question:
          "Which data structure is best for searching elements quickly?",
        options: ["Binary search tree", "Array", "Linked list", "Queue"],
        correctAnswer: 0,
      },
      {
        question: "What is the correct syntax for a JavaScript if statement?",
        options: [
          "if (condition) {}",
          "if condition {}",
          "if {} else",
          "if {condition}",
        ],
        correctAnswer: 0,
      },
    ],
  },
  {
    category: "mathematics",
    questions: [
      {
        question: "What is the square root of 144?",
        options: ["10", "11", "12", "13"],
        correctAnswer: 2,
      },
      {
        question: "What is 15 × 13?",
        options: ["180", "185", "195", "200"],
        correctAnswer: 2,
      },
      {
        question: "What is the value of 8³?",
        options: ["512", "216", "256", "128"],
        correctAnswer: 0,
      },
      {
        question: "What is 48 ÷ 6?",
        options: ["7", "8", "9", "10"],
        correctAnswer: 1,
      },
      {
        question: "What is the value of 3 + 5 × 4?",
        options: ["20", "22", "24", "23"],
        correctAnswer: 3,
      },
      {
        question: "What is the sum of the angles in a triangle?",
        options: ["180°", "360°", "90°", "270°"],
        correctAnswer: 0,
      },
      {
        question:
          "What is the perimeter of a square with a side length of 4 cm?",
        options: ["12 cm", "16 cm", "20 cm", "24 cm"],
        correctAnswer: 1,
      },
      {
        question: "What is 11²?",
        options: ["121", "131", "141", "111"],
        correctAnswer: 0,
      },
      {
        question: "What is 9 × 12?",
        options: ["105", "110", "108", "120"],
        correctAnswer: 2,
      },
      {
        question: "What is the value of 16 ÷ 4?",
        options: ["2", "3", "4", "5"],
        correctAnswer: 2,
      },
      {
        question: "What is 25% of 200?",
        options: ["30", "40", "50", "60"],
        correctAnswer: 2,
      },
      {
        question:
          "What is the area of a rectangle with length 5 cm and width 8 cm?",
        options: ["40 cm²", "50 cm²", "55 cm²", "60 cm²"],
        correctAnswer: 0,
      },
      {
        question: "What is the value of 10 ÷ 2 + 3?",
        options: ["8", "7", "9", "6"],
        correctAnswer: 0,
      },
      {
        question: "What is 3 × 7 + 2?",
        options: ["20", "21", "22", "23"],
        correctAnswer: 3,
      },
      {
        question: "What is the greatest common divisor (GCD) of 24 and 36?",
        options: ["4", "6", "8", "12"],
        correctAnswer: 3,
      },
      {
        question: "What is the least common multiple (LCM) of 6 and 8?",
        options: ["24", "32", "48", "56"],
        correctAnswer: 0,
      },
      {
        question: "What is the value of 2³ × 3?",
        options: ["12", "15", "18", "24"],
        correctAnswer: 3,
      },
      {
        question: "What is the value of 10 × (5 + 3)?",
        options: ["80", "70", "60", "50"],
        correctAnswer: 0,
      },
      {
        question: "What is the value of 14 × 14?",
        options: ["186", "196", "206", "216"],
        correctAnswer: 1,
      },
      {
        question: "What is the sum of the first 10 positive integers?",
        options: ["50", "55", "60", "65"],
        correctAnswer: 1,
      },
      {
        question: "What is 12 × 15?",
        options: ["150", "160", "170", "180"],
        correctAnswer: 3,
      },
      {
        question:
          "What is the area of a circle with a radius of 3 cm? (Use π = 3.14)",
        options: ["28.26 cm²", "31.42 cm²", "36.14 cm²", "39.14 cm²"],
        correctAnswer: 0,
      },
      {
        question: "What is the value of (8 + 2) × 3?",
        options: ["30", "32", "34", "28"],
        correctAnswer: 0,
      },
      {
        question: "What is the value of 50% of 80?",
        options: ["30", "35", "40", "45"],
        correctAnswer: 2,
      },
      {
        question: "What is the value of 25 ÷ 5 × 3?",
        options: ["12", "15", "18", "20"],
        correctAnswer: 1,
      },
    ],
  },
];
