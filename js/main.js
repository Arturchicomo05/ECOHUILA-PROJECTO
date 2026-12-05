/* EcoHuíla — main.js | Navegação global, menu móvel e pequenos comportamentos comuns. */

/* =============================================================================
   ECOHUÍLA — main.js
   Comportamentos globais presentes em TODAS as páginas:
   1. Menu mobile (abrir/fechar)
   2. Marcação do link activo conforme a página actual
   3. Fecho do menu ao clicar num link ou premir Escape
   4. Ano automático no footer
   ============================================================================= */

'use strict';

/* -----------------------------------------------------------------------------
   1. MENU MOBILE
   ----------------------------------------------------------------------------- */
const menuToggle = document.querySelector('#menuToggle');
const mainNav    = document.querySelector('#mainNav');

function closeMenu() {
  if (!menuToggle || !mainNav) return;
  mainNav.classList.remove('is-open');
  menuToggle.setAttribute('aria-expanded', 'false');
  menuToggle.setAttribute('aria-label', 'Abrir menu');
}

if (menuToggle && mainNav) {
  menuToggle.addEventListener('click', () => {
    const isOpen = mainNav.classList.toggle('is-open');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
    menuToggle.setAttribute('aria-label', isOpen ? 'Fechar menu' : 'Abrir menu');
  });

  /* Fechar ao clicar num link (mobile) */
  mainNav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', closeMenu);
  });

  /* Fechar com Escape (acessibilidade teclado) */
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') { closeMenu(); menuToggle.focus(); }
  });

  document.addEventListener('click', (event) => {
    if (!mainNav.contains(event.target) && !menuToggle.contains(event.target)) closeMenu();
  });
}

/* -----------------------------------------------------------------------------
   2. LINK ACTIVO
   Compara o nome do ficheiro actual com o href de cada link.
   Ex.: em aprender.html, o link "Aprender" recebe aria-current="page".
   ----------------------------------------------------------------------------- */
(function markActiveLink() {
  if (!mainNav) return;
  const currentFile = (location.pathname.split('/').filter(Boolean).pop() || 'index.html').toLowerCase();

  mainNav.querySelectorAll('a').forEach((link) => {
    const linkFile = (link.getAttribute('href') || '').split('/').pop().toLowerCase();
    if (linkFile === currentFile) {
      link.setAttribute('aria-current', 'page');
    }
  });
})();

/* -----------------------------------------------------------------------------
   3. ANO AUTOMÁTICO NO FOOTER
   O footer tem <span id="year"></span> — preenchido aqui.
   ----------------------------------------------------------------------------- */
const yearEl = document.querySelector('#year');
if (yearEl) yearEl.textContent = new Date().getFullYear();