import { useScrollAnimation } from '../hooks/useScrollAnimation';

const AboutUs = () => {
  const [heroRef, heroVisible] = useScrollAnimation(0.1);
  const [teamRef, teamVisible] = useScrollAnimation();
  const [photoRef, photoVisible] = useScrollAnimation();

  const teamMembers = [
    {
      name: 'Irum Fathima',
      role: 'Co Founder',
      bio: "Irum leads BioD's vision of shaping the future of sustainable materials. With a background in architecture and design innovation, she drives product development, partnerships, and strategy. She is passionate about creating solutions that protect the planet while empowering communities.",
      image: '/assets/logo/Irum Fathima_about us.png',
    },
    {
      name: 'Simone Fonseca',
      role: 'Co Founder',
      bio: "Simone leads BioD's story of sustainability, blending design and communication to connect with businesses and consumers. She also shapes the company's marketing strategies and business model, ensuring BioD's eco-friendly innovations are impactful, accessible, and built for long‑term growth.",
      image: '/assets/logo/Simone Fonseca_aboutus.png',
    },
    {
      name: 'Hemanth R.',
      role: 'Head of Lab Operations',
      bio: "Hemanth leads the science behind BioD's materials. With a strong foundation in chemistry and materials research, he experiments, tests, and refines our products. His technical expertise ensures innovation stays practical, scalable, and impactful.",
      image: '/assets/logo/Hemanth R_aboutus.png',
    },
    {
      name: 'Anaghaa KR.',
      role: 'Research and Development',
      bio: "Anaghaa supports BioD's R&D journey with testing, formulation, and lab operations. Her precision and curiosity help accelerate the development of sustainable materials and bring ideas closer to real‑world impact.",
      image: '/assets/logo/Anaghaa KR._about us.png',
    },
  ];

  return (
    <div className="pt-16 md:pt-20">
      {/* Hero Section */}
      <section
        ref={heroRef}
        className="relative min-h-[70vh] flex items-center justify-center px-4 py-20 bg-gradient-to-br from-primary/10 via-white to-secondary/10"
      >
        <div
          className={`max-w-4xl mx-auto text-center space-y-8 transition-all duration-1000 ${
            heroVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 leading-tight">
            <span className="text-primary">Join us</span> on our journey to turn{' '}
            <span className="text-primary">waste</span> into{' '}
            <span className="text-primary">opportunity</span> and build a greener tomorrow.
          </h2>
          <a
            href="https://docs.google.com/forms/d/e/1FAIpQLSeNW7JblClmJI3LFPXbShKbSPId63m8va8Kp8LzF5CT7cTKhA/viewform"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block px-8 py-4 bg-primary text-white rounded-full text-lg font-semibold hover:bg-primary/90 transition-all duration-300 hover:scale-105 shadow-lg"
          >
            Join our team
          </a>
        </div>
      </section>

      {/* Team Introduction */}
      <section ref={teamRef} className="py-20 md:py-32 px-4 bg-white">
        <div className="max-w-5xl mx-auto">
          <div
            className={`flex items-center gap-2 text-xl md:text-2xl text-gray-700 mb-8 transition-all duration-1000 ${
              teamVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
          >
            <span className="text-primary text-3xl">•</span>
            <span className="font-medium">Meet our Team</span>
          </div>

          <p
            className={`text-xl md:text-2xl text-gray-700 leading-relaxed transition-all duration-1000 ${
              teamVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
            style={{ transitionDelay: '200ms' }}
          >
            We are a passionate{' '}
            <span className="font-bold text-primary">group of young innovators</span> from diverse
            backgrounds —{' '}
            <span className="font-bold text-primary">
              design, technology, communication, and management
            </span>{' '}
            — united by one vision: to create sustainable solutions that redefine tomorrow.
          </p>
        </div>
      </section>

      {/* Team Photo Banner */}
      <section ref={photoRef} className="px-4 pb-20 bg-white">
        <div
          className={`max-w-7xl mx-auto overflow-hidden rounded-2xl shadow-2xl transition-all duration-1000 ${
            photoVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
          }`}
        >
          <img
            src="/assets/logo/team pic_at about us page .png"
            alt="Bio D team"
            className="w-full h-auto"
          />
        </div>
      </section>

      {/* Team Members */}
      <section className="py-20 px-4 bg-gradient-to-br from-gray-50 to-white">
        <div className="max-w-6xl mx-auto space-y-16 md:space-y-24">
          {teamMembers.map((member, index) => {
            const [memberRef, memberVisible] = useScrollAnimation();
            const isEven = index % 2 === 0;

            return (
              <div
                key={index}
                ref={memberRef}
                className={`grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center ${
                  isEven ? '' : 'md:grid-flow-dense'
                }`}
              >
                {/* Text Content */}
                <div
                  className={`space-y-4 ${
                    isEven ? 'md:order-1' : 'md:order-2'
                  } transition-all duration-1000 ${
                    memberVisible ? 'opacity-100 translate-x-0' : `opacity-0 ${isEven ? '-translate-x-10' : 'translate-x-10'}`
                  }`}
                >
                  <h3 className="text-3xl md:text-4xl font-bold text-gray-900">{member.name}</h3>
                  <p className="text-xl text-primary font-semibold">{member.role}</p>
                  <div className="h-1 w-20 bg-primary rounded-full" />
                  <p className="text-lg text-gray-700 leading-relaxed pt-4">{member.bio}</p>
                </div>

                {/* Photo */}
                <div
                  className={`${
                    isEven ? 'md:order-2' : 'md:order-1'
                  } transition-all duration-1000 ${
                    memberVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
                  }`}
                  style={{ transitionDelay: '200ms' }}
                >
                  <div className="overflow-hidden rounded-2xl shadow-xl">
                    <img
                      src={member.image}
                      alt={member.name}
                      className="w-full h-auto hover:scale-110 transition-transform duration-500"
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};

export default AboutUs;
