import React from "react";
import {
  AbsoluteFill,
  Img,
  interpolate,
  staticFile,
  useCurrentFrame,
} from "remotion";
import { easeInOutCubic, easeOutExpo } from "../../animations/primitives";
import { ArticulatedWoodFrog } from "../../components/ArticulatedWoodFrog";

export const Scene5SpringThaw: React.FC = () => {
  const frame = useCurrentFrame();

  // 0..95f: Winter snow melts into warm spring forest; 108..198f: heart restarts right on "heart kicks right back on"
  const springBlend = interpolate(frame, [8, 95], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeInOutCubic,
  });
  const freezeRatio = interpolate(frame, [8, 108], [0.95, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOutExpo,
  });
  const heartRestarted = frame >= 108;
  const heartPulse = heartRestarted ? interpolate(frame, [108, 142], [0.4, 1], { extrapolateRight: "clamp" }) : 0;
  const breathPulse = heartRestarted ? interpolate(frame, [115, 150], [0.3, 1], { extrapolateRight: "clamp" }) : 0;
  const cameraScale = interpolate(frame, [0, 198], [1.08, 1.0], {
    easing: easeInOutCubic,
  });

  // Continuous pulsing ECG wave amplitude once heart restarts
  const ecgBeat = heartRestarted ? 0.35 + 0.65 * Math.abs(Math.sin((frame - 108) * 0.24)) : 0;

  return (
    <AbsoluteFill style={{ backgroundColor: "#0a1f16", overflow: "hidden" }}>
      {/* Crossfade winter forest -> warm sunlit spring forest */}
      <Img
        src={staticFile("wood-frog-freeze-survival/winter_forest_bg.png")}
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
          opacity: 1 - springBlend,
          transform: `scale(${cameraScale})`,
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
          transform: `scale(${cameraScale})`,
        }}
      />
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(180deg, rgba(6,22,16,0.52) 0%, rgba(12,34,24,0.14) 48%, rgba(4,16,12,0.82) 100%)",
        }}
      />

      {/* Spring ground + melting frost droplets */}
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        <path
          d="M -20 1210 Q 280 1168 560 1200 T 1120 1188 L 1120 1940 L -20 1940 Z"
          fill="#0c2419"
          opacity={0.92}
        />

        {/* Subtle live ECG pulse indicator once heart restarts */}
        {heartRestarted && (
          <g transform="translate(390, 610)">
            <rect
              x={0}
              y={0}
              width={300}
              height={84}
              rx={16}
              fill="rgba(6, 20, 16, 0.84)"
              stroke="#fb7185"
              strokeWidth={2}
            />
            <polyline
              points={`22,58 95,58 118,${58 - 22 * ecgBeat} 138,${58 + 14 * ecgBeat} 156,58 278,58`}
              fill="none"
              stroke="#fb7185"
              strokeWidth={4}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <text
              x={150}
              y={28}
              textAnchor="middle"
              fill="#fecdd3"
              fontSize={22}
              fontWeight={800}
              fontFamily="system-ui, sans-serif"
            >
              HEARTBEAT ACTIVE
            </text>
          </g>
        )}
      </svg>

      <div style={{ position: "absolute", left: 190, top: 750 }}>
        <ArticulatedWoodFrog
          frame={frame}
          freezeRatio={freezeRatio}
          heartPulse={heartPulse}
          breathPulse={breathPulse}
          cutawayOpacity={interpolate(frame, [0, 120, 185], [0.95, 0.9, 0.45], { extrapolateRight: "clamp" })}
          iceCoverage={freezeRatio}
          scale={1.04}
        />
      </div>

      {/* Closing UnknownEnergy header */}
      <div style={{ position: "absolute", top: 215, left: 72, right: 170 }}>
        <div
          style={{
            display: "inline-block",
            padding: "8px 18px",
            borderRadius: 999,
            backgroundColor: heartRestarted ? "rgba(163, 230, 53, 0.2)" : "rgba(250, 204, 21, 0.2)",
            border: heartRestarted ? "1.5px solid #a3e635" : "1.5px solid #facc15",
            color: heartRestarted ? "#bef264" : "#fde047",
            fontSize: 22,
            fontWeight: 800,
            letterSpacing: 1.4,
            fontFamily: "system-ui, sans-serif",
            marginBottom: 14,
          }}
        >
          {heartRestarted ? "SPRING RECOVERY COMPLETE" : "SPRING THAW BEGINS"}
        </div>
        <h2
          style={{
            margin: 0,
            color: "#ffffff",
            fontSize: 50,
            fontWeight: 900,
            lineHeight: 1.08,
            fontFamily: "system-ui, sans-serif",
            textShadow: "0 4px 20px rgba(0,0,0,0.8)",
          }}
        >
          {heartRestarted ? "Frozen Pause. Spring Revival." : "Warmth Melts the Ice..."}
        </h2>
      </div>
    </AbsoluteFill>
  );
};
