import { NextResponse } from "next/server";
import { getLoginUrl } from "@/lib/github";

export const dynamic = "force-dynamic";

export function GET() {
  // random state to check when github sends the user back (prevents CSRF)
  const state = crypto.randomUUID();

  const res = NextResponse.redirect(getLoginUrl(state));
  res.cookies.set("oauth_state", state, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    maxAge: 600,
  });

  return res;
}
