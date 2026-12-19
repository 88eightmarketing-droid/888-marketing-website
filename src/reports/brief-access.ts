// Server-only module: never import from a client component.
import { createHash, timingSafeEqual } from "node:crypto";

/**
 * Private client brief gate. The access code is a share link convenience, not a
 * high-value secret; override it per environment with CLIENT_BRIEF_ACCESS_CODE.
 */
const ACCESS_CODE = process.env.CLIENT_BRIEF_ACCESS_CODE || "rincon2027";
export const BRIEF_COOKIE = "cer_brief";
export const BRIEF_PATH = "/client/carnitas-el-rincon-2027";

function digest(v: string) {
  return createHash("sha256").update(v.trim().toLowerCase()).digest();
}

export function codeMatches(candidate: string | undefined | null): boolean {
  if (!candidate) return false;
  return timingSafeEqual(digest(candidate), digest(ACCESS_CODE));
}

/** Opaque cookie value derived from the code, so the code itself is never stored in the browser. */
export function cookieToken(): string {
  return createHash("sha256").update(`cer-brief:${ACCESS_CODE}`).digest("hex");
}

export function cookieMatches(value: string | undefined): boolean {
  if (!value) return false;
  const a = Buffer.from(value);
  const b = Buffer.from(cookieToken());
  return a.length === b.length && timingSafeEqual(a, b);
}
