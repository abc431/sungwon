import { unstable_cache } from "next/cache";
import type { Metadata } from "next";
import {
  contentConfig,
  buildDetailMetadata,
  type ContentKey,
  type ContentRecord,
} from "@/lib/content/config";

const REVALIDATE_SECONDS = 3600;

export function getContentList(key: ContentKey): Promise<ContentRecord[]> {
  const config = contentConfig[key];
  return unstable_cache(() => config.findMany(), ["content-list", key], {
    revalidate: REVALIDATE_SECONDS,
    tags: [config.tag],
  })();
}

export function getContentById(
  key: ContentKey,
  id: number,
): Promise<ContentRecord | null> {
  const config = contentConfig[key];
  return unstable_cache(
    () => config.findById(id),
    ["content-detail", key, String(id)],
    {
      revalidate: REVALIDATE_SECONDS,
      tags: [config.tag],
    },
  )();
}

export async function getLatestContent(
  key: ContentKey,
  take: number,
): Promise<ContentRecord[]> {
  const items = await getContentList(key);
  return items.slice(0, take);
}

export async function getContentDetailMetadata(
  key: ContentKey,
  id: string,
): Promise<Metadata> {
  const parsed = Number(id);
  const record = Number.isInteger(parsed)
    ? await getContentById(key, parsed).catch(() => null)
    : null;

  return buildDetailMetadata(contentConfig[key], record, id);
}
