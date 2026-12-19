import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const alt = "Fiduciary Capital. Know what your goal needs every month.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const dynamic = "force-static";

export default async function Image() {
  const logo = `data:image/png;base64,${await readFile(join(process.cwd(), "public/images/logo-full.png"), "base64")}`;
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#f6faf8", padding: 72 }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={logo} width={379} height={90} alt="" />
        <div style={{ display: "flex", fontSize: 84, lineHeight: 1.05, letterSpacing: -3, color: "#0b1b27", maxWidth: 900 }}>Know what your goal needs every month.</div>
        <svg width="1200" height="260" viewBox="0 0 1200 260" style={{ position: "absolute", left: 0, bottom: 0 }}>
          <path d="M0 255 C500 245 900 190 1200 20 L1200 260 L0 260Z" fill="#1a8f55" fillOpacity="0.18" />
          <path d="M0 255 C500 245 900 190 1200 20" fill="none" stroke="#1a8f55" strokeWidth="6" />
        </svg>
      </div>
    ),
    size,
  );
}
