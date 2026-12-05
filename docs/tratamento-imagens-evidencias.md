# Tratamento e Optimização de Imagens — Evidência Técnica

## Método aplicado

Os ficheiros fornecidos pela equipa foram preservados sem alteração nas pastas `02_imagem/originais/` e `assets/images/otimizadas/`. Foi criada uma derivação para Web em `assets/images/otimizadas/webp/`, mantendo as dimensões originais. Os cartazes foram convertidos para WebP com qualidade 92; os dois logótipos PNG foram convertidos em WebP sem perdas para preservar a transparência.

**Importante:** a pasta `assets/images/otimizadas/` recebida inicialmente continha cópias binariamente idênticas aos originais para os ficheiros correspondentes. Por isso, não se atribui a esses PNG/JPEG um tratamento anterior que não estava comprovado. A tabela abaixo regista o novo tratamento realizado nesta revisão.

## Registo antes/depois

| Original | Dimensões | Formato | Antes (bytes) | Derivado WebP | Depois (bytes) | Redução | Operação |
|---|---:|---|---:|---|---:|---:|---|
| ECO-HUILA P.jpg.jpeg | 2232 × 1204 | JPEG | 250 236 | ECO-HUILA P.jpg.webp | 48 418 | 80,7% | JPEG → WebP; qualidade 92 |
| ECO-HUILA1.png | 1200 × 1200 | PNG | 88 549 | ECO-HUILA1.webp | 33 854 | 61,8% | PNG → WebP sem perdas |
| ECO-HUILA2.png | 1200 × 1200 | PNG | 98 515 | ECO-HUILA2.webp | 37 970 | 61,5% | PNG → WebP sem perdas |
| Prancheta 1.png | 1200 × 1200 | PNG | 100 162 | Prancheta 1.webp | 31 652 | 68,4% | PNG → WebP; qualidade 92 |
| Prancheta 11.png | 1200 × 1200 | PNG | 1 322 000 | Prancheta 11.webp | 987 972 | 25,3% | PNG → WebP; qualidade 92 |
| Prancheta 12.png | 1071 × 1200 | PNG | 1 057 897 | Prancheta 12.webp | 696 400 | 34,2% | PNG → WebP; qualidade 92 |
| Prancheta 2.png | 1200 × 1200 | PNG | 655 489 | Prancheta 2.webp | 427 622 | 34,8% | PNG → WebP; qualidade 92 |
| Prancheta 3.png | 1200 × 1200 | PNG | 336 417 | Prancheta 3.webp | 233 788 | 30,5% | PNG → WebP; qualidade 92 |
| Prancheta 7.png | 1200 × 1200 | PNG | 1 384 738 | Prancheta 7.webp | 948 132 | 31,5% | PNG → WebP; qualidade 92 |
| Prancheta 9.png | 1200 × 1200 | PNG | 540 053 | Prancheta 9.webp | 392 184 | 27,4% | PNG → WebP; qualidade 92 |

## Decisões de qualidade

- As dimensões foram mantidas para não reduzir a legibilidade dos textos incorporados nos cartazes.
- Os logótipos foram convertidos sem perdas, preservando a transparência.
- Os cartazes foram convertidos com qualidade 92; a redução varia conforme a complexidade visual.
- Os originais continuam disponíveis para edição, reexportação ou comparação.
- A galeria do website utiliza as derivações WebP; as imagens fornecidas continuam preservadas no pacote.

## Como demonstrar na defesa

1. Abrir o original em `02_imagem/originais/` e o derivado em `assets/images/otimizadas/webp/`.
2. Mostrar as dimensões (iguais) e os tamanhos em bytes (diferentes).
3. Explicar que WebP reduz o peso de transferência, mantendo dimensões e uma qualidade visual elevada.
4. Ampliar o texto do cartaz para confirmar legibilidade.

**Limite da evidência:** a conversão de formato e compressão está documentada. Não foi criado um projecto PSD/AI nativo; os originais e os derivados são os materiais disponíveis como equivalentes de trabalho nesta revisão. A equipa deve guardar os ficheiros de edição da ferramenta gráfica caso existam.

## Resultado global da conversão

O conjunto passou de **5 834 056 bytes** para **3 837 992 bytes**  uma redução global de **34.2%** para estes dez ficheiros. Este valor refere-se apenas às derivações WebP listadas  não ao peso total do website.
