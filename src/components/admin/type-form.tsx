"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Loader2, Save } from "lucide-react";
import { Button } from "@/components/ui/button";
import { FormField } from "@/components/ui/form-field";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "@/components/ui/toast";

interface TypeFormProps {
  initialData?: {
    id?: number;
    name: string;
    slug: string | null;
    description: string | null;
    isSeoEnabled: boolean;
    metaTitle: string | null;
    metaDescription: string | null;
    seoKeywords: string | null;
    pageTitle: string | null;
    pageDescription: string | null;
  };
}

export function TypeForm({ initialData }: TypeFormProps) {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const isEditing = !!initialData?.id;

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setIsLoading(true);
    setError(null);

    const formData = new FormData(e.currentTarget);
    const data = {
      name: formData.get("name") as string,
      slug: formData.get("slug") as string,
      description: formData.get("description") as string,
      isSeoEnabled: formData.get("isSeoEnabled") === "on",
      metaTitle: formData.get("metaTitle") as string,
      metaDescription: formData.get("metaDescription") as string,
      seoKeywords: formData.get("seoKeywords") as string,
      pageTitle: formData.get("pageTitle") as string,
      pageDescription: formData.get("pageDescription") as string,
    };

    try {
      const url = isEditing
        ? `/api/admin/types/${initialData.id}`
        : `/api/admin/types`;

      const response = await fetch(url, {
        method: isEditing ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        const result = await response.json();
        throw new Error(result.error || "저장에 실패했습니다.");
      }

      toast(isEditing ? "수정되었습니다." : "저장되었습니다.");
      router.push("/admin/types");
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "오류가 발생했습니다.");
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {error && (
        <div className="rounded-lg bg-red-50 p-4 text-sm text-red-600">
          {error}
        </div>
      )}

      {/* Basic Info */}
      <div className="grid gap-6 sm:grid-cols-2">
        <FormField label="이름" htmlFor="name" required>
          <Input
            id="name"
            name="name"
            required
            defaultValue={initialData?.name || ""}
            placeholder="글라스울"
          />
        </FormField>

        <FormField
          label="슬러그 (URL)"
          htmlFor="slug"
          hint="SEO 페이지 URL에 사용됩니다. (예: /insulation/glass-wool)"
        >
          <Input
            id="slug"
            name="slug"
            defaultValue={initialData?.slug || ""}
            placeholder="glass-wool"
          />
        </FormField>
      </div>

      <FormField label="설명" htmlFor="description">
        <Textarea
          id="description"
          name="description"
          rows={3}
          defaultValue={initialData?.description || ""}
          placeholder="단열재에 대한 간략한 설명"
        />
      </FormField>

      {/* SEO Settings */}
      <div className="border-t pt-6">
        <h3 className="text-lg font-medium text-slate-900">SEO 설정</h3>

        <div className="mt-4">
          <label className="flex items-center gap-3">
            <input
              type="checkbox"
              name="isSeoEnabled"
              defaultChecked={initialData?.isSeoEnabled ?? true}
              className="h-4 w-4 rounded border-slate-300 text-primary-600 focus:ring-primary-500"
            />
            <span className="text-sm font-medium text-slate-700">
              SEO 페이지 활성화
            </span>
          </label>
          <p className="mt-1 ml-7 text-xs text-slate-500">
            활성화하면 /insulation/[slug] URL로 SEO 페이지가 생성됩니다.
          </p>
        </div>

        <div className="mt-4 grid gap-6 sm:grid-cols-2">
          <FormField label="메타 타이틀" htmlFor="metaTitle">
            <Input
              id="metaTitle"
              name="metaTitle"
              defaultValue={initialData?.metaTitle || ""}
              placeholder="글라스울 단열재 | (주)성원기업사"
            />
          </FormField>

          <FormField label="SEO 키워드" htmlFor="seoKeywords">
            <Input
              id="seoKeywords"
              name="seoKeywords"
              defaultValue={initialData?.seoKeywords || ""}
              placeholder="글라스울, 유리섬유단열재, 보온재"
            />
          </FormField>
        </div>

        <FormField label="메타 설명" htmlFor="metaDescription" className="mt-4">
          <Textarea
            id="metaDescription"
            name="metaDescription"
            rows={2}
            defaultValue={initialData?.metaDescription || ""}
            placeholder="검색엔진에 표시될 설명 (160자 이내)"
          />
        </FormField>

        <FormField label="페이지 제목" htmlFor="pageTitle" className="mt-4">
          <Input
            id="pageTitle"
            name="pageTitle"
            defaultValue={initialData?.pageTitle || ""}
            placeholder="글라스울 단열재"
          />
        </FormField>

        <FormField label="페이지 설명" htmlFor="pageDescription" className="mt-4">
          <Textarea
            id="pageDescription"
            name="pageDescription"
            rows={4}
            defaultValue={initialData?.pageDescription || ""}
            placeholder="페이지에 표시될 상세 설명"
          />
        </FormField>
      </div>

      <div className="flex justify-end gap-4">
        <Button type="button" variant="outline" onClick={() => router.back()}>
          취소
        </Button>
        <Button type="submit" disabled={isLoading}>
          {isLoading ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              저장 중...
            </>
          ) : (
            <>
              <Save className="mr-2 h-4 w-4" />
              {isEditing ? "수정" : "저장"}
            </>
          )}
        </Button>
      </div>
    </form>
  );
}
