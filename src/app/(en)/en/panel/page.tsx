import { Shell } from '@/components/Shell';
import { JsonLd } from '@/components/JsonLd';
import { PanelView } from '@/views/PanelView';
import { buildMetadata, pageSchema } from '@/lib/seo';

export const metadata = buildMetadata('en', 'panel');

export default function Page() {
  return (
    <Shell locale="en" page="panel">
      <JsonLd data={pageSchema('en', 'panel')} />
      <PanelView locale="en" />
    </Shell>
  );
}
