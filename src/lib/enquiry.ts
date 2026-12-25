/** Public input validation, independent of the mail provider. */
export const MAX_ENQUIRY_BYTES = 24_000;

type Enquiry = { name: string; business: string; email: string; phone: string; message: string; requestId?: string };
type Parsed = { ok: true; enquiry: Enquiry } | { ok: false; error: string };

/** Cap actual stream bytes, not only the client-controlled Content-Length. */
export async function readEnquiry(request: Request): Promise<unknown> {
  const declared = Number(request.headers.get("content-length") ?? "0");
  if (Number.isFinite(declared) && declared > MAX_ENQUIRY_BYTES) throw new RangeError("Request is too large.");
  if (!request.body) throw new SyntaxError("Empty request.");
  const reader = request.body.getReader();
  const decoder = new TextDecoder("utf-8", { fatal: true });
  let count = 0, raw = "";
  try {
    while (true) {
      const { value, done } = await reader.read();
      if (done) break;
      count += value.byteLength;
      if (count > MAX_ENQUIRY_BYTES) {
        await reader.cancel();
        throw new RangeError("Request is too large.");
      }
      raw += decoder.decode(value, { stream: true });
    }
    raw += decoder.decode();
    return JSON.parse(raw);
  } finally {
    reader.releaseLock();
  }
}

function field(value: unknown, max: number): string | null {
  if (typeof value !== "string") return null;
  const trimmed = value.trim();
  return trimmed && trimmed.length <= max ? trimmed : null;
}

export function parseEnquiry(body: unknown): Parsed {
  if (body === null || typeof body !== "object" || Array.isArray(body)) return { ok: false, error: "Malformed request." };
  const input = body as Record<string, unknown>;
  if (input.website !== undefined && input.website !== "") return { ok: false, error: "This request could not be accepted." };
  const name = field(input.name, 200), business = field(input.business, 300), email = field(input.email, 320), message = field(input.message, 5000);
  const phone = input.phone === undefined || input.phone === "" ? "" : field(input.phone, 50);
  if (!name || !business || !email || !message || phone === null) return { ok: false, error: "Please enter a name, business, valid email and project description." };
  if (!/^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(email) || /[\r\n]/.test(name + business + phone)) return { ok: false, error: "Please check your contact information." };
  // Optional id from the form: the mail provider uses it to drop a repeat of the same request.
  const requestId = typeof input.requestId === "string" && /^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i.test(input.requestId) ? input.requestId.toLowerCase() : undefined;
  return { ok: true, enquiry: { name, business, email, phone, message, ...(requestId ? { requestId } : {}) } };
}

/** Browser-origin defense; non-browser callers still require validated input. */
export function isSameSite(request: Request): boolean {
  if (request.headers.get("sec-fetch-site") === "cross-site") return false;
  const origin = request.headers.get("origin");
  if (!origin) return true;
  try {
    return new URL(origin).origin === new URL(request.url).origin;
  } catch { return false; }
}
