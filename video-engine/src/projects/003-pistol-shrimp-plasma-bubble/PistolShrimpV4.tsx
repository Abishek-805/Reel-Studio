import React, { useMemo } from "react";
import { Audio } from "@remotion/media";
import type { Caption } from "@remotion/captions";
import {
  AbsoluteFill,
  Img,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { easeInOutCubic, easeOutExpo, waveCycle } from "../../animations/primitives";
import { ArticulatedPistolShrimp } from "../../components/ArticulatedPistolShrimp";
import { CauseEffectArrow } from "../../components/CauseEffectArrow";
import { ComparisonSplit } from "../../components/ComparisonSplit";
import { KineticCaptions } from "../../components/KineticCaptions";
import { MagnifierLens } from "../../components/MagnifierLens";
import { ProcessSequenceBar } from "../../components/ProcessSequenceBar";
import { findWordSec } from "../../components/captionTiming";
import captionsJson from "../../../public/pistol-shrimp-plasma-bubble/narration-v4.captions.json";

const CAPTIONS = captionsJson as Caption[];

/**
 * Stylized everyday water-gun analogy SVG shown cleanly in opening hook.
 */
const WaterGunAnalogySvg: React.FC<{ pulse: number }> = ({ pulse }) => (
  <svg width="290" height="220" viewBox="0 0 290 220" fill="none">
    {/* Bright playful water blaster body */}
    <path
      d="M52 84 H185 C206 84 218 96 218 112 C218 128 206 140 185 140 H112 L94 195 H58 L72 138 H52 C38 138 30 128 30 112 C30 96 38 84 52 84 Z"
      fill="#f59e0b"
      stroke="#fef3c7"
      strokeWidth="4"
    />
    <rect x="78" y="48" width="90" height="36" rx="14" fill="#38bdf8" stroke="#e0f2fe" strokeWidth="3.5" />
    <rect x="218" y="99" width="28" height="24" rx="7" fill="#0284c7" stroke="#bae6fd" strokeWidth="3" />
    {/* Water jet squirt */}
    <path
      d={`M252 111 Q${268 + pulse * 14} ${102 - pulse * 5} ${288} 111`}
      stroke="#7dd3fc"
      strokeWidth="9"
      strokeLinecap="round"
    />
  </svg>
);

/**
 * Project 003 V4 — How Can a Tiny Shrimp Fire an Underwater Shockwave?
 * UnknownEnergy V4 Structure B (Surprising Fact -> How Does That Work?)
 */
export const PistolShrimpV4: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  const tScale = useMemo(() => findWordSec(CAPTIONS, "pinky", 5.2, 3), []);
  const tClaw = useMemo(() => findWordSec(CAPTIONS, "claw", 12.0, 9), []);
  const tJet = useMemo(() => findWordSec(CAPTIONS, "snaps", 20.0, 17), []);
  const tWait = useMemo(() => findWordSec(CAPTIONS, "Wait", 32.8, 28), []);
  const tCrush = useMemo(() => findWordSec(CAPTIONS, "crushes", 36.2, 33), []);

  const fJet = Math.round(tJet * fps);
  const fWait = Math.round(tWait * fps);

  const showAnalogySplit = t < tClaw;
  const showUnderwaterMechanism = t >= tClaw;

  const clawCock = interpolate(
    frame,
    [0, fJet - 18, fJet - 4, fJet + 5],
    [22, 54, 54, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: easeOutExpo }
  );

  const bgZoom = interpolate(t, [0, 25, 50], [1.0, 1.08, 1.16], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeInOutCubic,
  });

  const bubbleGrow = interpolate(t, [tJet + 1.2, tJet + 4.0], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOutExpo,
  });
  const bubbleSquish = interpolate(t, [tCrush, tCrush + 1.8], [1, 0.14], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOutExpo,
  });
  const bubbleRadius = 46 * bubbleGrow * bubbleSquish;

  const collapseFlashOpacity =
    t >= tCrush + 1.5 && t <= tCrush + 3.2
      ? interpolate(t, [tCrush + 1.5, tCrush + 1.75, tCrush + 3.2], [0, 0.92, 0])
      : 0;
  const shockRingR = interpolate(t, [tCrush + 1.5, tCrush + 5.0], [20, 460], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOutExpo,
  });
  const shockRingOpacity =
    t >= tCrush + 1.5 && t <= tCrush + 5.2
      ? interpolate(t, [tCrush + 1.5, tCrush + 2.0, tCrush + 5.2], [0, 0.9, 0])
      : 0;

  return (
    <AbsoluteFill style={{ backgroundColor: "#031524", overflow: "hidden" }}>
      <Audio src={staticFile("pistol-shrimp-plasma-bubble/master_audio_v4.wav")} />

      <Img
        src={staticFile(t < tWait ? "pistol-shrimp-plasma-bubble/reef_floor_bg.png" : "pistol-shrimp-plasma-bubble/hydro_abyss_bg.png")}
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
          transform: `scale(${bgZoom})`,
        }}
      />
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(180deg, rgba(2,14,28,0.42) 0%, rgba(2,14,28,0.16) 52%, rgba(2,10,20,0.78) 100%)",
        }}
      />

      <ProcessSequenceBar
        fps={fps}
        top={140}
        activeColor="#38bdf8"
        steps={[
          { label: "Size vs Trick", startSec: 0, accentColor: "#f59e0b" },
          { label: "Giant Claw", startSec: tClaw, accentColor: "#fb923c" },
          { label: "Empty Bubble", startSec: tJet, accentColor: "#38bdf8" },
          { label: "Shockwave", startSec: tCrush, accentColor: "#facc15" },
        ]}
      />

      {/* Beat 1 & 2: Water-Gun Analogy + Pinky Finger Scale Comparison */}
      {showAnalogySplit ? (
        <ComparisonSplit
          startFrame={0}
          top={265}
          height={900}
          bridgeText={t >= tScale - 0.5 ? "FINGER SIZE!" : "NO TOUCH"}
          bridgeColor="#facc15"
          left={{
            label: "WATER BLASTER",
            accentColor: "#f59e0b",
            content: (
              <div style={{ transform: `translateY(${5 * waveCycle(frame, 64)}px)` }}>
                <WaterGunAnalogySvg pulse={(Math.sin(frame * 0.25) + 1) * 0.5} />
              </div>
            ),
          }}
          right={{
            label: "TINY SHRIMP",
            accentColor: "#38bdf8",
            content: (
              <div
                style={{
                  position: "relative",
                  width: 340,
                  height: 520,
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                {t >= tScale - 0.8 ? (
                  <svg width="240" height="170" viewBox="0 0 240 170" style={{ marginBottom: 14 }}>
                    <rect x="40" y="55" width="160" height="58" rx="29" fill="#fdba74" stroke="#ffedd5" strokeWidth="3" />
                    <path d="M150 67 H182 C190 67 194 74 194 84 C194 94 190 101 182 101 H150 Z" fill="rgba(255,255,255,0.45)" />
                    <text x="120" y="42" textAnchor="middle" fill="#fed7aa" fontFamily="'Space Grotesk', sans-serif" fontSize="22" fontWeight="700">
                      PINKY SCALE
                    </text>
                  </svg>
                ) : null}
                <div style={{ transform: "scale(0.46) translateX(-180px)" }}>
                  <ArticulatedPistolShrimp frame={frame} clawOpenDeg={28} cutawayMode={false} />
                </div>
              </div>
            ),
          }}
        />
      ) : null}

      {/* Beat 3–6: Underwater Claw -> Jet -> Empty Bubble -> Magnified Inward Crush */}
      {showUnderwaterMechanism ? (
        <AbsoluteFill>
          <div
            style={{
              position: "absolute",
              left: 35,
              top: 765,
              transform: `scale(${interpolate(t, [tClaw, tJet], [0.95, 1.05], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })})`,
            }}
          >
            <ArticulatedPistolShrimp
              frame={frame}
              clawOpenDeg={clawCock}
              cutawayMode={t < tWait}
              plungerGlow={t >= tClaw && t < tJet ? 0.9 : 0.25}
              scale={0.95}
            />
          </div>

          {/* Fast fluid jet arrow */}
          {t >= tJet && t < tCrush + 2 ? (
            <CauseEffectArrow
              fromX={535}
              fromY={935}
              toX={735}
              toY={920}
              ctrlX={630}
              ctrlY={890}
              color="#7dd3fc"
              strokeWidth={10}
              startFrame={fJet}
              label="FAST JET"
            />
          ) : null}

          {/* Magnifier Lens zooming into the cavitation pocket */}
          {t >= tWait - 0.6 ? (
            <MagnifierLens
              cx={675}
              cy={445}
              radius={178}
              startFrame={Math.max(0, fWait - 18)}
              ringColor={t >= tCrush ? "#facc15" : "#38bdf8"}
              targetX={710}
              targetY={915}
              caption={
                t >= tCrush + 1.4
                  ? "WATER CRASHES IN: SHOCKWAVE + BRIEF HEAT!"
                  : "EMPTY LOW-PRESSURE POCKET"
              }
            >
              <svg width="390" height="390" viewBox="0 0 390 390">
                <rect width="390" height="390" fill="#04182b" />
                {/* Surrounding water pressure arrows pushing inward once crushing begins */}
                {t >= tCrush
                  ? [0, 60, 120, 180, 240, 300].map((deg) => {
                      const rad = (deg * Math.PI) / 180;
                      const rOut = 158 - Math.min(82, (t - tCrush) * 44);
                      const x1 = 195 + Math.cos(rad) * rOut;
                      const y1 = 195 + Math.sin(rad) * rOut;
                      const x2 = 195 + Math.cos(rad) * Math.max(24, rOut - 48);
                      const y2 = 195 + Math.sin(rad) * Math.max(24, rOut - 48);
                      return (
                        <line
                          key={deg}
                          x1={x1}
                          y1={y1}
                          x2={x2}
                          y2={y2}
                          stroke="#38bdf8"
                          strokeWidth="7"
                          strokeLinecap="round"
                        />
                      );
                    })
                  : null}

                {/* Bubble sphere */}
                <circle
                  cx="195"
                  cy="195"
                  r={Math.max(12, bubbleRadius * 2.2)}
                  fill={t >= tCrush + 1.4 ? "rgba(253, 224, 71, 0.9)" : "rgba(186, 230, 253, 0.25)"}
                  stroke="#e0f2fe"
                  strokeWidth="5"
                />

                {/* Tiny split-second flash core strictly inside collapsed bubble */}
                {collapseFlashOpacity > 0.02 ? (
                  <circle cx="195" cy="195" r="36" fill="#fef08a" opacity={collapseFlashOpacity} />
                ) : null}
              </svg>
            </MagnifierLens>
          ) : null}

          {/* Shockwave ripple expansion across frame */}
          {shockRingOpacity > 0.02 ? (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
              <circle
                cx="710"
                cy="920"
                r={shockRingR}
                fill="none"
                stroke="#bae6fd"
                strokeWidth="9"
                opacity={shockRingOpacity}
              />
              <circle
                cx="710"
                cy="920"
                r={shockRingR * 0.65}
                fill="none"
                stroke="#fde047"
                strokeWidth="5"
                opacity={shockRingOpacity * 0.8}
              />
            </svg>
          ) : null}

          {collapseFlashOpacity > 0.04 ? (
            <div
              style={{
                position: "absolute",
                left: 675 - 120,
                top: 445 - 120,
                width: 240,
                height: 240,
                borderRadius: "50%",
                background: "radial-gradient(circle, rgba(255,255,255,0.95) 0%, rgba(253,224,71,0) 70%)",
                opacity: collapseFlashOpacity,
              }}
            />
          ) : null}
        </AbsoluteFill>
      ) : null}

      <KineticCaptions captions={CAPTIONS} bottom={350} highlightColor="#38bdf8" />
    </AbsoluteFill>
  );
};
