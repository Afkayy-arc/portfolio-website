import { ImageResponse } from "next/og";
import { personalInfo } from "@/constants/data";

export const alt = personalInfo.headline;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const hills = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630"><circle cx="985" cy="330" r="62" fill="#ffe0a3"/><path d="M0 460 170 345l130 80 160-110 180 120 170-95 190 85 200-105v310H0z" fill="#b77591"/><path d="M0 525 210 425l190 85 220-115 210 105 370-90v220H0z" fill="#81507e"/><path d="M0 580 260 500l300 70 330-85 310 80v65H0z" fill="#2c2140"/></svg>`;

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", padding: 72, color: "#fff", backgroundImage: `url("data:image/svg+xml,${encodeURIComponent(hills)}"), linear-gradient(#46407f, #ffb27a)` }}>
        <div style={{ fontSize: 66, fontWeight: 600, letterSpacing: -2, lineHeight: 1.1, maxWidth: 940 }}>{personalInfo.headline}</div>
      </div>
    ),
    size
  );
}
