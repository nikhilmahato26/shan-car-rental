import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Search } from 'lucide-react';
import { siteData } from '../../data/siteData';

export default function Gallery() {
  const [selectedImg, setSelectedImg] = useState(null);
  const [filter, setFilter] = useState('all');

  const categories = [
    { id: 'all', label: 'All Media' },
    { id: 'fleet', label: 'Fleet Showcase' },
    { id: 'experience', label: 'Experiences' }
  ];

  const galleryItems = siteData.gallery.map(item => {
    // Map items to categories for easy filtering
    const isFleet = ['Baleno', 'Ertiga', 'Thar', 'Innova', 'Fronx'].includes(item.category);
    return {
      ...item,
      group: isFleet ? 'fleet' : 'experience'
    };
  });

  const filteredItems = galleryItems.filter(item => {
    if (filter === 'all') return true;
    return item.group === filter;
  });

  return (
    <section className="py-24 md:py-32 bg-luxuryBg relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        {/* Header Section */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-button uppercase tracking-[0.3em] text-gold font-bold">
            Luxury Portfolio
          </span>
          <h2 className="text-3xl md:text-5xl font-bold font-heading text-luxuryBlack mt-3 leading-tight">
            Goa in Style Gallery
          </h2>
          <div className="w-24 h-[1px] bg-gold mx-auto mt-6" />
        </div>

        {/* Filter Buttons */}
        <div className="flex justify-center gap-3 mb-12">
          {categories.map(cat => (
            <button
              key={cat.id}
              onClick={() => setFilter(cat.id)}
              className={`font-button text-[10px] md:text-xs font-bold tracking-widest px-5 py-2.5 rounded transition-all duration-300 uppercase ${
                filter === cat.id
                  ? 'bg-gold text-luxuryBlack shadow'
                  : 'bg-white text-luxuryBlack border border-luxuryBlack/15 hover:bg-gold/10'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Masonry Grid */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
          {filteredItems.map((item, idx) => (
            <motion.div
              layout
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: idx * 0.05 }}
              key={idx}
              onClick={() => setSelectedImg(item)}
              className="break-inside-avoid relative overflow-hidden rounded-lg group cursor-pointer border border-gold/10 shadow-lg"
            >
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-auto object-cover transform group-hover:scale-105 transition-transform duration-500"
                loading="lazy"
              />
              
              {/* Gold Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-luxuryBlack via-black/35 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                <div className="flex justify-between items-end">
                  <div>
                    <span className="text-[10px] font-button uppercase tracking-widest text-gold font-bold">
                      {item.category}
                    </span>
                    <h4 className="text-white text-base font-heading font-semibold mt-1">
                      {item.title}
                    </h4>
                  </div>
                  <div className="w-8 h-8 rounded-full bg-gold flex items-center justify-center text-luxuryBlack">
                    <Search size={14} />
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Lightbox Modal */}
        <AnimatePresence>
          {selectedImg && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-luxuryBlack/95 z-[999] flex items-center justify-center p-4 backdrop-blur-md"
            >
              {/* Close Clickable Area */}
              <div className="absolute inset-0" onClick={() => setSelectedImg(null)} />
              
              <div className="relative max-w-4xl w-full bg-luxuryBlack rounded-lg border border-gold/25 overflow-hidden z-10">
                {/* Close Button */}
                <button
                  onClick={() => setSelectedImg(null)}
                  className="absolute top-4 right-4 text-white/80 hover:text-gold bg-black/45 p-2 rounded-full focus:outline-none transition-colors"
                >
                  <X size={20} />
                </button>

                <img
                  src={selectedImg.image}
                  alt={selectedImg.title}
                  className="w-full max-h-[75vh] object-contain"
                />

                <div className="p-6 bg-luxuryDark border-t border-gold/15 flex flex-col sm:flex-row justify-between sm:items-center gap-2">
                  <div>
                    <span className="text-xs font-button uppercase tracking-widest text-gold font-bold">
                      Category: {selectedImg.category}
                    </span>
                    <h3 className="text-white text-lg md:text-xl font-heading font-semibold mt-1">
                      {selectedImg.title}
                    </h3>
                  </div>
                  <button
                    onClick={() => setSelectedImg(null)}
                    className="font-button text-xs font-bold tracking-widest text-gold hover:text-white uppercase transition-colors self-start"
                  >
                    Close Preview
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
