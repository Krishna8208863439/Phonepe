'use client';

import React, { useState } from 'react';
import { Shield, Lock, X, Check } from 'lucide-react';

interface MpinModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: (mpin: string) => void;
  title?: string;
  amount?: number;
  recipientName?: string;
}

export default function MpinModal({ isOpen, onClose, onSuccess, title = 'Enter UPI MPIN', amount, recipientName }: MpinModalProps) {
  const [pin, setPin] = useState<string>('');
  const [error, setError] = useState<string>('');

  if (!isOpen) return null;

  const handleKeyPress = (num: string) => {
    if (pin.length < 4) {
      const nextPin = pin + num;
      setPin(nextPin);
      setError('');
      if (nextPin.length === 4) {
        if (nextPin === '1234' || nextPin === '123456') {
          onSuccess(nextPin);
          setPin('');
        } else {
          setError('Invalid MPIN. Try 1234');
          setPin('');
        }
      }
    }
  };

  const handleDelete = () => {
    setPin(prev => prev.slice(0, -1));
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-lg">
      <div className="w-full max-w-sm bg-slate-900 border border-slate-700 rounded-3xl p-6 shadow-2xl space-y-6 relative text-center">
        
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-slate-400 hover:text-white rounded-xl bg-slate-800"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Security Header */}
        <div className="space-y-1">
          <div className="w-12 h-12 rounded-2xl bg-payflow-600/20 text-payflow-400 flex items-center justify-center mx-auto mb-2 border border-payflow-500/30">
            <Lock className="w-6 h-6" />
          </div>
          <h3 className="text-base font-bold text-white">{title}</h3>
          {recipientName && (
            <p className="text-xs text-slate-400">Paying <strong className="text-white">₹{amount}</strong> to {recipientName}</p>
          )}
        </div>

        {/* Masked Pin Display */}
        <div className="flex justify-center items-center gap-3 py-2">
          {[0, 1, 2, 3].map((idx) => (
            <div 
              key={idx}
              className={`w-12 h-12 rounded-xl border flex items-center justify-center transition-all ${
                pin.length > idx 
                  ? 'border-payflow-500 bg-payflow-500/20 text-white font-black text-xl shadow-lg shadow-payflow-500/30' 
                  : 'border-slate-700 bg-slate-950 text-slate-600'
              }`}
            >
              {pin.length > idx ? '●' : ''}
            </div>
          ))}
        </div>

        {error && (
          <p className="text-xs text-rose-400 font-semibold animate-shake">{error}</p>
        )}

        {/* Keypad */}
        <div className="grid grid-cols-3 gap-3 max-w-xs mx-auto">
          {['1', '2', '3', '4', '5', '6', '7', '8', '9', 'CLR', '0', '⌫'].map((key) => (
            <button
              key={key}
              onClick={() => {
                if (key === 'CLR') setPin('');
                else if (key === '⌫') handleDelete();
                else handleKeyPress(key);
              }}
              className="w-full h-12 rounded-2xl bg-slate-800/80 hover:bg-slate-700 active:bg-payflow-600 text-white font-bold text-base transition-all flex items-center justify-center border border-slate-700/60"
            >
              {key}
            </button>
          ))}
        </div>

        <div className="flex items-center justify-center gap-1.5 text-[10px] text-slate-500">
          <Shield className="w-3 h-3 text-emerald-400" />
          <span>NPCI 256-bit Hardware Security Protected</span>
        </div>

      </div>
    </div>
  );
}
