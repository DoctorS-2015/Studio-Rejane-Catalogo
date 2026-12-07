import Link from "next/link";

export const metadata = {
  title: "Política de privacidade",
  description: "Estrutura demonstrativa de política de privacidade para personalização do estabelecimento."
};

export default function PrivacyPage() {
  return (
    <main className="min-h-screen bg-cream py-12 text-ink sm:py-20">
      <div className="container-luxury max-w-3xl">
        <Link href="/" className="text-xs font-extrabold uppercase tracking-[0.15em] text-brown hover:text-gold">← Voltar para a experiência</Link>
        <span className="eyebrow mt-16">Documento demonstrativo</span>
        <h1 className="font-display mt-5 text-6xl leading-none tracking-[-0.05em] sm:text-8xl">Política de privacidade</h1>
        <p className="mt-7 text-lg leading-8 text-brown/75">Esta página é uma estrutura editorial para o template Luxury Beauty. Antes da publicação, o estabelecimento deve substituir este conteúdo por uma política revisada juridicamente, com seus dados reais, finalidade de tratamento e canais de atendimento.</p>
        <div className="mt-14 space-y-10 border-t border-line pt-10">
          {[
            ["1. Dados tratados", "Nesta versão front-end, o formulário de solicitação não persiste dados em banco. As informações preenchidas são usadas apenas para montar uma mensagem de revisão no WhatsApp do estabelecimento."],
            ["2. Finalidade", "A finalidade demonstrativa é permitir que a pessoa escolha um serviço, profissional, data e horário desejados e encaminhe uma solicitação. Não existe confirmação automática nem disponibilidade real nesta versão."],
            ["3. Cookies e analytics", "A estrutura está preparada para consentimento de cookies e camada centralizada de analytics. Nenhuma tag de terceiros deve ser ativada antes da configuração de consentimento e das credenciais do estabelecimento."],
            ["4. Segurança", "Não insira senhas, chaves privadas ou dados sensíveis em campos públicos. A integração futura com autenticação, banco e CRM deve incluir controle de acesso, retenção mínima e políticas de segurança apropriadas."],
            ["5. Contato", "Substitua este bloco por nome empresarial, endereço, e-mail de privacidade e demais informações oficiais antes de utilizar o site com clientes."]
          ].map(([title, copy]) => <section key={title}><h2 className="font-display text-3xl text-ink">{title}</h2><p className="mt-3 text-sm leading-7 text-brown/70">{copy}</p></section>)}
        </div>
      </div>
    </main>
  );
}
