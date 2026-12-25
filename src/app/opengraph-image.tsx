import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";
import { EIGHT, GAP, STROKE, VIEWBOX } from "@/brand/mark";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "888 Marketing. We build what your business runs on.";

export default async function OpengraphImage() {
  const dir = path.join(process.cwd(), "src/app");
  const [tight, mono, still] = await Promise.all([
    readFile(path.join(dir, "fonts/InterTight-Medium.ttf")),
    readFile(path.join(dir, "fonts/GeistMono-Regular.ttf")),
    readFile(path.join(process.cwd(), "public/showcase/carnitas-desktop.jpg")),
  ]);
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", backgroundColor: "#111311", color: "#f4f1eb", padding: "48px 52px", fontFamily: "Inter Tight" }}>
        <div style={{ width: 543, height: 534, display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <svg width="98" height="52" viewBox={VIEWBOX} fill="none" stroke="#f4f1eb" strokeWidth={STROKE} strokeLinecap="round" strokeLinejoin="round"><path d={EIGHT} /><path d={EIGHT} transform={`translate(${GAP})`} /><path d={EIGHT} transform={`translate(${2 * GAP})`} /></svg>
            <div style={{ fontFamily: "Geist Mono", fontSize: 16, letterSpacing: 2, color: "#b8bcb2" }}>MARKETING</div>
          </div>
          <div style={{ display: "flex", flexDirection: "column", fontSize: 88, lineHeight: 0.95, letterSpacing: -4 }}>
            <div>We build</div><div>what your</div><div>business</div><div style={{ color: "#ff785a" }}>runs on.</div>
          </div>
          <div style={{ fontFamily: "Geist Mono", fontSize: 16, letterSpacing: 1, color: "#b8bcb2" }}>SOFTWARE / WEBSITES / MARKETING</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", width: 553, padding: 9, backgroundColor: "#2b302a", border: "1px solid #73766b", borderRadius: 16 }}>
          <div style={{ display: "flex", color: "#ddddd4", fontFamily: "Geist Mono", justifyContent: "center", fontSize: 13, padding: "7px 0 12px" }}>carnitaselrincon.com</div>
          <img src={`data:image/jpeg;base64,${still.toString("base64")}`} width={533} height={333} style={{ borderRadius: 8, objectFit: "cover" }} alt="" />
        </div>
      </div>
    ),
    { ...size, fonts: [{ name: "Inter Tight", data: tight, style: "normal", weight: 500 }, { name: "Geist Mono", data: mono, style: "normal", weight: 400 }] },
  );
}
