import type { Metadata } from 'next';
import { Analytics } from '@vercel/analytics/next';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL('https://pulse.alimaleki.cz'),
  title: 'DeliveryPulse — Free Project Health Check by Ali Maleki',
  description:
    'Answer 10 plain questions about how your project is governed and delivered. Get a risk map, your three biggest exposure points, and the first moves to make this week. Based on the DGRF framework by Ali Maleki, published in PM World Journal.',
  alternates: { canonical: 'https://pulse.alimaleki.cz' },
  openGraph: {
    title: 'DeliveryPulse — Where is your project really stuck?',
    description:
      'Free 4-minute project health check: 10 questions, instant risk map, no sign-up. By Ali Maleki.',
    url: 'https://pulse.alimaleki.cz',
    siteName: 'DeliveryPulse',
    type: 'website',
  },
  twitter: {
    card: 'summary',
    title: 'DeliveryPulse — Where is your project really stuck?',
    description: 'Free 4-minute project health check by Ali Maleki. 10 questions, instant result.',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Vazirmatn:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen bg-[#f7f5f0] font-sans text-[#141414] antialiased">
        {children}
        <Analytics />
      </body>
    </html>
  );
}
