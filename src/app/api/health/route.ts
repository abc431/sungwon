import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";

export async function GET(request: NextRequest) {
  // Only allow internal access (Docker healthcheck)
  const forwardedFor = request.headers.get("x-forwarded-for");
  const isInternal = !forwardedFor;

  try {
    await prisma.$queryRaw`SELECT 1`;

    if (isInternal) {
      return NextResponse.json({
        status: "healthy",
        timestamp: new Date().toISOString(),
        database: "connected",
      });
    }

    return NextResponse.json({ status: "ok" });
  } catch (error) {
    if (isInternal) {
      return NextResponse.json(
        {
          status: "unhealthy",
          timestamp: new Date().toISOString(),
          database: "disconnected",
          error: error instanceof Error ? error.message : "Unknown error",
        },
        { status: 503 },
      );
    }

    return NextResponse.json({ status: "error" }, { status: 503 });
  }
}
