import assert from "node:assert/strict";
import { test } from "node:test";
import { CANADIAN_AREA_CODES, isCanadianAreaCode } from "@mimt/shared";
import { areaCodeSuggestions, exactNumbers, requestedPlan } from "../lib/number-picker.ts";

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
