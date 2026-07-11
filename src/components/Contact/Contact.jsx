import { useState } from 'react';
import { Phone, Mail, MapPin, Send, MessageCircle } from 'lucide-react';
import { siteData } from '../../data/siteData';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    service: 'local-rental',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Construct WhatsApp message text
    const textMessage = `Hello Shan Car Rental,\n\nName: ${formData.name}\nPhone: ${formData.phone}\nEmail: ${formData.email}\nService Requested: ${formData.service}\nDetails: ${formData.message}`;
    const whatsappUrl = `https://wa.me/919422640884?text=${encodeURIComponent(textMessage)}`;
    
    // Redirect user to WhatsApp
    window.open(whatsappUrl, '_blank');
    setSubmitted(true);
  };

  return (
    <section id="contact" className="py-24 md:py-32 bg-luxuryBg relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Header Section */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="text-xs font-button uppercase tracking-[0.3em] text-gold font-bold">
            Get In Touch
          </span>
          <h2 className="text-3xl md:text-5xl font-bold font-heading text-luxuryBlack mt-3 leading-tight">
            Contact Shan Car Rental
          </h2>
          <div className="w-24 h-[1px] bg-gold mx-auto mt-6" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          
          {/* Contact Details & Map */}
          <div className="space-y-8">
            <h3 className="font-heading text-2xl font-bold text-luxuryBlack">
              Let's Connect
            </h3>
            <p className="text-sm text-luxuryBlack/70 font-body font-light leading-relaxed">
              Have questions about booking availability or long term quotes? Connect with Sushant and our premium team via call, WhatsApp, or drop by our showroom near Socorro.
            </p>

            <div className="space-y-6 pt-4">
              {/* Phone */}
              <a
                href={`tel:${siteData.contact.phone}`}
                className="flex items-start space-x-4 group"
              >
                <div className="w-12 h-12 rounded-full border border-gold/20 flex items-center justify-center text-gold bg-gold/5 group-hover:bg-gold/10 transition-colors">
                  <Phone size={18} />
                </div>
                <div>
                  <h4 className="text-[10px] font-button uppercase tracking-widest text-luxuryBlack/50 font-bold">Call Us</h4>
                  <p className="text-base text-luxuryBlack font-semibold mt-1 group-hover:text-gold transition-colors">
                    {siteData.contact.phoneDisplay}
                  </p>
                </div>
              </a>

              {/* WhatsApp */}
              <a
                href={siteData.contact.whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start space-x-4 group"
              >
                <div className="w-12 h-12 rounded-full border border-gold/20 flex items-center justify-center text-gold bg-gold/5 group-hover:bg-gold/10 transition-colors">
                  <MessageCircle size={18} />
                </div>
                <div>
                  <h4 className="text-[10px] font-button uppercase tracking-widest text-luxuryBlack/50 font-bold">WhatsApp Direct</h4>
                  <p className="text-base text-luxuryBlack font-semibold mt-1 group-hover:text-gold transition-colors">
                    +91 {siteData.contact.whatsapp}
                  </p>
                </div>
              </a>

              {/* Email */}
              <a
                href={`mailto:${siteData.contact.email}`}
                className="flex items-start space-x-4 group"
              >
                <div className="w-12 h-12 rounded-full border border-gold/20 flex items-center justify-center text-gold bg-gold/5 group-hover:bg-gold/10 transition-colors">
                  <Mail size={18} />
                </div>
                <div>
                  <h4 className="text-[10px] font-button uppercase tracking-widest text-luxuryBlack/50 font-bold">Email Inquiries</h4>
                  <p className="text-base text-luxuryBlack font-semibold mt-1 group-hover:text-gold transition-colors">
                    {siteData.contact.email}
                  </p>
                </div>
              </a>

              {/* Address */}
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 rounded-full border border-gold/20 flex items-center justify-center text-gold bg-gold/5">
                  <MapPin size={18} />
                </div>
                <div>
                  <h4 className="text-[10px] font-button uppercase tracking-widest text-luxuryBlack/50 font-bold">Office Address</h4>
                  <p className="text-sm text-luxuryBlack/85 font-semibold mt-1 leading-relaxed max-w-sm">
                    {siteData.contact.address}
                  </p>
                </div>
              </div>
            </div>

            {/* Embedded Google Map */}
            <div className="h-64 md:h-72 w-full rounded-lg overflow-hidden border border-gold/15 shadow-md mt-8">
              <iframe
                title="Shan Car Rental Office Map Location"
                src={siteData.contact.mapEmbedUrl}
                className="w-full h-full border-0"
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </div>

          {/* Contact Inquiry Form */}
          <div className="glass-light p-8 md:p-10 rounded-lg border border-gold/20 shadow-xl bg-white/70">
            <h3 className="font-heading text-2xl font-bold text-luxuryBlack mb-6">
              Send An Inquiry
            </h3>

            {submitted ? (
              <div className="p-6 bg-gold/10 border border-gold rounded text-center">
                <h4 className="font-heading text-lg font-bold text-luxuryBlack mb-2">Thank you!</h4>
                <p className="text-xs text-luxuryBlack/75 font-body leading-relaxed mb-4">
                  We've redirected you to WhatsApp with your details. Our executive Sushant will confirm availability shortly.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="font-button text-[10px] tracking-widest text-gold bg-luxuryBlack px-4 py-2.5 rounded uppercase font-bold hover:bg-gold hover:text-luxuryBlack transition-colors"
                >
                  Submit Another Form
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-[10px] font-button uppercase tracking-widest text-luxuryBlack/60 mb-2 font-semibold">Your Full Name</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full bg-white border border-luxuryBlack/15 focus:border-gold rounded p-3 text-luxuryBlack text-sm focus:outline-none transition-colors"
                    placeholder="Enter your name..."
                    required
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] font-button uppercase tracking-widest text-luxuryBlack/60 mb-2 font-semibold">Phone / WhatsApp</label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full bg-white border border-luxuryBlack/15 focus:border-gold rounded p-3 text-luxuryBlack text-sm focus:outline-none transition-colors"
                      placeholder="Enter mobile..."
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-button uppercase tracking-widest text-luxuryBlack/60 mb-2 font-semibold">Email Address</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full bg-white border border-luxuryBlack/15 focus:border-gold rounded p-3 text-luxuryBlack text-sm focus:outline-none transition-colors"
                      placeholder="Enter email..."
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-button uppercase tracking-widest text-luxuryBlack/60 mb-2 font-semibold">Rental Service Type</label>
                  <select
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                    className="w-full bg-white border border-luxuryBlack/15 focus:border-gold rounded p-3 text-luxuryBlack text-sm focus:outline-none transition-colors"
                  >
                    <option value="airport-pickup">Airport Pickup / Drop</option>
                    <option value="local-rental">Local Rental / Day Trips</option>
                    <option value="corporate">Corporate Rentals</option>
                    <option value="wedding">Wedding Car Rentals</option>
                    <option value="chauffeur">Chauffeur Driven Ride</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[10px] font-button uppercase tracking-widest text-luxuryBlack/60 mb-2 font-semibold">Your Message or Requirements</label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows="4"
                    className="w-full bg-white border border-luxuryBlack/15 focus:border-gold rounded p-3 text-luxuryBlack text-sm focus:outline-none transition-colors resize-none"
                    placeholder="Specify rental dates, chosen vehicle, etc..."
                    required
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full bg-gold hover:bg-gold-light text-luxuryBlack font-button text-xs font-bold tracking-widest py-4 rounded uppercase transition-all duration-300 flex justify-center items-center space-x-2 mt-6 shadow-lg shadow-gold/10"
                >
                  <Send size={14} />
                  <span>Submit Inquiry</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
