'use client';

import { BatteryCharging, BedDouble, ChefHat, Fan, Sofa, Tv } from 'lucide-react';
import { DeviceCard } from './DeviceCard';
import { useDevices, type PlugId, type RoomId } from '@/lib/devices';
import { getDict } from '@/lib/i18n';
import type { Locale } from '@/lib/site';

export const ROOM_ICON: Record<RoomId, React.ReactNode> = { mutfak: <ChefHat />, salon: <Sofa />, yatak: <BedDouble /> };
export const PLUG_ICON: Record<PlugId, React.ReactNode> = { tv: <Tv />, sarj: <BatteryCharging />, fan: <Fan /> };

export function RoomCardLive({ room, locale }: { room: RoomId; locale: Locale }) {
  const t = getDict(locale); const { state, toggleLight } = useDevices(); const on = state.lights[room];
  return <DeviceCard name={t.rooms[room]} sub={on ? t.state.lightOn : t.state.lightOff} on={on} icon={ROOM_ICON[room]} onToggle={() => toggleLight(room)} />;
}

export function PlugCardLive({ plug, locale }: { plug: PlugId; locale: Locale }) {
  const t = getDict(locale); const { state, togglePlug } = useDevices(); const on = state.plugs[plug];
  return <DeviceCard name={t.plugs[plug]} sub={on ? t.state.plugOn : t.state.plugOff} on={on} icon={PLUG_ICON[plug]} onToggle={() => togglePlug(plug)} />;
}
