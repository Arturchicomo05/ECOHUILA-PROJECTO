# EcoHuíla — Protótipo do Marco 1

Plataforma Web educativa sobre gestão de resíduos sólidos, conservação da água e consumo sustentável no município do Lubango, província da Huíla. Projecto académico da unidade curricular de Multimédia — UMN / Instituto Politécnico da Huíla, ano 2026/2027.

## Executar
1. Descompactar a pasta do projecto.
2. Abrir `index.html` num navegador moderno ou iniciar um servidor local simples.
3. Não são necessárias bibliotecas externas nem chaves de API.

Exemplo com Python, na pasta do projecto: `python -m http.server 8000` e abrir `http://localhost:8000`.

## Percurso principal
Início → Aprender → Resíduos → Feedback → Água → Compromisso → Desafio → Resultado.

## Interacções disponíveis
- Pesquisa em tempo real na página Aprender.
- Jogo de classificação de resíduos com feedback e pontuação.
- Compromisso de conservação da água guardado no armazenamento local do navegador.
- Questionário de cinco perguntas com feedback, progresso e resultado.

## Estrutura
- `index.html`, `aprender.html`, `residuos.html`, `agua.html`, `desafio.html`, `multimedia.html`, `sobre.html`: páginas da plataforma.
- `css/`: estilos globais, layout e componentes.
- `js/`: navegação, pesquisa, jogo, compromisso e questionário.
- `assets/`: logótipo, ícones e imagens.
- `docs/`: proposta, personas, percurso, mapa, identidade visual, testes e créditos.

## Documentação do Marco 1
Consultar `docs/marco1-checklist.md` antes da defesa. Os testes com utilizadores e os créditos/licenças devem ser preenchidos com evidências reais.

## Equipa
Artur B. Chicomo · João F. P. Marcial · José Miguel · Ndengue Canha.

## Uso de IA
A equipa deve completar e submeter a declaração de utilização de IA exigida pelo docente, indicando ferramentas, finalidade, materiais afectados, alterações humanas, verificação e limitações.

## Direcção visual — revisão de interface
A revisão visual mantém a identidade verde do EcoHuíla e aplica uma linguagem de interface consistente: navegação com estado activo, hierarquia tipográfica mais clara, superfícies discretas, cartões com tratamento uniforme, formulários e controlos com estados de foco, espaçamento responsivo e imagens com proporções controladas. O resultado é implementado em HTML, CSS e JavaScript nativos, sem React, bibliotecas de componentes ou dependências externas.

A aparência foi refinada para ter acabamento de aplicação Web moderna, sem adicionar métricas fictícias, avaliações inventadas ou conteúdo não validado. A equipa deve rever os textos, imagens e créditos antes da entrega académica.

## Revisão visual — Marco 1

Esta revisão mantém a implementação em HTML, CSS e JavaScript puro e preserva as funcionalidades existentes. Foi adicionada uma camada de acabamento visual comum às páginas, com:

- paleta verde mais sóbria e neutros de maior legibilidade;
- navegação activa e estados de interacção consistentes;
- hero editorial com imagem em destaque e proporções responsivas;
- cartões, formulários, questionário e jogo com superfícies e raios coerentes;
- ajustes específicos para ecrãs móveis e dispositivos com navegação por toque;
- respeito pela preferência do sistema para movimento reduzido, já definida na folha base.

Não foi introduzido React nem dependências externas. A aparência de aplicação moderna resulta da organização dos componentes, do sistema de estilos e dos estados de interface, sem alterar a tecnologia exigida para o protótipo.


## Revisão funcional e visual — Marco 1

- Os cartazes e versões de logótipo fornecidos pela equipa foram integrados nas páginas Aprender, Resíduos e Multimédia.
- A galeria utiliza apenas caminhos de ficheiros que existem no pacote; referências WebP que não estavam presentes foram removidas.
- O mapa de navegação e o User Journey foram actualizados para corresponder às páginas e interacções implementadas.
- O código HTML, CSS e JavaScript inclui comentários de orientação por secção e por responsabilidade.
- Os recursos fornecidos foram preservados e foram criadas derivações WebP documentadas em `docs/tratamento-imagens-evidencias.md`.
- Os testes com dois utilizadores, créditos/licenças e evidências de edição continuam a exigir confirmação e preenchimento pela equipa.

## Preparação rápida para a defesa

Consultar `docs/guia-apresentacao-marco1.md`. Para executar localmente: `python -m http.server 8000` e abrir `http://localhost:8000`.


## Comentários no código

Os ficheiros HTML, CSS, JavaScript e SVG incluem comentários explicativos por estrutura, secção e responsabilidade. `vercel.json` permanece sem comentários porque o formato JSON não permite comentários válidos; a sua configuração é explicada neste README.
