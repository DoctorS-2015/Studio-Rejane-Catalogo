
import type { ExperienceContent } from "@/types/domain";
import { media } from "@/data/media";

export const aestheticContent: ExperienceContent = {
  services: [
    {
      id: "signature-color",
      category: "Cabelos",
      name: "Escova Inteligente, Orgânica, Botox ou Hidratação",
      shortDescription: "Procedimentos elaborados de acordo com sua preferência.",
      description:
        "Uma experiência de beleza construída a partir de diagnóstico, referências e manutenção possível.",
      duration: "1h-3h",
      priceLabel: "Sob consulta",
      image: media.service2,
      imageAlt:
        "Detalhe editorial de cabelo com brilho e acabamento profissional"
    },
    {
      id: "sobrancelhas",
      category: "Sobrancelhas",
      name: "Design de Sobrancelhas - Simples ou Henna",
      shortDescription: "Um cuidado facial gentil e personalizado.",
      description:
        "Limpeza, hidratação e manobras relaxantes adaptadas às necessidades do momento.",
      duration: "35min",
      priceLabel: "Sob consulta",
      image: media.service3,
      imageAlt:
        "Mulher recebendo tratamento facial em ambiente claro e sereno",
      featured: true
    },
    {
      id: "cilios",
      category: "Cílios",
      name: "Cílios Look Francês",
      shortDescription: "Preparação de pele para ocasiões especiais.",
      description:
        "Um protocolo de viço e conforto para deixar a pele pronta para o seu próximo momento.",
      duration: "20min-30min",
      priceLabel: "Sob consulta",
      image: media.service1,
      imageAlt:
        "Tratamento facial com toalhas claras e luz suave"
    }
  ],

  professionals: [
    {
      id: "marina",
      name: "Rejane Sousa",
      role: "Beauty specialist",
      qualification:
        "Perfil Profissional · Qualificada e Certificada",
      description:
        "Há três anos realçando belezas e levantando autoestima sempre em busca de aperfeiçoamentos e novas técnicas através de certificações profissionais validadas na área da beleza.",
      image: media.professional1,
      imageAlt:
        "Retrato editorial de mulher adulta em ambiente de beleza sofisticado",
      serviceIds: [
        "signature-color",
        "sobrancelhas",
        "cilios"
      ]
    }
  ],

  gallery: [
    {
      id: "gallery-hair-01",
      category: "Cabelos",
      title: "Corte com movimento",
      caption: "Imagem real",
      image: media.service4,
      imageAlt: "Fotografia de resultado de cabelo",
      isDemonstration: true,
      aspect: "tall"
    },
    {
      id: "gallery-lashes-01",
      category: "Cílios",
      title: "Olhar em destaque",
      caption: "Imagem real",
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
      caption: "Imagem real",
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
    "Cabelos"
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
        "Da escolha do serviço ao acabamento, tudo é pensado para ser bonito e possível."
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
      name: "Regina Sousa",
      role: "Escova Inteligente",
      quote:
        "A experiência foi pensada nos mínimos detalhes e me senti verdadeiramente acolhida.",
      rating: 5,
      isDemonstration: false
    },
    {
      id: "t2",
      name: "Helena Silva",
      role: "Extensão de Cílios",
      quote:
        "Saí com a sensação de ter encontrado um cuidado que combina comigo, sem pressa e sem excessos.",
      rating: 5,
      isDemonstration: false
    },
    {
      id: "t3",
      name: "Natália Soares",
      role: "Sobrancelhas e Escova Orgânica",
      quote:
        "O atendimento foi leve, preciso e muito mais personalizado do que eu esperava, super indico pra todas as minhas amigas e conhecidas!",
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
        "Você escolhe um serviço, um profissional e um horário. Ao enviar, a solicitação é organizada e encaminhada para revisão via WhatsApp. A confirmação real depende da disponibilidade."
    },
    {
      question: "Posso cancelar ou remarcar?",
      answer:
        "Após a confirmação da reserva de horários solicitada diretamente com o profissional via Whatsapp, não é possível desmarcar ou cancelar, podendo ser remarcado para um outro horário disponível."
    },
    {
      question: "Quais formas de pagamento são aceitas?",
      answer:
        "Aceitamos todas as formas de pagamento válidas como Dinheiro, Pix, Cartões De Débito e Crédito."
    },
    {
      question: "Quanto tempo dura cada procedimento?",
      answer:
        "Cada serviço exibe uma duração estimada. O tempo pode variar conforme diagnóstico, técnica e necessidade individual."
    },
    {
      question: "O atendimento é personalizado?",
      answer:
        "Sim, a proposta da experiência é orientar a escolha a partir do que você busca."
    }
  ]
};
