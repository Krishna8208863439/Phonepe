'use client';

import React, { useState } from 'react';
import { 
  Coins, 
  TrendingUp, 
  ShieldCheck, 
  Sparkles, 
  ArrowUpRight, 
  Plus, 
  CheckCircle2 
} from 'lucide-react';
import MpinModal from '@/components/MpinModal';

export default function InvestmentsPage() {
  const [goldAmount, setGoldAmount] = useState('1000');
  const [isMpinOpen, setIsMpinOpen] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');

  const liveGoldPrice = 7050; // INR per gram
  const gramsPurchased = Math.round((parseFloat(goldAmount || '0') / liveGoldPrice) * 1000) / 1000;

  const handleBuyGold = (e: React.FormEvent) => {
    e.preventDefault();
    if (!goldAmount || parseFloat(goldAmount) <= 0) return;
    setIsMpinOpen(true);
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      
      {/* Portfolio Overview */}
      <div className="glass-panel rounded-3xl p-6 border border-amber-500/30 bg-gradient-to-br from-amber-950/40 via-slate-900 to-indigo-950/40 shadow-2xl space-y-4">
        
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold uppercase tracking-wider text-amber-400 flex items-center gap-2">
            <Sparkles className="w-4 h-4" /> Total Wealth & Investment Portfolio
          </span>
          <span className="text-[11px] bg-emerald-500/20 text-emerald-400 font-bold px-3 py-1 rounded-full border border-emerald-500/30">
            +17.94% Overall Returns
          </span>
        </div>

        <div className="flex items-baseline gap-3">
          <span className="text-4xl sm:text-5xl font-black text-white">₹84,920.00</span>
          <span className="text-xs font-bold text-emerald-400 flex items-center">
            <ArrowUpRight className="w-4 h-4" /> +₹12,920.00 Profit
          </span>
        </div>

        <div className="grid grid-cols-3 gap-3 pt-3 border-t border-slate-800 text-xs">
          <div>
            <span className="text-slate-400 block">Digital Gold</span>
            <strong className="text-white">₹24,150.00</strong>
          </div>
          <div>
            <span className="text-slate-400 block">Mutual Funds SIP</span>
            <strong className="text-white">₹42,100.00</strong>
          </div>
          <div>
            <span className="text-slate-400 block">Fixed Deposits</span>
            <strong className="text-white">₹18,670.00</strong>
          </div>
        </div>

      </div>

      {successMsg && (
        <div className="p-4 rounded-xl bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 text-xs font-semibold flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4" />
          <span>{successMsg}</span>
        </div>
      )}

      {/* 24K Digital Gold Buy Widget */}
      <div className="glass-panel rounded-2xl p-6 border border-white/10 space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center border border-amber-500/30">
              <Coins className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white">Buy 24K 99.9% Pure Digital Gold</h3>
              <p className="text-xs text-slate-400">Insured Vault Storage by SafeGold & Augmont</p>
            </div>
          </div>

          <div className="text-right">
            <span className="text-[10px] text-slate-400 block">Live Price / Gram</span>
            <span className="text-sm font-extrabold text-amber-400">₹{liveGoldPrice}</span>
          </div>
        </div>

        <form onSubmit={handleBuyGold} className="space-y-4">
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-300">Investment Amount (INR)</label>
            <div className="relative">
              <span className="absolute left-4 top-3 text-lg font-bold text-slate-400">₹</span>
              <input 
                type="number"
                value={goldAmount}
                onChange={(e) => setGoldAmount(e.target.value)}
                className="w-full bg-slate-900 border border-slate-700 rounded-xl pl-10 pr-4 py-3 text-xl font-bold text-white focus:outline-none focus:border-payflow-500"
              />
            </div>
            <p className="text-xs text-slate-400">You will receive approximately <strong className="text-amber-400">{gramsPurchased}g</strong> of gold.</p>
          </div>

          <button
            type="submit"
            className="w-full py-3.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs transition-all shadow-lg shadow-amber-500/20"
          >
            Buy Gold Now for ₹{goldAmount}
          </button>
        </form>
      </div>

      <MpinModal 
        isOpen={isMpinOpen}
        onClose={() => setIsMpinOpen(false)}
        onSuccess={() => {
          setIsMpinOpen(false);
          setSuccessMsg(`Successfully bought ${gramsPurchased}g 24K Gold for ₹${goldAmount}!`);
        }}
        amount={parseFloat(goldAmount)}
        recipientName="SafeGold 24K Vault"
      />

    </div>
  );
}
