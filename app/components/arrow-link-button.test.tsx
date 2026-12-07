import { describe, expect, it } from "vitest";
import type { ReactElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { MemoryRouter } from "react-router";
import { ArrowLinkButton } from "./arrow-link-button";

function render(element: ReactElement) {
  return renderToStaticMarkup(<MemoryRouter>{element}</MemoryRouter>);
}

function classesOf(html: string, tag: string): string[] {
  const match = html.match(new RegExp(`<${tag}\\b[^>]*\\bclass="([^"]*)"`));
  return match ? match[1].split(/\s+/) : [];
}

describe("ArrowLinkButton", () => {
  it("links to the target with its label", () => {
    const html = render(
      <ArrowLinkButton to="/courses">Browse Courses</ArrowLinkButton>
    );
    expect(html).toMatch(/<a\b[^>]*href="\/courses"/);
    expect(html).toContain("Browse Courses");
  });

  it("marks the link as the hover group the arrow listens to", () => {
    const html = render(
      <ArrowLinkButton to="/courses">View all</ArrowLinkButton>
    );
    expect(classesOf(html, "a")).toContain("group");
  });

  it("nudges the arrow on hover and keyboard focus", () => {
    const html = render(
      <ArrowLinkButton to="/courses">View all</ArrowLinkButton>
    );
    const arrow = classesOf(html, "svg");
    expect(arrow).toContain("transition-transform");
    expect(arrow).toContain("motion-safe:group-hover:translate-x-1");
    expect(arrow).toContain("motion-safe:group-focus-visible:translate-x-1");
  });

  it("keeps the arrow still for people who prefer reduced motion", () => {
    const html = render(
      <ArrowLinkButton to="/courses">View all</ArrowLinkButton>
    );
    const arrow = classesOf(html, "svg");
    const moves = arrow.filter((c) => c.includes("translate"));
    expect(moves.length).toBeGreaterThan(0);
    for (const move of moves) expect(move).toMatch(/^motion-safe:/);
  });

  it("passes the button variant through", () => {
    const outline = classesOf(
      render(
        <ArrowLinkButton to="/courses" variant="outline">
          View all
        </ArrowLinkButton>
      ),
      "a"
    );
    const primary = classesOf(
      render(<ArrowLinkButton to="/courses">View all</ArrowLinkButton>),
      "a"
    );
    expect(outline).not.toEqual(primary);
  });
});
