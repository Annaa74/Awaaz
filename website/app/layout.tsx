import type { Metadata, Viewport } from 'next';
import '@/app/globals.css';
import { SiteShell } from '@/components/site-shell';

export const metadata: Metadata = {
  metadataBase: new URL('https://annaa74.github.io/Awaaz/'),
  title: { default: 'Awaaz — voice-first assistance, made for how India speaks', template: '%s — Awaaz' },
  description: 'Awaaz is an independent voice-first Android assistant project focused on natural Hindi, Hinglish, and Indian-language interactions. The assistant is in development.',
  openGraph: {
    title: 'Awaaz — made for how India speaks',
    description: 'A voice-first Android assistant in development. Explore the product vision, interaction, architecture, and roadmap.',
    url: 'https://annaa74.github.io/Awaaz/',
    siteName: 'Awaaz',
    type: 'website',
  },
};

export const viewport: Viewport = { themeColor: '#fbf9f4', colorScheme: 'light' };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body><SiteShell>{children}</SiteShell></body></html>;
}
