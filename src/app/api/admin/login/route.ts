import { NextResponse } from "next/server";
import { ADMIN_COOKIE_NAME, authSuperuser } from "@/lib/pb";

export async function POST(request: Request) {
  try {
    const { email, password } = (await request.json()) as {
      email?: string;
      password?: string;
    };

    const cleanEmail = email?.trim() || "";
    const cleanPassword = password || "";

    if (!cleanEmail || !cleanPassword) {
      return NextResponse.json(
        { error: "Email and password are required" },
        { status: 400 }
      );
    }

    const auth = await authSuperuser(cleanEmail, cleanPassword);

    const isHttps =
      request.headers.get("x-forwarded-proto") === "https" ||
      request.url.startsWith("https://");

    const response = NextResponse.json({
      ok: true,
      email: auth.record?.email || cleanEmail,
    });

    response.cookies.set(ADMIN_COOKIE_NAME, auth.token, {
      httpOnly: true,
      secure: isHttps,
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 24 * 7,
    });

    return response;
  } catch (error) {
    console.error("Admin login failed:", error);
    return NextResponse.json(
      { error: "Invalid superuser email or password" },
      { status: 401 }
    );
  }
}
