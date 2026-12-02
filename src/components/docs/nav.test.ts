import { existsSync, readdirSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { allPages, docGroups, searchIndex, sectionsOf } from "./nav";

describe("docs navigation", () => {
  it("every listed page has a route file and examples", () => {
    for (const page of allPages) {
      expect(existsSync(`src/routes/docs/${page.slug}.tsx`), page.slug).toBe(
        true,
      );
      expect(sectionsOf(page.slug).length, page.slug).toBeGreaterThan(0);
    }
  });

  it("every route file is listed in the navigation", () => {
    const files = readdirSync("src/routes/docs")
      .filter((f) => f.endsWith(".tsx") && f !== "index.tsx")
      .map((f) => f.replace(".tsx", ""));
    const slugs = new Set(allPages.map((p) => p.slug));
    expect(files.filter((f) => !slugs.has(f))).toEqual([]);
  });

  it("slugs and titles are unique", () => {
    const slugs = allPages.map((p) => p.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    const titles = allPages.map((p) => p.title);
    expect(new Set(titles).size).toBe(titles.length);
  });

  it("section ids are unique within a page", () => {
    for (const page of allPages) {
      const ids = sectionsOf(page.slug).map((s) => s.id);
      expect(new Set(ids).size, page.slug).toBe(ids.length);
    }
  });

  it("the search index has a page entry and a section entry per example", () => {
    const index = searchIndex();
    const sections = allPages.reduce(
      (n, p) => n + sectionsOf(p.slug).length,
      0,
    );
    expect(index).toHaveLength(allPages.length + sections);
    expect(new Set(index.map((e) => e.value)).size).toBe(index.length);
  });

  it("groups are not empty", () => {
    for (const g of docGroups) {
      expect(g.pages.length).toBeGreaterThan(0);
    }
  });
});
