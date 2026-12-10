import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import {
  drawPathOffset,
  fadeWindow,
  springProgress,
  waveCycle,
} from "../animations/primitives";

export interface AnatomicalCalloutProps {
  /** Target point on the SVG canvas (1080x1920) */
  anchorX: number;
  anchorY: number;
  /** Top-left X and Y of the callout card (keep within x: 70..560, y: 240..1400) */
  cardX: number;
  cardY: number;
  cardWidth?: number;
  title: string;
  subtitle: string;
  startFrame: number;
  endFrame: number;
  accentColor?: string;
}

export const AnatomicalCallout: React.FC<AnatomicalCalloutProps> = ({
  anchorX,
  anchorY,
  cardX,
  cardY,
  cardWidth = 340,
  title,
  subtitle,
  startFrame,
  endFrame,
  accentColor = "#facc15",
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  if (frame < startFrame || frame > endFrame) {
    return null;
  }

  const opacity = fadeWindow(frame, startFrame, endFrame, 8, 8);
  const pop = springProgress(frame, fps, startFrame, 16, 170);
  const pulse = 1 + 0.18 * waveCycle(frame, 24);

  const clampedCardX = Math.max(70, Math.min(890 - cardWidth, cardX));
  const cardCenterX = clampedCardX + cardWidth / 2;
  const connectX = anchorX >= cardCenterX ? clampedCardX + cardWidth : clampedCardX;
  const connectY = cardY + 46;
  const elbowX = anchorX + (connectX - anchorX) * 0.45;
  const lineLength = Math.ceil(
    Math.hypot(elbowX - anchorX, connectY - anchorY) + Math.abs(connectX - elbowX) + 20
  );
  const dashOffset = drawPathOffset(frame, startFrame, 16, lineLength);

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        pointerEvents: "none",
        opacity,
      }}
    >
      <svg
        width={1080}
        height={1920}
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0 }}
      >
        <circle
          cx={anchorX}
          cy={anchorY}
          r={16 * pulse}
          fill="none"
          stroke={accentColor}
          strokeWidth={2.5}
          strokeOpacity={0.55}
        />
        <circle cx={anchorX} cy={anchorY} r={6} fill={accentColor} />
        <path
          d={`M ${anchorX} ${anchorY} L ${elbowX} ${connectY} L ${connectX} ${connectY}`}
          fill="none"
          stroke={accentColor}
          strokeWidth={3}
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeDasharray={lineLength}
          strokeDashoffset={dashOffset}
        />
      </svg>

      <div
        style={{
          position: "absolute",
          left: clampedCardX,
          top: cardY,
          width: cardWidth,
          backgroundColor: "rgba(7, 19, 28, 0.9)",
          border: `2px solid ${accentColor}`,
          borderRadius: 14,
          padding: "13px 18px",
          boxShadow: "0 12px 30px rgba(0, 0, 0, 0.55)",
          scale: 0.9 + 0.1 * pop,
        }}
      >
        <div
          style={{
            fontFamily: "system-ui, -apple-system, Segoe UI, sans-serif",
            fontSize: 24,
            fontWeight: 800,
            letterSpacing: "0.05em",
            color: accentColor,
            textTransform: "uppercase",
          }}
        >
          {title}
        </div>
        <div
          style={{
            marginTop: 5,
            fontFamily: "system-ui, -apple-system, Segoe UI, sans-serif",
            fontSize: 22,
            fontWeight: 500,
            color: "#e2e8f0",
            lineHeight: 1.25,
          }}
        >
          {subtitle}
        </div>
      </div>
    </div>
  );
};
