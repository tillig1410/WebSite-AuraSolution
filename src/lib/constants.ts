import { Wand2, Eye, Camera, Zap, Shield, BarChart3 } from "lucide-react";
import type { Plan } from "./types";

export const PLANS: Plan[] = [
  {
    slug: "essentiel",
    name: "Essentiel",
    basePrice: 7.9,
    tagline: "L\u2019essentiel pour d\u00e9marrer sereinement",
    target: "Propri\u00e9taire d\u00e9butant",
    highlighted: false,
    channels: ["whatsapp", "messenger", "telegram"],
    icon: Zap,
    features: [
      { name: "R\u00e9ponses automatiques texte 24h/24", included: true },
      { name: "WhatsApp, Messenger & Telegram (texte)", included: true },
      { name: "Planification manuelle", included: true },
      { name: "Historique des conversations", included: true },
      { name: "SMS", included: false },
      { name: "Messages vocaux & images", included: false },
      { name: "Onboarding Magique", included: false },
      { name: "Suivi des \u00e9changes", included: false },
      { name: "D\u00e9pannage visuel IA", included: false },
      { name: "Analytics avanc\u00e9s", included: false },
      { name: "Int\u00e9grations API & PMS", included: false },
      { name: "Support d\u00e9di\u00e9", included: false },
    ],
  },
  {
    slug: "starter",
    name: "Starter",
    basePrice: 11.9,
    tagline: "Tout ce qu\u2019il faut pour \u00eatre efficace",
    target: "Propri\u00e9taire actif",
    highlighted: false,
    channels: ["whatsapp", "messenger", "telegram", "sms"],
    icon: Shield,
    features: [
      { name: "R\u00e9ponses automatiques texte 24h/24", included: true },
      { name: "Tous les canaux + SMS", included: true },
      { name: "Messages vocaux & images", included: true },
      { name: "Onboarding Magique", included: true },
      { name: "Suivi des \u00e9changes", included: true },
      { name: "Historique des conversations", included: true },
      { name: "D\u00e9pannage visuel IA", included: false },
      { name: "Analytics avanc\u00e9s", included: false },
      { name: "Int\u00e9grations API & PMS", included: false },
      { name: "Support d\u00e9di\u00e9", included: false },
    ],
  },
  {
    slug: "pro",
    name: "Pro",
    basePrice: 16.9,
    tagline: "La solution compl\u00e8te pour les professionnels",
    target: "Multi-logements & conciergeries",
    highlighted: true,
    channels: ["whatsapp", "messenger", "telegram", "sms"],
    icon: BarChart3,
    features: [
      { name: "R\u00e9ponses automatiques texte 24h/24", included: true },
      { name: "Tous les canaux + SMS", included: true },
      { name: "Messages vocaux & images", included: true },
      { name: "Onboarding Magique", included: true },
      { name: "Suivi des \u00e9changes", included: true },
      { name: "Historique des conversations", included: true },
      { name: "D\u00e9pannage visuel IA", included: true },
      { name: "Analytics avanc\u00e9s", included: true },
      { name: "Int\u00e9grations API & PMS", included: true },
      { name: "Support d\u00e9di\u00e9", included: true },
    ],
  },
];

export const MAIN_FEATURES = [
  {
    icon: Wand2,
    title: "Onboarding Magique",
    description:
      "Collez l\u2019URL de votre annonce Airbnb. Alfred scrape automatiquement les photos, la description, les \u00e9quipements et les r\u00e8gles. Votre assistant est pr\u00eat en moins de 2 minutes.",
    color: "text-violet-500",
    bgColor: "bg-violet-100",
  },
  {
    icon: Eye,
    title: "Supervision & Transparence",
    description:
      "Alfred r\u00e9pond 24h/24 aux voyageurs sans intervention. Vous gardez la main : historique complet, intervention \u00e0 tout moment, notifications en temps r\u00e9el.",
    color: "text-blue-500",
    bgColor: "bg-blue-100",
  },
  {
    icon: Camera,
    title: "D\u00e9pannage Visuel",
    description:
      "Le voyageur envoie une photo d\u2019un \u00e9quipement en panne. L\u2019IA identifie le probl\u00e8me et guide \u00e9tape par \u00e9tape, avec des recommandations hyper-locales.",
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
