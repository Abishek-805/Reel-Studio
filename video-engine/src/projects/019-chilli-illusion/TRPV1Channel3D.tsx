import React from "react";
import { ThreeCanvas } from "@remotion/three";

export interface TRPV1Channel3DProps {
  /** Frame counter driving bilayer gentle drift and ion trajectory */
  frame: number;
  /** 0 = closed pore, 1 = activated open TRPV1 gate */
  gateOpen?: number;
  /** 0 = ligand approaching pocket, 1 = capsaicin docked into vanilloid pocket */
  capsaicinDocked?: number;
  /** 0 = capsaicin trigger mode, 1 = thermal heat shimmer comparison mode */
  heatMode?: number;
}

const SUBUNIT_ANGLES = [
  Math.PI * 0.25,
  Math.PI * 0.75,
  Math.PI * 1.25,
  Math.PI * 1.75,
];

/**
 * Dimensional 3D TRPV1 tetrameric ion channel embedded inside a cutaway phospholipid bilayer.
 * Features an open front cross-section window so the central pore, docked vanilloid-pocket
 * capsaicin molecule, and upward Na+/Ca2+ ion stream remain completely unobstructed.
 */
export const TRPV1Channel3D: React.FC<TRPV1Channel3DProps> = ({
  frame,
  gateOpen = 0.85,
  capsaicinDocked = 1,
  heatMode = 0,
}) => {
  const slowSpin = Math.sin(frame * 0.015) * 0.08;
  const openRadial = 0.26 * gateOpen;
  const poreTilt = 0.24 * gateOpen;

  // Cutaway phospholipid bilayer: leaves a clean front window facing +Z so the channel & pocket are unobstructed
  const membraneRing = React.useMemo(() => {
    const items: Array<{ x: number; z: number; phase: number; scale: number }> = [];
    for (let ring = 0; ring < 3; ring++) {
      const r = 2.05 + ring * 0.78;
      const count = 20 + ring * 8;
      for (let i = 0; i < count; i++) {
        const ang = (i / count) * Math.PI * 2 + ring * 0.18;
        const x = Math.cos(ang) * r;
        const z = Math.sin(ang) * r;
        // Front cutaway opening: omit membrane elements directly blocking camera view of pore & left pocket
        const inFrontCutaway = z > 0.45 && x > -2.3 && x < 2.1;
        if (inFrontCutaway) continue;
        items.push({
          x,
          z,
          phase: i * 0.55 + ring * 1.15,
          scale: ring === 2 ? 0.88 : 1.0,
        });
      }
    }
    return items;
  }, []);

  // Positively charged ions drifting smoothly from intracellular side / extracellular mouth through open pore
  const ions = React.useMemo(() => {
    return Array.from({ length: 11 }, (_, idx) => {
      const progress = (frame * 0.018 + idx * 0.091) % 1;
      const y = 2.5 - progress * 4.8;
      const funnel = Math.abs(y) < 1.15 ? 0.14 : 0.48;
      const ang = idx * 1.85 + progress * 3.0;
      return {
        x: Math.cos(ang) * funnel,
        y,
        z: Math.sin(ang) * funnel,
        scale: 0.13 + 0.035 * Math.sin(progress * Math.PI),
      };
    });
  }, [frame]);

  // Docked Capsaicin ligand nestled cleanly in the front-left cutaway vanilloid pocket (well inside frame)
  const capX = -1.28 + 0.36 * capsaicinDocked;
  const capY = -0.44 + 0.16 * capsaicinDocked;
  const capZ = 1.48 - 0.32 * capsaicinDocked;

  return (
    <ThreeCanvas
      width={1080}
      height={1920}
      camera={{ position: [0.15, 2.05, 8.6], fov: 35 }}
      style={{ position: "absolute", inset: 0 }}
    >
      <color attach="background" args={[heatMode > 0.5 ? "#26151c" : "#121e25"]} />
      <fog attach="fog" args={[heatMode > 0.5 ? "#26151c" : "#121e25", 7.8, 16.5]} />

      {/* Warm upper-left key light + cool teal fill + subtle pore glow */}
      <ambientLight intensity={0.48} color="#8ab9c2" />
      <directionalLight position={[-4.5, 6.2, 5.2]} intensity={2.3} color="#ffe0bc" />
      <pointLight position={[4.2, -2.8, 3.8]} intensity={1.35} color="#34848d" />
      <pointLight
        position={[0, 0.3, 0.5]}
        intensity={0.55 + gateOpen * 1.4}
        color={heatMode > 0.5 ? "#f35b42" : "#ffb347"}
      />
      <pointLight position={[-1.5, -0.3, 2.2]} intensity={0.9 * capsaicinDocked} color="#ffb347" />

      <group rotation={[0.12, slowSpin, 0]} position={[0, -0.08, 0]}>
        {/* Embedded 4-Subunit TRPV1 Tetramer Architecture */}
        {SUBUNIT_ANGLES.map((angle, idx) => {
          const baseRadius = 0.68 + openRadial;
          const sx = Math.cos(angle) * baseRadius;
          const sz = Math.sin(angle) * baseRadius;
          // Slightly dial back opacity on front-right subunit so center ion pore glows clearly
          const isFront = sz > 0;
          const heatTint = heatMode > 0.5 ? "#e06c53" : "#25646a";
          return (
            <group
              key={idx}
              position={[sx, 0, sz]}
              rotation={[0, -angle, -poreTilt]}
            >
              {/* Outer S1-S4 helical bundle lobe */}
              <mesh position={[0.2, 0.05, 0]}>
                <capsuleGeometry args={[0.36, 1.5, 14, 24]} />
                <meshPhysicalMaterial
                  color={heatTint}
                  roughness={0.28}
                  metalness={0.08}
                  clearcoat={0.55}
                  transparent
                  opacity={isFront ? 0.88 : 0.96}
                />
              </mesh>
              {/* Inner S5-S6 pore-lining turret & iris gate lobe */}
              <mesh position={[-0.14, 0.2, 0]} rotation={[0, 0, poreTilt * 0.7]}>
                <capsuleGeometry args={[0.26, 1.28, 12, 20]} />
                <meshPhysicalMaterial
                  color={gateOpen > 0.5 ? "#57b2ba" : "#27575b"}
                  roughness={0.22}
                  metalness={0.1}
                  clearcoat={0.68}
                />
              </mesh>
              {/* Intracellular ankyrin skirt base */}
              <mesh position={[0.16, -1.0, 0.04]} scale={[1.12, 0.86, 0.92]}>
                <sphereGeometry args={[0.34, 20, 20]} />
                <meshStandardMaterial color="#183b41" roughness={0.44} />
              </mesh>
            </group>
          );
        })}

        {/* Central Gate Ring Highlight around dilated pore */}
        <mesh position={[0, 0.42, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.32 + openRadial * 0.65, 0.04, 16, 42]} />
          <meshStandardMaterial
            color="#ffd17a"
            emissive="#f35b42"
            emissiveIntensity={0.35 + gateOpen * 0.6}
            roughness={0.25}
          />
        </mesh>

        {/* Distinct Glowing Capsaicin Molecule (vanilloid head ring + amide + hydrophobic acyl tail) */}
        {heatMode < 0.65 ? (
          <group position={[capX, capY, capZ]} scale={0.78} rotation={[0.22, -0.32 + slowSpin * 0.5, -0.25]}>
            {/* Vanilloid aromatic head ring */}
            <mesh position={[0.18, 0.08, 0.05]}>
              <torusGeometry args={[0.19, 0.085, 16, 28]} />
              <meshPhysicalMaterial
                color="#ffbe55"
                emissive="#f35b42"
                emissiveIntensity={0.45 + capsaicinDocked * 0.45}
                roughness={0.18}
                clearcoat={0.7}
              />
            </mesh>
            {/* Central polar amide oxygen/nitrogen node */}
            <mesh position={[-0.08, -0.02, 0.08]}>
              <sphereGeometry args={[0.15, 20, 20]} />
              <meshStandardMaterial
                color="#f35b42"
                emissive="#d9462f"
                emissiveIntensity={0.5}
                roughness={0.22}
              />
            </mesh>
            {/* Carbonyl/amide chain atoms tapering outward */}
            <mesh position={[-0.3, -0.14, 0.14]} rotation={[0, 0, 0.65]}>
              <capsuleGeometry args={[0.095, 0.34, 10, 16]} />
              <meshStandardMaterial
                color="#ffb347"
                emissive="#f59e0b"
                emissiveIntensity={0.3}
                roughness={0.24}
              />
            </mesh>
            <mesh position={[-0.54, -0.24, 0.22]}>
              <sphereGeometry args={[0.11, 16, 16]} />
              <meshStandardMaterial color="#ffd788" roughness={0.25} />
            </mesh>
          </group>
        ) : null}

        {/* Restrained Positive Ions (Na+ / Ca2+) Streaming Through Open Pore */}
        {gateOpen > 0.25
          ? ions.map((ion, idx) => (
              <mesh key={`ion-${idx}`} position={[ion.x, ion.y, ion.z]} scale={ion.scale}>
                <sphereGeometry args={[1, 16, 16]} />
                <meshStandardMaterial
                  color="#fff3d1"
                  emissive="#ffb347"
                  emissiveIntensity={0.75}
                  roughness={0.16}
                />
              </mesh>
            ))
          : null}

        {/* Cutaway Phospholipid Bilayer Membrane (outer hydrophilic heads & paired hydrophobic tails) */}
        {membraneRing.map((cell, idx) => {
          const waveY = Math.sin(frame * 0.04 + cell.phase) * 0.04;
          return (
            <group key={`lip-${idx}`} position={[cell.x, waveY, cell.z]} scale={cell.scale}>
              <mesh position={[0, 0.72, 0]}>
                <sphereGeometry args={[0.155, 14, 14]} />
                <meshStandardMaterial color="#dfb08a" roughness={0.36} />
              </mesh>
              <mesh position={[0, -0.72, 0]}>
                <sphereGeometry args={[0.155, 14, 14]} />
                <meshStandardMaterial color="#be8160" roughness={0.42} />
              </mesh>
              <mesh position={[-0.036, 0, 0]}>
                <cylinderGeometry args={[0.024, 0.024, 1.24, 6]} />
                <meshStandardMaterial color="#5d4847" roughness={0.7} transparent opacity={0.48} />
              </mesh>
              <mesh position={[0.036, 0, 0]}>
                <cylinderGeometry args={[0.024, 0.024, 1.24, 6]} />
                <meshStandardMaterial color="#5d4847" roughness={0.7} transparent opacity={0.48} />
              </mesh>
            </group>
          );
        })}
      </group>
    </ThreeCanvas>
  );
};
