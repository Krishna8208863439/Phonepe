'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, QrCode, Send, Wallet, Gift, Shield } from 'lucide-react';

export default function MobileBottomNav() {
  const pathname = usePathname();

  const navItems = [
    { label: 'Home', href: '/', icon: Home },
    { label: 'UPI Hub', href: '/upi', icon: Send },
    { label: 'Scan QR', href: '/qr-scanner', icon: QrCode, isCenter: true },
    { label: 'Wallet', href: '/wallet', icon: Wallet },
    { label: 'Rewards', href: '/rewards', icon: Gift },
  ];

  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 glass-panel border-t border-white/10 px-3 py-2">
      <div className="flex items-center justify-around">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.href;

          if (item.isCenter) {
            return (
              <Link key={item.href} href={item.href} className="-mt-7">
                <div className="w-14 h-14 rounded-full bg-gradient-to-tr from-payflow-600 to-indigo-400 flex items-center justify-center shadow-lg shadow-payflow-500/50 border-4 border-slate-950 hover:scale-105 transition-transform">
                  <Icon className="w-7 h-7 text-white" />
                </div>
              </Link>
            );
          }

          return (
            <Link 
              key={item.href} 
              href={item.href}
              className={`flex flex-col items-center gap-1 text-[11px] font-medium transition-colors ${
                isActive ? 'text-payflow-400 font-bold' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Icon className={`w-5 h-5 ${isActive ? 'text-payflow-400 scale-110' : ''}`} />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
