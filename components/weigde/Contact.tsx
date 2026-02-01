
import React from 'react';

const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-24 bg-cream overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <span className="text-gold uppercase tracking-[0.2em] text-sm font-semibold mb-4 block">Get in Touch</span>
            <h2 className="text-4xl md:text-5xl font-bold mb-8 text-chocolate italic serif">Visit Our Studio</h2>
            
            <div className="space-y-10">
              <div className="flex items-start gap-6">
                <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-md flex-shrink-0 text-gold">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                </div>
                <div>
                  <h4 className="text-lg font-bold text-chocolate mb-1">Our Location</h4>
                  <p className="text-chocolate/60 font-light leading-relaxed">
                    123 Pastry Avenue, Sweet District<br />
                    New York, NY 10012
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-6">
                <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-md flex-shrink-0 text-gold">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                </div>
                <div>
                  <h4 className="text-lg font-bold text-chocolate mb-1">Studio Hours</h4>
                  <p className="text-chocolate/60 font-light leading-relaxed">
                    Mon - Fri: 08:00 AM - 07:00 PM<br />
                    Sat - Sun: 09:00 AM - 05:00 PM
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-6">
                <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-md flex-shrink-0 text-gold">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                </div>
                <div>
                  <h4 className="text-lg font-bold text-chocolate mb-1">Contact Details</h4>
                  <p className="text-chocolate/60 font-light leading-relaxed">
                    Email: hello@caklora.com<br />
                    Phone: +1 (800) CAKLORA
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="bg-white p-4 rounded-[2rem] shadow-2xl rotate-3 transform hover:rotate-0 transition-transform duration-500">
              <img 
                src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&q=80&w=800" 
                alt="Cafe Interior" 
                className="rounded-[1.5rem] w-full h-[450px] object-cover"
              />
              <div className="absolute -bottom-8 -right-8 bg-gold text-white p-8 rounded-full shadow-xl">
                <p className="text-center font-bold text-lg leading-tight italic serif">Freshly<br />Baked</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
