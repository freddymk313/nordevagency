export interface NavLink {
  label: string;
  href: string;
}

export interface ComparisonRow {
  label: string;
  today: string;
  withNordev: string;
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

export interface FaqItem {
  question: string;
  answer: string;
}

export const WHATSAPP_BASE = "https://wa.me/243991040032";

export const WHATSAPP_URL = `${WHATSAPP_BASE}?text=${encodeURIComponent(
  "Bonjour Nordev, je voudrais un diagnostic gratuit pour mon entreprise.",
)}`;

export const WHATSAPP_PLAN_URLS = {
  essentiel: `${WHATSAPP_BASE}?text=${encodeURIComponent(
    "Bonjour Nordev, le forfait Essentiel m’intéresse. Pouvons-nous en parler ?",
  )}`,
  pro: `${WHATSAPP_BASE}?text=${encodeURIComponent(
    "Bonjour Nordev, le forfait Pro m’intéresse. Pouvons-nous en parler ?",
  )}`,
  business: `${WHATSAPP_BASE}?text=${encodeURIComponent(
    "Bonjour Nordev, le forfait Business m’intéresse. Pouvons-nous en parler ?",
  )}`,
  quote: `${WHATSAPP_BASE}?text=${encodeURIComponent(
    "Bonjour Nordev, j’ai un projet (site web, application mobile ou assistant IA). Pouvons-nous en parler ?",
  )}`,
};

export const SITE_META = {
  title: "Nordev Agency · Numérique et IA pour entreprises",
  description:
    "Sites web, applications mobiles et automatisation par l’IA pour gagner du temps et mieux travailler. Diagnostic gratuit, offres dès 35 $/mois.",
  favicon: "/logo/logo-1.jpg",
};

export const TOP_BAR_CONTENT = {
  items: [
    "Diagnostic gratuit de 30 minutes",
    "Proposition écrite sous 72 h",
    "Paiement par Mobile Money, virement ou carte",
  ],
};

export const HEADER_CONTENT = {
  links: [
    { label: "Services", href: "#offre" },
    { label: "Tarifs", href: "#tarifs" },
    { label: "Comment ça marche", href: "#processus" },
    { label: "Réalisations", href: "#realisations" },
    { label: "FAQ", href: "#faq" },
  ] as NavLink[],
  ctaLabel: "Diagnostic gratuit",
  ctaHref: WHATSAPP_URL,
};

export const HERO_CONTENT = {
  pill: "Numérique et IA pour votre entreprise",
  line1: "Faites en quelques minutes",
  line2: "ce qui vous prend",
  line3: "des heures.",
  subtitle:
    "Site web, application mobile, outils sur mesure, automatisation et assistants IA : nous mettons le numérique au service de votre travail, quel que soit votre secteur.",
  primaryCtaLabel: "Diagnostic gratuit",
  primaryCtaHref: WHATSAPP_URL,
  secondaryCtaLabel: "Voir nos réalisations",
  secondaryCtaHref: "#realisations",
  trustLine:
    "Premier échange gratuit · Proposition écrite sous 72 h · Mobile Money, virement ou carte",
};

export const PROJECTS_CONTENT = {
  headingMuted: "Des projets en ligne,",
  headingHighlight: "que vous pouvez visiter.",
  subtitle:
    "Voici ce que nous avons déjà construit. Cliquez, parcourez, jugez par vous-même.",
  cards: [
    {
      id: "marc-engineering-services",
      title: "Marc Ingineering Services SARL",
      category: "Développement full-stack",
      image: "/portfolio/missarl.png",
      alt: "Capture d'écran du projet web Marc Engineering Services SARL réalisé par Nordev Agency",
      link: "https://missarl.vercel.app/",
      linkLabel: "Voir le site",
    },
    {
      id: "funda-online",
      title: "Funda Online",
      category: "Développement web",
      image: "/portfolio/funda-online.png",
      alt: "Capture d'écran du projet web Funda Online réalisé par Nordev Agency",
      link: "https://www.funda-tech.com/",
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
      id: "metrotravels",
      title: "MetroTravels",
      category: "Développement web",
      image: "/portfolio/metro.png",
      alt: "Capture d'écran du projet web MetroTravels réalisé par Nordev Agency",
      link: "https://metrotravels.vercel.app/",
      linkLabel: "Voir le site",
    },
    {
      id: "asunicaco",
      title: "ASUNICACO",
      category: "Développement full-stack",
      image: "/portfolio/asunicaco.png",
      alt: "Capture d'écran du projet web ASUNICACO réalisé par Nordev Agency",
      link: "https://asunicaco.cd/",
      linkLabel: "Voir le site",
    },
    {
      id: "mizitikilili",
      title: "Mizitikilili",
      category: "Développement web",
      image: "/portfolio/mizitikilili.png",
      alt: "Capture d'écran du projet web Mizitikilili réalisé par Nordev Agency",
      link: "https://mizitikilili.vercel.app/",
      linkLabel: "Voir le site",
    },
    {
      id: "nordev-inc",
      title: "NORDEV.INC",
      category: "Développement web",
      image: "/portfolio/nordev.png",
      alt: "Capture d'écran du projet web NORDEV.INC réalisé par Nordev Agency",
      link: "#",
      linkLabel: "Voir le site",
    },
    {
      id: "kaziup",
      title: "KaziUp",
      category: "Développement full-stack",
      image: "/portfolio/kazi-up.png",
      alt: "Capture d'écran du projet web KaziUp réalisé par Nordev Agency",
      link: "https://kazi-up.vercel.app/",
      linkLabel: "Voir le site",
    },
    {
      id: "congodmp",
      title: "CONGODMP",
      category: "Développement full-stack",
      image: "/portfolio/congodmp.png",
      alt: "Capture d'écran du projet web CONGODMP réalisé par Nordev Agency",
      link: "https://congodmp.vercel.app/",
      linkLabel: "Voir le site",
    },
    {
      id: "verolix",
      title: "Verolix",
      category: "Développement web",
      image: "/portfolio/verolix.png",
      alt: "Capture d'écran du projet web verolix réalisé par Nordev Agency",
      link: "https://velorix-predictive-signals.lovable.app/",
      linkLabel: "Voir le site",
    },
    {
      id: "cs-les-bisounours",
      title: "Complexe Scolaire Les Bisounours",
      category: "Développement web",
      image: "/portfolio/csbis.png",
      alt: "Capture d'écran du projet web Complexe Scolaire Les Bisounours réalisé par Nordev Agency",
      link: "https://csbisounourse.vercel.app/",
      linkLabel: "Voir le site",
    },
    {
      id: "ccps",
      title: "CCPS",
      category: "Développement web",
      image: "/portfolio/ccps.png",
      alt: "Capture d'écran du projet web Centre Chrétien de la Promotion Sociale réalisé par Nordev Agency",
      link: "https://ccps.vercel.app/",
      linkLabel: "Voir le site",
    },
    {
      id: "placeholder",
      title: "Le vôtre pourrait être le prochain.",
      category: "",
      link: WHATSAPP_PLAN_URLS.quote,
      linkLabel: "Parlons de votre projet",
      isPlaceholder: true,
    },
  ] as ProjectCard[],
};

export const COMPARISON_CONTENT = {
  headingMuted: "Ce que ça change,",
  headingHighlight: "concrètement.",
  todayLabel: "Aujourd’hui",
  nordevLabel: "Avec Nordev",
  rows: [
    {
      label: "Un devis",
      today: "Retapé sur Word ou Excel, relu à l’œil.",
      withNordev: "Prêt en quelques minutes, à partir de vos prix.",
    },
    {
      label: "Le suivi",
      today: "Un cahier, des fichiers, des appels pour confirmer.",
      withNordev: "Un tableau à jour, consultable depuis votre téléphone.",
    },
    {
      label: "Vos clients",
      today: "Ils attendent que vous soyez disponible.",
      withNordev: "Un assistant leur répond tout de suite sur WhatsApp.",
    },
    {
      label: "Vos rapports",
      today: "Des heures passées à rassembler des chiffres.",
      withNordev: "Des rapports générés automatiquement.",
    },
    {
      label: "Votre temps",
      today: "Passé à corriger et à relancer.",
      withNordev: "Rendu à ce qui fait avancer l’entreprise.",
    },
  ] as ComparisonRow[],
};

export const PROBLEM_CONTENT = {
  headingMuted: "Votre entreprise perd du temps",
  headingHighlight: "chaque jour.",
  paragraphBefore:
    "Vous voyez bien ce que le numérique et l’IA pourraient changer chez vous. Ce qui manque, c’est quelqu’un pour vous accompagner pour de vrai, du premier échange jusqu’au jour où ça marche. ",
  paragraphBold: "C’est notre métier.",
  cards: [
    {
      number: "01",
      title: "On refait les mêmes documents",
      description:
        "Devis, factures, bons de commande, contrats : tout est retapé à la main, avec un risque d’erreur à chaque fois.",
    },
    {
      number: "02",
      title: "L’information est partout, sauf là où il faut",
      description:
        "Un chiffre dans Excel, un autre dans un cahier, un autre dans un groupe WhatsApp. Pour savoir où vous en êtes, il faut tout rassembler.",
    },
    {
      number: "03",
      title: "Les clients attendent une réponse",
      description:
        "Une question à 21 h, une commande le dimanche. Sans réponse rapide, le client va voir ailleurs.",
    },
    {
      number: "04",
      title: "Votre activité est invisible en ligne",
      description:
        "Quand quelqu’un cherche ce que vous faites depuis son téléphone, il ne trouve rien, ou un site qui ne donne pas confiance.",
    },
  ] as ProblemItem[],
  closing:
    "Commerce, transport, construction, éducation, restauration, services : les métiers changent, les pertes de temps se ressemblent.",
};

export const SERVICES_CONTENT = {
  headingMuted: "Le numérique et l’IA,",
  headingHighlight: "au service de votre travail.",
  subtitle:
    "Nous commençons par comprendre comment vous travaillez. Ensuite, nous construisons ce qui vous fait gagner du temps et améliore vos résultats.",
  items: [
    {
      number: "01",
      title: "Sites web et applications mobiles",
      description:
        "Un site qui inspire confiance et fait venir des clients. Une application que vos équipes ou vos clients utilisent tous les jours.",
    },
    {
      number: "02",
      title: "Automatisation des tâches",
      description:
        "Devis, factures, relances, rapports, suivi des stocks et des commandes. Ce qui se répète se fait tout seul.",
    },
    {
      number: "03",
      title: "Assistants IA",
      description:
        "Un assistant qui répond à vos clients sur WhatsApp, classe les demandes et prépare vos documents, à toute heure. Vous reprenez la main quand il le faut.",
    },
    {
      number: "04",
      title: "Un accompagnement du début à la fin",
      description:
        "Analyse de votre fonctionnement avant de proposer quoi que ce soit, tests avant la mise en service, support sur WhatsApp ensuite.",
    },
  ] as ServiceItem[],
};

export const PRICING_CONTENT = {
  headingMuted: "Pas de gros investissement au départ.",
  headingHighlight: "Un abonnement simple.",
  subtitle:
    "Vous payez chaque mois, par Mobile Money, virement ou carte. Engagement minimum de 3 mois. Hébergement et support WhatsApp inclus.",
  tiers: [
    {
      id: "essentiel",
      name: "Essentiel",
      price: "35 $",
      period: "/mois",
      description: "Pour commencer par un seul problème.",
      cta: "Choisir Essentiel",
      href: WHATSAPP_PLAN_URLS.essentiel,
      highlighted: false,
      features: [
        "1 outil en service (par exemple devis et factures)",
        "Hébergement inclus",
        "Support WhatsApp",
        "Engagement de 3 mois",
      ],
    },
    {
      id: "pro",
      name: "Pro",
      price: "65 $",
      period: "/mois",
      description: "Pour relier plusieurs tâches entre elles.",
      cta: "Choisir Pro",
      href: WHATSAPP_PLAN_URLS.pro,
      highlighted: true,
      badge: "Recommandé",
      features: [
        "Tout ce qui est dans Essentiel",
        "Suivi des commandes ou des stocks",
        "Formation de vos équipes",
        "Engagement de 3 mois",
      ],
    },
    {
      id: "business",
      name: "Business",
      price: "100 $",
      period: "/mois",
      description: "Pour suivre toute l’entreprise.",
      cta: "Choisir Business",
      href: WHATSAPP_PLAN_URLS.business,
      highlighted: false,
      features: [
        "Tout ce qui est dans Pro",
        "Rapports automatiques",
        "Support prioritaire",
        "Évolutions de l’outil",
        "Engagement de 3 mois",
      ],
    },
  ] as PricingTier[],
  quoteText:
    "Un site web, une application mobile, un assistant IA ou un logiciel sur mesure ? Chaque projet est différent. Le prix est fixé après le diagnostic.",
  quoteCtaLabel: "Demander un devis",
  quoteCtaHref: WHATSAPP_PLAN_URLS.quote,
  paymentPills: ["Mobile Money", "Virement", "Visa", "Mastercard"],
  currencyNote: "Prix en dollars US, par mois.",
};

export const GUARANTEE_CONTENT = {
  headingMuted: "Conforme à la proposition, ou on corrige.",
  headingHighlight: "Toujours pas ? On vous rembourse.",
  text: "Avant de payer, vous recevez une proposition écrite qui décrit ce que fera votre solution. Si ce qui est livré ne correspond pas, nous corrigeons sans frais. Si ça ne fonctionne toujours pas, nous vous remboursons.",
  ctaLabel: "Demander mon diagnostic gratuit",
  ctaHref: WHATSAPP_URL,
  note: "Les conditions de remboursement sont écrites dans la proposition, avant tout paiement.",
};

export const PROCESS_CONTENT = {
  headingMuted: "Quatre étapes,",
  headingHighlight: "sans mauvaise surprise.",
  steps: [
    {
      number: "01",
      title: "Diagnostic gratuit",
      description:
        "Un appel de 30 minutes. Vous nous racontez comment votre entreprise travaille et ce qui vous fait perdre du temps. Nous écoutons, nous posons des questions. Vous ne payez rien.",
      pill: "Gratuit",
    },
    {
      number: "02",
      title: "Proposition écrite",
      description:
        "Vous recevez un plan clair : ce que nous construisons, en combien de temps, à quel prix par mois. Vous lisez, vous posez vos questions, vous décidez. Aucun engagement à ce stade.",
      pill: "Sous 72 h",
    },
    {
      number: "03",
      title: "Mise en place et tests",
      description:
        "Nous construisons votre solution, nous la testons avec vous et nous corrigeons avant la mise en service.",
      pill: "7 à 21 jours",
    },
    {
      number: "04",
      title: "Mise en service et suivi",
      description:
        "Votre outil est en service et nous restons joignables sur WhatsApp. À partir du forfait Pro, vos équipes sont aussi formées.",
      pill: "En continu",
    },
  ] as ProcessStep[],
  ctaLabel: "Demander mon diagnostic gratuit",
  ctaHref: WHATSAPP_URL,
};

export const FAQ_CONTENT = {
  headingMuted: "Vos questions,",
  headingHighlight: "nos réponses.",
  subtitle: "Une autre question ? Écrivez-nous sur WhatsApp.",
  ctaLabel: "Écrire sur WhatsApp",
  ctaHref: WHATSAPP_URL,
  items: [
    {
      question: "Nordev est-elle sérieuse ?",
      answer:
        "Nordev est une agence de développement web et mobile. Nos réalisations sont en ligne : vous pouvez les visiter et voir comment elles fonctionnent. Le diagnostic est gratuit et sans engagement, donc vous nous jugez avant de payer quoi que ce soit. Vous pouvez aussi nous écrire sur WhatsApp dès maintenant : une vraie personne vous répond.",
    },
    {
      question: "Travaillez-vous avec mon secteur d’activité ?",
      answer:
        "Oui. Commerce, transport, construction, éducation, restauration, services, associations : les entreprises ont des problèmes qui se ressemblent, sous des formes différentes. Pendant le diagnostic, nous partons de votre façon de travailler.",
    },
    {
      question: "L’IA, concrètement, ça fait quoi pour moi ?",
      answer:
        "Elle prend en charge ce qui se répète : préparer un devis à partir de vos prix, répondre aux questions simples de vos clients, trier des messages, rédiger un rapport. Vous gardez les décisions. Elle fait le travail répétitif.",
    },
    {
      question: "Combien ça coûte vraiment ?",
      answer:
        "Les forfaits d’automatisation coûtent 35 $, 65 $ ou 100 $ par mois, selon ce dont vous avez besoin. Pour ces forfaits, il n’y a pas de gros paiement au départ. Pour un site web, une application mobile ou un assistant IA sur mesure, le prix est fixé après le diagnostic et écrit dans votre proposition. Vous savez ce que vous payez avant de vous engager.",
    },
    {
      question: "Comment puis-je payer ?",
      answer:
        "Par Mobile Money (Airtel Money, Orange Money, M-Pesa), par virement ou par carte. Les prix sont en dollars américains et se paient chaque mois.",
    },
    {
      question: "Que comprend le diagnostic gratuit ?",
      answer:
        "Un appel de 30 minutes. Vous nous expliquez comment votre entreprise travaille et où vous perdez du temps. Nous posons des questions, puis nous vous envoyons sous 72 h une proposition écrite : ce que nous construisons, en combien de temps et à quel prix. Vous ne payez rien et vous n’êtes obligé à rien.",
    },
    {
      question: "Combien de temps avant que ça fonctionne ?",
      answer:
        "Une fois la proposition acceptée, votre première solution est en service entre 7 et 21 jours, selon le forfait. Pour un site, une application ou un assistant IA sur mesure, le délai est écrit dans la proposition.",
    },
    {
      question: "Que se passe-t-il après les 3 mois ?",
      answer:
        "L’engagement minimum est de 3 mois. Ensuite, l’abonnement continue mois par mois. Vous pouvez l’arrêter ou changer de forfait quand vous voulez.",
    },
    {
      question: "Et si je ne suis pas satisfait ?",
      answer:
        "Si la solution livrée ne correspond pas à la proposition, nous la corrigeons sans frais. Si elle ne fonctionne toujours pas, nous vous remboursons. Les conditions précises sont écrites dans la proposition, que vous lisez avant de payer.",
    },
    {
      question: "Mes données sont-elles en sécurité ?",
      answer:
        "Vos données restent à vous. L’accès à votre outil est protégé par des identifiants personnels et nous ne partageons vos informations avec personne. Si vous avez des exigences précises, nous en parlons pendant le diagnostic.",
    },
    {
      question: "Dois-je acheter du matériel ?",
      answer:
        "Non. Un téléphone ou un ordinateur avec accès à internet suffit. Votre outil est hébergé chez nous.",
    },
    {
      question: "Cela fonctionne-t-il avec une connexion limitée ?",
      answer:
        "Oui. Nous construisons pour les connexions lentes ou instables : des pages légères et, selon l’outil, certaines fonctions disponibles même sans connexion. Nous voyons cela ensemble pendant le diagnostic.",
    },
  ] as FaqItem[],
};

export const FINAL_CTA_CONTENT = {
  headingMuted: "On commence par un échange de",
  headingHighlight: "30 minutes ?",
  text: "Racontez-nous comment votre entreprise travaille. Vous repartez avec une proposition écrite sous 72 h, sans avoir payé quoi que ce soit.",
  ctaLabel: "Demander mon diagnostic gratuit",
  ctaHref: WHATSAPP_URL,
  note: "Diagnostic gratuit et sans engagement · Proposition sous 72 h",
};

export const FOOTER_CONTENT = {
  logo: "/logo/logo-white.png",
  logoAlt: "Nordev Agency",
  description:
    "Nous aidons les entreprises à gagner en performance grâce au numérique et à l’IA.",
  exploreHeading: "Explorer",
  exploreLinks: [
    { label: "Services", href: "#offre" },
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
    { id: "mentions", label: "Mentions légales", content: "" },
    { id: "confidentialite", label: "Confidentialité", content: "" },
  ],
};

export const MOBILE_BAR_CONTENT = {
  ctaLabel: "Diagnostic gratuit",
  ctaHref: WHATSAPP_URL,
};
