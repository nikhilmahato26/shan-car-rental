import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus } from 'lucide-react';
import { siteData } from '../../data/siteData';

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-24 md:py-32 bg-luxuryDark text-white relative overflow-hidden">
      {/* Background radial spotlight */}
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-gold/5 rounded-full blur-[110px] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Header Section */}
        <div className="text-center mb-20">
          <span className="text-xs font-button uppercase tracking-[0.3em] text-gold font-bold">
            Questions & Answers
          </span>
          <h2 className="text-3xl md:text-5xl font-bold font-heading text-white mt-3 leading-tight">
            Frequently Asked Questions
          </h2>
          <div className="w-24 h-[1px] bg-gold mx-auto mt-6" />
        </div>

        {/* FAQs Accordion Grid */}
        <div className="space-y-4">
          {siteData.faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                className="border border-white/10 rounded-lg overflow-hidden glass-dark transition-colors duration-300 hover:border-gold/30"
              >
                {/* Header/Question click strip */}
                <button
                  onClick={() => toggleFAQ(idx)}
                  className="w-full px-6 py-5 md:py-6 flex justify-between items-center text-left focus:outline-none"
                >
                  <span className="text-sm md:text-base font-heading font-semibold text-white/95 group-hover:text-gold transition-colors">
                    {faq.q}
                  </span>
                  <div className="text-gold flex-shrink-0 ml-4">
                    {isOpen ? <Minus size={18} /> : <Plus size={18} />}
                  </div>
                </button>

                {/* Animated Answer panel */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: 'easeInOut' }}
                    >
                      <div className="px-6 pb-6 text-xs md:text-sm text-mutedText font-body font-light leading-relaxed border-t border-white/5 pt-4">
                        {faq.a}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
