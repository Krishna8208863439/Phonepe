'use client';

import React, { useState } from 'react';
import { 
  Smartphone, 
  Zap, 
  Droplets, 
  Flame, 
  Car, 
  CreditCard, 
  Home, 
  CheckCircle2, 
  Sparkles,
  ArrowRight
} from 'lucide-react';
import MpinModal from '@/components/MpinModal';
import ScratchCardModal from '@/components/ScratchCardModal';

export default function RechargeBillsPage() {
  const [selectedCat, setSelectedCat] = useState<'mobile' | 'electricity' | 'gas' | 'water' | 'rent'>('mobile');
  const [consumerNo, setConsumerNo] = useState('99812044');
  const [selectedPlanPrice, setSelectedPlanPrice] = useState<number>(299);
  const [isMpinOpen, setIsMpinOpen] = useState(false);
  const [isScratchOpen, setIsScratchOpen] = useState(false);
  const [paymentDone, setPaymentDone] = useState(false);

  const rechargePlans = [
    { price: 299, validity: '28 Days', data: '2 GB/Day', desc: 'Unlimited Calls + 100 SMS/Day' },
    { price: 749, validity: '84 Days', data: '2 GB/Day', desc: 'Unlimited 5G Data + JioTV' },
    { price: 999, validity: '84 Days', data: '3 GB/Day', desc: 'Disney+ Hotstar Subscription Included' },
  ];

  const handlePay = (price: number) => {
    setSelectedPlanPrice(price);
    setIsMpinOpen(true);
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      
      <div className="text-center space-y-1">
        <h1 className="text-2xl font-extrabold text-white">Recharge & Utility Bill Payments</h1>
        <p className="text-xs text-slate-400">Zero Convenience Fee • Instant BBPS Settlement & Cashback</p>
      </div>

      {/* Category selector */}
      <div className="grid grid-cols-5 gap-2 p-1.5 rounded-2xl bg-slate-900 border border-slate-800 text-xs font-semibold">
        {[
          { id: 'mobile', label: 'Mobile', icon: Smartphone },
          { id: 'electricity', label: 'Electricity', icon: Zap },
          { id: 'gas', label: 'Piped Gas', icon: Flame },
          { id: 'water', label: 'Water', icon: Droplets },
          { id: 'rent', label: 'House Rent', icon: Home },
        ].map((c) => {
          const Icon = c.icon;
          const isActive = selectedCat === c.id;
          return (
            <button
              key={c.id}
              onClick={() => setSelectedCat(c.id as any)}
              className={`flex flex-col sm:flex-row items-center justify-center gap-1.5 py-2.5 rounded-xl transition-all ${
                isActive ? 'bg-payflow-600 text-white font-bold shadow-lg shadow-payflow-600/30' : 'text-slate-400 hover:text-white'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{c.label}</span>
            </button>
          );
        })}
      </div>

      {/* Mobile Recharge Section */}
      {selectedCat === 'mobile' && (
        <div className="glass-panel rounded-2xl p-6 border border-white/10 space-y-5">
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-300">Enter Mobile Number</label>
            <input 
              type="text"
              value={consumerNo}
              onChange={(e) => setConsumerNo(e.target.value)}
              placeholder="10-Digit Mobile Number"
              className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-payflow-500"
            />
          </div>

          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">Popular Prepaid Plans</h3>

          <div className="space-y-3">
            {rechargePlans.map((plan) => (
              <div 
                key={plan.price}
                className="flex items-center justify-between p-4 rounded-xl bg-slate-900 border border-slate-800 hover:border-payflow-500/50 transition-all"
              >
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-lg font-black text-white">₹{plan.price}</span>
                    <span className="text-[10px] bg-indigo-500/20 text-indigo-300 font-bold px-2 py-0.5 rounded-md">
                      {plan.validity}
                    </span>
                    <span className="text-[10px] bg-emerald-500/20 text-emerald-300 font-bold px-2 py-0.5 rounded-md">
                      {plan.data}
                    </span>
                  </div>
                  <p className="text-xs text-slate-400 mt-1">{plan.desc}</p>
                </div>

                <button 
                  onClick={() => handlePay(plan.price)}
                  className="px-4 py-2 rounded-xl bg-payflow-600 hover:bg-payflow-500 text-white font-bold text-xs shadow-md shadow-payflow-600/30"
                >
                  Recharge
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Electricity Bill Section */}
      {selectedCat === 'electricity' && (
        <div className="glass-panel rounded-2xl p-6 border border-white/10 space-y-5">
          <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-2">
            <span className="text-[10px] font-bold text-emerald-400 uppercase tracking-widest">Bill Fetched via BBPS</span>
            <div className="flex items-center justify-between">
              <div>
                <h4 className="text-sm font-bold text-white">Tata Power Delhi Electricity</h4>
                <p className="text-xs text-slate-400 font-mono">Consumer ID: 99812044</p>
              </div>
              <span className="text-xl font-black text-white">₹2,450.00</span>
            </div>
            <p className="text-[11px] text-amber-400 font-semibold">Due Date: 05 August 2026</p>
          </div>

          <button 
            onClick={() => handlePay(2450)}
            className="w-full py-3.5 rounded-xl bg-payflow-600 hover:bg-payflow-500 text-white font-bold text-xs transition-all shadow-xl shadow-payflow-600/30"
          >
            Pay Electricity Bill of ₹2,450
          </button>
        </div>
      )}

      {paymentDone && (
        <div className="p-4 rounded-xl bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 text-xs font-semibold text-center">
          🎉 Payment of ₹{selectedPlanPrice} successful! Cashback scratch card generated.
        </div>
      )}

      <MpinModal 
        isOpen={isMpinOpen}
        onClose={() => setIsMpinOpen(false)}
        onSuccess={() => {
          setIsMpinOpen(false);
          setPaymentDone(true);
          setTimeout(() => setIsScratchOpen(true), 1000);
        }}
        amount={selectedPlanPrice}
        recipientName="Utility Provider"
      />

      <ScratchCardModal 
        isOpen={isScratchOpen}
        onClose={() => setIsScratchOpen(false)}
        cashAmount={120}
        coinsAmount={100}
      />

    </div>
  );
}
