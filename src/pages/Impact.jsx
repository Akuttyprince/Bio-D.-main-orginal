import { useScrollAnimation } from '../hooks/useScrollAnimation';

const Impact = () => {
  const [heroRef, heroVisible] = useScrollAnimation(0.1);
  const [snapshotRef, snapshotVisible] = useScrollAnimation();
  const [voicesRef, voicesVisible] = useScrollAnimation();

  const impactCards = [
    {
      type: 'image',
      src: '/assets/logo/impact_bluegrandma.png',
      alt: 'Impact photo',
    },
    {
      type: 'stat',
      heading: 'Powering',
      number: '950',
      description: 'homes with clean electricity for one year',
    },
    {
      type: 'pill',
      text: (
        <>
          Protect <b>500</b> marine turtles per tonne of our material produced
        </>
      ),
      className: 'bg-accent',
    },
    {
      type: 'image-small',
      src: '/assets/logo/impact_grandpaonfield.png',
      alt: 'Impact photo',
    },
    {
      type: 'pill',
      text: (
        <>
          Every cup made prevents marine plastic that would last <b>450+</b> years.
        </>
      ),
      className: 'bg-secondary/30',
    },
  ];

  const testimonials = [
    {
      quote:
        "I've witnessed their journey from an ambitious concept to a tangible, sustainable solution. Their dedication to transforming agricultural waste into eco‑friendly packaging reflects genuine commitment to social and environmental impact. What sets them apart is their openness to learning, adaptability, and a clear vision for creating meaningful change.",
      name: 'Supriya Panchangam',
      image: '/assets/logo/Supriya Panchangam.png',
    },
    {
      quote:
        "Mentoring the Bio D team has been a truly rewarding experience. Their commitment to innovation, sustainability, and social impact is matched by a remarkable drive to keep learning and improving. What impresses me most is their ability to turn an idea—transforming rice straw waste into biodegradable packaging—into a well‑researched and purpose‑driven solution.",
      name: 'Dr.RanjithKumar Rajamani',
      image: '/assets/logo/Dr. Ranjithkumar Rajamani.png',
    },
  ];

  return (
    <div className="pt-16 md:pt-20">
      {/* Hero Section */}
      <section ref={heroRef} className="py-20 md:py-32 px-4 bg-gradient-to-br from-white to-green-50">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left: Headline */}
            <div
              className={`space-y-6 transition-all duration-1000 ${
                heroVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'
              }`}
            >
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 leading-tight">
                Impact at BioD is not just in numbers — it's in every life touched, every{' '}
                <span className="inline-block px-3 py-1 bg-accent rounded-full">resource</span>{' '}
                <b>saved</b>, and every <b>tomorrow</b>
                <br />
                <span className="inline-block px-3 py-1 bg-accent rounded-full">redefined.</span>
              </h2>
            </div>

            {/* Right: Impact Cards Grid */}
            <div className="grid grid-cols-2 gap-4">
              {impactCards.map((card, index) => {
                const delay = index * 100;
                if (card.type === 'image') {
                  return (
                    <div
                      key={index}
                      className={`col-span-1 overflow-hidden rounded-2xl shadow-lg transition-all duration-1000 ${
                        heroVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-90'
                      }`}
                      style={{ transitionDelay: `${delay}ms` }}
                    >
                      <img src={card.src} alt={card.alt} className="w-full h-full object-cover" />
                    </div>
                  );
                }
                if (card.type === 'stat') {
                  return (
                    <div
                      key={index}
                      className={`col-span-1 bg-white p-6 rounded-2xl shadow-lg transition-all duration-1000 ${
                        heroVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                      }`}
                      style={{ transitionDelay: `${delay}ms` }}
                    >
                      <div className="text-sm text-gray-600 mb-2">{card.heading}</div>
                      <div className="text-4xl font-bold text-primary mb-2">{card.number}</div>
                      <div className="text-sm text-gray-700">{card.description}</div>
                    </div>
                  );
                }
                if (card.type === 'pill') {
                  return (
                    <div
                      key={index}
                      className={`col-span-1 ${card.className} p-6 rounded-2xl shadow-lg flex items-center justify-center transition-all duration-1000 ${
                        heroVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                      }`}
                      style={{ transitionDelay: `${delay}ms` }}
                    >
                      <div className="text-sm md:text-base text-gray-800">{card.text}</div>
                    </div>
                  );
                }
                if (card.type === 'image-small') {
                  return (
                    <div
                      key={index}
                      className={`col-span-1 overflow-hidden rounded-2xl shadow-lg transition-all duration-1000 ${
                        heroVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-90'
                      }`}
                      style={{ transitionDelay: `${delay}ms` }}
                    >
                      <img src={card.src} alt={card.alt} className="w-full h-48 object-cover" />
                    </div>
                  );
                }
                return null;
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Impact Snapshot */}
      <section ref={snapshotRef} className="py-20 md:py-32 px-4 bg-white">
        <div className="max-w-5xl mx-auto">
          <div
            className={`flex items-center gap-2 text-xl md:text-2xl text-gray-700 mb-12 transition-all duration-1000 ${
              snapshotVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
          >
            <span className="text-primary text-3xl">•</span>
            <span className="font-medium">Impact Snapshot</span>
          </div>

          <div
            className={`overflow-hidden rounded-2xl shadow-2xl mb-8 transition-all duration-1000 ${
              snapshotVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
            }`}
            style={{ transitionDelay: '200ms' }}
          >
            <img
              src="/assets/logo/impactsnapshotimage.png"
              alt="Impact Snapshot"
              className="w-full h-auto"
            />
          </div>

          <div
            className={`text-center transition-all duration-1000 ${
              snapshotVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
            style={{ transitionDelay: '400ms' }}
          >
            <a
              href="#"
              className="inline-flex items-center gap-2 text-lg font-semibold text-primary hover:text-primary/80 transition-colors"
            >
              <span>Learn More</span>
              <span className="text-2xl">›</span>
            </a>
          </div>
        </div>
      </section>

      {/* Impact Parts Images */}
      <section className="px-4 pb-20 bg-white">
        <div className="max-w-7xl mx-auto space-y-8">
          <img
            src="/assets/logo/impact part1.png"
            alt="Impact part 1"
            className="w-full h-auto rounded-2xl shadow-lg"
          />
          <img
            src="/assets/logo/impact part2.png"
            alt="Impact part 2"
            className="w-full h-auto rounded-2xl shadow-lg"
          />
        </div>
      </section>

      {/* Testimonials */}
      <section ref={voicesRef} className="py-20 md:py-32 px-4 bg-gradient-to-br from-green-50 to-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2
              className={`text-4xl md:text-5xl font-bold text-gray-900 mb-4 transition-all duration-1000 ${
                voicesVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
            >
              Voices that <span className="text-primary">inspire us</span>
            </h2>
            <p
              className={`text-xl text-gray-600 transition-all duration-1000 ${
                voicesVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
              style={{ transitionDelay: '120ms' }}
            >
              hear what our community says about BioD.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className={`space-y-6 transition-all duration-1000 ${
                  voicesVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                }`}
                style={{ transitionDelay: `${index * 200}ms` }}
              >
                <blockquote className="bg-white p-8 rounded-2xl shadow-lg text-gray-700 leading-relaxed italic">
                  "{testimonial.quote}"
                </blockquote>
                <div className="flex items-center gap-4">
                  <div className="overflow-hidden rounded-full w-16 h-16 shadow-md">
                    <img
                      src={testimonial.image}
                      alt={testimonial.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <p className="font-semibold text-gray-900">{testimonial.name}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Impact;
