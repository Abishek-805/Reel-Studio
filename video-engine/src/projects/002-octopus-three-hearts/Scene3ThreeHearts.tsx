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
  springProgress,
} from "../../animations/primitives";
import { AnatomicalCallout } from "../../components/AnatomicalCallout";
import { ArticulatedOctopus } from "../../components/ArticulatedOctopus";

export const Scene3ThreeHearts: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const zoom = interpolate(frame, [0, durationInFrames], [1.0, 1.12], {
    easing: easeInOutCubic,
  });

  // Two-beat heart sequence: Branchial hearts fire first -> Systemic heart fires shortly after
  const branchialBeat = Math.max(0, Math.sin(frame * 0.28));
  const systemicBeat = Math.max(0, Math.sin(frame * 0.28 - 1.1));

  // Highlight shift as narration explains branchial (55..140) then systemic (140..252)
  const systemicHighlight = interpolate(frame, [130, 165], [0.6, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const badgePop = springProgress(frame, fps, 0, 18, 160);

  return (
    <AbsoluteFill style={{ backgroundColor: "#020b16", overflow: "hidden" }}>
      <AbsoluteFill style={{ scale: zoom, transformOrigin: "540px 950px" }}>
        <AbsoluteFill style={{ opacity: 0.72 }}>
          <Img
            src={staticFile("octopus-three-hearts/deep_abyss_bg.png")}
            style={{ width: 1080, height: 1920, objectFit: "cover" }}
          />
          <div
            style={{
              position: "absolute",
              inset: 0,
              background:
                "linear-gradient(180deg, rgba(2,11,22,0.52) 0%, rgba(3,20,36,0.34) 50%, rgba(2,10,18,0.84) 100%)",
            }}
          />
        </AbsoluteFill>

        <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
          <defs>
            <radialGradient id="s3Glow" cx="50%" cy="48%" r="50%">
              <stop offset="0%" stopColor="#082f49" stopOpacity="0.82" />
              <stop offset="100%" stopColor="#020b16" stopOpacity="0" />
            </radialGradient>
          </defs>

          <ellipse cx={540} cy={940} rx={390} ry={400} fill="url(#s3Glow)" />

          {/* Articulated Octopus in Full Circulatory Cutaway Mode */}
          <ArticulatedOctopus
            translateX={0}
            translateY={-45}
            scale={1.16}
            crawlPhase={frame * 0.08}
            cutawayAlpha={1}
            branchialBeat={branchialBeat}
            systemicBeat={systemicBeat}
          />

          {/* Animated Oxygenated Pulse Out to Brain & Arms */}
          <g opacity={systemicHighlight}>
            <path
              d="M 542 848 L 542 732 M 542 885 L 486 1045 M 542 885 L 598 1045"
              fill="none"
              stroke="#fde047"
              strokeWidth={4}
              strokeDasharray="16 14"
              strokeDashoffset={-frame * 6}
              strokeLinecap="round"
            />
          </g>
        </svg>
      </AbsoluteFill>

      {/* Clean Staggered Scientific Callouts (Zero Overlapping Leader Lines) */}
      <AnatomicalCallout
        anchorX={482}
        anchorY={947}
        cardX={72}
        cardY={425}
        cardWidth={370}
        title="2 Branchial Hearts"
        subtitle="Pump dark blood through both gills"
        startFrame={26}
        endFrame={248}
        accentColor="#38bdf8"
      />
      <AnatomicalCallout
        anchorX={630}
        anchorY={891}
        cardX={515}
        cardY={425}
        cardWidth={375}
        title="Feathered Gills"
        subtitle="Absorb oxygen into copper hemocyanin"
        startFrame={58}
        endFrame={248}
        accentColor="#67e8f9"
      />
      <AnatomicalCallout
        anchorX={542}
        anchorY={850}
        cardX={530}
        cardY={1225}
        cardWidth={365}
        title="1 Systemic Heart"
        subtitle="Drives O2-rich blood to brain & arms"
        startFrame={136}
        endFrame={248}
        accentColor="#facc15"
      />

      {/* Scene Badge */}
      <div
        style={{
          position: "absolute",
          top: 220,
          left: 72,
          scale: 0.92 + 0.08 * badgePop,
          backgroundColor: "rgba(4, 16, 28, 0.88)",
          border: "2px solid rgba(250, 204, 21, 0.58)",
          borderRadius: 999,
          padding: "11px 24px",
          fontFamily: "system-ui, -apple-system, Segoe UI, sans-serif",
          fontSize: 23,
          fontWeight: 800,
          letterSpacing: "0.08em",
          color: "#facc15",
          textTransform: "uppercase",
        }}
      >
        3-Heart Circuit Division
      </div>
    </AbsoluteFill>
  );
};
