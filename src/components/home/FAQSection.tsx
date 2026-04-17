import { ScrollReveal } from "@/components/ScrollReveal";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const faqs = [
  {
    q: "Is this replacing the estimator?",
    a: "No. That is the wrong frame. VizeEst is built to strengthen estimator judgment, not sideline it.",
  },
  {
    q: "So what is the real value?",
    a: "The real value is giving estimators a clearer way to verify what they are seeing, reduce manual errors, and work with more confidence at every stage. It is about better output quality, better internal trust, and a workflow your team can stand behind.",
  },
  {
    q: "Why is this useful for smaller estimating teams?",
    a: "Because not every fabricator has deep bench strength. A clearer workflow helps less-experienced estimators perform with more confidence and fewer misses. VizeEst supports growing teams without requiring them to hire senior talent for every job.",
  },
  {
    q: "What should I do first?",
    a: "Start with a free trial. Upload a drawing, see the visual verification in action, and decide if it fits your workflow. No commitment required.",
  },
];

export function FAQSection() {
  return (
    <section className="py-24">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="text-center mb-12">
            <p className="text-sm font-medium text-primary uppercase tracking-widest mb-3">FAQ</p>
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground">
              Questions real fabricators <span className="text-gradient">will ask.</span>
            </h2>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={100}>
          <Accordion type="single" collapsible className="space-y-3">
            {faqs.map((faq, i) => (
              <AccordionItem
                key={i}
                value={`faq-${i}`}
                className="glass rounded-xl px-6 border-none"
              >
                <AccordionTrigger className="text-left text-foreground hover:text-primary hover:no-underline py-5 text-sm sm:text-base font-medium">
                  {faq.q}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground text-sm leading-relaxed pb-5">
                  {faq.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </ScrollReveal>
      </div>
    </section>
  );
}
