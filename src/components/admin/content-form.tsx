"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Loader2, Save } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

interface ContentFormProps {
  contentType: "notices" | "news";
  initialData?: {
    id?: number;
    title: string;
    content: string | null;
    date: string;
  };
}

export function ContentForm({ contentType, initialData }: ContentFormProps) {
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
      title: formData.get("title") as string,
      content: formData.get("content") as string,
      date: formData.get("date") as string,
    };

    try {
      const url = isEditing
        ? `/api/admin/${contentType}/${initialData.id}`
        : `/api/admin/${contentType}`;

      const response = await fetch(url, {
        method: isEditing ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        const result = await response.json();
        throw new Error(result.error || "저장에 실패했습니다.");
      }

      router.push(`/admin/${contentType}`);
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

      <div>
        <label
          htmlFor="title"
          className="mb-2 block text-sm font-medium text-slate-700"
        >
          제목 <span className="text-red-500">*</span>
        </label>
        <Input
          id="title"
          name="title"
          required
          defaultValue={initialData?.title || ""}
          placeholder="제목을 입력하세요"
        />
      </div>

      <div>
        <label
          htmlFor="date"
          className="mb-2 block text-sm font-medium text-slate-700"
        >
          날짜 <span className="text-red-500">*</span>
        </label>
        <Input
          id="date"
          name="date"
          type="date"
          required
          defaultValue={
            initialData?.date || new Date().toISOString().split("T")[0]
          }
        />
      </div>

      <div>
        <label
          htmlFor="content"
          className="mb-2 block text-sm font-medium text-slate-700"
        >
          내용
        </label>
        <Textarea
          id="content"
          name="content"
          rows={10}
          defaultValue={initialData?.content || ""}
          placeholder="내용을 입력하세요"
        />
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
