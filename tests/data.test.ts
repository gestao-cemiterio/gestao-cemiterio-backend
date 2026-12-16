import test from "node:test";
import assert from "node:assert/strict";
import { fmtBR, paraISO, parseBR } from "../lib/data";

test("fmtBR: formata string YYYY-MM-DD", () => {
  assert.equal(fmtBR("2024-03-05"), "05/03/2024");
});

test("fmtBR: vazio/null retorna vazio", () => {
  assert.equal(fmtBR(null), "");
  assert.equal(fmtBR(undefined), "");
  assert.equal(fmtBR(""), "");
});

test("parseBR: parseia dd/mm/aaaa", () => {
  const d = parseBR("05/03/2024");
  assert.ok(d instanceof Date);
  assert.equal(d?.getFullYear(), 2024);
  assert.equal(d?.getMonth(), 2);
  assert.equal(d?.getDate(), 5);
});

test("parseBR: rejeita data inválida", () => {
  assert.equal(parseBR("31/02/2024"), null);
  assert.equal(parseBR("abc"), null);
  assert.equal(parseBR(""), null);
});

test("paraISO: converte Date para YYYY-MM-DD", () => {
  const d = new Date(2024, 2, 5);
  assert.equal(paraISO(d), "2024-03-05");
});

test("paraISO: null retorna null", () => {
  assert.equal(paraISO(null), null);
});
