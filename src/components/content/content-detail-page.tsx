import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { formatDate } from "@/lib/utils";
import { getContentById } from "@/lib/data/content";
import type { ContentConfig, ContentRecord } from "@/lib/content/config";

interface Props {
  config: ContentConfig;
  id: string;
}

async function getItem(
  config: ContentConfig,
  id: string,
): Promise<ContentRecord | null> {
  const parsed = Number(id);
  if (!Number.isInteger(parsed)) return null;

  try {
    return await getContentById(config.key, parsed);
  } catch (error) {
    console.error(`Failed to fetch ${config.key} detail:`, error);
    return null;
  }
}

export async function ContentDetailPage({ config, id }: Props) {
  const item = await getItem(config, id);

  if (!item) {
    notFound();
  }

  return (
    <>
      <Header />
      <main className="min-h-screen bg-slate-50">
        <div className="container py-12">
          {/* Breadcrumb */}
          <Link
            href={config.publicPath}
            className="inline-flex items-center gap-2 text-sm text-slate-600 hover:text-primary-600"
          >
            <ArrowLeft className="h-4 w-4" />
            {config.labels.backToList}
          </Link>

          <article className="mt-6 rounded-xl bg-white p-8 shadow-sm">
            <header className="border-b border-slate-200 pb-6">
              <h1 className="text-2xl font-bold text-slate-900 sm:text-3xl">
                {item.title}
              </h1>
              <time className="mt-2 block text-sm text-slate-500">
                {formatDate(item.date)}
              </time>
            </header>

            <div className="prose prose-slate mt-8 max-w-none">
              {item.content ? (
                <div className="whitespace-pre-wrap">{item.content}</div>
              ) : (
                <p className="text-slate-500">내용이 없습니다.</p>
              )}
            </div>
          </article>

          {/* Back button */}
          <div className="mt-8">
            <Link
              href={config.publicPath}
              className="inline-flex items-center gap-2 text-sm font-medium text-primary-600 hover:text-primary-700"
            >
              <ArrowLeft className="h-4 w-4" />
              목록으로 돌아가기
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
