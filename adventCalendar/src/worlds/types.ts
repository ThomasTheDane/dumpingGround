import * as THREE from 'three';

export interface PortalWorldCallbacks {
  onCursorChange: (cursor: 'default' | 'grab' | 'grabbing' | 'pointer' | 'move') => void;
  onProgressChange?: (placed: number, total: number) => void;
  onCompleted?: () => void;
  onFirstInteraction?: () => void;
  onToast?: (message: string) => void;
}

/**
 * Extensible interface for Advent Calendar 3D portal worlds.
 * Future odd days (3, 5, 7, ...) can implement this interface and register in the world registry.
 */
export interface PortalWorld {
  readonly day: number;
  readonly title: string;
  readonly scene: THREE.Scene;
  readonly camera: THREE.PerspectiveCamera;
  /** Default camera pose facing the hero centerpiece (used to align the portal fly-through seamlessly) */
  getPortalAnchorPose(): { position: THREE.Vector3; target: THREE.Vector3 };
  /** Preferred full-screen vertical FOV once settled inside the world (defaults to 42) */
  getDefaultFov?(): number;
  /** Preferred ACESFilmicToneMapping exposure for this world (defaults to 1.08) */
  getToneMappingExposure?(): number;
  /** Optional lifecycle hooks triggered on completing portal entry / starting portal exit */
  onEnterWorld?(): void;
  onExitWorld?(): void;
  setInteractive(active: boolean): void;
  resize(width: number, height: number): void;
  update(dt: number, elapsed: number): void;
  onPointerMove(e: PointerEvent, dom: HTMLCanvasElement): void;
  onPointerDown(e: PointerEvent, dom: HTMLCanvasElement): void;
  onPointerUp(e: PointerEvent, dom: HTMLCanvasElement): void;
  onWheel(e: WheelEvent): void;
  onKeyDown(e: KeyboardEvent): void;
  onKeyUp?(e: KeyboardEvent): void;
  onPointerLockChange?(locked: boolean): void;
  onWindowBlur?(): void;
}
