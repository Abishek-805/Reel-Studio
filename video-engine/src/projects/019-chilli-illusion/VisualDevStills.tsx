import React from "react";
import { AbsoluteFill, Img, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { ChilledChilliRig } from "./ChilledChilliRig";
import { ChilliCharacterRig } from "./ChilliCharacterRig";
import { TRPV1Channel3D } from "./TRPV1Channel3D";

/**
 * Visual Dev Frame A — Chilled red chilli lifted off faceted ice on a grounded dark slate countertop.
 */
export const ChilliVisualDevA: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{ backgroundColor: "#142027", overflow: "hidden" }}>
      {/* Soft bokeh kitchen depth background behind the foreground tabletop */}
      <Img
        src={staticFile("chilli-illusion-v1/kitchen_portrait_bg.png")}
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
          transform: "scale(1.08) translateY(-120px)",
          filter: "blur(6px) brightness(0.84) contrast(1.06)",
        }}
      />

      {/* Directional warm amber window/pendant atmosphere */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(circle at 24% 18%, rgba(255, 198, 128, 0.24) 0%, rgba(20, 32, 39, 0.14) 50%, rgba(10, 17, 22, 0.72) 100%)",
        }}
      />

      {/* Grounded dark charcoal slate countertop plane in the lower half */}
      <div
        style={{
          position: "absolute",
          left: -40,
          right: -40,
          top: 1125,
          bottom: -20,
          background:
            "linear-gradient(180deg, #334952 0%, #23343b 6%, #18252b 24%, #101a1f 68%, #091014 100%)",
          boxShadow: "0 -18px 42px rgba(6, 12, 16, 0.65)",
          borderTop: "2px solid rgba(255, 212, 164, 0.26)",
        }}
      />
      {/* Warm specular sheen sweeping across the foreground countertop from upper left */}
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 1125,
          height: 260,
          background:
            "radial-gradient(ellipse 68% 90% at 28% 12%, rgba(255, 206, 152, 0.22) 0%, rgba(58, 114, 122, 0.08) 55%, rgba(10, 16, 20, 0) 100%)",
        }}
      />

      {/* Hero Chilled Chilli, Ice & Ceramic Plate Rig grounded onto the countertop */}
      <div
        style={{
          position: "absolute",
          left: 48,
          top: 520,
        }}
      >
        <ChilledChilliRig
          frame={frame}
          liftProgress={0.55}
          dropletSlide={0.48}
          handVisible={1}
          bitten={false}
          scale={1.03}
        />
      </div>
    </AbsoluteFill>
  );
};

/**
 * Visual Dev Frame B — Dimensional 3/4 adult character anchored cleanly in kitchen environment.
 */
export const ChilliVisualDevB: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <AbsoluteFill style={{ backgroundColor: "#142027", overflow: "hidden" }}>
      <Img
        src={staticFile("chilli-illusion-v1/kitchen_portrait_bg.png")}
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
          transform: "scale(1.06)",
          filter: "blur(4px) brightness(0.84) contrast(1.05)",
        }}
      />
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(circle at 24% 22%, rgba(255, 179, 71, 0.18) 0%, rgba(20, 32, 39, 0.25) 56%, rgba(10, 16, 20, 0.84) 100%)",
        }}
      />
      <div
        style={{
          position: "absolute",
          left: 0,
          top: 255,
        }}
      >
        <ChilliCharacterRig
          frame={frame}
          fps={fps}
          discomfort={0.78}
          eyeWiden={0.72}
          browPinch={0.86}
          jawOpen={0.42}
          shoulderLift={12}
          headTilt={-4.5}
          pepperRaised={0.95}
          transitionProgress={1}
        />
      </div>
      {/* Subtle bottom vignette depth so sweater melts organically into lower kitchen shadow */}
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          bottom: 0,
          height: 360,
          background:
            "linear-gradient(180deg, rgba(10, 18, 22, 0) 0%, rgba(10, 18, 22, 0.62) 100%)",
          pointerEvents: "none",
        }}
      />
    </AbsoluteFill>
  );
};

/**
 * Visual Dev Frame C — Dimensional 3D TRPV1 tetramer channel in cutaway phospholipid bilayer.
 */
export const ChilliVisualDevC: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill style={{ backgroundColor: "#121e25", overflow: "hidden" }}>
      <TRPV1Channel3D
        frame={frame + 18}
        gateOpen={0.88}
        capsaicinDocked={1}
        heatMode={0}
      />

      {/* Clean biological callouts pointing precisely to protein subunit & docked capsaicin molecule */}
      <svg
        width={1080}
        height={1920}
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
      >
        {/* Pointer to upper-right emerald TRPV1 transmembrane subunit */}
        <line
          x1="704"
          y1="726"
          x2="754"
          y2="352"
          stroke="#f8fafc"
          strokeWidth="3.5"
          strokeLinecap="round"
        />
        <circle cx="704" cy="726" r="7.5" fill="#7ce0e8" />
        <text
          x="656"
          y="292"
          fill="#f8fafc"
          fontFamily="'Segoe UI', sans-serif"
          fontSize="44"
          fontWeight="700"
          style={{ paintOrder: "stroke", stroke: "#121e25", strokeWidth: 10 }}
        >
          TRPV1
        </text>
        <text
          x="656"
          y="336"
          fill="#c4e6ea"
          fontFamily="'Segoe UI', sans-serif"
          fontSize="30"
          fontWeight="600"
          style={{ paintOrder: "stroke", stroke: "#121e25", strokeWidth: 8 }}
        >
          heat-sensitive receptor
        </text>

        {/* Pointer to unobstructed docked amber Capsaicin molecule in front-left vanilloid pocket */}
        <line
          x1="226"
          y1="1256"
          x2="232"
          y2="1445"
          stroke="#ffb347"
          strokeWidth="3.5"
          strokeLinecap="round"
        />
        <circle cx="226" cy="1256" r="7.5" fill="#ffb347" />
        <text
          x="140"
          y="1500"
          fill="#ffb347"
          fontFamily="'Segoe UI', sans-serif"
          fontSize="42"
          fontWeight="700"
          style={{ paintOrder: "stroke", stroke: "#121e25", strokeWidth: 10 }}
        >
          Capsaicin
        </text>
      </svg>
    </AbsoluteFill>
  );
};
