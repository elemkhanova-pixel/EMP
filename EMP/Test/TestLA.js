const questions = [
  {
    question: "Какой блок обведён?",
    image: "img/LA_держатель плат.png",
    options: ["Коллиматор", "Инвертор", "Держатель плат", "Генератор"],
    correct: 2,
  },
  {
    question:
      "О чём идет речь:часть системы, которая обеспечивает взаимодействие с пучком частиц и регистрацию данных о его параметрах? ",
    options: [
      "Рукав детектора",
      "Держатель плат",
      "Коллиматор",
      "Вакуумный насос",
    ],
    correct: 0,
  },
  {
    question: "Какой блок обведён?",
    image: "img/LA_корпус камера.png",
    options: [
      "Электронная пушка",
      "Лазерная разметка",
      "Корпус камеры",
      "Детектор",
    ],
    correct: 2,
  },
  {
    question: "Какой блок обведён?",
    image: "img/LA_портальный рычаг.png",
    options: [
      "Портальный рычаг",
      "Охлаждение детектора",
      "Датчик температуры",
      "Инвертор",
    ],
    correct: 0,
  },
  {
    question:
      "Устройство, которое генерирует и формирует пучок электронов с заданной кинетической энергией и конфигурацией?",
    options: [
      "Стабилизатор",
      "Рентгеновская трубка",
      "Электронная пушка",
      "Инвертор",
    ],
    correct: 2,
  },
  {
    question:
      "Какой элемент конструкции, обеспечивает создание и поддержание высокого вакуума внутри ускорителя?",
    options: [
      "Насос",
      "Вакуумный узел портальной консоли",
      "Рентгеновская трубка",
      "Водяное охлаждение",
    ],
    correct: 1,
  },
  {
    question: "Какой блок обведён?",
    image: "img/LA_рукав детектора.png",
    options: [
      "Коллиматор",
      "Детектор",
      "Блок предохранителей",
      "Рукав детектора",
    ],
    correct: 3,
  },
  {
    question:
      "Какое устройство, предназначенное для рассеивания тепла в воздухе?",
    options: ["Детектор", "Трансформатор", "Коллиматор", "Радиатор"],
    correct: 3,
  },
  {
    question: "Какое устройство, позволяющее уменьшить пульсации напряжения?",
    options: [
      "Коллиматор",
      "Блок предохранителей",
      "Стабилизатор",
      "Теплообменник",
    ],
    correct: 2,
  },
  {
    question: "Какой блок обведён?",
    image: "img/LA_устройство ограничения луча.png",
    options: [
      "Инвертор",
      "Устройство ограничения луча",
      "Детектор",
      "Вакуумный насос",
    ],
    correct: 1,
  },
  {
    question:
      "Какое устройство, которое преобразует переменный ток одного напряжения в переменный ток другого напряжения?",
    options: ["Стабилизатор", "Инвертор", "Трансформатор", "Коллиматор"],
    correct: 2,
  },
  {
    question:
      "Что используется для фокусировки и позиционирования пучка частиц?",
    options: [
      "Детектор",
      "Избегающий магнит",
      "Коллиматор",
      "Блок предохранителей",
    ],
    correct: 1,
  },
  {
    question: "Какое устройство, которое обеспечивает электроэнергией системы?",
    options: ["Трансформатор", "Блок питания", "Генератор", "Инвертор"],
    correct: 1,
  },
  {
    question:
      "Как назвается крепёжный элемент, который используется для монтажа печатных плат?",
    options: ["Излучатель", "Стойка печатных плат", "Коллиматор", "Детектор"],
    correct: 1,
  },
  {
    question:
      "Какое устройство, предназначенно для контролируемого уменьшения амплитуды или мощности сигнала без существенного искажения его формы и характеристик?",
    options: ["Блок предохранителей", "Инвертор", "Аттенюатор", "Детектор"],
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
