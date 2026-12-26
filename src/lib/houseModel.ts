import type { RoomId } from './devices';
import type { Theme } from './theme';

/** Evin planı: tasarımdaki izometrik çizimle aynı ölçüler (birim = 1 kare). x: sağa-aşağı, y: sola-aşağı, z: yukarı. */
export const WALL_H = 2.6;
export const GX = 6;
export const GY = 4;
export const ROOMS: Record<RoomId, { x0: number; x1: number; y0: number; y1: number }> = {
  mutfak: { x0: 0, x1: 3, y0: 0, y1: 2 },
  salon: { x0: 3, x1: 6, y0: 0, y1: 4 },
  yatak: { x0: 0, x1: 3, y0: 2, y1: 4 },
};

/** Poster görseli (public/3d/ev-*.webp) çizim ölçüleri: u=96 */
export const POSTER = { w: 1020, h: 777, ox: 414, oy: 234.672, u: 96 };

/** Oda etiketlerinin posterdeki konumu (% olarak) */
export const LABEL_POS: Record<RoomId, [number, number]> = { mutfak: [45.3, 16.3], salon: [65.8, 47.9], yatak: [25.8, 40.1] };

/** Posterde tıklanan noktadan (poster pikseli) oda bul. */
export function roomAtPoster(px: number, py: number): RoomId | null {
  const { ox, oy, u } = POSTER;
  const z = 0.7; // duvar/mobilya yüksekliği için kaba düzeltme
  const a = (px - ox) / u;
  const b = (py + z * u * 0.82 - oy) / (0.5 * u);
  const x = (a + b) / 2, y = (b - a) / 2;
  for (const [id, r] of Object.entries(ROOMS) as [RoomId, (typeof ROOMS)[RoomId]][]) {
    if (x >= r.x0 && x <= r.x1 && y >= r.y0 && y <= r.y1) return id;
  }
  return null;
}

type Face = { l: string; r: string; t: string };
export interface Palette {
  slabSide: string; slabSide2: string; floors: Record<RoomId, string>;
  wallL: string; wallR: string; wallTop: string; part: Face; win: string; winFrame: string;
  furn: Face; furn2: Face; rug: string; wood: Face; tvScreen: string; hob: string; glow: string;
}

export const palette = (theme: Theme): Palette => theme === 'dark' ? {
  slabSide: '#0F1730', slabSide2: '#0C1226', floors: { mutfak: '#202C4D', salon: '#1D2848', yatak: '#232F52' },
  wallL: '#31406E', wallR: '#273460', wallTop: '#46588F', part: { l: '#324170', r: '#27345F', t: '#46588F' },
  win: '#2A4A86', winFrame: '#5A74B8', furn: { l: '#4A5E9A', r: '#3A4B80', t: '#5E75B8' }, furn2: { l: '#63719F', r: '#525F8A', t: '#7886B3' },
  rug: '#2C3C6E', wood: { l: '#7A5A46', r: '#634735', t: '#93705A' }, tvScreen: '#0B0F1E', hob: '#18213D', glow: '#FFB547',
} : {
  slabSide: '#C9C0AA', slabSide2: '#B8AE96', floors: { mutfak: '#E9E2D2', salon: '#EFE9DA', yatak: '#E5DDCB' },
  wallL: '#FFFFFF', wallR: '#F1ECE0', wallTop: '#FFFFFF', part: { l: '#FFFFFF', r: '#EFEADD', t: '#FFFFFF' },
  win: '#BFD8F5', winFrame: '#8FA8C8', furn: { l: '#9FB3D9', r: '#8CA1CB', t: '#B6C7E6' }, furn2: { l: '#D8CFBC', r: '#C9BFAA', t: '#E6DECB' },
  rug: '#D9CFB8', wood: { l: '#C59A72', r: '#B08760', t: '#D8B08A' }, tvScreen: '#0B0F1E', hob: '#9AA7C0', glow: '#FFB020',
};

/** [x, y, z, genişlik, derinlik, yükseklik, renk anahtarı] */
export type BoxDef = [number, number, number, number, number, number, 'part' | 'furn' | 'furn2' | 'wood'];
export const BOXES: BoxDef[] = [
  [2.92, 0.15, 0, 0.16, 3.85, 0.55, 'part'],
  [0.15, 1.92, 0, 2.77, 0.16, 0.55, 'part'],
  [0.15, 0.15, 0, 2.6, 0.7, 0.95, 'furn2'],
  [0.15, 0.85, 0, 0.7, 0.9, 0.95, 'furn2'],
  [1.3, 1.05, 0, 1.2, 0.55, 0.85, 'wood'],
  [3.5, 0.2, 0, 2.2, 0.35, 0.45, 'wood'],
  [4.1, 1.7, 0, 0.8, 0.55, 0.3, 'wood'],
  [3.6, 2.6, 0, 1.9, 0.9, 0.5, 'furn'],
  [3.6, 3.3, 0.5, 1.9, 0.25, 0.55, 'furn'],
  [0.2, 2.3, 0, 0.25, 1.5, 0.95, 'wood'],
  [0.5, 2.4, 0, 1.7, 1.4, 0.4, 'furn2'],
  [0.5, 2.4, 0.4, 1.7, 1.4, 0.2, 'furn'],
  [2.3, 2.45, 0, 0.45, 0.45, 0.45, 'wood'],
];
