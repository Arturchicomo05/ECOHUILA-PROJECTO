/* EcoHuíla — pledge.js | Selecção, confirmação e persistência local do compromisso de água. */

/* =============================================================================
   ECOHUÍLA — pledge.js
   Compromisso ambiental com armazenamento local (Etapa 7 do User Journey).
   ============================================================================= */

'use strict';

const pledgeSelect = document.querySelector('#pledgeSelect');
const saveBtn = document.querySelector('#savePledge');
const clearBtn = document.querySelector('#clearPledge');
const feedback = document.querySelector('#pledgeFeedback');
const STORAGE_KEY = 'ecohuila.pledge.v1';

function loadPledge() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved && feedback) {
      pledgeSelect.value = saved;
      feedback.textContent = `Compromisso guardado neste dispositivo: “${saved}”`;
      feedback.className = 'feedback is-success';
    }
  } catch (e) { console.info('LocalStorage indisponível.'); }
}

saveBtn?.addEventListener('click', () => {
  const val = pledgeSelect.value;
  if (!val) {
    feedback.textContent = 'Escolhe primeiro um compromisso.';
    feedback.className = 'feedback is-error';
    return;
  }
  try {
    localStorage.setItem(STORAGE_KEY, val);
    feedback.textContent = `Compromisso assumido: “${val}”`;
  } catch (e) {
    feedback.textContent = `Confirmado nesta sessão: “${val}”`;
  }
  feedback.className = 'feedback is-success';
});

clearBtn?.addEventListener('click', () => {
  pledgeSelect.value = '';
  feedback.textContent = 'Escolha limpa.';
  feedback.className = 'feedback';
  try { localStorage.removeItem(STORAGE_KEY); } catch (e) {}
});

loadPledge();