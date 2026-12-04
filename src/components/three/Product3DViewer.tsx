import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RotateCcw, ZoomIn, ZoomOut } from 'lucide-react';
import type { Language, ProductHotspot, TasteCreation } from '../../types/exhibition';
import { getAdaptiveDpr, supportsWebGL } from '../../utils/webglSupport';

interface Product3DViewerProps {
  creation: TasteCreation;
  lang: Language;
  reducedMotion: boolean;
  showWorldDress: boolean;
  onFallbackRequested?: () => void;
}

interface ProjectedPin {
  hotspot: ProductHotspot;
  x: number;
  y: number;
  visible: boolean;
}

export function Product3DViewer({
  creation,
  lang,
  reducedMotion,
  showWorldDress,
  onFallbackRequested,
}: Product3DViewerProps) {
  const hostRef = useRef<HTMLDivElement | null>(null);
  const [zoom, setZoom] = useState(1);
  const [activePinId, setActivePinId] = useState<string | null>(null);
  const [pins, setPins] = useState<ProjectedPin[]>([]);
  const orbitStateRef = useRef({
    yaw: 0.28,
    pitch: 0.22,
    targetYaw: 0.28,
    targetPitch: 0.22,
    zoom: 1,
    dragging: false,
    lastX: 0,
    lastY: 0,
    needsRender: true,
  });

  useEffect(() => {
    orbitStateRef.current.zoom = zoom;
    orbitStateRef.current.needsRender = true;
  }, [zoom]);

  useEffect(() => {
    setActivePinId(creation.hotspots[0]?.id ?? null);
  }, [creation]);

  useEffect(() => {
    const container = hostRef.current;
    if (!container || reducedMotion || !supportsWebGL()) {
      onFallbackRequested?.();
      return;
    }

    const dpr = getAdaptiveDpr();
    let width = container.clientWidth || 520;
    let height = container.clientHeight || 400;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'default' });
    } catch {
      onFallbackRequested?.();
      return;
    }

    renderer.setPixelRatio(dpr);
    renderer.setSize(width, height);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.1;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(34, width / height, 0.1, 30);

    // Warm museum lighting
    scene.add(new THREE.AmbientLight('#EDE1CA', 1.1));
    const key = new THREE.DirectionalLight('#FFF1D8', 2.2);
    key.position.set(3.5, 5, 4);
    scene.add(key);

    const rim = new THREE.PointLight('#C3A064', 2.0, 12);
    rim.position.set(-3.2, 1.5, -2.5);
    scene.add(rim);

    const exhibitGroup = new THREE.Group();
    scene.add(exhibitGroup);

    const disposables: { dispose: () => void }[] = [];
    const loader = new THREE.TextureLoader();

    const onTexReady = () => {
      orbitStateRef.current.needsRender = true;
    };

    const frontTex = loader.load(
      showWorldDress ? '/assets/pkg-bilingual-label.webp' : creation.image,
      onTexReady
    );
    frontTex.colorSpace = THREE.SRGBColorSpace;
    disposables.push(frontTex);

    const crestTex = loader.load('/assets/logo-1927.webp', onTexReady);
    crestTex.colorSpace = THREE.SRGBColorSpace;
    disposables.push(crestTex);

    const shapeMode = showWorldDress ? 'tray' : creation.shape;

    if (shapeMode === 'jar') {
      const profile = [
        new THREE.Vector2(0.0, -1.05),
        new THREE.Vector2(0.72, -1.05),
        new THREE.Vector2(0.8, -0.85),
        new THREE.Vector2(0.7, -0.08),
        new THREE.Vector2(0.78, 0.52),
        new THREE.Vector2(0.74, 0.8),
        new THREE.Vector2(0.64, 0.9),
      ];
      const jarGeo = new THREE.LatheGeometry(profile, 44);
      const jarMat = new THREE.MeshStandardMaterial({
        color: '#EBD3A6',
        roughness: 0.34,
        metalness: 0.08,
      });
      exhibitGroup.add(new THREE.Mesh(jarGeo, jarMat));

      const capGeo = new THREE.CylinderGeometry(0.69, 0.71, 0.32, 44);
      const capMat = new THREE.MeshStandardMaterial({
        color: '#C3A064',
        roughness: 0.25,
        metalness: 0.65,
      });
      const cap = new THREE.Mesh(capGeo, capMat);
      cap.position.y = 1.06;
      exhibitGroup.add(cap);

      // Front crest & title arc
      const frontArcGeo = new THREE.CylinderGeometry(0.775, 0.775, 1.25, 36, 1, true, -Math.PI * 0.42, Math.PI * 0.84);
      const frontArcMat = new THREE.MeshStandardMaterial({
        map: crestTex,
        transparent: true,
        roughness: 0.4,
      });
      exhibitGroup.add(new THREE.Mesh(frontArcGeo, frontArcMat));

      // Real Back Nutrition Label mapped onto the back arc
      const backImgPath = creation.backLabelImage || '/assets/product-tahini-back-label.webp';
      const backTex = loader.load(backImgPath, onTexReady);
      backTex.colorSpace = THREE.SRGBColorSpace;
      const backArcGeo = new THREE.CylinderGeometry(0.775, 0.775, 1.32, 36, 1, true, Math.PI * 0.58, Math.PI * 0.84);
      const backArcMat = new THREE.MeshStandardMaterial({
        map: backTex,
        transparent: true,
        roughness: 0.45,
      });
      exhibitGroup.add(new THREE.Mesh(backArcGeo, backArcMat));
      disposables.push(jarGeo, jarMat, capGeo, capMat, frontArcGeo, frontArcMat, backTex, backArcGeo, backArcMat);
    } else if (shapeMode === 'wheel') {
      const wheelGeo = new THREE.CylinderGeometry(1.12, 1.15, 0.58, 44);
      const wheelMat = new THREE.MeshStandardMaterial({
        color: '#DEC8A2',
        roughness: 0.62,
        metalness: 0.05,
      });
      exhibitGroup.add(new THREE.Mesh(wheelGeo, wheelMat));

      const topGeo = new THREE.CircleGeometry(1.1, 44);
      const topMat = new THREE.MeshStandardMaterial({
        map: frontTex,
        roughness: 0.48,
      });
      const topMesh = new THREE.Mesh(topGeo, topMat);
      topMesh.rotation.x = -Math.PI / 2;
      topMesh.position.y = 0.295;
      exhibitGroup.add(topMesh);

      const rimGeo = new THREE.TorusGeometry(1.13, 0.035, 12, 56);
      const rimMat = new THREE.MeshStandardMaterial({
        color: '#C3A064',
        metalness: 0.68,
        roughness: 0.25,
      });
      const rimMesh = new THREE.Mesh(rimGeo, rimMat);
      rimMesh.rotation.x = Math.PI / 2;
      rimMesh.position.y = 0.28;
      exhibitGroup.add(rimMesh);

      const woodGeo = new THREE.CylinderGeometry(1.28, 1.32, 0.16, 44);
      const woodMat = new THREE.MeshStandardMaterial({ color: '#4B3122', roughness: 0.85 });
      const wood = new THREE.Mesh(woodGeo, woodMat);
      wood.position.y = -0.37;
      exhibitGroup.add(wood);
      disposables.push(wheelGeo, wheelMat, topGeo, topMat, rimGeo, rimMat, woodGeo, woodMat);
    } else if (shapeMode === 'bar') {
      const barGeo = new THREE.BoxGeometry(1.85, 0.42, 0.78);
      const sideMat = new THREE.MeshStandardMaterial({
        color: '#C3A064',
        metalness: 0.45,
        roughness: 0.35,
      });
      const topMat = new THREE.MeshStandardMaterial({ map: frontTex, roughness: 0.42 });
      const barMesh = new THREE.Mesh(barGeo, [
        sideMat,
        sideMat,
        topMat,
        sideMat,
        topMat,
        sideMat,
      ]);
      exhibitGroup.add(barMesh);
      disposables.push(barGeo, sideMat, topMat);
    } else {
      // Tray / Heritage Box / Bilingual Dress Showcase
      const boxGeo = new THREE.BoxGeometry(2.1, 0.56, 1.42);
      const rimMat = new THREE.MeshStandardMaterial({
        color: creation.accentColor || '#721F25',
        roughness: 0.45,
        metalness: 0.2,
      });
      const faceMat = new THREE.MeshStandardMaterial({
        map: frontTex,
        roughness: 0.38,
      });
      const boxMesh = new THREE.Mesh(boxGeo, [
        rimMat,
        rimMat,
        faceMat,
        rimMat,
        faceMat,
        rimMat,
      ]);
      exhibitGroup.add(boxMesh);
      disposables.push(boxGeo, rimMat, faceMat);
    }

    // Museum golden turntable ring beneath product
    const stageGeo = new THREE.CylinderGeometry(1.5, 1.56, 0.08, 48);
    const stageMat = new THREE.MeshStandardMaterial({
      color: '#2B1B14',
      roughness: 0.55,
      metalness: 0.25,
    });
    const stageMesh = new THREE.Mesh(stageGeo, stageMat);
    stageMesh.position.y = -1.24;
    exhibitGroup.add(stageMesh);
    disposables.push(stageGeo, stageMat);

    // Drag-to-orbit pointer events
    const onPointerDown = (e: PointerEvent) => {
      orbitStateRef.current.dragging = true;
      orbitStateRef.current.lastX = e.clientX;
      orbitStateRef.current.lastY = e.clientY;
      container.setPointerCapture?.(e.pointerId);
    };
    const onPointerMove = (e: PointerEvent) => {
      if (!orbitStateRef.current.dragging) return;
      const dx = e.clientX - orbitStateRef.current.lastX;
      const dy = e.clientY - orbitStateRef.current.lastY;
      orbitStateRef.current.lastX = e.clientX;
      orbitStateRef.current.lastY = e.clientY;
      orbitStateRef.current.targetYaw += dx * 0.011;
      orbitStateRef.current.targetPitch = Math.max(
        -0.45,
        Math.min(0.9, orbitStateRef.current.targetPitch + dy * 0.008)
      );
      orbitStateRef.current.needsRender = true;
    };
    const onPointerUp = (e: PointerEvent) => {
      orbitStateRef.current.dragging = false;
      container.releasePointerCapture?.(e.pointerId);
    };

    const dom = renderer.domElement;
    dom.addEventListener('pointerdown', onPointerDown);
    dom.addEventListener('pointermove', onPointerMove);
    dom.addEventListener('pointerup', onPointerUp);
    dom.addEventListener('pointercancel', onPointerUp);

    const onResize = () => {
      if (!container) return;
      width = container.clientWidth || 520;
      height = container.clientHeight || 400;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
      orbitStateRef.current.needsRender = true;
    };
    window.addEventListener('resize', onResize, { passive: true });

    let isVisible = true;
    let rafId = 0;
    const vec = new THREE.Vector3();

    const projectHotspots = () => {
      if (showWorldDress) {
        setPins([]);
        return;
      }
      const nextPins: ProjectedPin[] = creation.hotspots.map((hs) => {
        vec.set(hs.position[0], hs.position[1], hs.position[2]);
        vec.applyMatrix4(exhibitGroup.matrixWorld);
        const toCam = camera.position.clone().sub(vec).normalize();
        const outward = vec.clone().normalize();
        const frontFacing = outward.dot(toCam) > -0.15;
        vec.project(camera);
        return {
          hotspot: hs,
          x: (vec.x * 0.5 + 0.5) * width,
          y: (-vec.y * 0.5 + 0.5) * height,
          visible: frontFacing,
        };
      });
      setPins(nextPins);
    };

    let frameCounter = 0;

    const tick = () => {
      if (!isVisible || document.hidden) {
        rafId = 0;
        return;
      }
      const st = orbitStateRef.current;

      // Subtle slow museum idle rotation when not dragging
      if (!st.dragging) {
        st.targetYaw += 0.0022;
      }

      st.yaw += (st.targetYaw - st.yaw) * 0.1;
      st.pitch += (st.targetPitch - st.pitch) * 0.1;

      const dist = 5.1 / st.zoom;
      camera.position.x = Math.sin(st.yaw) * Math.cos(st.pitch) * dist;
      camera.position.y = Math.sin(st.pitch) * dist;
      camera.position.z = Math.cos(st.yaw) * Math.cos(st.pitch) * dist;
      camera.lookAt(0, -0.08, 0);

      exhibitGroup.updateMatrixWorld();
      renderer.render(scene, camera);

      frameCounter++;
      if (frameCounter % 3 === 0) {
        projectHotspots();
      }

      rafId = requestAnimationFrame(tick);
    };

    const startLoop = () => {
      if (!rafId && isVisible && !document.hidden) {
        rafId = requestAnimationFrame(tick);
      }
    };
    const stopLoop = () => {
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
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
      dom.removeEventListener('pointerdown', onPointerDown);
      dom.removeEventListener('pointermove', onPointerMove);
      dom.removeEventListener('pointerup', onPointerUp);
      dom.removeEventListener('pointercancel', onPointerUp);
      window.removeEventListener('resize', onResize);
      disposables.forEach((d) => d.dispose());
      renderer.dispose();
      if (dom.parentNode === container) container.removeChild(dom);
    };
  }, [creation, onFallbackRequested, reducedMotion, showWorldDress]);

  const activePin = creation.hotspots.find((h) => h.id === activePinId);

  return (
    <div className="flex w-full flex-col select-none">
      <div className="relative h-[300px] w-full sm:h-[360px]">
        <div
          ref={hostRef}
          className="h-full w-full cursor-grab active:cursor-grabbing"
          style={{ touchAction: 'pan-y' }}
        />

        {/* Interactive 3D Contextual Hotspots */}
        {!showWorldDress &&
          pins.map((p) => {
            if (!p.visible) return null;
            const isOpen = p.hotspot.id === activePinId;
            return (
              <button
                key={p.hotspot.id}
                type="button"
                onClick={() => setActivePinId(isOpen ? null : p.hotspot.id)}
                aria-label={p.hotspot.title[lang]}
                style={{ transform: `translate3d(${p.x}px, ${p.y}px, 0) translate(-50%, -50%)` }}
                className={`absolute top-0 left-0 z-20 flex h-6 w-6 items-center justify-center rounded-full border transition ${
                  isOpen
                    ? 'scale-110 border-[#EDE1CA] bg-[#721F25] text-[#EDE1CA] shadow-[0_0_14px_rgba(195,160,100,0.8)]'
                    : 'border-[#C3A064] bg-[#1E130E]/85 text-[#C3A064] hover:scale-110'
                }`}
              >
                <span className="h-2 w-2 rounded-full bg-current" />
              </button>
            );
          })}
      </div>

      {/* Dedicated Non-Overlapping Control & Hotspot Shelf */}
      <div className="mt-2 flex flex-col gap-2.5 sm:flex-row sm:items-end sm:justify-between">
        <div className="min-h-[48px] flex-1">
          {!showWorldDress && activePin && (
            <div className="rounded-sm border border-[#C3A064]/45 bg-[#1B110D]/92 px-3.5 py-2.5 text-start shadow-xl">
              <p className="text-[11px] font-semibold tracking-wider text-[#C3A064] uppercase">
                {activePin.title[lang]}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-[#EDE1CA]/88">
                {activePin.detail[lang]}
              </p>
            </div>
          )}
        </div>

        {/* Zoom & Reset Camera Controls */}
        <div className="flex shrink-0 items-center justify-end gap-1.5">
          <button
            type="button"
            onClick={() => setZoom((z) => Math.min(1.55, +(z + 0.15).toFixed(2)))}
            title={lang === 'ar' ? 'تكبير' : 'Zoom in'}
            aria-label="Zoom in"
            className="rounded-sm border border-[#C3A064]/40 bg-[#1E130E]/85 p-1.5 text-[#EDE1CA] hover:border-[#C3A064]"
          >
            <ZoomIn className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={() => setZoom((z) => Math.max(0.75, +(z - 0.15).toFixed(2)))}
            title={lang === 'ar' ? 'تصغير' : 'Zoom out'}
            aria-label="Zoom out"
            className="rounded-sm border border-[#C3A064]/40 bg-[#1E130E]/85 p-1.5 text-[#EDE1CA] hover:border-[#C3A064]"
          >
            <ZoomOut className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={() => {
              setZoom(1);
              orbitStateRef.current.targetYaw = 0.28;
              orbitStateRef.current.targetPitch = 0.22;
            }}
            title={lang === 'ar' ? 'إعادة الزاوية' : 'Reset angle'}
            aria-label="Reset camera"
            className="rounded-sm border border-[#C3A064]/40 bg-[#1E130E]/85 p-1.5 text-[#EDE1CA] hover:border-[#C3A064]"
          >
            <RotateCcw className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
