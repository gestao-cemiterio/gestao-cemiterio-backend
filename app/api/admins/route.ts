import { asc, eq } from "drizzle-orm";
import { db } from "@/db";
import { users } from "@/db/schema";
import { exigirPerfil, requireAuth } from "@/lib/auth";
import { ApiError, ehConflitoUnico, toErroResponse } from "@/lib/errors";
import { hashSenha } from "@/lib/password";
import {
  normalizarEmailAdmin,
  normalizarNomeAdmin,
  normalizarPerfilAdmin,
  validarSenhaAdmin,
} from "@/lib/validacao";

const CAMPOS = {
  id: users.id,
  nome: users.nome,
  email: users.email,
  role: users.role,
};

export async function GET(request: Request) {
  try {
    const sessao = await requireAuth(request);
    exigirPerfil(sessao, "ADMIN");

    const resultado = await db
      .select(CAMPOS)
      .from(users)
      .orderBy(asc(users.nome));

    return Response.json(resultado);
  } catch (error) {
    return toErroResponse(error);
  }
}

export async function POST(request: Request) {
  try {
    const sessao = await requireAuth(request);
    exigirPerfil(sessao, "ADMIN");

    const corpo = (await request.json().catch(() => ({}))) as Record<
      string,
      unknown
    >;
    const nome = normalizarNomeAdmin(corpo.nome);
    const email = normalizarEmailAdmin(corpo.email);
    const senha = validarSenhaAdmin(corpo.password);
    const role = normalizarPerfilAdmin(corpo.role);

    const existente = await db
      .select({ id: users.id })
      .from(users)
      .where(eq(users.email, email))
      .limit(1);

    if (existente.length > 0) {
      throw new ApiError(409, "Já existe uma conta com este e-mail.");
    }

    try {
      const [conta] = await db
        .insert(users)
        .values({ nome, email, passwordHash: hashSenha(senha), role })
        .returning(CAMPOS);

      return Response.json(conta, { status: 201 });
    } catch (error) {
      if (ehConflitoUnico(error)) {
        throw new ApiError(409, "Já existe uma conta com este e-mail.");
      }

      throw error;
    }
  } catch (error) {
    return toErroResponse(error);
  }
}
