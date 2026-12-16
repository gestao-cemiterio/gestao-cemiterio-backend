import test from "node:test";
import assert from "node:assert/strict";
import { ehUuid } from "../lib/uuid";

test("ehUuid: aceita UUID válido", () => {
  assert.equal(ehUuid("550e8400-e29b-41d4-a716-446655440000"), true);
});

test("ehUuid: rejeita inválido", () => {
  assert.equal(ehUuid("abc"), false);
  assert.equal(ehUuid(""), false);
  assert.equal(ehUuid(null), false);
  assert.equal(ehUuid(undefined), false);
});
