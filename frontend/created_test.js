import { API_URL } from '/front/libs/conf.js';
import { showToast } from '/front/libs/unit.js';

const questionsContainer = document.getElementById('questionsContainer');
const templateVariantionQuestion = document.getElementById('questionVariantionTemplate');
const templateVariantionAnswer = document.getElementById('VariantionAnswer');

const templateTextQuestion = document.getElementById('questionTextTemplate');

const questionMatchTemplate = document.getElementById('questionMatchTemplate');

// для выбора типа
const addQuestionBtn = document.getElementById("addQuestionBtn");
const questionTypeMenu = document.getElementById("questionTypeMenu");

let questionType = "variation";

function addQuestion(num, questionType) {
  let clone;
  let card;
  if (questionType === "variation") {
    clone = templateVariantionQuestion.content.cloneNode(true);
    card = clone.querySelector('.question-variation-card');
  } else if (questionType === "text") {
    clone = templateTextQuestion.content.cloneNode(true);
    card = clone.querySelector('.question-text-card');
  } else if (questionType === "match") {
    clone = questionMatchTemplate.content.cloneNode(true);
    card = clone.querySelector('.match-block');
  } else {
    clone = templateVariantionQuestion.content.cloneNode(true);
    card = clone.querySelector('.question-variation-card');
    console.log("warning");
  }

  const questionInput = clone.querySelector('.question-text');
  const removeBtn = clone.querySelector('.remove-btn');
  const imageInput = clone.querySelector('.image-input');
  const preview = clone.querySelector('.image-preview');
  const previewWrap = clone.querySelector('.image-preview-wrap');

  function addVariantionQuestion() {
    const answerContainer = clone.querySelector('.answer-container');
    const addAnswerBtn = clone.querySelector('.add-answer-btn');

    questionInput.placeholder = "Введите вопрос " + Number(num);

    let answerCount = 0;

    function refreshAnswerNumbers() {
      [...answerContainer.children].forEach((answer, index) => {
        answer.querySelector('label').textContent = `Вариант ${index + 1}`;
        answer.querySelector('.remove-answer').textContent = `Удалить вариант ${index + 1}`;
      });
    }

    function addAnswer() {
      const answerClone = templateVariantionAnswer.content.cloneNode(true);
      const answerCard = answerClone.querySelector('.VariantionAnswer');
      const label = answerClone.querySelector('label');
      const removeAnswerBtn = answerClone.querySelector('.remove-answer');

      answerCount++;
      //label.textContent = `Вариант ${answerCount}`;
      removeAnswerBtn.textContent = `Удалить вариант ${answerCount}`;

      removeAnswerBtn.addEventListener('click', () => {
        answerCard.remove();
        refreshAnswerNumbers();
        answerCount--;
      });

      answerContainer.appendChild(answerCard);
    }
    
    addAnswerBtn.addEventListener('click', addAnswer);
  }

  function addTextQuestion() {
    const answerClone = templateVariantionAnswer.content.cloneNode(true);
    const answerCard = answerClone.querySelector('.VariantionAnswer');
  }

  function addMathQuestion() {
    const tpl = document.getElementById("questionMatchTemplate");
    const question = tpl.content.cloneNode(true);

    const answerContainer = card.querySelector(".answer-container");
    const addAnswerBtn = card.querySelector(".add-answer-btn");
    const typeSelect = card.querySelector(".question-type");

    const matchTpl = document.getElementById("matchTemplate");
    const matchNode = matchTpl.content.cloneNode(true);
    const matchBlock = matchNode.querySelector(".match-block");

    const leftItems = matchBlock.querySelector(".left-items");
    const rightItems = matchBlock.querySelector(".right-items");
    const addLeftBtn = matchBlock.querySelector(".add-left-item");
    const addRightBtn = matchBlock.querySelector(".add-right-item");

    function addItem(container) {
      const itemTpl = document.getElementById("matchItemTemplate");
      const itemNode = itemTpl.content.cloneNode(true);
      const item = itemNode.querySelector(".match-item");

      item.querySelector(".remove-match-item").addEventListener("click", () => {
        item.remove();
      });

      container.appendChild(item);
    }

    addLeftBtn.addEventListener("click", () => addItem(leftItems));
    addRightBtn.addEventListener("click", () => addItem(rightItems));

    addItem(leftItems);
    addItem(rightItems);

    answerContainer.appendChild(matchBlock);

  function addAnswer() {
    const answerTpl = document.getElementById("answer");
    const answerNode = answerTpl.content.cloneNode(true);
    const answerEl = answerNode.querySelector(".answer");

    answerEl.querySelector(".remove-answer").addEventListener("click", () => {
      answerEl.remove();
    });

    answerContainer.appendChild(answerNode);
  }

  addAnswerBtn.addEventListener("click", addAnswer);
  card.querySelector(".remove-btn").addEventListener("click", () => card.remove());

  addAnswerBtn.style.display = "block";
  addAnswer();
  }

  imageInput.addEventListener('change', function () {
    const file = this.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = e => {
      preview.src = e.target.result;
      previewWrap.style.display = 'block';
    };
    reader.readAsDataURL(file);
  });

  removeBtn.addEventListener('click', () => {
    card.remove();
    questionCount--;
  });

  if (questionType === "variation") {
    addVariantionQuestion();
  } else if (questionType === "text") {
    addTextQuestion();
  } else {
    addTextQuestion();
    console.log("warning");
  }

  questionsContainer.appendChild(card);
}

function saveTest() {
  const title = document.getElementById('testTitle').value.trim();
  const desc = document.getElementById('testDesc').value.trim();

  const questionVariationCards = document.querySelectorAll('.question-variation-card');
  const questionTextCards = document.querySelectorAll('.question-text-card');
  const questions = [];

  for (const card of questionVariationCards) {
    const questionText = card.querySelector('.question-text').value.trim();
    const answerInputs = card.querySelectorAll('.answer-option');
    const checkbox = card.querySelectorAll('.checkbox_current');
    const answers = [];

    for (let i=0; i < answerInputs.length; i++) {
      answers.push({type: "variation", current: checkbox[i].checked, text:answerInputs[i].value.trim()});
    }
    
    questions.push({
      text: questionText,
      answers: answers,
    }); 
  }

  for (const card of questionTextCards) {
    const questionText = card.querySelector('.question-text').value.trim();
    const answerInputs = card.querySelectorAll('.answer-text')[0].value.trim();
    const answers = [];

    answers.push({type: "text", current: answerInputs, text:questionText});

    questions.push({
      text: questionText,
      answers: answers,
    }); 
  }

  if (!title) {
    showToast('Введите название теста', 'error');
    return;
  }

  if (questions.length === 0) {
    showToast('Добавьте хотя бы один вопрос', 'error');
    return;
  }

  console.log(questions);
  console.log({ title, desc, questions });
  showToast('Тест сохранён', 'success');
}

// изменить на риакцию на наведение мыши
addQuestionBtn.addEventListener("mouseover", (e) => {
  e.stopPropagation();
  questionTypeMenu.classList.toggle("show");
});

document.addEventListener("mouseover", () => {
  questionTypeMenu.addEventListener("click", (e) => {
    questionTypeMenu.classList.remove("show");
  });
});

questionTypeMenu.addEventListener("click", (e) => {
  const btn = e.target.closest("button[data-type]");
  if (!btn) return;

  questionType = btn.dataset.type;
  console.log(questionType);
  questionTypeMenu.classList.remove("show");
});


let questionCount = 1;

addQuestion(questionCount, questionType);

document.getElementById('addQuestionBtn').addEventListener('click', () => {
  questionCount++;
  addQuestion(questionCount, questionType);
});

document.getElementById('saveTestBtn').addEventListener('click', saveTest);
