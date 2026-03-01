
import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';

const Navbar: React.FC = () => {
  const location = useLocation();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Destinations', path: '/destinations' },
    { name: 'Plan Trip', path: '/plan-trip' },
    { name: 'Journal', path: '/journal' },
    { name: 'About', path: '/about' },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-in-out ${
        isScrolled ? 'py-1' : 'py-2'
      }`}
    >
      <div className={`mx-auto max-w-5xl px-4 rounded-full transition-all duration-500 ${
        isScrolled ? 'glass-nav bg-white/90 shadow-sm border border-black/5' : ''
      }`}>
        <div className="flex items-center justify-between py-1 px-2">
          <Link to="/" className="flex items-center gap-1.5 group">
            <div className="flex h-6 w-6 items-center justify-center text-primary">
              <span className="material-symbols-outlined text-xl transition-transform group-hover:rotate-12">explore</span>
            </div>
            <h1 className="text-lg font-bold tracking-tight text-[#181311] font-display">Dahsoon</h1>
          </Link>

          <div className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`text-[9px] font-black uppercase tracking-[0.2em] transition-all hover:text-primary ${
                  isActive(link.path) 
                    ? 'text-primary' 
                    : 'text-[#181311]/60'
                }`}
              >
                {link.name}
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <Link 
              to="/login"
              className="hidden sm:flex h-8 px-5 items-center justify-center rounded-full bg-primary text-white text-[9px] font-black uppercase tracking-widest hover:bg-background-dark transition-all active:scale-95"
            >
              Login
            </Link>
            <button 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="flex h-7 w-7 items-center justify-center rounded-full bg-gray-100 md:hidden hover:bg-gray-200 transition-colors"
            >
              <span className="material-symbols-outlined text-lg">{mobileMenuOpen ? 'close' : 'menu'}</span>
            </button>
          </div>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="absolute top-full left-0 right-0 mt-2 mx-4 bg-white/95 backdrop-blur-xl rounded-2xl p-4 shadow-2xl md:hidden border border-gray-100 flex flex-col gap-3 animate-in fade-in slide-in-from-top-2 duration-300">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              onClick={() => setMobileMenuOpen(false)}
              className={`text-[10px] font-black uppercase tracking-widest py-1.5 border-b border-gray-50 ${
                isActive(link.path) ? 'text-primary' : 'text-[#181311]'
              }`}
            >
              {link.name}
            </Link>
          ))}
          <Link 
            to="/login"
            onClick={() => setMobileMenuOpen(false)}
            className="h-10 w-full rounded-xl bg-primary text-white flex items-center justify-center font-black text-[10px] uppercase tracking-widest mt-1 hover:bg-background-dark transition-colors"
          >
            Login
          </Link>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
