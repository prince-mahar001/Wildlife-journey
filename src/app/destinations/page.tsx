"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, ArrowRight, MapPin, Phone, Mail } from "lucide-react";

export default function DestinationsPage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const destinations = [
    {
      name: "Rwanda",
      tagline: "Land of a Thousand Hills",
      bestTime: "June – September, December – February",
      desc: "Home to Volcanoes National Park, Nyungwe Forest's canopy walkway, and Akagera's Big 5 savannahs. Experience world-class gorilla trekking just a scenic drive from Kigali.",
      image: "https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?auto=format&fit=crop&w=1000&q=85",
    },
    {
      name: "Uganda",
      tagline: "The Pearl of Africa",
      bestTime: "June – August, December – February",
      desc: "Explore the ancient Bwindi Impenetrable Forest, home to nearly half of the world's mountain gorillas, alongside Queen Elizabeth National Park and Murchison Falls.",
      image: "https://images.unsplash.com/photo-1540573133985-87b6da6d54a9?auto=format&fit=crop&w=1000&q=85",
    },
    {
      name: "Kenya",
      tagline: "Iconic Savannah & Great Migration",
      bestTime: "July – October (Migration Season)",
      desc: "Witness the breathtaking wildebeest migration across the Masai Mara, photograph elephants beneath Mount Kilimanjaro in Amboseli, and stay in luxury tented camps.",
      image: "https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=1000&q=85",
    },
  ];

  return (
    <div className="min-h-screen bg-white font-sans text-gray-800 antialiased selection:bg-[#72c02c] selection:text-white animate-page-enter">
      <header className="relative w-full bg-[#040804] text-white overflow-hidden pb-20 pt-24">
        <div className="absolute inset-0 z-0 pointer-events-none">
          <img
            src="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1800&q=85"
            alt="East African Destinations"
            className="w-full h-full object-cover object-center opacity-40 filter brightness-75"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#040804]/95 via-[#040804]/75 to-[#040804]/60" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#040804] via-transparent to-black/50" />
        </div>

        <nav
          className={`fixed top-0 left-0 right-0 z-50 w-full px-6 sm:px-10 lg:px-14 h-20 flex items-center justify-between transition-all duration-300 ${
            scrolled
              ? "bg-[#040804]/75 backdrop-blur-xl border-b border-white/10 shadow-lg"
              : "bg-transparent border-b border-transparent"
          }`}
        >
          <Link href="/" className="flex flex-col group">
            <span className="text-2xl sm:text-[26px] font-black tracking-tight text-white flex items-center">
              Wildlife
              <span className="inline-block w-2.5 h-2.5 rounded-full bg-[#38d430] ml-1.5 shadow-[0_0_10px_#38d430]" />
            </span>
            <span className="text-[10px] tracking-[0.28em] uppercase font-bold text-[#38d430] -mt-1 group-hover:text-white transition-colors">
              Journey
            </span>
          </Link>

          <div className="hidden lg:flex items-center space-x-8 text-[13px] font-semibold tracking-wide whitespace-nowrap">
            <Link href="/" className="text-gray-300 hover:text-white transition-colors">Home</Link>
            <Link href="/about" className="text-gray-300 hover:text-white transition-colors">About Us</Link>
            <Link href="/packages" className="text-gray-300 hover:text-white transition-colors">Packages</Link>
            <Link href="/gallery" className="text-gray-300 hover:text-white transition-colors">Gallery</Link>
            <div className="relative py-1">
              <Link href="/destinations" className="text-white hover:text-[#38d430] transition-colors">Destinations</Link>
              <span className="absolute bottom-0 left-0 right-0 h-[2.5px] bg-[#38d430] rounded-full" />
            </div>
            <Link href="/contact" className="text-gray-300 hover:text-white transition-colors">Contact Us</Link>
          </div>

          <div className="hidden md:flex items-center shrink-0">
            <Link
              href="/packages"
              className="bg-white hover:bg-gray-100 text-gray-900 text-xs font-bold px-5 py-2.5 rounded-full flex items-center space-x-2.5 shadow-md hover:shadow-lg transition-all duration-200 whitespace-nowrap"
            >
              <span>Book Now</span>
              <span className="w-5 h-5 rounded-full bg-[#1b3b1c] text-white flex items-center justify-center">
                <ArrowRight size={11} strokeWidth={2.5} />
              </span>
            </Link>
          </div>

          <div className="md:hidden">
            <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="text-gray-200 hover:text-white p-1" aria-label="Toggle menu">
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </nav>

        {mobileMenuOpen && (
          <div className="md:hidden relative z-40 bg-black/95 backdrop-blur-md border-b border-white/10 px-6 py-5 space-y-4 text-sm font-medium">
            <Link href="/" onClick={() => setMobileMenuOpen(false)} className="block text-gray-300">Home</Link>
            <Link href="/about" onClick={() => setMobileMenuOpen(false)} className="block text-gray-300">About Us</Link>
            <Link href="/packages" onClick={() => setMobileMenuOpen(false)} className="block text-gray-300">Packages</Link>
            <Link href="/gallery" onClick={() => setMobileMenuOpen(false)} className="block text-gray-300">Gallery</Link>
            <Link href="/destinations" onClick={() => setMobileMenuOpen(false)} className="block text-[#38d430]">Destinations</Link>
            <Link href="/contact" onClick={() => setMobileMenuOpen(false)} className="block text-gray-300">Contact Us</Link>
          </div>
        )}

        <div className="relative z-20 max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14 pt-12 pb-6">
          <div className="max-w-3xl space-y-5">
            <div className="inline-flex items-center space-x-2.5 bg-black/45 border border-white/15 px-3.5 py-1.5 rounded-full backdrop-blur-md">
              <span className="w-2 h-2 rounded-full bg-[#38d430]" />
              <span className="text-[10px] font-bold tracking-[0.18em] text-gray-200 uppercase">
                Top Destinations
              </span>
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-[54px] font-black text-white leading-[1.1] tracking-tight">
              Explore East Africa&apos;s <span className="italic text-[#48db3b]">Iconic</span> Parks
            </h1>
            <p className="text-gray-300 text-sm sm:text-base leading-relaxed max-w-2xl">
              From misty mountain rainforests to endless golden savannahs, discover our premier safari destinations.
            </p>
          </div>
        </div>
      </header>

      <section className="py-16 sm:py-24 max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {destinations.map((dest, idx) => (
            <div key={idx} className="bg-white rounded-3xl overflow-hidden shadow-md hover:shadow-2xl border border-gray-100 transition-all duration-300 group flex flex-col">
              <div className="relative h-64 w-full overflow-hidden bg-gray-100">
                <img
                  src={dest.image}
                  alt={dest.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-5 flex items-center space-x-2">
                  <MapPin size={15} className="text-[#78cf30]" />
                  <span className="text-xs font-bold text-white uppercase tracking-wider">{dest.tagline}</span>
                </div>
              </div>
              <div className="p-6 flex-1 flex flex-col justify-between space-y-5">
                <div>
                  <h2 className="text-2xl font-black text-gray-900">{dest.name}</h2>
                  <p className="text-xs text-emerald-700 font-semibold mt-1">Best Time: {dest.bestTime}</p>
                  <p className="text-sm text-gray-600 mt-3 leading-relaxed">{dest.desc}</p>
                </div>
                <Link
                  href="/packages"
                  className="inline-flex items-center justify-center space-x-2 bg-[#78cf30] hover:bg-[#68bd26] text-black text-xs font-bold px-5 py-3 rounded-full transition-colors shadow-sm w-fit"
                >
                  <span>Explore {dest.name} Packages</span>
                  <ArrowRight size={14} strokeWidth={2.5} />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      <footer className="relative bg-[#070d08] text-white pt-16 pb-8 overflow-hidden border-t border-white/10">
        <div className="relative z-10 max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14">
          <div className="bg-gradient-to-r from-[#132616] to-[#0d190f] border border-white/10 rounded-3xl p-6 sm:p-8 mb-14 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-widest text-[#38d430]">
                Start Your Adventure
              </span>
              <h3 className="text-xl sm:text-2xl font-black text-white mt-1">
                Ready for Your Wild Expedition in Rwanda?
              </h3>
              <p className="text-xs sm:text-sm text-gray-400 mt-1">
                Book official gorilla permits and bespoke luxury safaris with local experts.
              </p>
            </div>
            <Link
              href="/packages"
              className="bg-[#78cf30] hover:bg-[#68bd26] text-black text-xs font-bold px-6 py-3 rounded-full inline-flex items-center space-x-2.5 shadow-lg transition-all duration-200 shrink-0"
            >
              <span>Explore Packages</span>
              <ArrowRight size={14} strokeWidth={2.5} />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/10">
            <div className="md:col-span-4 space-y-4">
              <div className="flex flex-col">
                <span className="text-2xl font-black tracking-tight text-white flex items-center">
                  Wildlife
                  <span className="inline-block w-2.5 h-2.5 rounded-full bg-[#38d430] ml-1.5"></span>
                </span>
                <span className="text-[10px] tracking-[0.28em] uppercase font-bold text-[#38d430] -mt-1">
                  Journey
                </span>
              </div>
              <p className="text-xs text-gray-400 leading-relaxed max-w-sm">
                Premier wildlife travel agency offering ethical gorilla trekking and bespoke
                African safaris in Rwanda, Uganda, and Kenya.
              </p>
            </div>

            <div className="md:col-span-3 space-y-4">
              <h4 className="text-xs font-bold uppercase tracking-wider text-[#38d430]">Contact</h4>
              <ul className="space-y-3 text-xs text-gray-400">
                <li className="flex items-start space-x-2.5">
                  <MapPin size={14} className="text-[#38d430] shrink-0 mt-0.5" />
                  <span>KN 4 Ave, Kigali, Rwanda</span>
                </li>
                <li className="flex items-center space-x-2.5">
                  <Phone size={14} className="text-[#38d430] shrink-0" />
                  <span>+250 788 123 456</span>
                </li>
                <li className="flex items-center space-x-2.5">
                  <Mail size={14} className="text-[#38d430] shrink-0" />
                  <span>info@wildlifejourney.rw</span>
                </li>
              </ul>
            </div>

            <div className="md:col-span-2 space-y-4">
              <h4 className="text-xs font-bold uppercase tracking-wider text-[#38d430]">Quick Links</h4>
              <ul className="space-y-2.5 text-xs text-gray-400">
                <li><Link href="/about" className="hover:text-[#38d430] transition">About Us</Link></li>
                <li><Link href="/packages" className="hover:text-[#38d430] transition">Tour Packages</Link></li>
                <li><Link href="/destinations" className="hover:text-[#38d430] transition">Destinations</Link></li>
                <li><Link href="/contact" className="hover:text-[#38d430] transition">Contact Us</Link></li>
              </ul>
            </div>

            <div className="md:col-span-3 space-y-4">
              <h4 className="text-xs font-bold uppercase tracking-wider text-[#38d430]">Newsletter</h4>
              <p className="text-xs text-gray-400 leading-relaxed">
                Subscribe for exclusive gorilla permit updates and seasonal safari offers.
              </p>
              <form onSubmit={(e) => e.preventDefault()} className="flex items-center bg-white/5 border border-white/15 rounded-full p-1">
                <input
                  type="email"
                  placeholder="Your email address"
                  className="bg-transparent text-white placeholder-gray-400 text-xs px-3.5 py-2 focus:outline-none w-full"
                />
                <button
                  type="submit"
                  aria-label="Submit newsletter"
                  className="bg-[#78cf30] hover:bg-[#68bd26] text-black p-2.5 rounded-full transition font-bold shrink-0"
                >
                  <ArrowRight size={14} strokeWidth={2.5} />
                </button>
              </form>
            </div>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-gray-500">
            <p>&copy; 2026 Wildlife Journey Rwanda. All rights reserved.</p>
            <p>
              Design &amp; Developed By{" "}
              <a href="https://preettech.com" target="_blank" rel="noopener noreferrer" className="text-[#38d430] hover:text-white font-semibold transition-colors">
                Preet Tech
              </a>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
