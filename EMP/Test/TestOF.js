const questions = [
  {
    question:
      "Что нужно устанавливать на детекторы во время процедур, требующих снятия коллиматоров для защиты детектора? ",
    options: [
      "Коллиматоры-приманки",
      "коллиматоры-обманки",
      "коллиматоры-накидки",
      "Никаких",
    ],
    correct: 0,
  },
  {
    question: "Какой блок обведён?",
    image: "img/ОФЭКТ_детектор.png",
    options: [
      "Теплообменник",
      "Лазерная разметка",
      "Детектор",
      "Блок предохранителей",
    ],
    correct: 2,
  },
  {
    question: "Какой блок обведён?",
    image: "img/ОФЭКТ_инъекторная система.png",
    options: [
      "Инъекторная система",
      "Охлаждение детектора",
      "Датчик температуры",
      "Инвертор",
    ],
    correct: 0,
  },
  {
    question:
      "Какой используется международный стандарт для создания, хранения, передачи и визуализации цифровых медицинских изображений и документов?",
    options: ["DACOM", "DAS", "DICOM", "COM"],
    correct: 2,
  },
  {
    question:
      "Какое устройство, предназначенное для точного, введения контрастного вещества во время диагностических исследований?",
    options: [
      "Детектор",
      "Иньекторная система",
      "Рентгеновская трубка",
      "Теплообменник",
    ],
    correct: 1,
  },
  {
    question: "Какой блок обведён?",
    image: "img/ОФЭКТ_коллиматор.png",
    options: [
      "Датчик температуры",
      "Детектор",
      "Коллиматор",
      "Рентгеновская трубка",
    ],
    correct: 3,
  },
  {
    question:
      "Что используется для поддержки и позиционирования пациента во время сканирования. ?",
    options: [
      "Детектор",
      "Генератор высоких частот",
      "Коллиматор",
      "Стол пациента",
    ],
    correct: 3,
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
