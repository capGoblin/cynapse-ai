"use client";

import { Button } from "@/components/ui/button";
import { Brain, Menu, X } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

export default function CynapseHeader() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="border-b border-zinc-800 bg-zinc-950 py-4 px-6">
      <div className="max-w-6xl mx-auto flex items-center justify-between">
        <div className="flex items-center">
          <Link
            href="/"
            className="text-xl font-bold text-white flex items-center"
          >
            <Brain className="mr-2 h-6 w-6 text-indigo-400" />
            <span className="text-indigo-400 mr-1">Cynapse</span>
            <span>AI</span>
          </Link>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-8">
          <Link
            href="/"
            className="text-zinc-300 hover:text-white transition-colors"
          >
            Home
          </Link>
          <Link
            href="/dashboard"
            className="text-zinc-300 hover:text-white transition-colors"
          >
            Dashboard
          </Link>
          <Link
            href="/about"
            className="text-zinc-300 hover:text-white transition-colors"
          >
            About
          </Link>
          <Button className="bg-indigo-600 hover:bg-indigo-700 text-white">
            Get Started
          </Button>
        </nav>

        {/* Mobile Menu Button */}
        <Button
          variant="ghost"
          size="icon"
          className="md:hidden text-zinc-300 hover:text-white"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </Button>
      </div>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <div className="md:hidden mt-4 pb-4 border-t border-zinc-800">
          <nav className="flex flex-col space-y-4 pt-4">
            <Link
              href="/"
              className="text-zinc-300 hover:text-white transition-colors"
              onClick={() => setIsMenuOpen(false)}
            >
              Home
            </Link>
            <Link
              href="/dashboard"
              className="text-zinc-300 hover:text-white transition-colors"
              onClick={() => setIsMenuOpen(false)}
            >
              Dashboard
            </Link>
            <Link
              href="/about"
              className="text-zinc-300 hover:text-white transition-colors"
              onClick={() => setIsMenuOpen(false)}
            >
              About
            </Link>
            <Button className="bg-indigo-600 hover:bg-indigo-700 text-white w-full mt-2">
              Get Started
            </Button>
          </nav>
        </div>
      )}
    </header>
  );
}
