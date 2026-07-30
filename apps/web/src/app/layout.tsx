import type { Metadata } from 'next';
import './globals.css';
import Providers from '@/components/Providers';
import Navbar from '@/components/Navbar';
import MobileBottomNav from '@/components/MobileBottomNav';

export const metadata: Metadata = {
  title: 'PayFlow AI - Enterprise UPI & Digital Wealth Platform',
  description: 'Original Next-Gen UPI payment app with AI Fraud Sentinel, 24K Digital Gold, Smart Bills & Instant Wallet.',
  keywords: ['UPI', 'PayFlow AI', 'Digital Payments', 'Fintech', 'Wallet', 'Digital Gold', 'Recharges'],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className="bg-slate-950 text-slate-100 antialiased min-h-screen pb-20 md:pb-8 selection:bg-payflow-500 selection:text-white">
        <Providers>
          <Navbar />
          <main className="max-w-7xl mx-auto px-4 lg:px-8 py-6">
            {children}
          </main>
          <MobileBottomNav />
        </Providers>
      </body>
    </html>
  );
}
