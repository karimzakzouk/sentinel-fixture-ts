import test from "node:test";
import { calculateTotal } from "../src/cart.mjs";

// This test triggers the bug where a missing SKU in the catalog causes a TypeError in calculateTotal
// It is minimal and designed to FAIL on the unpatched base commit with the exact error signature.
test("calculateTotal throws when SKU not in catalog", () => {
  // The SKU 'SKU-UNKNOWN' does not exist in the default catalog, triggering the TypeError
  calculateTotal([{ sku: "SKU-UNKNOWN", qty: 1 }]);
});
