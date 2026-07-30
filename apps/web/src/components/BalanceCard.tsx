'use client';

import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { RootState, toggleShowBalance } from '@/store';
import { Eye, EyeOff, Plus, ArrowUpRight, Zap, Award, ShieldCheck } from 'lucide-react';
import Link from 'next/link';

export default function BalanceCard() {
  const dispatch = useDispatch();
  const { balance, rewardCoins, showBalance } = useSelector((state: RootState) => state.wallet);
  const { user } = useSelector((state: RootState) => state.auth);

  return (
    <div className="relative w-full rounded-2xl glass-panel p-6 border border-indigo-500/20 bg-gradient-to-br from-slate-900/90 via-indigo-950/40 to-slate-900/90 overflow-hidden shadow-2xl">
      {/* Background Decorative Glow */}
      <div className="absolute -top-24 -right-24 w-64 h-64 bg-payflow-500/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
        
        {/* Balance Information */}
        <div className="space-y-3">
          <div className="flex items-center gap-3">
            <span className="text-xs font-semibold tracking-wider text-slate-400 uppercase">
              Total Payable Balance
            </span>
            <button 
              onClick={() => dispatch(toggleShowBalance())}
              className="text-slate-400 hover:text-white transition-colors"
            >
              {showBalance ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
            <span className="inline-flex items-center gap-1 text-[11px] font-medium text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full border border-emerald-500/20">
              <ShieldCheck className="w-3 h-3" /> KYC Verified
            </span>
          </div>

          <div className="flex items-baseline gap-2">
            <span className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
              {showBalance ? `₹${balance.toLocaleString('en-IN', { minimumFractionDigits: 2 })}` : '••••••••'}
            </span>
            <span className="text-xs text-slate-400">INR</span>
          </div>

          {/* VPA & Rewards */}
          <div className="flex flex-wrap items-center gap-3 pt-1 text-xs">
            <div className="flex items-center gap-1.5 text-indigo-300 bg-indigo-500/10 px-3 py-1 rounded-lg border border-indigo-500/20">
              <span className="font-semibold text-slate-400">UPI ID:</span>
              <span className="font-bold text-white">{user?.primaryUpi || 'krish@payflow'}</span>
            </div>

            <div className="flex items-center gap-1.5 text-amber-300 bg-amber-500/10 px-3 py-1 rounded-lg border border-amber-500/20">
              <Zap className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
              <span>UPI Lite: <strong className="text-white">₹1,200.00</strong></span>
            </div>

            <Link href="/rewards" className="flex items-center gap-1.5 text-emerald-300 bg-emerald-500/10 px-3 py-1 rounded-lg border border-emerald-500/20 hover:bg-emerald-500/20 transition-all">
              <Award className="w-3.5 h-3.5 text-emerald-400" />
              <span>Coins: <strong className="text-white">{rewardCoins}</strong></span>
            </Link>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-3">
          <Link 
            href="/wallet"
            className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-payflow-600 hover:bg-payflow-500 text-white font-semibold text-sm transition-all shadow-lg shadow-payflow-600/30 hover:scale-[1.02]"
          >
            <Plus className="w-4 h-4" />
            <span>Add Money</span>
          </Link>

          <Link 
            href="/send-money"
            className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-slate-800/80 hover:bg-slate-700 text-slate-200 border border-slate-700 text-sm font-semibold transition-all hover:scale-[1.02]"
          >
            <ArrowUpRight className="w-4 h-4 text-emerald-400" />
            <span>Transfer</span>
          </Link>
        </div>

      </div>
    </div>
  );
}
