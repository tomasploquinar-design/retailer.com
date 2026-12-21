import { ImageResponse } from "next/og";

export const alt = "Retailer.com — Store operations agents for independent grocers";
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
          background: "#FFFFFF",
          color: "#0E1424",
        }}
      >
        <div style={{ display: "flex", alignItems: "baseline", fontSize: 44, fontWeight: 700 }}>
          Retailer<span style={{ color: "#FF6B2C", fontSize: 30 }}>.com</span>
        </div>
        <div style={{ fontSize: 64, fontWeight: 700, lineHeight: 1.08, letterSpacing: -2, maxWidth: 980 }}>
          See what the back of your grocery store is costing you.
        </div>
        <div style={{ display: "flex", fontSize: 28, color: "#1D3FCC" }}>
          Ordering · Invoices · Inventory · Payroll · Leases
        </div>
      </div>
    ),
    size,
  );
}
