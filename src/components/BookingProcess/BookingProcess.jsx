import { motion } from 'framer-motion';
import { ChevronRight, ArrowDown } from 'lucide-react';
import { siteData } from '../../data/siteData';

export default function BookingProcess() {
  return (
    <section id="process" className="py-24 md:py-32 bg-luxuryBg relative overflow-hidden">
      {/* Background accents */}
      <div className="absolute top-1/2 left-0 w-72 h-72 bg-gold/5 rounded-full blur-[90px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Header Section */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="text-xs font-button uppercase tracking-[0.3em] text-gold font-bold">
            Seamless Journey
          </span>
          <h2 className="text-3xl md:text-5xl font-bold font-heading text-luxuryBlack mt-3 leading-tight">
            How It Works
          </h2>
          <div className="w-24 h-[1px] bg-gold mx-auto mt-6" />
          <p className="text-sm md:text-base text-luxuryBlack/60 font-body font-light mt-4 leading-relaxed">
            From booking your car to drop-off, our transparent process ensures pure efficiency and premium customer hospitality at every step.
          </p>
        </div>

        {/* Process Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 relative">
          
          {/* Connecting Lines for Large Screens (hidden on mobile) */}
          <div className="hidden lg:block absolute top-[60px] left-[15%] right-[15%] h-[0.5px] bg-gold/25 -z-10" />

          {siteData.bookingSteps.map((step, idx) => (
            <motion.div
              key={step.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className="flex flex-col items-center text-center p-6 bg-white/50 backdrop-blur border border-gold/10 rounded shadow-md group hover:border-gold/35 transition-colors"
            >
              {/* Step Number Bubble */}
              <div className="w-16 h-16 rounded-full bg-luxuryBlack border border-gold text-gold font-heading text-xl font-bold flex items-center justify-center mb-6 group-hover:scale-110 transition-transform shadow-lg shadow-gold/5">
                0{step.id}
              </div>

              <h3 className="text-lg font-heading font-bold text-luxuryBlack mb-3">
                {step.name}
              </h3>
              
              <p className="text-xs md:text-sm text-luxuryBlack/65 font-body font-light leading-relaxed max-w-xs">
                {step.desc}
              </p>

              {/* Connecting arrow down indicator on mobile/tablet */}
              {idx < siteData.bookingSteps.length - 1 && (
                <div className="mt-6 text-gold/60 lg:hidden">
                  <ArrowDown size={18} />
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
