import { ImageResponse } from "next/og";

export const dynamic = "force-dynamic"; // never prerender
export const revalidate = 0;            // disable caching
export const runtime = "edge";          // required for OG

export function GET() {
  return new ImageResponse(
    (
      <div
        style={{
          display: "flex",
          height: "100%",
          width: "100%",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "white",
          fontSize: 40,
        }}
      >
        OG Image Working
      </div>
    ),
    {
      width: 1200,
      height: 630,
    }
  );
}
