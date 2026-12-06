import { describe, expect, it } from "vitest";
import { createRateLimiter } from "@/features/lead/rate-limit";
import { createLeadReference } from "@/features/lead/reference";

describe("createRateLimiter", () => {
  it("allows hits up to the limit within the window", () => {
    const limiter = createRateLimiter({ limit: 2, windowMs: 1_000 });
    expect(limiter.take("a", 0)).toBe(true);
    expect(limiter.take("a", 10)).toBe(true);
    expect(limiter.take("a", 20)).toBe(false);
  });

  it("tracks keys separately and frees up after the window", () => {
    const limiter = createRateLimiter({ limit: 1, windowMs: 1_000 });
    expect(limiter.take("a", 0)).toBe(true);
    expect(limiter.take("b", 0)).toBe(true);
    expect(limiter.take("a", 500)).toBe(false);
    expect(limiter.take("a", 1_001)).toBe(true);
  });
});

describe("createLeadReference", () => {
  it("encodes the date and a readable suffix", () => {
    const reference = createLeadReference(new Date("2026-12-06T10:00:00Z"));
    expect(reference).toMatch(/^HB-261206-[2-9A-HJKMNP-Z]{4}$/);
  });
});
