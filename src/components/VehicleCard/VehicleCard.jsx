import { motion } from 'framer-motion';
import { Users, Briefcase, Settings, Fuel, Wind, Calendar, MessageCircle, Info } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { siteData } from '../../data/siteData';

export default function VehicleCard({ car }) {
  const navigate = useNavigate();

  // URL-encode WhatsApp pre-filled booking message
  const whatsappMessage = encodeURIComponent(
    `Hello Shan Car Rental, I would like to book the luxury ${car.name} (${car.type}) for my trip in Goa. Please share details and availability.`
  );
  const whatsappUrl = `https://wa.me/919422640884?text=${whatsappMessage}`;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6 }}
      className="glass-light glass-card-hover rounded-lg overflow-hidden border border-gold/20 flex flex-col justify-between h-full bg-white/70 shadow-lg hover:shadow-gold/10"
    >
      {/* Top Tag & Image Container */}
      <div className="relative overflow-hidden group/image pt-6 px-6">
        <div className="absolute top-4 left-4 z-10 bg-gold text-luxuryBlack text-[9px] font-button font-bold uppercase tracking-widest px-3 py-1.5 rounded shadow">
          {car.tag}
        </div>
        
        <div className="h-44 md:h-52 w-full flex items-center justify-center relative overflow-hidden rounded bg-luxuryBlack/5 mt-4">
          {/* Subtle gold radial background glow */}
          <div className="absolute inset-0 bg-radial-gradient from-gold/5 via-transparent to-transparent opacity-0 group-hover/image:opacity-100 transition-opacity duration-500" />
          
          <img
            src={car.image}
            alt={car.name}
            className="w-[90%] h-auto object-contain transition-transform duration-500 ease-out group-hover/image:scale-105"
            loading="lazy"
          />
        </div>
      </div>

      {/* Vehicle Info */}
      <div className="p-6 flex-grow flex flex-col justify-between">
        <div>
          <div className="flex justify-between items-start mb-2 gap-4">
            <span className="text-[10px] font-button uppercase tracking-widest text-gold font-bold">
              {car.type}
            </span>
            <div className="flex flex-col items-end text-sm font-bold text-luxuryBlack font-body leading-tight shrink-0 whitespace-nowrap">
              <span>Manual: ₹{car.priceManual.toLocaleString('en-IN')}/d</span>
              <span className="mt-0.5">Auto: ₹{car.priceAutomatic.toLocaleString('en-IN')}/d</span>
            </div>
          </div>

          <h3 className="text-lg md:text-xl font-heading font-bold text-luxuryBlack mb-3">
            {car.name}
          </h3>

          <p className="text-xs text-luxuryBlack/70 font-body font-light line-clamp-3 mb-6 leading-relaxed">
            {car.desc}
          </p>

          {/* Specifications Grid */}
          <div className="grid grid-cols-2 gap-4 mb-6 border-t border-b border-gold/10 py-4">
            <div className="flex items-center space-x-2 text-luxuryBlack/85">
              <Users size={14} className="text-gold" />
              <span className="text-xs font-body">{car.seats} Seats</span>
            </div>
            <div className="flex items-center space-x-2 text-luxuryBlack/85">
              <Settings size={14} className="text-gold" />
              <span className="text-xs font-body truncate">{car.transmission.split(' ')[0]}</span>
            </div>
            <div className="flex items-center space-x-2 text-luxuryBlack/85">
              <Fuel size={14} className="text-gold" />
              <span className="text-xs font-body">{car.fuel}</span>
            </div>
            <div className="flex items-center space-x-2 text-luxuryBlack/85">
              <Briefcase size={14} className="text-gold" />
              <span className="text-xs font-body">{car.bags} Luggage</span>
            </div>
          </div>
          
          {/* AC Spec */}
          <div className="flex items-center space-x-2 text-luxuryBlack/75 mb-6 text-xs bg-gold/5 border border-gold/10 p-2 rounded">
            <Wind size={12} className="text-gold" />
            <span className="font-button tracking-wider font-semibold uppercase text-[9px]">{car.ac}</span>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="space-y-2 mt-auto">
          <div className="grid grid-cols-2 gap-2">
            {/* Book Now */}
            <button
              onClick={() => navigate('/book', { state: { carId: car.id } })}
              className="w-full bg-luxuryBlack hover:bg-gold hover:text-luxuryBlack text-white font-button text-[10px] font-bold tracking-widest py-3 rounded uppercase transition-all duration-300 flex justify-center items-center space-x-1.5"
            >
              <Calendar size={12} />
              <span>Book Now</span>
            </button>

            {/* WhatsApp */}
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full bg-green-600 hover:bg-green-700 text-white font-button text-[10px] font-bold tracking-widest py-3 rounded uppercase transition-all duration-300 flex justify-center items-center space-x-1.5 shadow-md shadow-green-600/10"
            >
              <MessageCircle size={12} className="fill-white" />
              <span>WhatsApp</span>
            </a>
          </div>

          {/* Details Page Link */}
          <Link
            to={`/vehicle/${car.id}`}
            className="w-full border border-luxuryBlack/15 hover:border-gold hover:bg-gold/5 text-luxuryBlack/80 hover:text-gold font-button text-[10px] font-semibold tracking-widest py-2.5 rounded uppercase transition-colors flex justify-center items-center space-x-1.5"
          >
            <Info size={12} />
            <span>Specifications</span>
          </Link>
        </div>
      </div>
    </motion.div>
  );
}
