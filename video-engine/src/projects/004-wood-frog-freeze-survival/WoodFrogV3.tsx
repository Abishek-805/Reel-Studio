import React from "react";
import { Audio } from "@remotion/media";
import type { Caption } from "@remotion/captions";
import {
  AbsoluteFill,
  Img,
  Series,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import captionsJson from "../../../public/wood-frog-freeze-survival/narration_v3.captions.json";
import { easeInOutCubic, easeOutExpo, waveCycle } from "../../animations/primitives";
import { ArticulatedWoodFrog } from "../../components/ArticulatedWoodFrog";
import { KineticCaptions } from "../../components/KineticCaptions";

const CAPTIONS = captionsJson as Caption[];

const SNOWFLAKES = [
  { x: 160, y: 190, r: 5, phase: 0, speed: 2.6 },
  { x: 380, y: 410, r: 6, phase: 14, speed: 2.2 },
  { x: 610, y: 240, r: 4.5, phase: 22, speed: 2.8 },
  { x: 850, y: 360, r: 6, phase: 8, speed: 2.4 },
  { x: 260, y: 760, r: 5, phase: 31, speed: 2.1 },
  { x: 740, y: 690, r: 5, phase: 12, speed: 2.5 },
];

const Beat1And2WinterFreeze: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  // Frog alive 0..102f (heartbeats at 0.35s & 1.65s), then freezes cleanly right on "heart stops beating" (~f102 = 3.4s)
  const freezeRatio = interpolate(frame, [16, 118], [0.22, 0.98], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOutExpo,
  });
  const stoppedHeart = frame >= 104;
  const heartPulse = stoppedHeart ? 0 : interpolate(frame, [0, 88, 104], [1, 0.72, 0]);
  const breathPulse = stoppedHeart ? 0 : interpolate(frame, [0, 94], [0.9, 0]);

  const zoom = interpolate(frame, [0, 110, durationInFrames], [1.0, 1.09, 1.24], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeInOutCubic,
  });

  const labelOpacity =
    frame >= 108
      ? interpolate(frame, [108, 122, durationInFrames - 18, durationInFrames], [0, 1, 1, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      : 0;

  return (
    <AbsoluteFill style={{ backgroundColor: "#04101e", overflow: "hidden" }}>
      <Img
        src={staticFile("wood-frog-freeze-survival/winter_forest_bg.png")}
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
          transform: `scale(${zoom})`,
        }}
      />
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(180deg, rgba(4,14,26,0.20) 0%, rgba(4,14,26,0.08) 50%, rgba(3,10,18,0.70) 100%)",
        }}
      />

      <div
        style={{
          position: "absolute",
          inset: 0,
          transform: `scale(${zoom})`,
          transformOrigin: "50% 54%",
        }}
      >
        <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
          {SNOWFLAKES.map((s, idx) => (
            <circle
              key={idx}
              cx={s.x + 18 * Math.sin((frame + s.phase) * 0.06)}
              cy={(s.y + frame * s.speed + s.phase * 25) % 1420}
              r={s.r}
              fill="#e0f2fe"
              fillOpacity={0.75}
            />
          ))}
        </svg>

        {/* Large Prominent Frosted Wood Frog grounded on woodland bank */}
        <div style={{ position: "absolute", left: 65, top: 875 }}>
          <ArticulatedWoodFrog
            frame={frame}
            freezeRatio={freezeRatio}
            heartPulse={heartPulse}
            breathPulse={breathPulse}
            cutawayOpacity={interpolate(frame, [30, 88], [0.45, 0.96], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })}
            iceCoverage={freezeRatio}
            scale={1.30}
          />
        </div>
      </div>

      {/* Single minimal non-cluttered status cue */}
      {labelOpacity > 0 && (
        <div
          style={{
            position: "absolute",
            top: 410,
            left: 85,
            right: 145,
            textAlign: "center",
            opacity: labelOpacity,
          }}
        >
          <div
            style={{
              color: "#e0f2fe",
              fontSize: 40,
              fontWeight: 900,
              fontFamily: "system-ui, sans-serif",
              textShadow: "0 3px 14px rgba(2,10,20,0.95), 0 0 26px rgba(2,10,20,0.9)",
            }}
          >
            {frame >= 152 ? "ICE OUTSIDE CELLS" : "HEARTBEAT STOPPED"}
          </div>
        </div>
      )}
    </AbsoluteFill>
  );
};

const Beat3CellSyrupShield: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  // One crystal-clear cellular cutaway: large golden liquid cell protected by glucose + urea vs exterior ice shards
  const zoom = interpolate(frame, [0, durationInFrames], [1.0, 1.12], {
    easing: easeInOutCubic,
  });
  const syrupFill = interpolate(frame, [0, 72], [0.25, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOutExpo,
  });
  const flex = 1 + 0.03 * waveCycle(frame, 28);

  const molecules = [
    { dx: -135, dy: -102, k: "GLUCOSE" },
    { dx: 128, dy: -105, k: "UREA" },
    { dx: -158, dy: 72, k: "UREA" },
    { dx: 148, dy: 78, k: "GLUCOSE" },
    { dx: 0, dy: -162, k: "GLUCOSE" },
    { dx: 0, dy: 162, k: "UREA" },
  ];

  return (
    <AbsoluteFill style={{ backgroundColor: "#041222", overflow: "hidden" }}>
      <Img
        src={staticFile("wood-frog-freeze-survival/winter_forest_bg.png")}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          opacity: 0.25,
          transform: `scale(${zoom * 1.1})`,
        }}
      />
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(circle at 50% 48%, rgba(245,158,11,0.14) 0%, rgba(4,16,30,0.84) 72%)",
        }}
      />

      <svg
        width={1080}
        height={1920}
        style={{
          position: "absolute",
          inset: 0,
          transform: `scale(${zoom})`,
          transformOrigin: "50% 49%",
        }}
      >
        <defs>
          <radialGradient id="v3SyrupCell" cx="44%" cy="38%" r="60%">
            <stop offset="0%" stopColor="#fef08a" stopOpacity={0.96} />
            <stop offset="58%" stopColor="#ea580c" stopOpacity={0.6 + 0.34 * syrupFill} />
            <stop offset="100%" stopColor="#9a3412" stopOpacity={0.94} />
          </radialGradient>
        </defs>

        {/* Exterior ice crystals outside membrane */}
        {[25, 85, 145, 205, 265, 325].map((deg) => {
          const rad = (deg * Math.PI) / 180;
          const dist = 345 - 12 * waveCycle(frame, 36, deg);
          const x = 540 + Math.cos(rad) * dist;
          const y = 920 + Math.sin(rad) * dist;
          return (
            <g key={deg} transform={`translate(${x}, ${y}) rotate(${deg + 90})`}>
              <polygon
                points="-44,44 0,-52 44,44"
                fill="#38bdf8"
                fillOpacity={0.58}
                stroke="#e0f2fe"
                strokeWidth={3.5}
              />
            </g>
          );
        })}

        {/* Large Living Cell Protected by Glucose + Urea Syrup */}
        <g transform={`translate(540, 920) scale(${flex})`}>
          <circle r={285} fill="#f59e0b" fillOpacity={0.14 * syrupFill} />
          <circle r={245} fill="url(#v3SyrupCell)" stroke="#fef08a" strokeWidth={7} />

          {molecules.map((m, idx) => {
            const x = m.dx * (0.4 + 0.6 * syrupFill) + 12 * Math.sin(frame * 0.05 + idx);
            const y = m.dy * (0.4 + 0.6 * syrupFill) + 10 * Math.cos(frame * 0.04 + idx);
            const isGlu = m.k === "GLUCOSE";
            return (
              <g key={idx} transform={`translate(${x}, ${y})`} opacity={syrupFill}>
                <circle r={34} fill={isGlu ? "#facc15" : "#38bdf8"} stroke="#ffffff" strokeWidth={2.5} />
                <text
                  x={0}
                  y={7}
                  textAnchor="middle"
                  fill="#0f172a"
                  fontSize={16}
                  fontWeight={900}
                  fontFamily="system-ui, sans-serif"
                >
                  {isGlu ? "GLU" : "UREA"}
                </text>
              </g>
            );
          })}

          <text
            x={0}
            y={10}
            textAnchor="middle"
            fill="#ffffff"
            fontSize={34}
            fontWeight={900}
            fontFamily="system-ui, sans-serif"
            style={{ textShadow: "0 3px 12px rgba(0,0,0,0.85)" }}
          >
            UNFROZEN SYRUP
          </text>
        </g>

        <text
          x={540}
          y={455}
          textAnchor="middle"
          fill="#bae6fd"
          fontSize={36}
          fontWeight={900}
          fontFamily="system-ui, sans-serif"
          style={{ filter: "drop-shadow(0 3px 10px rgba(0,0,0,0.85))" }}
        >
          ICE STAYS OUTSIDE CELL
        </text>
      </svg>
    </AbsoluteFill>
  );
};

const Beat4SpringThawPayoff: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  // 0..64f: Snow melts into warm sunlit spring forest; f66 (17.00s): heart kicks right back on; f96..140: lively hop!
  const springBlend = interpolate(frame, [0, 62], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeInOutCubic,
  });
  const freezeRatio = interpolate(frame, [0, 68], [0.95, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOutExpo,
  });
  const heartRestarted = frame >= 66;
  const heartPulse = heartRestarted ? interpolate(frame, [66, 92], [0.5, 1], { extrapolateRight: "clamp" }) : 0;
  const breathPulse = heartRestarted ? interpolate(frame, [72, 98], [0.4, 1], { extrapolateRight: "clamp" }) : 0;

  // Joyful spring hop on "and it hops away fine." (f102..146)
  const hopPhase = frame >= 102 && frame <= 144 ? (frame - 102) / 42 : 0;
  const hopArcY = hopPhase > 0 && hopPhase < 1 ? -110 * Math.sin(Math.PI * hopPhase) : 0;
  const hopMoveX = interpolate(frame, [102, 144], [0, 135], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOutExpo,
  });

  return (
    <AbsoluteFill style={{ backgroundColor: "#0a1f16", overflow: "hidden" }}>
      <Img
        src={staticFile("wood-frog-freeze-survival/winter_forest_bg.png")}
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
          opacity: 1 - springBlend,
        }}
      />
      <Img
        src={staticFile("wood-frog-freeze-survival/spring_forest_bg.png")}
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
          opacity: springBlend,
          transform: `scale(${interpolate(frame, [0, durationInFrames], [1.06, 1.0])})`,
        }}
      />
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(180deg, rgba(6,22,16,0.18) 0%, rgba(12,34,24,0.05) 50%, rgba(4,16,12,0.68) 100%)",
        }}
      />

      <div style={{ position: "absolute", left: 65 + hopMoveX, top: 875 + hopArcY }}>
        <ArticulatedWoodFrog
          frame={frame}
          freezeRatio={freezeRatio}
          heartPulse={heartPulse}
          breathPulse={breathPulse}
          cutawayOpacity={interpolate(frame, [0, 75, 130], [0.9, 0.9, 0.3], { extrapolateRight: "clamp" })}
          iceCoverage={freezeRatio}
          scale={1.30}
        />
      </div>
    </AbsoluteFill>
  );
};

export const WoodFrogV3: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#04101e" }}>
      <Audio src={staticFile("wood-frog-freeze-survival/master_audio_v3.wav")} />

      <Series>
        <Series.Sequence durationInFrames={243}>
          <Beat1And2WinterFreeze />
        </Series.Sequence>
        <Series.Sequence durationInFrames={201}>
          <Beat3CellSyrupShield />
        </Series.Sequence>
        <Series.Sequence durationInFrames={168}>
          <Beat4SpringThawPayoff />
        </Series.Sequence>
      </Series>

      <KineticCaptions captions={CAPTIONS} bottom={320} highlightColor="#38bdf8" />
    </AbsoluteFill>
  );
};
