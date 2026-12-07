# Pontos de integração futura

## Agendamento e disponibilidade

`src/services/booking.ts` define `BookingAdapter.requestBooking`. A implementação demo monta uma mensagem e link de WhatsApp. Uma implementação real pode consultar disponibilidade por serviço, profissional e data, devolver slots válidos e criar uma solicitação no backend. A UI já separa estados de seleção, validação, envio, sucesso e erro.

## Dados e administração

Os arrays de `src/data/content.ts` são a fonte demo. Em uma etapa de backend, substitua os imports por um repositório ou server action com Supabase/PostgreSQL. Entidades esperadas: establishments, services, professionals, service_professionals, availability_rules, booking_requests, customers, packages, testimonials, gallery_items e consent_records. Use autenticação, permissões e Row Level Security; não copie os dados demonstrativos para produção sem revisão.

## Analytics

`track()` em `src/lib/utils.ts` centraliza eventos locais (`niche_preview_changed`, `booking_request_started`, `booking_request_ready`). Em produção, conecte um único dispatcher a GA4, GTM ou Meta Pixel somente após consentimento e configuração de IDs em ambiente.

## WhatsApp, CRM e automação

O link `wa.me` é uma saída de demonstração. Para WhatsApp Business Platform, CRM e n8n, crie um serviço server-side autenticado e registre idempotência, consentimento, logs mínimos e tratamento de falhas. Nunca exponha tokens no bundle do navegador.

## IA, pagamentos e expansão

Recomendações, assistente, lista de espera, fidelidade, histórico, pagamentos e dashboard devem ser adicionados como módulos independentes depois que identidade, autorização, retenção e observabilidade forem definidos. O front-end atual não afirma que qualquer integração esteja ativa.
