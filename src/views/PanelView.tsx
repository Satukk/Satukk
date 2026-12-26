'use client';

import { useEffect, useRef, useState } from 'react';
import { Lightbulb, Moon, Plug, Power, Sofa, Tv } from 'lucide-react';
import { DeviceCard } from '@/components/DeviceCard';
import { House } from '@/components/House';
import { PLUG_ICON, ROOM_ICON } from '@/components/Cards';
import { PLUG_IDS, ROOM_IDS, useDevices, type LogEntry, type SceneId } from '@/lib/devices';
import { getDict } from '@/lib/i18n';
import type { Locale } from '@/lib/site';

const SCENES: { id: SceneId; icon: React.ReactNode }[] = [
  { id: 'sinema', icon: <Tv /> }, { id: 'uyku', icon: <Moon /> }, { id: 'cikis', icon: <Power /> },
];

function relTime(at: number, locale: Locale) {
  const rtf = new Intl.RelativeTimeFormat(locale, { numeric: 'auto' });
  const diff = Math.round((at - Date.now()) / 1000);
  const abs = Math.abs(diff);
  if (abs < 45) return rtf.format(0, 'second');
  if (abs < 3600) return rtf.format(Math.round(diff / 60), 'minute');
  if (abs < 86400) return rtf.format(Math.round(diff / 3600), 'hour');
  return rtf.format(Math.round(diff / 86400), 'day');
}

export function PanelView({ locale }: { locale: Locale }) {
  const t = getDict(locale);
  const { state, ready, toggleLight, setBrightness, togglePlug, runScene, reset, lightsOn } = useDevices();
  const [toast, setToast] = useState('');
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const [, tick] = useState(0);
  useEffect(() => { const i = setInterval(() => tick((n) => n + 1), 30000); return () => clearInterval(i); }, []);

  const say = (msg: string) => { setToast(msg); clearTimeout(timer.current); timer.current = setTimeout(() => setToast(''), 2600); };
  const logText = (e: LogEntry) => {
    if (e.kind === 'light') return t.panel.logLight(t.rooms[e.target as keyof typeof t.rooms], !!e.on);
    if (e.kind === 'plug') return t.panel.logPlug(t.plugs[e.target as keyof typeof t.plugs], !!e.on);
    const idx = SCENES.findIndex((s) => s.id === e.target);
    return t.panel.logScene(t.panel.scenesList[idx][0]);
  };
  const logIcon = (e: LogEntry) => (e.kind === 'light' ? <Lightbulb /> : e.kind === 'plug' ? <Plug /> : <Sofa />);

  return (
    <>
      <div className="page-glow" aria-hidden="true" />
      <div className="container panel-page">
        <header className="panel-head">
          <div>
            <h1 className="panel-title"><span className="only-mobile">{t.panel.title}</span><span className="only-desktop">{t.panel.welcome}</span></h1>
            <p className="muted only-desktop">{t.panel.summary(3, 8)}</p>
          </div>
          <div className="panel-chips" aria-live="polite">
            <span className="chip success"><i aria-hidden="true" />{t.panel.wifi}</span>
            <span className="chip"><i aria-hidden="true" />{t.panel.lightsOn(lightsOn)}</span>
          </div>
        </header>
        <p className="demo-note small muted">{t.panel.demo}</p>

        <div className="panel-grid">
          <div className="card panel-house">
            <House locale={locale} />
            <p className="small muted">{t.panel.houseNote}</p>
          </div>

          <section aria-labelledby="rooms-h" className="panel-rooms">
            <h2 id="rooms-h" className="panel-h">{t.panel.rooms}</h2>
            <ul className="stack">
              {ROOM_IDS.map((r) => {
                const on = state.lights[r];
                return (
                  <li key={r}>
                    <div className="room-row" data-on={on}>
                      <DeviceCard name={t.rooms[r]} sub={on ? t.state.lightOn : t.state.lightOff} on={on} icon={ROOM_ICON[r]} onToggle={() => toggleLight(r)}>
                        <span className="brightness" onClick={(e) => e.stopPropagation()}>
                          <label htmlFor={`br-${r}`}>{t.panel.brightness}<output htmlFor={`br-${r}`}>{on ? `%${state.brightness[r]}` : '—'}</output></label>
                          <input id={`br-${r}`} type="range" min={5} max={100} step={1} value={state.brightness[r]} disabled={!on}
                            style={{ ['--fill' as string]: `${state.brightness[r]}%` }} onChange={(e) => setBrightness(r, Number(e.target.value))} />
                        </span>
                      </DeviceCard>
                    </div>
                  </li>
                );
              })}
            </ul>
          </section>
        </div>

        <section aria-labelledby="plugs-h" className="panel-section">
          <h2 id="plugs-h" className="panel-h">{t.panel.plugs}</h2>
          <ul className="grid grid-3 tight">
            {PLUG_IDS.map((p) => {
              const on = state.plugs[p];
              return <li key={p}><DeviceCard name={t.plugs[p]} sub={on ? t.state.plugOn : t.state.plugOff} on={on} icon={PLUG_ICON[p]} onToggle={() => togglePlug(p)} /></li>;
            })}
          </ul>
        </section>

        <section aria-labelledby="scenes-h" className="panel-section">
          <h2 id="scenes-h" className="panel-h">{t.panel.scenes}</h2>
          <p className="muted small panel-sub">{t.panel.scenesText}</p>
          <ul className="grid grid-3 tight">
            {SCENES.map((s, i) => (
              <li key={s.id} className="card scene-card">
                <span className="icon-tile sm" aria-hidden="true">{s.icon}</span>
                <div className="scene-text"><h3>{t.panel.scenesList[i][0]}</h3><p>{t.panel.scenesList[i][1]}</p></div>
                <button type="button" className="btn btn-secondary scene-btn" aria-label={`${t.panel.run}: ${t.panel.scenesList[i][0]}`} onClick={() => { runScene(s.id); say(t.panel.sceneDone(t.panel.scenesList[i][0])); }}>{t.panel.run}</button>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="log-h" className="panel-section">
          <h2 id="log-h" className="panel-h">{t.panel.activity}</h2>
          <div className="card log-card">
            {ready && state.log.length ? (
              <ul>
                {state.log.slice(0, 5).map((e) => (
                  <li key={e.id} className="log-row"><span className="log-icon" aria-hidden="true" data-on={e.kind === 'light' && e.on}>{logIcon(e)}</span><span className="log-text">{logText(e)}</span><time className="muted" dateTime={new Date(e.at).toISOString()}>{relTime(e.at, locale)}</time></li>
                ))}
              </ul>
            ) : <p className="muted log-empty">{ready ? t.panel.empty : '\u00a0'}</p>}
          </div>
          <button type="button" className="link-btn" onClick={() => { reset(); say(t.panel.reset); }}>{t.panel.reset}</button>
        </section>
      </div>
      <div className="toast" role="status" aria-live="polite" data-show={!!toast}>{toast}</div>
    </>
  );
}
