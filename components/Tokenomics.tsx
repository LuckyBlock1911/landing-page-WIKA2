"use client";

export default function Tokenomics() {
  return (
    <section className="py-24 bg-background border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          
          {/* Left Text & Stats */}
          <div>
            <div className="mb-10">
              <p className="text-primary text-xs font-bold tracking-[0.2em] uppercase mb-4 flex items-center">
                <span className="w-6 h-[2px] bg-primary mr-3"></span>
                TOKENOMICS
              </p>
              <h2 className="text-4xl md:text-5xl font-black text-white mb-6 tracking-tight leading-tight">
                Designed for<br />Long-term Value
              </h2>
              <p className="text-gray-400 text-lg leading-relaxed max-w-md">
                WIKAEX follows a Bitcoin-inspired emission model — fixed supply, predictable issuance, and automatic halving events every ~145 days.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="bg-[#0a0d14] border border-white/5 rounded-xl p-6">
                <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-3">MAX SUPPLY</p>
                <p className="text-2xl font-mono font-bold text-primary">100M WKX</p>
              </div>
              <div className="bg-[#0a0d14] border border-white/5 rounded-xl p-6">
                <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-3">BLOCK REWARD</p>
                <p className="text-2xl font-mono font-bold text-[#0CA8B9]">50 WKX</p>
              </div>
              <div className="bg-[#0a0d14] border border-white/5 rounded-xl p-6">
                <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-3">HALVING INTERVAL</p>
                <p className="text-2xl font-mono font-bold text-orange-400">210,000</p>
              </div>
              <div className="bg-[#0a0d14] border border-white/5 rounded-xl p-6">
                <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-3">MINED SO FAR</p>
                <p className="text-2xl font-mono font-bold text-gray-200">220.1K</p>
              </div>
            </div>
          </div>

          {/* Right Table */}
          <div className="bg-[#0a0d14] border border-white/5 rounded-2xl overflow-hidden shadow-2xl">
            <div className="overflow-x-auto p-4 sm:p-8">
              <table className="w-full text-left text-sm whitespace-nowrap">
                <thead>
                  <tr className="text-[10px] text-gray-500 uppercase tracking-widest border-b border-white/5">
                    <th className="pb-4 font-semibold w-1/4">ERA</th>
                    <th className="pb-4 font-semibold w-1/4">BLOCKS</th>
                    <th className="pb-4 font-semibold w-1/4">REWARD</th>
                    <th className="pb-4 font-semibold w-1/4 text-right">TOTAL ISSUED</th>
                  </tr>
                </thead>
                <tbody className="text-gray-400 font-mono text-xs sm:text-sm">
                  <tr className="border-b border-white/5 text-primary">
                    <td className="py-5 font-bold">Era 1 &larr;</td>
                    <td className="py-5">0 - 210,000</td>
                    <td className="py-5">50 WKX</td>
                    <td className="py-5 text-right">10,500,000</td>
                  </tr>
                  <tr className="border-b border-white/5">
                    <td className="py-5">Era 2</td>
                    <td className="py-5">210,001 - 420,000</td>
                    <td className="py-5">25 WKX</td>
                    <td className="py-5 text-right">5,250,000</td>
                  </tr>
                  <tr className="border-b border-white/5">
                    <td className="py-5">Era 3</td>
                    <td className="py-5">420,001 - 630,000</td>
                    <td className="py-5">12.5 WKX</td>
                    <td className="py-5 text-right">2,625,000</td>
                  </tr>
                  <tr className="border-b border-white/5">
                    <td className="py-5">Era 4</td>
                    <td className="py-5">630,001 - 840,000</td>
                    <td className="py-5">6.25 WKX</td>
                    <td className="py-5 text-right">1,312,500</td>
                  </tr>
                  <tr>
                    <td className="py-5">...</td>
                    <td className="py-5">Continues</td>
                    <td className="py-5">Halves</td>
                    <td className="py-5 text-right">&rarr; 100M total</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
