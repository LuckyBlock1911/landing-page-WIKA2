"use client";

import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useState } from "react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed w-full z-50 top-0 start-0 border-b border-white/10 bg-background/80 backdrop-blur-md">
      <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between p-4">
        <Link href="/" className="flex items-center space-x-2 rtl:space-x-reverse">
          <img src="/resources/logo/logo.svg" alt="Wikaex" className="w-40 h-10 object-contain" />
          
        </Link>
        <div className="flex md:order-2 space-x-3 md:space-x-0 rtl:space-x-reverse">
          <button type="button" className="text-white bg-primary hover:brightness-110 font-medium rounded-lg text-sm px-5 py-2.5 text-center shadow-[0_0_15px_rgba(12,168,185,0.3)] transition-all">Start Mining &rarr;</button>
          <button 
            type="button" 
            className="inline-flex items-center p-2 w-10 h-10 justify-center text-sm text-gray-400 rounded-lg md:hidden hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-gray-600" 
            onClick={() => setIsOpen(!isOpen)}
          >
            <span className="sr-only">Open main menu</span>
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
        <div className={`items-center justify-between ${isOpen ? 'flex' : 'hidden'} w-full md:flex md:w-auto md:order-1`} id="navbar-sticky">
          <ul className="flex flex-col p-4 md:p-0 mt-4 font-medium border border-white/10 rounded-lg bg-card/50 md:space-x-8 rtl:space-x-reverse md:flex-row md:mt-0 md:border-0 md:bg-transparent">
            <li>
              <Link href="#" className="block py-2 px-3 text-gray-300 hover:text-primary md:p-0" aria-current="page">Home</Link>
            </li>
            <li>
              <Link href="#" className="block py-2 px-3 text-gray-300 hover:text-primary md:p-0 transition-colors">About</Link>
            </li>
            <li>
              <Link href="#" className="block py-2 px-3 text-gray-300 hover:text-primary md:p-0 transition-colors">Explorer</Link>
            </li>
            <li>
              <Link href="#" className="block py-2 px-3 text-gray-300 hover:text-primary md:p-0 transition-colors">Contact</Link>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}
