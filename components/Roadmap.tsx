"use client";

import { Check, Flame, Circle } from "lucide-react";

export default function Roadmap() {
  const phases = [
    {
      phase: "PHASE 1 — Q1 2026",
      title: "Foundation & Launch",
      items: [
        "Genesis block with Iraqi crypto timestamp",
        "Scrypt PoW mainnet live",
        "Block explorer at wikaex.com",
        "Windows node binary release",
        "SSL-secured official website"
      ],
      status: "Completed",
      icon: <Check className="w-4 h-4 text-white" />,
      iconBg: "bg-[#0CA8B9]",
      statusColor: "text-[#0CA8B9] bg-[#0CA8B9]/10 border-[#0CA8B9]/20",
    },
    {
      phase: "PHASE 2 — Q2 2026",
      title: "Growth & Community",
      items: [
        "Telegram community launch",
        "Twitter/X presence established",
        "GitHub open-source release",
        "CoinGecko & CMC listing submission",
        "Multi-node mining pools"
      ],
      status: "In Progress",
      icon: <Flame className="w-4 h-4 text-orange-400" />,
      iconBg: "bg-blue-600/30",
      statusColor: "text-orange-400 bg-orange-400/10 border-orange-400/20",
      iconGlow: "shadow-[0_0_15px_rgba(37,99,235,0.8)]"
    },
    {
      phase: "PHASE 3 — Q3 2026",
      title: "Ecosystem Expansion",
      items: [
        "Flutter mobile wallet (iOS & Android)",
        "Telegram Mini App / Clicker Game",
        "Exchange Listing (CoinEx / MEXC)",
        "Merchant integration tools"
      ],
      status: "Upcoming",
      icon: <Circle className="w-2.5 h-2.5 text-gray-500 fill-current" />,
      iconBg: "bg-[#0a0d14] border border-gray-600",
      statusColor: "text-gray-500 bg-gray-800/50 border-gray-700/50",
    },
    {
      phase: "PHASE 4 — Q4 2026",
      title: "Maturity & Scale",
      items: [
        "Third-party wallet integrations",
        "Major exchange listings",
        "Developer API & SDK",
        "Community governance proposals"
      ],
      status: "Upcoming",
      icon: <Circle className="w-2.5 h-2.5 text-gray-500 fill-current" />,
      iconBg: "bg-[#0a0d14] border border-gray-600",
      statusColor: "text-gray-500 bg-gray-800/50 border-gray-700/50",
    }
  ];

  return (
    <section className="py-16 md:py-24 bg-[#0D1117]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 w-full">

        {/* Header */}
        <div className="text-center mb-12 md:mb-20 flex flex-col items-center">
          <p className="text-primary text-xs font-bold tracking-[0.2em] uppercase mb-4 flex items-center justify-center">
            <span className="w-6 h-[2px] bg-primary mr-3"></span>
            ROADMAP
          </p>
          <h2 className="text-3xl md:text-5xl font-black text-white mb-4 md:mb-6 tracking-tight">
            What's Coming Next
          </h2>
          <p className="text-gray-400 text-base md:text-lg leading-relaxed max-w-xl">
            A clear path from launch to a fully featured cryptocurrency ecosystem.
          </p>
        </div>

        {/* Timeline */}
        <div className="relative">

          {/* Vertical line — mobile: left side, desktop: center */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-[2px] bg-white/10 md:-translate-x-1/2" />

          <div className="space-y-8 md:space-y-24 w-full">
            {phases.map((phase, i) => {
              const isEven = i % 2 === 0;
              return (
                <div
                  key={i}
                  className="relative flex flex-col md:flex-row md:items-center md:justify-between w-full"
                >
                  {/* Icon Indicator */}
                  <div
                    className={`
                      absolute left-4 md:left-1/2 md:-translate-x-1/2
                      w-8 h-8 rounded-full flex items-center justify-center z-10
                      ring-4 ring-[#0D1117]
                      ${phase.iconBg} ${phase.iconGlow || ''}
                    `}
                  >
                    {phase.icon}
                  </div>

                  {/* Card — mobile: full width with left padding, desktop: alternating sides */}
                  <div
                    className={`
                      w-full pl-14
                      md:pl-0 md:w-[45%]
                      ${isEven ? 'md:mr-auto md:ml-0' : 'md:ml-auto md:mr-0'}
                    `}
                  >
                    <div className="bg-[#0a0d14] border border-white/5 rounded-2xl p-5 md:p-8 hover:border-white/10 transition-colors">
                      <p className="text-[10px] font-bold text-primary uppercase tracking-widest mb-1.5 font-mono">
                        {phase.phase}
                      </p>
                      <h3 className="text-xl md:text-2xl font-bold text-white mb-4 md:mb-6">
                        {phase.title}
                      </h3>

                      <ul className="space-y-2.5 mb-6 md:mb-8">
                        {phase.items.map((item, idx) => (
                          <li key={idx} className="flex items-start text-sm text-gray-400 leading-relaxed">
                            <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 mr-3 flex-shrink-0" />
                            {item}
                          </li>
                        ))}
                      </ul>

                      <div className="flex justify-end">
                        <span className={`inline-flex items-center gap-1 px-3 py-1 text-xs font-semibold rounded-full border ${phase.statusColor}`}>
                          {phase.status === 'Completed' && <Check className="w-3 h-3" />}
                          {phase.status === 'In Progress' && <Flame className="w-3 h-3" />}
                          {phase.status}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}