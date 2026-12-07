# Relatório de testes e validação

## Evidências executadas

- `pnpm typecheck` — aprovado sem erros.
- `pnpm lint` — aprovado sem erros ou warnings após limpeza.
- `pnpm build` — aprovado; rotas estáticas `/`, `/privacidade`, `/robots.txt` e `/sitemap.xml` geradas.
- `GET /` — HTTP 200.
- `GET /manus-routes.json` — HTTP 200 com JSON válido e rotas `/` e `/privacidade`.
- `GET /sitemap.xml` e `GET /robots.txt` — HTTP 200.
- Captura desktop 1440px e mobile 390px — layout sem cortes ou sobreposições evidentes.
- Smoke test no Preview — filtro de serviços, lightbox, validação do agendamento, avanço entre etapas, seleção de data/horário, preenchimento e estado de sucesso foram exercitados.
- Console do browser durante o smoke test — sem saída de erros.

## Limitações

A validação não substitui Lighthouse em ambiente publicado, testes com leitores de tela, auditoria jurídica, validação de copy, teste de domínio real ou integração com disponibilidade e WhatsApp Business. Esses passos pertencem à personalização de cada cliente e à etapa de backend.
