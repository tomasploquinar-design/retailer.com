import { ImageResponse } from "next/og";

export const alt = "Retailer.com — Store operations for independent grocers";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 80,
          background: "#F6F5F2",
          color: "#0E1424",
        }}
      >
        <div style={{ display: "flex", alignItems: "baseline", fontSize: 44, fontWeight: 700 }}>
          Retailer<span style={{ color: "#FF6B2C", fontSize: 30 }}>.com</span>
        </div>
        <div style={{ fontSize: 64, fontWeight: 700, lineHeight: 1.08, letterSpacing: -2, maxWidth: 980 }}>
          Store operations for independent grocers.
        </div>
        <div style={{ display: "flex", fontSize: 28, color: "#1D3FCC" }}>
          Counting · Invoices · Vendors · Pricing · Payables · Cost
        </div>
      </div>
    ),
    size,
  );
}
