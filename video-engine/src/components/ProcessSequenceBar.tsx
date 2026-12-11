import React from "react";
import { useCurrentFrame } from "remotion";

export interface SequenceStepItem {
  label: string;
  startSec: number;
  accentColor?: string;
}

export interface ProcessSequenceBarProps {
  steps: SequenceStepItem[];
  fps: number;
  top?: number;
  activeColor?: string;
}

/**
 * Unobtrusive top sequence ribbon guiding multi-step biological or physical cause-and-effect understanding.
 * Uses soft pill indicators inside Shorts safe zones without PowerPoint headers or fake numbers.
 */
export const ProcessSequenceBar: React.FC<ProcessSequenceBarProps> = ({
  steps,
  fps,
  top = 148,
  activeColor = "#38bdf8",
}) => {
  const frame = useCurrentFrame();
  const currentSec = frame / fps;

  let activeIdx = 0;
  for (let i = 0; i < steps.length; i++) {
    if (currentSec >= steps[i].startSec) {
      activeIdx = i;
    }
  }

  return (
    <div
      style={{
        position: "absolute",
        left: 64,
        right: 120,
        top,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 10,
        pointerEvents: "none",
      }}
    >
      {steps.map((step, idx) => {
        const isActive = idx === activeIdx;
        const isDone = idx < activeIdx;
        const color = step.accentColor ?? activeColor;
        return (
          <React.Fragment key={step.label}>
            <div
              style={{
                flex: 1,
                padding: "9px 10px",
                borderRadius: 999,
                background: isActive
                  ? `${color}2b`
                  : isDone
                    ? "rgba(255,255,255,0.10)"
                    : "rgba(6, 13, 25, 0.58)",
                border: isActive
                  ? `2px solid ${color}`
                  : isDone
                    ? "1.5px solid rgba(255,255,255,0.32)"
                    : "1.5px solid rgba(255,255,255,0.14)",
                textAlign: "center",
                fontFamily: "'Space Grotesk', 'Segoe UI', sans-serif",
                fontSize: 22,
                fontWeight: isActive ? 800 : 600,
                color: isActive ? "#ffffff" : isDone ? "#cbd5e1" : "#64748b",
                whiteSpace: "nowrap",
                overflow: "hidden",
                textOverflow: "ellipsis",
                boxShadow: isActive ? `0 0 18px ${color}44` : "none",
              }}
            >
              {step.label}
            </div>
            {idx < steps.length - 1 ? (
              <div
                style={{
                  width: 14,
                  height: 3,
                  borderRadius: 2,
                  background: isDone ? color : "rgba(255,255,255,0.22)",
                  flexShrink: 0,
                }}
              />
            ) : null}
          </React.Fragment>
        );
      })}
    </div>
  );
};
