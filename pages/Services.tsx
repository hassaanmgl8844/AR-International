
import React from 'react';
import { Link } from 'react-router-dom';
import { SERVICES_DATA } from '../constants';
import ScrollReveal from '../components/ScrollReveal';

const Services: React.FC = () => {
  return (
    <div className="pt-20">
      {/* Page Header */}
      <section className="bg-blue-900 py-24 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-white/5 skew-x-[-20deg] translate-x-1/2" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <ScrollReveal>
             <span className="text-amber-500 font-bold uppercase tracking-widest text-sm mb-4 block">What We Do</span>
             <h1 className="text-5xl md:text-7xl font-serif font-bold text-white mb-8">Professional Staffing</h1>
             <p className="text-xl text-blue-100 max-w-3xl mx-auto font-light leading-relaxed">
               AR International delivers highly skilled professionals across multiple industries to help businesses succeed. Our focus is on precision, reliability, and excellence.
             </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-1 lg:grid-cols-2 gap-12">
            {SERVICES_DATA.map((service, index) => (
              <ScrollReveal key={service.id} delay={index * 100}>
                <div className="bg-white rounded-2xl overflow-hidden shadow-xl border border-gray-100 hover:shadow-2xl transition-shadow duration-500 group h-full">
                  <div className="flex flex-col md:flex-row h-full">
                    <div className="md:w-1/4 lg:w-1/3 bg-blue-900 p-8 flex items-center justify-center relative overflow-hidden group-hover:bg-amber-500 transition-colors duration-500">
                       <div className="absolute inset-0 opacity-10 flex items-center justify-center">
                         <span className="text-white text-9xl font-bold italic rotate-12">{service.id[0]}</span>
                       </div>
                       <h3 className="text-2xl md:text-xl lg:text-3xl font-serif font-bold text-white relative z-10 text-center break-words">{service.title.split(' ')[0]}</h3>
                    </div>
                    <div className="md:w-3/4 lg:w-2/3 p-8 lg:p-10 flex flex-col justify-center">
                      <h4 className="text-2xl font-serif font-bold text-blue-900 mb-4">{service.title}</h4>
                      <p className="text-gray-600 leading-relaxed text-lg mb-6">
                        {service.description}
                      </p>
                      <div className="flex items-center space-x-2 text-amber-600 font-bold text-sm tracking-widest uppercase">
                        <span>Reliability</span>
                        <span>•</span>
                        <span>Expertise</span>
                      </div>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Methodology Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gray-900 rounded-[2.5rem] md:rounded-[3rem] px-6 py-12 md:p-16 lg:p-24 flex flex-col lg:flex-row items-center gap-12 md:gap-16 relative overflow-hidden">
             <div className="absolute top-0 right-0 w-64 h-64 bg-amber-500/10 rounded-full blur-3xl -mr-32 -mt-32" />
             
             <div className="w-full lg:w-1/2">
                <ScrollReveal>
                  <h2 className="text-3xl md:text-5xl font-serif font-bold text-white mb-8 md:mb-12">Our Recruitment Standard</h2>
                  <div className="space-y-10 md:space-y-12">
                    <div className="flex gap-4 md:gap-6">
                      <div className="flex-shrink-0 w-10 h-10 md:w-12 md:h-12 rounded-full border border-amber-500 flex items-center justify-center text-amber-500 font-bold text-lg md:text-xl">1</div>
                      <div>
                        <h4 className="text-white text-xl font-bold mb-2">Deep Vetting</h4>
                        <p className="text-gray-400 text-sm md:text-base leading-relaxed">We don't just find resumes; we verify skills, culture fit, and professional track records for every candidate.</p>
                      </div>
                    </div>
                    <div className="flex gap-4 md:gap-6">
                      <div className="flex-shrink-0 w-10 h-10 md:w-12 md:h-12 rounded-full border border-amber-500 flex items-center justify-center text-amber-500 font-bold text-lg md:text-xl">2</div>
                      <div>
                        <h4 className="text-white text-xl font-bold mb-2">Industry Insight</h4>
                        <p className="text-gray-400 text-sm md:text-base leading-relaxed">Our consultants are specialists in their fields, understanding the technical nuances of IT, Legal, and Engineering.</p>
                      </div>
                    </div>
                    <div className="flex gap-4 md:gap-6">
                      <div className="flex-shrink-0 w-10 h-10 md:w-12 md:h-12 rounded-full border border-amber-500 flex items-center justify-center text-amber-500 font-bold text-lg md:text-xl">3</div>
                      <div>
                        <h4 className="text-white text-xl font-bold mb-2">Long-term Success</h4>
                        <p className="text-gray-400 text-sm md:text-base leading-relaxed">Our goal is retention and impact. We measure our success by the long-term value our professionals bring to your team.</p>
                      </div>
                    </div>
                  </div>
                </ScrollReveal>
             </div>
             <div className="w-full lg:w-1/2 mt-4 md:mt-0">
               <ScrollReveal>
                 <img 
                   src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&q=80&w=1000" 
                   alt="Staffing Process" 
                   className="rounded-2xl shadow-2xl grayscale hover:grayscale-0 transition-all duration-700 h-[300px] md:h-[400px] lg:h-[500px] w-full object-cover"
                 />
               </ScrollReveal>
             </div>
          </div>
        </div>
      </section>

      {/* Footer CTA */}
      <section className="py-24 text-center">
        <ScrollReveal>
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-blue-900 mb-8 px-4">Need specialized expertise?</h2>
          <Link to="/contact" className="bg-blue-900 text-white px-12 py-5 rounded-full font-bold text-xl hover:bg-amber-500 transition-all duration-300 shadow-xl inline-block">
            Start the Conversation
          </Link>
        </ScrollReveal>
      </section>
    </div>
  );
};

export default Services;
