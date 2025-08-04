"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

export default function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  const navItemClass = (path: string) =>
    `block px-4 py-2 text-sm font-medium rounded transition duration-150 ${
      pathname === path
        ? "bg-blue-600 text-white"
        : "text-gray-700 hover:bg-blue-100 hover:text-blue-700"
    }`;

  return (
    <nav className="sticky top-0 z-50 bg-white border-b border-gray-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
        <h1 className="text-xl md:text-2xl font-semibold text-gray-800">
          Insect Explorer
        </h1>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-2">
          <Link href="/" className={navItemClass("/")}>
            Collection
          </Link>
          <Link href="/comparison" className={navItemClass("/comparison")}>
            Analysis
          </Link>
          <Link href="/map" className={navItemClass("/map")}>
            Collection Map
          </Link>
          <Link href="/charts" className={navItemClass("/charts")}>
            Collection Chart
          </Link>
          <Link href="/add" className={navItemClass("/add")}>
            Add More
          </Link>
          <Link href="/tools" className={navItemClass("/tools")}>
            Tools
          </Link>
        </div>

        {/* Hamburger Icon (Mobile) */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden inline-flex items-center justify-center p-2 text-gray-700 hover:text-blue-700"
        >
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            {menuOpen ? (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            ) : (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden px-4 pb-4 space-y-2 bg-white border-t border-gray-100">
          <Link href="/" className={navItemClass("/")}>
            Collection
          </Link>
          <Link href="/comparison" className={navItemClass("/comparison")}>
            Analysis
          </Link>
          <Link href="/map" className={navItemClass("/map")}>
           Collection Map
          </Link>
          <Link href="/charts" className={navItemClass("/charts")}>
            Collection Chart
          </Link>
          <Link href="/add" className={navItemClass("/add")}>
            Add More
          </Link>
          <Link href="/tools" className={navItemClass("/tools")}>
            Tools
          </Link>
        </div>
      )}
    </nav>
  );
}
