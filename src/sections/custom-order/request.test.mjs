import { test } from "node:test";
import assert from "node:assert/strict";

import { LIMITS, areaSqFt, validateRequest, buildRequestMessage } from "./request.mjs";

const valid = {
  service: "flex-printing",
  width: "4",
  height: "3",
  unit: "ft",
  material: "",
  quantity: "2",
  hasDesign: "yes",
  instructions: "",
  name: "Test User",
  phone: "9800000000",
  email: "",
};

test("area converts every unit to square feet", () => {
  assert.equal(areaSqFt("4", "3", "ft"), 12);
  assert.equal(areaSqFt("12", "12", "in"), 1);
  assert.equal(areaSqFt("30.48", "30.48", "cm"), 1);
  assert.equal(areaSqFt("", "3", "ft"), null);
});

test("email is only required when sending from the website", () => {
  assert.deepEqual(validateRequest(valid, { requireEmail: false }), {});
  assert.ok(validateRequest(valid, { requireEmail: true }).email);
});

test("size is optional but needs both sides, above zero", () => {
  const options = { requireEmail: false };
  assert.deepEqual(validateRequest({ ...valid, width: "", height: "" }, options), {});
  assert.ok(validateRequest({ ...valid, height: "" }, options).height);
  assert.ok(validateRequest({ ...valid, width: "-1" }, options).width);
});

test("message stays within the inquiry limit", () => {
  const long = "x".repeat(5000);
  const message = buildRequestMessage(
    { ...valid, material: long, instructions: long, name: "n".repeat(100) },
    "Custom Signage and Advertising Boards"
  );
  assert.ok(message.length <= 1000, String(message.length));
  assert.ok(message.includes("x".repeat(LIMITS.material)));
  assert.match(message, /12 sq ft each/);
});
