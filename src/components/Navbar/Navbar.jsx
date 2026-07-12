import { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Menu, X, Phone, Calendar } from 'lucide-react';
import { siteData } from '../../data/siteData';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (anchorId) => {
    setIsOpen(false);
    if (location.pathname !== '/') {
      navigate('/' + anchorId);
    } else {
      const element = document.querySelector(anchorId);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  const navLinks = [
    { label: 'Home', action: () => { navigate('/'); window.scrollTo({ top: 0, behavior: 'smooth' }); setIsOpen(false); } },
    { label: 'Our Fleet', action: () => handleNavClick('#fleet') },
    { label: 'Why Us', action: () => handleNavClick('#why-us') },
    { label: 'Process', action: () => handleNavClick('#process') },
    { label: 'FAQ', action: () => handleNavClick('#faq') },
    { label: 'Contact', action: () => handleNavClick('#contact') },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled
          ? 'bg-luxuryBlack/90 backdrop-blur-md border-b border-gold/15 py-4 shadow-lg shadow-black/20'
          : 'bg-gradient-to-b from-black/80 to-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center">
        {/* Logo */}
        <Link
          to="/"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="flex items-center space-x-3 group"
        >
          <img
            src="/src/assets/images/logo.jpg"
            alt="Shan Car Rental Logo"
            className="w-20 h-20 rounded-full border border-gold/30 object-cover group-hover:border-gold transition-colors duration-300"
          />
          <div className="flex flex-col">
            <span className="font-heading text-lg md:text-xl font-bold tracking-[0.2em] text-white leading-tight">
              SHAN
            </span>
            <span className="font-button text-[8px] md:text-[9px] tracking-[0.35em] text-gold font-semibold uppercase -mt-0.5">
              Car Rental
            </span>
          </div>
        </Link>

        {/* Desktop Links */}
        <div className="hidden lg:flex items-center space-x-8">
          {navLinks.map((link, idx) => (
            <button
              key={idx}
              onClick={link.action}
              className="text-sm font-button tracking-wider text-white/85 hover:text-gold transition-colors duration-300 relative group uppercase"
            >
              {link.label}
              <span className="absolute left-0 right-0 bottom-[-4px] h-[1px] bg-gold scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></span>
            </button>
          ))}
        </div>

        {/* Desktop CTAs */}
        <div className="hidden lg:flex items-center space-x-6">
          <a
            href={`tel:${siteData.contact.phone}`}
            className="flex items-center space-x-2 text-white/85 hover:text-gold transition-colors duration-300 font-button tracking-wider text-sm"
          >
            <Phone size={16} className="text-gold" />
            <span>{siteData.contact.phoneDisplay}</span>
          </a>
          <Link
            to="/book"
            className="bg-gold hover:bg-gold-light text-luxuryBlack font-button text-xs font-bold tracking-widest px-6 py-3 rounded uppercase transition-all duration-300 shadow-md shadow-gold/10 hover:shadow-gold/30 hover:scale-105 active:scale-95 flex items-center space-x-2"
          >
            <Calendar size={14} />
            <span>Book Now</span>
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="lg:hidden text-white/85 hover:text-gold transition-colors focus:outline-none"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={`lg:hidden fixed inset-0 top-[72px] bg-luxuryBlack/98 backdrop-blur-xl border-t border-gold/10 z-40 transition-all duration-500 transform ${
          isOpen ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-full pointer-events-none'
        }`}
      >
        <div className="flex flex-col items-center justify-center h-[70vh] space-y-8 px-6 text-center">
          {navLinks.map((link, idx) => (
            <button
              key={idx}
              onClick={link.action}
              className="text-xl font-heading tracking-widest text-white hover:text-gold transition-colors uppercase py-2"
            >
              {link.label}
            </button>
          ))}

          <div className="w-full border-t border-gold/10 my-4"></div>

          <a
            href={`tel:${siteData.contact.phone}`}
            className="flex items-center space-x-2 text-white/80 hover:text-gold text-lg"
          >
            <Phone size={18} className="text-gold" />
            <span>{siteData.contact.phoneDisplay}</span>
          </a>

          <Link
            to="/book"
            onClick={() => setIsOpen(false)}
            className="w-full max-w-xs bg-gold hover:bg-gold-light text-luxuryBlack font-button text-sm font-bold tracking-widest py-4 rounded uppercase transition-colors flex justify-center items-center space-x-2 shadow-lg shadow-gold/10"
          >
            <Calendar size={16} />
            <span>Book Now</span>
          </Link>
        </div>
      </div>
    </nav>
  );
}
