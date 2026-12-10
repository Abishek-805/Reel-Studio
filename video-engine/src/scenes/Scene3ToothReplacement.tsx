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
  animatedCounter,
  easeInOutCubic,
  easeOutExpo,
  springProgress,
  waveCycle,
} from "../animations/primitives";
import { AnatomicalCallout } from "../components/AnatomicalCallout";

export const Scene3ToothReplacement: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Timeline within 286 frames:
  // 0..70: Functional tooth wears/root resorbs
  // 65..135: Old tooth ejects upward out of socket
  // 110..215: Dental lamina stem-cell niche glows & pushes replacement bud upward into lock
  const oldToothLift = interpolate(frame, [62, 130], [0, -290], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOutExpo,
  });
  const oldToothOpacity = interpolate(frame, [95, 130], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const oldRootScale = interpolate(frame, [20, 75], [1, 0.25], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const newToothRise = interpolate(frame, [105, 198], [0, -255], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOutExpo,
  });
  const newToothScale = interpolate(frame, [105, 198], [0.68, 1.0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeInOutCubic,
  });

  const stemGlow = 0.55 + 0.45 * waveCycle(frame, 28);
  const counterVal = Math.round(animatedCounter(frame, 135, 95, 80, 4000));
  const badgePop = springProgress(frame, fps, 0, 18, 160);

  return (
    <AbsoluteFill style={{ backgroundColor: "#041118", overflow: "hidden" }}>
      <AbsoluteFill style={{ opacity: 0.45, scale: 1.08 }}>
        <Img
          src={staticFile("crocodile-hidden-abilities/underwater_abyss_bg.png")}
          style={{ width: 1080, height: 1920, objectFit: "cover" }}
        />
      </AbsoluteFill>

      {/* Tooth Count Hero Readout */}
      <div
        style={{
          position: "absolute",
          top: 315,
          left: 72,
          right: 170,
          display: "flex",
          alignItems: "baseline",
          gap: 18,
        }}
      >
        <span
          style={{
            fontFamily: "system-ui, -apple-system, Segoe UI, sans-serif",
            fontSize: 94,
            fontWeight: 900,
            color: "#facc15",
            letterSpacing: "-0.03em",
          }}
        >
          {counterVal.toLocaleString()}
        </span>
        <span
          style={{
            fontFamily: "system-ui, -apple-system, Segoe UI, sans-serif",
            fontSize: 34,
            fontWeight: 800,
            color: "#f8fafc",
            textTransform: "uppercase",
          }}
        >
          Teeth / Lifetime
        </span>
      </div>

      {/* Anatomical Alveolar Socket Cross-Section (Tooth Family Unit) */}
      <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
        <defs>
          <linearGradient id="jawBone" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#334155" />
            <stop offset="100%" stopColor="#1e293b" />
          </linearGradient>
          <linearGradient id="enamelGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="60%" stopColor="#e2e8f0" />
            <stop offset="100%" stopColor="#94a3b8" />
          </linearGradient>
          <radialGradient id="stemNiche" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#bef264" stopOpacity={stemGlow} />
            <stop offset="100%" stopColor="#4d7c0f" stopOpacity="0.15" />
          </radialGradient>
        </defs>

        {/* Cross-section Card Container */}
        <rect
          x={120}
          y={540}
          width={760}
          height={820}
          rx={36}
          fill="rgba(7, 20, 30, 0.9)"
          stroke="rgba(163, 230, 53, 0.5)"
          strokeWidth={3}
        />

        {/* Jawbone Walls surrounding Alveolar Socket */}
        <path
          d="M 160 880 L 385 880 L 385 1270 L 615 1270 L 615 880 L 840 880 L 840 1320 L 160 1320 Z"
          fill="url(#jawBone)"
          stroke="#64748b"
          strokeWidth={3}
        />

        {/* Soft Gum / Gingiva Collar */}
        <path
          d="M 160 845 Q 275 825 385 848 L 385 890 L 160 890 Z"
          fill="#be123c"
          opacity={0.78}
        />
        <path
          d="M 615 848 Q 725 825 840 845 L 840 890 L 615 890 Z"
          fill="#be123c"
          opacity={0.78}
        />

        {/* Dental Lamina Stem Cell Niche at Socket Base */}
        <ellipse cx={500} cy={1210} rx={86} ry={46} fill="url(#stemNiche)" stroke="#a3e635" strokeWidth={2.5} />
        {[462, 488, 514, 538, 500].map((cx, idx) => (
          <circle
            key={idx}
            cx={cx}
            cy={1205 + (idx % 2) * 14 + 4 * waveCycle(frame, 24, idx * 8)}
            r={8}
            fill="#bef264"
          />
        ))}

        {/* Successional Replacement Tooth (grows upward into active position) */}
        <g
          transform={`translate(500, ${1095 + newToothRise}) scale(${newToothScale})`}
        >
          <path
            d="M 0 -170 Q 48 -60 58 65 Q 28 88 0 88 Q -28 88 -58 65 Q -48 -60 0 -170 Z"
            fill="url(#enamelGrad)"
            stroke="#cbd5e1"
            strokeWidth={3}
          />
          {/* Pulp Core */}
          <path d="M 0 -95 Q 18 -20 20 55 L -20 55 Q -18 -20 0 -95 Z" fill="#fb7185" opacity={0.65} />
        </g>

        {/* Functional Active Tooth (root resorbs & ejects upward) */}
        <g transform={`translate(500, ${835 + oldToothLift})`} opacity={oldToothOpacity}>
          {/* Crown */}
          <path
            d="M 0 -180 Q 52 -65 62 35 L -62 35 Q -52 -65 0 -180 Z"
            fill="url(#enamelGrad)"
            stroke="#94a3b8"
            strokeWidth={3}
          />
          {/* Resorbing Root */}
          <g transform={`scale(1, ${oldRootScale})`}>
            <path
              d="M -56 35 Q -44 108 -18 128 L 18 128 Q 44 108 56 35 Z"
              fill="#cbd5e1"
              opacity={0.75}
            />
          </g>
        </g>
      </svg>

      {/* Anatomical Callouts */}
      <AnatomicalCallout
        anchorX={500}
        anchorY={755 + oldToothLift}
        cardX={80}
        cardY={475}
        cardWidth={340}
        title="Active Tooth"
        subtitle="Root dissolves before shedding"
        startFrame={14}
        endFrame={105}
        accentColor="#facc15"
      />
      <AnatomicalCallout
        anchorX={500}
        anchorY={1210}
        cardX={575}
        cardY={955}
        cardWidth={315}
        title="Stem-Cell Niche"
        subtitle="Dental lamina sparks new tooth growth"
        startFrame={105}
        endFrame={284}
        accentColor="#a3e635"
      />
      <AnatomicalCallout
        anchorX={500}
        anchorY={1040 + newToothRise}
        cardX={90}
        cardY={500}
        cardWidth={350}
        title="50x Replacement"
        subtitle="Spare tooth locks directly into socket"
        startFrame={145}
        endFrame={284}
        accentColor="#38bdf8"
      />

      {/* Scene Badge */}
      <div
        style={{
          position: "absolute",
          top: 220,
          left: 72,
          scale: 0.92 + 0.08 * badgePop,
          backgroundColor: "rgba(5, 16, 26, 0.88)",
          border: "2px solid rgba(163, 230, 53, 0.55)",
          borderRadius: 999,
          padding: "11px 24px",
          fontFamily: "system-ui, -apple-system, Segoe UI, sans-serif",
          fontSize: 23,
          fontWeight: 800,
          letterSpacing: "0.08em",
          color: "#a3e635",
          textTransform: "uppercase",
        }}
      >
        Ability 02 · Endless Teeth
      </div>
    </AbsoluteFill>
  );
};
