/* =============================================================================
   ECOHUÍLA — multimedia.js
   Galeria interactiva dos recursos visuais realmente existentes no projecto.
   Os caminhos e descrições correspondem aos ficheiros entregues pela equipa.
   ============================================================================= */
'use strict';

// Catálogo de imagens: os ficheiros da pasta optimizadas são preservados.
const imageLibrary = [
  { title: 'Tipos de resíduos', category: 'residuos', categoryLabel: 'Resíduos', description: 'Cartaz educativo que introduz a diversidade de resíduos e incentiva a sua identificação.', file: 'Prancheta 1.png', src: 'assets/images/otimizadas/Prancheta 1.webp' },
  { title: 'Separação de materiais', category: 'residuos', categoryLabel: 'Resíduos', description: 'Peça gráfica com exemplos visuais para apoiar a separação de materiais.', file: 'Prancheta 11.png', src: 'assets/images/otimizadas/Prancheta 11.webp' },
  { title: 'Utilizar o recipiente correcto', category: 'residuos', categoryLabel: 'Resíduos', description: 'Mensagem de sensibilização para a deposição correcta dos resíduos.', file: 'Prancheta 2.png', src: 'assets/images/otimizadas/Prancheta 2.webp' },
  { title: 'Evitar o abandono de lixo', category: 'residuos', categoryLabel: 'Resíduos', description: 'Cartaz que alerta para os efeitos do lixo abandonado no ambiente.', file: 'Prancheta 7.png', src: 'assets/images/otimizadas/Prancheta 7.webp' },
  { title: 'O lixo no lugar certo', category: 'residuos', categoryLabel: 'Resíduos', description: 'Mensagem simples que reforça a responsabilidade individual e colectiva.', file: 'Prancheta 3.png', src: 'assets/images/otimizadas/Prancheta 3.webp' },
  { title: 'Crescer com a natureza', category: 'agua', categoryLabel: 'Água e natureza', description: 'Peça de sensibilização sobre natureza, crescimento e sustentabilidade.', file: 'Prancheta 12.png', src: 'assets/images/otimizadas/Prancheta 12.webp' },
  { title: 'O futuro está nas nossas mãos', category: 'ambiente', categoryLabel: 'Ambiente', description: 'Cartaz de sensibilização para a responsabilidade ambiental.', file: 'Prancheta 9.png', src: 'assets/images/otimizadas/Prancheta 9.webp' },
  { title: 'Identidade EcoHuíla — versão 1', category: 'identidade', categoryLabel: 'Identidade', description: 'Uma das versões do símbolo gráfico fornecidas pela equipa.', file: 'ECO-HUILA1.png', src: 'assets/images/otimizadas/ECO-HUILA1.webp' },
  { title: 'Identidade EcoHuíla — versão 2', category: 'identidade', categoryLabel: 'Identidade', description: 'Outra versão do símbolo gráfico fornecida pela equipa.', file: 'ECO-HUILA2.png', src: 'assets/images/otimizadas/ECO-HUILA2.webp' },
  { title: 'Variações do logótipo', category: 'identidade', categoryLabel: 'Identidade', description: 'Prancha com variações de apresentação da identidade visual.', file: 'ECO-HUILA P.jpg.jpeg', src: 'assets/images/otimizadas/ECO-HUILA P.jpg.webp' }
];

// Ligações aos elementos da interface. A inicialização só ocorre quando
// todos os elementos essenciais da galeria existem nesta página.
const image = document.querySelector('#carouselImage');
const title = document.querySelector('#carouselTitle');
const category = document.querySelector('#carouselCategory');
const description = document.querySelector('#carouselDescription');
const counter = document.querySelector('#carouselCounter');
const dotsContainer = document.querySelector('#carouselDots');
const status = document.querySelector('#carouselStatus');
const pauseButton = document.querySelector('#carouselPause');
const dialog = document.querySelector('#imageDialog');
const requiredElements = [image, title, category, description, counter, dotsContainer, status, pauseButton, dialog];

if (requiredElements.every(Boolean)) {
  let visibleImages = [...imageLibrary];
  let currentIndex = 0;
  let autoplay = null;
  let isPaused = false;

  // Cria indicadores navegáveis para cada peça actualmente visível.
  function renderDots() {
    dotsContainer.replaceChildren();
    visibleImages.forEach((item, index) => {
      const dot = document.createElement('button');
      dot.type = 'button';
      dot.className = 'carousel-dot';
      dot.setAttribute('aria-label', `Mostrar imagem ${index + 1}: ${item.title}`);
      dot.setAttribute('aria-current', String(index === currentIndex));
      dot.addEventListener('click', () => showImage(index, true));
      dotsContainer.append(dot);
    });
  }

  // Actualiza imagem, legenda, contador e estado acessível.
  function showImage(index, userAction = false) {
    if (!visibleImages.length) return;
    currentIndex = (index + visibleImages.length) % visibleImages.length;
    const item = visibleImages[currentIndex];
    image.classList.remove('is-broken');
    image.src = item.src;
    image.alt = item.title;
    title.textContent = item.title;
    category.textContent = item.categoryLabel;
    description.textContent = item.description;
    counter.textContent = `${String(currentIndex + 1).padStart(2, '0')} / ${String(visibleImages.length).padStart(2, '0')}`;
    Array.from(dotsContainer.children).forEach((dot, i) => dot.setAttribute('aria-current', String(i === currentIndex)));
    status.textContent = `Imagem ${currentIndex + 1} de ${visibleImages.length}: ${item.title}`;
    if (userAction) restartAutoplay();
  }

  // Informa falhas de ficheiro sem interromper os restantes controlos.
  image.addEventListener('error', () => {
    image.classList.add('is-broken');
    status.textContent = `Não foi possível carregar a imagem: ${visibleImages[currentIndex]?.file || 'ficheiro não identificado'}. Verifique a pasta assets/images/otimizadas.`;
  });

  function stopAutoplay() {
    if (autoplay) window.clearInterval(autoplay);
    autoplay = null;
  }
  function startAutoplay() {
    stopAutoplay();
    if (isPaused || visibleImages.length < 2 || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    autoplay = window.setInterval(() => showImage(currentIndex + 1), 6500);
  }
  function restartAutoplay() { if (!isPaused) startAutoplay(); }
  function setPaused(paused) {
    isPaused = paused;
    pauseButton.setAttribute('aria-pressed', String(paused));
    pauseButton.innerHTML = paused ? '<span aria-hidden="true">▶</span> Reproduzir' : '<span aria-hidden="true">Ⅱ</span> Pausar';
    if (paused) stopAutoplay(); else startAutoplay();
  }

  // Filtra por categoria e recomeça na primeira imagem do resultado.
  function applyFilter(filter) {
    visibleImages = filter === 'todos' ? [...imageLibrary] : imageLibrary.filter(item => item.category === filter);
    document.querySelectorAll('.media-filter').forEach(button => {
      const active = button.dataset.filter === filter;
      button.classList.toggle('is-active', active);
      button.setAttribute('aria-pressed', String(active));
    });
    currentIndex = 0;
    renderDots();
    showImage(0);
    restartAutoplay();
  }

  document.querySelectorAll('.media-filter').forEach(button => button.addEventListener('click', () => applyFilter(button.dataset.filter)));
  document.querySelector('#imagePrevious')?.addEventListener('click', () => showImage(currentIndex - 1, true));
  document.querySelector('#imageNext')?.addEventListener('click', () => showImage(currentIndex + 1, true));
  pauseButton.addEventListener('click', () => setPaused(!isPaused));

  // Abre a ficha de detalhe do recurso seleccionado.
  function openImageDetails() {
    const item = visibleImages[currentIndex];
    if (!item) return;
    document.querySelector('#imageDialogTitle').textContent = item.title;
    document.querySelector('#imageDialogDescription').textContent = item.description;
    const detailImage = document.querySelector('#imageOriginal');
    detailImage.src = item.src;
    detailImage.alt = `${item.title} — recurso visual EcoHuíla`;
    document.querySelector('#imageOriginalMeta').textContent = `Ficheiro optimizado: ${item.src} · Original: ${item.file}`;
    if (!dialog.open) dialog.showModal();
  }
  document.querySelector('#openImageDetails')?.addEventListener('click', openImageDetails);
  document.querySelector('#closeImageDialog')?.addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) stopAutoplay();
    else if (!isPaused) startAutoplay();
  });

  renderDots();
  showImage(0);
  startAutoplay();
} else {
  console.warn('EcoHuíla Multimédia: não foi possível inicializar a galeria; faltam elementos HTML necessários.');
}
