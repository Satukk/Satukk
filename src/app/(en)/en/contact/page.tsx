import { Shell } from '@/components/Shell';
import { JsonLd } from '@/components/JsonLd';
import { ContactView } from '@/views/ContactView';
import { buildMetadata, pageSchema } from '@/lib/seo';

export const metadata = buildMetadata('en', 'contact');

export default function Page() {
  return (
    <Shell locale="en" page="contact">
      <JsonLd data={pageSchema('en', 'contact')} />
      <ContactView locale="en" />
    </Shell>
  );
}
