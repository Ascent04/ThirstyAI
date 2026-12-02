import { describe, expect, it } from "vitest";
import type { FactTable } from "../src/facts.js";
import { loadFacts } from "../src/factsNode.js";
import { calculate } from "../src/calculate.js";

const FACTS = new URL("../data/facts.json", import.meta.url).pathname;
const ASSUMPTIONS = new URL("../data/assumptions.json", import.meta.url).pathname;
const MODELS = new URL("../data/models.json", import.meta.url).pathname;

function table(): FactTable {
  return loadFacts([FACTS, ASSUMPTIONS, MODELS]);
}

function run(model: string) {
  return calculate({ model, tokensIn: 0, tokensOut: 1000, region: "DE" }, table());
}

describe("Alte Hugging-Face-Namen (Meta-Präfix) als Llama-Aliase", () => {
  it("meta-llama/Meta-Llama-3.1-8B-Instruct wird wie Llama 3.1 8B eingeordnet", () => {
    const old = run("meta-llama/Meta-Llama-3.1-8B-Instruct");
    const display = run("Llama 3.1 8B");
    expect(old.factIds).toContain("params-llama-3-1-8b");
    expect(old.factIds).toEqual(display.factIds);
    expect(old.energyTotal).toEqual(display.energyTotal);
  });

  it("meta-llama/Meta-Llama-3.1-70B-Instruct wird wie Llama 3.1 70B eingeordnet", () => {
    const old = run("meta-llama/Meta-Llama-3.1-70B-Instruct");
    const display = run("Llama 3.1 70B");
    expect(old.factIds).toContain("params-llama-3-1-70b");
    expect(old.factIds).toEqual(display.factIds);
    expect(old.energyTotal).toEqual(display.energyTotal);
  });

  it("meta-llama/Meta-Llama-3.1-405B-Instruct wird wie Llama 3.1 405B eingeordnet", () => {
    const old = run("meta-llama/Meta-Llama-3.1-405B-Instruct");
    const display = run("Llama 3.1 405B");
    expect(old.factIds).toContain("params-llama-3-1-405b");
    expect(old.factIds).toEqual(display.factIds);
    expect(old.energyTotal).toEqual(display.energyTotal);
  });
});
