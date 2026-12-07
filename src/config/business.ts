
import { media } from "@/data/media";
import type { BusinessConfig, NicheId } from "@/types/domain";
import { siteConfig } from "@/config/site";

export const luxuryThemes = {
  hair: {
    ink: "#34251F",
    brown: "#655044",
    gold: "#B89A70",
    goldText: "#80613A",
    nude: "#D7C2AF",
    champagne: "#E8D9C5",
    sand: "#C7AE98",
    cream: "#FAF8F4",
    line: "rgba(101, 80, 68, 0.18)"
  },

  aesthetic: {
    ink: "#2E2422",
    brown: "#5C4A45",
    gold: "#C9A08A",
    goldText: "#855C4A",
    nude: "#E2C5B5",
    champagne: "#F0DDD3",
    sand: "#F9F4F0",
    cream: "#FDFBF9",
    line: "rgba(92, 74, 69, 0.15)"
  },

  nails: {
    ink: "#1F2A24",
    brown: "#3A4A40",
    gold: "#8FA68E",
    goldText: "#536F57",
    nude: "#B8C9B5",
    champagne: "#E4EBE3",
    sand: "#F7F9F6",
    cream: "#FCFDFB",
    line: "rgba(58, 74, 64, 0.14)"
  },

  expert: {
    ink: "#1A2A2E",
    brown: "#3D5559",
    gold: "#5B8A8F",
    goldText: "#35666C",
    nude: "#A3C4C7",
    champagne: "#E0EBEC",
    sand: "#F4F8F8",
    cream: "#FAFCFC",
    line: "rgba(61, 85, 89, 0.14)"
  }
};

const baseContact = {
  phone: "+55 (85) 98503-1923",
  whatsapp: "5585985031923",
  email: "studiorejanesousa@gmail.com",
  instagram: "@studio_rejane_sousa"
};

export const businessConfigs: Record<NicheId, BusinessConfig> = {
  hair: {
    id: "hair",
    businessName: "Maison Lune",
    eyebrow: "HAIR DESIGN · BELEZA E AUTOCUIDADO",
    slogan: "Seu cabelo, elevado ao extraordinário.",
    description:
      "Cortes, cor e tratamentos pensados para acompanhar a sua identidade com técnica, escuta e acabamento impecável.",
    businessCategory: "Salão de beleza premium",
    logoMark: "ML",
    theme: luxuryThemes.hair,
    contact: baseContact,
    address: {
      label: "Endereço demonstrativo — personalize antes de publicar",
      city: "São Paulo, SP",
      mapUrl: ""
    },
    openingHours: [
      "Terça a sexta · 9h às 19h",
      "Sábado · 9h às 16h"
    ],
    bookingUrl: "#agendamento",
    demoNotice:
      "Demonstração comercial · substitua os dados de contato, endereço e imagens antes da publicação."
  },

  aesthetic: {
    id: "aesthetic",
    businessName: "Studio Rejane Sousa",
    eyebrow: "CÍLIOS LOOK FRANCÊS · BELEZA E AUTOCUIDADO",
    slogan: "Cuidado inteligente, beleza que permanece.",
    description:
      "Atendimento individualizado, protocolos responsáveis e uma atmosfera feita para desacelerar.",
    businessCategory: "Studio de Beleza",
    logoMark: "RS",
    logoSrc: media.logo1,
    theme: luxuryThemes.aesthetic,
    contact: baseContact,
    address: {
      label: "Rua Desembargador Guimarães, 285. Presidente Kennedy",
      city: "Fortaleza, CE",
      mapUrl: "https://maps.app.goo.gl/wpASvf5RxG2EiKWF9"
    },
    openingHours: [
      "Segunda a sexta · 8h às 20h",
      "Sábado · 9h às 18h",
      "Domingo · Sob Consulta"
    ],
    bookingUrl: "#agendamento",
    demoNotice: "Cílios, Cabelos e Sobrancelhas que encantam"
  },

  nails: {
    id: "nails",
    businessName: "Nude Atelier",
    eyebrow: "NAIL DESIGN · ARTE E SOFISTICAÇÃO",
    slogan: "Detalhes que dizem tudo.",
    description:
      "Manicure, nail design e cuidados essenciais em um estúdio intimista, onde o acabamento é parte do ritual.",
    businessCategory: "Studio de unhas e nail design",
    logoMark: "NA",
    theme: luxuryThemes.nails,
    contact: baseContact,
    address: {
      label: "Endereço demonstrativo — personalize antes de publicar",
      city: "São Paulo, SP",
      mapUrl: ""
    },
    openingHours: [
      "Terça a sexta · 10h às 20h",
      "Sábado · 9h às 17h"
    ],
    bookingUrl: "#agendamento",
    demoNotice:
      "Demonstração comercial · substitua portfólio, políticas e contatos pelo conteúdo autorizado do studio."
  },

  expert: {
    id: "expert",
    businessName: "Clara Vale",
    eyebrow: "BEAUTY EXPERIENCE · ATENDIMENTO EXCLUSIVO",
    slogan: "Um atendimento só seu.",
    description:
      "Uma curadoria de beleza para quem valoriza tempo, técnica e a tranquilidade de ser atendida de forma verdadeiramente personalizada.",
    businessCategory: "Especialista autônoma de beleza",
    logoMark: "CV",
    theme: luxuryThemes.expert,
    contact: baseContact,
    address: {
      label: "Atendimento em endereço demonstrativo",
      city: "São Paulo, SP",
      mapUrl: ""
    },
    openingHours: [
      "Atendimento sob consulta",
      "Agendamentos personalizados"
    ],
    bookingUrl: "#agendamento",
    demoNotice:
      "Demonstração comercial · confirme local, horários, credenciais e políticas antes de utilizar com clientes."
  }
};

export const defaultBusiness =
  businessConfigs[siteConfig.defaultNiche];
