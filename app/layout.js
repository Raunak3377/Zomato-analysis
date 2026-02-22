import './globals.css';
import './styles/animations.css';

export const metadata = {
  metadataBase: new URL('https://example.com'),
  title: 'NebulaFlow | Animated SaaS Landing Page',
  description:
    'NebulaFlow is a modern SaaS landing experience with smooth animations, premium visuals, and conversion-focused sections.',
  openGraph: {
    title: 'NebulaFlow | Animated SaaS Landing Page',
    description:
      'Launch faster with NebulaFlow: setup, optimize, and scale using a beautifully animated product journey.',
    url: 'https://example.com',
    siteName: 'NebulaFlow',
    images: [
      {
        url: '/og-image.svg',
        width: 1200,
        height: 630,
        alt: 'NebulaFlow landing page preview',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'NebulaFlow | Animated SaaS Landing Page',
    description:
      'A premium black-and-blue animated landing page built with Next.js, TailwindCSS, and Framer Motion.',
    images: ['/og-image.svg'],
  },
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
