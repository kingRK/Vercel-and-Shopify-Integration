import { JSX } from "react";

export const dynamic = "force-static";

export default function NotFound(): JSX.Element {
  return (
    <div
      style={{
        width: "100%",
        height: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <h1 style={{ fontSize: "2rem", fontWeight: "bold" }}>Page Not Found</h1>
    </div>
  );
}
