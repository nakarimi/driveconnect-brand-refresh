import { Link } from "@tanstack/react-router";
import { useState, type ReactNode } from "react";

/*
 * Store links. The brief says not to invent App Store or Google Play URLs, so
 * both point at the #get-the-app section until the real listing links arrive.
 */
export const APP_STORE_URL = "#get-the-app";
export const GOOGLE_PLAY_URL = "#get-the-app";

function AppleGlyph({ large = false }: { large?: boolean }) {
  return (
    <svg viewBox="0 0 24 24" className={large ? "h-8 w-8 shrink-0" : "h-6 w-6 shrink-0"} aria-hidden>
      <path
        fill="var(--accent-brand)"
        d="M16.365 1.43c0 1.14-.493 2.27-1.177 3.08-.744.9-1.99 1.57-2.987 1.57-.12 0-.23-.02-.3-.03-.01-.06-.04-.22-.04-.39 0-1.15.572-2.27 1.206-2.98.804-.94 2.142-1.64 3.248-1.68.03.13.05.28.05.43zm4.565 15.71c-.03.07-.463 1.58-1.518 3.12-.945 1.34-1.94 2.71-3.43 2.71-1.517 0-1.9-.88-3.63-.88-1.737 0-2.197.91-3.62.91-1.408 0-2.483-1.4-3.47-2.76C3.143 18.5 2 14.96 2 11.64c0-4.65 3.04-7.12 6.02-7.12 1.59 0 2.91 1.05 3.91 1.05.945 0 2.53-1.12 4.275-1.12.64 0 2.18.06 3.32 1.01-1.32.08-3.24 1.01-3.24 3.53 0 2.86 2.56 3.82 2.56 3.83-.03.09-.41 1.38-1.37 2.75z"
      />
    </svg>
  );
}

function PlayGlyph({ large = false }: { large?: boolean }) {
  return (
    <svg viewBox="0 0 24 24" className={large ? "h-8 w-8 shrink-0" : "h-6 w-6 shrink-0"} aria-hidden>
      <path fill="#00c0ff" d="M3.6 1.6 12.6 12 3.6 22.4Z" />
      <path fill="#ff4b3e" d="M3.6 1.6 16.6 8.9 12.6 12Z" />
      <path fill="#00d97c" d="M3.6 22.4 16.6 15.1 12.6 12Z" />
      <path fill="#ffc845" d="M12.6 12 16.6 8.9 21.6 12 16.6 15.1Z" />
    </svg>
  );
}

const stores = {
  apple: { href: APP_STORE_URL, eyebrow: "Download on the", label: "App Store" },
  google: { href: GOOGLE_PLAY_URL, eyebrow: "Get it on", label: "Google Play" },
} as const;

export function StoreBadge({
  store,
  className = "",
  large = false,
}: {
  store: keyof typeof stores;
  className?: string;
  large?: boolean;
}) {
  const s = stores[store];
  const external = s.href.startsWith("http");
  return (
    <a
      href={s.href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={`store-badge ${large ? "store-badge-lg" : ""} ${className}`}
      aria-label={`${s.eyebrow} ${s.label}`}
    >
      {store === "apple" ? <AppleGlyph large={large} /> : <PlayGlyph large={large} />}
      <span className="leading-none">
        <span
          className={`block font-bold uppercase tracking-[0.14em] text-muted-foreground ${
            large ? "text-[11px]" : "text-[9px]"
          }`}
        >
          {s.eyebrow}
        </span>
        <span
          className={`mt-1 block font-extrabold tracking-tight text-foreground ${large ? "text-lg" : "text-[15px]"}`}
        >
          {s.label}
        </span>
      </span>
    </a>
  );
}

export function StoreBadges({ className = "", large = false }: { className?: string; large?: boolean }) {
  return (
    <div className={`flex flex-wrap gap-3 ${className}`}>
      <StoreBadge store="apple" large={large} />
      <StoreBadge store="google" large={large} />
    </div>
  );
}

export function Logo() {
  return (
    <Link to="/" className="flex items-center gap-3" aria-label="DriveConnect home">
      <span className="logo-orb relative grid h-11 w-11 place-items-center rounded-full">
        <svg viewBox="0 0 24 24" className="h-6 w-6 fill-primary-foreground" aria-hidden>
          <path d="M5 11l1.5-4.5A2 2 0 0 1 8.4 5h7.2a2 2 0 0 1 1.9 1.5L19 11a2 2 0 0 1 1 1.7V17a1 1 0 0 1-1 1h-1a1 1 0 0 1-1-1v-1H7v1a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1v-4.3A2 2 0 0 1 5 11zm2.2-.5h9.6l-1.1-3.4a.6.6 0 0 0-.6-.4H8.9a.6.6 0 0 0-.6.4zM7.5 14.5a1.2 1.2 0 1 0 0-2.4 1.2 1.2 0 0 0 0 2.4zm9 0a1.2 1.2 0 1 0 0-2.4 1.2 1.2 0 0 0 0 2.4z" />
        </svg>
        <span className="absolute right-0 top-0 h-3 w-3 rounded-full border-2 border-card bg-[var(--dot)]" />
      </span>
      <span className="leading-none">
        <span className="wordmark block text-xl">DriveConnect</span>
        <span className="tagline mt-1 block text-[9px]">Precision learning</span>
      </span>
    </Link>
  );
}

const nav = [
  { to: "/learners", label: "Learners" },
  { to: "/instructors", label: "Instructors" },
  { to: "/accompanying-drivers", label: "Accompanying drivers" },
  { to: "/how-it-works", label: "How it works" },
  { to: "/safety", label: "Safety" },
] as const;

export function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 border-b bg-background/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-6 py-3">
        <Logo />
        <nav className="hidden items-center gap-6 text-sm font-semibold xl:flex">
          {nav.map((n) => (
            <Link key={n.to} to={n.to} className="text-foreground hover:text-primary" activeProps={{ className: "text-primary" }}>
              {n.label}
            </Link>
          ))}
        </nav>
        <div className="hidden items-center gap-3 sm:flex">
          <a href="#get-the-app" className="hidden text-sm font-semibold text-primary lg:block">Log in</a>
        </div>
        <button className="btn-ghost px-4 py-2 text-sm xl:hidden" onClick={() => setOpen(!open)} aria-expanded={open}>
          Menu
        </button>
      </div>
      {open && (
        <nav className="flex flex-col gap-1 border-t bg-background px-6 py-4 xl:hidden">
          {nav.map((n) => (
            <Link key={n.to} to={n.to} onClick={() => setOpen(false)} className="py-2 font-semibold text-foreground">
              {n.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}

export function Footer() {
  const links = [
    ...nav,
    { to: "/faq", label: "FAQ" },
    { to: "/contact", label: "Contact" },
    { to: "/terms", label: "Terms" },
    { to: "/privacy", label: "Privacy" },
    { to: "/gdpr", label: "GDPR" },
    { to: "/disclaimer", label: "Disclaimer" },
  ] as const;
  return (
    <footer id="get-the-app" className="border-t bg-warm">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 py-14 md:grid-cols-[1.2fr_2fr]">
        <div className="space-y-4">
          <Logo />
          <a href="mailto:support@driverconnectapp.com" className="block font-semibold text-primary">
            support@driverconnectapp.com
          </a>
          <div className="flex flex-wrap gap-3">
            <StoreBadge store="apple" />
            <StoreBadge store="google" />
          </div>
        </div>
        <ul className="grid grid-cols-2 gap-3 text-sm font-semibold sm:grid-cols-3">
          {links.map((l) => (
            <li key={l.to}>
              <Link to={l.to} className="text-foreground hover:text-primary">{l.label}</Link>
            </li>
          ))}
        </ul>
      </div>
      <div className="border-t border-divider">
        <div className="mx-auto max-w-6xl space-y-2 px-6 py-6 text-sm">
          <p>DriveConnect is an intermediary. It does not provide lessons, verify qualifications, or process payments.</p>
          <p>You must be 18 or older to use DriveConnect. © {new Date().getFullYear()} DriverConnect.</p>
        </div>
      </div>
    </footer>
  );
}

export function PageHero({ eyebrow, title, body, children }: { eyebrow?: string; title: string; body?: ReactNode; children?: ReactNode }) {
  return (
    <section className="mx-auto max-w-6xl px-6 pb-12 pt-16 md:pt-24">
      {eyebrow && <p className="tagline mb-4 text-xs">{eyebrow}</p>}
      <h1 className="max-w-3xl text-4xl md:text-6xl">{title}</h1>
      {body && <p className="mt-6 max-w-2xl text-lg leading-relaxed">{body}</p>}
      {children && <div className="mt-8 flex flex-wrap gap-3">{children}</div>}
    </section>
  );
}

export function Section({ children, warm, className = "" }: { children: ReactNode; warm?: boolean; className?: string }) {
  return (
    <section className={warm ? "bg-warm" : ""}>
      <div className={`mx-auto max-w-6xl px-6 py-16 ${className}`}>{children}</div>
    </section>
  );
}

export function Card({ title, children, tint }: { title: string; children: ReactNode; tint?: boolean }) {
  return (
    <div className={`rounded-[20px] border p-7 ${tint ? "bg-surface" : "bg-card"}`}>
      <h3 className="text-lg">{title}</h3>
      <div className="mt-3 leading-relaxed">{children}</div>
    </div>
  );
}

export function Chip({ children }: { children: ReactNode }) {
  return <span className="inline-block rounded-full bg-accent px-3 py-1 text-xs font-bold text-accent-foreground">{children}</span>;
}

export function Stat({ figure, children, source }: { figure: string; children: ReactNode; source: string }) {
  return (
    <div className="rounded-[20px] border bg-card p-7">
      <p className="text-4xl font-extrabold tracking-tight text-primary">{figure}</p>
      <div className="mt-3 text-foreground">{children}</div>
      <p className="mt-3 text-xs">{source}</p>
    </div>
  );
}

export function Callout({ children }: { children: ReactNode }) {
  return <div className="rounded-r-[18px] border-l-4 border-primary bg-surface p-5 text-sm leading-relaxed text-foreground">{children}</div>;
}

export function Steps({ items }: { items: { title: string; body: string }[] }) {
  return (
    <ol className="grid gap-5 md:grid-cols-4">
      {items.map((s, i) => (
        <li key={s.title} className="rounded-[20px] border bg-card p-6">
          <span className="grid h-10 w-10 place-items-center rounded-full bg-accent font-extrabold text-primary">{i + 1}</span>
          <h3 className="mt-4 text-base">{s.title}</h3>
          <p className="mt-2 text-sm leading-relaxed">{s.body}</p>
        </li>
      ))}
    </ol>
  );
}

export const fatalStatNote =
  "RSA analysis of fatal collisions, 2020–2024. Collision involvement does not mean the learner driver was at fault.";

export function meta(title: string, description: string) {
  return {
    meta: [
      { title: `${title} | DriveConnect` },
      { name: "description", content: description },
      { property: "og:title", content: `${title} | DriveConnect` },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  };
}
