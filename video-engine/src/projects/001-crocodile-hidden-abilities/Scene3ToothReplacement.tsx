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
} from "../../animations/primitives";
import { AnatomicalCallout } from "../../components/AnatomicalCallout";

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
  const counterVal = Math.round(animatedCounter(frame, 145, 95, 80, 4000));
  const badgePop = springProgress(frame, fps, 0, 18, 160);

  return (
    <AbsoluteFill style={{ backgroundColor: "#041118", overflow: "hidden" }}>
      <AbsoluteFill style={{ opacity: 0.45, scale: 1.08 }}>
        <Img
          src={staticFile("crocodile-hidden-abilities/underwater_abyss_bg.png")}
          style={{ width: 1080, height: 1920, objectFit: "cover" }}
          from={1}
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
          <radialGradient id="s3Vignette" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#041521" stopOpacity="0.92" />
            <stop offset="72%" stopColor="#05141e" stopOpacity="0.72" />
            <stop offset="100%" stopColor="#041118" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="jawBone" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#475569" />
            <stop offset="55%" stopColor="#334155" />
            <stop offset="100%" stopColor="#1e293b" />
          </linearGradient>
          <linearGradient id="gingivaGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#fb7185" />
            <stop offset="55%" stopColor="#e11d48" />
            <stop offset="100%" stopColor="#881337" />
          </linearGradient>
          <linearGradient id="enamelGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="55%" stopColor="#f1f5f9" />
            <stop offset="100%" stopColor="#94a3b8" />
          </linearGradient>
          <radialGradient id="stemNiche" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#bef264" stopOpacity={stemGlow} />
            <stop offset="100%" stopColor="#4d7c0f" stopOpacity="0.15" />
          </radialGradient>
        </defs>

        {/* Soft Radial Vignette Backdrop (Replaces Boxy Card Frame) */}
        <ellipse cx={500} cy={985} rx={425} ry={375} fill="url(#s3Vignette)" />

        {/* Socket Cavity Shadow */}
        <path
          d="M 382 872 C 396 890, 396 1050, 404 1175 C 414 1265, 456 1288, 500 1290 C 544 1288, 586 1265, 596 1175 C 604 1050, 604 890, 618 872 Z"
          fill="#09131c"
        />

        {/* Organic Mandible Cross-Section Surrounding Curved Alveolar Socket */}
        <path
          d="M 156 912 C 186 862, 272 854, 376 874 C 394 880, 394 932, 396 1045 C 400 1192, 428 1270, 500 1278 C 572 1270, 600 1192, 604 1045 C 606 932, 606 880, 624 874 C 728 854, 814 862, 844 912 C 862 1020, 856 1220, 816 1306 C 675 1350, 325 1350, 184 1306 C 144 1220, 138 1020, 156 912 Z"
          fill="url(#jawBone)"
          stroke="#64748b"
          strokeOpacity={0.7}
          strokeWidth={2.5}
        />

        {/* Subtle Spongy Trabecular Bone Texture inside Mandible */}
        {[
          { x: 225, y: 990, rx: 18, ry: 11 },
          { x: 295, y: 1038, rx: 22, ry: 13 },
          { x: 245, y: 1125, rx: 24, ry: 14 },
          { x: 322, y: 1195, rx: 20, ry: 12 },
          { x: 220, y: 1248, rx: 26, ry: 13 },
          { x: 765, y: 1205, rx: 22, ry: 13 },
          { x: 690, y: 1252, rx: 24, ry: 12 },
          { x: 430, y: 1308, rx: 28, ry: 11 },
          { x: 565, y: 1306, rx: 26, ry: 11 },
        ].map((p, idx) => (
          <ellipse
            key={idx}
            cx={p.x}
            cy={p.y}
            rx={p.rx}
            ry={p.ry}
            fill="#1e293b"
            fillOpacity={0.55}
            stroke="#94a3b8"
            strokeOpacity={0.22}
            strokeWidth={1.5}
          />
        ))}

        {/* Periodontal Ligament Fibers along Alveolar Socket Walls */}
        {[915, 955, 995, 1035, 1075].map((ly, idx) => (
          <g key={idx} opacity={0.45}>
            <path d={`M 396 ${ly} Q 412 ${ly + 8} 428 ${ly + 4}`} stroke="#fda4af" strokeWidth={2} fill="none" />
            <path d={`M 604 ${ly} Q 588 ${ly + 8} 572 ${ly + 4}`} stroke="#fda4af" strokeWidth={2} fill="none" />
          </g>
        ))}

        {/* Soft Gingiva / Gum Mucosa Cuff */}
        <path
          d="M 152 872 C 215 832, 326 832, 392 868 C 398 874, 396 894, 382 894 C 312 886, 208 888, 152 904 Z"
          fill="url(#gingivaGrad)"
          opacity={0.86}
        />
        <path
          d="M 848 872 C 785 832, 674 832, 608 868 C 602 874, 604 894, 618 894 C 688 886, 792 888, 848 904 Z"
          fill="url(#gingivaGrad)"
          opacity={0.86}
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
            d="M 0 -174 C 34 -105, 54 -15, 58 64 C 36 88, 18 90, 0 90 C -18 90, -36 88, -58 64 C -54 -15, -34 -105, 0 -174 Z"
            fill="url(#enamelGrad)"
            stroke="#cbd5e1"
            strokeWidth={2.5}
          />
          <path
            d="M -10 -142 C -26 -80, -36 -10, -36 52"
            fill="none"
            stroke="#ffffff"
            strokeOpacity={0.7}
            strokeWidth={3.5}
            strokeLinecap="round"
          />
          {/* Pulp Core */}
          <path d="M 0 -95 Q 18 -20 20 55 L -20 55 Q -18 -20 0 -95 Z" fill="#fb7185" opacity={0.65} />
        </g>

        {/* Functional Active Tooth (root resorbs & ejects upward) */}
        <g transform={`translate(500, ${835 + oldToothLift})`} opacity={oldToothOpacity}>
          {/* Sculpted Conical Crown */}
          <path
            d="M 0 -184 C 36 -112, 56 -28, 62 36 L -62 36 C -56 -28, -36 -112, 0 -184 Z"
            fill="url(#enamelGrad)"
            stroke="#94a3b8"
            strokeWidth={2.6}
          />
          <path
            d="M -12 -148 C -28 -86, -38 -22, -40 24"
            fill="none"
            stroke="#ffffff"
            strokeOpacity={0.65}
            strokeWidth={3.5}
            strokeLinecap="round"
          />
          {/* Resorbing Root */}
          <g transform={`scale(1, ${oldRootScale})`}>
            <path
              d="M -56 36 C -46 92, -26 126, -14 132 L 14 132 C 26 126, 46 92, 56 36 Z"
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
        endFrame={286}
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
        endFrame={286}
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
