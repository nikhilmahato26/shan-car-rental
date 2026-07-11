import { useState, useEffect } from 'react';
import { Phone, MessageCircle, ArrowUp, Calendar } from 'lucide-react';
import { Link } from 'react-router-dom';
import { siteData } from '../../data/siteData';

export default function FloatingButtons() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.scrollY > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };
    window.addEventListener('scroll', toggleVisibility);
    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <>
      {/* Floating Call Button (Bottom Left) */}
      <div className="fixed bottom-6 left-6 z-40">
        <a
          href={`tel:${siteData.contact.phone}`}
          className="w-14 h-14 bg-luxuryBlack hover:bg-gold text-white hover:text-luxuryBlack border border-gold/40 hover:border-gold rounded-full flex items-center justify-center shadow-2xl transition-all duration-300 hover:scale-110 active:scale-95 group relative gold-glow"
          aria-label="Call Shan Car Rental Support"
        >
          <Phone size={22} className="animate-pulse" />
          <span className="absolute left-16 bg-luxuryBlack text-white text-[10px] font-button uppercase tracking-widest px-3 py-1.5 rounded border border-gold/25 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none whitespace-nowrap">
            Call Support
          </span>
        </a>
      </div>

      {/* Floating Actions Container (Bottom Right) */}
      <div className="fixed bottom-6 right-6 z-40 flex flex-col items-center space-y-4">
        
        {/* Back To Top Button */}
        {isVisible && (
          <button
            onClick={scrollToTop}
            className="w-10 h-10 bg-luxuryBlack/80 backdrop-blur hover:bg-gold text-gold hover:text-luxuryBlack border border-gold/20 hover:border-gold rounded-full flex items-center justify-center shadow-lg transition-all duration-300 hover:scale-110 active:scale-95"
            aria-label="Scroll back to top"
          >
            <ArrowUp size={16} />
          </button>
        )}

        {/* Floating Book Now (Mobile Only Ribbon) */}
        <Link
          to="/book"
          className="lg:hidden w-14 h-14 bg-gold text-luxuryBlack rounded-full flex items-center justify-center shadow-2xl transition-all duration-300 hover:scale-110 active:scale-95 gold-glow"
          aria-label="Book a car online"
        >
          <Calendar size={22} />
        </Link>

        {/* Floating WhatsApp Button */}
        <a
          href={siteData.contact.whatsappLink}
          target="_blank"
          rel="noopener noreferrer"
          className="w-14 h-14 bg-green-600 hover:bg-green-700 text-white rounded-full flex items-center justify-center shadow-2xl transition-all duration-300 hover:scale-110 active:scale-95 group relative shadow-green-600/30"
          aria-label="Chat on WhatsApp"
        >
          {/* Notification Dot */}
          <span className="absolute top-0 right-0 w-3.5 h-3.5 bg-gold border-2 border-green-600 rounded-full animate-ping"></span>
          <span className="absolute top-0 right-0 w-3.5 h-3.5 bg-gold border-2 border-green-600 rounded-full"></span>
          
          <MessageCircle size={24} className="fill-white" />
          
          <span className="absolute right-16 bg-luxuryBlack text-white text-[10px] font-button uppercase tracking-widest px-3 py-1.5 rounded border border-gold/25 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none whitespace-nowrap">
            WhatsApp Online
          </span>
        </a>

      </div>
    </>
  );
}
