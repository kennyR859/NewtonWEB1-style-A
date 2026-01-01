import React, { useState, useEffect } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { Menu, X, GraduationCap } from 'lucide-react';
import { Button } from './ui/button';
import { cn } from './ui/utils';

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location]);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Curriculum', path: '/curriculum' },
    { name: 'Facilities', path: '/facilities' },
    { name: 'Success Stories', path: '/success-stories' },
    { name: 'FAQ', path: '/faq' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300 font-ui',
        isScrolled ? 'bg-white/95 backdrop-blur-md shadow-md py-2' : 'bg-white py-4'
      )}
    >
      <div className="container mx-auto px-4 md:px-6 flex items-center justify-between">
        <NavLink to="/" className="flex items-center gap-2 group">
          <div className="bg-gradient-to-br from-[#1E3A5F] to-[#2563EB] p-2 rounded-lg text-white group-hover:shadow-lg transition-all duration-300">
            <GraduationCap size={24} />
          </div>
          <div className="flex flex-col">
            <span className="font-heading font-bold text-xl text-[#1E3A5F] leading-none">Newton</span>
            <span className="font-heading font-semibold text-sm text-[#059669] leading-none tracking-widest">SCHOOL</span>
          </div>
        </NavLink>

        <nav className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              className={({ isActive }) =>
                cn(
                  'text-sm font-medium transition-colors hover:text-[#2563EB] relative py-1',
                  isActive ? 'text-[#2563EB]' : 'text-[#334155]'
                )
              }
            >
              {({ isActive }) => (
                <>
                  {link.name}
                  {isActive && (
                    <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1 h-1 bg-[#059669] rounded-full" />
                  )}
                </>
              )}
            </NavLink>
          ))}
          <Button
            asChild
            className="bg-gradient-to-br from-[#1E3A5F] to-[#2563EB] hover:shadow-lg hover:shadow-blue-500/30 text-white rounded-xl px-6"
          >
            <NavLink to="/contact">Consultation</NavLink>
          </Button>
        </nav>

        <button
          className="lg:hidden text-[#1E3A5F]"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {isMobileMenuOpen && (
        <div className="absolute top-full left-0 right-0 bg-white shadow-lg border-t border-gray-100 lg:hidden flex flex-col p-4 animate-in slide-in-from-top-5">
          {navLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              className={({ isActive }) =>
                cn(
                  'py-3 px-4 rounded-lg text-base font-medium transition-colors',
                  isActive ? 'bg-blue-50 text-[#2563EB]' : 'text-[#334155] hover:bg-gray-50'
                )
              }
            >
              {link.name}
            </NavLink>
          ))}
          <div className="mt-4 pt-4 border-t border-gray-100">
            <Button className="w-full bg-[#1E3A5F] text-white" asChild>
              <NavLink to="/contact">Book Consultation</NavLink>
            </Button>
          </div>
        </div>
      )}
    </header>
  );
}
