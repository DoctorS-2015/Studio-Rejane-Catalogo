
import type { ExperienceContent } from "@/types/domain";
import { media } from "@/data/media";

export const nailsContent: ExperienceContent = {
  services: [
    {
      id: "nude-manicure",
      category: "Unhas",
      name: "Nude manicure",
      shortDescription: "Cuidado essencial com acabamento impecável.",
      description:
        "Cutículas cuidadas, formato harmonioso e uma paleta pensada para acompanhar tudo.",
      duration: "1h",
      priceLabel: "Sob consulta",
      image: media.heroNails,
      imageAlt:
        "Imagem demonstrativa de unhas em tons nude em uma composição elegante",
      featured: true
    }
  ],

  professionals: [
    {
      id: "marina",
      name: "Marina A.",
      role: "Nail designer",
      qualification:
        "Perfil demonstrativo · qualificação a substituir",
      description:
        "Olhar atento para propor caminhos possíveis, respeitando tempo, estilo e intenção de cada pessoa.",
      image: media.professional1,
      imageAlt:
        "Retrato editorial demonstrativo de profissional de beleza",
      serviceIds: ["nude-manicure"]
    }
  ],

  gallery: [
    {
      id: "gallery-nails-01",
      category: "Unhas",
      title: "Nude manicure",
      caption: "Imagem demonstrativa de portfólio",
      image: media.heroNails,
      imageAlt:
        "Imagem demonstrativa de composição visual para nail design",
      isDemonstration: true,
      aspect: "tall"
    }
  ],

  serviceCategories: [
    "Todos",
    "Unhas"
  ],

  galleryCategories: [
    "Todos",
    "Unhas"
  ],

  differentials: [
    {
      number: "01",
      title: "Escuta antes da técnica",
      text:
        "Cada experiência começa entendendo o que você deseja sentir e levar para a sua rotina."
    },
    {
      number: "02",
      title: "Detalhes que sustentam",
      text:
        "Da escolha dos produtos ao acabamento, tudo é pensado para ser bonito e possível."
    },
    {
      number: "03",
      title: "Tempo com intenção",
      text:
        "Um ambiente feito para desacelerar, respirar e sair se sentindo ainda mais você."
    },
    {
      number: "04",
      title: "Cuidado sem exagero",
      text:
        "Beleza contemporânea é reconhecer sua identidade, não escondê-la."
    }
  ],

  testimonials: [
    {
      id: "t1",
      name: "Cliente demonstrativa 01",
      role: "Depoimento de demonstração",
      quote:
        "A experiência foi pensada nos mínimos detalhes e me senti verdadeiramente acolhida.",
      rating: 5,
      isDemonstration: true
    },
    {
      id: "t2",
      name: "Cliente demonstrativa 02",
      role: "Depoimento de demonstração",
      quote:
        "Saí com a sensação de ter encontrado um cuidado que combina comigo, sem pressa e sem excessos.",
      rating: 5,
      isDemonstration: true
    },
    {
      id: "t3",
      name: "Cliente demonstrativa 03",
      role: "Depoimento de demonstração",
      quote:
        "O atendimento foi leve, preciso e muito mais personalizado do que eu esperava.",
      rating: 5,
      isDemonstration: true
    }
  ],

  packages: [
    {
      id: "pause",
      name: "Pausa essencial",
      description:
        "Para quando você precisa de um respiro bem escolhido.",
      includes: [
        "1 serviço principal",
        "Ritual de boas-vindas",
        "Finalização personalizada"
      ],
      priceLabel: "Montagem sob consulta"
    },
    {
      id: "signature",
      name: "Signature moment",
      description:
        "Uma curadoria de beleza para uma ocasião especial.",
      includes: [
        "Diagnóstico individual",
        "2 experiências combinadas",
        "Orientação de manutenção"
      ],
      priceLabel: "Experiência personalizada",
      highlight: true
    },
    {
      id: "monthly",
      name: "Ritual mensal",
      description:
        "Cuidado contínuo, no ritmo que faz sentido para você.",
      includes: [
        "Plano recorrente",
        "Prioridade de agenda",
        "Curadoria de serviços"
      ],
      priceLabel: "Disponível após personalização"
    }
  ],

  faq: [
    {
      question: "Como funciona o agendamento?",
      answer:
        "Você escolhe uma experiência, um profissional e um horário demonstrativo. Ao enviar, a solicitação é organizada e encaminhada para revisão via WhatsApp. A confirmação real depende do estabelecimento."
    },
    {
      question: "Posso cancelar ou remarcar?",
      answer:
        "As políticas variam por estabelecimento e devem ser cadastradas no painel comercial antes da publicação. Nesta demonstração, a orientação é confirmar a política diretamente com a equipe."
    },
    {
      question: "Quais formas de pagamento são aceitas?",
      answer:
        "Este template deixa formas de pagamento configuráveis. Inclua apenas as opções efetivamente aceitas pelo negócio na versão comercial."
    },
    {
      question: "Quanto tempo dura cada procedimento?",
      answer:
        "Cada serviço exibe uma duração estimada. O tempo pode variar conforme diagnóstico, técnica e necessidade individual."
    },
    {
      question: "O atendimento é personalizado?",
      answer:
        "Sim, a proposta da experiência é orientar a escolha a partir do que você busca. Mantenha somente informações autorizadas e verificáveis."
    },
    {
      question: "Onde vocês ficam?",
      answer:
        "O endereço mostrado nesta demonstração é um dado de exemplo e deve ser substituído pelo endereço comercial real antes de publicar."
    }
  ]
};
