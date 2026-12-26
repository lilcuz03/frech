import { ImageResponse } from "next/og";

export const alt =
  "TtFRECH Renovators & Investments - builders in Durban, KwaZulu-Natal";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/* Branded share card generated at build time (1200x630). Swap for a real
   project photo later by deleting this file and adding opengraph-image.jpg. */
export default function Image() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: 72,
        color: "#ffffff",
        fontFamily: "sans-serif",
        backgroundImage:
          "linear-gradient(160deg, #050a1c 0%, #0a1230 55%, #1a2a5c 100%)",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
        <div
          style={{
            width: 64,
            height: 64,
            borderRadius: 16,
            backgroundImage:
              "linear-gradient(135deg, #1f5f8f 0%, #26397a 50%, #b8944a 100%)",
          }}
        />
        <div style={{ fontSize: 44, fontWeight: 800, letterSpacing: -1 }}>
          TtFRECH
        </div>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
        <div
          style={{
            fontSize: 84,
            fontWeight: 800,
            lineHeight: 1.05,
            letterSpacing: -2,
            maxWidth: 980,
          }}
        >
          Builders in Durban and KwaZulu-Natal
        </div>
        <div style={{ fontSize: 34, color: "#d3b062" }}>
          Building, renovations, roofing and landscaping
        </div>
      </div>

      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          fontSize: 28,
          color: "#b3b9c6",
        }}
      >
        <div>Free quotes</div>
        <div>ttfrech.co.za</div>
      </div>
    </div>,
    { ...size },
  );
}
