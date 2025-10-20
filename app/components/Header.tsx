"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import logo from "@/public/assets/icons/logo.svg"

interface HeaderProps {
  isAuthenticated: boolean;
  activateTab?: string;
}

export default function Header({ isAuthenticated, activateTab }: HeaderProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <header className="w-full bg-white border-b border-gray-200 sticky top-0 z-50">
      {/* Main navigation */}
      <div className="px-4 sm:px-8 lg:px-16 py-4">
        <div className="mx-auto flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <Link href="/" className="flex items-center justify-center transition-opacity">
              <Image 
                src={logo} 
                alt="logo" 
                className="h-8 sm:h-10 lg:h-12 w-auto max-w-[180px] min-w-[100px] sm:min-w-[120px]" 
                priority
              />
            </Link>
          </div>

          {/* Desktop Navigation */}
          {!isAuthenticated ? (
            <div className="hidden md:flex items-center gap-4">
              <Link href="#" className="text-gray-600 hover:text-gray-900 transition-colors">
                Language
              </Link>
              <Link href="#" className="text-gray-600 hover:text-gray-900 transition-colors">
                Sign In
              </Link>
              <button className="bg-blue-600 text-white px-4 lg:px-6 py-2 rounded-lg font-medium hover:bg-blue-700 transition-colors">
                Sign Up
              </button>
            </div>
          ) : (
            <div className="hidden md:flex items-center gap-2 lg:gap-4 text-gray-600">
              <Link href="/map" className={`hover:text-gray-900 transition-colors px-2 py-1 rounded-lg ${activateTab === "Map" ? "bg-[#DBEAFE] text-blue-500" : ""}`}>
                Map
              </Link>
              <Link href="/transactions" className={`hover:text-gray-900 transition-colors px-2 py-1 rounded-lg ${activateTab === "Transactions" ? "bg-[#DBEAFE] text-blue-500" : ""}`}>
                Transactions
              </Link>
              <Link href="/reit-overview" className={`hover:text-gray-900 transition-colors px-2 py-1 rounded-lg ${activateTab === "REITs" ? "bg-[#DBEAFE] text-blue-500" : ""}`}>
                REITs
              </Link>
            </div>
          )}

          {/* Mobile Menu Button */}
          <button
            onClick={toggleMobileMenu}
            className="md:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
            aria-label="Toggle mobile menu"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {isMobileMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden mt-4 pb-4 border-t border-gray-200">
            <div className="flex flex-col gap-4 pt-4">
              {!isAuthenticated ? (
                <>
                  <Link href="#" className="text-gray-600 hover:text-gray-900 transition-colors py-2">
                    Language
                  </Link>
                  <Link href="#" className="text-gray-600 hover:text-gray-900 transition-colors py-2">
                    Sign In
                  </Link>
                  <button className="bg-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors text-left">
                    Sign Up
                  </button>
                </>
              ) : (
                <>
                  <Link 
                    href="/map" 
                    className={`py-2 px-3 rounded-lg transition-colors ${activateTab === "Map" ? "bg-[#DBEAFE] text-blue-500" : "text-gray-600 hover:text-gray-900"}`}
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    Map
                  </Link>
                  <Link 
                    href="/transactions" 
                    className={`py-2 px-3 rounded-lg transition-colors ${activateTab === "Transactions" ? "bg-[#DBEAFE] text-blue-500" : "text-gray-600 hover:text-gray-900"}`}
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    Transactions
                  </Link>
                  <Link 
                    href="/reit-overview" 
                    className={`py-2 px-3 rounded-lg transition-colors ${activateTab === "REITs" ? "bg-[#DBEAFE] text-blue-500" : "text-gray-600 hover:text-gray-900"}`}
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    REITs
                  </Link>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </header>
  );
} 