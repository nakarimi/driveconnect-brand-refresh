import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, Check, MapPin } from "lucide-react";
import { Callout, Card, Chip, Section, Stat, Steps, StoreBadges, fatalStatNote, meta } from "@/components/site";
import heroImage from "@/assets/driveconnect-hero.jpg";
import learnerImage from "@/assets/learner-driver.jpg";
import instructorImage from "@/assets/driving-instructor.jpg";
import accompanyingImage from "@/assets/accompanying-driver.jpg";
import { ScrollSlogan } from "@/components/scroll-slogan";

export const Route = createFileRoute("/")({
  head: () =>
    meta(
      "Learn. Practise. Drive with confidence.",
      "Find driving instructors and accompanying drivers near you in Ireland. Arrange lessons and supervised practice in one app.",
    ),
  component: Index,
});

const roles = [
  {
    number: "01",
    chip: "For learners",
    title: "Your licence. Your pace.",
    body: "Find the right people to help you learn, practise and grow in confidence — all in one place.",
    points: ["Find local instructors", "Arrange supervised practice", "Keep your progress together"],
    action: "Start learning",
    to: "/learners",
    image: learnerImage,
    alt: "A learner driver smiling behind the wheel of a red car with an L plate",
  },
  {
    number: "02",
    chip: "For instructors",
    title: "Be seen by local learners.",
    body: "Build a professional profile, show when you are available and receive enquiries from learners nearby.",
    points: ["Showcase your services", "Manage your availability", "Receive direct enquiries"],
    action: "Grow your business",
    to: "/instructors",
    image: instructorImage,
    alt: "A driving instructor standing beside a white car with a driving school roof sign and an L plate on the bonnet",
  },
  {
    number: "03",
    chip: "For accompanying drivers",
    title: "Help someone get road-ready.",
    body: "Support a learner between professional lessons and turn everyday journeys into valuable practice.",
    points: ["Connect with learners nearby", "Arrange practice together", "Build confidence safely"],
    action: "Support a learner",
    to: "/accompanying-drivers",
    image: accompanyingImage,
    alt: "An accompanying driver supporting a learner in a red car with an L plate on the rear window",
  },
] as const;

function Index() {
  return (
    <>
      <section className="hero-banner relative overflow-clip">
        <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-6 py-10 md:grid-cols-[1.02fr_0.98fr] md:py-16 lg:gap-16">
          <div className="hero-copy">
            <div className="mb-10">
              <p className="tagline mb-3 flex flex-wrap items-center gap-2 text-[10px]">
                Get the DriverConnect app
                <span className="free-tag">Free</span>
              </p>
              <StoreBadges large mobileStack />
            </div>
            <ScrollSlogan />
            <h1 className="max-w-xl text-5xl leading-[1.03] md:text-6xl xl:text-7xl">Learn. Practise. Drive with confidence.</h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed">
              Find driving instructors and accompanying drivers near you. Arrange lessons, get supervised practice, and keep progress in one place.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/learners" className="btn-primary">
                I'm learning to drive <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
              <Link to="/instructors" className="btn-ghost">I teach or accompany</Link>
            </div>
            <p className="mt-5 text-sm">Free to join. You must be 18 or older.</p>
          </div>

          <div className="relative pb-5 md:pl-3">
            <div className="absolute -right-5 -top-5 h-28 w-28 rounded-full bg-accent" />
            <div className="hero-photo-motion relative overflow-hidden rounded-[32px] border bg-card p-2 shadow-2xl">
              <div className="relative overflow-hidden rounded-[26px]">
                <img
                  src={heroImage}
                  alt="A learner behind the wheel and an accompanying driver in the passenger seat of a white car with an L plate on the windscreen"
                  width={1448}
                  height={1086}
                  fetchPriority="high"
                  className="h-[420px] w-full object-cover object-center md:h-[540px]"
                />
                <div className="absolute inset-x-4 bottom-4 flex items-center gap-3 rounded-2xl border bg-card/95 p-4 shadow-lg backdrop-blur sm:inset-x-6 sm:bottom-6">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-accent text-primary">
                    <MapPin className="h-5 w-5" aria-hidden />
                  </span>
                  <div>
                    <p className="font-extrabold text-foreground">Your local driving community</p>
                    <p className="mt-1 text-sm">Professional lessons. Supported practice.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Section warm>
        <h2 className="mb-8 text-3xl md:text-4xl">Driving in Ireland</h2>
        <div className="grid gap-5 md:grid-cols-3">
          <Stat figure="389,000+" source="Irish market figure, 2025. Not DriverConnect users.">current learner permits in Ireland in 2025.</Stat>
          <Stat figure="2,700+" source="RSA figure. Not DriverConnect users.">RSA-approved driving instructors in Ireland.</Stat>
          <Stat figure="27 of 34" source={fatalStatNote}>learner drivers involved in fatal collisions were <span className="underline decoration-primary decoration-2 underline-offset-4">unaccompanied</span>.</Stat>
        </div>
      </Section>

      <Section>
        <div className="mb-10 flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div>
            <p className="tagline mb-4 text-xs">Choose your journey</p>
            <h2 className="max-w-2xl text-4xl leading-tight md:text-5xl">Built for every seat in the car.</h2>
          </div>
          <p className="max-w-md leading-relaxed">One connected community for learning, teaching and supporting safer drivers.</p>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {roles.map((role) => (
            <Link key={role.to} to={role.to} className="role-card motion-reveal group flex h-full flex-col">
              <div className="relative h-72 overflow-clip">
                <div className="scroll-image h-full w-full">
                  <img
                    src={role.image}
                    alt={role.alt}
                    width={role.to === "/instructors" ? 1536 : 912}
                    height={role.to === "/instructors" ? 1024 : 1056}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <span className="absolute left-5 top-5 rounded-full bg-card px-3 py-1.5 text-xs font-extrabold tracking-widest text-primary shadow-sm">
                  {role.number}
                </span>
              </div>
              <div className="flex flex-1 flex-col p-6 sm:p-7">
                <Chip className="self-start">{role.chip}</Chip>
                <h3 className="mt-5 text-2xl leading-tight">{role.title}</h3>
                <p className="mt-3 leading-relaxed">{role.body}</p>
                <ul className="mt-6 space-y-3">
                  {role.points.map((point) => (
                    <li key={point} className="flex items-center gap-3 text-sm font-semibold text-foreground">
                      <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-surface text-primary">
                        <Check className="h-3.5 w-3.5" strokeWidth={3} aria-hidden />
                      </span>
                      {point}
                    </li>
                  ))}
                </ul>
                <span className="mt-auto flex items-center justify-between border-t pt-6 font-extrabold text-primary">
                  {role.action}
                  <span className="grid h-10 w-10 place-items-center rounded-full bg-accent transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                    <ArrowUpRight className="h-5 w-5 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1" aria-hidden />
                  </span>
                </span>
              </div>
            </Link>
          ))}
        </div>
      </Section>

      <Section warm>
        <h2 className="mb-8 text-3xl md:text-4xl">How it works</h2>
        <Steps
          items={[
            { title: "Choose your role", body: "Learner, instructor or accompanying driver." },
            { title: "Create your profile", body: "Add your area, availability and what you are looking for." },
            { title: "Discover people near you", body: "Browse local profiles that suit your needs." },
            { title: "Message and arrange directly", body: "Agree time, place and terms between yourselves." },
          ]}
        />
      </Section>

      <Section>
        <h2 className="mb-8 text-3xl md:text-4xl">You check the person. We connect you.</h2>
        <div className="grid gap-5 md:grid-cols-3">
          <Card title="Verify it yourself" tint>Check qualifications and insurance before any lesson or practice.</Card>
          <Card title="Meet when comfortable" tint>Only meet when you are comfortable. Prefer a public place.</Card>
          <Card title="Agreed between you" tint>DriverConnect does not take payment or supervise the journey.</Card>
        </div>
        <div className="mt-6"><Callout>Read our <Link to="/safety" className="font-bold text-primary">safety advice</Link> before you meet anyone.</Callout></div>
      </Section>

      <Section warm className="text-center">
        <p className="tagline mb-4 text-xs">Your next drive starts here</p>
        <h2 className="text-3xl md:text-4xl">Ready to start?</h2>
        <p className="mx-auto mt-4 max-w-xl">Choose your role and discover the people who can help you move forward.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link to="/learners" className="btn-primary">Create a learner account</Link>
          <Link to="/instructors" className="btn-ghost">Join as an instructor</Link>
          <Link to="/accompanying-drivers" className="btn-ghost">Become a practice sponsor</Link>
        </div>
      </Section>
    </>
  );
}
