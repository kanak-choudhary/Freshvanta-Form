import { motion } from 'framer-motion';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, EffectFade, Navigation, Pagination } from 'swiper/modules';
import { ArrowRight, Leaf } from 'lucide-react';

export default function Hero() {
  const slides = [
    {
      image: '/slide1-clean.jpg',
      title: "Fresh From Nature's Finest Farms",
      desc: 'Our cows are raised in a stress-free environment with natural feed and care.',
    },
    {
      image: '/slide2-clean.jpg',
      title: 'Pure Goodness, Delivered Naturally',
      desc: 'From our pastures directly to your doorstep. We honor traditional dairy craftsmanship to deliver 100% pure, fresh and nutritious milk.',
    },
    {
      image: '/slide3-clean.jpg',
      title: 'Processed With Care & Purity',
      desc: 'Advanced technology and strict hygiene standards to ensure the purest milk for you.',
    },
    {
      image: '/slide4-clean.jpg',
      title: 'Healthy Families Choose Freshvanta',
      desc: 'Nutritious milk that strengthens bones, supports growth and builds a healthier tomorrow.',
    },
    {
      image: '/slide5-clean.jpg',
      title: 'Pure Taste In Every Drop',
      desc: 'Experience the rich, creamy and authentic taste of 100% pure milk.',
    }
  ];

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

  return (
    <section id="home" className="relative w-full h-screen overflow-hidden bg-navy">
      {/* Floating particles */}
      <div className="absolute inset-0 z-10 pointer-events-none overflow-hidden">
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full bg-mint/10 filter blur-2xl"
            style={{
              width: Math.random() * 200 + 150,
              height: Math.random() * 200 + 150,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, Math.random() * -50 - 30, 0],
              x: [0, Math.random() * 40 - 20, 0],
              scale: [1, 1.1, 1],
            }}
            transition={{
              duration: Math.random() * 6 + 7,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />
        ))}
      </div>

      <Swiper
        modules={[Autoplay, EffectFade, Navigation, Pagination]}
        effect="fade"
        speed={1200}
        autoplay={{ delay: 6000, disableOnInteraction: false }}
        pagination={{ clickable: true }}
        navigation={true}
        loop={true}
        className="w-full h-full"
      >
        {slides.map((slide, index) => (
          <SwiperSlide key={index} className="relative w-full h-full flex items-center">
            {/* Background Image and Overlays */}
            <div 
              className="absolute inset-0 bg-cover bg-center transition-transform duration-[6000ms] scale-105 swiper-slide-active:scale-100"
              style={{ backgroundImage: `url('${slide.image}')` }}
            >
              {/* Premium cinematic vignette and light leaks */}
              <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/50 to-transparent opacity-90" />
              <div className="absolute inset-0 bg-gradient-to-r from-navy/85 via-navy/35 to-transparent" />
            </div>

            {/* Content Holder */}
            <div className="relative z-20 w-full max-w-7xl mx-auto px-6 md:px-12 flex flex-col justify-center items-start text-cream h-full pt-28 pb-12 md:pt-32 md:pb-16">
              <motion.h1
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: 0.2 }}
                className="font-serif text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight max-w-3xl leading-[1.1] mb-6 text-glow-mint"
              >
                {slide.title}
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="font-sans text-sm md:text-base max-w-xl text-cream/70 font-light leading-relaxed mb-10"
              >
                {slide.desc}
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.6 }}
                className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto"
              >
                <button
                  onClick={() => handleScrollTo('products')}
                  className="group relative flex items-center justify-center space-x-2 px-8 py-4 rounded-full bg-btn-gradient hover:bg-btn-hover-gradient text-cream text-xs tracking-widest uppercase font-semibold shadow-lg hover:shadow-teal-glow transition-all duration-300 transform hover:-translate-y-[2px]"
                >
                  <span>Explore Products</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform duration-300" />
                </button>
                <button
                  onClick={() => handleScrollTo('contact')}
                  className="px-8 py-4 rounded-full border border-mint/40 hover:border-mint text-cream hover:bg-mint/10 text-xs tracking-widest uppercase font-semibold transition-all duration-300 backdrop-blur-sm"
                >
                  Contact Us
                </button>
              </motion.div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
}
