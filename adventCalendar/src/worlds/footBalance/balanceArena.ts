import * as THREE from 'three';
import { Sky } from 'three/examples/jsm/objects/Sky.js';
import { BalanceTextureSet } from './balanceTextures';

export const BEAM_TOP_Y = 0.52;
export const PLAYER_STAND_X = 1.44;
export const FOOT_SUPPORT_X = 0.86;
export const RAIL_NEUTRAL_Y = 1.12;
export const RAIL_LENGTH = 1.94;
export const HALF_TRACK = 0.9;
export const RAIL_GROOVE_Y = 0.036; // Local Y of groove bottom above rail underside (foot contact plane)
export const BALL_RADIUS = 0.115;

interface TorchRig {
  flameMesh: THREE.Mesh;
  light: THREE.PointLight;
  baseIntensity: number;
  phase: number;
}

interface FlagRig {
  mesh: THREE.Mesh;
  basePositions: Float32Array;
  phase: number;
}

export interface BalanceArenaHandle {
  readonly railGroup: THREE.Group;
  readonly ballMesh: THREE.Mesh;
  readonly railLeftWarningMat: THREE.MeshStandardMaterial;
  readonly railRightWarningMat: THREE.MeshStandardMaterial;
  readonly envRenderTarget: THREE.WebGLRenderTarget;
  update(elapsed: number, dt: number, gustStrength: number, cameraPos: THREE.Vector3): void;
}

function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Smooth heightfield for the elevated sandy Survivor challenge spit sloping into the lagoon */
export function getBeachHeight(x: number, z: number): number {
  // Elliptical sandy challenge arena centered at (0, 0.3)
  const ex = x / 7.8;
  const ez = (z - 0.65) / 5.4;
  const r = Math.hypot(ex, ez);

  // Flat central sandbar stage so beams and players sit on crisp level sand at y = 0
  if (r <= 0.62) {
    const ripple = Math.sin(x * 1.4 + z * 0.9) * 0.008;
    return ripple * Math.max(0, (r - 0.35) / 0.27);
  }

  // Smooth beach berm tapering gently down into shallow turquoise lagoon water (water at y = -0.34)
  const t = Math.min(1, (r - 0.62) / 0.85);
  const smooth = t * t * (3 - 2 * t);
  const dunes =
    Math.sin(x * 0.42 + 0.7) * Math.cos(z * 0.38 - 0.5) * 0.08 * (1 - smooth * 0.7);
  // Slightly higher sand dune ridge behind camera (+Z) so camera sees natural shoreline behind arena (-Z)
  const southLift = z > 1.8 ? Math.min(0.42, (z - 1.8) * 0.065) * Math.max(0, 1 - Math.abs(x) / 14) : 0;
  return -smooth * 1.12 + dunes + southLift;
}

/** Create curved tapered palm trunk geometry */
function createPalmTrunkGeo(height: number, leanX: number, leanZ: number): THREE.BufferGeometry {
  const pts: THREE.Vector3[] = [];
  for (let i = 0; i <= 7; i++) {
    const t = i / 7;
    const curve = Math.sin(t * Math.PI * 0.65);
    pts.push(new THREE.Vector3(leanX * t * t + leanX * 0.15 * curve, t * height, leanZ * t * t));
  }
  const spline = new THREE.CatmullRomCurve3(pts);
  const tubSegs = 18;
  const radSegs = 10;
  const frames = spline.computeFrenetFrames(tubSegs, false);

  const positions = new Float32Array((tubSegs + 1) * (radSegs + 1) * 3);
  const uvs = new Float32Array((tubSegs + 1) * (radSegs + 1) * 2);
  const indices: number[] = [];
  const p = new THREE.Vector3();

  let vi = 0;
  let ui = 0;
  for (let i = 0; i <= tubSegs; i++) {
    const t = i / tubSegs;
    spline.getPointAt(t, p);
    const r = THREE.MathUtils.lerp(0.24, 0.105, Math.pow(t, 0.7)) + 0.09 * Math.pow(1 - t, 4);
    const n = frames.normals[i];
    const b = frames.binormals[i];
    for (let j = 0; j <= radSegs; j++) {
      const s = j / radSegs;
      const a = s * Math.PI * 2;
      const ca = Math.cos(a);
      const sa = Math.sin(a);
      positions[vi++] = p.x + r * (ca * n.x + sa * b.x);
      positions[vi++] = p.y + r * (ca * n.y + sa * b.y);
      positions[vi++] = p.z + r * (ca * n.z + sa * b.z);
      uvs[ui++] = s;
      uvs[ui++] = t * 4.2;
    }
  }
  const stride = radSegs + 1;
  for (let i = 0; i < tubSegs; i++) {
    for (let j = 0; j < radSegs; j++) {
      const a = i * stride + j;
      const d = (i + 1) * stride + j;
      const c = (i + 1) * stride + (j + 1);
      const e = i * stride + (j + 1);
      indices.push(a, d, e, d, c, e);
    }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geo.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

/** Arched, V-folded realistic coconut palm frond geometry */
function createPalmFrondGeo(length: number, width: number, droop: number): THREE.BufferGeometry {
  const geo = new THREE.PlaneGeometry(width, length, 4, 10);
  geo.translate(0, length * 0.5, 0);
  const pos = geo.attributes.position as THREE.BufferAttribute;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const t = y / length;
    const xNorm = Math.abs(x) / (width * 0.5 || 1);
    const reachZ = length * (t * 0.92 - 0.08 * t * t);
    const archY = Math.sin(t * Math.PI * 0.72) * (length * 0.24) - droop * t * t * length * 0.44;
    const vDrop = -xNorm * width * 0.16 * (0.35 + 0.65 * Math.sin(t * Math.PI));
    pos.setXYZ(i, x, archY + vDrop, reachZ);
  }
  geo.computeVertexNormals();
  return geo;
}

/** Carved shallow U-channel wooden balance rail cross-section extruded along X */
function createGroovedRailGeometry(length: number): THREE.BufferGeometry {
  // Cross section in YZ plane (z = width, y = height above foot contact underside)
  const hw = 0.076;
  const outerH = 0.058;
  const grooveH = RAIL_GROOVE_Y; // 0.036
  const innerW = 0.048;

  const shape = new THREE.Shape();
  shape.moveTo(-hw, 0);
  shape.lineTo(hw, 0);
  shape.lineTo(hw, outerH);
  shape.lineTo(innerW, outerH);
  // Concave cradle trough for the rolling ball
  shape.quadraticCurveTo(0, grooveH - 0.008, -innerW, outerH);
  shape.lineTo(-hw, outerH);
  shape.closePath();

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: length,
    bevelEnabled: true,
    bevelThickness: 0.012,
    bevelSize: 0.006,
    bevelSegments: 2,
    curveSegments: 10,
  });

  // Rotate so extrusion depth runs along X from -length/2 to +length/2, and cross-section sits in YZ!
  geo.rotateY(Math.PI * 0.5);
  geo.translate(-length * 0.5, 0, 0);

  // Remap UVs cleanly so U runs 0..1 along length (-length/2..+length/2) and V runs across width/height
  const pos = geo.attributes.position as THREE.BufferAttribute;
  const uv = geo.attributes.uv as THREE.BufferAttribute;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const z = pos.getZ(i);
    const u = THREE.MathUtils.clamp((x + length * 0.5) / length, 0, 1);
    const v = THREE.MathUtils.clamp((z + hw) / (hw * 2), 0, 1);
    uv.setXY(i, u, v);
  }
  uv.needsUpdate = true;
  geo.computeVertexNormals();
  return geo;
}

/** Build a realistic hemp rope lashing collar around timber beam joints */
function createRopeLashing(
  radius: number,
  turns: number,
  ropeMat: THREE.MeshStandardMaterial,
): THREE.Group {
  const grp = new THREE.Group();
  for (let i = 0; i < turns; i++) {
    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(radius, 0.013, 8, 20),
      ropeMat,
    );
    ring.rotation.x = Math.PI * 0.5 + (i % 2 === 0 ? 0.12 : -0.12);
    ring.position.y = (i - (turns - 1) * 0.5) * 0.022;
    ring.castShadow = true;
    grp.add(ring);
  }
  return grp;
}

/** Build the complete golden-hour Fiji Survivor Foot-Balance Beam Arena */
export function buildBalanceArena(
  scene: THREE.Scene,
  renderer: THREE.WebGLRenderer,
  textures: BalanceTextureSet,
): BalanceArenaHandle {
  const rand = mulberry32(5052026);
  const timeUniform = { value: 0 };
  const gustUniform = { value: 0 };

  // =========================================================================
  // 1. GOLDEN-HOUR PREETHAM ATMOSPHERIC SKY, CLOUDS, SUN & PMREM IBL
  // =========================================================================
  const sky = new Sky();
  sky.scale.setScalar(450);
  scene.add(sky);

  const skyU = sky.material.uniforms;
  skyU['turbidity'].value = 4.2;
  skyU['rayleigh'].value = 2.65;
  skyU['mieCoefficient'].value = 0.0052;
  skyU['mieDirectionalG'].value = 0.88;

  // Radiant golden late-afternoon Pacific sun sitting low over the ocean behind/right of the challenge arena
  const sunElevDeg = 11.5;
  const sunAzimDeg = 166;
  const phi = THREE.MathUtils.degToRad(90 - sunElevDeg);
  const theta = THREE.MathUtils.degToRad(sunAzimDeg);
  const sunDir = new THREE.Vector3().setFromSphericalCoords(1, phi, theta).normalize();
  skyU['sunPosition'].value.copy(sunDir);

  scene.fog = new THREE.FogExp2('#e4c8a8', 0.0052);

  // Bake physically-based environment reflection cubemap from Sky + warm coral beach bounce
  const pmrem = new THREE.PMREMGenerator(renderer);
  pmrem.compileEquirectangularShader();
  const envScene = new THREE.Scene();
  const envSky = new Sky();
  envSky.scale.setScalar(100);
  envSky.material.uniforms['turbidity'].value = 4.2;
  envSky.material.uniforms['rayleigh'].value = 2.65;
  envSky.material.uniforms['mieCoefficient'].value = 0.0052;
  envSky.material.uniforms['mieDirectionalG'].value = 0.88;
  envSky.material.uniforms['sunPosition'].value.copy(sunDir);
  envScene.add(envSky);

  const bounceGeo = new THREE.SphereGeometry(50, 16, 10, 0, Math.PI * 2, Math.PI * 0.5, Math.PI * 0.5);
  const bounceMat = new THREE.MeshBasicMaterial({ color: '#5c4b36', side: THREE.BackSide });
  envScene.add(new THREE.Mesh(bounceGeo, bounceMat));

  const envRenderTarget = pmrem.fromScene(envScene, 0.03);
  scene.environment = envRenderTarget.texture;
  scene.environmentIntensity = 0.65;
  bounceGeo.dispose();
  bounceMat.dispose();
  envSky.geometry.dispose();
  (envSky.material as THREE.Material).dispose();
  pmrem.dispose();

  // Golden-hour trade-wind cloud dome
  const cloudMat = new THREE.ShaderMaterial({
    uniforms: {
      uTime: timeUniform,
      uSunDir: { value: sunDir.clone() },
    },
    vertexShader: /* glsl */ `
      varying vec3 vDir;
      void main() {
        vDir = normalize(position);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float uTime;
      uniform vec3 uSunDir;
      varying vec3 vDir;
      float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
      float noise(vec2 p) {
        vec2 i = floor(p); vec2 f = fract(p);
        f = f * f * (3.0 - 2.0 * f);
        return mix(
          mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
          mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x),
          f.y
        );
      }
      float fbm(vec2 p) {
        float v = 0.0; float a = 0.5;
        for (int i = 0; i < 4; i++) { v += a * noise(p); p = p * 2.04 + vec2(11.3, 27.9); a *= 0.5; }
        return v;
      }
      void main() {
        vec3 d = normalize(vDir);
        if (d.y < 0.025) discard;
        vec2 uv = d.xz / (d.y + 0.19) * 1.35 + vec2(uTime * 0.007, uTime * 0.0025);
        float c1 = fbm(uv);
        float c2 = fbm(uv * 2.15 - vec2(uTime * 0.003, 0.0));
        float density = smoothstep(0.47, 0.79, c1 * 0.76 + c2 * 0.28);
        float horizonFade = smoothstep(0.025, 0.22, d.y);
        float alpha = density * horizonFade * 0.76;
        if (alpha < 0.01) discard;
        float sunDot = max(0.0, dot(d, normalize(uSunDir)));
        vec3 shadowCol = vec3(0.56, 0.52, 0.62);
        vec3 litCol = vec3(1.45, 1.18, 0.88);
        float selfLit = smoothstep(0.3, 0.75, c2) * 0.62 + 0.38;
        vec3 col = mix(shadowCol, litCol, selfLit);
        col += vec3(1.65, 1.05, 0.52) * pow(sunDot, 5.0) * (1.0 - density * 0.45) * 0.95;
        gl_FragColor = vec4(col, alpha);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `,
    transparent: true,
    depthWrite: false,
    side: THREE.BackSide,
    fog: false,
    toneMapped: true,
  });
  scene.add(new THREE.Mesh(new THREE.SphereGeometry(290, 32, 18), cloudMat));

  // Warm golden-hour directional sunlight + realistic sky/sand bounce lighting
  const hemiLight = new THREE.HemisphereLight('#ffdcb8', '#68533b', 0.82);
  scene.add(hemiLight);

  const sunLight = new THREE.DirectionalLight('#ffcf96', 2.85);
  sunLight.position.copy(sunDir).multiplyScalar(28);
  sunLight.castShadow = true;
  sunLight.shadow.mapSize.set(2048, 2048);
  sunLight.shadow.camera.near = 6;
  sunLight.shadow.camera.far = 56;
  sunLight.shadow.camera.left = -7.5;
  sunLight.shadow.camera.right = 7.5;
  sunLight.shadow.camera.top = 6.5;
  sunLight.shadow.camera.bottom = -4.5;
  sunLight.shadow.bias = -0.00045;
  sunLight.shadow.normalBias = 0.022;
  scene.add(sunLight);

  // Soft ocean-sky front fill so the players' faces, skin, and balance rail read clearly from camera side!
  const frontFill = new THREE.DirectionalLight('#b9d9f0', 0.92);
  frontFill.position.set(-4.5, 4.8, 9.5);
  scene.add(frontFill);

  // Warm sand bounce light from below
  const sandBounce = new THREE.DirectionalLight('#f2c88d', 0.42);
  sandBounce.position.set(1.5, -2.5, 4.0);
  scene.add(sandBounce);

  // =========================================================================
  // 2. SCULPTED CORAL-SAND PENINSULA & ANIMATED PACIFIC LAGOON WATER
  // =========================================================================
  const sandGeo = new THREE.PlaneGeometry(34, 28, 96, 80);
  sandGeo.rotateX(-Math.PI * 0.5);
  const sPos = sandGeo.attributes.position as THREE.BufferAttribute;
  const sColors = new Float32Array(sPos.count * 3);
  const dryCol = new THREE.Color('#e8d4b0');
  const wetCol = new THREE.Color('#a88c66');
  const subCol = new THREE.Color('#4d8d88');
  const tmpC = new THREE.Color();

  for (let i = 0; i < sPos.count; i++) {
    const x = sPos.getX(i);
    const z = sPos.getZ(i);
    const y = getBeachHeight(x, z);
    sPos.setY(i, y);

    const waterLevel = -0.34;
    const wetBlend = THREE.MathUtils.smoothstep(y, waterLevel + 0.24, waterLevel - 0.04);
    const subBlend = THREE.MathUtils.smoothstep(y, waterLevel - 0.02, waterLevel - 0.45);
    tmpC.copy(dryCol).lerp(wetCol, wetBlend).lerp(subCol, subBlend * 0.72);
    sColors[i * 3] = tmpC.r;
    sColors[i * 3 + 1] = tmpC.g;
    sColors[i * 3 + 2] = tmpC.b;
  }
  sandGeo.setAttribute('color', new THREE.BufferAttribute(sColors, 3));
  sandGeo.computeVertexNormals();

  const sandMat = new THREE.MeshStandardMaterial({
    map: textures.sandAlbedo,
    bumpMap: textures.sandBump,
    bumpScale: 0.025,
    roughnessMap: textures.sandRoughness,
    roughness: 0.9,
    metalness: 0.0,
    vertexColors: true,
  });
  const sandMesh = new THREE.Mesh(sandGeo, sandMat);
  sandMesh.receiveShadow = true;
  scene.add(sandMesh);

  // Physically-inspired custom GLSL Pacific Ocean surface with sparkling sun path & shoreline foam!
  const waterMat = new THREE.ShaderMaterial({
    uniforms: {
      uTime: timeUniform,
      uSunDir: { value: sunDir.clone() },
      uCamPos: { value: new THREE.Vector3(0, 1.8, 5.2) },
    },
    vertexShader: /* glsl */ `
      uniform float uTime;
      varying vec3 vWorldPos;
      void main() {
        vec3 p = position;
        vec4 wp = modelMatrix * vec4(p, 1.0);
        float w1 = sin(wp.x * 0.45 + wp.z * 0.35 + uTime * 1.15) * 0.032;
        float w2 = cos(wp.x * 0.28 - wp.z * 0.58 + uTime * 0.88) * 0.024;
        wp.y += w1 + w2;
        vWorldPos = wp.xyz;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float uTime;
      uniform vec3 uSunDir;
      uniform vec3 uCamPos;
      varying vec3 vWorldPos;

      float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
      float noise(vec2 p) {
        vec2 i = floor(p); vec2 f = fract(p);
        f = f * f * (3.0 - 2.0 * f);
        return mix(
          mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
          mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x),
          f.y
        );
      }

      void main() {
        vec2 p = vWorldPos.xz;
        float t = uTime;

        // Multi-directional ocean swell + fine capillary ripples
        float n1 = noise(p * 0.42 + vec2(t * 0.28, t * 0.16));
        float n2 = noise(p * 1.15 - vec2(t * 0.38, -t * 0.24));
        float n3 = noise(p * 2.8 + vec2(t * 0.52, -t * 0.41));

        float dx = (noise((p + vec2(0.18, 0.0)) * 0.85 + t * 0.32) - n2) * 0.52
                 + (noise((p + vec2(0.08, 0.0)) * 2.4 - t * 0.45) - n3) * 0.24;
        float dz = (noise((p + vec2(0.0, 0.18)) * 0.85 + t * 0.32) - n2) * 0.52
                 + (noise((p + vec2(0.0, 0.08)) * 2.4 - t * 0.45) - n3) * 0.24;
        vec3 N = normalize(vec3(-dx * 0.65, 1.0, -dz * 0.65));

        vec3 V = normalize(uCamPos - vWorldPos);
        vec3 L = normalize(uSunDir);
        vec3 H = normalize(V + L);

        float fresnel = pow(1.0 - max(0.0, dot(N, V)), 4.0);
        fresnel = clamp(0.04 + 0.96 * fresnel, 0.0, 1.0);

        // Distance from sandy arena center for turquoise coral shallows vs deep Pacific blue
        float arenaDist = length(vec2(p.x / 8.5, (p.y - 0.65) / 6.0));
        float shallow = 1.0 - smoothstep(0.85, 2.3, arenaDist);

        vec3 shallowCol = vec3(0.11, 0.52, 0.54);
        vec3 deepCol = vec3(0.04, 0.16, 0.28);
        vec3 waterBody = mix(deepCol, shallowCol, shallow);

        // Sky reflection tint warmed by golden sunset horizon
        vec3 skyRefl = mix(vec3(0.32, 0.54, 0.72), vec3(1.18, 0.78, 0.44), pow(max(0.0, dot(reflect(-V, N), L)), 2.2));
        vec3 col = mix(waterBody, skyRefl, fresnel * 0.78 + 0.14);

        // Sparkling golden sun glitter ribbon across wave facets
        float specTight = pow(max(0.0, dot(N, H)), 180.0) * 3.8;
        float specBroad = pow(max(0.0, dot(N, H)), 24.0) * 0.55;
        col += vec3(1.0, 0.84, 0.56) * (specTight + specBroad);

        // Rhythmic lapping white shoreline foam hugging the sandy spit
        float foamZone = 1.0 - smoothstep(0.82, 1.24, arenaDist);
        float waveLap = sin(arenaDist * 18.0 - t * 2.3 + n1 * 3.2) * 0.5 + 0.5;
        float foam = smoothstep(0.58, 0.86, waveLap * foamZone + foamZone * 0.42 * n2);
        col = mix(col, vec3(0.95, 0.93, 0.88), foam * 0.72);

        // Distance atmospheric horizon blend
        float dist = length(vWorldPos.xz - uCamPos.xz);
        float fogAmt = 1.0 - exp(-pow(dist * 0.0058, 2.0));
        vec3 fogCol = vec3(0.91, 0.78, 0.64);
        col = mix(col, fogCol, clamp(fogAmt, 0.0, 0.92));

        float alpha = clamp(0.76 + (1.0 - shallow) * 0.22 + foam * 0.2, 0.0, 0.98);
        gl_FragColor = vec4(col, alpha);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `,
    transparent: true,
    depthWrite: true,
  });

  const waterGeo = new THREE.PlaneGeometry(360, 360, 120, 120);
  waterGeo.rotateX(-Math.PI * 0.5);
  const waterMesh = new THREE.Mesh(waterGeo, waterMat);
  waterMesh.position.y = -0.34;
  scene.add(waterMesh);

  // Distant atmospheric Fiji volcanic islands silhouetted across the lagoon horizon
  const islandMat = new THREE.MeshStandardMaterial({
    color: '#4c5f63',
    roughness: 0.96,
    metalness: 0.0,
  });
  const islandSpecs: ReadonlyArray<readonly [number, number, number, number, number]> = [
    [-46, -92, 26, 13.5, 14],
    [16, -118, 34, 16.0, 18],
    [68, -86, 22, 10.5, 13],
    [-82, -62, 18, 8.2, 11],
  ];
  for (const [ix, iz, rx, h, rz] of islandSpecs) {
    const iGeo = new THREE.ConeGeometry(1, 1, 18, 4);
    const pos = iGeo.attributes.position as THREE.BufferAttribute;
    for (let k = 0; k < pos.count; k++) {
      const px = pos.getX(k);
      const py = pos.getY(k);
      const pz = pos.getZ(k);
      const ridge = 1 + 0.22 * Math.sin(px * 5.2 + ix) * Math.cos(pz * 4.4 - iz);
      pos.setXYZ(k, px * rx * ridge, (py + 0.5) * h, pz * rz * ridge);
    }
    iGeo.computeVertexNormals();
    const isl = new THREE.Mesh(iGeo, islandMat);
    isl.position.set(ix, -0.7, iz);
    scene.add(isl);
  }

  // =========================================================================
  // 3. SHARED MATERIALS FOR SURVIVOR CHALLENGE TIMBER, ROPE & FOLIAGE
  // =========================================================================
  const timberMat = new THREE.MeshStandardMaterial({
    map: textures.timberAlbedo,
    bumpMap: textures.timberBump,
    bumpScale: 0.022,
    roughnessMap: textures.timberRoughness,
    roughness: 0.86,
    metalness: 0.02,
  });

  const ropeMat = new THREE.MeshStandardMaterial({
    map: textures.ropeAlbedo,
    bumpMap: textures.ropeBump,
    bumpScale: 0.024,
    roughness: 0.94,
    metalness: 0.0,
  });

  const rockMat = new THREE.MeshStandardMaterial({
    map: textures.rockAlbedo,
    bumpMap: textures.rockBump,
    bumpScale: 0.032,
    roughness: 0.88,
    metalness: 0.02,
  });

  // =========================================================================
  // 4. AUTHENTIC SURVIVOR CHALLENGE STANDING BEAMS, GAUGE POSTS & ARCHWAY
  // =========================================================================
  const buildStandingBeam = (xPos: number, accentHex: string) => {
    const grp = new THREE.Group();
    grp.position.set(xPos, 0, 0);

    // Narrow weathered hardwood standing beam (width along X = 0.19m, length along Z = 1.12m, top at BEAM_TOP_Y = 0.52m)
    const beamH = 0.13;
    const beamGeo = new THREE.BoxGeometry(0.19, beamH, 1.12);
    const beam = new THREE.Mesh(beamGeo, timberMat);
    beam.position.set(0, BEAM_TOP_Y - beamH * 0.5, 0);
    beam.castShadow = true;
    beam.receiveShadow = true;
    grp.add(beam);

    // Painted Survivor side trim stripe along the outer face of each standing beam
    const stripeMat = new THREE.MeshStandardMaterial({
      color: accentHex,
      roughness: 0.78,
      metalness: 0.02,
    });
    const stripe = new THREE.Mesh(new THREE.BoxGeometry(0.198, 0.028, 0.86), stripeMat);
    stripe.position.set(0, BEAM_TOP_Y - 0.055, 0);
    grp.add(stripe);

    // Two heavy notched log support pilings sunk into the beach sand + hemp rope lashings
    for (const pz of [-0.36, 0.36]) {
      const piling = new THREE.Mesh(
        new THREE.CylinderGeometry(0.072, 0.088, 0.62, 12),
        timberMat,
      );
      piling.position.set(0, 0.16, pz);
      piling.rotation.z = (rand() - 0.5) * 0.04;
      piling.castShadow = true;
      piling.receiveShadow = true;
      grp.add(piling);

      const lashing = createRopeLashing(0.086, 4, ropeMat);
      lashing.position.set(0, BEAM_TOP_Y - beamH - 0.015, pz);
      grp.add(lashing);
    }

    // Diagonal bracing strut for authentic hand-lashed Survivor carpentry
    const brace = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.04, 0.72, 10), timberMat);
    brace.position.set(0, 0.22, 0);
    brace.rotation.x = 1.05;
    brace.castShadow = true;
    grp.add(brace);

    scene.add(grp);
  };

  buildStandingBeam(-PLAYER_STAND_X, '#d84f34'); // Player 1 (Coral)
  buildStandingBeam(PLAYER_STAND_X, '#1c9693'); // Player 2 (Teal)

  // Subtle carved wooden reference posts behind each foot support point so players can gauge level alignment!
  for (const side of [-1, 1] as const) {
    const postX = side * (FOOT_SUPPORT_X + 0.12);
    const postZ = -0.44;
    const post = new THREE.Mesh(new THREE.CylinderGeometry(0.034, 0.042, 1.56, 10), timberMat);
    post.position.set(postX, 0.72, postZ);
    post.castShadow = true;
    post.receiveShadow = true;
    scene.add(post);

    // Painted neutral-level golden band at RAIL_NEUTRAL_Y
    const bandMat = new THREE.MeshStandardMaterial({
      color: '#ecc36e',
      roughness: 0.65,
      metalness: 0.1,
    });
    const band = new THREE.Mesh(new THREE.CylinderGeometry(0.038, 0.038, 0.042, 12), bandMat);
    band.position.set(postX, RAIL_NEUTRAL_Y, postZ);
    scene.add(band);

    // Rope wrap at top of gauge post
    const topLash = createRopeLashing(0.044, 3, ropeMat);
    topLash.position.set(postX, 1.38, postZ);
    scene.add(topLash);
  }

  // Background Survivor Tribal Timber Arch & Fluttering Coral/Teal Pennants
  const flags: FlagRig[] = [];
  const archZ = -2.35;
  const archSpanX = 3.25;
  const archH = 3.55;

  for (const side of [-1, 1] as const) {
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.105, archH + 0.5, 12), timberMat);
    pole.position.set(side * archSpanX, archH * 0.5 - 0.15, archZ);
    pole.rotation.z = -side * 0.045;
    pole.castShadow = true;
    pole.receiveShadow = true;
    scene.add(pole);

    const lash = createRopeLashing(0.1, 4, ropeMat);
    lash.position.set(side * archSpanX * 0.96, archH - 0.32, archZ);
    scene.add(lash);

    // Fluttering cloth tribal banner hanging from each arch post
    const flagGeo = new THREE.PlaneGeometry(0.58, 1.42, 6, 14);
    flagGeo.translate(0, -0.71, 0);
    // Taper bottom edge into a classic swallowtail Survivor pennant
    const fPos = flagGeo.attributes.position as THREE.BufferAttribute;
    for (let k = 0; k < fPos.count; k++) {
      const fx = fPos.getX(k);
      const fy = fPos.getY(k);
      const t = Math.abs(fy) / 1.42;
      fPos.setX(k, fx * (1 - t * 0.42));
    }
    flagGeo.computeVertexNormals();
    const flagMat = new THREE.MeshStandardMaterial({
      color: side === -1 ? '#cc4930' : '#1b8a87',
      bumpMap: textures.fabricBump,
      bumpScale: 0.008,
      roughness: 0.85,
      side: THREE.DoubleSide,
    });
    const flagMesh = new THREE.Mesh(flagGeo, flagMat);
    flagMesh.position.set(side * (archSpanX - 0.48), archH - 0.36, archZ + 0.04);
    flagMesh.castShadow = true;
    scene.add(flagMesh);
    flags.push({
      mesh: flagMesh,
      basePositions: new Float32Array(fPos.array as Float32Array),
      phase: side === -1 ? 0.3 : 2.1,
    });
  }

  // Horizontal notched crossbeam linking the two Survivor archway posts
  const crossbeam = new THREE.Mesh(
    new THREE.CylinderGeometry(0.068, 0.072, archSpanX * 2 + 0.9, 12),
    timberMat,
  );
  crossbeam.rotation.z = Math.PI * 0.5;
  crossbeam.position.set(0, archH - 0.32, archZ);
  crossbeam.castShadow = true;
  scene.add(crossbeam);

  // =========================================================================
  // 5. FLICKERING SURVIVOR BAMBOO TIKI TORCHES
  // =========================================================================
  const torches: TorchRig[] = [];
  const torchFlameGeo = new THREE.ConeGeometry(0.085, 0.34, 10, 6, true);
  torchFlameGeo.translate(0, 0.17, 0);

  const torchPositions: ReadonlyArray<readonly [number, number, number]> = [
    [-2.85, 0, -1.15],
    [2.85, 0, -1.15],
    [-3.55, 0, 1.25],
    [3.55, 0, 1.25],
  ];

  for (let i = 0; i < torchPositions.length; i++) {
    const [tx, , tz] = torchPositions[i];
    const groundY = getBeachHeight(tx, tz);
    const poleH = 2.05;

    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.048, poleH, 10), timberMat);
    pole.position.set(tx, groundY + poleH * 0.5 - 0.1, tz);
    pole.castShadow = true;
    scene.add(pole);

    // Woven bamboo torch basket cup
    const cup = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.042, 0.24, 10), ropeMat);
    cup.position.set(tx, groundY + poleH - 0.04, tz);
    cup.castShadow = true;
    scene.add(cup);

    const flamePhase = i * 1.7 + 0.4;
    const flameMat = new THREE.ShaderMaterial({
      uniforms: {
        uTime: timeUniform,
        uPhase: { value: flamePhase },
        uGust: gustUniform,
      },
      vertexShader: /* glsl */ `
        uniform float uTime;
        uniform float uPhase;
        uniform float uGust;
        varying vec2 vUv;
        void main() {
          vUv = uv;
          vec3 p = position;
          float h = clamp(p.y / 0.34, 0.0, 1.0);
          float flick = sin(uTime * 11.5 + uPhase + h * 5.0) * 0.035 * h;
          float flickZ = cos(uTime * 9.2 + uPhase * 1.4 + h * 4.0) * 0.028 * h;
          p.x += flick + uGust * 0.09 * h * h;
          p.z += flickZ;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
        }
      `,
      fragmentShader: /* glsl */ `
        varying vec2 vUv;
        void main() {
          float h = vUv.y;
          vec3 core = vec3(1.5, 1.32, 0.65);
          vec3 mid = vec3(1.35, 0.56, 0.12);
          vec3 tip = vec3(0.85, 0.18, 0.04);
          vec3 col = mix(core, mid, smoothstep(0.05, 0.55, h));
          col = mix(col, tip, smoothstep(0.52, 0.96, h));
          float alpha = (1.0 - smoothstep(0.72, 1.0, h)) * 0.92;
          gl_FragColor = vec4(col, alpha);
        }
      `,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
    });
    const flameMesh = new THREE.Mesh(torchFlameGeo, flameMat);
    flameMesh.position.set(tx, groundY + poleH + 0.04, tz);
    scene.add(flameMesh);

    const baseIntensity = i < 2 ? 2.4 : 1.5;
    const pLight = new THREE.PointLight('#ff9238', baseIntensity, 6.8, 1.7);
    pLight.position.set(tx, groundY + poleH + 0.28, tz);
    scene.add(pLight);

    torches.push({ flameMesh, light: pLight, baseIntensity, phase: flamePhase });
  }

  // =========================================================================
  // 6. COASTAL COCONUT PALMS, VOLCANIC BOULDERS & DRIFTWOOD
  // =========================================================================
  const palmBarkMat = new THREE.MeshStandardMaterial({
    map: textures.palmBarkAlbedo,
    bumpMap: textures.palmBarkBump,
    bumpScale: 0.03,
    roughness: 0.92,
  });

  const palmFrondMat = new THREE.MeshStandardMaterial({
    map: textures.palmFrondAlbedo,
    alphaTest: 0.32,
    roughness: 0.58,
    metalness: 0.0,
    side: THREE.DoubleSide,
  });
  palmFrondMat.customProgramCacheKey = () => 'balance_palm_wind_v1';
  palmFrondMat.onBeforeCompile = (shader) => {
    shader.uniforms.uWindTime = timeUniform;
    shader.uniforms.uGust = gustUniform;
    shader.vertexShader = shader.vertexShader.replace(
      '#include <common>',
      `#include <common>
      uniform float uWindTime;
      uniform float uGust;`,
    );
    shader.vertexShader = shader.vertexShader.replace(
      '#include <begin_vertex>',
      `#include <begin_vertex>
      float w = clamp(uv.y, 0.0, 1.0);
      w = w * w;
      vec3 wpAnchor = (modelMatrix * vec4(0.0, 0.0, 0.0, 1.0)).xyz;
      float ph = uWindTime * 1.65 + wpAnchor.x * 0.35 + wpAnchor.z * 0.27;
      float sway = (sin(ph) * 0.14 + sin(ph * 2.1) * 0.05 + uGust * 0.28) * w;
      transformed.x += sway;
      transformed.y -= abs(sway) * 0.25;`,
    );
  };

  const palmSpecs: ReadonlyArray<readonly [number, number, number, number, number]> = [
    [-5.6, -2.4, 6.4, 1.3, 0.5],
    [-6.9, 0.6, 5.5, 1.1, -0.7],
    [5.8, -2.2, 6.8, -1.45, 0.45],
    [7.2, 0.8, 5.4, -1.1, -0.6],
    [-4.2, -5.0, 5.9, 0.95, 1.0],
    [4.6, -4.8, 6.2, -1.1, 0.9],
  ];

  const frondGeoA = createPalmFrondGeo(2.85, 0.98, 0.58);
  const frondGeoB = createPalmFrondGeo(2.55, 0.9, 0.82);

  for (const [px, pz, ph, leanX, leanZ] of palmSpecs) {
    const py = getBeachHeight(px, pz) - 0.12;
    const palmGrp = new THREE.Group();
    palmGrp.position.set(px, py, pz);

    const trunk = new THREE.Mesh(createPalmTrunkGeo(ph, leanX, leanZ), palmBarkMat);
    trunk.castShadow = true;
    trunk.receiveShadow = true;
    palmGrp.add(trunk);

    const crown = new THREE.Group();
    crown.position.set(leanX, ph, leanZ);
    palmGrp.add(crown);

    const frondCount = 11;
    for (let f = 0; f < frondCount; f++) {
      const ang = (f / frondCount) * Math.PI * 2 + (rand() - 0.5) * 0.24;
      const tier = f % 2 === 0;
      const frond = new THREE.Mesh(tier ? frondGeoA : frondGeoB, palmFrondMat);
      frond.rotation.y = ang;
      frond.rotation.x = tier ? -0.18 + (rand() - 0.5) * 0.12 : 0.14 + (rand() - 0.5) * 0.12;
      frond.castShadow = true;
      crown.add(frond);
    }

    // Small cluster of golden-green coconuts nestled under crown
    const cocoMat = new THREE.MeshStandardMaterial({ color: '#6b532e', roughness: 0.78 });
    for (let c = 0; c < 3; c++) {
      const ca = (c / 3) * Math.PI * 2 + 0.5;
      const coco = new THREE.Mesh(new THREE.SphereGeometry(0.11, 10, 8), cocoMat);
      coco.scale.set(0.88, 1.12, 0.88);
      coco.position.set(Math.cos(ca) * 0.16, -0.14, Math.sin(ca) * 0.16);
      crown.add(coco);
    }

    scene.add(palmGrp);
  }

  // Coastal basalt shore boulders & weathered driftwood
  const boulderSpecs: ReadonlyArray<readonly [number, number, number]> = [
    [-4.8, -1.6, 0.62],
    [-5.3, -1.2, 0.36],
    [4.9, -1.9, 0.72],
    [5.6, -1.3, 0.42],
    [-3.9, -3.5, 0.54],
    [3.8, -3.7, 0.58],
  ];
  for (const [bx, bz, bs] of boulderSpecs) {
    const bGeo = new THREE.IcosahedronGeometry(bs, 2);
    const bp = bGeo.attributes.position as THREE.BufferAttribute;
    for (let k = 0; k < bp.count; k++) {
      const vx = bp.getX(k);
      const vy = bp.getY(k);
      const vz = bp.getZ(k);
      const d = 0.86 + 0.2 * Math.sin(vx * 4.1 + bx) * Math.cos(vz * 3.8 + bz);
      bp.setXYZ(k, vx * d * 1.18, vy * d * 0.66, vz * d);
    }
    bGeo.computeVertexNormals();
    const rock = new THREE.Mesh(bGeo, rockMat);
    rock.position.set(bx, getBeachHeight(bx, bz) + bs * 0.24, bz);
    rock.rotation.y = rand() * Math.PI * 2;
    rock.castShadow = true;
    rock.receiveShadow = true;
    scene.add(rock);
  }

  // =========================================================================
  // 7. HERO SHARED BALANCE RAIL & TEXTURED SURVIVOR CHALLENGE BALL
  // =========================================================================
  const railGroup = new THREE.Group();
  railGroup.position.set(0, RAIL_NEUTRAL_Y, 0);
  scene.add(railGroup);

  const railMat = new THREE.MeshStandardMaterial({
    map: textures.railAlbedo,
    bumpMap: textures.railBump,
    bumpScale: 0.016,
    roughness: 0.58,
    metalness: 0.04,
  });
  const railGeo = createGroovedRailGeometry(RAIL_LENGTH);
  const railMesh = new THREE.Mesh(railGeo, railMat);
  railMesh.castShadow = true;
  railMesh.receiveShadow = true;
  railGroup.add(railMesh);

  // Underside woven leather foot-cradle pads where each player's raised bare foot supports the beam
  const padMat = new THREE.MeshStandardMaterial({
    map: textures.ropeAlbedo,
    bumpMap: textures.ropeBump,
    bumpScale: 0.015,
    color: '#b89468',
    roughness: 0.85,
  });
  for (const side of [-1, 1] as const) {
    const pad = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.016, 0.135), padMat);
    pad.position.set(side * FOOT_SUPPORT_X, -0.008, 0);
    pad.castShadow = true;
    railGroup.add(pad);
  }

  // Subtle carved inlaid warning trim strips near each end that pulse warmly if the ball nears drop-off
  const railLeftWarningMat = new THREE.MeshStandardMaterial({
    color: '#d94d32',
    emissive: '#ff4824',
    emissiveIntensity: 0.0,
    roughness: 0.45,
  });
  const railRightWarningMat = new THREE.MeshStandardMaterial({
    color: '#1b9996',
    emissive: '#ff5228',
    emissiveIntensity: 0.0,
    roughness: 0.45,
  });

  const leftWarnStrip = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.01, 0.158), railLeftWarningMat);
  leftWarnStrip.position.set(-HALF_TRACK + 0.12, 0.022, 0);
  railGroup.add(leftWarnStrip);

  const rightWarnStrip = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.01, 0.158), railRightWarningMat);
  rightWarnStrip.position.set(HALF_TRACK - 0.12, 0.022, 0);
  railGroup.add(rightWarnStrip);

  // Hand-crafted stitched leather & gold-inlaid Survivor Challenge Ball
  const ballMat = new THREE.MeshStandardMaterial({
    map: textures.ballAlbedo,
    bumpMap: textures.ballBump,
    bumpScale: 0.012,
    roughnessMap: textures.ballRoughness,
    roughness: 0.48,
    metalness: 0.08,
  });
  const ballMesh = new THREE.Mesh(new THREE.SphereGeometry(BALL_RADIUS, 36, 28), ballMat);
  ballMesh.castShadow = true;
  ballMesh.receiveShadow = true;
  ballMesh.position.set(0, RAIL_NEUTRAL_Y + RAIL_GROOVE_Y + BALL_RADIUS, 0);
  scene.add(ballMesh);

  // Soft sunlit sea-breeze dust / torch ember motes drifting lazily through the arena
  const moteCount = 65;
  const motePositions = new Float32Array(moteCount * 3);
  const moteBase = new Float32Array(moteCount * 3);
  for (let i = 0; i < moteCount; i++) {
    const mx = (rand() - 0.5) * 11;
    const my = 0.4 + rand() * 3.8;
    const mz = (rand() - 0.5) * 7 - 0.5;
    motePositions[i * 3] = mx;
    motePositions[i * 3 + 1] = my;
    motePositions[i * 3 + 2] = mz;
    moteBase[i * 3] = mx;
    moteBase[i * 3 + 1] = my;
    moteBase[i * 3 + 2] = mz;
  }
  const moteGeo = new THREE.BufferGeometry();
  moteGeo.setAttribute('position', new THREE.BufferAttribute(motePositions, 3));
  const moteMat = new THREE.PointsMaterial({
    color: '#ffe0a8',
    map: textures.softMoteMap,
    size: 0.09,
    transparent: true,
    opacity: 0.48,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });
  scene.add(new THREE.Points(moteGeo, moteMat));

  return {
    railGroup,
    ballMesh,
    railLeftWarningMat,
    railRightWarningMat,
    envRenderTarget,
    update(elapsed: number, _dt: number, gustStrength: number, cameraPos: THREE.Vector3): void {
      timeUniform.value = elapsed;
      gustUniform.value = gustStrength;
      waterMat.uniforms['uCamPos'].value.copy(cameraPos);

      // Animate flickering bamboo tiki torches
      for (const t of torches) {
        const flick =
          0.86 +
          0.16 * Math.sin(elapsed * 10.5 + t.phase) +
          0.09 * Math.sin(elapsed * 23.2 + t.phase * 1.7);
        t.light.intensity = t.baseIntensity * flick;
        t.flameMesh.scale.y = 0.92 + 0.18 * Math.sin(elapsed * 13.0 + t.phase);
      }

      // Animate fluttering Survivor arch pennants reacting dynamically to ocean gusts
      for (const fl of flags) {
        const pos = fl.mesh.geometry.attributes.position as THREE.BufferAttribute;
        const base = fl.basePositions;
        const windAmp = 0.09 + Math.abs(gustStrength) * 0.22;
        for (let i = 0; i < pos.count; i++) {
          const bx = base[i * 3];
          const by = base[i * 3 + 1];
          const bz = base[i * 3 + 2];
          const t = Math.abs(by) / 1.42;
          const wave = Math.sin(elapsed * 4.8 + fl.phase - t * 5.2) * windAmp * t * t;
          const driftX = gustStrength * 0.26 * t * t;
          pos.setXYZ(i, bx + driftX + wave * 0.35, by, bz + wave);
        }
        pos.needsUpdate = true;
        fl.mesh.geometry.computeVertexNormals();
      }

      // Gently drift warm golden sunset motes & torch sparks
      const mp = moteGeo.attributes.position as THREE.BufferAttribute;
      for (let i = 0; i < moteCount; i++) {
        const bx = moteBase[i * 3];
        const by = moteBase[i * 3 + 1];
        const bz = moteBase[i * 3 + 2];
        mp.setXYZ(
          i,
          bx + Math.sin(elapsed * 0.45 + i * 1.3) * 0.45 + gustStrength * 0.4,
          by + ((elapsed * 0.14 + i * 0.19) % 1.4) - 0.5,
          bz + Math.cos(elapsed * 0.38 + i * 0.9) * 0.35,
        );
      }
      mp.needsUpdate = true;
    },
  };
}
