import React, { useMemo } from "react";
import { Audio } from "@remotion/media";
import type { Caption } from "@remotion/captions";
import {
  AbsoluteFill,
  Sequence,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { easeInOutCubic, easeOutExpo, springProgress, waveCycle } from "../../animations/primitives";
import { CauseEffectArrow } from "../../components/CauseEffectArrow";
import { ComparisonSplit } from "../../components/ComparisonSplit";
import { KineticCaptions } from "../../components/KineticCaptions";
import { MagnifierLens } from "../../components/MagnifierLens";
import { ProcessSequenceBar } from "../../components/ProcessSequenceBar";
import { findWordSec } from "../../components/captionTiming";
import { MetalSpoonSvg, RoomThermometerSvg, WoodSpoonSvg } from "./KitchenObjects";
import { MetalAtomicLatticeSvg, WarmFingerTouchSvg, WoodAirPocketsSvg } from "./ThermalMicroViews";
import captionsJson from "../../../public/metal-feels-colder/narration.captions.json";

const CAPTIONS = captionsJson as Caption[];

/**
 * Pilot 005 — Why Does Metal Feel Colder Than Wood in the Same Room?
 * UnknownEnergy V4 Structure E (Comparison Story) with zero-jargon everyday teaching.
 */
export const MetalFeelsColder: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const t = frame / fps;

  const tTwist = useMemo(() => findWordSec(CAPTIONS, "exact", 10.5, 6), []);
  const tSensor = useMemo(() => findWordSec(CAPTIONS, "skin", 18.0, 14), []);
  const tMetal = useMemo(() => findWordSec(CAPTIONS, "metal", 26.5, 22), []);
  const tWood = useMemo(() => findWordSec(CAPTIONS, "wood", 39.0, 33), []);

  const showComparison = t < tSensor;
  const showSensorCutaway = t >= tSensor && t < tMetal;
  const showMetalLattice = t >= tMetal && t < tWood;
  const showWoodPayoff = t >= tWood;

  const spoonBob = 7 * waveCycle(frame, 88);
  const fTwist = Math.round(tTwist * fps);
  const fSensor = Math.round(tSensor * fps);
  const fMetal = Math.round(tMetal * fps);
  const fWood = Math.round(tWood * fps);

  const woodCardOpacity = showComparison || showWoodPayoff ? 1 : 0;

  return (
    <AbsoluteFill style={{ backgroundColor: "#0c1424", overflow: "hidden" }}>
      <Audio src={staticFile("metal-feels-colder/master_audio.wav")} />

      {/* Warm sunlit kitchen ambient background */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(circle at 25% 18%, rgba(251, 191, 36, 0.24) 0%, rgba(14, 24, 42, 0.94) 62%, #070d18 100%)",
        }}
      />
      {/* Countertop surface horizon */}
      <div
        style={{
          position: "absolute",
          left: -40,
          right: -40,
          bottom: 0,
          height: 520,
          background: "linear-gradient(180deg, #332014 0%, #1c110a 100%)",
          borderTop: "4px solid rgba(251, 191, 36, 0.28)",
          boxShadow: "0 -24px 65px rgba(0,0,0,0.6)",
        }}
      />

      {/* Top unobtrusive learning progression bar */}
      <ProcessSequenceBar
        fps={fps}
        top={140}
        activeColor="#facc15"
        steps={[
          { label: "Touch Test", startSec: 0, accentColor: "#38bdf8" },
          { label: "Same Temp", startSec: tTwist - 1.5, accentColor: "#facc15" },
          { label: "Heat Speed", startSec: tSensor, accentColor: "#fb923c" },
          { label: "Inside Materials", startSec: tMetal, accentColor: "#22d3ee" },
        ]}
      />

      {/* Scene 1 & 2: Kitchen Spoons Comparison + Same Room Temperature Twist */}
      {showComparison ? (
        <ComparisonSplit
          startFrame={0}
          top={260}
          height={940}
          bridgeText={t >= tTwist - 0.35 ? "SAME TEMP" : "TOUCH TEST"}
          bridgeColor={t >= tTwist - 0.35 ? "#facc15" : "#38bdf8"}
          left={{
            label: "METAL",
            accentColor: "#38bdf8",
            content: (
              <div
                style={{
                  position: "relative",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  transform: `translateY(${spoonBob}px)`,
                }}
              >
                <MetalSpoonSvg chillIntensity={t >= tTwist ? 0.35 : 0.95} width={205} />
                {t >= tTwist - 0.6 ? (
                  <div
                    style={{
                      position: "absolute",
                      right: -45,
                      bottom: 40,
                      transform: `scale(${springProgress(frame, fps, fTwist - 12, 16, 130)})`,
                    }}
                  >
                    <RoomThermometerSvg fillLevel={0.56} tint="#facc15" />
                  </div>
                ) : null}
              </div>
            ),
          }}
          right={{
            label: "WOOD",
            accentColor: "#fb923c",
            content: (
              <div
                style={{
                  position: "relative",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  transform: `translateY(${-spoonBob * 0.7}px)`,
                }}
              >
                <WoodSpoonSvg warmIntensity={t >= tTwist ? 0.35 : 0.9} width={205} />
                {t >= tTwist - 0.6 ? (
                  <div
                    style={{
                      position: "absolute",
                      right: -45,
                      bottom: 40,
                      transform: `scale(${springProgress(frame, fps, fTwist - 12, 16, 130)})`,
                    }}
                  >
                    <RoomThermometerSvg fillLevel={0.56} tint="#facc15" />
                  </div>
                ) : null}
              </div>
            ),
          }}
        />
      ) : null}

      {/* Scene 3: Skin Detects How Fast Heat Escapes Your Body */}
      {showSensorCutaway ? (
        <AbsoluteFill style={{ opacity: springProgress(frame, fps, fSensor, 18, 130) }}>
          <div
            style={{
              position: "absolute",
              left: 0,
              right: 0,
              top: 300,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
            }}
          >
            <WarmFingerTouchSvg
              width={310}
              chillProgress={interpolate(frame, [fSensor + 15, fSensor + 130], [0.1, 0.72], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
                easing: easeInOutCubic,
              })}
            />

            {/* Surface touch bar */}
            <div
              style={{
                width: 640,
                height: 102,
                marginTop: -22,
                borderRadius: 28,
                background: "linear-gradient(90deg, #475569 0%, #94a3b8 50%, #64748b 100%)",
                border: "3px solid #e2e8f0",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontFamily: "'Space Grotesk', 'Segoe UI', sans-serif",
                fontSize: 30,
                fontWeight: 800,
                color: "#0f172a",
              }}
            >
              HEAT ESCAPING SKIN
            </div>
          </div>

          <CauseEffectArrow
            fromX={415}
            fromY={665}
            toX={245}
            toY={865}
            ctrlX={310}
            ctrlY={765}
            color="#fb923c"
            startFrame={fSensor + 12}
            label="HEAT OUT"
            labelOffsetY={36}
          />
          <CauseEffectArrow
            fromX={665}
            fromY={665}
            toX={835}
            toY={865}
            ctrlX={770}
            ctrlY={765}
            color="#fb923c"
            startFrame={fSensor + 18}
            label="FAST OR SLOW"
            labelOffsetY={36}
          />
        </AbsoluteFill>
      ) : null}

      {/* Scene 4: Inside Metal — Fast Heat Highway */}
      {showMetalLattice ? (
        <AbsoluteFill>
          <div
            style={{
              position: "absolute",
              left: 90,
              top: 325,
              transform: `scale(${springProgress(frame, fps, fMetal, 18, 120)})`,
            }}
          >
            <MetalSpoonSvg chillIntensity={1} width={220} />
          </div>

          <div
            style={{
              position: "absolute",
              left: 165,
              top: 245,
              transform: `scale(0.62) rotate(-18deg)`,
              opacity: springProgress(frame, fps, fMetal + 14, 18, 120),
            }}
          >
            <WarmFingerTouchSvg
              width={250}
              chillProgress={interpolate(frame, [fMetal + 30, fWood - 15], [0.2, 0.95], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              })}
            />
          </div>

          <MagnifierLens
            cx={655}
            cy={790}
            radius={220}
            startFrame={fMetal + 8}
            ringColor="#38bdf8"
            targetX={260}
            targetY={475}
            caption="METAL ATOMS + FAST ELECTRONS = HEAT HIGHWAY"
          >
            <MetalAtomicLatticeSvg frame={frame} />
          </MagnifierLens>

          <CauseEffectArrow
            fromX={335}
            fromY={440}
            toX={545}
            toY={575}
            ctrlX={455}
            ctrlY={430}
            color="#38bdf8"
            startFrame={fMetal + 18}
            label="DRAINS FAST"
          />
        </AbsoluteFill>
      ) : null}

      {/* Scene 5: Inside Wood — Trapped Air Pockets Keep Heat Warm + Final Comparison */}
      {showWoodPayoff ? (
        <AbsoluteFill style={{ opacity: woodCardOpacity }}>
          <div
            style={{
              position: "absolute",
              left: 85,
              top: 325,
              transform: `scale(${springProgress(frame, fps, fWood, 18, 120)})`,
            }}
          >
            <WoodSpoonSvg warmIntensity={1} width={215} />
          </div>

          <div
            style={{
              position: "absolute",
              left: 158,
              top: 245,
              transform: `scale(0.62) rotate(-18deg)`,
              opacity: springProgress(frame, fps, fWood + 8, 18, 120),
            }}
          >
            <WarmFingerTouchSvg width={250} chillProgress={0.05} />
          </div>

          <MagnifierLens
            cx={645}
            cy={725}
            radius={218}
            startFrame={fWood + 8}
            ringColor="#fb923c"
            targetX={245}
            targetY={465}
            caption="TRAPPED AIR POCKETS KEEP WARMTH RIGHT HERE"
          >
            <WoodAirPocketsSvg frame={frame} />
          </MagnifierLens>

          <Sequence from={Math.min(durationInFrames - 95, fWood + 145)}>
            <div
              style={{
                position: "absolute",
                left: 64,
                right: 120,
                top: 1055,
                display: "flex",
                justifyContent: "space-between",
                gap: 16,
                opacity: interpolate(
                  frame,
                  [Math.min(durationInFrames - 95, fWood + 145), Math.min(durationInFrames - 75, fWood + 165)],
                  [0, 1],
                  { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: easeOutExpo }
                ),
              }}
            >
              <div
                style={{
                  flex: 1,
                  padding: "14px 16px",
                  borderRadius: 22,
                  background: "rgba(12, 74, 110, 0.85)",
                  border: "2px solid #38bdf8",
                  textAlign: "center",
                  fontFamily: "'Space Grotesk', 'Segoe UI', sans-serif",
                  fontSize: 24,
                  fontWeight: 800,
                  color: "#e0f2fe",
                }}
              >
                METAL: STEALS HEAT
              </div>
              <div
                style={{
                  flex: 1,
                  padding: "14px 16px",
                  borderRadius: 22,
                  background: "rgba(124, 45, 18, 0.85)",
                  border: "2px solid #fb923c",
                  textAlign: "center",
                  fontFamily: "'Space Grotesk', 'Segoe UI', sans-serif",
                  fontSize: 24,
                  fontWeight: 800,
                  color: "#ffedd5",
                }}
              >
                WOOD: KEEPS HEAT
              </div>
            </div>
          </Sequence>
        </AbsoluteFill>
      ) : null}

      <KineticCaptions captions={CAPTIONS} bottom={350} highlightColor="#facc15" />
    </AbsoluteFill>
  );
};
