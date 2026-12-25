import { NextResponse } from "next/server";
import { Resend } from "resend";
import { isSameSite, parseEnquiry, readEnquiry } from "@/lib/enquiry";

export const runtime = "nodejs";

export async function POST(request: Request) {
  if (!isSameSite(request)) return NextResponse.json({ error: "Please send your request from our website." }, { status: 403 });
  if (!request.headers.get("content-type")?.toLowerCase().startsWith("application/json")) return NextResponse.json({ error: "Unsupported content type." }, { status: 415 });
  let body: unknown;
  try { body = await readEnquiry(request); }
  catch (cause) {
    return NextResponse.json({ error: cause instanceof RangeError ? "Your message is too long." : "Malformed request." }, { status: cause instanceof RangeError ? 413 : 400 });
  }
  const parsed = parseEnquiry(body);
  if (!parsed.ok) return NextResponse.json({ error: parsed.error }, { status: 400 });
  const { name, business, email, phone, message, requestId } = parsed.enquiry;
  // The same request sent twice keeps one reference and is delivered once.
  const reference = requestId ?? crypto.randomUUID();
  // Do not print names, email addresses, phone numbers or project details to operational logs.
  // Failed requests stay visible and retryable in the visitor's form.
  const failure = (reason: string, status: number, error: string) => {
    console.error("ENQUIRY DELIVERY FAILED", { reference, reason });
    return NextResponse.json({ error }, { status });
  };
  const apiKey = process.env.RESEND_API_KEY, from = process.env.LEAD_FROM_EMAIL, to = process.env.LEAD_TO_EMAIL;
  if (!apiKey || !from || !to) return failure("mail configuration unavailable", 503, "This form cannot send right now. Please contact us directly.");
  try {
    const { data, error } = await new Resend(apiKey).emails.send({
      from, to: [to], replyTo: email,
      subject: `New enquiry — ${business}`,
      text: [`Reference: ${reference}`, `Business: ${business}`, `Name: ${name}`, `Email: ${email}`, `Phone: ${phone || "—"}`, "", message].join("\n"),
    }, { idempotencyKey: `enquiry-${reference}` });
    if (error || !data?.id) return failure("mail provider did not confirm acceptance", 502, "We could not send your message. Please retry.");
    console.info("ENQUIRY ACCEPTED", { reference });
    return NextResponse.json({ ok: true });
  } catch {
    return failure("mail provider request failed", 502, "We could not send your message. Please retry.");
  }
}
