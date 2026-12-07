
import type { NicheId } from "@/types/domain";

type SiteConfig = {
  mode: "demo" | "client";
  defaultNiche: NicheId;
};

export const siteConfig: SiteConfig = {
  mode: "client",
  defaultNiche: "aesthetic"
};
