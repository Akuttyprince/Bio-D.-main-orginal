import { useScrollAnimation, useCountUp } from '../../hooks/useScrollAnimation';

const StatsSection = () => {
  const [sectionRef, sectionVisible] = useScrollAnimation(0.3);
  const count1 = useCountUp(150, 1200, sectionVisible);
  const count2 = useCountUp(3000, 1800, sectionVisible);

  const stats = [
    {
      image: '/assets/logo/Field on hand.jpeg',
      alt: 'Field on hand',
      number: `${count1}+`,
      title: 'Direct jobs created',
      description:
        "Through our supply chain, we've empowered farming communities by creating new livelihood opportunities. What was once considered waste now generates income",
    },
    {
      image: '/assets/logo/Burning field.png',
      alt: 'Burning field',
      number: `${count2}+`,
      title: 'Tons of carbon emissions reduced',
      description:
        "By replacing harmful plastics with biodegradable alternatives, we've helped prevent over 5,000 tons of carbon emissions from entering the atmosphere.",
    },
  ];

  return (
    <section ref={sectionRef} className="py-20 md:py-32 px-4 bg-gradient-to-br from-green-50 to-white">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 mb-16">
          {stats.map((stat, index) => (
            <div key={index} className="space-y-6">
              {/* Image */}
              <div
                className={`overflow-hidden rounded-2xl shadow-lg transition-all duration-1000 ${
                  sectionVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
                }`}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <img
                  src={stat.image}
                  alt={stat.alt}
                  className="w-full h-64 md:h-80 object-cover hover:scale-110 transition-transform duration-500"
                />
              </div>

              {/* Stats Card */}
              <div
                className={`bg-white p-8 rounded-2xl shadow-lg transition-all duration-1000 ${
                  sectionVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                }`}
                style={{ transitionDelay: `${index * 100 + 200}ms` }}
              >
                <div className="text-primary text-3xl mb-4">→</div>
                <div className="text-5xl md:text-6xl font-bold text-primary mb-4">
                  {stat.number}
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">{stat.title}</h3>
                <p className="text-gray-600 leading-relaxed">{stat.description}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Closing Statement */}
        <div
          className={`text-center space-y-6 max-w-4xl mx-auto transition-all duration-1000 ${
            sectionVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
          style={{ transitionDelay: '400ms' }}
        >
          <p className="text-2xl md:text-3xl font-semibold text-gray-900">
            Together, we are not just <span className="text-primary">reducing waste</span> — we're
            redefining <span className="text-primary">sustainability for tomorrow.</span>
          </p>
          <p className="text-lg md:text-xl text-gray-600 italic">
            By converting agricultural by-products into sustainable materials, BioD is proving that
            innovation can align with environmental responsibility and social progress.
          </p>
        </div>
      </div>
    </section>
  );
};

export default StatsSection;
