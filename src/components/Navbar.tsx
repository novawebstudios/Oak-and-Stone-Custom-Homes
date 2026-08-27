import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Portfolio', path: '/portfolio' },
    { name: 'Available Homes', path: '/available-homes' },
    { name: 'Completed Homes', path: '/completed-homes' },
    { name: 'Reviews', path: '/reviews' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <header className="sticky top-0 z-50 w-full shadow-lg">
      {/* Main Header / Navbar with Warm Luxury Taupe Background */}
      <nav className="bg-[#5c534c] text-white py-1 px-6 sm:px-10">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          {/* Official Brand Logo */}
          <Link to="/" className="flex items-center group py-0.5">
            <img
              src="/assets/oak_and_stone_logo_transparent.png"
              alt="Oak &amp; Stone Custom Homes Official Logo"
              width={240}
              height={150}
              loading="eager"
              fetchPriority="high"
              className="h-14 sm:h-16 lg:h-18 w-auto object-contain transition-transform group-hover:scale-105"
            />
          </Link>

          {/* Desktop Navigation Links */}
          <div className="hidden lg:flex items-center gap-7 xl:gap-9 text-base sm:text-lg font-serif tracking-wide text-white">
            {navLinks.map((link) => {
              const isActive = location.pathname === link.path;
              return (
                <Link
                  key={link.name}
                  to={link.path}
                  className={`transition-colors duration-200 ${
                    isActive
                      ? 'text-[#c59b27] font-semibold border-b border-[#c59b27] pb-0.5'
                      : 'hover:text-[#c59b27]'
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
          </div>

          {/* Mobile Menu Toggle Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 text-white hover:text-[#c59b27] focus:outline-none"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-[#4e463f] border-t border-white/10 px-6 py-6 mt-4 transition-all">
            <nav className="flex flex-col gap-4 text-base font-serif tracking-wide text-white">
              {navLinks.map((link) => {
                const isActive = location.pathname === link.path;
                return (
                  <Link
                    key={link.name}
                    to={link.path}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`py-2 border-b border-white/10 transition-colors ${
                      isActive ? 'text-[#c59b27] font-semibold' : 'hover:text-[#c59b27]'
                    }`}
                  >
                    {link.name}
                  </Link>
                );
              })}
            </nav>
          </div>
        )}
      </nav>
    </header>
  );
}
