"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  MapPin,
  Phone,
  Mail,
  Menu,
  X,
  ArrowRight,
  ShieldCheck,
  Award,
  Users,
  Leaf,
  Compass,
  HeartHandshake,
} from "lucide-react";

export default function AboutPage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const values = [
    {
      icon: ShieldCheck,
      title: "Official Permit Partner",
      desc: "Direct, guaranteed gorilla and golden monkey trekking permits secured through the Rwanda Development Board (RDB) and UWA.",
    },
    {
      icon: Compass,
      title: "Expert Native Trackers",
      desc: "Our guides have over 15 years of field experience tracking habituated gorilla families across Volcanoes and Bwindi.",
    },
    {
      icon: Leaf,
      title: "Conservation First",
      desc: "Every expedition directly funds habitat protection, anti-poaching patrols, and community-led eco-tourism initiatives.",
    },
    {
      icon: HeartHandshake,
      title: "Tailored Luxury & Care",
      desc: "Private 4x4 safari cruisers, handpicked eco-lodges, and 24/7 on-ground concierge support from arrival to departure.",
    },
  ];

  return (
    <div className="min-h-screen bg-white font-sans text-gray-800 antialiased selection:bg-[#72c02c] selection:text-white animate-page-enter">
      {/* =========================================================================
          HEADER & HERO BANNER
      ========================================================================= */}
      <header className="relative w-full bg-[#040804] text-white overflow-hidden pb-20 pt-24">
        <div className="absolute inset-0 z-0 pointer-events-none">
          <img
            src="https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=1800&q=85"
            alt="East African Savannah"
            className="w-full h-full object-cover object-center opacity-40 filter brightness-75"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#040804]/95 via-[#040804]/75 to-[#040804]/60" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#040804] via-transparent to-black/50" />
        </div>

        {/* Sticky Navbar */}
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
            <Link href="/" className="text-gray-300 hover:text-white transition-colors">
              Home
            </Link>
            <div className="relative py-1">
              <Link href="/about" className="text-white hover:text-[#38d430] transition-colors">
                About Us
              </Link>
              <span className="absolute bottom-0 left-0 right-0 h-[2.5px] bg-[#38d430] rounded-full" />
            </div>
            <Link href="/packages" className="text-gray-300 hover:text-white transition-colors">
              Packages
            </Link>
            <Link href="/gallery" className="text-gray-300 hover:text-white transition-colors">
              Gallery
            </Link>
            <Link href="/destinations" className="text-gray-300 hover:text-white transition-colors">
              Destinations
            </Link>
            <Link href="/contact" className="text-gray-300 hover:text-white transition-colors">
              Contact Us
            </Link>
          </div>

          <div className="hidden md:flex items-center shrink-0">
            <Link
              href="/#experiences"
              className="bg-white hover:bg-gray-100 text-gray-900 text-xs font-bold px-5 py-2.5 rounded-full flex items-center space-x-2.5 shadow-md hover:shadow-lg transition-all duration-200 whitespace-nowrap"
            >
              <span>Book Now</span>
              <span className="w-5 h-5 rounded-full bg-[#1b3b1c] text-white flex items-center justify-center">
                <ArrowRight size={11} strokeWidth={2.5} />
              </span>
            </Link>
          </div>

          <div className="md:hidden">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="text-gray-200 hover:text-white p-1"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </nav>

        {mobileMenuOpen && (
          <div className="md:hidden relative z-40 bg-black/95 backdrop-blur-md border-b border-white/10 px-6 py-5 space-y-4 text-sm font-medium">
            <Link href="/" onClick={() => setMobileMenuOpen(false)} className="block text-gray-300">Home</Link>
            <Link href="/about" onClick={() => setMobileMenuOpen(false)} className="block text-[#38d430]">About Us</Link>
            <Link href="/#experiences" onClick={() => setMobileMenuOpen(false)} className="block text-gray-300">Packages</Link>
            <Link href="/#gallery" onClick={() => setMobileMenuOpen(false)} className="block text-gray-300">Gallery</Link>
            <Link href="/#destinations" onClick={() => setMobileMenuOpen(false)} className="block text-gray-300">Destinations</Link>
            <Link href="/#contact" onClick={() => setMobileMenuOpen(false)} className="block text-gray-300">Contact Us</Link>
          </div>
        )}

        {/* Hero Title */}
        <div className="relative z-20 max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14 pt-12 pb-6">
          <div className="max-w-3xl space-y-5">
            <div className="inline-flex items-center space-x-2.5 bg-black/45 border border-white/15 px-3.5 py-1.5 rounded-full backdrop-blur-md">
              <span className="w-2 h-2 rounded-full bg-[#38d430]" />
              <span className="text-[10px] font-bold tracking-[0.18em] text-gray-200 uppercase">
                Our Story &amp; Mission
              </span>
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-[54px] font-black text-white leading-[1.1] tracking-tight">
              Crafting Ethical{" "}
              <span className="italic text-[#48db3b]">Wildlife</span>{" "}
              <br className="hidden sm:inline" />
              Journeys Since 2011
            </h1>
            <p className="text-gray-300 text-sm sm:text-base leading-relaxed max-w-2xl">
              Founded in Kigali, Wildlife Journey connects curious travelers with the untamed beauty
              of Rwanda, Uganda, and Kenya—while protecting endangered mountain gorillas and
              empowering local communities.
            </p>
          </div>
        </div>
      </header>

      {/* =========================================================================
          OUR STORY SPLIT SECTION
      ========================================================================= */}
      <section className="py-16 sm:py-24 max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <div className="lg:col-span-6 relative">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl aspect-[4/3] bg-gray-100">
              <img
                src="https://images.unsplash.com/photo-1564349683136-77e08dba1ef7?auto=format&fit=crop&w=1000&q=85"
                alt="Wildlife in East Africa"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
            </div>
          </div>

          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center space-x-2 bg-emerald-50 border border-emerald-200/80 px-3.5 py-1.5 rounded-full">
              <span className="w-2 h-2 rounded-full bg-[#38d430]" />
              <span className="text-[11px] font-bold text-emerald-800 tracking-widest uppercase">
                Who We Are
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-black text-gray-900 leading-tight tracking-tight">
              Rooted in Conservation, Driven by{" "}
              <span className="text-[#38d430]">Adventure</span>
            </h2>
            <p className="text-gray-600 text-sm sm:text-[15px] leading-relaxed">
              We believe a safari should do more than just show you wildlife—it should help preserve
              it. Our team of native Rwandan and Ugandan trackers, conservationists, and hospitality
              specialists design seamless itineraries that respect fragile ecosystems.
            </p>
            <p className="text-gray-600 text-sm sm:text-[15px] leading-relaxed">
              Whether you are trekking through the misty bamboo forests of Volcanoes National Park
              or watching the sunset over Akagera&apos;s savannahs, every detail is handled with care.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 pt-4 border-t border-gray-100">
              <div>
                <p className="text-2xl font-black text-gray-900">15+</p>
                <p className="text-xs text-gray-500 mt-0.5">Years Experience</p>
              </div>
              <div>
                <p className="text-2xl font-black text-gray-900">99%</p>
                <p className="text-xs text-gray-500 mt-0.5">Sighting Rate</p>
              </div>
              <div>
                <p className="text-2xl font-black text-gray-900">5,000+</p>
                <p className="text-xs text-gray-500 mt-0.5">Happy Travelers</p>
              </div>
              <div>
                <p className="text-2xl font-black text-gray-900">100%</p>
                <p className="text-xs text-gray-500 mt-0.5">Eco-Certified</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          WHY TRAVEL WITH US
      ========================================================================= */}
      <section className="py-16 sm:py-24 bg-gray-50/70">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14">
          <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
            <div className="inline-flex items-center space-x-2 bg-emerald-50 border border-emerald-200/80 px-3.5 py-1.5 rounded-full">
              <span className="w-2 h-2 rounded-full bg-[#38d430]" />
              <span className="text-[11px] font-bold text-emerald-800 tracking-widest uppercase">
                Why Choose Us
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-black text-gray-900 tracking-tight">
              The Wildlife Journey Difference
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={idx}
                  className="bg-white rounded-3xl p-6 border border-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
                >
                  <div className="w-12 h-12 rounded-2xl bg-emerald-50 border border-emerald-100 flex items-center justify-center text-[#38d430] mb-5">
                    <Icon size={24} />
                  </div>
                  <h3 className="text-base font-bold text-gray-900 mb-2">{item.title}</h3>
                  <p className="text-xs text-gray-500 leading-relaxed">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* =========================================================================
          FOOTER
      ========================================================================= */}
      <footer className="relative bg-[#070d08] text-white pt-16 pb-8 overflow-hidden border-t border-white/10">
        <div className="relative z-10 max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14">
          <div className="bg-gradient-to-r from-[#132616] to-[#0d190f] border border-white/10 rounded-3xl p-6 sm:p-8 mb-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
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
              href="/#experiences"
              className="bg-[#78cf30] hover:bg-[#68bd26] text-black text-xs font-bold px-6 py-3 rounded-full inline-flex items-center space-x-2.5 shadow-lg transition-all duration-200 shrink-0"
            >
              <span>Explore Packages</span>
              <ArrowRight size={14} strokeWidth={2.5} />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/10">
            {/* Col 1: Brand & Social */}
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
              <div className="flex items-center space-x-3 text-gray-400 pt-1">
                <a href="https://facebook.com" target="_blank" rel="noreferrer" aria-label="Facebook" className="w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-[#38d430] hover:text-black hover:border-[#38d430] transition">
                  <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                    <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
                  </svg>
                </a>
                <a href="https://instagram.com" target="_blank" rel="noreferrer" aria-label="Instagram" className="w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-[#38d430] hover:text-black hover:border-[#38d430] transition">
                  <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                  </svg>
                </a>
                <a href="https://youtube.com" target="_blank" rel="noreferrer" aria-label="YouTube" className="w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-[#38d430] hover:text-black hover:border-[#38d430] transition">
                  <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                  </svg>
                </a>
              </div>
            </div>

            {/* Col 2: Contact */}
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

            {/* Col 3: Quick Links */}
            <div className="md:col-span-2 space-y-4">
              <h4 className="text-xs font-bold uppercase tracking-wider text-[#38d430]">Quick Links</h4>
              <ul className="space-y-2.5 text-xs text-gray-400">
                <li><Link href="/about" className="hover:text-[#38d430] transition">About Us</Link></li>
                <li><Link href="/#experiences" className="hover:text-[#38d430] transition">Tour Packages</Link></li>
                <li><Link href="/#destinations" className="hover:text-[#38d430] transition">Destinations</Link></li>
                <li><Link href="/#tours-row" className="hover:text-[#38d430] transition">Book Permits</Link></li>
              </ul>
            </div>

            {/* Col 4: Newsletter */}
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
              <a
                href="https://preettech.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#38d430] hover:text-white font-semibold transition-colors"
              >
                Preet Tech
              </a>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
