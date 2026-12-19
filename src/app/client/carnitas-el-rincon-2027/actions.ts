"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { BRIEF_COOKIE, BRIEF_PATH, codeMatches, cookieToken } from "@/reports/brief-access";

export async function unlockBrief(formData: FormData) {
  const code = String(formData.get("code") ?? "");
  const lang = formData.get("lang") === "en" ? "en" : "es";
  if (!codeMatches(code)) redirect(`${BRIEF_PATH}?error=1${lang === "en" ? "&lang=en" : ""}`);
  (await cookies()).set(BRIEF_COOKIE, cookieToken(), {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: BRIEF_PATH,
    maxAge: 60 * 60 * 24 * 30,
  });
  redirect(`${BRIEF_PATH}${lang === "en" ? "?lang=en" : ""}`);
}
