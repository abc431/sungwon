import { contentConfig } from "@/lib/content/config";
import { AdminContentList } from "@/components/admin/content-list";

export default function AdminNoticesPage() {
  return <AdminContentList config={contentConfig.notices} />;
}
