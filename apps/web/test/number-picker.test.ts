import assert from "node:assert/strict";
import { test } from "node:test";
import { CANADIAN_AREA_CODES, fallbackMessage, isCanadianAreaCode, searchExactPublicNumbers } from "@mimt/shared";
import { areaCodeSuggestions, exactNumbers, readPublicNumbers, requestedPlan } from "../lib/number-picker.ts";

test("number selection accepts one public plan from the correct family only", () => {
  assert.equal(requestedPlan("?plan=premium", "lock"), "premium");
  assert.equal(requestedPlan("?plan=business_pro", "business"), "business_pro");
  assert.equal(requestedPlan("?plan=premium", "business"), null);
  assert.equal(requestedPlan("?plan=business_pro", "lock"), null);
  for (const query of ["", "?plan=free", "?plan=unknown", "?plan=premium&plan=lock"]) {
    assert.equal(requestedPlan(query, "lock"), null);
  }
});

test("shortcuts are Canadian area codes and complete the entered prefix", () => {
  assert.ok(areaCodeSuggestions("").includes("416"));
  assert.ok(areaCodeSuggestions("").every(isCanadianAreaCode));
  assert.deepEqual(areaCodeSuggestions("51"), ["514", "519"]);
  assert.deepEqual(areaCodeSuggestions("11"), []);
});

test("only exact Canadian matches leave the picker, without carrier labels or duplicates", () => {
  for (const code of Object.keys(CANADIAN_AREA_CODES)) {
    const row = { e164: "+1" + code + "5550199", locality: "example", region: "example" };
    const result = { areaCodes: [code], numbers: [row, row] };
    assert.deepEqual(exactNumbers(result, code), [row.e164]);
    assert.deepEqual(exactNumbers({ ...result, numbers: [] }, code), []);
  }
});

test("legacy fallbacks, area mismatches and broken results cannot be selected", () => {
  const response = { areaCodes: ["514"], numbers: [{ e164: "+15145550199" }] };
  for (const invalid of [null, {}, { ...response, fallback: { to: "438" } },
    { ...response, areaCodes: ["514", "438"] }, { ...response, areaCodes: ["438"] },
    { ...response, numbers: [null] }, { ...response, numbers: [{ e164: "+1514555" }] },
    { ...response, numbers: [...response.numbers, { e164: "+14385550199" }] },
  ]) assert.equal(exactNumbers(invalid, "514"), null);
  for (const query of ["Montréal", "(514)", "5145550199", "514 ", "999", "911", "51"]) {
    assert.equal(exactNumbers({ areaCodes: [query], numbers: [] }, query), null);
  }
});

test("the public reader keeps the exact query, signal and GET behavior on both API versions", async () => {
  const { signal } = new AbortController();
  const queries: string[] = [];
  const data = { areaCodes: ["514"], numbers: [{ e164: "+15145550199" }] };
  const request: typeof fetch = async (url, init) => {
    assert.equal(init?.signal, signal);
    assert.equal(init?.redirect, "error");
    assert.equal(init?.method ?? "GET", "GET");
    assert.equal(init?.body, undefined);
    queries.push(String(url));
    return Response.json(data);
  };
  for (const params of [{ areaCode: "514" }, { q: "514" }] as const) {
    assert.deepEqual(await readPublicNumbers("https://site.invalid", params, signal, request), data);
  }
  assert.deepEqual(queries, [
    "https://site.invalid/v1/public/numbers/search?areaCode=514",
    "https://site.invalid/v1/public/numbers/search?q=514",
  ]);
});

test("the reader propagates the HTTP status and machine code without interpreting proxy text", async () => {
  const { signal } = new AbortController();
  for (const [response, status, code] of [
    [Response.json({ error: "invalid_request", message: "q" }, { status: 400 }), 400, "invalid_request"],
    [Response.json({ error: { code: "invalid_request" } }, { status: 400 }), 400, "invalid_request"],
    [Response.json({ code: "rate_limited" }, { status: 429 }), 429, "rate_limited"],
    [Response.json({ error: "invalid_request", status: 400 }, { status: 503 }), 503, "invalid_request"],
    [Response.json({ message: "invalid_request" }, { status: 400 }), 400, undefined],
    [new Response("invalid_request", { status: 400 }), 400, undefined],
  ] as const) {
    await assert.rejects(
      readPublicNumbers("https://site.invalid", { areaCode: "514" }, signal, async () => response),
      { status, code },
    );
  }
});

test("the legacy reader never presents a neighbouring number and requires confirmed exhaustion", async () => {
  const { signal } = new AbortController();
  for (const confirmed of [false, true]) {
    const queries: string[] = [];
    const request: typeof fetch = async (url) => {
      queries.push(new URL(String(url)).search);
      if (queries.length === 1) return Response.json({ error: "invalid_request" }, { status: 400 });
      return Response.json({
        areaCodes: ["514"], numbers: [{ e164: "+14385550199" }],
        fallback: { from: "514", to: "438", message: {
          fr: fallbackMessage("514", "438", "fr"),
          en: confirmed ? fallbackMessage("514", "438", "en") : "Service unavailable",
        } },
      });
    };
    const result = searchExactPublicNumbers("514", (query) => readPublicNumbers("https://site.invalid", query, signal, request), signal);
    if (confirmed) assert.deepEqual(exactNumbers(await result, "514"), []);
    else await assert.rejects(result);
    assert.deepEqual(queries, ["?areaCode=514", "?q=514"]);
  }
});
