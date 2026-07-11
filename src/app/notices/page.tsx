import { contentConfig, buildListMetadata } from "@/lib/content/config";
import { ContentListPage } from "@/components/content/content-list-page";

const config = contentConfig.notices;

export const metadata = buildListMetadata(config);

export const dynamic = "force-dynamic";
export const revalidate = 3600;

export default function NoticesPage() {
  return <ContentListPage config={config} />;
}
