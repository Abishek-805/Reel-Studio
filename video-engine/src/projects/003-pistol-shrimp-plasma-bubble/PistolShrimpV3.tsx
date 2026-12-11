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
import captionsJson from "../../../public/pistol-shrimp-plasma-bubble/narration_v3.captions.json";
import { easeInOutCubic, easeOutExpo, waveCycle } from "../../animations/primitives";
import { ArticulatedPistolShrimp } from "../../components/ArticulatedPistolShrimp";
import { KineticCaptions } from "../../components/KineticCaptions";

const CAPTIONS = captionsJson as Caption[];

const Beat1HookAndSetup: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  // Cock wide -> fast snap right on "fire a shockwave" (~f42 = 1.40s) -> push closer toward claw f95..180
  const clawOpenDeg = interpolate(frame, [0, 34, 41, 46, 130, durationInFrames], [36, 54, 54, 0, 0, 28], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOutExpo,
  });

  const cameraScale = interpolate(frame, [0, 44, 100, durationInFrames], [1.02, 1.09, 1.06, 1.24], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeInOutCubic,
  });
  const cameraShiftX = interpolate(frame, [100, durationInFrames], [0, -110], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeInOutCubic,
  });
  const recoil =
    frame >= 42 && frame <= 58
      ? 12 * Math.sin((frame - 42) * 0.9) * Math.exp(-(frame - 42) * 0.16)
      : 0;

  const bubbleProgress = interpolate(frame, [42, 64, 70], [0, 1, 0.2], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOutExpo,
  });
  const bubbleVisible = frame >= 42 && frame <= 71;
  const flashOpacity = frame >= 66 && frame <= 78 ? interpolate(frame, [66, 69, 78], [0, 0.95, 0]) : 0;
  const shockRingR = interpolate(frame, [66, 114], [18, 420], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOutExpo,
  });
  const shockOpacity = frame >= 66 && frame <= 116 ? interpolate(frame, [66, 72, 116], [0, 0.9, 0]) : 0;

  const fishStunned = frame >= 69;
  const fishX = fishStunned
    ? interpolate(frame, [69, 120, durationInFrames], [785, 895, 920], { extrapolateRight: "clamp", easing: easeOutExpo })
    : interpolate(frame, [0, 69], [835, 780]);
  const fishY = fishStunned
    ? 850 + interpolate(frame, [69, 120], [0, 95], { extrapolateRight: "clamp" })
    : 850 + 12 * waveCycle(frame, 42);
  const fishTilt = fishStunned
    ? interpolate(frame, [69, 90], [0, 152], { extrapolateRight: "clamp", easing: easeOutExpo })
    : -6 * waveCycle(frame, 36);

  return (
    <AbsoluteFill style={{ backgroundColor: "#031524", overflow: "hidden" }}>
      <div
        style={{
          position: "absolute",
          inset: -40,
          transform: `translate(${recoil + cameraShiftX * 0.4}px, 0px) scale(${cameraScale})`,
          transformOrigin: "52% 52%",
        }}
      >
        <Img
          src={staticFile("pistol-shrimp-plasma-bubble/reef_floor_bg.png")}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(180deg, rgba(2,12,22,0.18) 0%, rgba(2,12,22,0.06) 52%, rgba(2,10,18,0.68) 100%)",
          }}
        />
      </div>

      <div
        style={{
          position: "absolute",
          inset: 0,
          transform: `translate(${cameraShiftX + recoil}px, 0px) scale(${cameraScale})`,
          transformOrigin: "54% 52%",
        }}
      >
        {/* Large Hero Pistol Shrimp centered cleanly with tail fan + claw fully in frame */}
        <div style={{ position: "absolute", left: 75, top: 720 }}>
          <ArticulatedPistolShrimp
            frame={frame}
            clawOpenDeg={clawOpenDeg}
            scale={1.24}
            facing={1}
          />
        </div>

        <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
          {frame >= 40 && frame <= 72 && (
            <g opacity={interpolate(frame, [40, 48, 72], [0, 0.92, 0])}>
              <line x1={735} y1={952} x2={845} y2={946} stroke="#bae6fd" strokeWidth={9} strokeLinecap="round" />
              <line x1={740} y1={966} x2={835} y2={962} stroke="#ffffff" strokeWidth={5} strokeLinecap="round" />
            </g>
          )}
          {bubbleVisible && (
            <circle
              cx={775 + bubbleProgress * 55}
              cy={952}
              r={14 + bubbleProgress * 44}
              fill="rgba(186, 230, 253, 0.30)"
              stroke="#e0f2fe"
              strokeWidth={5}
            />
          )}
          {shockOpacity > 0 && (
            <g opacity={shockOpacity}>
              <circle cx={830} cy={952} r={shockRingR} fill="none" stroke="#ffffff" strokeWidth={8} />
              <circle cx={830} cy={952} r={shockRingR * 0.7} fill="none" stroke="#38bdf8" strokeWidth={5} />
            </g>
          )}
          {flashOpacity > 0 && (
            <circle cx={830} cy={952} r={52} fill="#fef08a" opacity={flashOpacity} />
          )}

          {/* Target reef fish */}
          <g transform={`translate(${fishX}, ${fishY}) rotate(${fishTilt})`}>
            <ellipse cx={0} cy={0} rx={62} ry={28} fill="#eab308" stroke="#422006" strokeWidth={3.5} />
            <polygon points="-58,0 -98,-26 -88,0 -98,26" fill="#f59e0b" stroke="#422006" strokeWidth={3} />
            <circle cx={34} cy={-6} r={7} fill="#0f172a" />
            <circle cx={36} cy={-8} r={2.5} fill="#ffffff" />
          </g>
        </svg>
      </div>
    </AbsoluteFill>
  );
};

const Beat2SnapAndBubble: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  // Macro zoom onto translucent snapper claw snapping shut -> bubble tearing open in reef water
  const zoom = interpolate(frame, [0, durationInFrames], [1.0, 1.18], {
    easing: easeInOutCubic,
  });
  const clawOpenDeg = interpolate(frame, [0, 26, 33, 44, durationInFrames], [44, 48, 0, 0, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOutExpo,
  });
  const plungerGlow = interpolate(frame, [0, 28, 46, durationInFrames], [0.4, 1, 0.85, 0.6], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const jetActive = frame >= 34;
  const jetLen = interpolate(frame, [34, 65], [0, 340], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOutExpo,
  });
  const bubbleRadius = interpolate(frame, [46, 108, durationInFrames], [14, 155, 165], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOutExpo,
  });

  return (
    <AbsoluteFill style={{ backgroundColor: "#031524", overflow: "hidden" }}>
      <Img
        src={staticFile("pistol-shrimp-plasma-bubble/reef_floor_bg.png")}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          opacity: 0.72,
          transform: `scale(${zoom * 1.12})`,
        }}
      />
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(circle at 58% 52%, rgba(14,116,144,0.22) 0%, rgba(2,12,22,0.72) 82%)",
        }}
      />

      <div
        style={{
          position: "absolute",
          inset: 0,
          transform: `scale(${zoom})`,
          transformOrigin: "54% 52%",
        }}
      >
        <div style={{ position: "absolute", left: -160, top: 690 }}>
          <ArticulatedPistolShrimp
            frame={frame}
            clawOpenDeg={clawOpenDeg}
            cutawayMode={true}
            plungerGlow={plungerGlow}
            scale={1.48}
            facing={1}
          />
        </div>

        <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
          <defs>
            <radialGradient id="v3VaporBubble" cx="38%" cy="34%" r="65%">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="0.92" />
              <stop offset="40%" stopColor="#7dd3fc" stopOpacity="0.35" />
              <stop offset="100%" stopColor="#38bdf8" stopOpacity="0.75" />
            </radialGradient>
          </defs>
          {jetActive && (
            <path
              d={`M 620 982 L ${620 + jetLen} 954 L ${620 + jetLen} 1018 L 620 1002 Z`}
              fill="rgba(186, 230, 253, 0.55)"
            />
          )}
          {frame >= 46 && (
            <g transform="translate(770, 985)">
              <circle r={bubbleRadius} fill="url(#v3VaporBubble)" stroke="#e0f2fe" strokeWidth={5} />
              <path
                d={`M ${-bubbleRadius * 0.52} ${-bubbleRadius * 0.24} A ${bubbleRadius * 0.65} ${bubbleRadius * 0.65} 0 0 1 ${-bubbleRadius * 0.1} ${-bubbleRadius * 0.6}`}
                fill="none"
                stroke="#ffffff"
                strokeWidth={7}
                strokeLinecap="round"
                opacity={0.8}
              />
            </g>
          )}
        </svg>
      </div>
    </AbsoluteFill>
  );
};

const Beat3CollapseAndFlash: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  // Bubble crushes inward f0..64 -> COLLAPSE FLASH right at f64 (12.13s, matching "bubble collapses")
  const collapsed = frame >= 64;
  const bubbleR = collapsed
    ? 8
    : interpolate(frame, [0, 48, 64], [185, 62, 10], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: easeInOutCubic,
      });
  const arrowsOpacity = frame < 64 ? interpolate(frame, [0, 12, 58, 64], [0, 1, 1, 0]) : 0;

  const flashR = collapsed
    ? interpolate(frame, [64, 74, 130, 150, durationInFrames], [30, 250, 95, 165, 70], {
        extrapolateRight: "clamp",
        easing: easeOutExpo,
      })
    : 0;
  const flashAlpha = collapsed
    ? interpolate(frame, [64, 70, 135, durationInFrames], [1, 0.96, 0.72, 0.36], {
        extrapolateRight: "clamp",
      })
    : 0;
  const ring1 = collapsed ? interpolate(frame, [64, 175], [20, 820], { extrapolateRight: "clamp", easing: easeOutExpo }) : 0;
  const ring2 = collapsed && frame >= 74 ? interpolate(frame, [74, 195], [20, 700], { extrapolateRight: "clamp", easing: easeOutExpo }) : 0;
  const ring3 = collapsed && frame >= 86 ? interpolate(frame, [86, durationInFrames], [20, 580], { extrapolateRight: "clamp", easing: easeOutExpo }) : 0;
  const shake =
    frame >= 64 && frame <= 92
      ? 16 * Math.sin((frame - 64) * 1.1) * Math.exp(-(frame - 64) * 0.14)
      : 0;

  const heatAlpha =
    frame >= 120
      ? interpolate(frame, [120, 136, 212, durationInFrames], [0, 1, 1, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      : 0;

  return (
    <AbsoluteFill style={{ backgroundColor: "#020b16", overflow: "hidden" }}>
      <Img
        src={staticFile("pistol-shrimp-plasma-bubble/hydro_abyss_bg.png")}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          opacity: 0.78,
          transform: `translate(${shake}px, ${-shake * 0.4}px) scale(1.08)`,
        }}
      />
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(circle at 50% 48%, rgba(251,146,60,0.16) 0%, rgba(2,10,20,0.78) 82%)",
        }}
      />

      <svg
        width={1080}
        height={1920}
        style={{
          position: "absolute",
          inset: 0,
          transform: `translate(${shake}px, ${-shake * 0.3}px)`,
        }}
      >
        <defs>
          <radialGradient id="v3FlashCore" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="1" />
            <stop offset="32%" stopColor="#fef08a" stopOpacity="0.95" />
            <stop offset="68%" stopColor="#fb923c" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#ea580c" stopOpacity="0" />
          </radialGradient>
        </defs>

        {arrowsOpacity > 0 && (
          <g opacity={arrowsOpacity} stroke="#38bdf8" strokeWidth={6} strokeLinecap="round">
            {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => {
              const rad = (deg * Math.PI) / 180;
              return (
                <line
                  key={deg}
                  x1={540 + Math.cos(rad) * (bubbleR + 150)}
                  y1={920 + Math.sin(rad) * (bubbleR + 150)}
                  x2={540 + Math.cos(rad) * (bubbleR + 28)}
                  y2={920 + Math.sin(rad) * (bubbleR + 28)}
                />
              );
            })}
          </g>
        )}

        {!collapsed && (
          <circle
            cx={540}
            cy={920}
            r={bubbleR}
            fill="rgba(125, 211, 252, 0.26)"
            stroke="#e0f2fe"
            strokeWidth={6}
          />
        )}

        {collapsed && (
          <g opacity={interpolate(frame, [64, 74, durationInFrames - 20, durationInFrames], [0.95, 0.9, 0.35, 0.12])}>
            <circle cx={540} cy={920} r={ring1} fill="none" stroke="#ffffff" strokeWidth={9} />
            {ring2 > 0 && <circle cx={540} cy={920} r={ring2} fill="none" stroke="#38bdf8" strokeWidth={6} />}
            {ring3 > 0 && <circle cx={540} cy={920} r={ring3} fill="none" stroke="#fbbf24" strokeWidth={5} />}
          </g>
        )}

        {collapsed && (
          <g opacity={flashAlpha}>
            <circle cx={540} cy={920} r={flashR} fill="url(#v3FlashCore)" />
            <circle cx={540} cy={920} r={20} fill="#ffffff" />
            <line x1={450} y1={920} x2={630} y2={920} stroke="#ffffff" strokeWidth={5} />
            <line x1={540} y1={830} x2={540} y2={1010} stroke="#ffffff" strokeWidth={5} />
          </g>
        )}

        {/* Single clean callout during core heat line — zero dashboard box clutter */}
        {heatAlpha > 0 && (
          <g opacity={heatAlpha}>
            <text
              x={540}
              y={650}
              textAnchor="middle"
              fill="#fde047"
              fontSize={48}
              fontWeight={900}
              fontFamily="system-ui, sans-serif"
              style={{ filter: "drop-shadow(0 4px 12px rgba(0,0,0,0.85))" }}
            >
              THOUSANDS OF DEGREES
            </text>
            <text
              x={540}
              y={700}
              textAnchor="middle"
              fill="#e0f2fe"
              fontSize={28}
              fontWeight={700}
              fontFamily="system-ui, sans-serif"
              style={{ filter: "drop-shadow(0 2px 8px rgba(0,0,0,0.85))" }}
            >
              Briefly inside the collapsing bubble
            </text>
          </g>
        )}
      </svg>
    </AbsoluteFill>
  );
};

const Beat4Payoff: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  const advanceX = interpolate(frame, [0, durationInFrames], [-20, 125], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOutExpo,
  });
  const ringR = interpolate(frame, [0, 56], [40, 340], { extrapolateRight: "clamp", easing: easeOutExpo });
  const ringAlpha = interpolate(frame, [0, 56], [0.65, 0], { extrapolateRight: "clamp" });

  return (
    <AbsoluteFill style={{ backgroundColor: "#031524", overflow: "hidden" }}>
      <Img
        src={staticFile("pistol-shrimp-plasma-bubble/reef_floor_bg.png")}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          transform: `scale(${interpolate(frame, [0, durationInFrames], [1.08, 1.0])})`,
        }}
      />
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(180deg, rgba(2,12,22,0.18) 0%, rgba(2,12,22,0.06) 52%, rgba(2,10,18,0.68) 100%)",
        }}
      />

      <div style={{ position: "absolute", left: 65 + advanceX, top: 720 }}>
        <ArticulatedPistolShrimp frame={frame} clawOpenDeg={6} scale={1.24} facing={1} />
      </div>

      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
        {ringAlpha > 0 && (
          <circle cx={850} cy={950} r={ringR} fill="none" stroke="#38bdf8" strokeWidth={5} opacity={ringAlpha} />
        )}
        <g transform="translate(860, 960) rotate(155)">
          <ellipse cx={0} cy={0} rx={62} ry={28} fill="#eab308" stroke="#422006" strokeWidth={3.5} />
          <polygon points="-58,0 -98,-26 -88,0 -98,26" fill="#f59e0b" stroke="#422006" strokeWidth={3} />
          <circle cx={34} cy={-6} r={7} fill="#0f172a" />
        </g>
      </svg>
    </AbsoluteFill>
  );
};

export const PistolShrimpV3: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#020b16" }}>
      <Audio src={staticFile("pistol-shrimp-plasma-bubble/master_audio_v3.wav")} />

      <Series>
        <Series.Sequence durationInFrames={180}>
          <Beat1HookAndSetup />
        </Series.Sequence>
        <Series.Sequence durationInFrames={120}>
          <Beat2SnapAndBubble />
        </Series.Sequence>
        <Series.Sequence durationInFrames={228}>
          <Beat3CollapseAndFlash />
        </Series.Sequence>
        <Series.Sequence durationInFrames={108}>
          <Beat4Payoff />
        </Series.Sequence>
      </Series>

      <KineticCaptions captions={CAPTIONS} bottom={320} highlightColor="#38bdf8" />
    </AbsoluteFill>
  );
};
