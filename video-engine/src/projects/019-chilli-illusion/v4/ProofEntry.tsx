import React from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from 'remotion';
import { Wordmark, Label, Reveal, vertical } from '../../../components/StudioMaster';
import { SvgCharacterRig } from '../../../components/SvgCharacterRig';
import { move } from '../../../components/filmMotion';
import { KitchenWorldV4 } from './KitchenWorldV4';
import {
  FrostedPlateAndIceV4,
  PinchArmWithChilliV4,
} from './ChilledChilliV4';
import { YoungBoyV4 } from './YoungBoyV4';
import { CapsaicinTRPV1SceneV4, SameSensorCompareV4 } from './CapsaicinAndTRPV1V4';
import { TrigeminalPathwayV4 } from './TrigeminalPathwayV4';
import { CHILLI_V4_PALETTE, clamp01, lerp, smoothstep } from './ChilliPaletteV4';

/** Shared preview frame chrome rendering locked Wordmark over targeted tests/stills without dummy Audio. */
const SilentStudioFrameV4: React.FC<{ background: string; children: React.ReactNode }> = ({
  background,
  children,
}) => (
  <AbsoluteFill style={{ backgroundColor: background }}>
    {children}
    <Wordmark />
  </AbsoluteFill>
);

/** Scene 1 tabletop closeup helper parameterized cleanly on phase progress. */
const ColdChilliTabletopV4: React.FC<{
  beadProgress: number;
  beadDetached: boolean;
  dropFall: number;
  rippleProgress: number;
  handApproach: number;
  pinch: number;
  liftProgress: number;
  shimmer?: number;
  parallaxX?: number;
  showLabel?: boolean;
}> = ({
  beadProgress,
  beadDetached,
  dropFall,
  rippleProgress,
  handApproach,
  pinch,
  liftProgress,
  shimmer = 0.55,
  parallaxX = 0,
  showLabel = true,
}) => {
  const lp = clamp01(liftProgress);
  const gripX = lerp(406, 428, lp);
  const gripY = lerp(972, 745, lp) - Math.sin(lp * Math.PI) * 18;
  const tiltDeg = lerp(-3, -14, lp);

  return (
    <AbsoluteFill>
      <KitchenWorldV4 variant="tabletop" parallaxX={parallaxX} />
      <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: 'absolute', inset: 0 }}>
        {/* Grounded dish + ice + contact shadow softening during lift */}
        <g transform="translate(540, 1020)">
          <FrostedPlateAndIceV4
            dropFall={dropFall}
            rippleProgress={rippleProgress}
            shimmer={shimmer}
            chilliShadowOpacity={lerp(0.54, 0.14, lp)}
            chilliShadowScale={lerp(1, 0.72, lp)}
          />
        </g>

        {/* Chilled hero chilli + connected pinching boy forearm/sleeve */}
        <PinchArmWithChilliV4
          gripX={gripX}
          gripY={gripY}
          tiltDeg={tiltDeg}
          handApproach={handApproach}
          pinch={pinch}
          chilliProps={{
            scale: 1.08,
            stemFlexDeg: lerp(0, -5, lp),
            frostStrength: lerp(0.95, 0.65, lp),
            beadProgress,
            beadDetached,
          }}
        />
      </svg>
      {showLabel && <Label text="Chilled pepper" x={945} y={530} toX={565} toY={875} />}
    </AbsoluteFill>
  );
};

/** Scene 6 payoff composition tying the exact bitten pepper + boy + unmelted ice together. */
const PayoffSceneV4: React.FC<{
  lookX: number;
  lookY: number;
  eyeOpen: number;
  browMood: number;
  headTiltDeg: number;
  mood: 'wince' | 'aha';
  fanRaise: number;
  fanWave: number;
  ahaGlow: number;
  showLabels?: boolean;
}> = ({
  lookX,
  lookY,
  eyeOpen,
  browMood,
  headTiltDeg,
  mood,
  fanRaise,
  fanWave,
  ahaGlow,
  showLabels = true,
}) => {
  const { fps } = useVideoConfig();
  return (
    <AbsoluteFill>
      <KitchenWorldV4 variant="payoff" />
      <SvgCharacterRig
        frame={12}
        fps={fps}
        transitionProgress={1}
        pivotOrigin="425px 1150px"
        swayDeg={0}
        breathePx={0}
      >
        <YoungBoyV4
          shiftX={-118}
          headTiltDeg={headTiltDeg}
          lookX={lookX}
          lookY={lookY}
          eyeOpen={eyeOpen}
          browMood={browMood}
          mood={mood}
          jawOpen={0.45}
          bringToMouth={0}
          cutReveal={1}
          ahaGlow={ahaGlow}
          fanRaise={fanRaise}
          fanWave={fanWave}
        />
      </SvgCharacterRig>

      {/* Unmelted frosted ice plate co-staged visibly at foreground right above captions */}
      <svg
        width={1080}
        height={1920}
        viewBox="0 0 1080 1920"
        style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}
      >
        <g transform="translate(838, 1088) scale(0.62)">
          <FrostedPlateAndIceV4 shimmer={0.75} chilliShadowOpacity={0} />
        </g>
      </svg>

      {showLabels && (
        <>
          <Label text="Still freezing cold" x={975} y={850} toX={838} toY={1046} />
          <Label text="False alarm!" x={978} y={372} toX={606} toY={440} />
        </>
      )}
    </AbsoluteFill>
  );
};

// ============================================================================
// TARGETED MOTION TEST 1: Chilli Droplet/Lift + Teeth Bite Contact + Wince (Stationary Camera)
// ============================================================================
export const TestChilliAndBiteV4: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Part A (0..56): Tabletop condensation droplet + connected pinch & lift
  const isTabletop = f < 57;

  // Part B (57..150): Coordinated Boy Bite -> Teeth Occlusion -> Pull-Away Pith Reveal -> Delay -> Wince
  const approach = move(f, 59, 80);
  const release = smoothstep(87, 101, f);
  const bringToMouth = clamp01(approach * (1 - release * 0.99));

  const jawPreOpen = move(f, 62, 77);
  const jawClamp = smoothstep(80, 84, f);
  const jawAfterClose = smoothstep(88, 96, f);
  const jawOpen = clamp01(0.16 + jawPreOpen * 0.76 - jawClamp * 0.62 - jawAfterClose * 0.14);

  const biteSquish = smoothstep(80, 83, f) * (1 - smoothstep(87, 90, f));
  const cutReveal = smoothstep(88, 94, f);

  // Neutral delay (frames 99..108) BEFORE blink & reaction (016 acting rule!)
  const blinkDown = smoothstep(107, 111, f);
  const gazeRecover = smoothstep(126, 142, f);
  const eyeOpen = lerp(1.02, 0.06, blinkDown) + gazeRecover * 0.56;

  const winceOn = f >= 109;
  const shoulderRecoil =
    f < 109 ? 0 : interpolate(f, [109, 114, 124, 150], [0, -22, -8, -4], { extrapolateRight: 'clamp' });
  const headBobY =
    f < 80
      ? lerp(0, -6, approach)
      : f < 109
        ? 0
        : interpolate(f, [109, 115, 132, 150], [0, 18, 10, 6], { extrapolateRight: 'clamp' });
  const headTiltDeg =
    f < 109 ? lerp(0, -3, approach) : interpolate(f, [109, 116, 150], [-3, -7, -2], { extrapolateRight: 'clamp' });

  const lookX = f < 86 ? lerp(-0.58, -0.18, approach) : lerp(-0.18, -0.62, gazeRecover);
  const lookY = f < 86 ? lerp(0.18, 0.04, approach) : lerp(0.04, 0.52, gazeRecover);
  const exhale = smoothstep(112, 120, f) * (1 - smoothstep(138, 150, f));

  const mood: 'curious' | 'bite' | 'neutral' | 'wince' =
    f < 72 ? 'curious' : f < 95 ? 'bite' : f < 109 ? 'neutral' : 'wince';

  return (
    <SilentStudioFrameV4 background={CHILLI_V4_PALETTE.topScrim}>
      {isTabletop ? (
        <ColdChilliTabletopV4
          beadProgress={move(f, 2, 20)}
          beadDetached={f >= 20}
          dropFall={f >= 20 ? move(f, 20, 30) : 0}
          rippleProgress={f >= 30 ? move(f, 30, 50) : 0}
          handApproach={move(f, 22, 38)}
          pinch={move(f, 37, 45)}
          liftProgress={move(f, 45, 56)}
          shimmer={0.5 + 0.35 * Math.sin(f * 0.16)}
          showLabel={f >= 8 && f < 53}
        />
      ) : (
        <AbsoluteFill>
          <KitchenWorldV4 variant="character" />
          <SvgCharacterRig
            frame={f - 57}
            fps={fps}
            transitionProgress={1}
            pivotOrigin="540px 1050px"
            swayDeg={0}
            breathePx={0}
          >
            <YoungBoyV4
              headBobY={headBobY}
              headTiltDeg={headTiltDeg}
              lookX={lookX}
              lookY={lookY}
              eyeOpen={eyeOpen}
              browMood={winceOn ? -0.88 : lerp(0.28, 0.68, jawPreOpen * (1 - jawAfterClose))}
              jawOpen={jawOpen}
              mood={mood}
              bringToMouth={bringToMouth}
              biteSquish={biteSquish}
              cutReveal={cutReveal}
              exhaleStrength={exhale}
              shoulderRecoilY={shoulderRecoil}
            />
          </SvgCharacterRig>
        </AbsoluteFill>
      )}
    </SilentStudioFrameV4>
  );
};

// ============================================================================
// TARGETED MOTION TEST 2: Capsaicin First -> Pore Open -> Ions -> Compare (Stationary Camera)
// ============================================================================
export const TestCapsaicinTRPV1V4: React.FC = () => {
  const f = useCurrentFrame();
  const inCompare = f >= 102;

  return (
    <SilentStudioFrameV4 background={CHILLI_V4_PALETTE.bioBgDeep}>
      {f < 111 && <CapsaicinTRPV1SceneV4 progress={Math.min(1, f / 102)} showLabels />}
      {inCompare && (
        <Reveal kind="mask" at={102} frames={8} origin="50% 42%">
          <SameSensorCompareV4 progress={(f - 102) / 48} showLabels />
        </Reveal>
      )}
    </SilentStudioFrameV4>
  );
};

// ============================================================================
// TARGETED MOTION TEST 3: Trigeminal Relay -> Payoff Gaze-Leads-Head (Stationary Camera)
// ============================================================================
export const TestNerveAndPayoffV4: React.FC = () => {
  const f = useCurrentFrame();
  const inPayoff = f >= 58;
  const pf = Math.max(0, f - 58);

  const fanWave = Math.sin(pf * 0.35);
  const fanDrop = smoothstep(14, 34, pf);
  const gazeSwitch = smoothstep(14, 24, pf);
  const headTurn = smoothstep(21, 33, pf);
  const ahaSwitch = smoothstep(32, 44, pf);

  const eyeOpen = lerp(0.12, 1.02, gazeSwitch);
  const lookX = lerp(-0.3, 0.85, gazeSwitch) - ahaSwitch * 0.72;
  const lookY = lerp(0.15, 0.48, gazeSwitch) - ahaSwitch * 0.45;

  return (
    <SilentStudioFrameV4 background={CHILLI_V4_PALETTE.bioBgDeep}>
      {f < 67 && <TrigeminalPathwayV4 progress={Math.min(1, f / 58)} showLabels />}
      {inPayoff && (
        <Reveal kind="mask" at={58} frames={8} origin="48% 36%">
          <PayoffSceneV4
            lookX={lookX}
            lookY={lookY}
            eyeOpen={eyeOpen}
            browMood={lerp(-0.75, 0.78, ahaSwitch)}
            headTiltDeg={headTurn * 5 - ahaSwitch * 3}
            mood={pf < 34 ? 'wince' : 'aha'}
            fanRaise={1 - fanDrop * 0.15}
            fanWave={fanWave * (1 - ahaSwitch * 0.55)}
            ahaGlow={ahaSwitch}
            showLabels
          />
        </Reveal>
      )}
    </SilentStudioFrameV4>
  );
};

// ============================================================================
// TARGETED CAMERA-LAYER TEST 4: Motivated Camera Push Added AFTER Stationary Verification
// ============================================================================
export const TestCameraLayerV4: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Gentle motivated zoom onto mouth during bite contact, then organic match transition into Capsaicin cutaway
  const pushIn = smoothstep(8, 38, f);
  const matchDive = smoothstep(42, 58, f);
  const camScale = f < 56 ? lerp(1.0, 1.24, pushIn) + matchDive * 0.35 : 1.0;
  const camY = f < 56 ? lerp(0, 125, pushIn) : 0;

  return (
    <SilentStudioFrameV4 background={CHILLI_V4_PALETTE.topScrim}>
      {f < 65 && (
        <AbsoluteFill
          style={{
            transform: `translateY(${camY}px) scale(${camScale})`,
            transformOrigin: '540px 600px',
          }}
        >
          <KitchenWorldV4 variant="character" parallaxX={pushIn * 18} />
          <SvgCharacterRig frame={f} fps={fps} transitionProgress={1} pivotOrigin="540px 1050px">
            <YoungBoyV4
              bringToMouth={smoothstep(0, 26, f) * (1 - smoothstep(32, 48, f) * 0.9)}
              jawOpen={clamp01(0.25 + smoothstep(4, 22, f) * 0.65 - smoothstep(26, 30, f) * 0.65)}
              biteSquish={smoothstep(25, 29, f) * (1 - smoothstep(33, 36, f))}
              cutReveal={smoothstep(34, 42, f)}
              mood={f < 36 ? 'bite' : 'neutral'}
              eyeOpen={1 - smoothstep(46, 52, f) * 0.94}
              lookX={-0.18}
              lookY={0.05}
            />
          </SvgCharacterRig>
        </AbsoluteFill>
      )}
      {f >= 54 && (
        <Reveal kind="mask" at={54} frames={10} origin="44% 33%">
          <CapsaicinTRPV1SceneV4 progress={(f - 54) / 36} showLabels />
        </Reveal>
      )}
    </SilentStudioFrameV4>
  );
};

// ============================================================================
// 10 HERO, EXPRESSION, BITE-CONTACT & SCIENTIFIC COMPOSITION STILLS
// ============================================================================
export const StillV4HeroCold: React.FC = () => (
  <SilentStudioFrameV4 background={CHILLI_V4_PALETTE.topScrim}>
    <ColdChilliTabletopV4
      beadProgress={0.85}
      beadDetached={false}
      dropFall={0}
      rippleProgress={0.4}
      handApproach={1}
      pinch={0.95}
      liftProgress={0.35}
      shimmer={0.7}
    />
  </SilentStudioFrameV4>
);

export const StillV4BoyCurious: React.FC = () => (
  <SilentStudioFrameV4 background={CHILLI_V4_PALETTE.topScrim}>
    <KitchenWorldV4 variant="character" />
    <YoungBoyV4
      bringToMouth={0.32}
      jawOpen={0.35}
      mood="curious"
      lookX={-0.42}
      lookY={0.14}
      browMood={0.48}
      eyeOpen={1.02}
    />
  </SilentStudioFrameV4>
);

export const StillV4BiteContact: React.FC = () => (
  <SilentStudioFrameV4 background={CHILLI_V4_PALETTE.topScrim}>
    <KitchenWorldV4 variant="character" />
    <YoungBoyV4
      bringToMouth={1}
      jawOpen={0.28}
      biteSquish={0.92}
      cutReveal={0}
      mood="bite"
      lookX={-0.15}
      lookY={0.05}
      browMood={0.35}
      eyeOpen={0.96}
    />
  </SilentStudioFrameV4>
);

export const StillV4BitePullaway: React.FC = () => (
  <SilentStudioFrameV4 background={CHILLI_V4_PALETTE.topScrim}>
    <KitchenWorldV4 variant="character" />
    <YoungBoyV4
      bringToMouth={0.18}
      jawOpen={0.12}
      biteSquish={0}
      cutReveal={1}
      mood="neutral"
      lookX={-0.38}
      lookY={0.2}
      browMood={0.12}
      eyeOpen={0.94}
    />
  </SilentStudioFrameV4>
);

export const StillV4WinceShock: React.FC = () => (
  <SilentStudioFrameV4 background={CHILLI_V4_PALETTE.topScrim}>
    <KitchenWorldV4 variant="character" />
    <YoungBoyV4
      bringToMouth={0}
      jawOpen={0.52}
      cutReveal={1}
      mood="wince"
      eyeOpen={0.06}
      browMood={-0.9}
      headBobY={14}
      headTiltDeg={-5}
      shoulderRecoilY={-16}
      exhaleStrength={0.85}
    />
  </SilentStudioFrameV4>
);

export const StillV4CapsaicinFirst: React.FC = () => (
  <SilentStudioFrameV4 background={CHILLI_V4_PALETTE.bioBgDeep}>
    <CapsaicinTRPV1SceneV4 progress={0.28} showLabels />
  </SilentStudioFrameV4>
);

export const StillV4TRPV1Open: React.FC = () => (
  <SilentStudioFrameV4 background={CHILLI_V4_PALETTE.bioBgDeep}>
    <CapsaicinTRPV1SceneV4 progress={0.82} showLabels />
  </SilentStudioFrameV4>
);

export const StillV4SameSensorCompare: React.FC = () => (
  <SilentStudioFrameV4 background={CHILLI_V4_PALETTE.bioBgDeep}>
    <SameSensorCompareV4 progress={0.86} showLabels />
  </SilentStudioFrameV4>
);

export const StillV4TrigeminalRelay: React.FC = () => (
  <SilentStudioFrameV4 background={CHILLI_V4_PALETTE.bioBgDeep}>
    <TrigeminalPathwayV4 progress={0.84} showLabels />
  </SilentStudioFrameV4>
);

export const StillV4PayoffAha: React.FC = () => (
  <SilentStudioFrameV4 background={CHILLI_V4_PALETTE.topScrim}>
    <PayoffSceneV4
      lookX={0.18}
      lookY={0.08}
      eyeOpen={1.04}
      browMood={0.78}
      headTiltDeg={3}
      mood="aha"
      fanRaise={0.88}
      fanWave={0.2}
      ahaGlow={0.95}
    />
  </SilentStudioFrameV4>
);

export { vertical };
