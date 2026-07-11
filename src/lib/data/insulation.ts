import { unstable_cache } from "next/cache";
import prisma from "@/lib/prisma";

export const INSULATION_TAG = "insulation-types";

const REVALIDATE_SECONDS = 3600;

export function getInsulationTypes() {
  return unstable_cache(
    () => prisma.insulationType.findMany({ orderBy: { name: "asc" } }),
    ["insulation-types-list"],
    {
      revalidate: REVALIDATE_SECONDS,
      tags: [INSULATION_TAG],
    },
  )();
}

export function getInsulationTypeBySlug(slug: string) {
  return unstable_cache(
    () => prisma.insulationType.findUnique({ where: { slug } }),
    ["insulation-type-by-slug", slug],
    {
      revalidate: REVALIDATE_SECONDS,
      tags: [INSULATION_TAG],
    },
  )();
}
