import * as THREE from 'three';

/**
 * Screen-space projective portal shader used for Day 1's live 3D world window.
 * Samples the offscreen WebGLRenderTarget at exact screen coordinates so the
 * interior 3D scene aligns 1:1 with the zooming camera for a seamless fly-through.
 */
export function createLivePortalMaterial(
  renderTarget: THREE.WebGLRenderTarget,
  rimColorHex: string,
): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    uniforms: {
      tPortal: { value: renderTarget.texture },
      uResolution: { value: new THREE.Vector2(1, 1) },
      uTime: { value: 0 },
      uReveal: { value: 0 },
      uZoomFade: { value: 0 },
      uRimColor: { value: new THREE.Color(rimColorHex) },
    },
    vertexShader: /* glsl */ `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: /* glsl */ `
      uniform sampler2D tPortal;
      uniform vec2 uResolution;
      uniform float uTime;
      uniform float uReveal;
      uniform float uZoomFade;
      uniform vec3 uRimColor;
      varying vec2 vUv;

      float hash(vec2 p) {
        return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
      }

      float noise(vec2 p) {
        vec2 i = floor(p);
        vec2 f = fract(p);
        f = f * f * (3.0 - 2.0 * f);
        return mix(
          mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
          mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x),
          f.y
        );
      }

      void main() {
        vec2 screenUv = gl_FragCoord.xy / max(uResolution, vec2(1.0));
        // Frame the central glowing sanctuary nicely inside the top-left aperture while on the calendar,
        // then smoothly lock 1:1 to exact screenUv as the camera flies straight through the portal!
        vec2 windowCenteredUv = (vUv - 0.5) * vec2(0.76, 0.88) + vec2(0.5, 0.49);
        vec2 baseUv = mix(windowCenteredUv, screenUv, smoothstep(0.0, 0.85, uZoomFade));

        // Distance from inner window frame edge (0 at edge, ~0.5 in center)
        float edgeDist = min(min(vUv.x, 1.0 - vUv.x), min(vUv.y, 1.0 - vUv.y));
        float rimBand = smoothstep(0.14, 0.0, edgeDist) * (1.0 - uZoomFade);

        // Gentle magical heat-shimmer strictly along the perimeter so the puzzle inside stays crisp
        float n1 = noise(vUv * 12.0 + vec2(0.0, -uTime * 1.4));
        float n2 = noise(vUv * 20.0 + vec2(uTime * 0.9, -uTime * 2.1));
        vec2 distort = vec2(n1 - 0.5, n2 - 0.5) * 0.007 * rimBand;

        vec3 sceneCol = texture2D(tPortal, clamp(baseUv + distort, 0.001, 0.999)).rgb;

        // Subtle recessed inner vignette so the window reads as deep beneath thick cardboard
        float innerShadow = mix(0.62, 1.0, smoothstep(0.0, 0.13, edgeDist));
        innerShadow = mix(innerShadow, 1.0, uZoomFade);
        sceneCol *= innerShadow;

        // Warm glowing amber portal membrane shimmer around the torn aperture edge
        float shimmer = 0.55 + 0.45 * sin(uTime * 3.0 + vUv.x * 11.0 + vUv.y * 9.0 + n1 * 4.0);
        vec3 glowCol = mix(uRimColor, vec3(1.0, 0.9, 0.62), shimmer * 0.55);
        float rimIntensity = pow(rimBand, 1.45) * (0.45 + 0.55 * uReveal) * (0.75 + 0.35 * shimmer);
        sceneCol += glowCol * rimIntensity * 0.72;

        // Crisp hairline luminous portal edge
        float hairline = smoothstep(0.025, 0.0, edgeDist) * (1.0 - uZoomFade);
        sceneCol += vec3(1.0, 0.85, 0.52) * hairline * 0.55 * max(0.35, uReveal);

        gl_FragColor = vec4(sceneCol, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `,
    depthWrite: true,
    depthTest: true,
    toneMapped: true,
  });
}

/**
 * Rich procedural 3D-parallax swirling vortex portal shader for future odd days (3..23).
 * Responds to view angle (parallax offset) so peeking past a curling flap reveals real depth.
 */
export function createMysteryPortalMaterial(
  primaryHex: string,
  secondaryHex: string,
  deepHex: string,
  seed: number,
): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
      uSeed: { value: seed * 0.013 },
      uPrimary: { value: new THREE.Color(primaryHex) },
      uSecondary: { value: new THREE.Color(secondaryHex) },
      uDeep: { value: new THREE.Color(deepHex) },
      uHover: { value: 0 },
    },
    vertexShader: /* glsl */ `
      varying vec2 vUv;
      varying vec3 vViewDir;
      void main() {
        vUv = uv;
        vec4 worldPos = modelMatrix * vec4(position, 1.0);
        // Local-space approximate view direction for parallax depth inside window
        vViewDir = normalize(cameraPosition - worldPos.xyz);
        gl_Position = projectionMatrix * viewMatrix * worldPos;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float uTime;
      uniform float uSeed;
      uniform vec3 uPrimary;
      uniform vec3 uSecondary;
      uniform vec3 uDeep;
      uniform float uHover;
      varying vec2 vUv;
      varying vec3 vViewDir;

      float hash(vec2 p) {
        return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
      }

      float noise(vec2 p) {
        vec2 i = floor(p);
        vec2 f = fract(p);
        f = f * f * (3.0 - 2.0 * f);
        return mix(
          mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
          mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x),
          f.y
        );
      }

      float fbm(vec2 p) {
        float v = 0.0;
        float a = 0.5;
        for (int i = 0; i < 4; i++) {
          v += a * noise(p);
          p = p * 2.06 + vec2(17.1, 31.7);
          a *= 0.5;
        }
        return v;
      }

      void main() {
        vec2 p = (vUv - 0.5) * 2.0;
        vec2 par = vViewDir.xy;
        float t = uTime * 0.45 + uSeed;

        vec3 col = uDeep;

        // Multi-depth swirling nebula rings with perspective parallax
        for (int i = 1; i <= 4; i++) {
          float depth = float(i) * 0.24;
          vec2 lp = p - par * depth * 0.95;
          float r = length(lp);
          float ang = atan(lp.y, lp.x) + t * (0.45 + 0.16 * float(i)) + (1.6 / (r + 0.35));
          vec2 swirlUv = vec2(cos(ang), sin(ang)) * r * (1.8 + depth * 1.4) + vec2(uSeed, -t * 0.2);
          float cloud = fbm(swirlUv);
          float ring = smoothstep(1.15, 0.12, r) * smoothstep(0.04, 0.38, r);
          float layerWeight = (0.36 / float(i)) * (1.0 + uHover * 0.25);
          col += mix(uPrimary, uSecondary, smoothstep(0.35, 0.8, cloud)) * cloud * ring * layerWeight * 2.2;
        }

        // Deep glowing portal core
        vec2 coreP = p - par * 0.72;
        float coreR = length(coreP);
        float coreGlow = exp(-coreR * coreR * 4.8);
        col += mix(uPrimary, uSecondary, 0.65) * coreGlow * (0.78 + 0.22 * sin(uTime * 2.1 + uSeed));

        // Subtle luminous concentric tunnel rings
        float rings = sin(coreR * 18.0 - uTime * 2.4) * 0.5 + 0.5;
        col += uSecondary * pow(rings, 8.0) * smoothstep(1.05, 0.18, coreR) * 0.18;

        // Parallax starfield motes
        for (int s = 0; s < 2; s++) {
          float sd = 0.35 + float(s) * 0.45;
          vec2 sp = (vUv - par * sd * 0.42) * (14.0 + float(s) * 10.0) + vec2(uSeed * 3.0, uTime * 0.08 * (1.0 + float(s)));
          vec2 cell = floor(sp);
          vec2 f = fract(sp) - 0.5;
          float h = hash(cell + float(s) * 41.0);
          if (h > 0.86) {
            vec2 off = vec2(hash(cell * 2.1) - 0.5, hash(cell * 3.7) - 0.5) * 0.6;
            float d = length(f - off);
            float twinkle = 0.5 + 0.5 * sin(uTime * (2.5 + h * 4.0) + h * 20.0);
            col += uSecondary * smoothstep(0.11, 0.01, d) * twinkle * 0.9;
          }
        }

        // Recessed cardboard shadow around aperture perimeter
        float edge = min(min(vUv.x, 1.0 - vUv.x), min(vUv.y, 1.0 - vUv.y));
        col *= mix(0.45, 1.0, smoothstep(0.0, 0.15, edge));

        // Faint portal edge aura
        col += uPrimary * smoothstep(0.08, 0.0, edge) * (0.28 + uHover * 0.22);

        gl_FragColor = vec4(col, 1.0);
      }
    `,
    depthWrite: true,
    depthTest: true,
  });
}
