"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { BRIEF_COOKIE, codeMatches, cookieToken } from "@/reports/brief-access";
import { ROADMAP_PATH } from "@/reports/allergen-roadmap-data";

export async function unlockRoadmap(formData: FormData) {
  const code = String(formData.get("code") ?? "");
  const lang = formData.get("lang") === "en" ? "en" : "es";
  if (!codeMatches(code)) redirect(`${ROADMAP_PATH}?error=1${lang === "en" ? "&lang=en" : ""}`);
  (await cookies()).set(BRIEF_COOKIE, cookieToken(), {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: ROADMAP_PATH,
    maxAge: 60 * 60 * 24 * 30,
  });
  redirect(`${ROADMAP_PATH}${lang === "en" ? "?lang=en" : ""}`);
}
