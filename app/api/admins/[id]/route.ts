import { eq, sql } from "drizzle-orm";
import { db } from "@/db";
import { users, type NewUser } from "@/db/schema";
import { exigirPerfil, requireAuth } from "@/lib/auth";
import { ApiError, ehConflitoUnico, toErroResponse } from "@/lib/errors";
import { hashSenha } from "@/lib/password";
import { exigirUuid } from "@/lib/uuid";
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

async function totalAdmins(): Promise<number> {
  const [resultado] = await db
    .select({ total: sql<number>`count(*)::int` })
    .from(users)
    .where(eq(users.role, "ADMIN"));

  return resultado?.total ?? 0;
}

export async function PATCH(
  request: Request,
  ctx: RouteContext<"/api/admins/[id]">,
) {
  try {
    const sessao = await requireAuth(request);
    exigirPerfil(sessao, "ADMIN");

    const { id: idBruto } = await ctx.params;
    const id = exigirUuid(idBruto, "Conta");

    const [conta] = await db
      .select(CAMPOS)
      .from(users)
      .where(eq(users.id, id))
      .limit(1);

    if (!conta) {
      throw new ApiError(404, "Conta não encontrada.");
    }

    const corpo = (await request.json().catch(() => ({}))) as Record<
      string,
      unknown
    >;
    const alteracoes: Partial<NewUser> = {};

    if ("nome" in corpo) {
      alteracoes.nome = normalizarNomeAdmin(corpo.nome);
    }

    if ("email" in corpo) {
      const email = normalizarEmailAdmin(corpo.email);

      if (email !== conta.email) {
        const conflito = await db
          .select({ id: users.id })
          .from(users)
          .where(eq(users.email, email))
          .limit(1);

        if (conflito.length > 0) {
          throw new ApiError(409, "Já existe uma conta com este e-mail.");
        }
      }

      alteracoes.email = email;
    }

    if ("role" in corpo) {
      alteracoes.role = normalizarPerfilAdmin(corpo.role);
    }

    if ("password" in corpo) {
      alteracoes.passwordHash = hashSenha(validarSenhaAdmin(corpo.password));
    }

    if (Object.keys(alteracoes).length === 0) {
      throw new ApiError(400, "Informe ao menos um campo para atualizar.");
    }

    if (conta.role === "ADMIN" && alteracoes.role === "ATENDENTE") {
      if ((await totalAdmins()) <= 1) {
        throw new ApiError(400, "Não é possível rebaixar o último administrador.");
      }
    }

    try {
      const [atualizada] = await db
        .update(users)
        .set(alteracoes)
        .where(eq(users.id, id))
        .returning(CAMPOS);

      return Response.json(atualizada);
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

export async function DELETE(
  request: Request,
  ctx: RouteContext<"/api/admins/[id]">,
) {
  try {
    const sessao = await requireAuth(request);
    exigirPerfil(sessao, "ADMIN");

    const { id: idBruto } = await ctx.params;
    const id = exigirUuid(idBruto, "Conta");

    const [conta] = await db
      .select(CAMPOS)
      .from(users)
      .where(eq(users.id, id))
      .limit(1);

    if (!conta) {
      throw new ApiError(404, "Conta não encontrada.");
    }

    if (id === sessao.id) {
      throw new ApiError(400, "Você não pode excluir a própria conta.");
    }

    if (conta.role === "ADMIN" && (await totalAdmins()) <= 1) {
      throw new ApiError(400, "Não é possível excluir o último administrador.");
    }

    await db.delete(users).where(eq(users.id, id));

    return Response.json({ mensagem: "Conta removida com sucesso." });
  } catch (error) {
    return toErroResponse(error);
  }
}
