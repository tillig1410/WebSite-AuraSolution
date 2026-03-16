import type { Metadata } from "next";
import { Mail, MessageCircle, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contactez l\u2019\u00e9quipe Alfred. Nous sommes l\u00e0 pour r\u00e9pondre \u00e0 toutes vos questions.",
};

export default function ContactPage() {
  return (
    <>
      <section className="bg-gradient-to-br from-white via-violet-50/40 to-blue-50/40 py-16 sm:py-20">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
            Contactez-nous
          </h1>
          <p className="mt-4 text-lg text-muted-foreground">
            Une question sur Alfred ? Notre \u00e9quipe vous r\u00e9pond rapidement.
          </p>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="mx-auto grid max-w-5xl gap-12 px-4 sm:px-6 lg:grid-cols-5 lg:px-8">
          <div className="lg:col-span-3">
            <form className="space-y-6">
              <div>
                <label htmlFor="name" className="mb-2 block text-sm font-medium text-foreground">
                  Nom
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  className="w-full rounded-lg border border-input bg-background px-4 py-3 text-sm transition-colors focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                  placeholder="Votre nom"
                />
              </div>

              <div>
                <label htmlFor="email" className="mb-2 block text-sm font-medium text-foreground">
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  className="w-full rounded-lg border border-input bg-background px-4 py-3 text-sm transition-colors focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                  placeholder="votre@email.com"
                />
              </div>

              <div>
                <label htmlFor="properties" className="mb-2 block text-sm font-medium text-foreground">
                  Nombre de logements
                </label>
                <select
                  id="properties"
                  name="properties"
                  className="w-full rounded-lg border border-input bg-background px-4 py-3 text-sm transition-colors focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                >
                  <option value="">S\u00e9lectionnez...</option>
                  <option value="1">1 logement</option>
                  <option value="2-4">2 \u00e0 4 logements</option>
                  <option value="5-9">5 \u00e0 9 logements</option>
                  <option value="10-19">10 \u00e0 19 logements</option>
                  <option value="20+">20+ logements</option>
                </select>
              </div>

              <div>
                <label htmlFor="message" className="mb-2 block text-sm font-medium text-foreground">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  required
                  className="w-full resize-none rounded-lg border border-input bg-background px-4 py-3 text-sm transition-colors focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                  placeholder="Comment pouvons-nous vous aider ?"
                />
              </div>

              <Button type="submit" size="lg" className="w-full sm:w-auto">
                Envoyer le message
              </Button>
            </form>
          </div>

          <div className="space-y-6 lg:col-span-2">
            <Card>
              <CardContent className="flex items-start gap-4 p-6">
                <Mail className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                <div>
                  <h3 className="font-semibold text-foreground">Email</h3>
                  <p className="mt-1 text-sm text-muted-foreground">
                    contact@alfred-ia.fr
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="flex items-start gap-4 p-6">
                <MessageCircle className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                <div>
                  <h3 className="font-semibold text-foreground">Chat</h3>
                  <p className="mt-1 text-sm text-muted-foreground">
                    Disponible via le chat en bas \u00e0 droite
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="flex items-start gap-4 p-6">
                <Clock className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                <div>
                  <h3 className="font-semibold text-foreground">Temps de r\u00e9ponse</h3>
                  <p className="mt-1 text-sm text-muted-foreground">
                    Moins de 24h en jours ouvr\u00e9s
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </>
  );
}
