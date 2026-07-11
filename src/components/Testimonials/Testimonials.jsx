import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Autoplay } from 'swiper/modules';
import { siteData } from '../../data/siteData';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';

export default function Testimonials() {
  return (
    <section className="py-24 md:py-32 bg-luxuryDark text-white relative overflow-hidden">
      {/* Background spot light glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-gold/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Header Section */}
        <div className="text-center mb-16">
          <span className="text-xs font-button uppercase tracking-[0.3em] text-gold font-bold">
            Guest Experiences
          </span>
          <h2 className="text-3xl md:text-5xl font-bold font-heading text-white mt-3 leading-tight">
            What Our Customers Say
          </h2>
          <div className="w-24 h-[1px] bg-gold mx-auto mt-6" />
        </div>

        {/* Swiper Review Slider */}
        <div className="bg-white/5 border border-white/10 rounded-lg p-8 md:p-12 glass-dark shadow-2xl relative">
          <div className="absolute top-4 left-6 text-gold/15">
            <Quote size={80} className="stroke-[1.5]" />
          </div>

          <Swiper
            modules={[Pagination, Autoplay]}
            spaceBetween={30}
            slidesPerView={1}
            pagination={{ clickable: true }}
            autoplay={{ delay: 5000, disableOnInteraction: false }}
            className="w-full relative z-10"
          >
            {siteData.testimonials.map((t, idx) => (
              <SwiperSlide key={idx} className="pb-12">
                <div className="flex flex-col items-center text-center">
                  
                  {/* Gold Stars */}
                  <div className="flex items-center space-x-1 mb-6">
                    {[...Array(t.stars)].map((_, i) => (
                      <Star key={i} size={18} className="text-gold fill-gold" />
                    ))}
                  </div>

                  {/* Review Text */}
                  <p className="text-base md:text-xl font-heading font-light leading-relaxed italic text-white/90 max-w-2xl mb-8">
                    "{t.comment}"
                  </p>

                  {/* User Details */}
                  <h4 className="text-sm font-button uppercase tracking-wider font-bold text-gold">
                    {t.name}
                  </h4>
                  <p className="text-xs text-mutedText font-body font-light mt-1">
                    {t.role}
                  </p>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </section>
  );
}
