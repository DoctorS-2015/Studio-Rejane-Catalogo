"use client";

import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useState, useRef } from "react";
import { createPortal } from "react-dom";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  Check,
  CheckCircle2,
  ChevronDown,
  Clock3,
  Gem,
  Instagram,
  Leaf,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  Navigation,
  Phone,
  ShieldCheck,
  Sparkles,
  Star,
  X,
  Pause,
  Play
} from "lucide-react";
import { businessConfigs, defaultBusiness } from "@/config/business";
import { siteConfig } from "@/config/site";
import {
  getContentForNiche,
  media,
  heroImages
} from "@/data/content";
import { demoBookingAdapter } from "@/services/booking";
import type { BusinessConfig, GalleryItem, NicheId } from "@/types/domain";
import { cn, track } from "@/lib/utils";

type ExperienceContent = ReturnType<typeof getContentForNiche>;

const bookingSchema = z.object({
  serviceId: z.string().min(1, "Escolha uma experiência para continuar."),
  professionalId: z.string().min(1, "Escolha um profissional para continuar."),
  date: z.string().min(1, "Escolha uma data desejada."),
  time: z.string().min(1, "Escolha um horário desejado."),
  name: z.string().min(2, "Informe seu nome."),
  whatsapp: z
  .string()
  .refine(
    (value) => value.replace(/\D/g, "").length >= 10,
    "Informe um número de WhatsApp válido."
  ),
  email: z.string().email("Confira o e-mail informado.").optional().or(z.literal(""))
});

type BookingForm = z.infer<typeof bookingSchema>;

const navItems = [
  { href: "#servicos", label: "Serviços" },
  { href: "#essencia", label: "A essência" },
  { href: "#equipe", label: "Profissionais" },
  { href: "#resultados", label: "Resultados" },
  { href: "#contato", label: "Contato" }
];

const transition = { duration: 0.65, ease: [0.22, 1, 0.36, 1] } as const;


type SmartImageProps = {
  src: string;
  alt: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
  objectPosition?: string;
  fit?: "cover" | "contain";
};

function SmartImage({
  src,
  alt,
  className,
  sizes = "(max-width: 768px) 100vw, 50vw",
  priority = false,
  objectPosition = "center",
  fit = "cover"
}: SmartImageProps) {
  return (
    <Image
      src={src}
      alt={alt}
      fill
      priority={priority}
      sizes={sizes}
      className={cn(
  fit === "contain" ? "object-contain" : "object-cover",
  className
)}
      style={{ objectPosition }}
    />
  );
}



function SectionHeading({
  eyebrow,
  title,
  copy,
  align = "left",
  titleClassName,
  copyClassName,
  eyebrowClassName
}: {
  eyebrow: string;
  title: string;
  copy?: string;
  align?: "left" | "center";
  titleClassName?: string;
  copyClassName?: string;
  eyebrowClassName?: string;
}) {
  return (
    <div className={cn("max-w-2xl", align === "center" && "mx-auto text-center")}>

      <span
        className={cn(
          "eyebrow",
          align === "center" && "justify-center",
          eyebrowClassName
        )}
      >
        {eyebrow}
      </span>

      <h2
        className={cn(
          "font-display mt-5 text-balance text-5xl font-medium leading-[0.95] tracking-[-0.045em] text-ink sm:text-6xl lg:text-7xl",
          titleClassName
        )}
      >
        {title}
      </h2>

      {copy ? (
        <p
          className={cn(
            "mt-6 max-w-xl text-base leading-8 text-brown/75 sm:text-lg",
            copyClassName
          )}
        >
          {copy}
        </p>
      ) : null}

    </div>
  );
}


function PrimaryButton({ children, href, onClick, type = "button", className, disabled = false }: { children: React.ReactNode; href?: string; onClick?: () => void; type?: "button" | "submit"; className?: string; disabled?: boolean }) {
  const classes = cn("inline-flex min-h-12 items-center justify-center gap-3 rounded-full bg-ink px-6 text-[0.7rem] font-extrabold uppercase tracking-[0.16em] text-cream transition hover:bg-brown focus-visible:outline-gold", className);
  if (href) return <a href={href} className={classes}>{children}<ArrowUpRight size={16} strokeWidth={1.8} /></a>;
  return <button type={type} onClick={onClick} className={classes} disabled={disabled}>{children}{type !== "submit" ? <ArrowUpRight size={16} strokeWidth={1.8} /> : null}</button>;
}

function GhostButton({ children, href, onClick, className }: { children: React.ReactNode; href?: string; onClick?: () => void; className?: string }) {
  const classes = cn("inline-flex min-h-12 items-center justify-center gap-3 rounded-full border border-brown/25 px-6 text-[0.7rem] font-extrabold uppercase tracking-[0.16em] text-ink transition hover:border-gold hover:text-brown focus-visible:outline-gold", className);
  if (href) return <a href={href} className={classes}>{children}<ArrowRight size={15} strokeWidth={1.8} /></a>;
  return <button type="button" onClick={onClick} className={classes}>{children}<ArrowRight size={15} strokeWidth={1.8} /></button>;
}

function Header({
  business,
  scrolled,
  menuOpen,
  setMenuOpen,
  onNicheChange
}: {
  business: BusinessConfig;
  scrolled: boolean;
  menuOpen: boolean;
  setMenuOpen: (open: boolean) => void;
  onNicheChange: (value: NicheId) => void;
}) {

  const pendingNavigationRef = useRef<string | null>(null);


const navigateToSection = (href: string) => {
  const target = document.getElementById(
    href.slice(1)
  );

  if (!target) return;

  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  target.scrollIntoView({
    behavior: reducedMotion ? "instant" : "smooth",
    block: "start"
  });
};

const handleMobileNavigation = (
  event: React.MouseEvent<HTMLAnchorElement>,
  href: string
) => {
  event.preventDefault();

  if (!document.getElementById(href.slice(1))) {
    return;
  }

  if (!menuOpen) {
    navigateToSection(href);
    return;
  }

  pendingNavigationRef.current = href;

  setMenuOpen(false);
};

  return (
    <header className={cn("fixed inset-x-0 top-0 z-50 border-b transition-all duration-500", scrolled ? "border-line bg-cream/95 shadow-sm backdrop-blur-md" : "border-white/20 bg-transparent text-white")}>
      <div className="container-luxury flex h-20 items-center justify-between gap-4 sm:h-[88px] sm:gap-5">
        <a href="#home" className="group flex items-center gap-3" aria-label="Voltar ao início">
          
<span
  className={cn(
    "relative flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-full border transition sm:h-[60px] sm:w-[60px]",
    scrolled ? "border-gold/50" : "border-white/40"
  )}
>
  {business.logoSrc ? (
    <Image
      src={business.logoSrc}
      alt={`Logotipo de ${business.businessName}`}
      fill
      sizes="60px"
      className="object-cover"
    />
  ) : (
    <span className="text-sm font-bold tracking-[0.12em] sm:text-base">
      {business.logoMark}
    </span>
  )}
</span>

          <span
  className={cn(
  "max-w-[210px] truncate text-[0.8rem] font-extrabold uppercase tracking-[0.10em] sm:max-w-none sm:text-sm sm:tracking-[0.18em]",
  scrolled ? "text-ink" : "text-white"
)}
>
  {business.businessName}
</span>
        </a>

        <nav className="hidden items-center gap-7 lg:flex" aria-label="Navegação principal">
          {navItems.map((item) => <a key={item.href} href={item.href} className={cn("text-[0.68rem] font-bold uppercase tracking-[0.15em] transition hover:text-gold", scrolled ? "text-brown/75" : "text-white/80")}>{item.label}</a>)}
        </nav>

        <div className="flex items-center gap-3">
          
{siteConfig.mode === "demo" && (
  <>
    <label
      className="sr-only"
      htmlFor="niche-selector"
    >
      Escolher demonstração de nicho
    </label>

    <select
      id="niche-selector"
      value={business.id}
      onChange={(event) =>
        onNicheChange(event.target.value as NicheId)
      }
      className={cn(
        "hidden h-10 rounded-full border bg-transparent px-3 text-[0.62rem] font-extrabold uppercase tracking-[0.12em] outline-none transition md:block",
        scrolled
          ? "border-line text-brown"
          : "border-white/30 text-white"
      )}
    >
      <option value="hair">Hair studio</option>
      <option value="aesthetic">Aesthetic clinic</option>
      <option value="nails">Nail studio</option>
      <option value="expert">Beauty expert</option>
    </select>
  </>
)}

          <a
  href="#agendamento"
  onClick={(event) => {
    if (window.innerWidth < 1024) {
      handleMobileNavigation(event, "#agendamento");
    }
  }}
  className={cn(
    "hidden rounded-full px-5 py-3 text-[0.67rem] font-extrabold uppercase tracking-[0.14em] transition sm:inline-flex",
    scrolled
      ? "bg-ink text-cream hover:bg-brown"
      : "bg-white text-ink hover:bg-champagne"
  )}
>
  Agendar agora
</a>
          <button type="button" onClick={() => setMenuOpen(!menuOpen)} aria-expanded={menuOpen} aria-controls="mobile-navigation" className={cn("flex h-10 w-10 items-center justify-center rounded-full border lg:hidden", scrolled ? "border-line text-ink" : "border-white/30 text-white")} aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}>{menuOpen ? <X size={18} /> : <Menu size={18} />}</button>
        </div>
      </div>
      <AnimatePresence
  onExitComplete={() => {
    const href = pendingNavigationRef.current;

    if (!href) return;

    pendingNavigationRef.current = null;

    navigateToSection(href);
  }}
>
  {menuOpen ? (
    <motion.div
      id="mobile-navigation" initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden border-t border-line bg-cream lg:hidden">
            <nav
  className="container-luxury flex max-h-[calc(100dvh-80px)] flex-col gap-1 overflow-y-auto overscroll-contain py-5 sm:max-h-[calc(100dvh-88px)]"
  aria-label="Navegação mobile"
>
              
{navItems.map((item) => (
  <a
    key={item.href}
    href={item.href}
    onClick={(event) =>
      handleMobileNavigation(event, item.href)
    }
    className="rounded-xl px-3 py-3 text-sm font-bold text-brown transition hover:bg-champagne/40 active:bg-champagne/60"
  >
    {item.label}
  </a>
))}

              
{siteConfig.mode === "demo" && (
  <div className="mt-4 border-t border-line pt-4">
    <label
      htmlFor="mobile-niche-selector"
      className="mb-2 block text-[0.65rem] font-extrabold uppercase tracking-[0.15em] text-brown/60"
    >
      Visualizar demonstração
    </label>

    <select
      id="mobile-niche-selector"
      value={business.id}
      onChange={(event) => {
        onNicheChange(event.target.value as NicheId);
        setMenuOpen(false);
      }}
      className="h-11 w-full rounded-xl border border-line bg-white px-3 text-sm text-ink"
    >
      <option value="hair">Hair studio</option>
      <option value="aesthetic">Aesthetic clinic</option>
      <option value="nails">Nail studio</option>
      <option value="expert">Beauty expert</option>
    </select>
  </div>
)}

              <a
  href="#agendamento"
  onClick={(event) =>
    handleMobileNavigation(event, "#agendamento")
  }
  className="mt-3 inline-flex min-h-12 items-center justify-center rounded-full bg-ink px-5 py-3 text-xs font-extrabold uppercase tracking-[0.15em] text-cream transition active:scale-[0.98]"
>
  Agendar agora
</a>
            </nav>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}

function Hero({ business }: { business: BusinessConfig }) {
  return (
    <section id="home" className="relative isolate min-h-[620px] overflow-hidden bg-ink text-white sm:min-h-[760px] lg:min-h-[820px]">
      <div className="absolute inset-0 -z-20"><SmartImage
  src={heroImages[business.id]}
  alt={`Ambiente e serviços de ${business.businessCategory.toLowerCase()}`}
  priority
  sizes="100vw"
  objectPosition="center 35%"
/></div>
      <div
  className="absolute inset-0 -z-10"
  style={{
    background:
      "linear-gradient(90deg, color-mix(in srgb, var(--color-ink) 92%, transparent) 0%, color-mix(in srgb, var(--color-ink) 70%, transparent) 42%, transparent 88%)"
  }}
/>

<div
  className="absolute inset-0 -z-10"
  style={{
    background:
      "linear-gradient(0deg, color-mix(in srgb, var(--color-ink) 48%, transparent), transparent 45%)"
  }}
/>
      <div className="container-luxury relative flex min-h-[650px] items-end pb-16 pt-32 sm:min-h-[760px] sm:pb-24 lg:min-h-[820px]">
        <div className="max-w-3xl">
          <motion.span
  initial={{ opacity: 0, y: 18 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ ...transition, delay: 0.1 }}
  className="eyebrow text-champagne"
  style={
    business.id === "aesthetic" &&
    business.businessName === "Studio Rejane Sousa" &&
    heroImages[business.id] === "/images/rej.jpeg"
      ? {
          color: "#FFF0E7",
          textShadow: "0 1px 8px rgba(0, 0, 0, 0.55)"
        }
      : undefined
  }
>
  {business.eyebrow}
</motion.span>
          <motion.h1 initial={{ opacity: 0, y: 26 }} animate={{ opacity: 1, y: 0 }} transition={{ ...transition, delay: 0.18 }} className="serif-display mt-7 max-w-3xl text-white text-balance">{business.slogan}</motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ ...transition, delay: 0.28 }} className="mt-8 max-w-lg text-base leading-8 text-white/75 sm:text-lg">{business.description}</motion.p>
          <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ ...transition, delay: 0.36 }} className="mt-9 flex flex-col gap-3 sm:flex-row">
            <PrimaryButton href="#agendamento" className="bg-champagne text-ink hover:bg-white">Agendar agora</PrimaryButton>
            <GhostButton href="#servicos" className="border-white/35 text-white hover:border-champagne hover:text-champagne">Conhecer serviços</GhostButton>
          </motion.div>
          <div className="mt-16 grid max-w-xl grid-cols-3 gap-4 border-t border-white/20 pt-5 sm:gap-8">
            {["Escuta antes da técnica", "Detalhes que sustentam", "Tempo com intenção"].map((item, index) => <div key={item} className="flex gap-2 text-[0.65rem] font-semibold uppercase leading-5 tracking-[0.1em] text-white/65"><span className="font-display text-lg font-medium text-champagne">0{index + 1}</span><span>{item}</span></div>)}
          </div>
        </div>
        <span className="absolute bottom-24 right-0 hidden -rotate-90 text-[0.62rem] font-bold uppercase tracking-[0.3em] text-white/50 lg:block">Role para descobrir</span>
      </div>
    </section>
  );
}

function IntroStrip() {
  return (
    <section className="border-b border-t border-line bg-cream">
      <div className="container-luxury grid gap-7 py-8 sm:grid-cols-3 sm:gap-10 sm:py-10">
        {[{ icon: Sparkles, title: "Experiência personalizada", text: "Um olhar inteiro para o que você busca." }, { icon: ShieldCheck, title: "Técnica com presença", text: "Escolhas responsáveis e acabamento atento." }, { icon: Gem, title: "Valor nos detalhes", text: "Do primeiro contato ao último cuidado." }].map(({ icon: Icon, title, text }) => <div key={title} className="flex items-start gap-4"><Icon size={20} strokeWidth={1.3} className="mt-1 text-gold" /><div><h2 className="text-sm font-bold text-ink">{title}</h2><p className="mt-1 text-sm leading-6 text-brown/65">{text}</p></div></div>)}
      </div>
    </section>
  );
}

function ServicesSection({
  onBook,
  content
}: {
  onBook: (serviceId: string) => void;
  content: ExperienceContent;
}) {
  const [activeCategory, setActiveCategory] = useState("Todos");
  const filteredServices =
  activeCategory === "Todos"
    ? content.services
    : content.services.filter(
        (service) => service.category === activeCategory
      );
  return (
    <section id="servicos" className="section-space bg-cream">
      <div className="container-luxury">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end"><SectionHeading eyebrow="Escolha sua experiência" title="Beleza com intenção, técnica e tempo." copy="Um catálogo demonstrativo para apresentar o que torna o seu atendimento único." /><div className="flex flex-wrap gap-2 lg:pb-2" role="tablist" aria-label="Filtrar serviços">{content.serviceCategories.map((category) => <button type="button" key={category} role="tab" aria-selected={activeCategory === category} onClick={() => setActiveCategory(category)} className={cn("rounded-full border px-4 py-2.5 text-[0.65rem] font-extrabold uppercase tracking-[0.13em] transition", activeCategory === category ? "border-ink bg-ink text-cream" : "border-line text-brown/70 hover:border-gold hover:text-brown")}>{category}</button>)}</div></div>
        <motion.div layout className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filteredServices.map((service, index) => <motion.article layout key={service.id} initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.97 }} transition={{ ...transition, delay: index * 0.04 }} className={cn(
  "group overflow-hidden rounded-luxury border border-line bg-white",
  service.featured && "lg:translate-y-7"
)}>
              <div className="image-wrap relative aspect-[4/5]"><SmartImage src={service.image} alt={service.imageAlt} sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" />
<span className="absolute left-4 top-4 rounded-full border border-white/20 bg-ink/65 px-3 py-2 text-[0.6rem] font-bold uppercase tracking-[0.13em] text-white/90 shadow-sm backdrop-blur-md">
  {service.category}
</span>
<div className="absolute inset-x-4 bottom-4 flex items-center justify-between text-white"><span className="flex items-center gap-2 text-xs font-bold"><Clock3 size={14} /> {service.duration}</span><span className="rounded-full bg-ink/75 px-3 py-2 text-[0.62rem] font-bold uppercase tracking-[0.1em] backdrop-blur-sm">{service.priceLabel}</span></div></div>
              <div className="p-6 sm:p-7"><h3 className="font-display text-3xl leading-none tracking-[-0.02em] text-ink">{service.name}</h3><p className="mt-3 text-sm leading-6 text-brown/65">{service.shortDescription}</p><button type="button" onClick={() => onBook(service.id)} className="mt-6 inline-flex items-center gap-2 text-[0.66rem] font-extrabold uppercase tracking-[0.14em] text-brown transition hover:text-gold">Escolher experiência <ArrowUpRight size={15} /></button></div>
            </motion.article>)}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}

function EssenceSection({ content }: { content: ExperienceContent }) {
  return (
    <section id="essencia" className="section-space overflow-hidden bg-champagne/35">
      <div className="container-luxury grid items-center gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-24">
        <div className="relative pl-8 sm:pl-16"><div className="absolute bottom-8 left-0 top-8 w-px bg-gold/70" /><span className="absolute left-0 top-0 font-display text-5xl font-medium text-gold/80">“</span><p className="font-display max-w-lg text-4xl leading-[1.05] tracking-[-0.04em] text-ink sm:text-6xl">O luxo está em ser atendida como alguém que não precisa caber em uma fórmula.</p><p className="mt-8 max-w-md text-sm leading-7 text-brown/70">O Studio Rejane Sousa é um espaço dedicado à beleza, autoestima e bem-estar. Oferecemos cuidados personalizados em cabelo, sobrancelhas e cílios, valorizando a beleza única de cada cliente com carinho, dedicação e atenção à cada detalhe.</p></div>
        <div><span className="eyebrow">Studio Rejane Sousa</span><div className="mt-10 grid gap-7 sm:grid-cols-2">{content.differentials.map((item) => <div key={item.number} className="border-t border-line pt-5"><span className="font-display text-2xl text-gold">{item.number}</span><h3 className="mt-5 text-lg font-bold text-ink">{item.title}</h3><p className="mt-2 text-sm leading-7 text-brown/70">{item.text}</p></div>)}</div></div>
      </div>
    </section>
  );
}

function GallerySection({
  onOpen,
  content
}: {
  onOpen: (
    item: GalleryItem,
    trigger: HTMLButtonElement,
    visibleItems: GalleryItem[]
  ) => void;
  content: ExperienceContent;
}) {
  const [activeCategory, setActiveCategory] = useState("Todos");
  const filtered =
  activeCategory === "Todos"
    ? content.gallery
    : content.gallery.filter(
        (item) => item.category === activeCategory
      );
  return (
    <section id="resultados" className="section-space bg-ink text-cream">
      <div className="container-luxury"><div className="flex flex-col justify-between gap-8 md:flex-row md:items-end"><SectionHeading
  eyebrow="Galeria de Resultados"
  title="O resultado começa antes do espelho."
  copy="Beleza e transformação com profissionalismo e excelência. Cada resultado realizado com técnica, dedicação e atenção aos detalhes, valorizando a beleza e autoestima."
  titleClassName="text-white"
  copyClassName="text-white/70"
  eyebrowClassName="text-champagne"
/><div className="flex flex-wrap gap-2 md:pb-2" role="tablist" aria-label="Filtrar galeria">{content.galleryCategories.map((category) => <button type="button" key={category} role="tab" aria-selected={activeCategory === category} onClick={() => setActiveCategory(category)} className={cn("rounded-full border px-4 py-2.5 text-[0.65rem] font-extrabold uppercase tracking-[0.13em] transition", activeCategory === category ? "border-champagne bg-champagne text-ink" : "border-white/20 text-white/65 hover:border-champagne hover:text-champagne")}>{category}</button>)}</div></div>
        <motion.div
  layout
  className="mt-14 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3"
>
          
<AnimatePresence mode="popLayout">
  {filtered.map((item, index) => (
    <motion.button
      type="button"
      key={item.id}
      layout
      initial={{ opacity: 0, y: 14, scale: 0.985 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 10, scale: 0.985 }}
      transition={{
        duration: 0.28,
        ease: [0.22, 1, 0.36, 1],
        delay: index * 0.025
      }}
      onClick={(event) =>
  onOpen(item, event.currentTarget, filtered)
}
      className="group image-wrap relative aspect-[4/5] overflow-hidden rounded-luxury text-left"
      aria-label={`Abrir imagem: ${item.title}`}
    >
      <SmartImage
        src={item.image}
        alt={item.imageAlt}
        sizes="(max-width: 640px) 50vw, (max-width: 1024px) 50vw, 33vw"
      />

      <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-transparent to-transparent opacity-80 transition duration-300 group-hover:opacity-100" />

      <div className="absolute inset-x-4 bottom-4 sm:inset-x-5 sm:bottom-5">
        <span className="text-[0.6rem] font-extrabold uppercase tracking-[0.15em] text-champagne">
          {item.category}
        </span>

        <h3 className="mt-1 font-display text-xl text-white sm:text-2xl">
          {item.title}
        </h3>

        <p className="mt-1 text-xs text-white/70">
          {item.caption}
        </p>
      </div>
    </motion.button>
  ))}
</AnimatePresence>
</motion.div>
      </div>
    </section>
  );
}

function TeamSection({
  onBook,
  content
}: {
  onBook: (serviceId: string) => void;
  content: ExperienceContent;
}) {
  return (
    <section id="equipe" className="section-space bg-cream">
      <div className="container-luxury"><div className="flex flex-col justify-between gap-8 md:flex-row md:items-end"><SectionHeading eyebrow="Quem cuida de você" title="Pessoas por trás de cada detalhe." copy="Conheça os profissionais que fazem parte do nosso espaço. Dedicados a oferecer um atendimento de qualidade com carinho, compromisso e excelência em cada serviço." /><span className="hidden font-display text-8xl leading-none text-champagne md:block">{String(content.professionals.length).padStart(2, "0")}</span></div><div className="mt-14 grid gap-5 md:grid-cols-3">{content.professionals.map((professional) => <article key={professional.id} className="group"><div className="image-wrap relative aspect-[4/5] rounded-luxury"><SmartImage
  src={professional.image}
  alt={professional.imageAlt}
  sizes="(max-width: 768px) 100vw, 33vw"
  objectPosition="center 25%"
/>
{/* <span className="absolute bottom-4 left-4 rounded-full bg-cream/90 px-3 py-2 text-[0.6rem] font-extrabold uppercase tracking-[0.12em] text-brown">Perfil demonstrativo</span> */}
</div><div className="mt-5 border-b border-line pb-6"><div className="flex items-start justify-between gap-5"><div><h3 className="font-display text-3xl leading-none text-ink">{professional.name}</h3><p className="mt-2 text-xs font-extrabold uppercase tracking-[0.13em] text-gold">{professional.role}</p></div><button type="button" onClick={() => onBook(professional.serviceIds[0])} className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-line text-brown transition hover:border-gold hover:text-gold" aria-label={`Agendar com ${professional.name}`}><ArrowUpRight size={17} /></button></div><p className="mt-4 text-sm leading-6 text-brown/70">{professional.description}</p><p className="mt-4 text-xs font-semibold text-brown/55">{professional.qualification}</p></div></article>)}</div></div>
    </section>
  );
}



function TestimonialsSection({
  content
}: {
  content: ExperienceContent;
}) {
  const [active, setActive] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const shouldReduceMotion = useReducedMotion();

  const testimonials = content.testimonials;
  const testimonial = testimonials[active];

  useEffect(() => {
    if (active >= testimonials.length) {
      setActive(0);
    }
  }, [active, testimonials.length]);

  useEffect(() => {
    if (
      isPaused ||
      shouldReduceMotion ||
      testimonials.length < 2
    ) {
      return;
    }

    const timer = window.setInterval(() => {
      setActive((current) =>
        (current + 1) % testimonials.length
      );
    }, 4000);

    return () => window.clearInterval(timer);
  }, [active, isPaused, shouldReduceMotion, testimonials.length]);

  if (!testimonial) return null;

  const previous = () => {
    setActive((current) =>
      (current - 1 + testimonials.length) % testimonials.length
    );
  };

  const next = () => {
    setActive((current) =>
      (current + 1) % testimonials.length
    );
  };

  return (
    <section className="section-space overflow-hidden bg-sand/20">
      <div className="container-luxury grid gap-12 lg:grid-cols-[0.55fr_1.45fr] lg:items-end">

        <SectionHeading
          eyebrow="Quem experimenta sempre volta"
          title="Quando o cuidado encontra a confiança."
          copy="Depoimentos de satisfação de quem experimentou um procedimento conosco e além de voltar, indica para os seus."
        />

        <div className="relative border-t border-line pt-8 sm:pt-10">

          <div
            className="flex gap-1 text-gold"
            aria-label={`${testimonial.rating} de 5 estrelas`}
          >
            {Array.from(
              { length: testimonial.rating },
              (_, index) => (
                <Star
                  key={index}
                  size={17}
                  fill="currentColor"
                  strokeWidth={1}
                />
              )
            )}
          </div>

          <div className="relative mt-7 min-h-[250px] sm:min-h-[225px] lg:min-h-[250px]">

            <AnimatePresence mode="wait" initial={false}>
              <motion.blockquote
                key={testimonial.id}
                initial={
                  shouldReduceMotion
                    ? { opacity: 0 }
                    : { opacity: 0, y: 18 }
                }
                animate={{ opacity: 1, y: 0 }}
                exit={
                  shouldReduceMotion
                    ? { opacity: 0 }
                    : { opacity: 0, y: -14 }
                }
                transition={{ duration: 0.35, ease: "easeOut" }}
                className="font-display text-4xl leading-[1.04] tracking-[-0.035em] text-ink sm:text-5xl"
              >
                “{testimonial.quote}”
              </motion.blockquote>
            </AnimatePresence>

          </div>

          <div className="flex flex-col gap-6 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">

            <div>
              <p className="text-sm font-bold text-ink">
                {testimonial.name}
              </p>

              <p className="mt-1 text-xs uppercase tracking-[0.1em] text-brown/55">
                {testimonial.role}
              </p>
            </div>

            <div className="flex items-center gap-2">

              <button
                type="button"
                onClick={() => setIsPaused((current) => !current)}
                className="flex h-11 w-11 items-center justify-center rounded-full border border-line text-brown transition hover:border-gold"
                aria-label={
                  isPaused
                    ? "Retomar depoimentos automáticos"
                    : "Pausar depoimentos automáticos"
                }
              >
                {isPaused ? <Play size={16} /> : <Pause size={16} />}
              </button>

              <button
                type="button"
                onClick={previous}
                className="flex h-11 w-11 items-center justify-center rounded-full border border-line text-brown transition hover:border-gold"
                aria-label="Depoimento anterior"
              >
                <ArrowLeft size={16} />
              </button>

              <button
                type="button"
                onClick={next}
                className="flex h-11 w-11 items-center justify-center rounded-full border border-line text-brown transition hover:border-gold"
                aria-label="Próximo depoimento"
              >
                <ArrowRight size={16} />
              </button>

            </div>
          </div>

          <div
            className="mt-7 flex items-center gap-2"
            aria-label={`Depoimento ${active + 1} de ${testimonials.length}`}
          >
            {testimonials.map((item, index) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setActive(index)}
                aria-label={`Ir para depoimento ${index + 1}`}
                aria-current={active === index ? "true" : undefined}
                className={cn(
                  "h-2.5 rounded-full transition-all duration-300",
                  active === index
                    ? "w-8 bg-ink"
                    : "w-2.5 bg-brown/25 hover:bg-brown/55"
                )}
              />
            ))}
          </div>

          <p className="mt-4 text-[0.65rem] font-semibold uppercase tracking-[0.12em] text-brown/45">
            {String(active + 1).padStart(2, "0")} / {String(testimonials.length).padStart(2, "0")}
          </p>

        </div>
      </div>
    </section>
  );
}



function PackagesSection({
  onBook,
  content
}: {
  onBook: (serviceId?: string) => void;
  content: ExperienceContent;
}) {
  return <section className="section-space bg-cream"><div className="container-luxury"><SectionHeading eyebrow="Experiências combinadas" title="Escolha um ritual, não apenas um serviço." copy="Pacotes demonstrativos que podem ser conectados a regras comerciais, recorrência e pagamentos em uma etapa futura." /><div className="mt-14 grid gap-4 lg:grid-cols-3">{content.packages.map((item) => <article key={item.id} className={cn("relative flex flex-col rounded-luxury border p-7 sm:p-9", item.highlight ? "border-ink bg-ink text-cream" : "border-line bg-white")}><div className="flex items-center justify-between"><span className={cn("text-[0.65rem] font-extrabold uppercase tracking-[0.16em]", item.highlight ? "text-champagne" : "text-gold")}>{item.highlight ? "Experiência em destaque" : "Experiência"}</span><Leaf size={18} strokeWidth={1.2} className={item.highlight ? "text-champagne" : "text-gold"} /></div><h3 className="font-display mt-8 text-4xl leading-none">{item.name}</h3><p className={cn("mt-4 text-sm leading-6", item.highlight ? "text-white/70" : "text-brown/70")}>{item.description}</p><div className={cn("my-7 h-px", item.highlight ? "bg-white/20" : "bg-line")} /><ul className="flex flex-1 flex-col gap-3">{item.includes.map((include) => <li key={include} className="flex items-start gap-3 text-sm"><CheckCircle2 size={16} className={item.highlight ? "mt-0.5 text-champagne" : "mt-0.5 text-gold"} />{include}</li>)}</ul><div className="mt-8 flex items-center justify-between gap-4"><span className={cn("text-xs font-bold", item.highlight ? "text-white/70" : "text-brown/60")}>{item.priceLabel}</span><button type="button" onClick={() => onBook()} className={cn("flex h-11 w-11 items-center justify-center rounded-full border transition", item.highlight ? "border-white/25 text-champagne hover:border-champagne" : "border-line text-brown hover:border-gold")} aria-label={`Conhecer ${item.name}`}><ArrowUpRight size={16} /></button></div></article>)}</div></div></section>;
}

function BookingSection({
  business,
  initialServiceId,
  onResetInitial,
  content
}: {
  business: BusinessConfig;
  initialServiceId?: string;
  onResetInitial: () => void;
  content: ExperienceContent;
}) {
  const [step, setStep] = useState(0);
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [result, setResult] = useState<{ message: string; whatsappUrl?: string } | null>(null);
  const [today, setToday] = useState("");
  const { register, handleSubmit, setValue, watch, trigger, reset, formState: { errors } } = useForm<BookingForm>({ resolver: zodResolver(bookingSchema), mode: "onTouched", defaultValues: { serviceId: initialServiceId || "", professionalId: "", date: "", time: "", name: "", whatsapp: "", email: "" } });
  const selectedServiceId = watch("serviceId");
  const selectedProfessionalId = watch("professionalId");
  const selectedTime = watch("time");

  useEffect(() => {
    const now = new Date();

const localDate = new Date(
  now.getTime() - now.getTimezoneOffset() * 60000
)
  .toISOString()
  .split("T")[0];

setToday(localDate);
  }, []);

  useEffect(() => {
    if (initialServiceId) {
      setValue("serviceId", initialServiceId, { shouldValidate: true });
      setValue("professionalId", "");
      setStatus("idle");
      setResult(null);
      setStep(0);
      onResetInitial();
    }
  }, [initialServiceId, onResetInitial, setValue]);

  const selectedService = content.services.find(
  (service) => service.id === selectedServiceId
);
  const availableProfessionals = selectedService
  ? content.professionals.filter((professional) =>
      professional.serviceIds.includes(selectedService.id)
    )
  : content.professionals;
  const times = ["09:00", "10:30", "13:30", "15:00", "17:30"];
  const fieldsByStep: Array<(keyof BookingForm)[]> = [["serviceId"], ["professionalId"], ["date", "time"], ["name", "whatsapp", "email"]];

  async function nextStep() {
    const valid = await trigger(fieldsByStep[step]);
    if (valid) setStep((current) => Math.min(current + 1, 3));
  }


async function onSubmit(values: BookingForm) {
  const service = content.services.find(
    (item) => item.id === values.serviceId
  );

  const professional = content.professionals.find(
    (item) => item.id === values.professionalId
  );

  if (!service || !professional || !professional.serviceIds.includes(service.id)) {
    setStatus("error");
    setResult({
      message: "Não foi possível identificar uma combinação válida de serviço e profissional."
    });
    return;
  }

  setStatus("submitting");
  setResult(null);

  try {
    track("booking_request_started", {
      service: service.name
    });

    const bookingResult =
      await demoBookingAdapter.requestBooking(
        values,
        { business, service, professional }
      );

    setStatus(
      bookingResult.status === "success"
        ? "success"
        : "error"
    );

    setResult({
      message: bookingResult.message,
      whatsappUrl: bookingResult.whatsappUrl
    });

    if (bookingResult.status === "success") {
      track("booking_request_ready", {
        service: service.name,
        professional: professional.name
      });
    }
  } catch {
    setStatus("error");

    setResult({
      message: "Ocorreu um problema ao preparar sua solicitação. Tente novamente."
    });
  }
}


  return (
    <section id="agendamento" className="section-space bg-champagne/40"><div className="container-luxury grid gap-12 lg:grid-cols-[0.75fr_1.25fr] lg:gap-24"><div className="lg:sticky lg:top-28 lg:self-start"><span className="eyebrow">Seu próximo momento</span><h2 className="font-display mt-5 text-5xl leading-[0.94] tracking-[-0.045em] text-ink sm:text-6xl">Vamos encontrar o cuidado certo para você?</h2><p className="mt-6 max-w-md text-sm leading-7 text-brown/70">Aqui você irá solicitar o agendamento do melhor dia e horário para o seu procedimento de Beleza. Lembre-se, os horários estão sujeitos à verificação de disponibilidade via Whatsapp.</p><div className="mt-10 flex items-start gap-4 border-t border-line pt-5"><CalendarDays size={20} className="mt-0.5 text-gold" /><div><p className="text-sm font-bold text-ink">Solicitação em poucos passos</p><p className="mt-1 text-sm leading-6 text-brown/65"></p></div></div></div>
      <div className="rounded-luxury border border-line bg-white p-5 shadow-soft sm:p-8">
        {status === "success" && result ? <div className="flex min-h-[490px] flex-col items-center justify-center text-center"><div className="flex h-16 w-16 items-center justify-center rounded-full bg-champagne text-ink"><Check size={28} /></div><span className="eyebrow mt-8">Solicitação pronta</span><h3 className="font-display mt-4 max-w-md text-4xl leading-none text-ink">Seu momento está quase marcado.</h3><p className="mt-5 max-w-md text-sm leading-7 text-brown/70">{result.message}</p>{result.whatsappUrl ? <a href={result.whatsappUrl} target="_blank" rel="noreferrer" className="mt-8 inline-flex min-h-12 items-center gap-3 rounded-full bg-ink px-6 text-[0.7rem] font-extrabold uppercase tracking-[0.14em] text-cream transition hover:bg-brown">Abrir WhatsApp e revisar <MessageCircle size={16} /></a> : null}<button type="button" onClick={() => { reset({ serviceId: "", professionalId: "", date: "", time: "", name: "", whatsapp: "", email: "" }); setStatus("idle"); setResult(null); setStep(0); }} className="mt-5 text-xs font-bold uppercase tracking-[0.12em] text-brown/60 underline underline-offset-4">Fazer outra solicitação</button></div> : <form onSubmit={handleSubmit(onSubmit)} noValidate>
          <div className="mb-7">
  <div className="mb-2 flex items-center justify-between text-xs font-bold text-brown/60">
    <span>Etapa {step + 1} de 4</span>
    <span>{Math.round(((step + 1) / 4) * 100)}%</span>
  </div>

  <div
    className="h-1.5 overflow-hidden rounded-full bg-champagne"
    role="progressbar"
    aria-valuemin={1}
    aria-valuemax={4}
    aria-valuenow={step + 1}
    aria-label={`Etapa ${step + 1} de 4`}
  >
    <div
      className="h-full rounded-full bg-ink transition-all duration-500"
      style={{
        width: `${((step + 1) / 4) * 100}%`
      }}
    />
  </div>
</div>
          <div className="flex items-center justify-between border-b border-line pb-6"><div><span className="eyebrow">Solicitação de Agendamento</span><h3 className="font-display mt-3 text-3xl text-ink">{["Escolha o serviço", "Escolha o profissional", "Escolha data e hora", "Seus dados"] [step]}</h3></div><span className="font-display text-4xl text-champagne">0{step + 1}<span className="text-lg text-brown/35">/04</span></span></div>
          <input type="hidden" {...register("serviceId")} /><input type="hidden" {...register("professionalId")} />
          {step === 0 ? <div className="mt-7 grid gap-3">{content.services.map((service) => <button type="button" key={service.id} onClick={() => {
  setValue("serviceId", service.id, {
    shouldValidate: true
  });

  setValue("professionalId", "", {
    shouldValidate: true
  });
}} className={cn("flex items-center justify-between rounded-2xl border p-4 text-left transition", selectedServiceId === service.id ? "border-ink bg-cream" : "border-line hover:border-gold")}><span><span className="block font-display text-2xl text-ink">{service.name}</span><span className="mt-1 block text-xs text-brown/60">{service.category} · {service.duration} · {service.priceLabel}</span></span>{selectedServiceId === service.id ? <CheckCircle2 className="shrink-0 text-gold" size={20} /> : <ArrowRight className="shrink-0 text-brown/45" size={18} />}</button>)}{errors.serviceId ? <p role="alert" className="text-xs font-semibold text-red-700">{errors.serviceId.message}</p> : null}</div> : null}
          {step === 1 ? <div className="mt-7 grid gap-3">{availableProfessionals.map((professional) => <button type="button" key={professional.id} onClick={() => setValue("professionalId", professional.id, { shouldValidate: true })} className={cn("flex items-center justify-between rounded-2xl border p-4 text-left transition", selectedProfessionalId === professional.id ? "border-ink bg-cream" : "border-line hover:border-gold")}><span><span className="block font-display text-2xl text-ink">{professional.name}</span><span className="mt-1 block text-xs text-brown/60">{professional.role}</span></span>{selectedProfessionalId === professional.id ? <CheckCircle2 className="shrink-0 text-gold" size={20} /> : <ArrowRight className="shrink-0 text-brown/45" size={18} />}</button>)}{errors.professionalId ? <p role="alert" className="text-xs font-semibold text-red-700">{errors.professionalId.message}</p> : null}</div> : null}
          {step === 2 ? <div className="mt-7 space-y-7"><div><label htmlFor="booking-date" className="mb-2 block text-xs font-extrabold uppercase tracking-[0.12em] text-brown">Data desejada</label><input id="booking-date" type="date" min={today} {...register("date")} className="h-12 w-full rounded-xl border border-line bg-cream px-4 text-sm text-ink outline-none transition focus:border-gold" />{errors.date ? <p role="alert" className="mt-2 text-xs font-semibold text-red-700">{errors.date.message}</p> : null}</div><div><span className="mb-3 block text-xs font-extrabold uppercase tracking-[0.12em] text-brown">Horário desejado</span><div className="grid grid-cols-2 gap-2 sm:grid-cols-5">{times.map((time) => <button type="button" key={time} onClick={() => setValue("time", time, { shouldValidate: true })} className={cn("rounded-xl border px-3 py-3 text-sm font-bold transition", selectedTime === time ? "border-ink bg-ink text-cream" : "border-line text-brown hover:border-gold")}>{time}</button>)}</div>{errors.time ? <p role="alert" className="mt-2 text-xs font-semibold text-red-700">{errors.time.message}</p> : null}</div><p className="flex items-start gap-2 text-xs leading-5 text-brown/60"><ShieldCheck size={15} className="mt-0.5 shrink-0 text-gold" /> Horários demonstrativos. A equipe deverá confirmar a disponibilidade real.</p></div> : null}
          {step === 3 ? <div className="mt-7 space-y-5"><div><label htmlFor="booking-name" className="mb-2 block text-xs font-extrabold uppercase tracking-[0.12em] text-brown">Seu nome</label><input id="booking-name" type="text" autoComplete="name" placeholder="Como podemos chamar você?" {...register("name")} className="h-12 w-full rounded-xl border border-line bg-cream px-4 text-sm text-ink outline-none transition focus:border-gold" />{errors.name ? <p role="alert" className="mt-2 text-xs font-semibold text-red-700">{errors.name.message}</p> : null}</div><div><label htmlFor="booking-whatsapp" className="mb-2 block text-xs font-extrabold uppercase tracking-[0.12em] text-brown">WhatsApp</label><input id="booking-whatsapp" type="tel" autoComplete="tel" placeholder="(00) 00000-0000" {...register("whatsapp")} className="h-12 w-full rounded-xl border border-line bg-cream px-4 text-sm text-ink outline-none transition focus:border-gold" />{errors.whatsapp ? <p role="alert" className="mt-2 text-xs font-semibold text-red-700">{errors.whatsapp.message}</p> : null}</div><div><label htmlFor="booking-email" className="mb-2 block text-xs font-extrabold uppercase tracking-[0.12em] text-brown">E-mail <span className="font-medium normal-case tracking-normal text-brown/50">(opcional)</span></label><input id="booking-email" type="email" autoComplete="email" placeholder="voce@exemplo.com" {...register("email")} className="h-12 w-full rounded-xl border border-line bg-cream px-4 text-sm text-ink outline-none transition focus:border-gold" />{errors.email ? <p role="alert" className="mt-2 text-xs font-semibold text-red-700">{errors.email.message}</p> : null}</div></div> : null}
          {status === "error" && result ? <p role="alert" className="mt-5 rounded-xl bg-red-50 p-4 text-sm text-red-800">{result.message}</p> : null}
          <div className="mt-8 flex flex-col-reverse gap-3 border-t border-line pt-6 sm:flex-row sm:justify-between">{step > 0 ? <button type="button" onClick={() => setStep((current) => current - 1)} className="inline-flex min-h-12 items-center justify-center gap-2 text-xs font-extrabold uppercase tracking-[0.14em] text-brown/60 transition hover:text-brown"><ArrowLeft size={15} /> Voltar</button> : <span />}{step < 3 ? <PrimaryButton onClick={nextStep}>Continuar</PrimaryButton> : <PrimaryButton type="submit" disabled={status === "submitting"}>{status === "submitting" ? "Enviando…" : "Preparar solicitação"}</PrimaryButton>}</div>
        </form>}
      </div></div>
    </section>
  );
}

function FaqSection({
  content
}: {
  content: ExperienceContent;
}) {
  const [open, setOpen] = useState(0);
  return <section className="section-space bg-cream"><div className="container-luxury grid gap-12 lg:grid-cols-[0.65fr_1.35fr] lg:gap-24"><SectionHeading eyebrow="Perguntas frequentes" title="Tudo o que você precisa saber antes de chegar." copy="As respostas abaixo são baseadas nas perguntas reais mais frequentes, para uma resposta específica entre em contato." /><div className="border-t border-line">{content.faq.map((item, index) => <div key={item.question} className="border-b border-line"><button type="button" onClick={() => setOpen(open === index ? -1 : index)} aria-expanded={open === index} className="flex w-full items-center justify-between gap-5 py-6 text-left"><span className="font-display text-2xl leading-none text-ink sm:text-3xl">{item.question}</span><ChevronDown size={18} className={cn("shrink-0 text-gold transition-transform", open === index && "rotate-180")} /></button><AnimatePresence initial={false}>{open === index ? <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden"><p className="max-w-2xl pb-6 text-sm leading-7 text-brown/70">{item.answer}</p></motion.div> : null}</AnimatePresence></div>)}</div></div></section>;
}

function LocationSection({ business }: { business: BusinessConfig }) {
  return <section id="contato" className="border-t border-line bg-sand/20 py-16 sm:py-20"><div className="container-luxury grid gap-10 lg:grid-cols-[1fr_auto] lg:items-end"><div><span className="eyebrow">Encontre o seu tempo</span><h2 className="font-display mt-5 text-5xl leading-none tracking-[-0.045em] text-ink sm:text-6xl">Uma experiência começa quando fica fácil chegar.</h2><div className="mt-9 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"><div className="flex gap-3"><MapPin size={18} className="mt-1 shrink-0 text-gold" /><div><p className="text-xs font-extrabold uppercase tracking-[0.12em] text-brown">Localização</p><p className="mt-2 text-sm leading-6 text-brown/70">{business.address.label}<br />{business.address.city}</p></div></div><div className="flex gap-3"><Clock3 size={18} className="mt-1 shrink-0 text-gold" /><div><p className="text-xs font-extrabold uppercase tracking-[0.12em] text-brown">Horários</p><p className="mt-2 text-sm leading-6 text-brown/70">{business.openingHours.map((hour) => <span key={hour} className="block">{hour}</span>)}</p></div></div><div className="flex gap-3"><MessageCircle size={18} className="mt-1 shrink-0 text-gold" /><div><p className="text-xs font-extrabold uppercase tracking-[0.12em] text-brown">Contato</p><p className="mt-2 text-sm leading-6 text-brown/70">{business.contact.phone}<br />{business.contact.email}</p></div></div></div></div><div className="flex flex-wrap gap-3 lg:justify-end"><a href={`https://wa.me/${business.contact.whatsapp}`} target="_blank" rel="noreferrer" className="inline-flex min-h-12 items-center gap-3 rounded-full bg-ink px-6 text-[0.68rem] font-extrabold uppercase tracking-[0.14em] text-cream transition hover:bg-brown">Falar no WhatsApp <MessageCircle size={16} /></a><a href={`https://instagram.com/${business.contact.instagram.replace(/^@/, "")}`} target="_blank" rel="noreferrer" className="inline-flex min-h-12 items-center gap-3 rounded-full border border-line px-5 text-[0.68rem] font-extrabold uppercase tracking-[0.14em] text-ink transition hover:border-gold"><Instagram size={16} /> Instagram</a>{business.address.mapUrl ? <a href={business.address.mapUrl} target="_blank" rel="noreferrer" className="inline-flex min-h-12 items-center gap-3 rounded-full border border-line px-5 text-[0.68rem] font-extrabold uppercase tracking-[0.14em] text-ink transition hover:border-gold"><Navigation size={16} /> Traçar rota</a> : <span className="inline-flex min-h-12 items-center gap-3 rounded-full border border-dashed border-line px-5 text-[0.68rem] font-bold uppercase tracking-[0.12em] text-brown/50"><Navigation size={16} /> Rota após personalização</span>}</div></div></section>;
}

function FinalCta({ onBook }: { onBook: () => void }) {
  return <section className="relative overflow-hidden bg-ink py-20 text-cream sm:py-28"><div className="absolute inset-y-0 right-0 hidden w-1/2 md:block"><SmartImage src={media.heroAmbiente} alt="Sala de atendimento com luz suave e materiais naturais" sizes="50vw" /><div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/55 to-transparent" /></div><div className="container-luxury relative"><div className="max-w-xl"><span className="eyebrow text-champagne">O seu momento começa aqui</span><h2 className="font-display mt-6 text-6xl leading-[0.9] tracking-[-0.05em] sm:text-8xl">Seu cuidado merece um lugar à altura.</h2><p className="mt-7 max-w-md text-base leading-8 text-white/70">Conheça nossas experiências e encontre o atendimento que combina com o seu momento.</p><button type="button" onClick={onBook} className="mt-9 inline-flex min-h-12 items-center gap-3 rounded-full bg-champagne px-6 text-[0.7rem] font-extrabold uppercase tracking-[0.16em] text-ink transition hover:bg-white">Agendar meu horário <ArrowUpRight size={16} /></button></div></div></section>;
}

function Footer({ business }: { business: BusinessConfig }) {
  return <footer className="bg-ink text-cream"><div className="container-luxury py-14 sm:py-16"><div className="grid gap-10 md:grid-cols-[1.3fr_0.7fr_0.8fr] md:gap-16"><div><div className="flex items-center gap-3">
<div className="relative flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-full border border-gold/50">
  {business.logoSrc ? (
    <Image
      src={business.logoSrc}
      alt={`Logotipo de ${business.businessName}`}
      fill
      sizes="48px"
      className="object-cover"
    />
  ) : (
    <span className="text-sm font-bold tracking-[0.12em] text-champagne">
      {business.logoMark}
    </span>
  )}
</div>
<span className="text-[0.7rem] font-extrabold uppercase tracking-[0.28em]">{business.businessName}</span></div><p className="mt-5 max-w-sm text-sm leading-7 text-white/60">{business.description}</p><p className="mt-6 max-w-md text-xs leading-5 text-champagne/75">{business.demoNotice}</p></div><div><p className="text-[0.65rem] font-extrabold uppercase tracking-[0.16em] text-champagne">Navegação</p><nav className="mt-5 flex flex-col gap-3">{navItems.slice(0, 4).map((item) => <a key={item.href} href={item.href} className="w-fit text-sm text-white/65 transition hover:text-champagne">{item.label}</a>)}</nav></div><div><p className="text-[0.65rem] font-extrabold uppercase tracking-[0.16em] text-champagne">Contato</p><div className="mt-5 flex flex-col gap-3 text-sm text-white/65"><a href={`mailto:${business.contact.email}`} className="flex items-center gap-2 transition hover:text-champagne"><Mail size={15} /> {business.contact.email}</a><a href={`tel:${business.contact.phone.replace(/\D/g, "")}`} className="flex items-center gap-2 transition hover:text-champagne"><Phone size={15} /> {business.contact.phone}</a><a href={`https://instagram.com/${business.contact.instagram.replace(/^@/, "")}`} target="_blank" rel="noreferrer" className="flex items-center gap-2 transition hover:text-champagne"><Instagram size={15} /> {business.contact.instagram}</a></div></div></div><div className="mt-12 flex flex-col gap-4 border-t border-white/15 pt-6 text-xs text-white/45 sm:flex-row sm:items-center sm:justify-between"><span>© {new Date().getFullYear()} {business.businessName}.</span><span className="flex gap-5"><a href="/privacidade" className="transition hover:text-champagne">Política de privacidade</a><a href="/privacidade" className="transition hover:text-champagne">Cookies</a></span></div></div></footer>;
}


function GalleryLightbox({
  item,
  index,
  total,
  business,
  onClose,
  onPrevious,
  onNext
}: {
  item: GalleryItem;
  index: number;
  total: number;
  business: BusinessConfig;
  onClose: () => void;
  onPrevious: () => void;
  onNext: () => void;
}) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const handlersRef = useRef({ onClose, onNext, onPrevious });

  useEffect(() => {
    handlersRef.current = { onClose, onNext, onPrevious };
  }, [onClose, onNext, onPrevious]);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        handlersRef.current.onClose();
        return;
      }

      if (event.key === "ArrowLeft") {
        event.preventDefault();
        handlersRef.current.onPrevious();
        return;
      }

      if (event.key === "ArrowRight") {
        event.preventDefault();
        handlersRef.current.onNext();
        return;
      }

      if (event.key === "Tab") {
        const dialog = document.getElementById("gallery-lightbox");

        if (!dialog) return;

        const focusable = Array.from(
          dialog.querySelectorAll<HTMLElement>(
            'button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])'
          )
        );

        if (!focusable.length) return;

        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (
          !event.shiftKey &&
          document.activeElement === last
        ) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, []);


  return createPortal(
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      role="dialog"
      aria-modal="true"
      aria-labelledby="gallery-image-title"
      id="gallery-lightbox"
      className="fixed inset-x-0 top-0 z-[100] flex h-[100dvh] w-full items-center justify-center overflow-hidden text-white"
      style={{
        backgroundColor: "#211C1B",
        "--color-ink": business.theme.ink,
        "--color-brown": business.theme.brown,
        "--color-gold": business.theme.gold,
        "--color-gold-text": business.theme.goldText,
        "--color-nude": business.theme.nude,
        "--color-champagne": business.theme.champagne,
        "--color-sand": business.theme.sand,
        "--color-cream": business.theme.cream,
        "--color-line": business.theme.line
      } as React.CSSProperties}
      onClick={onClose}
    >
      <div
        className="grid h-full min-h-0 w-full max-w-5xl grid-rows-[auto_minmax(0,1fr)_auto] gap-3 px-4 sm:gap-4 sm:px-8"
        style={{
          paddingTop: "max(12px, env(safe-area-inset-top))",
          paddingBottom: "max(12px, env(safe-area-inset-bottom))"
        }}
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex shrink-0 items-center justify-between gap-4">
          <span className="text-[0.65rem] font-extrabold uppercase tracking-[0.16em] text-champagne">
            Galeria de resultados
          </span>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/30 bg-champagne text-ink transition hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-champagne"
            aria-label="Fechar galeria"
          >
            <X size={20} />
          </button>
        </div>

        <div className="relative min-h-0 w-full overflow-hidden rounded-luxury bg-black/30">
          <SmartImage
            src={item.image}
            alt={item.imageAlt}
            sizes="(max-width: 768px) 95vw, 1024px"
            fit="contain"
          />
        </div>

        <div className="min-w-0">
          <div className="max-h-[24dvh] overflow-y-auto overscroll-contain pr-1">
            <span className="text-[0.62rem] font-extrabold uppercase tracking-[0.14em] text-champagne">
              {item.category} ·{" "}
              {item.isDemonstration
                ? "Demonstração"
                : "Portfólio"}
            </span>

            <h3
              id="gallery-image-title"
              className="font-display mt-1 text-2xl leading-tight text-white sm:text-3xl"
            >
              {item.title}
            </h3>

            <p className="mt-1 text-sm leading-relaxed text-white/80">
              {item.caption}
            </p>
          </div>

          <div className="mt-3 flex shrink-0 items-center justify-between gap-4 border-t border-white/15 pt-3">
            <button
              type="button"
              onClick={onPrevious}
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/30 text-white transition hover:border-champagne hover:text-champagne active:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-champagne"
              aria-label="Imagem anterior"
            >
              <ArrowLeft size={18} />
            </button>

            <p
              aria-live="polite"
              className="text-center text-xs font-semibold tracking-wide text-champagne"
            >
              Imagem {index + 1} de {total}
            </p>

            <button
              type="button"
              onClick={onNext}
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/30 text-white transition hover:border-champagne hover:text-champagne active:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-champagne"
              aria-label="Próxima imagem"
            >
              <ArrowRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </motion.div>,
    document.body
  );
}



export default function LuxuryExperience() {
  const [niche, setNiche] = useState<NicheId>(defaultBusiness.id);
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [galleryItem, setGalleryItem] = useState<GalleryItem | null>(null);
  const [activeGallery, setActiveGallery] =
  useState<GalleryItem[]>([]);
  const galleryTriggerRef = useRef<HTMLButtonElement | null>(null);
  const [initialServiceId, setInitialServiceId] = useState<string | undefined>();
  const business = businessConfigs[niche];
  const content = getContentForNiche(niche);
  const currentGalleryIndex = galleryItem
  ? activeGallery.findIndex(
      (item) => item.id === galleryItem.id
    )
  : -1;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

const openBooking = (serviceId?: string) => {
  setInitialServiceId(serviceId || undefined);

  document
    .getElementById("agendamento")
    ?.scrollIntoView({
      behavior: "smooth",
      block: "start"
    });
};

const nextGallery = () => {
  if (!activeGallery.length) return;

  const nextIndex =
    currentGalleryIndex < 0
      ? 0
      : (currentGalleryIndex + 1) %
        activeGallery.length;

  setGalleryItem(activeGallery[nextIndex]);
};

const previousGallery = () => {
  if (!activeGallery.length) return;

  const previousIndex =
    currentGalleryIndex < 0
      ? activeGallery.length - 1
      : (
          currentGalleryIndex -
          1 +
          activeGallery.length
        ) % activeGallery.length;

  setGalleryItem(activeGallery[previousIndex]);
};

const closeGallery = () => {
  setGalleryItem(null);

  window.requestAnimationFrame(() => {
    galleryTriggerRef.current?.focus();
  });
};

  return <div style={{ "--color-ink": business.theme.ink, "--color-brown": business.theme.brown, "--color-gold": business.theme.gold, "--color-gold-text": business.theme.goldText, "--color-nude": business.theme.nude, "--color-champagne": business.theme.champagne, "--color-sand": business.theme.sand, "--color-cream": business.theme.cream, "--color-line": business.theme.line } as React.CSSProperties}>
    
<Header
  business={business}
  scrolled={scrolled}
  menuOpen={menuOpen}
  setMenuOpen={setMenuOpen}
  onNicheChange={(value) => {
    if (
      siteConfig.mode !== "demo" ||
      value === niche
    ) {
      return;
    }

    setInitialServiceId(undefined);
    setNiche(value);
    setGalleryItem(null);
    setMenuOpen(false);

    track("niche_preview_changed", {
      niche: value
    });
  }}
/>

    <main>
  <Hero business={business} />
  <IntroStrip />
  <ServicesSection key={`services-${niche}`} onBook={openBooking} content={content} />
  <EssenceSection content={content} />
  <GallerySection
  key={`gallery-${niche}`}
  onOpen={(item, trigger, visibleItems) => {
    galleryTriggerRef.current = trigger;
    setActiveGallery(visibleItems);
    setGalleryItem(item);
  }}
  content={content}
/>
  <TeamSection onBook={openBooking} content={content} />
  <TestimonialsSection key={`testimonials-${niche}`} content={content} />
  {/* <PackagesSection onBook={openBooking} content={content} /> */}
  <BookingSection
    key={`booking-${niche}`}
    business={business}
    initialServiceId={initialServiceId}
    onResetInitial={() => setInitialServiceId(undefined)}
    content={content}
  />
  <FaqSection key={`faq-${niche}`} content={content} />
  <LocationSection business={business} />
  <FinalCta onBook={() => openBooking()} />
</main>
    <Footer business={business} />
    <a href={`https://wa.me/${business.contact.whatsapp}`} target="_blank" rel="noreferrer" className="fixed bottom-5 right-5 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[#2B7351] text-white shadow-lg transition hover:-translate-y-1 hover:bg-[#215a3e]" aria-label="Falar com a equipe pelo WhatsApp"><MessageCircle size={23} /><span className="sr-only">WhatsApp</span></a>
    <AnimatePresence>
  {galleryItem ? (
    <GalleryLightbox
      item={galleryItem}
      index={currentGalleryIndex}
      total={activeGallery.length}
      business={business}
      onClose={closeGallery}
      onPrevious={previousGallery}
      onNext={nextGallery}
    />
  ) : null}
</AnimatePresence>
  </div>;
}
