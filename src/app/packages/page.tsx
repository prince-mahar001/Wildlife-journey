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
  Star,
  CheckCircle2,
  Calendar,
  Users,
} from "lucide-react";

export default function PackagesPage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedPackage, setSelectedPackage] = useState<(typeof packages)[0] | null>(null);
  const [guests, setGuests] = useState(2);
  const [travelDate, setTravelDate] = useState("2026-12-15");
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [notes, setNotes] = useState("");
  const [bookingConfirmed, setBookingConfirmed] = useState(false);

  const openCheckout = (pkg: (typeof packages)[0]) => {
    setSelectedPackage(pkg);
    setGuests(2);
    setBookingConfirmed(false);
  };

  const closeCheckout = () => {
    setSelectedPackage(null);
    setBookingConfirmed(false);
  };

  const parsePrice = (priceStr: string) => Number(priceStr.replace(/[^0-9]/g, "")) || 0;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const categories = ["All", "Gorilla Trekking", "Savannah Safari", "Multi-Country"];

  const packages = [
    {
      title: "3 Days Trekking Rwanda",
      category: "Gorilla Trekking",
      location: "Volcanoes National Park",
      duration: "3 Days / 2 Nights",
      groupSize: "Max 8 Guests",
      price: "₹1,500",
      rating: "4.9",
      reviews: "2,400+ booked",
      includes: ["Official Gorilla Permit", "Private 4x4 Safari Jeep", "Luxury Eco-Lodge", "All Meals & Transfers"],
      image: "https://images.unsplash.com/photo-1540573133985-87b6da6d54a9?auto=format&fit=crop&w=800&q=85",
    },
    {
      title: "3 Days Trekking Uganda",
      category: "Gorilla Trekking",
      location: "Bwindi Impenetrable Forest",
      duration: "3 Days / 2 Nights",
      groupSize: "Max 8 Guests",
      price: "₹1,350",
      rating: "4.8",
      reviews: "1,820+ booked",
      includes: ["Bwindi Gorilla Permit", "Expert Native Tracker", "Forest Lodge Stay", "Airport Transfers"],
      image: "https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?auto=format&fit=crop&w=800&q=85",
    },
    {
      title: "3 Days Wild Safari",
      category: "Savannah Safari",
      location: "Akagera National Park",
      duration: "3 Days / 2 Nights",
      groupSize: "Private 4x4",
      price: "₹1,200",
      rating: "4.9",
      reviews: "2,110+ booked",
      includes: ["Big 5 Game Drives", "Lake Ihema Boat Cruise", "Savannah Tented Camp", "Park Entry Fees"],
      image: "https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=800&q=85",
    },
    {
      title: "6 Days Primates & Wildlife",
      category: "Multi-Country",
      location: "Rwanda & Uganda Circuit",
      duration: "6 Days / 5 Nights",
      groupSize: "Private Tour",
      price: "₹2,800",
      rating: "5.0",
      reviews: "3,490+ booked",
      includes: ["Gorilla & Chimp Permits", "5-Star Eco-Lodges", "Cross-Border Transfers", "Dedicated Guide"],
      image: "https://images.unsplash.com/photo-1557050543-4d5f4e07ef46?auto=format&fit=crop&w=800&q=85",
    },
    {
      title: "4 Days Golden Monkey & Canopy",
      category: "Gorilla Trekking",
      location: "Volcanoes & Nyungwe",
      duration: "4 Days / 3 Nights",
      groupSize: "Max 6 Guests",
      price: "₹1,850",
      rating: "4.9",
      reviews: "940+ booked",
      includes: ["Golden Monkey Permit", "Nyungwe Canopy Walk", "Chimpanzee Tracking", "Boutique Lodges"],
      image: "https://images.unsplash.com/photo-1564349683136-77e08dba1ef7?auto=format&fit=crop&w=800&q=85",
    },
    {
      title: "5 Days Masai Mara & Rift Valley",
      category: "Savannah Safari",
      location: "Masai Mara, Kenya",
      duration: "5 Days / 4 Nights",
      groupSize: "Private 4x4",
      price: "₹2,450",
      rating: "4.9",
      reviews: "1,650+ booked",
      includes: ["Unlimited Game Drives", "Hot Air Balloon Option", "Luxury Savannah Camp", "Domestic Flights"],
      image: "https://images.unsplash.com/photo-1452570053594-1b985d6ea890?auto=format&fit=crop&w=800&q=85",
    },
  ];

  const filteredPackages =
    activeCategory === "All"
      ? packages
      : packages.filter((pkg) => pkg.category === activeCategory);

  return (
    <div className="min-h-screen bg-white font-sans text-gray-800 antialiased selection:bg-[#72c02c] selection:text-white animate-page-enter">
      {/* =========================================================================
          HEADER & HERO BANNER
      ========================================================================= */}
      <header className="relative w-full bg-[#040804] text-white overflow-hidden pb-20 pt-24">
        <div className="absolute inset-0 z-0 pointer-events-none">
          <img
            src="https://images.unsplash.com/photo-1557050543-4d5f4e07ef46?auto=format&fit=crop&w=1800&q=85"
            alt="African Wildlife Safari"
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
            <Link href="/about" className="text-gray-300 hover:text-white transition-colors">
              About Us
            </Link>
            <div className="relative py-1">
              <Link href="/packages" className="text-white hover:text-[#38d430] transition-colors">
                Packages
              </Link>
              <span className="absolute bottom-0 left-0 right-0 h-[2.5px] bg-[#38d430] rounded-full" />
            </div>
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
            <a
              href="#packages-grid"
              className="bg-white hover:bg-gray-100 text-gray-900 text-xs font-bold px-5 py-2.5 rounded-full flex items-center space-x-2.5 shadow-md hover:shadow-lg transition-all duration-200 whitespace-nowrap"
            >
              <span>Book Now</span>
              <span className="w-5 h-5 rounded-full bg-[#1b3b1c] text-white flex items-center justify-center">
                <ArrowRight size={11} strokeWidth={2.5} />
              </span>
            </a>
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
            <Link href="/about" onClick={() => setMobileMenuOpen(false)} className="block text-gray-300">About Us</Link>
            <Link href="/packages" onClick={() => setMobileMenuOpen(false)} className="block text-[#38d430]">Packages</Link>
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
                All-Inclusive Expeditions
              </span>
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-[54px] font-black text-white leading-[1.1] tracking-tight">
              Curated{" "}
              <span className="italic text-[#48db3b]">Wildlife</span>{" "}
              Tour Packages
            </h1>
            <p className="text-gray-300 text-sm sm:text-base leading-relaxed max-w-2xl">
              Choose from our handcrafted gorilla trekking, savannah game drive, and multi-country
              East African itineraries—complete with official permits, luxury lodges, and private 4x4 transport.
            </p>
          </div>
        </div>
      </header>

      {/* =========================================================================
          PACKAGES FILTER & GRID
      ========================================================================= */}
      <section id="packages-grid" className="py-16 sm:py-24 max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14">
        {/* Category Filter Tabs */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-12">
          <div className="flex flex-wrap items-center gap-2.5">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-5 py-2.5 rounded-full text-xs font-bold transition-all duration-200 cursor-pointer ${
                  activeCategory === cat
                    ? "bg-[#78cf30] text-black shadow-md"
                    : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
          <p className="text-xs text-gray-500 font-medium">
            Showing {filteredPackages.length} {filteredPackages.length === 1 ? "package" : "packages"}
          </p>
        </div>

        {/* Packages Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredPackages.map((pkg, idx) => (
            <div
              key={idx}
              className="bg-white rounded-3xl overflow-hidden shadow-md hover:shadow-2xl border border-gray-100 transition-all duration-300 group flex flex-col"
            >
              <div className="relative h-64 w-full overflow-hidden bg-gray-100">
                <img
                  src={pkg.image}
                  alt={pkg.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />
                <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2">
                  <span className="bg-black/60 backdrop-blur-md border border-white/15 text-white text-[11px] font-semibold px-3 py-1 rounded-full">
                    {pkg.category}
                  </span>
                  <span className="inline-flex items-center space-x-1 bg-black/60 backdrop-blur-md border border-white/15 text-white text-[11px] font-semibold px-2.5 py-1 rounded-full">
                    <Star size={11} className="fill-amber-400 text-amber-400" />
                    <span>{pkg.rating}</span>
                  </span>
                </div>
              </div>

              <div className="p-6 flex-1 flex flex-col justify-between space-y-5">
                <div>
                  <p className="text-[11px] font-bold text-emerald-700 uppercase tracking-wider mb-1">
                    {pkg.location}
                  </p>
                  <h2 className="text-xl font-black text-gray-900 group-hover:text-emerald-700 transition-colors">
                    {pkg.title}
                  </h2>

                  <div className="flex items-center gap-4 mt-3 text-xs text-gray-500 font-medium">
                    <span className="inline-flex items-center gap-1.5">
                      <Calendar size={14} className="text-[#38d430]" />
                      {pkg.duration}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Users size={14} className="text-[#38d430]" />
                      {pkg.groupSize}
                    </span>
                  </div>

                  <ul className="mt-4 space-y-2 border-t border-gray-100 pt-4">
                    {pkg.includes.map((item, i) => (
                      <li key={i} className="flex items-center gap-2 text-xs text-gray-600">
                        <CheckCircle2 size={14} className="text-[#38d430] shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4 border-t border-gray-100 flex items-center justify-between">
                  <div>
                    <span className="text-[10px] text-gray-400 uppercase font-semibold block">
                      Per Person
                    </span>
                    <span className="text-2xl font-black text-gray-900">{pkg.price}</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => openCheckout(pkg)}
                    className="inline-flex items-center space-x-2 bg-[#78cf30] hover:bg-[#68bd26] text-black text-xs font-bold px-5 py-3 rounded-full transition-colors shadow-sm cursor-pointer"
                  >
                    <span>Book Package</span>
                    <ArrowRight size={14} strokeWidth={2.5} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* =========================================================================
          FOOTER
      ========================================================================= */}
      <footer className="relative bg-[#070d08] text-white pt-16 pb-8 overflow-hidden border-t border-white/10">
        <div className="relative z-10 max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14">
          <div className="bg-gradient-to-r from-[#132616] to-[#0d190f] border border-white/10 rounded-3xl p-6 sm:p-8 mb-14 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-widest text-[#38d430]">
                Custom Itineraries
              </span>
              <h3 className="text-xl sm:text-2xl font-black text-white mt-1">
                Need a Tailored Safari Package?
              </h3>
              <p className="text-xs sm:text-sm text-gray-400 mt-1">
                Our local travel specialists can customize dates, lodges, and permits for your group.
              </p>
            </div>
            <Link
              href="/#contact"
              className="bg-[#78cf30] hover:bg-[#68bd26] text-black text-xs font-bold px-6 py-3 rounded-full inline-flex items-center space-x-2.5 shadow-lg transition-all duration-200 shrink-0"
            >
              <span>Contact Us</span>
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
                <li><Link href="/#destinations" className="hover:text-[#38d430] transition">Destinations</Link></li>
                <li><Link href="/#tours-row" className="hover:text-[#38d430] transition">Book Permits</Link></li>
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

      {/* =========================================================================
          CHECKOUT POPUP MODAL
      ========================================================================= */}
      {selectedPackage && (
        <div
          className="fixed inset-0 z-50 flex items-start md:items-center justify-center bg-black/75 backdrop-blur-sm p-3 sm:p-4 overflow-y-auto"
          onClick={closeCheckout}
        >
          <div
            className="relative w-full max-w-4xl max-h-[92vh] overflow-y-auto bg-white rounded-3xl shadow-2xl grid grid-cols-1 md:grid-cols-12 my-auto animate-page-enter"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={closeCheckout}
              aria-label="Close checkout"
              className="absolute top-4 right-4 z-20 w-9 h-9 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-700 flex items-center justify-center transition cursor-pointer"
            >
              <X size={18} />
            </button>

            {/* Left Column: Package Summary & Price Breakdown */}
            <div className="md:col-span-5 bg-[#0b130c] text-white p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <span className="inline-block text-[10px] font-bold uppercase tracking-widest text-[#38d430] mb-3">
                  Package Summary
                </span>
                <div className="relative h-40 w-full rounded-2xl overflow-hidden mb-4">
                  <img
                    src={selectedPackage.image}
                    alt={selectedPackage.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                </div>
                <p className="text-[11px] font-bold text-[#38d430] uppercase tracking-wider">
                  {selectedPackage.location}
                </p>
                <h3 className="text-xl font-black text-white mt-0.5">
                  {selectedPackage.title}
                </h3>
                <p className="text-xs text-gray-400 mt-1">
                  {selectedPackage.duration} • {selectedPackage.groupSize}
                </p>

                <ul className="mt-4 space-y-2 border-t border-white/10 pt-4">
                  {selectedPackage.includes.map((item, i) => (
                    <li key={i} className="flex items-center gap-2 text-xs text-gray-300">
                      <CheckCircle2 size={13} className="text-[#38d430] shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Price Breakdown */}
              <div className="mt-6 pt-4 border-t border-white/10 space-y-2 text-xs">
                <div className="flex justify-between text-gray-400">
                  <span>
                    {selectedPackage.price} × {guests} {guests === 1 ? "Guest" : "Guests"}
                  </span>
                  <span>₹{(parsePrice(selectedPackage.price) * guests).toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-gray-400">
                  <span>Permits &amp; Park Fees</span>
                  <span className="text-[#38d430] font-semibold">Included</span>
                </div>
                <div className="flex justify-between text-base font-black text-white pt-2 border-t border-white/10">
                  <span>Total</span>
                  <span>₹{(parsePrice(selectedPackage.price) * guests).toLocaleString()}</span>
                </div>
              </div>
            </div>

            {/* Right Column: Traveler Details Form or Confirmation */}
            <div className="md:col-span-7 p-6 sm:p-8">
              {bookingConfirmed ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-8 space-y-4">
                  <div className="w-16 h-16 rounded-full bg-emerald-50 border border-emerald-200 flex items-center justify-center text-[#38d430]">
                    <CheckCircle2 size={36} />
                  </div>
                  <h3 className="text-2xl font-black text-gray-900">Booking Confirmed!</h3>
                  <p className="text-xs sm:text-sm text-gray-500 max-w-sm">
                    Thank you, <span className="font-bold text-gray-900">{fullName || "Traveler"}</span>!
                    Your reservation for <span className="font-bold text-gray-900">{selectedPackage.title}</span>{" "}
                    ({guests} {guests === 1 ? "guest" : "guests"} on {travelDate}) has been received.
                    Our Kigali concierge will email your permit details shortly.
                  </p>
                  <button
                    type="button"
                    onClick={closeCheckout}
                    className="mt-2 bg-[#78cf30] hover:bg-[#68bd26] text-black text-xs font-bold px-8 py-3 rounded-full transition cursor-pointer"
                  >
                    Done
                  </button>
                </div>
              ) : (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    setBookingConfirmed(true);
                  }}
                  className="space-y-4"
                >
                  <div>
                    <h3 className="text-xl font-black text-gray-900">Complete Your Booking</h3>
                    <p className="text-xs text-gray-500 mt-0.5">
                      Enter your details to reserve your permits and eco-lodge.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[11px] font-bold text-gray-700 mb-1">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="John Doe"
                        className="w-full rounded-xl border border-gray-200 px-3.5 py-2.5 text-xs text-gray-900 focus:outline-none focus:border-[#38d430]"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold text-gray-700 mb-1">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="john@example.com"
                        className="w-full rounded-xl border border-gray-200 px-3.5 py-2.5 text-xs text-gray-900 focus:outline-none focus:border-[#38d430]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[11px] font-bold text-gray-700 mb-1">
                        Phone / WhatsApp *
                      </label>
                      <input
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+91 98765 43210"
                        className="w-full rounded-xl border border-gray-200 px-3.5 py-2.5 text-xs text-gray-900 focus:outline-none focus:border-[#38d430]"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold text-gray-700 mb-1">
                        Preferred Travel Date *
                      </label>
                      <input
                        type="date"
                        required
                        value={travelDate}
                        onChange={(e) => setTravelDate(e.target.value)}
                        className="w-full rounded-xl border border-gray-200 px-3.5 py-2.5 text-xs text-gray-900 focus:outline-none focus:border-[#38d430]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-gray-700 mb-1">
                      Number of Guests
                    </label>
                    <div className="inline-flex items-center space-x-3 border border-gray-200 rounded-xl px-3 py-1.5">
                      <button
                        type="button"
                        onClick={() => setGuests((g) => Math.max(1, g - 1))}
                        className="w-7 h-7 rounded-lg bg-gray-100 hover:bg-gray-200 text-gray-800 font-bold text-sm cursor-pointer"
                      >
                        -
                      </button>
                      <span className="text-xs font-bold text-gray-900 w-6 text-center">
                        {guests}
                      </span>
                      <button
                        type="button"
                        onClick={() => setGuests((g) => Math.min(8, g + 1))}
                        className="w-7 h-7 rounded-lg bg-gray-100 hover:bg-gray-200 text-gray-800 font-bold text-sm cursor-pointer"
                      >
                        +
                      </button>
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-gray-700 mb-1">
                      Special Requests (Optional)
                    </label>
                    <textarea
                      rows={2}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Dietary preferences, pickup hotel, or permit notes..."
                      className="w-full rounded-xl border border-gray-200 px-3.5 py-2 text-xs text-gray-900 focus:outline-none focus:border-[#38d430]"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-[#78cf30] hover:bg-[#68bd26] text-black text-xs font-bold py-3.5 rounded-full flex items-center justify-center space-x-2 shadow-md transition cursor-pointer"
                  >
                    <span>
                      Confirm &amp; Book ₹{(parsePrice(selectedPackage.price) * guests).toLocaleString()}
                    </span>
                    <ArrowRight size={14} strokeWidth={2.5} />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
