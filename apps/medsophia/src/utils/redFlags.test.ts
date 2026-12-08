import assert from "node:assert/strict";
import { test } from "node:test";
import { detectRedFlag } from "./redFlags";

test("self-harm", () => {
  for (const m of ["I want to die", "I don’t want to be here", "thinking of hurting my baby", "they are better off without me"])
    assert.equal(detectRedFlag(m), "selfHarm", m);
});

test("medical", () => {
  for (const m of ["I have a fever", "my baby isn't moving", "fewer kicks today", "my water broke", "heavy bleeding", "blurry vision", "I can't breathe"])
    assert.equal(detectRedFlag(m), "medical", m);
});

test("routine", () => {
  for (const m of ["how can I sleep better?", "is mild cramping normal?", "what should I eat?", "show me a breathing exercise"])
    assert.equal(detectRedFlag(m), null, m);
});
