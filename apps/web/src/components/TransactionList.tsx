'use client';

import React, { useState } from 'react';
import { 
  ArrowUpRight, 
  ArrowDownLeft, 
  Search, 
  CheckCircle2, 
  AlertCircle, 
  FileText, 
  X, 
  Download, 
  Share2, 
  ShieldCheck 
} from 'lucide-react';

export interface Transaction {
  id: string;
  referenceNo: string;
  senderUpi: string;
  senderName: string;
  receiverUpi: string;
  receiverName: string;
  amount: number;
  status: 'SUCCESS' | 'PENDING' | 'FAILED' | 'REFUNDED';
  category: 'TRANSFER' | 'MERCHANT' | 'RECHARGE' | 'BILL_PAYMENT' | 'INVESTMENT';
  note: string;
  riskScore: number;
  createdAt: string;
}

export default function TransactionList({ initialData }: { initialData?: Transaction[] }) {
  const defaultList: Transaction[] = [
    {
      id: 'tx_8819201',
      referenceNo: 'PAYFLOW20260730018821',
      senderUpi: 'krish@payflow',
      senderName: 'Krish Sharma',
      receiverUpi: 'starbucks@merchant',
      receiverName: 'Starbucks Coffee',
      amount: 380.00,
      status: 'SUCCESS',
      category: 'MERCHANT',
      note: 'Morning Cappuccino',
      riskScore: 2,
      createdAt: 'Today, 09:45 AM'
    },
    {
      id: 'tx_8819202',
      referenceNo: 'PAYFLOW20260730018822',
      senderUpi: 'ananya@payflow',
      senderName: 'Ananya Verma',
      receiverUpi: 'krish@payflow',
      receiverName: 'Krish Sharma',
      amount: 1500.00,
      status: 'SUCCESS',
      category: 'TRANSFER',
      note: 'Dinner bill split',
      riskScore: 4,
      createdAt: 'Yesterday, 08:12 PM'
    },
    {
      id: 'tx_8819203',
      referenceNo: 'PAYFLOW20260730018823',
      senderUpi: 'krish@payflow',
      senderName: 'Krish Sharma',
      receiverUpi: 'tatapower@bill',
      receiverName: 'Tata Power Electricity',
      amount: 2450.00,
      status: 'SUCCESS',
      category: 'BILL_PAYMENT',
      note: 'Monthly Electricity Bill',
      riskScore: 1,
      createdAt: '28 Jul 2026, 04:30 PM'
    }
  ];

  const [transactions] = useState<Transaction[]>(initialData || defaultList);
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('ALL');
  const [activeReceipt, setActiveReceipt] = useState<Transaction | null>(null);

  const filtered = transactions.filter(t => {
    const matchesSearch = t.receiverName.toLowerCase().includes(search.toLowerCase()) || 
                          t.referenceNo.toLowerCase().includes(search.toLowerCase());
    const matchesCat = selectedCategory === 'ALL' || t.category === selectedCategory;
    return matchesSearch && matchesCat;
  });

  return (
    <div className="glass-panel rounded-2xl p-5 border border-white/10 space-y-4">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <h3 className="text-sm font-bold text-white flex items-center gap-2">
          <span>Recent Activity & Transactions</span>
          <span className="text-xs px-2 py-0.5 rounded-full bg-indigo-500/20 text-indigo-300 font-semibold">
            {filtered.length} Recorded
          </span>
        </h3>

        {/* Filter Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 text-xs">
          {['ALL', 'TRANSFER', 'MERCHANT', 'BILL_PAYMENT'].map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1 rounded-lg transition-all ${
                selectedCategory === cat 
                  ? 'bg-payflow-600 text-white font-semibold shadow-md shadow-payflow-600/30' 
                  : 'bg-slate-800/60 text-slate-400 hover:text-slate-200'
              }`}
            >
              {cat === 'BILL_PAYMENT' ? 'BILLS' : cat}
            </button>
          ))}
        </div>
      </div>

      {/* Search Input */}
      <div className="relative">
        <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-2.5" />
        <input 
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Filter by name, reference ID, or category..."
          className="w-full bg-slate-900/60 border border-slate-800 rounded-xl pl-10 pr-4 py-2 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-payflow-500"
        />
      </div>

      {/* List items */}
      <div className="divide-y divide-slate-800/60">
        {filtered.map((tx) => {
          const isReceived = tx.receiverUpi.includes('krish');
          return (
            <div 
              key={tx.id}
              onClick={() => setActiveReceipt(tx)}
              className="group flex items-center justify-between p-3 rounded-xl hover:bg-slate-800/40 cursor-pointer transition-colors"
            >
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                  isReceived ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' : 'bg-indigo-500/10 text-indigo-400 border border-indigo-500/20'
                }`}>
                  {isReceived ? <ArrowDownLeft className="w-5 h-5" /> : <ArrowUpRight className="w-5 h-5" />}
                </div>

                <div>
                  <h4 className="text-xs font-bold text-slate-200 group-hover:text-white flex items-center gap-1.5">
                    <span>{isReceived ? `Received from ${tx.senderName}` : `Paid to ${tx.receiverName}`}</span>
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 inline" />
                  </h4>
                  <p className="text-[11px] text-slate-400 font-mono mt-0.5">Ref: {tx.referenceNo}</p>
                </div>
              </div>

              <div className="text-right">
                <span className={`text-sm font-extrabold ${isReceived ? 'text-emerald-400' : 'text-slate-100'}`}>
                  {isReceived ? `+₹${tx.amount.toFixed(2)}` : `-₹${tx.amount.toFixed(2)}`}
                </span>
                <p className="text-[10px] text-slate-400 mt-0.5">{tx.createdAt}</p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Official NPCI Receipt Modal */}
      {activeReceipt && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-md">
          <div className="w-full max-w-md bg-slate-900 border border-slate-700 rounded-2xl p-6 shadow-2xl space-y-5 relative">
            <button 
              onClick={() => setActiveReceipt(null)}
              className="absolute top-4 right-4 p-2 text-slate-400 hover:text-white rounded-lg bg-slate-800"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="text-center space-y-1">
              <div className="w-12 h-12 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto mb-2 border border-emerald-500/30">
                <CheckCircle2 className="w-7 h-7" />
              </div>
              <span className="text-[10px] uppercase font-bold tracking-widest text-emerald-400">Payment Successful</span>
              <h2 className="text-2xl font-black text-white">₹{activeReceipt.amount.toFixed(2)}</h2>
              <p className="text-xs text-slate-400">Paid to {activeReceipt.receiverName}</p>
            </div>

            <div className="bg-slate-950 p-4 rounded-xl space-y-2.5 text-xs text-slate-300 border border-slate-800 font-mono">
              <div className="flex justify-between">
                <span className="text-slate-500">NPCI Ref No:</span>
                <span className="font-bold text-indigo-300">{activeReceipt.referenceNo}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Sender VPA:</span>
                <span>{activeReceipt.senderUpi}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Recipient VPA:</span>
                <span>{activeReceipt.receiverUpi}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Date & Time:</span>
                <span>{activeReceipt.createdAt}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">AI Risk Rating:</span>
                <span className="text-emerald-400 font-bold">VERIFIED SAFE (Score: {activeReceipt.riskScore}/100)</span>
              </div>
            </div>

            <div className="flex items-center gap-3 pt-2">
              <button 
                onClick={() => alert(`Receipt PDF for ${activeReceipt.referenceNo} downloaded to your device.`)}
                className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl bg-payflow-600 hover:bg-payflow-500 text-white font-semibold text-xs transition-all"
              >
                <Download className="w-4 h-4" /> Download PDF
              </button>
              <button 
                onClick={() => alert(`Receipt link copied!`)}
                className="p-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300"
              >
                <Share2 className="w-4 h-4" />
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
