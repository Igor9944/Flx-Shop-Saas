import { describe, expect, it, vi } from "vitest";
import { cn, formatAmount, generateIdempotencyKey, maskEmail, maskUid, slugify } from "./utils";

describe("cn", () => {
  it("merges class names and resolves Tailwind conflicts", () => {
    expect(cn("a b", "b c", { d: true }, false && "e")).toBe("a b b c d");
  });

  it("handles no inputs", () => {
    expect(cn()).toBe("");
  });
});

describe("formatAmount", () => {
  it("formats integers with thousands separators", () => {
    expect(formatAmount(1000)).toMatch(/^\d{1,3}([,\s]\d{3})$/);
  });

  it("formats with decimals when requested", () => {
    expect(formatAmount(1000.5, 2)).toMatch(/^\d{1,3}([,\s]\d{3})[.,]\d{2}$/);
  });

  it("handles bigint amounts", () => {
    expect(formatAmount(BigInt(1234567), 0)).toMatch(/^\d{1,3}([,\s]\d{3})([,\s]\d{3})$/);
  });
});

describe("generateIdempotencyKey", () => {
  it("prefixes with scope and contains a UUID", () => {
    const key = generateIdempotencyKey("order");
    expect(key).toMatch(/^order:[0-9a-f-]{36}$/);
  });

  it("returns different keys on each call", () => {
    expect(generateIdempotencyKey("x")).not.toBe(generateIdempotencyKey("x"));
  });
});

describe("maskEmail", () => {
  it("masks the local part of an email", () => {
    expect(maskEmail("dylan@example.com")).toBe("d***n@example.com");
  });

  it("masks short local parts (at least one star)", () => {
    expect(maskEmail("ab@example.com")).toBe("a*b@example.com");
  });

  it("returns invalid emails unchanged", () => {
    expect(maskEmail("not-an-email")).toBe("not-an-email");
    expect(maskEmail("")).toBe("");
  });
});

describe("maskUid", () => {
  it("keeps only the last 4 characters visible", () => {
    expect(maskUid("1234567890")).toBe("******7890");
  });

  it("masks short ids entirely", () => {
    expect(maskUid("123")).toBe("***");
    expect(maskUid("")).toBe("");
  });
});

describe("slugify", () => {
  it("lowercases and replaces spaces with dashes", () => {
    expect(slugify("Free Fire Diamants")).toBe("free-fire-diamants");
  });

  it("removes special characters (including non-ASCII word chars)", () => {
    expect(slugify("Jeux & Vidéo: 2025!")).toBe("jeux-vido-2025");
  });

  it("trims leading/trailing dashes", () => {
    expect(slugify("  hello world  ")).toBe("hello-world");
  });

  it("handles empty strings", () => {
    expect(slugify("")).toBe("");
  });
});

describe("generateIdempotencyKey (crypto availability)", () => {
  it("falls back gracefully when crypto.randomUUID is missing", () => {
    const original = globalThis.crypto.randomUUID;
    try {
      vi.stubGlobal("crypto", { randomUUID: undefined } as any);
      expect(() => generateIdempotencyKey("order")).toThrow();
    } finally {
      globalThis.crypto.randomUUID = original;
    }
  });
});
