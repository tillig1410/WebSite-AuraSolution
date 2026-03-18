import Link from "next/link";
import Image from "next/image";

const FOOTER_LINKS = {
  Produit: [
    { href: "/plans/essentiel", label: "Plan Essentiel" },
    { href: "/plans/starter", label: "Plan Starter" },
    { href: "/plans/pro", label: "Plan Pro" },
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
    <footer className="border-t border-border/40 bg-card/30">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-5">
          <div className="sm:col-span-2 lg:col-span-2">
            <Link href="/" className="flex items-center gap-2">
              <Image
                src="/images/alfred-logo.png"
                alt="Alfred"
                width={150}
                height={50}
                className="h-12 w-auto object-contain mix-blend-multiply"
              />
            </Link>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted-foreground">
              Votre concierge IA pour locations courte durée. Réponses
              automatiques 24h/24, zéro configuration, transparence totale.
            </p>
            <div className="mt-4 flex gap-4 text-xs text-muted-foreground">
              <span>+500 logements gérés</span>
              <span>·</span>
              <span>24h/24 disponible</span>
            </div>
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

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-border/40 pt-8 sm:flex-row">
          <p className="text-sm text-muted-foreground">
            &copy; {new Date().getFullYear()} Alfred. Tous droits réservés.
          </p>
          <div className="flex gap-4 text-sm text-muted-foreground">
            <Link href="/mentions-legales" className="transition-colors hover:text-foreground">Mentions légales</Link>
            <Link href="/confidentialite" className="transition-colors hover:text-foreground">Confidentialité</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
