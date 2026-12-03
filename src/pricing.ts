// List prices in USD per million tokens, as of 2026-12. Prices change; edit here only.

export type Price = { input: number; output: number };

export const PRICES: Record<string, Price> = {
  "claude-opus-5-5": { input: 4.0, output: 20.0 },
  "claude-sonnet-5-5": { input: 2.0, output: 10.0 },
  "claude-haiku-5-5": { input: 0.1, output: 0.5 },
  "gpt-4o": { input: 2.5, output: 10.0 },
  "gpt-4o-mini": { input: 0.15, output: 0.6 },
  "text-embedding-3-small": { input: 0.02, output: 0 },
  "text-embedding-3-large": { input: 0.13, output: 0 },
};

export function priceFor(model: string): Price {
  const p = PRICES[model];
  if (!p) throw new Error(`no price on file for model "${model}"; add it to src/pricing.ts`);
  return p;
}

export function costUsd(model: string, inputTokens: number, outputTokens: number): number {
  const p = priceFor(model);
  return (inputTokens * p.input + outputTokens * p.output) / 1_000_000;
}
