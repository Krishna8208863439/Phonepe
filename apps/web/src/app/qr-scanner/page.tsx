'use client';

import React, { useState } from 'react';
import { QrCode, Upload, Camera, Sparkles, Check, ArrowRight, Share2 } from 'lucide-react';
import { QRCodeSVG } from 'qrcode.react';
import MpinModal from '@/components/MpinModal';

export default function QrScannerPage() {
  const [activeMode, setActiveMode] = useState<'scan' | 'generate'>('scan');
  const [scannedUpi, setScannedUpi] = useState<string | null>(null);
  const [amount, setAmount] = useState<string>('250');
  const [customNote, setCustomNote] = useState<string>('Coffee Payment');

  const [isMpinOpen, setIsMpinOpen] = useState(false);
  const [paymentDone, setPaymentDone] = useState(false);

  const handleSimulateScan = () => {
    setScannedUpi('starbucks.coffee@payflow');
  };

  const myUpiId = 'krish@payflow';
  const generatedQrString = `upi://pay?pa=${myUpiId}&pn=Krish%20Sharma&am=${amount}&cu=INR&tn=${encodeURIComponent(customNote)}`;

  return (
    <div className="space-y-6 max-w-xl mx-auto">
      
      {/* Mode Switcher */}
      <div className="grid grid-cols-2 gap-2 p-1.5 rounded-2xl bg-slate-900 border border-slate-800 text-xs font-semibold">
        <button 
          onClick={() => setActiveMode('scan')}
          className={`py-3 rounded-xl transition-all flex items-center justify-center gap-2 ${
            activeMode === 'scan' ? 'bg-payflow-600 text-white font-bold shadow-lg shadow-payflow-600/30' : 'text-slate-400 hover:text-white'
          }`}
        >
          <Camera className="w-4 h-4" /> Scan Merchant QR
        </button>
        <button 
          onClick={() => setActiveMode('generate')}
          className={`py-3 rounded-xl transition-all flex items-center justify-center gap-2 ${
            activeMode === 'generate' ? 'bg-payflow-600 text-white font-bold shadow-lg shadow-payflow-600/30' : 'text-slate-400 hover:text-white'
          }`}
        >
          <QrCode className="w-4 h-4" /> My Dynamic QR
        </button>
      </div>

      {activeMode === 'scan' ? (
        <div className="glass-panel rounded-3xl p-6 border border-white/10 space-y-5 text-center">
          
          {!scannedUpi ? (
            <div className="space-y-4">
              <div className="relative w-64 h-64 mx-auto rounded-3xl border-2 border-payflow-500/50 bg-slate-950/80 flex items-center justify-center overflow-hidden shadow-2xl">
                {/* Camera Scan Crosshair Animation */}
                <div className="absolute inset-x-4 top-1/2 h-0.5 bg-payflow-400 animate-pulse shadow-lg shadow-payflow-400/80" />
                <Camera className="w-16 h-16 text-slate-600 animate-pulse" />
                <span className="absolute bottom-4 text-[10px] text-slate-400 font-mono">Align QR inside frame</span>
              </div>

              <div className="flex items-center justify-center gap-3">
                <button 
                  onClick={handleSimulateScan}
                  className="px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs transition-all shadow-lg shadow-indigo-600/30"
                >
                  ⚡ Simulate QR Camera Scan
                </button>

                <button 
                  onClick={handleSimulateScan}
                  className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold text-xs transition-all flex items-center gap-1.5"
                >
                  <Upload className="w-4 h-4" /> Upload Gallery QR
                </button>
              </div>
            </div>
          ) : !paymentDone ? (
            /* Scanned Merchant Card */
            <div className="space-y-4 text-left">
              <div className="p-4 rounded-2xl bg-indigo-950/40 border border-indigo-500/30 space-y-1">
                <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-400">NPCI Verified Merchant</span>
                <h3 className="text-base font-extrabold text-white">Starbucks Coffee India</h3>
                <p className="text-xs text-slate-400 font-mono">{scannedUpi}</p>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-300">Amount to Pay</label>
                <div className="relative">
                  <span className="absolute left-4 top-3 text-lg font-bold text-slate-400">₹</span>
                  <input 
                    type="number"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    className="w-full bg-slate-900 border border-slate-700 rounded-xl pl-10 pr-4 py-3 text-xl font-black text-white focus:outline-none focus:border-payflow-500"
                  />
                </div>
              </div>

              <button
                onClick={() => setIsMpinOpen(true)}
                className="w-full py-3.5 rounded-xl bg-payflow-600 hover:bg-payflow-500 text-white font-bold text-xs transition-all shadow-xl shadow-payflow-600/30"
              >
                Pay ₹{amount} with MPIN
              </button>
            </div>
          ) : (
            /* Success */
            <div className="p-6 rounded-2xl bg-emerald-500/20 border border-emerald-500/30 space-y-3">
              <Check className="w-12 h-12 text-emerald-400 mx-auto" />
              <h3 className="text-lg font-bold text-white">₹{amount} Paid Successfully!</h3>
              <p className="text-xs text-slate-400">Recipient: Starbucks Coffee India</p>
              <button 
                onClick={() => { setPaymentDone(false); setScannedUpi(null); }}
                className="w-full py-2.5 rounded-xl bg-slate-800 text-white text-xs font-bold"
              >
                Scan Another QR
              </button>
            </div>
          )}

        </div>
      ) : (
        /* My Dynamic QR Generator */
        <div className="glass-panel rounded-3xl p-6 border border-white/10 space-y-5 text-center">
          <div className="space-y-1">
            <h3 className="text-base font-bold text-white">Your PayFlow Dynamic QR</h3>
            <p className="text-xs text-slate-400">Scan to pay directly into your HDFC primary bank account</p>
          </div>

          <div className="p-6 rounded-3xl bg-white mx-auto w-fit shadow-2xl border-4 border-payflow-500">
            <QRCodeSVG value={generatedQrString} size={200} />
          </div>

          <div className="bg-slate-900 p-3 rounded-xl border border-slate-800 text-xs font-mono text-indigo-300">
            {myUpiId}
          </div>

          <div className="grid grid-cols-2 gap-3 text-left">
            <div>
              <label className="text-[10px] font-bold text-slate-400 block mb-1">Set Specific Amount (Optional)</label>
              <input 
                type="number"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white"
              />
            </div>
            <div>
              <label className="text-[10px] font-bold text-slate-400 block mb-1">Note / Purpose</label>
              <input 
                type="text"
                value={customNote}
                onChange={(e) => setCustomNote(e.target.value)}
                className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white"
              />
            </div>
          </div>

        </div>
      )}

      <MpinModal 
        isOpen={isMpinOpen}
        onClose={() => setIsMpinOpen(false)}
        onSuccess={() => {
          setIsMpinOpen(false);
          setPaymentDone(true);
        }}
        amount={parseFloat(amount)}
        recipientName="Starbucks Coffee"
      />

    </div>
  );
}
