import type { Metadata } from 'next';
import { Analytics } from '@vercel/analytics/next';
import './globals.css';

export const metadata: Metadata = {
  title: 'DeliveryPulse — DGRF Diagnostic Cockpit & Tri-Agent Risk Advisory',
  description:
    'Decoupled Structural Governance from Operational Delivery in Enterprise IT Initiatives. Based on the peer-reviewed DGRF Framework by Ali Maleki.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Vazirmatn:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen bg-[#080C14] text-slate-100 antialiased selection:bg-indigo-500 selection:text-white font-sans">
        {children}
        <Analytics />
      </body>
    </html>
  );
}
