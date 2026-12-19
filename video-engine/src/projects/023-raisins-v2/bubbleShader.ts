import * as THREE from 'three';

/**
 * Crystal Fresnel ShaderMaterial for carbon dioxide gas bubbles:
 * Center remains transparent so dark raisin wrinkles show cleanly underneath,
 * while backlit grazing edges & window key catch crisp icy cyan-amber glints.
 */
export const createBubbleFresnelMaterial = (opacityBoost = 1.0): THREE.ShaderMaterial =>
  new THREE.ShaderMaterial({
    uniforms: {
      uKeyDir: { value: new THREE.Vector3(-0.62, 0.65, -0.44).normalize() },
      uFrontDir: { value: new THREE.Vector3(-0.4, 0.55, 0.72).normalize() },
      uEdgeCol: { value: new THREE.Color('#e6f9ff') },
      uWarmCol: { value: new THREE.Color('#ffe4b3') },
      uAlphaBoost: { value: opacityBoost },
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
      uniform vec3 uFrontDir;
      uniform vec3 uEdgeCol;
      uniform vec3 uWarmCol;
      uniform float uAlphaBoost;
      varying vec3 vNormalW;
      varying vec3 vViewDirW;
      void main() {
        vec3 N = normalize(vNormalW);
        vec3 V = normalize(vViewDirW);
        float ndotv = clamp(abs(dot(N, V)), 0.0, 1.0);
        float fresnel = pow(1.0 - ndotv, 2.2);

        float warmSide = clamp(dot(N, uKeyDir) * 0.5 + 0.5, 0.0, 1.0);
        vec3 col = mix(uEdgeCol, uWarmCol, warmSide * 0.42);

        vec3 H1 = normalize(uFrontDir + V);
        vec3 H2 = normalize(uKeyDir + V);
        float spec1 = pow(max(dot(N, H1), 0.0), 54.0);
        float spec2 = pow(max(dot(N, H2), 0.0), 36.0);
        col += vec3(1.0) * (spec1 * 1.15 + spec2 * 0.55);

        float alpha = clamp((0.06 + fresnel * 0.86 + spec1 * 0.95 + spec2 * 0.35) * uAlphaBoost, 0.0, 0.96);
        gl_FragColor = vec4(col, alpha);
      }
    `,
    transparent: true,
    depthWrite: false,
  });

/**
 * Crystal glass tumbler Fresnel wall shader giving crisp vertical glass edge thickness,
 * subtle teal ambient tint, and clean window key sheen.
 */
export const createGlassWallFresnelMaterial = (): THREE.ShaderMaterial =>
  new THREE.ShaderMaterial({
    uniforms: {
      uKeyDir: { value: new THREE.Vector3(-0.68, 0.52, -0.45).normalize() },
      uFillDir: { value: new THREE.Vector3(0.75, 0.35, 0.55).normalize() },
    },
    vertexShader: /* glsl */ `
      varying vec3 vNormalW;
      varying vec3 vViewDirW;
      varying vec3 vWorldPos;
      void main() {
        vec4 worldPos = modelMatrix * vec4(position, 1.0);
        vWorldPos = worldPos.xyz;
        vNormalW = normalize(mat3(modelMatrix) * normal);
        vViewDirW = normalize(cameraPosition - worldPos.xyz);
        gl_Position = projectionMatrix * viewMatrix * worldPos;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform vec3 uKeyDir;
      uniform vec3 uFillDir;
      varying vec3 vNormalW;
      varying vec3 vViewDirW;
      varying vec3 vWorldPos;
      void main() {
        vec3 N = normalize(vNormalW);
        if (!gl_FrontFacing) N = -N;
        vec3 V = normalize(vViewDirW);
        float ndotv = clamp(dot(N, V), 0.0, 1.0);
        float rim = pow(1.0 - ndotv, 2.8);

        float leftWindowSpec = pow(max(dot(N, normalize(vec3(-0.75, 0.12, 0.65))), 0.0), 18.0);
        float rightCoolSpec = pow(max(dot(N, normalize(vec3(0.78, 0.15, 0.60))), 0.0), 22.0);
        float warmSide = clamp(dot(N, uKeyDir) * 0.5 + 0.5, 0.0, 1.0);

        vec3 glassTint = mix(vec3(0.55, 0.86, 0.94), vec3(1.0, 0.90, 0.72), warmSide * 0.52);
        vec3 col = glassTint * (0.35 + rim * 0.95)
          + vec3(1.0, 0.93, 0.78) * leftWindowSpec * 0.82
          + vec3(0.62, 0.92, 1.0) * rightCoolSpec * 0.45;

        float baseDensity = smoothstep(0.45, 0.0, vWorldPos.y) * 0.16;
        float alpha = clamp(0.045 + rim * 0.52 + leftWindowSpec * 0.34 + rightCoolSpec * 0.18 + baseDensity, 0.04, 0.78);
        gl_FragColor = vec4(col, alpha);
      }
    `,
    transparent: true,
    side: THREE.DoubleSide,
    depthWrite: false,
  });

/**
 * Restrained liquid volume shader creating visible waterline boundary,
 * gentle amber-aqua carbonated coloration, and optical inner refraction edges so the glass
 * never looks empty while keeping submerged raisins and CO2 bubbles crystal readable.
 */
export const createLiquidVolumeShader = (): THREE.ShaderMaterial =>
  new THREE.ShaderMaterial({
    uniforms: {
      uLiquidTopY: { value: 2.95 },
      uFloorY: { value: 0.36 },
    },
    vertexShader: /* glsl */ `
      varying vec3 vNormalW;
      varying vec3 vViewDirW;
      varying vec3 vWorldPos;
      void main() {
        vec4 worldPos = modelMatrix * vec4(position, 1.0);
        vWorldPos = worldPos.xyz;
        vNormalW = normalize(mat3(modelMatrix) * normal);
        vViewDirW = normalize(cameraPosition - worldPos.xyz);
        gl_Position = projectionMatrix * viewMatrix * worldPos;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float uLiquidTopY;
      uniform float uFloorY;
      varying vec3 vNormalW;
      varying vec3 vViewDirW;
      varying vec3 vWorldPos;
      void main() {
        vec3 N = normalize(vNormalW);
        if (!gl_FrontFacing) N = -N;
        vec3 V = normalize(vViewDirW);
        float ndotv = clamp(dot(N, V), 0.0, 1.0);
        float rim = pow(1.0 - ndotv, 1.9);

        float hT = clamp((vWorldPos.y - uFloorY) / max(0.01, uLiquidTopY - uFloorY), 0.0, 1.0);
        float warmSide = clamp(-vWorldPos.x * 0.42 + 0.5, 0.0, 1.0);

        // Pale sparkling lemon-water amber glow near sunlit side blending into cool aqua-teal depth
        vec3 warmDrink = vec3(0.96, 0.87, 0.64);
        vec3 coolDrink = vec3(0.56, 0.85, 0.90);
        vec3 col = mix(coolDrink, warmDrink, warmSide * 0.55);

        // Subtle refractive highlight band near waterline & optical side rim without washing out submerged raisins
        float topEdgeGlow = smoothstep(0.92, 1.0, hT) * 0.24;
        float bottomGlow = (1.0 - smoothstep(0.0, 0.14, hT)) * 0.12;
        col += vec3(1.0, 0.94, 0.78) * (topEdgeGlow + bottomGlow);

        float alpha = clamp(0.068 + rim * 0.30 + topEdgeGlow * 0.65 + bottomGlow * 0.40, 0.06, 0.46);
        gl_FragColor = vec4(col, alpha);
      }
    `,
    transparent: true,
    side: THREE.DoubleSide,
    depthWrite: false,
  });
