"use client";

import { Search, FileText } from "lucide-react";

export default function CTA() {
  return (
    <section className="pt-24 pb-24  bg-background   flex flex-col items-center relative overflow-hidden">
     

      <div className="w-full max-w-5xl px-4 relative z-10">
        <div className="bg-[#0a0d14] border border-white/5 rounded-[2.5rem] p-12 md:p-20 flex flex-col items-center text-center relative overflow-hidden shadow-2xl">
          {/* Subtle Grid effect inside card - CSS trick */}
          <div className="absolute inset-0 opacity-[0.03] bg-[linear-gradient(to_right,#808080_1px,transparent_1px),linear-gradient(to_bottom,#808080_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none"></div>

          <h2 className="text-4xl md:text-5xl font-black text-white mb-6 tracking-tight relative z-10">
            Ready to Join the<br />WIKAEX Network?
          </h2>
          <p className="text-gray-400 text-lg mb-10 max-w-xl mx-auto relative z-10 leading-relaxed">
            Download the node, start mining, and become part of Iraq's first decentralized cryptocurrency network.
          </p>

          <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4 relative z-10">
            <a href="#" className="inline-flex justify-center items-center py-3.5 px-8 text-sm font-semibold text-white rounded-xl bg-primary hover:brightness-110 transition-all shadow-[0_0_20px_rgba(12,168,185,0.3)] hover:shadow-[0_0_30px_rgba(12,168,185,0.5)]">
              <Search className="mr-2" size={18} strokeWidth={2.5} />
              Explore Network
            </a>
            <a href="#" className="inline-flex justify-center items-center py-3.5 px-8 text-sm font-semibold text-gray-300 rounded-xl border border-white/10 hover:bg-white/5 hover:text-white transition-all">
              <FileText className="mr-2 text-gray-400" size={18} strokeWidth={2.5} />
              Read Whitepaper
            </a>
          </div>
        </div>
      </div>

    </section>
  );
}
