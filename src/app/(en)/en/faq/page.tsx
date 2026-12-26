import { Shell } from '@/components/Shell';
import { JsonLd } from '@/components/JsonLd';
import { FaqView } from '@/views/FaqView';
import { buildMetadata, pageSchema } from '@/lib/seo';

export const metadata = buildMetadata('en', 'faq');

export default function Page() {
  return (
    <Shell locale="en" page="faq">
      <JsonLd data={pageSchema('en', 'faq')} />
      <FaqView locale="en" />
    </Shell>
  );
}
