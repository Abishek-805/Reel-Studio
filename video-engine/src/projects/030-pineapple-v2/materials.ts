import * as THREE from 'three';
import { ct } from './external-vendor/tex2';

export const oakTableTex = (): THREE.Texture =>
  ct('pineapple_oak_table_v3', 512, 512, (g, r) => {
    g.fillStyle = '#4c301e';
    g.fillRect(0, 0, 512, 512);

    for (let y = 0; y < 512; y += 128) {
      g.fillStyle = `rgba(${70 + Math.floor(r() * 20)},${44 + Math.floor(r() * 14)},${27 + Math.floor(r() * 10)},0.65)`;
      g.fillRect(0, y, 512, 125);
      g.fillStyle = '#24140b';
      g.fillRect(0, y + 125, 512, 3);
    }

    for (let i = 0; i < 460; i++) {
      const y0 = r() * 512;
      const alpha = 0.08 + r() * 0.16;
      g.strokeStyle = r() > 0.35 ? `rgba(34,19,10,${alpha})` : `rgba(148,96,56,${alpha * 0.7})`;
      g.lineWidth = 0.9 + r() * 2.2;
      g.beginPath();
      g.moveTo(0, y0);
      const amp = 2 + r() * 5.0;
      const phase = r() * Math.PI * 2;
      for (let x = 32; x <= 512; x += 32) {
        g.lineTo(x, y0 + Math.sin(x * 0.015 + phase) * amp);
      }
      g.stroke();
    }
  });

export const tealWallTex = (): THREE.Texture =>
  ct('pineapple_teal_wall_v3', 512, 512, (g, r) => {
    const grd = g.createLinearGradient(0, 0, 512, 512);
    grd.addColorStop(0, '#1e586c');
    grd.addColorStop(0.5, '#113847');
    grd.addColorStop(1, '#081e27');
    g.fillStyle = grd;
    g.fillRect(0, 0, 512, 512);
    for (let i = 0; i < 520; i++) {
      g.fillStyle = r() > 0.5 ? `rgba(68,148,172,${r() * 0.055})` : `rgba(6,20,28,${r() * 0.08})`;
      g.beginPath();
      g.arc(r() * 512, r() * 512, 12 + r() * 36, 0, Math.PI * 2);
      g.fill();
    }
  });

export const windowLightTex = (): THREE.Texture =>
  ct('pineapple_window_daylight_v3', 256, 256, (g) => {
    const grd = g.createRadialGradient(120, 96, 18, 128, 128, 175);
    grd.addColorStop(0, '#fff9e6');
    grd.addColorStop(0.45, '#ffe1a6');
    grd.addColorStop(0.85, '#eba858');
    grd.addColorStop(1, '#b67432');
    g.fillStyle = grd;
    g.fillRect(0, 0, 256, 256);
  });

/** Seamless alpha-faded warm morning window glow for micro backgrounds (no sharp card edges). */
export const softWindowGlowTex = (): THREE.Texture =>
  ct('pineapple_soft_window_glow_v4', 256, 256, (g) => {
    g.clearRect(0, 0, 256, 256);
    const grd = g.createRadialGradient(128, 128, 8, 128, 128, 126);
    grd.addColorStop(0, 'rgba(255, 232, 168, 0.72)');
    grd.addColorStop(0.35, 'rgba(255, 198, 108, 0.34)');
    grd.addColorStop(0.72, 'rgba(230, 140, 56, 0.10)');
    grd.addColorStop(1, 'rgba(0, 0, 0, 0.0)');
    g.fillStyle = grd;
    g.fillRect(0, 0, 256, 256);
  });

export const contactShadowTex = (): THREE.Texture =>
  ct('pineapple_plate_shadow_v3', 256, 256, (g) => {
    const grd = g.createRadialGradient(128, 128, 18, 128, 128, 124);
    grd.addColorStop(0, 'rgba(6, 5, 4, 0.85)');
    grd.addColorStop(0.55, 'rgba(12, 10, 8, 0.45)');
    grd.addColorStop(0.85, 'rgba(18, 12, 8, 0.14)');
    grd.addColorStop(1, 'rgba(0, 0, 0, 0.0)');
    g.fillStyle = grd;
    g.fillRect(0, 0, 256, 256);
  });

export const causticLightTex = (): THREE.Texture =>
  ct('pineapple_caustic_pool_v3', 256, 256, (g) => {
    const grd = g.createRadialGradient(128, 128, 10, 128, 128, 118);
    grd.addColorStop(0, 'rgba(255, 198, 118, 0.44)');
    grd.addColorStop(0.45, 'rgba(246, 128, 92, 0.18)');
    grd.addColorStop(1, 'rgba(0, 0, 0, 0.0)');
    g.fillStyle = grd;
    g.fillRect(0, 0, 256, 256);
  });

/**
 * Rich fibrous pineapple flesh texture: radial golden-amber juice fibers fanning outward
 * from a paler translucent core, tiny natural fruitlet pore flecks, and organic variation.
 */
export const pineappleFleshTex = (): THREE.Texture =>
  ct('pineapple_fibrous_flesh_v4', 512, 512, (g, r) => {
    const base = g.createRadialGradient(90, 256, 24, 256, 256, 360);
    base.addColorStop(0, '#fffce0');
    base.addColorStop(0.32, '#fff073');
    base.addColorStop(0.75, '#ffd43b');
    base.addColorStop(1, '#e8a814');
    g.fillStyle = base;
    g.fillRect(0, 0, 512, 512);

    for (let i = 0; i < 1200; i++) {
      const y = r() * 512;
      const x = r() * 512;
      const len = 24 + r() * 96;
      const isHighlight = r() > 0.45;
      g.strokeStyle = isHighlight
        ? `rgba(255, 254, 224, ${0.24 + r() * 0.28})`
        : `rgba(176, 120, 8, ${0.14 + r() * 0.20})`;
      g.lineWidth = 0.7 + r() * 1.9;
      g.beginPath();
      g.moveTo(x, y);
      const ang = (y - 256) * 0.0008 + (r() - 0.5) * 0.14;
      g.quadraticCurveTo(x + len * 0.5, y + Math.sin(ang) * 14, x + len, y + Math.sin(ang) * 24);
      g.stroke();
    }

    for (let i = 0; i < 320; i++) {
      const cx = 140 + r() * 360;
      const cy = r() * 512;
      g.fillStyle =
        r() > 0.45 ? `rgba(164, 108, 6, ${0.14 + r() * 0.18})` : `rgba(255, 252, 200, 0.28)`;
      g.beginPath();
      g.ellipse(cx, cy, 1.8 + r() * 5.0, 0.9 + r() * 2.2, (r() - 0.5) * 0.4, 0, Math.PI * 2);
      g.fill();
    }
  });

export const pineappleBumpTex = (): THREE.Texture =>
  ct('pineapple_fibrous_bump_v3', 256, 256, (g, r) => {
    g.fillStyle = '#808080';
    g.fillRect(0, 0, 256, 256);
    for (let i = 0; i < 1400; i++) {
      const s = Math.floor(58 + r() * 136);
      g.strokeStyle = `rgb(${s},${s},${s})`;
      g.lineWidth = 0.7 + r() * 1.8;
      const x = r() * 256;
      const y = r() * 256;
      g.beginPath();
      g.moveTo(x, y);
      g.lineTo(x + 10 + r() * 28, y + (r() - 0.5) * 5);
      g.stroke();
    }
  });

/** Diamond hexagonal pineapple rind scale texture with warm bronze-olive grooves & pointed eye tips. */
export const pineappleOuterSkinTex = (): THREE.Texture =>
  ct('pineapple_diamond_rind_v3', 512, 512, (g, r) => {
    g.fillStyle = '#4e3c10';
    g.fillRect(0, 0, 512, 512);
    const cols = 10;
    const rows = 9;
    const dx = 512 / cols;
    const dy = 512 / rows;

    for (let row = -1; row <= rows + 1; row++) {
      for (let col = -1; col <= cols + 1; col++) {
        const cx = (col + (row % 2 === 0 ? 0.5 : 0)) * dx;
        const cy = row * dy;
        const w = dx * 0.56;
        const h = dy * 0.62;

        // Diamond scale base gradient (warm golden-ochre center -> olive crevice border)
        const grd = g.createRadialGradient(cx, cy - h * 0.12, 3, cx, cy, Math.max(w, h));
        grd.addColorStop(0, r() > 0.35 ? '#cf8218' : '#b86c10');
        grd.addColorStop(0.55, '#8c5d14');
        grd.addColorStop(1, '#3e3510');
        g.fillStyle = grd;

        g.beginPath();
        g.moveTo(cx, cy - h);
        g.lineTo(cx + w, cy);
        g.lineTo(cx, cy + h);
        g.lineTo(cx - w, cy);
        g.closePath();
        g.fill();

        // Dark bract crease & crisp center fruitlet spike dot
        g.strokeStyle = 'rgba(34, 24, 6, 0.72)';
        g.lineWidth = 2.4;
        g.stroke();

        g.fillStyle = '#6c4711';
        g.beginPath();
        g.ellipse(cx, cy - h * 0.18, 4.5, 3.0, 0, 0, Math.PI * 2);
        g.fill();
      }
    }
  });

export const pineappleSkinBumpTex = (): THREE.Texture =>
  ct('pineapple_diamond_bump_v3', 512, 512, (g) => {
    g.fillStyle = '#222222';
    g.fillRect(0, 0, 512, 512);
    const cols = 10;
    const rows = 9;
    const dx = 512 / cols;
    const dy = 512 / rows;
    for (let row = -1; row <= rows + 1; row++) {
      for (let col = -1; col <= cols + 1; col++) {
        const cx = (col + (row % 2 === 0 ? 0.5 : 0)) * dx;
        const cy = row * dy;
        const w = dx * 0.52;
        const h = dy * 0.58;
        const grd = g.createRadialGradient(cx, cy, 2, cx, cy, Math.max(w, h));
        grd.addColorStop(0, '#ffffff');
        grd.addColorStop(0.65, '#969696');
        grd.addColorStop(1, '#202020');
        g.fillStyle = grd;
        g.beginPath();
        g.moveTo(cx, cy - h);
        g.lineTo(cx + w, cy);
        g.lineTo(cx, cy + h);
        g.lineTo(cx - w, cy);
        g.closePath();
        g.fill();
      }
    }
  });

export const pineappleLeafTex = (): THREE.Texture =>
  ct('pineapple_crown_leaf_v3', 256, 256, (g, r) => {
    const grd = g.createLinearGradient(0, 256, 0, 0);
    grd.addColorStop(0, '#2a5722');
    grd.addColorStop(0.6, '#467e30');
    grd.addColorStop(0.92, '#5c913b');
    grd.addColorStop(1, '#7d4a26'); // delicate dried leaf tip accent
    g.fillStyle = grd;
    g.fillRect(0, 0, 256, 256);
    for (let i = 0; i < 240; i++) {
      const x = r() * 256;
      g.strokeStyle = r() > 0.5 ? 'rgba(98,154,68,0.22)' : 'rgba(22,48,18,0.24)';
      g.lineWidth = 1.2;
      g.beginPath();
      g.moveTo(x, 256);
      g.lineTo(x + (r() - 0.5) * 8, 0);
      g.stroke();
    }
  });

export const ceramicPlateTex = (): THREE.Texture =>
  ct('pineapple_cream_ceramic_v3', 256, 256, (g, r) => {
    const grd = g.createRadialGradient(128, 128, 14, 128, 128, 128);
    grd.addColorStop(0, '#ebe1d0');
    grd.addColorStop(0.68, '#e2d5c0');
    grd.addColorStop(0.88, '#d4c3a8');
    grd.addColorStop(1, '#c7b497');
    g.fillStyle = grd;
    g.fillRect(0, 0, 256, 256);
    for (let i = 0; i < 420; i++) {
      g.fillStyle = `rgba(116, 98, 78, ${0.04 + r() * 0.06})`;
      g.beginPath();
      g.arc(r() * 256, r() * 256, 0.7 + r() * 1.4, 0, Math.PI * 2);
      g.fill();
    }
  });

export const buildTableMaterial = (): THREE.MeshStandardMaterial => {
  const mat = new THREE.MeshStandardMaterial({
    map: oakTableTex(),
    roughness: 0.34,
    metalness: 0.02,
  });
  mat.name = 'tableFloor';
  return mat;
};

export const buildWallMaterial = (): THREE.MeshStandardMaterial =>
  new THREE.MeshStandardMaterial({
    map: tealWallTex(),
    roughness: 0.92,
    metalness: 0.0,
  });

export const buildCeramicPlateMaterial = (): THREE.MeshStandardMaterial =>
  new THREE.MeshStandardMaterial({
    map: ceramicPlateTex(),
    roughness: 0.32,
    metalness: 0.01,
  });

/**
 * Juicy, moist fibrous pineapple flesh with subtle subsurface translucency and soft wet glaze
 * (MeshPhysicalMaterial clearcoat + light sheen, never dry clay and never metallic).
 */
export const buildPineappleMaterial = (canned = false): THREE.MeshPhysicalMaterial =>
  new THREE.MeshPhysicalMaterial({
    map: pineappleFleshTex(),
    bumpMap: pineappleBumpTex(),
    bumpScale: canned ? 0.028 : 0.044,
    color: new THREE.Color(canned ? '#ffe966' : '#fff58a'),
    roughness: canned ? 0.22 : 0.28,
    metalness: 0.0,
    clearcoat: canned ? 0.70 : 0.48,
    clearcoatRoughness: canned ? 0.14 : 0.22,
    emissive: new THREE.Color(canned ? '#8c6806' : '#6b5c08'),
    emissiveIntensity: canned ? 0.28 : 0.20,
  });

export const buildPineappleRindMaterial = (): THREE.MeshStandardMaterial =>
  new THREE.MeshStandardMaterial({
    map: pineappleOuterSkinTex(),
    bumpMap: pineappleSkinBumpTex(),
    bumpScale: 0.058,
    roughness: 0.72,
    metalness: 0.0,
  });

export const buildPineappleLeafMaterial = (): THREE.MeshStandardMaterial =>
  new THREE.MeshStandardMaterial({
    map: pineappleLeafTex(),
    roughness: 0.56,
    metalness: 0.0,
    side: THREE.DoubleSide,
  });

/** Warm matte-satin organic hand skin & linen sleeve material for editorial kitchen mold handling. */
export const buildHandSkinMaterial = (): THREE.MeshStandardMaterial =>
  new THREE.MeshStandardMaterial({
    color: new THREE.Color('#d89c78'),
    roughness: 0.68,
    metalness: 0.0,
    emissive: new THREE.Color('#381a0c'),
    emissiveIntensity: 0.07,
  });

export const buildSleeveMaterial = (): THREE.MeshStandardMaterial =>
  new THREE.MeshStandardMaterial({
    color: new THREE.Color('#1d3d4a'),
    roughness: 0.84,
    metalness: 0.0,
  });

/**
 * Edible, soft, moist garnet-cherry gelatin ShaderMaterial:
 * Uses rich Beer-Lambert optical absorption (deep garnet center #42030e -> ripe cherry #920a1f
 * -> warm translucent apricot-crimson window glow #e84558) + velvety syrup clearcoat highlights
 * so it looks delicious, heavy, and wobbling rather than neon plastic red.
 */
export const createGelatinDomeShader = (): THREE.ShaderMaterial =>
  new THREE.ShaderMaterial({
    uniforms: {
      uKeyDir: { value: new THREE.Vector3(-0.62, 0.58, -0.52).normalize() },
      uFrontDir: { value: new THREE.Vector3(-0.30, 0.62, 0.72).normalize() },
      uDeepCol: { value: new THREE.Color('#700617') },
      uMidCol: { value: new THREE.Color('#c2112c') },
      uScatterCol: { value: new THREE.Color('#ff5569') },
      uAmberWarm: { value: new THREE.Color('#ffa270') },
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
      uniform vec3 uDeepCol;
      uniform vec3 uMidCol;
      uniform vec3 uScatterCol;
      uniform vec3 uAmberWarm;
      varying vec3 vNormalW;
      varying vec3 vViewDirW;
      varying vec3 vLocalPos;
      void main() {
        vec3 N = normalize(vNormalW);
        vec3 V = normalize(vViewDirW);

        float ndotv = clamp(dot(N, V), 0.0, 1.0);
        float fresnel = pow(1.0 - ndotv, 2.2);

        float hNorm = clamp(vLocalPos.y / 0.42, 0.0, 1.0);
        float thickness = mix(0.86, 0.42, hNorm) * (0.48 + 0.52 * ndotv);
        float backLight = pow(clamp(dot(-V, uKeyDir) * 0.5 + 0.5, 0.0, 1.0), 1.35);
        float lightWrap = clamp(dot(N, uKeyDir) * 0.48 + 0.52, 0.0, 1.0);

        vec3 core = mix(uMidCol, uDeepCol, clamp(thickness * 0.54, 0.0, 1.0));
        vec3 subsurface = mix(uScatterCol, uAmberWarm, backLight * 0.46);
        vec3 bodyCol = mix(core, subsurface, clamp((1.0 - thickness) * 0.68 + lightWrap * 0.26 + fresnel * 0.36, 0.0, 0.86));

        // Soft velvety moist dessert highlight (broad syrup sheen + restrained moist glint, never hard plastic mirror)
        vec3 H1 = normalize(uFrontDir + V);
        vec3 H2 = normalize(uKeyDir + V);
        float softSyrup = pow(max(dot(N, H1), 0.0), 14.0);
        float moistGlint = pow(max(dot(N, H1), 0.0), 46.0);
        float rimGlow = pow(max(dot(N, H2), 0.0), 28.0);
        vec3 col = bodyCol
          + vec3(1.0, 0.88, 0.88) * softSyrup * 0.16
          + vec3(1.0, 0.94, 0.92) * (moistGlint * 0.36 + rimGlow * 0.18);

        float bottomSeal = (1.0 - smoothstep(0.0, 0.12, hNorm)) * 0.12;
        float alpha = clamp(0.55 + thickness * 0.14 + fresnel * 0.25 + bottomSeal + moistGlint * 0.10, 0.54, 0.89);
        gl_FragColor = vec4(col, alpha);
      }
    `,
    transparent: true,
    depthWrite: false,
    side: THREE.FrontSide,
  });

/** Matching rich garnet-cherry runny liquid gelatin pour & spreading plate puddle shader. */
export const createLiquidGelShader = (isStream = false): THREE.ShaderMaterial =>
  new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
      uFrontDir: { value: new THREE.Vector3(-0.30, 0.64, 0.70).normalize() },
      uKeyDir: { value: new THREE.Vector3(-0.62, 0.58, -0.52).normalize() },
      uCoreCol: { value: new THREE.Color('#5c0512') },
      uMidCol: { value: new THREE.Color('#a60e25') },
      uEdgeCol: { value: new THREE.Color('#e84558') },
      uIsStream: { value: isStream ? 1.0 : 0.0 },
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
      uniform float uTime;
      uniform vec3 uFrontDir;
      uniform vec3 uKeyDir;
      uniform vec3 uCoreCol;
      uniform vec3 uMidCol;
      uniform vec3 uEdgeCol;
      uniform float uIsStream;
      varying vec3 vNormalW;
      varying vec3 vViewDirW;
      varying vec3 vLocalPos;
      void main() {
        vec3 N = normalize(vNormalW);
        if (!gl_FrontFacing) N = -N;
        vec3 V = normalize(vViewDirW);
        float ndotv = clamp(dot(N, V), 0.0, 1.0);
        float rim = pow(1.0 - ndotv, 2.0);

        float ripple = uIsStream > 0.5
          ? 0.5 + 0.5 * sin(vLocalPos.y * 30.0 + uTime * 15.0)
          : 0.5 + 0.5 * sin(length(vLocalPos.xz) * 34.0 - uTime * 11.0);

        vec3 perturbedN = normalize(N + vec3(0.06 * (ripple - 0.5), 0.0, 0.06 * (ripple - 0.5)));
        vec3 H1 = normalize(uFrontDir + V);
        vec3 H2 = normalize(uKeyDir + V);
        float coat = pow(max(dot(perturbedN, H1), 0.0), 18.0);
        float glint = pow(max(dot(perturbedN, H1), 0.0), 54.0);
        float backGlint = pow(max(dot(perturbedN, H2), 0.0), 32.0);

        vec3 col = mix(uCoreCol, uMidCol, 0.45 + 0.35 * rim);
        col = mix(col, uEdgeCol, clamp(rim * 0.45 + ripple * 0.12, 0.0, 0.72));
        col += vec3(1.0, 0.90, 0.88) * coat * 0.16 + vec3(1.0, 0.95, 0.93) * (glint * 0.42 + backGlint * 0.22);

        float alpha = uIsStream > 0.5
          ? clamp(0.75 + rim * 0.18 + glint * 0.12, 0.74, 0.93)
          : clamp(0.77 + rim * 0.16 + glint * 0.10, 0.76, 0.92);

        gl_FragColor = vec4(col, alpha);
      }
    `,
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
  });

export const createMoldGlassMaterial = (): THREE.ShaderMaterial =>
  new THREE.ShaderMaterial({
    uniforms: {
      uKeyDir: { value: new THREE.Vector3(-0.68, 0.54, -0.46).normalize() },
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
      uniform vec3 uKeyDir;
      varying vec3 vNormalW;
      varying vec3 vViewDirW;
      void main() {
        vec3 N = normalize(vNormalW);
        if (!gl_FrontFacing) N = -N;
        vec3 V = normalize(vViewDirW);
        float ndotv = clamp(dot(N, V), 0.0, 1.0);
        float rim = pow(1.0 - ndotv, 2.5);
        float leftSpec = pow(max(dot(N, normalize(vec3(-0.74, 0.20, 0.64))), 0.0), 30.0);
        float warmSide = clamp(dot(N, uKeyDir) * 0.5 + 0.5, 0.0, 1.0);

        vec3 tint = mix(vec3(0.58, 0.88, 0.96), vec3(1.0, 0.91, 0.74), warmSide * 0.48);
        vec3 col = tint * (0.28 + rim * 0.92) + vec3(1.0, 0.95, 0.85) * leftSpec * 0.82;
        float alpha = clamp(0.12 + rim * 0.45 + leftSpec * 0.34, 0.09, 0.72);
        gl_FragColor = vec4(col, alpha);
      }
    `,
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
  });

/** Translucent rose-pearl gelatin polypeptide strand material. */
export const buildProteinStrandMaterial = (highlight = false): THREE.MeshPhysicalMaterial =>
  new THREE.MeshPhysicalMaterial({
    color: new THREE.Color(highlight ? '#ff8da1' : '#f45b74'),
    roughness: 0.24,
    metalness: 0.0,
    clearcoat: 0.52,
    clearcoatRoughness: 0.18,
    emissive: new THREE.Color(highlight ? '#8f1b33' : '#5e0c1e'),
    emissiveIntensity: highlight ? 0.36 : 0.24,
  });

/**
 * Folded golden-amber Bromelain protease shader: warm organic globular protein surface
 * that shifts smoothly toward relaxed, dulled bronze-ochre upon thermal inactivation.
 */
export const createBromelainEnzymeShader = (): THREE.ShaderMaterial =>
  new THREE.ShaderMaterial({
    uniforms: {
      uKeyDir: { value: new THREE.Vector3(-0.62, 0.58, -0.52).normalize() },
      uFrontDir: { value: new THREE.Vector3(-0.22, 0.55, 0.80).normalize() },
      uDenature: { value: 0 },
      uFlash: { value: 0 },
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
      uniform float uDenature;
      uniform float uFlash;
      varying vec3 vNormalW;
      varying vec3 vViewDirW;
      varying vec3 vLocalPos;
      void main() {
        vec3 N = normalize(vNormalW);
        vec3 V = normalize(vViewDirW);
        float ndotv = clamp(dot(N, V), 0.0, 1.0);
        float rim = pow(1.0 - ndotv, 2.2);
        float key = clamp(dot(N, uKeyDir) * 0.5 + 0.5, 0.0, 1.0);
        float front = clamp(dot(N, uFrontDir) * 0.5 + 0.5, 0.0, 1.0);

        float grooveFactor = exp(-pow((vLocalPos.y - 0.06) / 0.14, 2.0)) * smoothstep(0.0, 0.18, vLocalPos.z);

        vec3 activeCore = mix(vec3(0.76, 0.38, 0.05), vec3(1.0, 0.78, 0.22), key * 0.65 + front * 0.35);
        vec3 activeCleft = vec3(1.0, 0.92, 0.54) * (0.4 + 0.85 * uFlash);
        vec3 activeCol = mix(activeCore, activeCleft, grooveFactor * 0.58);

        vec3 deadCore = mix(vec3(0.32, 0.22, 0.16), vec3(0.54, 0.39, 0.28), key * 0.5 + front * 0.3);
        vec3 col = mix(activeCol, deadCore, uDenature);

        vec3 rimTint = mix(vec3(1.0, 0.88, 0.52), vec3(0.65, 0.48, 0.38), uDenature);
        col += rimTint * rim * (0.42 - 0.24 * uDenature);
        col += vec3(1.0, 0.95, 0.76) * pow(max(dot(N, normalize(uFrontDir + V)), 0.0), 26.0) * (0.35 - 0.22 * uDenature);
        gl_FragColor = vec4(col, 1.0);
      }
    `,
  });

/** Luminous dielectric water-pocket sphere trapped cleanly inside healthy gelatin cross-links. */
export const createWaterPocketShader = (): THREE.ShaderMaterial =>
  new THREE.ShaderMaterial({
    uniforms: {
      uKeyDir: { value: new THREE.Vector3(-0.55, 0.68, -0.48).normalize() },
      uFreedom: { value: 0 },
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
      uniform vec3 uKeyDir;
      uniform float uFreedom;
      varying vec3 vNormalW;
      varying vec3 vViewDirW;
      void main() {
        vec3 N = normalize(vNormalW);
        vec3 V = normalize(vViewDirW);
        float ndotv = clamp(dot(N, V), 0.0, 1.0);
        float rim = pow(1.0 - ndotv, 2.3);
        float spec = pow(max(dot(N, normalize(vec3(-0.4, 0.72, 0.56) + V)), 0.0), 52.0);
        vec3 centerCol = mix(vec3(0.32, 0.78, 0.92), vec3(0.45, 0.86, 0.96), uFreedom * 0.4);
        vec3 rimCol = vec3(0.84, 0.97, 1.0);
        vec3 col = mix(centerCol, rimCol, rim * 0.75) + vec3(1.0, 0.98, 0.94) * spec * 0.72;
        float alpha = clamp(0.34 + rim * 0.52 + spec * 0.28, 0.32, 0.92);
        gl_FragColor = vec4(col, alpha);
      }
    `,
    transparent: true,
    depthWrite: false,
  });

/** Delicate warm backlit canning steam ribbon shader (never heavy smoke, zero flames). */
export const createCanningSteamShader = (): THREE.ShaderMaterial =>
  new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
      uOpacity: { value: 0.45 },
    },
    vertexShader: /* glsl */ `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float uTime;
      uniform float uOpacity;
      varying vec2 vUv;
      void main() {
        float xFade = sin(vUv.x * 3.14159265);
        float yFade = sin(vUv.y * 3.14159265) * smoothstep(0.0, 0.22, vUv.y);
        float curl = 0.5 + 0.5 * sin(vUv.y * 10.0 - uTime * 3.6 + sin(vUv.x * 6.0) * 1.4);
        vec3 col = mix(vec3(0.90, 0.96, 0.99), vec3(1.0, 0.88, 0.68), 0.45 * (1.0 - vUv.y));
        float alpha = clamp(xFade * yFade * (0.45 + 0.55 * curl) * uOpacity, 0.0, 0.78);
        gl_FragColor = vec4(col, alpha);
      }
    `,
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
  });

/** Brushed stainless preserving collar & warm copper-tinted canning water bath glass. */
export const buildCanningRimMaterial = (): THREE.MeshStandardMaterial =>
  new THREE.MeshStandardMaterial({
    color: new THREE.Color('#c8d4d9'),
    roughness: 0.34,
    metalness: 0.65,
  });

export const createCanningSyrupShader = (): THREE.ShaderMaterial =>
  new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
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
      uniform float uTime;
      varying vec3 vNormalW;
      varying vec3 vViewDirW;
      varying vec3 vLocalPos;
      void main() {
        vec3 N = normalize(vNormalW);
        vec3 V = normalize(vViewDirW);
        float rim = pow(1.0 - clamp(dot(N, V), 0.0, 1.0), 2.1);
        float shimmer = 0.5 + 0.5 * sin(vLocalPos.y * 18.0 - uTime * 4.5);
        vec3 col = mix(vec3(0.86, 0.56, 0.14), vec3(1.0, 0.84, 0.42), rim * 0.65 + shimmer * 0.22);
        float alpha = clamp(0.42 + rim * 0.36, 0.38, 0.82);
        gl_FragColor = vec4(col, alpha);
      }
    `,
    transparent: true,
    depthWrite: false,
    side: THREE.FrontSide,
  });
