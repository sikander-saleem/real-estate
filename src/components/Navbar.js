import { useState } from 'react';
import "../index.css";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-primary text-white fixed w-full z-50 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex items-center">
            <h1 className="text-2xl md:text-3xl font-bold text-secondary">
              PrimeEstate
            </h1>
          </div>

          <div className="hidden md:flex space-x-8">
            <a href="#home" className="hover:text-secondary transition-colors duration-300">
              Home
            </a>
            <a href="#about" className="hover:text-secondary transition-colors duration-300">
              About
            </a>
            <a href="#properties" className="hover:text-secondary transition-colors duration-300">
              Properties
            </a>
            <a href="#services" className="hover:text-secondary transition-colors duration-300">
              Services
            </a>
            <a href="#contact" className="hover:text-secondary transition-colors duration-300">
              Contact
            </a>
          </div>

          <div className="hidden md:block">
            <a
              href="#contact"
              className="bg-secondary text-primary px-6 py-3 rounded-lg font-semibold hover:bg-accent transition-all duration-300 transform hover:scale-105"
            >
              Get Started
            </a>
          </div>

          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-white focus:outline-none"
            >
              <svg
                className="h-6 w-6"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                {isOpen ? (
                  <path d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden bg-primary border-t border-secondary">
          <div className="px-2 pt-2 pb-3 space-y-1">
            <a
              href="#home"
              className="block px-3 py-2 hover:bg-secondary hover:text-primary transition-colors duration-300"
              onClick={() => setIsOpen(false)}
            >
              Home
            </a>
            <a
              href="#about"
              className="block px-3 py-2 hover:bg-secondary hover:text-primary transition-colors duration-300"
              onClick={() => setIsOpen(false)}
            >
              About
            </a>
            <a
              href="#properties"
              className="block px-3 py-2 hover:bg-secondary hover:text-primary transition-colors duration-300"
              onClick={() => setIsOpen(false)}
            >
              Properties
            </a>
            <a
              href="#services"
              className="block px-3 py-2 hover:bg-secondary hover:text-primary transition-colors duration-300"
              onClick={() => setIsOpen(false)}
            >
              Services
            </a>
            <a
              href="#contact"
              className="block px-3 py-2 hover:bg-secondary hover:text-primary transition-colors duration-300"
              onClick={() => setIsOpen(false)}
            >
              Contact
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}

export default Navbar;
