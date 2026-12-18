"use client";

import Link from "next/link";
import { Menu, X } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";

export default function Navigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const menuButtonRef = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!isMenuOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isMenuOpen]);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);
  const closeMenu = () => setIsMenuOpen(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-black border-b border-white/10">
      <div className="container-main mx-auto px-3 sm:px-6 h-20 flex items-center justify-between gap-2">
        {/* Logo - B&W */}
        <Link href="/" className="flex min-w-0 shrink items-center" onClick={closeMenu}>
          <Image
            src="/images/logo.svg"
            alt="Company Theatre"
            width={200}
            height={52}
            className="h-10 w-auto max-w-24 object-contain brightness-0 invert"
          />
        </Link>

        <Link href="/jackpot-twins" data-analytics-placement="header_jackpot_twins" onClick={closeMenu}
          className="shrink-0 bg-accent px-3 py-3 text-xs sm:text-sm font-bold uppercase tracking-wide text-white hover:bg-accent/90">
          Jackpot Twins
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          <Link href="/#productions" className="nav-link text-white/80 hover:text-white">
            Productions
          </Link>
          <Link href="/#about" className="nav-link text-white/80 hover:text-white">
            About
          </Link>
          <Link href="/support" className="nav-link text-white/80 hover:text-white">
            Support
          </Link>
          <Link href="/#contact" className="nav-link text-white/80 hover:text-white">
            Contact
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          ref={menuButtonRef}
          className="md:hidden shrink-0 text-white p-2"
          aria-controls="mobile-navigation"
          onClick={toggleMenu}
          aria-label={isMenuOpen ? "Close menu" : "Open menu"}
          aria-expanded={isMenuOpen}
        >
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      {isMenuOpen && (
        <div id="mobile-navigation" className="md:hidden bg-black border-t border-white/10">
          <div className="container-main mx-auto px-6 py-4 flex flex-col gap-4">
            <Link
              href="/#productions"
              className="nav-link text-white/80 hover:text-white py-2"
              onClick={closeMenu}
            >
              Productions
            </Link>
            <Link
              href="/#about"
              className="nav-link text-white/80 hover:text-white py-2"
              onClick={closeMenu}
            >
              About
            </Link>
            <Link
              href="/support"
              className="nav-link text-white/80 hover:text-white py-2"
              onClick={closeMenu}
            >
              Support
            </Link>
            <Link
              href="/#contact"
              className="nav-link text-white/80 hover:text-white py-2"
              onClick={closeMenu}
            >
              Contact
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
