'use client';

import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import type { SystemId } from '@/lib/content/types';
import { organs as organContent } from '@/lib/content/organs';
import { buildBody, disposeObject } from './bodyModel';
import BodyFallback from './BodyFallback';

export type SystemFilter = SystemId | 'all';

interface Props {
  selected: string | null;
  system: SystemFilter;
  onSelect: (slug: string) => void;
  /** tryb „hero” – bez zbliżania kamery, wolniejszy obrót */
  showcase?: boolean;
}

const organSystems: Record<string, SystemId[]> = Object.fromEntries(organContent.map((o) => [o.slug, o.systems]));
const organNames: Record<string, string> = Object.fromEntries(organContent.map((o) => [o.slug, o.name]));

const FULL_DISTANCE = 19.5;
const ZOOM_DISTANCE = 7;

export default function Body3D({ selected, system, onSelect, showcase = false }: Props) {
  const mountRef = useRef<HTMLDivElement>(null);
  const tooltipRef = useRef<HTMLDivElement>(null);
  const selectedRef = useRef<string | null>(selected);
  const systemRef = useRef<SystemFilter>(system);
  const onSelectRef = useRef(onSelect);
  const [failed, setFailed] = useState(false);
  const [hintVisible, setHintVisible] = useState(true);

  selectedRef.current = selected;
  systemRef.current = system;
  onSelectRef.current = onSelect;

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
    } catch {
      setFailed(true);
      return;
    }

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setClearColor(0x000000, 0);
    mount.appendChild(renderer.domElement);
    const canvas = renderer.domElement;
    canvas.setAttribute('role', 'img');
    canvas.setAttribute('aria-label', 'Interaktywny model ciała człowieka. Lista narządów znajduje się pod modelem.');

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 100);
    camera.position.set(0, 0.2, FULL_DISTANCE);

    scene.add(new THREE.HemisphereLight(0xdff6ff, 0x1a2a30, 1.1));
    const key = new THREE.DirectionalLight(0xffffff, 1.6);
    key.position.set(4, 8, 10);
    scene.add(key);
    const back = new THREE.DirectionalLight(0x8fd3c9, 1.0);
    back.position.set(-6, 3, -8);
    scene.add(back);

    const body = buildBody(organSystems);
    scene.add(body.root);

    // zapamiętaj bazową przezroczystość materiałów
    for (const m of body.pickables) {
      const mat = m.material as THREE.MeshStandardMaterial;
      if (mat.userData.baseOpacity === undefined) mat.userData.baseOpacity = mat.opacity;
    }

    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    const camTarget = new THREE.Vector3(0, 0.2, 0);
    const camPos = new THREE.Vector3(0, 0.2, FULL_DISTANCE);
    const lookAt = new THREE.Vector3(0, 0.2, 0);

    let rotY = 0;
    let targetRotY = 0;
    let dragging = false;
    let dragMoved = false;
    let lastX = 0;
    let downX = 0;
    let downY = 0;
    let hovered: string | null = null;
    let lastInteraction = 0;
    let visible = true;
    let raf = 0;
    const clock = new THREE.Clock();

    const resize = () => {
      const w = mount.clientWidth;
      const h = mount.clientHeight;
      if (!w || !h) return;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(mount);

    const io = new IntersectionObserver((entries) => {
      visible = entries[0]?.isIntersecting ?? true;
    });
    io.observe(mount);

    const isActive = (slug: string) => {
      const sys = systemRef.current;
      return sys === 'all' || (organSystems[slug] ?? []).includes(sys);
    };

    const pick = (clientX: number, clientY: number): string | null => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = ((clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(body.pickables, false);
      for (const h of hits) {
        const slug = h.object.userData.slug as string | undefined;
        if (slug && isActive(slug)) return slug;
      }
      return null;
    };

    const showTooltip = (slug: string | null, clientX: number, clientY: number) => {
      const tip = tooltipRef.current;
      if (!tip) return;
      if (!slug) {
        tip.classList.remove('is-visible');
        return;
      }
      const rect = mount.getBoundingClientRect();
      tip.textContent = organNames[slug] ?? slug;
      tip.style.left = `${clientX - rect.left}px`;
      tip.style.top = `${clientY - rect.top}px`;
      tip.classList.add('is-visible');
    };

    const onPointerDown = (e: PointerEvent) => {
      dragging = true;
      dragMoved = false;
      lastX = e.clientX;
      downX = e.clientX;
      downY = e.clientY;
      lastInteraction = performance.now();
    };

    const onPointerMove = (e: PointerEvent) => {
      if (dragging) {
        const dx = e.clientX - lastX;
        lastX = e.clientX;
        if (Math.abs(e.clientX - downX) + Math.abs(e.clientY - downY) > 5) {
          dragMoved = true;
          canvas.classList.add('is-dragging');
        }
        if (dragMoved) targetRotY += dx * 0.009;
        lastInteraction = performance.now();
        showTooltip(null, 0, 0);
        return;
      }
      if (e.pointerType === 'mouse') {
        hovered = pick(e.clientX, e.clientY);
        canvas.classList.toggle('is-pointer', !!hovered);
        showTooltip(hovered, e.clientX, e.clientY);
      }
    };

    const onPointerUp = (e: PointerEvent) => {
      const wasDrag = dragMoved;
      dragging = false;
      dragMoved = false;
      canvas.classList.remove('is-dragging');
      if (!wasDrag) {
        const slug = pick(e.clientX, e.clientY);
        if (slug) {
          onSelectRef.current(slug);
          setHintVisible(false);
        }
      }
      lastInteraction = performance.now();
    };

    const onPointerLeave = () => {
      dragging = false;
      hovered = null;
      canvas.classList.remove('is-dragging', 'is-pointer');
      showTooltip(null, 0, 0);
    };

    canvas.addEventListener('pointerdown', onPointerDown);
    canvas.addEventListener('pointermove', onPointerMove);
    canvas.addEventListener('pointerup', onPointerUp);
    canvas.addEventListener('pointerleave', onPointerLeave);
    canvas.addEventListener('pointercancel', onPointerLeave);

    const curves = body.flowCurves;

    const tick = () => {
      raf = requestAnimationFrame(tick);
      const dt = Math.min(clock.getDelta(), 0.05);
      const t = clock.elapsedTime;
      if (!visible) return;

      const sel = selectedRef.current;
      const sys = systemRef.current;
      const idle = performance.now() - lastInteraction > 2500;

      // obrót
      if (sel && !showcase) {
        // po wybraniu narządu obróć model przodem do widza
        const full = Math.PI * 2;
        targetRotY = Math.round(targetRotY / full) * full;
      } else if (!dragging && idle && !hovered && !reduceMotion) {
        targetRotY += dt * (showcase ? 0.22 : 0.28);
      }
      rotY += (targetRotY - rotY) * Math.min(1, dt * 6);
      body.root.rotation.y = rotY;

      // kamera
      const focusOrgan = sel && !showcase ? body.organs.find((o) => o.slug === sel) : undefined;
      if (focusOrgan) {
        const fy = focusOrgan.focus.y + body.root.position.y;
        camTarget.set(focusOrgan.focus.x * 0.6, fy, 0);
        camPos.set(focusOrgan.focus.x * 0.6 + 0.6, fy + 0.25, ZOOM_DISTANCE);
      } else {
        camTarget.set(0, 0.2, 0);
        camPos.set(0, 0.2, FULL_DISTANCE);
      }
      const k = Math.min(1, dt * 3.2);
      camera.position.lerp(camPos, k);
      lookAt.lerp(camTarget, k);
      camera.lookAt(lookAt);

      // narządy: podświetlenie, przygaszenie, animacje
      for (const o of body.organs) {
        const active = sys === 'all' || o.systems.includes(sys);
        const isSel = o.slug === sel;
        const isHover = o.slug === hovered;
        const dim = !active || (!!sel && !isSel && !showcase);
        o.group.traverse((obj) => {
          const mesh = obj as THREE.Mesh;
          if (!mesh.isMesh) return;
          const mat = mesh.material as THREE.MeshStandardMaterial;
          const base = (mat.userData.baseOpacity as number | undefined) ?? 1;
          const targetOpacity = dim ? Math.min(base, 0.14) : base;
          mat.opacity += (targetOpacity - mat.opacity) * Math.min(1, dt * 8);
          const glow = isSel ? 0.75 : isHover ? 0.55 : 0.12;
          mat.emissiveIntensity += (glow - mat.emissiveIntensity) * Math.min(1, dt * 8);
          mat.depthWrite = mat.opacity > 0.95;
        });

        if (o.animate === 'heart' && !reduceMotion) {
          const beat = Math.pow(Math.max(0, Math.sin(t * Math.PI * 2 * 1.15)), 10);
          o.group.scale.setScalar(1 + beat * 0.07);
        } else if (o.animate === 'lungs' && !reduceMotion) {
          const breath = Math.sin(t * 1.3) * 0.5 + 0.5;
          o.group.scale.set(1 + breath * 0.035, 1 + breath * 0.025, 1 + breath * 0.035);
        }
      }

      // układy dekoracyjne
      const showVessels = sys === 'all' || sys === 'krazenia';
      body.arteries.visible = showVessels;
      body.veins.visible = showVessels;
      body.nerves.visible = sys === 'all' || sys === 'nerwowy';

      if (showVessels) {
        for (const p of body.particles) {
          const curve = curves[p.userData.curve as number];
          const speed = (p.userData.curve as number) === 0 ? 0.22 : 0.16;
          const u = reduceMotion ? (p.userData.offset as number) : ((p.userData.offset as number) + t * speed) % 1;
          curve.getPointAt(u, p.position);
        }
      }

      renderer.render(scene, camera);
    };
    tick();

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      canvas.removeEventListener('pointerdown', onPointerDown);
      canvas.removeEventListener('pointermove', onPointerMove);
      canvas.removeEventListener('pointerup', onPointerUp);
      canvas.removeEventListener('pointerleave', onPointerLeave);
      canvas.removeEventListener('pointercancel', onPointerLeave);
      disposeObject(scene);
      renderer.dispose();
      if (canvas.parentElement === mount) mount.removeChild(canvas);
    };
  }, [showcase]);

  if (failed) return <BodyFallback />;

  return (
    <div ref={mountRef} style={{ position: 'absolute', inset: 0 }}>
      <div ref={tooltipRef} className="stage-tooltip" aria-hidden="true" />
      {hintVisible && <div className="stage-hint">Przeciągnij, aby obrócić · kliknij narząd</div>}
    </div>
  );
}
