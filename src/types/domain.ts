
export type NicheId = "hair" | "aesthetic" | "nails" | "expert";

export type ThemeTokens = {
  ink: string;
  brown: string;
  gold: string;
  goldText: string;
  nude: string;
  champagne: string;
  sand: string;
  cream: string;
  line: string;
};

export type BusinessConfig = {
  id: NicheId;
  businessName: string;
  eyebrow: string;
  slogan: string;
  description: string;
  businessCategory: string;
  logoMark: string;
  logoSrc?: string;
  theme: ThemeTokens;
  contact: {
    phone: string;
    whatsapp: string;
    email: string;
    instagram: string;
  };
  address: {
    label: string;
    city: string;
    mapUrl: string;
  };
  openingHours: string[];
  bookingUrl: string;
  demoNotice: string;
};

export type Service = {
  id: string;
  category: string;
  name: string;
  shortDescription: string;
  description: string;
  duration: string;
  priceLabel: string;
  image: string;
  imageAlt: string;
  featured?: boolean;
};

export type Professional = {
  id: string;
  name: string;
  role: string;
  qualification: string;
  description: string;
  image: string;
  imageAlt: string;
  serviceIds: string[];
};

export type GalleryItem = {
  id: string;
  category: string;
  title: string;
  caption: string;
  image: string;
  imageAlt: string;
  isDemonstration: boolean;
  aspect: "tall" | "wide" | "square";
};

export type Testimonial = {
  id: string;
  name: string;
  role: string;
  quote: string;
  rating: number;
  isDemonstration: boolean;
};

export type PackageExperience = {
  id: string;
  name: string;
  description: string;
  includes: string[];
  priceLabel: string;
  highlight?: boolean;
};

export type FaqItem = {
  question: string;
  answer: string;
};

export type Differential = {
  number: string;
  title: string;
  text: string;
};

export type ExperienceContent = {
  services: Service[];
  professionals: Professional[];
  gallery: GalleryItem[];
  serviceCategories: string[];
  galleryCategories: string[];
  differentials: Differential[];
  testimonials: Testimonial[];
  packages: PackageExperience[];
  faq: FaqItem[];
};

export type BookingDraft = {
  serviceId: string;
  professionalId: string;
  date: string;
  time: string;
  name: string;
  whatsapp: string;
  email?: string;
};

export type BookingResult = {
  status: "success" | "error";
  message: string;
  whatsappUrl?: string;
};
