import React, { useMemo } from "react";
import { createTikTokStyleCaptions, type Caption } from "@remotion/captions";
import { useCurrentFrame, useVideoConfig } from "remotion";

export interface KineticCaptionsProps {
  captions: Caption[];
  /** Bottom offset inside 1080x1920 safe zone */
  bottom?: number;
  stable?: boolean;
  highlightColor?: string;
}

export const KineticCaptions: React.FC<KineticCaptionsProps> = ({
  captions,
  bottom = 360,
  stable = false,
  highlightColor = "#facc15",
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const currentTimeMs = (frame / fps) * 1000;

  const { pages } = useMemo(
    () =>
      createTikTokStyleCaptions({
        captions,
        combineTokensWithinMilliseconds: stable ? Infinity : 900,
      }),
    [captions, stable]
  );

  const activePage = useMemo(() => {
    for (let i = pages.length - 1; i >= 0; i--) {
      const p = pages[i];
      const lastToken = p.tokens[p.tokens.length - 1];
      const pageEnd = lastToken ? lastToken.toMs + 280 : p.startMs + p.durationMs;
      if (currentTimeMs >= p.startMs - 60 && currentTimeMs <= pageEnd) {
        return p;
      }
    }
    return null;
  }, [pages, currentTimeMs]);

  if (!activePage) {
    return null;
  }

  return (
    <div
      style={{
        position: "absolute",
        left: 85,
        right: 145,
        bottom: stable ? undefined : bottom,
        top: stable ? 1380 : undefined,
        transform: stable ? "translateY(-50%)" : undefined,
        display: "flex",
        justifyContent: "center",
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          backgroundColor: "rgba(4, 10, 18, 0.74)",
          border: "1.5px solid rgba(255, 255, 255, 0.14)",
          borderRadius: 18,
          padding: "14px 24px",
          boxShadow: "0 14px 32px rgba(0, 0, 0, 0.5)",
          display: stable ? "block" : "flex",
          textWrap: stable ? "balance" : undefined,
          textAlign: "center",
          flexWrap: "wrap",
          justifyContent: "center",
          alignItems: "baseline",
          gap: "6px 16px",
          lineHeight: 1.2,
          maxWidth: stable ? 800 : 820,
        }}
      >
        {activePage.tokens.map((token, idx) => {
          const isActive =
            currentTimeMs >= token.fromMs && currentTimeMs < token.toMs;

          return (
            <span
              key={`${token.fromMs}-${idx}`}
              style={{
                display: "inline-block", marginInline: stable ? 8 : 0,
                fontFamily: "system-ui, -apple-system, Segoe UI, sans-serif",
                fontSize: 52,
                fontWeight: 800,
                letterSpacing: "-0.015em",
                color: isActive ? highlightColor : "#f8fafc",
                textShadow: "0 2px 8px rgba(0, 0, 0, 0.85)",
              }}
            >
              {token.text.trim()}
            </span>
          );
        })}
      </div>
    </div>
  );
};


