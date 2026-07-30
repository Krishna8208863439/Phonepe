'use client';

import React, { useState } from 'react';
import { 
  User, 
  Building2, 
  ArrowRightLeft, 
  Search, 
  ArrowRight, 
  CheckCircle2, 
  ShieldCheck, 
  Sparkles 
} from 'lucide-react';
import MpinModal from '@/components/MpinModal';
import ScratchCardModal from '@/components/ScratchCardModal';

export default function SendMoneyPage() {
  const [activeTab, setActiveTab] = useState<'contact' | 'vpa' | 'bank' | 'self'>('contact');
  const [recipientName, setRecipientName] = useState('Ananya Verma');
  const [recipientUpi, setRecipientUpi] = useState('ananya@payflow');
  const [amount, setAmount] = useState<string>('500');
  const [note, setNote] = useState<string>('Lunch split');
  
  const [isMpinOpen, setIsMpinOpen] = useState(false);
  const [isScratchOpen, setIsScratchOpen] = useState(false);
  const [txSuccess, setTxSuccess] = useState<any>(null);

  const contacts = [
    { name: 'Ananya Verma', upi: 'ananya@payflow', phone: '+91 9812345678', avatar: 'AV' },
    { name: 'Rahul Sharma', upi: 'rahul@payflow', phone: '+91 9876500112', avatar: 'RS' },
    { name: 'Priya Nair', upi: 'priya@payflow', phone: '+91 9822334455', avatar: 'PN' },
    { name: 'Starbucks Coffee', upi: 'starbucks@merchant', phone: 'Merchant VPA', avatar: '☕' },
  ];

  const handleInitiatePayment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!amount || parseFloat(amount) <= 0) return;
    setIsMpinOpen(true);
  };

  const handleMpinSuccess = (mpin: string) => {
    setIsMpinOpen(false);
    const numAmt = parseFloat(amount);
    setTxSuccess({
      refNo: 'PAYFLOW' + Date.now(),
      amount: numAmt,
      recipientName,
      recipientUpi,
      date: new Date().toLocaleString()
    });

    if (numAmt >= 100) {
      setTimeout(() => setIsScratchOpen(true), 1200);
    }
  };

  return (
    <div className="space-y-6 max-w-2xl mx-auto">
      
      <div className="text-center space-y-1">
        <h1 className="text-2xl font-extrabold text-white">Send Money & Transfer</h1>
        <p className="text-xs text-slate-400">Instant NPCI 24x7 Direct Bank Transfer via PayFlow UPI</p>
      </div>

      {/* Tabs */}
      <div className="grid grid-cols-4 gap-1 p-1.5 rounded-2xl bg-slate-900 border border-slate-800 text-xs font-semibold">
        {[
          { id: 'contact', label: 'Contact', icon: User },
          { id: 'vpa', label: 'UPI ID', icon: Sparkles },
          { id: 'bank', label: 'Bank Account', icon: Building2 },
          { id: 'self', label: 'Self Transfer', icon: ArrowRightLeft },
        ].map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex flex-col sm:flex-row items-center justify-center gap-1.5 py-2.5 rounded-xl transition-all ${
                isActive ? 'bg-payflow-600 text-white font-bold shadow-lg shadow-payflow-600/30' : 'text-slate-400 hover:text-white'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {!txSuccess ? (
        <form onSubmit={handleInitiatePayment} className="glass-panel rounded-2xl p-6 border border-white/10 space-y-5">
          
          {/* Recipient Selection */}
          {activeTab === 'contact' && (
            <div className="space-y-3">
              <label className="text-xs font-bold text-slate-300">Select Recipient Contact</label>
              <div className="space-y-2">
                {contacts.map((c) => (
                  <div 
                    key={c.upi}
                    onClick={() => {
                      setRecipientName(c.name);
                      setRecipientUpi(c.upi);
                    }}
                    className={`flex items-center justify-between p-3 rounded-xl border cursor-pointer transition-all ${
                      recipientUpi === c.upi 
                        ? 'border-payflow-500 bg-payflow-500/10' 
                        : 'border-slate-800 bg-slate-900/60 hover:bg-slate-800/80'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-indigo-600 text-white flex items-center justify-center text-xs font-bold">
                        {c.avatar}
                      </div>
                      <div>
                        <h4 className="text-xs font-bold text-white">{c.name}</h4>
                        <p className="text-[10px] text-slate-400">{c.upi}</p>
                      </div>
                    </div>
                    {recipientUpi === c.upi && <CheckCircle2 className="w-5 h-5 text-payflow-400" />}
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'vpa' && (
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-300">Enter Recipient Virtual Payment Address (VPA)</label>
              <input 
                type="text"
                value={recipientUpi}
                onChange={(e) => {
                  setRecipientUpi(e.target.value);
                  setRecipientName(e.target.value.split('@')[0] || 'UPI Recipient');
                }}
                placeholder="e.g. rahul@payflow"
                className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-3 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-payflow-500"
              />
            </div>
          )}

          {/* Amount Input */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-300">Enter Amount (INR)</label>
            <div className="relative">
              <span className="absolute left-4 top-3 text-xl font-bold text-slate-400">₹</span>
              <input 
                type="number"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="0.00"
                className="w-full bg-slate-900 border border-slate-700 rounded-xl pl-10 pr-4 py-3 text-xl font-extrabold text-white placeholder-slate-600 focus:outline-none focus:border-payflow-500"
              />
            </div>
          </div>

          {/* Note Input */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-300">Add Payment Note / Message</label>
            <input 
              type="text"
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="What is this payment for?"
              className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-payflow-500"
            />
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="w-full py-3.5 rounded-xl bg-payflow-600 hover:bg-payflow-500 text-white font-bold text-sm transition-all flex items-center justify-center gap-2 shadow-xl shadow-payflow-600/30 hover:scale-[1.01]"
          >
            <span>Proceed to Pay ₹{amount || 0}</span>
            <ArrowRight className="w-4 h-4" />
          </button>

        </form>
      ) : (
        /* Success Screen */
        <div className="glass-panel rounded-2xl p-6 border border-emerald-500/30 bg-emerald-950/20 text-center space-y-4">
          <div className="w-16 h-16 rounded-full bg-emerald-500 text-slate-950 flex items-center justify-center mx-auto shadow-lg shadow-emerald-500/40">
            <CheckCircle2 className="w-10 h-10" />
          </div>

          <div className="space-y-1">
            <span className="text-[10px] font-bold uppercase tracking-widest text-emerald-400">Payment Successful</span>
            <h2 className="text-3xl font-black text-white">₹{txSuccess.amount.toFixed(2)}</h2>
            <p className="text-xs text-slate-300">Paid to <strong>{txSuccess.recipientName}</strong> ({txSuccess.recipientUpi})</p>
          </div>

          <div className="bg-slate-900/80 p-3 rounded-xl text-xs font-mono text-slate-400 text-left space-y-1">
            <div className="flex justify-between"><span>Ref ID:</span><span className="text-indigo-300 font-bold">{txSuccess.refNo}</span></div>
            <div className="flex justify-between"><span>Timestamp:</span><span>{txSuccess.date}</span></div>
          </div>

          <button
            onClick={() => setTxSuccess(null)}
            className="w-full py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs transition-all"
          >
            Make Another Payment
          </button>
        </div>
      )}

      <MpinModal 
        isOpen={isMpinOpen}
        onClose={() => setIsMpinOpen(false)}
        onSuccess={handleMpinSuccess}
        amount={parseFloat(amount)}
        recipientName={recipientName}
      />

      <ScratchCardModal 
        isOpen={isScratchOpen}
        onClose={() => setIsScratchOpen(false)}
        cashAmount={75}
        coinsAmount={50}
      />

    </div>
  );
}
