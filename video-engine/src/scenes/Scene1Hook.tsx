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
} from "../animations/primitives";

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
            <linearGradient id="s1Skin" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#3f6445" />
              <stop offset="55%" stopColor="#26402c" />
              <stop offset="100%" stopColor="#122217" />
            </linearGradient>
            <radialGradient id="s1Iris" cx="45%" cy="40%" r="55%">
              <stop offset="0%" stopColor="#fef08a" />
              <stop offset="55%" stopColor="#eab308" />
              <stop offset="100%" stopColor="#854d0e" />
            </radialGradient>
            <linearGradient id="s1Water" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#14b8a6" stopOpacity="0.26" />
              <stop offset="35%" stopColor="#083842" stopOpacity="0.52" />
              <stop offset="100%" stopColor="#020b10" stopOpacity="0.88" />
            </linearGradient>
          </defs>

          <g transform={`translate(0, ${crocY}) rotate(${headPitch}, 540, 1020)`}>
            {/* Submerged body & undulating tail */}
            <path
              d={`M 180 1205 Q 85 ${1225 + tailSwing} 12 1185 Q 82 ${1265 + tailSwing} 215 1258 Z`}
              fill="#112217"
            />
            <path
              d="M 165 1225 Q 320 1055 565 1048 Q 765 1048 860 1125 Q 885 1190 775 1242 Q 520 1280 245 1265 Z"
              fill="#172e1e"
            />
            {[255, 310, 365, 420, 475].map((px, i) => (
              <path
                key={i}
                d={`M ${px} 1070 L ${px + 18} 1038 L ${px + 42} 1068 Z`}
                fill="#2e4e35"
                stroke="#112217"
                strokeWidth={2}
              />
            ))}

            {/* Articulated Lower Jaw */}
            <g transform={`rotate(${jawBreath}, 555, 1060)`}>
              <path
                d="M 525 1070 Q 705 1075 885 1046 Q 910 1046 902 1068 Q 745 1104 540 1100 Z"
                fill="#203827"
                stroke="#0d1b12"
                strokeWidth={3}
              />
              {[630, 674, 718, 762, 806, 848, 880].map((tx, idx) => (
                <polygon
                  key={idx}
                  points={`${tx},1054 ${tx + 7},1034 ${tx + 14},1056`}
                  fill="#f1f5f9"
                />
              ))}
            </g>

            {/* Armored Upper Skull & Snout */}
            <path
              d="M 450 1055 Q 475 985 522 970 Q 558 928 595 946 Q 638 965 692 982 Q 815 998 894 992 Q 924 992 926 1018 Q 926 1044 892 1048 Q 725 1068 530 1065 Z"
              fill="url(#s1Skin)"
              stroke="#102115"
              strokeWidth={3.5}
            />
            {[620, 656, 694, 732, 770, 808, 844, 878].map((rx, idx) => (
              <circle
                key={idx}
                cx={rx}
                cy={1038 + (idx % 2) * 5}
                r={3.4}
                fill="#09140d"
                stroke="#86efac"
                strokeOpacity={0.45}
                strokeWidth={1.2}
              />
            ))}

            {/* Nostril Boss */}
            <ellipse cx={890} cy={995} rx={19} ry={11} fill="#2e4d34" stroke="#132619" strokeWidth={2.5} />
            <ellipse cx={893} cy={994} rx={7} ry={4} fill="#07110a" />

            {/* Far & Near Golden Eyes */}
            <ellipse cx={590} cy={944} rx={22} ry={17} fill="#233b28" stroke="#0f1e13" strokeWidth={2.5} />
            <ellipse cx={593} cy={945} rx={12} ry={11 * blink} fill="url(#s1Iris)" />
            <ellipse cx={594} cy={945} rx={2.4} ry={9 * blink} fill="#050806" />

            <path
              d="M 505 972 Q 535 918 578 935 Q 594 958 575 982 Q 535 992 505 972 Z"
              fill="#36573b"
              stroke="#102115"
              strokeWidth={3}
            />
            <ellipse cx={546} cy={957} rx={21} ry={16 * blink} fill="#0b150e" />
            <ellipse cx={547} cy={957} rx={17} ry={14 * blink} fill="url(#s1Iris)" />
            <ellipse cx={548} cy={957} rx={3.2} ry={12 * blink} fill="#040806" />
            <circle cx={542} cy={951} r={3.5} fill="#ffffff" opacity={0.9 * blink} />
          </g>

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
