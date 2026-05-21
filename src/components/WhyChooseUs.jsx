import { useEffect, useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { ShieldCheck, Clock, Smile, Leaf } from 'lucide-react';

function Counter({ target, duration = 1.5, suffix = '' }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });

  useEffect(() => {
    if (!isInView) return;

    let start = 0;
    const end = parseInt(target, 10);
    if (isNaN(end) || start === end) {
      setCount(target);
      return;
    }

    const totalMs = duration * 1000;
    const steps = Math.min(end, 60);
    const stepTime = Math.max(Math.floor(totalMs / steps), 15);
    const increment = Math.ceil(end / steps);

    let timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(start);
      }
    }, stepTime);

    return () => clearInterval(timer);
  }, [isInView, target, duration]);

  return <span ref={ref}>{count}{suffix}</span>;
}

export default function WhyChooseUs() {
  const features = [
    {
      icon: <Leaf className="w-8 h-8 text-tealAccent" />,
      statTarget: '100',
      statSuffix: '%',
      title: 'Certified Organic',
      desc: '100% pasture-raised cattle, consuming pesticide-free organic grass, yielding premium, clean, bio-healthy milk.'
    },
    {
      icon: <Clock className="w-8 h-8 text-tealAccent" />,
      statTarget: '24',
      statSuffix: 'h',
      title: 'Express Doorstep Delivery',
      desc: 'Sourced and delivered in less than 24 hours. Locked in micro-filtered glass vials to secure raw nutrition.'
    },
    {
      icon: <ShieldCheck className="w-8 h-8 text-tealAccent" />,
      statTarget: '0',
      statSuffix: '%',
      title: 'Preservatives & Synthetics',
      desc: 'No homogenization, no heating degradation, zero chemical treatments. Unaltered organic dairy standard.'
    },
    {
      icon: <Smile className="w-8 h-8 text-tealAccent" />,
      statTarget: '12',
      statSuffix: 'k+',
      title: 'Satisfied Families',
      desc: 'Nourishing thousands of healthy households with our high-end, premium farm-fresh dairy collection.'
    }
  ];

  return (
    <section id="why-us" className="py-24 md:py-32 bg-navy text-cream relative overflow-hidden">
      {/* Immersive space blur lighting */}
      <div className="absolute left-[-20%] top-[-20%] w-[600px] h-[600px] rounded-full bg-tealAccent/20 filter blur-3xl pointer-events-none" />
      <div className="absolute right-[-20%] bottom-[-20%] w-[600px] h-[600px] rounded-full bg-mint/10 filter blur-3xl pointer-events-none" />

      {/* Background vector organic elements */}
      <div className="absolute inset-0 z-0 opacity-10 pointer-events-none flex justify-between items-center px-12">
        <svg width="200" height="200" fill="none" xmlns="http://www.w3.org/2000/svg" className="animate-float">
          <circle cx="100" cy="100" r="80" stroke="#A8D5CF" strokeWidth="2" strokeDasharray="10 5" />
        </svg>
        <svg width="150" height="150" fill="none" xmlns="http://www.w3.org/2000/svg" className="animate-float-delayed">
          <rect x="25" y="25" width="100" height="100" rx="30" stroke="#3D7C78" strokeWidth="2" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-20">
          <span className="font-sans text-xs font-bold tracking-widest text-mint uppercase border-b-2 border-mint pb-2">
            Why FRESHVANTA
          </span>
          <h2 className="font-serif text-3xl md:text-5xl font-bold tracking-tight text-glow-mint mt-6">
            Pioneering The Dairy Renaissance
          </h2>
          <p className="font-sans text-sm md:text-base text-cream/70 font-light mt-4 leading-relaxed">
            We hold ourselves to a level of detail and quality that sets new global standards. Here is how we redefine pure organic nourishment daily.
          </p>
        </div>

        {/* Features Counters Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              whileHover={{ 
                scale: 1.03,
                boxShadow: '0 0 25px rgba(168, 213, 207, 0.15)'
              }}
              className="group relative glass-panel-dark p-8 rounded-3xl border border-white/5 hover:border-mint/30 cursor-pointer transition-all duration-500"
            >
              {/* Highlight flare */}
              <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-mint to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

              {/* Icon Frame */}
              <div className="flex items-center justify-center w-14 h-14 rounded-2xl bg-white/5 border border-white/10 text-mint mb-6 group-hover:bg-mint group-hover:text-navy transition-all duration-500">
                {feature.icon}
              </div>

              {/* Counter Statistics */}
              <div className="font-serif text-4xl md:text-5xl font-bold tracking-tight text-glow-mint text-mint mb-2">
                <Counter target={feature.statTarget} suffix={feature.statSuffix} />
              </div>

              {/* Text info */}
              <h3 className="font-sans font-bold text-cream text-lg mb-3">
                {feature.title}
              </h3>
              
              <p className="font-sans text-xs text-cream/60 leading-relaxed font-light">
                {feature.desc}
              </p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
