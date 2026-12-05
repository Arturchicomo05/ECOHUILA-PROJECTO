/* EcoHuíla — waste-game.js | Lógica do jogo educativo de classificação de resíduos. */

/* =============================================================================
   ECOHUÍLA — waste-game.js
   Lógica do jogo de classificação com UI premium e feedback.
   ============================================================================= */

'use strict';

// 1. Dados do Jogo
const wasteData = [
  { 
    name: 'Casca de banana', 
    emoji: '🍌', 
    desc: 'Resto de alimento produzido numa cozinha.', 
    category: 'organico', 
    explanation: 'Restos de frutas são matéria orgânica. Podem ir para compostagem.' 
  },
  { 
    name: 'Garrafa de plástico', 
    emoji: '🧴', 
    desc: 'Embalagem vazia, limpa e sem líquido.', 
    category: 'reciclavel', 
    explanation: 'Plástico limpo é reciclável e deve ser colocado no contentor amarelo/azul.' 
  },
  { 
    name: 'Lata de alumínio', 
    emoji: '🥫', 
    desc: 'Embalagem metálica sem restos.', 
    category: 'reciclavel', 
    explanation: 'O alumínio é um dos materiais mais valiosos para reciclagem.' 
  },
  { 
    name: 'Guardanapo sujo', 
    emoji: '🧻', 
    desc: 'Papel contaminado com comida ou gordura.', 
    category: 'indiferenciado', 
    explanation: 'Papel com gordura estraga o processo de reciclagem, por isso vai no lixo comum.' 
  },
  { 
    name: 'Folhas secas', 
    emoji: '🍂', 
    desc: 'Folhas recolhidas no quintal.', 
    category: 'organico', 
    explanation: 'Folhas secas são 100% orgânicas e óptimas para adubo.' 
  }
];

const binNames = { 
  organico: 'Orgânico', 
  reciclavel: 'Reciclável', 
  indiferenciado: 'Indiferenciado' 
};

// 2. Elementos do DOM
const el = {
  emoji: document.querySelector('#wasteEmoji'),
  name: document.querySelector('#wasteName'),
  desc: document.querySelector('#wasteDescription'),
  options: document.querySelector('#sortOptions'),
  optionsBtns: document.querySelectorAll('.option-btn'),
  feedback: document.querySelector('#sortFeedback'),
  progressText: document.querySelector('#sortProgress'),
  progressBar: document.querySelector('#sortProgressBar'),
  progressFill: document.querySelector('#sortProgressFill'),
  scoreText: document.querySelector('#sortScore'),
  nextBtn: document.querySelector('#nextWaste'),
  resultCard: document.querySelector('#sortResult')
};

// 3. Estado
let currentIndex = 0;
let currentScore = 0;
let isAnswered = false;

// 4. Funções de Renderização
function updateProgressBar() {
  const completed = isAnswered ? currentIndex + 1 : currentIndex;
  const percent = (completed / wasteData.length) * 100;
  
  el.progressText.textContent = `Pergunta ${Math.min(currentIndex + 1, wasteData.length)} de ${wasteData.length}`;
  el.progressFill.style.width = `${percent}%`;
  el.progressBar.setAttribute('aria-valuenow', completed);
  el.scoreText.textContent = currentScore;
}

function renderItem() {
  const item = wasteData[currentIndex];
  
  // Reset de estado
  isAnswered = false;
  el.optionsBtns.forEach(btn => {
    btn.disabled = false;
    btn.classList.remove('is-correct', 'is-wrong');
  });
  
  el.feedback.textContent = 'Selecciona um caixote para começar.';
  el.feedback.className = 'feedback';
  el.nextBtn.disabled = true;
  el.nextBtn.textContent = currentIndex === wasteData.length - 1 ? 'Ver resultado final →' : 'Próximo resíduo →';
  
  // Injeta os dados do item actual
  el.emoji.textContent = item.emoji;
  el.name.textContent = item.name;
  el.desc.textContent = item.desc;
  
  updateProgressBar();
}

// 5. Lógica de Resposta
function handleAnswer(selectedBin, selectedBtn) {
  if (isAnswered) return;
  isAnswered = true;
  
  const item = wasteData[currentIndex];
  const isCorrect = selectedBin === item.category;
  
  if (isCorrect) currentScore++;
  
  // Marca visualmente os botões
  el.optionsBtns.forEach(btn => {
    btn.disabled = true;
    if (btn.dataset.bin === item.category) {
      btn.classList.add('is-correct');
    }
  });
  
  if (!isCorrect) {
    selectedBtn.classList.add('is-wrong');
  }
  
  // Mensagem de feedback
  const prefix = isCorrect ? '✅ Correcto! ' : `❌ Incorrecto. O correcto é ${binNames[item.category]}. `;
  el.feedback.textContent = `${prefix} ${item.explanation}`;
  el.feedback.className = `feedback ${isCorrect ? 'is-success' : 'is-error'}`;
  
  el.nextBtn.disabled = false;
  updateProgressBar();
}

// 6. Eventos
el.options.addEventListener('click', (e) => {
  const btn = e.target.closest('.option-btn');
  if (btn && !btn.disabled) {
    handleAnswer(btn.dataset.bin, btn);
  }
});

el.nextBtn.addEventListener('click', () => {
  if (!isAnswered) return;
  
  if (currentIndex < wasteData.length - 1) {
    currentIndex++;
    renderItem();
  } else {
    showFinalResult();
  }
});

// 7. Resultado Final
function showFinalResult() {
  // Esconde o jogo
  document.querySelector('.game-card').hidden = true;
  
  // Mostra o cartão de resultado
  el.resultCard.hidden = false;
  
  let message = "Continua a praticar!";
  if (currentScore === wasteData.length) message = "Perfeito! És um mestre da reciclagem.";
  else if (currentScore >= 3) message = "Muito bom! Já dominas o essencial.";
  
  el.resultCard.innerHTML = `
    <div class="result-icon">🎉</div>
    <h2>Desafio Concluído</h2>
    <div class="result-score">${currentScore} / ${wasteData.length}</div>
    <p>${message}</p>
    <button type="button" class="btn btn--primary" id="restartGame">Repetir Jogo</button>
  `;
  
  document.querySelector('#restartGame').addEventListener('click', resetGame);
}

function resetGame() {
  currentIndex = 0;
  currentScore = 0;
  document.querySelector('.game-card').hidden = false;
  el.resultCard.hidden = true;
  renderItem();
}

// Inicialização
renderItem();