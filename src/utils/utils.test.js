import { describe, it, expect } from "vitest";

import { arrayIsEqual, strHasQuotes, isKeyword, isFunction } from "./utils";

// Example unit tests — the project uses Vitest.
//
//   npm test          run the whole suite once
//   npm run test:watch  re-run on change while you work
//
// The standard to follow when you add your own test:
//   - co-locate the test next to the module it covers, as `<module>.test.js`
//   - import the real function from source (no copy-pasting the logic)
//   - prefer small, pure functions and assert concrete inputs -> outputs,
//     including the boundary cases (empty, first/last, off-by-one edges)
//   - keep each `it` focused on one behaviour so a failure names itself

describe("strHasQuotes", () => {
  it("detects matching single, double, and backtick quotes", () => {
    expect(strHasQuotes("'hello'")).toBe(true);
    expect(strHasQuotes('"hello"')).toBe(true);
    expect(strHasQuotes("`hello`")).toBe(true);
  });

  it("rejects unquoted or mismatched strings", () => {
    expect(strHasQuotes("hello")).toBe(false);
    expect(strHasQuotes("'hello\"")).toBe(false);
  });

  it("rejects strings too short to be quoted", () => {
    expect(strHasQuotes("")).toBe(false);
    expect(strHasQuotes("'")).toBe(false);
  });
});

describe("isKeyword", () => {
  it("matches SQL keywords case-insensitively", () => {
    expect(isKeyword("NULL")).toBe(true);
    expect(isKeyword("current_timestamp")).toBe(true);
  });

  it("returns false for non-keywords and non-strings", () => {
    expect(isKeyword("user_id")).toBe(false);
    expect(isKeyword(42)).toBe(false);
  });
});

describe("isFunction", () => {
  it("recognises a function call expression", () => {
    expect(isFunction("now()")).toBe(true);
    expect(isFunction("coalesce(a, b)")).toBe(true);
  });

  it("returns false for plain values", () => {
    expect(isFunction("now")).toBe(false);
    expect(isFunction("123")).toBe(false);
  });
});

describe("arrayIsEqual", () => {
  it("is true for arrays with the same contents in order", () => {
    expect(arrayIsEqual([1, 2, 3], [1, 2, 3])).toBe(true);
  });

  it("is false when contents or order differ", () => {
    expect(arrayIsEqual([1, 2, 3], [3, 2, 1])).toBe(false);
    expect(arrayIsEqual([1, 2], [1, 2, 3])).toBe(false);
  });
});
