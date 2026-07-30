'use client';

import React from 'react';
import BalanceCard from '@/components/BalanceCard';
import QuickActionsGrid from '@/components/QuickActionsGrid';
import TransactionList from '@/components/TransactionList';
import { 
  Sparkles, 
  ShieldCheck, 
  TrendingUp, 
  Gift, 
  ArrowRight, 
  Zap, 
  AlertTriangle,
  Award
} from 'lucide-react';
import Link from 'next/link';

export default function HomePage() {
  return (
    <div className="space-y-6">
      
      {/* Greeting Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white flex items-center gap-2">
            <span>Good Evening, Krish Sharma</span>
            <span className="text-xl">👋</span>
          </h1>
          <p className="text-xs text-slate-400 mt-1 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
            <span>PayFlow NPCI Server Operational</span>
            <span className="text-slate-600">•</span>
            <span className="text-indigo-400 font-medium">Primary: krish@payflow</span>
          </p>
        </div>

        {/* AI Fraud Sentinel Badge */}
        <div className="flex items-center gap-2.5 px-3.5 py-2 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs font-semibold">
          <ShieldCheck className="w-4 h-4 text-emerald-400" />
          <span>AI Fraud Sentinel: Active (0 Risk)</span>
        </div>
      </div>

      {/* Balance Card */}
      <BalanceCard />

      {/* Quick Actions Grid */}
      <QuickActionsGrid />

      {/* AI Financial Insights & Offers Widget */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Spending Insights */}
        <div className="lg:col-span-2 glass-panel rounded-2xl p-5 border border-indigo-500/20 bg-indigo-950/20 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-indigo-400" />
              <span>PayFlow AI Spending Analytics</span>
            </h3>
            <span className="text-xs font-bold text-emerald-400">Monthly Budget: 81.2% Used</span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800">
              <span className="text-[10px] text-slate-400 block">Shopping & Dining</span>
              <span className="text-sm font-bold text-indigo-400">₹9,800.00</span>
            </div>
            <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800">
              <span className="text-[10px] text-slate-400 block">Bills & Utilities</span>
              <span className="text-sm font-bold text-emerald-400">₹8,450.00</span>
            </div>
            <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800">
              <span className="text-[10px] text-slate-400 block">Friends Transfers</span>
              <span className="text-sm font-bold text-amber-400">₹6,200.00</span>
            </div>
            <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800">
              <span className="text-[10px] text-slate-400 block">Investments & SIP</span>
              <span className="text-sm font-bold text-pink-400">₹3,980.00</span>
            </div>
          </div>

          <div className="p-3 rounded-xl bg-slate-900/60 border border-slate-800 text-xs text-slate-300 flex items-center gap-2">
            <Zap className="w-4 h-4 text-amber-400 shrink-0" />
            <span>AI Tip: You saved ₹1,200 on electricity bill auto-pay this month! Keep it up.</span>
          </div>
        </div>

        {/* Cashback Scratch Cards Banner */}
        <div className="glass-panel rounded-2xl p-5 border border-amber-500/30 bg-gradient-to-br from-amber-950/30 to-slate-900 flex flex-col justify-between space-y-4">
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-[10px] uppercase font-bold tracking-widest text-amber-400">Rewards Unlocked</span>
              <Award className="w-5 h-5 text-amber-400" />
            </div>
            <h4 className="text-base font-extrabold text-white">2 Unscratched Reward Cards Available!</h4>
            <p className="text-xs text-slate-400">Win up to ₹1,000 instant cashback credited straight to your bank account.</p>
          </div>

          <Link 
            href="/rewards"
            className="w-full py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs transition-all text-center flex items-center justify-center gap-2 shadow-lg shadow-amber-500/20"
          >
            <span>Scratch Cards Now</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

      </div>

      {/* Transaction List */}
      <TransactionList />

    </div>
  );
}
