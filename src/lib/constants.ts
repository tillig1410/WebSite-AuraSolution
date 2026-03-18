import { Wand2, Eye, Camera, Zap, Shield, BarChart3, Link2, Sliders } from "lucide-react";
import type { Plan } from "./types";

export const PLANS: Plan[] = [
  {
    slug: "essentiel",
    name: "Essentiel",
    basePrice: 7.9,
    tagline: "L’essentiel pour démarrer sereinement",
    target: "Propriétaire débutant",
    highlighted: false,
    channels: ["whatsapp", "messenger", "telegram"],
    icon: Zap,
    features: [
      { name: "Réponses automatiques texte 24h/24", included: true },
      { name: "WhatsApp, Messenger & Telegram (texte)", included: true },
      { name: "Planification manuelle", included: true },
      { name: "Historique des conversations", included: true },
      { name: "SMS", included: false },
      { name: "Messages vocaux & images", included: false },
      { name: "Onboarding Magique", included: false },
      { name: "Suivi des échanges", included: false },
      { name: "Dépannage visuel IA", included: false },
      { name: "Analytics avancés", included: false },
      { name: "Intégrations API & PMS", included: false },
      { name: "Support dédié", included: false },
    ],
  },
  {
    slug: "starter",
    name: "Starter",
    basePrice: 11.9,
    tagline: "Tout ce qu’il faut pour être efficace",
    target: "Propriétaire actif",
    highlighted: false,
    channels: ["whatsapp", "messenger", "telegram", "sms"],
    icon: Shield,
    features: [
      { name: "Réponses automatiques texte 24h/24", included: true },
      { name: "Tous les canaux + SMS", included: true },
      { name: "Messages vocaux & images", included: true },
      { name: "Onboarding Magique", included: true },
      { name: "Suivi des échanges", included: true },
      { name: "Historique des conversations", included: true },
      { name: "Dépannage visuel IA", included: false },
      { name: "Analytics avancés", included: false },
      { name: "Intégrations API & PMS", included: false },
      { name: "Support dédié", included: false },
    ],
  },
  {
    slug: "pro",
    name: "Pro",
    basePrice: 16.9,
    tagline: "La solution complète pour les professionnels",
    target: "Multi-logements & conciergeries",
    highlighted: true,
    channels: ["whatsapp", "messenger", "telegram", "sms"],
    icon: BarChart3,
    features: [
      { name: "Réponses automatiques texte 24h/24", included: true },
      { name: "Tous les canaux + SMS", included: true },
      { name: "Messages vocaux & images", included: true },
      { name: "Onboarding Magique", included: true },
      { name: "Suivi des échanges", included: true },
      { name: "Historique des conversations", included: true },
      { name: "Dépannage visuel IA", included: true },
      { name: "Analytics avancés", included: true },
      { name: "Intégrations API & PMS", included: true },
      { name: "Support dédié", included: true },
    ],
  },
];

export const MAIN_FEATURES = [
  {
    icon: Wand2,
    title: "Onboarding Magique",
    description:
      "Collez l’URL de votre annonce Airbnb. Alfred scrape automatiquement les photos, la description, les équipements et les règles. Votre assistant est prêt en moins de 2 minutes.",
    color: "text-purple-600",
    bgColor: "bg-accent/10",
    image: "/images/feature-onboarding.png",
  },
  {
    icon: Eye,
    title: "Supervision & Transparence",
    description:
      "Alfred répond 24h/24 aux voyageurs sans intervention. Vous gardez la main : historique complet, intervention à tout moment, notifications en temps réel.",
    color: "text-primary",
    bgColor: "bg-primary/15",
    image: "/images/feature-supervision.png",
  },
  {
    icon: Camera,
    title: "Dépannage Visuel",
    description:
      "Le voyageur envoie une photo d’un équipement en panne. L’IA identifie le problème et guide étape par étape, avec des recommandations hyper-locales.",
    color: "text-rose-600",
    bgColor: "bg-rose-500/10",
    image: "/images/feature-troubleshooting.png",
  },
];

export const CHANNELS = [
  { name: "WhatsApp", color: "bg-green-500", features: "Texte, vocal & images", badge: "Recommandé" },
  { name: "Messenger", color: "bg-blue-500", features: "Texte, vocal & images" },
  { name: "Telegram", color: "bg-sky-500", features: "Texte, vocal & images" },
  { name: "SMS", color: "bg-amber-500", features: "Texte uniquement" },
];

export const HOW_IT_WORKS_STEPS = [
  {
    number: "01",
    icon: Link2,
    title: "Collez votre annonce",
    description:
      "Copiez l'URL de votre logement Airbnb, Booking ou autre. Alfred extrait automatiquement tout : photos, équipements, règles et FAQ.",
  },
  {
    number: "02",
    icon: Sliders,
    title: "Personnalisez en 2 min",
    description:
      "Ajoutez vos préférences, votre ton et vos contacts d'urgence. Alfred apprend le vocabulaire et les spécificités de votre propriété.",
  },
  {
    number: "03",
    icon: Zap,
    title: "Activez et c'est fini",
    description:
      "Vos voyageurs reçoivent des réponses instantanées 24h/24. Vous gardez la supervision complète depuis votre tableau de bord.",
  },
];

export const TESTIMONIALS = [
  {
    quote:
      "Alfred répond à mes voyageurs à 3h du matin pendant que je dors. J'ai économisé plus de 2h par jour depuis le premier mois.",
    author: "Marie D.",
    role: "Propriétaire de 3 appartements, Lyon",
    initial: "M",
    rating: 5,
  },
  {
    quote:
      "L'onboarding magique est vraiment magique. J'ai collé l'URL de mon Airbnb et Alfred était opérationnel en moins de 5 minutes.",
    author: "Thomas B.",
    role: "Conciergerie indépendante, Paris",
    initial: "T",
    rating: 5,
  },
  {
    quote:
      "Le dépannage visuel a sauvé un séjour : le voyageur a envoyé une photo du chauffe-eau, Alfred lui a expliqué comment le réallumer.",
    author: "Sophie M.",
    role: "Gîte en Provence, 12 logements",
    initial: "S",
    rating: 5,
  },
];

export const FAQ_ITEMS = [
  {
    question: "Alfred remplace-t-il mon contact humain avec les voyageurs ?",
    answer:
      "Non. Alfred automatise les réponses courantes (Wi-Fi, check-in, équipements) mais vous gardez la main à tout moment. Vous pouvez intervenir dans n'importe quelle conversation.",
  },
  {
    question: "Combien de temps faut-il pour configurer Alfred ?",
    answer:
      "Moins de 2 minutes. Collez l'URL de votre annonce Airbnb et Alfred extrait automatiquement toutes les informations. Aucune compétence technique requise.",
  },
  {
    question: "Quels canaux sont supportés ?",
    answer:
      "WhatsApp, Facebook Messenger, Telegram et SMS selon votre plan. Les 4 canaux sont disponibles dès le plan Starter.",
  },
  {
    question: "Puis-je tester Alfred avant de m'abonner ?",
    answer:
      "Oui, nous proposons un essai gratuit de 14 jours sans carte de crédit. Vous pouvez annuler à tout moment, sans engagement.",
  },
  {
    question: "Alfred comprend-il le français régional ou les messages avec des fautes ?",
    answer:
      "Alfred est entraîné sur des millions de conversations en français. Il comprend les expressions régionales, les fautes d'orthographe courantes et s'adapte au ton de chaque voyageur.",
  },
  {
    question: "Que se passe-t-il si Alfred ne sait pas répondre ?",
    answer:
      "Alfred vous envoie une notification immédiate et indique au voyageur que vous allez le rappeler rapidement. Aucun voyageur n'est laissé sans réponse.",
  },
];
