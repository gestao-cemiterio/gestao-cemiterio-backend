import test from "node:test";
import assert from "node:assert/strict";
import { normalizarLote, normalizarQuadra, normalizarStatusLote } from "../lib/validacao";

test("normalizarQuadra: normaliza e uppercase", () => {
  assert.equal(normalizarQuadra(" a "), "A");
});

test("normalizarQuadra: rejeita vazio", () => {
  assert.throws(() => normalizarQuadra("   "), /obrigatório/);
});

test("normalizarQuadra: rejeita tamanho > 20", () => {
  assert.throws(() => normalizarQuadra("ABCDEFGHIJKLMNOPQRSTU"), /no máximo 20/);
});

test("normalizarLote: normaliza trim", () => {
  assert.equal(normalizarLote(" 12A "), "12A");
});

test("normalizarLote: rejeita vazio", () => {
  assert.throws(() => normalizarLote(""), /obrigatório/);
});

test("normalizarStatusLote: aceita valor válido", () => {
  assert.equal(normalizarStatusLote(" PENDENTE "), "PENDENTE");
});

test("normalizarStatusLote: rejeita vazio", () => {
  assert.throws(() => normalizarStatusLote(""), /obrigatório/);
});

test("normalizarStatusLote: rejeita tamanho > 50", () => {
  assert.throws(() => normalizarStatusLote("x".repeat(51)), /no máximo 50/);
});
