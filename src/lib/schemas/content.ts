import { z } from "zod";

export const contentSchema = z.object({
  title: z.string().min(1, "제목을 입력해주세요"),
  content: z.string().optional(),
  date: z.string(),
});

export type ContentInput = z.infer<typeof contentSchema>;

export function toContentData(validated: ContentInput) {
  return {
    title: validated.title,
    content: validated.content || null,
    date: new Date(validated.date),
  };
}
