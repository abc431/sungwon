import { NextRequest } from "next/server";
import { writeFile, mkdir } from "fs/promises";
import { join } from "path";
import { randomUUID } from "crypto";
import prisma from "@/lib/prisma";
import { apiOk, apiError, handleApiError } from "@/lib/api/responses";
import { quoteCreateSchema } from "@/lib/schemas/quote";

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

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();

    // Check honeypot
    const honeypot = formData.get("website");
    if (honeypot) {
      // Silent success for bots
      return apiOk();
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
    const validated = quoteCreateSchema.parse(data);

    // Handle file upload
    let filePath: string | null = null;
    const file = formData.get("file") as File | null;

    if (file && file.size > 0) {
      if (file.size > MAX_FILE_SIZE) {
        return apiError("파일 크기는 50MB를 초과할 수 없습니다.", 400);
      }

      if (!ALLOWED_MIME_TYPES.includes(file.type)) {
        return apiError("허용되지 않는 파일 형식입니다.", 400);
      }

      // Create upload directory
      const uploadDir = join(process.cwd(), "public", "uploads", "quotes");
      await mkdir(uploadDir, { recursive: true });

      // 타임스탬프만으로는 동시 업로드 시 충돌 가능 → UUID 결합
      const ext = file.name.split(".").pop() || "bin";
      const filename = `quote_${Date.now()}_${randomUUID()}.${ext}`;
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

    return apiOk({ id: quote.id }, "견적 요청이 접수되었습니다.");
  } catch (error) {
    return handleApiError(error, "견적 요청에 실패했습니다. 다시 시도해주세요.");
  }
}
