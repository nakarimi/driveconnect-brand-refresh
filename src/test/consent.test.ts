import { beforeEach, describe, expect, it, vi } from "vitest";

describe("analytics consent", () => {
  beforeEach(() => {
    vi.resetModules();
    localStorage.clear();
    Object.defineProperty(window, "consentAskEverywhere", { configurable: true, value: true });
    Object.defineProperty(navigator, "globalPrivacyControl", { configurable: true, value: false });
  });

  it("asks a new visitor and holds optional analytics until a choice", async () => {
    const consent = await import("@/lib/consent");
    expect(await consent.needsAnswer(["analytics"])).toBe(true);
    expect(await consent.canTrack("analytics")).toBe(false);
  });

  it("accepting enables analytics and persists the answer", async () => {
    const consent = await import("@/lib/consent");
    consent.saveChoices({ analytics: "granted" });
    expect(await consent.canTrack("analytics")).toBe(true);
    expect(await consent.needsAnswer(["analytics"])).toBe(false);
    expect(consent.readChoice("analytics")).toBe("granted");
  });

  it("rejecting keeps analytics off after reopening", async () => {
    const consent = await import("@/lib/consent");
    consent.saveChoices({ analytics: "denied" });
    expect(await consent.canTrack("analytics")).toBe(false);
    expect(await consent.needsAnswer(["analytics"])).toBe(false);
    vi.resetModules();
    const reopened = await import("@/lib/consent");
    expect(reopened.readChoice("analytics")).toBe("denied");
  });

  it("browser privacy signal overrides acceptance", async () => {
    const consent = await import("@/lib/consent");
    consent.saveChoices({ analytics: "granted" });
    Object.defineProperty(navigator, "globalPrivacyControl", { configurable: true, value: true });
    expect(await consent.canTrack("analytics")).toBe(false);
    expect(await consent.needsAnswer(["analytics"])).toBe(false);
  });
});