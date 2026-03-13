import { useRef } from 'react';

const Stage = ({ number, title, description, children, bgColor = 'bg-cream' }) => {
  const ref = useRef(null);

  return (
    <section
      ref={ref}
      className={`min-h-screen ${bgColor} py-20 px-4 md:px-8`}
    >
      <div className="max-w-7xl mx-auto">
        {/* Stage Number */}
        <div className="flex items-center mb-8">
          <div className="w-16 h-16 md:w-20 md:h-20 rounded-full bg-gold flex items-center justify-center text-white text-2xl md:text-3xl font-bold">
            {number}
          </div>
          <div className="ml-6">
            <h2 className="text-4xl md:text-6xl font-serif text-charcoal mb-2">
              {title}
            </h2>
            <p className="text-lg md:text-xl text-gray-600">
              {description}
            </p>
          </div>
        </div>

        {/* Stage Content */}
        <div>
          {children}
        </div>
      </div>
    </section>
  );
};

export default Stage;
