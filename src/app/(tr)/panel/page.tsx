import { Shell } from '@/components/Shell';
import { JsonLd } from '@/components/JsonLd';
import { PanelView } from '@/views/PanelView';
import { buildMetadata, pageSchema } from '@/lib/seo';

export const metadata = buildMetadata('tr', 'panel');

export default function Page() {
  return (
    <Shell locale="tr" page="panel">
      <JsonLd data={pageSchema('tr', 'panel')} />
      <PanelView locale="tr" />
    </Shell>
  );
}
