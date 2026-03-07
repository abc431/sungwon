"use client";

import { useState } from "react";
import { Send, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import type { InsulationType } from "@/types";

interface QuoteFormProps {
  insulationTypes: InsulationType[];
}

export function QuoteForm({ insulationTypes }: QuoteFormProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setIsLoading(true);
    setError(null);

    const formData = new FormData(e.currentTarget);

    // Check honeypot (bot trap)
    const honeypot = formData.get("website");
    if (honeypot) {
      setIsLoading(false);
      return; // Silent fail for bots
    }

    try {
      const response = await fetch("/api/quote", {
        method: "POST",
        body: formData,
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "견적 요청에 실패했습니다.");
      }

      setIsSuccess(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : "오류가 발생했습니다.");
    } finally {
      setIsLoading(false);
    }
  }

  if (isSuccess) {
    return (
      <div className="rounded-xl bg-green-50 p-8 text-center">
        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-green-100">
          <svg
            className="h-8 w-8 text-green-600"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M5 13l4 4L19 7"
            />
          </svg>
        </div>
        <h3 className="text-xl font-semibold text-green-800">
          견적 요청이 완료되었습니다!
        </h3>
        <p className="mt-2 text-green-600">
          담당자가 확인 후 빠른 시일 내에 연락드리겠습니다.
        </p>
        <Button className="mt-6" onClick={() => setIsSuccess(false)}>
          새 견적 요청하기
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {error && (
        <div className="rounded-lg bg-red-50 p-4 text-sm text-red-600">
          {error}
        </div>
      )}

      {/* Honeypot field - hidden from users, visible to bots */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input
          type="text"
          name="website"
          id="website"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        {/* Company Name */}
        <div>
          <label
            htmlFor="companyName"
            className="mb-2 block text-sm font-medium text-slate-700"
          >
            회사명 <span className="text-red-500">*</span>
          </label>
          <Input
            id="companyName"
            name="companyName"
            required
            placeholder="(주)성원기업사"
          />
        </div>

        {/* Contact Person */}
        <div>
          <label
            htmlFor="contactPerson"
            className="mb-2 block text-sm font-medium text-slate-700"
          >
            담당자명 <span className="text-red-500">*</span>
          </label>
          <Input
            id="contactPerson"
            name="contactPerson"
            required
            placeholder="홍길동"
          />
        </div>

        {/* Phone */}
        <div>
          <label
            htmlFor="phone"
            className="mb-2 block text-sm font-medium text-slate-700"
          >
            연락처 <span className="text-red-500">*</span>
          </label>
          <Input
            id="phone"
            name="phone"
            type="tel"
            required
            placeholder="010-1234-5678"
          />
        </div>

        {/* Email */}
        <div>
          <label
            htmlFor="email"
            className="mb-2 block text-sm font-medium text-slate-700"
          >
            이메일 <span className="text-red-500">*</span>
          </label>
          <Input
            id="email"
            name="email"
            type="email"
            required
            placeholder="example@company.com"
          />
        </div>

        {/* Insulation Type */}
        <div>
          <label
            htmlFor="insulationTypeId"
            className="mb-2 block text-sm font-medium text-slate-700"
          >
            단열재 종류
          </label>
          <select
            id="insulationTypeId"
            name="insulationTypeId"
            className="flex h-10 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500"
          >
            <option value="">선택해주세요</option>
            {insulationTypes.map((type) => (
              <option key={type.id} value={type.id}>
                {type.name}
              </option>
            ))}
          </select>
        </div>

        {/* Thickness */}
        <div>
          <label
            htmlFor="thickness"
            className="mb-2 block text-sm font-medium text-slate-700"
          >
            두께 (mm)
          </label>
          <Input id="thickness" name="thickness" placeholder="예: 50mm" />
        </div>

        {/* Width */}
        <div>
          <label
            htmlFor="width"
            className="mb-2 block text-sm font-medium text-slate-700"
          >
            폭 (mm)
          </label>
          <Input id="width" name="width" placeholder="예: 600mm" />
        </div>

        {/* Height */}
        <div>
          <label
            htmlFor="height"
            className="mb-2 block text-sm font-medium text-slate-700"
          >
            길이 (mm)
          </label>
          <Input id="height" name="height" placeholder="예: 1200mm" />
        </div>
      </div>

      {/* File Upload */}
      <div>
        <label
          htmlFor="file"
          className="mb-2 block text-sm font-medium text-slate-700"
        >
          첨부파일 (도면, 사양서 등)
        </label>
        <Input
          id="file"
          name="file"
          type="file"
          accept=".pdf,.doc,.docx,.xls,.xlsx,.dwg,.jpg,.jpeg,.png"
          className="file:mr-4 file:rounded-lg file:border-0 file:bg-primary-50 file:px-4 file:py-2 file:text-sm file:font-medium file:text-primary-700 hover:file:bg-primary-100"
        />
        <p className="mt-1 text-xs text-slate-500">
          최대 50MB, 허용 형식: PDF, DOC, XLS, DWG, JPG, PNG
        </p>
      </div>

      {/* Comment */}
      <div>
        <label
          htmlFor="comment"
          className="mb-2 block text-sm font-medium text-slate-700"
        >
          요청사항
        </label>
        <Textarea
          id="comment"
          name="comment"
          rows={4}
          placeholder="추가 요청사항이나 문의사항을 입력해주세요."
        />
      </div>

      {/* Submit */}
      <Button
        type="submit"
        size="lg"
        className="w-full gap-2"
        disabled={isLoading}
      >
        {isLoading ? (
          <>
            <Loader2 className="h-5 w-5 animate-spin" />
            제출 중...
          </>
        ) : (
          <>
            <Send className="h-5 w-5" />
            견적 요청하기
          </>
        )}
      </Button>

      <p className="text-center text-xs text-slate-500">
        제출하신 정보는 견적 안내 목적으로만 사용됩니다.
      </p>
    </form>
  );
}
