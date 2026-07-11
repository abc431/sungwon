import { contentConfig } from "@/lib/content/config";
import { AdminContentList } from "@/components/admin/content-list";

export default function AdminNewsPage() {
  return <AdminContentList config={contentConfig.news} />;
}
