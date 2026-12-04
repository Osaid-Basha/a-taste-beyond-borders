import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { getAdaptiveDpr, supportsWebGL } from '../../utils/webglSupport';

interface Hero3DStageProps {
  reducedMotion: boolean;
  onWebGLUnavailable?: () => void;
}

export function Hero3DStage({ reducedMotion, onWebGLUnavailable }: Hero3DStageProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container || reducedMotion || !supportsWebGL()) {
      onWebGLUnavailable?.();
      return;
    }

    const dpr = getAdaptiveDpr();
    let width = container.clientWidth || 460;
    let height = container.clientHeight || 460;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'default',
      });
    } catch {
      onWebGLUnavailable?.();
      return;
    }

    renderer.setPixelRatio(dpr);
    renderer.setSize(width, height);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(34, width / height, 0.1, 40);
    camera.position.set(0, 0.4, 7.2);

    // Cinematic warm heritage lighting
    const ambient = new THREE.AmbientLight('#EDE1CA', 0.95);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight('#FFEAD0', 2.1);
    keyLight.position.set(4, 6, 5);
    scene.add(keyLight);

    const rimLight = new THREE.PointLight('#C3A064', 2.4, 14);
    rimLight.position.set(-3.5, 2.2, -2.5);
    scene.add(rimLight);

    const warmUnderLight = new THREE.PointLight('#721F25', 1.2, 10);
    warmUnderLight.position.set(2.5, -2.2, 2);
    scene.add(warmUnderLight);

    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    const texLoader = new THREE.TextureLoader();
    const crestTex = texLoader.load('/assets/logo-1927.webp');
    crestTex.colorSpace = THREE.SRGBColorSpace;
    const jarFrontTex = texLoader.load('/assets/product-tahini-duo.webp');
    jarFrontTex.colorSpace = THREE.SRGBColorSpace;
    const pistachioTex = texLoader.load('/assets/product-pistachio-wheel.webp');
    pistachioTex.colorSpace = THREE.SRGBColorSpace;

    // 1. Sculpted Heritage Tahini Jar (LatheGeometry silhouette)
    const profile: THREE.Vector2[] = [
      new THREE.Vector2(0.0, -1.15),
      new THREE.Vector2(0.76, -1.15),
      new THREE.Vector2(0.84, -0.95),
      new THREE.Vector2(0.74, -0.1),
      new THREE.Vector2(0.82, 0.55),
      new THREE.Vector2(0.78, 0.85),
      new THREE.Vector2(0.68, 0.94),
      new THREE.Vector2(0.68, 1.0),
    ];
    const jarGeo = new THREE.LatheGeometry(profile, 40);
    const jarMat = new THREE.MeshStandardMaterial({
      color: '#EBD3A6',
      roughness: 0.36,
      metalness: 0.08,
    });
    const jarMesh = new THREE.Mesh(jarGeo, jarMat);
    jarMesh.position.set(0.25, 0.05, 0);
    rootGroup.add(jarMesh);

    // Ribbed gold heritage cap
    const capGeo = new THREE.CylinderGeometry(0.73, 0.75, 0.36, 40);
    const capMat = new THREE.MeshStandardMaterial({
      color: '#C3A064',
      roughness: 0.28,
      metalness: 0.62,
    });
    const capMesh = new THREE.Mesh(capGeo, capMat);
    capMesh.position.set(0.25, 1.15, 0);
    rootGroup.add(capMesh);

    // Authentic Crest Emblem medallion floating smoothly onto the front of the jar
    const labelGeo = new THREE.CylinderGeometry(0.815, 0.815, 1.35, 36, 1, true, -Math.PI * 0.42, Math.PI * 0.84);
    const labelMat = new THREE.MeshStandardMaterial({
      map: crestTex,
      transparent: true,
      roughness: 0.4,
      metalness: 0.15,
    });
    const labelArc = new THREE.Mesh(labelGeo, labelMat);
    labelArc.position.set(0.25, 0.0, 0);
    rootGroup.add(labelArc);

    // 2. Pistachio Halawa Wheel companion beside the jar
    const wheelGroup = new THREE.Group();
    wheelGroup.position.set(-1.15, -0.78, 0.72);
    const wheelBodyGeo = new THREE.CylinderGeometry(0.72, 0.75, 0.42, 36);
    const wheelBodyMat = new THREE.MeshStandardMaterial({
      color: '#DEC9A4',
      roughness: 0.72,
      metalness: 0.05,
    });
    const wheelBody = new THREE.Mesh(wheelBodyGeo, wheelBodyMat);
    wheelGroup.add(wheelBody);

    const wheelTopGeo = new THREE.CircleGeometry(0.71, 36);
    const wheelTopMat = new THREE.MeshStandardMaterial({
      map: pistachioTex,
      roughness: 0.55,
    });
    const wheelTop = new THREE.Mesh(wheelTopGeo, wheelTopMat);
    wheelTop.rotation.x = -Math.PI / 2;
    wheelTop.position.y = 0.215;
    wheelGroup.add(wheelTop);

    // Antique cedar wood slice base
    const cedarGeo = new THREE.CylinderGeometry(0.86, 0.88, 0.12, 36);
    const cedarMat = new THREE.MeshStandardMaterial({
      color: '#4F3424',
      roughness: 0.85,
    });
    const cedarBase = new THREE.Mesh(cedarGeo, cedarMat);
    cedarBase.position.y = -0.26;
    wheelGroup.add(cedarBase);
    rootGroup.add(wheelGroup);

    // 3. Soft reflective golden pedestal ring
    const ringGeo = new THREE.TorusGeometry(1.75, 0.025, 16, 72);
    const ringMat = new THREE.MeshStandardMaterial({
      color: '#C3A064',
      metalness: 0.75,
      roughness: 0.22,
      transparent: true,
      opacity: 0.65,
    });
    const haloRing = new THREE.Mesh(ringGeo, ringMat);
    haloRing.rotation.x = Math.PI * 0.46;
    haloRing.position.set(0, -1.25, 0);
    rootGroup.add(haloRing);

    // 4. Instanced 3D Golden Sesame Seeds & Emerald Pistachios (only 2 draw calls)
    const seedCount = 42;
    const seedGeo = new THREE.SphereGeometry(0.045, 10, 8);
    seedGeo.scale(0.68, 1.5, 0.48);
    const seedMat = new THREE.MeshStandardMaterial({
      color: '#D8B87E',
      roughness: 0.42,
      metalness: 0.12,
    });
    const seedMesh = new THREE.InstancedMesh(seedGeo, seedMat, seedCount);
    scene.add(seedMesh);

    const pistCount = 12;
    const pistGeo = new THREE.SphereGeometry(0.085, 12, 10);
    pistGeo.scale(0.82, 1.35, 0.72);
    const pistMat = new THREE.MeshStandardMaterial({
      color: '#6D8347',
      roughness: 0.55,
      metalness: 0.05,
    });
    const pistMesh = new THREE.InstancedMesh(pistGeo, pistMat, pistCount);
    scene.add(pistMesh);

    const dummy = new THREE.Object3D();
    const seedOrbit = Array.from({ length: seedCount }, (_, i) => ({
      angle: (i / seedCount) * Math.PI * 2 + Math.random() * 0.5,
      radius: 1.65 + Math.random() * 1.45,
      y: (Math.random() - 0.5) * 2.9,
      speed: 0.14 + Math.random() * 0.22,
      rotSpeed: 0.6 + Math.random() * 0.9,
    }));

    const pistOrbit = Array.from({ length: pistCount }, (_, i) => ({
      angle: (i / pistCount) * Math.PI * 2,
      radius: 1.9 + Math.random() * 0.85,
      y: (Math.random() - 0.5) * 2.2,
      speed: 0.12 + Math.random() * 0.14,
    }));

    // Pointer + scroll interaction state
    let targetPtrX = 0;
    let targetPtrY = 0;
    let curPtrX = 0;
    let curPtrY = 0;

    const onPointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / Math.max(rect.width, 1) - 0.5) * 2;
      const ny = ((e.clientY - rect.top) / Math.max(rect.height, 1) - 0.5) * 2;
      targetPtrX = Math.max(-1, Math.min(1, nx));
      targetPtrY = Math.max(-1, Math.min(1, ny));
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    const onResize = () => {
      if (!container) return;
      width = container.clientWidth || 460;
      height = container.clientHeight || 460;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    };
    window.addEventListener('resize', onResize, { passive: true });

    let isVisible = true;
    let rafId = 0;
    const clock = new THREE.Clock();

    const stopLoop = () => {
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    const tick = () => {
      if (!isVisible || document.hidden) {
        rafId = 0;
        return;
      }
      const elapsed = clock.getElapsedTime();

      curPtrX += (targetPtrX - curPtrX) * 0.05;
      curPtrY += (targetPtrY - curPtrY) * 0.05;

      const scrollShift = Math.min(1, window.scrollY / Math.max(window.innerHeight, 1));

      camera.position.x = curPtrX * 0.45;
      camera.position.y = 0.4 - curPtrY * 0.25 + scrollShift * 0.65;
      camera.lookAt(0, -0.05, 0);

      rootGroup.rotation.y = Math.sin(elapsed * 0.35) * 0.22 + curPtrX * 0.25;
      rootGroup.position.y = Math.sin(elapsed * 0.8) * 0.06;
      wheelGroup.rotation.y = elapsed * 0.25;

      for (let i = 0; i < seedCount; i++) {
        const s = seedOrbit[i];
        const a = s.angle + elapsed * s.speed;
        dummy.position.set(
          Math.cos(a) * s.radius,
          s.y + Math.sin(elapsed * 0.9 + i) * 0.14,
          Math.sin(a) * s.radius * 0.72
        );
        dummy.rotation.set(elapsed * s.rotSpeed, a, elapsed * 0.4);
        dummy.updateMatrix();
        seedMesh.setMatrixAt(i, dummy.matrix);
      }
      seedMesh.instanceMatrix.needsUpdate = true;

      for (let i = 0; i < pistCount; i++) {
        const p = pistOrbit[i];
        const a = p.angle - elapsed * p.speed;
        dummy.position.set(
          Math.cos(a) * p.radius,
          p.y + Math.cos(elapsed * 0.8 + i) * 0.12,
          Math.sin(a) * p.radius * 0.7
        );
        dummy.rotation.set(a, elapsed * 0.45, i);
        dummy.updateMatrix();
        pistMesh.setMatrixAt(i, dummy.matrix);
      }
      pistMesh.instanceMatrix.needsUpdate = true;

      renderer.render(scene, camera);
      rafId = requestAnimationFrame(tick);
    };

    const startLoop = () => {
      if (!rafId && isVisible && !document.hidden) {
        clock.start();
        rafId = requestAnimationFrame(tick);
      }
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
        if (isVisible) startLoop();
        else stopLoop();
      },
      { threshold: 0.05 }
    );
    observer.observe(container);

    const onVisibility = () => {
      if (document.hidden) stopLoop();
      else startLoop();
    };
    document.addEventListener('visibilitychange', onVisibility);

    startLoop();

    return () => {
      stopLoop();
      observer.disconnect();
      document.removeEventListener('visibilitychange', onVisibility);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('resize', onResize);
      jarGeo.dispose();
      jarMat.dispose();
      capGeo.dispose();
      capMat.dispose();
      labelGeo.dispose();
      labelMat.dispose();
      wheelBodyGeo.dispose();
      wheelBodyMat.dispose();
      wheelTopGeo.dispose();
      wheelTopMat.dispose();
      cedarGeo.dispose();
      cedarMat.dispose();
      ringGeo.dispose();
      ringMat.dispose();
      seedGeo.dispose();
      seedMat.dispose();
      pistGeo.dispose();
      pistMat.dispose();
      crestTex.dispose();
      jarFrontTex.dispose();
      pistachioTex.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [onWebGLUnavailable, reducedMotion]);

  return (
    <div
      ref={containerRef}
      style={{ touchAction: 'pan-y' }}
      className="h-[390px] w-full sm:h-[460px]"
    />
  );
}
