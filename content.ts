export interface NavLink {
  label: string;
  href: string;
}

export interface ComparisonColumn {
  id: string;
  title: string;
  headline: string;
  items: string[];
  highlighted: boolean;
  badge?: string;
  ctaLabel?: string;
  ctaHref?: string;
  bottomRow: string;
}

export interface ProblemItem {
  number: string;
  title: string;
  description: string;
}

export interface ServiceItem {
  number: string;
  title: string;
  description: string;
}

export interface PricingTier {
  id: string;
  name: string;
  price: string;
  period?: string;
  description: string;
  cta: string;
  href: string;
  highlighted: boolean;
  badge?: string;
  features: string[];
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
  pill: string;
}

export interface ProjectCard {
  id: string;
  title: string;
  category: string;
  image?: string;
  alt?: string;
  link: string;
  linkLabel: string;
  isPlaceholder?: boolean;
}

export interface TestimonialItem {
  id: string;
  photo: string;
  name: string;
  company: string;
  text: string;
  date: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const WHATSAPP_BASE = "https://wa.me/243991040032";

export const WHATSAPP_URL = `${WHATSAPP_BASE}?text=${encodeURIComponent(
  "Bonjour Nordev, je souhaite un diagnostic gratuit pour mon entreprise."
)}`;

export const WHATSAPP_PLAN_URLS = {
  essentiel: `${WHATSAPP_BASE}?text=${encodeURIComponent(
    "Bonjour Nordev, je suis intéressé par le forfait Essentiel."
  )}`,
  pro: `${WHATSAPP_BASE}?text=${encodeURIComponent(
    "Bonjour Nordev, je suis intéressé par le forfait Pro."
  )}`,
  business: `${WHATSAPP_BASE}?text=${encodeURIComponent(
    "Bonjour Nordev, je suis intéressé par le forfait Business."
  )}`,
  quote: `${WHATSAPP_BASE}?text=${encodeURIComponent(
    "Bonjour Nordev, je souhaite un devis pour un site web, une application mobile ou un SaaS."
  )}`,
  pilot: `${WHATSAPP_BASE}?text=${encodeURIComponent(
    "Bonjour Nordev, je souhaite devenir entreprise pilote."
  )}`,
};

export const SITE_META = {
  title:
    "Nordev Agency · Digitalisation et automatisation pour entreprises africaines",
  description:
    "Vos devis, factures et suivis prêts en quelques minutes. Diagnostic gratuit sous 72\u00A0h, solutions à partir de 35\u00A0$/mois.",
  favicon: "/logo/logo-1.jpg",
};

export const TOP_BAR_CONTENT = {
  items: [
    "Diagnostic gratuit",
    "Réponse sous 72\u00A0h",
    "Paiement par Mobile Money, virement ou carte",
  ],
};

export const HEADER_CONTENT = {
  links: [
    { label: "Offre", href: "#offre" },
    { label: "Tarifs", href: "#tarifs" },
    { label: "Comment ça marche", href: "#processus" },
    { label: "Réalisations", href: "#realisations" },
    { label: "FAQ", href: "#faq" },
  ] as NavLink[],
  ctaLabel: "Diagnostic gratuit",
  ctaHref: WHATSAPP_URL,
};

export const HERO_CONTENT = {
  pill: "Diagnostic gratuit · Réponse sous 72\u00A0h",
  line1: "Vos devis, factures et suivis",
  line2: "prêts en quelques minutes,",
  line3: "sans erreurs.",
  subtitle:
    "Nous digitalisons vos processus et automatisons vos tâches répétitives grâce à l'IA. Une solution sur mesure, en service en 7 à 21 jours, à partir de 35\u00A0$/mois.",
  primaryCtaLabel: "Demander mon diagnostic gratuit",
  primaryCtaHref: WHATSAPP_URL,
  secondaryCtaLabel: "Voir nos réalisations",
  secondaryCtaHref: "#realisations",
  trustItems: [
    "Diagnostic gratuit",
    "Paiement sécurisé\u00A0: Mobile Money, virement, carte",
    "Corrigé ou remboursé",
  ],
};

export const PROJECTS_CONTENT = {
  label: "Projets réalisés par Nordev",
  cards: [
    {
      id: "kaziup",
      title: "KaziUp",
      category: "Développement web",
      image: "/portfolio/kazi-up.png",
      alt: "Capture d'écran du projet web KaziUp réalisé par Nordev Agency",
      link: "https://kazi-up.vercel.app/",
      linkLabel: "Voir le site",
    },
    {
      id: "funda-online",
      title: "Funda Online",
      category: "Développement web",
      image: "/portfolio/funda-online.png",
      alt: "Capture d'écran du projet web Funda Online réalisé par Nordev Agency",
      link: "https://funda-online.vercel.app/",
      linkLabel: "Voir le site",
    },
    {
      id: "unco-chi",
      title: "Unco Chi",
      category: "Développement web",
      image: "/portfolio/unco.png",
      alt: "Capture d'écran du projet web Unco Chi réalisé par Nordev Agency",
      link: "https://unco-chi.vercel.app/",
      linkLabel: "Voir le site",
    },
    {
      id: "placeholder",
      title: "Votre entreprise pourrait être la prochaine.",
      category: "",
      link: WHATSAPP_URL,
      linkLabel: "Parlons de votre projet",
      isPlaceholder: true,
    },
  ] as ProjectCard[],
};

export const COMPARISON_CONTENT = {
  headingMuted: "Trois façons de digitaliser. ",
  headingHighlight: "Un choix évident.",
  columns: [
    {
      id: "freelancer",
      title: "Freelancer isolé",
      headline: "Un livrable, puis il disparaît",
      items: [
        "Aucune analyse de votre activité",
        "Pas de formation de vos équipes",
        "Aucun suivi après la livraison",
        "Aucune garantie écrite",
      ],
      highlighted: false,
      bottomRow: "Tranquillité d'esprit\u00A0: Faible",
    },
    {
      id: "nordev",
      title: "Nordev Agency",
      headline: "à partir de 35\u00A0$/mois",
      items: [
        "Analyse de votre façon de travailler",
        "Solution sur mesure, testée avant la mise en service",
        "Formation de vos agents",
        "Support WhatsApp et évolutions",
        "Corrigé ou remboursé",
      ],
      highlighted: true,
      badge: "Meilleur choix",
      ctaLabel: "Demander mon diagnostic",
      ctaHref: WHATSAPP_URL,
      bottomRow: "Tranquillité d'esprit\u00A0: Totale",
    },
    {
      id: "agency",
      title: "Grande agence",
      headline: "Budget élevé, délais longs",
      items: [
        "Des semaines d'appels et de validations",
        "Un budget souvent hors de portée d'une PME",
        "Peu adaptée à votre réalité",
        "Les modifications sont souvent facturées en plus",
      ],
      highlighted: false,
      bottomRow: "Tranquillité d'esprit\u00A0: Coûteuse",
    },
  ] as ComparisonColumn[],
};

export const PROBLEM_CONTENT = {
  headingMuted: "Votre entreprise perd du temps ",
  headingHighlight: "chaque jour.",
  paragraphBefore:
    "Les dirigeants voient l'intérêt du numérique et de l'IA, mais personne ne les accompagne pour s'y mettre. ",
  paragraphBold: "Nous sommes cet accompagnement.",
  cards: [
    {
      number: "01",
      title: "Des devis refaits à la main",
      description:
        "Chaque devis est retapé sur Excel ou Word, avec le risque d'une erreur de prix.",
    },
    {
      number: "02",
      title: "Des factures qui partent en retard",
      description:
        "L'argent rentre plus tard parce que la facture n'est pas prête à temps.",
    },
    {
      number: "03",
      title: "Des stocks suivis sur papier",
      description:
        "Impossible de savoir en un coup d'œil ce qu'il reste vraiment.",
    },
    {
      number: "04",
      title: "Des rapports faits à la main",
      description:
        "Des heures perdues chaque semaine à rassembler des chiffres.",
    },
  ] as ProblemItem[],
};

export const SERVICES_CONTENT = {
  headingMuted: "Une solution complète, ",
  headingHighlight: "pas juste un logiciel.",
  subtitle:
    "Analyse, mise en place, formation et suivi\u00A0: tout est livré ensemble.",
  items: [
    {
      number: "01",
      title: "Analyse de votre fonctionnement",
      description:
        "Nous étudions comment votre entreprise travaille vraiment, avant de proposer quoi que ce soit.",
    },
    {
      number: "02",
      title: "Solution sur mesure",
      description:
        "Devis et factures, suivi des commandes, gestion des stocks\u00A0: l'outil adapté à vos besoins réels.",
    },
    {
      number: "03",
      title: "Mise en place et tests",
      description:
        "Nous installons, testons et corrigeons avant la mise en service.",
    },
    {
      number: "04",
      title: "Formation de vos agents",
      description: "Vos équipes savent l'utiliser dès le premier jour.",
    },
    {
      number: "05",
      title: "Hébergement et support WhatsApp",
      description: "Une question\u00A0? Vous nous écrivez, nous répondons.",
    },
    {
      number: "06",
      title: "Évolutions continues",
      description: "Votre outil grandit avec votre entreprise.",
    },
  ] as ServiceItem[],
};

export const PRICING_CONTENT = {
  headingMuted: "Pas de gros investissement. ",
  headingHighlight: "Un abonnement simple.",
  subtitle:
    "Payez par Mobile Money, virement ou carte. Engagement minimum de 3 mois.",
  tiers: [
    {
      id: "diagnostic",
      name: "Diagnostic",
      price: "Gratuit",
      description: "Savoir par où commencer.",
      cta: "Demander mon diagnostic",
      href: WHATSAPP_URL,
      highlighted: false,
      features: [
        "Appel de 30 minutes",
        "Plan d'action d'une page",
        "Réponse sous 72\u00A0h",
        "Sans engagement",
      ],
    },
    {
      id: "essentiel",
      name: "Essentiel",
      price: "35\u00A0$",
      period: "/mois",
      description: "Résoudre un problème précis\u00A0: vos devis et factures.",
      cta: "Choisir Essentiel",
      href: WHATSAPP_PLAN_URLS.essentiel,
      highlighted: false,
      features: [
        "1 outil en service (devis et factures)",
        "Hébergement inclus",
        "Support WhatsApp",
        "Engagement de 3 mois",
      ],
    },
    {
      id: "pro",
      name: "Pro",
      price: "65\u00A0$",
      period: "/mois",
      description: "Plusieurs processus reliés entre eux.",
      cta: "Choisir Pro",
      href: WHATSAPP_PLAN_URLS.pro,
      highlighted: true,
      badge: "Le plus choisi",
      features: [
        "Tout ce qui est dans Essentiel",
        "Suivi des commandes ou des stocks",
        "Formation de vos agents",
        "Engagement de 3 mois",
      ],
    },
    {
      id: "business",
      name: "Business",
      price: "100\u00A0$",
      period: "/mois",
      description: "Une entreprise qui veut tout suivre.",
      cta: "Choisir Business",
      href: WHATSAPP_PLAN_URLS.business,
      highlighted: false,
      features: [
        "Tout ce qui est dans Pro",
        "Rapports automatiques",
        "Support prioritaire",
        "Évolutions de l'outil",
        "Engagement de 3 mois",
      ],
    },
  ] as PricingTier[],
  quoteText:
    "Besoin d'un site web, d'une application mobile ou d'un SaaS sur mesure\u00A0?",
  quoteCtaLabel: "Demander un devis",
  quoteCtaHref: WHATSAPP_PLAN_URLS.quote,
  paymentPills: ["Mobile Money", "Virement", "Visa", "Mastercard"],
  currencyNote: "Prix en dollars US, par mois.",
};

export const GUARANTEE_CONTENT = {
  headingMuted: "Satisfait, ou on corrige. ",
  headingHighlight: "Toujours pas\u00A0? On vous rembourse.",
  text: "Si la solution livrée ne correspond pas à ce qui a été convenu dans la proposition, nous la corrigeons sans frais. Si elle ne fonctionne toujours pas, nous vous remboursons.",
  ctaLabel: "Demander mon diagnostic gratuit",
  ctaHref: WHATSAPP_URL,
  note: "Conditions détaillées dans la proposition remise après le diagnostic.",
};

export const PROCESS_CONTENT = {
  headingMuted: "Un processus simple, ",
  headingHighlight: "en quatre étapes.",
  steps: [
    {
      number: "01",
      title: "Diagnostic gratuit",
      description:
        "Un appel de 30 minutes pour comprendre votre fonctionnement et vos priorités.",
      pill: "Sous 72\u00A0h",
    },
    {
      number: "02",
      title: "Proposition sur mesure",
      description:
        "Vous recevez un plan d'action clair avec le prix mensuel, sans engagement.",
      pill: "Sous 72\u00A0h",
    },
    {
      number: "03",
      title: "Mise en place et tests",
      description: "Nous construisons, testons et ajustons votre solution.",
      pill: "7 à 21 jours",
    },
    {
      number: "04",
      title: "Formation et suivi",
      description:
        "Vos agents sont formés, et nous restons disponibles sur WhatsApp.",
      pill: "En continu",
    },
  ] as ProcessStep[],
  ctaLabel: "Demander mon diagnostic gratuit",
  ctaHref: WHATSAPP_URL,
};

export const testimonials: TestimonialItem[] = [];

export const PILOT_PROGRAM_CONTENT = {
  headingMuted: "Nous cherchons nos ",
  headingHighlight: "3 premières entreprises pilotes.",
  text: "Diagnostic et mise en place à tarif préférentiel, en échange de votre retour d'expérience honnête.",
  ctaLabel: "Devenir entreprise pilote",
  ctaHref: WHATSAPP_PLAN_URLS.pilot,
  slots: [
    { label: "Place pilote 1", status: "Disponible" },
    { label: "Place pilote 2", status: "Disponible" },
    { label: "Place pilote 3", status: "Disponible" },
  ],
};

export const FOUNDER_CONTENT = {
  photo: "/assets/aistudio/_MG_5601_d05f0fc4.JPG",
  photoAlt: "Portrait de Freddy Mbuya, co-fondateur de Nordev Agency",
  headingMuted: "Derrière Nordev, ",
  headingHighlight: "une équipe qui vous connaît.",
  paragraph:
    "Nous sommes une agence qui construit des outils numériques pour les entreprises africaines. Notre conviction\u00A0: la technologie est devenue indispensable, elle doit être accessible à tous.",
  name: "Freddy Mbuya",
  role: "Co-fondateur, Nordev Agency",
};

export const FAQ_CONTENT = {
  headingMuted: "Questions, ",
  headingHighlight: "réponses.",
  subtitle: "Une autre question\u00A0? Écrivez-nous sur WhatsApp.",
  ctaLabel: "Écrire sur WhatsApp",
  ctaHref: WHATSAPP_URL,
  items: [
    {
      question: "Nordev est-elle sérieuse\u00A0?",
      answer:
        "Nordev est une agence de développement web et mobile qui a déjà mis en ligne plusieurs projets, visibles dans la section Réalisations. Le diagnostic est gratuit et sans engagement\u00A0: vous pouvez nous juger avant de payer quoi que ce soit.",
    },
    {
      question: "Combien ça coûte vraiment\u00A0?",
      answer:
        "De 35 à 100\u00A0$ par mois selon le forfait, avec un engagement minimum de 3 mois. Le diagnostic est gratuit. Les sites web, applications mobiles et SaaS sur mesure sont proposés sur devis.",
    },
    {
      question: "Comment puis-je payer\u00A0?",
      answer:
        "Par Mobile Money, virement bancaire ou carte. Nous vous indiquons les détails dans la proposition.",
    },
    {
      question: "Que comprend le diagnostic gratuit\u00A0?",
      answer:
        "Un appel de 30 minutes pour comprendre votre fonctionnement, puis un plan d'action d'une page avec la solution recommandée et son prix. Vous êtes libre de nous confier la mise en place ou non.",
    },
    {
      question: "Combien de temps avant que ça fonctionne\u00A0?",
      answer:
        "Vous recevez votre plan d'action sous 72\u00A0h après le premier échange. La première solution est en service sous 7 à 21 jours selon le forfait.",
    },
    {
      question: "Que se passe-t-il après les 3 mois\u00A0?",
      answer:
        "Votre abonnement continue chaque mois, et vous pouvez l'arrêter à tout moment après la période minimale.",
    },
    {
      question: "Et si je ne suis pas satisfait\u00A0?",
      answer:
        "Nous corrigeons sans frais. Si la solution ne fonctionne toujours pas, nous vous remboursons.",
    },
    {
      question: "Mes données sont-elles en sécurité\u00A0?",
      answer:
        "Vos données restent les vôtres et ne sont jamais revendues ni partagées. L'accès à votre outil est protégé par des identifiants personnels.",
    },
    {
      question: "Dois-je acheter du matériel\u00A0?",
      answer:
        "Non. Un téléphone ou un ordinateur avec accès à internet suffit.",
    },
    {
      question: "Cela fonctionne-t-il avec une connexion limitée\u00A0?",
      answer:
        "Nous concevons des outils légers, pensés pour fonctionner même avec une connexion faible.",
    },
  ] as FaqItem[],
};

export const FINAL_CTA_CONTENT = {
  headingMuted: "Prêt à gagner du temps ",
  headingHighlight: "dès cette semaine\u00A0?",
  ctaLabel: "Demander mon diagnostic gratuit",
  ctaHref: WHATSAPP_URL,
  note: "Diagnostic gratuit · Réponse sous 72\u00A0h · Sans engagement",
};

export const FOOTER_CONTENT = {
  logo: "/logo/logo-white.png",
  logoAlt: "Nordev Agency",
  description:
    "Nous digitalisons vos processus et automatisons vos tâches répétitives grâce à l'IA.",
  exploreHeading: "Explorer",
  exploreLinks: [
    { label: "Offre", href: "#offre" },
    { label: "Tarifs", href: "#tarifs" },
    { label: "Comment ça marche", href: "#processus" },
    { label: "Réalisations", href: "#realisations" },
    { label: "FAQ", href: "#faq" },
  ] as NavLink[],
  contactHeading: "Contact",
  email: "nordevagency@gmail.com",
  phone: "+243 991 040 032",
  phoneHref: WHATSAPP_URL,
  socialHeading: "Suivez-nous",
  socialLabel: "Instagram @nordevagency",
  socialHref: "https://instagram.com/nordevagency",
  copyright: "© 2026 Nordev Agency. Tous droits réservés.",
  legalLinks: [
    { id: "mentions", label: "Mentions légales", content: "[À REMPLIR]" },
    { id: "confidentialite", label: "Confidentialité", content: "[À REMPLIR]" },
  ],
};

export const MOBILE_BAR_CONTENT = {
  ctaLabel: "Diagnostic gratuit",
  ctaHref: WHATSAPP_URL,
};
