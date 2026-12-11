import test from "node:test";
import assert from "node:assert/strict";
import { deploymentList } from "./coolify-deployments.mjs";

test("accepts bare list", () => {
  const input = [{ id: 1 }, { id: 2 }];
  assert.deepEqual(deploymentList(input), input);
});

test("accepts data wrapper", () => {
  assert.deepEqual(deploymentList({ data: [{ id: 1 }] }), [{ id: 1 }]);
});

test("accepts deployments wrapper", () => {
  assert.deepEqual(deploymentList({ deployments: [{ id: 1 }] }), [{ id: 1 }]);
});

test("accepts Coolify numeric-key object response", () => {
  assert.deepEqual(
    deploymentList({ "0": { id: "a" }, "2": { id: "c" }, "1": { id: "b" } }),
    [{ id: "a" }, { id: "b" }, { id: "c" }],
  );
});

test("rejects unrelated objects", () => {
  assert.equal(deploymentList({ ok: true }), null);
});
