import React from "react";
import { interpolate } from "remotion";
import { eyeBlinkScaleY, SvgCharacterRig } from "../../components/SvgCharacterRig";

export interface ChilliCharacterRigProps {
  frame: number;
  fps: number;
  /** 0 = relaxed curiosity, 1 = genuine spicy heat discomfort */
  discomfort?: number;
  /** 0..1 eye widen reaction */
  eyeWiden?: number;
  /** 0..1 inner brow pinch upward */
  browPinch?: number;
  /** 0..1 jaw/mouth opening */
  jawOpen?: number;
  /** Shoulder tense lift px */
  shoulderLift?: number;
  /** Head tilt degrees (subtle recoil back when heat hits) */
  headTilt?: number;
  /** Show hand holding bitten pepper up near mouth */
  pepperRaised?: number;
  /** Active morph transition progress for Idle×Morph attenuation */
  transitionProgress?: number;
}

/**
 * Dimensional lineless 3/4 adult character rig with sculpted cranium/jaw planes,
 * recessed eye sockets, expressive squinted-widened acting, anatomical neck/collarbones,
 * full-bleed bottom-anchored torso, and natural forearm gripping a bitten chilli.
 */
export const ChilliCharacterRig: React.FC<ChilliCharacterRigProps> = ({
  frame,
  fps,
  discomfort = 0.78,
  eyeWiden = 0.72,
  browPinch = 0.86,
  jawOpen = 0.42,
  shoulderLift = 14,
  headTilt = -4.5,
  pepperRaised = 0.95,
  transitionProgress = 1,
}) => {
  const autoBlink = eyeBlinkScaleY(frame, 145, 6, 30);
  const lidOpenFactor = Math.min(autoBlink, 1 + 0.12 * eyeWiden);

  const cheekFlushOpacity = interpolate(discomfort, [0, 1], [0.1, 0.56]);
  const browInnerRaise = interpolate(browPinch, [0, 1], [0, -15]);
  const browOuterDrop = interpolate(browPinch, [0, 1], [0, 6]);
  const browTensionAngle = interpolate(browPinch, [0, 1], [0, -12]);

  const jawDropY = interpolate(jawOpen, [0, 1], [0, 22]);
  const handOffsetY = interpolate(pepperRaised, [0, 1], [210, 0]);
  const handTilt = interpolate(pepperRaised, [0, 1], [16, -3]);

  return (
    <SvgCharacterRig
      frame={frame}
      fps={fps}
      transitionProgress={transitionProgress}
      pivotOrigin="50% 96%"
      swayDeg={0.9}
      breathePx={4.0}
      style={{ width: 1080, height: 1680 }}
    >
      <svg width="1080" height="1680" viewBox="0 0 1080 1680" fill="none">
        <defs>
          {/* Warm amber key from upper-left window/pendant fading into cool teal-plum terminator */}
          <radialGradient id="adultFaceVol" cx="30%" cy="28%" r="74%">
            <stop offset="0%" stopColor="#fae0c6" />
            <stop offset="38%" stopColor="#eab992" />
            <stop offset="72%" stopColor="#b9725a" />
            <stop offset="92%" stopColor="#5c353d" />
            <stop offset="100%" stopColor="#2c2231" />
          </radialGradient>
          <radialGradient id="eyeSocketShadow" cx="50%" cy="46%" r="60%">
            <stop offset="0%" stopColor="#693433" stopOpacity="0.48" />
            <stop offset="70%" stopColor="#945446" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#eab992" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="cheekWarmLit" cx="42%" cy="38%" r="65%">
            <stop offset="0%" stopColor="#fce4cc" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#eab992" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="discomfortFlush" cx="50%" cy="50%" r="55%">
            <stop offset="0%" stopColor="#f35b42" stopOpacity={cheekFlushOpacity} />
            <stop offset="100%" stopColor="#c42d30" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="neckShadowGrad" x1="25%" y1="0%" x2="88%" y2="100%">
            <stop offset="0%" stopColor="#de9e7c" />
            <stop offset="55%" stopColor="#9d5d51" />
            <stop offset="100%" stopColor="#462b35" />
          </linearGradient>
          <linearGradient id="sweaterTeal" x1="16%" y1="4%" x2="88%" y2="96%">
            <stop offset="0%" stopColor="#3d7f84" />
            <stop offset="38%" stopColor="#27575b" />
            <stop offset="78%" stopColor="#163238" />
            <stop offset="100%" stopColor="#0d1b20" />
          </linearGradient>
          <linearGradient id="sweaterArmLit" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#42888d" />
            <stop offset="55%" stopColor="#235054" />
            <stop offset="100%" stopColor="#102429" />
          </linearGradient>
          <linearGradient id="hairSculptMass" x1="18%" y1="10%" x2="88%" y2="92%">
            <stop offset="0%" stopColor="#56413b" />
            <stop offset="38%" stopColor="#271f27" />
            <stop offset="100%" stopColor="#11161f" />
          </linearGradient>
          <radialGradient id="irisHazel" cx="36%" cy="34%" r="65%">
            <stop offset="0%" stopColor="#b97744" />
            <stop offset="52%" stopColor="#5c331c" />
            <stop offset="88%" stopColor="#28140b" />
            <stop offset="100%" stopColor="#160a05" />
          </radialGradient>
          <linearGradient id="handSkin3Q" x1="10%" y1="10%" x2="90%" y2="90%">
            <stop offset="0%" stopColor="#fae0c6" />
            <stop offset="52%" stopColor="#dd9e77" />
            <stop offset="92%" stopColor="#77423c" />
          </linearGradient>
          <linearGradient id="bittenChilliGrad" x1="10%" y1="15%" x2="85%" y2="85%">
            <stop offset="0%" stopColor="#ff8866" />
            <stop offset="36%" stopColor="#f35b42" />
            <stop offset="78%" stopColor="#c42d30" />
            <stop offset="100%" stopColor="#5a0d16" />
          </linearGradient>
          <filter id="skinSoftBlur" x="-25%" y="-25%" width="150%" height="150%">
            <feGaussianBlur stdDeviation="12" />
          </filter>
          <filter id="tinyBlur" x="-15%" y="-15%" width="130%" height="130%">
            <feGaussianBlur stdDeviation="4" />
          </filter>
          <clipPath id="leftEyeClip">
            <path d="M402 454 Q444 416 492 448 Q448 482 402 454 Z" />
          </clipPath>
          <clipPath id="rightEyeClip">
            <path d="M558 446 Q608 412 652 450 Q606 482 558 446 Z" />
          </clipPath>
        </defs>

        {/* Grounded Full-Bleed Torso & Knit Sweater reaching clean past bottom frame */}
        <g transform={`translate(0 ${-shoulderLift})`}>
          <path
            d="M72 1690 C92 1265 162 960 368 876 C470 848 612 850 714 886 C892 948 972 1245 1004 1690 Z"
            fill="url(#sweaterTeal)"
          />
          {/* Subtle knit fold shadows along chest & left armhole */}
          <path
            d="M368 912 C340 1070 302 1245 272 1465 M730 924 C746 1090 775 1290 788 1520"
            stroke="#10272c"
            strokeWidth="12"
            strokeLinecap="round"
            opacity="0.45"
            filter="url(#tinyBlur)"
            fill="none"
          />
          {/* Warm directional rim highlight on left shoulder slope */}
          <path
            d="M196 1078 C242 946 318 894 404 872"
            stroke="#7bc2c7"
            strokeWidth="12"
            strokeLinecap="round"
            opacity="0.44"
            filter="url(#tinyBlur)"
          />
          {/* Layered cream crew collar + sweater neck rib */}
          <path
            d="M408 874 C462 958 612 960 668 876 C622 908 462 908 408 874 Z"
            fill="#ead7c4"
          />
          <path
            d="M396 870 C456 968 620 970 678 872 C652 894 612 924 538 924 C464 924 422 894 396 870 Z"
            fill="#1f484d"
          />
          {/* Anatomical Neck Cylinder + Sternocleidomastoid Muscle Shadow */}
          <path
            d="M446 690 L438 892 C474 940 598 942 630 890 L616 692 Z"
            fill="url(#neckShadowGrad)"
          />
          <path
            d="M524 720 Q542 820 492 900"
            stroke="#5a2e32"
            strokeWidth="14"
            strokeLinecap="round"
            opacity="0.34"
            filter="url(#tinyBlur)"
            fill="none"
          />
          {/* Deep cast chin shadow onto upper neck */}
          <path
            d="M446 720 Q536 812 618 738 L616 690 L446 690 Z"
            fill="#241320"
            opacity="0.62"
            filter="url(#tinyBlur)"
          />
        </g>

        {/* Sculpted Head Mass & Coordinated Facial Acting (Lineless 3/4 portrait) */}
        <g transform={`translate(540 500) rotate(${headTilt}) translate(-540 -500)`}>
          {/* Back hair shadow volume framing left neck & ear */}
          <path
            d="M326 334 C298 446 312 564 358 640 L404 592 C374 504 366 408 380 322 Z"
            fill="#121720"
          />

          {/* Sculpted Near Ear nestled naturally at jaw angle */}
          <path
            d="M348 456 C318 452 308 492 318 534 C328 572 356 578 376 552 Z"
            fill="#c78364"
          />
          <path d="M332 480 Q324 508 344 534" stroke="#6c3634" strokeWidth="5.5" strokeLinecap="round" fill="none" opacity="0.68" />

          {/* Main Sculpted 3/4 Cranium + Cheekbone Contour + Distinct Jaw & Chin */}
          <path
            d="M352 402 C350 246 456 184 568 196 C672 208 724 294 720 402 C718 438 726 472 722 504 C718 538 708 578 686 618 C654 676 592 724 532 728 C472 732 414 686 382 614 C358 558 354 472 352 402 Z"
            fill="url(#adultFaceVol)"
          />

          {/* Recessed Upper Eye Sockets (adds strong 3D brow ridge depth) */}
          <ellipse cx="448" cy="442" rx="64" ry="42" fill="url(#eyeSocketShadow)" />
          <ellipse cx="606" cy="436" rx="58" ry="40" fill="url(#eyeSocketShadow)" />

          {/* Sculpted cheekbone highlight + warm spicy flush over nose & cheeks */}
          <ellipse cx="456" cy="522" rx="66" ry="42" fill="url(#cheekWarmLit)" filter="url(#skinSoftBlur)" />
          <ellipse cx="468" cy="534" rx="74" ry="48" fill="url(#discomfortFlush)" />
          <ellipse cx="648" cy="524" rx="50" ry="36" fill="url(#discomfortFlush)" />
          <ellipse cx="556" cy="542" rx="34" ry="22" fill="url(#discomfortFlush)" />

          {/* Lower Eyelid Compression Lines when grimacing from spicy burn */}
          <path
            d="M406 486 Q448 498 486 482"
            stroke="#87483d"
            strokeWidth="3.5"
            strokeOpacity={0.38 + discomfort * 0.44}
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M566 484 Q606 494 644 480"
            stroke="#87483d"
            strokeWidth="3.5"
            strokeOpacity={0.38 + discomfort * 0.44}
            strokeLinecap="round"
            fill="none"
          />

          {/* Detailed Eyes with Multi-Stop Iris, Upper Lid Cast Shadow, Moist Catchlights */}
          <g transform={`translate(447 452) scale(1 ${lidOpenFactor}) translate(-447 -452)`}>
            <g clipPath="url(#leftEyeClip)">
              <ellipse cx="447" cy="452" rx="46" ry="27" fill="#f7efe6" />
              {/* Sclera upper-lid ambient shadow */}
              <ellipse cx="447" cy="432" rx="48" ry="14" fill="#8e6d68" opacity="0.45" />
              <circle cx="454" cy="451" r="20" fill="url(#irisHazel)" />
              <circle cx="454" cy="451" r="9" fill="#120906" />
              <circle cx="446" cy="443" r="5" fill="#ffffff" />
              <circle cx="461" cy="459" r="2.2" fill="#ffd8b8" opacity="0.72" />
            </g>
            {/* Soft upper lash & crease */}
            <path d="M402 454 Q444 416 492 448" stroke="#241315" strokeWidth="6" strokeLinecap="round" fill="none" />
            <path d="M412 426 Q448 408 484 424" stroke="#6c3935" strokeWidth="2.5" strokeLinecap="round" opacity="0.52" fill="none" />
          </g>

          <g transform={`translate(606 446) scale(1 ${lidOpenFactor}) translate(-606 -446)`}>
            <g clipPath="url(#rightEyeClip)">
              <ellipse cx="606" cy="446" rx="48" ry="27" fill="#f2e4d8" />
              <ellipse cx="606" cy="426" rx="50" ry="14" fill="#7c5e5c" opacity="0.48" />
              <circle cx="608" cy="446" r="19" fill="url(#irisHazel)" />
              <circle cx="608" cy="446" r="8.5" fill="#120906" />
              <circle cx="600" cy="438" r="4.8" fill="#ffffff" />
            </g>
            <path d="M558 446 Q608 412 652 450" stroke="#241315" strokeWidth="6" strokeLinecap="round" fill="none" />
            <path d="M566 420 Q606 404 644 420" stroke="#6c3935" strokeWidth="2.5" strokeLinecap="round" opacity="0.48" fill="none" />
          </g>

          {/* Sculpted Brow Masses with Warm Upper Rim & Expressive Pinch */}
          <path
            d={`M394 ${410 + browOuterDrop} Q442 ${388 + browInnerRaise} 494 ${404 + browInnerRaise}`}
            stroke="#24181e"
            strokeWidth="14"
            strokeLinecap="round"
            fill="none"
            transform={`rotate(${browTensionAngle} 445 404)`}
          />
          <path
            d={`M558 ${402 + browInnerRaise} Q608 ${386 + browInnerRaise} 656 ${408 + browOuterDrop}`}
            stroke="#24181e"
            strokeWidth="14"
            strokeLinecap="round"
            fill="none"
            transform={`rotate(${-browTensionAngle * 0.8} 608 404)`}
          />

          {/* Glabella furrow tension folds */}
          <path
            d="M518 398 Q516 422 519 434 M538 396 Q540 420 537 434"
            stroke="#7d4138"
            strokeWidth="3.2"
            strokeOpacity={0.28 + browPinch * 0.56}
            strokeLinecap="round"
            fill="none"
          />

          {/* Lineless Volumetric Nose (soft lit bridge plane + shadowed underside & nostril dimples) */}
          <path
            d="M532 452 C536 492 558 530 572 554 C578 566 566 578 538 578 C516 578 504 568 514 554 C522 534 524 494 532 452 Z"
            fill="#d99472"
            opacity="0.72"
          />
          {/* Under-nose shadow & nostrils */}
          <path d="M514 566 Q542 586 574 564 Q544 574 514 566 Z" fill="#6b3432" opacity="0.65" />
          <ellipse cx="524" cy="566" rx="6" ry="3.5" fill="#461e22" opacity="0.78" />
          <ellipse cx="556" cy="566" rx="5.5" ry="3.2" fill="#461e22" opacity="0.78" />
          {/* Warm specular catchlight down nose bridge & tip */}
          <path d="M532 458 L552 544" stroke="#fce2ca" strokeWidth="7" strokeLinecap="round" opacity="0.65" filter="url(#tinyBlur)" />
          <ellipse cx="554" cy="548" rx="9" ry="7" fill="#ffe9d6" opacity="0.58" />

          {/* Expressive Mouth (parted discomfort gasp with modeled lips, teeth & warm tongue) */}
          <g transform={`translate(544 ${626 + jawDropY * 0.25})`}>
            {/* Subtle philtrum dimple & lower-lip shadow crease */}
            <ellipse cx="0" cy={34 + jawDropY * 0.72} rx="22" ry="6" fill="#5e2d32" opacity="0.45" filter="url(#tinyBlur)" />
            {/* Inner mouth cavity */}
            <path
              d={`M-48 -2 Q0 ${-16 - jawDropY * 0.2} 46 0 Q36 ${20 + jawDropY} 0 ${22 + jawDropY} Q-38 ${20 + jawDropY} -48 -2 Z`}
              fill="#351017"
            />
            {/* Upper teeth rim & warm tongue tip */}
            <path d="M-28 -2 Q0 2 28 -1 L24 7 Q0 9 -24 7 Z" fill="#f6eee4" opacity={0.45 + jawOpen * 0.5} />
            <ellipse cx="0" cy={14 + jawDropY * 0.5} rx="20" ry="9" fill="#c95b58" opacity={0.55 + jawOpen * 0.4} />
            {/* Upper & lower modeled lips (no harsh outline) */}
            <path d="M-50 -2 Q-22 -16 0 -9 Q22 -16 48 0 Q18 -3 0 2 Q-24 -3 -50 -2 Z" fill="#ad504a" />
            <path
              d={`M-40 ${13 + jawDropY * 0.74} Q0 ${30 + jawDropY * 0.88} 38 ${13 + jawDropY * 0.74} Q0 ${20 + jawDropY * 0.76} -40 ${13 + jawDropY * 0.74} Z`}
              fill="#c7685e"
            />
            <ellipse cx="0" cy={21 + jawDropY * 0.8} rx="18" ry="4" fill="#f7bfa8" opacity="0.62" />
          </g>

          {/* Sculpted Layered Hair Crown wrapping tightly around cranium */}
          <path
            d="M336 420 C318 282 384 166 524 158 C652 152 728 222 726 356 C704 298 656 268 594 266 C526 264 460 306 416 350 C388 378 358 390 336 420 Z"
            fill="url(#hairSculptMass)"
          />
          <path
            d="M384 234 C462 174 576 170 662 216 M362 288 C436 232 532 222 608 254"
            stroke="#e8aa78"
            strokeWidth="7.5"
            strokeOpacity="0.42"
            strokeLinecap="round"
            fill="none"
          />
          {/* Sweeping foreground temple lock */}
          <path
            d="M402 272 C394 334 376 388 350 440 C370 410 400 358 414 312 Z"
            fill="#1c1821"
          />
        </g>

        {/* Full-Bleed Edge-Anchored Forearm & Sculpted Hand Holding Visibly Bitten Chilli */}
        <g transform={`translate(210 ${772 + handOffsetY}) rotate(${handTilt})`}>
          {/* Sweater sleeve overlapping naturally into shoulder fold */}
          <path
            d="M-260 940 C-180 620 -105 380 -32 186 L92 238 C32 450 -30 700 -95 960 Z"
            fill="url(#sweaterArmLit)"
          />
          {/* Smooth ribbed knit cuff wrapped seamlessly around wrist */}
          <path
            d="M-34 186 C6 176 58 194 94 232 L82 252 C42 216 -12 200 -44 210 Z"
            fill="#193b40"
            opacity="0.72"
          />

          {/* Anatomical Wrist, Palm & Curled Lower Fingers (lineless) */}
          <path
            d="M-14 194 C14 128 56 82 104 62 C142 46 176 62 186 98 C196 132 166 184 126 212 L78 240 Z"
            fill="url(#handSkin3Q)"
          />
          <path d="M88 214 C132 198 164 166 176 132" stroke="#63322f" strokeWidth="6" opacity="0.45" strokeLinecap="round" fill="none" />

          {/* Visibly Bitten Glossy Red Chilli held smoothly between fingers */}
          <g transform="translate(158 32) rotate(-25)">
            <path
              d="M-76 42 C-42 -24 38 -40 122 -14 L110 38 C58 78 -22 94 -76 42 Z"
              fill="url(#bittenChilliGrad)"
            />
            {/* Fresh crisp cross-section bite revealing white pith & golden seeds */}
            <ellipse cx="116" cy="12" rx="15" ry="26" fill="#fde5c1" />
            <ellipse cx="114" cy="12" rx="8" ry="16" fill="#f4bf73" />
            <circle cx="112" cy="4" r="3.6" fill="#fff6d6" />
            <circle cx="117" cy="17" r="3.4" fill="#fff6d6" />
            {/* Glossy key reflection + organic green calyx */}
            <path d="M-38 20 Q20 -8 76 4" stroke="#ffffff" strokeWidth="6" strokeOpacity="0.72" strokeLinecap="round" fill="none" />
            <path d="M-76 42 Q-110 18 -134 28 L-128 10 Q-100 2 -70 28 Z" fill="#6b9342" />
          </g>

          {/* Overlapping sculpted thumb & index finger planes */}
          <path
            d="M64 96 C92 50 134 32 160 52 C176 66 154 94 126 106 L88 126 Z"
            fill="#f2c7a2"
          />
          <path
            d="M126 52 C142 50 156 58 158 70 C148 76 134 72 126 60 Z"
            fill="#fae3cf"
            opacity="0.75"
          />
          <path
            d="M48 148 C84 124 130 120 150 140 C166 156 142 184 108 188 L60 182 Z"
            fill="#d99a74"
          />
        </g>
      </svg>
    </SvgCharacterRig>
  );
};
