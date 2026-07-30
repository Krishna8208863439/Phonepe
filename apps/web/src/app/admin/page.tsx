'use client';

import React, { useState } from 'react';
import { 
  LayoutDashboard, 
  Users, 
  TrendingUp, 
  CheckCircle2, 
  AlertTriangle, 
  Activity, 
  ShieldAlert, 
  FileText,
  Building2,
  X
} from 'lucide-react';

export default function AdminDashboardPage() {
  const [activeDispute, setActiveDispute] = useState<any>(null);
  const [resolvedMsg, setResolvedMsg] = useState('');

  const bankStatus = [
    { bank: 'HDFC Bank (Primary Hub)', status: 'HEALTHY', successRate: '99.9%', latency: '110ms', color: 'text-emerald-400 border-emerald-500/30' },
    { bank: 'ICICI Bank', status: 'HEALTHY', successRate: '99.8%', latency: '125ms', color: 'text-emerald-400 border-emerald-500/30' },
    { bank: 'State Bank of India', status: 'DEGRADED', successRate: '96.2%', latency: '380ms', color: 'text-amber-400 border-amber-500/30' },
    { bank: 'Axis Bank', status: 'HEALTHY', successRate: '99.7%', latency: '130ms', color: 'text-emerald-400 border-emerald-500/30' }
  ];

  const fraudAlerts = [
    { id: 'fa_101', user: 'User #88192', riskScore: 94, reason: 'Rapid multi-location transaction attempt', status: 'BLOCKED', time: '10 mins ago' },
    { id: 'fa_102', user: 'User #99410', riskScore: 82, reason: 'High velocity wallet topup anomaly', status: 'PENDING_REVIEW', time: '25 mins ago' }
  ];

  const disputes = [
    { id: 'disp_001', txRef: 'PAYFLOW20260730018821', user: 'Krish Sharma', amount: 380, reason: 'Amount deducted but merchant pending', status: 'IN_REVIEW' },
    { id: 'disp_002', txRef: 'PAYFLOW20260729009182', user: 'Ananya Verma', amount: 1200, reason: 'Unauthorized transaction report', status: 'RESOLVED' }
  ];

  const handleResolve = (disputeId: string, outcome: string) => {
    setActiveDispute(null);
    setResolvedMsg(`Dispute ${disputeId} processed with outcome: ${outcome}`);
    setTimeout(() => setResolvedMsg(''), 4000);
  };

  return (
    <div className="space-y-6 max-w-6xl mx-auto">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-extrabold text-white flex items-center gap-2">
            <LayoutDashboard className="w-6 h-6 text-payflow-400" />
            <span>PayFlow AI Enterprise Control Center</span>
          </h1>
          <p className="text-xs text-slate-400 mt-1">Real-time NPCI Settlement Monitor, Fraud Sentinel & System Health</p>
        </div>

        <span className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-400 bg-emerald-500/10 px-3 py-1.5 rounded-xl border border-emerald-500/30">
          <Activity className="w-4 h-4 animate-pulse" /> NPCI Settlement T+0 Active
        </span>
      </div>

      {resolvedMsg && (
        <div className="p-4 rounded-xl bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 text-xs font-semibold">
          {resolvedMsg}
        </div>
      )}

      {/* Metric Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="glass-panel rounded-2xl p-4 border border-white/10 space-y-1">
          <span className="text-[10px] text-slate-400 uppercase font-bold">Total Platform Users</span>
          <h3 className="text-2xl font-black text-white">1,489,200</h3>
          <span className="text-[10px] text-emerald-400 font-bold">+12.4% this week</span>
        </div>

        <div className="glass-panel rounded-2xl p-4 border border-white/10 space-y-1">
          <span className="text-[10px] text-slate-400 uppercase font-bold">Daily Volume (24h)</span>
          <h3 className="text-2xl font-black text-indigo-400">₹4.28 Cr</h3>
          <span className="text-[10px] text-slate-400">94,820 Transactions</span>
        </div>

        <div className="glass-panel rounded-2xl p-4 border border-white/10 space-y-1">
          <span className="text-[10px] text-slate-400 uppercase font-bold">NPCI Success Rate</span>
          <h3 className="text-2xl font-black text-emerald-400">99.84%</h3>
          <span className="text-[10px] text-slate-400">Avg Latency 142ms</span>
        </div>

        <div className="glass-panel rounded-2xl p-4 border border-white/10 space-y-1">
          <span className="text-[10px] text-slate-400 uppercase font-bold">AI Fraud Blocked</span>
          <h3 className="text-2xl font-black text-rose-400">14 Attempts</h3>
          <span className="text-[10px] text-rose-400 font-bold">₹1.8L Fraud Prevented</span>
        </div>
      </div>

      {/* Bank Status & Fraud Sentinel */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Bank Health */}
        <div className="glass-panel rounded-2xl p-5 border border-white/10 space-y-3">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-2">
            <Building2 className="w-4 h-4 text-payflow-400" />
            <span>NPCI Partner Bank Gateways</span>
          </h3>

          <div className="space-y-2">
            {bankStatus.map((b) => (
              <div key={b.bank} className="flex items-center justify-between p-3 rounded-xl bg-slate-900 border border-slate-800 text-xs">
                <div>
                  <h4 className="font-bold text-white">{b.bank}</h4>
                  <span className="text-[10px] text-slate-400">Latency: {b.latency}</span>
                </div>
                <div className="text-right">
                  <span className={`font-bold ${b.color}`}>{b.status}</span>
                  <p className="text-[10px] text-slate-400">Success: {b.successRate}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* AI Fraud Sentinel Stream */}
        <div className="glass-panel rounded-2xl p-5 border border-rose-500/20 bg-rose-950/10 space-y-3">
          <h3 className="text-xs font-bold uppercase tracking-wider text-rose-400 flex items-center gap-2">
            <ShieldAlert className="w-4 h-4" />
            <span>Real-time Fraud Sentinel Alerts</span>
          </h3>

          <div className="space-y-2">
            {fraudAlerts.map((fa) => (
              <div key={fa.id} className="p-3 rounded-xl bg-slate-900 border border-slate-800 text-xs space-y-1">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-white">{fa.user}</span>
                  <span className="px-2 py-0.5 rounded-md bg-rose-500/20 text-rose-300 font-bold text-[10px]">
                    Risk Score: {fa.riskScore}/100
                  </span>
                </div>
                <p className="text-[11px] text-slate-400">{fa.reason}</p>
                <div className="flex items-center justify-between text-[10px] text-slate-500 pt-1">
                  <span>{fa.time}</span>
                  <span className="font-bold text-rose-400">{fa.status}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* Dispute Resolution Portal */}
      <div className="glass-panel rounded-2xl p-5 border border-white/10 space-y-3">
        <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-2">
          <FileText className="w-4 h-4 text-indigo-400" />
          <span>Customer Transaction Disputes Queue</span>
        </h3>

        <div className="divide-y divide-slate-800">
          {disputes.map((d) => (
            <div key={d.id} className="flex items-center justify-between py-3 text-xs">
              <div>
                <h4 className="font-bold text-white">{d.user} • ₹{d.amount}</h4>
                <p className="text-[11px] text-slate-400">Ref: {d.txRef} | {d.reason}</p>
              </div>

              <div className="flex items-center gap-2">
                <span className={`px-2.5 py-1 rounded-lg text-[10px] font-bold ${
                  d.status === 'RESOLVED' ? 'bg-emerald-500/20 text-emerald-400' : 'bg-amber-500/20 text-amber-400'
                }`}>
                  {d.status}
                </span>

                {d.status !== 'RESOLVED' && (
                  <button 
                    onClick={() => setActiveDispute(d)}
                    className="px-3 py-1 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-[11px]"
                  >
                    Resolve
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Resolve Modal */}
      {activeDispute && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
          <div className="w-full max-w-md bg-slate-900 border border-slate-700 rounded-2xl p-6 shadow-2xl space-y-4 relative">
            <button onClick={() => setActiveDispute(null)} className="absolute top-4 right-4 p-2 text-slate-400 hover:text-white">
              <X className="w-4 h-4" />
            </button>

            <h3 className="text-sm font-bold text-white">Resolve Dispute #{activeDispute.id}</h3>
            <p className="text-xs text-slate-400">User: {activeDispute.user} | Amount: ₹{activeDispute.amount}</p>

            <div className="grid grid-cols-2 gap-3 pt-2">
              <button 
                onClick={() => handleResolve(activeDispute.id, 'REFUND_ISSUED')}
                className="py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs"
              >
                Approve Refund (₹{activeDispute.amount})
              </button>
              <button 
                onClick={() => handleResolve(activeDispute.id, 'REJECTED')}
                className="py-2.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-bold text-xs"
              >
                Reject Claim
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
