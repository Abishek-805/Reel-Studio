import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { springProgress } from "../animations/primitives";

export interface MagnifierLensProps {
  cx: number;
  cy: number;
  radius: number;
  startFrame?: number;
  ringColor?: string;
  targetX?: number;
  targetY?: number;
  caption?: string;
  children: React.ReactNode;
}

/**
 * Circular optical magnifier lens with optional pointer tether to reveal microscopic or hidden mechanisms.
 */
export const MagnifierLens: React.FC<MagnifierLensProps> = ({
  cx,
  cy,
  radius,
  startFrame = 0,
  ringColor = "#38bdf8",
  targetX,
  targetY,
  caption,
  children,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const scale = springProgress(frame, fps, startFrame, 16, 145);
  const size = radius * 2;
  const clipId = `lens-clip-${Math.round(cx)}-${Math.round(cy)}-${Math.round(radius)}`;

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        pointerEvents: "none",
      }}
    >
      {typeof targetX === "number" && typeof targetY === "number" ? (
        <svg
          width={1080}
          height={1920}
          viewBox="0 0 1080 1920"
          style={{ position: "absolute", inset: 0, opacity: scale }}
        >
          <line
            x1={targetX}
            y1={targetY}
            x2={cx}
            y2={cy}
            stroke={ringColor}
            strokeWidth={4}
            strokeDasharray="10 10"
            strokeLinecap="round"
            opacity={0.75}
          />
          <circle cx={targetX} cy={targetY} r={10} fill={ringColor} />
        </svg>
      ) : null}

      <div
        style={{
          position: "absolute",
          left: cx - radius,
          top: cy - radius,
          width: size,
          height: size,
          borderRadius: "50%",
          overflow: "hidden",
          transform: `scale(${scale})`,
          boxShadow: `0 20px 55px rgba(0,0,0,0.65), 0 0 36px ${ringColor}55, inset 0 0 28px rgba(255,255,255,0.16)`,
          border: `5px solid ${ringColor}`,
          background: "rgba(5, 12, 26, 0.92)",
          clipPath: `circle(${radius}px at 50% 50%)`,
        }}
        data-clip-id={clipId}
      >
        {children}

        <div
          style={{
            position: "absolute",
            left: "12%",
            top: "8%",
            width: "44%",
            height: "18%",
            borderRadius: "50%",
            background:
              "linear-gradient(180deg, rgba(255,255,255,0.28) 0%, rgba(255,255,255,0) 100%)",
            transform: "rotate(-18deg)",
          }}
        />
      </div>

      {caption ? (
        <div
          style={{
            position: "absolute",
            left: Math.max(72, cx - radius - 20),
            top: cy + radius + 18,
            width: Math.min(820, size + 40),
            textAlign: "center",
            opacity: scale,
            fontFamily: "'Space Grotesk', 'Segoe UI', sans-serif",
            fontSize: 27,
            fontWeight: 700,
            color: "#f8fafc",
            textShadow: "0 3px 14px rgba(0,0,0,0.85)",
          }}
        >
          {caption}
        </div>
      ) : null}
    </div>
  );
};
