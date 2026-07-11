import { motion } from 'framer-motion';
import { 
  ShieldCheck, 
  Wrench, 
  TrendingDown, 
  Clock, 
  UserCheck, 
  Sparkles, 
  Heart, 
  Timer, 
  Eye 
} from 'lucide-react';
import { siteData } from '../../data/siteData';

// Map textual titles to Lucide icons
const iconMap = {
  "Safe & Reliable": ShieldCheck,
  "Well Maintained Cars": Wrench,
  "Best Price": TrendingDown,
  "24×7 Service": Clock,
  "Professional Drivers": UserCheck,
  "Clean Vehicles": Sparkles,
  "Comfortable Journey": Heart,
  "On-Time Pickup": Timer,
  "Transparent Pricing": Eye
};

export default function WhyChooseUs() {
  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 25 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } }
  };

  return (
    <section id="why-us" className="py-24 md:py-32 bg-luxuryDark text-white relative overflow-hidden">
      {/* Decorative Warm Spotlights */}
      <div className="absolute top-0 left-1/4 w-[400px] h-[400px] bg-gold/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-gold/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Header Section */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="text-xs font-button uppercase tracking-[0.3em] text-gold font-bold">
            Uncompromising Excellence
          </span>
          <h2 className="text-3xl md:text-5xl font-bold font-heading text-white mt-3 leading-tight">
            Why Renter Choose Shan
          </h2>
          <div className="w-24 h-[1px] bg-gold mx-auto mt-6" />
          <p className="text-sm md:text-base text-mutedText font-body font-light mt-4 leading-relaxed">
            Our luxury car rental services in Goa guarantee premium comfort, hospitality, and a smooth journey. Discover the Shan difference.
          </p>
        </div>

        {/* Features Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8"
        >
          {siteData.whyChooseUs.map((feature, idx) => {
            const IconComponent = iconMap[feature.title] || ShieldCheck;
            return (
              <motion.div
                key={idx}
                variants={itemVariants}
                className="glass-dark rounded p-8 border border-white/10 hover:border-gold/30 hover:scale-[1.03] transition-all duration-300 relative group overflow-hidden"
              >
                {/* Gold Top Light Line on Hover */}
                <div className="absolute top-0 left-0 right-0 h-[2px] bg-gold scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
                
                {/* Icon Container with glowing gold bg */}
                <div className="w-12 h-12 bg-white/5 border border-white/10 rounded-full flex items-center justify-center mb-6 group-hover:border-gold/45 group-hover:bg-gold/10 transition-colors duration-300">
                  <IconComponent size={24} className="text-gold" />
                </div>

                <h3 className="text-lg font-heading font-bold text-white mb-3">
                  {feature.title}
                </h3>
                
                <p className="text-xs md:text-sm text-mutedText font-body font-light leading-relaxed">
                  {feature.desc}
                </p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
