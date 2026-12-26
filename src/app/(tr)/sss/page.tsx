import { Shell } from '@/components/Shell';
import { JsonLd } from '@/components/JsonLd';
import { FaqView } from '@/views/FaqView';
import { buildMetadata, pageSchema } from '@/lib/seo';

export const metadata = buildMetadata('tr', 'faq');

export default function Page() {
  return (
    <Shell locale="tr" page="faq">
      <JsonLd data={pageSchema('tr', 'faq')} />
      <FaqView locale="tr" />
    </Shell>
  );
}
