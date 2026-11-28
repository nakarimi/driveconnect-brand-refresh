import { Link } from "@tanstack/react-router";
import type { LegalDoc } from "@/content/legal";
import { PageHero, Section } from "@/components/site";

export function LegalPage({ doc, intro }: { doc: LegalDoc; intro?: string }) {
  return (
    <>
      <PageHero eyebrow="Legal" title={doc.title} body={intro} />
      <Section className="grid gap-10 pt-0 md:grid-cols-[240px_1fr]">
        <nav aria-label="Sections" className="hidden md:block">
          <ul className="sticky top-28 space-y-2 text-sm">
            {doc.sections.map((s) => (
              <li key={s.id}><a href={`#${s.id}`} className="hover:text-primary">{s.heading}</a></li>
            ))}
          </ul>
        </nav>
        <div className="max-w-3xl space-y-10">
          {doc.sections.map((s) => (
            <section key={s.id} id={s.id} className="scroll-mt-28">
              <h2 className="text-2xl">{s.heading}</h2>
              <div className="mt-4 space-y-3 leading-relaxed">
                {s.paragraphs.map((p, i) => <p key={i}>{p}</p>)}
              </div>
            </section>
          ))}
          <p className="border-t pt-6 text-sm">
            Questions? Email <a href="mailto:support@driverconnectapp.com" className="font-semibold text-primary">support@driverconnectapp.com</a>. See also our{" "}
            <Link to="/terms" className="font-semibold text-primary">Terms</Link>,{" "}
            <Link to="/privacy" className="font-semibold text-primary">Privacy policy</Link> and{" "}
            <Link to="/disclaimer" className="font-semibold text-primary">Disclaimer</Link>.
          </p>
        </div>
      </Section>
    </>
  );
}
