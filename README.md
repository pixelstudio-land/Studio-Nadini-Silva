# Studio Nadini Silva (`@studio.nadinisilva`)

Landing page mobile-first de **2 blocos estritos** para **Studio Nadini Silva** (Ubaíra - BA), na paleta **Alabastro Quente** (`#FAF7F2`), **Espresso** (`#2B211A`), **Caramelo Dourado** (`#8C6A4A`) e **Areia Suave** (`#E7E0D8`), com tipografia editorial `Fraunces` + `Plus Jakarta Sans`.

## Canal Oficial de Agendamento

- **WhatsApp Business:** `https://wa.me/message/7YS7SMMUCHPMP1` (configurado em `index.html` e `app.js`, preservando o link oficial intacto!)
- **Instagram:** `@studio.nadinisilva`

## Estrutura

- `index.html` — Página única sem navbar nem rodapé extenso:
  - **Bloco 1 (Hero):** Eyebrow `NS`, headline/subheadline fiéis ao briefing, CTA primário **“Agendar meu horário”** visível acima da dobra em `375×667+` e retrato editorial da Nadini em moldura em arco.
  - **Bloco 2 (Portfólio + Fechamento):** Divisor editorial, filtro rápido (`Todos` • `Brow Lamination` • `Nanopigmentação` • `Microlabial` • `Epilação`), grade `4:5` com as 8 fotos reais (rotacionadas corretamente), painel honesto para **Epilação** (enquanto não há foto enviada), Lightbox leve (teclado/swipe + cópia do procedimento) e faixa final Espresso com assinatura discreta (`Cursos e informações via direct/WhatsApp`).
- `styles.css` — Design system *quiet luxury* responsivo com contraste WCAG AA/AAA (`14.72:1` texto principal, `4.91:1` Caramelo/branco) e `prefers-reduced-motion`.
- `app.js` — Filtros, Lightbox, eventos de conversão (`dataLayer`, `fbq`, `gtag`), botão flutuante contextual e barra de progresso.
- `assets/img/` — 9 imagens reais otimizadas em WebP (`0,71 MB` total).
