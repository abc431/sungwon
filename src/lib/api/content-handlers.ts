import { NextRequest } from "next/server";
import { revalidateTag } from "next/cache";
import { requireAdminSession } from "@/lib/api/session";
import { apiOk, apiError, handleApiError, parseIdParam } from "@/lib/api/responses";
import { contentSchema } from "@/lib/schemas/content";
import type { ContentConfig } from "@/lib/content/config";

interface ItemProps {
  params: Promise<{ id: string }>;
}

export function createContentCollectionHandlers(config: ContentConfig) {
  async function POST(request: NextRequest) {
    const { response } = await requireAdminSession();
    if (response) return response;

    try {
      const body = await request.json();
      const validated = contentSchema.parse(body);
      const record = await config.create(validated);

      revalidateTag(config.tag);
      return apiOk(record);
    } catch (error) {
      return handleApiError(
        error,
        `${config.labels.singular} 생성에 실패했습니다.`,
      );
    }
  }

  return { POST };
}

export function createContentItemHandlers(config: ContentConfig) {
  async function PUT(request: NextRequest, { params }: ItemProps) {
    const { response } = await requireAdminSession();
    if (response) return response;

    const { id } = await params;
    const contentId = parseIdParam(id);
    if (contentId === null) return apiError("유효하지 않은 ID입니다.", 400);

    try {
      const body = await request.json();
      const validated = contentSchema.parse(body);
      const record = await config.update(contentId, validated);

      revalidateTag(config.tag);
      return apiOk(record);
    } catch (error) {
      return handleApiError(
        error,
        `${config.labels.singular} 수정에 실패했습니다.`,
      );
    }
  }

  async function DELETE(request: NextRequest, { params }: ItemProps) {
    const { response } = await requireAdminSession();
    if (response) return response;

    const { id } = await params;
    const contentId = parseIdParam(id);
    if (contentId === null) return apiError("유효하지 않은 ID입니다.", 400);

    try {
      await config.remove(contentId);

      revalidateTag(config.tag);
      return apiOk();
    } catch (error) {
      return handleApiError(
        error,
        `${config.labels.singular} 삭제에 실패했습니다.`,
      );
    }
  }

  return { PUT, DELETE };
}
