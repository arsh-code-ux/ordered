import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, EffectFade, Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/effect-fade';
import 'swiper/css/pagination';

const DynamicSlider = ({ onBuyNow }) => {
  const artworks = [
    'https://images.unsplash.com/photo-1578926288207-a90a5366759d?q=80&w=2000',
    'https://images.unsplash.com/photo-1561214115-f2f134cc4912?q=80&w=2000',
    'https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?q=80&w=2000',
    'https://images.unsplash.com/photo-1547891654-e66ed7ebb968?q=80&w=2000',
    'https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=2000',
    'https://images.unsplash.com/photo-1582555172866-f73bb12a2ab3?q=80&w=2000',
    'https://images.unsplash.com/photo-1577083552431-6e5fd01988ec?q=80&w=2000',
    'https://images.unsplash.com/photo-1536924940846-227afb31e2a5?q=80&w=2000',
    'https://images.unsplash.com/photo-1549887534-1541e9326642?q=80&w=2000',
    'https://images.unsplash.com/photo-1605721911519-3dfeb3be25e7?q=80&w=2000',
  ];

  return (
    <div className="min-h-screen bg-charcoal">
      <Swiper
        modules={[Autoplay, EffectFade, Pagination]}
        effect="fade"
        autoplay={{ delay: 3000, disableOnInteraction: false }}
        loop={true}
        pagination={{ clickable: true }}
        className="h-screen"
      >
        {artworks.map((artwork, index) => (
          <SwiperSlide key={index}>
            <div className="h-full flex items-center justify-center p-8">
              <div 
                className="w-full h-full bg-cover bg-center border-8 border-white"
                style={{
                  backgroundImage: `url(${artwork})`,
                }}
              ></div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default DynamicSlider;
