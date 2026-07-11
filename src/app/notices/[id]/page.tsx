import type { Metadata } from "next";
import { contentConfig } from "@/lib/content/config";
import { getContentDetailMetadata } from "@/lib/data/content";
import { ContentDetailPage } from "@/components/content/content-detail-page";

const config = contentConfig.notices;

// Docker 빌드 시 DB가 없어 빌드타임 프리렌더 불가 — 요청 시 렌더하되
// 데이터는 unstable_cache(1시간 + revalidateTag)로 캐시된다.
export const dynamic = "force-dynamic";

interface Props {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  return getContentDetailMetadata(config.key, id);
}

export default async function NoticeDetailPage({ params }: Props) {
  const { id } = await params;
  return <ContentDetailPage config={config} id={id} />;
}
