import { getServerSession } from "next-auth";
import type { Session } from "next-auth";
import type { NextResponse } from "next/server";
import { authOptions } from "@/lib/auth";
import { apiError } from "./responses";

type SessionResult =
  | { session: Session; response: null }
  | { session: null; response: NextResponse };

export async function requireAdminSession(): Promise<SessionResult> {
  const session = await getServerSession(authOptions);
  if (!session) {
    return { session: null, response: apiError("인증이 필요합니다.", 401) };
  }
  return { session, response: null };
}
