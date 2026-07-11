import { z } from "zod";

export const insulationTypeSchema = z.object({
  name: z.string().min(1, "이름을 입력해주세요"),
  slug: z.string().optional(),
  description: z.string().optional(),
  isSeoEnabled: z.boolean().default(true),
  metaTitle: z.string().optional(),
  metaDescription: z.string().optional(),
  seoKeywords: z.string().optional(),
  pageTitle: z.string().optional(),
  pageDescription: z.string().optional(),
});

export type InsulationTypeInput = z.infer<typeof insulationTypeSchema>;

export function toInsulationTypeData(validated: InsulationTypeInput) {
  return {
    name: validated.name,
    slug: validated.slug || null,
    description: validated.description || null,
    isSeoEnabled: validated.isSeoEnabled,
    metaTitle: validated.metaTitle || null,
    metaDescription: validated.metaDescription || null,
    seoKeywords: validated.seoKeywords || null,
    pageTitle: validated.pageTitle || null,
    pageDescription: validated.pageDescription || null,
  };
}
