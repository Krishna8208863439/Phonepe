'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { 
  Zap, 
  Mic, 
  Bell, 
  ShieldCheck, 
  Search, 
  User, 
  LayoutDashboard,
  Wallet,
  QrCode
} from 'lucide-react';
import AiVoiceAssistantDrawer from './AiVoiceAssistantDrawer';

export default function Navbar() {
  const [isVoiceOpen, setIsVoiceOpen] = useState(false);

  return (
    <>
      <header className="sticky top-0 z-40 w-full glass-panel border-b border-white/10 px-4 lg:px-8 py-3.5">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
          
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-payflow-600 via-payflow-500 to-indigo-400 flex items-center justify-center shadow-lg shadow-payflow-500/30 group-hover:scale-105 transition-transform">
              <Zap className="w-6 h-6 text-white fill-white" />
            </div>
            <div>
              <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white via-indigo-100 to-payflow-400">
                PayFlow<span className="text-payflow-400 font-extrabold ml-1">AI</span>
              </span>
              <span className="hidden sm:block text-[10px] text-emerald-400 tracking-wider font-semibold uppercase">
                NPCI UPI Licensed Platform
              </span>
            </div>
          </Link>

          {/* Search bar */}
          <div className="hidden md:flex flex-1 max-w-md items-center relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5" />
            <input 
              type="text"
              placeholder="Search contacts, UPI IDs, bills, or merchants..."
              className="w-full bg-slate-900/60 border border-slate-700/60 rounded-xl pl-10 pr-4 py-2 text-sm text-slate-200 placeholder-slate-400 focus:outline-none focus:border-payflow-500 focus:ring-1 focus:ring-payflow-500 transition-all"
            />
          </div>

          {/* Right Action Icons */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* AI Voice Command */}
            <button 
              onClick={() => setIsVoiceOpen(true)}
              className="flex items-center gap-2 px-3 py-2 rounded-xl bg-indigo-500/10 border border-indigo-500/30 text-indigo-300 hover:bg-indigo-500/20 hover:text-white transition-all text-xs font-semibold"
            >
              <Mic className="w-4 h-4 text-indigo-400 animate-pulse" />
              <span className="hidden sm:inline">AI Voice</span>
            </button>

            {/* Admin Link */}
            <Link 
              href="/admin"
              className="hidden lg:flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-800/80 border border-slate-700 text-slate-300 hover:text-white text-xs font-medium transition-all"
            >
              <LayoutDashboard className="w-4 h-4 text-payflow-400" />
              <span>Admin</span>
            </Link>

            {/* Notifications */}
            <button className="relative p-2.5 rounded-xl bg-slate-800/50 hover:bg-slate-800 text-slate-300 hover:text-white transition-all">
              <Bell className="w-5 h-5" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-emerald-500" />
            </button>

            {/* Profile Avatar */}
            <Link href="/profile" className="flex items-center gap-2 pl-2">
              <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-emerald-500 to-indigo-600 p-0.5">
                <div className="w-full h-full rounded-full bg-slate-900 flex items-center justify-center text-xs font-bold text-white">
                  KS
                </div>
              </div>
            </Link>
          </div>

        </div>
      </header>

      {/* Voice Assistant Modal */}
      <AiVoiceAssistantDrawer isOpen={isVoiceOpen} onClose={() => setIsVoiceOpen(false)} />
    </>
  );
}
