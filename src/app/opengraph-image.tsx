import { ImageResponse } from "next/og";
import { name } from "@/lib/seo/site";
export const alt = "Axion Finance — Quanto sobra no fim do mês?";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    <div
      tw="flex flex-col justify-center w-full h-full px-24"
      style={{ backgroundColor: "#0e0f11", color: "#f1f5f3", fontSize: 100 }}
    >
      <div tw="flex mb-16" style={{ color: "#50cf89", fontSize: 46 }}>
        {name}
      </div>
      <div>Quanto sobra</div>
      <div style={{ color: "#50cf89" }}>no fim do mês?</div>
    </div>,
    size,
  );
}
