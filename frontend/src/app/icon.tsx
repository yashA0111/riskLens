import { ImageResponse } from "next/og";

export const size = {
  width: 32,
  height: 32,
};
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          borderRadius: "6px",
          background: "linear-gradient(135deg, #6366f1, #22d3ee)",
        }}
      >
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="white"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          {/* Brain icon simplified */}
          <path d="M12 2a4 4 0 0 1 4 4v1a4 4 0 0 1-1 7.87V18a2 2 0 0 1-2 2h-2a2 2 0 0 1-2-2v-3.13A4 4 0 0 1 8 7V6a4 4 0 0 1 4-4z" />
          <path d="M12 2v8" />
          <path d="M8 10h8" />
        </svg>
      </div>
    ),
    { ...size }
  );
}
