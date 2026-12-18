import { API_URL } from '/front/libs/conf.js';
import { showToast } from '/front/libs/unit.js';

const questionsContainer = document.getElementById('questionsContainer');
const templateVariantionQuestion = document.getElementById('questionVariantionTemplate');
const templateVariantionAnswer = document.getElementById('VariantionAnswer');

const templateTextQuestion = document.getElementById('questionTextTemplate');

const questionMatchTemplate = document.getElementById('questionMatchTemplate');
const templateMathAnsewer =  document.getElementById('matchItemTemplate');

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
  const clones = clone.cloneNode(true);
  const card = clones.querySelector(".match-block");

  const leftItems = card.querySelector(".left-items");
  const rightItems = card.querySelector(".right-items");
  const addLeftBtn = card.querySelector(".add-left-item");
  const addRightBtn = card.querySelector(".add-right-item");

  const itemTemplate = templateMathAnsewer.content.cloneNode(true);

  function addItem(container) {
    const itemClone = itemTemplate.cloneNode(true);
    const item = itemClone.querySelector(".match-item");

    item.querySelector(".remove-match-item").addEventListener("click", () => {
      item.remove();
    });

    container.appendChild(item);
  }

  addLeftBtn.addEventListener("click", () => addItem(leftItems));
  addRightBtn.addEventListener("click", () => addItem(rightItems));

  addItem(leftItems);
  addItem(rightItems);

  const left = [...card.querySelectorAll(".left-items .match-input")].map(i => i.value.trim());
  const right = [...card.querySelectorAll(".right-items .match-input")].map(i => i.value.trim());

  return { card, left, right };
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
  } else if (questionType === "match"){
    addMathQuestion();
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
  questionTypeMenu.classList.remove("show");
});


let questionCount = 1;

addQuestion(questionCount, questionType);

document.getElementById('addQuestionBtn').addEventListener('click', () => {
  questionCount++;
  addQuestion(questionCount, questionType);
});

document.getElementById('saveTestBtn').addEventListener('click', saveTest);
