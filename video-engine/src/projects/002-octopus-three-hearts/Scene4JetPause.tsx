import React from "react";
import {
  AbsoluteFill,
  Img,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import {
  easeInOutCubic,
  easeOutExpo,
  springProgress,
  waveCycle,
} from "../../animations/primitives";
import { ArticulatedOctopus } from "../../components/ArticulatedOctopus";

export const Scene4JetPause: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Morph into horizontal jet propulsion swim (frames 16..68)
  const swimPose = interpolate(frame, [16, 68], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeInOutCubic,
  });

  // High-speed jet surge across screen
  const jetForwardX = interpolate(frame, [40, 210], [-95, 135], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOutExpo,
  });

  const isSystemicPaused = frame >= 92;
  const branchialBeat = Math.max(0, Math.sin(frame * 0.28));
  const systemicBeat = isSystemicPaused ? 0 : Math.max(0, Math.sin(frame * 0.28 - 1.0));
  const jetBlast = frame >= 45 && frame <= 195 ? 0.65 + 0.35 * Math.sin(frame * 0.35) : 0;

  // Qualitative energy segments (1..5, never an invented percentage)
  const energySegments = Math.max(
    1,
    Math.round(
      interpolate(frame, [55, 215], [5, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: easeInOutCubic,
      })
    )
  );
  const energyLabel = energySegments >= 4 ? "HIGH" : energySegments >= 3 ? "DROPPING" : "LOW";
  const energyColor = energySegments >= 4 ? "#a3e635" : energySegments === 3 ? "#facc15" : "#fb7185";
  const badgePop = springProgress(frame, fps, 0, 18, 160);

  return (
    <AbsoluteFill style={{ backgroundColor: "#020b16", overflow: "hidden" }}>
      <AbsoluteFill style={{ opacity: 0.78 }}>
        <Img
          src={staticFile("octopus-three-hearts/deep_abyss_bg.png")}
          style={{ width: 1080, height: 1920, objectFit: "cover" }}
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(180deg, rgba(2,10,20,0.58) 0%, rgba(4,18,32,0.34) 50%, rgba(2,10,18,0.86) 100%)",
          }}
        />
      </AbsoluteFill>

      <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
        {/* Speed Motion Streaks during Jetting */}
        {[790, 880, 990, 1110, 1185].map((sy, i) => {
          const offsetX = (frame * 24 + i * 190) % 1200;
          return (
            <line
              key={i}
              x1={1150 - offsetX}
              y1={sy}
              x2={980 - offsetX}
              y2={sy}
              stroke="#38bdf8"
              strokeOpacity={0.35 * swimPose}
              strokeWidth={3}
              strokeLinecap="round"
            />
          );
        })}

        <ArticulatedOctopus
          translateX={jetForwardX}
          translateY={-40 + 10 * waveCycle(frame, 48)}
          scale={1.06}
          crawlPhase={frame * 0.18}
          swimPose={swimPose}
          cutawayAlpha={0.95}
          branchialBeat={branchialBeat}
          systemicBeat={systemicBeat}
          systemicPaused={isSystemicPaused}
          jetBlast={jetBlast}
        />

        {/* Inward Compression Arrows when Mantle Squeezes Systemic Heart */}
        {isSystemicPaused && (
          <g transform={`translate(${jetForwardX}, -40)`} opacity={0.85 + 0.15 * waveCycle(frame, 20)}>
            <path d="M 332 842 L 382 878" stroke="#f97316" strokeWidth={5} strokeLinecap="round" />
            <polygon points="390,884 372,882 383,867" fill="#f97316" />
            <path d="M 592 775 L 552 824" stroke="#f97316" strokeWidth={5} strokeLinecap="round" />
            <polygon points="546,831 564,826 549,814" fill="#f97316" />
          </g>
        )}
      </svg>

      {/* Clean Qualitative Physiological State Row (No Invented Percentages) */}
      <div
        style={{
          position: "absolute",
          top: 385,
          left: 72,
          right: 170,
          display: "flex",
          gap: 18,
        }}
      >
        <div
          style={{
            flex: 1.25,
            backgroundColor: "rgba(6, 15, 28, 0.9)",
            border: `2px solid ${isSystemicPaused ? "#f97316" : "#38bdf8"}`,
            borderRadius: 18,
            padding: "16px 20px",
          }}
        >
          <div
            style={{
              fontSize: 22,
              fontWeight: 800,
              color: "#cbd5e1",
              fontFamily: "system-ui, sans-serif",
              textTransform: "uppercase",
            }}
          >
            Main Systemic Heart
          </div>
          <div
            style={{
              fontSize: 31,
              fontWeight: 900,
              color: isSystemicPaused ? "#f97316" : "#38bdf8",
              fontFamily: "system-ui, sans-serif",
              marginTop: 6,
            }}
          >
            {isSystemicPaused ? "PAUSED (SQUEEZED)" : "BEATING STEADY"}
          </div>
        </div>

        <div
          style={{
            flex: 0.95,
            backgroundColor: "rgba(6, 15, 28, 0.9)",
            border: `2px solid ${energyColor}`,
            borderRadius: 18,
            padding: "16px 20px",
          }}
        >
          <div
            style={{
              fontSize: 22,
              fontWeight: 800,
              color: "#cbd5e1",
              fontFamily: "system-ui, sans-serif",
              textTransform: "uppercase",
            }}
          >
            Swim Energy
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginTop: 10 }}>
            {[1, 2, 3, 4, 5].map((seg) => (
              <div
                key={seg}
                style={{
                  flex: 1,
                  height: 16,
                  borderRadius: 5,
                  backgroundColor: seg <= energySegments ? energyColor : "rgba(148, 163, 184, 0.25)",
                }}
              />
            ))}
          </div>
          <div
            style={{
              fontSize: 24,
              fontWeight: 900,
              color: energyColor,
              fontFamily: "system-ui, sans-serif",
              marginTop: 6,
            }}
          >
            {energyLabel}
          </div>
        </div>
      </div>

      {/* Scene Badge */}
      <div
        style={{
          position: "absolute",
          top: 220,
          left: 72,
          scale: 0.92 + 0.08 * badgePop,
          backgroundColor: "rgba(4, 16, 28, 0.88)",
          border: "2px solid rgba(249, 115, 22, 0.65)",
          borderRadius: 999,
          padding: "11px 24px",
          fontFamily: "system-ui, -apple-system, Segoe UI, sans-serif",
          fontSize: 23,
          fontWeight: 800,
          letterSpacing: "0.08em",
          color: "#fb923c",
          textTransform: "uppercase",
        }}
      >
        The Jet-Swimming Catch
      </div>
    </AbsoluteFill>
  );
};
