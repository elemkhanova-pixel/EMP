const questions = [
  {
    question: "Какой блок обведён?",
    image: "img/КТ_детектор.png",
    options: ["Коллиматор", "Инвертор", "Детектор", "Генератор"],
    correct: 2,
  },
  {
    question:
      "Преобразование рентгеновских лучей в данные аналогового сигнала.О каком блоке идёт речь? ",
    options: [
      "Детектор",
      "Рентгеновская трубка",
      "Теплообменник",
      "Блок предохранителей",
    ],
    correct: 0,
  },
  {
    question: "Какой блок обведён?",
    image: "img/КТ_инвертор.png",
    options: [
      "Теплообменник",
      "Лазерная разметка",
      "Инвертор",
      "Блок предохранителей",
    ],
    correct: 2,
  },
  {
    question: "Какой блок обведён?",
    image: "img/КТ_коллиматор.png",
    options: [
      "Коллиматор",
      "Охлаждение детектора",
      "Датчик температуры",
      "Инвертор",
    ],
    correct: 0,
  },
  {
    question:
      "Что используется для обеспечения рентгеновской трубки энергией для генерации излучения?",
    options: [
      "Охлажденние детектора",
      "Рентгеновская трубка",
      "Генератор высоких частот",
      "Инвертор",
    ],
    correct: 2,
  },
  {
    question: "Что задаёт ширину рентгеновского пучка?",
    options: [
      "Детектор",
      "Коллиматор",
      "Рентгеновская трубка",
      "Теплообменник",
    ],
    correct: 1,
  },
  {
    question: "Какой блок обведён?",
    image: "img/КТ_рентгеновская_трубка.png",
    options: [
      "Коллиматор",
      "Детектор",
      "Блок предохранителей",
      "Рентгеновская трубка",
    ],
    correct: 3,
  },
  {
    question:
      "Какое устройство, предназначенное для защиты электрических цепей от перегрузок, коротких замыканий и других нештатных ситуаций?",
    options: [
      "Детектор",
      "Генератор высоких частот",
      "Коллиматор",
      "Блок предохранителей",
    ],
    correct: 3,
  },
  {
    question:
      "Что используется для управления нитью накала, вращающимся анодом и высоким напряжением?",
    options: [
      "Коллиматор",
      "Блок предохранителей",
      "Инвертор",
      "Теплообменник",
    ],
    correct: 2,
  },
  {
    question: "Какой блок обведён?",
    image: "img/КТ_теплообменник.png",
    options: ["Инвертор", "Теплообменник", "Детектор", "Рентгеновская трубка"],
    correct: 1,
  },
  {
    question: "Какое напряжение используется на рентгеновской трубки?",
    options: ["10-40", "40-80", "80-140", "100-200"],
    correct: 2,
  },
  {
    question: "Источник рентгеновского излучения",
    options: [
      "Детектор",
      "Рентгеновская трубка",
      "Коллиматор",
      "Блок предохранителей",
    ],
    correct: 1,
  },
  {
    question: "Какая система обеспечивает точное позиционирование пациента?",
    options: ["Стол пациента", "Лазерная разметка", "Генератор", "Инвертор"],
    correct: 1,
  },
  {
    question: "Какое устройство, предотвращает перегрев рентгеновской трубки,?",
    options: [
      "Рентгеновская трубка",
      "Теплообменник",
      "Коллиматор",
      "Детектор",
    ],
    correct: 1,
  },
  {
    question:
      "Что используется для обеспечения рентгеновской трубки энергией для генерации излучения?",
    options: ["Блок предохранителей", "Инвертор", "Генератор", "Детектор"],
    correct: 2,
  },
];

const testContainer = document.getElementById("test-container");
const submitBtn = document.getElementById("submit-btn");
const resultsDiv = document.getElementById("results");

function renderQuestions() {
  questions.forEach((q, index) => {
    const questionDiv = document.createElement("div");
    questionDiv.className = "question";

    let imageHTML = "";
    if (q.image) {
      imageHTML = `
                <div class="image-container">
                    <img src="${q.image}" alt="Иллюстрация к вопросу" class="question-image">
                </div>
            `;
    }

    questionDiv.innerHTML = `
            <div class="question-text">${index + 1}. ${q.question}</div>
            ${imageHTML}
            <div class="options">
                ${q.options
                  .map(
                    (option, optIndex) => `
                    <label class="option">
                        <input type="radio" name="question-${index}" value="${optIndex}">
                        ${option}
                    </label>
                `,
                  )
                  .join("")}
            </div>
        `;

    testContainer.appendChild(questionDiv);
  });
}

function renderQuestions() {
  questions.forEach((q, index) => {
    const questionDiv = document.createElement("div");
    questionDiv.className = "question";

    let imageHTML = "";
    if (q.image) {
      imageHTML = `
                <div class="image-container">
                    <img src="${q.image}" alt="Иллюстрация к вопросу" class="question-image">
                </div>
            `;
    }

    questionDiv.innerHTML = `
            <div class="question-text">${index + 1}. ${q.question}</div>
            ${imageHTML}
            <div class="options">
                ${q.options
                  .map(
                    (option, optIndex) => `
                    <label class="option">
                        <input type="radio" name="question-${index}" value="${optIndex}">
                        ${option}
                    </label>
                `,
                  )
                  .join("")}
            </div>
        `;

    testContainer.appendChild(questionDiv);
  });
}

function calculateResults() {
  let score = 0;
  const totalQuestions = questions.length;

  questions.forEach((q, index) => {
    const selectedOption = document.querySelector(
      `input[name="question-${index}"]:checked`,
    );
    if (selectedOption && parseInt(selectedOption.value) === q.correct) {
      score++;
    }
  });

  const percentage = (score / totalQuestions) * 100;

  resultsDiv.innerHTML = `
        <h2>Результаты теста</h2>
        <p>Правильных ответов: ${score} из ${totalQuestions}</p>
        <p>Процент выполнения: ${percentage.toFixed(1)}%</p>
    `;

  if (percentage >= 80) {
    resultsDiv.style.color = "#27ae60"; // Зелёный — отлично
  } else if (percentage >= 60) {
    resultsDiv.style.color = "#f39c12"; // Оранжевый — хорошо
  } else {
    resultsDiv.style.color = "#e74c3c"; // Красный — нужно повторить
  }
}

submitBtn.addEventListener("click", () => {
  calculateResults();
  window.scrollTo({ top: 0, behavior: "smooth" });
});

document.addEventListener("DOMContentLoaded", () => {
  renderQuestions();
});
