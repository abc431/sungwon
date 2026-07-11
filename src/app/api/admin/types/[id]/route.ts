import { NextRequest } from "next/server";
import { revalidateTag } from "next/cache";
import prisma from "@/lib/prisma";
import { INSULATION_TAG } from "@/lib/data/insulation";
import { requireAdminSession } from "@/lib/api/session";
import { apiOk, apiError, handleApiError, parseIdParam } from "@/lib/api/responses";
import {
  insulationTypeSchema,
  toInsulationTypeData,
} from "@/lib/schemas/insulation";

interface Props {
  params: Promise<{ id: string }>;
}

export async function PUT(request: NextRequest, { params }: Props) {
  const { response } = await requireAdminSession();
  if (response) return response;

  const { id } = await params;
  const typeId = parseIdParam(id);
  if (typeId === null) return apiError("유효하지 않은 ID입니다.", 400);

  try {
    const body = await request.json();
    const validated = insulationTypeSchema.parse(body);

    const type = await prisma.insulationType.update({
      where: { id: typeId },
      data: toInsulationTypeData(validated),
    });

    revalidateTag(INSULATION_TAG);
    return apiOk(type);
  } catch (error) {
    return handleApiError(error, "단열재 종류 수정에 실패했습니다.");
  }
}

export async function DELETE(request: NextRequest, { params }: Props) {
  const { response } = await requireAdminSession();
  if (response) return response;

  const { id } = await params;
  const typeId = parseIdParam(id);
  if (typeId === null) return apiError("유효하지 않은 ID입니다.", 400);

  try {
    await prisma.insulationType.delete({
      where: { id: typeId },
    });

    revalidateTag(INSULATION_TAG);
    return apiOk();
  } catch (error) {
    return handleApiError(error, "단열재 종류 삭제에 실패했습니다.");
  }
}
