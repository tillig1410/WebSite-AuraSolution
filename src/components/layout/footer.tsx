import Link from "next/link";
import { Bot } from "lucide-react";
import { Separator } from "@/components/ui/separator";

const FOOTER_LINKS = {
  Produit: [
    { href: "/plans/essentiel", label: "Plan Essentiel" },
    { href: "/plans/starter", label: "Plan Starter" },
    { href: "/plans/pro", label: "Plan Pro" },
  ],
  Entreprise: [
    { href: "/a-propos", label: "\u00c0 propos" },
    { href: "/contact", label: "Contact" },
  ],
};

export function Footer() {
  return (
    <footer className="bg-slate-50">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div className="sm:col-span-2 lg:col-span-2">
            <Link href="/" className="flex items-center gap-2">
              <Bot className="h-6 w-6 text-primary" />
              <span className="text-lg font-bold">Alfred</span>
            </Link>
            <p className="mt-3 max-w-sm text-sm text-muted-foreground">
              Votre concierge IA pour locations courte dur\u00e9e. R\u00e9ponses
              automatiques 24h/24, z\u00e9ro configuration, transparence totale.
            </p>
          </div>

          {Object.entries(FOOTER_LINKS).map(([title, links]) => (
            <div key={title}>
              <h3 className="text-sm font-semibold text-foreground">{title}</h3>
              <ul className="mt-3 space-y-2">
                {links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <Separator className="my-8" />

        <p className="text-center text-sm text-muted-foreground">
          &copy; {new Date().getFullYear()} Alfred. Tous droits r\u00e9serv\u00e9s.
        </p>
      </div>
    </footer>
  );
}
