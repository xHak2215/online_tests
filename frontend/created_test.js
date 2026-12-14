import { API_URL } from '/front/libs/conf.js';
import { showToast } from '/front/libs/unit.js';

const questionsContainer = document.getElementById('questionsContainer');
const templateQuestion = document.getElementById('questionTemplate');
const templateAnswer = document.getElementById('answer');
// для выбора типа
const addQuestionBtn = document.getElementById("addQuestionBtn");
const questionTypeMenu = document.getElementById("questionTypeMenu");

function addAnswer(answerContainer) {
  const clone = templateAnswer.content.cloneNode(true);
  const answerCard = clone.querySelector('.answer');
  const removeBtn = clone.querySelector('.remove-answer');

  removeBtn.addEventListener('click', () => {
    answerCard.remove();
    showToast('Вариант удалён', 'success');
  });

  answerContainer.appendChild(answerCard);
}

function addQuestion(num) {
  const clone = templateQuestion.content.cloneNode(true);
  const card = clone.querySelector('.question-card');
  const questionInput = clone.querySelector('.question-text');
  const answerContainer = clone.querySelector('.answer-container');
  const addAnswerBtn = clone.querySelector('.add-answer-btn');
  const removeBtn = clone.querySelector('.remove-btn');
  const imageInput = clone.querySelector('.image-input');
  const preview = clone.querySelector('.image-preview');
  const previewWrap = clone.querySelector('.image-preview-wrap');

  questionInput.placeholder = "Введите вопрос " + Number(num);

  let answerCount = 0;

  function refreshAnswerNumbers() {
    [...answerContainer.children].forEach((answer, index) => {
      answer.querySelector('label').textContent = `Вариант ${index + 1}`;
      answer.querySelector('.remove-answer').textContent = `Удалить вариант ${index + 1}`;
    });
  }

  function addAnswer() {
    const answerClone = templateAnswer.content.cloneNode(true);
    const answerCard = answerClone.querySelector('.answer');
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

  addAnswerBtn.addEventListener('click', addAnswer);

  removeBtn.addEventListener('click', () => {
    card.remove();
    questionCount--;
  });

  questionsContainer.appendChild(card);
}


function saveTest() {
  const title = document.getElementById('testTitle').value.trim();
  const desc = document.getElementById('testDesc').value.trim();

  const questionCards = document.querySelectorAll('.question-card');
  const questions = [];

  for (const card of questionCards) {
    const questionText = card.querySelector('.question-text').value.trim();
    const answerInputs = card.querySelectorAll('.answer-option');
    const checkbox = card.querySelectorAll('.checkbox_current');
    const answers = [];

    for (let i=0; i < answerInputs.length; i++) {
      answers.push({current: checkbox[i].checked, text:answerInputs[i].value.trim()});
    }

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
addQuestionBtn.addEventListener("click", (e) => {
  e.stopPropagation();
  questionTypeMenu.classList.toggle("show");
});

document.addEventListener("click", () => {
  questionTypeMenu.classList.remove("show");
});

questionTypeMenu.addEventListener("click", (e) => {
  const btn = e.target.closest("button[data-type]");
  if (!btn) return;

  const type = btn.dataset.type;
  questionTypeMenu.classList.remove("show");
  questionsContainer.appendChild(createQuestionBlock(type));
});


let questionCount = 1;

addQuestion(questionCount);

document.getElementById('addQuestionBtn').addEventListener('click', () => {
  questionCount++;
  addQuestion(questionCount);
});

document.getElementById('saveTestBtn').addEventListener('click', saveTest);
