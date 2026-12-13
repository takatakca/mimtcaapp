import { test } from "node:test";
import assert from "node:assert/strict";
import { estimate, startingNeeds, type Needs } from "../lib/plan-fit.ts";

const fit = (delta: Partial<Needs>) => estimate({ ...startingNeeds, ...delta });

test("app-only ignores hidden carrier usage, free cap is inclusive, paid plan requires a number", () => {
  assert.equal(fit({mode:"app",outgoing:120,photos:5})?.monthly,0);
  assert.equal(fit({mode:"app",outgoing:121})?.plan.code,"premium");
  assert.equal(fit({outgoing:0,segments:0,incoming:0})?.plan.code,"lock");
});
test("chooses the least expensive fitting plan and counts photos in the shared allowance", () => {
  assert.equal(fit({outgoing:60,incoming:120,segments:150})?.plan.code,"lock");
  for (const delta of [{outgoing:61},{incoming:121},{segments:151},{photos:1},{voicemailText:true}])
    assert.equal(fit(delta)?.plan.code,"premium");
  assert.equal(fit({photos:50,segments:350})?.fits,true);
  assert.equal(fit({photos:50,segments:351})?.remaining.messages,-1);
  assert.equal(fit({photos:51})?.fits,false);
  assert.equal(fit({outgoing:201})?.fits,false);
});
test("line count multiplies the bill, never the per-line requirement", () => {
  const x=fit({mode:"business",lines:3})!;
  assert.deepEqual([x.monthly,x.yearly,x.savings],[10497,115467,10497]);
  assert.equal(fit({mode:"business",lines:3,recording:true})?.plan.code,"business_pro");
  assert.equal(fit({mode:"business",lines:3,outgoing:351})?.fits,false);
});
test("incomplete, negative, fractional or unsupported sizes do not produce a quote", () => {
  for (const lines of [0,501,2.5,NaN]) assert.equal(fit({mode:"business",lines}),null);
  assert.equal(fit({segments:-1,photos:3}),null);
  assert.equal(fit({incoming:Infinity}),null);
});
