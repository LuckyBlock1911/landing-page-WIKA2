"use client";

import { Search, FileText } from "lucide-react";

export default function Hero() {
  const tickerItems = [
    { label: "Block Reward", value: "50 WKX" },
    { label: "Max Supply", value: "100M WKX" },
    { label: "Algorithm", value: "Scrypt PoW" },
    { label: "Block Time", value: "~1 min" },
    { label: "Halving", value: "210,000 blocks" },
    { label: "Network", value: "WKX Mainnet" },
    { label: "WKX/USDT", value: "TBA" },
  ];

  // We duplicate the items to create a seamless infinite scrolling effect
  const repeatedTickerItems = [...tickerItems, ...tickerItems];

  return (
    <section className="relative pt-24 overflow-hidden bg-background">
      {/* Background Subtle Lines (Optional, based on image showing faint grid) */}
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PHBhdGggZD0iTTYwIDBMMCAwTDAgNjAiIGZpbGw9Im5vbmUiIHN0cm9rZT0icmdiYSgyNTUsMjU1LDI1NSwwLjAyKSIgc3Ryb2tlLXdpZHRoPSIxIi8+PC9zdmc+')] [mask-image:linear-gradient(to_bottom,white,transparent,transparent)] pointer-events-none"></div>

      <div className="px-4 mx-auto max-w-7xl relative z-10 flex flex-col items-center text-center">
        
        {/* Mainnet Badge */}
        <div className="inline-flex items-center justify-center py-1.5 px-4 mb-8 text-xs font-medium text-[#10b981] bg-[#05080f] border border-[#10b981]/20 rounded-full shadow-[0_0_15px_rgba(16,185,129,0.1)]">
          <span className="w-1.5 h-1.5 rounded-full bg-[#10b981] mr-2 animate-pulse"></span>
          MAINNET LIVE — BLOCK 4.402
        </div>

        {/* Top small text */}
        <p className="text-primary text-xs font-bold tracking-[0.2em] uppercase mb-4">
          The Iraqi Cryptocurrency
        </p>
        
        {/* Main Heading */}
        <h1 className="mb-6 text-6xl md:text-7xl lg:text-[5.5rem] font-black tracking-tight leading-none text-white">
          The Future of<br />
          <span className="text-primary text-gradient-none">Digital Money</span>
        </h1>
        
        {/* Subtitle */}
        <p className="mb-10 text-base md:text-lg font-normal text-gray-400 max-w-2xl mx-auto leading-relaxed">
          Wikaex (WKX) is a decentralized Layer 1 cryptocurrency built for speed, security, and accessibility. Powered by Scrypt proof-of-work with a maximum supply of 100 million WKX.
        </p>
        
        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4 mb-16">
          <a href="#" className="inline-flex justify-center items-center py-3.5 px-8 text-sm font-semibold text-white rounded-xl bg-primary  transition-all shadow-[0_0_20px_rgba(59,130,246,0.3)] hover:shadow-[0_0_30px_rgba(59,130,246,0.5)]">
            <Search className="mr-2" size={18} strokeWidth={2.5} />
            Explore Network
          </a>
          <a href="#" className="inline-flex justify-center items-center py-3.5 px-8 text-sm font-semibold text-white rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 hover:border-white/20 transition-all backdrop-blur-sm">
            <FileText className="mr-2 text-gray-300" size={18} strokeWidth={2.5} />
            Read Whitepaper
          </a>
        </div>

        {/* Stats Block */}
        <div className="w-full max-w-3xl border border-white/10 rounded-2xl bg-[#0a0d14]/80 backdrop-blur-md overflow-hidden mb-16 shadow-2xl">
          <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-white/10">
            <div className="p-8 flex flex-col items-center justify-center">
              <span className="text-3xl font-mono font-bold text-primary mb-2 tracking-tight">4.4K</span>
              <span className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">TOTAL BLOCKS</span>
            </div>
            <div className="p-8 flex flex-col items-center justify-center">
              <span className="text-3xl font-mono font-bold text-primary mb-2 tracking-tight">220.1K</span>
              <span className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">WKX MINED</span>
            </div>
            <div className="p-8 flex flex-col items-center justify-center">
              <span className="text-3xl font-mono font-bold text-primary mb-2 tracking-tight">1.13e-2</span>
              <span className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">DIFFICULTY</span>
            </div>
          </div>
        </div>
      </div>

      {/* Marquee Ticker Banner */}
      <div className="border-y border-white/10 bg-[#05080f]/80 backdrop-blur-md py-4 relative overflow-hidden flex w-full">
        {/* Left and Right Fade Gradients */}
        <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-background to-transparent z-10 pointer-events-none"></div>
        <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-background to-transparent z-10 pointer-events-none"></div>

        <div className="flex animate-marquee whitespace-nowrap min-w-max">
          {repeatedTickerItems.map((item, index) => (
            <div key={index} className="flex items-center space-x-6 mx-6">
              <span className="text-sm font-medium text-gray-500">
                {item.label} <span className="text-white ml-2 font-bold font-mono">{item.value}</span>
              </span>
              <div className="w-1.5 h-1.5 rounded-full bg-primary"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
