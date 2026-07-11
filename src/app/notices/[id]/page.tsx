import type { Metadata } from "next";
import { contentConfig, buildDetailMetadata } from "@/lib/content/config";
import { ContentDetailPage } from "@/components/content/content-detail-page";

const config = contentConfig.notices;

export const dynamic = "force-dynamic";
export const revalidate = 3600;

interface Props {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  return buildDetailMetadata(config, id);
}

export default async function NoticeDetailPage({ params }: Props) {
  const { id } = await params;
  return <ContentDetailPage config={config} id={id} />;
}
