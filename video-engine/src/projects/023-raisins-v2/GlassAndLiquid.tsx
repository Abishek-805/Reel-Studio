import React, { useMemo } from 'react';
import * as THREE from 'three';
import {
  createBubbleFresnelMaterial,
  createGlassWallFresnelMaterial,
  createLiquidVolumeShader,
} from './bubbleShader';
import { WORLD } from './cues';
import { FreeBubble, PopBurst, SplashDrop } from './physics';

interface GlassAndLiquidProps {
  t: number;
  splashIntensity: number;
  splashCenter: [number, number];
  freeBubbles: FreeBubble[];
  wallBubbles?: FreeBubble[];
  splashDrops: SplashDrop[];
  popBursts?: PopBurst[];
}

const fizzSphereGeo = new THREE.SphereGeometry(1, 14, 12);

const buildOuterGlassGeometry = (): THREE.LatheGeometry => {
  const wall = WORLD.glassWallThickness;
  const rOutBot = WORLD.glassInnerBottomR + wall;
  const rOutTop = WORLD.glassInnerTopR + wall;
  const pts: THREE.Vector2[] = [
    new THREE.Vector2(rOutBot - 0.14, 0.014),
    new THREE.Vector2(rOutBot - 0.02, 0.065),
    new THREE.Vector2(rOutBot, 0.26),
    new THREE.Vector2(rOutTop - 0.01, WORLD.glassRimY - 0.06),
    new THREE.Vector2(rOutTop + 0.015, WORLD.glassRimY),
    new THREE.Vector2(WORLD.glassInnerTopR + 0.03, WORLD.glassRimY + 0.02),
    new THREE.Vector2(WORLD.glassInnerTopR, WORLD.glassRimY - 0.03),
  ];
  return new THREE.LatheGeometry(pts, 64);
};

const buildGlassBasePlug = (): THREE.LatheGeometry => {
  const pts: THREE.Vector2[] = [
    new THREE.Vector2(0.0, 0.05),
    new THREE.Vector2(WORLD.glassInnerBottomR - 0.04, 0.05),
    new THREE.Vector2(WORLD.glassInnerBottomR + 0.02, 0.14),
    new THREE.Vector2(WORLD.glassInnerBottomR, WORLD.glassFloorY - 0.04),
    new THREE.Vector2(WORLD.glassInnerBottomR - 0.08, WORLD.glassFloorY - 0.025),
    new THREE.Vector2(0.0, WORLD.glassFloorY - 0.025),
  ];
  return new THREE.LatheGeometry(pts, 64);
};

/** Concave upward capillary meniscus rim where liquid wets inner glass wall. */
const buildMeniscusCollar = (liquidTopR: number): THREE.LatheGeometry => {
  const pts: THREE.Vector2[] = [
    new THREE.Vector2(liquidTopR - 0.18, WORLD.liquidTopY - 0.002),
    new THREE.Vector2(liquidTopR - 0.08, WORLD.liquidTopY + 0.004),
    new THREE.Vector2(liquidTopR - 0.02, WORLD.liquidTopY + 0.018),
    new THREE.Vector2(liquidTopR, WORLD.liquidTopY + 0.042),
  ];
  return new THREE.LatheGeometry(pts, 64);
};

export const GlassAndLiquid: React.FC<GlassAndLiquidProps> = ({
  t,
  splashIntensity,
  splashCenter,
  freeBubbles,
  wallBubbles = [],
  splashDrops,
  popBursts = [],
}) => {
  const outerGeo = useMemo(() => buildOuterGlassGeometry(), []);
  const basePlugGeo = useMemo(() => buildGlassBasePlug(), []);

  const liquidH = WORLD.liquidTopY - WORLD.glassFloorY;
  const liquidBotR = WORLD.glassInnerBottomR - 0.01;
  const liquidTopR =
    WORLD.glassInnerBottomR +
    (WORLD.glassInnerTopR - WORLD.glassInnerBottomR) *
      ((WORLD.liquidTopY - WORLD.glassFloorY) / (WORLD.glassRimY - WORLD.glassFloorY)) -
    0.01;

  const meniscusCollarGeo = useMemo(() => buildMeniscusCollar(liquidTopR), [liquidTopR]);
  const outerGlassShader = useMemo(() => createGlassWallFresnelMaterial(), []);
  const liquidShader = useMemo(() => createLiquidVolumeShader(), []);
  const fizzShader = useMemo(() => createBubbleFresnelMaterial(0.88), []);

  const basePlugMat = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: new THREE.Color('#c8eef7'),
        emissive: new THREE.Color('#4f381c'),
        emissiveIntensity: 0.2,
        roughness: 0.05,
        metalness: 0.08,
        clearcoat: 1.0,
        transparent: true,
        opacity: 0.34,
        depthWrite: false,
      }),
    []
  );

  const meniscusGeo = useMemo(() => new THREE.CircleGeometry(liquidTopR - 0.01, 64), [liquidTopR]);
  const meniscusMat = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: new THREE.Color('#f7f0d8'),
        emissive: new THREE.Color('#9e7e46'),
        emissiveIntensity: 0.22,
        roughness: 0.04,
        metalness: 0.08,
        clearcoat: 1.0,
        transparent: true,
        opacity: 0.19,
        side: THREE.DoubleSide,
        depthWrite: false,
      }),
    []
  );

  const collarMat = useMemo(
    () =>
      new THREE.MeshBasicMaterial({
        color: new THREE.Color('#fff5e0'),
        transparent: true,
        opacity: 0.24,
        side: THREE.DoubleSide,
        depthWrite: false,
      }),
    []
  );

  const rippleRingScale = 0.16 + splashIntensity * 0.72 + ((t * 1.1) % 0.15) * 0.18;

  return (
    <group>
      {/* Restrained tinted & backlit carbonated soda volume (never looks empty) */}
      <mesh
        position={[0, WORLD.glassFloorY + liquidH * 0.5, 0]}
        material={liquidShader}
        renderOrder={1}
      >
        <cylinderGeometry args={[liquidTopR, liquidBotR, liquidH, 64, 1, true]} />
      </mesh>

      {/* Curved capillary meniscus band + optical top meniscus disc & highlight ring */}
      <mesh
        geometry={meniscusGeo}
        material={meniscusMat}
        position={[0, WORLD.liquidTopY, 0]}
        rotation={[-Math.PI / 2, 0, 0]}
        renderOrder={3}
      />
      <mesh geometry={meniscusCollarGeo} material={collarMat} renderOrder={4} />
      <mesh position={[0, WORLD.liquidTopY + 0.006, 0]} rotation={[Math.PI / 2, 0, 0]} renderOrder={4}>
        <torusGeometry args={[liquidTopR - 0.004, 0.0085, 12, 64]} />
        <meshBasicMaterial color="#fff4de" transparent opacity={0.44} depthWrite={false} />
      </mesh>

      {/* Drop splash concentric ripples */}
      {splashIntensity > 0.01 && (
        <group position={[splashCenter[0], WORLD.liquidTopY + 0.01, splashCenter[1]]}>
          <mesh
            rotation={[Math.PI / 2, 0, 0]}
            scale={[rippleRingScale, rippleRingScale, 1]}
            renderOrder={5}
          >
            <torusGeometry args={[0.36, 0.007, 10, 48]} />
            <meshBasicMaterial
              color="#ffffff"
              transparent
              opacity={0.8 * splashIntensity}
              depthWrite={false}
            />
          </mesh>
          <mesh
            rotation={[Math.PI / 2, 0, 0]}
            scale={[rippleRingScale * 0.62, rippleRingScale * 0.62, 1]}
            renderOrder={5}
          >
            <torusGeometry args={[0.36, 0.005, 10, 48]} />
            <meshBasicMaterial
              color="#d6f7ff"
              transparent
              opacity={0.64 * splashIntensity}
              depthWrite={false}
            />
          </mesh>
        </group>
      )}

      {/* Individual surface-release bubble pop bursts & mist droplets at meniscus */}
      {popBursts.map((pop, i) => (
        <group key={`pop_${i}`} position={[pop.x, WORLD.liquidTopY + 0.014, pop.z]}>
          <mesh rotation={[Math.PI / 2, 0, 0]} scale={[pop.ringScale, pop.ringScale, 1]} renderOrder={6}>
            <torusGeometry args={[0.14, 0.007, 8, 32]} />
            <meshBasicMaterial
              color="#ffffff"
              transparent
              opacity={pop.alpha * 0.85}
              depthWrite={false}
            />
          </mesh>
          {pop.dropletY > 0.005 && (
            <mesh
              geometry={fizzSphereGeo}
              material={fizzShader}
              position={[pop.dropletDx, pop.dropletY, pop.dropletDz]}
              scale={[pop.dropletR, pop.dropletR * 1.1, pop.dropletR]}
              renderOrder={6}
            />
          )}
        </group>
      ))}

      {/* Splash spray droplets */}
      {splashDrops.map((d, i) => (
        <mesh
          key={`sp_${i}`}
          geometry={fizzSphereGeo}
          material={fizzShader}
          position={d.pos}
          scale={[d.r, d.r * 1.15, d.r]}
          renderOrder={6}
        />
      ))}

      {/* Sparse clinging micro-bubbles along inner glass wall confirming live carbonation */}
      {wallBubbles.map((wb, i) => (
        <mesh
          key={`wb_${i}`}
          geometry={fizzSphereGeo}
          material={fizzShader}
          position={wb.pos}
          scale={[wb.r, wb.r, wb.r]}
          renderOrder={4}
        />
      ))}

      {/* Backlit free rising carbon dioxide micro-bubbles */}
      {freeBubbles.map((fb, i) => {
        const sr = fb.r * 0.72;
        return (
          <mesh
            key={`fb_${i}`}
            geometry={fizzSphereGeo}
            material={fizzShader}
            position={fb.pos}
            scale={[sr, sr * 0.94, sr]}
            renderOrder={4}
          />
        );
      })}

      {/* Optical glass base lens */}
      <mesh geometry={basePlugGeo} material={basePlugMat} renderOrder={7} />

      {/* Outer crystal glass body + rim highlight */}
      <mesh geometry={outerGeo} material={outerGlassShader} renderOrder={8} />
      <mesh position={[0, WORLD.glassRimY + 0.012, 0]} rotation={[Math.PI / 2, 0, 0]} renderOrder={9}>
        <torusGeometry args={[WORLD.glassInnerTopR + 0.048, 0.02, 14, 64]} />
        <meshBasicMaterial color="#fff2dd" transparent opacity={0.48} depthWrite={false} />
      </mesh>
    </group>
  );
};
