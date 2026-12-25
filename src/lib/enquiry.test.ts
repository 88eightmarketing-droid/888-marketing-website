import assert from "node:assert/strict";
import test from "node:test";
import { isSameSite, MAX_ENQUIRY_BYTES, parseEnquiry, readEnquiry } from "./enquiry.ts";

const valid = { name: "Client", business: "Example", email: "client@example.com", phone: "", message: "Website" };
test("valid enquiry trims contact fields", () => {
  assert.deepEqual(parseEnquiry({ ...valid, name: " Client " }), { ok: true, enquiry: valid });
});
test("null, arrays and primitives fail safely", () => {
  for (const body of [null, [], "x", 1]) assert.equal(parseEnquiry(body).ok, false);
});
test("reject invalid email and oversized fields", () => {
  assert.equal(parseEnquiry({ ...valid, email: "bad\nemail@foo.com" }).ok, false);
  assert.equal(parseEnquiry({ ...valid, phone: "x".repeat(51) }).ok, false);
  assert.equal(parseEnquiry({ ...valid, business: "foo\r\nbar" }).ok, false);
  assert.equal(parseEnquiry({ ...valid, message: "m".repeat(5001) }).ok, false);
});
test("honeypot fails closed", () => assert.equal(parseEnquiry({ ...valid, website: "spam" }).ok, false));
test("origin defense blocks cross-site and accepts same-origin", () => {
  const req = (origin: string) => new Request("https://888marketing.net/api/contact", { headers: { origin } });
  assert.equal(isSameSite(req("https://888marketing.net")), true);
  assert.equal(isSameSite(req("https://unrelated.example")), false);
  assert.equal(isSameSite(req("null")), false);
});
test("bounded decoder reads valid JSON", async () => {
  const request = new Request("https://888marketing.net/api/contact", { method: "POST", body: JSON.stringify(valid) });
  assert.deepEqual(await readEnquiry(request), valid);
});
test("bounded decoder rejects oversized payload without Content-Length", async () => {
  const request = new Request("https://888marketing.net/api/contact", { method: "POST", body: "X".repeat(MAX_ENQUIRY_BYTES + 1) });
  await assert.rejects(readEnquiry(request), RangeError);
});

test("a well-formed request id is kept, anything else is dropped", () => {
  const base = { name: "A", business: "B", email: "a@b.co", message: "Hi" };
  const id = "3f2504e0-4f89-41d3-9a0c-0305e82c3301";
  const good = parseEnquiry({ ...base, requestId: id.toUpperCase() });
  assert.ok(good.ok && good.enquiry.requestId === id);
  const bad = parseEnquiry({ ...base, requestId: "x\r\ny" });
  assert.ok(bad.ok && !("requestId" in bad.enquiry));
});
