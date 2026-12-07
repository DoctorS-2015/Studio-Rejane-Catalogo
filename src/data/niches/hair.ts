
import type { ExperienceContent } from "@/types/domain";
import { media } from "@/data/media";

export const hairContent: ExperienceContent = {
  services: [
    {
      id: "ritual-cut",
      category: "Cabelos",
      name: "Ritual de corte",
      shortDescription: "Visagismo, corte e finalização para a sua rotina.",
      description:
        "Uma leitura cuidadosa do seu estilo para criar forma, movimento e praticidade no dia a dia.",
      duration: "1h30",
      priceLabel: "Sob consulta",
      image: media.heroHair,
      imageAlt:
        "Mãos finalizando cabelos castanhos em um ambiente de salão sofisticado",
      featured: true
    }
  ],

  professionals: [
    {
      id: "marina",
      name: "Marina A.",
      role: "Beauty specialist",
      qualification:
        "Perfil demonstrativo · qualificação a substituir",
      description:
        "Olhar atento para propor caminhos possíveis, respeitando tempo, estilo e intenção de cada pessoa.",
      image: media.professional1,
      imageAlt:
        "Retrato editorial de mulher adulta em ambiente de beleza sofisticado",
      serviceIds: ["ritual-cut"]
    }
  ],

  gallery: [
    {
      id: "gallery-hair-01",
      category: "Cabelos",
      title: "Corte com movimento",
      caption: "Imagem demonstrativa de portfólio",
      image: media.service4,
      imageAlt: "Fotografia de resultado de cabelo",
      isDemonstration: true,
      aspect: "tall"
    },
    {
      id: "gallery-lashes-01",
      category: "Cílios",
      title: "Olhar em destaque",
      caption: "Imagem demonstrativa de portfólio",
      image: media.gallery1,
      imageAlt:
        "Fotografia demonstrativa de procedimento de cílios",
      isDemonstration: true,
      aspect: "tall"
    },
    {
      id: "gallery-brows-01",
      category: "Sobrancelhas",
      title: "Design de sobrancelhas",
      caption: "Imagem demonstrativa de portfólio",
      image: media.service3,
      imageAlt:
        "Fotografia demonstrativa de design de sobrancelhas",
      isDemonstration: true,
      aspect: "tall"
    }
  ],

  serviceCategories: [
    "Todos",
    "Cílios",
    "Sobrancelhas",
    "Cabelos"
  ],

  galleryCategories: [
    "Todos",
    "Cílios",
    "Sobrancelhas",
    "Cabelos",
    "Facial"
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
        "Sim, a proposta da experiência é orientar a escolha a partir do que você busca. Em serviços de saúde ou estética, mantenha somente informações autorizadas e verificáveis."
    },
    {
      question: "Onde vocês ficam?",
      answer:
        "O endereço mostrado nesta demonstração é um dado de exemplo e deve ser substituído pelo endereço comercial real antes de publicar."
    }
  ]
};
