'use client';

import React, { useState } from 'react';
import { Wallet, Plus, ArrowUpRight, Award, ShieldCheck, CheckCircle2, History } from 'lucide-react';
import { useSelector, useDispatch } from 'react-redux';
import { RootState, updateBalance } from '@/store';

export default function WalletPage() {
  const dispatch = useDispatch();
  const { balance, rewardCoins } = useSelector((state: RootState) => state.wallet);
  
  const [topupAmount, setTopupAmount] = useState('1000');
  const [withdrawAmount, setWithdrawAmount] = useState('500');
  const [activeTab, setActiveTab] = useState<'add' | 'withdraw'>('add');
  const [successMsg, setSuccessMsg] = useState('');

  const handleAddMoney = (e: React.FormEvent) => {
    e.preventDefault();
    const num = parseFloat(topupAmount);
    if (!num || num <= 0) return;
    dispatch(updateBalance(balance + num));
    setSuccessMsg(`₹${num} added to PayFlow Wallet via Linked Bank Account!`);
  };

  const handleWithdraw = (e: React.FormEvent) => {
    e.preventDefault();
    const num = parseFloat(withdrawAmount);
    if (!num || num <= 0 || num > balance) return;
    dispatch(updateBalance(balance - num));
    setSuccessMsg(`₹${num} withdrawn to HDFC Primary Bank Account!`);
  };

  return (
    <div className="space-y-6 max-w-3xl mx-auto">
      
      {/* Wallet Balance Hero Card */}
      <div className="glass-panel rounded-3xl p-6 border border-payflow-500/30 bg-gradient-to-br from-indigo-950/80 via-slate-900 to-indigo-900/60 shadow-2xl relative overflow-hidden space-y-4">
        
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-indigo-300">
            <Wallet className="w-5 h-5 text-payflow-400" />
            <span>PayFlow Wallet Balance</span>
          </div>
          <span className="text-[11px] bg-emerald-500/20 text-emerald-400 font-bold px-3 py-1 rounded-full border border-emerald-500/30">
            100% Insured Wallet
          </span>
        </div>

        <div className="flex items-baseline gap-2">
          <span className="text-4xl sm:text-5xl font-black text-white">
            ₹{balance.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
          </span>
          <span className="text-sm text-slate-400">INR</span>
        </div>

        <div className="pt-2 flex items-center justify-between border-t border-slate-800 text-xs">
          <div className="flex items-center gap-2 text-amber-300">
            <Award className="w-4 h-4 text-amber-400" />
            <span>Reward Coins: <strong className="text-white">{rewardCoins} Coins</strong></span>
          </div>
          <span className="text-slate-400 font-mono">Limit: ₹1,00,000/month</span>
        </div>

      </div>

      {successMsg && (
        <div className="p-4 rounded-xl bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 text-xs font-semibold flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4" />
          <span>{successMsg}</span>
        </div>
      )}

      {/* Operations Form */}
      <div className="glass-panel rounded-2xl p-6 border border-white/10 space-y-5">
        
        <div className="grid grid-cols-2 gap-2 p-1 rounded-xl bg-slate-900 border border-slate-800 text-xs font-semibold">
          <button 
            onClick={() => setActiveTab('add')}
            className={`py-2.5 rounded-lg transition-all ${activeTab === 'add' ? 'bg-payflow-600 text-white font-bold' : 'text-slate-400'}`}
          >
            Add Money to Wallet
          </button>
          <button 
            onClick={() => setActiveTab('withdraw')}
            className={`py-2.5 rounded-lg transition-all ${activeTab === 'withdraw' ? 'bg-payflow-600 text-white font-bold' : 'text-slate-400'}`}
          >
            Withdraw to Bank
          </button>
        </div>

        {activeTab === 'add' ? (
          <form onSubmit={handleAddMoney} className="space-y-4">
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-300">Top-Up Amount (INR)</label>
              <div className="relative">
                <span className="absolute left-4 top-3 text-lg font-bold text-slate-400">₹</span>
                <input 
                  type="number"
                  value={topupAmount}
                  onChange={(e) => setTopupAmount(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-700 rounded-xl pl-10 pr-4 py-3 text-xl font-bold text-white focus:outline-none focus:border-payflow-500"
                />
              </div>
            </div>

            <div className="flex gap-2">
              {['500', '1000', '2000', '5000'].map((amt) => (
                <button
                  key={amt}
                  type="button"
                  onClick={() => setTopupAmount(amt)}
                  className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-slate-300 font-semibold"
                >
                  +₹{amt}
                </button>
              ))}
            </div>

            <button
              type="submit"
              className="w-full py-3.5 rounded-xl bg-payflow-600 hover:bg-payflow-500 text-white font-bold text-xs transition-all shadow-lg shadow-payflow-600/30"
            >
              Add ₹{topupAmount} via UPI
            </button>
          </form>
        ) : (
          <form onSubmit={handleWithdraw} className="space-y-4">
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-300">Withdraw Amount (INR)</label>
              <div className="relative">
                <span className="absolute left-4 top-3 text-lg font-bold text-slate-400">₹</span>
                <input 
                  type="number"
                  value={withdrawAmount}
                  onChange={(e) => setWithdrawAmount(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-700 rounded-xl pl-10 pr-4 py-3 text-xl font-bold text-white focus:outline-none focus:border-payflow-500"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-3.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs transition-all shadow-lg shadow-indigo-600/30"
            >
              Transfer ₹{withdrawAmount} to HDFC Bank Account
            </button>
          </form>
        )}

      </div>

    </div>
  );
}
