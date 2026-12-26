import '@fontsource-variable/space-grotesk';
import '@fontsource-variable/inter';
import '@/styles/tokens.css';
import '@/styles/base.css';
import '@/styles/components.css';
import '@/styles/layout.css';
import '@/styles/pages.css';
import { themeInitScript } from '@/lib/theme';
import type { Locale } from '@/lib/site';

/** <html> iskeleti. Tema, sayfa boyanmadan once ayarlanir. */
export function RootDoc({ locale, children }: { locale: Locale; children: React.ReactNode }) {
  return (
    <html lang={locale} suppressHydrationWarning>
      <head>
        <meta name="color-scheme" content="dark light" />
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
