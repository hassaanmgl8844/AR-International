
import React from 'react';
import { Link } from 'react-router-dom';
import ScrollReveal from '../components/ScrollReveal';

const ComingSoon: React.FC = () => {
  return (
    <div className="min-h-screen flex items-center justify-center pt-20 bg-gray-50 overflow-hidden relative">
      {/* Decorative Background Elements */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-900/5 blur-[100px] rounded-full" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-amber-500/5 blur-[100px] rounded-full" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        <ScrollReveal direction="up" distance={40}>
          <div className="w-24 h-24 bg-blue-900 rounded-2xl flex items-center justify-center mx-auto mb-8 shadow-2xl rotate-3">
             <span className="text-white font-bold text-4xl italic">AR</span>
          </div>
          <span className="text-amber-600 font-bold uppercase tracking-[0.4em] text-sm mb-6 block">Module Under Construction</span>
          <h1 className="text-5xl md:text-7xl font-serif font-bold text-blue-900 mb-8 tracking-tighter">
            Elevating Our <br/><span className="italic text-amber-500 underline decoration-amber-200 underline-offset-8">Digital Presence</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-12 font-light leading-relaxed">
            This section of the AR International 2026 platform is currently being optimized to ensure the highest standard of professional service.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-6">
            <Link 
              to="/" 
              className="bg-blue-900 text-white px-10 py-4 rounded-full font-bold shadow-xl hover:bg-amber-500 transition-all duration-300 transform hover:-translate-y-1"
            >
              Back to Corporate Home
            </Link>
            <Link 
              to="/contact" 
              className="bg-white text-blue-900 border border-blue-100 px-10 py-4 rounded-full font-bold shadow-md hover:bg-gray-50 transition-all duration-300 transform hover:-translate-y-1"
            >
              Speak with a Consultant
            </Link>
          </div>
        </ScrollReveal>
      </div>
    </div>
  );
};

export default ComingSoon;
