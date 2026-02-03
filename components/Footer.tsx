
import React from 'react';
import { Link } from 'react-router-dom';
import { COMPANY_INFO, NAV_LINKS } from '../constants';

const Footer: React.FC = () => {
  const SocialIcons = () => (
    <div className="flex space-x-4">
      {/* LinkedIn */}
      <a href="#" className="w-10 h-10 rounded-full border border-gray-700 flex items-center justify-center hover:bg-amber-500 hover:border-amber-500 transition-all duration-300 group" aria-label="LinkedIn">
        <svg className="w-5 h-5 fill-gray-400 group-hover:fill-blue-900 transition-colors" viewBox="0 0 24 24">
          <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
        </svg>
      </a>
      {/* X */}
      <a href="#" className="w-10 h-10 rounded-full border border-gray-700 flex items-center justify-center hover:bg-amber-500 hover:border-amber-500 transition-all duration-300 group" aria-label="X">
        <svg className="w-4 h-4 fill-gray-400 group-hover:fill-blue-900 transition-colors" viewBox="0 0 24 24">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
        </svg>
      </a>
      {/* Facebook */}
      <a href="#" className="w-10 h-10 rounded-full border border-gray-700 flex items-center justify-center hover:bg-amber-500 hover:border-amber-500 transition-all duration-300 group" aria-label="Facebook">
        <svg className="w-5 h-5 fill-gray-400 group-hover:fill-blue-900 transition-colors" viewBox="0 0 24 24">
          <path d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v3.385z"/>
        </svg>
      </a>
      {/* Instagram */}
      <a href="#" className="w-10 h-10 rounded-full border border-gray-700 flex items-center justify-center hover:bg-amber-500 hover:border-amber-500 transition-all duration-300 group" aria-label="Instagram">
        <svg className="w-5 h-5 fill-gray-400 group-hover:fill-blue-900 transition-colors" viewBox="0 0 24 24">
          <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
        </svg>
      </a>
    </div>
  );

  return (
    <footer className="bg-gray-900 text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand Col */}
          <div className="space-y-8">
            <Link to="/" className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-amber-500 rounded flex items-center justify-center">
                <span className="text-blue-900 font-bold text-lg italic">AR</span>
              </div>
              <span className="text-xl font-bold tracking-tight">AR INTERNATIONAL</span>
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed">
              {COMPANY_INFO.tagline}
            </p>
            <div className="space-y-4">
              <Link 
                to="/contact" 
                className="inline-block bg-amber-500 text-blue-900 px-6 py-3 rounded-full font-bold text-sm uppercase tracking-wider hover:bg-white transition-all duration-300"
              >
                Hire Talent Now
              </Link>
              <SocialIcons />
            </div>
          </div>

          {/* Links Col */}
          <div>
            <h4 className="text-lg font-bold mb-6 text-amber-500">Quick Links</h4>
            <ul className="space-y-4">
              {NAV_LINKS.map((link) => (
                <li key={link.name}>
                  {link.locked ? (
                    <div className="flex items-center text-gray-600 cursor-not-allowed group relative w-fit">
                      <span className="mr-2 text-gray-700">›</span> {link.name}
                      <span className="absolute left-full ml-2 opacity-0 group-hover:opacity-100 transition-opacity text-[8px] bg-gray-800 text-amber-500 px-1.5 py-0.5 rounded uppercase tracking-tighter whitespace-nowrap">Coming Soon</span>
                    </div>
                  ) : (
                    <Link to={link.path} className="text-gray-400 hover:text-white transition-colors duration-300 flex items-center">
                      <span className="mr-2 text-amber-500">›</span> {link.name}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* Services Col */}
          <div>
            <h4 className="text-lg font-bold mb-6 text-amber-500">Expertise</h4>
            <ul className="space-y-4">
              <li className="text-gray-400 hover:text-white transition-colors cursor-pointer flex items-center"><span className="mr-2 text-amber-500">›</span> Information Technology</li>
              <li className="text-gray-400 hover:text-white transition-colors cursor-pointer flex items-center"><span className="mr-2 text-amber-500">›</span> Accounting & Finance</li>
              <li className="text-gray-400 hover:text-white transition-colors cursor-pointer flex items-center"><span className="mr-2 text-amber-500">›</span> Legal Professionals</li>
              <li className="text-gray-400 hover:text-white transition-colors cursor-pointer flex items-center"><span className="mr-2 text-amber-500">›</span> Engineering Specialists</li>
              <li className="text-gray-400 hover:text-white transition-colors cursor-pointer flex items-center"><span className="mr-2 text-amber-500">›</span> Operations & Logistics</li>
            </ul>
          </div>

          {/* Contact Col */}
          <div>
            <h4 className="text-lg font-bold mb-6 text-amber-500">Get In Touch</h4>
            <div className="space-y-6 text-gray-400 text-sm">
              <div className="flex items-start">
                <span className="mr-3 text-amber-500 mt-0.5">
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>
                </span>
                <p>{COMPANY_INFO.address}</p>
              </div>
              <div className="flex items-center">
                <span className="mr-3 text-amber-500">
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
                </span>
                <p>{COMPANY_INFO.phone}</p>
              </div>
              <div className="flex items-center">
                <span className="mr-3 text-amber-500">
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="6 9 6 2 18 2 18 9"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8"/></svg>
                </span>
                <p>{COMPANY_INFO.fax}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <p className="text-gray-500 text-xs uppercase tracking-widest">
            © 2026 {COMPANY_INFO.name}. All rights reserved.
          </p>
          <div className="flex space-x-6 text-[10px] uppercase tracking-widest text-gray-500">
            <div className="opacity-40 select-none cursor-not-allowed group relative">
              Privacy Policy
              <span className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 opacity-0 group-hover:opacity-100 transition-opacity bg-amber-500 text-blue-900 px-2 py-0.5 rounded text-[8px] whitespace-nowrap">Coming Soon</span>
            </div>
            <div className="opacity-40 select-none cursor-not-allowed group relative">
              Terms of Service
              <span className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 opacity-0 group-hover:opacity-100 transition-opacity bg-amber-500 text-blue-900 px-2 py-0.5 rounded text-[8px] whitespace-nowrap">Coming Soon</span>
            </div>
            <div className="opacity-40 select-none cursor-not-allowed group relative">
              Sitemap
              <span className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 opacity-0 group-hover:opacity-100 transition-opacity bg-amber-500 text-blue-900 px-2 py-0.5 rounded text-[8px] whitespace-nowrap">Coming Soon</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
