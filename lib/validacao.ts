import { ApiError } from "./errors";

export function texto(value: unknown): string {
  return typeof value === "string" ? value.trim() : "";
}

export function normalizarQuadra(value: unknown): string {
  const nome = texto(value).toUpperCase();

  if (!nome) {
    throw new ApiError(400, "O nome da quadra é obrigatório.");
  }

  if (nome.length > 20) {
    throw new ApiError(400, "O nome da quadra deve ter no máximo 20 caracteres.");
  }

  return nome;
}

export function normalizarLote(value: unknown): string {
  const numero = texto(value);

  if (!numero) {
    throw new ApiError(400, "O número do lote é obrigatório.");
  }

  if (numero.length > 20) {
    throw new ApiError(400, "O número do lote deve ter no máximo 20 caracteres.");
  }

  return numero;
}

export function normalizarStatusLote(value: unknown): string {
  const status = texto(value);

  if (!status) {
    throw new ApiError(400, "O status do lote é obrigatório.");
  }

  if (status.length > 50) {
    throw new ApiError(400, "O status do lote deve ter no máximo 50 caracteres.");
  }

  return status;
}

export function normalizarNomeAdmin(value: unknown): string {
  const nome = texto(value);

  if (!nome) {
    throw new ApiError(400, "O nome é obrigatório.");
  }

  if (nome.length > 255) {
    throw new ApiError(400, "O nome deve ter no máximo 255 caracteres.");
  }

  return nome;
}

export function normalizarEmailAdmin(value: unknown): string {
  const email = texto(value).toLowerCase();

  if (!email) {
    throw new ApiError(400, "O e-mail é obrigatório.");
  }

  if (email.length > 255 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    throw new ApiError(400, "Informe um e-mail válido.");
  }

  return email;
}

export function validarSenhaAdmin(value: unknown): string {
  const senha = typeof value === "string" ? value : "";

  if (senha.length < 8) {
    throw new ApiError(400, "A senha deve ter no mínimo 8 caracteres.");
  }

  if (senha.length > 128) {
    throw new ApiError(400, "A senha deve ter no máximo 128 caracteres.");
  }

  return senha;
}

export function normalizarPerfilAdmin(value: unknown): "ADMIN" | "ATENDENTE" {
  const perfil = texto(value).toUpperCase();

  if (!perfil || perfil === "ADMIN") {
    return "ADMIN";
  }

  if (perfil === "ATENDENTE") {
    return "ATENDENTE";
  }

  throw new ApiError(400, "Perfil inválido.");
}
