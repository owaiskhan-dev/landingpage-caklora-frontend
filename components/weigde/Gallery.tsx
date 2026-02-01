
import React from 'react';

const Gallery: React.FC = () => {
  const images = [
    { src: "https://images.unsplash.com/photo-1719257795456-149e546fcc99?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8UGluayUyMFRpZXJlZCUyMENha2V8ZW58MHx8MHx8fDA%3D", alt: "Pink Tiered Cake" },
    { src: "https://images.unsplash.com/photo-1558301211-0d8c8ddee6ec?auto=format&fit=crop&q=80&w=800", alt: "Cupcake Detail" },
    { src: "https://images.unsplash.com/photo-1562440499-64c9a111f713?auto=format&fit=crop&q=80&w=800", alt: "Chocolate Cake" },
    { src: "https://images.unsplash.com/photo-1621303837174-89787a7d4729?auto=format&fit=crop&q=80&w=800", alt: "Macarons" },
    { src: "https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?auto=format&fit=crop&q=80&w=800", alt: "Colorful Sprinkles" },
    { src: "https://plus.unsplash.com/premium_photo-1711448429044-8b5c0f7f3254?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8TWluaW1hbGlzdCUyMENha2V8ZW58MHx8MHx8fDA%3D", alt: "Minimalist Cake" }
  ];

  return (
    <section id="gallery" className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-gold uppercase tracking-[0.2em] text-sm font-semibold mb-4 block">Visual Inspiration</span>
          <h2 className="text-4xl md:text-5xl font-bold text-chocolate">The Gallery</h2>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-8">
          {images.map((img, idx) => (
            <div key={idx} className="group relative overflow-hidden rounded-2xl aspect-square shadow-lg">
              <img 
                src={img.src} 
                alt={img.alt} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-125"
              />
              <div className="absolute inset-0 bg-chocolate/60 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center p-6 text-center">
                <div>
                  <div className="w-8 h-px bg-gold mx-auto mb-4"></div>
                  <p className="text-white text-sm uppercase tracking-widest font-medium">Bespoke Collection</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <p className="text-chocolate/40 font-light italic text-sm mb-4">Follow us for more daily sweets</p>
          <div className="flex justify-center gap-8">
            <span className="text-chocolate font-medium cursor-pointer hover:text-gold transition-colors">Instagram</span>
            <span className="text-chocolate font-medium cursor-pointer hover:text-gold transition-colors">Pinterest</span>
            <span className="text-chocolate font-medium cursor-pointer hover:text-gold transition-colors">Facebook</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Gallery;
