
import type {
  NicheId,
  ExperienceContent,
  Differential
} from "@/types/domain";

import { media } from "@/data/media";

import { hairContent } from "@/data/niches/hair";
import { aestheticContent } from "@/data/niches/aesthetic";
import { nailsContent } from "@/data/niches/nails";
import { expertContent } from "@/data/niches/expert";

export { media };

export const heroImages: Record<NicheId, string> = {
  hair: media.heroHair,
  aesthetic: media.hero1,
  nails: media.heroNails,
  expert: media.heroExpert
};

export const nicheContents: Record<NicheId, ExperienceContent> = {
  hair: hairContent,
  aesthetic: aestheticContent,
  nails: nailsContent,
  expert: expertContent
};

export const differentials: Differential[] = [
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
];

export function getContentForNiche(
  niche: NicheId
): ExperienceContent {
  return nicheContents[niche];
}
