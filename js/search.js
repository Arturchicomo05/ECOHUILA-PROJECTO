/* EcoHuíla — search.js | Pesquisa instantânea dos cartões temáticos da página Aprender. */

/* =============================================================================
   ECOHUÍLA — search.js
   Pesquisa/filtro de temas na página aprender.html.
   Filtra os cards em tempo real com base no atributo data-topic.
   ============================================================================= */

'use strict';

const searchInput  = document.querySelector('#topicSearch');
const clearButton  = document.querySelector('#clearSearch');
const topicCards   = Array.from(document.querySelectorAll('.topic-card'));
const searchStatus = document.querySelector('#searchStatus');
const noResults    = document.querySelector('#noResults');

/* Normaliza texto: minúsculas e sem acentos, para pesquisa tolerante. */
function normalize(text) {
  return text
    .toLocaleLowerCase('pt')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
}

function filterTopics() {
  if (!searchInput) return;

  const query = normalize(searchInput.value.trim());
  let visible = 0;

  topicCards.forEach((card) => {
    const haystack = normalize(`${card.dataset.topic || ''} ${card.textContent}`);
    const matches  = !query || haystack.includes(query);
    card.hidden = !matches;
    if (matches) visible += 1;
  });

  /* Actualiza contador acessível */
  if (searchStatus) {
    if (!query) {
      searchStatus.textContent = `${topicCards.length} temas disponíveis.`;
    } else if (visible === 0) {
      searchStatus.textContent = 'Nenhum tema corresponde à pesquisa.';
    } else if (visible === 1) {
      searchStatus.textContent = '1 tema encontrado.';
    } else {
      searchStatus.textContent = `${visible} temas encontrados.`;
    }
  }

  if (noResults) noResults.hidden = visible !== 0;
  if (clearButton) clearButton.hidden = query === '';
}

if (searchInput) {
  searchInput.addEventListener('input', filterTopics);
}

if (clearButton && searchInput) {
  clearButton.addEventListener('click', () => {
    searchInput.value = '';
    filterTopics();
    searchInput.focus();
  });
}