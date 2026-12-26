import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { detectSoftwareGl, prefersReducedMotion } from '../utils/webgl';
import { useTheme } from '../context/ThemeContext';

const _dummy = new THREE.Object3D();
const _targetRot = new THREE.Vector2();

export const HeroScene3D: React.FC = () => {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const { theme } = useTheme();
  const themeRef = useRef(theme);
  const applyThemeRef = useRef<((t: 'light' | 'dark') => void) | null>(null);
  const [contextLost, setContextLost] = useState(false);

  useEffect(() => {
    themeRef.current = theme;
    applyThemeRef.current?.(theme);
  }, [theme]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const isSoftwareGl = detectSoftwareGl();
    const reducedMotion = prefersReducedMotion();

    let width = container.clientWidth || window.innerWidth;
    let height = container.clientHeight || 680;

    const scene = new THREE.Scene();
    const bgLight = new THREE.Color('#f5f4f0');
    const bgDark = new THREE.Color('#07080a');
    scene.background = (themeRef.current === 'dark' ? bgDark : bgLight).clone();
    scene.fog = new THREE.FogExp2(themeRef.current === 'dark' ? '#07080a' : '#f5f4f0', 0.048);

    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
    camera.position.set(0, 0.35, 11.4);

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        alpha: false,
        powerPreference: 'high-performance',
      });
    } catch {
      setContextLost(true);
      return;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.shadowMap.enabled = false;
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    container.appendChild(renderer.domElement);

    const handleContextLost = (e: Event) => {
      e.preventDefault();
      setContextLost(true);
    };
    const handleContextRestored = () => setContextLost(false);
    renderer.domElement.addEventListener('webglcontextlost', handleContextLost);
    renderer.domElement.addEventListener('webglcontextrestored', handleContextRestored);

    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envTarget = pmremGenerator.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = envTarget.texture;
    pmremGenerator.dispose();

    const hemiLight = new THREE.HemisphereLight(0xffffff, 0xcbd5e1, 1.3);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfff5eb, 2.1);
    keyLight.position.set(8, 10, 8);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xe84118, 1.85);
    rimLight.position.set(-7, -2, -5);
    scene.add(rimLight);

    const accentPoint = new THREE.PointLight(0xff5429, 16, 22, 2);
    accentPoint.position.set(3.2, 2.2, 4.8);
    scene.add(accentPoint);

    const geometries: THREE.BufferGeometry[] = [];
    const materials: THREE.Material[] = [];

    const trackGeo = <T extends THREE.BufferGeometry>(g: T): T => {
      geometries.push(g);
      return g;
    };
    const trackMat = <T extends THREE.Material>(m: T): T => {
      materials.push(m);
      return m;
    };

    const sculptureRoot = new THREE.Group();
    const updateSculptureLayout = (w: number, h: number) => {
      const aspect = w / Math.max(1, h);
      if (w >= 1024) {
        sculptureRoot.position.set(3.15, 0.25, -0.4);
        sculptureRoot.scale.setScalar(1.0);
        camera.position.z = 11.4;
      } else if (w >= 640) {
        sculptureRoot.position.set(1.5, 0.6, -1.2);
        sculptureRoot.scale.setScalar(0.86);
        camera.position.z = 12.2;
      } else {
        sculptureRoot.position.set(0.35, 1.5, -1.6);
        sculptureRoot.scale.setScalar(aspect < 0.65 ? 0.72 : 0.8);
        camera.position.z = 12.8;
      }
    };
    updateSculptureLayout(width, height);
    scene.add(sculptureRoot);

    // Theme-reactive PBR Materials (Signal Flame-Orange + Obsidian + Brushed Steel)
    const primaryRingMat = trackMat(
      new THREE.MeshPhysicalMaterial({
        color: 0x111318,
        metalness: 0.82,
        roughness: 0.22,
        clearcoat: 0.85,
        clearcoatRoughness: 0.12,
      }),
    );

    const brushedSteelMat = trackMat(
      new THREE.MeshPhysicalMaterial({
        color: 0x71717a,
        metalness: 0.92,
        roughness: 0.24,
        anisotropy: 0.7,
        clearcoat: 0.35,
      }),
    );

    const flameOrangeMat = trackMat(
      new THREE.MeshPhysicalMaterial({
        color: 0xe84118,
        metalness: 0.62,
        roughness: 0.2,
        emissive: 0x7c1d06,
        emissiveIntensity: 0.25,
        clearcoat: 0.9,
        clearcoatRoughness: 0.1,
      }),
    );

    const coreMat = trackMat(
      new THREE.MeshPhysicalMaterial({
        color: 0x12141a,
        metalness: 0.45,
        roughness: 0.16,
        clearcoat: 1.0,
        clearcoatRoughness: 0.08,
      }),
    );

    const wireframeMat = trackMat(
      new THREE.MeshBasicMaterial({
        color: 0xe84118,
        wireframe: true,
        transparent: true,
        opacity: 0.2,
      }),
    );

    // 1. Core
    const coreGroup = new THREE.Group();
    coreGroup.add(new THREE.Mesh(trackGeo(new THREE.IcosahedronGeometry(0.95, 0)), coreMat));
    coreGroup.add(new THREE.Mesh(trackGeo(new THREE.IcosahedronGeometry(1.22, 1)), wireframeMat));
    const collar = new THREE.Mesh(trackGeo(new THREE.TorusGeometry(1.16, 0.036, 16, 64)), flameOrangeMat);
    collar.rotation.x = Math.PI / 2;
    coreGroup.add(collar);
    sculptureRoot.add(coreGroup);

    // 2. Inner Gimbal Ring
    const innerRingGroup = new THREE.Group();
    innerRingGroup.add(new THREE.Mesh(trackGeo(new THREE.TorusGeometry(2.05, 0.062, 24, 96)), primaryRingMat));
    const pinGeo = trackGeo(new THREE.CylinderGeometry(0.032, 0.032, 0.26, 12));
    for (let i = 0; i < 4; i++) {
      const a = (i * Math.PI) / 2;
      const pin = new THREE.Mesh(pinGeo, flameOrangeMat);
      pin.position.set(Math.cos(a) * 2.05, Math.sin(a) * 2.05, 0);
      pin.rotation.z = a + Math.PI / 2;
      innerRingGroup.add(pin);
    }
    sculptureRoot.add(innerRingGroup);

    // 3. Middle Flame-Orange Gimbal Ring
    const midRingGroup = new THREE.Group();
    midRingGroup.add(new THREE.Mesh(trackGeo(new THREE.TorusGeometry(2.74, 0.048, 20, 112)), flameOrangeMat));
    midRingGroup.add(new THREE.Mesh(trackGeo(new THREE.TorusGeometry(2.83, 0.018, 12, 112)), brushedSteelMat));
    midRingGroup.rotation.set(0.6, 0.25, 0.35);
    sculptureRoot.add(midRingGroup);

    // 4. Outer Degree Ring + 48 Instanced Ticks
    const outerRingGroup = new THREE.Group();
    outerRingGroup.add(new THREE.Mesh(trackGeo(new THREE.TorusGeometry(3.48, 0.025, 16, 128)), brushedSteelMat));

    const tickCount = 48;
    const tickGeo = trackGeo(new THREE.BoxGeometry(0.022, 0.14, 0.022));
    const tickMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0x0b0c10,
        metalness: 0.75,
        roughness: 0.3,
      }),
    );
    const ticks = new THREE.InstancedMesh(tickGeo, tickMat, tickCount);
    for (let i = 0; i < tickCount; i++) {
      const a = (i / tickCount) * Math.PI * 2;
      const major = i % 4 === 0;
      _dummy.position.set(Math.cos(a) * 3.48, Math.sin(a) * 3.48, 0);
      _dummy.rotation.set(0, 0, a - Math.PI / 2);
      _dummy.scale.set(major ? 1.45 : 0.78, major ? 1.65 : 0.72, 1);
      _dummy.updateMatrix();
      ticks.setMatrixAt(i, _dummy.matrix);
    }
    ticks.instanceMatrix.needsUpdate = true;
    ticks.computeBoundingSphere();
    outerRingGroup.add(ticks);
    outerRingGroup.rotation.set(-0.35, 0.45, 0);
    sculptureRoot.add(outerRingGroup);

    // 5. Orbiting Micro-Nodes
    const moteCount = 110;
    const moteGeo = trackGeo(new THREE.OctahedronGeometry(0.036, 0));
    const moteMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0xffffff,
        roughness: 0.25,
        metalness: 0.7,
      }),
    );
    const motes = new THREE.InstancedMesh(moteGeo, moteMat, moteCount);
    const moteColor = new THREE.Color();
    for (let i = 0; i < moteCount; i++) {
      const phi = Math.acos(1 - (2 * (i + 0.5)) / moteCount);
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;
      const radius = 3.9 + (i % 7) * 0.62;
      _dummy.position.set(
        radius * Math.sin(phi) * Math.cos(theta),
        radius * Math.cos(phi) * 0.62,
        radius * Math.sin(phi) * Math.sin(theta) - 0.6,
      );
      _dummy.rotation.set(i * 0.4, i * 0.7, 0);
      _dummy.scale.setScalar(0.55 + ((i * 19) % 10) * 0.1);
      _dummy.updateMatrix();
      motes.setMatrixAt(i, _dummy.matrix);
      moteColor.setHex(i % 3 === 0 ? 0xe84118 : i % 3 === 1 ? 0x52525b : 0xa1a1aa);
      motes.setColorAt(i, moteColor);
    }
    motes.instanceMatrix.needsUpdate = true;
    if (motes.instanceColor) motes.instanceColor.needsUpdate = true;
    motes.computeBoundingSphere();
    sculptureRoot.add(motes);

    // Theme updater (switches instantly with zero reload!)
    const applyTheme = (t: 'light' | 'dark') => {
      const isDark = t === 'dark';
      (scene.background as THREE.Color).copy(isDark ? bgDark : bgLight);
      if (scene.fog) {
        (scene.fog as THREE.FogExp2).color.copy(isDark ? bgDark : bgLight);
      }
      hemiLight.intensity = isDark ? 0.75 : 1.3;
      hemiLight.groundColor.setHex(isDark ? 0x18181b : 0xcbd5e1);
      primaryRingMat.color.setHex(isDark ? 0xe4e4e7 : 0x111318);
      flameOrangeMat.color.setHex(isDark ? 0xff5429 : 0xe84118);
      flameOrangeMat.emissiveIntensity = isDark ? 0.45 : 0.2;
      tickMat.color.setHex(isDark ? 0xf4f4f5 : 0x0b0c10);
      wireframeMat.color.setHex(isDark ? 0xff5429 : 0xe84118);
      wireframeMat.opacity = isDark ? 0.26 : 0.18;
    };
    applyThemeRef.current = applyTheme;
    applyTheme(themeRef.current);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = (e.clientY / window.innerHeight) * 2 - 1;
      _targetRot.set(nx * 0.28, ny * 0.2);
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    let scrollRatio = 0;
    const onScroll = () => {
      scrollRatio = Math.min(1, window.scrollY / Math.max(1, window.innerHeight));
    };
    window.addEventListener('scroll', onScroll, { passive: true });

    const onResize = () => {
      if (!container) return;
      width = container.clientWidth || window.innerWidth;
      height = container.clientHeight || 680;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
      updateSculptureLayout(width, height);
    };
    const resizeObserver = new ResizeObserver(onResize);
    resizeObserver.observe(container);

    let disposed = false;
    let frameId = 0;
    let lastTime = performance.now();
    let elapsed = 0;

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

    const renderFrame = (now: number) => {
      if (disposed) return;
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;

      if (!reducedMotion) {
        elapsed += dt;
        coreGroup.rotation.y = elapsed * 0.42;
        coreGroup.rotation.x = Math.sin(elapsed * 0.5) * 0.28;
        innerRingGroup.rotation.x = elapsed * 0.34;
        innerRingGroup.rotation.y = elapsed * 0.18;
        midRingGroup.rotation.y = -elapsed * 0.26;
        midRingGroup.rotation.z = 0.35 + Math.sin(elapsed * 0.4) * 0.22;
        outerRingGroup.rotation.z = elapsed * 0.12;
        motes.rotation.y = elapsed * 0.045;
      } else {
        coreGroup.rotation.set(0.32, 0.55, 0);
        innerRingGroup.rotation.set(0.4, 0.3, 0);
      }

      sculptureRoot.rotation.y = THREE.MathUtils.damp(
        sculptureRoot.rotation.y,
        _targetRot.x + scrollRatio * 0.42,
        4.2,
        dt,
      );
      sculptureRoot.rotation.x = THREE.MathUtils.damp(
        sculptureRoot.rotation.x,
        _targetRot.y + scrollRatio * 0.2,
        4.2,
        dt,
      );
      camera.position.y = THREE.MathUtils.damp(
        camera.position.y,
        0.35 - scrollRatio * 1.1,
        3.5,
        dt,
      );

      renderer.render(scene, camera);

      if (!reducedMotion) {
        if (isSoftwareGl) {
          afterDraw(() => renderFrame(performance.now()));
        } else {
          frameId = requestAnimationFrame(renderFrame);
        }
      }
    };

    renderFrame(performance.now());

    return () => {
      disposed = true;
      applyThemeRef.current = null;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      resizeObserver.disconnect();
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('scroll', onScroll);
      renderer.domElement.removeEventListener('webglcontextlost', handleContextLost);
      renderer.domElement.removeEventListener('webglcontextrestored', handleContextRestored);
      geometries.forEach((g) => g.dispose());
      materials.forEach((m) => m.dispose());
      envTarget.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      className="absolute inset-0 overflow-hidden pointer-events-none select-none"
      aria-hidden="true"
    >
      <div
        ref={mountRef}
        className={`w-full h-full transition-opacity duration-500 ${contextLost ? 'opacity-0' : 'opacity-100'}`}
      />
      {/* Directional contrast scrim adapting seamlessly to Light & Dark theme */}
      <div
        className="absolute inset-0 dark:hidden"
        style={{
          background:
            'linear-gradient(90deg, rgba(245,244,240,0.92) 0%, rgba(245,244,240,0.72) 45%, rgba(245,244,240,0.28) 78%, rgba(245,244,240,0.48) 100%)',
        }}
      />
      <div
        className="absolute inset-0 hidden dark:block"
        style={{
          background:
            'linear-gradient(90deg, rgba(7,8,10,0.92) 0%, rgba(7,8,10,0.74) 45%, rgba(7,8,10,0.34) 78%, rgba(7,8,10,0.52) 100%)',
        }}
      />
    </div>
  );
};
