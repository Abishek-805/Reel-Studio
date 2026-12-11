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
import { easeInOutCubic, easeOutExpo, springProgress } from "../../animations/primitives";
import { ArticulatedWoodFrog } from "../../components/ArticulatedWoodFrog";
import { CauseEffectArrow } from "../../components/CauseEffectArrow";
import { ComparisonSplit } from "../../components/ComparisonSplit";
import { KineticCaptions } from "../../components/KineticCaptions";
import { MagnifierLens } from "../../components/MagnifierLens";
import { ProcessSequenceBar } from "../../components/ProcessSequenceBar";
import { findWordSec } from "../../components/captionTiming";
import captionsJson from "../../../public/wood-frog-freeze-survival/narration-v4.captions.json";

const CAPTIONS = captionsJson as Caption[];

/**
 * Project 004 V4 — How Does a Frog Freeze Like a Rock and Wake Up Alive?
 * UnknownEnergy V4 Structure F (Journey / Sequence) — winter -> extracellular freeze + glucose shield -> spring hop.
 */
export const WoodFrogV4: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  const tFrog = useMemo(() => findWordSec(CAPTIONS, "North", 8.5, 5), []);
  const tPause = useMemo(() => findWordSec(CAPTIONS, "heart", 15.5, 11), []);
  const tSugar = useMemo(() => findWordSec(CAPTIONS, "frost", 24.5, 19), []);
  const tCompare = useMemo(() => findWordSec(CAPTIONS, "syrup", 33.5, 27), []);
  const tSpring = useMemo(() => findWordSec(CAPTIONS, "spring", 42.5, 36), []);

  const showFreezerBottleHook = t < tFrog - 0.6;
  const showFrogForest = t >= tFrog - 0.6 && t < tCompare;
  const showCellComparison = t >= tCompare && t < tSpring;
  const showSpringRevival = t >= tSpring;

  const freezeRatio =
    t < tSpring
      ? interpolate(t, [tFrog, tPause + 3], [0.15, 0.96], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: easeInOutCubic,
        })
      : interpolate(t, [tSpring, tSpring + 5], [0.96, 0.04], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: easeOutExpo,
        });

  const stopped = t >= tPause && t < tSpring + 1.8;
  const heartPulse = stopped ? 0 : t >= tSpring ? 1 : 0.7;
  const iceCoverage =
    t < tSpring
      ? interpolate(t, [tPause, tPause + 4], [0, 0.95], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })
      : interpolate(t, [tSpring, tSpring + 4.5], [0.95, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  const fSugar = Math.round(tSugar * fps);

  return (
    <AbsoluteFill style={{ backgroundColor: "#041220", overflow: "hidden" }}>
      <Audio src={staticFile("wood-frog-freeze-survival/master_audio_v4.wav")} />

      <Img
        src={staticFile(
          showSpringRevival
            ? "wood-frog-freeze-survival/spring_forest_bg.png"
            : "wood-frog-freeze-survival/winter_forest_bg.png"
        )}
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
          transform: `scale(${interpolate(t, [0, 52], [1.0, 1.12], { extrapolateRight: "clamp" })})`,
        }}
      />
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(180deg, rgba(4,16,30,0.38) 0%, rgba(4,16,30,0.14) 55%, rgba(3,10,20,0.82) 100%)",
        }}
      />

      <ProcessSequenceBar
        fps={fps}
        top={140}
        activeColor="#38bdf8"
        steps={[
          { label: "Ice Danger", startSec: 0, accentColor: "#f87171" },
          { label: "Heart Pauses", startSec: tFrog - 0.5, accentColor: "#38bdf8" },
          { label: "Sugar Shield", startSec: tSugar, accentColor: "#facc15" },
          { label: "Spring Thaw", startSec: tSpring, accentColor: "#4ade80" },
        ]}
      />

      {/* Beat 1: Familiar Frozen Water Bottle Hook */}
      {showFreezerBottleHook ? (
        <ComparisonSplit
          startFrame={0}
          top={265}
          height={880}
          bridgeText="ICE EXPANDS!"
          bridgeColor="#38bdf8"
          left={{
            label: "FREEZER BOTTLE",
            accentColor: "#38bdf8",
            content: (
              <svg width="240" height="360" viewBox="0 0 240 360">
                <rect x="65" y="75" width="110" height="230" rx="28" fill="rgba(186,230,253,0.32)" stroke="#e0f2fe" strokeWidth="5" />
                <rect x="92" y="42" width="56" height="34" rx="8" fill="#0284c7" />
                {/* Expanding jagged ice crack */}
                <path
                  d="M120 110 L95 160 L132 195 L100 265"
                  stroke="#ffffff"
                  strokeWidth="6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  fill="none"
                />
              </svg>
            ),
          }}
          right={{
            label: "NORMAL CELL",
            accentColor: "#f87171",
            content: (
              <svg width="260" height="300" viewBox="0 0 260 300">
                <circle
                  cx="130"
                  cy="150"
                  r="88"
                  fill="rgba(248, 113, 113, 0.2)"
                  stroke="#fca5a5"
                  strokeWidth="6"
                  strokeDasharray={t > 3.5 ? "18 14" : "none"}
                />
                {/* Sharp crystal shard bursting normal cell */}
                <polygon points="130,52 152,145 128,238 106,145" fill="#bae6fd" opacity="0.88" />
                <polygon points="48,150 132,128 212,150 132,172" fill="#e0f2fe" opacity="0.88" />
              </svg>
            ),
          }}
        />
      ) : null}

      {/* Beat 2–4: Leaf-Litter Frog -> Stopped Heart -> Liver Sugar Flooding */}
      {showFrogForest ? (
        <AbsoluteFill>
          <div
            style={{
              position: "absolute",
              left: 95,
              top: 765,
              transform: `scale(${springProgress(frame, fps, Math.round((tFrog - 0.6) * fps), 16, 120)})`,
            }}
          >
            <ArticulatedWoodFrog
              frame={frame}
              freezeRatio={freezeRatio}
              heartPulse={heartPulse}
              breathPulse={stopped ? 0 : 0.7}
              cutawayOpacity={t >= tPause ? 0.92 : 0.35}
              iceCoverage={iceCoverage}
              scale={1.06}
            />
          </div>

          {t >= tPause && t < tSugar ? (
            <div
              style={{
                position: "absolute",
                left: 110,
                top: 635,
                padding: "12px 24px",
                borderRadius: 999,
                background: "rgba(15, 23, 42, 0.85)",
                border: "2.5px solid #93c5fd",
                fontFamily: "'Space Grotesk', sans-serif",
                fontSize: 28,
                fontWeight: 800,
                color: "#e0f2fe",
              }}
            >
              HEART STOPPED · WAITING FOR SPRING
            </div>
          ) : null}

          {t >= tSugar ? (
            <>
              <MagnifierLens
                cx={665}
                cy={430}
                radius={172}
                startFrame={fSugar}
                ringColor="#facc15"
                targetX={480}
                targetY={1020}
                caption="LIVER PUMPS NATURAL SUGAR INTO BLOOD"
              >
                <svg width="380" height="380" viewBox="0 0 380 380">
                  <rect width="380" height="380" fill="#1e130c" />
                  <path d="M25 250 Q175 180 355 110" stroke="#ef4444" strokeWidth="42" fill="none" strokeLinecap="round" opacity="0.45" />
                  {[0, 1, 2, 3, 4, 5, 6].map((idx) => {
                    const p = ((frame * 0.025 + idx * 0.14) % 1);
                    const gx = 30 + p * 320;
                    const gy = 250 - p * 140 + Math.sin(p * 10 + idx) * 14;
                    return <circle key={idx} cx={gx} cy={gy} r="13" fill="#fde047" stroke="#fef9c3" strokeWidth="3" />;
                  })}
                </svg>
              </MagnifierLens>

              <CauseEffectArrow
                fromX={450}
                fromY={1010}
                toX={495}
                toY={620}
                ctrlX={365}
                ctrlY={815}
                color="#facc15"
                startFrame={fSugar + 6}
                label="SUGAR FLOW"
                labelOffsetY={-20}
              />
            </>
          ) : null}
        </AbsoluteFill>
      ) : null}

      {/* Beat 5: Crystal-Clear Cell Analogy Comparison (Ice ONLY Outside Cells!) */}
      {showCellComparison ? (
        <ComparisonSplit
          startFrame={Math.round(tCompare * fps)}
          top={265}
          height={880}
          bridgeText="CELL SAVED!"
          bridgeColor="#facc15"
          left={{
            label: "INSIDE CELL",
            accentColor: "#facc15",
            content: (
              <svg width="260" height="340" viewBox="0 0 260 340">
                <circle cx="130" cy="170" r="108" fill="rgba(250, 204, 21, 0.25)" stroke="#facc15" strokeWidth="6" />
                <text x="130" y="158" textAnchor="middle" fill="#fef08a" fontFamily="'Space Grotesk', sans-serif" fontSize="22" fontWeight="800">
                  SYRUPY SHIELD
                </text>
                <text x="130" y="196" textAnchor="middle" fill="#ffffff" fontFamily="'Space Grotesk', sans-serif" fontSize="20" fontWeight="600">
                  STAYS LIQUID
                </text>
              </svg>
            ),
          }}
          right={{
            label: "BETWEEN CELLS",
            accentColor: "#38bdf8",
            content: (
              <svg width="260" height="340" viewBox="0 0 260 340">
                <rect x="20" y="40" width="220" height="260" rx="34" fill="rgba(56, 189, 248, 0.16)" />
                {/* Intact gold circles surrounded cleanly by outer blue ice crystals */}
                <polygon points="130,68 158,112 130,136 102,112" fill="#bae6fd" />
                <polygon points="62,210 98,238 62,272 34,238" fill="#e0f2fe" />
                <polygon points="196,204 226,238 196,272 166,238" fill="#bae6fd" />
                <circle cx="130" cy="195" r="46" fill="rgba(250,204,21,0.4)" stroke="#facc15" strokeWidth="4" />
              </svg>
            ),
          }}
        />
      ) : null}

      {/* Beat 6: Spring Sunshine Thaw & Awakening */}
      {showSpringRevival ? (
        <AbsoluteFill>
          <div
            style={{
              position: "absolute",
              right: 85,
              top: 225,
              width: 240,
              height: 240,
              borderRadius: "50%",
              background: "radial-gradient(circle, rgba(253, 224, 71, 0.85) 0%, rgba(253, 224, 71, 0) 72%)",
            }}
          />
          <div
            style={{
              position: "absolute",
              left: 95,
              top: 765,
              transform: `translateY(${t > tSpring + 4 ? -Math.abs(Math.sin((t - tSpring - 4) * 5)) * 55 : 0}px)`,
            }}
          >
            <ArticulatedWoodFrog
              frame={frame}
              freezeRatio={freezeRatio}
              heartPulse={heartPulse}
              breathPulse={1}
              cutawayOpacity={t < tSpring + 3.5 ? 0.85 : 0}
              iceCoverage={iceCoverage}
              scale={1.1}
            />
          </div>
        </AbsoluteFill>
      ) : null}

      <KineticCaptions captions={CAPTIONS} bottom={350} highlightColor="#4ade80" />
    </AbsoluteFill>
  );
};
