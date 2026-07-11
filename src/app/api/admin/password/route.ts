import { NextRequest } from "next/server";
import bcrypt from "bcryptjs";
import { z } from "zod";
import prisma from "@/lib/prisma";
import { requireAdminSession } from "@/lib/api/session";
import { apiOk, apiError, handleApiError } from "@/lib/api/responses";

const passwordSchema = z.object({
  currentPassword: z.string().min(1, "현재 비밀번호를 입력해주세요."),
  newPassword: z.string().min(6, "새 비밀번호는 6자 이상이어야 합니다."),
});

export async function PUT(request: NextRequest) {
  const { session, response } = await requireAdminSession();
  if (response) return response;

  try {
    const body = await request.json();
    const validated = passwordSchema.parse(body);

    const admin = await prisma.admin.findUnique({
      where: { id: Number(session.user.id) },
    });

    if (!admin) {
      return apiError("관리자를 찾을 수 없습니다.", 404);
    }

    const isValid = await bcrypt.compare(
      validated.currentPassword,
      admin.passwordHash,
    );

    if (!isValid) {
      return apiError("현재 비밀번호가 일치하지 않습니다.", 400);
    }

    const newHash = await bcrypt.hash(validated.newPassword, 12);

    await prisma.admin.update({
      where: { id: admin.id },
      data: { passwordHash: newHash },
    });

    return apiOk(undefined, "비밀번호가 변경되었습니다.");
  } catch (error) {
    return handleApiError(error, "비밀번호 변경에 실패했습니다.");
  }
}
