"use client";

import { Zap, Lock, Pickaxe, Globe, TrendingDown } from "lucide-react";

export default function Features() {
  const features = [
    {
      title: "Lightning Fast",
      description: "Blocks confirmed every 1 minute. Send and receive WKX  with near-instant confirmation times on a robust peer-to-peer network.",
      icon: <Zap className="text-orange-400 w-5 h-5" />,
      iconBg: "bg-orange-500/10"
    },
    {
      title: "Military-Grade Security",
      description: "Secured by Scrypt PoW, ECDSA secp256k1 signatures, and SHA256d hashing — the same cryptographic standards trusted by Bitcoin.",
      icon: <Lock className="text-yellow-400 w-5 h-5" />,
      iconBg: "bg-yellow-500/10"
    },
    {
      title: "Mineable by Anyone",
      description: "CPU and GPU friendly Scrypt algorithm means anyone can participate in securing the network and earning 50 WKX block rewards.",
      icon: <Pickaxe className="text-orange-300 w-5 h-5" />,
      iconBg: "bg-orange-400/10"
    },
    {
      title: "Truly Decentralized",
      description: "No central authority. No admin key. No back door. The network is controlled by its participants — just like it should be.",
      icon: <Globe className="text-teal-400 w-5 h-5" />,
      iconBg: "bg-teal-500/10"
    },
    {
      title: "Deflationary by Design",
      description: "Fixed supply of 100 million WKX with halving every 210,000 blocks. Decreasing issuance ensures long term scarcity and value.",
      icon: <TrendingDown className="text-pink-400 w-5 h-5" />,
      iconBg: "bg-pink-500/10"
    },
    {
      title: "Iraqi Heritage",
      description: 'The first Iraqi cryptocurrency. Born on March 30, 2026, with the genesis message: "Wikaex WKX - The Iraqi Crypto 30/03/2026".',
      icon: <span className="text-gray-300 font-bold text-sm">IQ</span>,
      iconBg: "bg-gray-700/30"
    },
  ];

  return (
    <section className="py-24 bg-[#0D1117] border-t border-white/10 relative z-10 flex flex-col items-center">
      <div className="max-w-7xl mx-auto px-4 w-full">
        <div className="text-center mb-16 flex flex-col items-center">
          <p className="text-primary text-xs font-bold tracking-[0.2em] uppercase mb-4 flex items-center justify-center">
            <span className="w-6 h-[2px] bg-primary mr-3"></span>
            WHY WIKAEX
          </p>
          <h2 className="text-4xl md:text-5xl font-black text-white mb-6 tracking-tight">Built for the Real World</h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg leading-relaxed">
            A cryptocurrency designed from the ground up with security, accessibility, and long-term value in mind.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <div key={index} className="bg-[#0a0d14] border border-white/5 rounded-2xl p-8 hover:bg-[#0d111a] hover:border-white/10 transition-colors">
              <div className={`w-10 h-10 ${feature.iconBg} rounded-lg flex items-center justify-center mb-6`}>
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold text-white mb-3 tracking-tight">{feature.title}</h3>
              <p className="text-gray-400 leading-relaxed text-sm">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
