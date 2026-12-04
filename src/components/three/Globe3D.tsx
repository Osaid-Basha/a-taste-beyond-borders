import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { getAdaptiveDpr, supportsWebGL } from '../../utils/webglSupport';

interface Globe3DProps {
  focusStop: 'nablus' | 'crossing' | 'canada';
  reducedMotion: boolean;
  onSelectStop?: (stop: 'nablus' | 'crossing' | 'canada') => void;
  onFallbackRequested?: () => void;
}

function latLonToVec3(latDeg: number, lonDeg: number, radius: number): THREE.Vector3 {
  const phi = (90 - latDeg) * (Math.PI / 180);
  const theta = (lonDeg + 180) * (Math.PI / 180);
  const x = -radius * Math.sin(phi) * Math.cos(theta);
  const z = radius * Math.sin(phi) * Math.sin(theta);
  const y = radius * Math.cos(phi);
  return new THREE.Vector3(x, y, z);
}

/**
 * Generates an equirectangular world canvas texture in the brand palette
 * with geographically recognizable continental polygons (zero external network request).
 */
function buildEarthTexture(): THREE.CanvasTexture {
  const w = 1024;
  const h = 512;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;

  // Deep roasted-sesame ocean
  const bg = ctx.createLinearGradient(0, 0, 0, h);
  bg.addColorStop(0, '#140C09');
  bg.addColorStop(0.5, '#1D120D');
  bg.addColorStop(1, '#140C09');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);

  // Fine graticules
  ctx.strokeStyle = 'rgba(195, 160, 100, 0.1)';
  ctx.lineWidth = 1;
  for (let lon = -150; lon <= 150; lon += 30) {
    const x = ((lon + 180) / 360) * w;
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, h);
    ctx.stroke();
  }
  for (let lat = -60; lat <= 60; lat += 30) {
    const y = ((90 - lat) / 180) * h;
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(w, y);
    ctx.stroke();
  }

  const drawPoly = (coords: [number, number][]) => {
    ctx.beginPath();
    coords.forEach(([lon, lat], idx) => {
      const x = ((lon + 180) / 360) * w;
      const y = ((90 - lat) / 180) * h;
      if (idx === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    });
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  };

  ctx.fillStyle = '#4A3628';
  ctx.strokeStyle = 'rgba(195, 160, 100, 0.55)';
  ctx.lineWidth = 1.4;

  // North America + Canada
  drawPoly([
    [-168, 66], [-140, 70], [-95, 72], [-78, 63], [-64, 60], [-55, 51], [-66, 44],
    [-75, 38], [-81, 25], [-90, 29], [-97, 25], [-105, 20], [-112, 32], [-124, 40], [-130, 54], [-152, 60],
  ]);
  // Greenland
  drawPoly([[-52, 60], [-42, 61], [-20, 74], [-38, 82], [-64, 77]]);
  // South America
  drawPoly([
    [-78, 10], [-62, 10], [-50, 0], [-35, -8], [-40, -22], [-53, -34], [-68, -54], [-74, -44], [-71, -18], [-80, -4],
  ]);
  // Europe
  drawPoly([
    [-9, 36], [-9, 43], [-4, 48], [2, 51], [8, 56], [14, 58], [26, 70], [42, 67],
    [40, 50], [28, 42], [22, 37], [15, 38], [8, 44], [0, 39],
  ]);
  // Africa + Levant / Arabian Peninsula
  drawPoly([
    [-17, 15], [-16, 28], [-6, 36], [10, 37], [25, 32], [35, 33], [38, 28], [44, 13],
    [51, 12], [41, -2], [39, -15], [28, -33], [18, -34], [12, -16], [9, 4], [-5, 5],
  ]);
  // Asia + Middle East
  drawPoly([
    [35, 34], [42, 42], [58, 42], [75, 55], [105, 72], [145, 68], [170, 64],
    [142, 45], [128, 36], [121, 24], [108, 16], [102, 4], [95, 16], [78, 8], [67, 24], [56, 26], [48, 30], [36, 30],
  ]);
  // Australia
  drawPoly([[114, -22], [129, -14], [142, -12], [153, -27], [148, -38], [134, -34], [116, -34]]);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function Globe3D({
  focusStop,
  reducedMotion,
  onSelectStop,
  onFallbackRequested,
}: Globe3DProps) {
  const hostRef = useRef<HTMLDivElement | null>(null);
  const targetRotRef = useRef({ yaw: 0.45, pitch: 0.55 });

  // Update camera/globe focus smoothly when stop switches
  useEffect(() => {
    if (focusStop === 'nablus') {
      targetRotRef.current = { yaw: -1.1, pitch: 0.52 };
    } else if (focusStop === 'crossing') {
      targetRotRef.current = { yaw: -0.35, pitch: 0.62 };
    } else {
      targetRotRef.current = { yaw: 0.42, pitch: 0.64 };
    }
  }, [focusStop]);

  useEffect(() => {
    const container = hostRef.current;
    if (!container || reducedMotion || !supportsWebGL()) {
      onFallbackRequested?.();
      return;
    }

    const dpr = getAdaptiveDpr();
    let width = container.clientWidth || 560;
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
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 30);
    camera.position.set(0, 0, 5.1);

    scene.add(new THREE.AmbientLight('#EDE1CA', 1.25));
    const sun = new THREE.DirectionalLight('#FFEAD0', 1.65);
    sun.position.set(4, 3, 4);
    scene.add(sun);

    const globeGroup = new THREE.Group();
    scene.add(globeGroup);

    const earthTex = buildEarthTexture();
    const radius = 1.55;
    const sphereGeo = new THREE.SphereGeometry(radius, 48, 36);
    const sphereMat = new THREE.MeshStandardMaterial({
      map: earthTex,
      roughness: 0.72,
      metalness: 0.12,
    });
    globeGroup.add(new THREE.Mesh(sphereGeo, sphereMat));

    // Soft atmospheric golden rim halo
    const haloGeo = new THREE.SphereGeometry(radius * 1.04, 40, 32);
    const haloMat = new THREE.MeshBasicMaterial({
      color: '#C3A064',
      transparent: true,
      opacity: 0.09,
      side: THREE.BackSide,
    });
    globeGroup.add(new THREE.Mesh(haloGeo, haloMat));

    // 3D City Coordinates
    const nablusVec = latLonToVec3(32.2211, 35.2544, radius);
    const montrealVec = latLonToVec3(45.5017, -73.5673, radius);
    const torontoVec = latLonToVec3(43.6532, -79.3832, radius);

    const addMarker = (pos: THREE.Vector3, color: string, size: number) => {
      const geo = new THREE.SphereGeometry(size, 14, 14);
      const mat = new THREE.MeshBasicMaterial({ color });
      const mesh = new THREE.Mesh(geo, mat);
      mesh.position.copy(pos);
      globeGroup.add(mesh);
      return { geo, mat };
    };

    const m1 = addMarker(nablusVec, '#A32B33', 0.055);
    const m2 = addMarker(montrealVec, '#D8B87E', 0.048);
    const m3 = addMarker(torontoVec, '#EDE1CA', 0.048);

    // Golden 3D Tahini Ribbon Arc from Nablus -> Montreal -> Toronto
    const mid1 = nablusVec.clone().lerp(montrealVec, 0.35).normalize().multiplyScalar(radius * 1.32);
    const mid2 = nablusVec.clone().lerp(montrealVec, 0.72).normalize().multiplyScalar(radius * 1.28);
    const curve = new THREE.CatmullRomCurve3([nablusVec, mid1, mid2, montrealVec, torontoVec]);
    const tubeGeo = new THREE.TubeGeometry(curve, 64, 0.014, 8, false);
    const tubeMat = new THREE.MeshBasicMaterial({ color: '#C3A064' });
    globeGroup.add(new THREE.Mesh(tubeGeo, tubeMat));

    // Traveling golden tahini bead along the 3D arc
    const beadGeo = new THREE.SphereGeometry(0.036, 12, 12);
    const beadMat = new THREE.MeshBasicMaterial({ color: '#FFF3DA' });
    const bead = new THREE.Mesh(beadGeo, beadMat);
    globeGroup.add(bead);

    let dragging = false;
    let lastX = 0;
    let lastY = 0;
    let curYaw = targetRotRef.current.yaw;
    let curPitch = targetRotRef.current.pitch;

    const dom = renderer.domElement;
    const onPointerDown = (e: PointerEvent) => {
      dragging = true;
      lastX = e.clientX;
      lastY = e.clientY;
      dom.setPointerCapture?.(e.pointerId);
    };
    const onPointerMove = (e: PointerEvent) => {
      if (!dragging) return;
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      lastX = e.clientX;
      lastY = e.clientY;
      targetRotRef.current.yaw += dx * 0.008;
      targetRotRef.current.pitch = Math.max(-0.5, Math.min(1.05, targetRotRef.current.pitch + dy * 0.006));
    };
    const onPointerUp = (e: PointerEvent) => {
      dragging = false;
      dom.releasePointerCapture?.(e.pointerId);
    };

    dom.addEventListener('pointerdown', onPointerDown);
    dom.addEventListener('pointermove', onPointerMove);
    dom.addEventListener('pointerup', onPointerUp);
    dom.addEventListener('pointercancel', onPointerUp);

    const onResize = () => {
      if (!container) return;
      width = container.clientWidth || 560;
      height = container.clientHeight || 400;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    };
    window.addEventListener('resize', onResize, { passive: true });

    let isVisible = true;
    let rafId = 0;
    const clock = new THREE.Clock();

    const tick = () => {
      if (!isVisible || document.hidden) {
        rafId = 0;
        return;
      }
      const t = clock.getElapsedTime();
      if (!dragging) {
        targetRotRef.current.yaw += 0.0008;
      }

      curYaw += (targetRotRef.current.yaw - curYaw) * 0.06;
      curPitch += (targetRotRef.current.pitch - curPitch) * 0.06;

      globeGroup.rotation.y = curYaw;
      globeGroup.rotation.x = curPitch;

      const u = (t * 0.22) % 1;
      bead.position.copy(curve.getPointAt(u));

      renderer.render(scene, camera);
      rafId = requestAnimationFrame(tick);
    };

    const startLoop = () => {
      if (!rafId && isVisible && !document.hidden) {
        clock.start();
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
      earthTex.dispose();
      sphereGeo.dispose();
      sphereMat.dispose();
      haloGeo.dispose();
      haloMat.dispose();
      m1.geo.dispose();
      m1.mat.dispose();
      m2.geo.dispose();
      m2.mat.dispose();
      m3.geo.dispose();
      m3.mat.dispose();
      tubeGeo.dispose();
      tubeMat.dispose();
      beadGeo.dispose();
      beadMat.dispose();
      renderer.dispose();
      if (dom.parentNode === container) container.removeChild(dom);
    };
  }, [onFallbackRequested, onSelectStop, reducedMotion]);

  return (
    <div
      ref={hostRef}
      style={{ touchAction: 'pan-y' }}
      className="h-[340px] w-full cursor-grab active:cursor-grabbing sm:h-[400px]"
    />
  );
}
