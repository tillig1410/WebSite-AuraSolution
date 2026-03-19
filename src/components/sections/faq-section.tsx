import { FAQ_ITEMS } from "@/lib/constants";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export function FaqSection() {
  return (
    <section id="faq" className="relative bg-muted/30 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        <div className="grid gap-16 lg:grid-cols-[1fr_1.6fr] lg:gap-12">
          {/* Left — sticky heading */}
          <div className="lg:sticky lg:top-24 lg:self-start">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-primary">
              Questions fréquentes
            </p>
            <h2 className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Tout ce que vous voulez savoir
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground">
              Vous avez d&apos;autres questions ?{" "}
              <a href="/contact" className="font-medium text-primary underline-offset-4 hover:underline">
                Contactez-nous
              </a>
              , nous répondons en moins de 24h.
            </p>
          </div>

          {/* Right — accordion */}
          <Accordion className="space-y-2">
            {FAQ_ITEMS.map((item, index) => (
              <AccordionItem
                key={index}
                value={index}
                className="rounded-xl border border-border/50 bg-background px-5 transition-colors data-[state=open]:border-primary/30"
              >
                <AccordionTrigger className="text-left text-sm font-semibold text-foreground hover:no-underline">
                  {item.question}
                </AccordionTrigger>
                <AccordionContent className="text-sm leading-relaxed text-muted-foreground">
                  {item.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>

      </div>
    </section>
  );
}
