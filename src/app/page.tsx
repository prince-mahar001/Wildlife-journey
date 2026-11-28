"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import MobileSidebar from "@/components/MobileSidebar";
import {
  MapPin,
  Phone,
  Mail,
  ChevronLeft,
  ChevronRight,
  Play,
  Star,
  CheckCircle2,
  Menu,
  X,
  ArrowRight,
  ShieldCheck,
  Compass,
  Award,
  Users,
  Mountain,
  PawPrint,
  Shield,
  Leaf,
  Mouse,
  ChevronDown,
} from "lucide-react";

export default function Home() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Verified 4 cards for the hero overlapping row
  const heroCards = [
    {
      title: "3 Days Trekking Rwanda",
      subtitle: "From ₹1,500",
      tag: "3 Days",
      image: "https://images.unsplash.com/photo-1540573133985-87b6da6d54a9?auto=format&fit=crop&w=600&q=80",
    },
    {
      title: "3 Days Trekking Uganda",
      subtitle: "From ₹1,350",
      tag: "3 Days",
      image: "https://images.unsplash.com/photo-1557050543-4d5f4e07ef46?auto=format&fit=crop&w=600&q=80",
    },
    {
      title: "3 Days Trekking Safari",
      subtitle: "From ₹1,200",
      tag: "3 Days",
      image: "https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=600&q=80",
    },
    {
      title: "6 Days Primates & Wildlife",
      subtitle: "From ₹2,800",
      tag: "6 Days",
      image: "https://images.unsplash.com/photo-1452570053594-1b985d6ea890?auto=format&fit=crop&w=600&q=80",
    },
  ];

  // Tour Packages (Section 3)
  const showcaseCards = [
    {
      title: "3 Days Trekking Rwanda",
      subtitle: "2,400+ booked",
      location: "Volcanoes National Park",
      duration: "3 Days / 2 Nights",
      price: "₹1,500",
      includes: "Gorilla Permit • 4x4 Jeep • Lodge",
      rating: "4.9",
      image: "https://images.unsplash.com/photo-1540573133985-87b6da6d54a9?auto=format&fit=crop&w=800&q=85",
    },
    {
      title: "3 Days Trekking Uganda",
      subtitle: "1,820+ booked",
      location: "Bwindi Impenetrable Forest",
      duration: "3 Days / 2 Nights",
      price: "₹1,350",
      includes: "Gorilla Permit • Guide • Meals",
      rating: "4.8",
      image: "https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?auto=format&fit=crop&w=800&q=85",
    },
    {
      title: "3 Days Wild Safari",
      subtitle: "2,110+ booked",
      location: "Akagera National Park",
      duration: "3 Days / 2 Nights",
      price: "₹1,200",
      includes: "Game Drives • Boat Cruise • Lodge",
      rating: "4.9",
      image: "https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=800&q=85",
    },
    {
      title: "6 Days Primates & Wildlife",
      subtitle: "3,490+ booked",
      location: "Rwanda & Uganda Circuit",
      duration: "6 Days / 5 Nights",
      price: "₹2,800",
      includes: "All Permits • Luxury Lodges • Transfers",
      rating: "5.0",
      image: "https://images.unsplash.com/photo-1557050543-4d5f4e07ef46?auto=format&fit=crop&w=800&q=85",
    },
  ];

  // Destinations Cards (Section 5)
  const destinations = [
    {
      name: "Uganda",
      desc: "Home to the misty Bwindi Impenetrable Forest and majestic mountain gorilla families.",
      image: "https://images.unsplash.com/photo-1544985399-633099951717?auto=format&fit=crop&w=600&q=80",
    },
    {
      name: "Rwanda",
      desc: "Land of a Thousand Hills, famous Volcanoes National Park, and luxury eco-lodges.",
      image: "https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?auto=format&fit=crop&w=600&q=80",
    },
    {
      name: "Kenya",
      desc: "Vast Masai Mara plains, the great wildebeest migration, and untamed African bush.",
      image: "https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=600&q=80",
    },
  ];

  // Testimonials (Section 6)
  const testimonials = [
    {
      name: "Sarah M.",
      verified: true,
      role: "Traveled from USA",
      text: "Standing just yards away from a silverback gorilla in Volcanoes National Park was the most surreal experience of my life. The team handled every detail flawlessly!",
    },
    {
      name: "David K.",
      verified: true,
      role: "Traveled from UK",
      text: "Unbelievable service, expert guides who knew every gorilla family by name, and seamless logistics. Worth every single penny and exceeded our high expectations.",
    },
    {
      name: "Elena R.",
      verified: true,
      role: "Traveled from Germany",
      text: "The safari combination of Rwanda trekking and savannah game drives was spectacular. Friendly guides, comfortable lodges, and lifelong memories made.",
    },
    {
      name: "Michael B.",
      verified: true,
      role: "Traveled from Canada",
      text: "From airport pickup in Kigali to deep in the rainforest, the guides were professional, knowledgeable, and caring. Can't recommend Wildlife Journey enough!",
    },
  ];

  // Top Attractions Gorilla Tours (Section 7)
  const topAttractions = [
    {
      title: "Gorilla Trekking",
      subtitle: "Daily official permits",
      image: "https://images.unsplash.com/photo-1564349683136-77e08dba1ef7?auto=format&fit=crop&w=600&q=80",
    },
    {
      title: "Golden Monkey Tour",
      subtitle: "Bamboo forest hikes",
      image: "https://images.unsplash.com/photo-1540573133985-87b6da6d54a9?auto=format&fit=crop&w=600&q=80",
    },
    {
      title: "Cultural Village",
      subtitle: "Traditional dance & lore",
      image: "https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?auto=format&fit=crop&w=600&q=80",
    },
    {
      title: "Elephant Tracking Safari",
      subtitle: "Akagera & Queen Elizabeth",
      image: "https://images.unsplash.com/photo-1557050543-4d5f4e07ef46?auto=format&fit=crop&w=600&q=80",
    },
    {
      title: "Canopy Walkway",
      subtitle: "Nyungwe Forest suspension",
      image: "https://images.unsplash.com/photo-1535083783855-76ae62b2914e?auto=format&fit=crop&w=300&q=80",
    },
    {
      title: "Savannah Game Drive",
      subtitle: "Big five game drives",
      image: "https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=300&q=80",
    },
    {
      title: "Volcanoes Climbing",
      subtitle: "Mt. Bisoke crater hike",
      image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=300&q=80",
    },
    {
      title: "Bird Watching Tours",
      subtitle: "Over 300 endemic species",
      image: "https://images.unsplash.com/photo-1452570053594-1b985d6ea890?auto=format&fit=crop&w=300&q=80",
    },
    {
      title: "Lake Kivu Excursion",
      subtitle: "Sunset boat cruise & islands",
      image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=300&q=80",
    },
  ];

  return (
    <div className="min-h-screen bg-white font-sans text-gray-800 antialiased selection:bg-[#72c02c] selection:text-white animate-page-enter">
      {/* =========================================================================
          SECTION 1: 100% EXACT HERO SECTION (FULL SCREEN 100vh / min-h-screen)
      ========================================================================= */}
      <header id="home" className="relative w-full bg-[#040804] text-white min-h-screen flex flex-col justify-between overflow-hidden pt-24">
        {/* Full Visual Background: Pure Native Video Only (Image completely removed) */}
        <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
          <video
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover object-center filter brightness-[0.80] contrast-[1.06]"
          >
            <source src="/videos/hero-tiger.mp4" type="video/mp4" />
          </video>
          {/* Subtle natural shading on left text area for razor-sharp typography contrast */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/45 to-transparent pointer-events-none" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-black/35 pointer-events-none" />
        </div>

        {/* Top Sticky Navbar */}
        <nav
          className={`fixed top-0 left-0 right-0 z-50 w-full px-6 sm:px-10 lg:px-14 h-20 flex items-center justify-between transition-all duration-300 ${
            scrolled
              ? "bg-[#040804]/75 backdrop-blur-xl border-b border-white/10 shadow-lg"
              : "bg-transparent border-b border-transparent"
          }`}
        >
          {/* Brand Logo: Wildlife Journey with lime green accent dot */}
          <div className="flex items-center">
            <a href="#home" className="flex flex-col group">
              <span className="text-2xl sm:text-[26px] font-black tracking-tight text-white flex items-center">
                Wildlife
                <span className="inline-block w-2.5 h-2.5 rounded-full bg-[#38d430] ml-1.5 shadow-[0_0_10px_#38d430]"></span>
              </span>
              <span className="text-[10px] tracking-[0.28em] uppercase font-bold text-[#38d430] -mt-1 group-hover:text-white transition-colors">
                Journey
              </span>
            </a>
          </div>

          {/* Center Navigation Links with active underline indicator on 'Home' */}
          <div className="hidden lg:flex items-center space-x-8 text-[13px] font-semibold tracking-wide whitespace-nowrap">
            <div className="relative py-1">
              <a href="#home" className="text-white hover:text-[#38d430] transition-colors">
                Home
              </a>
              <span className="absolute bottom-0 left-0 right-0 h-[2.5px] bg-[#38d430] rounded-full" />
            </div>
            <Link href="/about" className="text-gray-300 hover:text-white transition-colors">
              About Us
            </Link>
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

          {/* Book Now Button with circle arrow */}
          <div className="hidden md:flex items-center shrink-0">
            <a
              href="#experiences"
              className="bg-white hover:bg-gray-100 text-gray-900 text-xs font-bold px-5 py-2.5 rounded-full flex items-center space-x-2.5 shadow-md hover:shadow-lg transition-all duration-200 whitespace-nowrap"
            >
              <span>Book Now</span>
              <span className="w-5 h-5 rounded-full bg-[#1b3b1c] text-white flex items-center justify-center">
                <ArrowRight size={11} strokeWidth={2.5} />
              </span>
            </a>
          </div>

          {/* Mobile hamburger */}
          <div className="lg:hidden">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="text-gray-200 hover:text-white p-1"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </nav>

        <MobileSidebar
          open={mobileMenuOpen}
          onClose={() => setMobileMenuOpen(false)}
          activePath="/"
        />

        {/* Left Side Vertical Social Bar ("FOLLOW US" with line and YouTube, Instagram, Facebook icons) */}
        <div className="hidden xl:flex absolute left-8 top-1/2 -translate-y-1/2 z-20 flex-col items-center space-y-4 text-gray-400">
          <div className="w-[1px] h-14 bg-white/30" />
          <span className="text-[10px] tracking-[0.25em] uppercase font-mono rotate-180 [writing-mode:vertical-rl] text-gray-300 select-none">
            FOLLOW US
          </span>
          <div className="pt-2 flex flex-col space-y-3.5 text-gray-400">
            <a href="https://youtube.com" target="_blank" rel="noreferrer" aria-label="YouTube" className="hover:text-white transition">
              <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
              </svg>
            </a>
            <a href="https://instagram.com" target="_blank" rel="noreferrer" aria-label="Instagram" className="hover:text-white transition">
              <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
              </svg>
            </a>
            <a href="https://facebook.com" target="_blank" rel="noreferrer" aria-label="Facebook" className="hover:text-white transition">
              <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
              </svg>
            </a>
          </div>
        </div>

        {/* Hero Central Content */}
        <div className="relative z-20 max-w-[1400px] w-full mx-auto px-6 lg:px-12 pt-4 pb-20 my-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left Column: Heading, Subhead, Description & CTAs */}
            <div className="lg:col-span-7 xl:col-span-6 space-y-5 lg:pl-10">
              {/* Pill: WELCOME TO THE ULTIMATE WILD EXPEDITION */}
              <div className="inline-flex items-center space-x-2.5 bg-black/40 border border-white/10 px-3.5 py-1.5 rounded-full backdrop-blur-md">
                <div className="w-5 h-5 rounded-full bg-[#1e4620] flex items-center justify-center text-[#38d430]">
                  <Mountain size={11} strokeWidth={2.5} />
                </div>
                <span className="text-[10px] font-bold tracking-[0.18em] text-gray-200 uppercase">
                  Welcome to the ultimate wild expedition
                </span>
              </div>

              {/* Exact Main Headline with Brush Effect */}
              <div className="space-y-1">
                <h1 className="text-4xl sm:text-5xl lg:text-[54px] font-black text-white leading-[1.08] tracking-tight">
                  Discover the wild with
                </h1>
                <div className="relative inline-block">
                  <span className="text-4xl sm:text-5xl lg:text-[54px] font-black italic tracking-tight text-[#48db3b]">
                    Wildlife{" "}
                  </span>
                  <span className="text-4xl sm:text-5xl lg:text-[54px] font-black tracking-tight text-white">
                    Journey
                  </span>
                  {/* Green brush stroke underline under Wildlife */}
                  <div className="w-36 sm:w-44 h-1.5 bg-[#48db3b] rounded-full mt-0.5 opacity-90" />
                </div>
              </div>

              {/* Descriptive Body Text */}
              <p className="text-gray-300 text-xs sm:text-[13px] leading-relaxed max-w-lg font-normal pt-1">
                Immerse yourself in thrilling gorilla trekking and breathtaking wildlife encounters.
                Discover rare mountain gorillas in Volcanoes National Park, track golden monkeys,
                and explore untamed African wilderness.
              </p>

              {/* Action Buttons: Plan Your Safari (Green Pill with circle arrow) & Watch Experience */}
              <div className="flex flex-wrap items-center gap-5 pt-3">
                <a
                  href="#tours"
                  className="bg-[#78cf30] hover:bg-[#68bd26] text-black text-xs font-bold px-6 py-3 rounded-full flex items-center space-x-3 shadow-lg transition-all duration-200"
                >
                  <span>Plan Your Safari</span>
                  <span className="w-5 h-5 rounded-full bg-black text-[#78cf30] flex items-center justify-center">
                    <ArrowRight size={11} strokeWidth={3} />
                  </span>
                </a>

                {/* Watch Experience Video Modal Button */}
                <button
                  type="button"
                  className="flex items-center space-x-2.5 text-white hover:text-[#78cf30] transition text-xs font-semibold group cursor-pointer"
                >
                  <div className="w-9 h-9 rounded-full bg-black/60 border border-white/20 flex items-center justify-center group-hover:border-[#78cf30] group-hover:scale-105 transition">
                    <Play size={12} className="fill-white group-hover:fill-[#78cf30] ml-0.5" />
                  </div>
                  <span className="text-gray-200 group-hover:text-white text-xs">Watch Experience</span>
                </button>
              </div>

              {/* Trust Badges Row: Expert Guides | Safe & Responsible Travel | Unforgettable Experiences */}
              <div className="flex flex-wrap items-center gap-6 pt-5 text-[11px] text-gray-300 font-medium">
                <div className="flex items-center space-x-1.5">
                  <PawPrint size={14} className="text-[#78cf30]" />
                  <span>Expert Guides</span>
                </div>
                <div className="flex items-center space-x-1.5">
                  <Shield size={14} className="text-[#78cf30]" />
                  <span>Safe & Responsible Travel</span>
                </div>
                <div className="flex items-center space-x-1.5">
                  <Leaf size={14} className="text-[#78cf30]" />
                  <span>Unforgettable Experiences</span>
                </div>
              </div>
            </div>

            {/* Right Column: Volcanoes National Park Floating Badge (Moved down with increased height) */}
            <div className="lg:col-span-5 xl:col-span-6 flex justify-end lg:pr-4 pt-16 lg:pt-36 self-end">
              {/* Volcanoes National Park Glassmorphic Panorama Pill matching Image 2 */}
              <div className="relative group cursor-pointer overflow-hidden rounded-[26px] border border-[#528a55]/60 bg-black/60 backdrop-blur-xl shadow-[0_12px_40px_rgba(0,0,0,0.6)] w-full max-w-[420px] h-[92px] p-2 flex items-center justify-between hover:border-[#72c02c]/80 transition-all duration-300">
                {/* Embedded Volcano Panoramic Landscape covering right half with seamless gradient blend */}
                <div className="absolute right-0 top-0 bottom-0 w-3/5 overflow-hidden rounded-r-[24px]">
                  <img
                    src="/volcano-panorama.jpg"
                    alt="Volcanoes National Park Volcano Landscape"
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                  />
                  {/* Subtle blend gradient into dark background on the left */}
                  <div className="absolute inset-0 bg-gradient-to-r from-black/95 via-black/40 to-transparent" />
                </div>

                {/* Left Side: Pin Icon & Text */}
                <div className="relative z-10 flex items-center space-x-3.5 pl-3">
                  {/* Circular Location Pin with Green Ring */}
                  <div className="w-11 h-11 rounded-full bg-[#112413]/90 border border-[#48db3b]/80 flex items-center justify-center text-[#78cf30] shrink-0 shadow-[0_0_12px_rgba(72,219,59,0.25)]">
                    <MapPin size={20} className="fill-[#78cf30] text-black" />
                  </div>
                  <div className="min-w-0">
                    <h4 className="text-[14px] font-bold text-white tracking-wide leading-snug drop-shadow-sm">
                      Volcanoes National Park
                    </h4>
                    <p className="text-[12px] text-gray-300 font-medium">Rwanda</p>
                  </div>
                </div>

                {/* Right Side: Circular Glass Arrow Button over the volcano landscape */}
                <div className="relative z-10 pr-3">
                  <div className="w-10 h-10 rounded-full bg-black/55 backdrop-blur-md border border-white/30 flex items-center justify-center text-white group-hover:bg-[#78cf30] group-hover:text-black group-hover:border-[#78cf30] group-hover:scale-105 transition-all duration-300 shadow-lg">
                    <ArrowRight size={16} strokeWidth={2.5} />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Center Bottom: Scroll Down Pill with Mouse Icon */}
        <div className="absolute bottom-6 sm:bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-[1px] bg-white/20" />
            <a
              href="#tours-row"
              className="flex flex-col items-center text-gray-300 hover:text-white transition group"
            >
              <div className="w-5 h-8 rounded-full border border-white/40 flex items-start justify-center p-1 group-hover:border-white transition">
                <span className="w-1 h-1.5 rounded-full bg-[#38d430] animate-bounce" />
              </div>
              <span className="text-[9px] tracking-wider uppercase font-semibold text-gray-300 mt-1">
                Scroll Down
              </span>
            </a>
            <div className="w-12 h-[1px] bg-white/20" />
          </div>
        </div>
      </header>

      {/* =========================================================================
          HERO QUICK EXPEDITIONS STRIP (REDESIGNED FULL-WIDTH COMPACT CARDS)
      ========================================================================= */}
      <section id="tours-row" className="relative z-20 w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 mt-10 sm:mt-14 mb-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {heroCards.map((card, idx) => (
            <a
              key={idx}
              href="#experiences"
              className="bg-gray-50/80 hover:bg-white rounded-3xl p-3.5 border border-gray-200/70 hover:border-[#38d430]/60 shadow-sm hover:shadow-[0_14px_30px_rgba(0,0,0,0.08)] hover:-translate-y-1 transition-all duration-300 group flex items-center gap-4"
            >
              {/* Left Thumbnail */}
              <div className="relative w-24 h-24 rounded-2xl overflow-hidden shrink-0 bg-gray-200">
                <img
                  src={card.image}
                  alt={card.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>

              {/* Right Info */}
              <div className="min-w-0 flex-1 flex flex-col justify-between">
                <span className="inline-block w-fit bg-emerald-50 text-emerald-800 border border-emerald-200/70 text-[10px] font-bold px-2.5 py-0.5 rounded-full mb-1.5">
                  {card.tag}
                </span>
                <h3 className="text-sm font-bold text-gray-900 truncate group-hover:text-emerald-700 transition-colors">
                  {card.title}
                </h3>
                <div className="flex items-center justify-between mt-1.5">
                  <p className="text-xs text-gray-500 font-semibold">{card.subtitle}</p>
                  <span className="w-6 h-6 rounded-full bg-white border border-gray-200 group-hover:bg-[#78cf30] group-hover:border-[#78cf30] text-gray-700 group-hover:text-black flex items-center justify-center shrink-0 transition-colors">
                    <ArrowRight size={12} strokeWidth={2.5} />
                  </span>
                </div>
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* =========================================================================
          SECTION 2: ABOUT / EXPERIENCE THE WILD (REDESIGNED)
      ========================================================================= */}
      <section id="about" className="py-16 sm:py-24 max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Content */}
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center space-x-2 bg-emerald-50 border border-emerald-200/80 px-3.5 py-1.5 rounded-full">
              <span className="w-2 h-2 rounded-full bg-[#38d430]" />
              <span className="text-[11px] font-bold text-emerald-800 tracking-widest uppercase">
                About Us
              </span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-black text-gray-900 leading-[1.15] tracking-tight">
              Experience the wild with{" "}
              <span className="text-[#38d430]">Wildlife Journey</span> Rwanda
            </h2>

            <p className="text-gray-600 text-sm sm:text-[15px] leading-relaxed">
              We specialize in custom gorilla tracking expeditions, primate habituation encounters,
              and luxury eco-safaris across Rwanda and East Africa. Our experienced native trackers
              ensure responsible, sustainable, and unforgettable wildlife encounters that support
              habitat conservation and local communities.
            </p>

            {/* Key Highlights */}
            <div className="grid grid-cols-3 gap-4 pt-2 border-t border-gray-100">
              <div>
                <p className="text-xl sm:text-2xl font-black text-gray-900">15+</p>
                <p className="text-[11px] text-gray-500 font-medium mt-0.5">Years Experience</p>
              </div>
              <div>
                <p className="text-xl sm:text-2xl font-black text-gray-900">99%</p>
                <p className="text-[11px] text-gray-500 font-medium mt-0.5">Sighting Rate</p>
              </div>
              <div>
                <p className="text-xl sm:text-2xl font-black text-gray-900">100%</p>
                <p className="text-[11px] text-gray-500 font-medium mt-0.5">Eco-Certified</p>
              </div>
            </div>

            <div className="pt-2">
              <Link
                href="/about"
                className="inline-flex items-center space-x-3 bg-[#78cf30] hover:bg-[#68bd26] text-black text-xs font-bold px-6 py-3 rounded-full transition-all duration-200 shadow-md hover:shadow-lg"
              >
                <span>Read More</span>
                <span className="w-5 h-5 rounded-full bg-black text-[#78cf30] flex items-center justify-center">
                  <ArrowRight size={11} strokeWidth={3} />
                </span>
              </Link>
            </div>
          </div>

          {/* Right Image with Floating Badge */}
          <div className="lg:col-span-6 relative">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl aspect-[4/3] bg-gray-100 border border-gray-100 group">
              <img
                src="https://images.unsplash.com/photo-1564349683136-77e08dba1ef7?auto=format&fit=crop&w=1000&q=85"
                alt="Wildlife in Volcanoes National Park, Rwanda"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
            </div>

            {/* Floating Info Card */}
            <div className="hidden sm:flex items-center space-x-3.5 bg-white rounded-2xl p-4 shadow-[0_12px_35px_rgba(0,0,0,0.12)] border border-gray-100 absolute -bottom-6 -left-6 max-w-xs">
              <div className="w-11 h-11 rounded-xl bg-emerald-50 border border-emerald-100 flex items-center justify-center text-[#38d430] shrink-0">
                <ShieldCheck size={22} />
              </div>
              <div>
                <p className="text-xs font-bold text-gray-900">Licensed & Sustainable</p>
                <p className="text-[11px] text-gray-500 mt-0.5">Official RDB Permit Partner</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 3: TOUR PACKAGES (SELLING SAFARI & TREKKING PACKAGES)
      ========================================================================= */}
      <section id="experiences" className="py-16 sm:py-24 bg-gray-50/70">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14">
          <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
            <div className="inline-flex items-center space-x-2 bg-emerald-50 border border-emerald-200/80 px-3.5 py-1.5 rounded-full">
              <span className="w-2 h-2 rounded-full bg-[#38d430]" />
              <span className="text-[11px] font-bold text-emerald-800 tracking-widest uppercase">
                Tour Packages
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-black text-gray-900 leading-tight tracking-tight">
              Curated Wildlife Tour Packages
            </h2>
            <p className="text-sm text-gray-500">
              All-inclusive safari and primate trekking packages with official permits, luxury lodges, and private 4x4 transport.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {showcaseCards.map((pkg, idx) => (
              <div
                key={idx}
                className="bg-white rounded-3xl overflow-hidden shadow-md hover:shadow-xl border border-gray-100 transition-all duration-300 group flex flex-col"
              >
                {/* Package Image */}
                <div className="relative h-56 w-full overflow-hidden bg-gray-100">
                  <img
                    src={pkg.image}
                    alt={pkg.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />

                  {/* Top Duration & Rating */}
                  <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2">
                    <span className="bg-black/60 backdrop-blur-md border border-white/15 text-white text-[10px] font-semibold px-3 py-1 rounded-full">
                      {pkg.duration}
                    </span>
                    <span className="inline-flex items-center space-x-1 bg-black/60 backdrop-blur-md border border-white/15 text-white text-[10px] font-semibold px-2.5 py-1 rounded-full">
                      <Star size={10} className="fill-amber-400 text-amber-400" />
                      <span>{pkg.rating}</span>
                    </span>
                  </div>
                </div>

                {/* Package Details */}
                <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                  <div>
                    <p className="text-[11px] font-bold text-emerald-700 uppercase tracking-wider mb-1">
                      {pkg.location}
                    </p>
                    <h3 className="text-base font-bold text-gray-900 leading-snug group-hover:text-emerald-700 transition-colors">
                      {pkg.title}
                    </h3>
                    <p className="text-xs text-gray-500 mt-2">{pkg.includes}</p>
                  </div>

                  {/* Price & Book CTA */}
                  <div className="pt-4 border-t border-gray-100 flex items-center justify-between">
                    <div>
                      <span className="text-[10px] text-gray-400 uppercase font-semibold block">
                        Per Person
                      </span>
                      <span className="text-lg font-black text-gray-900">{pkg.price}</span>
                    </div>
                    <a
                      href="#book"
                      className="inline-flex items-center space-x-2 bg-[#78cf30] hover:bg-[#68bd26] text-black text-xs font-bold px-4 py-2.5 rounded-full transition-colors shadow-sm"
                    >
                      <span>Book Now</span>
                      <ArrowRight size={13} strokeWidth={2.5} />
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 4: WILDLIFE EXPEDITION GALLERY
      ========================================================================= */}
      <section id="gallery" className="py-16 sm:py-20 max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div className="space-y-2.5">
            <div className="inline-flex items-center space-x-2 bg-emerald-50 border border-emerald-200/80 px-3.5 py-1.5 rounded-full">
              <span className="w-2 h-2 rounded-full bg-[#38d430]" />
              <span className="text-[11px] font-bold text-emerald-800 tracking-widest uppercase">
                Expedition Gallery
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-black text-gray-900 tracking-tight">
              Moments From The Wild
            </h2>
          </div>
          <p className="text-sm text-gray-500 max-w-md">
            Captured by our travelers and guides across Volcanoes National Park, Bwindi, and the savannahs of East Africa.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-5 auto-rows-[190px] sm:auto-rows-[220px]">
          {/* Large Feature Photo */}
          <div className="col-span-2 row-span-2 relative rounded-3xl overflow-hidden group bg-gray-100 shadow-md">
            <img
              src="https://images.unsplash.com/photo-1557050543-4d5f4e07ef46?auto=format&fit=crop&w=1200&q=85"
              alt="African Elephant in the Savannah"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-widest text-[#78cf30]">Akagera &amp; Amboseli</span>
                <p className="text-sm font-bold text-white">Giants of the Savannah</p>
              </div>
            </div>
          </div>

          {/* Photo 2 */}
          <div className="relative rounded-3xl overflow-hidden group bg-gray-100 shadow-md">
            <img
              src="https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=800&q=85"
              alt="Sunset Safari Game Drive"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
              <p className="text-xs font-bold text-white">Golden Hour Game Drive</p>
            </div>
          </div>

          {/* Photo 3 */}
          <div className="relative rounded-3xl overflow-hidden group bg-gray-100 shadow-md">
            <img
              src="https://images.unsplash.com/photo-1540573133985-87b6da6d54a9?auto=format&fit=crop&w=800&q=85"
              alt="Primate Encounter"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
              <p className="text-xs font-bold text-white">Primate Encounters</p>
            </div>
          </div>

          {/* Photo 4 (Wide) */}
          <div className="col-span-2 relative rounded-3xl overflow-hidden group bg-gray-100 shadow-md">
            <img
              src="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1000&q=85"
              alt="Volcanoes National Park Peaks"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-5">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-widest text-[#78cf30]">Volcanoes National Park</span>
                <p className="text-sm font-bold text-white">Virunga Mountain Trails</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 5: DESTINATIONS (REDESIGNED)
      ========================================================================= */}
      <section id="destinations" className="py-16 sm:py-20 max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-4 space-y-4">
            <div className="inline-flex items-center space-x-2 bg-emerald-50 border border-emerald-200/80 px-3.5 py-1.5 rounded-full">
              <span className="w-2 h-2 rounded-full bg-[#38d430]" />
              <span className="text-[11px] font-bold text-emerald-800 tracking-widest uppercase">
                Top Destinations
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-black text-gray-900 tracking-tight leading-tight">
              Explore East Africa&apos;s <br className="hidden sm:inline" />
              Iconic Parks
            </h2>
            <p className="text-gray-500 text-sm leading-relaxed">
              Explore premier national parks across Rwanda, Uganda, and Kenya with customized travel
              itineraries tailored to your pace.
            </p>
            <div className="pt-2">
              <a
                href="#experiences"
                className="inline-flex items-center space-x-2.5 bg-[#78cf30] hover:bg-[#68bd26] text-black text-xs font-bold px-6 py-3 rounded-full transition shadow-md"
              >
                <span>View All Destinations</span>
                <ArrowRight size={14} strokeWidth={2.5} />
              </a>
            </div>
          </div>

          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-3 gap-6">
            {destinations.map((dest, idx) => (
              <div
                key={idx}
                className="relative h-80 rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 group cursor-pointer bg-gray-900"
              >
                <img
                  src={dest.image}
                  alt={dest.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/35 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-5">
                  <div className="flex items-center justify-between mb-1.5">
                    <h3 className="text-lg font-black text-white">{dest.name}</h3>
                    <span className="w-8 h-8 rounded-full bg-white/15 backdrop-blur-md border border-white/25 text-white group-hover:bg-[#78cf30] group-hover:text-black group-hover:border-[#78cf30] flex items-center justify-center transition-colors">
                      <ArrowRight size={14} strokeWidth={2.5} />
                    </span>
                  </div>
                  <p className="text-xs text-gray-300 line-clamp-2 leading-relaxed">
                    {dest.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 6: TESTIMONIALS
      ========================================================================= */}
      <section className="relative w-full py-16 bg-[#142116] text-white overflow-hidden mt-6">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=1600&q=80"
            alt="Safari background"
            className="w-full h-full object-cover opacity-20 filter blur-[1px] brightness-50"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0e1710] via-[#0e1710]/85 to-[#0e1710]/95" />
        </div>

        <div className="relative z-10 max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14 mb-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-white/10 pb-6">
            <div className="space-y-2">
              <div className="inline-flex items-center space-x-2 bg-white/10 border border-white/15 px-3 py-1 rounded-full backdrop-blur-sm">
                <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" aria-hidden="true">
                  <path fill="#4285F4" d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z" />
                  <path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z" />
                  <path fill="#FBBC05" d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z" />
                  <path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z" />
                </svg>
                <span className="text-[11px] font-semibold text-gray-200 tracking-wide">
                  4.9 ★ Verified Google Reviews
                </span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
                Traveler Testimonials
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-gray-400 max-w-md">
              Trusted by over 5,000+ adventurers from around the world exploring Rwanda &amp; East Africa.
            </p>
          </div>
        </div>

        {/* Smooth GPU-Accelerated Infinite Carousel */}
        <div className="relative z-10 w-full overflow-hidden py-2">
          {/* Left & Right Edge Fade Masks */}
          <div className="pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-28 bg-gradient-to-r from-[#142116] to-transparent z-20" />
          <div className="pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-28 bg-gradient-to-l from-[#142116] to-transparent z-20" />

          <div
            className="animate-marquee flex gap-6"
            style={{ animation: "marqueeScroll 30s linear infinite", width: "max-content" }}
          >
            {[...testimonials, ...testimonials].map((item, idx) => (
              <div
                key={idx}
                className="w-[320px] sm:w-[370px] shrink-0 bg-black/45 backdrop-blur-md border border-white/10 rounded-2xl p-6 flex flex-col justify-between hover:border-[#38d430]/50 transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex text-amber-400 space-x-1">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} size={14} className="fill-amber-400" />
                      ))}
                    </div>
                    {/* Google Trust Icon */}
                    <div className="flex items-center space-x-1.5 bg-white/5 border border-white/10 px-2.5 py-1 rounded-full">
                      <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" aria-hidden="true">
                        <path fill="#4285F4" d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z" />
                        <path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z" />
                        <path fill="#FBBC05" d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z" />
                        <path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z" />
                      </svg>
                      <span className="text-[10px] font-medium text-gray-300">Google</span>
                    </div>
                  </div>
                  <p className="text-xs text-gray-200 leading-relaxed mb-5">
                    &ldquo;{item.text}&rdquo;
                  </p>
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-white/10">
                  <div className="flex items-center space-x-1.5">
                    <span className="text-xs font-bold text-white">{item.name}</span>
                    <CheckCircle2 size={13} className="text-[#38d430]" />
                  </div>
                  <span className="text-[10px] text-gray-400">{item.role}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 7: TOP ATTRACTIONS WILDLIFE SAFARIS (RIGHT-MOVING INFINITE CAROUSEL)
      ========================================================================= */}
      <section className="py-16 sm:py-20 bg-white overflow-hidden">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14 mb-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-2.5">
            <div className="inline-flex items-center space-x-2 bg-emerald-50 border border-emerald-200/80 px-3.5 py-1.5 rounded-full">
              <span className="w-2 h-2 rounded-full bg-[#38d430]" />
              <span className="text-[11px] font-bold text-emerald-800 tracking-widest uppercase">
                Must-See Highlights
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-black text-gray-900 tracking-tight">
              Top Attractions Wildlife Safaris
            </h2>
          </div>
          <p className="text-sm text-gray-500 max-w-md">
            Discover iconic wildlife experiences, volcanic hikes, and cultural encounters across East Africa.
          </p>
        </div>

        {/* Right-Direction Infinite Carousel */}
        <div className="relative w-full overflow-hidden py-4">
          <div className="pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-28 bg-gradient-to-r from-white to-transparent z-20" />
          <div className="pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-28 bg-gradient-to-l from-white to-transparent z-20" />

          <div
            className="animate-marquee-right flex gap-6"
            style={{ animation: "marqueeRight 40s linear infinite", width: "max-content" }}
          >
            {[...topAttractions, ...topAttractions].map((attraction, idx) => (
              <div
                key={idx}
                className="w-[270px] sm:w-[300px] shrink-0 bg-white rounded-3xl overflow-hidden shadow-[0_10px_30px_rgba(0,0,0,0.08)] border border-gray-100 hover:shadow-[0_18px_40px_rgba(0,0,0,0.14)] hover:-translate-y-1 transition-all duration-300 group cursor-pointer"
              >
                <div className="relative h-44 w-full overflow-hidden bg-gray-100">
                  <img
                    src={attraction.image}
                    alt={attraction.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
                </div>
                <div className="p-5 flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <h4 className="text-sm font-bold text-gray-900 truncate group-hover:text-emerald-700 transition-colors">
                      {attraction.title}
                    </h4>
                    <p className="text-xs text-gray-500 truncate mt-0.5">{attraction.subtitle}</p>
                  </div>
                  <span className="w-8 h-8 rounded-full bg-gray-100 group-hover:bg-[#78cf30] text-gray-700 group-hover:text-black flex items-center justify-center shrink-0 transition-colors">
                    <ArrowRight size={14} strokeWidth={2.5} />
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 8: FOOTER (REDESIGNED)
      ========================================================================= */}
      <footer id="contact" className="relative bg-[#070d08] text-white pt-16 pb-8 overflow-hidden border-t border-white/10">
        <div className="relative z-10 max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14">
          {/* Top CTA Strip */}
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
            <a
              href="#experiences"
              className="bg-[#78cf30] hover:bg-[#68bd26] text-black text-xs font-bold px-6 py-3 rounded-full inline-flex items-center space-x-2.5 shadow-lg transition-all duration-200 shrink-0"
            >
              <span>Explore Packages</span>
              <ArrowRight size={14} strokeWidth={2.5} />
            </a>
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
                <li><a href="#about" className="hover:text-[#38d430] transition">About Us</a></li>
                <li><a href="#experiences" className="hover:text-[#38d430] transition">Tour Packages</a></li>
                <li><a href="#destinations" className="hover:text-[#38d430] transition">Destinations</a></li>
                <li><a href="#tours-row" className="hover:text-[#38d430] transition">Book Permits</a></li>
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

          {/* Bottom Bar */}
          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-gray-500">
            <p>
              &copy; 2026 Wildlife Journey Rwanda. All rights reserved.
            </p>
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
