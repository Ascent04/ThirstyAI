import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const read = (rel: string): string => readFileSync(new URL(rel, import.meta.url).pathname, "utf-8");
const LAYOUT = read("../docs/_layouts/default.html");
const CALC_EN = read("../docs/calculator/index.html");
const CALC_DE = read("../docs/calculator/index-de.html");

function iconLines(html: string): string[] {
  return html.split("\n").filter((line) => line.includes('rel="icon"'));
}

describe("Favicon", () => {
  it("jede Seitenvorlage deklariert genau ein Icon, und zwar im Kopfbereich", () => {
    for (const html of [LAYOUT, CALC_EN, CALC_DE]) {
      expect(iconLines(html)).toHaveLength(1);
      expect(html.indexOf('rel="icon"')).toBeLessThan(html.indexOf("</head>"));
    }
  });

  it("alle drei Vorlagen verwenden dieselbe Icon-Zeile", () => {
    const layoutLine = iconLines(LAYOUT)[0];
    expect(iconLines(CALC_EN)[0]).toBe(layoutLine);
    expect(iconLines(CALC_DE)[0]).toBe(layoutLine);
  });
});
