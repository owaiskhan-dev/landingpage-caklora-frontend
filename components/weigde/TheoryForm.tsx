
import React, { useState } from 'react';
import Button from '../shares/Button';

const TheoryForm: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <section id="theory-form" className="py-24 bg-cream relative overflow-hidden">
      {/* Decorative SVG Pattern */}
      <div className="absolute top-0 right-0 opacity-5 pointer-events-none translate-x-1/2 -translate-y-1/2">
        <svg width="600" height="600" viewBox="0 0 100 100">
          <circle cx="50" cy="50" r="40" stroke="currentColor" fill="none" strokeWidth="0.5" />
        </svg>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="bg-white rounded-[3rem] shadow-2xl overflow-hidden flex flex-col lg:flex-row max-w-6xl mx-auto">
          {/* Form Content */}
          <div className="lg:w-7/12 p-8 md:p-16">
            <span className="text-gold uppercase tracking-[0.2em] text-xs font-semibold mb-2 block">Personalized Service</span>
            <h2 className="text-4xl font-bold mb-8 text-chocolate">Theory of Taste Form</h2>
            
            {submitted ? (
              <div className="bg-green-50 text-green-800 p-8 rounded-2xl border border-green-100 animate-fade-in">
                <h3 className="text-xl font-bold mb-2">Inquiry Received!</h3>
                <p>Thank you for choosing Caklora. Our artisan consultants will contact you within 24 hours to finalize your masterpiece.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs uppercase tracking-widest font-semibold text-chocolate/60">Full Name</label>
                  <input required type="text" className="w-full bg-cream/50 border-b border-gold/20 focus:border-gold outline-none py-3 px-4 rounded-lg transition-all" placeholder="Enter your name" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs uppercase tracking-widest font-semibold text-chocolate/60">Phone Number</label>
                  <input required type="tel" className="w-full bg-cream/50 border-b border-gold/20 focus:border-gold outline-none py-3 px-4 rounded-lg transition-all" placeholder="e.g. +1 234 567 890" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs uppercase tracking-widest font-semibold text-chocolate/60">Cake Type</label>
                  <select required className="w-full bg-cream/50 border-b border-gold/20 focus:border-gold outline-none py-3 px-4 rounded-lg transition-all appearance-none cursor-pointer">
                    <option value="">Select Category</option>
                    <option value="birthday">Birthday Cake</option>
                    <option value="wedding">Wedding Cake</option>
                    <option value="custom">Custom Themed Cake</option>
                    <option value="cupcakes">Luxury Cupcakes</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-xs uppercase tracking-widest font-semibold text-chocolate/60">Cake Flavor</label>
                  <input required type="text" className="w-full bg-cream/50 border-b border-gold/20 focus:border-gold outline-none py-3 px-4 rounded-lg transition-all" placeholder="e.g. Belgian Chocolate" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs uppercase tracking-widest font-semibold text-chocolate/60">Size / Weight</label>
                  <input required type="text" className="w-full bg-cream/50 border-b border-gold/20 focus:border-gold outline-none py-3 px-4 rounded-lg transition-all" placeholder="e.g. 2kg or 8-inch" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs uppercase tracking-widest font-semibold text-chocolate/60">Delivery Date</label>
                  <input required type="date" className="w-full bg-cream/50 border-b border-gold/20 focus:border-gold outline-none py-3 px-4 rounded-lg transition-all" />
                </div>
                <div className="md:col-span-2 space-y-2">
                  <label className="text-xs uppercase tracking-widest font-semibold text-chocolate/60">Message on Cake</label>
                  <textarea rows={2} className="w-full bg-cream/50 border-b border-gold/20 focus:border-gold outline-none py-3 px-4 rounded-lg transition-all resize-none" placeholder="Enter inscriptions here..."></textarea>
                </div>
                <div className="md:col-span-2 pt-4">
                  <Button type="submit" className="w-full py-4 text-lg">Submit Order Inquiry</Button>
                </div>
              </form>
            )}
          </div>

          {/* Sidebar Info */}
          <div className="lg:w-5/12 bg-chocolate p-8 md:p-16 text-white flex flex-col justify-center">
            <h3 className="text-3xl font-bold mb-6 italic serif">The Ordering Process</h3>
            <div className="space-y-8">
              <div className="flex gap-4">
                <span className="text-gold font-bold text-2xl">01</span>
                <div>
                  <h4 className="font-bold mb-1">Consultation</h4>
                  <p className="text-sm opacity-70">We review your flavors and aesthetic goals.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <span className="text-gold font-bold text-2xl">02</span>
                <div>
                  <h4 className="font-bold mb-1">Design Sketch</h4>
                  <p className="text-sm opacity-70">Our artists draft a custom layout for approval.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <span className="text-gold font-bold text-2xl">03</span>
                <div>
                  <h4 className="font-bold mb-1">Creation</h4>
                  <p className="text-sm opacity-70">Slow-baked and hand-decorated by experts.</p>
                </div>
              </div>
            </div>
            <div className="mt-12 pt-8 border-t border-white/10">
              <p className="text-xs text-gold uppercase tracking-[0.2em] mb-4">Urgent Inquiries</p>
              <p className="text-xl font-light">+1 (800) CAKLORA</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TheoryForm;
