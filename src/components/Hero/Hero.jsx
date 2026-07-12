import { motion } from 'framer-motion';
import { Phone, Calendar, MessageCircle, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { siteData } from '../../data/siteData';

// Import images from assets
import lobbyBg from '../../assets/images/hero_lobby_bg.png';
import carLeft from '../../assets/images/car_baleno.png';
import carCenter from '../../assets/images/car_thar.png';
import carRight from '../../assets/images/car_ertiga.png';

export default function Hero() {
  const navigate = useNavigate();

  const handleQuickBook = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const carId = formData.get('car');
    const date = formData.get('date');
    const service = formData.get('service');
    
    // Redirect to booking page with state query
    navigate('/book', { state: { carId, date, service } });
  };

  return (
    <section className="relative min-h-screen bg-luxuryBlack flex flex-col justify-between overflow-hidden">
      {/* Background Image with Dark & Golden Ambient Overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${lobbyBg})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-t from-luxuryBlack via-luxuryBlack/40 to-black/80" />
        <div className="absolute inset-0 bg-radial-gradient from-transparent via-transparent to-luxuryBlack/90" />
        {/* Warm Golden ambient light bulb glow */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-gold/10 rounded-full blur-[120px] pointer-events-none" />
      </div>

      {/* Main Content Area */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 pt-32 md:pt-40 flex flex-col lg:flex-row items-center justify-between gap-12 w-full flex-grow">
        
        {/* Hero Text */}
        <div className="text-left max-w-2xl lg:w-1/2">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center space-x-2 border border-gold/30 bg-gold/5 backdrop-blur-md px-3 py-1.5 rounded-full mb-6"
          >
            <span className="w-1.5 h-1.5 bg-gold rounded-full animate-ping"></span>
            <span className="text-[10px] font-button uppercase tracking-[0.25em] text-gold font-semibold">
              Trusted Car Rental Company
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-4xl md:text-6xl font-extrabold text-white leading-tight font-heading"
          >
            Drive Luxury,<br />
            <span className="text-gold-gradient">Drive Shan</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-base md:text-xl text-mutedText mt-6 font-body font-light leading-relaxed"
          >
            Enjoy your comfortable trip with Shan car rental company. Experience Goa with unmatched sophistication. Indulge in our ultra-premium fleet of meticulously maintained vehicles, featuring standard airport pickup/drop, corporate leases, and tailored luxury wedding rentals.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-wrap gap-4 mt-8"
          >
            <button
              onClick={() => navigate('/book')}
              className="bg-gold hover:bg-gold-light text-luxuryBlack font-button text-xs font-bold tracking-widest px-8 py-4 rounded uppercase transition-all duration-300 flex items-center space-x-2 shadow-lg shadow-gold/15 hover:scale-105 active:scale-95"
            >
              <Calendar size={14} />
              <span>Book Now</span>
            </button>
            
            <a
              href={siteData.contact.whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="border border-white/20 hover:border-gold bg-white/5 hover:bg-gold/5 text-white font-button text-xs font-bold tracking-widest px-8 py-4 rounded uppercase transition-all duration-300 flex items-center space-x-2 backdrop-blur-sm"
            >
              <MessageCircle size={14} className="text-green-500 fill-green-500" />
              <span>WhatsApp</span>
            </a>

            <a
              href={`tel:${siteData.contact.phone}`}
              className="border border-white/10 hover:border-white/30 bg-transparent text-white/90 hover:text-white font-button text-xs font-semibold tracking-widest px-6 py-4 rounded uppercase transition-colors flex items-center space-x-2 text-sm"
            >
              <Phone size={14} className="text-gold" />
              <span>Call Now</span>
            </a>
          </motion.div>
        </div>

        {/* Quick Booking Form */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="w-full lg:w-96 glass-dark p-8 rounded-lg border border-gold/20 shadow-2xl relative"
        >
          <div className="absolute top-0 left-12 right-12 h-[1px] bg-gradient-to-r from-transparent via-gold to-transparent" />
          
          <h3 className="font-heading text-xl text-white font-semibold mb-6 flex items-center space-x-2">
            <span className="text-gold font-light">01 /</span>
            <span>Reserve A Vehicle</span>
          </h3>

          <form onSubmit={handleQuickBook} className="space-y-4">
            <div>
              <label className="block text-[10px] font-button uppercase tracking-widest text-mutedText mb-2">Select Vehicle</label>
              <select name="car" className="w-full bg-luxuryBlack border border-white/15 focus:border-gold rounded p-3 text-white text-sm focus:outline-none transition-colors" required>
                <option value="">Choose your luxury drive...</option>
                {siteData.fleet.map((car) => (
                  <option key={car.id} value={car.id}>{car.name} ({car.type})</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-[10px] font-button uppercase tracking-widest text-mutedText mb-2">Select Service</label>
              <select name="service" className="w-full bg-luxuryBlack border border-white/15 focus:border-gold rounded p-3 text-white text-sm focus:outline-none transition-colors" required>
                <option value="airport-pickup">Airport Pickup / Drop</option>
                <option value="local-rental">Local Rental / Day Package</option>
                <option value="corporate">Corporate Rental</option>
                <option value="wedding">Wedding Car Service</option>
                <option value="chauffeur">Chauffeur Driven Elite</option>
              </select>
            </div>

            <div>
              <label className="block text-[10px] font-button uppercase tracking-widest text-mutedText mb-2">Pickup Date</label>
              <input type="date" name="date" className="w-full bg-luxuryBlack border border-white/15 focus:border-gold rounded p-3 text-white text-sm focus:outline-none transition-colors" required />
            </div>

            <button
              type="submit"
              className="w-full bg-gold hover:bg-gold-light text-luxuryBlack font-button text-xs font-bold tracking-widest py-4 rounded uppercase transition-all duration-300 flex justify-center items-center space-x-2 mt-6 shadow-lg shadow-gold/10 hover:shadow-gold/20"
            >
              <span>Verify Availability</span>
              <ArrowRight size={14} />
            </button>
          </form>
        </motion.div>
      </div>

      {/* Cinematic Showcase of Overlapping Cars on Reflection Floor */}
      <div className="relative z-10 w-full reflection-floor pt-10 pb-4 overflow-hidden mt-12 lg:mt-8">
        <div className="max-w-6xl mx-auto px-6 relative h-[250px] md:h-[380px] flex items-end justify-center">
          
          {/* Left Car (Baleno) - Slides from left */}
          <motion.div
            initial={{ opacity: 0, x: -150, rotate: 10, scale: 0.85 }}
            animate={{ opacity: 1, x: -70, rotate: 5, scale: 0.95 }}
            transition={{ duration: 1, delay: 0.6 }}
            className="absolute left-[8%] md:left-[18%] bottom-[5%] w-[45%] md:w-[35%] pointer-events-none origin-bottom-left"
            style={{ zIndex: 11 }}
          >
            <img src={carLeft} alt="Premium Hatchback" className="w-full h-auto drop-shadow-[0_15px_15px_rgba(0,0,0,0.8)]" />
            <div className="absolute inset-0 bg-gradient-to-t from-luxuryBlack/60 to-transparent" />
          </motion.div>

          {/* Right Car (Ertiga) - Slides from right */}
          <motion.div
            initial={{ opacity: 0, x: 150, rotate: -10, scale: 0.85 }}
            animate={{ opacity: 1, x: 70, rotate: -5, scale: 0.95 }}
            transition={{ duration: 1, delay: 0.6 }}
            className="absolute right-[8%] md:right-[18%] bottom-[5%] w-[45%] md:w-[35%] pointer-events-none origin-bottom-right"
            style={{ zIndex: 11 }}
          >
            <img src={carRight} alt="Premium MPV" className="w-full h-auto drop-shadow-[0_15px_15px_rgba(0,0,0,0.8)]" />
            <div className="absolute inset-0 bg-gradient-to-t from-luxuryBlack/60 to-transparent" />
          </motion.div>

          {/* Center Car (Thar) - Rises from center */}
          <motion.div
            initial={{ opacity: 0, y: 100, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1.05 }}
            transition={{ duration: 1, delay: 0.8 }}
            className="absolute bottom-0 w-[55%] md:w-[42%] pointer-events-none"
            style={{ zIndex: 12 }}
          >
            <img src={carCenter} alt="Luxury SUV Thar" className="w-full h-auto drop-shadow-[0_20px_25px_rgba(0,0,0,0.9)]" />
            <div className="absolute inset-0 bg-gradient-to-t from-luxuryBlack/40 to-transparent" />
          </motion.div>

        </div>
      </div>
    </section>
  );
}
