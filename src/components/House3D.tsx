'use client';

import { forwardRef, useEffect, useImperativeHandle, useRef } from 'react';
import {
  AmbientLight, BoxGeometry, CanvasTexture, CircleGeometry, Color, DirectionalLight, Group, Mesh, MeshBasicMaterial, MeshLambertMaterial,
  OrthographicCamera, PlaneGeometry, PointLight, Raycaster, Scene, SphereGeometry, SRGBColorSpace, Vector2, Vector3, WebGLRenderer, type Material,
} from 'three';
import { BOXES, GX, GY, ROOMS, WALL_H, palette, type BoxDef } from '@/lib/houseModel';
import type { RoomId } from '@/lib/devices';
import type { Theme } from '@/lib/theme';

export interface House3DHandle { rotate(deltaRad: number): void }
interface Props {
  theme: Theme;
  levels: Record<RoomId, number>; // 0 = kapali, 0..1 = parlaklik
  reducedMotion: boolean;
  onPick(room: RoomId): void;
  onReady(): void;
  onFail(): void;
  /** Oda etiketi elemanları: sahne her karede konumlarını günceller */
  labels: Record<RoomId, HTMLElement | null>;
}

const ROOM_IDS: RoomId[] = ['mutfak', 'salon', 'yatak'];
const FACE = { top: 1.1, z: 0.94, x: 0.7 }; // Lambert aydınlatma çarpanları (tasarımdaki 3 yüz tonuna yakın)
const col = (hex: string, k = 1) => new Color(hex).multiplyScalar(k);
const PITCH = (30 * Math.PI) / 180;
const BASE_YAW = Math.PI / 4;
const TARGET = new Vector3(GX / 2, 1.0, GY / 2);

function radial(color: string, size = 128) {
  const c = document.createElement('canvas'); c.width = c.height = size;
  const g = c.getContext('2d')!; const r = size / 2;
  const gr = g.createRadialGradient(r, r, 0, r, r, r);
  gr.addColorStop(0, color + 'ff'); gr.addColorStop(0.5, color + '55'); gr.addColorStop(1, color + '00');
  g.fillStyle = gr; g.fillRect(0, 0, size, size);
  const tex = new CanvasTexture(c); tex.colorSpace = SRGBColorSpace; return tex;
}

export const House3D = forwardRef<House3DHandle, Props>(function House3D({ theme, levels, reducedMotion, onPick, onReady, onFail, labels }, ref) {
  const host = useRef<HTMLDivElement>(null);
  const api = useRef<{ rotate(d: number): void; setLevels(l: Record<RoomId, number>): void } | null>(null);
  const cb = useRef({ onPick, onReady, onFail, labels });
  cb.current = { onPick, onReady, onFail, labels };
  const levelsRef = useRef(levels); levelsRef.current = levels;

  useImperativeHandle(ref, () => ({ rotate: (d) => api.current?.rotate(d) }), []);
  useEffect(() => { api.current?.setLevels(levels); }, [levels]);

  useEffect(() => {
    const el = host.current; if (!el) return;
    let renderer: WebGLRenderer;
    try { renderer = new WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'low-power' }); } catch { cb.current.onFail(); return; }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setClearColor(0x000000, 0);
    const canvas = renderer.domElement;
    canvas.style.cssText = 'width:100%;height:100%;display:block;touch-action:pan-y;cursor:grab';
    el.appendChild(canvas);

    const P = palette(theme);
    const scene = new Scene();
    const disposables: { dispose(): void }[] = [];
    const mat = (color: Color, extra: Partial<ConstructorParameters<typeof MeshLambertMaterial>[0]> = {}) => { const m = new MeshLambertMaterial({ color, ...extra }); disposables.push(m); return m; };
    const geoCache = new Map<string, BoxGeometry>();
    const boxGeo = (w: number, h: number, d: number) => { const k = `${w}|${h}|${d}`; let g = geoCache.get(k); if (!g) { g = new BoxGeometry(w, h, d); geoCache.set(k, g); disposables.push(g); } return g; };
    // iso (x,y,z) -> three (X=x, Y=z, Z=y)
    const addBox = (parent: Group, x: number, y: number, z: number, w: number, d: number, h: number, m: Material) => {
      const mesh = new Mesh(boxGeo(w, h, d), m); mesh.position.set(x + w / 2, z + h / 2, y + d / 2); parent.add(mesh); return mesh;
    };

    scene.add(new AmbientLight(0xffffff, 0.7));
    const sun = new DirectionalLight(0xffffff, 0.5); sun.position.set(-3, 8, 5); scene.add(sun);

    const house = new Group(); scene.add(house);
    // zemin kalınlığı + oda zeminleri
    addBox(house, 0, 0, -0.35, GX, GY, 0.35, mat(col(P.slabSide, 1.0 / FACE.z)));
    for (const id of ROOM_IDS) {
      const r = ROOMS[id];
      addBox(house, r.x0, r.y0, 0, r.x1 - r.x0, r.y1 - r.y0, 0.02, mat(col(P.floors[id], 1 / FACE.top)));
    }
    // halılar
    addBox(house, 3.7, 1.1, 0.02, 1.9, 2.2, 0.01, mat(col(P.rug, 1 / FACE.top)));
    addBox(house, 0.5, 2.3, 0.02, 2.0, 1.5, 0.01, mat(col(P.rug, 1 / FACE.top)));

    // duvarlar: kameraya bakanlar gizlenir (kesit görünümü)
    const T = 0.15;
    const wallMatL = mat(col(P.wallL, 1 / FACE.z)); const wallMatR = mat(col(P.wallR, 1 / FACE.x));
    const winMat = mat(col(P.win, 1.1)); const frameMat = mat(col(P.winFrame, 1.0));
    const walls: { g: Group; n: Vector3 }[] = [];
    const mkWall = (n: Vector3, build: (g: Group) => void) => { const g = new Group(); build(g); house.add(g); walls.push({ g, n }); };
    mkWall(new Vector3(0, 0, -1), (g) => { // y=0 duvarı (kuzey)
      addBox(g, 0, 0, 0, GX, T, WALL_H, wallMatL);
      for (const [a0, a1] of [[0.7, 2.3], [3.7, 5.3]]) { addBox(g, a0 - 0.05, T, 0.85, a1 - a0 + 0.1, 0.02, 1.3, frameMat); addBox(g, a0, T + 0.02, 0.9, a1 - a0, 0.02, 1.2, winMat); }
    });
    mkWall(new Vector3(-1, 0, 0), (g) => { // x=0 duvarı (batı)
      addBox(g, 0, 0, 0, T, GY, WALL_H, wallMatR);
      addBox(g, T, 2.65, 0.85, 0.02, 0.9, 1.3, frameMat); addBox(g, T + 0.02, 2.7, 0.9, 0.02, 0.8, 1.2, winMat);
    });
    mkWall(new Vector3(1, 0, 0), (g) => addBox(g, GX - T, 0, 0, T, GY, WALL_H, wallMatR));
    mkWall(new Vector3(0, 0, 1), (g) => addBox(g, 0, GY - T, 0, GX, T, WALL_H, wallMatL));

    // mobilya
    const faceMats: Record<string, Material> = {};
    for (const k of ['part', 'furn', 'furn2', 'wood'] as const) faceMats[k] = mat(col(P[k].l, 1 / FACE.z));
    (BOXES as BoxDef[]).forEach(([x, y, z, w, d, h, k]) => addBox(house, x, y, z, w, d, h, faceMats[k]));
    addBox(house, 4.1, 0.28, 0.45, 0.9, 0.08, 0.6, mat(new Color(P.tvScreen)));
    addBox(house, 0.6, 0.3, 0.96, 0.7, 0.4, 0.01, mat(col(P.hob, 1)));

    // ışıklar
    const glowTex = radial(P.glow); const haloTex = radial('#FFF3D6');
    disposables.push(glowTex, haloTex);
    const roomRt: Record<RoomId, { pl: PointLight; floor: MeshBasicMaterial; halo: MeshBasicMaterial; lamp: MeshBasicMaterial; v: number; target: number; hit: Mesh }> = {} as never;
    const hitMat = new MeshBasicMaterial({ visible: false }); disposables.push(hitMat);
    for (const id of ROOM_IDS) {
      const r = ROOMS[id]; const cx = (r.x0 + r.x1) / 2, cy = (r.y0 + r.y1) / 2;
      const pl = new PointLight(new Color(P.glow), 0, 7, 1.2); pl.position.set(cx, 1.9, cy); scene.add(pl);
      const rad = id === 'salon' ? 3.1 : 2.4;
      const floorM = new MeshBasicMaterial({ map: glowTex, transparent: true, opacity: 0, depthWrite: false }); disposables.push(floorM);
      const floor = new Mesh(new CircleGeometry(rad, 48), floorM); disposables.push(floor.geometry); floor.rotation.x = -Math.PI / 2; floor.position.set(cx, 0.045, cy); house.add(floor);
      const haloM = new MeshBasicMaterial({ map: haloTex, transparent: true, opacity: 0, depthWrite: false }); disposables.push(haloM);
      const halo = new Mesh(new PlaneGeometry(1.8, 1.8), haloM); disposables.push(halo.geometry); halo.position.set(cx, 1.9, cy); house.add(halo);
      const lampM = new MeshBasicMaterial({ color: 0xfff3d6, transparent: true, opacity: 0 }); disposables.push(lampM);
      const lamp = new Mesh(new SphereGeometry(0.07, 12, 12), lampM); disposables.push(lamp.geometry); lamp.position.set(cx, 1.9, cy); house.add(lamp);
      const hit = new Mesh(boxGeo(r.x1 - r.x0, WALL_H, r.y1 - r.y0), hitMat); hit.position.set(cx, WALL_H / 2, cy); hit.userData.room = id; house.add(hit);
      roomRt[id] = { pl, floor: floorM, halo: haloM, lamp: lampM, v: 0, target: levelsRef.current[id], hit };
      (halo as Mesh & { userData: { billboard?: boolean } }).userData.billboard = true;
    }

    // kamera
    const cam = new OrthographicCamera(-1, 1, 1, -1, 0.1, 100);
    let yaw = BASE_YAW, yawTarget = BASE_YAW, userTouched = false, dragging = false;
    const VIEW_H = 7.4;
    const resize = () => {
      const w = el.clientWidth || 1, h = el.clientHeight || 1; renderer.setSize(w, h, false);
      const a = w / h; cam.left = (-VIEW_H * a) / 2; cam.right = (VIEW_H * a) / 2; cam.top = VIEW_H / 2; cam.bottom = -VIEW_H / 2; cam.updateProjectionMatrix(); dirty = true;
      void kick();
    };
    const dirV = new Vector3();
    const place = (t: number) => {
      const sway = !reducedMotion && !userTouched ? Math.sin(t * 0.0006) * 0.16 : 0;
      dirV.set(Math.cos(PITCH) * Math.sin(yaw + sway), Math.sin(PITCH), Math.cos(PITCH) * Math.cos(yaw + sway));
      cam.position.copy(TARGET).addScaledVector(dirV, 30); cam.lookAt(TARGET);
      // kameraya bakan duvarlari gizle
      for (const w of walls) w.g.visible = !(w.n.x * dirV.x + w.n.z * dirV.z > 0.05);
    };
    const billboards = house.children.filter((c) => c.userData.billboard);

    const v3 = new Vector3();
    const lamps: Record<RoomId, Vector3> = { mutfak: new Vector3(1.5, 2.2, 1), salon: new Vector3(4.5, 2.2, 2), yatak: new Vector3(1.5, 2.2, 3) };
    const updateLabels = () => {
      const w = el.clientWidth, h = el.clientHeight;
      for (const id of ROOM_IDS) {
        const lab = cb.current.labels[id]; if (!lab) continue;
        v3.copy(lamps[id]).project(cam);
        lab.style.left = `${((v3.x * 0.5 + 0.5) * w).toFixed(1)}px`; lab.style.top = `${((-v3.y * 0.5 + 0.5) * h).toFixed(1)}px`;
      }
    };

    // döngü: sadece gerektiğinde çalışır
    let raf = 0, dirty = true, running = false, visible = true, ready = false;
    const frame = (t: number) => {
      raf = 0;
      const dy = yawTarget - yaw; if (Math.abs(dy) > 0.0005) { yaw += dy * (reducedMotion ? 1 : 0.18); dirty = true; } else yaw = yawTarget;
      let anim = false;
      for (const id of ROOM_IDS) {
        const r = roomRt[id]; const d = r.target - r.v;
        if (Math.abs(d) > 0.004) { r.v += d * (reducedMotion ? 1 : 0.14); anim = true; } else r.v = r.target;
        r.pl.intensity = r.v * 9; r.floor.opacity = r.v * (theme === 'dark' ? 0.95 : 0.8); r.halo.opacity = r.v; r.lamp.opacity = r.v;
      }
      const swaying = !reducedMotion && !userTouched;
      place(t); for (const b of billboards) b.quaternion.copy(cam.quaternion);
      renderer.render(scene, cam); updateLabels();
      if (!ready) { ready = true; cb.current.onReady(); }
      dirty = false;
      if ((swaying || anim || Math.abs(yawTarget - yaw) > 0.0005) && visible && !document.hidden) raf = requestAnimationFrame(frame); else running = false;
    };
    function kick() { if (!running && visible) { running = true; raf = requestAnimationFrame(frame); } return Promise.resolve(); }
    api.current = {
      rotate(d) { userTouched = true; yawTarget += d; void kick(); },
      setLevels(l) { for (const id of ROOM_IDS) roomRt[id].target = l[id]; void kick(); },
    };

    // etkilesim
    const ray = new Raycaster(); const ndc = new Vector2();
    const pickAt = (cx: number, cy: number): RoomId | null => {
      const b = canvas.getBoundingClientRect(); ndc.set(((cx - b.left) / b.width) * 2 - 1, -((cy - b.top) / b.height) * 2 + 1);
      ray.setFromCamera(ndc, cam);
      const hit = ray.intersectObjects(ROOM_IDS.map((i) => roomRt[i].hit), false)[0];
      return hit ? (hit.object.userData.room as RoomId) : null;
    };
    let sx = 0, startYaw = 0, pid = -1;
    const down = (e: PointerEvent) => { pid = e.pointerId; sx = e.clientX; startYaw = yawTarget; dragging = false; };
    const move = (e: PointerEvent) => {
      if (pid === e.pointerId) {
        const dx = e.clientX - sx;
        if (!dragging && Math.abs(dx) > 6) { dragging = true; userTouched = true; canvas.setPointerCapture(e.pointerId); canvas.style.cursor = 'grabbing'; }
        if (dragging) { yawTarget = startYaw - dx * 0.009; void kick(); }
      } else if (e.pointerType === 'mouse') canvas.style.cursor = pickAt(e.clientX, e.clientY) ? 'pointer' : 'grab';
    };
    const up = (e: PointerEvent) => {
      if (pid !== e.pointerId) return; pid = -1;
      if (dragging) { dragging = false; canvas.style.cursor = 'grab'; return; }
      const room = pickAt(e.clientX, e.clientY); if (room) cb.current.onPick(room);
    };
    canvas.addEventListener('pointerdown', down); canvas.addEventListener('pointermove', move); canvas.addEventListener('pointerup', up); canvas.addEventListener('pointercancel', up);

    const ro = new ResizeObserver(resize); ro.observe(el);
    const io = new IntersectionObserver((es) => { visible = es[0]?.isIntersecting ?? true; if (visible) void kick(); }, { threshold: 0.05 }); io.observe(el);
    const vis = () => { if (!document.hidden) void kick(); }; document.addEventListener('visibilitychange', vis);
    resize(); void kick();

    return () => {
      cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); document.removeEventListener('visibilitychange', vis);
      canvas.removeEventListener('pointerdown', down); canvas.removeEventListener('pointermove', move); canvas.removeEventListener('pointerup', up); canvas.removeEventListener('pointercancel', up);
      disposables.forEach((d) => d.dispose()); renderer.dispose(); canvas.remove(); api.current = null;
    };
  }, [theme, reducedMotion]);

  return <div ref={host} className="house-3d" aria-hidden="true" />;
});
