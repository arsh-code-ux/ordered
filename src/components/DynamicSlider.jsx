import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, EffectFade, Pagination } from 'swiper/modules';
import { motion } from 'framer-motion';
import 'swiper/css';
import 'swiper/css/effect-fade';
import 'swiper/css/pagination';

const DynamicSlider = ({ onBuyNow }) => {
  const slides = [
    {
      id: 1,
      title: 'Exquisite Contemporary Art',
      subtitle: 'Handpicked masterpieces for your space',
      image: 'https://images.unsplash.com/photo-1578926288207-a90a5366759d?q=80&w=2000',
      tag: 'Featured Artworks',
      bgGradient: 'from-slate-900 via-charcoal to-slate-800'
    },
    {
      id: 2,
      title: 'Premium Gallery Collection',
      subtitle: 'Curated paintings from renowned artists',
      image: 'https://images.unsplash.com/photo-1561214115-f2f134cc4912?q=80&w=2000',
      tag: 'Limited Edition',
      bgGradient: 'from-indigo-900 via-charcoal to-slate-800'
    },
    {
      id: 3,
      title: 'Sculptural Elegance',
      subtitle: 'Three-dimensional art for modern homes',
      image: 'https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?q=80&w=2000',
      tag: 'Exclusive Collection',
      bgGradient: 'from-purple-900 via-charcoal to-slate-800'
    },
    {
      id: 4,
      title: 'Abstract Expressions',
      subtitle: 'Contemporary pieces that inspire',
      image: 'https://images.unsplash.com/photo-1547891654-e66ed7ebb968?q=80&w=2000',
      tag: 'Modern Art',
      bgGradient: 'from-amber-900 via-charcoal to-slate-800'
    },
    {
      id: 5,
      title: 'Minimalist Masterpieces',
      subtitle: 'Sophisticated simplicity in design',
      image: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=2000',
      tag: 'Premium Selection',
      bgGradient: 'from-teal-900 via-charcoal to-slate-800'
    },
    {
      id: 6,
      title: 'Vibrant Collections',
      subtitle: 'Bold colors and dynamic compositions',
      image: 'https://images.unsplash.com/photo-1582555172866-f73bb12a2ab3?q=80&w=2000',
      tag: 'Artist Spotlight',
      bgGradient: 'from-rose-900 via-charcoal to-slate-800'
    },
    {
      id: 7,
      title: 'Timeless Classics',
      subtitle: 'Traditional art with modern appeal',
      image: 'https://images.unsplash.com/photo-1577083552431-6e5fd01988ec?q=80&w=2000',
      tag: 'Heritage Collection',
      bgGradient: 'from-green-900 via-charcoal to-slate-800'
    },
    {
      id: 8,
      title: 'Luxury Home Decor',
      subtitle: 'Transform your living space today',
      image: 'https://images.unsplash.com/photo-1536924940846-227afb31e2a5?q=80&w=2000',
      tag: 'Interior Design',
      bgGradient: 'from-blue-900 via-charcoal to-slate-800'
    },
    {
      id: 9,
      title: 'Canvas & Heritage',
      subtitle: 'Artistic expressions of the soul',
      image: 'https://images.unsplash.com/photo-1549887534-1541e9326642?q=80&w=2000',
      tag: 'Canvas Collection',
      bgGradient: 'from-orange-900 via-charcoal to-slate-800'
    },
    {
      id: 10,
      title: 'Premium Investment Art',
      subtitle: 'Own a piece of artistic excellence',
      image: 'https://images.unsplash.com/photo-1605721911519-3dfeb3be25e7?q=80&w=2000',
      tag: 'Investment Grade',
      bgGradient: 'from-cyan-900 via-charcoal to-slate-800'
    }
  ];

  return (
    <div className="min-h-screen bg-charcoal">
      <Swiper
        modules={[Autoplay, EffectFade, Pagination]}
        effect="fade"
        autoplay={{ delay: 4000, disableOnInteraction: false }}
        loop={true}
        pagination={{ 
          clickable: true,
          dynamicBullets: true
        }}
        className="h-screen"
      >
        {slides.map((slide, index) => (
          <SwiperSlide key={index}>
            <div className={`h-full w-full bg-gradient-to-br ${slide.bgGradient} relative overflow-hidden`}>
              {/* Animated background pattern */}
              <div className="absolute inset-0 opacity-10">
                <div className="absolute top-0 left-0 w-96 h-96 bg-gold rounded-full mix-blend-multiply filter blur-3xl animate-pulse"></div>
                <div className="absolute bottom-0 right-0 w-96 h-96 bg-gold rounded-full mix-blend-multiply filter blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
              </div>

              {/* Content Container */}
              <div className="h-full flex items-center justify-center relative z-10">
                <div className="grid md:grid-cols-2 gap-12 items-center w-full px-8 md:px-16 py-12">
                  {/* Left Side - Content */}
                  <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="space-y-6"
                  >
                    {/* Tag */}
                    <div className="inline-block">
                      <span className="px-4 py-2 bg-gold text-charcoal rounded-full text-sm font-semibold">
                        {slide.tag}
                      </span>
                    </div>

                    {/* Title */}
                    <h1 className="text-5xl md:text-6xl font-serif text-white leading-tight">
                      {slide.title}
                    </h1>

                    {/* Subtitle */}
                    <p className="text-xl text-cream opacity-90">
                      {slide.subtitle}
                    </p>

                    {/* Features */}
                    <div className="flex gap-6 pt-4">
                      <div className="space-y-2">
                        <p className="text-gold font-semibold">✓ Authentic</p>
                        <p className="text-sm text-cream">Verified artwork</p>
                      </div>
                      <div className="space-y-2">
                        <p className="text-gold font-semibold">✓ Insured</p>
                        <p className="text-sm text-cream">Full protection</p>
                      </div>
                      <div className="space-y-2">
                        <p className="text-gold font-semibold">✓ Premium</p>
                        <p className="text-sm text-cream">White glove service</p>
                      </div>
                    </div>

                    {/* CTA Button */}
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={onBuyNow}
                      className="mt-8 px-8 py-4 bg-gold text-charcoal font-bold text-lg rounded-lg hover:shadow-lg transition-all duration-300"
                    >
                      Order This Masterpiece
                    </motion.button>
                  </motion.div>

                  {/* Right Side - Image */}
                  <motion.div
                    initial={{ opacity: 0, x: 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8, delay: 0.4 }}
                    className="relative h-96 md:h-full flex items-center justify-center"
                  >
                    <div className="relative w-full h-full">
                      {/* Image with frame effect */}
                      <div className="absolute inset-0 bg-gold/20 transform rotate-1"></div>
                      <div className="absolute inset-2 bg-white"></div>
                      <div 
                        className="absolute inset-4 bg-cover bg-center"
                        style={{
                          backgroundImage: `url(${slide.image})`,
                        }}
                      ></div>
                      
                      {/* Price tag */}
                      <motion.div
                        animate={{ rotate: [0, 2, -2, 0] }}
                        transition={{ duration: 4, repeat: Infinity }}
                        className="absolute -bottom-4 -right-4 bg-gold text-charcoal px-6 py-3 rounded-full font-bold shadow-lg"
                      >
                        Exclusive
                      </motion.div>
                    </div>
                  </motion.div>
                </div>
              </div>

              {/* Bottom accent line */}
              <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-gold to-transparent"></div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default DynamicSlider;
