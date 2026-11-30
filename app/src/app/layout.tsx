import type { Metadata } from 'next';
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
      <body className="min-h-screen bg-[#080C14] text-slate-100 antialiased selection:bg-indigo-500 selection:text-white font-sans">
        {children}
      </body>
    </html>
  );
}
