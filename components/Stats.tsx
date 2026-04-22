"use client";

import { Activity } from "lucide-react";

export default function Stats() {
  const stats = [
    { label: "Current Price", value: "$0.0428" },
    { label: "Market Cap", value: "$42.8M" },
    { label: "24h Volume", value: "$1.2M" },
    { label: "Total Supply", value: "1,000,000,000" }
  ];

  const recentBlocks = [
    { height: 849201, time: "12s ago", txns: 142, size: "1.2 MB", miner: "WikaPool-Alpha" },
    { height: 849200, time: "45s ago", txns: 89, size: "0.8 MB", miner: "0x8F9...2eA1" },
    { height: 849199, time: "1m ago", txns: 205, size: "1.8 MB", miner: "WikaPool-Beta" },
    { height: 849198, time: "1m 30s ago", txns: 56, size: "0.5 MB", miner: "0x3A1...9cB4" },
  ];

  return (
    <section className="py-20 relative">
      <div className="absolute inset-0 bg-primary/5 clip-path-slant pointer-events-none"></div>
      <div className="max-w-7xl mx-auto px-4 relative z-10">
        <div className="flex items-center justify-center space-x-3 mb-12">
          <Activity className="text-primary" size={28} />
          <h2 className="text-3xl md:text-4xl font-bold text-white text-center">Live Network Details</h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
          {stats.map((stat, i) => (
            <div key={i} className="bg-[#0d1117] border border-white/10 rounded-xl p-6 text-center shadow-lg">
              <p className="text-gray-400 text-sm mb-2">{stat.label}</p>
              <p className="text-2xl lg:text-3xl font-bold text-white">{stat.value}</p>
            </div>
          ))}
        </div>

        <div className="bg-[#0d1117] border border-white/10 rounded-2xl overflow-hidden shadow-2xl">
          <div className="p-6 border-b border-white/5 bg-white/[0.02]">
            <h3 className="text-lg font-bold text-white">Latest Blocks</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm text-gray-400">
              <thead className="text-xs text-gray-500 uppercase bg-black/40">
                <tr>
                  <th scope="col" className="px-6 py-4">Block Height</th>
                  <th scope="col" className="px-6 py-4">Time</th>
                  <th scope="col" className="px-6 py-4">Transactions</th>
                  <th scope="col" className="px-6 py-4">Size</th>
                  <th scope="col" className="px-6 py-4">Miner/Pool</th>
                </tr>
              </thead>
              <tbody>
                {recentBlocks.map((block, i) => (
                  <tr key={i} className="border-b border-white/5 hover:bg-white/[0.02] transition-colors">
                    <td className="px-6 py-4 font-mono text-primary font-medium">#{block.height}</td>
                    <td className="px-6 py-4">{block.time}</td>
                    <td className="px-6 py-4">{block.txns}</td>
                    <td className="px-6 py-4">{block.size}</td>
                    <td className="px-6 py-4 font-mono text-xs">{block.miner}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
