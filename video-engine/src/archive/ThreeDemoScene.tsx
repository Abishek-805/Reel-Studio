import React from "react";
import { ThreeCanvas } from "@remotion/three";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";

export const ThreeDemoScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();

  const rotY = frame * 0.045;
  const rotX = Math.sin(frame * 0.03) * 0.35;

  return (
    <AbsoluteFill style={{ backgroundColor: "#06101a" }}>
      <ThreeCanvas width={width} height={height}>
        <ambientLight intensity={0.45} />
        <directionalLight position={[4, 6, 5]} intensity={1.1} color="#fef08a" />
        <directionalLight position={[-4, -2, 3]} intensity={0.5} color="#2dd4bf" />
        <mesh rotation={[rotX, rotY, 0]}>
          <icosahedronGeometry args={[1.55, 0]} />
          <meshStandardMaterial
            color="#2dd4bf"
            roughness={0.28}
            metalness={0.18}
            flatShading
          />
        </mesh>
      </ThreeCanvas>
    </AbsoluteFill>
  );
};
