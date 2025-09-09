'use client'
import { useState } from "react";
import { Menu, X } from "lucide-react";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-white/3 backdrop-blur-lg border-b border-white/30 shadow-lg">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        
        <div className="text-white font-bold text-2xl tracking-wide">
          GlassNav
        </div>

      
        <div className="hidden md:flex space-x-8 text-white font-medium">
          <a href="#home" className="hover:underline hover:text-gray-200 transition">
            Home
          </a>
          <a href="#about" className="hover:underline hover:text-gray-200 transition">
            About
          </a>
          <a href="#services" className="hover:underline hover:text-gray-200 transition">
            Services
          </a>
          <a href="#contact" className="hover:underline hover:text-gray-200 transition">
            Contact
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-white"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      
      {isOpen && (
        <div className="md:hidden bg-white/3 backdrop-blur-md border-t border-white/3 px-6 py-4 space-y-4 text-white font-medium">
          <a href="#home" className="block hover:underline">
            Home
          </a>
          <a href="#about" className="block hover:underline">
            About
          </a>
          <a href="#services" className="block hover:underline">
            Services
          </a>
          <a href="#contact" className="block hover:underline">
            Contact
          </a>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
