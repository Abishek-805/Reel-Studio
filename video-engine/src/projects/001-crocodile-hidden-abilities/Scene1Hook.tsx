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
  easeOutExpo,
  parallaxShift,
  springProgress,
  waveCycle,
} from "../../animations/primitives";
import { ArticulatedCrocodile } from "../../components/ArticulatedCrocodile";

const WATERLINE_Y = 1045;

export const Scene1Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const progress = interpolate(frame, [0, durationInFrames], [0, 1], {
    easing: easeInOutCubic,
  });

  const cameraScale = interpolate(progress, [0, 1], [1.0, 1.13]);
  const bgShiftX = parallaxShift(progress, 0.35, 55);
  const mgShiftX = parallaxShift(progress, 1.25, 90);

  const emerge = interpolate(frame, [0, 70], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOutExpo,
  });
  const crocY = interpolate(emerge, [0, 1], [76, -12]) + 4 * waveCycle(frame, 60);
  const headPitch = interpolate(emerge, [0, 1], [-2.2, 0.6]);
  const tailSwing = 14 * waveCycle(frame, 48);
  const jawBreath = 2.5 * Math.max(0, waveCycle(frame, 54, 12));

  const blink =
    frame >= 74 && frame <= 81
      ? interpolate(frame, [74, 77, 81], [1, 0.12, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      : 1;

  const waveShift = 28 * waveCycle(frame, 64);
  const rippleA = (frame % 44) / 44;
  const rippleB = ((frame + 22) % 44) / 44;
  const hookPop = springProgress(frame, fps, 2, 18, 160);

  return (
    <AbsoluteFill style={{ backgroundColor: "#040b14", overflow: "hidden" }}>
      <AbsoluteFill style={{ scale: cameraScale, transformOrigin: "540px 1020px" }}>
        {/* ComfyUI Misty Twilight Swamp Background */}
        <AbsoluteFill style={{ translate: `${bgShiftX}px 0px`, scale: 1.08 }}>
          <Img
            src={staticFile("crocodile-hidden-abilities/swamp_dusk_bg.png")}
            style={{ width: 1080, height: 1920, objectFit: "cover" }}
          />
          <div
            style={{
              position: "absolute",
              inset: 0,
              background:
                "linear-gradient(180deg, rgba(4,11,20,0.42) 0%, rgba(8,28,36,0.16) 45%, rgba(4,14,22,0.72) 100%)",
            }}
          />
        </AbsoluteFill>

        {/* ComfyUI Midground Reeds Parallax */}
        <div
          style={{
            position: "absolute",
            left: -130,
            bottom: 470,
            width: 1060,
            height: 880,
            translate: `${mgShiftX}px 0px`,
            opacity: 0.48,
            maskImage:
              "radial-gradient(ellipse 62% 56% at 45% 54%, black 30%, transparent 86%)",
            WebkitMaskImage:
              "radial-gradient(ellipse 62% 56% at 45% 54%, black 30%, transparent 86%)",
          }}
        >
          <Img
            src={staticFile("crocodile-hidden-abilities/swamp_reeds_mg.png")}
            style={{ width: "100%", height: "100%", objectFit: "contain" }}
          />
        </div>

        {/* Articulated Emerging Crocodile Rig + Water Cutaway */}
        <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
          <defs>
            <linearGradient id="s1Water" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#14b8a6" stopOpacity="0.26" />
              <stop offset="35%" stopColor="#083842" stopOpacity="0.52" />
              <stop offset="100%" stopColor="#020b10" stopOpacity="0.88" />
            </linearGradient>
          </defs>

          <ArticulatedCrocodile
            translateY={crocY}
            pitchDeg={headPitch}
            jawOpenDeg={jawBreath}
            tailSwing={tailSwing}
            blink={blink}
            nostrilScale={1 + 0.08 * Math.max(0, waveCycle(frame, 46))}
            showLimbs
          />

          {/* Waterline & Ripples */}
          <path
            d={`M -60 ${WATERLINE_Y + 4} Q ${240 + waveShift * 0.3} ${WATERLINE_Y - 10} 540 ${WATERLINE_Y + 4} T 1140 ${WATERLINE_Y - 4} L 1140 1920 L -60 1920 Z`}
            fill="url(#s1Water)"
          />
          <path
            d={`M -60 ${WATERLINE_Y + 2} Q ${240 + waveShift} ${WATERLINE_Y - 12} 540 ${WATERLINE_Y + 3} T 1140 ${WATERLINE_Y - 2}`}
            fill="none"
            stroke="#5eead4"
            strokeWidth={4}
            strokeOpacity={0.82}
          />
          <ellipse
            cx={550}
            cy={WATERLINE_Y + 12}
            rx={80 + rippleA * 210}
            ry={10 + rippleA * 18}
            fill="none"
            stroke="#99f6e4"
            strokeWidth={2.5}
            strokeOpacity={0.8 * (1 - rippleA)}
          />
          <ellipse
            cx={885}
            cy={WATERLINE_Y + 10}
            rx={48 + rippleB * 160}
            ry={7 + rippleB * 14}
            fill="none"
            stroke="#5eead4"
            strokeWidth={2}
            strokeOpacity={0.72 * (1 - rippleB)}
          />
        </svg>
      </AbsoluteFill>

      {/* Hook Banner */}
      <div
        style={{
          position: "absolute",
          top: 230,
          left: 72,
          right: 160,
          scale: 0.9 + 0.1 * hookPop,
        }}
      >
        <div
          style={{
            display: "inline-block",
            backgroundColor: "rgba(5, 16, 26, 0.86)",
            border: "2px solid rgba(250, 204, 21, 0.55)",
            borderRadius: 999,
            padding: "10px 22px",
            fontFamily: "system-ui, -apple-system, Segoe UI, sans-serif",
            fontSize: 22,
            fontWeight: 800,
            letterSpacing: "0.08em",
            color: "#facc15",
            textTransform: "uppercase",
          }}
        >
          3 Hidden Crocodile Abilities
        </div>
        <h1
          style={{
            marginTop: 18,
            fontFamily: "system-ui, -apple-system, Segoe UI, sans-serif",
            fontSize: 64,
            fontWeight: 900,
            lineHeight: 1.06,
            color: "#f8fafc",
            textShadow: "0 8px 28px rgba(0, 0, 0, 0.75)",
          }}
        >
          Not a Floating Log.
        </h1>
      </div>
    </AbsoluteFill>
  );
};
