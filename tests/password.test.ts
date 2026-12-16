import test from "node:test";
import assert from "node:assert/strict";
import { hashSenha, verificarSenha } from "../lib/password";

test("hashSenha + verificarSenha: senha correta", () => {
  const hash = hashSenha("admin123");
  assert.equal(verificarSenha("admin123", hash), true);
});

test("verificarSenha: senha incorreta", () => {
  const hash = hashSenha("admin123");
  assert.equal(verificarSenha("errada", hash), false);
});

test("verificarSenha: hash inválido retorna false", () => {
  assert.equal(verificarSenha("admin123", "invalido"), false);
});
