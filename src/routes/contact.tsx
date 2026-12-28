import { createFileRoute } from "@tanstack/react-router";
import { PageHero, Section, meta } from "@/components/site";

export const Route = createFileRoute("/contact")({
  head: () =>
    meta(
      "Contact",
      "Email DriverConnect support at support@driverconnectapp.com and we'll reply by email.",
    ),
  component: ContactPage,
});

const SUPPORT_EMAIL = "support@driverconnectapp.com";

function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Get in touch"
        body="Email us and we'll reply as soon as we can — this is not a 24-hour safety service."
      />
      <Section warm>
        {/*
         * No form: the address itself is the call to action. It sits on a chip
         * coloured block in the brand red at display weight, so it is the first
         * thing the eye lands on, and it opens the visitor's mail app on tap.
         */}
        <div className="max-w-2xl rounded-[24px] border-2 border-primary/25 bg-card p-5 text-center shadow-lg sm:p-10">
          <p className="tagline text-xs">Email us at</p>
          <a
            href={`mailto:${SUPPORT_EMAIL}`}
            className="mt-5 inline-block max-w-full break-words rounded-[18px] bg-accent px-4 py-4 font-display text-base font-extrabold leading-snug tracking-tight text-primary transition-colors hover:bg-primary hover:text-primary-foreground min-[400px]:text-lg sm:px-7 sm:text-2xl md:text-3xl"
          >
            support@<wbr />driverconnectapp.com
          </a>
          <p className="mt-6 text-sm leading-relaxed">
            Tell us your name and whether you're a learner, instructor or
            accompanying driver, and we'll get back to you by email.
          </p>
        </div>
      </Section>
    </>
  );
}
