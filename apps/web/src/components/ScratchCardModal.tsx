'use client';

import React, { useState } from 'react';
import { Gift, Sparkles, X, Check, Award } from 'lucide-react';
import { useDispatch } from 'react-redux';
import { addCoins } from '@/store';

interface ScratchCardModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  cashAmount?: number;
  coinsAmount?: number;
}

export default function ScratchCardModal({ 
  isOpen, 
  onClose, 
  title = 'UPI Cashback Bonus', 
  cashAmount = 75, 
  coinsAmount = 50 
}: ScratchCardModalProps) {
  const dispatch = useDispatch();
  const [isRevealed, setIsRevealed] = useState(false);

  if (!isOpen) return null;

  const handleReveal = () => {
    setIsRevealed(true);
    dispatch(addCoins(coinsAmount));
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
      <div className="w-full max-w-sm bg-slate-900 border border-slate-700 rounded-3xl p-6 shadow-2xl space-y-6 relative text-center">
        
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-slate-400 hover:text-white rounded-xl bg-slate-800"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="space-y-1">
          <div className="w-12 h-12 rounded-2xl bg-amber-500/20 text-amber-400 flex items-center justify-center mx-auto mb-2 border border-amber-500/30">
            <Gift className="w-6 h-6" />
          </div>
          <h3 className="text-base font-bold text-white">{title}</h3>
          <p className="text-xs text-slate-400">Scratch the card below to claim your surprise reward!</p>
        </div>

        {/* Scratch Card Canvas / Box */}
        <div 
          onClick={handleReveal}
          className={`relative w-full h-48 rounded-2xl border-2 cursor-pointer transition-all duration-500 flex flex-col items-center justify-center p-4 overflow-hidden ${
            isRevealed 
              ? 'border-emerald-500 bg-gradient-to-br from-emerald-950/80 via-slate-900 to-indigo-950/80' 
              : 'border-amber-500/50 bg-gradient-to-tr from-amber-500 via-orange-500 to-yellow-400 hover:scale-105 shadow-xl shadow-amber-500/20'
          }`}
        >
          {!isRevealed ? (
            <div className="text-slate-950 font-black text-center space-y-2">
              <Sparkles className="w-10 h-10 mx-auto animate-bounce" />
              <p className="text-sm uppercase tracking-wider font-extrabold">Tap to Scratch!</p>
              <span className="text-[10px] bg-slate-950/20 px-3 py-1 rounded-full text-slate-900 font-bold">
                NPCI Guaranteed Cashback
              </span>
            </div>
          ) : (
            <div className="space-y-2 animate-fade-in text-center">
              <div className="text-3xl font-black text-emerald-400">
                🎉 ₹{cashAmount}
              </div>
              <p className="text-xs text-white font-semibold">+ {coinsAmount} PayFlow Coins Added</p>
              <div className="inline-flex items-center gap-1 text-[11px] text-indigo-300 bg-indigo-500/20 px-3 py-1 rounded-full border border-indigo-500/30">
                <Award className="w-3.5 h-3.5" /> Credited to Wallet
              </div>
            </div>
          )}
        </div>

        {isRevealed && (
          <button
            onClick={onClose}
            className="w-full py-3 rounded-xl bg-payflow-600 hover:bg-payflow-500 text-white font-bold text-xs transition-all shadow-lg shadow-payflow-600/30"
          >
            Claim & Return to Home
          </button>
        )}

      </div>
    </div>
  );
}
