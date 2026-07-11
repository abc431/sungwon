import { contentConfig, buildListMetadata } from "@/lib/content/config";
import { ContentListPage } from "@/components/content/content-list-page";

const config = contentConfig.notices;

export const metadata = buildListMetadata(config);

// Docker 빌드 시 DB가 없어 빌드타임 프리렌더 불가 — 요청 시 렌더하되
// 데이터는 unstable_cache(1시간 + revalidateTag)로 캐시된다.
export const dynamic = "force-dynamic";

export default function NoticesPage() {
  return <ContentListPage config={config} />;
}
