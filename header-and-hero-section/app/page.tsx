"use client"

import { Button } from "@/components/ui/button"
import { Download, Smartphone, Menu, X } from "lucide-react"
import { useState } from "react"

export default function HomePage() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <div className="flex items-center">
              <div className="text-xl font-bold text-black">ClothChangeAI</div>
            </div>

            {/* Desktop Navigation Menu */}
            <div className="hidden md:flex items-center space-x-8">
              <nav className="flex space-x-8">
                <a href="#" className="text-black hover:text-gray-600 transition-colors">
                  Home
                </a>
                <a href="#" className="text-black hover:text-gray-600 transition-colors">
                  Pricing
                </a>
                <a href="#" className="text-black hover:text-gray-600 transition-colors">
                  Support
                </a>
                <a href="#" className="text-black hover:text-gray-600 transition-colors">
                  Contact
                </a>
              </nav>
              <Button className="bg-black text-white hover:bg-gray-800 px-6 py-2">Get Started</Button>
            </div>

            <button
              className="md:hidden p-2 text-black hover:text-gray-600 transition-colors"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>

          {isMobileMenuOpen && (
            <div className="md:hidden border-t border-gray-200 py-4">
              <nav className="flex flex-col space-y-4">
                <a
                  href="#"
                  className="text-black hover:text-gray-600 transition-colors px-2 py-1"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Home
                </a>
                <a
                  href="#"
                  className="text-black hover:text-gray-600 transition-colors px-2 py-1"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Pricing
                </a>
                <a
                  href="#"
                  className="text-black hover:text-gray-600 transition-colors px-2 py-1"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Support
                </a>
                <a
                  href="#"
                  className="text-black hover:text-gray-600 transition-colors px-2 py-1"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Contact
                </a>
                <Button
                  className="bg-black text-white hover:bg-gray-800 mx-2 mt-4"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Get Started
                </Button>
              </nav>
            </div>
          )}
        </div>
      </header>

      {/* Hero Section */}
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center">
          {/* Main Heading */}
          <h1 className="text-4xl md:text-6xl font-bold text-black mb-6 text-balance">
            Try Any Outfit in Seconds with Cloth Change AI
          </h1>

          {/* Description */}
          <p className="text-lg md:text-xl text-gray-600 mb-12 max-w-2xl mx-auto text-pretty">
            See yourself in every style before purchase. Cloth change AI makes trying all online clothes fast, easy, and
            realistic.
          </p>

          {/* Download Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button size="lg" className="bg-black text-white hover:bg-gray-800 px-8 py-3 text-base font-medium">
              <Smartphone className="mr-2 h-5 w-5" />
              Download for iOS
            </Button>

            <Button
              size="lg"
              variant="outline"
              className="border-black text-black hover:bg-black hover:text-white px-8 py-3 text-base font-medium bg-transparent"
            >
              <Download className="mr-2 h-5 w-5" />
              Download for Android
            </Button>
          </div>
        </div>
      </main>
    </div>
  )
}
