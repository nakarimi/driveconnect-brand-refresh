import { Link, useLocation } from "@tanstack/react-router";
import { useEffect, useRef, useState, type ReactNode } from "react";
import logoUrl from "@/assets/learner-car-logo.png";
import { CountUpText } from "@/components/count-up";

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
        d="M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.039 1.52-.065 2.09-.987 3.935-.987 1.831 0 2.35.987 3.96.948 1.637-.026 2.676-1.48 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.22-4.857-.026-3.04 2.48-4.494 2.597-4.559-1.429-2.09-3.623-2.324-4.39-2.376-2-.156-3.675 1.09-4.61 1.09zM15.53 3.83c.843-1.012 1.4-2.427 1.245-3.83-1.007.058-2.225.67-2.947 1.57-.78.94-1.463 2.378-1.28 3.793 1.122.086 2.19-.545 2.983-1.533"
      />
    </svg>
  );
}

function PlayGlyph({ large = false }: { large?: boolean }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={`shrink-0 translate-y-[1px] scale-[1.06] ${large ? "h-8 w-8" : "h-6 w-6"}`}
      aria-hidden
    >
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
      {/*
       * The text column is a fixed width so the Apple and Google buttons come out
       * exactly the same size even though the wording differs. Tight line heights
       * keep the two lines' optical centre level with the icon.
       */}
      <span className={`flex flex-col justify-center whitespace-nowrap ${large ? "w-[9rem]" : "w-[7.5rem]"}`}>
        <span
          className={`block font-bold uppercase tracking-[0.14em] text-muted-foreground leading-[1.15] ${
            large ? "text-[11px]" : "text-[9px]"
          }`}
        >
          {s.eyebrow}
        </span>
        <span
          className={`mt-[3px] block font-extrabold tracking-tight text-foreground leading-[1.08] ${
            large ? "text-lg" : "text-[15px]"
          }`}
        >
          {s.label}
        </span>
      </span>
    </a>
  );
}

export function StoreBadges({ className = "", large = false, mobileStack = false }: { className?: string; large?: boolean; mobileStack?: boolean }) {
  return (
    <div className={`${mobileStack ? "grid grid-cols-1 sm:flex sm:flex-wrap" : "flex flex-wrap"} gap-3 ${className}`}>
      <StoreBadge store="apple" large={large} className={mobileStack ? "h-16 w-full justify-center sm:w-auto" : ""} />
      <StoreBadge store="google" large={large} className={mobileStack ? "h-16 w-full justify-center sm:w-auto" : ""} />
    </div>
  );
}

export function Logo() {
  return (
    <Link to="/" className="logo-link flex items-center gap-2 sm:gap-3" aria-label="DriverConnect home">
      <span className="logo-orb grid h-10 w-10 shrink-0 place-items-center overflow-hidden rounded-full sm:h-11 sm:w-11">
        <img
          src={logoUrl}
          alt=""
          width={44}
          height={44}
          className="logo-mark h-8 w-8 object-contain sm:h-9 sm:w-9"
        />
      </span>
      <span className="leading-none">
        <span className="wordmark block text-lg sm:text-xl">DriverConnect</span>
        <span className="tagline mt-1 hidden text-[9px] sm:block">Better connections, better driving</span>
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
  const [menuOpen, setMenuOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const pathname = useLocation({ select: (location) => location.pathname });

  /*
   * The panel is a shortcut, not a destination: once the reader is somewhere
   * else — tapped link, back button, anything — it folds away again.
   */
  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setMenuOpen(false);
      toggleRef.current?.focus();
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  return (
    <header className="sticky top-0 z-40 border-b border-white/60 bg-background/55 shadow-[0_8px_30px_rgba(57,37,42,0.08)] backdrop-blur-xl backdrop-saturate-150">
      <div data-header-bar className="mx-auto flex max-w-6xl items-center gap-4 px-4 py-3 sm:px-6 md:gap-6">
        <Logo />
        {/*
         * Wide screens keep every item in the bar exactly as before. Below the
         * md line the five items would overflow the bar, so they move into the
         * panel under the button.
         */}
        <nav
          aria-label="Main"
          className="ml-auto hidden items-center gap-6 text-sm font-semibold md:flex"
        >
          {nav.map((n) => (
            <Link
              key={n.to}
              to={n.to}
              className="nav-link shrink-0 whitespace-nowrap text-foreground hover:text-primary"
              activeProps={{ className: "text-primary" }}
            >
              {n.label}
            </Link>
          ))}
        </nav>
        <button
          ref={toggleRef}
          type="button"
          onClick={() => setMenuOpen((open) => !open)}
          aria-expanded={menuOpen}
          aria-controls="main-menu-panel"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          className="menu-toggle ml-auto inline-flex h-11 w-11 shrink-0 flex-col items-center justify-center gap-[5px] md:hidden"
        >
          <span className="menu-toggle-bar" />
          <span className="menu-toggle-bar" />
          <span className="menu-toggle-bar" />
        </button>
      </div>
      {menuOpen && (
        <nav id="main-menu-panel" aria-label="Main" className="mobile-menu md:hidden">
          {nav.map((n) => (
            <Link
              key={n.to}
              to={n.to}
              className="mobile-menu-link"
              activeProps={{ className: "is-active" }}
            >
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
              <Link to={l.to} className="footer-link text-foreground hover:text-primary">{l.label}</Link>
            </li>
          ))}
        </ul>
      </div>
      <div className="border-t border-divider">
        <div className="mx-auto max-w-6xl space-y-2 px-6 py-6 text-sm">
          <p>DriverConnect is an intermediary. It does not provide lessons, verify qualifications, or process payments.</p>
          <p>You must be 18 or older to use DriverConnect. © {new Date().getFullYear()} DriverConnect.</p>
        </div>
      </div>
    </footer>
  );
}

export function PageHero({
  eyebrow,
  title,
  body,
  children,
  image,
  imageAlt = "",
}: {
  eyebrow?: string;
  title: string;
  body?: ReactNode;
  children?: ReactNode;
  image?: string;
  imageAlt?: string;
}) {
  return (
    <section className={`mx-auto max-w-6xl px-6 pb-12 pt-16 md:pt-24 ${image ? "grid items-center gap-10 md:grid-cols-2" : ""}`}>
      <div>
        {eyebrow && <p className="tagline mb-4 text-xs">{eyebrow}</p>}
        <h1 className="max-w-3xl text-4xl md:text-6xl">{title}</h1>
        {body && <p className="mt-6 max-w-2xl text-lg leading-relaxed">{body}</p>}
        {children && <div className="mt-8 flex flex-wrap gap-3">{children}</div>}
      </div>
      {image && (
        <div className="page-photo-motion overflow-hidden rounded-[28px] border bg-surface p-2 shadow-xl">
          <img
            src={image}
            alt={imageAlt}
            width={912}
            height={1056}
            loading="lazy"
            className="h-[360px] w-full rounded-[22px] object-cover object-center md:h-[440px]"
          />
        </div>
      )}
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
    <div className={`motion-reveal rounded-[20px] border p-7 ${tint ? "bg-surface" : "bg-card"}`}>
      <h3 className="text-lg">{title}</h3>
      <div className="mt-3 leading-relaxed">{children}</div>
    </div>
  );
}

export function Chip({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <span className={`inline-block rounded-full bg-accent px-3 py-1 text-xs font-bold text-accent-foreground ${className}`}>{children}</span>;
}

export function Stat({ figure, children, source }: { figure: string; children: ReactNode; source: string }) {
  return (
    <div className="motion-reveal rounded-[20px] border bg-card p-7">
      <p className="font-display text-4xl font-bold tracking-tight text-primary tabular-nums">
        <CountUpText value={figure} />
      </p>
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
        <li key={s.title} className="motion-reveal rounded-[20px] border bg-card p-6">
          <span className="font-display grid h-10 w-10 place-items-center rounded-full bg-accent font-bold text-primary">{i + 1}</span>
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
      { title: `${title} | DriverConnect` },
      { name: "description", content: description },
      { property: "og:title", content: `${title} | DriverConnect` },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  };
}
