"use client";

import React from "react";
import Link from "next/link";
import { X, ArrowRight } from "lucide-react";

interface MobileSidebarProps {
  open: boolean;
  onClose: () => void;
  activePath: string;
}

export default function MobileSidebar({ open, onClose, activePath }: MobileSidebarProps) {
  const links = [
    { label: "Home", href: "/" },
    { label: "About Us", href: "/about" },
    { label: "Packages", href: "/packages" },
    { label: "Gallery", href: "/gallery" },
    { label: "Destinations", href: "/destinations" },
    { label: "Contact Us", href: "/contact" },
  ];

  return (
    <div
      className={`lg:hidden fixed inset-0 z-[60] transition-all duration-300 ease-in-out ${
        open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
      }`}
      aria-hidden={!open}
    >
      {/* Backdrop */}
      <div
        onClick={onClose}
        className="absolute inset-0 bg-black/70 backdrop-blur-sm"
      />

      {/* Full-screen Slide-in Panel */}
      <div
        className={`relative ml-auto w-full h-full bg-[#070d08]/95 backdrop-blur-xl text-white flex flex-col justify-between p-6 sm:p-10 transition-transform duration-300 ease-out ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Top Bar: Logo & Close */}
        <div className="flex items-center justify-between">
          <Link href="/" onClick={onClose} className="flex flex-col">
            <span className="text-2xl font-black tracking-tight text-white flex items-center">
              Wildlife
              <span className="inline-block w-2.5 h-2.5 rounded-full bg-[#38d430] ml-1.5 shadow-[0_0_10px_#38d430]" />
            </span>
            <span className="text-[10px] tracking-[0.28em] uppercase font-bold text-[#38d430] -mt-1">
              Journey
            </span>
          </Link>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close navigation"
            className="w-10 h-10 rounded-full bg-white/10 border border-white/15 flex items-center justify-center text-white hover:bg-[#38d430] hover:text-black transition-colors cursor-pointer"
          >
            <X size={20} />
          </button>
        </div>

        {/* Navigation Links */}
        <nav className="flex flex-col space-y-5 my-auto">
          {links.map((link) => {
            const isActive = activePath === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={onClose}
                className={`text-2xl sm:text-3xl font-black tracking-tight transition-colors ${
                  isActive ? "text-[#38d430]" : "text-white/85 hover:text-white"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Bottom CTA */}
        <div className="pt-6 border-t border-white/10">
          <Link
            href="/packages"
            onClick={onClose}
            className="w-full bg-[#78cf30] hover:bg-[#68bd26] text-black text-sm font-bold py-4 rounded-full flex items-center justify-center space-x-2.5 shadow-lg transition-colors"
          >
            <span>Book Now</span>
            <ArrowRight size={16} strokeWidth={2.5} />
          </Link>
        </div>
      </div>
    </div>
  );
}
