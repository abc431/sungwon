import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { z } from "zod";
import { authOptions } from "@/lib/auth";
import prisma from "@/lib/prisma";

const noticeSchema = z.object({
  title: z.string().min(1, "제목을 입력해주세요"),
  content: z.string().optional(),
  date: z.string(),
});

export async function POST(request: NextRequest) {
  const session = await getServerSession(authOptions);
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await request.json();
    const validated = noticeSchema.parse(body);

    const notice = await prisma.notice.create({
      data: {
        title: validated.title,
        content: validated.content || null,
        date: new Date(validated.date),
      },
    });

    return NextResponse.json({ success: true, data: notice });
  } catch (error) {
    console.error("Failed to create notice:", error);

    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: error.errors[0].message },
        { status: 400 },
      );
    }

    return NextResponse.json(
      { error: "Failed to create notice" },
      { status: 500 },
    );
  }
}
