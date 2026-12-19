import React from "react";
import { AbsoluteFill, interpolate } from "remotion";
import { Kitchen, Stage } from "../../../components/Illustration";
import { SvgCharacterRig, eyeBlinkScaleY } from "../../../components/SvgCharacterRig";
import { move } from "../../../components/filmMotion";
import { ChilliProp, FrostedIcePlate } from "./ChilledChilliHero";

const N = (n: number) => Array.from({ length: n }, (_, i) => i);
const { sin, cos } = Math;

export interface BoyPose {
  /** -1..1 gaze X offset */
  lookX?: number;
  /** -1..1 gaze Y offset */
  lookY?: number;
  /** 0 = neutral eye open, 1 = wide surprise, -1 = tight squint/wince */
  eyeExpression?: number;
  /** 0 = neutral brow, 1 = curious raised arch, -1 = pinched inner spicy wince */
  browMood?: number;
  /** Optional asymmetric curious brow tilt (left vs right) */
  browTilt?: number;
  /** 0..1 mouth open amount */
  mouthOpen?: number;
  /** -1 = wince frown, 0 = neutral/curious O, 1 = warm discovery smile */
  mouthSmile?: number;
  /** 0..1 cheek blush & nose warmth flush */
  flush?: number;
  /** Head tilt in degrees */
  headTilt?: number;
  /** Head vertical bounce/recoil px */
  headDrop?: number;
  /** Shoulder tense lift px */
  shoulderLift?: number;
  /** Chilli hand pose: 0 = chest/curious, 1 = brought to lips */
  bringToMouth?: number;
  /** Chilli hand retreat downward after bite (0..1) */
  handLower?: number;
  /** 0 = whole chilli, 1 = bitten cross-section */
  bitten?: number;
  /** 0..1 chilli tip compression at teeth contact */
  tipSquish?: number;
  /** 0..1 free left/viewer-right hand fanning near mouth */
  fanning?: number;
  /** Optional subtle warm amber "heat alarm" icon above temple (0..1) */
  alarmHalo?: number;
  /** 0..1 visible breath/cool puff near mouth */
  coolExhale?: number;
}

export interface YoungBoyRigProps {
  frame: number;
  fps?: number;
  pose: BoyPose;
  transitionProgress?: number;
}

/**
 * Appealing Young Boy character preserving the exact 016-brain-freeze-v2 / 019-proof-v1
 * youthful identity (no beard, 6-curl plum hair, warm peach skin, freckles, teal eyes,
 * coral-orange collared sweater) wrapped in SvgCharacterRig with clean eyelid closure,
 * coordinated shoulder/head/brow acting, and natural articulated hand-chilli grip.
 */
export const YoungBoyRig: React.FC<YoungBoyRigProps> = ({
  frame,
  fps = 30,
  pose,
  transitionProgress = 1,
}) => {
  const {
    lookX = 0,
    lookY = 0,
    eyeExpression = 0,
    browMood = 0,
    browTilt = 0,
    mouthOpen = 0,
    mouthSmile = 0.2,
    flush = 0.15,
    headTilt = 0,
    headDrop = 0,
    shoulderLift = 0,
    bringToMouth = 0,
    handLower = 0,
    bitten = 0,
    tipSquish = 0,
    fanning = 0,
    alarmHalo = 0,
    coolExhale = 0,
  } = pose;

  const autoBlink = eyeBlinkScaleY(frame, 118, 6, 22);
  const winceClose = Math.max(0, -eyeExpression);
  const eyeScaleY = Math.max(0.06, Math.min(autoBlink, 1 - 0.92 * winceClose));
  const lidShut = 1 - eyeScaleY;
  const eyeScaleX = 1 + 0.08 * Math.max(0, eyeExpression);

  // Articulated chilli hand path (smooth arc from chest inspection directly to open teeth at (0, 162))
  const handX = -275 + 110 * bringToMouth - 85 * handLower;
  const handY = 250 - 52 * bringToMouth + 145 * handLower - 16 * sin(Math.PI * bringToMouth);
  const handRot = -18 + 26 * bringToMouth + 14 * handLower;

  // Fanning hand (viewer-right) when fanning mouth in payoff
  const fanWave = sin(frame * 0.38) * 18 * fanning;
  const fanLiftY = interpolate(fanning, [0, 1], [440, 0]);

  return (
    <SvgCharacterRig
      frame={frame}
      fps={fps}
      transitionProgress={transitionProgress}
      pivotOrigin="50% 96%"
      swayDeg={1.2}
      breathePx={3.8}
      style={{ width: 1080, height: 1920, position: "absolute", inset: 0 }}
    >
      <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ overflow: "visible" }}>
        <defs>
          <linearGradient id="v3BoyHair" x1="0.12" y1="0" x2="0.2" y2="1">
            <stop offset="0%" stopColor="#693449" />
            <stop offset="52%" stopColor="#321e39" />
            <stop offset="100%" stopColor="#181632" />
          </linearGradient>
          <linearGradient id="v3BoyShirt" x1="0.12" y1="0" x2="0.15" y2="1">
            <stop offset="0%" stopColor="#ffb95e" />
            <stop offset="32%" stopColor="#fa6339" />
            <stop offset="72%" stopColor="#ae2440" />
            <stop offset="100%" stopColor="#371938" />
          </linearGradient>
          <radialGradient id="v3BoySkin" cx="0.45" cy="0.39" r="0.58">
            <stop offset="0%" stopColor="#ffe2af" />
            <stop offset="52%" stopColor="#f6a167" />
            <stop offset="100%" stopColor="#bb4c3e" />
          </radialGradient>
          <radialGradient id="v3BoyBlush" cx="0.5" cy="0.5" r="0.55">
            <stop offset="0%" stopColor="#ff4f49" stopOpacity={0.55 + 0.38 * flush} />
            <stop offset="55%" stopColor="#f75d51" stopOpacity={0.32 + 0.25 * flush} />
            <stop offset="100%" stopColor="#e05246" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="v3BoyEye" cx="0.45" cy="0.45" r="0.56">
            <stop offset="0%" stopColor="#6ab8af" />
            <stop offset="55%" stopColor="#1c545e" />
            <stop offset="100%" stopColor="#172337" />
          </radialGradient>
          <radialGradient id="v3AlarmGlow" cx="0.5" cy="0.5" r="0.5">
            <stop offset="0%" stopColor="#fff7bc" stopOpacity="0.95" />
            <stop offset="45%" stopColor="#ffae34" stopOpacity="0.65" />
            <stop offset="100%" stopColor="#ff5324" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="v3BoyArmSkin" x1="0" y1="0" x2="1" y2="0.2">
            <stop offset="0%" stopColor="#ffd7a2" />
            <stop offset="45%" stopColor="#f29d65" />
            <stop offset="100%" stopColor="#b84b3e" />
          </linearGradient>
        </defs>

        <g transform={`translate(515 ${795 + headDrop})`}>
          {/* Grounded Full-Bleed Torso & Reactive Shoulders */}
          <g transform={`translate(0 ${-shoulderLift})`}>
            <path
              d="M-470 815L-425 480Q-404 358 -115 304H114Q405 362 428 486L486 820V1320H-470Z"
              fill="url(#v3BoyShirt)"
              stroke="#7e2032"
              strokeWidth="4"
            />
            {/* Warm collar trim matching 016-brain-freeze-v2 Kid */}
            <path
              d="M-136 336Q0 526 134 336"
              fill="#aa2940"
              stroke="#ffcf80"
              strokeWidth="40"
              strokeLinecap="round"
            />
            <path d="M-92 215V348Q0 452 92 348V215" fill="#bf5940" />
          </g>

          {/* Head Group with Natural Tilt & Pivot at Neck */}
          <g transform={`translate(0 180) rotate(${headTilt}) translate(0 -180)`}>
            {/* Ears */}
            {[-1, 1].map((j) => (
              <g key={j} transform={`scale(${j} 1)`}>
                <ellipse cx="298" cy="30" rx="72" ry="90" fill="url(#v3BoySkin)" />
                <path
                  d="M312 18Q348 -18 340 40L322 68"
                  fill="none"
                  stroke="#aa463c"
                  strokeWidth="12"
                  strokeLinecap="round"
                />
              </g>
            ))}

            {/* Clean-Shaven Youthful Face Contour (ZERO beard!) */}
            <path
              d={`M-302 -128Q-318 -346 4 -355Q316 -360 300 -114L286 70Q266 250 86 ${
                305 + 16 * mouthOpen
              }Q2 340 -100 296Q-278 232 -289 64Z`}
              fill="url(#v3BoySkin)"
              stroke="#853343"
              strokeWidth="5"
            />

            {/* Iconic 016 Curly Plum Hair Crown */}
            <path
              d="M-298 2Q-358 -52 -350 -196C-440 -298 -300 -444 -198 -388C-118 -490 54 -458 120 -386Q294 -440 332 -282Q414 -202 296 7L258 -154Q222 -170 208 -240Q-64 -176 -216 -242L-268 -118Z"
              fill="url(#v3BoyHair)"
            />
            {N(6).map((i) => (
              <g
                key={i}
                transform={`translate(${-256 + i * 100} ${
                  -242 - 68 * sin(i * 0.63) + 6 * winceClose * cos(i)
                }) rotate(${-32 + i * 9})`}
              >
                <ellipse rx="108" ry="98" fill="url(#v3BoyHair)" />
                <path
                  d="M-70 -24Q-24 -94 56 -58"
                  stroke="#97505a"
                  strokeWidth="13"
                  opacity="0.5"
                  fill="none"
                  strokeLinecap="round"
                />
              </g>
            ))}

            {/* Symmetric Eyes, Eyelids, Brows, Blush & Freckles */}
            {[-1, 1].map((j) => {
              const asym = j === 1 ? -14 * browTilt : 4 * browTilt;
              const browInnerY = (browMood > 0 ? -18 * browMood : -26 * browMood) + asym;
              const browOuterY = (browMood > 0 ? -6 * browMood : 24 * browMood) + asym * 0.6;
              return (
                <g key={j} transform={`scale(${j} 1)`}>
                  {/* Cheek Blush */}
                  <ellipse
                    cx="196"
                    cy="92"
                    rx="96"
                    ry="62"
                    fill="url(#v3BoyBlush)"
                    opacity={0.42 + 0.5 * flush}
                  />

                  {/* Expressive Eyebrow */}
                  <path
                    d={`M56 ${-90 + browInnerY}Q140 ${-154 + (browInnerY + browOuterY) * 0.5} 218 ${
                      -96 + browOuterY
                    }`}
                    fill="none"
                    stroke="#402031"
                    strokeWidth="26"
                    strokeLinecap="round"
                  />

                  {/* Open Eye Layer (cleanly fades out at same threshold lidShut > 0.72 so NO white sliver shows!) */}
                  <g
                    transform={`translate(136 4) scale(${eyeScaleX} ${eyeScaleY})`}
                    opacity={lidShut > 0.72 ? 0 : 1}
                  >
                    <path d="M-82 7Q-58 -102 42 -58Q82 -40 86 4Q8 78 -82 7" fill="#fffae4" />
                    <g transform={`translate(${-16 + j * lookX * 16} ${4 + lookY * 14})`}>
                      <circle r="46" fill="url(#v3BoyEye)" />
                      <circle r="29" fill="#130f25" />
                      <circle cx="-13" cy="-14" r="13" fill="white" />
                      <circle cx="15" cy="11" r="6" fill="white" />
                    </g>
                  </g>

                  {/* Upper Eyelid Lash / Clean Expressive Squint Curve */}
                  <path
                    d={
                      lidShut > 0.72
                        ? `M56 ${8 - 8 * winceClose}Q136 ${24 + 10 * winceClose} 218 ${-16 + 22 * winceClose}`
                        : `M55 10Q110 ${-140 + 168 * lidShut} 220 ${-8 + 14 * lidShut}`
                    }
                    stroke="#36192b"
                    fill="none"
                    strokeWidth={lidShut > 0.72 ? 17 : 14}
                    strokeLinecap="round"
                  />
                  {/* Cute wince squeeze crease on cheek when tightly squinting */}
                  {winceClose > 0.45 && (
                    <path
                      d="M66 26Q108 14 148 30"
                      stroke="#8a3838"
                      strokeWidth="6"
                      strokeLinecap="round"
                      fill="none"
                      opacity={0.55 * winceClose}
                    />
                  )}

                  {/* Freckles */}
                  {N(5).map((i) => (
                    <circle
                      key={i}
                      cx={128 + i * 18}
                      cy={92 + 11 * sin(7 * i)}
                      r="4"
                      fill="#b85644"
                    />
                  ))}
                </g>
              );
            })}

            {/* Cute Youthful Nose */}
            <path
              d="M-20 62Q-40 98 18 90"
              fill="none"
              stroke="#be543e"
              strokeWidth="10"
              strokeLinecap="round"
            />

            {/* Expressive Mouth + Teeth */}
            {(() => {
              const topArcY = 158 - 44 * mouthOpen - 26 * mouthSmile;
              const botArcY = 172 + 78 * mouthOpen + 42 * mouthSmile - 32 * Math.max(0, -mouthSmile);
              const w = 78 + 16 * Math.max(0, mouthSmile) - 18 * (1 - Math.abs(mouthSmile)) * mouthOpen;
              return (
                <g>
                  <path
                    d={`M${-w} 162Q0 ${topArcY} ${w} 162Q0 ${botArcY} ${-w} 162Z`}
                    fill="#591735"
                    stroke="#932e3a"
                    strokeWidth="7"
                    strokeLinejoin="round"
                  />
                  {/* Upper teeth clean bite target */}
                  {mouthOpen > 0.14 && (
                    <path
                      d={`M${-w * 0.74} 161Q0 ${topArcY + 26} ${w * 0.74} 161Q0 ${168 + 12 * mouthOpen} ${
                        -w * 0.74
                      } 161Z`}
                      fill="#fff6dc"
                    />
                  )}
                  {/* Tongue peek only when mouth opens wide in non-frown */}
                  {mouthOpen > 0.36 && mouthSmile > -0.25 && (
                    <ellipse
                      cx="0"
                      cy={(topArcY + botArcY) * 0.5 + 14}
                      rx={w * 0.42}
                      ry={9 + 8 * mouthOpen}
                      fill="#e56377"
                    />
                  )}
                </g>
              );
            })()}

            {/* Subtle warm "Heat Alarm" discovery halo in upper-right clear air */}
            {alarmHalo > 0.02 && (
              <g transform="translate(325 -325)" opacity={alarmHalo}>
                {[0, 1, 2].map((i) => {
                  const r = 42 + ((frame * 2.4 + i * 28) % 84);
                  const a = 1 - ((frame * 2.4 + i * 28) % 84) / 84;
                  return (
                    <circle
                      key={i}
                      r={r}
                      fill="none"
                      stroke="#ffd264"
                      strokeWidth="5.5"
                      opacity={a * 0.8}
                    />
                  );
                })}
                <circle r="40" fill="url(#v3AlarmGlow)" />
                <circle r="19" fill="#fff3b0" stroke="#f97316" strokeWidth="4" />
                <path d="M0 -8V2 M0 8V9" stroke="#9a3412" strokeWidth="5" strokeLinecap="round" />
              </g>
            )}

            {/* Motion breeze arcs beside fanning hand (instead of chin lines) */}
            {coolExhale > 0.05 && (
              <g transform="translate(215 190)" opacity={coolExhale * 0.65}>
                {[0, 1, 2].map((i) => (
                  <path
                    key={i}
                    d={`M${i * 18} ${-36 + i * 26}Q${-26 + i * 18} ${-16 + i * 26 + 8 * sin(frame * 0.3 + i)} ${
                      -48 + i * 16
                    } ${6 + i * 26}`}
                    fill="none"
                    stroke="#ffe9d6"
                    strokeWidth="5"
                    strokeLinecap="round"
                  />
                ))}
              </g>
            )}
          </g>

          {/* Articulated Boy Arm & Hand Holding the Chilli (viewer-left) */}
          <g transform={`translate(0 ${-shoulderLift * 0.6})`}>
            {/* Connected Shoulder Sleeve + Forearm Curve */}
            <path
              d="M-345 480Q-445 695 -360 726Q-292 752 -255 516"
              fill="none"
              stroke="#df533b"
              strokeWidth="102"
              strokeLinecap="round"
            />
            <path
              d={`M-352 694Q-360 486 ${handX - 42} ${handY + 58}`}
              fill="none"
              stroke="url(#v3BoyArmSkin)"
              strokeWidth="92"
              strokeLinecap="round"
            />
            {/* Hand gripping stem & body of ChilliProp */}
            <g transform={`translate(${handX} ${handY}) rotate(${handRot})`}>
              {/* Back palm & thumb */}
              <ellipse cx="-44" cy="36" rx="64" ry="74" fill="url(#v3BoySkin)" />
              <g transform="translate(52 12) scale(0.36) rotate(-13)">
                <ChilliProp bitten={bitten} wetness={1} tipSquish={tipSquish} />
              </g>
              {/* Curled gripping fingers in front of stem */}
              {N(3).map((i) => (
                <rect
                  key={i}
                  x={-88 + i * 27}
                  y={-28 + i * 5}
                  width="31"
                  height="68"
                  rx="15"
                  fill="url(#v3BoySkin)"
                  stroke="#9c4239"
                  strokeWidth="3"
                />
              ))}
              <rect
                x="-36"
                y="20"
                width="76"
                height="40"
                rx="20"
                fill="url(#v3BoySkin)"
                stroke="#9c4239"
                strokeWidth="3"
                transform="rotate(-22)"
              />
            </g>
          </g>

          {/* Optional Free Hand Fanning Mouth in Payoff */}
          {fanning > 0.02 && (
            <g transform={`translate(285 ${280 + fanLiftY}) rotate(${fanWave})`} opacity={fanning}>
              <path
                d="M120 420Q110 210 15 65"
                fill="none"
                stroke="url(#v3BoyArmSkin)"
                strokeWidth="84"
                strokeLinecap="round"
              />
              <g transform="translate(8 42) rotate(-20)">
                <ellipse cx="0" cy="0" rx="52" ry="64" fill="url(#v3BoySkin)" stroke="#9c4239" strokeWidth="4" />
                {N(4).map((i) => (
                  <rect
                    key={i}
                    x={-44 + i * 22}
                    y={-96 + Math.abs(i - 1.5) * 10}
                    width="22"
                    height="68"
                    rx="11"
                    fill="url(#v3BoySkin)"
                    stroke="#9c4239"
                    strokeWidth="3"
                  />
                ))}
              </g>
            </g>
          )}
        </g>
      </svg>
    </SvgCharacterRig>
  );
};

export interface YoungBoyCharacterProps {
  /** Local frame inside Scene 2 (0..149) */
  t: number;
}

/**
 * Scene 2: Curiosity -> Anticipation -> Clean Bite -> Neutral Pause -> Wide-Eyed Shock Jolt -> Burning Wince
 * with coordinated environmental spotlight dim & warm coral focus aura.
 */
export const YoungBoyCharacter: React.FC<YoungBoyCharacterProps> = ({ t }) => {
  // Beat timing across 150 frames (5.0s)
  const curious = move(t, 0, 26);
  const anticipate = move(t, 24, 48);
  const bring = move(t, 28, 60);
  const lower = move(t, 70, 92);
  const delay = move(t, 70, 94); // brief neutral beat right after bite
  const jolt = move(t, 92, 104) * (1 - move(t, 108, 120)); // sudden shock wide-eyes
  const burn = move(t, 106, 134); // full burning wince

  const biteContact = move(t, 56, 66);
  const isBitten = t >= 63 ? 1 : 0;
  const tipSquish = move(t, 56, 62) * (1 - move(t, 63, 68));

  const emotionalDim = move(t, 94, 126);
  const zoom = 1 + 0.11 * move(t, 94, 146);

  const pose: BoyPose = {
    lookX: -0.45 * curious + 0.35 * bring,
    lookY: 0.35 * curious - 0.3 * bring + 0.1 * delay,
    eyeExpression: 0.35 * anticipate * (1 - bring) + 0.9 * jolt - 0.98 * burn,
    browMood: 0.68 * curious * (1 - burn) + 0.95 * jolt - 1.0 * burn,
    browTilt: curious * (1 - burn) * (1 - jolt),
    mouthOpen:
      0.14 * curious +
      0.56 * move(t, 36, 56) * (1 - move(t, 60, 70)) +
      0.12 * sin(Math.PI * delay) +
      0.42 * jolt +
      0.2 * burn,
    mouthSmile: 0.42 * (1 - burn - jolt * 0.7) - 0.88 * burn,
    flush: 0.12 + 0.25 * jolt + 0.82 * burn,
    headTilt: -5.5 * curious + 3.5 * bring + 2.5 * jolt + 5.5 * burn,
    headDrop: 10 * curious - 14 * bring - 10 * jolt - 24 * burn,
    shoulderLift: 7 * anticipate * (1 - bring) + 12 * jolt + 20 * burn,
    bringToMouth: bring,
    handLower: lower,
    bitten: isBitten,
    tipSquish,
    coolExhale: 0,
  };

  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <div
        style={{
          position: "absolute",
          inset: 0,
          transformOrigin: "515px 760px",
          transform: `scale(${zoom})`,
        }}
      >
        <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
          <Stage />
          <defs>
            <radialGradient id="v3DimSpot" cx="0.5" cy="0.44" r="0.62">
              <stop offset="0%" stopColor="#ff6b35" stopOpacity={0.18 * emotionalDim} />
              <stop offset="52%" stopColor="#08131f" stopOpacity={0.12 * emotionalDim} />
              <stop offset="100%" stopColor="#050b14" stopOpacity={0.58 * emotionalDim} />
            </radialGradient>
          </defs>
          <Kitchen f={t + 105} />
          {/* Coordinated lighting shift: dims surroundings & warms focal aura when burning hits */}
          <rect width="1080" height="1920" fill="url(#v3DimSpot)" />
        </svg>
        <YoungBoyRig
          frame={t + 105}
          fps={30}
          pose={pose}
          transitionProgress={1 - 0.6 * (biteContact * (1 - lower))}
        />
      </div>
    </AbsoluteFill>
  );
};

export interface YoungBoyPayoffSceneProps {
  /** Local frame inside Scene 6 (0..119) */
  t: number;
}

/**
 * Scene 6: Real burning beside unmelted ice cubes -> glance right at cold evidence -> lighting opens
 * back to bright sunlit clarity with wide-eyed discovery smile.
 */
export const YoungBoyPayoffScene: React.FC<YoungBoyPayoffSceneProps> = ({ t }) => {
  const fan = move(t, 4, 24) * (1 - move(t, 56, 74));
  const glance = move(t, 42, 68) * (1 - move(t, 82, 98));
  const aha = move(t, 76, 102);

  const emotionalDim = 0.72 * (1 - move(t, 52, 86));
  const zoom = 1.07 - 0.07 * move(t, 24, 100);

  const pose: BoyPose = {
    lookX: 0.78 * glance,
    lookY: 0.52 * glance,
    eyeExpression: -0.82 * (1 - move(t, 36, 62)) + 0.85 * aha,
    browMood: -0.82 * (1 - move(t, 38, 66)) + 0.92 * aha,
    mouthOpen: 0.4 * (1 - move(t, 64, 86)) + 0.34 * aha,
    mouthSmile: -0.58 * (1 - move(t, 52, 80)) + 0.88 * aha,
    flush: 0.85 - 0.45 * aha,
    headTilt: 4.5 * (1 - move(t, 48, 82)) - 3 * aha,
    headDrop: -12 * (1 - move(t, 48, 82)),
    shoulderLift: 14 * (1 - move(t, 48, 82)),
    bringToMouth: 0.08,
    handLower: 0.15,
    bitten: 1,
    fanning: fan,
    alarmHalo: aha,
    coolExhale: fan,
  };

  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <div
        style={{
          position: "absolute",
          inset: 0,
          transformOrigin: "520px 820px",
          transform: `scale(${zoom})`,
        }}
      >
        <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
          <Stage />
          <defs>
            <radialGradient id="v3PayoffSpot" cx="0.45" cy="0.46" r="0.62">
              <stop offset="0%" stopColor="#ff6b35" stopOpacity={0.14 * emotionalDim} />
              <stop offset="55%" stopColor="#08131f" stopOpacity={0.12 * emotionalDim} />
              <stop offset="100%" stopColor="#050b14" stopOpacity={0.52 * emotionalDim} />
            </radialGradient>
          </defs>
          <Kitchen f={t + 630} />
          <rect width="1080" height="1920" fill="url(#v3PayoffSpot)" />
          {/* Frosted stoneware dish with unmelted ice clearly visible beside boy on oak counter */}
          <FrostedIcePlate x={820} y={1085} scale={0.72} frame={t + 630} />
        </svg>
        <div style={{ position: "absolute", inset: 0, transform: "translateX(-85px)" }}>
          <YoungBoyRig frame={t + 630} fps={30} pose={pose} transitionProgress={1} />
        </div>
      </div>
    </AbsoluteFill>
  );
};
