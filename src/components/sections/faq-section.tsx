import { FAQ_ITEMS } from "@/lib/constants";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export function FaqSection() {
  return (
    <section id="faq" className="relative bg-card/20 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 text-center">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-primary">
            Questions fréquentes
          </p>
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Tout ce que vous voulez savoir
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-lg text-muted-foreground">
            Vous avez d&apos;autres questions ? Contactez-nous via la page{" "}
            <a href="/contact" className="text-primary underline-offset-4 hover:underline">
              Contact
            </a>
            .
          </p>
        </div>

        <Accordion className="mx-auto max-w-2xl space-y-3">
          {FAQ_ITEMS.map((item, index) => (
            <AccordionItem
              key={index}
              value={index}
              className="rounded-xl border border-border/50 bg-card/60 px-6 transition-colors hover:border-border"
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
    </section>
  );
}
