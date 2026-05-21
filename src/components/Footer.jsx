import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Droplets, ArrowRight, Check } from 'lucide-react';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email) return;
    setSubscribed(true);
    setTimeout(() => {
      setSubscribed(false);
      setEmail('');
    }, 2500);
  };

  const handleScrollTo = (id) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  const navLinks = [
    { label: 'Home', target: 'home' },
    { label: 'About Us', target: 'about' },
    { label: 'Our Services', target: 'services' },
    { label: 'Products', target: 'products' },
    { label: 'Testimonials', target: 'testimonials' },
    { label: 'Contact Us', target: 'contact' }
  ];

  const socialLinks = [
    { 
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
          <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
          <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
        </svg>
      ), 
      link: '#' 
    },
    { 
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
          <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
        </svg>
      ), 
      link: '#' 
    },
    { 
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
          <path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z"></path>
        </svg>
      ), 
      link: '#' 
    },
    { 
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
          <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
          <rect x="2" y="9" width="4" height="12"></rect>
          <circle cx="4" cy="4" r="2"></circle>
        </svg>
      ), 
      link: '#' 
    }
  ];

  return (
    <footer className="bg-navy text-cream relative pt-20 pb-10 overflow-hidden border-t border-white/5">
      {/* Animated Glowing Top Border */}
      <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-[#3D7C78]/0 via-[#A8D5CF] to-[#3D7C78]/0 animate-shimmer" />

      {/* Decorative Blur Backgrounds */}
      <div className="absolute left-[5%] bottom-[-10%] w-[300px] h-[300px] rounded-full bg-mint/5 filter blur-3xl pointer-events-none" />
      <div className="absolute right-[5%] top-[-10%] w-[300px] h-[300px] rounded-full bg-[#3D7C78]/5 filter blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-16 pb-16">
        
        {/* Brand Information */}
        <div className="lg:col-span-4 space-y-6">
          <div 
            onClick={() => handleScrollTo('home')} 
            className="flex items-center space-x-3 cursor-pointer group w-max"
          >
            <div className="relative flex items-center justify-center w-11 h-11 rounded-full overflow-hidden border border-mint/30 group-hover:border-mint group-hover:shadow-mint-glow bg-white transition-all duration-300">
              <img 
                src="/logo.jpg" 
                alt="FRESHVANTA Logo" 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
            </div>
            <span className="font-serif text-xl font-bold tracking-wider text-cream">
              FRESH<span className="text-mint">VANTA</span>
            </span>
          </div>
          
          <p className="font-sans text-xs text-cream/65 leading-relaxed font-light">
            Sustaining the futuristic standard of bio-healthy organic dairy farming. Cultivating pure, chemical-free nutrition directly from ethical green pastures to modern households daily.
          </p>

          <div className="flex space-x-3 pt-2">
            {socialLinks.map((soc, idx) => (
              <a
                key={idx}
                href={soc.link}
                className="flex items-center justify-center w-8 h-8 rounded-full bg-white/5 border border-white/10 text-cream/70 hover:text-navy hover:bg-mint hover:border-mint hover:shadow-mint-glow transition-all duration-300"
              >
                {soc.icon}
              </a>
            ))}
          </div>
        </div>

        {/* Directory Links */}
        <div className="lg:col-span-3 space-y-6">
          <h4 className="font-serif text-lg font-bold text-mint">Explore</h4>
          <ul className="grid grid-cols-2 gap-4">
            {navLinks.map((item, idx) => (
              <li key={idx}>
                <button
                  onClick={() => handleScrollTo(item.target)}
                  className="font-sans text-xs text-cream/60 hover:text-mint hover:translate-x-1 transition-all duration-300 block text-left"
                >
                  {item.label}
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact info shortcut */}
        <div className="lg:col-span-2 space-y-6">
          <h4 className="font-serif text-lg font-bold text-mint">Reservations</h4>
          <ul className="space-y-4 font-sans text-xs text-cream/60 font-light leading-relaxed">
            <li>
              <span className="block font-bold text-cream/80">Support:</span>
              +1 (800) 555-MILK
            </li>
            <li>
              <span className="block font-bold text-cream/80">Pastures:</span>
              Meadowlands Valley, Suite 700
            </li>
          </ul>
        </div>

        {/* Luxury Newsletter */}
        <div className="lg:col-span-3 space-y-6">
          <h4 className="font-serif text-lg font-bold text-mint font-bold uppercase tracking-wide text-glow-mint">Newsletter</h4>
          <p className="font-sans text-xs text-cream/65 leading-relaxed font-light">
            Subscribe to receive exclusive weekly slots for fresh cave-aged cheese clarifies and seasonal ghee batches.
          </p>

          <AnimatePresence mode="wait">
            {subscribed ? (
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="flex items-center space-x-2 text-mint font-sans text-xs"
              >
                <Check className="w-4 h-4" />
                <span>Subscription Confirmed!</span>
              </motion.div>
            ) : (
              <motion.form 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onSubmit={handleSubscribe} 
                className="flex relative items-center border-b border-white/20 hover:border-mint/50 focus-within:border-mint transition-colors duration-300 pb-2"
              >
                <input
                  required
                  type="email"
                  placeholder="Enter email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="bg-transparent border-none text-cream placeholder-cream/40 font-sans text-xs w-full focus:outline-none pr-10"
                />
                <button
                  type="submit"
                  className="absolute right-0 top-1/2 -translate-y-1/2 p-1 text-mint hover:text-cream transition-colors duration-300"
                >
                  <ArrowRight className="w-4 h-4" />
                </button>
              </motion.form>
            )}
          </AnimatePresence>
        </div>

      </div>

      {/* Under Section Copyright */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center text-center md:text-left gap-4">
        <p className="font-sans text-[10px] text-cream/40 font-light">
          © {new Date().getFullYear()} FRESHVANTA. Crafted with absolute premium organic standards. All Rights Reserved.
        </p>
        <div className="flex space-x-6 font-sans text-[10px] text-cream/40 font-light">
          <a href="#" className="hover:text-mint transition-colors">Privacy Charter</a>
          <a href="#" className="hover:text-mint transition-colors">Supply Protocol</a>
        </div>
      </div>
    </footer>
  );
}
