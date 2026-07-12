import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  ArrowLeft, 
  Users, 
  Settings, 
  Fuel, 
  Briefcase, 
  Wind, 
  Calendar, 
  MessageCircle, 
  CheckCircle,
  Phone
} from 'lucide-react';
import { siteData } from '../data/siteData';

export default function VehicleDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  // Find vehicle by ID
  const car = siteData.fleet.find(c => c.id === id);

  if (!car) {
    return (
      <div className="pt-32 pb-20 text-center max-w-md mx-auto min-h-screen">
        <h2 className="font-heading text-3xl font-bold mb-4">Vehicle Not Found</h2>
        <p className="text-sm text-luxuryBlack/60 mb-6">The luxury vehicle you are searching for is currently unavailable in our active showroom fleet.</p>
        <Link to="/" className="bg-gold text-luxuryBlack px-6 py-3 rounded uppercase font-button text-xs font-bold tracking-widest">
          Return Home
        </Link>
      </div>
    );
  }

  // Filter related fleet (other cars)
  const relatedCars = siteData.fleet.filter(c => c.id !== id).slice(0, 3);

  const whatsappMessage = encodeURIComponent(
    `Hello Shan Car Rental, I would like to check availability and book the luxury ${car.name} (${car.type}). Please send me the quotes.`
  );
  const whatsappUrl = `https://wa.me/919422640884?text=${whatsappMessage}`;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="pt-24 min-h-screen bg-luxuryBg text-luxuryBlack pb-20"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 mt-10">
        
        {/* Back Link */}
        <Link
          to="/"
          className="inline-flex items-center space-x-2 text-xs font-button font-bold uppercase tracking-widest text-luxuryBlack/60 hover:text-gold transition-colors mb-12"
        >
          <ArrowLeft size={14} />
          <span>Back to showroom</span>
        </Link>

        {/* Main Details Panel */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center mb-24">
          
          {/* Large Image Showcase */}
          <div className="relative glass-light border border-gold/15 p-8 rounded-lg overflow-hidden flex items-center justify-center bg-white/70 shadow-xl h-[300px] md:h-[400px]">
            {/* Subtle glow background */}
            <div className="absolute inset-0 bg-radial-gradient from-gold/5 via-transparent to-transparent pointer-events-none" />
            
            <img
              src={car.image}
              alt={car.name}
              className="w-[95%] h-auto object-contain drop-shadow-[0_10px_10px_rgba(0,0,0,0.15)]"
            />
            
            <div className="absolute top-4 left-4 bg-gold text-luxuryBlack text-[9px] font-button font-bold uppercase tracking-widest px-3 py-1.5 rounded shadow">
              {car.tag}
            </div>
          </div>

          {/* Details Specifications */}
          <div className="space-y-6">
            <div>
              <span className="text-xs font-button uppercase tracking-[0.3em] text-gold font-bold">
                {car.type}
              </span>
              <h1 className="text-3xl md:text-5xl font-bold font-heading text-luxuryBlack mt-2">
                {car.name}
              </h1>
              <div className="grid grid-cols-2 gap-4 max-w-sm mt-4 bg-white/40 border border-gold/15 p-3 rounded-lg">
                <div className="text-center border-r border-gold/10 pr-2">
                  <span className="text-[9px] font-button uppercase tracking-widest text-luxuryBlack/50 font-bold block mb-1">Manual</span>
                  <span className="text-lg font-heading font-extrabold text-gold">₹{car.priceManual.toLocaleString('en-IN')}</span>
                  <span className="text-[9px] text-luxuryBlack/60 font-body block">/ Per 24 Hrs</span>
                </div>
                <div className="text-center pl-2">
                  <span className="text-[9px] font-button uppercase tracking-widest text-luxuryBlack/50 font-bold block mb-1">Automatic</span>
                  <span className="text-lg font-heading font-extrabold text-gold">₹{car.priceAutomatic.toLocaleString('en-IN')}</span>
                  <span className="text-[9px] text-luxuryBlack/60 font-body block">/ Per 24 Hrs</span>
                </div>
              </div>
            </div>

            <p className="text-sm md:text-base text-luxuryBlack/70 font-body font-light leading-relaxed">
              {car.desc}
            </p>

            {/* Core specs list */}
            <div className="grid grid-cols-2 gap-4 border-t border-b border-gold/10 py-6">
              <div className="flex items-center space-x-3 text-luxuryBlack/85">
                <div className="w-10 h-10 rounded-full bg-gold/5 border border-gold/15 flex items-center justify-center text-gold">
                  <Users size={16} />
                </div>
                <div>
                  <h4 className="text-[9px] font-button uppercase tracking-wider text-luxuryBlack/50 font-bold">Capacity</h4>
                  <p className="text-xs font-semibold">{car.seats} Passengers</p>
                </div>
              </div>

              <div className="flex items-center space-x-3 text-luxuryBlack/85">
                <div className="w-10 h-10 rounded-full bg-gold/5 border border-gold/15 flex items-center justify-center text-gold">
                  <Settings size={16} />
                </div>
                <div>
                  <h4 className="text-[9px] font-button uppercase tracking-wider text-luxuryBlack/50 font-bold">Transmission</h4>
                  <p className="text-xs font-semibold">{car.transmission}</p>
                </div>
              </div>

              <div className="flex items-center space-x-3 text-luxuryBlack/85">
                <div className="w-10 h-10 rounded-full bg-gold/5 border border-gold/15 flex items-center justify-center text-gold">
                  <Fuel size={16} />
                </div>
                <div>
                  <h4 className="text-[9px] font-button uppercase tracking-wider text-luxuryBlack/50 font-bold">Fuel System</h4>
                  <p className="text-xs font-semibold">{car.fuel}</p>
                </div>
              </div>

              <div className="flex items-center space-x-3 text-luxuryBlack/85">
                <div className="w-10 h-10 rounded-full bg-gold/5 border border-gold/15 flex items-center justify-center text-gold">
                  <Briefcase size={16} />
                </div>
                <div>
                  <h4 className="text-[9px] font-button uppercase tracking-wider text-luxuryBlack/50 font-bold">Luggage</h4>
                  <p className="text-xs font-semibold">{car.bags} Large Bags</p>
                </div>
              </div>
            </div>

            {/* AC detail badge */}
            <div className="flex items-center space-x-2 text-luxuryBlack/80 text-xs bg-gold/5 border border-gold/10 p-3 rounded">
              <Wind size={14} className="text-gold" />
              <span className="font-button tracking-wider font-semibold uppercase text-[9px]">{car.ac} Configuration</span>
            </div>

            {/* Ideal For Bullet Points */}
            <div className="space-y-3 pt-2">
              <h4 className="text-[10px] font-button uppercase tracking-widest text-luxuryBlack/50 font-bold">Ideal Suitability</h4>
              <div className="flex flex-wrap gap-2">
                {car.idealFor.map((ideal, idx) => (
                  <span key={idx} className="inline-flex items-center space-x-1 bg-white border border-gold/20 text-luxuryBlack text-[10px] font-button font-bold uppercase tracking-wider px-3.5 py-1.5 rounded-full shadow-sm">
                    <CheckCircle size={10} className="text-gold" />
                    <span>{ideal}</span>
                  </span>
                ))}
              </div>
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap gap-3 pt-6">
              <button
                onClick={() => navigate('/book', { state: { carId: car.id } })}
                className="bg-luxuryBlack hover:bg-gold hover:text-luxuryBlack text-white font-button text-xs font-bold tracking-widest px-8 py-4 rounded uppercase transition-all duration-300 flex items-center space-x-2"
              >
                <Calendar size={14} />
                <span>Rent This Car</span>
              </button>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-green-600 hover:bg-green-700 text-white font-button text-xs font-bold tracking-widest px-8 py-4 rounded uppercase transition-all duration-300 flex items-center space-x-2 shadow-lg shadow-green-600/10"
              >
                <MessageCircle size={14} className="fill-white" />
                <span>WhatsApp Query</span>
              </a>

              <a
                href={`tel:${siteData.contact.phone}`}
                className="border border-luxuryBlack/15 hover:border-gold hover:bg-gold/5 text-luxuryBlack/80 hover:text-gold font-button text-xs font-semibold tracking-widest px-6 py-4 rounded uppercase transition-colors flex items-center space-x-2"
              >
                <Phone size={14} />
                <span>Call Now</span>
              </a>
            </div>

          </div>
        </div>

        {/* Related Luxury Cars */}
        <div className="border-t border-gold/15 pt-16">
          <h3 className="font-heading text-2xl font-bold text-luxuryBlack mb-8">
            Related Luxury Drives
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {relatedCars.map((related) => (
              <div 
                key={related.id} 
                className="glass-light bg-white/70 border border-gold/10 p-5 rounded-lg flex flex-col justify-between hover:border-gold/30 hover:shadow-lg transition-all duration-300 group"
              >
                <div className="overflow-hidden flex items-center justify-center bg-luxuryBlack/5 rounded h-32 mb-4">
                  <img
                    src={related.image}
                    alt={related.name}
                    className="w-[80%] h-auto object-contain group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                
                <div>
                  <span className="text-[8px] font-button uppercase tracking-wider text-gold font-bold">{related.type}</span>
                  <h4 className="font-heading text-base font-bold text-luxuryBlack mt-1">{related.name}</h4>
                  <div className="flex justify-between items-center mt-3">
                    <span className="text-xs font-bold text-gold">{related.price} <span className="text-[9px] font-normal text-luxuryBlack/50">/ Day</span></span>
                    <button
                      onClick={() => navigate(`/vehicle/${related.id}`)}
                      className="font-button text-[9px] font-bold tracking-widest text-luxuryBlack hover:text-gold uppercase transition-colors"
                    >
                      Specifications &rarr;
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </motion.div>
  );
}
