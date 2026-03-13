import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import ProgressIndicator from './components/ProgressIndicator';
import DynamicSlider from './components/DynamicSlider';
import Stage from './components/Stage';
import PackagingStage from './components/PackagingStage';
import DispatchStage from './components/DispatchStage';
import DeliveryStage from './components/DeliveryStage';
import FinalStage from './components/FinalStage';

function App() {
  const [showThankYou, setShowThankYou] = useState(false);
  const [confetti, setConfetti] = useState([]);

  const handleBuyNow = () => {
    setShowThankYou(true);
    
    // Generate confetti
    const newConfetti = Array.from({ length: 50 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      delay: Math.random() * 0.5,
      duration: 2 + Math.random() * 2,
    }));
    setConfetti(newConfetti);

    // Hide thank you after 5 seconds
    setTimeout(() => {
      setShowThankYou(false);
      setConfetti([]);
    }, 5000);
  };

  return (
    <div className="relative">
      <ProgressIndicator />
      
      {/* Thank You Overlay */}
      <AnimatePresence>
        {showThankYou && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-gold z-40 flex items-center justify-center"
          >
            {/* Confetti */}
            {confetti.map((conf) => (
              <motion.div
                key={conf.id}
                initial={{ y: -100, opacity: 1 }}
                animate={{ 
                  y: window.innerHeight + 100, 
                  opacity: 0,
                }}
                transition={{ 
                  duration: conf.duration, 
                  delay: conf.delay,
                }}
                className="absolute"
                style={{ left: `${conf.left}%` }}
              >
                <div className="w-3 h-3 bg-white rounded-full"></div>
              </motion.div>
            ))}

            <div className="text-center px-4">
              <h1 className="text-6xl md:text-8xl font-serif text-white mb-6">
                Thank You!
              </h1>
              
              <p className="text-3xl md:text-4xl text-white mb-4">
                For Buying Your Masterpiece
              </p>
              
              <p className="text-2xl text-white font-semibold">
                Your art journey begins now!
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <main>
        {/* Hero Slider */}
        <DynamicSlider onBuyNow={handleBuyNow} />

        {/* Congratulation Section */}
        <section className="bg-cream py-20 px-4">
          <div className="max-w-7xl mx-auto">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              {/* Left Side - Text Content */}
              <div className="space-y-6">
                <h2 className="text-6xl md:text-7xl font-serif text-gold mb-4">
                  Congratulations!
                </h2>
                
                <div className="h-1 w-32 bg-gold"></div>
                
                <p className="text-2xl md:text-3xl text-charcoal font-serif">
                  Your Exquisite Art Piece is on Its Way
                </p>
                
                <p className="text-lg text-gray-700">
                  Thank you for choosing our premium collection. Your masterpiece will be handled with utmost care and delivered with white-glove service directly to your doorstep.
                </p>
                
                <div className="flex items-center gap-4 pt-4">
                  <div className="flex-1 h-px bg-gold"></div>
                  <span className="text-gold text-sm font-semibold">Premium Service</span>
                  <div className="flex-1 h-px bg-gold"></div>
                </div>
              </div>

              {/* Right Side - Celebration Image */}
              <div>
                <div className="rounded-lg overflow-hidden border-8 border-white">
                  <img 
                    src="https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?q=80&w=800"
                    alt="Celebration"
                    className="w-full h-[500px] object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Stage 1: Packaging */}
        <Stage
          number={1}
          title="Custom Art Packing"
          description="Expert handlers prepare your masterpiece for its journey"
          bgColor="bg-cream"
        >
          <PackagingStage />
        </Stage>

        {/* Stage 2: Dispatch */}
        <Stage
          number={2}
          title="White-Glove Dispatch"
          description="Climate-controlled luxury transport"
          bgColor="bg-gradient-to-b from-gray-50 to-cream"
        >
          <DispatchStage />
        </Stage>

        {/* Stage 3: Out for Delivery */}
        <Stage
          number={3}
          title="Out for Delivery"
          description="The anticipation builds as your art arrives"
          bgColor="bg-gradient-to-b from-amber-50 to-orange-50"
        >
          <DeliveryStage />
        </Stage>

        {/* Stage 4: Final Delivery & Installation */}
        <Stage
          number={4}
          title="Handover & Installation"
          description="The grand reveal - your masterpiece is home"
          bgColor="bg-gradient-to-b from-purple-50 to-pink-50"
        >
          <FinalStage />
        </Stage>

        {/* Footer */}
        <footer className="bg-charcoal text-white py-12 px-4">
          <div className="max-w-7xl mx-auto text-center">
            <h3 className="text-3xl font-serif mb-4">Premium Art Delivery</h3>
            <p className="text-cream text-lg mb-6">
              Where Every Masterpiece Finds Its Perfect Home
            </p>
            <p className="text-gray-400 mt-8 text-sm">
              © 2026 Art Store. All rights reserved.
            </p>
          </div>
        </footer>
      </main>
    </div>
  );
}

export default App;

