import { motion } from 'framer-motion';
import Hero from '../components/Hero/Hero';
import Fleet from '../components/Fleet/Fleet';
import WhyChooseUs from '../components/WhyChooseUs/WhyChooseUs';
import BookingProcess from '../components/BookingProcess/BookingProcess';
import Testimonials from '../components/Testimonials/Testimonials';
import Gallery from '../components/Gallery/Gallery';
import FAQ from '../components/FAQ/FAQ';
import Contact from '../components/Contact/Contact';

export default function Home() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="fade-in"
    >
      {/* Hero Section */}
      <Hero />

      {/* Featured Fleet Section */}
      <Fleet />

      {/* Why Choose Shan Car Rental */}
      <WhyChooseUs />

      {/* How It Works Section */}
      <BookingProcess />

      {/* Testimonials Review Slider */}
      <Testimonials />

      {/* Masonry Goa Gallery */}
      <Gallery />

      {/* FAQ Accordion Section */}
      <FAQ />

      {/* Contact Panel & Google Map */}
      <Contact />
    </motion.div>
  );
}
