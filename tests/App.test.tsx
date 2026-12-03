import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, it, expect } from "vitest";
import App from "../src/App";
import { PROCESS_RULES, PROCESS_STEPS, PROJECTS } from "../src/data/portfolio";
import { CYBERSECURITY, HOME, HUB_CARDS, IT, LOGISTICS, TABS } from "../src/data/domains";

/** Both the top and bottom TabBar render a button with this name; grab the first. */
function getTabButton(name: string) {
  return screen.getAllByRole("button", { name })[0];
}

describe("App", () => {
  it("defaults to the Home tab for a first-time visitor", () => {
    render(<App />);
    expect(
      screen.getByRole("heading", { level: 1, name: new RegExp(HOME.heroTitle.slice(0, 30)) }),
    ).toBeInTheDocument();
    expect(screen.getByText(HOME.heroStatus)).toBeInTheDocument();
    expect(getTabButton("Home")).toHaveAttribute("aria-current", "page");
  });

  it("cross-references every domain project link against a real PROJECTS entry", () => {
    // domains.ts looks up projects by id and degrades to no links rather than
    // crashing if an id ever drifts from portfolio.ts — this test is what turns
    // that silent degradation into a loud CI failure.
    const borrowed = [
      ...CYBERSECURITY.entries,
      ...LOGISTICS.entries,
    ].filter((e) => e.kind === "project");
    expect(borrowed.length).toBeGreaterThan(0);
    for (const entry of borrowed) {
      expect(entry.links, `${entry.id} lost its PROJECTS lookup`).toBeDefined();
      expect(entry.links?.length, `${entry.id} resolved to zero links`).toBeGreaterThan(0);
    }
  });

  it("orders the tab bar with Building Maintenance last", () => {
    expect(TABS.map((t) => t.id)).toEqual([
      "home",
      "logistics",
      "software",
      "it",
      "cybersecurity",
      "maintenance",
    ]);
    // The Home hub cards are the same journey by another route, so they must
    // not disagree with the tab bar about the order.
    expect(HUB_CARDS.map((c) => c.tabId)).toEqual(
      TABS.map((t) => t.id).filter((id) => id !== "home"),
    );
  });

  it("switches to the Software Engineering tab and renders every project as a case-study row", async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(getTabButton("Software Engineering"));

    expect(
      screen.getByRole("heading", {
        level: 1,
        name: /built by directing AI agents, under rules I write/i,
      }),
    ).toBeInTheDocument();
    for (const project of PROJECTS) {
      expect(
        screen.getByRole("heading", { level: 3, name: project.title }),
      ).toBeInTheDocument();
    }
    // The software tab replaces the three shared commitments with the process
    // every project is built under: each step, and each rule with a link to
    // the file where it is written.
    for (const step of PROCESS_STEPS) {
      expect(screen.getByRole("heading", { level: 3, name: step.title })).toBeInTheDocument();
    }
    for (const rule of PROCESS_RULES) {
      expect(screen.getByText(rule.rule)).toBeInTheDocument();
    }
    const sources = screen.getAllByRole("link", { name: /AGENTS\.md|prompts\/|ADR 0007/ });
    expect(sources).toHaveLength(PROCESS_RULES.length);
    for (const link of sources) {
      expect(link).toHaveAttribute("href", expect.stringMatching(/^https:\/\/github\.com\/JoelA510\//));
    }
    expect(screen.getByText(/no external security review has been conducted/i)).toBeInTheDocument();
    expect(screen.queryByText("Architecture first")).toBeNull();
    expect(
      screen.getByRole("link", { name: "hire.joel.abraham@gmail.com" }),
    ).toBeInTheDocument();
  });

  it("switches to a domain tab and renders its certifications and entries", async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(getTabButton("Cybersecurity"));

    expect(
      screen.getByRole("heading", { level: 1, name: new RegExp(CYBERSECURITY.heroTitle.slice(0, 20)) }),
    ).toBeInTheDocument();
    for (const entry of CYBERSECURITY.entries) {
      const article = document.getElementById(entry.id);
      expect(article).toHaveRole("article");
      expect(within(article!).getByRole("heading", { level: 3, name: entry.role })).toBeInTheDocument();
    }
    await user.click(getTabButton("Logistics"));
    expect(screen.getByText(/Lithium Cells & Batteries/)).toBeInTheDocument();
  });

  it("navigates from a Home hub card into its domain tab", async () => {
    const user = userEvent.setup();
    render(<App />);

    const work = screen.getByRole("region", { name: HOME.workHeading });
    await user.click(within(work).getByRole("button", { name: /View IT work/i }));

    expect(
      screen.getByRole("heading", { level: 1, name: new RegExp(IT.heroTitle.slice(0, 20)) }),
    ).toBeInTheDocument();
  });

  it("remembers the last-viewed tab across remounts", async () => {
    const user = userEvent.setup();
    const { unmount } = render(<App />);
    await user.click(getTabButton("Logistics"));
    unmount();

    render(<App />);
    expect(getTabButton("Logistics")).toHaveAttribute("aria-current", "page");
  });

  it("toggles the theme attribute on the document root", async () => {
    const user = userEvent.setup();
    render(<App />);
    const initial = document.documentElement.getAttribute("data-theme");
    await user.click(screen.getByRole("button", { name: /toggle theme/i }));
    const flipped = document.documentElement.getAttribute("data-theme");
    expect(flipped).not.toBe(initial);
    expect(["dark", "light"]).toContain(flipped);
  });
});
