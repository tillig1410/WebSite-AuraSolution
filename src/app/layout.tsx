import type { Metadata } from "next";
import "./globals.css";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";

export const metadata: Metadata = {
  title: {
    default: "Alfred — Concierge IA pour locations courte dur\u00e9e",
    template: "%s | Alfred",
  },
  description:
    "Alfred r\u00e9pond automatiquement \u00e0 vos voyageurs 24h/24 sur WhatsApp, Messenger, Telegram et SMS. Z\u00e9ro configuration, transparence totale.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <body className="font-sans antialiased">
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
