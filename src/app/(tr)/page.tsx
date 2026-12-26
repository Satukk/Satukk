import { Shell } from '@/components/Shell';
import { JsonLd } from '@/components/JsonLd';
import { HomeView } from '@/views/HomeView';
import { buildMetadata, pageSchema } from '@/lib/seo';

export const metadata = buildMetadata('tr', 'home');

export default function Page() {
  return (
    <Shell locale="tr" page="home">
      <JsonLd data={pageSchema('tr', 'home')} />
      <HomeView locale="tr" />
    </Shell>
  );
}
