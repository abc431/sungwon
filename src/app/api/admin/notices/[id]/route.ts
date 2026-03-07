import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { z } from "zod";
import { authOptions } from "@/lib/auth";
import prisma from "@/lib/prisma";

interface Props {
  params: Promise<{ id: string }>;
}

const noticeSchema = z.object({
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
  const noticeId = parseInt(id, 10);

  try {
    const body = await request.json();
    const validated = noticeSchema.parse(body);

    const notice = await prisma.notice.update({
      where: { id: noticeId },
      data: {
        title: validated.title,
        content: validated.content || null,
        date: new Date(validated.date),
      },
    });

    return NextResponse.json({ success: true, data: notice });
  } catch (error) {
    console.error("Failed to update notice:", error);

    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: error.errors[0].message },
        { status: 400 },
      );
    }

    return NextResponse.json(
      { error: "Failed to update notice" },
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
  const noticeId = parseInt(id, 10);

  try {
    await prisma.notice.delete({
      where: { id: noticeId },
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Failed to delete notice:", error);
    return NextResponse.json(
      { error: "Failed to delete notice" },
      { status: 500 },
    );
  }
}
