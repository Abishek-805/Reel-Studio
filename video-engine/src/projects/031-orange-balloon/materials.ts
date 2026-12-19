import * as THREE from 'three';
import { IMPACT_LOCAL } from './cues';
import { ct } from './external-vendor/tex2';
import { tm } from './external-vendor/tex3';

/** Rich seasoned oak/walnut planks inherited cleanly from 023-raisins v2 benchmark. */
export const oakTableTex = (): THREE.Texture =>
  ct('citrus_oak_table_v2', 512, 512, (g, r) => {
    g.fillStyle = '#4a2e1d';
    g.fillRect(0, 0, 512, 512);
    for (let y = 0; y < 512; y += 128) {
      g.fillStyle = `rgba(${68 + Math.floor(r() * 22)},${42 + Math.floor(r() * 14)},${26 + Math.floor(r() * 10)},0.65)`;
      g.fillRect(0, y, 512, 125);
      g.fillStyle = '#24150c';
      g.fillRect(0, y + 125, 512, 3);
    }
    for (let i = 0; i < 460; i++) {
      const y0 = r() * 512;
      const alpha = 0.08 + r() * 0.16;
      g.strokeStyle = r() > 0.35 ? `rgba(34,19,10,${alpha})` : `rgba(140,89,52,${alpha * 0.72})`;
      g.lineWidth = 0.9 + r() * 2.4;
      g.beginPath();
      g.moveTo(0, y0);
      const amp = 2 + r() * 5.5;
      const phase = r() * Math.PI * 2;
      for (let x = 32; x <= 512; x += 32) {
        g.lineTo(x, y0 + Math.sin(x * 0.014 + phase) * amp);
      }
      g.stroke();
    }
    for (let i = 0; i < 700; i++) {
      g.fillStyle = `rgba(18,9,4,${0.06 + r() * 0.12})`;
      g.fillRect(r() * 512, r() * 512, 5 + r() * 14, 1.2);
    }
  });

export const tealWallTex = (): THREE.Texture =>
  ct('citrus_teal_wall_v2', 512, 512, (g, r) => {
    const grd = g.createLinearGradient(0, 0, 512, 512);
    grd.addColorStop(0, '#1e5366');
    grd.addColorStop(0.5, '#113441');
    grd.addColorStop(1, '#081b23');
    g.fillStyle = grd;
    g.fillRect(0, 0, 512, 512);
    for (let i = 0; i < 550; i++) {
      g.fillStyle = r() > 0.5 ? `rgba(68,148,172,${r() * 0.05})` : `rgba(6,22,30,${r() * 0.08})`;
      g.beginPath();
      g.arc(r() * 512, r() * 512, 12 + r() * 36, 0, Math.PI * 2);
      g.fill();
    }
  });

export const windowLightTex = (): THREE.Texture =>
  ct('citrus_window_daylight_v2', 256, 256, (g) => {
    const grd = g.createRadialGradient(120, 96, 18, 128, 128, 175);
    grd.addColorStop(0, '#fff7e0');
    grd.addColorStop(0.45, '#ffd78d');
    grd.addColorStop(0.85, '#df9c4a');
    grd.addColorStop(1, '#a96726');
    g.fillStyle = grd;
    g.fillRect(0, 0, 256, 256);
  });

export const contactShadowTex = (): THREE.Texture =>
  ct('citrus_contact_shadow_v2', 256, 256, (g) => {
    const grd = g.createRadialGradient(128, 128, 16, 128, 128, 124);
    grd.addColorStop(0, 'rgba(6, 5, 4, 0.88)');
    grd.addColorStop(0.5, 'rgba(12, 10, 8, 0.48)');
    grd.addColorStop(0.82, 'rgba(18, 12, 8, 0.14)');
    grd.addColorStop(1, 'rgba(0, 0, 0, 0.0)');
    g.fillStyle = grd;
    g.fillRect(0, 0, 256, 256);
  });

/**
 * 1024x1024 crisp navel orange flavedo albedo for Shot 02 extreme macro inspection:
 * dense oil-gland pore pits ringed by sunlit golden halos.
 */
export const orangeSkinTex = (): THREE.Texture =>
  ct('citrus_peel_skin_1024_v2', 1024, 1024, (g, r) => {
    const bg = g.createLinearGradient(0, 0, 1024, 1024);
    bg.addColorStop(0, '#ff921f');
    bg.addColorStop(0.5, '#ef6f0b');
    bg.addColorStop(1, '#d35204');
    g.fillStyle = bg;
    g.fillRect(0, 0, 1024, 1024);

    for (let i = 0; i < 420; i++) {
      g.fillStyle = r() > 0.5 ? `rgba(255, 198, 92, ${0.05 + r() * 0.08})` : `rgba(170, 50, 0, ${0.05 + r() * 0.08})`;
      g.beginPath();
      g.arc(r() * 1024, r() * 1024, 24 + r() * 60, 0, Math.PI * 2);
      g.fill();
    }

    for (let i = 0; i < 5800; i++) {
      const px = r() * 1024;
      const py = r() * 1024;
      const rad = 2.6 + r() * 4.2;
      g.fillStyle = 'rgba(255, 206, 98, 0.30)';
      g.beginPath();
      g.arc(px - 1.0, py - 1.0, rad * 1.4, 0, Math.PI * 2);
      g.fill();
      g.fillStyle = `rgba(142, 42, 0, ${0.36 + r() * 0.28})`;
      g.beginPath();
      g.arc(px, py, rad * 0.85, 0, Math.PI * 2);
      g.fill();
    }
  });

/** Crisp 1024x1024 crater-pore normal/bump relief map synced visually with orangeSkinTex pores. */
export const orangePoreBumpTex = (): THREE.Texture =>
  ct('citrus_peel_bump_1024_v2', 1024, 1024, (g, r) => {
    g.fillStyle = '#c8c8c8';
    g.fillRect(0, 0, 1024, 1024);
    for (let i = 0; i < 5800; i++) {
      const px = r() * 1024;
      const py = r() * 1024;
      const rad = 3.0 + r() * 4.2;
      const grd = g.createRadialGradient(px, py, 0.4, px, py, rad * 1.35);
      grd.addColorStop(0, '#222222');
      grd.addColorStop(0.62, '#868686');
      grd.addColorStop(1, '#dedede');
      g.fillStyle = grd;
      g.beginPath();
      g.arc(px, py, rad * 1.35, 0, Math.PI * 2);
      g.fill();
    }
  });

/** Pale spongy white-cream inner citrus pith (albedo layer) with delicate cottony wisps. */
export const citrusPithTex = (): THREE.Texture =>
  ct('citrus_white_pith_v3', 256, 256, (g, r) => {
    g.fillStyle = '#f8eed5';
    g.fillRect(0, 0, 256, 256);
    for (let i = 0; i < 720; i++) {
      g.fillStyle = r() > 0.4 ? `rgba(220, 194, 148, ${0.14 + r() * 0.24})` : `rgba(255, 252, 244, 0.42)`;
      g.beginPath();
      g.ellipse(r() * 256, r() * 256, 1.5 + r() * 5.2, 0.9 + r() * 2.2, r() * Math.PI, 0, Math.PI * 2);
      g.fill();
    }
  });

/** Procedural halved navel orange cut cross-section showing creamy pith border + 10 juicy pulp wedges. */
export const halvedOrangeFaceTex = (): THREE.Texture =>
  ct('citrus_half_face_v1', 512, 512, (g, r) => {
    g.fillStyle = '#f5ead0';
    g.fillRect(0, 0, 512, 512);
    // Outer rind edge ring
    g.strokeStyle = '#ea6c0a';
    g.lineWidth = 28;
    g.beginPath();
    g.arc(256, 256, 236, 0, Math.PI * 2);
    g.stroke();

    // Soft pale pith ring + central column
    g.fillStyle = '#faefd8';
    g.beginPath();
    g.arc(256, 256, 220, 0, Math.PI * 2);
    g.fill();

    // 10 radial translucent tangerine/orange pulp segments
    for (let s = 0; s < 10; s++) {
      const a0 = (s / 10) * Math.PI * 2 + 0.045;
      const a1 = ((s + 1) / 10) * Math.PI * 2 - 0.045;
      g.fillStyle = s % 2 === 0 ? '#ff8e16' : '#f77d0b';
      g.beginPath();
      g.moveTo(256 + Math.cos((a0 + a1) * 0.5) * 24, 256 + Math.sin((a0 + a1) * 0.5) * 24);
      g.arc(256, 256, 204, a0, a1);
      g.closePath();
      g.fill();
    }

    // Juicy pulp vesicles inside wedges
    for (let i = 0; i < 650; i++) {
      const rad = 36 + r() * 160;
      const ang = r() * Math.PI * 2;
      g.fillStyle = r() > 0.45 ? 'rgba(255, 214, 118, 0.34)' : 'rgba(218, 92, 0, 0.25)';
      g.beginPath();
      g.ellipse(
        256 + Math.cos(ang) * rad,
        256 + Math.sin(ang) * rad,
        3 + r() * 7,
        1.8 + r() * 3.5,
        ang + 0.2,
        0,
        Math.PI * 2
      );
      g.fill();
    }
    // Creamy central pith spoke axis
    g.fillStyle = '#fff5dc';
    g.beginPath();
    g.arc(256, 256, 22, 0, Math.PI * 2);
    g.fill();
  });

export const buildTableMaterial = (): THREE.MeshStandardMaterial => {
  const m = tm('tableFloor', oakTableTex(), {
    rough: 0.38,
    metal: 0.04,
    bump: 0.012,
    rep: [3.2, 3.2],
  });
  m.name = 'tableFloor';
  return m;
};

export const buildWallMaterial = (): THREE.MeshStandardMaterial =>
  new THREE.MeshStandardMaterial({
    map: tealWallTex(),
    roughness: 0.92,
    metalness: 0.0,
  });

export const buildOrangeSkinMaterial = (): THREE.MeshPhysicalMaterial =>
  new THREE.MeshPhysicalMaterial({
    map: orangeSkinTex(),
    bumpMap: orangePoreBumpTex(),
    bumpScale: 0.06,
    roughness: 0.40,
    metalness: 0.0,
    clearcoat: 0.38,
    clearcoatRoughness: 0.26,
    emissive: new THREE.Color('#2b0f01'),
    emissiveIntensity: 0.05,
  });

export const buildOrangePithMaterial = (): THREE.MeshStandardMaterial =>
  new THREE.MeshStandardMaterial({
    map: citrusPithTex(),
    roughness: 0.88,
    metalness: 0.0,
    vertexColors: true,
    emissive: new THREE.Color('#241a0d'),
    emissiveIntensity: 0.05,
    side: THREE.DoubleSide,
  });

export const buildHalvedOrangeFaceMaterial = (): THREE.MeshPhysicalMaterial =>
  new THREE.MeshPhysicalMaterial({
    map: halvedOrangeFaceTex(),
    roughness: 0.30,
    metalness: 0.0,
    clearcoat: 0.56,
    clearcoatRoughness: 0.16,
    emissive: new THREE.Color('#2c1202'),
    emissiveIntensity: 0.04,
  });

/**
 * Stretched cobalt/turquoise vulcanized rubber latex shader (`transparent: false` -> ZERO alpha seam artifacts):
 * - Thin-wall backlit morning window transmission brightest across taut equator, deeper toward neck stem
 * - Rectangular morning window area specular reflection reading immediately as taut latex
 * - Surface elastic tension striations that yield around the localized pale limonene solvent softening halo
 * - Controlled matte deflated shift via `uDeflated` after burst
 */
export const createLatexRubberShader = (): THREE.ShaderMaterial =>
  new THREE.ShaderMaterial({
    uniforms: {
      uKeyDir: { value: new THREE.Vector3(-0.62, 0.58, -0.52).normalize() },
      uFrontDir: { value: new THREE.Vector3(-0.28, 0.58, 0.76).normalize() },
      uWindowDir: { value: new THREE.Vector3(-0.56, 0.52, -0.64).normalize() },
      uDeepCol: { value: new THREE.Color('#09408e') },
      uMidCol: { value: new THREE.Color('#1377d5') },
      uStretchCol: { value: new THREE.Color('#20c4e8') },
      uImpactPos: { value: new THREE.Vector3(IMPACT_LOCAL[0], IMPACT_LOCAL[1], IMPACT_LOCAL[2]) },
      uWeaken: { value: 0 },
      uWetRadius: { value: 0.03 },
      uTensionPulse: { value: 0 },
      uDeflated: { value: 0 },
    },
    vertexShader: /* glsl */ `
      varying vec3 vNormalW;
      varying vec3 vViewDirW;
      varying vec3 vLocalPos;
      void main() {
        vLocalPos = position;
        vec4 worldPos = modelMatrix * vec4(position, 1.0);
        vNormalW = normalize(mat3(modelMatrix) * normal);
        vViewDirW = normalize(cameraPosition - worldPos.xyz);
        gl_Position = projectionMatrix * viewMatrix * worldPos;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform vec3 uKeyDir;
      uniform vec3 uFrontDir;
      uniform vec3 uWindowDir;
      uniform vec3 uDeepCol;
      uniform vec3 uMidCol;
      uniform vec3 uStretchCol;
      uniform vec3 uImpactPos;
      uniform float uWeaken;
      uniform float uWetRadius;
      uniform float uTensionPulse;
      uniform float uDeflated;
      varying vec3 vNormalW;
      varying vec3 vViewDirW;
      varying vec3 vLocalPos;
      void main() {
        vec3 N = normalize(vNormalW);
        if (!gl_FrontFacing) N = -N;
        vec3 V = normalize(vViewDirW);

        float ndotv = clamp(dot(N, V), 0.0, 1.0);
        float rim = pow(1.0 - ndotv, 2.2);
        float back = clamp(dot(-V, uKeyDir) * 0.5 + 0.5, 0.0, 1.0);
        float keyWrap = clamp(dot(N, uKeyDir) * 0.45 + 0.55, 0.0, 1.0);

        // Thin-wall backlit transmission strongest around stretched equatorial belly (y ~ 0.35..1.15)
        float thinWallMask = smoothstep(0.14, 0.58, vLocalPos.y) * (1.0 - 0.35 * uDeflated);
        float backlitGlow = pow(clamp(dot(-V, uKeyDir), 0.0, 1.0), 1.5) * thinWallMask;

        vec3 base = mix(uDeepCol, uMidCol, keyWrap * 0.68 + 0.30);
        vec3 stretched = mix(base, uStretchCol, (rim * 0.50 + back * 0.20 + backlitGlow * 0.38) * (1.0 - 0.55 * uDeflated));

        // Crisp stretched vulcanized latex micro-grain & radial tension ripples (never flat CG plastic)
        float distImpact = length(vLocalPos - uImpactPos);
        float wetR = max(0.024, uWetRadius);
        float wetSpot = pow(exp(-pow(distImpact / wetR, 2.0)), 1.35) * uWeaken;
        float latexGrain = (sin(vLocalPos.x * 165.0 + vLocalPos.z * 140.0) * sin(vLocalPos.y * 170.0)) * 0.018;
        float stressWave = (sin(distImpact * 145.0 - uTensionPulse * 5.0) * 0.5 + 0.5) * (0.022 + 0.042 * uTensionPulse) * exp(-distImpact * 5.5) * (1.0 - wetSpot);
        float striation = (sin(vLocalPos.y * 74.0) * 0.5 + 0.5) * (0.025 + 0.032 * uTensionPulse) * (1.0 - wetSpot);
        stretched += vec3(0.07, 0.19, 0.31) * (striation + stressWave) * (1.0 - uDeflated) + vec3(0.03, 0.06, 0.10) * latexGrain;

        // Powdered pale talcum-dusted inside wall on popped petals/ribbons
        if (!gl_FrontFacing) {
          stretched = mix(stretched, vec3(0.38, 0.62, 0.80), 0.30);
        }

        // Tighter translucent solvent-wetted core & crisp amber meniscus edge without blurred oversized bullseye
        float meniscus = exp(-pow((distImpact - wetR * 0.90) / max(0.008, wetR * 0.16), 2.0)) * uWeaken;
        float edgeShade = exp(-pow((distImpact - wetR * 1.06) / max(0.008, wetR * 0.15), 2.0)) * uWeaken;
        vec3 blisterCol = mix(vec3(0.28, 0.72, 0.88), vec3(0.56, 0.88, 0.96), smoothstep(0.035, 0.095, wetR) * wetSpot);
        vec3 col = mix(stretched, blisterCol, wetSpot * 0.64);
        col = mix(col, vec3(0.07, 0.28, 0.52), edgeShade * 0.36);
        col = mix(col, vec3(0.95, 0.75, 0.22), meniscus * 0.52);

        // Soft stretched-rubber satin highlight + rectangular sunlit window reflection pass
        vec3 H1 = normalize(uFrontDir + V);
        vec3 H2 = normalize(uKeyDir + V);
        vec3 R = reflect(-V, N);
        float winPanel = smoothstep(0.76, 0.92, dot(normalize(R), uWindowDir));
        float specScale = (gl_FrontFacing ? 1.0 : 0.25) * (1.0 - 0.38 * uDeflated);
        float satin = pow(max(dot(N, H1), 0.0), 18.0) * specScale;
        float crest = pow(max(dot(N, H2), 0.0), 30.0) * specScale;
        col += vec3(0.84, 0.94, 1.0) * satin * 0.18
             + vec3(1.0, 0.94, 0.84) * crest * 0.22
             + vec3(1.0, 0.96, 0.88) * winPanel * 0.15 * specScale
             + vec3(1.0, 0.92, 0.68) * wetSpot * pow(max(dot(N, H1), 0.0), 28.0) * 0.35;

        gl_FragColor = vec4(col, 1.0);
      }
    `,
    transparent: false,
    side: THREE.DoubleSide,
  });

/** Translucent crystal-gold citrus oil droplet shader (amber essential oil depth + sharp sun glint). */
export const createLimoneneDropletShader = (): THREE.ShaderMaterial =>
  new THREE.ShaderMaterial({
    uniforms: {
      uFrontDir: { value: new THREE.Vector3(-0.35, 0.62, 0.70).normalize() },
    },
    vertexShader: /* glsl */ `
      varying vec3 vNormalW;
      varying vec3 vViewDirW;
      void main() {
        vec4 worldPos = modelMatrix * vec4(position, 1.0);
        vNormalW = normalize(mat3(modelMatrix) * normal);
        vViewDirW = normalize(cameraPosition - worldPos.xyz);
        gl_Position = projectionMatrix * viewMatrix * worldPos;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform vec3 uFrontDir;
      varying vec3 vNormalW;
      varying vec3 vViewDirW;
      void main() {
        vec3 N = normalize(vNormalW);
        vec3 V = normalize(vViewDirW);
        float rim = pow(1.0 - clamp(dot(N, V), 0.0, 1.0), 1.9);
        float glint = pow(max(dot(N, normalize(uFrontDir + V)), 0.0), 48.0);
        vec3 col = mix(vec3(0.95, 0.62, 0.08), vec3(1.0, 0.91, 0.56), rim * 0.78 + 0.16);
        col = min(vec3(1.0), col + vec3(1.0, 0.99, 0.92) * glint * 0.85);
        float alpha = clamp(0.42 + rim * 0.50 + glint * 0.25, 0.40, 0.95);
        gl_FragColor = vec4(col, alpha);
      }
    `,
    transparent: true,
    depthWrite: false,
  });
