import { motion } from 'framer-motion';
import { Phone, Calendar, MessageCircle, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { siteData } from '../../data/siteData';

// Import images from assets
import lobbyBg from '../../assets/images/hero_lobby_bg.png';
import heroFleet from '../../assets/images/fleet.jpeg';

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
              href={siteData.contact.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="border border-white/20 hover:border-gold bg-white/5 hover:bg-gold/5 text-white font-button text-xs font-bold tracking-widest px-8 py-4 rounded uppercase transition-all duration-300 flex items-center space-x-2 backdrop-blur-sm"
            >
              <svg className="w-3.5 h-3.5 stroke-gold fill-none" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
              </svg>
              <span>Instagram</span>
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

      {/* Fleet Showcase Image — Full Width with Preserved Aspect Ratio */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.7 }}
        className="relative z-10 w-full mt-10 lg:mt-6"
      >
        {/* Top fade into dark hero bg */}
        <div className="absolute top-0 left-0 right-0 h-10 bg-gradient-to-b from-luxuryBlack/60 to-transparent z-10 pointer-events-none" />
        <img
          src={heroFleet}
          alt="Shan Car Rental Fleet — Baleno, Ertiga, Thar, Innova Crysta, Fronx"
          className="w-full h-auto object-contain block"
          style={{ aspectRatio: '3 / 1' }}
        />
        {/* Bottom fade to seamlessly blend into next section */}
        <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-luxuryBlack to-transparent pointer-events-none" />
      </motion.div>
    </section>
  );
}
