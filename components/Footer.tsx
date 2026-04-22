"use client";

import Link from "next/link"; 
import Image from "next/image";

export default function Footer() {
  return (
    <footer className="bg-[#05080f] border-t border-white/10 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 mb-24">
          
          {/* Main Info Column */}
          <div className="md:col-span-4 lg:col-span-5">
            <Link href="/" className="flex items-center space-x-3 mb-6">
              <img src="/resources/logo/logo.svg" alt="WikaEX" className="w-40 h-10 object-contain" />
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed mb-12 max-w-sm">
              The Iraqi Cryptocurrency — A decentralized peer-to-peer digital currency built for the future.
            </p>

            <div>
              <h3 className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-4">
                TECHNICAL
              </h3>
              <ul className="text-gray-400 text-sm space-y-3 font-mono">
                <li><span className="text-gray-500">Node:</span> WKXd v1.14.99</li>
                <li><span className="text-gray-500">P2P:</span> 18777</li>
                <li><span className="text-gray-500">RPC:</span> 18776</li>
                <li>seed.WIKAEX.com</li>
              </ul>
            </div>
          </div>
          
          {/* Links Columns */}
          <div className="md:col-span-8 lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-8">
            <div>
              <h3 className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-6">
                NETWORK
              </h3>
              <ul className="text-gray-400 text-sm font-medium space-y-4">
                <li><Link href="#" className="hover:text-primary transition-colors">Block Explorer</Link></li>
                <li><Link href="#" className="hover:text-primary transition-colors">Specifications</Link></li>
                <li><Link href="#" className="hover:text-primary transition-colors">Whitepaper</Link></li>
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-6">
                RESOURCES
              </h3>
              <ul className="text-gray-400 text-sm font-medium space-y-4">
                <li><Link href="#" className="hover:text-primary transition-colors">GitHub — Open Source</Link></li>
                <li><Link href="#" className="hover:text-primary transition-colors">Telegram — @WIKAEX.com</Link></li>
                <li><Link href="#" className="hover:text-primary transition-colors">Twitter/X — @WIKAEX.com</Link></li>
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-6">
                DOWNLOAD
              </h3>
              <ul className="text-gray-400 text-sm font-medium space-y-4">
                <li><Link href="#" className="hover:text-primary transition-colors flex items-center">⬇ Windows Node (WKXd.exe)</Link></li>
                <li><Link href="#" className="hover:text-primary transition-colors flex items-center">⬇ Linux Node (WKXd)</Link></li>
                <li><Link href="#" className="hover:text-primary transition-colors">Setup Guide</Link></li>
              </ul>
            </div>
          </div>

        </div>

        {/* Bottom Footer row */}
        <div className="flex flex-col md:flex-row justify-between items-center text-xs text-gray-600">
          <span className="mb-4 md:mb-0">
            © 2026 WIKAEX Project — The Iraqi Cryptocurrency IQ
          </span>
          <div className="font-mono">
            Genesis: 00000a7d3416eb36...afb77e
          </div>
        </div>
      </div>
    </footer>
  );
}
