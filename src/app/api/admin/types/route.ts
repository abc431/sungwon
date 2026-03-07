import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { z } from "zod";
import { authOptions } from "@/lib/auth";
import prisma from "@/lib/prisma";

const typeSchema = z.object({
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

export async function POST(request: NextRequest) {
  const session = await getServerSession(authOptions);
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await request.json();
    const validated = typeSchema.parse(body);

    const type = await prisma.insulationType.create({
      data: {
        name: validated.name,
        slug: validated.slug || null,
        description: validated.description || null,
        isSeoEnabled: validated.isSeoEnabled,
        metaTitle: validated.metaTitle || null,
        metaDescription: validated.metaDescription || null,
        seoKeywords: validated.seoKeywords || null,
        pageTitle: validated.pageTitle || null,
        pageDescription: validated.pageDescription || null,
      },
    });

    return NextResponse.json({ success: true, data: type });
  } catch (error) {
    console.error("Failed to create type:", error);

    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: error.errors[0].message },
        { status: 400 },
      );
    }

    return NextResponse.json(
      { error: "Failed to create type" },
      { status: 500 },
    );
  }
}
