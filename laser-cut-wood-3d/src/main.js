/**
 * Laser-Cut Wood 3D Studio — Main Application Controller.
 *
 * Orchestrates image ingestion (built-in samples, drag-and-drop, file upload,
 * clipboard paste), OKLab color-layer segmentation, smooth Marching Squares
 * strictly additive geometry generation, GPU Horizon AO baking, procedural PBR
 * Baltic Birch & charred edge rendering, interactive studio softbox lighting,
 * and 3D model export (.GLB / .STL / Snapshot PNG).
 */

import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { STLExporter } from 'three/addons/exporters/STLExporter.js';
import { GLTFExporter } from 'three/addons/exporters/GLTFExporter.js';

import {
  extractWorkingImageData,
  segmentImageToLayers,
  estimateOptimalLayerCount,
  renderSegmentationPreview,
  generateProceduralLotusCanvas
} from './segmentation.js';
import { buildLayeredWoodModelData } from './meshBuilder.js';
import { parseSvgToVectorItems, buildVectorWoodModel } from './svgPipeline.js';
import { HeightfieldAOBaker } from './aoBaker.js';
import {
  WOOD_SPECIES,
  generateWoodTextureSet,
  generateCharredEdgeTextureSet,
  createSharedWoodUniforms,
  createWoodFaceMaterial,
  createCharredWallMaterial
} from './woodMaterials.js';
import { StudioLightingRig } from './studioLighting.js';

const SAMPLE_URLS = {
  purple: './assets/samples/purple-mandala.jpg',
  amber: './assets/samples/amber-scales.jpg',
  'svg-rosette': './assets/samples/vector-rosette.svg'
};

// Default studio camera presets tailored to showcase layered relief & charred walls
const CAMERA_PRESETS = {
  studio: { pos: [0.0, 11.4, 9.6], target: [0, 0.32, 0.05] },
  top: { pos: [0.0, 16.0, 0.01], target: [0, 0.32, 0] },
  raking: { pos: [6.5, 5.1, 9.5], target: [0, 0.32, 0] },
  side: { pos: [11.8, 2.4, 3.6], target: [0, 0.36, 0] },
  back: { pos: [0.0, -11.4, 8.8], target: [0, 0.25, 0] }
};

class LaserCutWoodApp {
  constructor() {
    this.state = {
      inputMode: 'raster', // 'raster' | 'svg'
      sampleKey: 'purple',
      sourceName: 'hexagram-mandala',
      sourceElement: null,
      workingImageData: null,
      segResult: null,
      modelData: null,

      // Raster segmentation options
      layerCount: 8,
      bgMode: 'auto',
      bgTolerance: 0.044,
      invertOrder: false,
      resolution: 540,
      disabledClusters: new Set(),
      hiddenClusters: new Set(),

      // True Vector SVG options
      svgText: null,
      parsedSvg: null,
      svgSourceImage: null,
      svgSmoothness: 'smooth',
      svgLayeringMode: 'painters-additive',
      svgWhiteAsHole: true,
      svgColorMergeTol: 0.0,
      svgDisabledColors: new Set(),
      svgEnabledColors: new Set(),
      svgHiddenColors: new Set(),

      diagMode: 'layers',

      species: 'birch',
      thicknessMm: 2.4,
      charPct: 80,
      explodePct: 0,

      lightingPreset: 'studio',
      azimuthDeg: 36,
      elevationDeg: 50,
      aoPct: 96,
      tableVisible: true,
      autoRotate: false
    };

    this.woodTexCache = new Map();
    this.charTexSet = null;
    this.layerEntries = []; // { rank, clusterId, group, faceMesh, wallMesh, faceMat, wallMat }
    this.cameraTween = null;
    this.rebuildTimer = null;
    this.lotusCanvas = null;

    this.dom = this.queryDom();
    this.initRendererAndScene();
    this.initProceduralAssets();
    this.bindEvents();
    this.startAnimationLoop();

    // Load the default purple Hexagram Mandala sample immediately
    this.loadSample('purple');
  }

  queryDom() {
    return {
      viewportPane: document.getElementById('viewport-pane'),
      canvasContainer: document.getElementById('canvas-container'),
      dropOverlay: document.getElementById('drop-overlay'),
      busyPill: document.getElementById('busy-pill'),
      busyText: document.getElementById('busy-text'),

      statLayers: document.getElementById('stat-layers'),
      statThickness: document.getElementById('stat-thickness'),
      statTris: document.getElementById('stat-tris'),
      statBuildMs: document.getElementById('stat-build-ms'),

      camStudioBtn: document.getElementById('cam-studio-btn'),
      camTopBtn: document.getElementById('cam-top-btn'),
      camRakingBtn: document.getElementById('cam-raking-btn'),
      camSideBtn: document.getElementById('cam-side-btn'),
      camBackBtn: document.getElementById('cam-back-btn'),
      toggleSpinBtn: document.getElementById('toggle-spin-btn'),
      toggleTableBtn: document.getElementById('toggle-table-btn'),
      screenshotBtn: document.getElementById('screenshot-btn'),

      inputModeBadge: document.getElementById('input-mode-badge'),
      uploadTriggerBtn: document.getElementById('upload-trigger-btn'),
      uploadSvgBtn: document.getElementById('upload-svg-btn'),
      fileInput: document.getElementById('file-input'),
      svgFileInput: document.getElementById('svg-file-input'),
      sampleCards: Array.from(document.querySelectorAll('.sample-card')),
      lotusThumbCanvas: document.getElementById('lotus-thumb-canvas'),
      diagCanvas: document.getElementById('diag-preview-canvas'),
      diagButtons: Array.from(document.querySelectorAll('.seg-btn')),
      previewCaption: document.getElementById('preview-caption'),

      rasterSepControls: document.getElementById('raster-sep-controls'),
      svgSepControls: document.getElementById('svg-sep-controls'),
      svgSummaryBar: document.getElementById('svg-summary-bar'),
      svgSmoothnessSelect: document.getElementById('svg-smoothness-select'),
      svgLayeringSelect: document.getElementById('svg-layering-select'),
      svgWhiteHoleCheck: document.getElementById('svg-white-hole-check'),
      svgInvertOrderCheck: document.getElementById('svg-invert-order-check'),
      svgMergeTolSlider: document.getElementById('svg-merge-tol-slider'),
      svgMergeTolVal: document.getElementById('svg-merge-tol-val'),
      vectorGeoBadge: document.getElementById('vector-geo-badge'),

      autoLayersBtn: document.getElementById('auto-layers-btn'),
      layerCountSlider: document.getElementById('layer-count-slider'),
      layerCountVal: document.getElementById('layer-count-val'),
      bgModeSelect: document.getElementById('bg-mode-select'),
      bgTolRow: document.getElementById('bg-tol-row'),
      bgTolSlider: document.getElementById('bg-tol-slider'),
      bgTolVal: document.getElementById('bg-tol-val'),
      invertOrderCheck: document.getElementById('invert-order-check'),
      layerSwatchList: document.getElementById('layer-swatch-list'),
      resetLayersBtn: document.getElementById('reset-layers-btn'),

      resolutionSelect: document.getElementById('resolution-select'),
      speciesButtons: Array.from(document.querySelectorAll('.species-chip')),
      thicknessSlider: document.getElementById('thickness-slider'),
      thicknessVal: document.getElementById('thickness-val'),
      charSlider: document.getElementById('char-slider'),
      charVal: document.getElementById('char-val'),
      explodeSlider: document.getElementById('explode-slider'),
      explodeVal: document.getElementById('explode-val'),

      lightingButtons: Array.from(document.querySelectorAll('.light-chip')),
      azimuthSlider: document.getElementById('azimuth-slider'),
      azimuthVal: document.getElementById('azimuth-val'),
      elevationSlider: document.getElementById('elevation-slider'),
      elevationVal: document.getElementById('elevation-val'),
      aoSlider: document.getElementById('ao-slider'),
      aoVal: document.getElementById('ao-val'),

      exportGlbBtn: document.getElementById('export-glb-btn'),
      exportStlBtn: document.getElementById('export-stl-btn')
    };
  }

  initRendererAndScene() {
    const container = this.dom.canvasContainer;
    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    this.renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: false,
      powerPreference: 'high-performance',
      preserveDrawingBuffer: false
    });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    this.renderer.setSize(width, height);
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    // AgX tone mapping gives photographic highlight roll-off on creamy blonde wood
    this.renderer.toneMapping = THREE.AgXToneMapping;
    this.renderer.toneMappingExposure = 1.03;
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.renderer.shadowMap.autoUpdate = false;
    this.renderer.shadowMap.needsUpdate = true;
    container.appendChild(this.renderer.domElement);

    this.scene = new THREE.Scene();

    this.camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 160);
    this.camera.position.set(...CAMERA_PRESETS.studio.pos);

    this.controls = new OrbitControls(this.camera, this.renderer.domElement);
    this.controls.enableDamping = true;
    this.controls.dampingFactor = 0.065;
    this.controls.minDistance = 2.6;
    this.controls.maxDistance = 32;
    // Allow full 360° tumbling including looking cleanly underneath the artwork!
    this.controls.minPolarAngle = 0.02;
    this.controls.maxPolarAngle = Math.PI - 0.05;
    this.controls.autoRotate = false;
    this.controls.autoRotateSpeed = 0.85;
    this.controls.target.set(...CAMERA_PRESETS.studio.target);
    this.controls.update();

    this.sharedUniforms = createSharedWoodUniforms();
    this.aoBaker = new HeightfieldAOBaker();
    this.lighting = new StudioLightingRig(this.renderer, this.scene, this.sharedUniforms);

    this.sculptureGroup = new THREE.Group();
    this.sculptureGroup.name = 'LaserCutWoodSculpture';
    this.scene.add(this.sculptureGroup);

    this.needsRender = true;
    this.needsShadowUpdate = true;
    this.controls.addEventListener('change', () => {
      this.needsRender = true;
    });

    this.resizeObserver = new ResizeObserver(() => this.handleResize());
    this.resizeObserver.observe(container);
  }

  initProceduralAssets() {
    this.charTexSet = generateCharredEdgeTextureSet(256);
    this.getWoodTextures('birch');

    // Render thumbnail for the procedural Geometric Lotus sample
    this.lotusCanvas = generateProceduralLotusCanvas(768);
    const thumbCtx = this.dom.lotusThumbCanvas.getContext('2d');
    thumbCtx.drawImage(this.lotusCanvas, 0, 0, 96, 96);
  }

  getWoodTextures(speciesKey) {
    if (!this.woodTexCache.has(speciesKey)) {
      this.woodTexCache.set(speciesKey, generateWoodTextureSet(speciesKey, 512));
    }
    return this.woodTexCache.get(speciesKey);
  }

  handleResize() {
    const w = this.dom.canvasContainer.clientWidth;
    const h = this.dom.canvasContainer.clientHeight;
    if (w === 0 || h === 0) return;
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(w, h);
    this.needsRender = true;
  }

  setBusy(isBusy, label = 'Cutting wood layers…') {
    this.dom.busyText.textContent = label;
    this.dom.busyPill.hidden = !isBusy;
  }

  updateInputModeUI() {
    const isSvg = this.state.inputMode === 'svg';
    this.dom.rasterSepControls.hidden = isSvg;
    this.dom.svgSepControls.hidden = !isSvg;
    this.dom.autoLayersBtn.hidden = isSvg;
    this.dom.resolutionSelect.hidden = isSvg;
    this.dom.vectorGeoBadge.hidden = !isSvg;
    this.dom.inputModeBadge.textContent = isSvg ? 'Vector SVG' : 'Raster Image';
    this.dom.inputModeBadge.classList.toggle('mode-badge-vector', isSvg);
    this.dom.invertOrderCheck.checked = this.state.invertOrder;
    this.dom.svgInvertOrderCheck.checked = this.state.invertOrder;
  }

  async loadSample(key) {
    this.state.sampleKey = key;
    this.state.disabledClusters.clear();
    this.state.hiddenClusters.clear();
    this.state.svgDisabledColors.clear();
    this.state.svgEnabledColors.clear();
    this.state.svgHiddenColors.clear();

    for (const card of this.dom.sampleCards) {
      card.classList.toggle('is-active', card.dataset.sample === key);
    }

    if (key === 'svg-rosette') {
      const url = SAMPLE_URLS['svg-rosette'];
      this.setBusy(true, 'Loading vector SVG sample…');
      try {
        const res = await fetch(url);
        if (!res.ok) throw new Error(`Failed to fetch ${url}`);
        const svgText = await res.text();
        await this.loadSvgText(svgText, 'celestial-rosette', 'svg-rosette');
      } catch (err) {
        console.error(err);
        this.setBusy(false);
      }
      return;
    }

    this.state.inputMode = 'raster';
    this.updateInputModeUI();

    if (key === 'lotus') {
      this.state.sourceName = 'geometric-lotus';
      this.state.sourceElement = this.lotusCanvas;
      this.state.layerCount = 8;
      this.dom.layerCountSlider.value = '8';
      this.dom.layerCountVal.textContent = '8';
      this.rebuildFromSource();
      return;
    }

    const url = SAMPLE_URLS[key];
    if (!url) return;

    this.setBusy(true, 'Loading sample artwork…');
    try {
      const img = await new Promise((resolve, reject) => {
        const el = new Image();
        el.crossOrigin = 'anonymous';
        el.onload = () => resolve(el);
        el.onerror = () => reject(new Error(`Failed to load ${url}`));
        el.src = url;
      });
      this.state.sourceName = key === 'purple' ? 'hexagram-mandala' : 'braided-scales';
      this.state.sourceElement = img;

      // Tailored starting defaults per sample (both work great at 8-9 layers!)
      const defaultLayers = key === 'amber' ? 9 : 8;
      this.state.layerCount = defaultLayers;
      this.dom.layerCountSlider.value = String(defaultLayers);
      this.dom.layerCountVal.textContent = String(defaultLayers);

      this.rebuildFromSource();
    } catch (err) {
      console.error(err);
      this.setBusy(false);
    }
  }

  isSvgFile(file) {
    if (!file) return false;
    const type = (file.type || '').toLowerCase();
    const name = (file.name || '').toLowerCase();
    return type === 'image/svg+xml' || name.endsWith('.svg');
  }

  async loadSvgFile(file) {
    if (!file) return;
    this.setBusy(true, 'Parsing vector SVG…');
    try {
      const svgText = await file.text();
      const baseName = (file.name || 'vector-artwork').replace(/\.[^.]+$/, '');
      await this.loadSvgText(svgText, baseName, null);
    } catch (err) {
      console.error('Failed to read SVG file:', err);
      this.setBusy(false);
    }
  }

  async loadSvgText(svgText, sourceName = 'vector-artwork', sampleKey = null) {
    this.state.inputMode = 'svg';
    this.state.sampleKey = sampleKey;
    this.state.sourceName = sourceName;
    this.state.svgText = svgText;
    this.state.parsedSvg = null;
    this.state.svgDisabledColors.clear();
    this.state.svgEnabledColors.clear();
    this.state.svgHiddenColors.clear();

    for (const card of this.dom.sampleCards) {
      card.classList.toggle('is-active', sampleKey !== null && card.dataset.sample === sampleKey);
    }
    this.updateInputModeUI();

    // Pre-decode an Image preview of the raw SVG for the "Source" diagnostic tab
    const blob = new Blob([svgText], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    try {
      this.state.svgSourceImage = await new Promise((resolve) => {
        const img = new Image();
        img.onload = () => resolve(img);
        img.onerror = () => resolve(null);
        img.src = url;
      });
    } finally {
      URL.revokeObjectURL(url);
    }

    this.setBusy(true, 'Flattening SVG curves & strokes…');
    requestAnimationFrame(() => this.rebuildSvgNow(true));
  }

  async loadImageFile(file) {
    if (!file) return;
    // Automatically route dropped or pasted .svg files to the true vector pipeline!
    if (this.isSvgFile(file)) {
      await this.loadSvgFile(file);
      return;
    }
    if (!file.type.startsWith('image/')) return;
    this.setBusy(true, 'Reading uploaded image…');

    const objectUrl = URL.createObjectURL(file);
    try {
      const img = await new Promise((resolve, reject) => {
        const el = new Image();
        el.onload = () => resolve(el);
        el.onerror = () => reject(new Error('Invalid image file'));
        el.src = objectUrl;
      });

      this.state.inputMode = 'raster';
      this.state.sampleKey = null;
      this.state.sourceName = (file.name || 'custom-artwork').replace(/\.[^.]+$/, '');
      this.state.sourceElement = img;
      this.state.disabledClusters.clear();
      this.state.hiddenClusters.clear();
      for (const card of this.dom.sampleCards) card.classList.remove('is-active');
      this.updateInputModeUI();

      // Resample and auto-estimate optimal layer count for custom user images
      this.state.workingImageData = extractWorkingImageData(img, this.state.resolution);
      const suggested = estimateOptimalLayerCount(
        this.state.workingImageData,
        this.state.bgMode,
        this.state.bgTolerance
      );
      this.state.layerCount = suggested;
      this.dom.layerCountSlider.value = String(suggested);
      this.dom.layerCountVal.textContent = String(suggested);

      this.rebuildModelNow(false);
    } catch (err) {
      console.error(err);
      this.setBusy(false);
    } finally {
      URL.revokeObjectURL(objectUrl);
    }
  }

  scheduleSvgRebuild(reparse = false) {
    if (this.rebuildTimer) clearTimeout(this.rebuildTimer);
    this.rebuildTimer = setTimeout(() => {
      this.rebuildTimer = null;
      this.setBusy(true, reparse ? 'Refining SVG curves & strokes…' : 'Boolean-merging SVG layers…');
      requestAnimationFrame(() => this.rebuildSvgNow(reparse));
    }, 55);
  }

  rebuildSvgNow(reparse = false) {
    if (!this.state.svgText) {
      this.setBusy(false);
      return;
    }
    const t0 = performance.now();
    try {
      if (reparse || !this.state.parsedSvg) {
        this.state.parsedSvg = parseSvgToVectorItems(this.state.svgText, {
          smoothness: this.state.svgSmoothness
        });
      }

      const { segResult, modelData } = buildVectorWoodModel(this.state.parsedSvg, {
        invertOrder: this.state.invertOrder,
        whiteAsHole: this.state.svgWhiteAsHole,
        layeringMode: this.state.svgLayeringMode,
        colorMergeTol: this.state.svgColorMergeTol,
        disabledColors: this.state.svgDisabledColors,
        enabledColors: this.state.svgEnabledColors,
        hiddenColors: this.state.svgHiddenColors
      });

      this.state.segResult = segResult;
      const elapsedMs = Math.round(performance.now() - t0);

      if (!modelData || modelData.activeLayerCount === 0) {
        this.clearCurrentSculpture();
        this.dom.svgSummaryBar.textContent = 'No visible solid vector layers detected';
        this.renderLayerSwatchList();
        this.updateDiagnosticPreview();
        this.needsRender = true;
        this.setBusy(false);
        return;
      }

      const uniqueCount = segResult.clusters.filter((c) => !c.isEmpty).length;
      const tolLabel = this.state.svgColorMergeTol > 0 ? 'grouped' : 'exact';
      this.dom.svgSummaryBar.textContent =
        `${uniqueCount} ${tolLabel} colors · ${segResult.fillCount} fills · ${segResult.strokeCount} flattened strokes`;

      this.mountWoodModelData(modelData, elapsedMs);
    } catch (err) {
      console.error('SVG build error:', err);
      this.dom.svgSummaryBar.textContent = 'Could not parse SVG — check console for details';
      this.setBusy(false);
    }
  }

  rebuildFromSource() {
    if (!this.state.sourceElement) return;
    this.setBusy(true, 'Separating color layers…');
    // Yield a frame so busy pill paints cleanly before CPU meshing
    requestAnimationFrame(() => {
      this.state.workingImageData = extractWorkingImageData(
        this.state.sourceElement,
        this.state.resolution
      );
      this.rebuildModelNow(false);
    });
  }

  scheduleRebuild(resample = false) {
    if (this.rebuildTimer) clearTimeout(this.rebuildTimer);
    this.rebuildTimer = setTimeout(() => {
      this.rebuildTimer = null;
      if (resample) {
        this.rebuildFromSource();
      } else {
        this.setBusy(true, 'Rebuilding wood layers…');
        requestAnimationFrame(() => this.rebuildModelNow(false));
      }
    }, 65);
  }

  clearCurrentSculpture() {
    for (const entry of this.layerEntries) {
      this.sculptureGroup.remove(entry.group);
      entry.faceGeo.dispose();
      entry.wallGeo.dispose();
      entry.faceMat.dispose();
      entry.wallMat.dispose();
    }
    this.layerEntries = [];

    if (this.state.modelData) {
      this.state.modelData.heightInfoTexture.dispose();
      this.state.modelData.paletteTexture.dispose();
      this.state.modelData = null;
    }
  }

  rebuildModelNow() {
    if (!this.state.workingImageData) {
      this.setBusy(false);
      return;
    }

    const t0 = performance.now();

    // 1. Segment image into ordered OKLab layers & strictly additive height grid
    const segResult = segmentImageToLayers(this.state.workingImageData, {
      layerCount: this.state.layerCount,
      bgMode: this.state.bgMode,
      bgTolerance: this.state.bgTolerance,
      invertOrder: this.state.invertOrder,
      cleanSpecks: true,
      antiHaloPasses: 2,
      disabledClusters: this.state.disabledClusters,
      hiddenClusters: this.state.hiddenClusters
    });
    this.state.segResult = segResult;

    // 2. Build fresh watertight meshes and mount into the shared PBR studio scene
    const modelData = buildLayeredWoodModelData(segResult, { smoothStrength: 0.15 });
    const elapsedMs = Math.round(performance.now() - t0);
    this.mountWoodModelData(modelData, elapsedMs);
  }

  mountWoodModelData(modelData, elapsedMs) {
    this.clearCurrentSculpture();
    this.state.modelData = modelData;

    const woodTexSet = this.getWoodTextures(this.state.species);
    this.applySpeciesUniforms(woodTexSet.spec);

    this.sharedUniforms.uHeightInfo.value = modelData.heightInfoTexture;
    this.sharedUniforms.uPaletteTex.value = modelData.paletteTexture;
    this.sharedUniforms.uWorldSize.value.set(modelData.worldWidth, modelData.worldHeight);
    this.sharedUniforms.uTexelSize.value.set(1 / modelData.width, 1 / modelData.height);

    for (const layer of modelData.layerGeometries) {
      const group = new THREE.Group();
      group.name = `WoodLayer_${String(layer.rank).padStart(2, '0')}`;

      const faceMat = createWoodFaceMaterial(woodTexSet, this.sharedUniforms, layer.rank);
      const wallMat = createCharredWallMaterial(this.charTexSet, this.sharedUniforms, layer.rank);

      const faceMesh = new THREE.Mesh(layer.faceGeo, faceMat);
      faceMesh.castShadow = true;
      faceMesh.receiveShadow = this.state.explodePct > 0;
      // Top-to-bottom renderOrder lets Hardware Early-Z skip buried lower-layer pixels!
      faceMesh.renderOrder = modelData.activeLayerCount - layer.rank;
      faceMesh.name = `Layer_${layer.rank}_Faces`;

      const wallMesh = new THREE.Mesh(layer.wallGeo, wallMat);
      wallMesh.castShadow = true;
      wallMesh.receiveShadow = this.state.explodePct > 0;
      wallMesh.renderOrder = modelData.activeLayerCount - layer.rank;
      wallMesh.name = `Layer_${layer.rank}_CharredEdges`;

      group.add(faceMesh);
      group.add(wallMesh);
      group.visible = !layer.isHidden;

      this.sculptureGroup.add(group);
      this.layerEntries.push({
        rank: layer.rank,
        clusterId: layer.clusterId,
        group,
        faceGeo: layer.faceGeo,
        wallGeo: layer.wallGeo,
        faceMesh,
        wallMesh,
        faceMat,
        wallMat
      });
    }

    // Position layers, bake 20-direction GPU Horizon AO & softbox shadows, and refresh diagnostics
    this.applyLayerTransformsAndBakeAO();
    this.updateDiagnosticPreview();
    this.renderLayerSwatchList();
    this.updateTelemetry(elapsedMs);
    this.renderNow();
    this.setBusy(false);
  }

  renderNow() {
    this.needsRender = false;
    if (this.needsShadowUpdate) {
      this.needsShadowUpdate = false;
      this.renderer.shadowMap.needsUpdate = true;
    }
    this.lighting.updateForCamera(this.camera);
    this.renderer.render(this.scene, this.camera);
  }

  /**
   * Instantaneously update sheet thickness, explode spacing, shadow mode, and
   * re-bake the 24-direction GPU Horizon AO (< 5ms) with zero mesh rebuild!
   */
  applyLayerTransformsAndBakeAO() {
    const modelData = this.state.modelData;
    if (!modelData) return;

    // 10.0 world units ~ 300 mm sculpture -> 1 world unit = 30 mm
    const layerThickWorld = this.state.thicknessMm / 30.0;
    const totalHeightWorld = Math.max(0.01, modelData.activeLayerCount * layerThickWorld);
    const explodeRatio = this.state.explodePct / 100.0;
    const explodeGapWorld = explodeRatio * Math.max(0.42, layerThickWorld * 3.8);
    const useRealReceiveShadow = explodeRatio > 0.01;

    for (const entry of this.layerEntries) {
      entry.group.scale.set(1, layerThickWorld, 1);
      entry.group.position.set(0, (entry.rank - 1) * (layerThickWorld + explodeGapWorld), 0);
      entry.faceMesh.receiveShadow = useRealReceiveShadow;
      entry.wallMesh.receiveShadow = useRealReceiveShadow;
    }

    this.sharedUniforms.uLayerThick.value = layerThickWorld;
    this.sharedUniforms.uTotalHeight.value = totalHeightWorld;
    this.sharedUniforms.uExplodeAmount.value = explodeRatio;

    const aoTexture = this.aoBaker.bakeAO(this.renderer, modelData, totalHeightWorld);
    this.sharedUniforms.uAoMap.value = aoTexture;

    this.rebakeSoftShadow();
    this.updateTelemetry();
  }

  rebakeSoftShadow() {
    const modelData = this.state.modelData;
    if (!modelData) return;
    const totalHeightWorld = this.sharedUniforms.uTotalHeight.value;
    const shadowTex = this.aoBaker.bakeSoftShadow(
      this.renderer,
      modelData,
      totalHeightWorld,
      this.sharedUniforms.uKeyLightDir.value,
      this.sharedUniforms.uShadowSoftness.value
    );
    this.sharedUniforms.uBakedShadowMap.value = shadowTex;
    this.needsShadowUpdate = true;
    this.needsRender = true;
  }

  applySpeciesUniforms(spec) {
    this.sharedUniforms.uScorchTint.value.set(...spec.scorchTint);
    this.sharedUniforms.uBounceTint.value.set(...spec.bounceTint);
    this.sharedUniforms.uStainBlend.value = spec.stainBlend;
  }

  switchWoodSpecies(speciesKey) {
    this.state.species = speciesKey;
    for (const btn of this.dom.speciesButtons) {
      btn.classList.toggle('is-active', btn.dataset.species === speciesKey);
    }
    const woodTexSet = this.getWoodTextures(speciesKey);
    this.applySpeciesUniforms(woodTexSet.spec);

    for (const entry of this.layerEntries) {
      entry.faceMat.map = woodTexSet.map;
      entry.faceMat.normalMap = woodTexSet.normalMap;
      entry.faceMat.roughnessMap = woodTexSet.roughnessMap;
      entry.faceMat.needsUpdate = true;
    }
    this.needsRender = true;
  }

  updateDiagnosticPreview() {
    if (!this.state.segResult) return;
    const canvas = this.dom.diagCanvas;
    const isSvg = this.state.inputMode === 'svg';

    if (this.state.diagMode === 'source') {
      if (isSvg && this.state.svgSourceImage) {
        const img = this.state.svgSourceImage;
        const w = img.naturalWidth || 240;
        const h = img.naturalHeight || 240;
        const s = 240 / Math.max(w, h);
        canvas.width = Math.max(16, Math.round(w * s));
        canvas.height = Math.max(16, Math.round(h * s));
        const ctx = canvas.getContext('2d');
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        this.dom.previewCaption.textContent = 'Original vector SVG source with live curves & strokes.';
        return;
      }
      if (this.state.workingImageData) {
        canvas.width = this.state.workingImageData.width;
        canvas.height = this.state.workingImageData.height;
        canvas.getContext('2d').putImageData(this.state.workingImageData, 0, 0);
        this.dom.previewCaption.textContent = 'Original input artwork resampled to working resolution.';
        return;
      }
    }

    if (this.state.diagMode === 'height') {
      renderSegmentationPreview(canvas, this.state.segResult, 'height');
      this.dom.previewCaption.textContent =
        'Additive elevation map: brighter amber sits higher; dark recesses sit deeper.';
    } else {
      renderSegmentationPreview(canvas, this.state.segResult, 'layers');
      this.dom.previewCaption.textContent = isSvg
        ? 'Exact SVG color layers after expanding lines to fills and boolean-merging overlaps.'
        : 'Separated OKLab color layers: darker colors form backing sheets underneath brighter top sheets.';
    }
  }

  renderLayerSwatchList() {
    const list = this.dom.layerSwatchList;
    list.textContent = '';
    if (!this.state.segResult) return;

    const isSvg = this.state.inputMode === 'svg';
    const { clusters, activeLayerCount } = this.state.segResult;
    const hasCustomOverrides = isSvg
      ? this.state.svgDisabledColors.size > 0 ||
        this.state.svgEnabledColors.size > 0 ||
        this.state.svgHiddenColors.size > 0
      : this.state.disabledClusters.size > 0 || this.state.hiddenClusters.size > 0;
    this.dom.resetLayersBtn.hidden = !hasCustomOverrides;

    // Display Top Sheet -> Bottom Sheet (descending cluster order)
    for (let i = clusters.length - 1; i >= 0; i--) {
      const cl = clusters[i];
      const row = document.createElement('div');
      row.className = 'layer-row';
      row.setAttribute('role', 'listitem');
      if (cl.isEmpty) row.classList.add('is-empty');
      if (cl.isHidden) row.classList.add('is-hidden');
      if (isSvg) {
        row.title = `${cl.hex} — ${cl.fillCount} fill(s), ${cl.strokeCount} expanded stroke(s)`;
      }

      const rankEl = document.createElement('span');
      rankEl.className = 'layer-rank';
      rankEl.textContent = cl.isEmpty ? '×' : `L${cl.heightRank}`;

      const swatch = document.createElement('span');
      swatch.className = 'layer-swatch';
      swatch.style.backgroundColor = cl.hex;

      const meta = document.createElement('div');
      meta.className = 'layer-meta';
      const name = document.createElement('span');
      name.className = 'layer-name';
      if (cl.isEmpty) {
        name.textContent = isSvg ? `${cl.hex} (Hole)` : 'Through-Hole';
      } else if (isSvg) {
        name.textContent = cl.hex;
      } else if (cl.heightRank === activeLayerCount) {
        name.textContent = 'Top Sheet';
      } else if (cl.heightRank === 1) {
        name.textContent = 'Base Sheet';
      } else {
        name.textContent = `Sheet ${cl.heightRank}`;
      }
      const pct = document.createElement('span');
      pct.className = 'layer-pct';
      pct.textContent = `${(cl.ratio * 100).toFixed(1)}%`;
      meta.append(name, pct);

      const hideBtn = document.createElement('button');
      hideBtn.type = 'button';
      hideBtn.className = 'layer-pill-btn' + (cl.isHidden ? ' is-toggled' : '');
      hideBtn.textContent = cl.isHidden ? 'Off' : 'Show';
      hideBtn.title = 'Temporarily hide or show this wood layer';
      hideBtn.disabled = cl.isEmpty;
      hideBtn.addEventListener('click', () => {
        const hiddenSet = isSvg ? this.state.svgHiddenColors : this.state.hiddenClusters;
        if (hiddenSet.has(cl.id)) {
          hiddenSet.delete(cl.id);
        } else {
          hiddenSet.add(cl.id);
        }
        const nowHidden = hiddenSet.has(cl.id);
        for (const entry of this.layerEntries) {
          if (entry.clusterId === cl.id) {
            entry.group.visible = !nowHidden;
          }
        }
        cl.isHidden = nowHidden;
        this.renderLayerSwatchList();
        this.updateDiagnosticPreview();
        this.needsShadowUpdate = true;
        this.needsRender = true;
      });

      const holeBtn = document.createElement('button');
      holeBtn.type = 'button';
      holeBtn.className = 'layer-pill-btn' + (cl.isEmpty ? ' is-toggled' : '');
      holeBtn.textContent = cl.isEmpty ? 'Cut' : 'Hole';
      holeBtn.title = 'Treat this color as empty air / through-hole cutout';
      holeBtn.addEventListener('click', () => {
        if (isSvg) {
          if (cl.isEmpty) {
            this.state.svgDisabledColors.delete(cl.id);
            this.state.svgEnabledColors.add(cl.id);
          } else {
            this.state.svgEnabledColors.delete(cl.id);
            this.state.svgDisabledColors.add(cl.id);
          }
          this.scheduleSvgRebuild(false);
        } else {
          if (this.state.disabledClusters.has(cl.id)) {
            this.state.disabledClusters.delete(cl.id);
          } else {
            this.state.disabledClusters.add(cl.id);
          }
          this.scheduleRebuild(false);
        }
      });

      row.append(rankEl, swatch, meta, hideBtn, holeBtn);
      list.appendChild(row);
    }
  }

  updateTelemetry(buildMs) {
    const modelData = this.state.modelData;
    if (!modelData) return;
    const totalMm = (modelData.activeLayerCount * this.state.thicknessMm).toFixed(1);
    const prefix = modelData.isVector ? 'Vector · ' : '';
    this.dom.statLayers.textContent = `${prefix}${modelData.activeLayerCount} wood layers`;
    this.dom.statThickness.textContent = `${totalMm} mm stack`;
    const tris = modelData.totalTriangles;
    this.dom.statTris.textContent =
      tris >= 10000
        ? `${Math.round(tris / 1000).toLocaleString()}k tris`
        : `${tris.toLocaleString()} tris`;
    if (buildMs !== undefined) {
      this.dom.statBuildMs.textContent = `${buildMs} ms`;
    }
  }

  animateCameraTo(presetName, activeButton) {
    const preset = CAMERA_PRESETS[presetName];
    if (!preset) return;
    const camBtns = [
      this.dom.camStudioBtn,
      this.dom.camTopBtn,
      this.dom.camRakingBtn,
      this.dom.camSideBtn,
      this.dom.camBackBtn
    ];
    for (const b of camBtns) b.classList.toggle('is-active', b === activeButton);

    this.cameraTween = {
      startPos: this.camera.position.clone(),
      endPos: new THREE.Vector3(...preset.pos),
      startTarget: this.controls.target.clone(),
      endTarget: new THREE.Vector3(...preset.target),
      startTime: performance.now(),
      duration: 580
    };
    this.needsRender = true;
  }

  takeSnapshotPng() {
    this.renderer.render(this.scene, this.camera);
    const dataUrl = this.renderer.domElement.toDataURL('image/png');
    const a = document.createElement('a');
    a.href = dataUrl;
    a.download = `${this.state.sourceName}-laser-wood-3d.png`;
    a.click();
  }

  exportSTL() {
    if (this.layerEntries.length === 0) return;
    const exporter = new STLExporter();
    const binary = exporter.parse(this.sculptureGroup, { binary: true });
    const blob = new Blob([binary], { type: 'application/octet-stream' });
    this.triggerDownload(blob, `${this.state.sourceName}-layered-wood.stl`);
  }

  exportGLB() {
    if (this.layerEntries.length === 0) return;
    const exporter = new GLTFExporter();
    exporter.parse(
      this.sculptureGroup,
      (result) => {
        if (result instanceof ArrayBuffer) {
          const blob = new Blob([result], { type: 'model/gltf-binary' });
          this.triggerDownload(blob, `${this.state.sourceName}-layered-wood.glb`);
        }
      },
      (err) => console.error('GLB export error:', err),
      { binary: true }
    );
  }

  triggerDownload(blob, filename) {
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1500);
  }

  bindEvents() {
    // Sample buttons
    for (const card of this.dom.sampleCards) {
      card.addEventListener('click', () => this.loadSample(card.dataset.sample));
    }

    // Upload raster image file picker
    this.dom.uploadTriggerBtn.addEventListener('click', () => this.dom.fileInput.click());
    this.dom.fileInput.addEventListener('change', (e) => {
      const file = e.target.files?.[0];
      if (file) this.loadImageFile(file);
      e.target.value = '';
    });

    // Dedicated Upload SVG (True Vector) file picker
    this.dom.uploadSvgBtn.addEventListener('click', () => this.dom.svgFileInput.click());
    this.dom.svgFileInput.addEventListener('change', (e) => {
      const file = e.target.files?.[0];
      if (file) this.loadSvgFile(file);
      e.target.value = '';
    });

    // Global Drag & Drop
    let dragCounter = 0;
    window.addEventListener('dragenter', (e) => {
      e.preventDefault();
      dragCounter++;
      this.dom.dropOverlay.hidden = false;
    });
    window.addEventListener('dragover', (e) => e.preventDefault());
    window.addEventListener('dragleave', () => {
      dragCounter = Math.max(0, dragCounter - 1);
      if (dragCounter === 0) this.dom.dropOverlay.hidden = true;
    });
    window.addEventListener('drop', (e) => {
      e.preventDefault();
      dragCounter = 0;
      this.dom.dropOverlay.hidden = true;
      const file = e.dataTransfer?.files?.[0];
      if (file) this.loadImageFile(file);
    });

    // Clipboard Paste (Ctrl+V / Cmd+V) — supports both raster images & raw <svg> markup!
    window.addEventListener('paste', (e) => {
      const items = e.clipboardData?.items;
      if (items) {
        for (const item of items) {
          if (item.type.startsWith('image/')) {
            const file = item.getAsFile();
            if (file) {
              this.loadImageFile(file);
              return;
            }
          }
        }
      }
      const text = e.clipboardData?.getData('text/plain');
      if (text && /<svg[\s>]/i.test(text)) {
        this.loadSvgText(text.trim(), 'pasted-vector', null);
      }
    });

    // Diagnostic 2D Preview Mode Tabs
    for (const btn of this.dom.diagButtons) {
      btn.addEventListener('click', () => {
        this.state.diagMode = btn.dataset.diag;
        for (const b of this.dom.diagButtons) b.classList.toggle('is-active', b === btn);
        this.updateDiagnosticPreview();
      });
    }

    // Color Separation Controls
    this.dom.layerCountSlider.addEventListener('input', () => {
      const val = Number(this.dom.layerCountSlider.value);
      this.state.layerCount = val;
      this.dom.layerCountVal.textContent = String(val);
      this.state.disabledClusters.clear();
      this.state.hiddenClusters.clear();
      this.scheduleRebuild(false);
    });

    this.dom.autoLayersBtn.addEventListener('click', () => {
      if (!this.state.workingImageData) return;
      this.setBusy(true, 'Analyzing color layers…');
      requestAnimationFrame(() => {
        const bestK = estimateOptimalLayerCount(
          this.state.workingImageData,
          this.state.bgMode,
          this.state.bgTolerance
        );
        this.state.layerCount = bestK;
        this.dom.layerCountSlider.value = String(bestK);
        this.dom.layerCountVal.textContent = String(bestK);
        this.state.disabledClusters.clear();
        this.state.hiddenClusters.clear();
        this.rebuildModelNow();
      });
    });

    this.dom.bgModeSelect.addEventListener('change', () => {
      this.state.bgMode = this.dom.bgModeSelect.value;
      this.dom.bgTolRow.hidden = this.state.bgMode === 'none';
      this.scheduleRebuild(false);
    });

    this.dom.bgTolSlider.addEventListener('input', () => {
      const pct = Number(this.dom.bgTolSlider.value);
      this.state.bgTolerance = pct / 100;
      this.dom.bgTolVal.textContent = `${pct.toFixed(1)}%`;
      this.scheduleRebuild(false);
    });

    this.dom.invertOrderCheck.addEventListener('change', () => {
      this.state.invertOrder = this.dom.invertOrderCheck.checked;
      this.dom.svgInvertOrderCheck.checked = this.state.invertOrder;
      this.state.disabledClusters.clear();
      this.state.hiddenClusters.clear();
      this.scheduleRebuild(false);
    });

    // True Vector SVG Controls
    this.dom.svgSmoothnessSelect.addEventListener('change', () => {
      this.state.svgSmoothness = this.dom.svgSmoothnessSelect.value;
      this.scheduleSvgRebuild(true);
    });

    this.dom.svgLayeringSelect.addEventListener('change', () => {
      this.state.svgLayeringMode = this.dom.svgLayeringSelect.value;
      this.scheduleSvgRebuild(false);
    });

    this.dom.svgWhiteHoleCheck.addEventListener('change', () => {
      this.state.svgWhiteAsHole = this.dom.svgWhiteHoleCheck.checked;
      this.state.svgDisabledColors.delete('#ffffff');
      this.state.svgEnabledColors.delete('#ffffff');
      this.scheduleSvgRebuild(false);
    });

    this.dom.svgInvertOrderCheck.addEventListener('change', () => {
      this.state.invertOrder = this.dom.svgInvertOrderCheck.checked;
      this.dom.invertOrderCheck.checked = this.state.invertOrder;
      this.scheduleSvgRebuild(false);
    });

    this.dom.svgMergeTolSlider.addEventListener('input', () => {
      const pct = Number(this.dom.svgMergeTolSlider.value);
      this.state.svgColorMergeTol = pct / 100;
      this.dom.svgMergeTolVal.textContent = pct === 0 ? '0.0% (Exact)' : `${pct.toFixed(1)}%`;
      this.state.svgDisabledColors.clear();
      this.state.svgEnabledColors.clear();
      this.state.svgHiddenColors.clear();
      this.scheduleSvgRebuild(false);
    });

    this.dom.resetLayersBtn.addEventListener('click', () => {
      if (this.state.inputMode === 'svg') {
        this.state.svgDisabledColors.clear();
        this.state.svgEnabledColors.clear();
        this.state.svgHiddenColors.clear();
        this.scheduleSvgRebuild(false);
      } else {
        this.state.disabledClusters.clear();
        this.state.hiddenClusters.clear();
        this.scheduleRebuild(false);
      }
    });

    // Wood & Craft Controls
    this.dom.resolutionSelect.addEventListener('change', () => {
      this.state.resolution = Number(this.dom.resolutionSelect.value);
      this.scheduleRebuild(true);
    });

    for (const btn of this.dom.speciesButtons) {
      btn.addEventListener('click', () => this.switchWoodSpecies(btn.dataset.species));
    }

    this.dom.thicknessSlider.addEventListener('input', () => {
      this.state.thicknessMm = Number(this.dom.thicknessSlider.value);
      this.dom.thicknessVal.textContent = `${this.state.thicknessMm.toFixed(1)} mm`;
      this.applyLayerTransformsAndBakeAO();
    });

    this.dom.charSlider.addEventListener('input', () => {
      this.state.charPct = Number(this.dom.charSlider.value);
      this.dom.charVal.textContent = `${this.state.charPct}%`;
      const norm = this.state.charPct / 100;
      this.sharedUniforms.uCharIntensity.value = norm;
      this.sharedUniforms.uScorchStrength.value = norm;
      this.needsRender = true;
    });

    this.dom.explodeSlider.addEventListener('input', () => {
      this.state.explodePct = Number(this.dom.explodeSlider.value);
      this.dom.explodeVal.textContent =
        this.state.explodePct === 0 ? '0% (Glued)' : `${this.state.explodePct}%`;
      this.applyLayerTransformsAndBakeAO();
    });

    // Studio Lighting Controls
    for (const btn of this.dom.lightingButtons) {
      btn.addEventListener('click', () => {
        const key = btn.dataset.light;
        this.state.lightingPreset = key;
        for (const b of this.dom.lightingButtons) b.classList.toggle('is-active', b === btn);
        const preset = this.lighting.applyPreset(key, true);
        this.state.azimuthDeg = preset.defaultAzimuth;
        this.state.elevationDeg = preset.defaultElevation;
        this.dom.azimuthSlider.value = String(preset.defaultAzimuth);
        this.dom.azimuthVal.textContent = `${preset.defaultAzimuth}°`;
        this.dom.elevationSlider.value = String(preset.defaultElevation);
        this.dom.elevationVal.textContent = `${preset.defaultElevation}°`;
        this.rebakeSoftShadow();
      });
    }

    const onLightSlider = () => {
      this.state.azimuthDeg = Number(this.dom.azimuthSlider.value);
      this.state.elevationDeg = Number(this.dom.elevationSlider.value);
      this.dom.azimuthVal.textContent = `${this.state.azimuthDeg}°`;
      this.dom.elevationVal.textContent = `${this.state.elevationDeg}°`;
      this.lighting.setLightAngles(this.state.azimuthDeg, this.state.elevationDeg);
      this.rebakeSoftShadow();
    };
    this.dom.azimuthSlider.addEventListener('input', onLightSlider);
    this.dom.elevationSlider.addEventListener('input', onLightSlider);

    this.dom.aoSlider.addEventListener('input', () => {
      this.state.aoPct = Number(this.dom.aoSlider.value);
      this.dom.aoVal.textContent = `${this.state.aoPct}%`;
      this.sharedUniforms.uAoStrength.value = this.state.aoPct / 100;
      this.needsRender = true;
    });

    // Viewport Camera & Utility HUD
    this.dom.camStudioBtn.addEventListener('click', () =>
      this.animateCameraTo('studio', this.dom.camStudioBtn)
    );
    this.dom.camTopBtn.addEventListener('click', () =>
      this.animateCameraTo('top', this.dom.camTopBtn)
    );
    this.dom.camRakingBtn.addEventListener('click', () =>
      this.animateCameraTo('raking', this.dom.camRakingBtn)
    );
    this.dom.camSideBtn.addEventListener('click', () =>
      this.animateCameraTo('side', this.dom.camSideBtn)
    );
    this.dom.camBackBtn.addEventListener('click', () =>
      this.animateCameraTo('back', this.dom.camBackBtn)
    );

    this.controls.addEventListener('start', () => {
      // Cancel automated camera tween immediately when user grabs the viewport
      this.cameraTween = null;
    });

    this.dom.toggleSpinBtn.addEventListener('click', () => {
      this.state.autoRotate = !this.state.autoRotate;
      this.controls.autoRotate = this.state.autoRotate;
      this.dom.toggleSpinBtn.classList.toggle('is-active', this.state.autoRotate);
      this.dom.toggleSpinBtn.setAttribute('aria-pressed', String(this.state.autoRotate));
      this.needsRender = true;
    });

    this.dom.toggleTableBtn.addEventListener('click', () => {
      this.state.tableVisible = !this.state.tableVisible;
      this.lighting.setTableEnabled(this.state.tableVisible);
      this.dom.toggleTableBtn.classList.toggle('is-active', this.state.tableVisible);
      this.dom.toggleTableBtn.setAttribute('aria-pressed', String(this.state.tableVisible));
      this.needsRender = true;
    });

    this.dom.screenshotBtn.addEventListener('click', () => this.takeSnapshotPng());
    this.dom.exportGlbBtn.addEventListener('click', () => this.exportGLB());
    this.dom.exportStlBtn.addEventListener('click', () => this.exportSTL());
  }

  startAnimationLoop() {
    const tick = (now) => {
      requestAnimationFrame(tick);

      if (this.cameraTween) {
        const t = Math.min(1, (now - this.cameraTween.startTime) / this.cameraTween.duration);
        const ease = 1 - Math.pow(1 - t, 3);
        this.camera.position.lerpVectors(this.cameraTween.startPos, this.cameraTween.endPos, ease);
        this.controls.target.lerpVectors(
          this.cameraTween.startTarget,
          this.cameraTween.endTarget,
          ease
        );
        this.needsRender = true;
        if (t >= 1) this.cameraTween = null;
      }

      if (this.controls.update() || this.state.autoRotate) {
        this.needsRender = true;
      }

      if (this.needsRender) {
        this.renderNow();
      }
    };
    requestAnimationFrame(tick);
  }
}

window.__laserCutWoodApp = new LaserCutWoodApp();
