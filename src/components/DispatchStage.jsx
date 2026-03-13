import { FaTruck, FaThermometerHalf, FaShieldAlt } from 'react-icons/fa';

const DispatchStage = () => {
  const dispatchImages = [
    'https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?q=80&w=800',
    'https://images.unsplash.com/photo-1519003722824-194d4455a60c?q=80&w=800',
    'https://images.unsplash.com/photo-1566576912321-d58ddd7a6088?q=80&w=800',
  ];

  return (
    <div className="space-y-12">
      {/* Image Gallery */}
      <div className="grid md:grid-cols-3 gap-6 mb-8">
        {dispatchImages.map((img, index) => (
          <div
            key={index}
            className="rounded-lg overflow-hidden border-4 border-white"
          >
            <img
              src={img}
              alt={`Dispatch process ${index + 1}`}
              className="w-full h-64 object-cover"
            />
            <div className="bg-charcoal text-white p-3">
              <p className="font-semibold">
                {index === 0 ? 'Loading' : index === 1 ? 'Climate Control' : 'Transport'}
              </p>
            </div>
          </div>
        ))}
      </div>

      <div className="grid md:grid-cols-2 gap-12 items-center">
        {/* Truck Visual */}
        <div className="order-2 md:order-1">
          <div className="bg-charcoal rounded-lg p-12">
            <div className="text-center text-cream">
              <FaTruck className="text-8xl mx-auto mb-4 text-gold" />
              <h4 className="text-3xl font-serif mb-4">Luxury Transport</h4>
              <p className="text-lg">Mercedes Sprinter Van</p>
            </div>
          </div>
        </div>

        {/* Dispatch Details */}
        <div className="space-y-6 order-1 md:order-2">
          <h3 className="text-3xl font-serif text-charcoal mb-6">
            White-Glove Dispatch
          </h3>

          <div className="bg-white p-6 rounded-lg border-l-4 border-gold">
            <div className="flex items-start gap-4">
              <FaThermometerHalf className="text-3xl text-gold mt-1" />
              <div>
                <h4 className="text-xl font-semibold text-charcoal mb-2">
                  Climate Control
                </h4>
                <p className="text-gray-600">
                  Temperature maintained at 20°C to preserve your art
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg border-l-4 border-gold">
            <div className="flex items-start gap-4">
              <FaShieldAlt className="text-3xl text-gold mt-1" />
              <div>
                <h4 className="text-xl font-semibold text-charcoal mb-2">
                  Fully Insured
                </h4>
                <p className="text-gray-600">
                  Comprehensive insurance coverage throughout transit
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg border-l-4 border-gold">
            <div className="flex items-start gap-4">
              <FaTruck className="text-3xl text-gold mt-1" />
              <div>
                <h4 className="text-xl font-semibold text-charcoal mb-2">
                  Secure Vehicle
                </h4>
                <p className="text-gray-600">
                  GPS tracking and secure locks for safe delivery
                </p>
              </div>
            </div>
          </div>

          <div className="bg-green-500 text-white p-6 rounded-lg text-center mt-8">
            <h4 className="text-2xl font-serif mb-2">In Transit</h4>
            <p>Your masterpiece is on its way</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DispatchStage;
