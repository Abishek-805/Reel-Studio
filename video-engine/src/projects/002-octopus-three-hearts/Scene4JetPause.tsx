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

  // 0..175: Jet propulsion swim across deep water -> 175..317: Settles onto seafloor crawling
  const swimPose = interpolate(frame, [0, 26, 165, 225], [0.4, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeInOutCubic,
  });

  const jetForwardX = interpolate(frame, [10, 145, 235], [-105, 130, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOutExpo,
  });
  const octoY = interpolate(frame, [0, 160, 235], [-55, -55, -14], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeInOutCubic,
  }) + 8 * waveCycle(frame, 44);

  const isSystemicPaused = frame >= 64 && frame <= 188;
  const isCrawlingPhase = frame >= 188;
  const branchialBeat = Math.max(0, Math.sin(frame * 0.28));
  const systemicBeat = isSystemicPaused ? 0 : Math.max(0, Math.sin(frame * 0.28 - 1.0));
  const jetBlast = frame >= 15 && frame <= 165 ? 0.65 + 0.35 * Math.sin(frame * 0.36) : 0;

  // Background transitions from pelagic abyss down to coral seabed as octopus crawls
  const seabedFade = interpolate(frame, [168, 225], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Qualitative energy indicator (no invented percentages)
  const energySegments = isCrawlingPhase
    ? 4
    : Math.max(
        1,
        Math.round(
          interpolate(frame, [30, 160], [5, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: easeInOutCubic,
          })
        )
      );
  const energyLabel = isCrawlingPhase
    ? "STEADY CRAWL"
    : energySegments >= 4
      ? "HIGH"
      : energySegments === 3
        ? "DROPPING"
        : "LOW";
  const energyColor = isCrawlingPhase
    ? "#38bdf8"
    : energySegments >= 4
      ? "#a3e635"
      : energySegments === 3
        ? "#facc15"
        : "#fb7185";
  const badgePop = springProgress(frame, fps, 0, 14, 175);

  return (
    <AbsoluteFill style={{ backgroundColor: "#020b16", overflow: "hidden" }}>
      <AbsoluteFill style={{ opacity: 0.78 }}>
        <Img
          src={staticFile("octopus-three-hearts/deep_abyss_bg.png")}
          style={{ width: 1080, height: 1920, objectFit: "cover" }}
        />
        <Img
          src={staticFile("octopus-three-hearts/ocean_seabed_bg.png")}
          style={{
            position: "absolute",
            inset: 0,
            width: 1080,
            height: 1920,
            objectFit: "cover",
            opacity: seabedFade,
          }}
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
        {/* Seabed Ridge fading in cleanly for crawling beat */}
        <path
          d="M -40 1375 Q 240 1312 520 1338 Q 810 1362 1120 1308 L 1120 1920 L -40 1920 Z"
          fill="#071928"
          stroke="#1e3a5f"
          strokeOpacity={0.5}
          strokeWidth={3}
          opacity={seabedFade}
        />

        {/* Speed Motion Streaks during Jetting */}
        {[790, 880, 990, 1110, 1185].map((sy, i) => {
          const offsetX = (frame * 26 + i * 190) % 1200;
          return (
            <line
              key={i}
              x1={1150 - offsetX}
              y1={sy}
              x2={980 - offsetX}
              y2={sy}
              stroke="#38bdf8"
              strokeOpacity={0.38 * swimPose}
              strokeWidth={3}
              strokeLinecap="round"
            />
          );
        })}

        <ArticulatedOctopus
          translateX={jetForwardX}
          translateY={octoY}
          scale={1.06}
          crawlPhase={frame * 0.17}
          swimPose={swimPose}
          cutawayAlpha={0.95}
          branchialBeat={branchialBeat}
          systemicBeat={systemicBeat}
          systemicPaused={isSystemicPaused}
          jetBlast={jetBlast}
        />

        {/* Inward Compression Arrows when Mantle Squeezes Systemic Heart */}
        {isSystemicPaused && (
          <g transform={`translate(${jetForwardX}, -55)`} opacity={0.85 + 0.15 * waveCycle(frame, 20)}>
            <path d="M 332 842 L 382 878" stroke="#f97316" strokeWidth={5} strokeLinecap="round" />
            <polygon points="390,884 372,882 383,867" fill="#f97316" />
            <path d="M 592 775 L 552 824" stroke="#f97316" strokeWidth={5} strokeLinecap="round" />
            <polygon points="546,831 564,826 549,814" fill="#f97316" />
          </g>
        )}
      </svg>

      {/* Lightweight Physiological State Row (No Invented Percentages) */}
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
            flex: 1.2,
            backgroundColor: "rgba(6, 15, 28, 0.85)",
            border: `2px solid ${isSystemicPaused ? "#f97316" : "#38bdf8"}`,
            borderRadius: 16,
            padding: "14px 18px",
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
            Main Heart
          </div>
          <div
            style={{
              fontSize: 30,
              fontWeight: 900,
              color: isSystemicPaused ? "#f97316" : "#38bdf8",
              fontFamily: "system-ui, sans-serif",
              marginTop: 6,
            }}
          >
            {isSystemicPaused ? "PAUSED" : "BEATING"}
          </div>
        </div>

        <div
          style={{
            flex: 1.0,
            backgroundColor: "rgba(6, 15, 28, 0.85)",
            border: `2px solid ${energyColor}`,
            borderRadius: 16,
            padding: "14px 18px",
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
            Energy
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginTop: 10 }}>
            {[1, 2, 3, 4, 5].map((seg) => (
              <div
                key={seg}
                style={{
                  flex: 1,
                  height: 15,
                  borderRadius: 5,
                  backgroundColor: seg <= energySegments ? energyColor : "rgba(148, 163, 184, 0.25)",
                }}
              />
            ))}
          </div>
          <div
            style={{
              fontSize: 23,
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
          border: `2px solid ${isCrawlingPhase ? "#38bdf8" : "rgba(249, 115, 22, 0.65)"}`,
          borderRadius: 999,
          padding: "11px 24px",
          fontFamily: "system-ui, -apple-system, Segoe UI, sans-serif",
          fontSize: 23,
          fontWeight: 800,
          letterSpacing: "0.08em",
          color: isCrawlingPhase ? "#38bdf8" : "#fb923c",
          textTransform: "uppercase",
        }}
      >
        {isCrawlingPhase ? "Crawling Preserves Circulation" : "Jet Pressure Squeezes Heart"}
      </div>
    </AbsoluteFill>
  );
};
