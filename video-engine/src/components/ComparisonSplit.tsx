import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { easeOutExpo, springProgress } from "../animations/primitives";

export interface ComparisonSide {
  label: string;
  accentColor: string;
  content: React.ReactNode;
}

export interface ComparisonSplitProps {
  left: ComparisonSide;
  right: ComparisonSide;
  startFrame?: number;
  orientation?: "horizontal" | "vertical";
  bridgeText?: string;
  bridgeColor?: string;
  top?: number;
  height?: number;
}

/**
 * Clean side-by-side or stacked visual contrast container for edutainment comparisons.
 * Sized to keep subjects inside YouTube Shorts / Reels safe zones while reserving room for captions.
 */
export const ComparisonSplit: React.FC<ComparisonSplitProps> = ({
  left,
  right,
  startFrame = 0,
  orientation = "horizontal",
  bridgeText,
  bridgeColor = "#facc15",
  top = 240,
  height = 980,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enter = springProgress(frame, fps, startFrame, 18, 130);
  const dividerProgress = interpolate(frame, [startFrame + 6, startFrame + 24], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOutExpo,
  });

  const isHorizontal = orientation === "horizontal";

  return (
    <div
      style={{
        position: "absolute",
        left: 64,
        right: 120,
        top,
        height,
        display: "flex",
        flexDirection: isHorizontal ? "row" : "column",
        gap: 18,
        alignItems: "stretch",
        opacity: enter,
        transform: `translateY(${(1 - enter) * 24}px)`,
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          flex: 1,
          position: "relative",
          borderRadius: 34,
          background: `radial-gradient(circle at 50% 35%, ${left.accentColor}22, rgba(7, 17, 31, 0.45))`,
          border: `2px solid ${left.accentColor}55`,
          overflow: "hidden",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          padding: 18,
        }}
      >
        <div
          style={{
            position: "absolute",
            top: 22,
            padding: "8px 20px",
            borderRadius: 999,
            background: "rgba(5, 12, 24, 0.72)",
            border: `1.5px solid ${left.accentColor}99`,
            fontFamily: "'Space Grotesk', 'Segoe UI', sans-serif",
            fontSize: 26,
            fontWeight: 700,
            color: left.accentColor,
            letterSpacing: "0.02em",
            textShadow: "0 2px 10px rgba(0,0,0,0.65)",
          }}
        >
          {left.label}
        </div>
        {left.content}
      </div>

      <div
        style={{
          flex: 1,
          position: "relative",
          borderRadius: 34,
          background: `radial-gradient(circle at 50% 35%, ${right.accentColor}22, rgba(7, 17, 31, 0.45))`,
          border: `2px solid ${right.accentColor}55`,
          overflow: "hidden",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          padding: 18,
        }}
      >
        <div
          style={{
            position: "absolute",
            top: 22,
            padding: "8px 20px",
            borderRadius: 999,
            background: "rgba(5, 12, 24, 0.72)",
            border: `1.5px solid ${right.accentColor}99`,
            fontFamily: "'Space Grotesk', 'Segoe UI', sans-serif",
            fontSize: 26,
            fontWeight: 700,
            color: right.accentColor,
            letterSpacing: "0.02em",
            textShadow: "0 2px 10px rgba(0,0,0,0.65)",
          }}
        >
          {right.label}
        </div>
        {right.content}
      </div>

      {bridgeText ? (
        <div
          style={{
            position: "absolute",
            left: "50%",
            top: "50%",
            transform: `translate(-50%, -50%) scale(${dividerProgress})`,
            padding: "10px 22px",
            borderRadius: 999,
            background: "rgba(8, 16, 30, 0.92)",
            border: `2.5px solid ${bridgeColor}`,
            boxShadow: `0 8px 28px rgba(0,0,0,0.55), 0 0 24px ${bridgeColor}44`,
            fontFamily: "'Space Grotesk', 'Segoe UI', sans-serif",
            fontSize: 25,
            fontWeight: 800,
            color: "#ffffff",
            whiteSpace: "nowrap",
          }}
        >
          {bridgeText}
        </div>
      ) : null}
    </div>
  );
};
