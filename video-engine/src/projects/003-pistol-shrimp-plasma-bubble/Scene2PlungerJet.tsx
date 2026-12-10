import React from "react";
import {
  AbsoluteFill,
  Img,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { easeInOutCubic, easeOutExpo, springProgress } from "../../animations/primitives";
import { ArticulatedPistolShrimp } from "../../components/ArticulatedPistolShrimp";
import { AnatomicalCallout } from "../../components/AnatomicalCallout";

export const Scene2PlungerJet: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Smooth zoom tightly onto the snapper claw cutaway
  const zoom = interpolate(frame, [0, 75, 165], [1.02, 1.12, 1.2], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeInOutCubic,
  });

  // Slow-mo plunger strike: 0..68 cocked open at 48 deg, 68..105 drives plunger into socket!
  const clawOpenDeg = interpolate(frame, [0, 58, 68, 105, 165], [28, 48, 48, 0, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOutExpo,
  });
  const plungerGlow = interpolate(frame, [10, 60, 100, 165], [0.25, 0.85, 1, 0.7], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // High-speed jet sprays once plunger slams past halfway (frame >= 92)
  const jetActive = frame >= 88;
  const jetLength = interpolate(frame, [88, 130], [0, 320], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOutExpo,
  });

  const badgePop = springProgress(frame, fps, 0, 15, 170);

  return (
    <AbsoluteFill style={{ backgroundColor: "#020e1c", overflow: "hidden" }}>
      <Img
        src={staticFile("pistol-shrimp-plasma-bubble/hydro_abyss_bg.png")}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          opacity: 0.72,
          transform: `scale(${zoom})`,
        }}
      />
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(circle at 50% 54%, rgba(14,116,144,0.22) 0%, rgba(2,10,20,0.86) 80%)",
        }}
      />

      {/* Macro cutaway claw positioned squarely in frame */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          transform: `scale(${zoom})`,
          transformOrigin: "54% 55%",
        }}
      >
        <div style={{ position: "absolute", left: -120, top: 690 }}>
          <ArticulatedPistolShrimp
            frame={frame}
            clawOpenDeg={clawOpenDeg}
            cutawayMode={true}
            plungerGlow={plungerGlow}
            scale={1.36}
            facing={1}
          />
        </div>

        {/* High-velocity water jet emerging rightward from socket */}
        {jetActive && (
          <svg
            width={1080}
            height={1920}
            style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
          >
            <defs>
              <linearGradient id="waterJetGrad" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#e0f2fe" stopOpacity="0.95" />
                <stop offset="65%" stopColor="#38bdf8" stopOpacity="0.7" />
                <stop offset="100%" stopColor="#0284c7" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path
              d={`M 620 988 L ${620 + jetLength} ${964} L ${620 + jetLength} ${1020} L 620 1004 Z`}
              fill="url(#waterJetGrad)"
            />
            {[0, 1, 2].map((i) => {
              const offset = ((frame * 18 + i * 75) % Math.max(40, jetLength));
              return (
                <line
                  key={i}
                  x1={625 + offset * 0.65}
                  y1={988 + (i - 1) * 9}
                  x2={625 + Math.min(jetLength, offset * 0.65 + 75)}
                  y2={988 + (i - 1) * 11}
                  stroke="#ffffff"
                  strokeWidth={3.5}
                  strokeLinecap="round"
                  opacity={0.75}
                />
              );
            })}
          </svg>
        )}
      </div>

      {/* Stage badge */}
      <div
        style={{
          position: "absolute",
          top: 215,
          left: 72,
          right: 170,
          transform: `scale(${0.92 + 0.08 * badgePop})`,
          transformOrigin: "left top",
        }}
      >
        <div
          style={{
            display: "inline-block",
            padding: "8px 18px",
            borderRadius: 999,
            backgroundColor: "rgba(56, 189, 248, 0.16)",
            border: "1.5px solid #38bdf8",
            color: "#7dd3fc",
            fontSize: 22,
            fontWeight: 800,
            letterSpacing: 1.4,
            fontFamily: "system-ui, sans-serif",
          }}
        >
          STEP 1 · PLUNGER & SOCKET CUTAWAY
        </div>
      </div>

      {/* Organic callouts synced to plunger strike vs water jet */}
      <AnatomicalCallout
        anchorX={574}
        anchorY={924}
        cardX={74}
        cardY={390}
        cardWidth={370}
        title="TOOTH-LIKE PLUNGER"
        subtitle="Slams downward into the claw socket"
        startFrame={8}
        endFrame={115}
        accentColor="#facc15"
      />
      <AnatomicalCallout
        anchorX={590}
        anchorY={1004}
        cardX={500}
        cardY={480}
        cardWidth={380}
        title="SOCKET NOZZLE"
        subtitle="Expels trapped water in a focused jet"
        startFrame={52}
        endFrame={165}
        accentColor="#38bdf8"
      />
      {jetActive && (
        <AnatomicalCallout
          anchorX={750}
          anchorY={996}
          cardX={74}
          cardY={1290}
          cardWidth={390}
          title="HIGH-SPEED WATER JET"
          subtitle="Exceeds cavitation speed underwater"
          startFrame={92}
          endFrame={165}
          accentColor="#7dd3fc"
        />
      )}
    </AbsoluteFill>
  );
};
