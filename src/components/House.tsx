'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import dynamic from 'next/dynamic';
import { RotateCcw, RotateCw } from 'lucide-react';
import { useDevices, ROOM_IDS, type RoomId } from '@/lib/devices';
import { LABEL_POS, POSTER, roomAtPoster } from '@/lib/houseModel';
import { currentTheme, type Theme } from '@/lib/theme';
import { getDict } from '@/lib/i18n';
import type { Locale } from '@/lib/site';
import type { House3DHandle } from './House3D';

const House3D = dynamic(() => import('./House3D').then((m) => m.House3D), { ssr: false });

/**
 * Etkilesimli ev. Once hafif, tasarima birebir izometrik poster (WebP katmanlari) gosterilir;
 * kullanici evle etkilesime girince three.js sahnesi yuklenir ve evi surukleyerek dondurmek mumkun olur.
 * WebGL yoksa ya da kullanici "veri tasarrufu" istiyorsa poster modu devam eder.
 */
export function House({ locale }: { locale: Locale }) {
  const t = getDict(locale);
  const { state, toggleLight } = useDevices();
  const [theme, setTheme] = useState<Theme>('dark');
  const [mode, setMode] = useState<'poster' | 'loading' | '3d' | 'failed'>('poster');
  const [reduced, setReduced] = useState(false);
  const handle = useRef<House3DHandle>(null);
  const stage = useRef<HTMLDivElement>(null);
  const labelRefs = useRef<Record<RoomId, HTMLElement | null>>({ mutfak: null, salon: null, yatak: null });
  const [labelEls, setLabelEls] = useState<Record<RoomId, HTMLElement | null>>({ mutfak: null, salon: null, yatak: null });

  useEffect(() => {
    setTheme(currentTheme());
    const on = (e: Event) => setTheme((e as CustomEvent<Theme>).detail);
    window.addEventListener('satuk-theme', on);
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReduced(mq.matches);
    const mqh = () => setReduced(mq.matches); mq.addEventListener('change', mqh);
    setLabelEls({ ...labelRefs.current });
    return () => { window.removeEventListener('satuk-theme', on); mq.removeEventListener('change', mqh); };
  }, []);

  const activate = useCallback(() => {
    setMode((m) => {
      if (m !== 'poster') return m;
      const nav = navigator as Navigator & { connection?: { saveData?: boolean } };
      if (nav.connection?.saveData) return 'failed';
      return 'loading';
    });
  }, []);

  const posterClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (mode === '3d') return;
    const r = e.currentTarget.getBoundingClientRect();
    const room = roomAtPoster(((e.clientX - r.left) / r.width) * POSTER.w, ((e.clientY - r.top) / r.height) * POSTER.h);
    if (room) toggleLight(room);
  };

  const rotate = (d: number) => { activate(); handle.current?.rotate(d); };
  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowLeft') { e.preventDefault(); rotate(-0.3); }
    if (e.key === 'ArrowRight') { e.preventDefault(); rotate(0.3); }
  };

  // acik odanin isik seviyesi: parlaklik % -> 0..1 (kapaliysa 0)
  const levels = useMemo(() => {
    const o = {} as Record<RoomId, number>;
    for (const r of ROOM_IDS) o[r] = state.lights[r] ? Math.pow(Math.min(100, Math.max(5, state.brightness[r])) / 100, 0.8) : 0;
    return o;
  }, [state.lights, state.brightness]);

  const is3d = mode === '3d';
  const showCanvas = mode === 'loading' || mode === '3d';

  return (
    <div className="house" data-mode={mode}>
      <div ref={stage} className="house-stage" onPointerEnter={activate} onPointerDown={activate} onFocus={activate} onKeyDown={onKey}>
        <div className="house-poster" data-hidden={is3d} role="img" aria-label={t.a11y.houseImg} onClick={posterClick}>
          <img className="poster-dark" src="/3d/ev-dark.webp" width={POSTER.w} height={POSTER.h} alt="" loading="lazy" decoding="async" />
          <img className="poster-light" src="/3d/ev-light.webp" width={POSTER.w} height={POSTER.h} alt="" loading="lazy" decoding="async" />
          {ROOM_IDS.map((r) => state.lights[r] && (
            <img key={r} className="poster-glow" style={{ ['--lv' as string]: levels[r] }} src={`/3d/ev-${theme}-isik-${r}.webp`} width={POSTER.w} height={POSTER.h} alt="" decoding="async" />
          ))}
        </div>
        {showCanvas && (
          <House3D ref={handle} theme={theme} levels={levels} reducedMotion={reduced} labels={labelEls}
            onPick={toggleLight} onReady={() => setMode('3d')} onFail={() => setMode('failed')} />
        )}
        <div className="house-labels">
          {ROOM_IDS.map((r) => (
            <button key={r} ref={(el) => { labelRefs.current[r] = el; }} type="button" className="room-pill" aria-pressed={state.lights[r]}
              style={is3d ? undefined : { left: `${LABEL_POS[r][0]}%`, top: `${LABEL_POS[r][1]}%` }}
              onClick={() => toggleLight(r)}>
              <i aria-hidden="true" />{t.rooms[r]}
              <span className="sr-only">: {state.lights[r] ? t.state.lightOn : t.state.lightOff}</span>
            </button>
          ))}
        </div>
        <div className="house-controls">
          <button type="button" className="icon-btn" aria-label={t.a11y.rotateLeft} onClick={() => rotate(-0.4)}><RotateCcw aria-hidden="true" /></button>
          <button type="button" className="icon-btn" aria-label={t.a11y.rotateRight} onClick={() => rotate(0.4)}><RotateCw aria-hidden="true" /></button>
        </div>
      </div>
    </div>
  );
}
