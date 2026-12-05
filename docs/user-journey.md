# User Journey — EcoHuíla (Marco 1)

**Persona principal:** P01 — estudante universitário do Lubango.

**Cenário:** a pessoa pretende compreender práticas ambientais do quotidiano, testar como separar resíduos e identificar uma acção simples de conservação da água. A experiência pode ser realizada num telemóvel ou computador.

## Percurso principal

Versão vectorial para apresentação: [abrir user-journey.svg](user-journey.svg).

```mermaid
flowchart TD
    A[Entra na página inicial] --> B[Percebe a proposta EcoHuíla]
    B --> C[Escolhe Começar a aprender]
    C --> D[Pesquisa ou selecciona um tema]
    D --> E[Abre Resíduos]
    E --> F[Observa os cartazes de apoio]
    F --> G[Classifica os resíduos no jogo]
    G --> H[Recebe explicação e pontuação]
    H --> I[Visita Água]
    I --> J[Escolhe um compromisso]
    J --> K[Recebe confirmação local]
    K --> L[Responde ao Desafio]
    L --> M[Consulta resultado e pode repetir]
```

## Etapas, necessidades e resposta do sistema

| Etapa | O que a pessoa faz | Pensamento / necessidade | Ponto de contacto | Resposta do EcoHuíla |
|---|---|---|---|---|
| 1. Descoberta | Abre a página inicial | “O que posso aprender aqui?” | Início | Explica a finalidade e mostra os temas. |
| 2. Orientação | Selecciona Aprender | “Onde encontro o assunto que procuro?” | Aprender | Mostra cartões temáticos e pesquisa em tempo real. |
| 3. Compreensão | Observa os cartazes e abre Resíduos | “Como distingo os materiais?” | Galeria educativa / Resíduos | Apresenta materiais gráficos da equipa e instruções curtas. |
| 4. Experimentação | Escolhe uma categoria no jogo | “A minha escolha está correcta?” | Jogo de classificação | Valida a resposta, explica e actualiza a pontuação. |
| 5. Aplicação | Abre Água e escolhe uma acção | “O que consigo mudar no meu quotidiano?” | Compromisso da água | Confirma a escolha e guarda-a no armazenamento local do navegador. |
| 6. Verificação | Responde às cinco perguntas | “O que retive?” | Desafio | Apresenta progresso, feedback e resultado final. |
| 7. Continuidade | Repete o questionário ou regressa aos temas | “Onde posso melhorar?” | Resultado / menu global | Permite repetir e continuar a explorar. |

## Emoções e oportunidades de UX

| Momento | Emoção desejada | Decisão de design
|---|---|
| Descoberta | Curiosidade | Mensagem curta, imagem de destaque e chamadas para acção claras. |
| Escolha do tema | Segurança | Cartões com títulos directos, imagens e pesquisa. |
| Jogo | Envolvimento | Uma pergunta de cada vez, opções evidentes e feedback imediato. |
| Compromisso | Motivação | Acção concreta, confirmação visível e persistência local. |
| Questionário | Confiança | Indicador de progresso, explicação e resultado legível. |

## Critérios para validar com utilizadores reais

1. A pessoa encontra Aprender sem ajuda.
2. Identifica como iniciar o jogo de resíduos.
3. Compreende o feedback depois de responder.
4. Consegue escolher e reconhecer o compromisso guardado no mesmo navegador.
5. Conclui o questionário e compreende a pontuação.

**Nota metodológica:** este documento descreve o percurso projectado, não afirma que os testes já foram realizados. Registar observações reais de dois participantes em `testes.md`.
