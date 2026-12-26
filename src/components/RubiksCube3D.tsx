import React, { useEffect, useImperativeHandle, useRef, forwardRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { detectSoftwareGl, prefersReducedMotion } from '../utils/webgl';
import { useTheme } from '../context/ThemeContext';

export interface RubiksCube3DHandle {
  executeMove: (move: string) => void;
  scramble: (moves: string[]) => void;
  solveMoves: (moves: string[]) => void;
  resetSolved: () => void;
}

interface RubiksCube3DProps {
  autoRotate: boolean;
  onBusyChange?: (busy: boolean) => void;
}

interface MoveSpec {
  axis: 'x' | 'y' | 'z';
  layer: number;
  angle: number;
}

const MOVE_MAP: Record<string, MoveSpec> = {
  R: { axis: 'x', layer: 1, angle: -Math.PI / 2 },
  "R'": { axis: 'x', layer: 1, angle: Math.PI / 2 },
  R2: { axis: 'x', layer: 1, angle: Math.PI },
  L: { axis: 'x', layer: -1, angle: Math.PI / 2 },
  "L'": { axis: 'x', layer: -1, angle: -Math.PI / 2 },
  L2: { axis: 'x', layer: -1, angle: Math.PI },
  U: { axis: 'y', layer: 1, angle: -Math.PI / 2 },
  "U'": { axis: 'y', layer: 1, angle: Math.PI / 2 },
  U2: { axis: 'y', layer: 1, angle: Math.PI },
  D: { axis: 'y', layer: -1, angle: Math.PI / 2 },
  "D'": { axis: 'y', layer: -1, angle: -Math.PI / 2 },
  D2: { axis: 'y', layer: -1, angle: Math.PI },
  F: { axis: 'z', layer: 1, angle: -Math.PI / 2 },
  "F'": { axis: 'z', layer: 1, angle: Math.PI / 2 },
  F2: { axis: 'z', layer: 1, angle: Math.PI },
  B: { axis: 'z', layer: -1, angle: Math.PI / 2 },
  "B'": { axis: 'z', layer: -1, angle: -Math.PI / 2 },
  B2: { axis: 'z', layer: -1, angle: Math.PI },
};

const STICKER_COLORS = {
  U: 0xf8fafc, // Crisp White
  D: 0xfacc15, // Vibrant Yellow
  F: 0x10b981, // Emerald Green
  B: 0x2563eb, // Cobalt Blue
  L: 0xf97316, // Tangerine Orange
  R: 0xef4444, // Racing Red
};

const SPACING = 1.03;

// Create subtle procedural radial contact shadow texture (zero external assets)
function createContactShadowTexture(): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createRadialGradient(size / 2, size / 2, 16, size / 2, size / 2, size / 2);
    grad.addColorStop(0, 'rgba(0, 0, 0, 0.72)');
    grad.addColorStop(0.55, 'rgba(0, 0, 0, 0.25)');
    grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export const RubiksCube3D = forwardRef<RubiksCube3DHandle, RubiksCube3DProps>(
  ({ autoRotate, onBusyChange }, ref) => {
    const mountRef = useRef<HTMLDivElement | null>(null);
    const { theme } = useTheme();
    const themeRef = useRef(theme);
    const applyThemeRef = useRef<((t: 'light' | 'dark') => void) | null>(null);
    const autoRotateRef = useRef(autoRotate);
    const onBusyChangeRef = useRef(onBusyChange);
    const queueRef = useRef<{ move: string; fast?: boolean }[]>([]);
    const resetSignalRef = useRef(false);
    const [contextLost, setContextLost] = useState(false);

    useEffect(() => {
      themeRef.current = theme;
      applyThemeRef.current?.(theme);
    }, [theme]);

    useEffect(() => {
      autoRotateRef.current = autoRotate;
    }, [autoRotate]);

    useEffect(() => {
      onBusyChangeRef.current = onBusyChange;
    }, [onBusyChange]);

    useImperativeHandle(ref, () => ({
      executeMove: (move: string) => {
        if (MOVE_MAP[move]) {
          queueRef.current.push({ move, fast: false });
        }
      },
      scramble: (moves: string[]) => {
        queueRef.current = moves
          .filter((m) => Boolean(MOVE_MAP[m]))
          .map((move) => ({ move, fast: true }));
      },
      solveMoves: (moves: string[]) => {
        queueRef.current = moves
          .filter((m) => Boolean(MOVE_MAP[m]))
          .map((move) => ({ move, fast: true }));
      },
      resetSolved: () => {
        queueRef.current = [];
        resetSignalRef.current = true;
      },
    }));

    useEffect(() => {
      const container = mountRef.current;
      if (!container) return;

      const isSoftwareGl = detectSoftwareGl();
      const reducedMotion = prefersReducedMotion();

      let width = container.clientWidth || 520;
      let height = container.clientHeight || 380;

      const scene = new THREE.Scene();
      scene.background = new THREE.Color('#eceae4');

      const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 100);
      const getCamDist = (w: number) => (w < 460 ? 1.18 : 1.0);
      const scaleInit = getCamDist(width);
      camera.position.set(5.4 * scaleInit, 4.3 * scaleInit, 5.8 * scaleInit);

      let renderer: THREE.WebGLRenderer;
      try {
        renderer = new THREE.WebGLRenderer({
          antialias: !isSoftwareGl,
          powerPreference: 'high-performance',
        });
      } catch {
        setContextLost(true);
        return;
      }

      renderer.outputColorSpace = THREE.SRGBColorSpace;
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.06;
      renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
      renderer.setSize(width, height);
      renderer.domElement.style.display = 'block';
      renderer.domElement.style.width = '100%';
      renderer.domElement.style.height = '100%';
      renderer.domElement.style.touchAction = 'none';
      container.appendChild(renderer.domElement);

      const handleContextLost = (e: Event) => {
        e.preventDefault();
        setContextLost(true);
      };
      const handleContextRestored = () => setContextLost(false);
      renderer.domElement.addEventListener('webglcontextlost', handleContextLost);
      renderer.domElement.addEventListener('webglcontextrestored', handleContextRestored);

      // Studio Environment IBL
      const pmrem = new THREE.PMREMGenerator(renderer);
      const envTarget = pmrem.fromScene(new RoomEnvironment(), 0.04);
      scene.environment = envTarget.texture;
      pmrem.dispose();

      // Crisp daylight 3-Point Warm/Cool Lighting
      const hemi = new THREE.HemisphereLight(0xffffff, 0xcbd5e1, 1.25);
      scene.add(hemi);

      const key = new THREE.DirectionalLight(0xfff9f0, 2.0);
      key.position.set(7, 10, 8);
      scene.add(key);

      const rim = new THREE.DirectionalLight(0x1d4ed8, 1.15);
      rim.position.set(-7, -3, -6);
      scene.add(rim);

      // OrbitControls
      const controls = new OrbitControls(camera, renderer.domElement);
      controls.enablePan = false;
      controls.enableZoom = true;
      controls.minDistance = 5.0;
      controls.maxDistance = 13.0;
      controls.enableDamping = !isSoftwareGl;
      controls.dampingFactor = 0.07;
      controls.autoRotate = !isSoftwareGl && !reducedMotion && autoRotateRef.current;
      controls.autoRotateSpeed = 1.65;

      // Grounding Contact Shadow Plane (gives realistic elevation off gallery floor)
      const shadowTex = createContactShadowTexture();
      const shadowGeo = new THREE.PlaneGeometry(5.6, 5.6);
      const shadowMat = new THREE.MeshBasicMaterial({
        map: shadowTex,
        transparent: true,
        opacity: 0.34,
        depthWrite: false,
      });
      const shadowPlane = new THREE.Mesh(shadowGeo, shadowMat);
      shadowPlane.rotation.x = -Math.PI / 2;
      shadowPlane.position.y = -2.35;
      scene.add(shadowPlane);

      const applyTheme = (t: 'light' | 'dark') => {
        const isDark = t === 'dark';
        scene.background = new THREE.Color(isDark ? '#121212' : '#E7E3DA');
        shadowMat.opacity = isDark ? 0.65 : 0.36;
        hemi.intensity = isDark ? 0.92 : 1.25;
        rim.color.setHex(isDark ? 0xd4ff3f : 0xff4d00);
      };
      applyThemeRef.current = applyTheme;
      applyTheme(themeRef.current);

      // Cube Assembly
      const cubeRoot = new THREE.Group();
      scene.add(cubeRoot);

      const pivot = new THREE.Group();
      cubeRoot.add(pivot);

      const bodyGeo = new RoundedBoxGeometry(0.95, 0.95, 0.95, 3, 0.09);
      const stickerGeo = new RoundedBoxGeometry(0.79, 0.79, 0.04, 2, 0.02);

      const bodyMat = new THREE.MeshPhysicalMaterial({
        color: 0x101218,
        roughness: 0.34,
        metalness: 0.12,
        clearcoat: 0.45,
        clearcoatRoughness: 0.25,
      });

      const stickerMats: Record<keyof typeof STICKER_COLORS, THREE.MeshPhysicalMaterial> = {
        U: new THREE.MeshPhysicalMaterial({
          color: STICKER_COLORS.U,
          roughness: 0.16,
          metalness: 0.04,
          clearcoat: 1.0,
          clearcoatRoughness: 0.06,
        }),
        D: new THREE.MeshPhysicalMaterial({
          color: STICKER_COLORS.D,
          roughness: 0.16,
          metalness: 0.04,
          clearcoat: 1.0,
          clearcoatRoughness: 0.06,
        }),
        F: new THREE.MeshPhysicalMaterial({
          color: STICKER_COLORS.F,
          roughness: 0.16,
          metalness: 0.04,
          clearcoat: 1.0,
          clearcoatRoughness: 0.06,
        }),
        B: new THREE.MeshPhysicalMaterial({
          color: STICKER_COLORS.B,
          roughness: 0.16,
          metalness: 0.04,
          clearcoat: 1.0,
          clearcoatRoughness: 0.06,
        }),
        L: new THREE.MeshPhysicalMaterial({
          color: STICKER_COLORS.L,
          roughness: 0.16,
          metalness: 0.04,
          clearcoat: 1.0,
          clearcoatRoughness: 0.06,
        }),
        R: new THREE.MeshPhysicalMaterial({
          color: STICKER_COLORS.R,
          roughness: 0.16,
          metalness: 0.04,
          clearcoat: 1.0,
          clearcoatRoughness: 0.06,
        }),
      };

      const cubies: THREE.Group[] = [];
      const initialCoords: { x: number; y: number; z: number }[] = [];

      const buildSticker = (
        face: keyof typeof STICKER_COLORS,
        pos: [number, number, number],
        rot: [number, number, number],
      ) => {
        const mesh = new THREE.Mesh(stickerGeo, stickerMats[face]);
        mesh.position.set(pos[0], pos[1], pos[2]);
        mesh.rotation.set(rot[0], rot[1], rot[2]);
        return mesh;
      };

      for (let x = -1; x <= 1; x++) {
        for (let y = -1; y <= 1; y++) {
          for (let z = -1; z <= 1; z++) {
            const cubie = new THREE.Group();
            cubie.position.set(x * SPACING, y * SPACING, z * SPACING);

            const core = new THREE.Mesh(bodyGeo, bodyMat);
            cubie.add(core);

            const offset = 0.475;
            if (y === 1) cubie.add(buildSticker('U', [0, offset, 0], [-Math.PI / 2, 0, 0]));
            if (y === -1) cubie.add(buildSticker('D', [0, -offset, 0], [Math.PI / 2, 0, 0]));
            if (z === 1) cubie.add(buildSticker('F', [0, 0, offset], [0, 0, 0]));
            if (z === -1) cubie.add(buildSticker('B', [0, 0, -offset], [0, Math.PI, 0]));
            if (x === -1) cubie.add(buildSticker('L', [-offset, 0, 0], [0, -Math.PI / 2, 0]));
            if (x === 1) cubie.add(buildSticker('R', [offset, 0, 0], [0, Math.PI / 2, 0]));

            cubeRoot.add(cubie);
            cubies.push(cubie);
            initialCoords.push({ x, y, z });
          }
        }
      }

      const snapCubeToGrid = () => {
        cubies.forEach((c) => {
          c.position.set(
            Math.round(c.position.x / SPACING) * SPACING,
            Math.round(c.position.y / SPACING) * SPACING,
            Math.round(c.position.z / SPACING) * SPACING,
          );
          const e = new THREE.Euler().setFromQuaternion(c.quaternion);
          e.x = Math.round(e.x / (Math.PI / 2)) * (Math.PI / 2);
          e.y = Math.round(e.y / (Math.PI / 2)) * (Math.PI / 2);
          e.z = Math.round(e.z / (Math.PI / 2)) * (Math.PI / 2);
          c.quaternion.setFromEuler(e);
        });
      };

      const resetAllCubies = () => {
        pivot.rotation.set(0, 0, 0);
        cubies.forEach((c, idx) => {
          cubeRoot.attach(c);
          const coord = initialCoords[idx];
          c.position.set(coord.x * SPACING, coord.y * SPACING, coord.z * SPACING);
          c.quaternion.identity();
        });
      };

      // Active turn state
      let activeTurn: {
        spec: MoveSpec;
        groupCubies: THREE.Group[];
        progress: number;
        duration: number;
      } | null = null;
      let wasBusy = false;

      if (!isSoftwareGl) {
        renderer.compile(scene, camera);
      }

      const onResize = () => {
        if (!container) return;
        width = container.clientWidth || 520;
        height = container.clientHeight || 380;
        camera.aspect = width / height;
        camera.updateProjectionMatrix();
        renderer.setSize(width, height);
      };
      const resizeObserver = new ResizeObserver(onResize);
      resizeObserver.observe(container);

      let disposed = false;
      let frameId = 0;
      let lastTime = performance.now();
      let floatTime = 0;

      function afterDraw(cb: () => void) {
        const gl = renderer.getContext() as WebGL2RenderingContext;
        const sync = gl.fenceSync?.(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
        gl.flush();
        const poll = () => {
          if (disposed) {
            if (sync) gl.deleteSync?.(sync);
            return;
          }
          const state = sync && gl.getSyncParameter?.(sync, gl.SYNC_STATUS);
          if (state === gl.UNSIGNALED) {
            frameId = window.setTimeout(poll, 5);
          } else {
            if (sync) gl.deleteSync?.(sync);
            frameId = window.setTimeout(cb, 80);
          }
        };
        frameId = window.setTimeout(poll, 5);
      }

      const tick = (now: number) => {
        if (disposed) return;
        const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
        lastTime = now;

        // Handle Reset
        if (resetSignalRef.current) {
          resetSignalRef.current = false;
          activeTurn = null;
          resetAllCubies();
        }

        // Start next queued turn
        if (!activeTurn && queueRef.current.length > 0) {
          const next = queueRef.current.shift()!;
          const spec = MOVE_MAP[next.move];
          if (spec) {
            const matching = cubies.filter(
              (c) => Math.round(c.position[spec.axis] / SPACING) === spec.layer,
            );
            pivot.rotation.set(0, 0, 0);
            matching.forEach((c) => pivot.attach(c));
            activeTurn = {
              spec,
              groupCubies: matching,
              progress: 0,
              duration: reducedMotion ? 0.01 : next.fast ? 0.14 : 0.28,
            };
          }
        }

        // Advance active turn
        if (activeTurn) {
          activeTurn.progress = Math.min(1, activeTurn.progress + dt / activeTurn.duration);
          // Smooth cubic ease-out
          const eased = 1 - Math.pow(1 - activeTurn.progress, 3);
          pivot.rotation[activeTurn.spec.axis] = activeTurn.spec.angle * eased;

          if (activeTurn.progress >= 1) {
            pivot.rotation[activeTurn.spec.axis] = activeTurn.spec.angle;
            activeTurn.groupCubies.forEach((c) => cubeRoot.attach(c));
            pivot.rotation.set(0, 0, 0);
            snapCubeToGrid();
            activeTurn = null;
          }
        }

        const isBusy = Boolean(activeTurn || queueRef.current.length > 0);
        if (isBusy !== wasBusy) {
          wasBusy = isBusy;
          onBusyChangeRef.current?.(isBusy);
        }

        // Subtle zero-gravity floating hover
        if (!reducedMotion) {
          floatTime += dt;
          cubeRoot.position.y = Math.sin(floatTime * 1.4) * 0.12;
        }

        controls.autoRotate = !isSoftwareGl && !reducedMotion && autoRotateRef.current;
        controls.update();

        renderer.render(scene, camera);

        if (isSoftwareGl) {
          afterDraw(() => tick(performance.now()));
        } else {
          frameId = requestAnimationFrame(tick);
        }
      };

      tick(performance.now());

      return () => {
        disposed = true;
        applyThemeRef.current = null;
        cancelAnimationFrame(frameId);
        clearTimeout(frameId);
        resizeObserver.disconnect();
        controls.dispose();
        renderer.domElement.removeEventListener('webglcontextlost', handleContextLost);
        renderer.domElement.removeEventListener('webglcontextrestored', handleContextRestored);
        bodyGeo.dispose();
        stickerGeo.dispose();
        shadowGeo.dispose();
        shadowTex.dispose();
        shadowMat.dispose();
        bodyMat.dispose();
        Object.values(stickerMats).forEach((m) => m.dispose());
        envTarget.dispose();
        renderer.dispose();
        if (renderer.domElement.parentNode === container) {
          container.removeChild(renderer.domElement);
        }
      };
    }, []);

    return (
      <div className="relative w-full h-full min-h-[300px] sm:min-h-[390px] lg:min-h-[430px] overflow-hidden bg-[#E7E3DA] dark:bg-[#121212] transition-colors">
        <div
          ref={mountRef}
          className={`w-full h-full cursor-grab active:cursor-grabbing ${contextLost ? 'opacity-0' : 'opacity-100'}`}
          aria-label="Interactive 3D Rubik's Cube"
        />
        {contextLost && (
          <div className="absolute inset-0 flex items-center justify-center text-xs text-zinc-600 px-4 text-center">
            3D WebGL context paused. Reload to restore.
          </div>
        )}
      </div>
    );
  },
);

RubiksCube3D.displayName = 'RubiksCube3D';
