import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Droplets } from 'lucide-react';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }

      // Check current active section
      const sections = ['home', 'about', 'services', 'products', 'why-us', 'testimonials', 'contact'];
      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 150 && rect.bottom >= 150) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { label: 'Home', target: 'home' },
    { label: 'About', target: 'about' },
    { label: 'Services', target: 'services' },
    { label: 'Products', target: 'products' },
    { label: 'Contact', target: 'contact' },
  ];

  const handleScrollTo = (id) => {
    setIsOpen(false);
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

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
      isScrolled 
        ? 'bg-[#0D2B4D]/90 backdrop-blur-md shadow-lg py-4 border-b border-white/10' 
        : 'bg-transparent py-6'
    }`}>
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center">
        {/* Logo and Brand Name */}
        <div 
          onClick={() => handleScrollTo('home')} 
          className="flex items-center space-x-3 cursor-pointer group"
        >
          <div className="relative flex items-center justify-center w-12 h-12 rounded-full overflow-hidden border border-mint/30 group-hover:border-mint group-hover:shadow-mint-glow bg-white transition-all duration-500">
            <img 
              src="/logo.jpg" 
              alt="FRESHVANTA Logo" 
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-white/10 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out" />
          </div>
          <span className="font-serif text-2xl font-bold tracking-wider text-cream group-hover:text-glow-mint transition-all duration-300">
            FRESH<span className="text-mint">VANTA</span>
          </span>
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center space-x-8">
          {navItems.map((item) => (
            <button
              key={item.target}
              onClick={() => handleScrollTo(item.target)}
              className={`relative font-sans text-sm tracking-widest uppercase transition-colors duration-300 pb-1 ${
                activeSection === item.target 
                  ? 'text-mint font-semibold text-glow-mint' 
                  : 'text-cream/80 hover:text-mint'
              }`}
            >
              {item.label}
              {activeSection === item.target && (
                <motion.div 
                  layoutId="underline"
                  className="absolute bottom-0 left-0 w-full h-[2px] bg-mint shadow-mint-glow"
                  transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                />
              )}
            </button>
          ))}
          
          <button 
            onClick={() => handleScrollTo('products')}
            className="px-6 py-2.5 rounded-full bg-btn-gradient hover:bg-btn-hover-gradient text-cream text-xs tracking-widest uppercase font-semibold shadow-md hover:shadow-teal-glow hover:-translate-y-[2px] active:translate-y-0 transition-all duration-300"
          >
            Explore Products
          </button>
        </div>

        {/* Mobile Hamburger Button */}
        <div className="md:hidden">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="text-cream hover:text-mint transition-colors focus:outline-none"
            aria-label="Toggle navigation menu"
          >
            {isOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden bg-[#0D2B4D] border-b border-white/10 overflow-hidden"
          >
            <div className="px-6 pt-4 pb-8 space-y-4 flex flex-col">
              {navItems.map((item) => (
                <button
                  key={item.target}
                  onClick={() => handleScrollTo(item.target)}
                  className={`text-left font-sans text-lg tracking-widest uppercase py-2 border-b border-white/5 ${
                    activeSection === item.target 
                      ? 'text-mint font-semibold text-glow-mint' 
                      : 'text-cream/80 hover:text-mint'
                  }`}
                >
                  {item.label}
                </button>
              ))}
              <button 
                onClick={() => handleScrollTo('products')}
                className="w-full mt-4 py-3.5 rounded-full bg-btn-gradient text-cream text-center tracking-widest uppercase font-semibold text-xs hover:shadow-teal-glow transition-all duration-300"
              >
                Explore Products
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
