'use client';

import React, { useState } from 'react';
import { ShieldCheck, Lock, Smartphone, Key, AlertTriangle, CheckCircle2, Trash2 } from 'lucide-react';

export default function SecurityPage() {
  const [is2FAEnabled, setIs2FAEnabled] = useState(true);
  const [isBiometricEnabled, setIsBiometricEnabled] = useState(true);

  const sessions = [
    { id: 's1', device: 'Apple iPhone 16 Pro (iOS 19)', location: 'New Delhi, India', ip: '103.24.12.98', current: true },
    { id: 's2', device: 'Chrome / Windows 11 Workstation', location: 'Gurugram, India', ip: '182.72.10.45', current: false },
  ];

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-extrabold text-white flex items-center gap-2">
            <ShieldCheck className="w-6 h-6 text-emerald-400" />
            <span>Security Center & KYC Status</span>
          </h1>
          <p className="text-xs text-slate-400 mt-1">Manage encryption, biometric authentication & active sessions</p>
        </div>

        <div className="px-3.5 py-1.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 font-bold text-xs">
          Security Score: 100/100 EXCELLENT
        </div>
      </div>

      {/* KYC Verification Card */}
      <div className="glass-panel rounded-2xl p-5 border border-white/10 space-y-3">
        <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">KYC Verification Status</h3>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-between">
            <div>
              <span className="text-[10px] text-slate-400 uppercase font-bold">PAN Verification</span>
              <h4 className="text-sm font-bold text-white">ABCDE1234F</h4>
            </div>
            <span className="text-xs font-bold text-emerald-400 flex items-center gap-1">
              <CheckCircle2 className="w-4 h-4" /> VERIFIED
            </span>
          </div>

          <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-between">
            <div>
              <span className="text-[10px] text-slate-400 uppercase font-bold">Aadhaar Linked</span>
              <h4 className="text-sm font-bold text-white">•••• •••• 4589</h4>
            </div>
            <span className="text-xs font-bold text-emerald-400 flex items-center gap-1">
              <CheckCircle2 className="w-4 h-4" /> VERIFIED
            </span>
          </div>
        </div>
      </div>

      {/* Security Preferences */}
      <div className="glass-panel rounded-2xl p-5 border border-white/10 space-y-4">
        <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">Authentication Controls</h3>

        <div className="space-y-3 divide-y divide-slate-800">
          <div className="flex items-center justify-between pt-3">
            <div>
              <h4 className="text-sm font-bold text-white">Two-Factor Authentication (2FA)</h4>
              <p className="text-xs text-slate-400">Requires OTP for transactions above ₹10,000</p>
            </div>
            <button 
              onClick={() => setIs2FAEnabled(!is2FAEnabled)}
              className={`w-12 h-6 rounded-full transition-colors relative ${is2FAEnabled ? 'bg-payflow-600' : 'bg-slate-700'}`}
            >
              <div className={`w-5 h-5 rounded-full bg-white absolute top-0.5 transition-transform ${is2FAEnabled ? 'right-0.5' : 'left-0.5'}`} />
            </button>
          </div>

          <div className="flex items-center justify-between pt-3">
            <div>
              <h4 className="text-sm font-bold text-white">Hardware Biometric Unlock (FaceID / TouchID)</h4>
              <p className="text-xs text-slate-400">Authorize payments using device hardware security enclave</p>
            </div>
            <button 
              onClick={() => setIsBiometricEnabled(!isBiometricEnabled)}
              className={`w-12 h-6 rounded-full transition-colors relative ${isBiometricEnabled ? 'bg-payflow-600' : 'bg-slate-700'}`}
            >
              <div className={`w-5 h-5 rounded-full bg-white absolute top-0.5 transition-transform ${isBiometricEnabled ? 'right-0.5' : 'left-0.5'}`} />
            </button>
          </div>
        </div>
      </div>

      {/* Active Device Sessions */}
      <div className="glass-panel rounded-2xl p-5 border border-white/10 space-y-3">
        <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">Active Device Sessions</h3>

        <div className="space-y-2">
          {sessions.map((s) => (
            <div key={s.id} className="flex items-center justify-between p-3 rounded-xl bg-slate-900 border border-slate-800">
              <div className="flex items-center gap-3">
                <Smartphone className="w-5 h-5 text-indigo-400" />
                <div>
                  <h4 className="text-xs font-bold text-white flex items-center gap-2">
                    <span>{s.device}</span>
                    {s.current && <span className="text-[9px] bg-emerald-500/20 text-emerald-400 px-2 py-0.5 rounded-md">This Device</span>}
                  </h4>
                  <p className="text-[10px] text-slate-400">{s.location} • IP: {s.ip}</p>
                </div>
              </div>

              {!s.current && (
                <button className="p-2 text-rose-400 hover:bg-rose-500/10 rounded-lg">
                  <Trash2 className="w-4 h-4" />
                </button>
              )}
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}
