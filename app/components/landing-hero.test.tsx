import { describe, expect, it } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import { MemoryRouter } from "react-router";
import { HeroBackdrop, LandingHero } from "./landing-hero";

function renderHero() {
  return renderToStaticMarkup(
    <MemoryRouter>
      <LandingHero />
    </MemoryRouter>
  );
}

describe("LandingHero", () => {
  it("sets the heading in the display font", () => {
    expect(renderHero()).toMatch(/<h1 class="[^"]*\bfont-display\b/);
  });

  it("links the call to action to the course catalogue", () => {
    expect(renderHero()).toContain('href="/courses"');
  });

  it("fills the first screen below the nav from the md breakpoint", () => {
    expect(renderHero()).toContain("md:min-h-[calc(100svh-4rem)]");
  });
});

describe("HeroBackdrop", () => {
  const svg = renderToStaticMarkup(<HeroBackdrop />);

  it("is hidden from assistive technology", () => {
    expect(svg).toMatch(/^<svg[^>]*aria-hidden="true"/);
  });

  it("takes every colour from theme tokens so it follows dark mode", () => {
    const fills = [...svg.matchAll(/fill:\s*([^;"]+)/g)].map((m) => m[1]);
    expect(fills.length).toBeGreaterThan(0);
    for (const fill of fills) expect(fill).toMatch(/^var\(--/);
    expect(svg).not.toMatch(/#[0-9a-f]{3,8}\b|rgb\(/i);
  });

  it("is static", () => {
    expect(svg).not.toMatch(/<animate|animate-/);
  });
});
