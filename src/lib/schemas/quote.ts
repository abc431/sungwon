import { z } from "zod";

export const QUOTE_STATUSES = [
  "pending",
  "processing",
  "completed",
  "cancelled",
] as const;

export type QuoteStatus = (typeof QUOTE_STATUSES)[number];

export const quoteStatusSchema = z.object({
  status: z.enum(QUOTE_STATUSES, {
    errorMap: () => ({ message: "유효하지 않은 상태값입니다." }),
  }),
});

export const quoteCreateSchema = z.object({
  companyName: z.string().min(1, "회사명을 입력해주세요").max(100),
  contactPerson: z.string().min(1, "담당자명을 입력해주세요").max(50),
  phone: z.string().min(1, "연락처를 입력해주세요").max(20),
  email: z.string().email("올바른 이메일 형식을 입력해주세요"),
  insulationTypeId: z.string().optional().nullable(),
  thickness: z.string().max(50).optional().nullable(),
  width: z.string().max(50).optional().nullable(),
  height: z.string().max(50).optional().nullable(),
  comment: z.string().max(2000).optional().nullable(),
});
