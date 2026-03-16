import { Wand2, Eye, Camera, Zap, Shield, BarChart3 } from "lucide-react";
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
    color: "text-violet-500",
    bgColor: "bg-violet-100",
  },
  {
    icon: Eye,
    title: "Supervision & Transparence",
    description:
      "Alfred répond 24h/24 aux voyageurs sans intervention. Vous gardez la main : historique complet, intervention à tout moment, notifications en temps réel.",
    color: "text-blue-500",
    bgColor: "bg-blue-100",
  },
  {
    icon: Camera,
    title: "Dépannage Visuel",
    description:
      "Le voyageur envoie une photo d’un équipement en panne. L’IA identifie le problème et guide étape par étape, avec des recommandations hyper-locales.",
    color: "text-rose-500",
    bgColor: "bg-rose-100",
  },
];

export const CHANNELS = [
  { name: "WhatsApp", color: "bg-green-500", features: "Texte, vocal & images" },
  { name: "Messenger", color: "bg-blue-500", features: "Texte, vocal & images" },
  { name: "Telegram", color: "bg-sky-500", features: "Texte, vocal & images" },
  { name: "SMS", color: "bg-amber-500", features: "Texte uniquement" },
];
