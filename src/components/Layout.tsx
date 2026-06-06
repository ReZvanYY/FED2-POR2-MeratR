import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';

// Header Component
export const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  
  // Create the reference to attach to the header
  const headerRef = useRef<HTMLElement>(null);

  // Function to toggle the menu
  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  // Function to close the menu when a link is clicked
  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  // The event listener to detect clicks outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      // If the menu is open, and the click happened outside the header element, close it
      if (headerRef.current && !headerRef.current.contains(event.target as Node)) {
        setIsMenuOpen(false);
      }
    };

    // Only attach the listener if the menu is actually open
    if (isMenuOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    } else {
      document.removeEventListener('mousedown', handleClickOutside);
    }

    // Cleanup function to remove listener when component unmounts
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isMenuOpen]);

  return (
    // Attach the ref to header element
    <header ref={headerRef} className="bg-red-900 text-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
        
          <Link to="/" className="text-2xl font-extrabold tracking-tight text-white">
            Merat Rezvany Hesary
          </Link>
          
          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8">
            <Link to="/" className="text-sm font-medium text-white hover:font-bold hover:border-b-2 hover:border-white transition-colors">
              Home
            </Link>
            <Link to="/projects" className="text-sm font-medium text-white hover:font-bold hover:border-b-2 hover:border-white transition-colors">
              Projects
            </Link>
            <Link to="/about" className="text-sm font-medium text-white hover:font-bold hover:border-b-2 hover:border-white transition-colors">
              About
            </Link>
            <Link to="/contact" className="text-sm font-medium text-white hover:font-bold hover:border-b-2 hover:border-white transition-colors">
              Contact
            </Link>
          </nav>
          
          {/* Mobile Menu Toggle Button */}
          <div className="md:hidden flex items-center">
            <button 
              onClick={toggleMenu}
              className="text-white focus:outline-none"
              aria-expanded={isMenuOpen}
              aria-label="Toggle mobile menu"
            >
              <svg className="h-6 w-6 transition-transform duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                {isMenuOpen ? (
                  // "X" Icon when open
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  // "Hamburger" Icon when closed
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
          
        </div>
      </div>
      
      {/* Mobile Menu Dropdown */}
      {isMenuOpen && (
        <div className="md:hidden flex justify-center w-full bg-zinc-950 border-b border-white/10 shadow-xl">
          <nav className="flex flex-col px-4 pt-4 pb-8 space-y-6">
            <Link 
              to="/" 
              onClick={closeMenu} 
              className="text-sm font-medium text-white hover:font-bold hover:border-b-2 hover:border-white transition-colors w-max pb-1"
            >
              Home
            </Link>
            <Link 
              to="/projects" 
              onClick={closeMenu} 
              className="text-sm font-medium text-white hover:font-bold hover:border-b-2 hover:border-white transition-colors w-max pb-1"
            >
              Projects
            </Link>
            <Link 
              to="/about" 
              onClick={closeMenu} 
              className="text-sm font-medium text-white hover:font-bold hover:border-b-2 hover:border-white transition-colors w-max pb-1"
            >
              About
            </Link>
            <Link 
              to="/contact" 
              onClick={closeMenu} 
              className="text-sm font-medium text-white hover:font-bold hover:border-b-2 hover:border-white transition-colors w-max pb-1"
            >
              Contact
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
};

// Footer Component
export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-red-900 text-white py-8 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center">
        
        <div className="mb-4 md:mb-0 text-center md:text-left">
          <p className="text-sm text-red-100">
            &copy; {currentYear} Merat Rezvany Hesary. All rights reserved.
          </p>
        </div>
        
        <div className="flex space-x-6">
          <a 
            href="https://github.com/ReZvanYY" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="text-red-100 hover:text-white transition-colors"
            aria-label="GitHub"
          >
            GitHub
          </a>
        </div>
      </div>
    </footer>
  );
};