import { RootDoc } from '@/components/RootDoc';
import { NotFoundView } from '@/views/NotFoundView';
import type { Metadata } from 'next';

export const metadata: Metadata = { title: 'Sayfa bulunamadı | Satuk', robots: { index: false, follow: false } };

export default function GlobalNotFound() {
  return (
    <RootDoc locale="tr">
      <NotFoundView />
    </RootDoc>
  );
}
