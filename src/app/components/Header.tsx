import React, { useState, useEffect } from 'react';
import { NavLink, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X, Globe } from 'lucide-react';
import { Button } from './ui/button';
import { cn } from './ui/utils';

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  // Determine if current route is Korean
  const isKorean = location.pathname.startsWith('/ko');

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

  // Navigation links - switch based on language
  const navLinksEn = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Curriculum', path: '/curriculum' },
    { name: 'Facilities', path: '/facilities' },
    { name: 'Success Stories', path: '/success-stories' },
    { name: 'FAQ', path: '/faq' },
    { name: 'Contact', path: '/contact' },
  ];

  const navLinksKo = [
    { name: '홈', path: '/ko' },
    { name: '소개', path: '/ko/about' },
    { name: '커리큘럼', path: '/ko/curriculum' },
    { name: '시설', path: '/ko/facilities' },
    { name: '성공 스토리', path: '/ko/success-stories' },
    { name: 'FAQ', path: '/ko/faq' },
    { name: '연락처', path: '/ko/contact' },
  ];

  const navLinks = isKorean ? navLinksKo : navLinksEn;

  // Toggle language
  const toggleLanguage = () => {
    const currentPath = location.pathname;
    if (isKorean) {
      // Switch to English
      const enPath = currentPath.replace('/ko', '') || '/';
      navigate(enPath);
    } else {
      // Switch to Korean
      const koPath = currentPath === '/' ? '/ko' : `/ko${currentPath}`;
      navigate(koPath);
    }
  };

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300 font-body',
        isScrolled
          ? 'bg-[#0a0a0f]/95 backdrop-blur-md shadow-[0_0_30px_rgba(0,240,255,0.1)] py-2'
          : 'bg-[#0a0a0f]/80 backdrop-blur-sm py-4'
      )}
    >
      <div className="container mx-auto px-4 md:px-6 flex items-center justify-between">
        {/* Logo */}
        <NavLink to={isKorean ? "/ko" : "/"} className="flex items-center gap-2 group">
          <img
            src="/images/logo.png"
            alt="Newton School"
            className="h-12 w-auto object-contain group-hover:drop-shadow-[0_0_15px_rgba(0,240,255,0.6)] transition-all duration-300"
          />
        </NavLink>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-6">
          {navLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              className={({ isActive }) =>
                cn(
                  'text-sm font-medium transition-all duration-300 relative py-1 uppercase tracking-wide',
                  isActive
                    ? 'text-[#00f0ff] drop-shadow-[0_0_10px_rgba(0,240,255,0.5)]'
                    : 'text-gray-400 hover:text-white'
                )
              }
            >
              {({ isActive }) => (
                <>
                  {link.name}
                  {isActive && (
                    <span className="absolute -bottom-1 left-0 right-0 h-0.5 bg-gradient-to-r from-[#00f0ff] to-[#9d4edd] rounded-full" />
                  )}
                </>
              )}
            </NavLink>
          ))}

          {/* Language Toggle */}
          <button
            onClick={toggleLanguage}
            className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-gray-400 hover:text-white hover:border-[#00f0ff]/50 transition-all"
          >
            <Globe size={16} />
            <span className="text-sm font-medium">{isKorean ? 'EN' : '한국어'}</span>
          </button>

          <Button
            asChild
            variant="neonFilled"
            size="lg"
            className="rounded-xl ml-2"
          >
            <NavLink to={isKorean ? "/ko/contact" : "/contact"}>
              {isKorean ? '상담 예약' : 'Consultation'}
            </NavLink>
          </Button>
        </nav>

        {/* Mobile Controls */}
        <div className="lg:hidden flex items-center gap-3">
          {/* Language Toggle (Mobile) */}
          <button
            onClick={toggleLanguage}
            className="flex items-center gap-1 px-2 py-1 rounded-lg bg-white/5 border border-white/10 text-gray-400"
          >
            <Globe size={14} />
            <span className="text-xs font-medium">{isKorean ? 'EN' : 'KO'}</span>
          </button>

          {/* Menu Button */}
          <button
            className="text-[#00f0ff] hover:text-white transition-colors"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="absolute top-full left-0 right-0 bg-[#0a0a0f]/98 backdrop-blur-md border-t border-white/10 lg:hidden flex flex-col p-4 animate-in slide-in-from-top-5">
          {navLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              className={({ isActive }) =>
                cn(
                  'py-3 px-4 rounded-xl text-base font-medium transition-all duration-300 uppercase tracking-wide',
                  isActive
                    ? 'bg-[#00f0ff]/10 text-[#00f0ff] border border-[#00f0ff]/30'
                    : 'text-gray-400 hover:bg-white/5 hover:text-white'
                )
              }
            >
              {link.name}
            </NavLink>
          ))}
          <div className="mt-4 pt-4 border-t border-white/10">
            <Button variant="neonFilled" className="w-full rounded-xl" asChild>
              <NavLink to={isKorean ? "/ko/contact" : "/contact"}>
                {isKorean ? '상담 예약하기' : 'Book Consultation'}
              </NavLink>
            </Button>
          </div>
        </div>
      )}
    </header>
  );
}
