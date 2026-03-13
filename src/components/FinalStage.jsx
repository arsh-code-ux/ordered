import { motion } from 'framer-motion';
import { FaCertificate, FaStar } from 'react-icons/fa';
import receivedImg from '../recieved.jpg';
import peoplesImg from '../peoples.jpg';

const FinalStage = () => {
  const installationImages = [
    'https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=800',
    'https://images.unsplash.com/photo-1582555172866-f73bb12a2ab3?q=80&w=800',
    'https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?q=80&w=800',
  ];

  return (
    <div className="space-y-12">
      {/* Image Gallery */}
      <div className="grid md:grid-cols-3 gap-6 mb-8">
        {installationImages.map((img, index) => (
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
              alt={`Installation process ${index + 1}`}
              className="w-full h-64 object-cover"
            />
            <div className="bg-charcoal text-white p-3">
              <p className="font-semibold">
                {index === 0 ? 'Unboxing' : index === 1 ? 'Installation' : 'Final Display'}
              </p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Handover Scene */}
      <motion.div
        initial={{ y: 50, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: false }}
        className="grid md:grid-cols-2 gap-8"
      >
        {/* Delivery Handover */}
        <div className="bg-white rounded-lg overflow-hidden">
          <img 
            src={receivedImg} 
            alt="Couple receiving delivery at door"
            className="w-full h-64 object-cover"
          />
          <div className="p-8">
            <h3 className="text-3xl font-serif text-charcoal mb-4 text-center">
              Delivery Complete
            </h3>
            
            <div className="space-y-4">
              <div className="text-center py-6">
                <p className="text-xl text-gray-700">
                  Your artwork has been carefully delivered
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Art Installation */}
        <div className="bg-white rounded-lg overflow-hidden">
          <img 
            src={peoplesImg} 
            alt="Professional installation team"
            className="w-full h-64 object-cover"
          />
          <div className="p-8">
            <h3 className="text-3xl font-serif text-charcoal mb-4 text-center">
              Professional Installation
            </h3>
            
            <div className="space-y-4">
              <div className="text-center py-6">
                <p className="text-xl text-gray-700">
                  Expert installation with perfect lighting
                </p>
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Certificate Section */}
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: false }}
        className="bg-white rounded-lg p-12 text-center border-4 border-gold"
      >
        <FaCertificate className="text-6xl text-gold mx-auto mb-6" />
        
        <h3 className="text-4xl font-serif text-charcoal mb-4">
          Certificate of Authenticity
        </h3>
        
        <p className="text-xl text-gray-700 mb-6">
          Digitally signed and verified
        </p>
        
        <div className="flex justify-center gap-2 text-3xl text-gold mb-6">
          {[1, 2, 3, 4, 5].map((star) => (
            <FaStar key={star} />
          ))}
        </div>
        
        <p className="text-lg text-gray-600">
          Thank you for choosing our premium art delivery service
        </p>
      </motion.div>

      {/* Celebration */}
      <motion.div
        initial={{ y: 30, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: false }}
        className="text-center py-12"
      >
        <h3 className="text-5xl font-serif text-charcoal mb-6">
          Enjoy Your Masterpiece!
        </h3>
        
        <p className="text-2xl text-gray-700">
          Your art journey is complete
        </p>
      </motion.div>
    </div>
  );
};

export default FinalStage;
