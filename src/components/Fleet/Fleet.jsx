import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { siteData } from '../../data/siteData';
import VehicleCard from '../VehicleCard/VehicleCard';

export default function Fleet() {
  const [filter, setFilter] = useState('all');

  const categories = [
    { id: 'all', label: 'All Showcase' },
    { id: 'hatchback', label: 'Hatchbacks' },
    { id: 'suv', label: 'SUVs' },
    { id: 'mpv', label: 'MPVs' },
  ];

  const filteredFleet = siteData.fleet.filter((car) => {
    if (filter === 'all') return true;
    return car.type.toLowerCase().includes(filter);
  });

  return (
    <section id="fleet" className="py-24 md:py-32 bg-luxuryBg relative overflow-hidden">
      {/* Decorative background accents */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-gold/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-gold/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Header Section */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-button uppercase tracking-[0.3em] text-gold font-bold">
            Luxury Fleet
          </span>
          <h2 className="text-3xl md:text-5xl font-bold font-heading text-luxuryBlack mt-3 leading-tight">
            Our Premium Showroom
          </h2>
          <div className="w-24 h-[1px] bg-gold mx-auto mt-6" />
          <p className="text-sm md:text-base text-luxuryBlack/60 font-body font-light mt-4 leading-relaxed">
            Select from our highly maintained and clean fleet options for your Goan getaway. We ensure a premium showroom feel with every car pickup.
          </p>
        </div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap justify-center gap-2 md:gap-4 mb-16">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setFilter(cat.id)}
              className={`font-button text-[10px] md:text-xs font-bold tracking-widest px-6 py-3 rounded-full uppercase transition-all duration-300 ${
                filter === cat.id
                  ? 'bg-gold text-luxuryBlack shadow-md shadow-gold/20'
                  : 'bg-white hover:bg-gold/10 text-luxuryBlack border border-luxuryBlack/10'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Cards Grid */}
        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10"
        >
          <AnimatePresence mode="popLayout">
            {filteredFleet.map((car) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                key={car.id}
                className="h-full"
              >
                <VehicleCard car={car} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {filteredFleet.length === 0 && (
          <div className="text-center py-12 text-luxuryBlack/60 font-body">
            No cars found matching the selection.
          </div>
        )}
      </div>
    </section>
  );
}
