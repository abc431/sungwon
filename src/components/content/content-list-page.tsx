import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { formatDateShort } from "@/lib/utils";
import { getContentList } from "@/lib/data/content";
import type { ContentConfig, ContentRecord } from "@/lib/content/config";

interface Props {
  config: ContentConfig;
}

async function getItems(config: ContentConfig): Promise<ContentRecord[]> {
  try {
    return await getContentList(config.key);
  } catch (error) {
    console.error(`Failed to fetch ${config.key}:`, error);
    return [];
  }
}

export async function ContentListPage({ config }: Props) {
  const items = await getItems(config);
  const { labels } = config;

  return (
    <>
      <Header />
      <main className="min-h-screen bg-slate-50">
        <div className="container py-12">
          {/* Breadcrumb */}
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm text-slate-600 hover:text-primary-600"
          >
            <ArrowLeft className="h-4 w-4" />
            홈으로
          </Link>

          <h1 className="mt-6 text-3xl font-bold text-slate-900">
            {labels.listTitle}
          </h1>
          <p className="mt-2 text-slate-600">{labels.listDescription}</p>

          <div className="mt-8">
            {items.length > 0 ? (
              <div className="divide-y divide-slate-200 rounded-xl bg-white shadow-sm">
                {items.map((item) => (
                  <Link
                    key={item.id}
                    href={`${config.publicPath}/${item.id}`}
                    className="flex items-center justify-between px-6 py-5 transition-colors hover:bg-slate-50"
                  >
                    <div className="flex-1">
                      <h2 className="font-medium text-slate-900">
                        {item.title}
                      </h2>
                      {item.content && (
                        <p className="mt-1 line-clamp-1 text-sm text-slate-500">
                          {item.content}
                        </p>
                      )}
                    </div>
                    <span className="ml-4 shrink-0 text-sm text-slate-400">
                      {formatDateShort(item.date)}
                    </span>
                  </Link>
                ))}
              </div>
            ) : (
              <div className="rounded-xl bg-white py-16 text-center shadow-sm">
                <p className="text-slate-500">{labels.empty}</p>
              </div>
            )}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
