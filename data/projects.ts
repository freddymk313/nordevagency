import { WHATSAPP_PLAN_URLS } from "@/content";

export type Project = {
  slug: string;
  title: string;
  category: string;
  projectType: string;
  image: string;
  alt?: string;
  link: string;
  linkLabel?: string;
  isPlaceholder?: boolean;
  technologies: string[];
  tagline?: string;
  client?: string;
  year?: string;
  duration?: string;
  services?: string[];
  context?: string;
  problem?: string[];
  solution?: string;
  features?: { title: string; text: string; image?: string }[];
  before?: { image?: string; caption?: string };
  after?: { image?: string; caption?: string };
  comparison?: { label: string; before: string; after: string }[];
  results?: { value?: string; label: string }[];
  testimonial?: { quote: string; author: string; role?: string };
  gallery?: { src: string; alt: string; caption?: string }[];
};

export const hasCaseStudy = (p: Project) =>
  Boolean(p.problem?.length && p.solution);

export const projects: Project[] = [
  {
    slug: "marc-engineering-services",
    title: "Marc Ingineering Services SARL",
    category: "Développement web",
    projectType: "Site vitrine",
    image: "/portfolio/missarl.png",
    alt: "Capture d'écran du projet web Marc Engineering Services SARL réalisé par Nordev Agency",
    link: "https://missarl.vercel.app/",
    linkLabel: "Voir le site",
    technologies: [],
  },
  {
    slug: "funda-online",
    title: "Funda Online",
    category: "Développement web",
    projectType: "Plateforme d’apprentissage en ligne",
    image: "/portfolio/funda-online.png",
    alt: "Capture d'écran du projet web Funda Online réalisé par Nordev Agency",
    link: "https://www.funda-tech.com/",
    linkLabel: "Voir le site",
    technologies: [],
  },
  {
    slug: "unco-chi",
    title: "Unco Chi",
    category: "Développement web",
    projectType: "Page d’atterrissage",
    image: "/portfolio/unco.png",
    alt: "Capture d'écran du projet web Unco Chi réalisé par Nordev Agency",
    link: "https://unco-chi.vercel.app/",
    linkLabel: "Voir le site",
    technologies: [],
  },
  {
    slug: "metro-travels",
    title: "MetroTravels",
    category: "Développement web",
    projectType: "Site de réservation de voyages",
    image: "/portfolio/metro.png",
    alt: "Capture d'écran du projet web MetroTravels réalisé par Nordev Agency",
    link: "https://metrotravels.vercel.app/",
    linkLabel: "Voir le site",
    technologies: [],
  },
  {
    slug: "asunicaco",
    title: "ASUNICACO",
    category: "Développement web",
    projectType: "Page d’atterrissage",
    image: "/portfolio/asunicaco.png",
    alt: "Capture d'écran du projet web ASUNICACO réalisé par Nordev Agency",
    link: "https://asunicaco.cd/",
    linkLabel: "Voir le site",
    technologies: [],
  },
  {
    slug: "mizitikilili",
    title: "Mizitikilili",
    category: "Développement web",
    projectType: "Page d’atterrissage",
    image: "/portfolio/mizitikilili.png",
    alt: "Capture d'écran du projet web Mizitikilili réalisé par Nordev Agency",
    link: "https://mizitikilili.vercel.app/",
    linkLabel: "Voir le site",
    technologies: [],
  },
  {
    slug: "nordev",
    title: "NORDEV.INC",
    category: "Développement web",
    projectType: "Page d’atterrissage",
    image: "/portfolio/nordev.png",
    alt: "Capture d'écran du projet web NORDEV.INC réalisé par Nordev Agency",
    link: "#",
    linkLabel: "Voir le site",
    technologies: [],
  },
  {
    slug: "kaziup",
    title: "KaziUp",
    category: "Développement web",
    projectType: "Plateforme SaaS",
    image: "/portfolio/kazi-up.png",
    alt: "Capture d'écran du projet web KaziUp réalisé par Nordev Agency",
    link: "https://kazi-up.vercel.app/",
    linkLabel: "Voir le site",
    technologies: [],
  },
  {
    slug: "congodmp",
    title: "CONGODMP",
    category: "Développement web",
    projectType: "Plateforme SaaS",
    image: "/portfolio/congodmp.png",
    alt: "Capture d'écran du projet web CONGODMP réalisé par Nordev Agency",
    link: "https://congodmp.vercel.app/",
    linkLabel: "Voir le site",
    technologies: [],
  },
  {
    slug: "verolix",
    title: "Verolix",
    category: "Développement web",
    projectType: "Page d’atterrissage",
    image: "/portfolio/verolix.png",
    alt: "Capture d'écran du projet web verolix réalisé par Nordev Agency",
    link: "https://velorix-predictive-signals.lovable.app/",
    linkLabel: "Voir le site",
    technologies: [],
  },
  {
    slug: "cs-bisournouse",
    title: "Complexe Scolaire Les Bisounours",
    category: "Développement web",
    projectType: "Site d’école",
    image: "/portfolio/csbis.png",
    alt: "Capture d'écran du projet web Complexe Scolaire Les Bisounours réalisé par Nordev Agency",
    link: "https://csbisounourse.vercel.app/",
    linkLabel: "Voir le site",
    technologies: [],
  },
  {
    slug: "ccps",
    title: "CCPS",
    category: "Développement web",
    projectType: "Site d’ONG",
    image: "/portfolio/ccps.png",
    alt: "Capture d'écran du projet web Centre Chrétien de la Promotion Sociale réalisé par Nordev Agency",
    link: "https://ccps.vercel.app/",
    linkLabel: "Voir le site",
    technologies: [],
  },
  {
    slug: "placeholder",
    title: "Le vôtre pourrait être le prochain.",
    category: "",
    projectType: "",
    image: "",
    link: WHATSAPP_PLAN_URLS.quote,
    linkLabel: "Parlons de votre projet",
    isPlaceholder: true,
    technologies: [],
  },
];
