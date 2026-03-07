import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { z } from "zod";
import { authOptions } from "@/lib/auth";
import prisma from "@/lib/prisma";

interface Props {
  params: Promise<{ id: string }>;
}

const newsSchema = z.object({
  title: z.string().min(1, "제목을 입력해주세요"),
  content: z.string().optional(),
  date: z.string(),
});

export async function PUT(request: NextRequest, { params }: Props) {
  const session = await getServerSession(authOptions);
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await params;
  const newsId = parseInt(id, 10);

  try {
    const body = await request.json();
    const validated = newsSchema.parse(body);

    const news = await prisma.news.update({
      where: { id: newsId },
      data: {
        title: validated.title,
        content: validated.content || null,
        date: new Date(validated.date),
      },
    });

    return NextResponse.json({ success: true, data: news });
  } catch (error) {
    console.error("Failed to update news:", error);

    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: error.errors[0].message },
        { status: 400 },
      );
    }

    return NextResponse.json(
      { error: "Failed to update news" },
      { status: 500 },
    );
  }
}

export async function DELETE(request: NextRequest, { params }: Props) {
  const session = await getServerSession(authOptions);
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await params;
  const newsId = parseInt(id, 10);

  try {
    await prisma.news.delete({
      where: { id: newsId },
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Failed to delete news:", error);
    return NextResponse.json(
      { error: "Failed to delete news" },
      { status: 500 },
    );
  }
}
