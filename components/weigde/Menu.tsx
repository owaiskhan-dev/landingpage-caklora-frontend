
import React from 'react';

const Menu: React.FC = () => {
  const categories = [
    {
      title: "Signature Cakes",
      description: "Our world-renowned multi-layer masterpieces.",
      items: ["Red Velvet Luxury", "Triple Chocolate Decadence", "Salted Caramel Gold"],
      image: "https://images.unsplash.com/photo-1712615966845-62b79e9829f6?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8c2lnbmF0dXJlJTIwY2FrZXxlbnwwfHwwfHx8MA%3D%3D",
      price: "From $85"
    },
    {
      title: "Artisan Cupcakes",
      description: "Bite-sized perfection for any event.",
      items: ["Lemon Meringue Bliss", "Lavender Honey", "Classic Madagascan Vanilla"],
      image: "https://images.unsplash.com/photo-1519869325930-281384150729?auto=format&fit=crop&q=80&w=600",
      price: "From $48 / Dozen"
    },
    {
      title: "Wedding Collection",
      description: "Sophisticated designs for your big day.",
      items: ["White Pearl Lace", "Modern Geometric", "Floral Cascade"],
      image: "https://images.unsplash.com/photo-1729603370125-66e90e065aa8?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fHdlZGRpbmclMjBjYUtFJTIwY29sbGVjdGlvbnxlbnwwfHwwfHx8MA%3D%3D",
      price: "Contact for Quote"
    }
  ];

  return (
    <section id="menu" className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-gold uppercase tracking-[0.2em] text-sm font-semibold mb-4 block">Delightful Selections</span>
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-chocolate">The Caklora Menu</h2>
          <p className="text-chocolate/60 font-light italic">Explore our curated collections, designed to inspire and satisfy the most discerning palates.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {categories.map((cat, idx) => (
            <div key={idx} className="group bg-cream rounded-3xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 border border-gold/5">
              <div className="h-64 overflow-hidden relative">
                <img 
                  src={cat.image} 
                  alt={cat.title} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur px-4 py-1 rounded-full text-xs font-bold text-chocolate">
                  {cat.price}
                </div>
              </div>
              <div className="p-8">
                <h3 className="text-2xl font-bold mb-3 text-chocolate italic">{cat.title}</h3>
                <p className="text-chocolate/60 text-sm mb-6 leading-relaxed">{cat.description}</p>
                <ul className="space-y-3">
                  {cat.items.map((item, i) => (
                    <li key={i} className="flex items-center gap-3 text-sm text-chocolate/80">
                      <span className="w-1.5 h-1.5 bg-gold rounded-full"></span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Menu;
