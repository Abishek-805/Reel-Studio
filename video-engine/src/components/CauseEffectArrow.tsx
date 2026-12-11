import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { easeOutExpo } from "../animations/primitives";

export interface CauseEffectArrowProps {
  fromX: number;
  fromY: number;
  toX: number;
  toY: number;
  ctrlX?: number;
  ctrlY?: number;
  color?: string;
  strokeWidth?: number;
  startFrame?: number;
  durationFrames?: number;
  label?: string;
  labelOffsetY?: number;
  pulseSpeed?: number;
}

/**
 * Animated quadratic cause-and-effect arrow with directional flow pulse and legible short label.
 */
export const CauseEffectArrow: React.FC<CauseEffectArrowProps> = ({
  fromX,
  fromY,
  toX,
  toY,
  ctrlX,
  ctrlY,
  color = "#f97316",
  strokeWidth = 7,
  startFrame = 0,
  durationFrames = 20,
  label,
  labelOffsetY = -28,
  pulseSpeed = 0.045,
}) => {
  const frame = useCurrentFrame();

  const mx = typeof ctrlX === "number" ? ctrlX : (fromX + toX) * 0.5;
  const my = typeof ctrlY === "number" ? ctrlY : Math.min(fromY, toY) - 65;

  const progress = interpolate(frame, [startFrame, startFrame + durationFrames], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOutExpo,
  });

  const approxLen = Math.hypot(mx - fromX, my - fromY) + Math.hypot(toX - mx, toY - my) + 20;
  const dashOffset = approxLen * (1 - progress);

  const angle = Math.atan2(toY - my, toX - mx);
  const headSize = strokeWidth * 2.3;
  const ax1 = toX - headSize * Math.cos(angle - Math.PI / 6);
  const ay1 = toY - headSize * Math.sin(angle - Math.PI / 6);
  const ax2 = toX - headSize * Math.cos(angle + Math.PI / 6);
  const ay2 = toY - headSize * Math.sin(angle + Math.PI / 6);

  const pulseT = ((frame - startFrame) * pulseSpeed) % 1;
  const clampedT = Math.max(0, Math.min(1, pulseT));
  const inv = 1 - clampedT;
  const px = inv * inv * fromX + 2 * inv * clampedT * mx + clampedT * clampedT * toX;
  const py = inv * inv * fromY + 2 * inv * clampedT * my + clampedT * clampedT * toY;

  const labelX = 0.25 * fromX + 0.5 * mx + 0.25 * toX;
  const labelY = 0.25 * fromY + 0.5 * my + 0.25 * toY + labelOffsetY;

  return (
    <svg
      width={1080}
      height={1920}
      viewBox="0 0 1080 1920"
      style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
    >
      <path
        d={`M ${fromX} ${fromY} Q ${mx} ${my} ${toX} ${toY}`}
        fill="none"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeDasharray={approxLen}
        strokeDashoffset={dashOffset}
        opacity={0.92}
      />

      {progress > 0.72 ? (
        <polygon
          points={`${toX},${toY} ${ax1},${ay1} ${ax2},${ay2}`}
          fill={color}
          opacity={Math.min(1, (progress - 0.72) / 0.28)}
        />
      ) : null}

      {progress >= 0.85 ? (
        <circle cx={px} cy={py} r={strokeWidth * 1.15} fill="#ffffff" opacity={0.85} />
      ) : null}

      {label && progress > 0.25 ? (
        <text
          x={labelX}
          y={labelY}
          textAnchor="middle"
          fill="#f8fafc"
          fontFamily="'Space Grotesk', 'Segoe UI', sans-serif"
          fontSize={26}
          fontWeight={800}
          opacity={Math.min(1, (progress - 0.25) / 0.4)}
          style={{ paintOrder: "stroke", stroke: "rgba(4,10,20,0.92)", strokeWidth: 7 }}
        >
          {label}
        </text>
      ) : null}
    </svg>
  );
};
