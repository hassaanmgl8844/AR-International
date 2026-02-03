
import React, { useState } from 'react';
import { COMPANY_INFO } from '../constants';
import ScrollReveal from '../components/ScrollReveal';

const Contact: React.FC = () => {
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <div className="pt-20">
      {/* Page Header */}
      <section className="bg-gray-50 py-24 border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <ScrollReveal direction="down">
            <span className="text-amber-600 font-bold uppercase tracking-widest text-sm mb-4 block">Connect</span>
            <h1 className="text-5xl md:text-7xl font-serif font-bold text-blue-900 mb-8 tracking-tight">Contact Us</h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto font-light leading-relaxed">
              Whether you are seeking talent or looking for your next career move, we look forward to connecting with you.
            </p>
          </ScrollReveal>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row gap-16">
            
            {/* Contact Info Side */}
            <div className="w-full lg:w-1/3 space-y-12">
              <ScrollReveal direction="right">
                <div>
                  <h3 className="text-2xl font-serif font-bold text-blue-900 mb-6 border-b pb-4">Our Office</h3>
                  <div className="space-y-6 text-lg text-gray-600">
                    <div className="flex items-start">
                      <div className="w-10 h-10 bg-blue-50 text-blue-900 rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>
                      </div>
                      <p>{COMPANY_INFO.address}</p>
                    </div>
                    <div className="flex items-center">
                      <div className="w-10 h-10 bg-blue-50 text-blue-900 rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
                      </div>
                      <p>{COMPANY_INFO.phone}</p>
                    </div>
                    <div className="flex items-center">
                      <div className="w-10 h-10 bg-blue-50 text-blue-900 rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="6 9 6 2 18 2 18 9"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8"/></svg>
                      </div>
                      <p>{COMPANY_INFO.fax}</p>
                    </div>
                  </div>
                </div>

                <div className="pt-8">
                  <h3 className="text-2xl font-serif font-bold text-blue-900 mb-6 border-b pb-4">Business Hours</h3>
                  <div className="space-y-2 text-gray-600">
                    <div className="flex justify-between">
                      <span>Monday — Friday</span>
                      <span className="font-bold">9:00 AM – 5:00 PM</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Saturday — Sunday</span>
                      <span className="text-amber-600 font-bold italic">Closed</span>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            </div>

            {/* Contact Form Side */}
            <div className="w-full lg:w-2/3">
              <ScrollReveal direction="left">
                <div className="bg-gray-50 p-10 md:p-16 rounded-[2rem] shadow-xl border border-gray-100">
                  {submitted ? (
                    <div className="text-center py-20 space-y-4">
                       <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto text-4xl">✓</div>
                       <h2 className="text-3xl font-serif font-bold text-blue-900">Message Sent!</h2>
                       <p className="text-gray-600">Thank you for reaching out. A representative will contact you shortly.</p>
                       <button onClick={() => setSubmitted(false)} className="text-blue-900 underline font-bold">Send another message</button>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit} className="space-y-8">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div className="space-y-2">
                          <label className="text-sm font-bold uppercase tracking-wider text-blue-900">Your Name</label>
                          <input 
                            required
                            type="text" 
                            className="w-full bg-white border border-gray-200 p-4 rounded-xl focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all outline-none"
                            placeholder="John Doe"
                            value={formState.name}
                            onChange={(e) => setFormState({...formState, name: e.target.value})}
                          />
                        </div>
                        <div className="space-y-2">
                          <label className="text-sm font-bold uppercase tracking-wider text-blue-900">Email Address</label>
                          <input 
                            required
                            type="email" 
                            className="w-full bg-white border border-gray-200 p-4 rounded-xl focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all outline-none"
                            placeholder="john@example.com"
                            value={formState.email}
                            onChange={(e) => setFormState({...formState, email: e.target.value})}
                          />
                        </div>
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-bold uppercase tracking-wider text-blue-900">Subject</label>
                        <select 
                          className="w-full bg-white border border-gray-200 p-4 rounded-xl focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all outline-none"
                          value={formState.subject}
                          onChange={(e) => setFormState({...formState, subject: e.target.value})}
                        >
                          <option value="">Select an Option</option>
                          <option value="Hiring Talent">Hiring Talent</option>
                          <option value="Seeking a Job">Seeking a Job</option>
                          <option value="General Inquiry">General Inquiry</option>
                        </select>
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-bold uppercase tracking-wider text-blue-900">Message</label>
                        <textarea 
                          rows={6}
                          className="w-full bg-white border border-gray-200 p-4 rounded-xl focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all outline-none resize-none"
                          placeholder="Tell us how we can help..."
                          value={formState.message}
                          onChange={(e) => setFormState({...formState, message: e.target.value})}
                        />
                      </div>
                      <button 
                        type="submit" 
                        className="w-full bg-blue-900 text-white font-bold py-5 rounded-xl hover:bg-amber-500 transition-all duration-300 shadow-lg transform hover:-translate-y-1 active:scale-95"
                      >
                        SUBMIT INQUIRY
                      </button>
                    </form>
                  )}
                </div>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal direction="up">
            <div className="relative h-[400px] bg-gray-200 rounded-[3rem] shadow-inner overflow-hidden flex items-center justify-center border-8 border-white">
               <div className="absolute inset-0 bg-gray-300 animate-pulse" />
               <div className="relative z-10 text-center space-y-4">
                 <div className="w-16 h-16 bg-blue-900 text-white rounded-full flex items-center justify-center mx-auto shadow-xl">
                   📍
                 </div>
                 <h3 className="text-2xl font-serif font-bold text-blue-900">AR International Headquarters</h3>
                 <p className="text-gray-600 font-bold uppercase tracking-widest text-xs">Miami Lakes, Florida</p>
                 <a 
                   href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(COMPANY_INFO.address)}`} 
                   target="_blank" 
                   rel="noopener noreferrer"
                   className="inline-block mt-4 bg-white text-blue-900 px-6 py-2 rounded-full text-sm font-bold shadow-md hover:bg-blue-900 hover:text-white transition-all"
                 >
                   Open in Maps
                 </a>
               </div>
               {/* Aesthetic overlay representing a stylized 2026 map */}
               <div className="absolute inset-0 opacity-20 pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, #1e3a8a 1px, transparent 0)', backgroundSize: '40px 40px' }} />
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
};

export default Contact;
