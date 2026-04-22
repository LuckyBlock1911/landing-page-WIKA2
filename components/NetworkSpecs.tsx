"use client";

import { Pickaxe, Timer, Target, Binary, Link as LinkIcon, Radio, Sprout, CheckSquare } from "lucide-react";

export default function NetworkSpecs() {
  const specs = [
    { label: "ALGORITHM", value: "Scrypt", icon: <Pickaxe className="text-gray-300 w-6 h-6" /> },
    { label: "BLOCK TIME", value: "1 min", icon: <Timer className="text-gray-300 w-6 h-6" /> },
    { label: "BLOCK REWARD", value: "50  WKX", icon: <Target className="text-red-400 w-6 h-6" /> },
    { label: "MAX SUPPLY", value: "100M WKX", icon: <Binary className="text-blue-400 w-6 h-6" /> },
    { label: "P2P PORT", value: "18777", icon: <LinkIcon className="text-gray-300 w-6 h-6" /> },
    { label: "RPC PORT", value: "18776", icon: <Radio className="text-gray-300 w-6 h-6" /> },
    { label: "GENESIS DATE", value: "Mar 30, 2026", icon: <Sprout className="text-green-500 w-6 h-6" /> },
    { label: "CONFIRMATIONS", value: "6 blocks", icon: <CheckSquare className="text-green-400 w-6 h-6" /> },
  ];

  return (
    <section className="py-24 border-t border-white/10 bg-background">
      <div className="max-w-6xl mx-auto px-4 w-full">
        {/* Header */}
        <div className="text-center mb-16 flex flex-col items-center">
          <p className="text-primary text-xs font-bold tracking-[0.2em] uppercase mb-4 flex items-center justify-center">
            <span className="w-6 h-[2px] bg-primary mr-3"></span>
            TECHNICAL
          </p>
          <h2 className="text-4xl md:text-5xl font-black text-white mb-6 tracking-tight">Network Specifications</h2>
          <p className="text-gray-400 max-w-xl mx-auto text-lg leading-relaxed">
            Every technical detail of the WIKAEX network, transparent and verifiable on-chain.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {specs.map((spec, i) => (
            <div key={i} className="bg-[#0a0d14] border border-white/5 rounded-2xl p-8 flex flex-col items-center justify-center text-center hover:bg-[#0d111a] hover:border-white/10 transition-colors">
              <div className="mb-4">
                {spec.icon}
              </div>
              <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-3">
                {spec.label}
              </p>
              <p className="text-lg font-mono font-bold text-white">
                {spec.value}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
