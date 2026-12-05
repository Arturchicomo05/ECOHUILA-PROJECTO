/* EcoHuíla — quiz.js | Questionário educativo: perguntas, feedback, progresso e resultado. */

/* =============================================================================
   ECOHUÍLA — quiz.js
   Questionário de 5 perguntas com feedback imediato, pontuação e reinício.
   ============================================================================= */

'use strict';

/* -----------------------------------------------------------------------------
   Dados das perguntas. Para adicionar/editar basta alterar este array.
   ----------------------------------------------------------------------------- */
const QUIZ_QUESTIONS = [
  {
    question: 'Qual destas atitudes ajuda a reduzir o desperdício de água?',
    answers: [
      'Deixar a torneira aberta enquanto lavo a louça.',
      'Fechar a torneira quando não está a ser utilizada.',
      'Lavar os passeios com mangueira todos os dias.'
    ],
    correct: 1,
    explanation: 'Fechar a torneira quando não é necessária evita desperdícios desnecessários.'
  },
  {
    question: 'O que significa reutilizar um objecto?',
    answers: [
      'Deitá-lo fora imediatamente.',
      'Queimá-lo para reduzir o volume.',
      'Utilizá-lo novamente, quando ainda é adequado.'
    ],
    correct: 2,
    explanation: 'Reutilizar é dar uma nova utilização ao objecto, prolongando a sua vida útil.'
  },
  {
    question: 'Qual é uma atitude adequada perante resíduos na via pública?',
    answers: [
      'Colocá-los num local de recolha apropriado.',
      'Deixá-los na rua.',
      'Queimá-los ao ar livre.'
    ],
    correct: 0,
    explanation: 'Os resíduos devem ser encaminhados de acordo com os serviços locais disponíveis.'
  },
  {
    question: 'Qual destas opções pode ajudar a poupar energia?',
    answers: [
      'Manter todas as luzes acesas.',
      'Desligar luzes quando não são necessárias.',
      'Deixar equipamentos ligados sem utilização.'
    ],
    correct: 1,
    explanation: 'Desligar luzes e equipamentos sem utilização evita consumo desnecessário.'
  },
  {
    question: 'Qual é uma das vantagens da compostagem adequada?',
    answers: [
      'Transformar matéria orgânica em composto.',
      'Produzir mais plástico descartável.',
      'Aumentar a quantidade de resíduos misturados.'
    ],
    correct: 0,
    explanation: 'A compostagem permite valorizar certos resíduos orgânicos e obter composto.'
  }
];

/* -----------------------------------------------------------------------------
   Elementos do DOM
   ----------------------------------------------------------------------------- */
const countEl     = document.querySelector('#quizCount');
const scoreEl     = document.querySelector('#quizScore');
const progressEl  = document.querySelector('#quizProgress');
const fillEl      = document.querySelector('#quizProgressFill');
const questionEl  = document.querySelector('#quizQuestion');
const answersEl   = document.querySelector('#quizAnswers');
const feedbackEl  = document.querySelector('#quizFeedback');
const nextBtn     = document.querySelector('#quizNext');
const resultEl    = document.querySelector('#quizResult');

/* -----------------------------------------------------------------------------
   Estado
   ----------------------------------------------------------------------------- */
let current  = 0;   // índice da pergunta actual
let score    = 0;   // respostas correctas
let answered = false;

/* -----------------------------------------------------------------------------
   Renderização
   ----------------------------------------------------------------------------- */
function updateProgress() {
  const completed = answered ? current + 1 : current;
  countEl.textContent = `Pergunta ${Math.min(current + 1, QUIZ_QUESTIONS.length)} de ${QUIZ_QUESTIONS.length}`;
  scoreEl.textContent = String(score);
  if (fillEl) fillEl.style.width = `${(completed / QUIZ_QUESTIONS.length) * 100}%`;
  if (progressEl) progressEl.setAttribute('aria-valuenow', String(completed));
}

function renderQuestion() {
  const item = QUIZ_QUESTIONS[current];
  if (!item) return;

  answered = false;
  questionEl.textContent = item.question;

  /* Recria os botões de resposta */
  answersEl.replaceChildren();
  item.answers.forEach((text, index) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'answer';
    btn.textContent = text;
    btn.addEventListener('click', () => selectAnswer(index, btn));
    answersEl.append(btn);
  });

  feedbackEl.textContent = 'Escolhe uma resposta.';
  feedbackEl.className = 'feedback';
  nextBtn.disabled = true;
  nextBtn.textContent = current === QUIZ_QUESTIONS.length - 1
    ? 'Ver resultado →'
    : 'Próxima pergunta →';

  resultEl.hidden = true;
  questionEl.hidden = false;
  answersEl.hidden = false;
  feedbackEl.hidden = false;

  updateProgress();
}

/* -----------------------------------------------------------------------------
   Resposta
   ----------------------------------------------------------------------------- */
function selectAnswer(selectedIndex, selectedButton) {
  if (answered) return;
  answered = true;

  const item = QUIZ_QUESTIONS[current];
  const isCorrect = selectedIndex === item.correct;
  if (isCorrect) score += 1;

  answersEl.querySelectorAll('button').forEach((btn, index) => {
    btn.disabled = true;
    if (index === item.correct) btn.classList.add('is-correct');
  });
  if (!isCorrect) selectedButton.classList.add('is-wrong');

  feedbackEl.textContent = isCorrect
    ? `Correcto! ${item.explanation}`
    : `Não foi desta vez. ${item.explanation}`;
  feedbackEl.className = `feedback ${isCorrect ? 'is-success' : 'is-error'}`;

  nextBtn.disabled = false;
  updateProgress();
}

/* -----------------------------------------------------------------------------
   Próxima pergunta / resultado final
   ----------------------------------------------------------------------------- */
function showResult() {
  questionEl.hidden = true;
  answersEl.hidden = true;
  feedbackEl.hidden = true;
  nextBtn.hidden = true;
  resultEl.hidden = false;

  let message = 'Continua a explorar os conteúdos e tenta novamente.';
  if (score === QUIZ_QUESTIONS.length) message = 'Excelente! Acertaste em todas as perguntas.';
  else if (score >= 3) message = 'Bom trabalho! Revê as explicações para consolidar.';

  resultEl.innerHTML = `
    <strong class="quiz__result-score">${score}/${QUIZ_QUESTIONS.length}</strong>
    <h3>Desafio concluído</h3>
    <p>${message}</p>
    <button type="button" class="btn btn--primary" id="quizRestart">Repetir questionário</button>
  `;
  document.querySelector('#quizRestart')?.addEventListener('click', resetQuiz);

  countEl.textContent = 'Questionário concluído';
  if (fillEl) fillEl.style.width = '100%';
  if (progressEl) progressEl.setAttribute('aria-valuenow', String(QUIZ_QUESTIONS.length));
}

function resetQuiz() {
  current = 0;
  score = 0;
  nextBtn.hidden = false;
  renderQuestion();
}

nextBtn?.addEventListener('click', () => {
  if (!answered) return;
  if (current < QUIZ_QUESTIONS.length - 1) {
    current += 1;
    renderQuestion();
  } else {
    showResult();
  }
});

renderQuestion();