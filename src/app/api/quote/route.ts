import { NextRequest, NextResponse } from "next/server";
import { writeFile, mkdir } from "fs/promises";
import { join } from "path";
import { z } from "zod";
import prisma from "@/lib/prisma";

const MAX_FILE_SIZE = 50 * 1024 * 1024; // 50MB
const ALLOWED_MIME_TYPES = [
  "application/pdf",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  "application/vnd.ms-excel",
  "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  "image/jpeg",
  "image/png",
  "application/octet-stream", // for .dwg files
];

const quoteSchema = z.object({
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

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();

    // Check honeypot
    const honeypot = formData.get("website");
    if (honeypot) {
      // Silent success for bots
      return NextResponse.json({ success: true });
    }

    // Extract form fields
    const data = {
      companyName: formData.get("companyName") as string,
      contactPerson: formData.get("contactPerson") as string,
      phone: formData.get("phone") as string,
      email: formData.get("email") as string,
      insulationTypeId: formData.get("insulationTypeId") as string | null,
      thickness: formData.get("thickness") as string | null,
      width: formData.get("width") as string | null,
      height: formData.get("height") as string | null,
      comment: formData.get("comment") as string | null,
    };

    // Validate
    const validated = quoteSchema.parse(data);

    // Handle file upload
    let filePath: string | null = null;
    const file = formData.get("file") as File | null;

    if (file && file.size > 0) {
      // Validate file size
      if (file.size > MAX_FILE_SIZE) {
        return NextResponse.json(
          { success: false, error: "파일 크기는 50MB를 초과할 수 없습니다." },
          { status: 400 },
        );
      }

      // Validate MIME type
      if (!ALLOWED_MIME_TYPES.includes(file.type)) {
        return NextResponse.json(
          { success: false, error: "허용되지 않는 파일 형식입니다." },
          { status: 400 },
        );
      }

      // Create upload directory
      const uploadDir = join(process.cwd(), "public", "uploads", "quotes");
      await mkdir(uploadDir, { recursive: true });

      // Generate unique filename
      const timestamp = Date.now();
      const ext = file.name.split(".").pop() || "bin";
      const filename = `quote_${timestamp}.${ext}`;
      const filepath = join(uploadDir, filename);

      // Save file
      const bytes = await file.arrayBuffer();
      const buffer = Buffer.from(bytes);
      await writeFile(filepath, buffer);

      filePath = `/uploads/quotes/${filename}`;
    }

    // Create quote in database
    const quote = await prisma.quote.create({
      data: {
        companyName: validated.companyName,
        contactPerson: validated.contactPerson,
        phone: validated.phone,
        email: validated.email,
        insulationTypeId: validated.insulationTypeId
          ? parseInt(validated.insulationTypeId, 10)
          : null,
        thickness: validated.thickness || null,
        width: validated.width || null,
        height: validated.height || null,
        filePath,
        comment: validated.comment || null,
        status: "pending",
      },
    });

    return NextResponse.json({
      success: true,
      data: { id: quote.id },
      message: "견적 요청이 접수되었습니다.",
    });
  } catch (error) {
    console.error("Quote submission error:", error);

    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { success: false, error: error.errors[0].message },
        { status: 400 },
      );
    }

    return NextResponse.json(
      { success: false, error: "견적 요청에 실패했습니다. 다시 시도해주세요." },
      { status: 500 },
    );
  }
}
