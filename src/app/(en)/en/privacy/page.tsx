import { Shell } from '@/components/Shell';
import { JsonLd } from '@/components/JsonLd';
import { PrivacyView } from '@/views/PrivacyView';
import { buildMetadata, pageSchema } from '@/lib/seo';

export const metadata = buildMetadata('en', 'privacy');

export default function Page() {
  return (
    <Shell locale="en" page="privacy">
      <JsonLd data={pageSchema('en', 'privacy')} />
      <PrivacyView locale="en" />
    </Shell>
  );
}
