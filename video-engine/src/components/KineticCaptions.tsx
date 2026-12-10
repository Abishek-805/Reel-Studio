import React, { useMemo } from "react";
import { createTikTokStyleCaptions, type Caption } from "@remotion/captions";
import { useCurrentFrame, useVideoConfig } from "remotion";

export interface KineticCaptionsProps {
  captions: Caption[];
  /** Bottom offset inside 1080x1920 safe zone */
  bottom?: number;
  highlightColor?: string;
}

export const KineticCaptions: React.FC<KineticCaptionsProps> = ({
  captions,
  bottom = 360,
  highlightColor = "#facc15",
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const currentTimeMs = (frame / fps) * 1000;

  const { pages } = useMemo(
    () =>
      createTikTokStyleCaptions({
        captions,
        combineTokensWithinMilliseconds: 1100,
      }),
    [captions]
  );

  const activePage = useMemo(() => {
    for (let i = pages.length - 1; i >= 0; i--) {
      const p = pages[i];
      const lastToken = p.tokens[p.tokens.length - 1];
      const pageEnd = lastToken ? lastToken.toMs + 350 : p.startMs + p.durationMs;
      if (currentTimeMs >= p.startMs - 80 && currentTimeMs <= pageEnd) {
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
        left: 72,
        right: 170,
        bottom,
        display: "flex",
        justifyContent: "center",
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          backgroundColor: "rgba(5, 14, 22, 0.82)",
          border: "2px solid rgba(250, 204, 21, 0.35)",
          borderRadius: 22,
          padding: "18px 28px",
          boxShadow: "0 18px 42px rgba(0, 0, 0, 0.55)",
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          alignItems: "baseline",
          gap: "8px 20px",
          lineHeight: 1.22,
          maxWidth: 820,
        }}
      >
        {activePage.tokens.map((token, idx) => {
          const isActive =
            currentTimeMs >= token.fromMs && currentTimeMs < token.toMs;
          const isSpoken = currentTimeMs >= token.fromMs;

          return (
            <span
              key={`${token.fromMs}-${idx}`}
              style={{
                display: "inline-block",
                fontFamily: "system-ui, -apple-system, Segoe UI, sans-serif",
                fontSize: 48,
                fontWeight: 800,
                letterSpacing: "-0.015em",
                color: isActive
                  ? highlightColor
                  : isSpoken
                    ? "#f8fafc"
                    : "rgba(226, 232, 240, 0.55)",
                scale: isActive ? 1.04 : 1,
                textShadow: isActive
                  ? "0 0 18px rgba(250, 204, 21, 0.45)"
                  : "0 2px 6px rgba(0, 0, 0, 0.8)",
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
