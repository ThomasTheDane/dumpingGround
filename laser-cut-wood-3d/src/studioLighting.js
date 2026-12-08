/**
 * Photographic Studio Softbox HDR IBL, Directional Key Rig, and Infinite Cyclorama Tabletop.
 *
 * Generates genuine HDR softbox lighting environments via PMREMGenerator and pairs
 * them with an interactive key light synchronized to the wood shader's heightfield
 * soft-shadow raymarcher and a tabletop surface with baked hole/contact occlusion.
 */

import * as THREE from 'three';

export const LIGHTING_PRESETS = {
  studio: {
    label: 'Photo Studio',
    bgHex: '#eae7e2',
    tableHex: '#f1eee9',
    isDark: false,
    keyColor: '#fff6ea',
    keyIntensity: 2.95,
    hemiSky: '#f4f7ff',
    hemiGround: '#d4be9f',
    hemiIntensity: 0.30,
    envIntensity: 0.74,
    exposure: 1.04,
    defaultAzimuth: 36,
    defaultElevation: 50,
    shadowSoftness: 5.8,
    envPanels: [
      // Main overhead softbox
      { pos: [4, 11, 4], rot: [Math.PI / 2, 0, 0], size: [12, 10], color: [3.2, 3.05, 2.85] },
      // Cool opposite fill card
      { pos: [-10, 6, -5], lookAt: [0, 0, 0], size: [12, 8], color: [1.55, 1.65, 1.82] },
      // Subtle warm rim strip
      { pos: [-3, 5, 11], lookAt: [0, 0, 0], size: [14, 3.5], color: [2.1, 1.9, 1.65] },
      // Bright tabletop bounce floor
      { pos: [0, -6, 0], rot: [-Math.PI / 2, 0, 0], size: [26, 26], color: [0.92, 0.89, 0.85] }
    ],
    domeColor: [0.34, 0.34, 0.35]
  },
  gallery: {
    label: 'Warm Gallery',
    bgHex: '#151413',
    tableHex: '#23201d',
    isDark: true,
    keyColor: '#ffe3bf',
    keyIntensity: 3.25,
    hemiSky: '#a8b6cc',
    hemiGround: '#3d2f24',
    hemiIntensity: 0.24,
    envIntensity: 0.56,
    exposure: 1.08,
    defaultAzimuth: 46,
    defaultElevation: 35,
    shadowSoftness: 6.8,
    envPanels: [
      { pos: [7, 9, 6], lookAt: [0, 0, 0], size: [7, 6], color: [4.2, 3.4, 2.5] },
      { pos: [-11, 5, -7], lookAt: [0, 0, 0], size: [9, 6], color: [0.75, 0.88, 1.15] },
      { pos: [-4, 4, 11], lookAt: [0, 0, 0], size: [10, 2.4], color: [1.8, 1.45, 1.1] },
      { pos: [0, -6, 0], rot: [-Math.PI / 2, 0, 0], size: [24, 24], color: [0.14, 0.12, 0.11] }
    ],
    domeColor: [0.06, 0.06, 0.07]
  },
  sunlight: {
    label: 'Golden Window',
    bgHex: '#ded5c7',
    tableHex: '#e4dccc',
    isDark: false,
    keyColor: '#ffd49b',
    keyIntensity: 3.15,
    hemiSky: '#cde0f5',
    hemiGround: '#bfa480',
    hemiIntensity: 0.36,
    envIntensity: 0.78,
    exposure: 1.02,
    defaultAzimuth: 60,
    defaultElevation: 29,
    shadowSoftness: 8.2,
    envPanels: [
      { pos: [10, 7, 5], lookAt: [0, 0, 0], size: [8, 9], color: [4.6, 3.6, 2.3] },
      { pos: [-10, 8, -4], lookAt: [0, 0, 0], size: [14, 10], color: [1.2, 1.45, 1.9] },
      { pos: [0, -6, 0], rot: [-Math.PI / 2, 0, 0], size: [24, 24], color: [0.68, 0.60, 0.50] }
    ],
    domeColor: [0.28, 0.30, 0.36]
  },
  workshop: {
    label: 'Daylight Bench',
    bgHex: '#e0e3e7',
    tableHex: '#e9ebef',
    isDark: false,
    keyColor: '#f8fbff',
    keyIntensity: 2.25,
    hemiSky: '#ffffff',
    hemiGround: '#cbc5bc',
    hemiIntensity: 0.52,
    envIntensity: 1.06,
    exposure: 1.02,
    defaultAzimuth: 20,
    defaultElevation: 65,
    shadowSoftness: 3.4,
    envPanels: [
      { pos: [0, 12, 0], rot: [Math.PI / 2, 0, 0], size: [16, 12], color: [2.8, 2.85, 2.95] },
      { pos: [11, 6, 4], lookAt: [0, 0, 0], size: [10, 7], color: [1.5, 1.52, 1.55] },
      { pos: [-11, 6, -4], lookAt: [0, 0, 0], size: [10, 7], color: [1.5, 1.52, 1.55] },
      { pos: [0, -6, 0], rot: [-Math.PI / 2, 0, 0], size: [26, 26], color: [0.82, 0.83, 0.85] }
    ],
    domeColor: [0.42, 0.43, 0.46]
  }
};

/**
 * Build a genuine HDR PMREM studio environment cubemap from softbox emitter panels.
 */
function buildStudioPMREM(renderer, preset) {
  const pmrem = new THREE.PMREMGenerator(renderer);
  pmrem.compileEquirectangularShader();

  const envScene = new THREE.Scene();
  const [dr, dg, db] = preset.domeColor;
  envScene.background = new THREE.Color().setRGB(dr, dg, db, THREE.LinearSRGBColorSpace);

  // Soft overhead dome bounce shell
  const domeGeo = new THREE.SphereGeometry(28, 24, 16);
  const domeMat = new THREE.MeshBasicMaterial({
    color: new THREE.Color().setRGB(dr, dg, db, THREE.LinearSRGBColorSpace),
    side: THREE.BackSide
  });
  envScene.add(new THREE.Mesh(domeGeo, domeMat));

  const disposables = [domeGeo, domeMat];

  // Add HDR studio softbox panels (values > 1.0 provide authentic studio specular highlights)
  for (const p of preset.envPanels) {
    const geo = new THREE.PlaneGeometry(p.size[0], p.size[1]);
    const mat = new THREE.MeshBasicMaterial({
      color: new THREE.Color().setRGB(p.color[0], p.color[1], p.color[2], THREE.LinearSRGBColorSpace),
      side: THREE.DoubleSide
    });
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.set(p.pos[0], p.pos[1], p.pos[2]);
    if (p.lookAt) {
      mesh.lookAt(p.lookAt[0], p.lookAt[1], p.lookAt[2]);
    } else if (p.rot) {
      mesh.rotation.set(p.rot[0], p.rot[1], p.rot[2]);
    }
    envScene.add(mesh);
    disposables.push(geo, mat);
  }

  const envRT = pmrem.fromScene(envScene, 0.04);
  for (const d of disposables) d.dispose();
  pmrem.dispose();
  return envRT;
}

/**
 * Studio Lighting & Cyclorama Tabletop controller.
 */
export class StudioLightingRig {
  constructor(renderer, scene, sharedWoodUniforms) {
    this.renderer = renderer;
    this.scene = scene;
    this.sharedWoodUniforms = sharedWoodUniforms;
    this.envCache = new Map();
    this.activePresetKey = 'studio';
    this.azimuthDeg = LIGHTING_PRESETS.studio.defaultAzimuth;
    this.elevationDeg = LIGHTING_PRESETS.studio.defaultElevation;
    this.tableEnabled = true;

    // Key light (casts crisp-to-soft 2048x2048 shadow onto tabletop & exploded layers)
    this.keyLight = new THREE.DirectionalLight('#fff8ef', 2.55);
    this.keyLight.castShadow = true;
    this.keyLight.shadow.mapSize.set(2048, 2048);
    this.keyLight.shadow.camera.near = 2;
    this.keyLight.shadow.camera.far = 42;
    this.keyLight.shadow.camera.left = -8.5;
    this.keyLight.shadow.camera.right = 8.5;
    this.keyLight.shadow.camera.top = 8.5;
    this.keyLight.shadow.camera.bottom = -8.5;
    this.keyLight.shadow.bias = -0.00035;
    this.keyLight.shadow.normalBias = 0.012;
    this.keyLight.shadow.radius = 2.6;
    scene.add(this.keyLight);

    // Subtle studio hemisphere bounce
    this.hemiLight = new THREE.HemisphereLight('#f7f9ff', '#d8c9b4', 0.42);
    scene.add(this.hemiLight);

    // Infinite fading cyclorama studio tabletop with baked contact & hole occlusion
    this.tableUniforms = {
      uAoMap: sharedWoodUniforms.uAoMap,
      uBakedShadowMap: sharedWoodUniforms.uBakedShadowMap,
      uHeightInfo: sharedWoodUniforms.uHeightInfo,
      uWorldSize: sharedWoodUniforms.uWorldSize,
      uAoStrength: sharedWoodUniforms.uAoStrength,
      uExplodeAmount: sharedWoodUniforms.uExplodeAmount,
      uTableOpacity: { value: 1.0 }
    };

    const tableGeo = new THREE.PlaneGeometry(54, 54);
    tableGeo.rotateX(-Math.PI / 2);

    this.tableMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color('#f1eee9'),
      roughness: 0.92,
      metalness: 0.0,
      transparent: true,
      opacity: 1.0,
      depthWrite: true
    });

    this.tableMat.customProgramCacheKey = () => 'studio-cyclorama-table-v1';
    this.tableMat.onBeforeCompile = (shader) => {
      Object.assign(shader.uniforms, this.tableUniforms);
      shader.vertexShader = shader.vertexShader
        .replace(
          '#include <common>',
          /* glsl */ `
          #include <common>
          varying vec3 vTableWorldPos;
          `
        )
        .replace(
          '#include <begin_vertex>',
          /* glsl */ `
          #include <begin_vertex>
          vTableWorldPos = (modelMatrix * vec4(transformed, 1.0)).xyz;
          `
        );

      shader.fragmentShader = shader.fragmentShader
        .replace(
          '#include <common>',
          /* glsl */ `
          #include <common>
          uniform sampler2D uAoMap;
          uniform sampler2D uBakedShadowMap;
          uniform sampler2D uHeightInfo;
          uniform vec2 uWorldSize;
          uniform float uAoStrength;
          uniform float uExplodeAmount;
          uniform float uTableOpacity;
          varying vec3 vTableWorldPos;
          `
        )
        .replace(
          '#include <aomap_fragment>',
          /* glsl */ `
          #include <aomap_fragment>
          // Subtle matte photography paper micro-texture
          float paperGrain = fract(sin(dot(floor(vTableWorldPos.xz * 70.0), vec2(12.9898, 78.233))) * 43758.5453);
          diffuseColor.rgb *= (0.985 + 0.03 * paperGrain);

          // Apply baked tabletop occlusion inside holes & hugging the sculpture perimeter
          vec2 artUv = vec2(
            vTableWorldPos.x / uWorldSize.x + 0.5,
            vTableWorldPos.z / uWorldSize.y + 0.5
          );
          if (artUv.x >= 0.0 && artUv.x <= 1.0 && artUv.y >= 0.0 && artUv.y <= 1.0) {
            vec4 aoSample = texture2D(uAoMap, artUv);
            float hDisk = texture2D(uHeightInfo, artUv).a;
            float explodeFade = clamp(uExplodeAmount * 3.5, 0.0, 1.0);
            float holeVis = mix(1.0, aoSample.r, uAoStrength * 0.92 * (1.0 - explodeFade * 0.7));
            // Underneath solid wood base: deep soft contact shadow
            float underBase = smoothstep(0.0, 0.08, hDisk);
            float tableVis = mix(holeVis, holeVis * 0.42, underBase * (1.0 - explodeFade * 0.65));
            float floorSoftSh = texture2D(uBakedShadowMap, artUv).g;
            reflectedLight.indirectDiffuse *= tableVis;
            reflectedLight.directDiffuse *= mix(0.28, 1.0, mix(floorSoftSh, 1.0, explodeFade));
          }
          `
        )
        .replace(
          '#include <opaque_fragment>',
          /* glsl */ `
          // Radial fade into studio cyclorama background so plane edge is invisible
          float distFromCenter = length(vTableWorldPos.xz);
          float radialFade = 1.0 - smoothstep(11.0, 25.0, distFromCenter);
          diffuseColor.a *= radialFade * uTableOpacity;
          #include <opaque_fragment>
          `
        );
    };

    this.tableMesh = new THREE.Mesh(tableGeo, this.tableMat);
    this.tableMesh.position.y = -0.004;
    this.tableMesh.receiveShadow = true;
    this.tableMesh.castShadow = false;
    scene.add(this.tableMesh);

    this.applyPreset('studio', true);
  }

  applyPreset(presetKey, resetAngles = true) {
    const preset = LIGHTING_PRESETS[presetKey] || LIGHTING_PRESETS.studio;
    this.activePresetKey = presetKey;

    let envRT = this.envCache.get(presetKey);
    if (!envRT) {
      envRT = buildStudioPMREM(this.renderer, preset);
      this.envCache.set(presetKey, envRT);
    }

    this.scene.environment = envRT.texture;
    this.scene.environmentIntensity = preset.envIntensity;
    this.scene.background = new THREE.Color(preset.bgHex);

    this.keyLight.color.set(preset.keyColor);
    this.keyLight.intensity = preset.keyIntensity;
    this.hemiLight.color.set(preset.hemiSky);
    this.hemiLight.groundColor.set(preset.hemiGround);
    this.hemiLight.intensity = preset.hemiIntensity;

    this.tableMat.color.set(preset.tableHex);
    this.renderer.toneMappingExposure = preset.exposure;
    this.sharedWoodUniforms.uShadowSoftness.value = preset.shadowSoftness;

    if (resetAngles) {
      this.azimuthDeg = preset.defaultAzimuth;
      this.elevationDeg = preset.defaultElevation;
    }
    this.updateKeyLightDirection();
    return preset;
  }

  setLightAngles(azimuthDeg, elevationDeg) {
    this.azimuthDeg = azimuthDeg;
    this.elevationDeg = elevationDeg;
    this.updateKeyLightDirection();
  }

  updateKeyLightDirection() {
    const az = (this.azimuthDeg * Math.PI) / 180;
    const el = (this.elevationDeg * Math.PI) / 180;
    const cosEl = Math.cos(el);
    const dir = new THREE.Vector3(
      Math.sin(az) * cosEl,
      Math.sin(el),
      Math.cos(az) * cosEl
    ).normalize();

    const dist = 18.0;
    this.keyLight.position.copy(dir).multiplyScalar(dist);
    this.keyLight.target.position.set(0, 0, 0);
    this.keyLight.target.updateMatrixWorld();

    this.sharedWoodUniforms.uKeyLightDir.value.copy(dir);
  }

  setTableEnabled(enabled) {
    this.tableEnabled = enabled;
    this.tableMesh.visible = enabled;
  }

  /**
   * Gracefully fade out tabletop when camera orbits below y = 0 so the user can
   * freely inspect the underside of the wood sculpture.
   */
  updateForCamera(camera) {
    if (!this.tableEnabled) {
      this.tableMesh.visible = false;
      return;
    }
    const camY = camera.position.y;
    if (camY <= -0.15) {
      this.tableMesh.visible = false;
      this.tableUniforms.uTableOpacity.value = 0.0;
    } else {
      this.tableMesh.visible = true;
      const fade = THREE.MathUtils.smoothstep(camY, -0.15, 0.85);
      this.tableUniforms.uTableOpacity.value = fade;
      this.tableMat.depthWrite = fade > 0.95;
    }
  }

  dispose() {
    for (const envRT of this.envCache.values()) {
      envRT.dispose();
    }
    this.envCache.clear();
    this.tableMesh.geometry.dispose();
    this.tableMat.dispose();
  }
}
