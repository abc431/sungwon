import { NextRequest } from "next/server";
import prisma from "@/lib/prisma";
import { requireAdminSession } from "@/lib/api/session";
import { apiOk, handleApiError } from "@/lib/api/responses";
import {
  insulationTypeSchema,
  toInsulationTypeData,
} from "@/lib/schemas/insulation";

export async function POST(request: NextRequest) {
  const { response } = await requireAdminSession();
  if (response) return response;

  try {
    const body = await request.json();
    const validated = insulationTypeSchema.parse(body);

    const type = await prisma.insulationType.create({
      data: toInsulationTypeData(validated),
    });

    return apiOk(type);
  } catch (error) {
    return handleApiError(error, "단열재 종류 생성에 실패했습니다.");
  }
}
