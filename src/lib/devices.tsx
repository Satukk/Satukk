'use client';

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';

export type RoomId = 'mutfak' | 'salon' | 'yatak';
export type PlugId = 'tv' | 'sarj' | 'fan';
export type SceneId = 'sinema' | 'uyku' | 'cikis';

export interface LogEntry { id: string; kind: 'light' | 'plug' | 'scene'; target: string; on?: boolean; at: number }
export interface HomeState {
  lights: Record<RoomId, boolean>;
  brightness: Record<RoomId, number>;
  plugs: Record<PlugId, boolean>;
  log: LogEntry[];
}

export const ROOM_IDS: RoomId[] = ['mutfak', 'salon', 'yatak'];
export const PLUG_IDS: PlugId[] = ['tv', 'sarj', 'fan'];

/**
 * Cihaz katmani. Su an "demo" adaptoru var: durum tarayicida (localStorage) saklanir.
 * Gercek donanim gelince ayni arayuzu uygulayan bir adaptor (ornegin MQTT / Home Assistant /
 * ESP32 REST) yazilip `adapter` yerine konur; bilesenlere dokunmak gerekmez.
 */
export interface DeviceAdapter {
  load(): HomeState | null;
  save(state: HomeState): void;
  clear(): void;
}

const KEY = 'satuk-home-v1';
export const demoAdapter: DeviceAdapter = {
  load() {
    try { const raw = localStorage.getItem(KEY); return raw ? (JSON.parse(raw) as HomeState) : null; } catch { return null; }
  },
  save(state) { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch { /* depolama kapali */ } },
  clear() { try { localStorage.removeItem(KEY); } catch { /* yok say */ } },
};

const H = 3600_000;
export const initialState = (now = Date.now()): HomeState => ({
  lights: { mutfak: false, salon: false, yatak: false },
  brightness: { mutfak: 72, salon: 60, yatak: 50 },
  plugs: { tv: true, sarj: false, fan: true },
  log: [
    { id: 'seed-1', kind: 'plug', target: 'tv', on: false, at: now - 1 * H },
    { id: 'seed-2', kind: 'light', target: 'salon', on: false, at: now - 20 * H },
  ],
});

interface Ctx {
  state: HomeState;
  ready: boolean;
  toggleLight(r: RoomId): void;
  setBrightness(r: RoomId, v: number): void;
  togglePlug(p: PlugId): void;
  runScene(s: SceneId): void;
  reset(): void;
  lightsOn: number;
}

const DeviceCtx = createContext<Ctx | null>(null);
const uid = () => Math.random().toString(36).slice(2, 9);

export function DeviceProvider({ children, adapter = demoAdapter }: { children: React.ReactNode; adapter?: DeviceAdapter }) {
  const [state, setState] = useState<HomeState>(() => initialState());
  const [ready, setReady] = useState(false);
  const skipSave = useRef(true);

  useEffect(() => {
    const saved = adapter.load();
    if (saved) setState(saved);
    setReady(true);
    const onStorage = (e: StorageEvent) => { if (e.key === KEY) { const s = adapter.load(); if (s) setState(s); } };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, [adapter]);

  useEffect(() => {
    if (!ready) return;
    if (skipSave.current) { skipSave.current = false; return; }
    adapter.save(state);
  }, [state, ready, adapter]);

  const push = (s: HomeState, e: Omit<LogEntry, 'id' | 'at'>): HomeState => ({ ...s, log: [{ ...e, id: uid(), at: Date.now() }, ...s.log].slice(0, 12) });

  const toggleLight = useCallback((r: RoomId) => setState((s) => push({ ...s, lights: { ...s.lights, [r]: !s.lights[r] } }, { kind: 'light', target: r, on: !s.lights[r] })), []);
  const setBrightness = useCallback((r: RoomId, v: number) => setState((s) => ({ ...s, brightness: { ...s.brightness, [r]: v } })), []);
  const togglePlug = useCallback((p: PlugId) => setState((s) => push({ ...s, plugs: { ...s.plugs, [p]: !s.plugs[p] } }, { kind: 'plug', target: p, on: !s.plugs[p] })), []);
  const runScene = useCallback((id: SceneId) => setState((s) => {
    let next: HomeState = s;
    if (id === 'sinema') next = { ...s, lights: { mutfak: false, salon: true, yatak: false }, brightness: { ...s.brightness, salon: 25 }, plugs: { ...s.plugs, tv: true } };
    if (id === 'uyku') next = { ...s, lights: { mutfak: false, salon: false, yatak: false }, plugs: { ...s.plugs, fan: true } };
    if (id === 'cikis') next = { ...s, lights: { mutfak: false, salon: false, yatak: false }, plugs: { tv: false, sarj: false, fan: false } };
    return push(next, { kind: 'scene', target: id });
  }), []);
  const reset = useCallback(() => { adapter.clear(); setState(initialState()); }, [adapter]);

  const value = useMemo<Ctx>(() => ({
    state, ready, toggleLight, setBrightness, togglePlug, runScene, reset,
    lightsOn: ROOM_IDS.filter((r) => state.lights[r]).length,
  }), [state, ready, toggleLight, setBrightness, togglePlug, runScene, reset]);

  return <DeviceCtx.Provider value={value}>{children}</DeviceCtx.Provider>;
}

export function useDevices(): Ctx {
  const c = useContext(DeviceCtx);
  if (!c) throw new Error('useDevices, DeviceProvider icinde kullanilmali');
  return c;
}
