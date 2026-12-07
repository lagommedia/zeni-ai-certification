import { NextRequest, NextResponse } from "next/server";
import { cookies } from "next/headers";
import { prisma } from "@/lib/prisma";
import { createSession } from "@/lib/auth";
import {
  ALLOWED_GOOGLE_DOMAIN,
  exchangeGoogleAuthCode,
  OAUTH_STATE_COOKIE,
} from "@/lib/google-auth";
import { decideSignIn } from "@/lib/sign-in-policy";

export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;
  const code = searchParams.get("code");
  const state = searchParams.get("state");
  const oauthError = searchParams.get("error");

  const store = await cookies();
  const expectedState = store.get(OAUTH_STATE_COOKIE)?.value;
  store.delete(OAUTH_STATE_COOKIE);

  if (oauthError || !code || !state || !expectedState || state !== expectedState) {
    return NextResponse.redirect(new URL("/login?error=oauth", request.url));
  }

  const redirectUri = new URL("/api/auth/google/callback", request.url).toString();

  let profile;
  try {
    profile = await exchangeGoogleAuthCode({ code, redirectUri });
  } catch {
    return NextResponse.redirect(new URL("/login?error=oauth", request.url));
  }

  // Exact matches only: added users are stored lowercase, while older rows may
  // carry Google's original casing.
  const existing =
    (await prisma.user.findUnique({ where: { email: profile.email.toLowerCase() } })) ??
    (await prisma.user.findUnique({ where: { email: profile.email } }));

  const decision = decideSignIn({
    email: profile.email,
    emailVerified: profile.email_verified,
    allowedDomain: ALLOWED_GOOGLE_DOMAIN,
    existing,
  });
  if (decision.action === "reject") {
    return NextResponse.redirect(new URL(`/login?error=${decision.reason}`, request.url));
  }

  const user =
    existing ?? (await prisma.user.create({ data: { name: profile.name, email: profile.email } }));

  await createSession(user.id, user.role);
  return NextResponse.redirect(new URL("/courses", request.url));
}
