import { Shell } from '@/components/Shell';
import { JsonLd } from '@/components/JsonLd';
import { HomeView } from '@/views/HomeView';
import { buildMetadata, pageSchema } from '@/lib/seo';

export const metadata = buildMetadata('en', 'home');

export default function Page() {
  return (
    <Shell locale="en" page="home">
      <JsonLd data={pageSchema('en', 'home')} />
      <HomeView locale="en" />
    </Shell>
  );
}
