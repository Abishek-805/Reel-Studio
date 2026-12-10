import React from "react";
import {
  AbsoluteFill,
  Img,
  interpolate,
  staticFile,
  useCurrentFrame,
} from "remotion";
import { easeInOutCubic, easeOutExpo } from "../../animations/primitives";

export const Scene4CollapseFlash: React.FC = () => {
  const frame = useCurrentFrame();

  // Beat 1 (0..74f): Ocean pressure crushes bubble flat (r 136 -> 10)
  // Beat 2 (74..135f): Violent implosion flash ("SHRIMPOLUMINESCENCE") + concentric pressure shockwaves!
  // Beat 3 (135..204f): Expanding acoustic blast wave + high-temp core resonance
  const collapsed = frame >= 74;

  const implosionRadius = collapsed
    ? 8
    : interpolate(frame, [0, 56, 74], [136, 52, 8], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: easeInOutCubic,
      });

  const compressionOpacity = frame < 74 ? interpolate(frame, [0, 14, 70, 74], [0, 1, 1, 0]) : 0;

  // Intense pinpoint core flash + screen glow peak right at f74..92
  const flashGlowRadius = collapsed
    ? interpolate(frame, [74, 82, 130, 204], [24, 175, 65, 38], {
        extrapolateRight: "clamp",
        easing: easeOutExpo,
      })
    : 0;
  const flashAlpha = collapsed
    ? interpolate(frame, [74, 78, 118, 204], [1, 0.96, 0.55, 0.28], {
        extrapolateRight: "clamp",
      })
    : 0;

  // Expanding shockwave rings
  const ring1 = collapsed
    ? interpolate(frame, [74, 165], [14, 720], { extrapolateRight: "clamp", easing: easeOutExpo })
    : 0;
  const ring2 = collapsed && frame >= 82
    ? interpolate(frame, [82, 185], [14, 620], { extrapolateRight: "clamp", easing: easeOutExpo })
    : 0;
  const ring3 = collapsed && frame >= 92
    ? interpolate(frame, [92, 204], [14, 540], { extrapolateRight: "clamp", easing: easeOutExpo })
    : 0;

  const ringAlpha = collapsed ? interpolate(frame, [74, 84, 185, 204], [0.95, 0.9, 0.25, 0.08]) : 0;
  const cameraShake =
    frame >= 74 && frame <= 98
      ? 14 * Math.sin((frame - 74) * 1.1) * Math.exp(-(frame - 74) * 0.16)
      : 0;

  return (
    <AbsoluteFill style={{ backgroundColor: "#020b16", overflow: "hidden" }}>
      <Img
        src={staticFile("pistol-shrimp-plasma-bubble/hydro_abyss_bg.png")}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          opacity: 0.72,
          transform: `translate(${cameraShake}px, ${-cameraShake * 0.5}px) scale(1.12)`,
        }}
      />
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(circle at 50% 53%, rgba(251,146,60,0.16) 0%, rgba(2,10,20,0.9) 76%)",
        }}
      />

      <svg
        width={1080}
        height={1920}
        style={{
          position: "absolute",
          inset: 0,
          transform: `translate(${cameraShake}px, ${-cameraShake * 0.4}px)`,
        }}
      >
        <defs>
          <radialGradient id="plasmaFlash" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="1" />
            <stop offset="28%" stopColor="#fef08a" stopOpacity="0.95" />
            <stop offset="65%" stopColor="#fb923c" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#ea580c" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Ambient ocean pressure arrows crushing inward */}
        {compressionOpacity > 0 && (
          <g opacity={compressionOpacity} stroke="#38bdf8" strokeWidth={5} strokeLinecap="round" fill="none">
            {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => {
              const rad = (deg * Math.PI) / 180;
              const outerR = implosionRadius + 135;
              const innerR = implosionRadius + 24;
              const x1 = 540 + Math.cos(rad) * outerR;
              const y1 = 1015 + Math.sin(rad) * outerR;
              const x2 = 540 + Math.cos(rad) * innerR;
              const y2 = 1015 + Math.sin(rad) * innerR;
              return (
                <g key={deg}>
                  <line x1={x1} y1={y1} x2={x2} y2={y2} />
                  <circle cx={x2} cy={y2} r={5} fill="#e0f2fe" stroke="none" />
                </g>
              );
            })}
          </g>
        )}

        {/* Crushing vapor cavity pre-implosion */}
        {!collapsed && (
          <circle
            cx={540}
            cy={1015}
            r={implosionRadius}
            fill="rgba(125, 211, 252, 0.25)"
            stroke="#e0f2fe"
            strokeWidth={5}
          />
        )}

        {/* Expanding shockwave rings post-implosion */}
        {collapsed && (
          <g opacity={ringAlpha}>
            <circle cx={540} cy={1015} r={ring1} fill="none" stroke="#ffffff" strokeWidth={8} />
            {ring2 > 0 && (
              <circle cx={540} cy={1015} r={ring2} fill="none" stroke="#38bdf8" strokeWidth={5} />
            )}
            {ring3 > 0 && (
              <circle cx={540} cy={1015} r={ring3} fill="none" stroke="#fbbf24" strokeWidth={4} />
            )}
          </g>
        )}

        {/* Microscopic pinpoint light flash ("shrimpoluminescence") */}
        {collapsed && (
          <g opacity={flashAlpha}>
            <circle cx={540} cy={1015} r={flashGlowRadius} fill="url(#plasmaFlash)" />
            <circle cx={540} cy={1015} r={16} fill="#ffffff" />
            <line x1={470} y1={1015} x2={610} y2={1015} stroke="#ffffff" strokeWidth={4} strokeOpacity={0.85} />
            <line x1={540} y1={945} x2={540} y2={1085} stroke="#ffffff" strokeWidth={4} strokeOpacity={0.85} />
          </g>
        )}
      </svg>

      {/* Stage typography */}
      <div style={{ position: "absolute", top: 215, left: 72, right: 170 }}>
        <div
          style={{
            display: "inline-block",
            padding: "8px 18px",
            borderRadius: 999,
            backgroundColor: collapsed ? "rgba(250, 204, 21, 0.2)" : "rgba(56, 189, 248, 0.16)",
            border: collapsed ? "1.5px solid #facc15" : "1.5px solid #38bdf8",
            color: collapsed ? "#fde047" : "#7dd3fc",
            fontSize: 22,
            fontWeight: 800,
            letterSpacing: 1.4,
            fontFamily: "system-ui, sans-serif",
            marginBottom: 14,
          }}
        >
          {collapsed ? "STEP 3 · SHRIMPOLUMINESCENCE" : "STEP 3 · OCEAN PRESSURE"}
        </div>
        <h2
          style={{
            margin: 0,
            color: "#ffffff",
            fontSize: 48,
            fontWeight: 900,
            lineHeight: 1.1,
            fontFamily: "system-ui, sans-serif",
            textShadow: "0 4px 18px rgba(0,0,0,0.75)",
          }}
        >
          {collapsed ? "Shockwave & Light Flash!" : "Crushed Flat in Milliseconds"}
        </h2>
      </div>
    </AbsoluteFill>
  );
};
