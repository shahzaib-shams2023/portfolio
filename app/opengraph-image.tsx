import { ImageResponse } from "next/og";

export const alt =
  "Shahzaib Shams — Senior Full-Stack Engineer. Scalable systems, interactive craft.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#fff4df",
          color: "#2a2140",
          padding: "64px 72px",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            right: -160,
            top: -120,
            width: 620,
            height: 620,
            borderRadius: "50%",
            background:
              "radial-gradient(circle, rgba(255,210,63,0.55) 0%, rgba(255,210,63,0) 68%)",
          }}
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage:
              "linear-gradient(to right, rgba(42,33,64,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(42,33,64,0.06) 1px, transparent 1px)",
            backgroundSize: "92px 92px",
            opacity: 0.7,
          }}
        />
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div
            style={{
              width: 52,
              height: 52,
              borderRadius: 16,
              border: "3px solid #2a2140",
              background: "#ff6b4a",
              color: "#2a2140",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontFamily: "monospace",
              fontSize: 20,
              letterSpacing: "-1px",
            }}
          >
            SS
          </div>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              fontFamily: "monospace",
              fontSize: 14,
              letterSpacing: "3px",
              textTransform: "uppercase",
              color: "#564a70",
            }}
          >
            <span>Portfolio / 2026</span>
            <span style={{ color: "#7d7392", fontSize: 11 }}>Karachi, Pakistan</span>
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 16,
              fontFamily: "monospace",
              fontSize: 15,
              letterSpacing: "4px",
              textTransform: "uppercase",
              color: "#ff6b4a",
            }}
          >
            <span style={{ width: 44, height: 3, background: "#ff6b4a" }} />
            Senior Full-Stack Engineer
          </div>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              fontSize: 132,
              lineHeight: 0.86,
              letterSpacing: "-7px",
              fontWeight: 700,
            }}
          >
            <span>Shahzaib</span>
            <span>Shams.</span>
          </div>
          <div
            style={{
              maxWidth: 760,
              fontSize: 24,
              lineHeight: 1.4,
              color: "#564a70",
            }}
          >
            Scalable systems. Interactive craft. High-performance software from 3D
            frontends to enterprise backends.
          </div>
        </div>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "2px solid rgba(42,33,64,0.18)",
            paddingTop: 22,
            fontFamily: "monospace",
            fontSize: 12,
            letterSpacing: "2px",
            textTransform: "uppercase",
            color: "#7d7392",
          }}
        >
          <span>React · Next.js · Three.js · Node.js · Spring Boot</span>
          <div style={{ display: "flex", gap: 6 }}>
            {["#ff6b4a", "#5b6dff", "#ffd23f", "#ff85c0"].map((color) => (
              <span
                key={color}
                style={{ width: 26, height: 8, borderRadius: 4, background: color }}
              />
            ))}
          </div>
        </div>
      </div>
    ),
    { ...size },
  );
}
