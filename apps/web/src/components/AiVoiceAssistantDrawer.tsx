'use client';

import React, { useState } from 'react';
import { Mic, MicOff, Volume2, Sparkles, X, Check, ArrowRight } from 'lucide-react';
import MpinModal from './MpinModal';

interface AiVoiceAssistantDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function AiVoiceAssistantDrawer({ isOpen, onClose }: AiVoiceAssistantDrawerProps) {
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [aiIntent, setAiIntent] = useState<any>(null);
  const [isMpinOpen, setIsMpinOpen] = useState(false);
  const [paymentSuccess, setPaymentSuccess] = useState(false);

  if (!isOpen) return null;

  const handleStartListening = () => {
    setIsListening(true);
    setTranscript('Listening...');

    // Simulate voice detection sample
    setTimeout(() => {
      const sampleQuery = "Pay 500 rupees to Ananya Verma for dinner";
      setTranscript(sampleQuery);
      setIsListening(false);

      // Trigger AI parsing
      setAiIntent({
        recipientName: 'Ananya Verma',
        recipientUpi: 'ananya@payflow',
        amount: 500.00,
        note: 'Voice Command: Dinner',
        speechFeedback: 'Understood! I parsed an intent to send ₹500 to Ananya Verma. Tap below to confirm with MPIN.'
      });
    }, 2500);
  };

  const handleConfirmMpin = (mpin: string) => {
    setIsMpinOpen(false);
    setPaymentSuccess(true);
    setTimeout(() => {
      setPaymentSuccess(false);
      setAiIntent(null);
      setTranscript('');
      onClose();
    }, 2000);
  };

  return (
    <>
      <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-4 bg-black/80 backdrop-blur-md">
        <div className="w-full max-w-lg bg-slate-900 border border-slate-700 rounded-3xl p-6 shadow-2xl space-y-6 relative text-slate-100">
          
          <button 
            onClick={onClose}
            className="absolute top-4 right-4 p-2 text-slate-400 hover:text-white rounded-xl bg-slate-800"
          >
            <X className="w-4 h-4" />
          </button>

          {/* Drawer Header */}
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-2xl bg-indigo-500/20 text-indigo-400 border border-indigo-500/30">
              <Sparkles className="w-6 h-6 animate-spin-slow" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white">PayFlow AI Voice Assistant</h3>
              <p className="text-xs text-slate-400">Speak naturally in English or Hindi to make payments</p>
            </div>
          </div>

          {/* Mic Waveform & Button */}
          <div className="flex flex-col items-center justify-center py-6 space-y-4 bg-slate-950/70 rounded-2xl border border-slate-800">
            <button
              onClick={handleStartListening}
              className={`relative w-20 h-20 rounded-full flex items-center justify-center transition-all ${
                isListening 
                  ? 'bg-rose-500 text-white animate-pulse shadow-lg shadow-rose-500/50 scale-110' 
                  : 'bg-payflow-600 hover:bg-payflow-500 text-white shadow-xl shadow-payflow-600/40 hover:scale-105'
              }`}
            >
              {isListening ? <Mic className="w-8 h-8 animate-bounce" /> : <Mic className="w-8 h-8" />}
            </button>

            <p className="text-xs font-semibold text-indigo-300">
              {isListening ? '🎙️ Listening to your voice command...' : 'Tap the microphone & say: "Pay ₹500 to Ananya"'}
            </p>

            {transcript && (
              <div className="px-4 py-2 bg-slate-900 rounded-xl border border-slate-800 text-xs font-mono text-slate-300 text-center max-w-sm">
                "{transcript}"
              </div>
            )}
          </div>

          {/* Parsed Intent Card */}
          {aiIntent && !paymentSuccess && (
            <div className="p-4 rounded-2xl bg-indigo-950/40 border border-indigo-500/30 space-y-3">
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold text-indigo-300 uppercase tracking-wider flex items-center gap-1.5">
                  <Volume2 className="w-4 h-4 text-emerald-400" /> AI Intent Detected
                </span>
                <span className="text-emerald-400 font-bold">98% Confidence</span>
              </div>

              <p className="text-xs text-slate-300 italic">{aiIntent.speechFeedback}</p>

              <div className="flex items-center justify-between p-3 rounded-xl bg-slate-900 border border-slate-800">
                <div>
                  <h4 className="text-xs font-bold text-white">{aiIntent.recipientName}</h4>
                  <p className="text-[10px] text-slate-400">{aiIntent.recipientUpi}</p>
                </div>
                <span className="text-lg font-black text-emerald-400">₹{aiIntent.amount.toFixed(2)}</span>
              </div>

              <button
                onClick={() => setIsMpinOpen(true)}
                className="w-full py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs transition-all flex items-center justify-center gap-2 shadow-lg shadow-emerald-500/30"
              >
                <span>Authorize & Pay ₹{aiIntent.amount}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}

          {/* Success Banner */}
          {paymentSuccess && (
            <div className="p-4 rounded-2xl bg-emerald-500/20 border border-emerald-500/40 text-center space-y-2">
              <div className="w-10 h-10 rounded-full bg-emerald-500 text-slate-950 flex items-center justify-center mx-auto">
                <Check className="w-6 h-6 stroke-[3]" />
              </div>
              <h4 className="text-sm font-bold text-emerald-300">Voice Payment Executed Successfully!</h4>
              <p className="text-xs text-slate-400">Receipt generated & notification dispatched.</p>
            </div>
          )}

        </div>
      </div>

      <MpinModal 
        isOpen={isMpinOpen}
        onClose={() => setIsMpinOpen(false)}
        onSuccess={handleConfirmMpin}
        amount={aiIntent?.amount}
        recipientName={aiIntent?.recipientName}
      />
    </>
  );
}
