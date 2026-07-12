import { Link, useNavigate } from 'react-router-dom';
import { Phone, Mail, MapPin, MessageCircle, ArrowRight } from 'lucide-react';
import { siteData } from '../../data/siteData';

export default function Footer() {
  const navigate = useNavigate();

  const handleNavClick = (anchorId) => {
    const element = document.querySelector(anchorId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    } else {
      navigate('/' + anchorId);
    }
  };

  const handleSubscribe = (e) => {
    e.preventDefault();
    alert('Thank you for subscribing to the Shan Car Rental newsletter!');
    e.target.reset();
  };

  return (
    <footer className="bg-luxuryBlack text-white pt-20 pb-8 border-t border-gold/15 relative overflow-hidden">
      {/* Background Ambience */}
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-gold/5 rounded-full blur-[110px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
        
        {/* About & Branding Column */}
        <div className="space-y-6">
          <Link to="/" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="flex items-center space-x-3 group">
            <img
              src="/src/assets/images/logo.jpg"
              alt="Shan Car Rental Logo"
              className="w-12 h-12 rounded-full border border-gold/30 object-cover group-hover:border-gold transition-colors duration-300"
            />
            <div className="flex flex-col">
              <span className="font-heading text-xl font-bold tracking-[0.2em] text-white leading-tight">
                SHAN
              </span>
              <span className="font-button text-[9px] tracking-[0.35em] text-gold font-semibold uppercase -mt-0.5">
                Car Rental
              </span>
            </div>
          </Link>
          
          <p className="text-xs md:text-sm text-mutedText font-body font-light leading-relaxed max-w-sm">
            Enjoy your comfortable trip with Shan car rental company. Providing premium luxury car rental services across Goa since 2018. Meticulously clean showroom vehicles, transparent pricing, and 24×7 customer service.
          </p>

          <p className="text-[10px] text-gold font-button font-bold tracking-widest uppercase">
            ★ Trusted Car Rental Company
          </p>

          <div className="flex items-center space-x-4 pt-2">
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="w-8 h-8 rounded-full border border-white/10 hover:border-gold hover:text-gold flex items-center justify-center transition-colors">
              <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                <path fillRule="evenodd" d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" clipRule="evenodd" />
              </svg>
            </a>
            <a href={siteData.contact.instagram} target="_blank" rel="noopener noreferrer" className="w-8 h-8 rounded-full border border-white/10 hover:border-gold hover:text-gold flex items-center justify-center transition-colors">
              <svg className="w-3.5 h-3.5 stroke-current fill-none" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
              </svg>
            </a>
            <a href={siteData.contact.whatsappLink} target="_blank" rel="noopener noreferrer" className="w-8 h-8 rounded-full border border-white/10 hover:border-gold hover:text-gold flex items-center justify-center transition-colors">
              <MessageCircle size={14} />
            </a>
          </div>
        </div>

        {/* Quick Links Column */}
        <div>
          <h4 className="font-heading text-base font-semibold uppercase tracking-wider text-gold mb-6">
            Quick Navigation
          </h4>
          <ul className="space-y-3 font-button text-xs tracking-wider uppercase font-semibold text-mutedText">
            <li>
              <Link to="/" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="hover:text-gold transition-colors">Home</Link>
            </li>
            <li>
              <button onClick={() => handleNavClick('#fleet')} className="hover:text-gold transition-colors text-left uppercase">Our Fleet</button>
            </li>
            <li>
              <button onClick={() => handleNavClick('#why-us')} className="hover:text-gold transition-colors text-left uppercase">Why Choose Us</button>
            </li>
            <li>
              <button onClick={() => handleNavClick('#process')} className="hover:text-gold transition-colors text-left uppercase">Booking Process</button>
            </li>
            <li>
              <button onClick={() => handleNavClick('#faq')} className="hover:text-gold transition-colors text-left uppercase">FAQ</button>
            </li>
            <li>
              <button onClick={() => handleNavClick('#contact')} className="hover:text-gold transition-colors text-left uppercase">Contact</button>
            </li>
          </ul>
        </div>

        {/* Fleet Column */}
        <div>
          <h4 className="font-heading text-base font-semibold uppercase tracking-wider text-gold mb-6">
            Featured Fleet
          </h4>
          <ul className="space-y-3 font-button text-xs tracking-wider font-semibold text-mutedText uppercase">
            {siteData.fleet.map((car) => (
              <li key={car.id}>
                <Link to={`/vehicle/${car.id}`} className="hover:text-gold transition-colors">
                  {car.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Newsletter Column */}
        <div className="space-y-6">
          <h4 className="font-heading text-base font-semibold uppercase tracking-wider text-gold">
            Newsletter
          </h4>
          <p className="text-xs text-mutedText font-body font-light leading-relaxed">
            Subscribe to receive luxury travel updates, discount tariffs, and seasonal packages.
          </p>

          <form onSubmit={handleSubscribe} className="flex flex-col space-y-2">
            <div className="flex border border-white/10 focus-within:border-gold rounded overflow-hidden">
              <input
                type="email"
                required
                className="bg-white/5 px-4 py-3 text-xs focus:outline-none w-full text-white placeholder-white/40"
                placeholder="Your email address..."
              />
              <button type="submit" className="bg-gold hover:bg-gold-light text-luxuryBlack px-4 flex items-center justify-center transition-colors">
                <ArrowRight size={16} />
              </button>
            </div>
          </form>

          <div className="space-y-2 text-xs text-mutedText font-body pt-2">
            <div className="flex items-center space-x-2">
              <Phone size={12} className="text-gold" />
              <span>{siteData.contact.phoneDisplay}</span>
            </div>
            <div className="flex items-center space-x-2">
              <Mail size={12} className="text-gold" />
              <span>{siteData.contact.email}</span>
            </div>
          </div>
        </div>

      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-center">
        <p className="text-xs text-mutedText font-body font-light">
          &copy; {new Date().getFullYear()} Shan Car Rental. All rights reserved. Premium Car Rental Services in Goa.
        </p>
        <p className="text-[10px] text-mutedText font-button tracking-widest uppercase">
          Designed with luxury gold theme
        </p>
      </div>
    </footer>
  );
}
