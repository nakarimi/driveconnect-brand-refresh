import { useEffect, useRef, useState } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import { Cookie, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { needsAnswer, onConsentChange, readChoice, saveChoices } from "@/lib/consent";

export function CookieSettingsButton() {
  return <Button variant="link" onClick={() => window.dispatchEvent(new Event("open-cookie-settings"))}>Cookie settings</Button>;
}

export function CookieConsent() {
  const path = useRouterState({ select: (state) => state.location.pathname });
  const policyPage = path === "/privacy";
  const [open, setOpen] = useState(false);
  const [settings, setSettings] = useState(false);
  const [analytics, setAnalytics] = useState(false);
  const [privacySignal, setPrivacySignal] = useState(false);
  const panelRef = useRef<HTMLElement>(null);

  useEffect(() => {
    let active = true;
    const sync = () => {
      setAnalytics(readChoice("analytics") === "granted");
      setPrivacySignal((navigator as Navigator & { globalPrivacyControl?: boolean }).globalPrivacyControl === true);
      void needsAnswer(["analytics"]).then((needed) => { if (active) setOpen(needed); });
    };
    const showSettings = () => {
      setAnalytics(readChoice("analytics") === "granted");
      setPrivacySignal((navigator as Navigator & { globalPrivacyControl?: boolean }).globalPrivacyControl === true);
      setSettings(true);
      setOpen(true);
    };
    sync();
    const unsubscribe = onConsentChange(sync);
    window.addEventListener("open-cookie-settings", showSettings);
    return () => {
      active = false;
      unsubscribe();
      window.removeEventListener("open-cookie-settings", showSettings);
    };
  }, []);

  useEffect(() => {
    const page = document.getElementById("consent-page");
    if (!page || !open) return;
    if (policyPage) {
      const panel = panelRef.current;
      if (!panel) return;
      const previous = page.style.paddingBottom;
      const resize = () => { page.style.paddingBottom = `${panel.getBoundingClientRect().height + 24}px`; };
      const observer = new ResizeObserver(resize);
      observer.observe(panel);
      resize();
      return () => { observer.disconnect(); page.style.paddingBottom = previous; };
    }
    const wasInert = page.inert;
    page.inert = true;
    return () => { page.inert = wasInert; };
  }, [open, policyPage, settings]);

  function choose(granted: boolean) {
    saveChoices({ analytics: granted ? "granted" : "denied" });
    setOpen(false);
    setSettings(false);
  }

  if (!open) return null;
  const content = <>
    <div className="flex items-center gap-3 text-primary"><Cookie className="h-7 w-7" aria-hidden /><span className="font-bold">DriverConnect</span></div>
    {policyPage ? <h2 className="text-2xl">{settings ? "Cookie settings" : "Your privacy choices"}</h2> : <DialogPrimitive.Title className="text-2xl font-extrabold text-foreground">{settings ? "Cookie settings" : "Your privacy choices"}</DialogPrimitive.Title>}
    {policyPage ? <p className="text-sm leading-relaxed">We count visits without identifying you. If you accept, we also measure clicks. This helps us improve the site.</p> : <DialogPrimitive.Description className="text-sm leading-relaxed text-muted-foreground">We count visits without identifying you. If you accept, we also measure clicks. This helps us improve the site.</DialogPrimitive.Description>}
    <p className="text-sm">Read our <Link to="/privacy" className="font-semibold text-primary underline underline-offset-4">privacy policy</Link>.</p>
    {settings && <div className="divide-y border-y">
      <div className="flex items-center justify-between gap-4 py-4"><div><p className="font-bold text-foreground">Necessary</p><p className="mt-1 text-sm">Essential website functions and your saved choices.</p></div><span className="flex shrink-0 items-center gap-1 text-xs font-semibold text-primary"><ShieldCheck className="h-4 w-4" />Always on</span></div>
      <div className="flex items-center justify-between gap-4 py-4"><label htmlFor="analytics-consent" className="text-sm font-bold text-foreground">Analytics, provided by Lovable</label><Switch id="analytics-consent" checked={analytics && !privacySignal} disabled={privacySignal} onCheckedChange={setAnalytics} /></div>
    </div>}
    {privacySignal && <p className="text-sm">Your browser’s privacy signal applies. Optional analytics remains off.</p>}
    <div className="grid grid-cols-2 gap-3">
      <Button size="lg" onClick={() => choose(false)} className="px-3 font-bold hover:bg-primary-hover">Reject all</Button>
      <Button size="lg" onClick={() => choose(true)} disabled={privacySignal} className="px-3 font-bold hover:bg-primary-hover">Accept all</Button>
    </div>
    {settings ? <Button variant="outline" size="lg" onClick={() => choose(analytics && !privacySignal)}>Save preferences</Button> : <Button variant="link" onClick={() => { setSettings(true); setAnalytics(readChoice("analytics") === "granted"); }}>Cookie settings</Button>}
  </>;

  if (policyPage) return <aside ref={panelRef} aria-label="Cookie consent" className="fixed inset-x-0 bottom-0 z-50 max-h-[70dvh] overflow-y-auto border-t bg-card p-5 shadow-consent"><div className="mx-auto grid max-w-xl gap-4">{content}</div></aside>;

  return <DialogPrimitive.Root open={open}>
    <DialogPrimitive.Portal>
      <DialogPrimitive.Overlay className="fixed inset-0 z-50 bg-consent-backdrop backdrop-blur-sm" />
      <DialogPrimitive.Content onEscapeKeyDown={(event) => event.preventDefault()} onPointerDownOutside={(event) => event.preventDefault()} onInteractOutside={(event) => event.preventDefault()} className="fixed left-1/2 top-1/2 z-50 grid max-h-[90dvh] w-[calc(100%-2rem)] max-w-lg -translate-x-1/2 -translate-y-1/2 gap-4 overflow-y-auto rounded-lg border bg-card p-6 shadow-consent">
        {content}
      </DialogPrimitive.Content>
    </DialogPrimitive.Portal>
  </DialogPrimitive.Root>;
}