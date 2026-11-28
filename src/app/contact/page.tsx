"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { MapPin, Phone, Mail, Menu, X, ArrowRight, CheckCircle2, Clock } from "lucide-react";

export default function ContactPage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="min-h-screen bg-white font-sans text-gray-800 antialiased selection:bg-[#72c02c] selection:text-white animate-page-enter">
      <header className="relative w-full bg-[#040804] text-white overflow-hidden pb-20 pt-24">
        <div className="absolute inset-0 z-0 pointer-events-none">
          <img
            src="https://images.unsplash.com/photo-1557050543-4d5f4e07ef46?auto=format&fit=crop&w=1800&q=85"
            alt="Contact Wildlife Journey"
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
            <Link href="/destinations" className="text-gray-300 hover:text-white transition-colors">Destinations</Link>
            <div className="relative py-1">
              <Link href="/contact" className="text-white hover:text-[#38d430] transition-colors">Contact Us</Link>
              <span className="absolute bottom-0 left-0 right-0 h-[2.5px] bg-[#38d430] rounded-full" />
            </div>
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
            <Link href="/destinations" onClick={() => setMobileMenuOpen(false)} className="block text-gray-300">Destinations</Link>
            <Link href="/contact" onClick={() => setMobileMenuOpen(false)} className="block text-[#38d430]">Contact Us</Link>
          </div>
        )}

        <div className="relative z-20 max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14 pt-12 pb-6">
          <div className="max-w-3xl space-y-5">
            <div className="inline-flex items-center space-x-2.5 bg-black/45 border border-white/15 px-3.5 py-1.5 rounded-full backdrop-blur-md">
              <span className="w-2 h-2 rounded-full bg-[#38d430]" />
              <span className="text-[10px] font-bold tracking-[0.18em] text-gray-200 uppercase">
                Get In Touch
              </span>
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-[54px] font-black text-white leading-[1.1] tracking-tight">
              Plan Your <span className="italic text-[#48db3b]">Wildlife</span> Safari
            </h1>
            <p className="text-gray-300 text-sm sm:text-base leading-relaxed max-w-2xl">
              Have questions about gorilla permits, custom itineraries, or group rates? Our Kigali-based travel team replies within 2 hours.
            </p>
          </div>
        </div>
      </header>

      <section className="py-16 sm:py-24 max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left Contact Info */}
          <div className="lg:col-span-5 space-y-6">
            <h2 className="text-3xl font-black text-gray-900">Contact Information</h2>
            <p className="text-sm text-gray-500 leading-relaxed">
              Reach out directly to our local specialists for permit availability, lodge recommendations, and bespoke East African tours.
            </p>

            <div className="space-y-4 pt-2">
              <div className="flex items-start space-x-4 p-4 rounded-2xl bg-gray-50 border border-gray-100">
                <div className="w-10 h-10 rounded-xl bg-emerald-50 text-[#38d430] flex items-center justify-center shrink-0">
                  <MapPin size={20} />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-gray-900 uppercase tracking-wider">Kigali Office</h4>
                  <p className="text-sm text-gray-600 mt-0.5">KN 4 Ave, Kigali, Rwanda</p>
                </div>
              </div>
              <div className="flex items-start space-x-4 p-4 rounded-2xl bg-gray-50 border border-gray-100">
                <div className="w-10 h-10 rounded-xl bg-emerald-50 text-[#38d430] flex items-center justify-center shrink-0">
                  <Phone size={20} />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-gray-900 uppercase tracking-wider">Phone / WhatsApp</h4>
                  <p className="text-sm text-gray-600 mt-0.5">+250 788 123 456</p>
                </div>
              </div>
              <div className="flex items-start space-x-4 p-4 rounded-2xl bg-gray-50 border border-gray-100">
                <div className="w-10 h-10 rounded-xl bg-emerald-50 text-[#38d430] flex items-center justify-center shrink-0">
                  <Mail size={20} />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-gray-900 uppercase tracking-wider">Email</h4>
                  <p className="text-sm text-gray-600 mt-0.5">info@wildlifejourney.rw</p>
                </div>
              </div>
              <div className="flex items-start space-x-4 p-4 rounded-2xl bg-gray-50 border border-gray-100">
                <div className="w-10 h-10 rounded-xl bg-emerald-50 text-[#38d430] flex items-center justify-center shrink-0">
                  <Clock size={20} />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-gray-900 uppercase tracking-wider">Hours</h4>
                  <p className="text-sm text-gray-600 mt-0.5">Mon – Sun: 7:00 AM – 9:00 PM (CAT)</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Form */}
          <div className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-10 shadow-xl border border-gray-100">
            {submitted ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-12 space-y-4">
                <div className="w-16 h-16 rounded-full bg-emerald-50 border border-emerald-200 flex items-center justify-center text-[#38d430]">
                  <CheckCircle2 size={36} />
                </div>
                <h3 className="text-2xl font-black text-gray-900">Message Sent!</h3>
                <p className="text-sm text-gray-500 max-w-md">
                  Thank you for contacting Wildlife Journey. Our safari specialist will get back to you within 2 hours.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="bg-[#78cf30] hover:bg-[#68bd26] text-black text-xs font-bold px-6 py-3 rounded-full transition cursor-pointer"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setSubmitted(true);
                }}
                className="space-y-5"
              >
                <h3 className="text-2xl font-black text-gray-900">Send Us an Inquiry</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-gray-700 mb-1.5">Full Name *</label>
                    <input type="text" required placeholder="John Doe" className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm focus:outline-none focus:border-[#38d430]" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-700 mb-1.5">Email Address *</label>
                    <input type="email" required placeholder="john@example.com" className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm focus:outline-none focus:border-[#38d430]" />
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-gray-700 mb-1.5">Phone / WhatsApp</label>
                    <input type="tel" placeholder="+91 98765 43210" className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm focus:outline-none focus:border-[#38d430]" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-700 mb-1.5">Interested Destination</label>
                    <select className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm focus:outline-none focus:border-[#38d430] bg-white">
                      <option>Rwanda (Volcanoes / Akagera)</option>
                      <option>Uganda (Bwindi / Queen Elizabeth)</option>
                      <option>Kenya (Masai Mara)</option>
                      <option>Multi-Country Circuit</option>
                    </select>
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1.5">Message *</label>
                  <textarea rows={4} required placeholder="Tell us about your travel dates, group size, and dream safari..." className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm focus:outline-none focus:border-[#38d430]" />
                </div>
                <button
                  type="submit"
                  className="bg-[#78cf30] hover:bg-[#68bd26] text-black text-xs font-bold px-8 py-3.5 rounded-full inline-flex items-center space-x-2 shadow-md transition cursor-pointer"
                >
                  <span>Send Inquiry</span>
                  <ArrowRight size={14} strokeWidth={2.5} />
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      <footer className="relative bg-[#070d08] text-white pt-16 pb-8 overflow-hidden border-t border-white/10">
        <div className="relative z-10 max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14">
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
                <li><Link href="/gallery" className="hover:text-[#38d430] transition">Gallery</Link></li>
                <li><Link href="/destinations" className="hover:text-[#38d430] transition">Destinations</Link></li>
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
