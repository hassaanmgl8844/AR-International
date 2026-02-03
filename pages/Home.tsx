
import React from 'react';
import { Link } from 'react-router-dom';
import { COMPANY_INFO, SERVICES_DATA } from '../constants';
import ScrollReveal from '../components/ScrollReveal';

const Home: React.FC = () => {
  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative min-h-[650px] md:min-h-[700px] lg:h-screen flex items-center pt-32 pb-16 md:pt-32 md:pb-20 lg:pt-20 lg:pb-0">
        <div className="absolute inset-0 z-0 overflow-hidden">
          <div className="absolute inset-0 bg-blue-950/50 z-10" />
          <img 
            src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=2000" 
            alt="Corporate Office" 
            className="w-full h-full object-cover scale-110 animate-[subtle-zoom_20s_infinite_alternate]"
          />
        </div>

        <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="max-w-3xl">
            <ScrollReveal delay={200} direction="up" distance={50}>
              <h1 className="text-4xl md:text-5xl lg:text-7xl font-serif font-bold text-white mb-6 leading-tight drop-shadow-2xl">
                {COMPANY_INFO.heroHeadline}
              </h1>
            </ScrollReveal>
            <ScrollReveal delay={400} direction="up" distance={30}>
              <p className="text-xl md:text-2xl text-white/90 mb-10 leading-relaxed font-light drop-shadow-lg">
                {COMPANY_INFO.heroSubline}
              </p>
            </ScrollReveal>
            <ScrollReveal delay={600} direction="up" distance={20}>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link 
                  to="/services" 
                  className="bg-amber-500 text-blue-900 px-8 py-4 rounded font-bold text-lg hover:bg-white transition-all duration-300 text-center shadow-lg transform hover:-translate-y-1 active:scale-95"
                >
                  View Our Services
                </Link>
                <Link 
                  to="/contact" 
                  className="bg-white/10 backdrop-blur-md text-white border border-white/30 px-8 py-4 rounded font-bold text-lg hover:bg-white/20 transition-all duration-300 text-center shadow-lg transform hover:-translate-y-1 active:scale-95"
                >
                  Contact Us
                </Link>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Trust Blocks / Stats */}
      <section className="py-12 md:py-16 lg:py-20 bg-white border-y relative z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-0 text-center items-center">
            <ScrollReveal delay={100} direction="up" className="md:border-r border-gray-100 px-4">
              <div className="space-y-1 md:space-y-2">
                <h3 className="text-4xl md:text-5xl font-serif font-bold text-blue-900">40+</h3>
                <p className="text-gray-500 uppercase tracking-widest text-[10px] md:text-xs font-bold">Years of Excellence</p>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={300} direction="up" className="md:border-r border-gray-100 px-4">
              <div className="space-y-1 md:space-y-2">
                <h3 className="text-4xl md:text-5xl font-serif font-bold text-blue-900">1982</h3>
                <p className="text-gray-500 uppercase tracking-widest text-[10px] md:text-xs font-bold">Year Founded</p>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={500} direction="up" className="px-4">
              <div className="space-y-1 md:space-y-2">
                <h3 className="text-4xl md:text-5xl font-serif font-bold text-blue-900">7+</h3>
                <p className="text-gray-500 uppercase tracking-widest text-[10px] md:text-xs font-bold">Core Industries</p>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* About Snippet */}
      <section className="py-20 md:py-24 bg-gray-50 overflow-hidden lg:overflow-visible">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center gap-12 md:gap-16 lg:gap-24">
            {/* Image Column */}
            <div className="w-full lg:w-1/2 relative block md:hidden lg:block">
               <ScrollReveal direction="right" distance={60}>
                 <div className="relative">
                   <div className="absolute -top-4 -left-4 w-16 h-16 md:w-24 md:h-24 bg-amber-500 rounded -z-10" />
                   <img 
                     src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=1000" 
                     alt="Professional Excellence"
                     className="rounded-lg shadow-2xl relative z-10 w-full object-cover h-[300px] md:h-[400px] lg:h-[550px]"
                   />
                   <div className="absolute -bottom-6 right-0 md:-right-4 lg:-right-12 bg-blue-900 text-white p-6 md:p-8 rounded shadow-2xl z-20 hidden md:block max-w-[80%] md:max-w-xs lg:max-w-sm">
                     <p className="font-serif italic text-lg md:text-xl lg:text-2xl leading-relaxed">
                       "Connecting talent with opportunity since 1982."
                     </p>
                     <div className="mt-4 h-1 w-12 bg-amber-500" />
                   </div>
                 </div>
               </ScrollReveal>
            </div>
            
            {/* Text Column */}
            <div className="w-full lg:w-1/2 mt-8 md:mt-0 lg:mt-0 text-left md:text-center lg:text-left mx-auto max-w-2xl lg:max-w-none">
              <ScrollReveal direction="left" distance={60}>
                <span className="text-amber-600 font-bold uppercase tracking-widest text-xs md:text-sm block mb-4">Our History</span>
                <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold text-blue-900 mb-6 md:mb-8 leading-tight">
                  A Legacy of Connecting Professionals
                </h2>
                <p className="text-base md:text-lg text-gray-600 mb-6 leading-relaxed">
                  AR International has been connecting talented professionals with leading businesses for over 40 years. Founded in 1982, we have established ourselves as a cornerstone of the Miami Lakes business community.
                </p>
                <p className="text-base md:text-lg text-gray-600 mb-8 leading-relaxed">
                  Our commitment to excellence and deep understanding of the local and regional markets allows us to deliver highly skilled professionals who help our clients succeed in an ever-evolving landscape.
                </p>
                <div className="flex items-center justify-start md:justify-center lg:justify-start space-x-4">
                   <div className="h-[2px] w-12 bg-amber-500" />
                   <span className="font-bold text-blue-900 text-sm md:text-base">Miami Lakes, Florida</span>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Services Grid */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <ScrollReveal direction="down">
              <span className="text-amber-600 font-bold uppercase tracking-widest text-sm block mb-4">Expertise</span>
              <h2 className="text-4xl md:text-5xl font-serif font-bold text-blue-900 mb-6">Our Core Industries</h2>
              <p className="text-lg text-gray-600">
                We specialize in several high-demand industries, providing tailored staffing solutions for unique organizational needs.
              </p>
            </ScrollReveal>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {SERVICES_DATA.slice(0, 6).map((service, index) => (
              <ScrollReveal key={service.id} delay={index * 100} direction="up" distance={40} className="h-full">
                <div className="group h-full bg-gray-50 p-8 md:p-10 rounded-xl border border-transparent hover:border-amber-500/20 hover:bg-white hover:shadow-2xl transition-all duration-500 flex flex-col items-start transform hover:-translate-y-2">
                  <div className="w-fit min-w-[3.5rem] px-4 h-10 bg-blue-900/10 rounded-lg flex items-center justify-center mb-8 group-hover:bg-amber-500 transition-colors duration-300">
                    <span className="text-blue-900 font-bold group-hover:text-white transition-colors uppercase text-[10px] md:text-xs tracking-widest whitespace-nowrap">
                      {service.id}
                    </span>
                  </div>
                  <h3 className="text-2xl font-serif font-bold text-blue-900 mb-4 leading-tight">{service.title}</h3>
                  <p className="text-gray-600 leading-relaxed mb-8 flex-grow">
                    {service.description}
                  </p>
                  <Link to="/services" className="text-amber-600 font-bold text-xs md:text-sm uppercase tracking-wider flex items-center group-hover:translate-x-2 transition-transform">
                    Learn More <span className="ml-2 font-sans">→</span>
                  </Link>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal direction="up" distance={50}>
            <div className="relative overflow-hidden bg-gradient-to-r from-blue-900 via-blue-800 to-blue-900 rounded-3xl p-12 md:p-20 shadow-2xl text-center">
              <div className="absolute top-0 right-0 -mr-20 -mt-20 w-64 h-64 bg-amber-500/10 rounded-full blur-3xl" />
              <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl" />
              <div className="relative z-10">
                <h2 className="text-4xl md:text-5xl font-serif font-bold text-white mb-8">
                  Ready to find the right talent?
                </h2>
                <p className="text-xl text-blue-100 mb-10 max-w-2xl mx-auto font-light">
                  Join the hundreds of businesses that have grown with AR International professionals over the last four decades.
                </p>
                <Link 
                  to="/contact" 
                  className="inline-block bg-amber-500 text-blue-900 px-10 py-5 rounded-full font-bold text-lg hover:bg-white transition-all duration-300 shadow-xl"
                >
                  Contact Us Today
                </Link>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <style>{`
        @keyframes subtle-zoom {
          from { transform: scale(1.05); }
          to { transform: scale(1.15); }
        }
      `}</style>
    </div>
  );
};

export default Home;
