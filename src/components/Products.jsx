import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { productsData } from '../data/productsData';
import { Check, X, ArrowRight, ShieldCheck } from 'lucide-react';

export default function Products() {
  const [filter, setFilter] = useState('all');
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [inquirySuccess, setInquirySuccess] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');

  const categories = [
    { label: 'All Products', value: 'all' },
    { label: 'Fresh Milk', value: 'milk' },
    { label: 'Artisan Cottage & Cheese', value: 'cheese' },
    { label: 'Traditional Crafts', value: 'traditional' }
  ];

  const filteredProducts = productsData.filter(product => {
    if (filter === 'all') return true;
    if (filter === 'milk') return product.id === 'buffalo-milk' || product.id === 'cow-milk';
    if (filter === 'cheese') return product.id === 'paneer' || product.id === 'cheese' || product.id === 'curd';
    if (filter === 'traditional') return product.id === 'ghee' || product.id === 'butter';
    return true;
  });

  const handleSubmitInquiry = (e) => {
    e.preventDefault();
    if (!name || !email) return;
    setInquirySuccess(true);
    setTimeout(() => {
      setInquirySuccess(false);
      setSelectedProduct(null);
      setName('');
      setEmail('');
    }, 2500);
  };

  return (
    <section id="products" className="py-24 md:py-32 bg-cream-light relative overflow-hidden">
      {/* Background radial effects */}
      <div className="absolute right-[-10%] top-[-10%] w-[500px] h-[500px] rounded-full bg-mint/10 filter blur-3xl pointer-events-none" />
      <div className="absolute left-[-10%] bottom-[-10%] w-[500px] h-[500px] rounded-full bg-tealAccent/5 filter blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
          <div>
            <span className="font-sans text-xs font-bold tracking-widest text-tealAccent uppercase border-b-2 border-mint pb-2">
              The Showcase
            </span>
            <h2 className="font-serif text-3xl md:text-5xl font-bold tracking-tight text-navy mt-6">
              Our Premium Catalog
            </h2>
          </div>
          
          {/* Filters */}
          <div className="flex flex-wrap gap-3">
            {categories.map((cat) => (
              <button
                key={cat.value}
                onClick={() => setFilter(cat.value)}
                className={`px-5 py-2.5 rounded-full font-sans text-xs font-bold tracking-widest uppercase transition-all duration-300 ${
                  filter === cat.value 
                    ? 'bg-[#0D2B4D] text-cream shadow-md shadow-navy/20' 
                    : 'bg-white/50 backdrop-blur-sm border border-navy/10 text-navy/70 hover:bg-white'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Product Cards Grid */}
        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12"
        >
          <AnimatePresence mode="popLayout">
            {filteredProducts.map((product) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                key={product.id}
                whileHover={{ y: -10 }}
                className="group relative glass-card rounded-3xl overflow-hidden border border-white/30 p-8 flex flex-col justify-between cursor-pointer transition-all duration-500 shadow-md hover:shadow-mint-glow hover:border-mint/30"
              >
                {/* Premium gradient circle behind the SVG product */}
                <div className={`absolute top-10 left-1/2 -translate-x-1/2 w-48 h-48 rounded-full bg-gradient-to-tr ${product.gradient} opacity-20 filter blur-xl group-hover:scale-110 group-hover:opacity-30 transition-all duration-500`} />

                {/* Glass reflection shine */}
                <div className="absolute inset-0 bg-gradient-to-tr from-white/0 via-white/15 to-white/0 -translate-x-full group-hover:translate-x-full transition-transform duration-[1200ms] ease-out pointer-events-none" />

                {/* Badge */}
                <div className="absolute top-6 left-6 px-3 py-1 rounded-full bg-white/60 border border-white/80 font-sans text-[10px] font-bold text-tealAccent uppercase tracking-widest">
                  {product.badge}
                </div>

                {/* SVG or Image Render Container */}
                <div className="relative z-10 w-full aspect-square flex items-center justify-center transform group-hover:scale-105 group-hover:-rotate-2 transition-transform duration-500">
                  {product.imagePath ? (
                    <img 
                      src={product.imagePath} 
                      alt={product.name} 
                      className="w-48 h-48 object-contain rounded-2xl drop-shadow-md" 
                    />
                  ) : (
                    <div 
                      className="w-full h-full flex items-center justify-center"
                      dangerouslySetInnerHTML={{ __html: product.svgPath }} 
                    />
                  )}
                </div>

                {/* Information Area */}
                <div className="relative z-10 mt-6 flex-grow flex flex-col justify-end">
                  <span className="font-sans text-[10px] tracking-widest text-tealAccent font-bold uppercase">{product.unit}</span>
                  <h3 className="font-serif text-2xl font-bold text-navy mt-1 group-hover:text-tealAccent transition-colors duration-300">
                    {product.name}
                  </h3>
                  <p className="font-sans text-xs text-navy/60 font-light mt-2 line-clamp-2 leading-relaxed">
                    {product.description}
                  </p>

                  <div className="flex items-center justify-between mt-6 pt-6 border-t border-navy/5">
                    <span className="font-serif text-2xl font-bold text-[#0D2B4D]">{product.price}</span>
                    <button
                      onClick={() => setSelectedProduct(product)}
                      className="flex items-center space-x-2 px-5 py-2.5 rounded-full bg-btn-gradient hover:bg-btn-hover-gradient text-cream text-[10px] font-bold tracking-widest uppercase shadow-sm group-hover:shadow-teal-glow transition-all duration-300 transform group-hover:-translate-y-[1px]"
                    >
                      <span>Inquire Now</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

      </div>

      {/* Inquiry Glass Modal Overlay */}
      <AnimatePresence>
        {selectedProduct && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-navy/60 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 30 }}
              className="relative w-full max-w-xl glass-panel-dark rounded-3xl p-8 md:p-10 shadow-2xl text-cream overflow-hidden border border-white/10"
            >
              {/* Floating green accent inside modal */}
              <div className="absolute -top-20 -right-20 w-44 h-44 rounded-full bg-mint/10 filter blur-2xl" />

              <button 
                onClick={() => setSelectedProduct(null)}
                className="absolute top-6 right-6 p-2 rounded-full hover:bg-white/10 text-cream/70 hover:text-cream transition-all duration-300"
              >
                <X className="w-6 h-6" />
              </button>

              {inquirySuccess ? (
                <div className="py-12 flex flex-col items-center text-center space-y-4">
                  <div className="w-16 h-16 rounded-full bg-mint/20 border border-mint flex items-center justify-center text-mint">
                    <Check className="w-10 h-10" />
                  </div>
                  <h3 className="font-serif text-3xl font-bold">Inquiry Sent Successfully</h3>
                  <p className="font-sans text-sm text-cream/70 max-w-sm">
                    Thank you for contacting FRESHVANTA. A luxury representative will reach out to you within 2 hours.
                  </p>
                </div>
              ) : (
                <div className="space-y-6">
                  <div>
                    <span className="font-sans text-[10px] tracking-widest text-mint font-bold uppercase">{selectedProduct.unit}</span>
                    <h3 className="font-serif text-3xl font-bold mt-1 text-glow-mint">{selectedProduct.name}</h3>
                    <p className="font-sans text-xs text-cream/70 leading-relaxed font-light mt-3">{selectedProduct.description}</p>
                  </div>

                  <div className="flex items-center space-x-4 p-4 rounded-xl bg-white/5 border border-white/10">
                    <ShieldCheck className="w-6 h-6 text-mint flex-shrink-0" />
                    <p className="font-sans text-[11px] text-cream/80 leading-normal">
                      Each order is custom clarified/milked upon booking confirmation to secure zero nutritional deterioration.
                    </p>
                  </div>

                  <form onSubmit={handleSubmitInquiry} className="space-y-4 pt-2">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="flex flex-col">
                        <label className="font-sans text-[10px] font-bold uppercase tracking-wider text-cream/60 mb-2">Your Name</label>
                        <input
                          required
                          type="text"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          className="px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-cream font-sans text-xs focus:border-mint focus:outline-none transition-all duration-300"
                        />
                      </div>
                      <div className="flex flex-col">
                        <label className="font-sans text-[10px] font-bold uppercase tracking-wider text-cream/60 mb-2">Email Address</label>
                        <input
                          required
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          className="px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-cream font-sans text-xs focus:border-mint focus:outline-none transition-all duration-300"
                        />
                      </div>
                    </div>

                    <button 
                      type="submit"
                      className="w-full py-4 rounded-xl bg-btn-hover-gradient text-navy font-bold text-xs tracking-widest uppercase transition-all duration-300 transform active:translate-y-0"
                    >
                      Confirm Direct Inquiry ({selectedProduct.price})
                    </button>
                  </form>
                </div>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
