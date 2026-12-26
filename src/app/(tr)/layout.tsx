import { RootDoc } from '@/components/RootDoc';

export default function Layout({ children }: { children: React.ReactNode }) {
  return <RootDoc locale="tr">{children}</RootDoc>;
}
