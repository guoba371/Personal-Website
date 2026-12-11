import { ImageResponse } from "next/og";
import { siteConfig } from "@/lib/site";

export const dynamic = "force-static";

export const alt = `${siteConfig.name} — Building with AI`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "70px 80px", background: "#f7f8f6", color: "#191c1b", fontFamily: "sans-serif" }}>
      <div style={{ display: "flex", alignItems: "center", gap: "16px", fontSize: "25px" }}>
        <div style={{ width: "26px", height: "26px", borderRadius: "50%", border: "2px solid #191c1b", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <div style={{ width: "9px", height: "9px", borderRadius: "50%", background: "#496b82" }} />
        </div>
        {siteConfig.name}
      </div>
      <div style={{ display: "flex", flexDirection: "column", fontSize: "82px", fontWeight: 500, letterSpacing: "-4px", lineHeight: 1.1 }}>
        <span>Building with AI.</span>
        <span style={{ color: "#69716d" }}>Learning in public.</span>
      </div>
      <div style={{ display: "flex", fontSize: "22px", color: "#69716d" }}>做真实的东西，记录真实的过程。</div>
    </div>,
    size,
  );
}
