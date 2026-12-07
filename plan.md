# Luxury Beauty — Plano de implementação

## Objetivo e escopo

Construir um template web premium, modular e comercializável para negócios de beleza e estética. A primeira entrega será front-end executável, com experiência de aquisição, apresentação de serviços, autoridade, agendamento demonstrativo e conversão para WhatsApp. A arquitetura ficará pronta para substituir os adapters demonstrativos por Supabase/PostgreSQL, APIs, autenticação, CRM, analytics, automações e IA sem reescrever os componentes de apresentação.

O projeto será uma única aplicação configurável para quatro nichos: Luxury Hair Studio, Luxury Aesthetic Clinic, Luxury Nail Studio e Luxury Beauty Expert. A configuração central controlará identidade, textos, contatos, seções, serviços, profissionais, depoimentos demonstrativos, galeria, pacotes, FAQ, navegação e links de conversão. Informações comerciais não verificadas serão tratadas como demonstração ou placeholder explícito, sem afirmar disponibilidade real, confirmação de agendamento, resultado clínico ou avaliação autêntica.

## Direção de design

### Explorações de estilo

- **Editorial Quiet Luxury** — 0,08: composição assimétrica, respiro generoso e contraste entre serif editorial e sans funcional.
- **Modern Atelier** — 0,06: blocos de conteúdo com ritmo de catálogo, detalhes de matéria e navegação quase arquitetônica.
- **Minimal Ritual** — 0,04: atmosfera calma, foco em cuidado personalizado, tipografia expressiva e interações lentas.

### Direção escolhida: Editorial Quiet Luxury

- **Movimento de design:** quiet luxury editorial, inspirado em revistas de beleza contemporâneas e ateliês de cuidado pessoal.
- **Princípios:** alto valor percebido sem ornamentação excessiva; hierarquia tipográfica forte; respiro e foco no conteúdo; conversão elegante, nunca agressiva.
- **Filosofia de cor:** off-white e champagne formam uma base luminosa e tátil; nude e bege aquecem a experiência; marrons ancoram confiança e legibilidade; dourado é apenas um acento de precisão.
- **Paradigma de layout:** narrativa vertical em faixas alternadas, com grids assimétricos na galeria e blocos editoriais que conduzem o olhar da inspiração para a decisão.
- **Elementos assinatura:** filetes dourados finos; marca d’água tipográfica vertical em seções-chave; cards com imagem em moldura suave e microinterações de deslocamento sutil.
- **Interação:** cada ação deve confirmar intenção com feedback claro e breve; filtros, accordion, lightbox e agendamento devem ser acessíveis e parecer parte da mesma experiência editorial.
- **Animação:** entrada por fade/translate curto e stagger discreto; hover com escala mínima e mudança de borda; respeitar `prefers-reduced-motion`; nunca animar por ornamentação.
- **Tipografia:** Cormorant Garamond para display e títulos editoriais; Manrope para navegação, corpo, números e controles. Títulos com contraste de peso e tracking refinado; corpo com largura confortável e line-height generoso.
- **Essência da marca:** uma experiência de beleza personalizada para pessoas que escolhem cuidado, técnica e atmosfera — não apenas um procedimento. Personalidade: refinada, acolhedora, segura.
- **Voz:** íntima, segura e sensorial, sem promessas exageradas. Exemplos: “Seu tempo de cuidado começa nos detalhes.” e “Escolha a experiência que combina com o seu momento.”
- **Wordmark:** “LUXURY BEAUTY” em caixa alta com tracking amplo, acompanhado de um monograma LB formado por dois arcos finos que lembram uma fita e uma moldura.
- **Cor proprietária:** marrom profundo `#34251F`, usado como assinatura de confiança em CTAs, navegação e blocos de conversão.

## Arquitetura técnica

- Next.js com App Router, React, TypeScript e Tailwind CSS.
- Componentes de interface pequenos e reutilizáveis, usando Lucide React e Framer Motion apenas onde agregarem feedback ou hierarquia.
- Dados separados por domínio em `src/config`, `src/data`, `src/types`, `src/services` e `src/lib`.
- `businessConfig` e perfis de nicho centralizados, com tema via CSS variables semânticas.
- Adapter de agendamento com contrato `BookingAdapter`, implementação demo local e função que gera mensagem estruturada de WhatsApp. Nenhum dado será persistido.
- Camada de eventos `analytics.track()` preparada para GA4/GTM/Meta Pixel, sem chamadas externas enquanto as credenciais não existirem.
- SEO via Metadata API, JSON-LD configurável, `sitemap.ts`, `robots.ts`, canonical configurável e manifesto `public/manus-routes.json`.
- `next/image` para imagens com dimensões definidas, lazy loading fora do hero e imagens de demonstração claramente marcadas quando necessário.
- Validação do agendamento com React Hook Form + Zod; sem HTML inseguro, segredos ou dados pessoais persistidos.

## Estrutura principal

```text
src/
  app/                 layout, página, estilos, sitemap, robots
  components/
    layout/            header, footer, mobile navigation, floating CTA
    sections/           hero, services, differentiators, gallery, team,
                       testimonials, packages, booking, faq, location, CTA
    ui/                 button, cards, modal, accordion, badges, headings
  config/              business, themes, niches, navigation
  data/                services, professionals, gallery, testimonials,
                       packages, faq, differentiators
  hooks/               booking, whatsapp, media queries
  lib/                 utils, validations, analytics, structured-data
  services/booking/    types, adapter, mock adapter, message builder
  types/               business, service, professional, booking
public/
  manus-routes.json
  assets/              favicon e recursos locais leves
```

## Fluxo de construção

1. Criar o esqueleto Next.js/TypeScript/Tailwind com dependências estáveis e mínimas.
2. Registrar design tokens e componentes base antes das seções.
3. Criar dados demonstrativos honestos e quatro presets de nicho.
4. Implementar a landing page completa em ordem de conversão, com navegação por âncoras.
5. Implementar interações: menu mobile, filtros, lightbox, accordion, carrossel acessível, WhatsApp e agendamento multi-etapas.
6. Integrar SEO técnico, JSON-LD condicionado a dados reais, manifesto de rotas, política de privacidade e `.env.example`.
7. Documentar design system, adapters futuros, limitações e instruções de personalização no README e em `docs/`.
8. Rodar diagnóstico TypeScript, lint, build e smoke tests HTTP; revisar logs e corrigir problemas.
9. Verificar layout desktop e mobile por captura apenas se necessário para investigar defeitos visuais.
10. Criar checkpoint no repositório canônico e preparar publicação somente se houver autorização/configuração correspondente.

## Decisões de produto

- A demonstração usa dados e imagens de portfólio genéricos, sem se passarem por clientes, resultados ou avaliações reais.
- Localização, telefone, Instagram, e-mail, horários e URL de booking ficam centralizados como dados de demonstração configuráveis, com rótulos claros.
- A confirmação final informa “solicitação encaminhada” e nunca “agendamento confirmado”.
- O WhatsApp é a conversão operacional da etapa atual; a troca futura por API real ocorrerá apenas no adapter.
- O template prioriza clareza, performance, acessibilidade e prontidão de customização sobre efeitos visuais complexos.
