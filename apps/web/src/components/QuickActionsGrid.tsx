'use client';

import React from 'react';
import Link from 'next/link';
import { 
  User, 
  Building2, 
  ArrowRightLeft, 
  QrCode, 
  Smartphone, 
  Tv, 
  Zap, 
  Droplets, 
  Flame, 
  CreditCard, 
  Home, 
  TrendingUp, 
  Coins, 
  ShieldCheck, 
  Sparkles,
  Car
} from 'lucide-react';

export default function QuickActionsGrid() {
  const upiActions = [
    { label: 'To Contact', href: '/send-money?tab=contact', icon: User, color: 'from-blue-600 to-indigo-600' },
    { label: 'To Bank / IFSC', href: '/send-money?tab=bank', icon: Building2, color: 'from-emerald-600 to-teal-600' },
    { label: 'Self Transfer', href: '/send-money?tab=self', icon: ArrowRightLeft, color: 'from-purple-600 to-indigo-600' },
    { label: 'Scan & Pay', href: '/qr-scanner', icon: QrCode, color: 'from-amber-500 to-orange-600' },
  ];

  const billsActions = [
    { label: 'Mobile', href: '/recharge-bills?cat=mobile', icon: Smartphone, color: 'bg-indigo-500/20 text-indigo-400' },
    { label: 'DTH Cable', href: '/recharge-bills?cat=dth', icon: Tv, color: 'bg-sky-500/20 text-sky-400' },
    { label: 'FASTag', href: '/recharge-bills?cat=fastag', icon: Car, color: 'bg-amber-500/20 text-amber-400' },
    { label: 'Electricity', href: '/recharge-bills?cat=electricity', icon: Zap, color: 'bg-emerald-500/20 text-emerald-400' },
    { label: 'Water Bill', href: '/recharge-bills?cat=water', icon: Droplets, color: 'bg-cyan-500/20 text-cyan-400' },
    { label: 'Piped Gas', href: '/recharge-bills?cat=gas', icon: Flame, color: 'bg-orange-500/20 text-orange-400' },
    { label: 'Credit Card', href: '/recharge-bills?cat=creditcard', icon: CreditCard, color: 'bg-purple-500/20 text-purple-400' },
    { label: 'Rent Payment', href: '/recharge-bills?cat=rent', icon: Home, color: 'bg-rose-500/20 text-rose-400' },
  ];

  const wealthActions = [
    { label: '24K Digital Gold', href: '/investments?type=gold', icon: Coins, tag: '+20.7% Returns', color: 'border-amber-500/30 bg-amber-500/10 text-amber-300' },
    { label: 'Mutual Funds SIP', href: '/investments?type=sip', icon: TrendingUp, tag: 'Zero Commission', color: 'border-indigo-500/30 bg-indigo-500/10 text-indigo-300' },
    { label: 'Fixed Deposits', href: '/investments?type=fd', icon: ShieldCheck, tag: '7.8% p.a.', color: 'border-emerald-500/30 bg-emerald-500/10 text-emerald-300' },
  ];

  return (
    <div className="space-y-6">
      
      {/* Category 1: Transfer Money */}
      <div className="glass-panel rounded-2xl p-5 border border-white/10">
        <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-4 flex items-center gap-2">
          <span>Transfer Money & UPI Services</span>
          <span className="h-px flex-1 bg-slate-800" />
        </h3>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {upiActions.map((act) => {
            const Icon = act.icon;
            return (
              <Link 
                key={act.label} 
                href={act.href}
                className="group flex flex-col items-center justify-center p-4 rounded-xl bg-slate-900/60 border border-slate-800 hover:border-payflow-500/50 hover:bg-slate-800/80 transition-all text-center"
              >
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-tr ${act.color} flex items-center justify-center shadow-lg mb-2.5 group-hover:scale-110 transition-transform`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <span className="text-xs font-semibold text-slate-200 group-hover:text-white">{act.label}</span>
              </Link>
            );
          })}
        </div>
      </div>

      {/* Category 2: Recharge & Pay Bills */}
      <div className="glass-panel rounded-2xl p-5 border border-white/10">
        <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-4 flex items-center gap-2">
          <span>Recharge & Utility Bills</span>
          <span className="h-px flex-1 bg-slate-800" />
        </h3>

        <div className="grid grid-cols-4 sm:grid-cols-8 gap-2 sm:gap-3">
          {billsActions.map((act) => {
            const Icon = act.icon;
            return (
              <Link 
                key={act.label} 
                href={act.href}
                className="group flex flex-col items-center justify-center p-3 rounded-xl bg-slate-900/40 hover:bg-slate-800/80 border border-transparent hover:border-slate-700 transition-all text-center"
              >
                <div className={`w-10 h-10 rounded-xl ${act.color} flex items-center justify-center mb-1.5 group-hover:scale-105 transition-transform`}>
                  <Icon className="w-5 h-5" />
                </div>
                <span className="text-[11px] font-medium text-slate-300 group-hover:text-white leading-tight">{act.label}</span>
              </Link>
            );
          })}
        </div>
      </div>

      {/* Category 3: Wealth & Investments */}
      <div className="glass-panel rounded-2xl p-5 border border-white/10">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-amber-400" />
            <span>Wealth & Investment Hub</span>
          </h3>
          <Link href="/investments" className="text-xs font-semibold text-payflow-400 hover:underline">
            View Portfolio →
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {wealthActions.map((act) => {
            const Icon = act.icon;
            return (
              <Link 
                key={act.label} 
                href={act.href}
                className={`flex items-center justify-between p-4 rounded-xl border ${act.color} hover:scale-[1.02] transition-all`}
              >
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-lg bg-slate-900/60">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-white">{act.label}</h4>
                    <span className="text-[10px] text-slate-400">{act.tag}</span>
                  </div>
                </div>
                <span className="text-xs font-bold text-emerald-400">Invest →</span>
              </Link>
            );
          })}
        </div>
      </div>

    </div>
  );
}
