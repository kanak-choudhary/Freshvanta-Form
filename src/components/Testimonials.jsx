import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination } from 'swiper/modules';
import { Quote, Star } from 'lucide-react';
import { motion } from 'framer-motion';

import 'swiper/css';
import 'swiper/css/pagination';

export default function Testimonials() {
  const reviews = [
    {
      name: 'Clara Dupont',
      role: 'Clinical Nutritionist & Wellness Author',
      image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&h=200&q=80',
      text: 'FRESHVANTA has set a stellar new standard for organic dairy. Their A2 organic milk is silky, exceptionally pure, and highly digestible. It is the only dairy brand I confidently recommend to my clients.',
      rating: 5
    },
    {
      name: 'Arthur Sinclair',
      role: 'Michelin Star Executive Chef',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&h=200&q=80',
      text: 'For high-end gastronomy, butter texture and ghee aroma are paramount. FRESHVANTA\'s Bilona A2 ghee and churned butter are unmatched. They deliver a pure, rich flavor profile that elevates my dishes.',
      rating: 5
    },
    {
      name: 'Sophia Sterling',
      role: 'Founder, Conscious Living Platform',
      image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&h=200&q=80',
      text: 'Their traditionally cultured clay-pot curd and fresh paneer are unbelievably soft. Knowing their grass-fed cows graze in stress-free, ecological pastures makes me a proud, lifetime customer.',
      rating: 5
    }
  ];

  return (
    <section id="testimonials" className="py-24 md:py-32 bg-cream relative overflow-hidden">
      {/* Background glowing decorations */}
      <div className="absolute left-[-10%] top-[-10%] w-[450px] h-[450px] rounded-full bg-mint/10 filter blur-3xl pointer-events-none" />
      <div className="absolute right-[-10%] bottom-[-10%] w-[450px] h-[450px] rounded-full bg-tealAccent/5 filter blur-3xl pointer-events-none" />

      <div className="max-w-5xl mx-auto px-6 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="font-sans text-xs font-bold tracking-widest text-tealAccent uppercase border-b-2 border-mint pb-2">
            Reviews
          </span>
          <h2 className="font-serif text-3xl md:text-5xl font-bold tracking-tight text-navy mt-6">
            Nourishing Happy Lives
          </h2>
        </div>

        {/* Testimonial Swiper Slider */}
        <div className="relative p-1 md:p-4">
          <Swiper
            modules={[Autoplay, Pagination]}
            spaceBetween={30}
            slidesPerView={1}
            autoplay={{ delay: 5000, disableOnInteraction: false }}
            pagination={{ clickable: true }}
            loop={true}
            className="pb-16"
          >
            {reviews.map((rev, index) => (
              <SwiperSlide key={index}>
                <div className="glass-card rounded-3xl p-8 md:p-12 border border-white/40 flex flex-col md:flex-row gap-8 md:gap-12 items-center md:items-start text-center md:text-left shadow-lg hover:shadow-mint-glow hover:border-mint/20 transition-all duration-500">
                  
                  {/* Left: Avatar & Rating */}
                  <div className="flex flex-col items-center flex-shrink-0">
                    <div className="relative w-28 h-28 rounded-full p-1 bg-gradient-to-tr from-mint to-tealAccent shadow-md mb-4">
                      <img 
                        src={rev.image} 
                        alt={rev.name} 
                        className="w-full h-full object-cover rounded-full border-2 border-cream"
                      />
                      {/* Pulse circle behind */}
                      <div className="absolute inset-0 rounded-full border border-mint/40 animate-ping opacity-25" />
                    </div>

                    <div className="flex space-x-1 justify-center mt-2">
                      {[...Array(rev.rating)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-tealAccent text-tealAccent" />
                      ))}
                    </div>
                  </div>

                  {/* Right: Content details */}
                  <div className="flex-grow flex flex-col justify-between">
                    <div className="relative">
                      {/* Quote Icon Background */}
                      <Quote className="absolute -top-6 -left-6 w-12 h-12 text-mint/20 pointer-events-none animate-pulse-slow" />
                      
                      <p className="font-serif italic text-base md:text-lg text-navy/80 leading-relaxed font-light mb-6">
                        "{rev.text}"
                      </p>
                    </div>

                    <div>
                      <h4 className="font-sans font-bold text-navy text-lg">{rev.name}</h4>
                      <p className="font-sans text-xs text-tealAccent font-semibold tracking-wider uppercase mt-1">
                        {rev.role}
                      </p>
                    </div>
                  </div>

                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>

      </div>
    </section>
  );
}
