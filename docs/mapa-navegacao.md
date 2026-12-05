# Mapa de Navegação — EcoHuíla (Marco 1)

**Objectivo:** mostrar como o utilizador chega aos conteúdos educativos e às actividades do protótipo. O menu global está disponível em todas as páginas.

## Mapa visual

Versão vectorial para apresentação: [abrir mapa-navegacao.svg](mapa-navegacao.svg).

```mermaid
flowchart TD
    A[Início] --> B[Aprender]
    A --> C[Desafio]
    B --> D[Resíduos]
    B --> E[Água]
    B --> F[Consumo consciente / boas práticas]
    D --> G[Jogo de classificação]
    G --> H[Feedback e pontuação]
    E --> I[Escolher compromisso]
    I --> J[Confirmação guardada no dispositivo]
    F --> C
    D --> C
    E --> C
    C --> K[Questionário: 5 perguntas]
    K --> L[Resultado e opção de repetir]
    A --> M[Multimédia]
    A --> N[Sobre]
    M --> O[Galeria de cartazes e identidade visual]
```

## Páginas e responsabilidades

| Página | Finalidade | Conteúdo e acções principais |
|---|---|---|
| `index.html` — Início | Apresentar o projecto e orientar a primeira escolha | Mensagem central, temas e atalhos para Aprender e Desafio. |
| `aprender.html` — Aprender | Organizar a descoberta dos temas | Pesquisa em tempo real, cartões temáticos e galeria de cartazes educativos. |
| `residuos.html` — Resíduos | Ensinar através da prática | Guia visual da equipa e jogo de classificação com feedback e pontuação. |
| `agua.html` — Água | Converter informação numa acção pessoal | Boas práticas e escolha de compromisso guardado localmente. |
| `desafio.html` — Desafio | Verificar a compreensão dos conteúdos | Questionário de cinco perguntas, progresso, feedback e resultado. |
| `multimedia.html` — Multimédia | Reunir recursos gráficos do projecto | Carrossel filtrável com cartazes e versões da identidade visual já fornecidas. |
| `sobre.html` — Sobre | Explicar o enquadramento do projecto | Problema, finalidade, âmbito e informação da equipa. |

## Navegação e acessibilidade

- Menu global consistente; ligação da página actual identificada com `aria-current`.
- Menu móvel controlado por botão com estado `aria-expanded`.
- Ligação “Saltar para o conteúdo” em todas as páginas.
- Imagens educativas com texto alternativo; controlos com rótulos acessíveis.
- A galeria permite filtrar, avançar/retroceder e pausar o avanço automático.
- A secção Multimédia concentra-se nos recursos gráficos existentes. A produção de áudio e vídeo não é apresentada como concluída nem é necessária para demonstrar o protótipo do Marco 1.

## Percurso curto para a defesa

`Início → Aprender → Resíduos → Jogo → Feedback → Água → Compromisso → Desafio → Resultado`.
