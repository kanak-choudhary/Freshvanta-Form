import { motion } from 'framer-motion';
import { Truck, ShieldCheck, Sun, Leaf } from 'lucide-react';

export default function Services() {
  const services = [
    {
      icon: <Truck className="w-8 h-8 text-tealAccent group-hover:scale-110 transition-transform duration-300" />,
      title: 'Fresh Milk Delivery',
      desc: 'Cold-chain express delivery directly to your doorstep. Temperature-controlled to secure maximum freshness and raw nutritional compounds.'
    },
    {
      icon: <Leaf className="w-8 h-8 text-tealAccent group-hover:scale-110 transition-transform duration-300" />,
      title: 'Organic Dairy Products',
      desc: 'An exquisite range of nutrient-packed, pasture-raised paneer, small-batch butter, aged cheddar cheese, set curds, and traditional ghee.'
    },
    {
      icon: <ShieldCheck className="w-8 h-8 text-tealAccent group-hover:scale-110 transition-transform duration-300" />,
      title: 'Hygienic Packaging',
      desc: 'Vacuum-sealed in eco-friendly glass bottles and clay containers. High hygienic conditions with zero chemical contact or plastic toxins.'
    },
    {
      icon: <Sun className="w-8 h-8 text-tealAccent group-hover:scale-110 transition-transform duration-300" />,
      title: 'Daily Farm Supply',
      desc: 'Reliable subscription supplies that run every single day, keeping your family robust, healthy, and energized with pure organic dairy.'
    }
  ];

  const containerVariants = {
    hidden: {},
    show: {
      transition: {
        staggerChildren: 0.15
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 100, damping: 15 } }
  };

  return (
    <section id="services" className="py-24 md:py-32 bg-cream relative overflow-hidden">
      {/* Decorative vectors */}
      <div className="absolute left-1/2 top-10 -translate-x-1/2 w-[600px] h-[300px] bg-mint/5 filter blur-3xl rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-20">
          <span className="font-sans text-xs font-bold tracking-widest text-tealAccent uppercase border-b-2 border-mint pb-2">
            Pristine Deliveries
          </span>
          <h2 className="font-serif text-3xl md:text-5xl font-bold tracking-tight text-navy mt-6">
            Luxury Standard Dairy Ecosystem
          </h2>
          <p className="font-sans text-sm md:text-base text-navy/60 font-light mt-4 leading-relaxed">
            Every step we take is engineered to secure absolute safety, ethical sourcing, and organic premium standards that you can taste in every spoonful.
          </p>
        </div>

        {/* Cards Grid */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-50px' }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {services.map((service, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ 
                y: -10, 
                boxShadow: '0 20px 40px -15px rgba(61, 124, 120, 0.2)',
                background: 'linear-gradient(135deg, #BFE6E0, #FFFFFF)'
              }}
              className="group relative glass-card p-8 rounded-2xl border border-white/20 transition-all duration-500 overflow-hidden cursor-pointer"
            >
              {/* Card glowing border accent on hover */}
              <div className="absolute inset-0 border border-mint/0 group-hover:border-mint/50 rounded-2xl transition-colors duration-500" />
              
              {/* Glass shimmer overlay */}
              <div className="absolute inset-0 bg-gradient-to-tr from-white/0 via-white/10 to-white/0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out" />

              {/* Icon Frame */}
              <div className="relative flex items-center justify-center w-16 h-16 rounded-2xl bg-white shadow-sm mb-8 group-hover:bg-[#3D7C78]/10 group-hover:shadow-mint-glow transition-all duration-500">
                {service.icon}
              </div>

              {/* Title & Desc */}
              <h3 className="font-serif text-xl font-bold text-navy mb-4 transition-colors duration-300 group-hover:text-tealAccent">
                {service.title}
              </h3>
              <p className="font-sans text-xs text-navy/70 leading-relaxed font-light">
                {service.desc}
              </p>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
