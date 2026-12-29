"use client";

import React, { useEffect, useRef } from "react";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

export type FormulaPresetKey = "longevidade" | "dermato" | "botanica";

export interface Capsule3DSceneProps {
  /** Normalized scroll progress from 0 to 1 */
  progress: number;
  /** Active formula preset that tints the suspended micro-spheres */
  preset?: FormulaPresetKey;
  /** Enable click-and-drag 360° manual inspection */
  enableDrag?: boolean;
  className?: string;
}

const PRESET_PALETTES: Record<
  FormulaPresetKey,
  { topCap: number; primary: number; secondary: number; accent: number }
> = {
  longevidade: {
    topCap: 0x0f5c4d,
    primary: 0xc47a3b,
    secondary: 0x16a085,
    accent: 0xe6eeec,
  },
  dermato: {
    topCap: 0x164e63,
    primary: 0xd98a5f,
    secondary: 0x38bdf8,
    accent: 0xf4f7f6,
  },
  botanica: {
    topCap: 0x14532d,
    primary: 0x22c55e,
    secondary: 0xb47b48,
    accent: 0xdcfce7,
  },
};

export function Capsule3DScene({
  progress,
  preset = "longevidade",
  enableDrag = true,
  className = "",
}: Capsule3DSceneProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef(progress);
  const presetRef = useRef<FormulaPresetKey>(preset);
  const materialsRef = useRef<{
    topCapMat?: THREE.MeshPhysicalMaterial;
    sphereMats?: THREE.MeshPhysicalMaterial[];
  }>({});

  progressRef.current = progress;

  useEffect(() => {
    presetRef.current = preset;
    const pal = PRESET_PALETTES[preset];
    if (materialsRef.current.topCapMat) {
      materialsRef.current.topCapMat.color.setHex(pal.topCap);
    }
    if (materialsRef.current.sphereMats?.length === 3) {
      materialsRef.current.sphereMats[0].color.setHex(pal.primary);
      materialsRef.current.sphereMats[1].color.setHex(pal.secondary);
      materialsRef.current.sphereMats[2].color.setHex(pal.accent);
    }
  }, [preset]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const scene = new THREE.Scene();

    const width = container.clientWidth || 640;
    const height = container.clientHeight || 560;

    const camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 100);
    camera.position.set(0, 0.12, 7.2);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.25;
    container.appendChild(renderer.domElement);

    // Procedural Swiss studio environment
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envTexture = pmremGenerator.fromScene(
      new RoomEnvironment(),
      0.04
    ).texture;
    scene.environment = envTexture;

    // Studio Lighting
    const keyLight = new THREE.DirectionalLight(0xffffff, 1.9);
    keyLight.position.set(4, 6, 5);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x16a085, 1.25);
    rimLight.position.set(-5, 2, -4);
    scene.add(rimLight);

    const warmFill = new THREE.PointLight(0xc47a3b, 1.45, 16);
    warmFill.position.set(2.5, -2.5, 3);
    scene.add(warmFill);

    // Master Group
    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    const palette = PRESET_PALETTES[presetRef.current];

    // Materials
    const topCapMat = new THREE.MeshPhysicalMaterial({
      color: palette.topCap,
      metalness: 0.05,
      roughness: 0.09,
      transmission: 0.68,
      ior: 1.48,
      thickness: 0.65,
      clearcoat: 1.0,
      clearcoatRoughness: 0.07,
      transparent: true,
      opacity: 0.96,
    });

    const bottomCapMat = new THREE.MeshPhysicalMaterial({
      color: 0xf0f7f5,
      metalness: 0.02,
      roughness: 0.05,
      transmission: 0.91,
      ior: 1.5,
      thickness: 0.45,
      clearcoat: 1.0,
      clearcoatRoughness: 0.04,
      transparent: true,
      opacity: 0.92,
    });

    const metalSeamMat = new THREE.MeshStandardMaterial({
      color: 0xc47a3b,
      metalness: 0.88,
      roughness: 0.2,
    });

    const sphereMat0 = new THREE.MeshPhysicalMaterial({
      color: palette.primary,
      metalness: 0.34,
      roughness: 0.16,
      clearcoat: 0.95,
    });
    const sphereMat1 = new THREE.MeshPhysicalMaterial({
      color: palette.secondary,
      metalness: 0.15,
      roughness: 0.13,
      transmission: 0.48,
      thickness: 0.3,
      clearcoat: 1.0,
    });
    const sphereMat2 = new THREE.MeshPhysicalMaterial({
      color: palette.accent,
      metalness: 0.12,
      roughness: 0.11,
      clearcoat: 0.85,
    });

    materialsRef.current = {
      topCapMat,
      sphereMats: [sphereMat0, sphereMat1, sphereMat2],
    };

    const radius = 0.86;
    const halfCylinderHeight = 1.05;

    // TOP HALF OF CAPSULE
    const topHalfGroup = new THREE.Group();
    const topCyl = new THREE.Mesh(
      new THREE.CylinderGeometry(
        radius,
        radius,
        halfCylinderHeight,
        48,
        1,
        true
      ),
      topCapMat
    );
    topCyl.position.y = halfCylinderHeight / 2;
    const topDome = new THREE.Mesh(
      new THREE.SphereGeometry(
        radius,
        48,
        24,
        0,
        Math.PI * 2,
        0,
        Math.PI / 2
      ),
      topCapMat
    );
    topDome.position.y = halfCylinderHeight;

    const topRing = new THREE.Mesh(
      new THREE.TorusGeometry(radius, 0.022, 16, 64),
      metalSeamMat
    );
    topRing.rotation.x = Math.PI / 2;
    topRing.position.y = 0.02;

    topHalfGroup.add(topCyl, topDome, topRing);
    rootGroup.add(topHalfGroup);

    // BOTTOM HALF OF CAPSULE
    const bottomHalfGroup = new THREE.Group();
    const bottomRadius = radius * 0.965;
    const bottomCyl = new THREE.Mesh(
      new THREE.CylinderGeometry(
        bottomRadius,
        bottomRadius,
        halfCylinderHeight,
        48,
        1,
        true
      ),
      bottomCapMat
    );
    bottomCyl.position.y = -halfCylinderHeight / 2;

    const bottomDome = new THREE.Mesh(
      new THREE.SphereGeometry(
        bottomRadius,
        48,
        24,
        0,
        Math.PI * 2,
        Math.PI / 2,
        Math.PI / 2
      ),
      bottomCapMat
    );
    bottomDome.position.y = -halfCylinderHeight;

    const bottomRing = new THREE.Mesh(
      new THREE.TorusGeometry(bottomRadius, 0.016, 16, 64),
      metalSeamMat
    );
    bottomRing.rotation.x = Math.PI / 2;
    bottomRing.position.y = -0.02;

    bottomHalfGroup.add(bottomCyl, bottomDome, bottomRing);
    rootGroup.add(bottomHalfGroup);

    // MICRO-SPHERES (ACTIVE INGREDIENTS) INSIDE CAPSULE
    const particlesGroup = new THREE.Group();
    rootGroup.add(particlesGroup);

    interface ActiveSphere {
      mesh: THREE.Mesh;
      packedPos: THREE.Vector3;
      expandedPos: THREE.Vector3;
      phaseOffset: number;
      orbitSpeed: number;
    }

    const spheres: ActiveSphere[] = [];
    const sphereGeo = new THREE.SphereGeometry(1, 20, 20);
    const mats = [sphereMat0, sphereMat1, sphereMat2];

    const seeded = (seed: number) => {
      const x = Math.sin(seed * 91.3458) * 47453.5453;
      return x - Math.floor(x);
    };

    const SPHERE_COUNT = 48;
    for (let i = 0; i < SPHERE_COUNT; i++) {
      const mat = mats[i % mats.length];
      const mesh = new THREE.Mesh(sphereGeo, mat);
      const size = 0.064 + seeded(i + 1) * 0.074;
      mesh.scale.setScalar(size);

      const angle = seeded(i + 17) * Math.PI * 2;
      const r = Math.sqrt(seeded(i + 31)) * (bottomRadius * 0.68);
      const y = (seeded(i + 53) - 0.5) * 1.85;
      const packedPos = new THREE.Vector3(
        Math.cos(angle) * r,
        y,
        Math.sin(angle) * r
      );

      const expAngle = (i / SPHERE_COUNT) * Math.PI * 2 + seeded(i + 71) * 0.6;
      const expRadius = 0.78 + seeded(i + 89) * 1.48;
      const expY = (seeded(i + 101) - 0.5) * 1.65;
      const expandedPos = new THREE.Vector3(
        Math.cos(expAngle) * expRadius,
        expY,
        Math.sin(expAngle) * expRadius
      );

      mesh.position.copy(packedPos);
      particlesGroup.add(mesh);
      spheres.push({
        mesh,
        packedPos,
        expandedPos,
        phaseOffset: seeded(i + 131) * Math.PI * 2,
        orbitSpeed: 0.4 + seeded(i + 149) * 0.7,
      });
    }

    // MOLECULAR CONNECTION LINES BETWEEN SPHERES
    const maxLinks = 72;
    const linePositions = new Float32Array(maxLinks * 2 * 3);
    const lineGeo = new THREE.BufferGeometry();
    lineGeo.setAttribute(
      "position",
      new THREE.BufferAttribute(linePositions, 3)
    );
    const lineMat = new THREE.LineBasicMaterial({
      color: 0x0f5c4d,
      transparent: true,
      opacity: 0.0,
    });
    const molecularLines = new THREE.LineSegments(lineGeo, lineMat);
    particlesGroup.add(molecularLines);

    // SUBTLE AMBIENT STERILE DEPTH PARTICLES
    const ambientCount = 42;
    const ambientPos = new Float32Array(ambientCount * 3);
    for (let i = 0; i < ambientCount; i++) {
      ambientPos[i * 3] = (seeded(i + 201) - 0.5) * 7.5;
      ambientPos[i * 3 + 1] = (seeded(i + 241) - 0.5) * 5.8;
      ambientPos[i * 3 + 2] = (seeded(i + 281) - 0.5) * 4.0 - 1.2;
    }
    const ambientGeo = new THREE.BufferGeometry();
    ambientGeo.setAttribute(
      "position",
      new THREE.BufferAttribute(ambientPos, 3)
    );
    const ambientMat = new THREE.PointsMaterial({
      color: 0x0f5c4d,
      size: 0.035,
      transparent: true,
      opacity: 0.28,
    });
    const ambientField = new THREE.Points(ambientGeo, ambientMat);
    scene.add(ambientField);

    // SWISS PRECISION DUAL ORBITAL RINGS
    const orbitGeo = new THREE.TorusGeometry(2.15, 0.006, 8, 120);
    const orbitMat = new THREE.MeshBasicMaterial({
      color: 0x0f5c4d,
      transparent: true,
      opacity: 0.22,
    });
    const orbitalRing = new THREE.Mesh(orbitGeo, orbitMat);
    orbitalRing.rotation.x = Math.PI * 0.38;
    orbitalRing.rotation.y = Math.PI * 0.14;
    scene.add(orbitalRing);

    const innerOrbitGeo = new THREE.TorusGeometry(1.75, 0.004, 8, 100);
    const innerOrbitMat = new THREE.MeshBasicMaterial({
      color: 0xc47a3b,
      transparent: true,
      opacity: 0.18,
    });
    const innerOrbitRing = new THREE.Mesh(innerOrbitGeo, innerOrbitMat);
    innerOrbitRing.rotation.x = -Math.PI * 0.32;
    innerOrbitRing.rotation.y = Math.PI * 0.28;
    scene.add(innerOrbitRing);

    // Mouse Parallax + Manual 360° Drag-to-Orbit
    const mouse = { x: 0, y: 0, targetX: 0, targetY: 0 };
    const drag = {
      active: false,
      lastX: 0,
      lastY: 0,
      rotY: 0,
      rotX: 0,
      targetRotY: 0,
      targetRotX: 0,
    };

    const onPointerDown = (e: PointerEvent) => {
      if (!enableDrag) return;
      drag.active = true;
      drag.lastX = e.clientX;
      drag.lastY = e.clientY;
      container.style.cursor = "grabbing";
    };

    const onPointerUp = () => {
      if (!drag.active) return;
      drag.active = false;
      container.style.cursor = enableDrag ? "grab" : "default";
    };

    const onPointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
      mouse.targetX = THREE.MathUtils.clamp(nx, -1, 1);
      mouse.targetY = THREE.MathUtils.clamp(ny, -1, 1);

      if (drag.active) {
        const dx = e.clientX - drag.lastX;
        const dy = e.clientY - drag.lastY;
        drag.lastX = e.clientX;
        drag.lastY = e.clientY;
        drag.targetRotY += dx * 0.009;
        drag.targetRotX = THREE.MathUtils.clamp(
          drag.targetRotX + dy * 0.007,
          -0.9,
          0.9
        );
      }
    };

    if (enableDrag) {
      container.style.cursor = "grab";
      container.addEventListener("pointerdown", onPointerDown);
      window.addEventListener("pointerup", onPointerUp);
    }
    window.addEventListener("pointermove", onPointerMove, { passive: true });

    // Resize Observer
    const resizeObserver = new ResizeObserver(() => {
      if (!container) return;
      const w = container.clientWidth || 640;
      const h = container.clientHeight || 560;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    });
    resizeObserver.observe(container);

    // IntersectionObserver — pause WebGL rendering when off-screen for butter-smooth 60fps scroll
    let isVisible = true;
    const io = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.01 }
    );
    io.observe(container);

    // Animation Loop
    let rafId = 0;
    const clock = new THREE.Clock();
    let smoothProgress = progressRef.current;

    const animate = () => {
      rafId = window.requestAnimationFrame(animate);
      if (!isVisible) return;

      const t = prefersReducedMotion ? 0 : clock.getElapsedTime();

      smoothProgress += (progressRef.current - smoothProgress) * 0.08;
      mouse.x += (mouse.targetX - mouse.x) * 0.06;
      mouse.y += (mouse.targetY - mouse.y) * 0.06;
      drag.rotY += (drag.targetRotY - drag.rotY) * 0.1;
      drag.rotX += (drag.targetRotX - drag.rotX) * 0.1;

      let openFactor = 0;
      if (smoothProgress < 0.16) {
        openFactor = 0;
      } else if (smoothProgress < 0.5) {
        openFactor = (smoothProgress - 0.16) / 0.34;
      } else if (smoothProgress < 0.84) {
        openFactor = 1 - (smoothProgress - 0.5) / 0.34;
      } else {
        openFactor = 0;
      }
      openFactor = openFactor * openFactor * (3 - 2 * openFactor);

      const separation = openFactor * 1.18;
      topHalfGroup.position.y = separation;
      bottomHalfGroup.position.y = -separation;

      topHalfGroup.rotation.y = openFactor * 0.42;
      bottomHalfGroup.rotation.y = -openFactor * 0.42;

      rootGroup.rotation.z = -0.42 + openFactor * 0.42 + mouse.x * 0.1;
      rootGroup.rotation.y =
        t * 0.25 + smoothProgress * Math.PI * 2.2 + mouse.x * 0.32 + drag.rotY;
      rootGroup.rotation.x = 0.16 + mouse.y * 0.2 + drag.rotX;
      rootGroup.position.y = Math.sin(t * 1.1) * 0.085;

      for (let i = 0; i < spheres.length; i++) {
        const s = spheres[i];
        s.mesh.position.lerpVectors(s.packedPos, s.expandedPos, openFactor);
        if (openFactor > 0.02) {
          const floatAmp = 0.08 * openFactor;
          s.mesh.position.x +=
            Math.cos(t * s.orbitSpeed + s.phaseOffset) * floatAmp;
          s.mesh.position.y +=
            Math.sin(t * s.orbitSpeed * 1.2 + s.phaseOffset) * floatAmp;
        }
      }

      lineMat.opacity = openFactor * 0.38;
      if (openFactor > 0.04) {
        let ptr = 0;
        const posAttr = lineGeo.getAttribute(
          "position"
        ) as THREE.BufferAttribute;
        const arr = posAttr.array as Float32Array;
        const thresholdSq = 1.38 * 1.38;

        for (let i = 0; i < spheres.length && ptr < maxLinks; i++) {
          const a = spheres[i].mesh.position;
          for (let j = i + 1; j < spheres.length && ptr < maxLinks; j++) {
            const b = spheres[j].mesh.position;
            if (a.distanceToSquared(b) < thresholdSq) {
              const offset = ptr * 6;
              arr[offset] = a.x;
              arr[offset + 1] = a.y;
              arr[offset + 2] = a.z;
              arr[offset + 3] = b.x;
              arr[offset + 4] = b.y;
              arr[offset + 5] = b.z;
              ptr++;
            }
          }
        }
        for (let k = ptr * 6; k < arr.length; k++) {
          arr[k] = 0;
        }
        posAttr.needsUpdate = true;
      }

      ambientField.rotation.y = t * 0.03;
      orbitalRing.rotation.z = -t * 0.14 - smoothProgress * 1.5;
      orbitalRing.scale.setScalar(0.92 + openFactor * 0.24);
      innerOrbitRing.rotation.z = t * 0.18 + smoothProgress * 1.2;
      innerOrbitRing.scale.setScalar(0.88 + openFactor * 0.18);

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      window.cancelAnimationFrame(rafId);
      container.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointerup", onPointerUp);
      window.removeEventListener("pointermove", onPointerMove);
      resizeObserver.disconnect();
      io.disconnect();
      pmremGenerator.dispose();
      envTexture.dispose();
      sphereGeo.dispose();
      lineGeo.dispose();
      ambientGeo.dispose();
      orbitGeo.dispose();
      innerOrbitGeo.dispose();
      topCapMat.dispose();
      bottomCapMat.dispose();
      metalSeamMat.dispose();
      sphereMat0.dispose();
      sphereMat1.dispose();
      sphereMat2.dispose();
      lineMat.dispose();
      ambientMat.dispose();
      orbitMat.dispose();
      innerOrbitMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [enableDrag]);

  return (
    <div
      ref={containerRef}
      className={`relative w-full h-full select-none touch-pan-y ${className}`}
      aria-label="Visualização 3D interativa de cápsula manipulada Viva Fórmula"
    />
  );
}
