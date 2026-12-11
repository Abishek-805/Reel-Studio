import React from "react";
import {
  AbsoluteFill,
  Img,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { easeInOutCubic, easeOutExpo } from "../../animations/primitives";
import { ArticulatedWoodFrog } from "../../components/ArticulatedWoodFrog";
import { AnatomicalCallout } from "../../components/AnatomicalCallout";

export const Scene2WinterFreeze: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  const zoom = interpolate(frame, [0, durationInFrames], [1.06, 1.24], {
    easing: easeInOutCubic,
  });
  const iceSpread = interpolate(frame, [10, 175], [0.45, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOutExpo,
  });

  // Flatline ECG waveform once frozen (~frame 182+, matching "Breathing and blood flow halt completely.")
  const pausedVital = frame >= 182;

  return (
    <AbsoluteFill style={{ backgroundColor: "#03101d", overflow: "hidden" }}>
      <Img
        src={staticFile("wood-frog-freeze-survival/winter_forest_bg.png")}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          opacity: 0.34,
          transform: `scale(${zoom})`,
        }}
      />
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(circle at 50% 55%, rgba(56,189,248,0.18) 0%, rgba(3,12,24,0.92) 78%)",
        }}
      />

      {/* Macro Frozen Frog Anatomy */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          transform: `scale(${zoom})`,
          transformOrigin: "50% 56%",
        }}
      >
        <div style={{ position: "absolute", left: 170, top: 750 }}>
          <ArticulatedWoodFrog
            frame={frame}
            freezeRatio={1}
            heartPulse={0}
            breathPulse={0}
            cutawayOpacity={1}
            iceCoverage={iceSpread}
            scale={1.12}
          />
        </div>
      </div>

      {/* Qualitative Body Water & Vital Pause Display */}
      <div style={{ position: "absolute", top: 215, left: 72, right: 170 }}>
        <div
          style={{
            display: "inline-block",
            padding: "8px 18px",
            borderRadius: 999,
            backgroundColor: pausedVital ? "rgba(56, 189, 248, 0.22)" : "rgba(125, 211, 252, 0.16)",
            border: "1.5px solid #38bdf8",
            color: "#7dd3fc",
            fontSize: 22,
            fontWeight: 800,
            letterSpacing: 1.4,
            fontFamily: "system-ui, sans-serif",
            marginBottom: 14,
          }}
        >
          {pausedVital ? "STEP 1 · VITAL SIGNS HALTED" : "STEP 1 · WINTER ICE SPREADS"}
        </div>

        <h2
          style={{
            margin: 0,
            color: "#ffffff",
            fontSize: 44,
            fontWeight: 900,
            fontFamily: "system-ui, sans-serif",
          }}
        >
          {pausedVital ? "No Pulse. No Breaths." : "Two-Thirds Body Water Frozen"}
        </h2>

        {/* Qualitative 3-segment water freeze bar */}
        <div style={{ marginTop: 18, maxWidth: 500 }}>
          <div style={{ display: "flex", gap: 8 }}>
            {[0, 1, 2].map((seg) => {
              const filled = seg < 2 ? Math.min(1, iceSpread * 1.4 - seg * 0.45) : 0;
              return (
                <div
                  key={seg}
                  style={{
                    flex: 1,
                    height: 16,
                    borderRadius: 999,
                    backgroundColor: "rgba(15, 23, 42, 0.8)",
                    border: "1.5px solid rgba(148, 163, 184, 0.4)",
                    overflow: "hidden",
                  }}
                >
                  <div
                    style={{
                      width: `${Math.max(0, filled) * 100}%`,
                      height: "100%",
                      backgroundColor: seg < 2 ? "#38bdf8" : "#facc15",
                    }}
                  />
                </div>
              );
            })}
          </div>
          <div
            style={{
              marginTop: 8,
              color: "#bae6fd",
              fontSize: 22,
              fontWeight: 700,
              fontFamily: "system-ui, sans-serif",
            }}
          >
            Blue = Extracellular Ice · Cell Interiors Unfrozen
          </div>
        </div>
      </div>

      {/* Organic Callouts */}
      <AnatomicalCallout
        anchorX={540}
        anchorY={995}
        cardX={74}
        cardY={485}
        cardWidth={370}
        title="HEART & FLOW HALTED"
        subtitle="Circulation & breathing pause cleanly"
        startFrame={140}
        endFrame={273}
        accentColor="#38bdf8"
      />
      <AnatomicalCallout
        anchorX={450}
        anchorY={965}
        cardX={495}
        cardY={1210}
        cardWidth={395}
        title="ICE OUTSIDE CELLS"
        subtitle="Body cavities freeze — cells stay liquid"
        startFrame={192}
        endFrame={273}
        accentColor="#7dd3fc"
      />
    </AbsoluteFill>
  );
};
