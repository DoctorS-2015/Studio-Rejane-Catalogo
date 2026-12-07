# Luxury Beauty

Template premium de experiência e conversão para salões, clínicas de estética, studios de unhas e especialistas de beleza. A aplicação foi construída como uma base modular de front-end comercial, com dados, identidade visual, catálogo, galeria, equipe, prova social demonstrativa, pacotes, FAQ, localização e agendamento orientado a WhatsApp.

## Stack

- Next.js 15 + App Router
- React 19 + TypeScript
- Tailwind CSS 3
- Framer Motion
- Lucide React
- React Hook Form + Zod
- pnpm 11

## Rodar localmente

```bash
pnpm install
pnpm dev
```

Abra `http://localhost:3000`. Para validar produção:

```bash
pnpm typecheck
pnpm lint
pnpm build
pnpm start
```

## Customizar para um cliente

A configuração central fica em `src/config/business.ts`. Edite o preset desejado ou crie outro `NicheId` para trocar nome, slogan, categoria, logo, tema, contatos, endereço, horários, links e aviso de demonstração sem alterar as seções. Os registros do catálogo ficam em `src/data/content.ts`; os cinco assets editoriais de demonstração estão versionados em `public/images/` e são referenciados por caminhos locais, portanto também funcionam quando o projeto é baixado e executado offline. Substitua imagens demonstrativas somente por imagens com autorização de uso e atualize todos os textos que hoje estão marcados como demonstração.

O telefone, WhatsApp, e-mail, Instagram, URL do site, mapa e IDs de marketing também possuem pontos de configuração em `.env.example`. Não publique os dados de exemplo atuais como se fossem comerciais reais.

## Agendamento

O fluxo em `src/components/luxury-experience.tsx` usa React Hook Form e Zod. O contrato `BookingAdapter`, em `src/services/booking.ts`, gera uma solicitação estruturada e um link `wa.me`. A implementação atual não confirma o horário nem persiste dados. Para conectar uma API futura, substitua apenas o adapter e mantenha os estados de seleção, validação, envio, sucesso e erro.

## Rotas e SEO

- `/` — landing page comercial demonstrativa.
- `/privacidade` — estrutura demonstrativa de política de privacidade.
- `/sitemap.xml` e `/robots.txt` — gerados pela Metadata API.
- `/manus-routes.json` — manifesto de rotas do Preview.

JSON-LD de `BeautySalon` só é emitido quando `NEXT_PUBLIC_BUSINESS_DATA_CONFIRMED=true`, evitando publicar dados estruturados fictícios por padrão. Configure `NEXT_PUBLIC_SITE_URL` antes do deploy.

## Design system

Os tokens ficam em `src/app/globals.css` e são expostos como variáveis semânticas. O `tailwind.config.ts` consome esses tokens para manter cor, tipografia, bordas e sombras consistentes. Consulte `docs/design-system.md` para a referência rápida.

## Integrações futuras

A base está preparada para adapters de disponibilidade, Supabase/PostgreSQL, autenticação, painel administrativo, CRM, analytics, WhatsApp Business, n8n, pagamentos, IA, lista de espera e multiestabelecimento. Nenhuma integração externa é simulada como ativa. Consulte `docs/integrations.md`.

## Estado comercial atual

O produto está pronto para demonstração e customização de front-end. Antes de vender ou publicar uma instância para um estabelecimento, revise dados, imagens autorizadas, qualificações, políticas, endereço, número de WhatsApp, analytics, consentimento, domínio, política de privacidade e integração real de disponibilidade.
