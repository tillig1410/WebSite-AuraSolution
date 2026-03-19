import Link from "next/link";
import Image from "next/image";

const FOOTER_LINKS = {
  Produit: [
    { href: "/plans/essentiel", label: "Plan Essentiel" },
    { href: "/plans/starter", label: "Plan Starter" },
    { href: "/plans/pro", label: "Plan Pro" },
    { href: "/#fonctionnalites", label: "Fonctionnalités" },
    { href: "/#faq", label: "FAQ" },
  ],
  Entreprise: [
    { href: "/a-propos", label: "À propos" },
    { href: "/contact", label: "Contact" },
  ],
  Légal: [
    { href: "/mentions-legales", label: "Mentions légales" },
    { href: "/confidentialite", label: "Confidentialité" },
    { href: "/cgu", label: "CGU" },
  ],
};

export function Footer() {
  return (
    <footer className="border-t border-border/40 bg-muted/20">
      <div className="mx-auto max-w-7xl px-4 pt-14 pb-8 sm:px-6 lg:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-5">

          {/* Brand column */}
          <div className="sm:col-span-2 lg:col-span-2">
            <Link href="/" className="inline-flex items-center">
              <Image
                src="/images/alfred-logo.png"
                alt="Alfred"
                width={140}
                height={46}
                className="h-11 w-auto object-contain mix-blend-multiply"
              />
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground">
              Votre concierge IA pour locations courte durée. Réponses
              automatiques 24h/24, zéro configuration, transparence totale.
            </p>
            <div className="mt-5 flex items-center gap-2 text-xs text-muted-foreground">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
              <span>+500 logements · Disponible 24h/24</span>
            </div>
          </div>

          {/* Links columns */}
          {Object.entries(FOOTER_LINKS).map(([title, links]) => (
            <div key={title}>
              <h3 className="mb-4 text-xs font-semibold uppercase tracking-[0.1em] text-foreground">
                {title}
              </h3>
              <ul className="space-y-2.5">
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

        {/* Bottom bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-border/40 pt-6 sm:flex-row">
          <p className="text-xs text-muted-foreground">
            &copy; {new Date().getFullYear()} Alfred. Tous droits réservés.
          </p>
          <div className="flex gap-5 text-xs text-muted-foreground">
            <Link href="/mentions-legales" className="transition-colors hover:text-foreground">
              Mentions légales
            </Link>
            <Link href="/confidentialite" className="transition-colors hover:text-foreground">
              Confidentialité
            </Link>
            <Link href="/cgu" className="transition-colors hover:text-foreground">
              CGU
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
