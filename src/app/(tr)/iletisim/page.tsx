import { Shell } from '@/components/Shell';
import { JsonLd } from '@/components/JsonLd';
import { ContactView } from '@/views/ContactView';
import { buildMetadata, pageSchema } from '@/lib/seo';

export const metadata = buildMetadata('tr', 'contact');

export default function Page() {
  return (
    <Shell locale="tr" page="contact">
      <JsonLd data={pageSchema('tr', 'contact')} />
      <ContactView locale="tr" />
    </Shell>
  );
}
