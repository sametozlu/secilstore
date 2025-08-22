import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  const { username, password } = await req.json();

  // Very simple mock auth: any non-empty pair passes
  if (!username || !password) {
    return NextResponse.json({ status: 401, message: "Unauthorized", data: null }, { status: 401 });
  }

  return NextResponse.json({
    status: 200,
    message: null,
    data: {
      accessToken: "mock-access-token",
      refreshToken: "mock-refresh-token",
      expiresIn: 60 * 60, // 1 hour
      refreshExpiresIn: 60 * 60 * 24,
      tokenType: "Bearer" as const,
    },
  });
}


