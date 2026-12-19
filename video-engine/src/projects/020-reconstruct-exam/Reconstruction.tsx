import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import type {Caption} from '@remotion/captions';
import {move} from '../../components/filmMotion';
import {Wordmark, phrases} from '../../components/StudioMaster';
import {KineticCaptions} from '../../components/KineticCaptions';
import {Stage} from '../../components/Illustration';
import {BoyRig} from '../../studio-kit/BoyRig';

const N = (n: number) => Array.from({length: n}, (_, i) => i);
const {sin} = Math;

/**
 * Editable procedural gradients preserving 020-chilli-codex's multi-stop radial/linear shading.
 * Scoped with an idPrefix so both Reconstruction and BoyRigDeltaExam never collide on SVG defs.
 */
const ParlorAndBoyDefs: React.FC<{prefix?: string}> = ({prefix = 'rec'}) => {
  const linearSpecs: Record<string, string[]> = {
    sky: ['#123851', '#398989', '#fccd90', '#af5562', '#102039'],
    metal: ['#123454', '#a5ebed', '#fff', '#46849d', '#153655'],
    hair: ['#693449', '#321e39', '#181632'],
    shirt: ['#ffb95e', '#fa6339', '#ae2440', '#371938'],
    pink: ['#fff1cf', '#ffd484', '#d27440'],
    bread: ['#fff0be', '#ffbf57', '#bd542b'],
  };
  const radialSpecs: Record<string, string[]> = {
    skin: ['#ffe2af', '#f6a167', '#bb4c3e'],
    blush: ['#ed5958', '#f75d51', '#e05246'],
    eye: ['#6ab8af', '#1c545e', '#172337'],
    pain: ['#fffbc2', '#ff8924', '#ff3322'],
  };
  return (
    <defs>
      {Object.entries(linearSpecs).map(([id, stops]) => (
        <linearGradient key={id} id={`${prefix}-${id}`} x2=".12" y2="1">
          {stops.map((c, i) => (
            <stop key={i} offset={i / (stops.length - 1)} stopColor={c} />
          ))}
        </linearGradient>
      ))}
      {Object.entries(radialSpecs).map(([id, stops]) => (
        <radialGradient key={id} id={`${prefix}-${id}`} cy={id === 'skin' ? '.39' : '.5'} r=".57">
          {stops.map((c, i) => (
            <stop
              key={i}
              offset={i / 2}
              stopColor={c}
              stopOpacity={id === 'pain' || id === 'blush' ? 1 - i / 2 : 1}
            />
          ))}
        </radialGradient>
      ))}
      <linearGradient id={`${prefix}-veil`} x2="0" y2="1">
        <stop stopColor="#071629" stopOpacity=".84" />
        <stop offset="1" stopColor="#071629" stopOpacity="0" />
      </linearGradient>
    </defs>
  );
};

export const IceCreamParlorBackdrop: React.FC<{prefix?: string}> = ({prefix = 'rec'}) => (
  <g>
    <rect width="1080" height="1920" fill={`url(#${prefix}-sky)`} />
    {N(11).map((i) => (
      <g key={i}>
        <path
          d={`M${i * 130 - 99} 0v1320M0 ${i * 114}h1080`}
          stroke="#cdffed"
          strokeWidth="3"
          opacity=".19"
        />
        <path
          transform={`translate(${i * 120 - 60} 0)`}
          d="M0 0H120V345a60 60 0 0 1 -120 0Z"
          fill={i % 2 ? '#e45155' : '#ffefcc'}
        />
      </g>
    ))}
    <rect width="1080" height="1920" fill="#0e2338" opacity=".3" />
    {[92, 965].map((x) => (
      <g key={x} transform={`translate(${x} 553)`}>
        <path d="M0 -172V0" stroke="#223747" strokeWidth="9" />
        <circle cy="54" r="89" fill={`url(#${prefix}-pain)`} />
        <circle cy="48" r="30" fill="#fff8c8" />
        <path d="M-87 41Q-53 -87 0 -52Q63 -77 87 41Z" fill="#155568" />
        <path d="M-85 41H85" stroke="#ffda87" strokeWidth="8" />
      </g>
    ))}
    {N(8).map((i) => (
      <g key={i} transform={`translate(${i * 152} 930)`}>
        <path d="M-50 -125H50L8 0H-8Z" fill={`url(#${prefix}-bread)`} />
        <circle cy="-145" r="66" fill={['#acf3cc', '#ff9caa', '#ffde99'][i % 3]} />
      </g>
    ))}
    <path d="M0 925H1080V1920H0" fill="#154561" />
    <path d="M0 924H1080" stroke="#fcd29a" strokeWidth="18" />
  </g>
);

export const ChilliScoopInSpoon: React.FC<{empty: number; prefix?: string}> = ({empty, prefix = 'rec'}) => (
  <g>
    <path
      d="M-75 -12L-1120 -21L-1120 92L-58 16"
      fill={`url(#${prefix}-metal)`}
      stroke="#184158"
      strokeWidth="4"
    />
    <ellipse rx="129" ry="39" fill={`url(#${prefix}-metal)`} />
    <g transform={`scale(${1 - empty})`}>
      <g>
        <circle cy="-49" r="100" fill={`url(#${prefix}-pink)`} />
        {N(6).map((i) => (
          <circle key={i} cx={-78 + 31 * i} cy={8 + sin(i) * 6} r="30" fill={`url(#${prefix}-pink)`} />
        ))}
        {N(19).map((i) => (
          <path
            key={i}
            transform={`translate(${68 * sin(i * 8)} ${-59 + 55 * Math.cos(i * 17)}) rotate(${i * 63})`}
            d="M-8 0H8"
            stroke={['#ce1622', '#8d1720', '#fc4821'][i % 3]}
            strokeWidth="7"
            strokeLinecap="round"
          />
        ))}
        <path d="M-75 -80Q-51 -137 4 -134" stroke="#fff9db" strokeWidth="11" fill="none" strokeLinecap="round" />
      </g>
    </g>
    <path d="M-130 -2Q0 26 130 -2Q4 119 -130 -2" fill={`url(#${prefix}-metal)`} />
  </g>
);

interface BoyInteractionProps {
  /** Local animation time t matching 020 Kid's `(globalFrame - 159) * 0.91`. */
  t: number;
  prefix?: string;
}

/**
 * Editable modular reconstruction of 020-chilli-codex's Boy bite, pause, painful wince,
 * orange lower-face pain halo, and tear drop anchored in connected head-body space (508, 785).
 */
export const BoyBiteInteraction: React.FC<BoyInteractionProps> = ({t, prefix = 'rec'}) => {
  const m = (a: number, b: number) => move(t, a, b);
  const bite = m(6, 28);
  const away = m(32, 52);
  const wince = m(52, 67) - m(98, 128) + 0.55 * m(138, 155);
  const hurt = wince;
  const blink = Math.min(1, hurt + sin(Math.PI * m(22, 43)));
  const open = m(3, 18) - m(29, 39);
  const jerk = sin(Math.PI * m(51, 79));

  return (
    <g transform={`translate(508 ${785 - 47 * jerk + 7 * sin(t * 0.089)}) rotate(${-5 + 6 * bite + 6 * hurt - 4 * jerk})`}>
      {/* Torso & collar */}
      <path
        d="M-427 805L-404 479Q-400 361 -115 304H114Q405 378 413 495L477 816V1300H-452Z"
        fill={`url(#${prefix}-shirt)`}
      />
      <path d="M-130 343Q0 537 127 343" fill="#aa2940" stroke="#ffcf80" strokeWidth="42" />
      <path d="M-94 210V349Q0 455 94 349V210" fill="#bf5940" />

      {/* Symmetric ears */}
      {[-1, 1].map((j) => (
        <g key={j} transform={`scale(${j} 1)`}>
          <ellipse cx="301" cy="32" rx="75" ry="94" fill={`url(#${prefix}-skin)`} />
          <path d="M315 20Q353 -19 345 41L326 71" fill="none" stroke="#aa463c" strokeWidth="13" strokeLinecap="round" />
        </g>
      ))}

      {/* Rounded facial silhouette & hair mass */}
      <path
        d="M-308 -131Q-321 -348 4 -357Q317 -363 302 -116L289 70Q271 254 85 307Q2 344 -102 298Q-281 233 -291 65Z"
        fill={`url(#${prefix}-skin)`}
        stroke="#853343"
        strokeWidth="6"
      />
      <path
        d="M-301 2Q-362 -52 -353 -199C-446 -303 -304 -449 -201 -393C-120 -496 55 -464 121 -392Q298 -445 335 -287Q419 -206 299 7L260 -157Q224 -172 211 -243Q-65 -180 -219 -245L-270 -120Z"
        fill={`url(#${prefix}-hair)`}
      />
      {N(6).map((i) => (
        <g
          key={i}
          transform={`translate(${-260 + i * 101} ${-245 - 70 * sin(i * 0.63) + 9 * jerk * Math.cos(i)}) rotate(${-32 + i * 9})`}
        >
          <ellipse rx="109" ry="100" fill={`url(#${prefix}-hair)`} />
          <path d="M-72 -24Q-26 -96 56 -59" stroke="#97505a" strokeWidth="14" opacity=".53" fill="none" strokeLinecap="round" />
        </g>
      ))}

      {/* Mirror-symmetric cheeks, brows, blinking eyes, freckles */}
      {[-1, 1].map((j) => (
        <g key={j} transform={`scale(${j} 1)`}>
          <ellipse cx="201" cy="92" rx="98" ry="62" fill={`url(#${prefix}-blush)`} opacity=".66" />
          <path
            d={`M58 ${-87 + hurt * 28}Q142 ${-155 + hurt * 70} 220 ${-97 - hurt * 28}`}
            fill="none"
            stroke="#402031"
            strokeWidth="28"
            strokeLinecap="round"
          />
          <g transform={`translate(138 4) scale(1 ${1 - 0.99 * blink})`}>
            <path d="M-83 7Q-59 -104 42 -60Q82 -42 88 4Q8 80 -83 7" fill="#fffae4" />
            <g transform={`translate(${-19 - j * (21 - 13 * bite)} ${8 - 13 * away})`}>
              <circle r="48" fill={`url(#${prefix}-eye)`} />
              <circle r="31" fill="#130f25" />
              <circle cx="-13" cy="-15" r="13" fill="white" />
              <circle cx="16" cy="12" r="6" fill="white" />
            </g>
          </g>
          <path
            d={`M55 10Q110 ${-143 + 177 * blink} 222 ${-9 + 14 * blink}`}
            stroke="#36192b"
            fill="none"
            strokeWidth="15"
            strokeLinecap="round"
          />
          {N(5).map((i) => (
            <circle key={i} cx={129 + i * 18} cy={90 + 12 * sin(7 * i)} r="4" fill="#b85644" />
          ))}
        </g>
      ))}

      {/* Nose & dynamic mouth + teeth */}
      <path d="M-23 66Q-43 102 19 94" fill="none" stroke="#be543e" strokeWidth="10" strokeLinecap="round" />
      <path
        d={`M-91 158Q0 ${186 - 85 * hurt - 124 * open} 91 158Q0 ${244 - 138 * hurt + 46 * open} -91 158`}
        fill="#591735"
        stroke="#932e3a"
        strokeWidth="8"
      />
      <path opacity={open} d="M-74 158Q0 128 74 158Q0 194 -74 158" fill="#fff3d5" />

      {/* Burn reaction layer: fiery oral glow + glossy cheek tear */}
      <ellipse cy="162" rx="231" ry="119" opacity={hurt * 0.84} fill={`url(#${prefix}-pain)`} />
      <g transform={`translate(242 ${-30 + hurt * 136}) scale(${hurt})`}>
        <path d="M0 -41 Q-52 26 0 27 Q46 20 0 -41" fill="#9df5ff" stroke="#fff" strokeWidth="4" />
      </g>

      {/* Connected spoon prop approaching lip and withdrawing empty after scoop deposit */}
      <g transform={`translate(${-273 + 259 * bite - 337 * away} ${263 - 67 * bite + 112 * away}) rotate(${-16 + 18 * bite - 24 * away}) scale(${1.22 - 0.53 * bite})`}>
        <ChilliScoopInSpoon empty={m(25, 34)} prefix={prefix} />
      </g>
    </g>
  );
};

// Exact local shifted word captions corresponding to master frames 159..292 (5300ms..9733ms).
const SHOT2_WORDS: Caption[] = [
  {text: ' Even', startMs: -640, endMs: -400, timestampMs: null, confidence: null},
  {text: ' straight', startMs: -400, endMs: -40, timestampMs: null, confidence: null},
  {text: ' from', startMs: -40, endMs: 200, timestampMs: null, confidence: null},
  {text: ' the', startMs: 200, endMs: 380, timestampMs: null, confidence: null},
  {text: ' freezer,', startMs: 380, endMs: 780, timestampMs: null, confidence: null},
  {text: ' that', startMs: 1200, endMs: 1460, timestampMs: null, confidence: null},
  {text: ' first', startMs: 1460, endMs: 1740, timestampMs: null, confidence: null},
  {text: ' bite', startMs: 1740, endMs: 2040, timestampMs: null, confidence: null},
  {text: ' can', startMs: 2040, endMs: 2300, timestampMs: null, confidence: null},
  {text: ' sting.', startMs: 2300, endMs: 2760, timestampMs: null, confidence: null},
  {text: " Here's", startMs: 3400, endMs: 3680, timestampMs: null, confidence: null},
  {text: ' why.', startMs: 3680, endMs: 3940, timestampMs: null, confidence: null},
];

/**
 * Editable Step 9 Reconstruction of 020-chilli-codex Shot #2 (4.47s / 134 frames @ 30fps).
 */
export const Reconstruction: React.FC = () => {
  const lf = useCurrentFrame();
  const z = 1 + 3.5 * move(lf, 98, 133);
  const t = lf * 0.91;

  return (
    <AbsoluteFill style={{backgroundColor: '#0b192c'}}>
      <svg width="1080" height="1920" viewBox="0 0 1080 1920">
        <ParlorAndBoyDefs prefix="rec" />
        <g transform={`translate(508 945) scale(${z}) translate(-508 -945)`}>
          <IceCreamParlorBackdrop prefix="rec" />
          <BoyBiteInteraction t={t} prefix="rec" />
        </g>
        <rect width="1080" height="435" fill="url(#rec-veil)" />
      </svg>
      <Wordmark />
      <KineticCaptions stable captions={phrases(SHOT2_WORDS)} highlightColor="#ffb52e" />
    </AbsoluteFill>
  );
};

/**
 * Diagnostic test exercising shared studio-kit/BoyRig on the same 4.47s timeline
 * so extraction gaps vs 020 Kid (hurt=1.0 wince closure, #pain halo, tear, spoon sprinkles)
 * are directly observable and measurable.
 */
export const BoyRigDeltaExam: React.FC = () => {
  const lf = useCurrentFrame();
  const z = 1 + 3.5 * move(lf, 98, 133);
  return (
    <AbsoluteFill style={{backgroundColor: '#0b192c'}}>
      <svg width="1080" height="1920" viewBox="0 0 1080 1920">
        <Stage />
        <ParlorAndBoyDefs prefix="rig" />
        <g transform={`translate(508 945) scale(${z}) translate(-508 -945)`}>
          <IceCreamParlorBackdrop prefix="rig" />
          <BoyRig
            frame={lf}
            contact={31}
            anticipation={25}
            reaction={26}
            recovery={78}
            expression="surprise"
            prop={(cut) => (
              <g transform="translate(180 0)">
                <ChilliScoopInSpoon empty={cut} prefix="rig" />
              </g>
            )}
          />
        </g>
        <rect width="1080" height="435" fill="url(#rig-veil)" />
      </svg>
      <Wordmark />
    </AbsoluteFill>
  );
};
