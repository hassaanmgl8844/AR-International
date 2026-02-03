
import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { NAV_LINKS, COMPANY_INFO } from '../constants';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [isOpen]);

  return (
    <>
      <nav className={`fixed top-0 left-0 w-full z-[100] transition-all duration-500 ${
        scrolled || isOpen ? 'bg-white/90 backdrop-blur-xl shadow-lg py-2' : 'bg-transparent py-4'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex-shrink-0 flex items-center">
              <Link to="/" onClick={() => setIsOpen(false)} className="flex items-center space-x-2 group">
                <div className="w-10 h-10 bg-blue-900 rounded-lg flex items-center justify-center group-hover:bg-amber-500 transition-colors duration-300 shadow-md">
                  <span className="text-white font-bold text-xl italic">AR</span>
                </div>
                <span className="text-xl font-bold tracking-tight text-blue-900">
                  INTERNATIONAL
                </span>
              </Link>
            </div>

            {/* Desktop Nav - Only shows on lg (1024px) and above */}
            <div className="hidden lg:flex items-center space-x-8">
              {NAV_LINKS.map((link) => (
                <div key={link.name} className="relative group">
                  {link.locked ? (
                    <div className="flex flex-col items-center">
                      <span className="text-gray-400 opacity-50 cursor-not-allowed font-medium text-sm uppercase tracking-wider">
                        {link.name}
                      </span>
                      <span className="absolute -bottom-10 left-1/2 -translate-x-1/2 bg-gray-900 text-white text-[10px] px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-50">
                        Coming Soon
                      </span>
                    </div>
                  ) : (
                    <Link
                      to={link.path}
                      className={`font-medium text-sm uppercase tracking-wider transition-colors duration-300 ${
                        location.pathname === link.path 
                          ? 'text-amber-600 border-b-2 border-amber-500' 
                          : 'text-blue-900 hover:text-amber-500'
                      }`}
                    >
                      {link.name}
                    </Link>
                  )}
                </div>
              ))}
              <Link 
                to="/contact" 
                className="bg-blue-900 text-white px-6 py-2 rounded-full font-semibold text-sm hover:bg-amber-500 transition-all duration-300 transform hover:scale-105 shadow-lg"
              >
                HIRE TALENT
              </Link>
            </div>

            {/* Mobile/Tablet menu button - Shows on anything below lg (1024px) */}
            <div className="lg:hidden flex items-center">
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="relative z-[110] w-12 h-12 bg-blue-900 rounded-full text-white flex flex-col items-center justify-center space-y-1.5 shadow-xl active:scale-90 transition-transform"
                aria-label="Toggle Menu"
              >
                <span className={`block w-5 h-0.5 bg-current transition-all duration-500 ${isOpen ? 'rotate-45 translate-y-2' : ''}`}></span>
                <span className={`block w-5 h-0.5 bg-current transition-all duration-500 ${isOpen ? 'opacity-0 -translate-x-2' : ''}`}></span>
                <span className={`block w-5 h-0.5 bg-current transition-all duration-500 ${isOpen ? '-rotate-45 -translate-y-2' : ''}`}></span>
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Immersive Mobile/Tablet Nav Overlay */}
      <div className={`fixed inset-0 z-[90] lg:hidden transition-all duration-700 cubic-bezier(0.16, 1, 0.3, 1) ${
        isOpen ? 'translate-x-0' : 'translate-x-full'
      }`}>
        <div className="absolute inset-0 bg-blue-950">
          <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-amber-500/10 blur-[120px] rounded-full animate-pulse" />
          <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-blue-500/10 blur-[120px] rounded-full animate-pulse" style={{ animationDelay: '1s' }} />
        </div>

        <div className="relative h-full flex flex-col pt-24 pb-12 px-8 md:px-20 overflow-y-auto">
          <div className="flex-grow flex flex-col justify-center space-y-4 md:space-y-6">
            <span className="text-amber-500 text-xs font-bold tracking-[0.3em] uppercase mb-4 md:mb-8 block opacity-60">Navigation</span>
            {NAV_LINKS.map((link, idx) => (
              <div 
                key={link.name} 
                className={`transition-all duration-700 transform ${
                  isOpen ? 'translate-x-0 opacity-100' : 'translate-x-12 opacity-0'
                }`}
                style={{ transitionDelay: `${150 + idx * 75}ms` }}
              >
                {link.locked ? (
                  <div className="py-2 opacity-30 select-none">
                    <span className="text-white text-4xl md:text-5xl lg:text-6xl font-serif italic uppercase tracking-wider block">
                      {link.name}
                    </span>
                    <span className="text-[10px] md:text-xs text-amber-500 font-bold uppercase tracking-widest mt-1 block">
                      Coming Soon
                    </span>
                  </div>
                ) : (
                  <Link
                    to={link.path}
                    onClick={() => setIsOpen(false)}
                    className={`block py-2 text-5xl md:text-6xl font-serif font-bold transition-all duration-300 group relative w-fit ${
                      location.pathname === link.path ? 'text-amber-500' : 'text-white hover:text-amber-500'
                    }`}
                  >
                    <span className="relative z-10">{link.name}</span>
                    <span className={`absolute bottom-2 left-0 h-1 bg-amber-500 transition-all duration-500 ${
                      location.pathname === link.path ? 'w-full' : 'w-0 group-hover:w-full'
                    }`} />
                  </Link>
                )}
              </div>
            ))}
          </div>
          
          <div className={`mt-auto pt-8 border-t border-white/10 transition-opacity duration-1000 delay-700 ${isOpen ? 'opacity-40' : 'opacity-0'}`}>
             <div className="flex flex-col md:flex-row md:justify-between items-start md:items-center gap-4">
               <p className="text-white text-[10px] uppercase tracking-widest">AR International &copy; 2026</p>
               <div className="flex space-x-4">
                 <div className="w-1.5 h-1.5 rounded-full bg-amber-500" />
                 <span className="text-white text-[10px] uppercase tracking-widest">Premium Staffing</span>
               </div>
             </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Navbar;
