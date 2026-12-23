import assert from "node:assert/strict";
import { test } from "node:test";
import { applyDiscount } from "./discount.js";

test("takes 10% off orders above 100", () => {
  assert.equal(applyDiscount(200), 180);
});
