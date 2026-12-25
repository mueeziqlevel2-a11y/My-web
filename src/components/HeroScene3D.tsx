import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { detectSoftwareGl, prefersReducedMotion } from '../utils/webgl';

// Pre-allocated scratch helpers to prevent per-frame GC allocations
const _dummy = new THREE.Object3D();
const _targetRot = new THREE.Vector2();

export const HeroScene3D: React.FC = () => {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [contextLost, setContextLost] = useState(false);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const isSoftwareGl = detectSoftwareGl();
    const reducedMotion = prefersReducedMotion();

    let width = container.clientWidth || window.innerWidth;
    let height = container.clientHeight || 680;

    // Bright Off-White Gallery Studio background & matching atmospheric fog
    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#f6f5f1');
    scene.fog = new THREE.FogExp2('#f6f5f1', 0.048);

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

    // Procedural Studio Environment Map for crisp obsidian & chrome reflections
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envTarget = pmremGenerator.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = envTarget.texture;
    pmremGenerator.dispose();

    // Balanced daylight studio 3-point lighting rig
    const hemiLight = new THREE.HemisphereLight(0xffffff, 0xcbd5e1, 1.35);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfff9f0, 2.1);
    keyLight.position.set(8, 10, 8);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x1d4ed8, 1.6);
    rimLight.position.set(-7, -2, -5);
    scene.add(rimLight);

    const accentPoint = new THREE.PointLight(0x2563eb, 14, 22, 2);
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

    // === Composite Kinetic Astrolabe Sculpture (high contrast dark obsidian + cobalt + brushed steel) ===
    const sculptureRoot = new THREE.Group();
    const updateSculptureLayout = (w: number, h: number) => {
      const aspect = w / Math.max(1, h);
      if (w >= 1024) {
        sculptureRoot.position.set(3.05, 0.25, 0);
        sculptureRoot.scale.setScalar(1.0);
        camera.position.z = 11.4;
      } else if (w >= 640) {
        sculptureRoot.position.set(1.6, 0.5, -1.0);
        sculptureRoot.scale.setScalar(0.88);
        camera.position.z = 12.2;
      } else {
        // Mobile portrait: gently framed behind upper-right area without crowding text
        sculptureRoot.position.set(0.35, 1.45, -1.5);
        sculptureRoot.scale.setScalar(aspect < 0.65 ? 0.72 : 0.8);
        camera.position.z = 12.8;
      }
    };
    updateSculptureLayout(width, height);
    scene.add(sculptureRoot);

    // High-contrast tactile studio materials against off-white canvas
    const obsidianRingMat = trackMat(
      new THREE.MeshPhysicalMaterial({
        color: 0x11141c,
        metalness: 0.78,
        roughness: 0.22,
        clearcoat: 0.85,
        clearcoatRoughness: 0.12,
      }),
    );

    const brushedSteelMat = trackMat(
      new THREE.MeshPhysicalMaterial({
        color: 0x64748b,
        metalness: 0.92,
        roughness: 0.24,
        anisotropy: 0.7,
        clearcoat: 0.35,
      }),
    );

    const royalCobaltMat = trackMat(
      new THREE.MeshPhysicalMaterial({
        color: 0x1d4ed8,
        metalness: 0.65,
        roughness: 0.2,
        clearcoat: 0.9,
        clearcoatRoughness: 0.1,
      }),
    );

    const porcelainCoreMat = trackMat(
      new THREE.MeshPhysicalMaterial({
        color: 0x0f172a,
        metalness: 0.45,
        roughness: 0.16,
        clearcoat: 1.0,
        clearcoatRoughness: 0.08,
      }),
    );

    const glassShellMat = trackMat(
      new THREE.MeshPhysicalMaterial({
        color: 0x93c5fd,
        metalness: 0.05,
        roughness: 0.08,
        transmission: isSoftwareGl ? 0 : 0.72,
        transparent: true,
        opacity: isSoftwareGl ? 0.25 : 0.82,
        ior: 1.52,
        thickness: 1.1,
        clearcoat: 1.0,
        depthWrite: false,
      }),
    );

    const wireframeMat = trackMat(
      new THREE.MeshBasicMaterial({
        color: 0x1e3a8a,
        wireframe: true,
        transparent: true,
        opacity: 0.18,
      }),
    );

    // 1. Central Core Assembly
    const coreGroup = new THREE.Group();
    coreGroup.add(new THREE.Mesh(trackGeo(new THREE.IcosahedronGeometry(1.02, 0)), porcelainCoreMat));
    coreGroup.add(new THREE.Mesh(trackGeo(new THREE.IcosahedronGeometry(1.24, 1)), wireframeMat));

    const shellMesh = new THREE.Mesh(trackGeo(new THREE.OctahedronGeometry(1.48, 0)), glassShellMat);
    shellMesh.renderOrder = 3;
    coreGroup.add(shellMesh);

    const collar = new THREE.Mesh(trackGeo(new THREE.TorusGeometry(1.16, 0.038, 16, 64)), royalCobaltMat);
    collar.rotation.x = Math.PI / 2;
    coreGroup.add(collar);
    sculptureRoot.add(coreGroup);

    // 2. Inner Obsidian Gimbal Ring + 4 Cobalt Pins
    const innerRingGroup = new THREE.Group();
    innerRingGroup.add(new THREE.Mesh(trackGeo(new THREE.TorusGeometry(2.05, 0.068, 24, 96)), obsidianRingMat));
    const pinGeo = trackGeo(new THREE.CylinderGeometry(0.034, 0.034, 0.28, 12));
    for (let i = 0; i < 4; i++) {
      const a = (i * Math.PI) / 2;
      const pin = new THREE.Mesh(pinGeo, royalCobaltMat);
      pin.position.set(Math.cos(a) * 2.05, Math.sin(a) * 2.05, 0);
      pin.rotation.z = a + Math.PI / 2;
      innerRingGroup.add(pin);
    }
    sculptureRoot.add(innerRingGroup);

    // 3. Middle Cobalt Gimbal Ring + Steel Rim
    const midRingGroup = new THREE.Group();
    midRingGroup.add(new THREE.Mesh(trackGeo(new THREE.TorusGeometry(2.72, 0.052, 20, 112)), royalCobaltMat));
    midRingGroup.add(new THREE.Mesh(trackGeo(new THREE.TorusGeometry(2.81, 0.02, 12, 112)), brushedSteelMat));
    midRingGroup.rotation.set(0.6, 0.25, 0.35);
    sculptureRoot.add(midRingGroup);

    // 4. Outer Precision Degree Ring + 48 Instanced Tick Marks
    const outerRingGroup = new THREE.Group();
    outerRingGroup.add(new THREE.Mesh(trackGeo(new THREE.TorusGeometry(3.46, 0.026, 16, 128)), brushedSteelMat));

    const tickCount = 48;
    const tickGeo = trackGeo(new THREE.BoxGeometry(0.024, 0.14, 0.024));
    const tickMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0x0f172a,
        metalness: 0.75,
        roughness: 0.3,
      }),
    );
    const ticks = new THREE.InstancedMesh(tickGeo, tickMat, tickCount);
    for (let i = 0; i < tickCount; i++) {
      const a = (i / tickCount) * Math.PI * 2;
      const major = i % 4 === 0;
      _dummy.position.set(Math.cos(a) * 3.46, Math.sin(a) * 3.46, 0);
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

    // 5. Orbiting Architectural Nodes (120 instanced micro-octahedra)
    const moteCount = 120;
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
      const radius = 3.85 + (i % 7) * 0.65;
      _dummy.position.set(
        radius * Math.sin(phi) * Math.cos(theta),
        radius * Math.cos(phi) * 0.65,
        radius * Math.sin(phi) * Math.sin(theta) - 0.5,
      );
      _dummy.rotation.set(i * 0.4, i * 0.7, 0);
      _dummy.scale.setScalar(0.55 + ((i * 19) % 10) * 0.1);
      _dummy.updateMatrix();
      motes.setMatrixAt(i, _dummy.matrix);
      moteColor.setHex(i % 3 === 0 ? 0x1d4ed8 : i % 3 === 1 ? 0x0f172a : 0x64748b);
      motes.setColorAt(i, moteColor);
    }
    motes.instanceMatrix.needsUpdate = true;
    if (motes.instanceColor) motes.instanceColor.needsUpdate = true;
    motes.computeBoundingSphere();
    sculptureRoot.add(motes);

    // Architectural drafting floor grid
    const gridHelper = new THREE.GridHelper(38, 38, 0xcbd5e1, 0xe4e4e7);
    gridHelper.position.set(0, -4.6, -2);
    const gridMats = Array.isArray(gridHelper.material)
      ? gridHelper.material
      : [gridHelper.material];
    gridMats.forEach((m) => {
      m.transparent = true;
      m.opacity = 0.65;
      trackMat(m);
    });
    trackGeo(gridHelper.geometry);
    scene.add(gridHelper);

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
        shellMesh.rotation.z = -elapsed * 0.3;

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

      {contextLost && (
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 72% 40%, rgba(29,78,216,0.1) 0%, rgba(246,245,241,0) 58%), #f6f5f1',
          }}
        />
      )}

      {/* Soft off-white directional readability scrim so black-ink typography stays ultra-sharp on desktop & mobile */}
      <div
        className="absolute inset-0 hidden lg:block"
        style={{
          background:
            'linear-gradient(90deg, rgba(246,245,241,0.92) 0%, rgba(246,245,241,0.72) 45%, rgba(246,245,241,0.16) 76%, rgba(246,245,241,0.38) 100%)',
        }}
      />
      <div
        className="absolute inset-0 lg:hidden"
        style={{
          background:
            'linear-gradient(180deg, rgba(246,245,241,0.82) 0%, rgba(246,245,241,0.68) 45%, rgba(246,245,241,0.88) 100%)',
        }}
      />
      <div
        className="absolute inset-x-0 bottom-0 h-28"
        style={{
          background: 'linear-gradient(to top, #f6f5f1 0%, rgba(246,245,241,0) 100%)',
        }}
      />
    </div>
  );
};
