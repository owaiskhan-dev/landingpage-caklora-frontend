
import React from 'react';

const About: React.FC = () => {
  return (
    <section id="about" className="py-24 bg-cream overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <div className="lg:w-1/2 relative">
            <div className="relative z-10 rounded-2xl overflow-hidden shadow-2xl border-4 border-white">
              <img 
                src="https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&q=80&w=1000" 
                alt="Baking Process" 
                className="w-full h-[500px] object-cover hover:scale-105 transition-transform duration-700"
              />
            </div>
            {/* Decoration */}
            <div className="absolute -top-10 -left-10 w-40 h-40 bg-soft-pink/30 rounded-full blur-3xl z-0"></div>
            <div className="absolute -bottom-10 -right-10 w-60 h-60 bg-gold/10 rounded-full blur-3xl z-0"></div>
          </div>

          <div className="lg:w-1/2">
            <span className="text-gold uppercase tracking-[0.2em] text-sm font-semibold mb-4 block">Our Story</span>
            <h2 className="text-4xl md:text-5xl font-bold mb-8 text-chocolate leading-tight">
              Crafting Edible <br /> Masterpieces Since 2012
            </h2>
            <div className="space-y-6 text-chocolate/80 leading-relaxed text-lg font-light">
              <p>
                At Caklora, we believe that every celebration deserves a centerpiece that is as unique as the occasion itself. Our journey began in a small boutique kitchen with a simple mission: to combine classic French techniques with modern design.
              </p>
              <p>
                Each cake is a labor of love, baked from scratch using only the finest organic ingredients. From our Madagascar vanilla beans to our premium Belgian chocolates, we never compromise on quality.
              </p>
              <p>
                Whether it's a grand wedding or a simple 'thank you' cupcake, we pour our hearts into every swirl of frosting and every delicate petal.
              </p>
            </div>
            <div className="mt-10 flex gap-12">
              <div>
                <p className="text-3xl font-bold text-chocolate italic">150+</p>
                <p className="text-xs uppercase tracking-widest text-gold mt-1">Unique Recipes</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-chocolate italic">5k+</p>
                <p className="text-xs uppercase tracking-widest text-gold mt-1">Happy Clients</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-chocolate italic">12</p>
                <p className="text-xs uppercase tracking-widest text-gold mt-1">Design Awards</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
