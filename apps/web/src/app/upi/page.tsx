'use client';

import React, { useState } from 'react';
import { 
  Building2, 
  ShieldCheck, 
  Plus, 
  CheckCircle2, 
  Zap, 
  KeyRound, 
  ArrowRight, 
  X,
  CreditCard
} from 'lucide-react';
import MpinModal from '@/components/MpinModal';

export default function UpiPage() {
  const [isMpinOpen, setIsMpinOpen] = useState(false);
  const [vpaInput, setVpaInput] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  const accounts = [
    {
      id: 'acc_hdfc_9981',
      bankName: 'HDFC Bank',
      accountNumber: '•••• •••• 4892',
      ifscCode: 'HDFC0001024',
      accountType: 'SAVINGS',
      isPrimary: true,
      upiIds: ['krish@payflow', '9876543210@payflow'],
      upiPinSet: true,
      liteEnabled: true,
      liteBalance: 1200.00
    },
    {
      id: 'acc_icici_1120',
      bankName: 'ICICI Bank',
      accountNumber: '•••• •••• 7712',
      ifscCode: 'ICIC0000889',
      accountType: 'CURRENT',
      isPrimary: false,
      upiIds: ['krish.biz@payflow'],
      upiPinSet: true,
      liteEnabled: false,
      liteBalance: 0.00
    }
  ];

  const handleCreateVpa = (e: React.FormEvent) => {
    e.preventDefault();
    if (!vpaInput) return;
    const handle = vpaInput.includes('@') ? vpaInput : `${vpaInput}@payflow`;
    setSuccessMsg(`Virtual Payment Handle ${handle} successfully created & linked!`);
    setVpaInput('');
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-white flex items-center gap-2">
            <Building2 className="w-6 h-6 text-payflow-400" />
            <span>UPI & Bank Account Manager</span>
          </h1>
          <p className="text-xs text-slate-400 mt-1">Manage linked bank accounts, VPA handles, MPIN security & UPI Lite</p>
        </div>

        <button className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-payflow-600 hover:bg-payflow-500 text-white text-xs font-bold transition-all shadow-lg shadow-payflow-600/30">
          <Plus className="w-4 h-4" /> Link New Bank Account
        </button>
      </div>

      {successMsg && (
        <div className="p-4 rounded-xl bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 text-xs font-semibold flex items-center justify-between">
          <span>{successMsg}</span>
          <button onClick={() => setSuccessMsg('')}><X className="w-4 h-4" /></button>
        </div>
      )}

      {/* Accounts List */}
      <div className="space-y-4">
        <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">Linked Bank Accounts</h3>

        {accounts.map((acc) => (
          <div key={acc.id} className="glass-panel rounded-2xl p-5 border border-white/10 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-indigo-500/20 text-indigo-400 flex items-center justify-center border border-indigo-500/30">
                  <Building2 className="w-6 h-6" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h4 className="text-sm font-bold text-white">{acc.bankName}</h4>
                    {acc.isPrimary && (
                      <span className="text-[10px] bg-emerald-500/20 text-emerald-400 font-bold px-2 py-0.5 rounded-full border border-emerald-500/30">
                        Primary Account
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-slate-400 font-mono">{acc.accountNumber} • IFSC: {acc.ifscCode}</p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button 
                  onClick={() => setIsMpinOpen(true)}
                  className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-medium transition-all"
                >
                  <KeyRound className="w-3.5 h-3.5 text-amber-400" />
                  <span>Reset MPIN</span>
                </button>
              </div>

            </div>

            {/* VPA Handles */}
            <div className="pt-3 border-t border-slate-800/80 flex flex-wrap items-center justify-between gap-3 text-xs">
              <div className="flex items-center gap-2">
                <span className="text-slate-400">VPA Handles:</span>
                {acc.upiIds.map((id) => (
                  <span key={id} className="px-2.5 py-1 rounded-lg bg-slate-900 text-indigo-300 font-bold border border-slate-800">
                    {id}
                  </span>
                ))}
              </div>

              <div className="flex items-center gap-3">
                {acc.liteEnabled ? (
                  <span className="text-amber-400 font-bold flex items-center gap-1">
                    <Zap className="w-3.5 h-3.5 fill-amber-400" /> Lite Active (₹{acc.liteBalance})
                  </span>
                ) : (
                  <button className="text-indigo-400 hover:underline font-semibold">Enable UPI Lite</button>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Create Custom VPA Form */}
      <div className="glass-panel rounded-2xl p-5 border border-white/10 space-y-3">
        <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">Create Custom VPA Handle</h3>
        
        <form onSubmit={handleCreateVpa} className="flex flex-col sm:flex-row items-center gap-3">
          <div className="relative flex-1 w-full">
            <input 
              type="text"
              value={vpaInput}
              onChange={(e) => setVpaInput(e.target.value)}
              placeholder="Enter preferred handle (e.g., john.payflow)"
              className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-payflow-500"
            />
            <span className="absolute right-4 top-2.5 text-xs font-bold text-indigo-400">@payflow</span>
          </div>

          <button 
            type="submit"
            className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs transition-all shadow-lg shadow-indigo-600/30"
          >
            Create VPA
          </button>
        </form>
      </div>

      <MpinModal 
        isOpen={isMpinOpen}
        onClose={() => setIsMpinOpen(false)}
        onSuccess={() => {
          setIsMpinOpen(false);
          setSuccessMsg('MPIN successfully updated for HDFC Bank!');
        }}
        title="Set New 4-Digit UPI MPIN"
      />
    </div>
  );
}
