
import React from 'react';
import Button from '../shares/Button';

const Home: React.FC = () => {
  return (
    <section id="home" className="relative h-screen flex items-center overflow-hidden">
      {/* Background with overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&q=80&w=2000" 
          alt="Luxury Cake" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-chocolate/30"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10 text-white">
        <div className="max-w-2xl animate-fade-in-up">
          <span className="text-gold uppercase tracking-[0.3em] text-xs font-semibold mb-4 block">Artisan Pastry Studio</span>
          <h1 className="text-6xl md:text-8xl font-bold mb-6 leading-tight">
            Sweetness <br /> 
            <span className="italic">Redefined</span>
          </h1>
          <p className="text-lg md:text-xl mb-8 opacity-90 font-light max-w-lg leading-relaxed">
            Handcrafted luxury cakes and cupcakes designed for your most precious moments. Experience the art of baking at Caklora.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Button 
              className="bg-gold hover:bg-white hover:text-chocolate"
              onClick={() => document.getElementById('theory-form')?.scrollIntoView({ behavior: 'smooth' })}
            >
              Order Custom Cake
            </Button>
            <Button 
              variant="outline" 
              className="border-white text-white hover:bg-white hover:text-chocolate"
              onClick={() => document.getElementById('menu')?.scrollIntoView({ behavior: 'smooth' })}
            >
              Explore Menu
            </Button>
          </div>
        </div>
      </div>
      
      {/* Scroll Indicator */}
      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce cursor-pointer opacity-70"
           onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}>
        <span className="text-[10px] uppercase tracking-widest text-white">Discover</span>
        <div className="w-px h-12 bg-white/50"></div>
      </div>
    </section>
  );
};

export default Home;
