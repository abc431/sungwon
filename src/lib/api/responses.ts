import { NextResponse } from "next/server";
import { z } from "zod";
import type { ApiResponse } from "@/types";

export function apiOk<T>(data?: T, message?: string) {
  const body: ApiResponse<T> = { success: true };
  if (data !== undefined) body.data = data;
  if (message) body.message = message;
  return NextResponse.json(body);
}

export function apiError(error: string, status: number) {
  const body: ApiResponse<never> = { success: false, error };
  return NextResponse.json(body, { status });
}

export function handleApiError(error: unknown, fallbackMessage: string) {
  if (error instanceof z.ZodError) {
    return apiError(error.errors[0].message, 400);
  }
  console.error(fallbackMessage, error);
  return apiError(fallbackMessage, 500);
}

export function parseIdParam(id: string): number | null {
  const parsed = Number(id);
  return Number.isInteger(parsed) && parsed > 0 ? parsed : null;
}
