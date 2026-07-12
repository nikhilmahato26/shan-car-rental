import { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Calendar, User, Phone, Mail, MapPin, CheckCircle, Calculator, ChevronRight } from 'lucide-react';
import { siteData } from '../data/siteData';

export default function Booking() {
  const location = useLocation();
  const navigate = useNavigate();
  
  // Parse state passed from quick-book hero widget or vehicle card
  const initialCarId = location.state?.carId || '';
  const initialDate = location.state?.date || '';
  const initialService = location.state?.service || 'local-rental';

  const [bookingDetails, setBookingDetails] = useState({
    carId: initialCarId,
    service: initialService,
    pickupDate: initialDate,
    pickupTime: '10:00',
    returnDate: '',
    returnTime: '10:00',
    pickupLocation: 'Manohar International Airport (Mopa - GOX)',
    returnLocation: 'Manohar International Airport (Mopa - GOX)',
    driverType: 'self-drive', // self-drive or chauffeur
    transmission: 'manual', // manual or automatic
    name: '',
    phone: '',
    email: '',
    notes: ''
  });

  const [selectedCar, setSelectedCar] = useState(null);
  const [estimatedCost, setEstimatedCost] = useState(0);
  const [daysCount, setDaysCount] = useState(0);

  // Update selected vehicle specifications
  useEffect(() => {
    const car = siteData.fleet.find(c => c.id === bookingDetails.carId);
    setSelectedCar(car);
  }, [bookingDetails.carId]);

  // Recalculate duration and pricing
  useEffect(() => {
    if (bookingDetails.pickupDate && bookingDetails.returnDate && selectedCar) {
      const start = new Date(bookingDetails.pickupDate);
      const end = new Date(bookingDetails.returnDate);
      const diffTime = Math.abs(end - start);
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) || 1;
      setDaysCount(diffDays);
      
      // Parse numerical rate based on transmission selection
      const rate = bookingDetails.transmission === 'automatic' ? selectedCar.priceAutomatic : selectedCar.priceManual;
      let total = rate * diffDays;
      
      // Add standard chauffeur premium if chosen
      if (bookingDetails.driverType === 'chauffeur') {
        total += 1000 * diffDays; // ₹1,000 extra per day for professional driver
      }

      setEstimatedCost(total);
    } else {
      setDaysCount(0);
      setEstimatedCost(0);
    }
  }, [bookingDetails.pickupDate, bookingDetails.returnDate, selectedCar, bookingDetails.driverType, bookingDetails.transmission]);

  const handleChange = (e) => {
    setBookingDetails({ ...bookingDetails, [e.target.name]: e.target.value });
  };

  const handleBookingSubmit = (e) => {
    e.preventDefault();

    const carName = selectedCar ? selectedCar.name : 'Not Selected';
    const totalCharge = estimatedCost > 0 ? `₹${estimatedCost.toLocaleString('en-IN')}` : 'To be quoted';

    const textMessage = `*SHAN CAR RENTAL BOOKING REQUEST*\n` +
      `----------------------------------------\n` +
      `🚘 *Vehicle:* ${carName}\n` +
      `⚙️ *Transmission:* ${bookingDetails.transmission === 'automatic' ? 'Automatic' : 'Manual'}\n` +
      `💼 *Service:* ${siteData.services.find(s => s.id === bookingDetails.service)?.name || bookingDetails.service}\n` +
      `🔑 *Type:* ${bookingDetails.driverType === 'self-drive' ? 'Self-Drive' : 'Chauffeur Driven'}\n` +
      `📅 *Pickup:* ${bookingDetails.pickupDate} @ ${bookingDetails.pickupTime}\n` +
      `📅 *Return:* ${bookingDetails.returnDate || 'N/A'} @ ${bookingDetails.returnTime}\n` +
      `📍 *Pickup Loc:* ${bookingDetails.pickupLocation}\n` +
      `📍 *Drop Loc:* ${bookingDetails.returnLocation}\n` +
      `----------------------------------------\n` +
      `👤 *Client Name:* ${bookingDetails.name}\n` +
      `📱 *WhatsApp/Phone:* ${bookingDetails.phone}\n` +
      `✉️ *Email:* ${bookingDetails.email}\n` +
      `💬 *Special Requests:* ${bookingDetails.notes || 'None'}\n` +
      `----------------------------------------\n` +
      `💰 *Estimated Duration:* ${daysCount} Days\n` +
      `💵 *Estimated Total:* ${totalCharge}\n` +
      `----------------------------------------\n` +
      `Please confirm availability. Thank you!`;

    const whatsappUrl = `https://wa.me/919422640884?text=${encodeURIComponent(textMessage)}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="pt-24 min-h-screen bg-luxuryBg text-luxuryBlack pb-20"
    >
      <div className="max-w-6xl mx-auto px-6 md:px-12 mt-10">
        
        {/* Title Header */}
        <div className="mb-12">
          <span className="text-xs font-button uppercase tracking-[0.3em] text-gold font-bold">
            02 / VIP Reservation
          </span>
          <h1 className="text-3xl md:text-5xl font-bold font-heading text-luxuryBlack mt-3">
            Secure Your Premium Drive
          </h1>
          <p className="text-sm text-luxuryBlack/60 font-body font-light mt-2 max-w-xl">
            Complete the reservation parameters below. We will immediately coordinate with you on WhatsApp to configure pickup logistics.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 items-start">
          
          {/* Reservation Form Column */}
          <div className="lg:col-span-2 glass-light bg-white/80 border border-gold/15 p-8 rounded-lg shadow-xl">
            <form onSubmit={handleBookingSubmit} className="space-y-6">
              
              {/* Step 1: Vehicle & Options */}
              <div className="space-y-4">
                <h3 className="font-heading text-lg font-bold border-b border-gold/10 pb-2 text-luxuryBlack flex items-center space-x-2">
                  <span className="text-gold">1.</span>
                  <span>Vehicle & Service Parameters</span>
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] font-button uppercase tracking-widest text-luxuryBlack/60 mb-2 font-semibold">Chosen Vehicle</label>
                    <select
                      name="carId"
                      value={bookingDetails.carId}
                      onChange={handleChange}
                      className="w-full bg-white border border-luxuryBlack/15 focus:border-gold rounded p-3 text-luxuryBlack text-sm focus:outline-none transition-colors"
                      required
                    >
                      <option value="">Choose your luxury vehicle...</option>
                      {siteData.fleet.map((car) => (
                        <option key={car.id} value={car.id}>{car.name} ({car.type})</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-[10px] font-button uppercase tracking-widest text-luxuryBlack/60 mb-2 font-semibold">Service Requirement</label>
                    <select
                      name="service"
                      value={bookingDetails.service}
                      onChange={handleChange}
                      className="w-full bg-white border border-luxuryBlack/15 focus:border-gold rounded p-3 text-luxuryBlack text-sm focus:outline-none transition-colors"
                    >
                      {siteData.services.map((service) => (
                        <option key={service.id} value={service.id}>{service.name}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] font-button uppercase tracking-widest text-luxuryBlack/60 mb-2 font-semibold">Drive Style Preference</label>
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => setBookingDetails({ ...bookingDetails, driverType: 'self-drive' })}
                        className={`font-button text-[10px] tracking-widest font-bold uppercase py-3 border rounded transition-colors ${
                          bookingDetails.driverType === 'self-drive'
                            ? 'bg-luxuryBlack text-white border-gold'
                            : 'bg-white text-luxuryBlack border-luxuryBlack/10 hover:bg-gold/5'
                        }`}
                      >
                        Self-Drive
                      </button>
                      <button
                        type="button"
                        onClick={() => setBookingDetails({ ...bookingDetails, driverType: 'chauffeur' })}
                        className={`font-button text-[10px] tracking-widest font-bold uppercase py-3 border rounded transition-colors ${
                          bookingDetails.driverType === 'chauffeur'
                            ? 'bg-luxuryBlack text-white border-gold'
                            : 'bg-white text-luxuryBlack border-luxuryBlack/10 hover:bg-gold/5'
                        }`}
                      >
                        Chauffeur Driven
                      </button>
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] font-button uppercase tracking-widest text-luxuryBlack/60 mb-2 font-semibold">Transmission Preference</label>
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => setBookingDetails({ ...bookingDetails, transmission: 'manual' })}
                        className={`font-button text-[10px] tracking-widest font-bold uppercase py-3 border rounded transition-colors ${
                          bookingDetails.transmission === 'manual'
                            ? 'bg-luxuryBlack text-white border-gold'
                            : 'bg-white text-luxuryBlack border-luxuryBlack/10 hover:bg-gold/5'
                        }`}
                      >
                        Manual
                      </button>
                      <button
                        type="button"
                        onClick={() => setBookingDetails({ ...bookingDetails, transmission: 'automatic' })}
                        className={`font-button text-[10px] tracking-widest font-bold uppercase py-3 border rounded transition-colors ${
                          bookingDetails.transmission === 'automatic'
                            ? 'bg-luxuryBlack text-white border-gold'
                            : 'bg-white text-luxuryBlack border-luxuryBlack/10 hover:bg-gold/5'
                        }`}
                      >
                        Automatic
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Step 2: Trip Timeline */}
              <div className="space-y-4 pt-4">
                <h3 className="font-heading text-lg font-bold border-b border-gold/10 pb-2 text-luxuryBlack flex items-center space-x-2">
                  <span className="text-gold">2.</span>
                  <span>Trip Duration & Timeline</span>
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="block text-[10px] font-button uppercase tracking-widest text-luxuryBlack/60 mb-2 font-semibold">Pickup Date</label>
                      <input
                        type="date"
                        name="pickupDate"
                        value={bookingDetails.pickupDate}
                        onChange={handleChange}
                        className="w-full bg-white border border-luxuryBlack/15 focus:border-gold rounded p-3 text-luxuryBlack text-sm focus:outline-none transition-colors"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-button uppercase tracking-widest text-luxuryBlack/60 mb-2 font-semibold">Time</label>
                      <input
                        type="time"
                        name="pickupTime"
                        value={bookingDetails.pickupTime}
                        onChange={handleChange}
                        className="w-full bg-white border border-luxuryBlack/15 focus:border-gold rounded p-3 text-luxuryBlack text-sm focus:outline-none transition-colors"
                        required
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="block text-[10px] font-button uppercase tracking-widest text-luxuryBlack/60 mb-2 font-semibold">Return Date</label>
                      <input
                        type="date"
                        name="returnDate"
                        value={bookingDetails.returnDate}
                        onChange={handleChange}
                        className="w-full bg-white border border-luxuryBlack/15 focus:border-gold rounded p-3 text-luxuryBlack text-sm focus:outline-none transition-colors"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-button uppercase tracking-widest text-luxuryBlack/60 mb-2 font-semibold">Time</label>
                      <input
                        type="time"
                        name="returnTime"
                        value={bookingDetails.returnTime}
                        onChange={handleChange}
                        className="w-full bg-white border border-luxuryBlack/15 focus:border-gold rounded p-3 text-luxuryBlack text-sm focus:outline-none transition-colors"
                        required
                      />
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] font-button uppercase tracking-widest text-luxuryBlack/60 mb-2 font-semibold">Pickup Location</label>
                    <select
                      name="pickupLocation"
                      value={bookingDetails.pickupLocation}
                      onChange={handleChange}
                      className="w-full bg-white border border-luxuryBlack/15 focus:border-gold rounded p-3 text-luxuryBlack text-sm focus:outline-none"
                    >
                      <option value="Manohar International Airport (Mopa - GOX)">Manohar International Airport (Mopa - GOX)</option>
                      <option value="Goa International Airport (Dabolim - GOI)">Goa International Airport (Dabolim - GOI)</option>
                      <option value="Porvorim Office Showroom">Porvorim Office Showroom</option>
                      <option value="Hotel Delivery (South Goa)">Hotel Delivery (South Goa)</option>
                      <option value="Hotel Delivery (North Goa)">Hotel Delivery (North Goa)</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-[10px] font-button uppercase tracking-widest text-luxuryBlack/60 mb-2 font-semibold">Return Location</label>
                    <select
                      name="returnLocation"
                      value={bookingDetails.returnLocation}
                      onChange={handleChange}
                      className="w-full bg-white border border-luxuryBlack/15 focus:border-gold rounded p-3 text-luxuryBlack text-sm focus:outline-none"
                    >
                      <option value="Manohar International Airport (Mopa - GOX)">Manohar International Airport (Mopa - GOX)</option>
                      <option value="Goa International Airport (Dabolim - GOI)">Goa International Airport (Dabolim - GOI)</option>
                      <option value="Porvorim Office Showroom">Porvorim Office Showroom</option>
                      <option value="Hotel Pickup (South Goa)">Hotel Pickup (South Goa)</option>
                      <option value="Hotel Pickup (North Goa)">Hotel Pickup (North Goa)</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Step 3: Guest Details */}
              <div className="space-y-4 pt-4">
                <h3 className="font-heading text-lg font-bold border-b border-gold/10 pb-2 text-luxuryBlack flex items-center space-x-2">
                  <span className="text-gold">3.</span>
                  <span>Contact Information</span>
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-[10px] font-button uppercase tracking-widest text-luxuryBlack/60 mb-2 font-semibold">Full Name</label>
                    <input
                      type="text"
                      name="name"
                      value={bookingDetails.name}
                      onChange={handleChange}
                      className="w-full bg-white border border-luxuryBlack/15 focus:border-gold rounded p-3 text-luxuryBlack text-sm focus:outline-none"
                      placeholder="Enter name..."
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-button uppercase tracking-widest text-luxuryBlack/60 mb-2 font-semibold">Phone / WhatsApp</label>
                    <input
                      type="tel"
                      name="phone"
                      value={bookingDetails.phone}
                      onChange={handleChange}
                      className="w-full bg-white border border-luxuryBlack/15 focus:border-gold rounded p-3 text-luxuryBlack text-sm focus:outline-none"
                      placeholder="Enter mobile..."
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-button uppercase tracking-widest text-luxuryBlack/60 mb-2 font-semibold">Email Address</label>
                    <input
                      type="email"
                      name="email"
                      value={bookingDetails.email}
                      onChange={handleChange}
                      className="w-full bg-white border border-luxuryBlack/15 focus:border-gold rounded p-3 text-luxuryBlack text-sm focus:outline-none"
                      placeholder="Enter email..."
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-button uppercase tracking-widest text-luxuryBlack/60 mb-2 font-semibold">Additional Notes / Special Instructions</label>
                  <textarea
                    name="notes"
                    value={bookingDetails.notes}
                    onChange={handleChange}
                    rows="3"
                    className="w-full bg-white border border-luxuryBlack/15 focus:border-gold rounded p-3 text-luxuryBlack text-sm focus:outline-none resize-none"
                    placeholder="E.g. Flight number, wedding car ribbons, child seats..."
                  ></textarea>
                </div>
              </div>

              {/* Submit trigger */}
              <button
                type="submit"
                className="w-full bg-gold hover:bg-gold-light text-luxuryBlack font-button text-xs font-bold tracking-widest py-4.5 rounded uppercase transition-all duration-300 flex justify-center items-center space-x-2 shadow-lg shadow-gold/15"
              >
                <Calendar size={14} />
                <span>Confirm & Request Via WhatsApp</span>
              </button>
            </form>
          </div>

          {/* Pricing Estimation & Details Summary Sidebar */}
          <div className="space-y-6">
            
            {/* Live Estimator Card */}
            <div className="glass-dark bg-luxuryDark border border-gold/20 p-6 rounded-lg text-white shadow-xl relative overflow-hidden">
              <div className="absolute top-0 left-6 right-6 h-[1px] bg-gradient-to-r from-transparent via-gold to-transparent" />
              
              <h3 className="font-heading text-lg font-bold text-white mb-6 flex items-center space-x-2 border-b border-white/5 pb-3">
                <Calculator size={18} className="text-gold" />
                <span>Invoice Estimate</span>
              </h3>

              {selectedCar ? (
                <div className="space-y-4">
                  <div className="flex justify-between items-center text-sm border-b border-white/5 pb-2">
                    <span className="text-mutedText">Selected Drive:</span>
                    <span className="font-bold text-white truncate max-w-[150px]">{selectedCar.name}</span>
                  </div>

                  <div className="flex justify-between items-center text-sm border-b border-white/5 pb-2">
                    <span className="text-mutedText">Daily Rate:</span>
                    <span className="text-gold font-semibold">
                      ₹{(bookingDetails.transmission === 'automatic' ? selectedCar.priceAutomatic : selectedCar.priceManual).toLocaleString('en-IN')} ({bookingDetails.transmission === 'automatic' ? 'Auto' : 'Manual'})
                    </span>
                  </div>

                  <div className="flex justify-between items-center text-sm border-b border-white/5 pb-2">
                    <span className="text-mutedText">Duration:</span>
                    <span className="font-bold text-white">{daysCount} Days</span>
                  </div>

                  <div className="flex justify-between items-center text-sm border-b border-white/5 pb-2">
                    <span className="text-mutedText">Chauffeur Service:</span>
                    <span className="text-white font-semibold">
                      {bookingDetails.driverType === 'chauffeur' ? '₹1,000 / Day' : 'Self-Drive (₹0)'}
                    </span>
                  </div>

                  <div className="pt-4 flex justify-between items-end">
                    <div>
                      <h4 className="text-[10px] font-button uppercase tracking-widest text-mutedText font-bold">Estimated Total</h4>
                      <p className="text-xs text-white/50 font-body font-light italic mt-0.5">(Excluding GST)</p>
                    </div>
                    <span className="text-2xl font-heading font-extrabold text-gold">
                      {estimatedCost > 0 ? `₹${estimatedCost.toLocaleString('en-IN')}` : '₹0'}
                    </span>
                  </div>
                </div>
              ) : (
                <p className="text-xs text-mutedText font-body font-light text-center py-6 leading-relaxed">
                  Please choose a vehicle to calculate live pricing estimations.
                </p>
              )}
            </div>

            {/* Verification Checklist */}
            <div className="glass-light bg-white/50 border border-luxuryBlack/5 p-6 rounded-lg shadow-sm">
              <h4 className="font-heading text-sm font-bold text-luxuryBlack mb-4">Rental Requirements</h4>
              <ul className="space-y-3 text-xs text-luxuryBlack/85 font-body leading-relaxed">
                <li className="flex items-start space-x-2">
                  <CheckCircle size={14} className="text-gold flex-shrink-0 mt-0.5" />
                  <span>Valid Driving License (Original required during pickup)</span>
                </li>
                <li className="flex items-start space-x-2">
                  <CheckCircle size={14} className="text-gold flex-shrink-0 mt-0.5" />
                  <span>Aadhaar Card / Passport (Identity verification checks)</span>
                </li>
                <li className="flex items-start space-x-2">
                  <CheckCircle size={14} className="text-gold flex-shrink-0 mt-0.5" />
                  <span>Refundable Security Deposit (To be paid at handover)</span>
                </li>
                <li className="flex items-start space-x-2">
                  <CheckCircle size={14} className="text-gold flex-shrink-0 mt-0.5" />
                  <span>Clean Fuel handovers (Fuel-to-Fuel policy)</span>
                </li>
              </ul>
            </div>

          </div>

        </div>
      </div>
    </motion.div>
  );
}
