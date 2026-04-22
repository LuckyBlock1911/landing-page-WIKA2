"use client";

import { Box, ArrowRight, RefreshCcw } from "lucide-react";

export default function LiveActivity() {
  const blocks = [
    { height: "4402", hash: "06f7060ab4...9d4c60", time: "8m ago", txs: 1 },
    { height: "4401", hash: "107891c6b2...1cd417", time: "8m ago", txs: 1 },
    { height: "4400", hash: "430eb19473...040300", time: "9m ago", txs: 1 },
    { height: "4399", hash: "76b1fccc6d...ff0d6a", time: "9m ago", txs: 1 },
    { height: "4398", hash: "9e5eb4155d...7259f8", time: "9m ago", txs: 1 },
    { height: "4397", hash: "da0dd3c483...02c066", time: "9m ago", txs: 1 },
  ];

  const transactions = [
    { hash: "6a3cc5d28d3e...671d0d", cfs: 10, amount: "+50.00 WKX" },
    { hash: "9f522f82904c...18089b", cfs: 9, amount: "+50.00 WKX" },
    { hash: "25hda5de84cd...9712a7", cfs: 8, amount: "+50.00 WKX" },
    { hash: "e4afa6907b1d...af48ce", cfs: 7, amount: "+50.00 WKX" },
    { hash: "7dd3d330fb9b...eb568d", cfs: 6, amount: "+50.00 WKX" },
    { hash: "8fa89a20f057...c6b92a", cfs: 5, amount: "+50.00 WKX" },
  ];

  return (
    <section className="py-24 bg-[#0D1117] border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 w-full">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <div>
            <p className="text-primary text-xs font-bold tracking-[0.2em] uppercase mb-4 flex items-center">
              <span className="w-6 h-[2px] bg-primary mr-3"></span>
              LIVE NETWORK
            </p>
            <h2 className="text-3xl md:text-5xl font-black text-white tracking-tight">Latest Activity</h2>
          </div>
          <div className="mt-6 md:mt-0">
            <a href="#" className="inline-flex items-center py-2 px-5 text-sm font-semibold text-gray-300 rounded-xl border border-white/10 hover:bg-white/5 hover:text-white transition-colors">
              View Full Explorer <ArrowRight className="ml-2" size={16} />
            </a>
          </div>
        </div>

        {/* Two Columns */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          
          {/* Latest Blocks */}
          <div className="bg-[#0a0d14] border border-white/5 rounded-2xl overflow-hidden flex flex-col">
            <div className="p-5 border-b border-white/5 flex items-center justify-between bg-white/[0.01]">
              <div className="flex items-center text-gray-300 font-semibold text-sm">
                <Box className="mr-3 text-gray-500" size={18} />
                Latest Blocks
              </div>
              <a href="#" className="text-primary text-xs font-medium hover:underline flex items-center">
                View all &rarr;
              </a>
            </div>
            <div className="flex flex-col p-2">
              {blocks.map((block, i) => (
                <div key={i} className="flex items-center justify-between p-4 hover:bg-white/[0.02] rounded-xl transition-colors">
                  <div className="flex items-center space-x-4">
                    <div className="w-10 h-10 rounded-lg bg-[#ffffff05] border border-white/5 flex items-center justify-center text-gray-400">
                      <Box size={18} />
                    </div>
                    <div>
                      <a href="#" className="text-primary font-mono text-sm hover:underline block mb-1">#{block.height}</a>
                      <span className="text-xs text-gray-500 font-mono block">{block.hash}</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="text-gray-400 text-xs block mb-1">{block.time}</span>
                    <span className="text-primary text-xs bg-primary/10 px-2 py-0.5 rounded block">{block.txs} txs</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Latest Transactions */}
          <div className="bg-[#0a0d14] border border-white/5 rounded-2xl overflow-hidden flex flex-col">
            <div className="p-5 border-b border-white/5 flex items-center justify-between bg-white/[0.01]">
              <div className="flex items-center text-gray-300 font-semibold text-sm">
                <RefreshCcw className="mr-3 text-gray-500" size={18} />
                Latest Transactions
              </div>
              <a href="#" className="text-primary text-xs font-medium hover:underline flex items-center">
                View all &rarr;
              </a>
            </div>
            <div className="flex flex-col p-2">
              {transactions.map((tx, i) => (
                <div key={i} className="flex items-center justify-between p-4 hover:bg-white/[0.02] rounded-xl transition-colors">
                  <div className="flex items-center space-x-4">
                    <div className="w-10 h-10 rounded-lg bg-[#ffffff05] border border-white/5 flex items-center justify-center text-primary/70">
                      <RefreshCcw size={18} />
                    </div>
                    <div>
                      <a href="#" className="text-primary font-mono text-sm hover:underline block mb-1">{tx.hash}</a>
                      <span className="text-xs text-gray-500 flex items-center">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#10b981] mr-1.5"></span>
                        {tx.cfs} confirmations
                      </span>
                    </div>
                  </div>
                  <div className="text-right flex items-center">
                    <span className="text-[#10b981] font-mono text-sm font-semibold">{tx.amount}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
