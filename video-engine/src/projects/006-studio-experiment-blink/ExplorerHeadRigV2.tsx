import React from "react";
import { interpolate } from "remotion";
import { SvgCharacterRig } from "../../components/SvgCharacterRig";

export interface ExplorerHeadRigV2Props {
  frame: number;
  fps: number;
  /** Controlled dramatic blink pulse 0 (open) -> 1 (shut) */
  blinkAmount: number;
  /** Smoothly fades in anatomical brain cutaway inside head 0..1 */
  cutawayOpacity: number;
  /** Active morph/transition progress 0..1 damping idle sway cleanly */
  transitionProgress?: number;
  /** Unified head/face subtle gaze translation */
  faceOffsetX?: number;
  faceOffsetY?: number;
  /** Intensity 0..1 for motor pause signal reducing illustrative visual response */
  mutePulse?: number;
}

/**
 * Multi-pass stylized character head + neural visual pathway cutaway.
 * Built with warm key / cool slate-indigo shadow values (draw-better-svg form-and-light)
 * and SvgCharacterRig Idle×Morph damping + unified face group motion (svg-character-animator).
 */
export const ExplorerHeadRigV2: React.FC<ExplorerHeadRigV2Props> = ({
  frame,
  fps,
  blinkAmount,
  cutawayOpacity,
  transitionProgress = 1,
  faceOffsetX = 0,
  faceOffsetY = 0,
  mutePulse = 0,
}) => {
  const lidShut = blinkAmount;
  const lidY = interpolate(lidShut, [0, 1], [-22, 48]);
  const browFollowThrough = interpolate(lidShut, [0, 1], [0, 8]);

  // Incoming light beams stop cleanly right at closed eyelid plane (x=428)
  const lightOpenAlpha = Math.max(0.08, 1 - lidShut * 0.92);

  return (
    <SvgCharacterRig
      frame={frame}
      fps={fps}
      transitionProgress={transitionProgress}
      pivotOrigin="50% 100%"
      swayDeg={1.4}
      breathePx={3.5}
      style={{ width: 780, height: 780 }}
    >
      <svg width="780" height="780" viewBox="0 0 780 780" fill="none">
        <defs>
          {/* Warm key / cool shadow facial volume (never flat black shadow) */}
          <radialGradient id="skinVolume" cx="68%" cy="36%" r="65%">
            <stop offset="0%" stopColor="#fed7aa" />
            <stop offset="48%" stopColor="#ea9661" />
            <stop offset="86%" stopColor="#9d5c48" />
            <stop offset="100%" stopColor="#3b3654" />
          </radialGradient>
          <linearGradient id="jacketShade" x1="250" y1="520" x2="460" y2="765" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#334155" />
            <stop offset="60%" stopColor="#1e293b" />
            <stop offset="100%" stopColor="#0a1324" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="hairSculpt" x1="160" y1="110" x2="430" y2="330" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#3b2f4a" />
            <stop offset="60%" stopColor="#1e1b2e" />
            <stop offset="100%" stopColor="#0f172a" />
          </linearGradient>
          <radialGradient id="cortexGlow" cx="45%" cy="45%" r="55%">
            <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.34" />
            <stop offset="65%" stopColor="#0284c7" stopOpacity="0.16" />
            <stop offset="100%" stopColor="#0f172a" stopOpacity="0" />
          </radialGradient>
          <clipPath id="eyeClip">
            <ellipse cx="426" cy="306" rx="34" ry="22" />
          </clipPath>
        </defs>

        {/* Grounded shoulders fading naturally into studio twilight */}
        <path
          d="M148 765 C165 612 242 548 362 548 C482 548 548 615 568 765 Z"
          fill="url(#jacketShade)"
        />
        <path
          d="M162 678 C202 584 268 548 362 548 C456 548 518 584 554 678"
          fill="none"
          stroke="rgba(251, 191, 36, 0.25)"
          strokeWidth="3"
          strokeLinecap="round"
        />
        {/* Warm collar catchlight */}
        <path
          d="M276 552 C320 582 405 582 442 548"
          stroke="#fbbf24"
          strokeWidth="5"
          strokeOpacity="0.45"
          strokeLinecap="round"
        />

        {/* Sculpted neck cylinder */}
        <path
          d="M294 445 L292 562 C328 580 398 578 418 556 L414 442 Z"
          fill="#9d5c48"
        />
        <path d="M294 468 Q356 492 414 458" stroke="#3b3654" strokeWidth="14" strokeOpacity="0.42" fill="none" />

        {/* Organic cranial & jaw silhouette (solid construction facing softly right toward light) */}
        <path
          d="M204 295 C195 168 290 105 405 124 C495 138 546 210 546 300 C546 322 562 340 572 356 C576 365 564 374 550 375 C546 410 540 442 522 468 C496 502 415 508 338 486 C254 462 212 396 204 295 Z"
          fill="url(#skinVolume)"
          stroke="rgba(254, 215, 170, 0.4)"
          strokeWidth="3"
        />

        {/* Hair crown & back temple contour */}
        <path
          d="M196 312 C180 205 232 108 355 96 C432 88 504 128 525 186 C485 170 432 172 385 184 C328 198 286 244 274 304 C252 300 226 306 196 312 Z"
          fill="url(#hairSculpt)"
          stroke="rgba(148, 163, 184, 0.25)"
          strokeWidth="2.5"
        />
        {/* Ear landmark */}
        <path
          d="M276 316 C256 308 242 332 252 360 C260 382 284 384 292 364"
          fill="#c27456"
          stroke="#7c4738"
          strokeWidth="3"
          strokeLinecap="round"
        />

        {/* Unified Face Group (all facial landmarks move together cleanly) */}
        <g transform={`translate(${faceOffsetX}, ${faceOffsetY})`}>
          {/* Eyebrow arc with subtle follow-through on blink */}
          <path
            d={`M388 ${264 + browFollowThrough} Q428 ${248 + browFollowThrough} 468 ${266 + browFollowThrough}`}
            stroke="#1e1b2e"
            strokeWidth="8.5"
            strokeLinecap="round"
            fill="none"
          />

          {/* Eye sclera & shaded iris + sharp specular highlight */}
          <g clipPath="url(#eyeClip)">
            <ellipse cx="426" cy="306" rx="34" ry="22" fill="#f8fafc" />
            <circle cx="436" cy="306" r="14" fill="#0284c7" />
            <circle cx="438" cy="306" r="7" fill="#0f172a" />
            <circle cx="442" cy="300" r="3.5" fill="#ffffff" />
            {/* Moving upper eyelid curving organically downward during blink */}
            <path
              d={`M384 ${274 + lidY} Q426 ${284 + lidY} 468 ${274 + lidY} L468 255 L384 255 Z`}
              fill="#d9875b"
              stroke="#7c4738"
              strokeWidth="3"
            />
          </g>
          {/* Eyelash / crisp eye rim contour */}
          <ellipse cx="426" cy="306" rx="34" ry="22" stroke="#451a03" strokeWidth="3.2" fill="none" />

          {/* Curious mouth expression */}
          <path
            d="M494 422 Q514 432 532 420"
            stroke="#7c2d12"
            strokeWidth="4.5"
            strokeLinecap="round"
            fill="none"
          />
        </g>

        {/* Incoming Light Rays entering pupil vs cleanly blocked at curved eyelid */}
        <g opacity={lightOpenAlpha}>
          {[-18, 0, 18].map((dy, i) => (
            <line
              key={i}
              x1={735}
              y1={288 + dy * 1.4}
              x2={lidShut > 0.72 ? 464 : 445}
              y2={306 + dy * 0.45}
              stroke="#fde047"
              strokeWidth="5"
              strokeDasharray="14 10"
              strokeLinecap="round"
            />
          ))}
        </g>
        {lidShut > 0.75 ? (
          <path
            d="M462 284 Q474 306 462 328"
            stroke="#38bdf8"
            strokeWidth="4.5"
            strokeLinecap="round"
            fill="none"
            opacity={0.78}
          />
        ) : null}

        {/* Illustrative cutaway: activity fades during blink, no invented exact circuit. */}
        <g opacity={cutawayOpacity}>
          <path d="M228 242 C225 180 270 154 322 162 C358 147 405 170 422 210 C439 250 414 283 378 288 C338 310 284 291 256 276 Z" fill="#5b627b" stroke="#c4b8bc" strokeWidth="2.5" />
          <path d="M246 227 Q275 185 304 203 Q327 176 352 199 M269 257 Q296 234 322 257 Q356 226 389 248 M336 178 Q373 173 399 214" fill="none" stroke="#333f5b" strokeWidth="6" strokeLinecap="round" />
          <ellipse cx="258" cy="240" rx="29" ry="33" fill="#72d8d2" opacity={0.16 + 0.64 * (1 - mutePulse)} />
          {[0,1,2,3,4].map(i => <circle key={i} cx={244 + (i%2)*18} cy={220 + i*9} r={3.5} fill="#d9fff0" opacity={(0.32+0.5*Math.sin(frame*.12+i)**2)*(1-mutePulse*.86)} />)}
        </g>
      </svg>
    </SvgCharacterRig>
  );
};
