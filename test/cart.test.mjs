import test from "node:test";
import assert from "node:assert/strict";
import { calculateTotal } from "../src/cart.mjs";

test("calculateTotal sums known SKUs", () => {
  assert.equal(calculateTotal([{ sku: "SKU-1", qty: 2 }]), 2000);
  assert.equal(calculateTotal([{ sku: "SKU-1", qty: 1 }, { sku: "SKU-2", qty: 2 }]), 6000);
});

test("calculateTotal handles empty cart", () => {
  assert.equal(calculateTotal([]), 0);
});
