import { motion } from 'framer-motion';
import { FaBox, FaTape, FaTag, FaCheckCircle } from 'react-icons/fa';

const PackagingStage = () => {
  const steps = [
    { icon: <FaBox />, text: 'Wrapping with premium materials', delay: 0 },
    { icon: <FaBox />, text: 'Custom foam cushioning', delay: 0.2 },
    { icon: <FaTape />, text: 'Secure box assembly', delay: 0.4 },
    { icon: <FaTag />, text: 'Personalized labeling', delay: 0.6 },
  ];

  const packagingImages = [
    'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=800',
    'https://images.unsplash.com/photo-1566576721346-d4a3b4eaeb55?q=80&w=800',
    'https://images.unsplash.com/photo-1587293852726-70cdb56c2866?q=80&w=800',
  ];

  return (
    <div className="space-y-12">
      {/* Image Gallery */}
      <motion.div
        initial={{ y: 50, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: false }}
        className="grid md:grid-cols-3 gap-6"
      >
        {packagingImages.map((img, index) => (
          <motion.div
            key={index}
            initial={{ scale: 0.8, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5, delay: index * 0.2 }}
            viewport={{ once: false }}
            whileHover={{ scale: 1.05 }}
            className="relative rounded-xl overflow-hidden shadow-2xl h-64"
          >
            <img 
              src={img} 
              alt={`Packaging process ${index + 1}`}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
            <div className="absolute bottom-4 left-4 text-white font-semibold">
              Step {index + 1}
            </div>
          </motion.div>
        ))}
      </motion.div>

      <div className="grid md:grid-cols-2 gap-12 items-center">
      {/* Visual Representation */}
      <motion.div
        initial={{ x: -100, opacity: 0 }}
        whileInView={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: false }}
        className="relative"
      >
        <div className="bg-white rounded-2xl shadow-2xl p-12 relative overflow-hidden">
          {/* Animated background */}
          <motion.div
            animate={{
              scale: [1, 1.2, 1],
              rotate: [0, 90, 0],
            }}
            transition={{
              duration: 20,
              repeat: Infinity,
              ease: "linear"
            }}
            className="absolute inset-0 bg-gradient-to-br from-gold/10 to-transparent"
          ></motion.div>

          {/* Workers illustration */}
          <div className="relative z-10 flex flex-col items-center">
            <motion.div
              animate={{ opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="text-gold text-2xl font-semibold mb-4"
            >
              Expert Handlers at Work
            </motion.div>
            
            <div className="text-charcoal text-6xl font-serif mb-4">
              Custom Packaging
            </div>
            
            <p className="text-gray-600 text-lg">
              Professional art handling in progress
            </p>
          </div>
        </div>

        {/* Status Badge */}
        <motion.div
          animate={{
            scale: [1, 1.05, 1],
            boxShadow: [
              '0 0 0 0 rgba(212, 175, 55, 0)',
              '0 0 0 10px rgba(212, 175, 55, 0)',
            ]
          }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute -top-4 -right-4 bg-gold text-white px-6 py-3 rounded-full shadow-xl font-semibold flex items-center gap-2"
        >
          In Progress
        </motion.div>
      </motion.div>

      {/* Process Steps */}
      <motion.div
        initial={{ x: 100, opacity: 0 }}
        whileInView={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: false }}
        className="space-y-6"
      >
        <h3 className="text-3xl font-serif text-charcoal mb-8">
          Premium Art Packaging Process
        </h3>
        
        {steps.map((step, index) => (
          <motion.div
            key={index}
            initial={{ x: 50, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.5, delay: step.delay }}
            viewport={{ once: false }}
            className="flex items-center gap-4 bg-white p-6 rounded-xl shadow-lg hover:shadow-2xl transition-shadow duration-300"
          >
            <div className="text-3xl text-gold">
              {step.icon}
            </div>
            <div className="flex-1">
              <p className="text-lg text-charcoal font-medium">{step.text}</p>
            </div>
            <motion.div
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              transition={{ duration: 0.3, delay: step.delay + 0.3 }}
              viewport={{ once: false }}
            >
              <FaCheckCircle className="text-2xl text-green-500" />
            </motion.div>
          </motion.div>
        ))}

        {/* Final Box */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.8 }}
          viewport={{ once: false }}
          className="mt-8 bg-gradient-to-r from-gold to-mutedGold text-white p-8 rounded-2xl shadow-2xl text-center"
        >
          <h4 className="text-2xl font-serif mb-2">Package Complete</h4>
          <p className="text-cream">Ready for secure dispatch</p>
        </motion.div>
      </motion.div>
    </div>
    </div>
  );
};

export default PackagingStage;
