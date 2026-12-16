import test from "node:test";
import assert from "node:assert/strict";
import {
  normalizarEmailAdmin,
  normalizarNomeAdmin,
  normalizarPerfilAdmin,
  validarSenhaAdmin,
} from "../lib/validacao";

test("normalizarNomeAdmin: normaliza trim", () => {
  assert.equal(normalizarNomeAdmin("  Maria  "), "Maria");
});

test("normalizarNomeAdmin: rejeita vazio", () => {
  assert.throws(() => normalizarNomeAdmin("   "), /obrigatório/);
});

test("normalizarEmailAdmin: normaliza para minúsculas", () => {
  assert.equal(normalizarEmailAdmin("  Admin@Memorial.com "), "admin@memorial.com");
});

test("normalizarEmailAdmin: rejeita e-mail inválido", () => {
  assert.throws(() => normalizarEmailAdmin("sem-arroba"), /e-mail válido/);
});

test("validarSenhaAdmin: aceita senha com 8 caracteres", () => {
  assert.equal(validarSenhaAdmin("12345678"), "12345678");
});

test("validarSenhaAdmin: rejeita senha curta", () => {
  assert.throws(() => validarSenhaAdmin("1234567"), /mínimo 8/);
});

test("normalizarPerfilAdmin: padrão é ADMIN", () => {
  assert.equal(normalizarPerfilAdmin(undefined), "ADMIN");
});

test("normalizarPerfilAdmin: aceita ATENDENTE", () => {
  assert.equal(normalizarPerfilAdmin(" atendente "), "ATENDENTE");
});

test("normalizarPerfilAdmin: rejeita perfil desconhecido", () => {
  assert.throws(() => normalizarPerfilAdmin("VISITANTE"), /Perfil inválido/);
});
