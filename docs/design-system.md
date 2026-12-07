# Design system — Luxury Beauty

## Direção

Editorial Quiet Luxury: uma linguagem sofisticada, acolhedora e contemporânea que usa respiro, contraste tipográfico e detalhes finos para elevar valor percebido sem ornamentação excessiva.

## Tokens

| Token | Valor base | Uso |
|---|---|---|
| `--color-cream` | `#FAF8F4` | Fundo predominante |
| `--color-champagne` | `#E8D9C5` | Blocos suaves, seleção e destaque |
| `--color-nude` | `#D7C2AF` | Apoio e superfícies |
| `--color-sand` | `#C7AE98` | Faixas neutras |
| `--color-brown` | `#655044` | Texto secundário e links |
| `--color-ink` | `#34251F` | Texto principal, CTA e fundo escuro |
| `--color-gold` | `#B89A70` | Acento pontual, ícones e filetes |
| `--color-line` | `rgba(101, 80, 68, .18)` | Bordas delicadas |

## Tipografia

Títulos usam Cormorant Garamond e textos funcionais usam Manrope, carregadas via `next/font/google` com `display: swap`. O display usa tamanho fluido e tracking negativo; controles usam caixa alta, tamanho reduzido e espaçamento de letras para preservar hierarquia.

## Componentes e estados

A interface compartilha botões primários escuros, botões ghost com borda fina, cards com raio `1.5rem`, bordas semânticas, foco visível dourado e feedback de seleção por fundo/contorno. Componentes interativos usam teclado, `aria-selected`, `aria-expanded`, `aria-label` ou `role=dialog` quando necessário.

## Imagens

Use imagens editoriais com função clara, `alt` descritivo e proporção definida. O hero recebe prioridade; conteúdo abaixo da primeira dobra usa lazy loading padrão. Imagens de demonstração são marcadas como tal para impedir que material conceitual seja confundido com resultado real.
