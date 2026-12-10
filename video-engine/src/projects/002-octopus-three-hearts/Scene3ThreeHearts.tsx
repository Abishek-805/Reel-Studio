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

  // Dynamic zoom progression (every ~2s brings closer focus onto the 3-heart relay)
  const zoom = interpolate(frame, [0, 125, durationInFrames], [1.02, 1.09, 1.18], {
    easing: easeInOutCubic,
  });

  // Two-beat heart sequence: Branchial hearts fire first -> Systemic heart fires right after
  const branchialBeat = Math.max(0, Math.sin(frame * 0.3));
  const systemicBeat = Math.max(0, Math.sin(frame * 0.3 - 1.0));

  // Visual shift: 0..130 = Gill Hearts pushing blood across gills -> 130..239 = Central Heart blasting O2 to brain & arms
  const systemicActive = frame >= 122;
  const systemicHighlight = interpolate(frame, [118, 150], [0.15, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const badgePop = springProgress(frame, fps, 0, 14, 175);

  return (
    <AbsoluteFill style={{ backgroundColor: "#020b16", overflow: "hidden" }}>
      <AbsoluteFill style={{ scale: zoom, transformOrigin: "540px 900px" }}>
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
            crawlPhase={frame * 0.09}
            cutawayAlpha={1}
            branchialBeat={branchialBeat}
            systemicBeat={systemicBeat}
          />

          {/* Beat A (0..135): Animated Cyan Tracer Pulses Through Both Gills */}
          <path
            d="M 482 947 Q 456 912 460 882 Q 488 855 542 850"
            fill="none"
            stroke="#67e8f9"
            strokeWidth={5}
            strokeDasharray="14 14"
            strokeDashoffset={-frame * 7}
            strokeLinecap="round"
            opacity={0.95}
          />
          <path
            d="M 600 947 Q 626 912 622 882 Q 594 855 542 850"
            fill="none"
            stroke="#67e8f9"
            strokeWidth={5}
            strokeDasharray="14 14"
            strokeDashoffset={-frame * 7}
            strokeLinecap="round"
            opacity={0.95}
          />

          {/* Beat B (122..239): Oxygenated Gold-Cyan Pulse Out to Brain & Arms */}
          <g opacity={systemicHighlight}>
            <path
              d="M 542 848 L 542 732 M 542 885 L 486 1045 M 542 885 L 598 1045"
              fill="none"
              stroke="#fde047"
              strokeWidth={5}
              strokeDasharray="16 14"
              strokeDashoffset={-frame * 8}
              strokeLinecap="round"
            />
          </g>
        </svg>
      </AbsoluteFill>

      {/* Phased Callouts: Beat A shows Gill Hearts + Gills -> Beat B spotlights Central Heart */}
      <AnatomicalCallout
        anchorX={482}
        anchorY={947}
        cardX={72}
        cardY={415}
        cardWidth={385}
        title="2 Outer Gill Hearts"
        subtitle="Push blood across both gills"
        startFrame={10}
        endFrame={138}
        accentColor="#38bdf8"
      />
      <AnatomicalCallout
        anchorX={630}
        anchorY={891}
        cardX={500}
        cardY={415}
        cardWidth={385}
        title="Feathered Gills"
        subtitle="Load fresh oxygen from seawater"
        startFrame={36}
        endFrame={138}
        accentColor="#67e8f9"
      />
      <AnatomicalCallout
        anchorX={542}
        anchorY={850}
        cardX={485}
        cardY={1220}
        cardWidth={400}
        title="1 Central Heart"
        subtitle="Pumps O2-rich blood to brain & arms"
        startFrame={124}
        endFrame={235}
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
          border: `2px solid ${systemicActive ? "#facc15" : "rgba(56, 189, 248, 0.6)"}`,
          borderRadius: 999,
          padding: "11px 24px",
          fontFamily: "system-ui, -apple-system, Segoe UI, sans-serif",
          fontSize: 23,
          fontWeight: 800,
          letterSpacing: "0.08em",
          color: systemicActive ? "#facc15" : "#38bdf8",
          textTransform: "uppercase",
        }}
      >
        {systemicActive ? "Step 2 · Central Body Pump" : "Step 1 · Gill Oxygenation"}
      </div>
    </AbsoluteFill>
  );
};
