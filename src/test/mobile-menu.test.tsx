import { fireEvent, render, waitFor } from "@testing-library/react";
import {
  createMemoryHistory,
  createRootRoute,
  createRoute,
  createRouter,
  Outlet,
  RouterProvider,
} from "@tanstack/react-router";
import { describe, expect, it } from "vitest";

import { Header } from "@/components/site";

/*
 * A stand-in route tree that carries only the addresses the top bar links to, so
 * the menu can be exercised without running any real page loader.
 */
const root = createRootRoute({
  component: () => (
    <>
      <Header />
      <Outlet />
    </>
  ),
});

const home = createRoute({ getParentRoute: () => root, path: "/" });
const learners = createRoute({ getParentRoute: () => root, path: "/learners" });
const instructors = createRoute({ getParentRoute: () => root, path: "/instructors" });
const accompanying = createRoute({ getParentRoute: () => root, path: "/accompanying-drivers" });
const howItWorks = createRoute({ getParentRoute: () => root, path: "/how-it-works" });
const safety = createRoute({ getParentRoute: () => root, path: "/safety" });

const routeTree = root.addChildren([home, learners, instructors, accompanying, howItWorks, safety]);

async function renderHeader() {
  const router = createRouter({
    routeTree,
    history: createMemoryHistory({ initialEntries: ["/"] }),
  });
  await router.load();
  render(<RouterProvider router={router} />);
  return router;
}

function openMenu() {
  const button = document.querySelector<HTMLButtonElement>("button.menu-toggle");
  if (!button) throw new Error("The top bar has no menu button");
  fireEvent.click(button);
  return button;
}

function panelLinks() {
  const panel = document.getElementById("main-menu-panel");
  return Array.from(panel?.querySelectorAll("a") ?? []);
}

describe("Mobile main menu", () => {
  it("starts closed with a button that says what it opens", async () => {
    await renderHeader();

    const button = document.querySelector<HTMLButtonElement>("button.menu-toggle");
    expect(button).not.toBeNull();
    expect(button?.getAttribute("aria-label")).toBe("Open menu");
    expect(button?.getAttribute("aria-expanded")).toBe("false");
    expect(button?.getAttribute("aria-controls")).toBe("main-menu-panel");
    expect(document.getElementById("main-menu-panel")).toBeNull();
  });

  it("opens all five main menu items under the bar", async () => {
    await renderHeader();
    openMenu();

    expect(document.getElementById("main-menu-panel")).not.toBeNull();
    expect(document.querySelector("button.menu-toggle")?.getAttribute("aria-expanded")).toBe("true");
    expect(document.querySelector("button.menu-toggle")?.getAttribute("aria-label")).toBe("Close menu");
    expect(panelLinks().map((a) => a.textContent?.trim())).toEqual([
      "Learners",
      "Instructors",
      "Accompanying drivers",
      "How it works",
      "Safety",
    ]);
  });

  it("closes on Escape and hands focus back to the button", async () => {
    await renderHeader();
    const button = openMenu();
    expect(document.getElementById("main-menu-panel")).not.toBeNull();

    fireEvent.keyDown(document, { key: "Escape" });

    expect(document.getElementById("main-menu-panel")).toBeNull();
    expect(document.activeElement).toBe(button);
  });

  it("folds away once an item has been tapped", async () => {
    const router = await renderHeader();
    openMenu();

    const safetyLink = panelLinks().find((a) => a.textContent?.trim() === "Safety");
    if (!safetyLink) throw new Error("Safety is missing from the opened menu");
    fireEvent.click(safetyLink);

    await waitFor(() => expect(router.state.location.pathname).toBe("/safety"));
    await waitFor(() => expect(document.getElementById("main-menu-panel")).toBeNull());
  });
});
