"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";

export default function Navbar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    handleScroll();
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const links = [
    { href: "/", label: "Home" },
    { href: "/about", label: "About" },
    { href: "/services", label: "Services" },
    { href: "/team", label: "Our Team" },
    { href: "/blog", label: "Health Insights" },
    { href: "/contact", label: "Contact" },
    { href: "/staff", label: "Staff Login" },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/95 backdrop-blur-sm shadow-sm border-b border-[#e8edf2] py-1"
          : "bg-white/80 backdrop-blur-sm border-b border-[#e8edf2] py-1"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <div className="h-16 md:h-20 flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex flex-col leading-tight">
            <span className="font-serif text-xl md:text-2xl lg:text-3xl font-bold text-[#0A66C2] tracking-tight">
              Dr. T.J Makasi
            </span>
            <span className="text-[9px] md:text-[10px] lg:text-[11px] text-gray-500 font-medium tracking-[0.15em] uppercase">
              General Practice • Pretoria
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8 lg:gap-10 text-sm font-medium">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`transition ${
                  pathname === link.href
                    ? "text-[#0A66C2] border-b-2 border-[#0A66C2] pb-1"
                    : "text-gray-600 hover:text-[#0A66C2] hover:border-b-2 hover:border-[#0A66C2] pb-1"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Book Button – changed href to /contact */}
          <Link
            href="/contact"
            className={`hidden md:inline-block px-8 py-3.5 rounded-2xl text-sm font-semibold transition shadow-lg ${
              scrolled
                ? "bg-[#0A66C2] text-white hover:bg-[#0854a0] shadow-[#0A66C2]/30 hover:shadow-[#0A66C2]/50"
                : "bg-[#0A66C2] text-white hover:bg-[#0854a0] shadow-[#0A66C2]/30 hover:shadow-[#0A66C2]/50"
            }`}
          >
            📅 Book Appointment
          </Link>

          {/* Mobile Hamburger */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden w-10 h-10 flex flex-col justify-center items-center gap-1.5 cursor-pointer"
            aria-label="Toggle menu"
          >
            <span className={`w-5 h-0.5 bg-[#1A2A3A] transition-transform ${isOpen ? "rotate-45 translate-y-2" : ""}`}></span>
            <span className={`w-5 h-0.5 bg-[#1A2A3A] transition-opacity ${isOpen ? "opacity-0" : ""}`}></span>
            <span className={`w-5 h-0.5 bg-[#1A2A3A] transition-transform ${isOpen ? "-rotate-45 -translate-y-2" : ""}`}></span>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-b border-[#e8edf2] shadow-lg">
          <div className="max-w-7xl mx-auto px-6 py-5 flex flex-col gap-2">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className={`py-3 px-4 rounded-xl transition ${
                  pathname === link.href
                    ? "bg-[#0A66C2] text-white"
                    : "hover:bg-gray-50 text-gray-700"
                }`}
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/contact"
              onClick={() => setIsOpen(false)}
              className="mt-2 bg-[#0A66C2] text-white text-center py-4 rounded-xl font-semibold"
            >
              📅 Book Appointment
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}