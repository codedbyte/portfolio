import { ImageResponse } from "next/og";
import { siteConfig } from "@/content/site";

export const alt = `${siteConfig.name} | ${siteConfig.role}`;
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default async function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#080808",
          color: "#f4f1ec",
          padding: "46px 56px 50px",
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            right: "-10%",
            top: "-35%",
            width: "70%",
            height: "100%",
            display: "flex",
            background:
              "radial-gradient(circle, rgba(232,93,4,0.45) 0%, rgba(8,8,8,0) 66%)",
          }}
        />

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            fontSize: 15,
            letterSpacing: "0.22em",
            textTransform: "uppercase",
          }}
        >
          <span style={{ fontWeight: 800, letterSpacing: "0.14em" }}>
            {siteConfig.firstName}
          </span>
          <span style={{ color: "rgba(244,241,236,0.6)" }}>
            {siteConfig.city} ({siteConfig.country}) · 03:15
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 14,
              fontSize: 15,
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              color: "#e85d04",
              marginBottom: 18,
            }}
          >
            <span
              style={{
                display: "flex",
                width: 10,
                height: 10,
                background: "#e85d04",
              }}
            />
            {siteConfig.role}
          </div>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              fontSize: 168,
              fontWeight: 800,
              lineHeight: 0.82,
              letterSpacing: "-0.06em",
              textTransform: "uppercase",
            }}
          >
            <span>{siteConfig.firstName}</span>
            <span>{siteConfig.lastName}</span>
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(244,241,236,0.22)",
            paddingTop: 18,
            fontSize: 15,
            letterSpacing: "0.18em",
            textTransform: "uppercase",
            color: "rgba(244,241,236,0.62)",
          }}
        >
          <span>{siteConfig.email}</span>
          <span>{siteConfig.url.replace("https://", "")}</span>
        </div>
      </div>
    ),
    {
      ...size,
    },
  );
}
