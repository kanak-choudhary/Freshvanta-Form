import { motion } from 'framer-motion';
import { Award, ShieldCheck, Heart, Leaf } from 'lucide-react';

export default function About() {
  const features = [
    {
      icon: <Leaf className="w-6 h-6 text-tealAccent" />,
      title: '100% Grass-Fed Organic',
      desc: 'Our cows graze freely in sprawling, chemical-free pesticide-free lush fields under strict veterinary supervision.'
    },
    {
      icon: <ShieldCheck className="w-6 h-6 text-tealAccent" />,
      title: 'Zero Chemical Process',
      desc: 'We guarantee zero synthetic growth hormones, antibiotic traces, preservatives, or artificial flavorings.'
    },
    {
      icon: <Award className="w-6 h-6 text-tealAccent" />,
      title: 'Traditional Cold Churned',
      desc: 'Clarified ghee and artisan butter prepared via slow-cooking methods to maintain the vital gut enzymes.'
    }
  ];

  return (
    <section id="about" className="py-24 md:py-32 bg-cream-light relative overflow-hidden">
      {/* Background soft lighting shapes */}
      <div className="absolute right-0 top-1/4 w-[400px] h-[400px] rounded-full bg-mint/10 filter blur-3xl pointer-events-none" />
      <div className="absolute left-[-100px] bottom-10 w-[300px] h-[300px] rounded-full bg-tealAccent/5 filter blur-2xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        
        {/* Left Side: Layered Premium Image Display */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8 }}
          className="relative"
        >
          {/* Decorative Backing Frame */}
          <div className="absolute inset-0 border border-tealAccent/20 translate-x-4 translate-y-4 rounded-2xl pointer-events-none" />
          
          {/* Main Image Frame */}
          <div className="relative overflow-hidden rounded-2xl shadow-xl aspect-[4/3] group">
            <img 
              src="https://images.unsplash.com/photo-1596733430284-f7437764b1a9?auto=format&fit=crop&w=1200&q=80" 
              alt="Premium grass fed dairy cows at FRESHVANTA pastures" 
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 group-hover:brightness-105"
            />
            {/* Cinematic overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-navy/30 via-transparent to-transparent opacity-60 pointer-events-none" />
          </div>

          {/* Floating Luxury Organic Quality Badge */}
          <motion.div 
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute -top-6 -right-6 md:-right-8 p-5 rounded-2xl glass-panel shadow-lg flex items-center space-x-3 max-w-[200px]"
          >
            <div className="flex items-center justify-center w-12 h-12 rounded-full bg-tealAccent text-cream shadow-md">
              <Heart className="w-6 h-6 animate-pulse" />
            </div>
            <div>
              <p className="font-serif text-sm font-bold text-navy leading-none">100% Pure</p>
              <p className="font-sans text-[10px] text-tealAccent font-semibold tracking-wider uppercase mt-1">Organic Cert.</p>
            </div>
          </motion.div>

          {/* Secondary Layered Frame - Small graphic accent */}
          <div className="absolute -bottom-6 -left-6 w-24 h-24 bg-mint/30 rounded-2xl filter blur-xl -z-10 animate-pulse-slow" />
        </motion.div>

        {/* Right Side: Narrative and features */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8 }}
          className="flex flex-col space-y-8"
        >
          <div>
            <span className="font-sans text-xs font-bold tracking-widest text-tealAccent uppercase border-b-2 border-mint pb-2">
              Our Organic Heritage
            </span>
            <h2 className="font-serif text-3xl md:text-5xl font-bold tracking-tight text-navy mt-6 leading-tight">
              Crafting Pristine Dairy for Conscious Living
            </h2>
            <p className="font-sans text-sm md:text-base text-navy/70 leading-relaxed font-light mt-6">
              FRESHVANTA was born from a singular vision: to redefine dairy consumption by bridging traditional, clean organic farming methods with high-end modern sanitation protocols. We believe you shouldn't have to compromise on taste, health, or ecosystem integrity.
            </p>
          </div>

          {/* Custom Feature Items */}
          <div className="flex flex-col space-y-6">
            {features.map((feature, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="flex items-start space-x-4 p-4 rounded-xl hover:bg-white/40 border border-transparent hover:border-white/20 transition-all duration-300"
              >
                <div className="flex items-center justify-center p-3 rounded-lg bg-mint/20 text-tealAccent shadow-sm">
                  {feature.icon}
                </div>
                <div>
                  <h3 className="font-sans font-bold text-navy text-base">{feature.title}</h3>
                  <p className="font-sans text-xs text-navy/60 leading-relaxed mt-1">{feature.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

      </div>
    </section>
  );
}
