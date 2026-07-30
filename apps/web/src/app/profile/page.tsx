'use client';

import React from 'react';
import { User, Mail, Phone, ShieldCheck, Key, LogOut } from 'lucide-react';
import Link from 'next/link';

export default function ProfilePage() {
  return (
    <div className="space-y-6 max-w-2xl mx-auto">
      
      <div className="glass-panel rounded-3xl p-6 border border-white/10 text-center space-y-3">
        <div className="w-20 h-20 rounded-full bg-gradient-to-tr from-emerald-500 to-indigo-600 p-1 mx-auto shadow-xl">
          <div className="w-full h-full rounded-full bg-slate-900 flex items-center justify-center text-xl font-bold text-white">
            KS
          </div>
        </div>
        <div>
          <h2 className="text-xl font-extrabold text-white">Krish Sharma</h2>
          <p className="text-xs text-indigo-400 font-mono">krish@payflow</p>
        </div>
      </div>

      <div className="glass-panel rounded-2xl p-5 border border-white/10 space-y-4 text-xs">
        <h3 className="font-bold uppercase tracking-wider text-slate-400">Personal Details</h3>

        <div className="space-y-3">
          <div className="flex items-center justify-between p-3 rounded-xl bg-slate-900 border border-slate-800">
            <div className="flex items-center gap-3">
              <Mail className="w-4 h-4 text-slate-400" />
              <span>krish@payflow.ai</span>
            </div>
            <span className="text-emerald-400 font-bold">Verified</span>
          </div>

          <div className="flex items-center justify-between p-3 rounded-xl bg-slate-900 border border-slate-800">
            <div className="flex items-center gap-3">
              <Phone className="w-4 h-4 text-slate-400" />
              <span>+91 9876543210</span>
            </div>
            <span className="text-emerald-400 font-bold">Primary</span>
          </div>

          <div className="flex items-center justify-between p-3 rounded-xl bg-slate-900 border border-slate-800">
            <div className="flex items-center gap-3">
              <ShieldCheck className="w-4 h-4 text-slate-400" />
              <span>KYC Verification Status</span>
            </div>
            <span className="text-emerald-400 font-bold">FULL KYC VERIFIED</span>
          </div>
        </div>
      </div>

      <div className="space-y-2">
        <Link href="/security" className="w-full p-3.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 text-xs font-bold text-white flex items-center justify-between transition-all">
          <span className="flex items-center gap-2"><Key className="w-4 h-4 text-amber-400" /> Security Settings & Biometrics</span>
          <span>→</span>
        </Link>
      </div>

    </div>
  );
}
