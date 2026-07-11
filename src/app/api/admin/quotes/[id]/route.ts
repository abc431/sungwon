import { NextRequest } from "next/server";
import prisma from "@/lib/prisma";
import { requireAdminSession } from "@/lib/api/session";
import { apiOk, apiError, handleApiError, parseIdParam } from "@/lib/api/responses";
import { quoteStatusSchema } from "@/lib/schemas/quote";

interface Props {
  params: Promise<{ id: string }>;
}

export async function PATCH(request: NextRequest, { params }: Props) {
  const { response } = await requireAdminSession();
  if (response) return response;

  const { id } = await params;
  const quoteId = parseIdParam(id);
  if (quoteId === null) return apiError("유효하지 않은 ID입니다.", 400);

  try {
    const body = await request.json();
    const validated = quoteStatusSchema.parse(body);

    const quote = await prisma.quote.update({
      where: { id: quoteId },
      data: { status: validated.status },
    });

    return apiOk(quote);
  } catch (error) {
    return handleApiError(error, "견적 상태 변경에 실패했습니다.");
  }
}

export async function DELETE(request: NextRequest, { params }: Props) {
  const { response } = await requireAdminSession();
  if (response) return response;

  const { id } = await params;
  const quoteId = parseIdParam(id);
  if (quoteId === null) return apiError("유효하지 않은 ID입니다.", 400);

  try {
    await prisma.quote.delete({
      where: { id: quoteId },
    });

    return apiOk();
  } catch (error) {
    return handleApiError(error, "견적 삭제에 실패했습니다.");
  }
}
