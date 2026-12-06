import * as THREE from 'three';
import { Sky } from 'three/examples/jsm/objects/Sky.js';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import {
  PLAYER_SPAWN_X,
  PLAYER_SPAWN_Z,
  STEPPING_STONE_POINTS,
  TERRAIN_SEGMENTS,
  TERRAIN_SIZE,
  VEGETABLE_LANDMARKS,
  WATER_LEVEL,
  distToNearestLandmark,
  getPathFactor,
  getStreamEdgeDistance,
  getStreamFactor,
  getTerrainHeight,
  getTerrainNormal,
  mulberry32,
  smoothstep,
} from './fijiTerrainMath';
import { FijiTextureSet } from './fijiTextures';

export interface CircleCollider {
  x: number;
  z: number;
  radius: number;
}

interface ButterflyRig {
  group: THREE.Group;
  leftWing: THREE.Mesh;
  rightWing: THREE.Mesh;
  centerX: number;
  centerZ: number;
  baseY: number;
  radiusX: number;
  radiusZ: number;
  speed: number;
  phase: number;
  flapSpeed: number;
}

interface BirdRig {
  group: THREE.Group;
  leftWing: THREE.Mesh;
  rightWing: THREE.Mesh;
  centerX: number;
  centerZ: number;
  altitude: number;
  radius: number;
  speed: number;
  phase: number;
}

export interface FijiLandscapeHandle {
  readonly sunDirection: THREE.Vector3;
  readonly colliders: CircleCollider[];
  readonly envRenderTarget: THREE.WebGLRenderTarget;
  update(elapsed: number, cameraPos: THREE.Vector3): void;
}

/**
 * Safely injects gentle trade-wind vertex sway and warm backlit tropical leaf translucency
 * into Three.js MeshStandardMaterial using world-space traveling breeze waves.
 */
function applyWindSway(
  material: THREE.MeshStandardMaterial,
  timeUniform: { value: number },
  amplitude: number,
  speed: number,
  useUvYWeight: boolean,
  cacheTag: string,
  sunDirUniform?: { value: THREE.Vector3 },
  translucencyStrength = 0.0,
): void {
  material.customProgramCacheKey = () => `fiji_wind_${cacheTag}`;
  material.onBeforeCompile = (shader) => {
    shader.uniforms.uWindTime = timeUniform;
    if (sunDirUniform && translucencyStrength > 0) {
      shader.uniforms.uSunDir = sunDirUniform;
    }
    shader.vertexShader = shader.vertexShader.replace(
      '#include <common>',
      `#include <common>
      uniform float uWindTime;
      ${translucencyStrength > 0 ? 'varying vec3 vFijiWorldPos;' : ''}`,
    );
    const weightExpr = useUvYWeight
      ? 'clamp(uv.y, 0.0, 1.0)'
      : 'clamp(position.y * 0.9, 0.0, 1.0)';
    shader.vertexShader = shader.vertexShader.replace(
      '#include <begin_vertex>',
      `#include <begin_vertex>
      float fijiWeight = ${weightExpr};
      fijiWeight = fijiWeight * fijiWeight;
      #ifdef USE_INSTANCING
        vec3 fijiAnchor = (modelMatrix * instanceMatrix * vec4(0.0, 0.0, 0.0, 1.0)).xyz;
      #else
        vec3 fijiAnchor = (modelMatrix * vec4(position, 1.0)).xyz;
      #endif
      float fijiPhase = uWindTime * ${speed.toFixed(2)} + fijiAnchor.x * 0.24 + fijiAnchor.z * 0.19;
      float fijiGust = sin(fijiPhase) * 0.68 + sin(fijiPhase * 2.13 + fijiAnchor.z * 0.41) * 0.32;
      transformed.x += fijiGust * ${amplitude.toFixed(3)} * fijiWeight;
      transformed.z += cos(fijiPhase * 0.85 + fijiAnchor.x * 0.3) * ${(amplitude * 0.55).toFixed(3)} * fijiWeight;`,
    );
    if (sunDirUniform && translucencyStrength > 0) {
      shader.vertexShader = shader.vertexShader.replace(
        '#include <worldpos_vertex>',
        `#include <worldpos_vertex>
        #ifdef USE_INSTANCING
          vFijiWorldPos = (modelMatrix * instanceMatrix * vec4(transformed, 1.0)).xyz;
        #else
          vFijiWorldPos = (modelMatrix * vec4(transformed, 1.0)).xyz;
        #endif`,
      );
      shader.fragmentShader = shader.fragmentShader.replace(
        '#include <common>',
        `#include <common>
        uniform vec3 uSunDir;
        varying vec3 vFijiWorldPos;`,
      );
      shader.fragmentShader = shader.fragmentShader.replace(
        '#include <emissivemap_fragment>',
        `#include <emissivemap_fragment>
        vec3 fijiView = normalize(cameraPosition - vFijiWorldPos);
        float fijiBack = pow(clamp(dot(fijiView, -normalize(uSunDir)), 0.0, 1.0), 2.8);
        float fijiWrap = 0.22 + 0.78 * fijiBack;
        totalEmissiveRadiance += diffuseColor.rgb * vec3(1.18, 1.04, 0.42) * fijiWrap * ${translucencyStrength.toFixed(3)};`,
      );
    }
  };
}

/** Create a curved tapered tube along a 3D spline with organic radius tapering and optional root flare */
function createTaperedTubeGeo(
  points: THREE.Vector3[],
  tubularSegments: number,
  radialSegments: number,
  radiusStart: number,
  radiusEnd: number,
  flareBase = 0,
  uvRepeatY = 3.0,
): THREE.BufferGeometry {
  const curve = new THREE.CatmullRomCurve3(points);
  const frames = curve.computeFrenetFrames(tubularSegments, false);
  const vertCount = (tubularSegments + 1) * (radialSegments + 1);
  const positions = new Float32Array(vertCount * 3);
  const uvs = new Float32Array(vertCount * 2);
  const indices: number[] = [];

  const pt = new THREE.Vector3();
  const n = new THREE.Vector3();
  const b = new THREE.Vector3();

  let vIdx = 0;
  let uvIdx = 0;
  for (let i = 0; i <= tubularSegments; i++) {
    const t = i / tubularSegments;
    curve.getPointAt(t, pt);
    n.copy(frames.normals[i]);
    b.copy(frames.binormals[i]);

    const baseR = THREE.MathUtils.lerp(radiusStart, radiusEnd, Math.pow(t, 0.78));
    const flare = flareBase > 0 ? flareBase * Math.pow(1 - t, 4.2) : 0;
    const ringR = baseR + flare;

    for (let j = 0; j <= radialSegments; j++) {
      const s = j / radialSegments;
      const theta = s * Math.PI * 2;
      // Subtle organic fluting at root base
      const flute =
        flareBase > 0 ? 1 + 0.16 * Math.pow(1 - t, 2.5) * Math.sin(theta * 5 + t * 2) : 1;
      const r = ringR * flute;
      const cosT = Math.cos(theta);
      const sinT = Math.sin(theta);

      positions[vIdx++] = pt.x + r * (cosT * n.x + sinT * b.x);
      positions[vIdx++] = pt.y + r * (cosT * n.y + sinT * b.y);
      positions[vIdx++] = pt.z + r * (cosT * n.z + sinT * b.z);

      uvs[uvIdx++] = s;
      uvs[uvIdx++] = t * uvRepeatY;
    }
  }

  const stride = radialSegments + 1;
  for (let i = 0; i < tubularSegments; i++) {
    for (let j = 0; j < radialSegments; j++) {
      const a = i * stride + j;
      const d = (i + 1) * stride + j;
      const c = (i + 1) * stride + (j + 1);
      const e = i * stride + (j + 1);
      indices.push(a, d, e);
      indices.push(d, c, e);
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geo.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

/** Create a realistically arched, slightly V-folded coconut palm frond geometry */
function createPalmFrondGeometry(length: number, width: number, droop: number): THREE.BufferGeometry {
  const geo = new THREE.PlaneGeometry(width, length, 4, 10);
  // Shift base petiole to origin, extending along +Y (uv.y = 0 at base, 1 at tip)
  geo.translate(0, length * 0.5, 0);
  const pos = geo.attributes.position as THREE.BufferAttribute;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const t = y / length;
    const xNorm = Math.abs(x) / (width * 0.5 || 1);
    // Outward horizontal reach + natural graceful gravity arch droop
    const reachZ = length * (t * 0.92 - 0.08 * t * t);
    const archY = Math.sin(t * Math.PI * 0.72) * (length * 0.24) - droop * t * t * length * 0.42;
    // Slight realistic inverted-V leaflet fold so leaflets catch dappled skylight
    const vDrop = -xNorm * width * 0.16 * (0.35 + 0.65 * Math.sin(t * Math.PI));
    // Gentle helical twist for realism
    const twist = x * t * 0.06;
    pos.setXYZ(i, x, archY + vDrop + twist, reachZ);
  }
  geo.computeVertexNormals();
  return geo;
}

/** Create a curved radial fern rosette merging 8 arched sword-fern fronds into one draw call */
function createFernRosetteGeometry(frondLen = 1.05, frondW = 0.42, count = 8): THREE.BufferGeometry {
  const parts: THREE.BufferGeometry[] = [];
  for (let i = 0; i < count; i++) {
    const ang = (i / count) * Math.PI * 2 + (i % 2) * 0.19;
    const scale = 0.78 + (i % 3) * 0.16;
    const g = new THREE.PlaneGeometry(frondW * scale, frondLen * scale, 2, 5);
    g.translate(0, frondLen * scale * 0.5, 0);
    const pos = g.attributes.position as THREE.BufferAttribute;
    const droop = 0.55 + (i % 2) * 0.24;
    const lift = 0.48 - (i % 2) * 0.12;
    for (let k = 0; k < pos.count; k++) {
      const x = pos.getX(k);
      const y = pos.getY(k);
      const t = y / (frondLen * scale);
      const reach = y * (0.72 + t * 0.22);
      const ny = y * lift - droop * t * t * frondLen * scale * 0.48 + 0.04;
      const cup = Math.abs(x) * 0.18;
      pos.setXYZ(k, x, ny + cup, reach);
    }
    g.rotateY(ang);
    g.computeVertexNormals();
    parts.push(g);
  }
  const merged = mergeGeometries(parts, false);
  for (const p of parts) p.dispose();
  return merged!;
}

/** Create a curved glossy monstera/taro clump merging 6 broad arching elephant-ear leaves */
function createMonsteraClumpGeometry(): THREE.BufferGeometry {
  const parts: THREE.BufferGeometry[] = [];
  const count = 6;
  for (let i = 0; i < count; i++) {
    const ang = (i / count) * Math.PI * 2 + i * 0.27;
    const s = 0.78 + (i % 3) * 0.18;
    const g = new THREE.PlaneGeometry(0.92 * s, 0.96 * s, 3, 4);
    g.translate(0, 0.48 * s, 0);
    const pos = g.attributes.position as THREE.BufferAttribute;
    for (let k = 0; k < pos.count; k++) {
      const x = pos.getX(k);
      const y = pos.getY(k);
      const t = y / (0.96 * s);
      const xNorm = Math.abs(x) / (0.46 * s);
      const bendZ = t * 0.65 * s + t * t * 0.34 * s;
      const ny = t * 0.92 * s - t * t * 0.32 * s - xNorm * xNorm * 0.08 * s + 0.05;
      pos.setXYZ(k, x, ny, bendZ);
    }
    g.rotateY(ang);
    g.computeVertexNormals();
    const norm = g.attributes.normal as THREE.BufferAttribute;
    for (let k = 0; k < norm.count; k++) {
      const nx = norm.getX(k) * 0.48;
      const ny = norm.getY(k) * 0.48 + 0.72;
      const nz = norm.getZ(k) * 0.48;
      const inv = 1 / Math.hypot(nx, ny, nz);
      norm.setXYZ(k, nx * inv, ny * inv, nz * inv);
    }
    parts.push(g);
  }
  const merged = mergeGeometries(parts, false);
  for (const p of parts) p.dispose();
  return merged!;
}

/** Create a lush multi-crossed tropical hibiscus bush sprig geometry */
function createBushClusterGeometry(): THREE.BufferGeometry {
  const parts: THREE.BufferGeometry[] = [];
  const cards = 5;
  for (let i = 0; i < cards; i++) {
    const ang = (i / cards) * Math.PI + (i % 2) * 0.2;
    const g = new THREE.PlaneGeometry(1.38, 1.18, 2, 3);
    g.translate(0, 0.52, 0);
    const pos = g.attributes.position as THREE.BufferAttribute;
    for (let k = 0; k < pos.count; k++) {
      const x = pos.getX(k);
      const y = pos.getY(k);
      const t = Math.max(0, y / 1.18);
      // Slight bowl flare so foliage catches overhead sky light cleanly
      const bow = (x * x * 0.22 + t * t * 0.2) * (i % 2 === 0 ? 1 : -1);
      pos.setXYZ(k, x, y, bow);
    }
    g.rotateX((i % 2 === 0 ? 1 : -1) * 0.14);
    g.rotateY(ang);
    g.computeVertexNormals();
    parts.push(g);
  }
  const merged = mergeGeometries(parts, false);
  for (const p of parts) p.dispose();
  return merged!;
}

/** Create an airy spherical rainforest leaf-card cluster (not a solid cartoon sphere!) */
function createCanopyPuffGeometry(): THREE.BufferGeometry {
  const parts: THREE.BufferGeometry[] = [];
  const dirs: readonly [number, number, number, number][] = [
    [0, 0.35, 0, 2.7],
    [0.85, 0.1, 0.55, 2.3],
    [-0.85, 0.15, 0.45, 2.3],
    [0.35, -0.05, -0.88, 2.35],
    [-0.55, 0.05, -0.72, 2.2],
    [0, 0.65, 0.2, 2.25],
    [0.65, 0.42, -0.35, 2.1],
    [-0.62, 0.45, 0.18, 2.15],
  ];
  for (let i = 0; i < dirs.length; i++) {
    const [dx, dy, dz, sz] = dirs[i];
    const g = new THREE.PlaneGeometry(sz, sz, 2, 2);
    const pos = g.attributes.position as THREE.BufferAttribute;
    for (let k = 0; k < pos.count; k++) {
      const x = pos.getX(k);
      const y = pos.getY(k);
      pos.setZ(k, -(x * x + y * y) * 0.11);
    }
    // Tilt outward so leaf cards present generous silhouettes from underneath & sides
    g.rotateX(-0.55 + (i % 3) * 0.36);
    g.rotateY((i / dirs.length) * Math.PI * 2 + 0.3);
    g.rotateZ((i % 2 === 0 ? 1 : -1) * 0.25);
    g.translate(dx, dy, dz);
    g.computeVertexNormals();
    parts.push(g);
  }
  const merged = mergeGeometries(parts, false);
  for (const p of parts) p.dispose();
  return merged!;
}

/** Create a realistic 3-blade curved arched 3D grass tuft with dark-root to sunlit-tip vertex colors */
function createGrassTuftGeometry(): THREE.BufferGeometry {
  const parts: THREE.BufferGeometry[] = [];
  const rootCol = new THREE.Color('#182e0f');
  const midCol = new THREE.Color('#396c1f');
  const tipCol = new THREE.Color('#8ec23c');
  const tmpCol = new THREE.Color();

  const bladeSpecs: readonly [number, number, number, number, number, number][] = [
    // [offsetX, offsetZ, yaw, height, width, bend]
    [0.0, 0.0, 0.15, 0.48, 0.036, 0.28],
    [-0.11, 0.07, 1.25, 0.36, 0.032, 0.36],
    [0.12, -0.06, 2.35, 0.44, 0.034, 0.24],
    [-0.07, -0.11, 3.45, 0.32, 0.03, 0.32],
    [0.09, 0.11, 4.55, 0.41, 0.033, 0.3],
    [-0.03, 0.14, 5.6, 0.29, 0.028, 0.4],
  ];

  for (const [ox, oz, yaw, h, w, bend] of bladeSpecs) {
    const segs = 4;
    const g = new THREE.BufferGeometry();
    const verts: number[] = [];
    const colors: number[] = [];
    const indices: number[] = [];

    for (let s = 0; s <= segs; s++) {
      const t = s / segs;
      const halfW = w * 0.5 * (1 - t * t * 0.96);
      const y = h * (t - 0.14 * bend * t * t);
      const z = bend * h * t * t;

      if (t < 0.45) tmpCol.copy(rootCol).lerp(midCol, t / 0.45);
      else tmpCol.copy(midCol).lerp(tipCol, (t - 0.45) / 0.55);

      if (s < segs) {
        verts.push(-halfW, y, z, halfW, y, z);
        colors.push(tmpCol.r, tmpCol.g, tmpCol.b, tmpCol.r, tmpCol.g, tmpCol.b);
      } else {
        // Pointed blade tip vertex
        verts.push(0, y, z);
        colors.push(tmpCol.r, tmpCol.g, tmpCol.b);
      }
    }

    for (let s = 0; s < segs - 1; s++) {
      const i0 = s * 2;
      indices.push(i0, i0 + 1, i0 + 2);
      indices.push(i0 + 1, i0 + 3, i0 + 2);
    }
    const last = (segs - 1) * 2;
    indices.push(last, last + 1, last + 2);

    g.setAttribute('position', new THREE.Float32BufferAttribute(verts, 3));
    g.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
    g.setIndex(indices);
    g.rotateY(yaw);
    g.translate(ox, -0.04, oz);
    g.computeVertexNormals();
    // Tilt grass blade normals upward so blades blend seamlessly with sunlit terrain without dark facets
    const norm = g.attributes.normal as THREE.BufferAttribute;
    for (let k = 0; k < norm.count; k++) {
      const nx = norm.getX(k) * 0.25;
      const ny = norm.getY(k) * 0.25 + 0.94;
      const nz = norm.getZ(k) * 0.25;
      const inv = 1 / Math.hypot(nx, ny, nz);
      norm.setXYZ(k, nx * inv, ny * inv, nz * inv);
    }
    parts.push(g);
  }

  const merged = mergeGeometries(parts, false);
  for (const p of parts) p.dispose();
  return merged!;
}

/** Organic deformed volcanic basalt boulder geometry */
function createBoulderGeometry(seed: number): THREE.BufferGeometry {
  const geo = new THREE.IcosahedronGeometry(1, 2);
  const pos = geo.attributes.position as THREE.BufferAttribute;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const z = pos.getZ(i);
    const n1 = Math.sin(x * 2.7 + seed) * Math.cos(y * 2.3 - seed * 0.7) * Math.sin(z * 2.9 + seed * 1.3);
    const n2 = Math.sin(x * 5.8 - z * 4.2 + seed * 2.1) * 0.08;
    const s = 0.88 + n1 * 0.22 + n2;
    const flatBottom = y < -0.35 ? -0.35 + (y + 0.35) * 0.3 : y;
    pos.setXYZ(i, x * s, flatBottom * s * 0.76, z * s);
  }
  geo.computeVertexNormals();
  return geo;
}

/** Build the complete sunlit Fiji jungle 3D world environment */
export function buildFijiLandscape(
  scene: THREE.Scene,
  renderer: THREE.WebGLRenderer,
  textures: FijiTextureSet,
): FijiLandscapeHandle {
  const rand = mulberry32(3032026);
  const colliders: CircleCollider[] = [];
  const windTime = { value: 0 };

  // =========================================================================
  // 1. PHYSICALLY-BASED ATMOSPHERIC SKY, SUN, CLOUDS & PMREM IBL
  // =========================================================================
  const sky = new Sky();
  sky.scale.setScalar(420);
  scene.add(sky);

  const skyUniforms = sky.material.uniforms;
  skyUniforms['turbidity'].value = 2.5;
  skyUniforms['rayleigh'].value = 2.4;
  skyUniforms['mieCoefficient'].value = 0.0032;
  skyUniforms['mieDirectionalG'].value = 0.92;

  // Radiant golden-hour tropical morning sun low over the open northeastern palm-valley gap
  const sunElevationDeg = 14.5;
  const sunAzimuthDeg = 154; // Shines from north-northeast (+X, -Z) diagonally across the clearing toward spawn!
  const phi = THREE.MathUtils.degToRad(90 - sunElevationDeg);
  const theta = THREE.MathUtils.degToRad(sunAzimuthDeg);
  const sunDirection = new THREE.Vector3().setFromSphericalCoords(1, phi, theta).normalize();
  const sunDirUniform = { value: sunDirection.clone() };
  skyUniforms['sunPosition'].value.copy(sunDirection);

  // Delicate sunlit golden-azure tropical mist giving deep aerial perspective to distant volcanic peaks
  scene.fog = new THREE.FogExp2('#c2dcd8', 0.0068);

  // Bake physically based environment reflection/IBL cubemap from our Sky + lush green jungle bounce
  const pmrem = new THREE.PMREMGenerator(renderer);
  pmrem.compileEquirectangularShader();
  const envScene = new THREE.Scene();
  const envSky = new Sky();
  envSky.scale.setScalar(100);
  envSky.material.uniforms['turbidity'].value = 2.5;
  envSky.material.uniforms['rayleigh'].value = 2.4;
  envSky.material.uniforms['mieCoefficient'].value = 0.0032;
  envSky.material.uniforms['mieDirectionalG'].value = 0.92;
  envSky.material.uniforms['sunPosition'].value.copy(sunDirection);
  envScene.add(envSky);

  const bounceGeo = new THREE.SphereGeometry(50, 16, 10, 0, Math.PI * 2, Math.PI * 0.5, Math.PI * 0.5);
  const bounceMat = new THREE.MeshBasicMaterial({ color: '#1f3b19', side: THREE.BackSide });
  envScene.add(new THREE.Mesh(bounceGeo, bounceMat));

  const envRenderTarget = pmrem.fromScene(envScene, 0.03);
  scene.environment = envRenderTarget.texture;
  scene.environmentIntensity = 0.52;
  bounceGeo.dispose();
  bounceMat.dispose();
  envSky.geometry.dispose();
  (envSky.material as THREE.Material).dispose();
  pmrem.dispose();

  // Animated trade-wind cumulus cloud dome high overhead with golden silver-lining scatter
  const cloudMat = new THREE.ShaderMaterial({
    uniforms: {
      uTime: windTime,
      uSunDir: { value: sunDirection.clone() },
    },
    vertexShader: /* glsl */ `
      varying vec3 vDir;
      void main() {
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vDir = normalize(position);
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float uTime;
      uniform vec3 uSunDir;
      varying vec3 vDir;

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
          p = p * 2.04 + vec2(13.7, 29.1);
          a *= 0.5;
        }
        return v;
      }

      void main() {
        vec3 d = normalize(vDir);
        if (d.y < 0.04) discard;
        vec2 uv = d.xz / (d.y + 0.22) * 1.45;
        uv += vec2(uTime * 0.0085, uTime * 0.0038);
        float c1 = fbm(uv);
        float c2 = fbm(uv * 2.1 - vec2(uTime * 0.004, 0.0));
        float density = smoothstep(0.49, 0.80, c1 * 0.78 + c2 * 0.26);
        float horizonFade = smoothstep(0.04, 0.26, d.y);
        float alpha = density * horizonFade * 0.78;
        if (alpha < 0.01) discard;

        // Warm sunlit cloud tops with cool tropical blue-teal shadowed bellies + golden sun rim
        float sunDot = max(0.0, dot(d, normalize(uSunDir)));
        vec3 shadowCol = vec3(0.42, 0.58, 0.72);
        vec3 litCol = vec3(1.38, 1.28, 1.08);
        float selfLit = smoothstep(0.32, 0.76, c2) * 0.58 + 0.42;
        vec3 col = mix(shadowCol, litCol, selfLit);
        col += vec3(1.5, 1.15, 0.62) * pow(sunDot, 6.0) * (1.0 - density * 0.52) * 0.9;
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
  const cloudDome = new THREE.Mesh(new THREE.SphereGeometry(280, 32, 18), cloudMat);
  scene.add(cloudDome);

  // Subtle glowing warm solar halo disc enhancing golden-hour bloom feel without extra postpass overhead
  const sunHaloMat = new THREE.ShaderMaterial({
    uniforms: {
      uColorCore: { value: new THREE.Color('#fff9e4') },
      uColorHalo: { value: new THREE.Color('#ffc46b') },
    },
    vertexShader: /* glsl */ `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: /* glsl */ `
      uniform vec3 uColorCore;
      uniform vec3 uColorHalo;
      varying vec2 vUv;
      void main() {
        float d = length(vUv - 0.5) * 2.0;
        float core = exp(-d * d * 42.0);
        float halo = exp(-d * d * 4.6) * 0.48;
        float soft = smoothstep(1.0, 0.25, d);
        vec3 col = (uColorCore * core + uColorHalo * halo) * soft;
        gl_FragColor = vec4(col, (core + halo) * soft);
      }
    `,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    fog: false,
  });
  const sunHalo = new THREE.Mesh(new THREE.PlaneGeometry(132, 132), sunHaloMat);
  sunHalo.position.copy(sunDirection).multiplyScalar(255);
  sunHalo.lookAt(0, 0, 0);
  scene.add(sunHalo);

  // =========================================================================
  // 2. MULTI-BOUNCE TROPICAL SUNLIGHT RIG (2048x2048 PCFSoftShadowMap)
  // =========================================================================
  const sunLight = new THREE.DirectionalLight('#ffdb96', 5.4);
  sunLight.position.copy(sunDirection).multiplyScalar(68);
  sunLight.castShadow = true;
  sunLight.shadow.mapSize.set(2048, 2048);
  sunLight.shadow.camera.near = 12;
  sunLight.shadow.camera.far = 148;
  const sBounds = 32;
  sunLight.shadow.camera.left = -sBounds;
  sunLight.shadow.camera.right = sBounds;
  sunLight.shadow.camera.top = sBounds;
  sunLight.shadow.camera.bottom = -sBounds;
  sunLight.shadow.bias = -0.00038;
  sunLight.shadow.normalBias = 0.032;
  sunLight.shadow.radius = 2.4;
  scene.add(sunLight);

  // Crisp turquoise-sky zenith -> deep mossy emerald ground bounce for dramatic dappled contrast
  const hemiLight = new THREE.HemisphereLight('#78c8f0', '#234219', 0.94);
  scene.add(hemiLight);

  // Subtle cool sea-scatter fill light opposite the sun so shadowed bark & bushes retain sculpted relief
  const fillLight = new THREE.DirectionalLight('#7ccad2', 0.48);
  fillLight.position.set(-sunDirection.x * 40, 18, -sunDirection.z * 40);
  scene.add(fillLight);

  // =========================================================================
  // 3. VOLCANIC FIJI VALLEY TERRAIN (Macro splat map + uv1 detail normal map!)
  // =========================================================================
  const terrainGeo = new THREE.PlaneGeometry(TERRAIN_SIZE, TERRAIN_SIZE, TERRAIN_SEGMENTS, TERRAIN_SEGMENTS);
  terrainGeo.rotateX(-Math.PI / 2);

  const tPos = terrainGeo.attributes.position as THREE.BufferAttribute;
  const tUv = terrainGeo.attributes.uv as THREE.BufferAttribute;
  const uv1Arr = new Float32Array(tPos.count * 2);

  for (let i = 0; i < tPos.count; i++) {
    const x = tPos.getX(i);
    const z = tPos.getZ(i);
    tPos.setY(i, getTerrainHeight(x, z));
    uv1Arr[i * 2] = tUv.getX(i) * 42;
    uv1Arr[i * 2 + 1] = tUv.getY(i) * 42;
  }
  terrainGeo.setAttribute('uv1', new THREE.BufferAttribute(uv1Arr, 2));
  terrainGeo.computeVertexNormals();

  const terrainMat = new THREE.MeshStandardMaterial({
    map: textures.terrainAlbedo,
    roughnessMap: textures.terrainRoughness,
    normalMap: textures.terrainDetailNormal,
    normalScale: new THREE.Vector2(0.55, 0.55),
    roughness: 0.96,
    metalness: 0.0,
    envMapIntensity: 0.45,
  });
  const terrainMesh = new THREE.Mesh(terrainGeo, terrainMat);
  terrainMesh.receiveShadow = true;
  scene.add(terrainMesh);

  // =========================================================================
  // 4. ANIMATED TURQUOISE CREEK & SOUTH PACIFIC LAGOON WATER SHADER
  // =========================================================================
  const waterMat = new THREE.ShaderMaterial({
    uniforms: {
      uTime: windTime,
      uSunDir: { value: sunDirection.clone() },
      uFogColor: { value: new THREE.Color('#c2dcd8') },
      uFogDensity: { value: 0.0068 },
    },
    vertexShader: /* glsl */ `
      uniform float uTime;
      varying vec3 vWorldPos;
      void main() {
        vec4 wp = modelMatrix * vec4(position, 1.0);
        // Subtle living surface swell
        wp.y += sin(wp.x * 0.65 + uTime * 1.45) * 0.01 + cos(wp.z * 0.55 - uTime * 1.2) * 0.01;
        vWorldPos = wp.xyz;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float uTime;
      uniform vec3 uSunDir;
      uniform vec3 uFogColor;
      uniform float uFogDensity;
      varying vec3 vWorldPos;

      float waveH(vec2 p, float t) {
        float w = 0.0;
        w += sin(p.x * 1.9 + p.y * 1.2 + t * 1.6) * 0.30;
        w += sin(p.x * -1.5 + p.y * 2.4 - t * 1.9) * 0.22;
        w += sin(p.x * 3.8 + p.y * -2.9 + t * 2.5) * 0.11;
        w += cos(p.x * 5.6 + p.y * 4.4 - t * 2.9) * 0.05;
        return w;
      }

      void main() {
        vec2 p = vWorldPos.xz;
        float e = 0.12;
        // Downstream gentle current flowing south (+Z)
        vec2 flowP = p + vec2(0.0, -uTime * 0.64);
        float hC = waveH(flowP, uTime);
        float hX = waveH(flowP + vec2(e, 0.0), uTime);
        float hZ = waveH(flowP + vec2(0.0, e), uTime);
        vec3 N = normalize(vec3((hC - hX) * 0.19, 1.0, (hC - hZ) * 0.19));

        vec3 V = normalize(cameraPosition - vWorldPos);
        vec3 L = normalize(uSunDir);
        vec3 H = normalize(V + L);

        float ndv = max(0.001, dot(N, V));
        float fresnel = pow(1.0 - ndv, 3.8);
        fresnel = clamp(0.08 + fresnel * 0.82, 0.0, 1.0);

        // Shallow jade-aquamarine jungle creek transitioning into deep Fiji lagoon turquoise
        float distOut = length(vWorldPos.xz);
        float oceanBlend = smoothstep(22.0, 58.0, distOut);
        vec3 creekCol = vec3(0.08, 0.44, 0.42);
        vec3 lagoonCol = vec3(0.03, 0.38, 0.56);
        vec3 waterBody = mix(creekCol, lagoonCol, oceanBlend);

        // Subtle sunlit caustic shimmer on shallow creek water
        float caustic = pow(max(0.0, hC * 0.5 + 0.5), 3.0) * (1.0 - oceanBlend);
        waterBody += vec3(0.11, 0.28, 0.23) * caustic * 0.35;

        // Sky reflection tint (cool tropical azure + warm golden glow near sun azimuth)
        vec3 R = reflect(-V, N);
        float sunAlign = max(0.0, dot(R, L));
        vec3 skyRefl = mix(vec3(0.38, 0.72, 0.84), vec3(0.98, 0.86, 0.62), pow(sunAlign, 3.5) * 0.7);

        vec3 col = mix(waterBody, skyRefl, fresnel * 0.68);

        // Natural soft golden solar water glints (clamped cleanly so distant water never aliases into vertical streaks)
        float dist = length(cameraPosition - vWorldPos);
        float glintFade = 1.0 - smoothstep(14.0, 38.0, dist) * (1.0 - oceanBlend);
        float specBroad = pow(max(0.0, dot(N, H)), 48.0) * 0.36;
        float specCrisp = pow(max(0.0, dot(N, H)), 220.0) * 0.95 * glintFade;
        col += vec3(1.0, 0.9, 0.68) * (specBroad + specCrisp);

        // Subtle exponential mist matching Three.js FogExp2
        float fogFactor = 1.0 - exp(-uFogDensity * uFogDensity * dist * dist);
        col = mix(col, uFogColor, clamp(fogFactor, 0.0, 1.0));

        float alpha = mix(0.66, 0.94, max(fresnel * 0.65, oceanBlend));
        gl_FragColor = vec4(col, alpha);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `,
    transparent: true,
    depthWrite: false,
    toneMapped: true,
  });
  const waterPlane = new THREE.Mesh(new THREE.PlaneGeometry(360, 360, 48, 48), waterMat);
  waterPlane.rotation.x = -Math.PI / 2;
  waterPlane.position.y = WATER_LEVEL;
  waterPlane.renderOrder = 2;
  scene.add(waterPlane);

  // =========================================================================
  // 5. SHARED WIND-ANIMATED FOLIAGE & BARK MATERIALS (with backlit translucency!)
  // =========================================================================
  const palmBarkMat = new THREE.MeshStandardMaterial({
    map: textures.palmBarkMap,
    bumpMap: textures.palmBarkBump,
    bumpScale: 0.09,
    roughness: 0.92,
    metalness: 0.0,
    envMapIntensity: 0.4,
  });

  const hardwoodBarkMat = new THREE.MeshStandardMaterial({
    map: textures.hardwoodBarkMap,
    bumpMap: textures.hardwoodBarkBump,
    bumpScale: 0.11,
    roughness: 0.94,
    metalness: 0.0,
    envMapIntensity: 0.38,
  });

  const palmFrondMat = new THREE.MeshStandardMaterial({
    map: textures.palmFrondMap,
    alphaTest: 0.36,
    side: THREE.DoubleSide,
    roughness: 0.62,
    metalness: 0.0,
    envMapIntensity: 0.36,
  });
  applyWindSway(palmFrondMat, windTime, 0.24, 1.35, true, 'palm_frond', sunDirUniform, 0.62);

  const canopyMat = new THREE.MeshStandardMaterial({
    map: textures.canopyClusterMap,
    alphaTest: 0.4,
    side: THREE.DoubleSide,
    roughness: 0.66,
    metalness: 0.0,
    envMapIntensity: 0.32,
  });
  applyWindSway(canopyMat, windTime, 0.14, 1.15, false, 'canopy', sunDirUniform, 0.45);

  const fernMat = new THREE.MeshStandardMaterial({
    map: textures.fernFrondMap,
    alphaTest: 0.35,
    side: THREE.DoubleSide,
    roughness: 0.62,
    metalness: 0.0,
    envMapIntensity: 0.34,
  });
  applyWindSway(fernMat, windTime, 0.075, 1.7, true, 'fern', sunDirUniform, 0.48);

  const monsteraMat = new THREE.MeshStandardMaterial({
    map: textures.monsteraLeafMap,
    alphaTest: 0.42,
    side: THREE.DoubleSide,
    roughness: 0.5,
    metalness: 0.0,
    envMapIntensity: 0.42,
  });
  applyWindSway(monsteraMat, windTime, 0.06, 1.45, true, 'monstera', sunDirUniform, 0.42);

  const hibiscusFlowerMat = new THREE.MeshStandardMaterial({
    map: textures.hibiscusBushMap,
    alphaTest: 0.38,
    side: THREE.DoubleSide,
    roughness: 0.6,
    metalness: 0.0,
    envMapIntensity: 0.36,
  });
  applyWindSway(hibiscusFlowerMat, windTime, 0.07, 1.55, true, 'hib_flower', sunDirUniform, 0.36);

  const hibiscusPlainMat = new THREE.MeshStandardMaterial({
    map: textures.hibiscusPlainMap,
    alphaTest: 0.38,
    side: THREE.DoubleSide,
    roughness: 0.6,
    metalness: 0.0,
    envMapIntensity: 0.36,
  });
  applyWindSway(hibiscusPlainMat, windTime, 0.07, 1.55, true, 'hib_plain', sunDirUniform, 0.36);

  const rockMat = new THREE.MeshStandardMaterial({
    map: textures.rockMap,
    bumpMap: textures.rockBump,
    bumpScale: 0.08,
    roughness: 0.78,
    metalness: 0.02,
  });

  const lianaMat = new THREE.MeshStandardMaterial({
    color: '#345225',
    roughness: 0.85,
  });

  const coconutMat = new THREE.MeshStandardMaterial({
    color: '#6b5328',
    roughness: 0.52,
  });
  const greenCoconutMat = new THREE.MeshStandardMaterial({
    color: '#6d8a2a',
    roughness: 0.36,
  });

  const mushroomMat = new THREE.MeshStandardMaterial({
    color: '#d9b478',
    roughness: 0.65,
  });

  // Reusable shared geometries
  const frondGeoLong = createPalmFrondGeometry(4.2, 1.62, 1.0);
  const frondGeoMid = createPalmFrondGeometry(3.45, 1.45, 0.72);
  const coconutGeo = new THREE.SphereGeometry(0.15, 10, 8);
  coconutGeo.scale(0.88, 1.15, 0.88);
  const canopyPuffGeo = createCanopyPuffGeometry();
  const fernRosetteGeo = createFernRosetteGeometry(1.08, 0.44, 8);
  const monsteraClumpGeo = createMonsteraClumpGeometry();
  const bushClusterGeo = createBushClusterGeometry();
  const boulderGeos = [createBoulderGeometry(1.1), createBoulderGeometry(4.7), createBoulderGeometry(9.3)];

  // =========================================================================
  // 6. BESPOKE COCONUT PALM BUILDER
  // =========================================================================
  const addCoconutPalm = (
    x: number,
    z: number,
    height: number,
    leanDist: number,
    leanAngle: number,
    castShadow: boolean,
    addCollider: boolean,
  ): void => {
    const y0 = getTerrainHeight(x, z) - 0.55;
    const lx = Math.cos(leanAngle);
    const lz = Math.sin(leanAngle);

    // Classic graceful S-sweep coconut palm trunk silhouette
    const curvePts = [
      new THREE.Vector3(-lx * 0.14, -0.35, -lz * 0.14),
      new THREE.Vector3(lx * leanDist * 0.34, height * 0.28, lz * leanDist * 0.34),
      new THREE.Vector3(lx * leanDist * 0.82, height * 0.66, lz * leanDist * 0.82),
      new THREE.Vector3(lx * leanDist, height, lz * leanDist),
    ];
    const trunkGeo = createTaperedTubeGeo(curvePts, 14, 9, 0.24, 0.125, 0.2, height * 0.55);
    const palmGroup = new THREE.Group();
    palmGroup.position.set(x, y0, z);

    const trunk = new THREE.Mesh(trunkGeo, palmBarkMat);
    trunk.castShadow = castShadow;
    trunk.receiveShadow = true;
    palmGroup.add(trunk);

    const crownPos = curvePts[3];
    const crown = new THREE.Group();
    crown.position.copy(crownPos);
    palmGroup.add(crown);

    // Cluster of glossy coconuts nestled right below the fronds
    const cocoCount = 5 + Math.floor(rand() * 3);
    for (let c = 0; c < cocoCount; c++) {
      const ca = (c / cocoCount) * Math.PI * 2 + rand() * 0.4;
      const cm = new THREE.Mesh(coconutGeo, c % 2 === 0 ? greenCoconutMat : coconutMat);
      cm.position.set(Math.cos(ca) * 0.2, -0.22 - (c % 2) * 0.08, Math.sin(ca) * 0.2);
      crown.add(cm);
    }

    // Two overlapping tiers of arching pinnate palm fronds (13 total)
    const lowerCount = 8;
    const scaleFactor = Math.max(0.75, Math.min(1.22, height / 10.5));
    for (let i = 0; i < lowerCount; i++) {
      const a = (i / lowerCount) * Math.PI * 2 + (rand() - 0.5) * 0.25;
      const f = new THREE.Mesh(frondGeoLong, palmFrondMat);
      f.rotation.y = a;
      f.rotation.x = 0.08 + rand() * 0.22;
      f.rotation.z = (rand() - 0.5) * 0.16;
      f.scale.setScalar(scaleFactor * (0.9 + rand() * 0.22));
      f.castShadow = castShadow;
      f.receiveShadow = true;
      crown.add(f);
    }
    const upperCount = 5;
    for (let i = 0; i < upperCount; i++) {
      const a = (i / upperCount) * Math.PI * 2 + 0.35 + (rand() - 0.5) * 0.22;
      const f = new THREE.Mesh(frondGeoMid, palmFrondMat);
      f.rotation.y = a;
      f.rotation.x = -0.34 - rand() * 0.22;
      f.scale.setScalar(scaleFactor * (0.78 + rand() * 0.18));
      f.castShadow = castShadow;
      crown.add(f);
    }

    scene.add(palmGroup);
    if (addCollider) {
      colliders.push({ x, z, radius: 0.48 });
    }
  };

  // =========================================================================
  // 7. TROPICAL RAIN TREE / HARDWOOD BUILDER
  // =========================================================================
  const addRainTree = (
    x: number,
    z: number,
    height: number,
    trunkRadius: number,
    castShadow: boolean,
    addCollider: boolean,
  ): void => {
    const y0 = getTerrainHeight(x, z) - 0.68;
    const g = new THREE.Group();
    g.position.set(x, y0, z);

    const leanX = (rand() - 0.5) * 1.1;
    const leanZ = (rand() - 0.5) * 1.1;
    const mainPts = [
      new THREE.Vector3(0, 0, 0),
      new THREE.Vector3(leanX * 0.35, height * 0.36, leanZ * 0.35),
      new THREE.Vector3(leanX, height * 0.68, leanZ),
    ];
    const mainTrunk = new THREE.Mesh(
      createTaperedTubeGeo(mainPts, 10, 9, trunkRadius, trunkRadius * 0.54, trunkRadius * 0.65, 2.8),
      hardwoodBarkMat,
    );
    mainTrunk.castShadow = castShadow;
    mainTrunk.receiveShadow = true;
    g.add(mainTrunk);

    const splitOrigin = mainPts[2];
    const branchCount = 4 + (height > 8.5 ? 1 : 0);
    for (let b = 0; b < branchCount; b++) {
      const ang = (b / branchCount) * Math.PI * 2 + rand() * 0.45;
      const spread = height * (0.36 + rand() * 0.2);
      const tipY = height * (0.94 + rand() * 0.22);
      const midPt = new THREE.Vector3(
        splitOrigin.x + Math.cos(ang) * spread * 0.55,
        THREE.MathUtils.lerp(splitOrigin.y, tipY, 0.58),
        splitOrigin.z + Math.sin(ang) * spread * 0.55,
      );
      const tipPt = new THREE.Vector3(
        splitOrigin.x + Math.cos(ang) * spread,
        tipY,
        splitOrigin.z + Math.sin(ang) * spread,
      );
      const limb = new THREE.Mesh(
        createTaperedTubeGeo([splitOrigin, midPt, tipPt], 7, 6, trunkRadius * 0.42, trunkRadius * 0.14, 0, 2.0),
        hardwoodBarkMat,
      );
      limb.castShadow = castShadow;
      g.add(limb);

      // Airy layered rainforest leaf-card puff at each branch tip
      const puff = new THREE.Mesh(canopyPuffGeo, canopyMat);
      puff.position.copy(tipPt);
      puff.position.y += 0.25;
      const ps = (height / 8.0) * (1.05 + rand() * 0.35);
      puff.scale.set(ps * 1.18, ps * 0.85, ps * 1.18);
      puff.rotation.y = rand() * Math.PI * 2;
      puff.castShadow = castShadow;
      puff.receiveShadow = true;
      g.add(puff);

      // Occasional dangling tropical liana vine hanging gently from the bough
      if (castShadow && rand() > 0.45) {
        const vx = midPt.x + (rand() - 0.5) * 0.5;
        const vz = midPt.z + (rand() - 0.5) * 0.5;
        const drop = 2.2 + rand() * 2.8;
        const vinePts = [
          new THREE.Vector3(vx, midPt.y, vz),
          new THREE.Vector3(vx + (rand() - 0.5) * 0.24, midPt.y - drop * 0.5, vz + (rand() - 0.5) * 0.24),
          new THREE.Vector3(vx + (rand() - 0.5) * 0.32, Math.max(1.2, midPt.y - drop), vz + (rand() - 0.5) * 0.32),
        ];
        const vine = new THREE.Mesh(
          new THREE.TubeGeometry(new THREE.CatmullRomCurve3(vinePts), 8, 0.022, 4, false),
          lianaMat,
        );
        g.add(vine);
      }
    }

    // Central upper crown puff uniting the branches
    const crownPuff = new THREE.Mesh(canopyPuffGeo, canopyMat);
    crownPuff.position.set(splitOrigin.x, height * 1.08, splitOrigin.z);
    const cs = (height / 8.0) * 1.35;
    crownPuff.scale.set(cs * 1.22, cs * 0.9, cs * 1.22);
    crownPuff.rotation.y = rand() * Math.PI * 2;
    crownPuff.castShadow = castShadow;
    g.add(crownPuff);

    scene.add(g);
    if (addCollider) {
      colliders.push({ x, z, radius: trunkRadius * 1.28 + 0.16 });
    }
  };

  // =========================================================================
  // 8. BUILD THE 5 HERO VEGETABLE HIDING LANDMARKS (2 BUSHES + 3 TREE NOOKS!)
  // =========================================================================
  const addShelfMushroom = (parent: THREE.Group, x: number, y: number, z: number, rotY: number, scale: number) => {
    const mGeo = new THREE.CylinderGeometry(0.11, 0.03, 0.028, 10, 1, false, 0, Math.PI * 1.25);
    const m = new THREE.Mesh(mGeo, mushroomMat);
    m.position.set(x, y, z);
    m.rotation.y = rotY;
    m.scale.setScalar(scale);
    parent.add(m);
  };

  // --- Landmark 1: CARROT — Hibiscus & Sword-Fern Thicket Bush (-10.8, 4.8) ---
  {
    const lm = VEGETABLE_LANDMARKS[0];
    const gy = getTerrainHeight(lm.x, lm.z);
    const g = new THREE.Group();
    g.position.set(lm.x, gy, lm.z);

    // Note: in Three.js openAngle matches (sin(a), cos(a)) used by visualGroup.rotation.y
    const openDirX = Math.sin(lm.openAngle);
    const openDirZ = Math.cos(lm.openAngle);
    const openAtan = Math.atan2(openDirZ, openDirX);

    // Backing mossy basalt boulder shielding the rear side of the bush directly opposite the peek window
    const rock = new THREE.Mesh(boulderGeos[0], rockMat);
    rock.position.set(-openDirX * 1.35, 0.32, -openDirZ * 1.35);
    rock.scale.set(1.15, 0.78, 0.96);
    rock.rotation.y = 0.8;
    rock.castShadow = true;
    rock.receiveShadow = true;
    g.add(rock);
    colliders.push({
      x: lm.x - openDirX * 1.35,
      z: lm.z - openDirZ * 1.35,
      radius: 0.92,
    });

    const shrubCount = 5;
    for (let i = 0; i < shrubCount; i++) {
      const t = i / (shrubCount - 1); // arc around the back ~260 degrees
      const ang = openAtan + Math.PI * 0.35 + t * Math.PI * 1.3;
      const rad = 0.84 + (i % 2) * 0.14;
      const bush = new THREE.Mesh(bushClusterGeo, i % 2 === 0 ? hibiscusFlowerMat : hibiscusPlainMat);
      bush.position.set(Math.cos(ang) * rad, -0.06, Math.sin(ang) * rad);
      bush.scale.setScalar(0.86 + (i % 2) * 0.18);
      bush.rotation.y = ang;
      bush.castShadow = true;
      bush.receiveShadow = true;
      g.add(bush);
    }

    // Arching sword ferns tucked lower around the rim (including 2 soft parted ferns framing the front peek!)
    for (let i = 0; i < 6; i++) {
      const ang = openAtan + (i < 2 ? (i === 0 ? 0.56 : -0.56) : Math.PI * 0.45 + ((i - 2) / 3) * Math.PI * 1.1);
      const rad = i < 2 ? 0.72 : 0.68;
      const fern = new THREE.Mesh(fernRosetteGeo, fernMat);
      fern.position.set(Math.cos(ang) * rad, 0.0, Math.sin(ang) * rad);
      fern.scale.setScalar(i < 2 ? 0.64 : 0.85);
      fern.rotation.y = ang + 0.4;
      fern.receiveShadow = true;
      g.add(fern);
    }

    // Small mossy dark humus mound cradling the carrot gently
    const mound = new THREE.Mesh(new THREE.SphereGeometry(0.45, 14, 8), hardwoodBarkMat);
    mound.scale.set(1.15, 0.28, 1.05);
    mound.position.set(0, 0.02, 0);
    mound.receiveShadow = true;
    g.add(mound);

    scene.add(g);
  }

  // --- Landmark 2: GOLDEN KABOCHA — Colossal Hero Banyan Buttress Tree Nook (-11.2, -9.0) ---
  {
    const lm = VEGETABLE_LANDMARKS[1];
    const openDirX = Math.sin(lm.openAngle);
    const openDirZ = Math.cos(lm.openAngle);
    // Position colossal central trunk slightly BEHIND the pumpkin so the pumpkin sits nestled in its front root nook!
    const tx = lm.x - openDirX * 1.28;
    const tz = lm.z - openDirZ * 1.28;
    const gy = getTerrainHeight(tx, tz);
    const lmGy = getTerrainHeight(lm.x, lm.z);

    const g = new THREE.Group();
    g.position.set(tx, gy - 0.15, tz);

    const height = 10.6;
    const trunkPts = [
      new THREE.Vector3(0, 0, 0),
      new THREE.Vector3(-0.2, height * 0.35, 0.15),
      new THREE.Vector3(0.15, height * 0.68, -0.1),
    ];
    const trunk = new THREE.Mesh(
      createTaperedTubeGeo(trunkPts, 12, 12, 1.08, 0.68, 0.55, 3.2),
      hardwoodBarkMat,
    );
    trunk.castShadow = true;
    trunk.receiveShadow = true;
    g.add(trunk);

    // 6 massive sweeping mossy buttress roots radiating out from the trunk — two frame the pumpkin's cozy alcove!
    const openAtan = Math.atan2(openDirZ, openDirX);
    const rootAngles = [
      openAtan - 0.48, // Right framing buttress wall around the pumpkin nook
      openAtan + 0.48, // Left framing buttress wall around the pumpkin nook
      openAtan + 1.48,
      openAtan + 2.45,
      openAtan - 2.48,
      openAtan - 1.5,
    ];
    for (let i = 0; i < rootAngles.length; i++) {
      const ra = rootAngles[i];
      const reach = i < 2 ? 2.55 : 2.95;
      const startH = i < 2 ? 2.55 : 2.3;
      const rPts = [
        new THREE.Vector3(Math.cos(ra) * 0.55, startH, Math.sin(ra) * 0.55),
        new THREE.Vector3(Math.cos(ra) * reach * 0.58, startH * 0.42, Math.sin(ra) * reach * 0.58),
        new THREE.Vector3(Math.cos(ra) * reach, -0.1, Math.sin(ra) * reach),
      ];
      const rootGeo = createTaperedTubeGeo(rPts, 10, 7, 0.36, 0.14, 0.08, 2.2);
      const rMesh = new THREE.Mesh(rootGeo, hardwoodBarkMat);
      rMesh.castShadow = true;
      rMesh.receiveShadow = true;
      g.add(rMesh);
    }

    // Mossy root-shelf cushion right underneath the pumpkin inside the alcove
    const cushion = new THREE.Mesh(boulderGeos[1], hardwoodBarkMat);
    cushion.position.set(lm.x - tx, lmGy - (gy - 0.15) + 0.08, lm.z - tz);
    cushion.scale.set(0.56, 0.24, 0.52);
    cushion.receiveShadow = true;
    g.add(cushion);

    // Low framing ferns flanking the buttress alcove lips + hanging aerial roots
    for (const side of [-1, 1]) {
      const fa = openAtan + side * 0.62;
      const f = new THREE.Mesh(fernRosetteGeo, fernMat);
      f.position.set(Math.cos(fa) * 1.92, 0.14, Math.sin(fa) * 1.92);
      f.scale.setScalar(0.86);
      g.add(f);
      addShelfMushroom(g, Math.cos(openAtan + side * 0.4) * 1.05, 1.15 + side * 0.18, Math.sin(openAtan + side * 0.4) * 1.05, openAtan, 1.25);
    }

    // Grand sprawling banyan upper boughs, aerial roots & canopy puffs
    const split = trunkPts[2];
    for (let b = 0; b < 6; b++) {
      const ba = (b / 6) * Math.PI * 2 + 0.2;
      const spread = 4.9 + (b % 2) * 1.2;
      const bPts = [
        split,
        new THREE.Vector3(split.x + Math.cos(ba) * spread * 0.55, height * 0.88, split.z + Math.sin(ba) * spread * 0.55),
        new THREE.Vector3(split.x + Math.cos(ba) * spread, height * 1.05 + (b % 2) * 0.7, split.z + Math.sin(ba) * spread),
      ];
      const limb = new THREE.Mesh(createTaperedTubeGeo(bPts, 8, 7, 0.36, 0.12, 0, 2.5), hardwoodBarkMat);
      limb.castShadow = true;
      g.add(limb);

      const puff = new THREE.Mesh(canopyPuffGeo, canopyMat);
      puff.position.copy(bPts[2]);
      puff.scale.set(2.15, 1.35, 2.15);
      puff.rotation.y = ba;
      puff.castShadow = true;
      g.add(puff);

      // Iconic hanging banyan aerial roots draping down from the wide boughs
      const dropX = bPts[1].x * 1.1;
      const dropZ = bPts[1].z * 1.1;
      const aerialPts = [
        new THREE.Vector3(dropX, bPts[1].y, dropZ),
        new THREE.Vector3(dropX + Math.cos(ba + 1) * 0.25, bPts[1].y * 0.48, dropZ + Math.sin(ba + 1) * 0.25),
        new THREE.Vector3(dropX, Math.abs(Math.atan2(dropZ, dropX) - openAtan) < 0.8 ? 2.4 : 0.0, dropZ),
      ];
      const aerial = new THREE.Mesh(
        new THREE.TubeGeometry(new THREE.CatmullRomCurve3(aerialPts), 10, 0.036, 5, false),
        lianaMat,
      );
      g.add(aerial);
    }

    const topPuff = new THREE.Mesh(canopyPuffGeo, canopyMat);
    topPuff.position.set(0, height * 1.14, 0);
    topPuff.scale.set(2.55, 1.5, 2.55);
    topPuff.castShadow = true;
    g.add(topPuff);

    scene.add(g);
    colliders.push({ x: tx, z: tz, radius: 1.08 });
  }

  // --- Landmark 3: PURPLE-TOP TURNIP — Creekside Taro & Monstera Bush (11.4, 4.1) ---
  {
    const lm = VEGETABLE_LANDMARKS[2];
    const gy = getTerrainHeight(lm.x, lm.z);
    const g = new THREE.Group();
    g.position.set(lm.x, gy, lm.z);

    const openDirX = Math.sin(lm.openAngle);
    const openDirZ = Math.cos(lm.openAngle);
    const openAtan = Math.atan2(openDirZ, openDirX);

    // Mossy creekside volcanic rocks cradling the east back of the taro bush
    const rockBack = new THREE.Mesh(boulderGeos[2], rockMat);
    rockBack.position.set(-openDirX * 1.18, 0.26, -openDirZ * 1.18);
    rockBack.scale.set(1.05, 0.68, 0.92);
    rockBack.castShadow = true;
    rockBack.receiveShadow = true;
    g.add(rockBack);
    colliders.push({ x: lm.x - openDirX * 1.18, z: lm.z - openDirZ * 1.18, radius: 0.86 });

    // Oversized glossy dewy elephant-ear monstera/taro clumps arching over and behind the turnip
    for (let i = 0; i < 6; i++) {
      const t = i / 5;
      const ang = openAtan + Math.PI * 0.34 + t * Math.PI * 1.32;
      const rad = 0.72 + (i % 2) * 0.18;
      const clump = new THREE.Mesh(monsteraClumpGeo, monsteraMat);
      clump.position.set(Math.cos(ang) * rad, -0.04, Math.sin(ang) * rad);
      clump.scale.setScalar(0.95 + (i % 2) * 0.22);
      clump.rotation.y = ang;
      clump.castShadow = true;
      clump.receiveShadow = true;
      g.add(clump);
    }
    // Lower lush sword-fern edge framing the front peek facing the stepping stones
    for (const side of [-1, 1]) {
      const fa = openAtan + side * 0.58;
      const fern = new THREE.Mesh(fernRosetteGeo, fernMat);
      fern.position.set(Math.cos(fa) * 0.78, 0.0, Math.sin(fa) * 0.78);
      fern.scale.setScalar(0.68);
      g.add(fern);
    }

    scene.add(g);
  }

  // --- Landmark 4: HEIRLOOM TOMATO — Elevated Forked Tree Nook (9.6, -10.6, h=1.54m) ---
  {
    const lm = VEGETABLE_LANDMARKS[3];
    const gy = getTerrainHeight(lm.x, lm.z);
    const g = new THREE.Group();
    g.position.set(lm.x, gy, lm.z);

    // Lower sculpted mossy trunk rising cleanly straight into a wide Y-fork cradle right at y = 1.50m
    const basePts = [
      new THREE.Vector3(0.08, -0.22, -0.08),
      new THREE.Vector3(0.04, 0.65, -0.04),
      new THREE.Vector3(0, 1.48, 0),
    ];
    const baseTrunk = new THREE.Mesh(
      createTaperedTubeGeo(basePts, 10, 10, 0.5, 0.44, 0.36, 2.0),
      hardwoodBarkMat,
    );
    baseTrunk.castShadow = true;
    baseTrunk.receiveShadow = true;
    g.add(baseTrunk);

    // Mossy wide bowl-like bark cradle directly supporting the heirloom tomato cluster at y = 1.54m
    const cradle = new THREE.Mesh(boulderGeos[0], hardwoodBarkMat);
    cradle.position.set(0, 1.42, 0);
    cradle.scale.set(0.46, 0.18, 0.46);
    cradle.castShadow = true;
    cradle.receiveShadow = true;
    g.add(cradle);

    // Three crooked mossy main boughs radiating UP & OUT around the fork, leaving the front openAngle sightline wide open!
    const openAtan = Math.atan2(Math.cos(lm.openAngle), Math.sin(lm.openAngle));
    const limbAngles = [openAtan + 1.12, openAtan - 1.12, openAtan + Math.PI];
    for (let i = 0; i < limbAngles.length; i++) {
      const la = limbAngles[i];
      const spread = 2.8 + i * 0.5;
      const topH = 6.6 + (i === 2 ? 1.1 : 0.2);
      const lPts = [
        new THREE.Vector3(Math.cos(la) * 0.22, 1.38, Math.sin(la) * 0.22),
        new THREE.Vector3(Math.cos(la) * 0.95, 2.8, Math.sin(la) * 0.95),
        new THREE.Vector3(Math.cos(la) * spread * 0.72, 4.9, Math.sin(la) * spread * 0.72),
        new THREE.Vector3(Math.cos(la) * spread, topH, Math.sin(la) * spread),
      ];
      const limb = new THREE.Mesh(
        createTaperedTubeGeo(lPts, 12, 8, 0.28, 0.1, 0, 2.6),
        hardwoodBarkMat,
      );
      limb.castShadow = true;
      limb.receiveShadow = true;
      g.add(limb);

      const puff = new THREE.Mesh(canopyPuffGeo, canopyMat);
      puff.position.copy(lPts[3]);
      puff.scale.set(1.85, 1.25, 1.85);
      puff.rotation.y = la;
      puff.castShadow = true;
      g.add(puff);
    }

    // Small epiphytic fern clinging decoratively on the rear lip of the high fork nook!
    const epiFern = new THREE.Mesh(fernRosetteGeo, fernMat);
    epiFern.position.set(Math.cos(openAtan + Math.PI) * 0.42, 1.48, Math.sin(openAtan + Math.PI) * 0.42);
    epiFern.scale.setScalar(0.46);
    epiFern.rotation.z = 0.28;
    g.add(epiFern);

    // Shelf mushrooms stepping up the mossy trunk
    addShelfMushroom(g, Math.cos(openAtan + 0.8) * 0.46, 0.72, Math.sin(openAtan + 0.8) * 0.46, openAtan, 1.0);
    addShelfMushroom(g, Math.cos(openAtan - 0.7) * 0.42, 1.08, Math.sin(openAtan - 0.7) * 0.42, openAtan + 1, 0.82);

    // Fern & hibiscus skirt around trunk base
    const baseFern = new THREE.Mesh(fernRosetteGeo, fernMat);
    baseFern.position.set(-0.62, 0, 0.55);
    baseFern.scale.setScalar(0.8);
    g.add(baseFern);

    scene.add(g);
    colliders.push({ x: lm.x, z: lm.z, radius: 0.68 });
  }

  // --- Landmark 5: CRISP LEEK — Ancient Split-Trunk Hollow Tree Nook (-1.1, -16.0, h=0.92m) ---
  {
    const lm = VEGETABLE_LANDMARKS[4];
    const gy = getTerrainHeight(lm.x, lm.z);
    const g = new THREE.Group();
    g.position.set(lm.x, gy, lm.z);

    // Flared mossy pedestal stump rising cleanly to the hollow alcove ledge at y = 0.90m
    const stump = new THREE.Mesh(
      createTaperedTubeGeo(
        [new THREE.Vector3(0, -0.25, 0), new THREE.Vector3(0, 0.45, 0), new THREE.Vector3(0, 0.92, 0)],
        6,
        10,
        0.74,
        0.64,
        0.38,
        1.4,
      ),
      hardwoodBarkMat,
    );
    stump.castShadow = true;
    stump.receiveShadow = true;
    g.add(stump);

    // Left & right twin gnarled mossy trunks framing the open waist-high hollow nook!
    for (const side of [-1, 1]) {
      const pts = [
        new THREE.Vector3(side * 0.44, 0.78, -0.05),
        new THREE.Vector3(side * 0.58, 1.55, -0.08),
        new THREE.Vector3(side * 0.46, 2.75, -0.14),
        new THREE.Vector3(side * 1.45, 5.4, -0.35 + side * 0.5),
        new THREE.Vector3(side * 2.65, 7.6, -0.6 + side * 0.9),
      ];
      const twin = new THREE.Mesh(
        createTaperedTubeGeo(pts, 14, 8, 0.27, 0.11, 0.08, 3.0),
        hardwoodBarkMat,
      );
      twin.castShadow = true;
      twin.receiveShadow = true;
      g.add(twin);

      const puff = new THREE.Mesh(canopyPuffGeo, canopyMat);
      puff.position.copy(pts[4]);
      puff.scale.set(2.05, 1.35, 2.05);
      puff.rotation.y = side * 1.2;
      puff.castShadow = true;
      g.add(puff);
    }

    // Rear curved dark bark shell forming a genuine hollow cavity behind the crisp white & emerald leeks
    const backShell = new THREE.Mesh(
      createTaperedTubeGeo(
        [
          new THREE.Vector3(0, 0.75, -0.44),
          new THREE.Vector3(0, 1.68, -0.48),
          new THREE.Vector3(0, 2.6, -0.28),
        ],
        8,
        8,
        0.34,
        0.22,
        0,
        1.5,
      ),
      hardwoodBarkMat,
    );
    backShell.scale.set(1.55, 1, 0.65);
    backShell.castShadow = true;
    backShell.receiveShadow = true;
    g.add(backShell);

    // Cozy mossy shelf ledge at y = 0.90m supporting the crisp leeks
    const shelf = new THREE.Mesh(boulderGeos[1], hardwoodBarkMat);
    shelf.position.set(0, 0.85, 0.04);
    shelf.scale.set(0.42, 0.12, 0.36);
    shelf.receiveShadow = true;
    g.add(shelf);

    // Cute shelf mushrooms and draping ferns framing the twin hollow columns
    addShelfMushroom(g, -0.64, 1.28, 0.14, 0.3, 1.15);
    addShelfMushroom(g, 0.62, 1.48, 0.1, -0.4, 0.95);
    const nookFern = new THREE.Mesh(fernRosetteGeo, fernMat);
    nookFern.position.set(0, 2.38, -0.18);
    nookFern.scale.setScalar(0.55);
    nookFern.rotation.x = 0.45;
    g.add(nookFern);

    const centralPuff = new THREE.Mesh(canopyPuffGeo, canopyMat);
    centralPuff.position.set(0, 8.2, -0.4);
    centralPuff.scale.set(2.2, 1.3, 2.2);
    centralPuff.castShadow = true;
    g.add(centralPuff);

    scene.add(g);
    colliders.push({ x: lm.x, z: lm.z - 0.18, radius: 0.85 });
  }

  // =========================================================================
  // 9. COCONUT PALMS & RAIN TREES ACROSS THE FIJI VALLEY & PERIMETER
  // =========================================================================
  // Curated hero leaning coconut palms framing the Arrival Glade vista, golden sun & sparkling stream
  const heroPalms: ReadonlyArray<readonly [number, number, number, number, number]> = [
    // [x, z, height, leanDist, leanAngle]
    [-5.8, 7.8, 10.6, 2.8, 0.25],
    [6.8, 9.6, 11.2, 3.0, 2.65],
    [-9.2, -1.8, 12.0, 3.2, -0.35],
    [6.6, -4.4, 11.8, 2.6, 2.05],
    [13.0, -2.2, 10.4, 2.9, 2.8],
    [-6.6, -14.2, 13.0, 3.1, 0.72],
    [7.2, -15.6, 12.4, 2.8, 2.25],
    [-15.2, 1.6, 12.5, 3.4, -0.15],
    [-14.8, 10.6, 10.9, 2.7, 0.4],
    [15.2, 8.6, 11.8, 3.2, 2.45],
    [-3.6, 16.4, 10.5, 2.4, -1.1],
    [11.4, 14.8, 12.1, 3.3, 2.1],
  ];
  for (const [px, pz, ph, ld, la] of heroPalms) {
    addCoconutPalm(px, pz, ph, ld, la, true, true);
  }

  // Additional wild palms dotting the lush hillsides and distant lagoon shore
  const treeCoords: Array<[number, number]> = heroPalms.map(([x, z]) => [x, z]);
  for (let i = 0; i < 30; i++) {
    const ang = (i / 30) * Math.PI * 2 + (rand() - 0.5) * 0.2;
    const rad = 19.5 + rand() * 21.0;
    const px = Math.cos(ang) * rad;
    const pz = Math.sin(ang) * rad;
    if (getTerrainHeight(px, pz) < 0.35) continue;
    if (distToNearestLandmark(px, pz) < 4.0) continue;
    if (Math.hypot(px - PLAYER_SPAWN_X, pz - PLAYER_SPAWN_Z) < 5.0) continue;
    if (getStreamEdgeDistance(px, pz) < 1.2) continue;
    const close = treeCoords.some(([tx, tz]) => Math.hypot(tx - px, tz - pz) < 3.5);
    if (close) continue;
    treeCoords.push([px, pz]);
    // Lean slightly toward the sunlit clearing center like real phototropic palms
    const toCenter = Math.atan2(-pz, -px) + (rand() - 0.5) * 0.9;
    addCoconutPalm(px, pz, 9.8 + rand() * 5.6, 2.2 + rand() * 2.4, toCenter, rad < 25, rad < 25);
  }

  // Lush broadleaf Fiji rain trees encircling the glade & slopes (leaving central sunlit sky & peak vista open!)
  const rainTrees: ReadonlyArray<readonly [number, number, number, number]> = [
    [-16.2, -5.2, 9.6, 0.58],
    [-15.8, -14.2, 10.8, 0.64],
    [-10.4, -19.2, 10.2, 0.6],
    [15.4, -13.4, 9.8, 0.58],
    [16.8, -4.6, 9.2, 0.52],
    [16.6, 2.4, 9.5, 0.56],
    [-16.4, 7.6, 9.4, 0.55],
    [-10.4, 15.8, 9.0, 0.52],
  ];
  for (const [rx, rz, rh, rr] of rainTrees) {
    addRainTree(rx, rz, rh, rr, true, true);
    treeCoords.push([rx, rz]);
  }

  // Dense outer perimeter rainforest wall clothing the rolling foothills (keep sun notch & lagoon window open!)
  for (let i = 0; i < 32; i++) {
    const ang = (i / 32) * Math.PI * 2 + (rand() - 0.5) * 0.14;
    const dirAngle = Math.atan2(Math.cos(ang), Math.sin(ang));
    // Keep southern-southeastern coastal lagoon window open
    if (Math.abs(dirAngle - 0.34) < 0.38) continue;
    // Keep north-northeast golden morning sun & volcanic spire sightline window open (palms frame it instead!)
    if (Math.abs(dirAngle - 2.65) < 0.52 || Math.abs(dirAngle + 2.95) < 0.32) continue;
    const rad = 25.5 + rand() * 19.0;
    const rx = Math.cos(ang) * rad;
    const rz = Math.sin(ang) * rad;
    const h = getTerrainHeight(rx, rz);
    if (h < 0.6 || h > 16) continue;
    addRainTree(rx, rz, 8.5 + rand() * 4.4, 0.52 + rand() * 0.24, false, false);
  }

  // =========================================================================
  // 10. MOSSY STEPPING STONES, VOLCANIC BOULDERS & FALLEN LOG
  // =========================================================================
  const stoneGeo = new THREE.CylinderGeometry(0.56, 0.64, 0.24, 10);
  const sPos = stoneGeo.attributes.position as THREE.BufferAttribute;
  for (let i = 0; i < sPos.count; i++) {
    const x = sPos.getX(i);
    const z = sPos.getZ(i);
    const wob = 0.88 + 0.16 * Math.sin(Math.atan2(z, x) * 3 + 0.5);
    sPos.setX(i, x * wob);
    sPos.setZ(i, z * wob);
  }
  stoneGeo.computeVertexNormals();

  for (let i = 0; i < STEPPING_STONE_POINTS.length; i++) {
    const [sx, sz] = STEPPING_STONE_POINTS[i];
    const st = new THREE.Mesh(stoneGeo, rockMat);
    const gy = getTerrainHeight(sx, sz);
    st.position.set(sx, Math.max(WATER_LEVEL - 0.01, gy + 0.05), sz);
    st.scale.set(0.88 + (i % 2) * 0.18, 1.0, 0.78 + ((i + 1) % 2) * 0.18);
    st.rotation.y = i * 0.9;
    st.castShadow = true;
    st.receiveShadow = true;
    scene.add(st);
  }

  // Rustic mossy fallen tropical log framing the mid-west fern clearing
  {
    const lx = -6.2;
    const lz = -2.2;
    const ly = getTerrainHeight(lx, lz);
    const logPts = [
      new THREE.Vector3(-1.8, 0.18, -0.6),
      new THREE.Vector3(0, 0.28, 0),
      new THREE.Vector3(1.9, 0.12, 0.45),
    ];
    const logGroup = new THREE.Group();
    logGroup.position.set(lx, ly - 0.08, lz);
    const logMesh = new THREE.Mesh(
      createTaperedTubeGeo(logPts, 10, 9, 0.34, 0.22, 0.06, 2.8),
      hardwoodBarkMat,
    );
    logMesh.castShadow = true;
    logMesh.receiveShadow = true;
    logGroup.add(logMesh);
    addShelfMushroom(logGroup, -0.3, 0.44, 0.24, 0.2, 1.0);
    addShelfMushroom(logGroup, 0.15, 0.42, 0.26, -0.1, 0.78);
    scene.add(logGroup);
    colliders.push({ x: lx, z: lz, radius: 0.72 });
  }

  // Subtle decorative fern cluster partially screening the banyan pumpkin nook from straight at spawn
  {
    const lmP = VEGETABLE_LANDMARKS[1];
    const screenX = lmP.x + 1.55;
    const screenZ = lmP.z + 2.35;
    const screenBush = new THREE.Mesh(bushClusterGeo, hibiscusPlainMat);
    screenBush.position.set(screenX, getTerrainHeight(screenX, screenZ) - 0.14, screenZ);
    screenBush.scale.setScalar(0.82);
    screenBush.rotation.y = 0.6;
    screenBush.castShadow = true;
    screenBush.receiveShadow = true;
    scene.add(screenBush);
  }

  // Mossy basalt boulders along the stream banks, trail bends & hillside rims
  const boulderMatrices: Array<{ geoIdx: number; mat: THREE.Matrix4 }> = [];
  const dummy = new THREE.Object3D();
  const upVec = new THREE.Vector3(0, 1, 0);
  const surfNorm = new THREE.Vector3();
  const tmpQuat = new THREE.Quaternion();

  for (let i = 0; i < 82; i++) {
    const isCreekRock = i < 38;
    let bx = 0;
    let bz = 0;
    if (isCreekRock) {
      bz = -22 + rand() * 44;
      const side = rand() > 0.5 ? 1 : -1;
      const hw = 1.9 + smoothstep(10, 36, bz) * 4.4;
      bx = 4.2 + Math.sin(bz * 0.095 + 0.35) * 2.2 + Math.cos(bz * 0.045) * 0.9 + side * (hw * (0.72 + rand() * 0.68));
      // Keep stepping-stone ford completely open & walkable
      if (Math.abs(bz - 4.6) < 2.2) continue;
    } else {
      const a = rand() * Math.PI * 2;
      const r = 6.5 + rand() * 22.0;
      bx = Math.cos(a) * r;
      bz = Math.sin(a) * r;
      if (getPathFactor(bx, bz) > 0.2) continue;
    }
    if (distToNearestLandmark(bx, bz) < 2.2) continue;
    if (Math.hypot(bx - PLAYER_SPAWN_X, bz - PLAYER_SPAWN_Z) < 4.2) continue;

    const by = getTerrainHeight(bx, bz);
    const sc = isCreekRock ? 0.28 + rand() * 0.55 : 0.45 + rand() * 1.15;
    dummy.position.set(bx, by + sc * 0.02, bz);
    dummy.rotation.set((rand() - 0.5) * 0.4, rand() * Math.PI * 2, (rand() - 0.5) * 0.4);
    dummy.scale.set(sc * (0.85 + rand() * 0.45), sc * (0.58 + rand() * 0.42), sc * (0.82 + rand() * 0.42));
    dummy.updateMatrix();
    boulderMatrices.push({ geoIdx: i % 3, mat: dummy.matrix.clone() });

    if (sc > 0.85 && Math.hypot(bx, bz) < 24) {
      colliders.push({ x: bx, z: bz, radius: sc * 0.72 });
    }
  }
  for (let gIdx = 0; gIdx < 3; gIdx++) {
    const list = boulderMatrices.filter((b) => b.geoIdx === gIdx);
    if (list.length === 0) continue;
    const inst = new THREE.InstancedMesh(boulderGeos[gIdx], rockMat, list.length);
    inst.castShadow = true;
    inst.receiveShadow = true;
    for (let i = 0; i < list.length; i++) {
      inst.setMatrixAt(i, list[i].mat);
    }
    inst.instanceMatrix.needsUpdate = true;
    scene.add(inst);
  }

  // =========================================================================
  // 11. INSTANCED UNDERSTORY: FERNS, MONSTERA/TARO & HIBISCUS BUSHES
  // =========================================================================
  const fernMats: THREE.Matrix4[] = [];
  const monsteraMats: THREE.Matrix4[] = [];
  const hibFlowerMats: THREE.Matrix4[] = [];
  const hibPlainMats: THREE.Matrix4[] = [];

  for (let i = 0; i < 410; i++) {
    const a = rand() * Math.PI * 2;
    const r = Math.pow(rand(), 0.72) * 28.0;
    const fx = Math.cos(a) * r;
    const fz = Math.sin(a) * r;
    const fy = getTerrainHeight(fx, fz);
    if (fy < WATER_LEVEL + 0.22) continue;
    if (getPathFactor(fx, fz) > 0.22) continue;
    if (distToNearestLandmark(fx, fz) < 2.0) continue;
    if (Math.hypot(fx - PLAYER_SPAWN_X, fz - PLAYER_SPAWN_Z) < 3.6) continue;
    const nearStream = getStreamEdgeDistance(fx, fz) < 2.8;

    getTerrainNormal(fx, fz, surfNorm);
    // Only ground bushes & ferns on gently sloped surfaces so no plant ever floats off a ridge!
    if (surfNorm.y < 0.88) continue;

    const slopeSink = -0.1 - (1 - surfNorm.y) * 1.1;
    dummy.position.set(fx, fy + slopeSink, fz);
    tmpQuat.setFromUnitVectors(upVec, surfNorm);
    dummy.quaternion.copy(tmpQuat);
    dummy.rotateY(rand() * Math.PI * 2);

    const pick = rand();
    if (nearStream && pick < 0.54) {
      const s = 0.72 + rand() * 0.56;
      dummy.scale.setScalar(s);
      dummy.updateMatrix();
      monsteraMats.push(dummy.matrix.clone());
    } else if (pick < 0.6) {
      const s = 0.65 + rand() * 0.74;
      dummy.scale.setScalar(s);
      dummy.updateMatrix();
      fernMats.push(dummy.matrix.clone());
    } else if (pick < 0.78) {
      const s = 0.68 + rand() * 0.52;
      dummy.scale.setScalar(s);
      dummy.updateMatrix();
      monsteraMats.push(dummy.matrix.clone());
    } else if (pick < 0.9 && r > 7.5) {
      const s = 0.78 + rand() * 0.55;
      dummy.scale.setScalar(s);
      dummy.updateMatrix();
      hibPlainMats.push(dummy.matrix.clone());
    } else if (r > 7.0) {
      const s = 0.76 + rand() * 0.5;
      dummy.scale.setScalar(s);
      dummy.updateMatrix();
      hibFlowerMats.push(dummy.matrix.clone());
    }
  }

  const spawnFoliageInstances = (
    geo: THREE.BufferGeometry,
    mat: THREE.Material,
    list: THREE.Matrix4[],
    cast: boolean,
  ): void => {
    if (list.length === 0) return;
    const inst = new THREE.InstancedMesh(geo, mat, list.length);
    inst.castShadow = cast;
    inst.receiveShadow = true;
    const tint = new THREE.Color();
    for (let i = 0; i < list.length; i++) {
      inst.setMatrixAt(i, list[i]);
      const v = 0.8 + rand() * 0.3;
      tint.setRGB(v * (0.94 + rand() * 0.12), v, v * (0.88 + rand() * 0.1));
      inst.setColorAt(i, tint);
    }
    inst.instanceMatrix.needsUpdate = true;
    if (inst.instanceColor) inst.instanceColor.needsUpdate = true;
    scene.add(inst);
  };

  spawnFoliageInstances(fernRosetteGeo, fernMat, fernMats, false);
  spawnFoliageInstances(monsteraClumpGeo, monsteraMat, monsteraMats, true);
  spawnFoliageInstances(bushClusterGeo, hibiscusFlowerMat, hibFlowerMats, true);
  spawnFoliageInstances(bushClusterGeo, hibiscusPlainMat, hibPlainMats, true);

  // =========================================================================
  // 12. LUSH WIND-SWAYING INSTANCED 3D GRASS CARPET (~6,500 tufts = ~39,000 blades!)
  // =========================================================================
  const grassGeo = createGrassTuftGeometry();
  const grassMat = new THREE.MeshStandardMaterial({
    vertexColors: true,
    roughness: 0.64,
    metalness: 0.0,
    envMapIntensity: 0.35,
    side: THREE.DoubleSide,
  });
  applyWindSway(grassMat, windTime, 0.135, 2.05, false, 'grass_tuft', sunDirUniform, 0.58);

  const grassTransforms: THREE.Matrix4[] = [];
  const grassColors: THREE.Color[] = [];
  const targetGrass = 6500;
  let attempts = 0;
  while (grassTransforms.length < targetGrass && attempts < targetGrass * 3) {
    attempts++;
    const a = rand() * Math.PI * 2;
    // Densely carpet the walkable Fiji meadow where the player walks up close
    const r = Math.pow(rand(), 0.58) * 28.5;
    const gx = Math.cos(a) * r;
    const gz = Math.sin(a) * r;
    const gy = getTerrainHeight(gx, gz);
    if (gy < WATER_LEVEL + 0.14) continue;
    if (getStreamFactor(gx, gz) > 0.32) continue;
    if (getPathFactor(gx, gz) > 0.42) continue;
    // Leave tiny neat pocket right around ground vegetables so players can spot them clearly
    if (distToNearestLandmark(gx, gz) < 0.82) continue;

    getTerrainNormal(gx, gz, surfNorm);
    if (surfNorm.y < 0.82) continue;

    const edgeFade = 1 - smoothstep(0.14, 0.42, getPathFactor(gx, gz));
    const hScale = (0.52 + rand() * 0.96) * (0.42 + 0.58 * edgeFade);
    const wScale = 0.85 + rand() * 0.68;

    dummy.position.set(gx, gy - 0.02, gz);
    tmpQuat.setFromUnitVectors(upVec, surfNorm);
    dummy.quaternion.copy(tmpQuat);
    dummy.rotateY(rand() * Math.PI * 2);
    dummy.scale.set(wScale, hScale, wScale);
    dummy.updateMatrix();
    grassTransforms.push(dummy.matrix.clone());

    // Organic lush emerald / warm sunlit chartreuse variation
    const warmth = rand();
    const shade = 0.72 + rand() * 0.42;
    grassColors.push(
      new THREE.Color(
        shade * THREE.MathUtils.lerp(0.84, 1.18, warmth),
        shade * THREE.MathUtils.lerp(0.92, 1.08, warmth),
        shade * THREE.MathUtils.lerp(0.74, 0.88, warmth),
      ),
    );
  }

  const grassInst = new THREE.InstancedMesh(grassGeo, grassMat, grassTransforms.length);
  grassInst.receiveShadow = true;
  grassInst.castShadow = false;
  for (let i = 0; i < grassTransforms.length; i++) {
    grassInst.setMatrixAt(i, grassTransforms[i]);
    grassInst.setColorAt(i, grassColors[i]);
  }
  grassInst.instanceMatrix.needsUpdate = true;
  if (grassInst.instanceColor) grassInst.instanceColor.needsUpdate = true;
  scene.add(grassInst);

  // =========================================================================
  // 13. VOLUMETRIC-FEEL SLANTED GOLDEN SUNBEAMS / CREPUSCULAR GOD RAYS
  // =========================================================================
  const rayMat = new THREE.ShaderMaterial({
    uniforms: {
      uTime: windTime,
      uColor: { value: new THREE.Color('#ffdf94') },
    },
    vertexShader: /* glsl */ `
      varying vec2 vUv;
      varying vec3 vNormalW;
      varying vec3 vWorldPos;
      void main() {
        vUv = uv;
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorldPos = wp.xyz;
        vNormalW = normalize(mat3(modelMatrix) * normal);
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float uTime;
      uniform vec3 uColor;
      varying vec2 vUv;
      varying vec3 vNormalW;
      varying vec3 vWorldPos;
      void main() {
        vec3 viewDir = normalize(cameraPosition - vWorldPos);
        // Smooth radial edge attenuation so god rays never show hard cylinder silhouettes
        float edge = pow(abs(dot(normalize(vNormalW), viewDir)), 2.5);
        // Smooth fade near canopy top & ground floor
        float vertFade = smoothstep(0.0, 0.25, vUv.y) * smoothstep(1.0, 0.3, vUv.y);
        // Fade gently when the player walks right through a beam
        float camDist = length(cameraPosition - vWorldPos);
        float nearFade = smoothstep(2.4, 8.0, camDist);
        // Animated dappled foliage streaks shimmering lazily across the shaft
        float dapple = 0.68 + 0.32 * sin(vUv.x * 12.56 + uTime * 0.42 + vWorldPos.x * 0.16)
                            * cos(vUv.x * 6.28 - uTime * 0.28 + vWorldPos.z * 0.16);
        float alpha = edge * vertFade * nearFade * dapple * 0.085;
        gl_FragColor = vec4(uColor, alpha);
      }
    `,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    side: THREE.DoubleSide,
  });

  const rayShaftSpecs: ReadonlyArray<readonly [number, number, number, number]> = [
    // [groundTargetX, groundTargetZ, topRadius, bottomRadius]
    [-2.4, 3.8, 1.7, 4.6],
    [4.4, 1.6, 1.5, 4.2],
    [-8.6, -5.8, 1.4, 3.9], // Kissing the clearing right beside the Banyan buttress nook
    [8.2, -9.8, 1.2, 3.2],  // Gently grazing the Leaning Fork heirloom tomato tree!
    [-1.1, -13.6, 1.4, 3.8], // Highlighting the northern ridge clearing
    [-9.2, 4.2, 1.2, 3.3],   // Grazing the western hibiscus fern thicket
    [1.6, -2.2, 1.9, 5.2],
  ];
  const rayUp = new THREE.Vector3(0, 1, 0);
  const rayQuat = new THREE.Quaternion().setFromUnitVectors(rayUp, sunDirection);
  for (const [rx, rz, rTop, rBot] of rayShaftSpecs) {
    const len = 26;
    const shaftGeo = new THREE.CylinderGeometry(rTop, rBot, len, 18, 1, true);
    const shaft = new THREE.Mesh(shaftGeo, rayMat);
    const gy = getTerrainHeight(rx, rz);
    shaft.quaternion.copy(rayQuat);
    // Place base slightly beneath terrain and stretch upward along sunDirection
    shaft.position.set(rx, gy - 0.5, rz).addScaledVector(sunDirection, len * 0.48);
    shaft.renderOrder = 3;
    scene.add(shaft);
  }

  // =========================================================================
  // 14. DRIFTING GOLDEN SUNLIT POLLEN MOTES, TROPICAL BUTTERFLIES & SOARING BIRDS
  // =========================================================================
  const pollenCount = 280;
  const pollenPos = new Float32Array(pollenCount * 3);
  const pollenSeeds = new Float32Array(pollenCount * 4);
  for (let i = 0; i < pollenCount; i++) {
    const a = rand() * Math.PI * 2;
    const r = Math.pow(rand(), 0.65) * 24;
    const px = Math.cos(a) * r;
    const pz = Math.sin(a) * r;
    const py = getTerrainHeight(px, pz) + 0.5 + rand() * 6.5;
    pollenPos[i * 3] = px;
    pollenPos[i * 3 + 1] = py;
    pollenPos[i * 3 + 2] = pz;
    pollenSeeds[i * 4] = px;
    pollenSeeds[i * 4 + 1] = py;
    pollenSeeds[i * 4 + 2] = pz;
    pollenSeeds[i * 4 + 3] = rand() * Math.PI * 2;
  }
  const pollenGeo = new THREE.BufferGeometry();
  pollenGeo.setAttribute('position', new THREE.BufferAttribute(pollenPos, 3));
  const pollenMat = new THREE.PointsMaterial({
    color: '#fff2c2',
    map: textures.softMoteMap,
    size: 0.14,
    transparent: true,
    opacity: 0.64,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });
  const pollenPoints = new THREE.Points(pollenGeo, pollenMat);
  scene.add(pollenPoints);

  // Iridescent tropical butterflies fluttering over the sunlit glade & creek
  const butterflies: ButterflyRig[] = [];
  const wingShape = new THREE.Shape();
  wingShape.moveTo(0, 0);
  wingShape.bezierCurveTo(0.05, 0.08, 0.11, 0.07, 0.09, 0.01);
  wingShape.bezierCurveTo(0.1, -0.04, 0.05, -0.07, 0, -0.02);
  wingShape.closePath();
  const rightWingGeo = new THREE.ShapeGeometry(wingShape);
  rightWingGeo.rotateX(-Math.PI / 2);
  const leftWingGeo = rightWingGeo.clone();
  leftWingGeo.scale(-1, 1, 1);

  const bColors = ['#3ad0ff', '#ffbe3d', '#4ce3c4', '#ff7b54', '#58b4ff', '#ffd966'];
  for (let i = 0; i < 6; i++) {
    const wMat = new THREE.MeshStandardMaterial({
      color: bColors[i],
      emissive: bColors[i],
      emissiveIntensity: 0.25,
      roughness: 0.3,
      side: THREE.DoubleSide,
    });
    const bGroup = new THREE.Group();
    const lw = new THREE.Mesh(leftWingGeo, wMat);
    const rw = new THREE.Mesh(rightWingGeo, wMat);
    bGroup.add(lw, rw);
    scene.add(bGroup);
    const cx = (i - 2.5) * 4.2;
    const cz = Math.sin(i * 1.9) * 8.5;
    butterflies.push({
      group: bGroup,
      leftWing: lw,
      rightWing: rw,
      centerX: cx,
      centerZ: cz,
      baseY: Math.max(1.2, getTerrainHeight(cx, cz) + 1.35 + (i % 3) * 0.4),
      radiusX: 2.2 + (i % 3) * 1.2,
      radiusZ: 1.8 + ((i + 1) % 3) * 1.1,
      speed: 0.34 + (i % 3) * 0.09,
      phase: i * 1.4,
      flapSpeed: 12.5 + (i % 3) * 2.2,
    });
  }

  // Distant graceful tropical birds wheeling high above the volcanic emerald peaks
  const birds: BirdRig[] = [];
  const birdWingGeo = new THREE.PlaneGeometry(0.95, 0.24);
  birdWingGeo.rotateX(-Math.PI / 2);
  birdWingGeo.translate(0.475, 0, 0);
  const birdLeftGeo = birdWingGeo.clone();
  birdLeftGeo.scale(-1, 1, 1);
  const birdMat = new THREE.MeshBasicMaterial({ color: '#1b2c2d', side: THREE.DoubleSide });

  for (let i = 0; i < 5; i++) {
    const bg = new THREE.Group();
    const lw = new THREE.Mesh(birdLeftGeo, birdMat);
    const rw = new THREE.Mesh(birdWingGeo, birdMat);
    bg.add(lw, rw);
    scene.add(bg);
    birds.push({
      group: bg,
      leftWing: lw,
      rightWing: rw,
      centerX: -6 + (i % 2) * 16,
      centerZ: -38 - (i % 3) * 10,
      altitude: 27 + i * 3.2,
      radius: 14 + i * 3.5,
      speed: 0.14 + i * 0.025,
      phase: i * 1.35,
    });
  }

  return {
    sunDirection,
    colliders,
    envRenderTarget,
    update(elapsed: number, _cameraPos: THREE.Vector3): void {
      windTime.value = elapsed;

      // Drift golden sunlit pollen gently inside the air currents
      const pAttr = pollenGeo.attributes.position as THREE.BufferAttribute;
      for (let i = 0; i < pollenCount; i++) {
        const bx = pollenSeeds[i * 4];
        const by = pollenSeeds[i * 4 + 1];
        const bz = pollenSeeds[i * 4 + 2];
        const ph = pollenSeeds[i * 4 + 3];
        const nx = bx + Math.sin(elapsed * 0.32 + ph) * 0.85;
        const ny = by + Math.sin(elapsed * 0.48 + ph * 1.7) * 0.42;
        const nz = bz + Math.cos(elapsed * 0.27 + ph * 1.3) * 0.85;
        pAttr.setXYZ(i, nx, ny, nz);
      }
      pAttr.needsUpdate = true;

      // Animate iridescent butterflies weaving gentle figure-eight paths
      for (const bf of butterflies) {
        const t = elapsed * bf.speed + bf.phase;
        const nx = bf.centerX + Math.sin(t) * bf.radiusX;
        const nz = bf.centerZ + Math.sin(t * 2) * 0.5 * bf.radiusZ;
        const ny = bf.baseY + Math.sin(t * 3.4) * 0.36;
        const dx = Math.cos(t) * bf.radiusX;
        const dz = Math.cos(t * 2) * bf.radiusZ;
        bf.group.position.set(nx, ny, nz);
        bf.group.rotation.y = Math.atan2(dx, dz);
        const flap = Math.sin(elapsed * bf.flapSpeed + bf.phase) * 0.95;
        bf.leftWing.rotation.z = -flap;
        bf.rightWing.rotation.z = flap;
      }

      // Animate distant soaring tropical birds
      for (const bd of birds) {
        const t = elapsed * bd.speed + bd.phase;
        const nx = bd.centerX + Math.cos(t) * bd.radius;
        const nz = bd.centerZ + Math.sin(t) * bd.radius;
        const ny = bd.altitude + Math.sin(t * 2.1) * 1.4;
        bd.group.position.set(nx, ny, nz);
        bd.group.rotation.y = -t;
        const glide = Math.sin(elapsed * 2.8 + bd.phase * 3) * 0.28 + 0.12;
        bd.leftWing.rotation.z = -glide;
        bd.rightWing.rotation.z = glide;
      }
    },
  };
}
