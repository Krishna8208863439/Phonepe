'use client';

import React, { useState } from 'react';
import { Gift, Award, Sparkles, Share2, Copy, CheckCircle2 } from 'lucide-react';
import ScratchCardModal from '@/components/ScratchCardModal';

export default function RewardsPage() {
  const [selectedCard, setSelectedCard] = useState<any>(null);
  const [copied, setCopied] = useState(false);

  const scratchCards = [
    { id: 'sc_01', title: 'UPI Payment Cashback Bonus', cash: 75, coins: 50, bg: 'from-amber-500 to-orange-600' },
    { id: 'sc_02', title: 'Electricity Bill Milestone', cash: 120, coins: 100, bg: 'from-purple-600 to-indigo-600' },
    { id: 'sc_03', title: 'Referral Streak Unlock', cash: 200, coins: 250, bg: 'from-emerald-500 to-teal-600' },
  ];

  const handleCopyReferral = () => {
    navigator.clipboard.writeText('https://payflow.ai/invite/krish998');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      
      <div className="text-center space-y-1">
        <h1 className="text-2xl font-extrabold text-white">Rewards, Cashback & Coins Hub</h1>
        <p className="text-xs text-slate-400">Earn guaranteed cash rewards on every UPI transaction</p>
      </div>

      {/* Hero Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
        <div className="glass-panel rounded-2xl p-4 border border-amber-500/20 text-center space-y-1">
          <span className="text-[10px] text-slate-400 uppercase font-bold">Total Cashback Won</span>
          <h3 className="text-2xl font-black text-amber-400">₹1,485.00</h3>
        </div>
        <div className="glass-panel rounded-2xl p-4 border border-indigo-500/20 text-center space-y-1">
          <span className="text-[10px] text-slate-400 uppercase font-bold">PayFlow Coins</span>
          <h3 className="text-2xl font-black text-indigo-400">480 Coins</h3>
        </div>
        <div className="col-span-2 sm:col-span-1 glass-panel rounded-2xl p-4 border border-emerald-500/20 text-center space-y-1">
          <span className="text-[10px] text-slate-400 uppercase font-bold">Friends Referred</span>
          <h3 className="text-2xl font-black text-emerald-400">12 Users</h3>
        </div>
      </div>

      {/* Unscratched Cards Grid */}
      <div className="space-y-3">
        <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">Available Scratch Cards</h3>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {scratchCards.map((card) => (
            <div 
              key={card.id}
              onClick={() => setSelectedCard(card)}
              className={`p-6 rounded-2xl bg-gradient-to-tr ${card.bg} text-slate-950 font-black cursor-pointer hover:scale-105 transition-all shadow-xl space-y-2 flex flex-col justify-between`}
            >
              <div className="flex items-center justify-between">
                <Gift className="w-8 h-8" />
                <span className="text-[10px] bg-slate-950/20 px-2 py-0.5 rounded-full font-bold">NPCI Guaranteed</span>
              </div>
              <h4 className="text-sm font-extrabold leading-tight">{card.title}</h4>
              <p className="text-xs font-bold">Tap to Scratch & Win</p>
            </div>
          ))}
        </div>
      </div>

      {/* Refer & Earn Banner */}
      <div className="glass-panel rounded-2xl p-6 border border-white/10 space-y-4">
        <div className="flex items-center gap-3">
          <div className="p-3 rounded-2xl bg-emerald-500/20 text-emerald-400">
            <Share2 className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-base font-bold text-white">Refer & Earn ₹200 Cash per Friend</h3>
            <p className="text-xs text-slate-400">Your friend gets ₹100 on their first UPI payment</p>
          </div>
        </div>

        <div className="flex items-center gap-3 bg-slate-900 p-3 rounded-xl border border-slate-800">
          <span className="text-xs font-mono text-indigo-300 flex-1 truncate">
            https://payflow.ai/invite/krish998
          </span>
          <button 
            onClick={handleCopyReferral}
            className="flex items-center gap-1.5 px-4 py-2 rounded-lg bg-payflow-600 hover:bg-payflow-500 text-white font-bold text-xs transition-all"
          >
            {copied ? <CheckCircle2 className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
            <span>{copied ? 'Copied!' : 'Copy Link'}</span>
          </button>
        </div>
      </div>

      {selectedCard && (
        <ScratchCardModal 
          isOpen={true}
          onClose={() => setSelectedCard(null)}
          title={selectedCard.title}
          cashAmount={selectedCard.cash}
          coinsAmount={selectedCard.coins}
        />
      )}

    </div>
  );
}
