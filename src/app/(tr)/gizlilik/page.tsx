import { Shell } from '@/components/Shell';
import { JsonLd } from '@/components/JsonLd';
import { PrivacyView } from '@/views/PrivacyView';
import { buildMetadata, pageSchema } from '@/lib/seo';

export const metadata = buildMetadata('tr', 'privacy');

export default function Page() {
  return (
    <Shell locale="tr" page="privacy">
      <JsonLd data={pageSchema('tr', 'privacy')} />
      <PrivacyView locale="tr" />
    </Shell>
  );
}
