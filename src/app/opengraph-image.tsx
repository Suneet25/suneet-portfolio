import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { site } from "@/data/site";

// The preview card shown when the site is shared on LinkedIn, WhatsApp, Slack, X, etc.
export const alt = site.name;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  const avatar = await readFile(join(process.cwd(), "public", site.avatar));
  const avatarSrc = `data:image/jpeg;base64,${avatar.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "0 96px",
          background: "#161616",
          color: "#f4f4f5",
          fontFamily: "sans-serif",
        }}
      >
        <img src={avatarSrc} width={140} height={140} style={{ borderRadius: 999 }} alt="" />
        <div style={{ marginTop: 48, fontSize: 76, fontWeight: 700, letterSpacing: -2 }}>{site.name}</div>
        <div style={{ marginTop: 16, fontSize: 36, color: "#a1a1aa" }}>{site.headline}</div>
        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            bottom: 0,
            height: 12,
            background: "linear-gradient(90deg, #f87171, #fbbf24)",
          }}
        />
      </div>
    ),
    size,
  );
}
