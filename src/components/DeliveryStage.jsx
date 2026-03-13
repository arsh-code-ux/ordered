import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaClock, FaMapMarkerAlt } from 'react-icons/fa';

const DeliveryStage = () => {
  const deliveryImages = [
    'https://images.unsplash.com/photo-1566576721346-d4a3b4eaeb55?q=80&w=800',
    'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=800',
    'https://images.unsplash.com/photo-1607827448387-a67db1383b59?q=80&w=800',
  ];

  const [countdown, setCountdown] = useState({
    hours: 2,
    minutes: 34,
    seconds: 45
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setCountdown(prev => {
        let { hours, minutes, seconds } = prev;
        
        if (seconds > 0) {
          seconds--;
        } else if (minutes > 0) {
          minutes--;
          seconds = 59;
        } else if (hours > 0) {
          hours--;
          minutes = 59;
          seconds = 59;
        }
        
        return { hours, minutes, seconds };
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="space-y-12">
      {/* Image Gallery */}
      <div className="grid md:grid-cols-3 gap-6 mb-8">
        {deliveryImages.map((img, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.2 }}
            viewport={{ once: true }}
            className="rounded-lg overflow-hidden border-4 border-white"
          >
            <img
              src={img}
              alt={`Delivery process ${index + 1}`}
              className="w-full h-64 object-cover"
            />
            <div className="bg-charcoal text-white p-3">
              <p className="font-semibold">
                {index === 0 ? 'On the Way' : index === 1 ? 'Last Mile' : 'Arrival'}
              </p>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="grid md:grid-cols-2 gap-12 items-center">
        {/* Waiting Scene */}
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: false }}
          className="relative"
        >
          <div className="bg-amber-100 rounded-lg p-12">
            <div className="text-center">
              <div className="text-4xl font-serif text-charcoal mb-6">
                Awaiting Delivery
              </div>
              
              <motion.div
                animate={{ opacity: [0.6, 1, 0.6] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="text-charcoal text-lg font-medium mb-4"
              >
                Eagerly waiting at the window...
              </motion.div>
            </div>
          </div>

          <div className="absolute -top-6 -right-6 bg-orange-500 text-white px-6 py-4 rounded-full font-semibold text-center">
            <div className="text-sm">Golden Hour</div>
          </div>
        </motion.div>

        {/* Delivery Details */}
        <motion.div
          initial={{ x: 100, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: false }}
          className="space-y-6"
        >
          <h3 className="text-3xl font-serif text-charcoal mb-8">
            Out for Delivery
          </h3>

          {/* Countdown Timer */}
          <div className="bg-white p-8 rounded-lg border-2 border-gold">
            <div className="flex items-center gap-3 mb-6">
              <FaClock className="text-3xl text-gold" />
              <h4 className="text-2xl font-serif text-charcoal">Estimated Arrival</h4>
            </div>
            
            <div className="flex justify-center gap-4">
              <div className="text-center">
                <motion.div
                  key={countdown.hours}
                  initial={{ scale: 1.2, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.3 }}
                  className="text-5xl font-bold text-gold"
                >
                  {String(countdown.hours).padStart(2, '0')}
                </motion.div>
                <div className="text-sm text-gray-600 mt-2">Hours</div>
              </div>
              
              <div className="text-5xl font-bold text-charcoal">:</div>
              
              <div className="text-center">
                <motion.div
                  key={countdown.minutes}
                  initial={{ scale: 1.2, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.3 }}
                  className="text-5xl font-bold text-gold"
                >
                  {String(countdown.minutes).padStart(2, '0')}
                </motion.div>
                <div className="text-sm text-gray-600 mt-2">Minutes</div>
              </div>
              
              <div className="text-5xl font-bold text-charcoal">:</div>
              
              <div className="text-center">
                <motion.div
                  key={countdown.seconds}
                  initial={{ scale: 1.2, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.3 }}
                  className="text-5xl font-bold text-gold"
                >
                  {String(countdown.seconds).padStart(2, '0')}
                </motion.div>
                <div className="text-sm text-gray-600 mt-2">Seconds</div>
              </div>
            </div>
          </div>

          {/* Location Info */}
          <div className="bg-white p-6 rounded-lg border-l-4 border-gold">
            <div className="flex items-start gap-4">
              <FaMapMarkerAlt className="text-3xl text-gold mt-1" />
              <div>
                <h4 className="text-xl font-semibold text-charcoal mb-2">
                  Current Location
                </h4>
                <p className="text-gray-600">
                  Your artwork is currently 5 miles away from delivery address
                </p>
              </div>
            </div>
          </div>

          <div className="bg-gold text-white p-8 rounded-lg text-center">
            <h4 className="text-2xl font-serif mb-2">Almost There!</h4>
            <p>Your masterpiece is arriving soon</p>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default DeliveryStage;
